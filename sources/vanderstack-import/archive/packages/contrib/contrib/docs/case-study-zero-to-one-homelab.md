# Zero to One: Homelab Bootstrap Journey

> **A case study demonstrating how the 01 client enables going from bare Proxmox hosts to a fully operational K3s cluster using only industry-standard tools**

---

## Table of Contents

1. [The Vision](#the-vision)
2. [Architecture Overview](#architecture-overview)
3. [The Runbook Package](#the-runbook-package)
4. [Phase 0: The Nuke](#phase-0-the-nuke)
5. [Phase 1: Bootstrap Docker LXC](#phase-1-bootstrap-docker-lxc)
6. [Phase 2: Infrastructure Tools](#phase-2-infrastructure-tools)
7. [Phase 3: K3s Cluster Deployment](#phase-3-k3s-cluster-deployment)
8. [Phase 4: Workloads](#phase-4-workloads)
9. [Phase 5: Teardown Bootstrap](#phase-5-teardown-bootstrap)
10. [Developer Friction & Pain Points](#developer-friction--pain-points)
11. [Lessons Learned](#lessons-learned)
12. [Future Improvements](#future-improvements)
13. [Final Results](#final-results)

---

## The Vision

**Starting Point**: Bare Proxmox hosts with nothing but SSH access
**Ending Point**: Fully operational K3s cluster with Sealed Secrets and workloads
**Only Tool Required**: The 01 client

This case study demonstrates the 01 client's value proposition: **a single tool that orchestrates your entire infrastructure from zero**.

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  STARTING STATE: Bare Proxmox Hosts                                         │
│                                                                              │
│  ┌─────────────┐      ┌─────────────┐ ┌─────────────┐ ┌─────────────┐       │
│  │ Antigravity │ SSH  │ Proxmox 2   │ │ Proxmox 3   │ │ Proxmox 4   │       │
│  │ (on P1)     │─────►│ (empty)     │ │ (empty)     │ │ (empty)     │       │
│  │             │      │             │ │             │ │             │       │
│  │ ┌─────────┐ │      │  No LXCs    │ │  No LXCs    │ │  No LXCs    │       │
│  │ │01 Client│ │      │             │ │             │ │             │       │
│  │ └─────────┘ │      │             │ │             │ │             │       │
│  └─────────────┘      └─────────────┘ └─────────────┘ └─────────────┘       │
└─────────────────────────────────────────────────────────────────────────────┘

                                    │ zerotoone({ mode: 'execute' })
                                    ▼

┌─────────────────────────────────────────────────────────────────────────────┐
│  FINAL STATE: K3s Cluster Running (Ubuntu 22.04)                            │
│                                                                              │
│  ┌───────────────┐ ┌───────────────┐ ┌───────────────┐                      │
│  │ P2: CT 200    │ │ P3: CT 201    │ │ P4: CT 202    │                      │
│  │ k3s-server-1  │ │ k3s-agent-1   │ │ k3s-agent-2   │                      │
│  │ ◆ Ready       │ │ ◆ Ready       │ │ ◆ Ready       │                      │
│  │               │ │               │ │               │                      │
│  │ • K3s control │ │ • K3s agent   │ │ • K3s agent   │                      │
│  │ • Sealed Sec  │ │ • Workloads   │ │ • Workloads   │                      │
│  │ • Tailscale   │ │               │ │               │                      │
│  └───────────────┘ └───────────────┘ └───────────────┘                      │
│                                                                              │
│  Bootstrap CT 100 → DESTROYED (no longer needed)                            │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## The Runbook Package

The Zero to One journey is implemented as `@mset/runbook-zero-to-one`:

```typescript
import { zerotoone } from '@mset/runbook-zero-to-one';

// Trace mode - validate without execution
await zerotoone({ mode: 'trace', exportPlan: 'plan.md' });

// Execute mode - deploy everything
await zerotoone({ mode: 'execute', pauseAtGates: true });
```

### Package Structure

```
packages/runbooks/zero-to-one/
├── src/
│   ├── cli.ts           # CLI entry point with --mode trace/execute
│   ├── runner.ts        # Core orchestration with gates
│   ├── types.ts         # TypeScript interfaces
│   ├── index.ts         # Package exports
│   └── phases/
│       ├── phase0-nuke.ts        # Destroy existing containers
│       ├── phase1-bootstrap.ts   # Create Docker LXC for tooling
│       ├── phase2-infra.ts       # Install Terraform/kubectl/Helm
│       ├── phase3-k3s.ts         # Deploy K3s cluster
│       ├── phase4-workloads.ts   # Sealed Secrets, Tailscale
│       └── phase5-teardown.ts    # Clean up bootstrap
├── package.json
├── tsconfig.json
└── README.md
```

---

## Phase 0: The Nuke

Destroy existing K3s containers to start fresh:

```typescript
for (const { hosts, containers } of destroyList) {
    for (const vmid of containers) {
        await ctx.exec(hosts, `pct stop ${vmid} 2>/dev/null || true`);
        await ctx.exec(hosts, `pct destroy ${vmid} --force 2>/dev/null || true`);
    }
}
```

---

## Phase 1: Bootstrap Docker LXC

Creates CT 100 with Docker for infrastructure tooling:

```typescript
await ctx.exec(hosts, `pct create 100 ${template} --hostname bootstrap-docker --cores 2 --memory 2048 --rootfs local-lvm:10 --net0 name=eth0,bridge=vmbr0,ip=dhcp --features nesting=1,keyctl=1 --unprivileged 0`);
```

---

## Phase 2: Infrastructure Tools

Installs Terraform, kubectl, Helm, and Git inside CT 100.

---

## Phase 3: K3s Cluster Deployment

> [!CAUTION]
> **Ubuntu 22.04 is REQUIRED.** Alpine has cgroup v2 compatibility issues that prevent K3s from starting.

### Critical Configuration

```typescript
// Ubuntu 22.04 - NOT Alpine
await ctx.exec(nodeHosts, `pveam download local ubuntu-22.04-standard_22.04-1_amd64.tar.zst`);

// K3s with required flags
await ctx.exec(hosts, `pct exec 200 -- sh -c "curl -sfL https://get.k3s.io | sh -s - server --disable traefik --write-kubeconfig-mode=644 --kubelet-arg=feature-gates=KubeletInUserNamespace=true"`);
```

---

## Phase 4: Workloads

Deploys Sealed Secrets, Tailscale namespace, and Antigravity namespace.

---

## Phase 5: Teardown Bootstrap

Destroys CT 100 after K3s cluster is verified healthy.

---

## Developer Friction & Pain Points

> [!IMPORTANT]
> This section documents the **real challenges** encountered during development. These represent opportunities to improve the 01 client and related tooling.

### 1. Silent Command Failures

**Problem**: Commands that fail often return empty stdout/stderr with exit code 0.

```typescript
// This returned empty even though it failed
const result = await ctx.exec(hosts, `pct exec 200 -- kubectl get nodes`);
console.log(result.stdout); // Empty string - was it success or failure?
```

**Impact**: 
- Runbook appeared to succeed when K3s wasn't installed
- No way to distinguish "command ran but returned nothing" from "command failed silently"
- Required creating many debug scripts to diagnose issues

**Recommendation**: Commands should return structured results with explicit success/failure indicators.

---

### 2. Multi-line SSH Commands Break

**Problem**: Commands with newlines and backslashes don't work through double SSH hops.

```typescript
// BROKEN: Multi-line commands through SSH chains
await ctx.exec(hosts, `pct exec 200 -- sh -c '
apk add curl
curl -sfL https://get.k3s.io | sh
'`);

// WORKS: Separate single-line commands
await ctx.exec(hosts, `pct exec 200 -- apk add curl`);
await ctx.exec(hosts, `pct exec 200 -- sh -c "curl -sfL https://get.k3s.io | sh"`);
```

**Impact**: Hours of debugging why commands weren't executing. The command appeared to run but did nothing.

**Root Cause**: Shell escaping through `ssh -> ssh -> pct exec -> sh -c` layers corrupts newlines.

---

### 3. No Command Output Streaming

**Problem**: Long-running commands (like K3s install) show no output until completion.

**Impact**:
- Can't distinguish between "still running" and "hung"
- No progress feedback for multi-minute operations
- Had to add manual `sleep` commands and check logs separately

**Recommendation**: Stream stdout/stderr in real-time for long operations.

---

### 4. cgroup v2 / Alpine Incompatibility

**Problem**: Alpine Linux has cgroup v2 issues preventing K3s from running in LXC.

```
Error: failed to start ContainerManager: cgroup [kubepods] has some missing 
controllers: cpu, cpuset, hugetlb, memory, pids
```

**Impact**: Multiple failed deployment attempts with cryptic errors. K3s service would start but immediately crash.

**Discovery Process**:
1. Runbook completed "successfully"
2. kubectl returned empty
3. K3s logs showed cgroup errors
4. Spent hours trying various flags (`--cgroups-per-qos=false`, etc.)
5. Case study research revealed Ubuntu 22.04 was required

**Lesson**: Template/OS choice has dramatic downstream effects that aren't obvious until runtime.

---

### 5. /dev/kmsg Not Persisting

**Problem**: `/dev/kmsg` symlink created during container init disappears after K3s restarts.

```
Error: failed to run Kubelet: open /dev/kmsg: no such file or directory
```

**Impact**: K3s would start once, crash, restart, and fail because `/dev/kmsg` was gone.

**Solution**: Create `/dev/kmsg` immediately before K3s install in the same shell command.

---

### 6. Empty Token Retrieval

**Problem**: Getting the K3s join token returned empty string, but no error was raised.

```typescript
const tokenResult = await ctx.exec(hosts, `pct exec 200 -- cat /var/lib/rancher/k3s/server/token`);
const token = tokenResult.stdout.trim(); // Empty - but why?
```

**Impact**: Agents were deployed with `--token ""` which obviously fails, but the runbook continued as if successful.

**Recommendation**: Error on empty/null critical values rather than proceeding silently.

---

### 7. IP Detection Unreliable

**Problem**: Different methods for getting container IP return different (sometimes wrong) results.

| Method | Result |
|--------|--------|
| `hostname -i` | `127.0.1.1` (wrong) |
| `hostname -I` | Works but includes multiple IPs |
| `ip route get 1` | Most reliable |
| `ip addr show eth0` | Works with proper parsing |

**Impact**: Agents tried to connect to `127.0.1.1:6443` or empty IP addresses.

---

### 8. Trace Mode vs Execute Mode Divergence

**Problem**: Trace mode uses mock vault, but some code paths behaved differently with mocks.

**Impact**: Trace mode would complete successfully, but execute mode would fail in unexpected places because of vault resolution differences.

---

### 9. Project Root Detection

**Problem**: `VaultSecretProvider` failed when runbook was executed from its own package directory.

```typescript
// Wrong: Uses current directory
const projectRoot = process.cwd();

// Right: Search upward for secrets.enc.json
function findProjectRoot(start: string): string {
    let current = start;
    while (current !== '/') {
        if (fs.existsSync(path.join(current, 'secrets.enc.json'))) {
            return current;
        }
        current = path.dirname(current);
    }
    return start;
}
```

---

### 10. No Structured Result Objects

**Problem**: `ctx.exec()` returns `{ stdout, stderr, exitCode }` but there's no type-safe way to parse structured output.

```typescript
// Want to do this:
const nodes = await ctx.exec(hosts, `kubectl get nodes -o json`);
const parsed = nodes.json(); // Doesn't exist

// Have to do this:
const nodesResult = await ctx.exec(hosts, `kubectl get nodes -o json`);
try {
    const parsed = JSON.parse(nodesResult.stdout);
} catch (e) {
    // stdout was empty or malformed - no indication why
}
```

---

## Lessons Learned

### Technical Lessons

1. **Ubuntu 22.04 > Alpine for K3s in LXC** — cgroup v2 compatibility issues make Alpine unusable
2. **Use single-line commands** — Multi-line shell scripts break through SSH chains
3. **Create `/dev/kmsg` inline** — Must exist when K3s service starts, not just once at boot
4. **Separate commands for reliability** — Each `pct exec` should do one thing
5. **Template download is not idempotent** — Check before download, handle missing templates gracefully
6. **IP detection is fragile** — Use multiple fallback methods
7. **Container init takes time** — Wait after `pct start` before running commands

### Process Lessons

1. **Build debug scripts early** — They're invaluable for diagnosing issues
2. **Check existing case studies** — The answer was already documented
3. **Don't trust silent success** — Verify state after operations
4. **Idempotency requires destroy-first** — Can't reliably update, must recreate
5. **Test full cycle frequently** — Partial tests miss integration issues

### Client Improvement Opportunities

| Gap | Current State | Ideal State |
|-----|---------------|-------------|
| **Command output** | Empty = success or failure? | Structured result with explicit status |
| **Streaming** | Wait until complete | Real-time stdout/stderr |
| **Error handling** | Continue on empty results | Fail fast with context |
| **Diagnostics** | Manual log inspection | Built-in debug capture |
| **JSON parsing** | Manual `JSON.parse()` | `.json()` method on results |

---

## Future Improvements

### Runbook Enhancements

1. **Add health checks** — Verify K3s API responds before proceeding
2. **Token validation** — Error if token is empty
3. **IP validation** — Error if IP looks wrong (127.x, empty)
4. **Retry logic** — Retry failed operations with exponential backoff

### Client Enhancements

1. **Streaming output** — Real-time logs for long commands
2. **Structured results** — `result.json()`, `result.lines()`, etc.
3. **Fail-fast mode** — Option to stop on first error
4. **Debug capture** — Auto-save logs on failure

---

## Final Results

### Execution Summary

| Metric | Value |
|--------|-------|
| **Total Duration** | ~322 seconds |
| **Phases Completed** | 6/6 |
| **Container Template** | Ubuntu 22.04 |
| **Containers Created** | 3 (k3s-server-1, k3s-agent-1, k3s-agent-2) |
| **K3s Version** | v1.34.3+k3s1 |

### Final Cluster State

```
NAME           STATUS   ROLES           AGE     VERSION
k3s-server-1   Ready    control-plane   4m9s    v1.34.3+k3s1
k3s-agent-1    Ready    <none>          2m33s   v1.34.3+k3s1
k3s-agent-2    Ready    <none>          110s    v1.34.3+k3s1
```

### Workloads Deployed

- ✅ Sealed Secrets Controller
- ✅ Tailscale namespace prepared
- ✅ Antigravity namespace created

### Commits

| SHA | Description |
|-----|-------------|
| `fd748a7` | feat: add Zero to One orchestration runbook package |
| `a393c5a` | fix(runbook): use mock vault in trace mode |
| `8da7874` | fix(runbook): simplify Phase 1 to use direct pct create |
| `d45b020` | fix(runbook): use single-line pct create to fix SSH escaping |
| `a48729f` | fix(runbook): ensure Alpine template exists |
| `71ecd50` | fix: use Ubuntu 22.04 for K3s LXC containers |

---

*Status: ✅ Complete and Verified*
*Last Updated: 2026-01-03*
