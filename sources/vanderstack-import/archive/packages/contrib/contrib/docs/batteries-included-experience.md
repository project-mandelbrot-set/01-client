# Batteries-Included Experience: Auto-Resolution & Observability

## Vision Statement

Create a "Python-like" developer experience where infrastructure secrets and topology **just work** with minimal ceremony, while maintaining clear observability about where information comes from. TypeScript's type safety meets Python's ergonomics.

> **Target Experience**: A new developer should be able to run an example without understanding the grants system, secret providers, or topology configuration - but advanced users should be able to trace exactly how every value was resolved.

---

## Feature Areas

### 1. Auto-Resolution of Secrets

**Current State**: Developers must explicitly:
1. Load vault with `.vault()` or `new VaultSecretProvider()`
2. Create a secret chain with `createSecretChain([vault, env])`
3. Resolve secrets and populate a Map before execution
4. Specify `keySecret` for each SSH step

**Target State**: System automatically attempts to resolve secrets from multiple sources in priority order, with clear logging of resolution chain.

#### Resolution Priority Chain

```
1. Explicitly provided secrets (already in context)
2. Vault (secrets.enc.json)
3. Environment variables (process.env)
4. Satchel (session-scoped secrets)
5. Prompt user (CLI-only, opt-in)
```

#### Observability Requirements

When a secret is resolved, log:
```
[SecretResolution] 'FLEET_SSH_PRIVATE_KEY'
  ├─ Source: vault (secrets.enc.json)
  ├─ Provider: VaultSecretProvider
  ├─ Cached: false (first access)
  └─ Grant: SecGrant<'FLEET_SSH_PRIVATE_KEY'> [auto-granted]
```

#### Design Questions

1. **When should auto-resolution occur?**
   - Option A: At `exec()` time (current approach with resolveChainSecrets)
   - Option B: At SSH step creation (`.ssh()` method)
   - Option C: Lazy - on first access (deferred resolution)

2. **Should environment variables be auto-checked?**
   - Pro: Python developers expect `os.environ` to work
   - Con: Security risk if secrets leak to env
   - Proposal: Opt-in with `{ allowEnv: true }` or naming convention (`MSET_SECRET_*`)

3. **How do we handle missing secrets?**
   - Current: Throw error at execution time
   - Proposal: Pre-flight check with suggestions from all providers

---

### 2. Lazy Grant Evaluation

**Current State**: Grants must be explicitly asserted before use:
```typescript
ctx.assertGrant(secGrant('API_KEY'));
const key = await ctx.getSecret('API_KEY');
```

**Target State**: If a secret is requested and exists in a known source, auto-grant and log the elevation.

#### Auto-Grant Resolution

```typescript
// Current (explicit)
ctx.assertGrant(secGrant('FLEET_SSH_PRIVATE_KEY'));
const key = await ctx.getSecret('FLEET_SSH_PRIVATE_KEY');

// Target (implicit with observability)
const key = await ctx.getSecret('FLEET_SSH_PRIVATE_KEY');
// Logs: [Grant] Auto-granted SecGrant<'FLEET_SSH_PRIVATE_KEY'> (source: vault)
```

#### Observability Requirements

```
[GrantElevation] Auto-granted SecGrant<'FLEET_SSH_PRIVATE_KEY'>
  ├─ Reason: Secret exists in vault
  ├─ Requested by: FluentChainBuilder.ssh()
  ├─ Context: ctx-12345
  └─ Warning: Explicit grants recommended for production
```

#### Security Considerations

- **Development mode**: Auto-grant with warning
- **Production mode**: Require explicit grants (fail-safe)
- **Audit trail**: All auto-grants recorded in AuditCollector

#### Design Questions

1. **Should auto-grants be mode-dependent?**
   - Development: Auto-grant with warning
   - Production: Require explicit (current behavior)

2. **How do we detect "development" vs "production"?**
   - `NODE_ENV` check
   - Explicit `{ autoGrant: true }` option
   - Presence of `.mset.dev` file

---

### 3. Topology Auto-Discovery

**Current State**: Topology must be manually defined:
```typescript
const graph = createTopologyGraph();
graph.addNode({ id: 'proxmox-1', type: 'host', ... });
graph.addEdge({ from: 'local', to: 'proxmox-1', method: 'ssh', ... });
```

**Target State**: For common patterns, topology is inferred from the fluent chain.

#### Inference Examples

```typescript
// Current: Must define graph + edges
await mset()
    .vault()
    .ssh('proxmox-1', { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
    .exec('hostname');

// With auto-discovery, the chain itself defines topology:
// local → proxmox-1 (ssh)
// No graph configuration needed for simple linear chains
```

#### When is explicit topology needed?

1. **Branching paths** (multiple routes to same destination)
2. **Cost-based routing** (prefer faster path)
3. **Edge metadata** (custom connection parameters)
4. **Shared infrastructure** (reuse across multiple chains)

#### Observability Requirements

```
[TopologyInference] Built path from chain
  ├─ Path: local → proxmox-1 → lxc-100 → docker:caddy
  ├─ Hops: 3
  ├─ Methods: [ssh, lxc, docker]
  └─ Note: For complex routing, define explicit TopologyGraph
```

#### My Perspective on Topology Auto-Discovery

**Recommendation**: The fluent API already captures enough information to infer topology. The `buildHopsFromChain()` function (added earlier) already does this - it converts chain steps directly to `ExecutorOptions.topologyPath`.

The main value of explicit topology graphs is:
1. **Discoverability** - "What hosts can I reach?"
2. **Path optimization** - "What's the fastest route?"
3. **Reusability** - Same graph for multiple operations

