# Battle-Tested Feature Parity Requirements

> **Source**: Extracted from 11 historical development journeys and case studies
> **Total LOC Reviewed**: 6000+ lines of real-world usage documentation
> **Critical Workloads Identified**: 22 patterns
> **Friction Points Catalogued**: 55+
> **Documents Reviewed**: educational-telemetry, execstream, k3s-homelab, secrets-bootstrap, stategrant-auditing, batteries-included, poc-to-enterprise-secrets, fluent-provider-composition, zero-to-one-homelab, antigravity-deployment, antigravity-zero-to-one

---

## Critical Workload Patterns

These are the real-world operations that the fluent client enabled during actual production deployments.

### 1. Multi-Hop SSH Navigation

**Case Study**: K3s Homelab, Antigravity Deployment
**Pattern**: `ssh('jump') → ssh('target') → pct(vmid) → exec`

```typescript
// What worked:
await mset().ssh('proxmox-1').ssh('proxmox-2').exec('pct exec 200 -- hostname');

// What was broken:
await mset().ssh('proxmox-1').ssh('proxmox-2').pct(200).exec('hostname');
// Always returned exit 255 - .pct() method unreliable through chains
```

**Must Preserve**: Multi-hop SSH chains work reliably
**Must Fix**: `.pct()` fluent method must work identically to `pct exec vmid --`

---

### 2. Long-Running Command Support

**Case Study**: Antigravity Deployment (Discovery: SSH Timeout)
**Pattern**: Commands >30s get killed with SIGTERM (signal 15)

**Workaround Used**:
```typescript
// nohup + polling pattern
await exec('nohup docker save image:tag -o /tmp/file.tar > /tmp/log 2>&1 &');
for (let i = 0; i < 60; i++) {
    await sleep(5000);
    const size = await exec('stat -c %s /tmp/file.tar');
    if (size === lastSize && stableCount++ >= 3) break;
}
```

**Must Preserve**: Background command execution
**Must Add**: `longRunning: true` option that handles nohup/polling automatically

---

### 3. execScript() for Multi-Line Commands

**Case Study**: K3s Homelab (Discovery 9)
**Problem**: Multi-line shell commands break through SSH hops
**Solution Implemented**: Base64 encode + single-quote protection

```typescript
// Implemented: execScript() in FluentChainBuilder
const b64 = Buffer.from(script, 'utf-8').toString('base64');
const command = `echo '${b64}' | base64 -d | bash -s`;
```

**Must Preserve**: `execScript()` must work through arbitrary SSH chain depth
**Critical**: Must use single quotes (double quotes cause shell expansion bugs)

---

### 4. PTY Support for Interactive Scripts

**Case Study**: K3s Homelab (Discovery 6)
**Problem**: Community scripts require TTY for whiptail dialogs
**Solution Implemented**: `pty: boolean | PtyOptions` in ExecOptions

```typescript
interface ExecOptions {
    pty?: boolean | PtyOptions;
}
interface PtyOptions {
    enabled: boolean;
    term?: string;      // default: 'xterm-256color'
    cols?: number;
    rows?: number;
}
```

**Must Preserve**: PTY mode via `ssh -t -t`
**Note**: stdout/stderr merged in PTY mode (documented trade-off)

---

### 5. Cross-Host File Transfer

**Case Study**: Antigravity Deployment (Discovery: Transfer Timing)
**Problem**: SCP through nohup loses SSH agent context
**Solution Used**: HTTP server pattern

