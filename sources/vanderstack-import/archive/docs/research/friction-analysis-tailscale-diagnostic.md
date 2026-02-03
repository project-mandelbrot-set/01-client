# Provider Friction Analysis
## Tailscale Operator Diagnostic Journey

This analysis documents friction points encountered during the Tailscale Operator deployment and proposes provider enhancements.

---

## Context

During the unified zero-to-one deployment, the Tailscale Operator failed with TLS certificate validation errors. The diagnostic process took ~25 tool calls to identify:

1. Pods on k3s-agent-1/2 receive `CN=localhost` certs (TLS interception)
2. k3s-server-1 has working network connectivity
3. Historical workaround existed in git (Discovery #29: cordon agent-1)

---

## Friction Points

### 1. TLS Diagnostics Required Ad-Hoc Scripts

**What happened**: Created 4+ scripts to diagnose certificate issues:
- `debug-tls-k3s.ts` - curl tests from inside pods
- `check-k3s-time.ts` - time sync verification
- `get-ts-logs.ts` - operator log extraction

**Missing capability**: No provider for network diagnostics.

**Proposed**: `NetworkDiagnosticsProvider`
```typescript
const diag = ctx.use(NetworkDiagnosticsProvider);
await diag.checkTls('controlplane.tailscale.com'); 
// Returns: { valid: false, subject: 'CN=localhost', issuer: 'CN=localhost' }
await diag.checkDns('api.tailscale.com');
await diag.testHttps('https://api.tailscale.com');
```

---

### 2. Node Scheduling Repeated Manually

**What happened**: Ran cordon/uncordon/scale sequences 5+ times across multiple scripts.

**Missing capability**: No abstraction for node affinity operations.

**Proposed**: Extend `KubernetesProvider` or create `NodeSchedulingProvider`
```typescript
const k8s = ctx.use(KubernetesProvider);
await k8s.withNodesExcluded(['k3s-agent-1', 'k3s-agent-2'], async () => {
  await k8s.rolloutRestart('deployment/operator', 'tailscale');
});
// Automatically cordons, waits for reschedule, uncordons
```

---

### 3. Helm Operations Missing

**What happened**: Had to manually check Helm installation, add repos, install charts. Required 3 scripts.

**Missing capability**: No Helm provider.

**Proposed**: `HelmProvider`
```typescript
const helm = ctx.use(HelmProvider);
await helm.ensureInstalled();
await helm.addRepo('tailscale', 'https://pkgs.tailscale.com/helmcharts');
await helm.install('tailscale-operator', 'tailscale/tailscale-operator', {
  namespace: 'tailscale',
  createNamespace: true,
  values: { 'oauth.clientId': clientId }
});
await helm.status('tailscale-operator', 'tailscale');
```

---

### 4. Historical Context Discovery Manual

**What happened**: Had to grep git history to find successful commit mentioning x509 workaround. Took 3 tool calls.

**Missing capability**: No searchable knowledge base.

**Proposed**: `ProjectKnowledgeProvider` or enhanced case study indexing
```typescript
const knowledge = ctx.use(ProjectKnowledgeProvider);
const solutions = await knowledge.findRelated('x509 certificate k8s');
// Returns: [{ source: 'Discovery #29', solution: 'cordon agent-1', commit: 'b214f53' }]
```

---

### 5. SSH Output Capture Inconsistent

**What happened**: Many SSH commands returned empty results or mixed debug output. Required workarounds in result handling.

**Missing capability**: Reliable output capture from SSH chains.

**Proposed**: Improve `FluentChainBuilder.exec()` return value handling
- Separate stdout/stderr cleanly
- Filter SSH debug messages by default
- Structured result with exitCode, stdout, stderr

---

## Priority Matrix

| Enhancement | Impact | Effort | Priority |
|-------------|--------|--------|----------|
| HelmProvider | High | Medium | P1 |
| NetworkDiagnosticsProvider | High | Medium | P1 |
| NodeSchedulingProvider | Medium | Low | P2 |
| SSH output cleanup | Medium | Low | P2 |
| ProjectKnowledgeProvider | Medium | High | P3 |

---

## Recommended First Steps

1. **HelmProvider** - Most common K8s operations need Helm
2. **NetworkDiagnosticsProvider** - Critical for troubleshooting connectivity