For single-use chains (most scripting use cases), auto-inference is ideal. For complex infrastructure, explicit graphs are better.

---

### 4. Vault Health Check (Preflight)

**Concept**: Before execution, validate that all required secrets exist and are accessible.

#### Implementation

```typescript
// Fluent API auto-preflight
await mset()
    .vault()  // Loads vault
    .ssh('proxmox-1', { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
    .preflight()  // NEW: Validates before execution
    .exec('hostname');

// Or automatic at exec() time
await mset({ preflight: true })
    .vault()
    .ssh('proxmox-1', { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
    .exec('hostname');  // Auto-preflight before execution
```

#### Preflight Checks

1. **Secrets existence** - All `keySecret` values resolvable
2. **Secrets accessibility** - Vault can be decrypted
3. **Host reachability** (optional) - DNS resolution, port check
4. **Grant eligibility** - Would grants be satisfiable

#### Preflight Output

```
[Preflight] Validating chain...
  ✓ Secret 'FLEET_SSH_PRIVATE_KEY' found in vault
  ✓ Host 'server-1.homelab.example' resolves (192.168.1.10)
  ⚠ Grant SecGrant<'FLEET_SSH_PRIVATE_KEY'> will be auto-granted (dev mode)
[Preflight] Ready to execute
```

---

### 5. Grant Suggestions

**Concept**: When a grant assertion fails, provide actionable suggestions.

#### Current Error

```
Error: SecGrant<'API_KEY'> not in context
```

#### Enhanced Error (with AgentDiagnosticError)

```
Error: SecGrant<'API_KEY'> not in context

Operation: ctx.getSecret('API_KEY')
Attempted: Grant lookup in context ctx-12345

Suggestions:
  1. Add explicit grant: ctx.assertGrant(secGrant('API_KEY'))
  2. Available grants in context: [SecGrant<'FLEET_SSH_PRIVATE_KEY'>]
  3. Secret 'API_KEY' exists in vault - consider auto-grant mode
  4. If using a provider, ensure it declares: .requires(secGrant('API_KEY'))

Context:
  - Current grants: 1
  - Providers requiring this grant: ProxmoxAPI
```

---

## Integration Analysis

### Existing Infrastructure

| Component | Purpose | Integration Point |
|-----------|---------|-------------------|
| `VaultSecretProvider` | Loads secrets from encrypted vault | Resolution chain source |
| `EnvSecretProvider` | Loads secrets from environment | Resolution chain source |
| `SecretsExtension` | Context extension for lazy resolution | Auto-resolution hook |
| `Observer.onSecretResolve` | Observation hook | Provenance logging |
| `AuditCollector.captureEvidence` | Audit trail | Grant elevation records |
| `AgentDiagnosticError` | Rich error messages | Grant suggestions |
| `buildHopsFromChain` | Chain → topology conversion | Auto-topology |

### New Components Needed

| Component | Purpose | Effort |
|-----------|---------|--------|
| `AutoSecretResolver` | Multi-source resolution with logging | Medium |
| `GrantElevationPolicy` | Rules for auto-granting | Low |
| `PreflightValidator` | Chain validation before execution | Low |
| `ProvenanceLogger` | Structured logging of resolution | Low |
| `GrantSuggestionEnricher` | Enhanced grant error messages | Low |

---

## Audience Considerations

### Python Scripters (Target: "Just Works")
- Auto-resolution from vault + env
- No grant ceremony required
- Clear error messages when things fail
- Minimal imports, maximum functionality

### TypeScript Developers (Target: Type Safety + Discovery)
- Full IntelliSense for all options
- Explicit types for grants
- Optional strict mode for production

### Provider Authors (Target: Zero Burden)
- No changes to provider implementation
- Auto-features handled by framework
- Clear documentation on when providers are invoked

### Security Auditors (Target: Full Traceability)
- Every auto-grant is logged
- Secret provenance recorded
- Production mode requires explicit grants
- Audit trail for compliance

---

## Proposed Implementation Phases

### Phase 1: Enhanced Observability (Foundation)
- Add `ProvenanceLogger` for secret resolution
- Integrate with existing `Observer.onSecretResolve`
- Structured logging with source attribution

### Phase 2: Auto-Resolution Chain
- Create `AutoSecretResolver` with priority chain
- Integrate into fluent API's `resolveChainSecrets()`
- Add `{ allowEnv: true }` option

### Phase 3: Grant Suggestions
- Enhance `Session.assertGrant` failure path
- List available grants and potential matches
- Integrate with `AgentDiagnosticError`

### Phase 4: Auto-Grant (Dev Mode)
- Add `GrantElevationPolicy` with mode detection
- Auto-grant with prominent warning in dev
- Fail-safe in production

### Phase 5: Preflight Validation
- Add `.preflight()` method to fluent API
- Optional auto-preflight at exec() time
- Comprehensive validation output

---

## Next Steps

1. **Review this document** - Are the design directions aligned with the vision?
2. **Prioritize phases** - Which features provide most value first?
3. **Prototype observability** - Start with logging/provenance as foundation
4. **Design auto-resolution API** - Finalize options and defaults

---

## Open Questions for Discussion

1. Should auto-grant elevation require a confirmation in interactive mode?
2. How verbose should provenance logging be by default?
3. Should env variable secrets require a naming convention (e.g., `MSET_SECRET_*`)?
4. Is `.preflight()` better as explicit method or automatic with option?
5. How do we balance "batteries included" with "explicit is better than implicit"?