```typescript
// Start HTTP server on source
await exec('cd /tmp && nohup python3 -m http.server 8888 > /tmp/http.log 2>&1 &');
// Download on target
await exec(`curl -o /tmp/file http://${sourceIp}:8888/file &`);
// Wait and cleanup
await exec('pkill -f "python3 -m http.server 8888"');
```

**Must Add**: `transferFile(source, dest)` method that:
- Detects cross-host topology
- Uses appropriate method (scp, http, rsync)
- Shows progress for large files

---

### 6. Vault Secret Resolution

**Case Study**: DX Friction Debugging (Friction 1-4)
**Problems**:
- Silent failure when vault path wrong
- No indication which secrets resolved vs missing
- projectRoot defaults to cwd (breaks in subdirs)

**Must Fix**: Error messages must include vault path, key count, and available keys
**Must Add**: Walk up directory tree to find secrets.enc.json (like Git finds .git)

---

### 7. K3s Cluster Operations

**Case Study**: Zero-to-One Homelab
**Workloads**:
- pct create with nesting flags
- K3s server install
- Token retrieval
- Agent join with token
- kubectl operations through pct exec

**Critical Discovery**: Ubuntu 22.04 required (not Alpine) for cgroup v2 compatibility
**Must Document**: Container OS requirements for common workloads

---

### 8. containerd Image Import

**Case Study**: Antigravity Deployment (Discovery 7-9)
**Pattern**: docker save → transfer → k3s ctr images import

**Challenges**:
- 3GB+ files trigger SSH timeout
- Sequential transfer timing issues
- Truncated files from incomplete transfers

**Must Add**: `longRunning: true` + progress feedback for large operations

---

## Friction Points by Category

### Silent Failures (Must Fix)

| ID | Problem | Case Study | Resolution |
|----|---------|------------|------------|
| SF-1 | Empty stdout with exitCode 0 when command fails | Zero-to-One | Add structured result with explicit status |
| SF-2 | `curl \| sh` fails silently if curl missing | Antigravity ZtO | Pre-flight tool checks |
| SF-3 | Vault resolution returns 0 keys without error | DX Friction | Include vault path in error |
| SF-4 | Token retrieval returns empty, no error raised | Zero-to-One | Error on empty critical values |
| SF-5 | Secret not found gives generic message | DX Friction | Show available keys, vault path |

### Command Execution (Must Preserve + Enhance)

| ID | Capability | Status | Enhancement |
|----|------------|--------|-------------|
| CE-1 | exec(cmd) | ✅ Working | Add structured result |
| CE-2 | execScript(script) | ✅ Working | Document single-quote requirement |
| CE-3 | execStream(cmd) | ⚠️ Local only | Add multi-hop streaming |
| CE-4 | pty option | ✅ Working | Already implemented |
| CE-5 | timeout option | ❌ Missing | Add per-command timeout |
| CE-6 | longRunning option | ❌ Missing | Auto nohup+poll pattern |

### Navigation (Must Fix)

| ID | Problem | Impact |
|----|---------|--------|
| NV-1 | .pct() returns exit 255 through SSH chains | Lost type safety, inconsistent API |
| NV-2 | .docker() untested through multi-hop | Unknown reliability |
| NV-3 | No progress for navigation operations | User doesn't know status |

### File Operations (Must Add)

| ID | Capability | Current Status |
|----|------------|----------------|
| FO-1 | transferFile(src, dst) | ❌ Missing |
| FO-2 | Push file to LXC | ❌ Manual `pct push` |
| FO-3 | Pull file from LXC | ❌ Manual `pct pull` |
| FO-4 | Progress callback | ❌ Missing |
| FO-5 | Auto method selection (scp/http/rsync) | ❌ Missing |

### Diagnostics (Must Preserve)

| ID | Capability | Provider |
|----|------------|----------|
| DX-1 | logs() | DiagnosticsProvider |
| DX-2 | diagnosticSnapshot() | DiagnosticsProvider |
| DX-3 | hasCommands() | SystemProvider |
| DX-4 | service().restart() | SystemProvider |
| DX-5 | rebootAndWait() | SystemProvider |

---

## Provider Capabilities Required

Based on actual workloads:

### ExecProvider (P0)
- exec(cmd)
- execScript(script)
- pty option
- timeout option (NEW)
- longRunning option (NEW)

### NavigationProvider (P0)
- ssh(host) - must work multi-hop
- pct(vmid) - MUST FIX exit 255 bug
- docker(container)

### TransferProvider (P1)
- relay(src, dst) - existing
- push(local, remote) - NEW
- pull(remote, local) - NEW
- transferFile(source, dest, options) - NEW cross-host

### DiagnosticsProvider (P1)
- logs(options)
- diagnosticSnapshot()
- checkTls(host) - NEW

### SystemProvider (P2)
- hasCommands(...cmds)
- service(name).restart()
- rebootAndWait()
- installPackages(pkgs) - NEW

### ModeProvider (P0)
- promoteTo(mode)
- promoteToMock()
- getCurrentMode()

### HelmProvider (P1) - NEW
- install(chart, options)
- addRepo(name, url)
- status(release)

### NetworkDiagnosticsProvider (P2) - NEW
- checkTls(host)
- checkDns(host)
- testHttps(url)

---

## Workload-Specific Test Cases

These represent the actual operations performed during case studies:

### Test: K3s Cluster Bootstrap
```typescript
// Must work:
await mset()
    .ssh('proxmox-1')
    .ssh('proxmox-2')
    .exec('pct exec 200 -- curl -sfL https://get.k3s.io | sh');

// With verification:
const nodes = await mset()
    .ssh('proxmox-1').ssh('proxmox-2')
    .exec('pct exec 200 -- kubectl get nodes -o json');
```

### Test: Long-Running Image Transfer
```typescript
// Must complete without timeout:
await mset()
    .ssh('proxmox-1')
    .exec('docker save image:tag -o /tmp/image.tar', { longRunning: true });
// Duration: 2-3 minutes for 3GB image
```

### Test: execScript Through 2-Hop SSH
```typescript
const script = `#!/bin/bash
SHIM_DIR=$(mktemp -d)
echo 'test' > $SHIM_DIR/file
cat $SHIM_DIR/file
`;
const result = await mset()
    .ssh('proxmox-1').ssh('proxmox-4')
    .execScript(script);
// Must output: test
```

### Test: Vault Resolution with Helpful Error
```typescript
// When secret not found, error must include:
// - Full vault path attempted
// - Number of keys in vault
// - Sample of available keys
await mset().vault().ssh('host').exec('cmd');
// Error: Secret 'UNKNOWN' not found.
//   Vault: /path/to/secrets.enc.json (22 keys)
//   Available: FLEET_SSH_PRIVATE_KEY, API_TOKEN, ...
```

---

## Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Multi-hop SSH works | All case study patterns | Manual test suite |
| .pct() exit 255 fixed | 0 failures | Automated test |
| execScript 2-hop works | Exit 0 on all tests | Automated test |
| Long-running commands complete | No SIGTERM | 3GB transfer test |
| Vault errors helpful | All 5 context pieces | Unit test |
| All 22 workloads supported | 22/22 | Checklist |

---

## Additional Discoveries from Remaining Documents

### 9. Clean Break Migration Pattern

**Case Study**: fluent-provider-composition
**Philosophy**: Remove old methods entirely, not deprecate

```typescript
// ❌ Old pattern (REMOVED, not deprecated)
await mset().ssh('host').logs({ lines: 50 });

// ✅ New pattern (only way)
await mset().ssh('host').use(DiagnosticsProvider).logs({ lines: 50 });
```

**Rationale**:
- Pit of Success: New devs find only the correct way
- No misleading `@deprecated` breadcrumbs
- Clean codebase: -400 lines of duplicate code
- Internal tooling can break without external impact

---

### 10. Provider Composition Infrastructure

**Case Study**: fluent-provider-composition
**Pattern**: TypeScript conflict detection at compile time

```typescript
// Compile-time conflict detection
type HasConflict<A, B> = Extract<keyof A, keyof B> extends never ? false : true;

// Proxy for lazy provider attachment
return new Proxy(chain, {
    get(target, prop) {
        if (prop in target) return target[prop];
        // Find provider with this method...
    }
});
```

**TypeScript Pitfalls Documented**:
- Use `PromiseLike<T>` not `Promise<T>` for thenables
- Check generic constraints in imported types: `IContext<G extends Grant>`
- Complex type casts need `unknown` intermediate: `as unknown as T`

---

### 11. Silent Curl Failure (Ubuntu 22.04)

**Case Study**: antigravity-zero-to-one (Discovery 3)
**Problem**: `curl | sh` fails silently if curl missing

```bash
# This exits 0 even though curl doesn't exist!
curl -sfL https://get.k3s.io | sh -s - agent ...
# sh receives no input, exits 0
```

**Must Add**: Pre-flight checks for required tools:
```bash
which curl || (apt-get update && apt-get install -y curl)
```

---

### 12. PVC Node Affinity Lock

**Case Study**: antigravity-zero-to-one (Discovery 6)
**Problem**: local-path-provisioner locks PVCs to first node

```
PVC: config-antigravity-0 → PV on k3s-server-1 → Pod CAN schedule
PVC: config-antigravity-1 → PV on k3s-server-1 → Pod CANNOT (anti-affinity)
```

**Solution**: Delete PVCs when adding nodes, recreate StatefulSet
**Must Document**: Storage class node affinity behavior

---

### 13. StatefulSet Per-Pod Services

**Case Study**: antigravity-zero-to-one
**Pattern**: Select specific pods via automatic labels

```yaml
apiVersion: v1
kind: Service
metadata:
  name: antigravity-0
spec:
  selector:
    statefulset.kubernetes.io/pod-name: antigravity-0
```

---

### 14. Layers Architecture Pattern

**Case Study**: k3s-homelab
**Philosophy**: Leverage, don't replace existing tools

```
LAYER 3: Professional Tooling (k3sup, Ansible)
LAYER 2: Community Scripts (Proxmox VE Helper Scripts)
LAYER 1: MSET 01 Client (Orchestration Layer)
LAYER 0: Bare Infrastructure (Proxmox hosts with SSH)
```

**Key Insight**: 01 client adds type safety, audit trails, multi-hop connectivity, and vault secrets — doesn't replace battle-tested tools.

---

### 15. PATH Shadowing Whiptail Bypass

**Case Study**: k3s-homelab (Discovery 10)
**Pattern**: Intercept whiptail at execution layer via PATH

```bash
SHIM_DIR=$(mktemp -d)
echo '#!/bin/bash
case "$*" in
  *--menu*) echo "2" ;;      # Select option 2
  *--inputbox*CTID*) echo "200" ;;
  *) exit 0 ;;
esac' > "$SHIM_DIR/whiptail"
chmod +x "$SHIM_DIR/whiptail"
export PATH="$SHIM_DIR:$PATH"
```

**Limitation**: Requires exhaustive prompt mapping for each script variant (28-step wizard).

---

## Additional Friction Points

### From zero-to-one-homelab

| ID | Problem | Impact |
|----|---------|--------|
| ZH-1 | Silent command failures (empty stdout, exit 0) | Can't distinguish success from failure |
| ZH-2 | Multi-line SSH commands break | Hours of debugging |
| ZH-3 | No command output streaming | Can't tell if hung or running |
| ZH-4 | cgroup v2 / Alpine incompatibility | K3s crashes after start |
| ZH-5 | /dev/kmsg not persisting | Kubelet fails on restart |
| ZH-6 | Empty token retrieval, no error | Agents join with empty token |
| ZH-7 | IP detection unreliable | hostname -i returns 127.0.1.1 |
| ZH-8 | Trace mode vs execute mode divergence | Mock vault behaves differently |
| ZH-9 | Project root detection fails in subdirs | VaultSecretProvider can't find secrets.enc.json |
| ZH-10 | No structured result objects | Must manually JSON.parse() stdout |

### From antigravity-zero-to-one

| ID | Problem | Impact |
|----|---------|--------|
| AZ-1 | K3s agents not joining (curl missing) | Silent install failures |
| AZ-2 | Pods stuck in Pending (PVC affinity) | Must delete PVCs when nodes change |
| AZ-3 | Image not on agent nodes | ErrImageNeverPull |
| AZ-4 | SSH timeout on large operations | Exit 255 on 3GB transfers |
| AZ-5 | Transfer timing issues (nohup race) | Truncated files |

### From fluent-provider-composition

| ID | Problem | Impact |
|----|---------|--------|
| FC-1 | ExecThenable vs Promise type mismatch | Use PromiseLike, not Promise |
| FC-2 | IContext<G> generic constraint | Must check imported type constraints |
| FC-3 | sed more reliable than replace_file_content for large removals | Tooling limitation |

---

## Recommended Implementation Order

Based on frequency of occurrence across case studies:

1. **P0 Critical (blocks all workloads)**
   - Fix `.pct()` exit 255 bug
   - Add `longRunning: true` option
   - Improve vault error messages

2. **P1 High (major pain points)**
   - Add `transferFile()` cross-host method
   - Add progress feedback for long operations
   - Pre-flight tool checks (curl, etc.)

3. **P2 Medium (DX improvements)**
   - Structured result objects (`.json()`, `.lines()`)
   - Project root directory walking
   - Timeout per-command option

4. **P3 Low (nice to have)**
   - Multi-hop streaming
   - Trace/execute mode parity
   - Additional pre-flight checks

