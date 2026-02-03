# Antigravity Full Lifecycle Deployment Journey

> **The final step: From empty K3s cluster to bootstrapped 01 client instance**

This case study documents deploying Antigravity to K3s with persistent storage and automatic secrets bootstrap, closing the loop on the zero-to-one workflow.

---

## Executive Summary

| Phase | Status | Notes |
|-------|--------|-------|
| Image Export (docker save) | ✅ Complete | Used nohup pattern for 3.5GB export |
| Image Transfer (P1→P2) | ✅ Complete | Used Python HTTP server pattern |
| Image Import (containerd) | ✅ Complete | Used nohup pattern |
| StatefulSet Deployment | ❌ Blocked | LXC sysctl permission issue |
| Secrets Bootstrap | ⏳ Pending | Waiting for pod creation |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  ORCHESTRATOR (Current Antigravity on Proxmox 1)                             │
│                                                                              │
│  1. Export image from Docker: docker save antigravity:alpha-4                │
│  2. Transfer to K3s nodes: HTTP server → curl                               │
│  3. Create K8s Secret from vault secrets                                     │
│  4. Apply StatefulSet manifest                                               │
│  5. Wait for pod ready, inject bootstrap                                     │
└─────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│  K3S CLUSTER (Proxmox 2/3/4)                                                 │
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │  StatefulSet: antigravity (replicas: 1)                              │    │
│  │                                                                       │    │
│  │  • Pod: antigravity-0                                                 │    │
│  │    ├── Image: docker.io/library/antigravity:alpha-4 (Never pull)    │    │
│  │    ├── envFrom: secretRef: antigravity-secrets                       │    │
│  │    ├── Volume: /config → PVC (20Gi)                                  │    │
│  │    └── Volume: /dev/shm → emptyDir Memory (2Gi)                      │    │
│  │                                                                       │    │
│  │  • Service: antigravity (headless for StatefulSet)                   │    │
│  │  • Ingress: Tailscale class → external access                        │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Critical Discovery: Long-Running Command Timeout

### The Problem

The 01 client SSH executor has an implicit timeout for command execution. Commands that take longer than ~30-60 seconds are killed with **SIGTERM (signal 15)**.

```
Exit: 1
STDERR: Killed by signal 15.
```

### Affected Operations

| Operation | Size/Duration | Symptom |
|-----------|---------------|---------|
| `docker save` (3.5GB) | 2-3 minutes | Killed by signal 15 |
| `scp` large files | 5+ minutes | Killed by signal 15 |
| `k3s ctr images import` | 1-2 minutes | Killed by signal 15 |

### Solution: nohup Pattern

Start long-running commands in background with nohup, then poll for completion:

```typescript
// Start in background
await runOnHost('nohup docker save image:tag -o /tmp/file.tar > /tmp/log 2>&1 &');

// Poll for completion by checking file size stability
for (let i = 0; i < 60; i++) {
    await new Promise(r => setTimeout(r, 5000));
    const size = await runOnHost('stat -c %s /tmp/file.tar');
    if (size === lastSize && stableCount++ >= 3) break;
    lastSize = size;
}
```

### DX Improvement Needed

> [!IMPORTANT]
> The 01 client needs a `longRunning: true` option for `exec()` that automatically:
> 1. Wraps command in nohup
> 2. Polls for completion via file marker or process check
> 3. Returns stdout/stderr from log file

---

## Critical Discovery: Inter-Host File Transfer

### The Problem

SCP between hosts (P1→P2) requires SSH key authentication. When executed via nohup, the SSH agent context is lost.

```typescript
// This fails because nohup loses SSH agent
await runOnP1('nohup scp /tmp/file root@P2:/tmp/ &');
```

### Solution: HTTP Server Pattern

Use Python's built-in HTTP server for cross-host file transfer:

```typescript
// Start HTTP server on source host
await runOnP1('cd /tmp && nohup python3 -m http.server 8888 > /tmp/http.log 2>&1 &');

// Download on target host
await runOnP2(`curl -o /tmp/file http://${p1Ip}:8888/file &`);

// Poll for download completion
// ... check file size ...

// Stop HTTP server
await runOnP1('pkill -f "python3 -m http.server 8888"');
```

### DX Improvement Needed

> [!IMPORTANT]
> The 01 client needs a `transferFile(source, dest)` method that:
> 1. Detects cross-host topology
> 2. Uses appropriate transfer method (scp, http, rsync)
> 3. Handles authentication automatically
> 4. Shows progress for large files

---

## Critical Discovery: LXC Sysctl Permissions

### The Problem

K3s running in LXC cannot create pod sandboxes due to sysctl permission restrictions:

```
runc create failed: unable to start container process:
error during container init: open sysctl net.ipv4.ip_unprivileged_port_start file:
reopen fd 8: permission denied
```

This affects **all pods**, not just Antigravity.

### Root Cause

The LXC container (CT 200) lacks the required capabilities for Kubernetes to modify sysctl settings inside containers.

### Solution

Add to `/etc/pve/lxc/200.conf` on Proxmox 2 host:

```
lxc.mount.auto: proc:rw sys:rw
lxc.apparmor.profile: unconfined
```

Or use pct features:

```bash
pct set 200 --features nesting=1,fuse=1,keyctl=1,mount=nfs;cifs
pct reboot 200
```

---

## Implementation Scripts

### Completed Scripts

| Script | Purpose | Pattern Used |
|--------|---------|--------------|
| `export-image-nohup.ts` | Export image from P1 Docker | nohup + polling |
| `complete-transfer.ts` | Transfer P1→P2→CT200 | HTTP server |
| `test-import.ts` | Import to containerd | nohup + polling |
| `deploy-statefulset.ts` | Create namespace + StatefulSet | Direct kubectl |

### Recommended Consolidated Script

All scripts should be merged into a single `deploy-antigravity-production.ts` that:

1. **Phase 1: Image** — Check if image exists, export/transfer if not
2. **Phase 2: Secrets** — Mount secrets.enc.json via K8s Secret
3. **Phase 3: Deploy** — Apply StatefulSet with PVC
4. **Phase 4: Verify** — Wait for pod ready, check logs
5. **Phase 5: Bootstrap** — Inject 01 client repo + secrets

---

## StatefulSet Manifest

```yaml
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: antigravity
  namespace: antigravity
spec:
  replicas: 1
  serviceName: antigravity
  selector:
    matchLabels:
      app: antigravity
  template:
    metadata:
      labels:
        app: antigravity
    spec:
      containers:
      - name: antigravity
        image: docker.io/library/antigravity:alpha-4
        imagePullPolicy: Never
        securityContext:
          privileged: true
        env:
        - {name: SELKIES_ENCODER, value: "vah264enc"}
        - {name: SELKIES_GPU_TYPE, value: "intel"}
        - {name: DISPLAY, value: ":1"}
        - {name: TZ, value: "America/Phoenix"}
        volumeMounts:
        - {name: config, mountPath: /config}
        - {name: dshm, mountPath: /dev/shm}
      volumes:
      - name: dshm
        emptyDir: {medium: Memory, sizeLimit: 2Gi}
  volumeClaimTemplates:
  - metadata:
      name: config
    spec:
      accessModes: ["ReadWriteOnce"]
      resources:
        requests:
          storage: 20Gi
```

---

## Provider Enhancement Recommendations

### 1. `LongRunningExec` Option

```typescript
interface ExecOptions {
  longRunning?: boolean;  // Use nohup pattern
  timeoutMs?: number;     // Max wait time
  pollIntervalMs?: number; // Polling frequency
}

// Usage
await chain.exec('docker save huge:image -o /tmp/file.tar', {
  longRunning: true,
  timeoutMs: 600000,  // 10 minutes
});
```

### 2. `TransferFile` Method

```typescript
// Automatically handles cross-host topology
await chain.transferFile({
  source: '/tmp/file.tar',
  dest: { host: 'proxmox-2', path: '/tmp/file.tar' },
  method: 'auto', // 'scp' | 'http' | 'rsync' | 'auto'
});
```

### 3. Path Resolution Helpers

```typescript
// Ensure k3s commands use full path
const K3S = '/usr/local/bin/k3s';
await chain.pct(200).exec(`${K3S} kubectl get pods`);

// Or add environment injection
await chain.pct(200).exec('kubectl get pods', {
  env: { PATH: '/usr/local/bin:$PATH' }
});
```

---

## Next Steps

1. [ ] **Fix LXC config** on P2 for CT 200 (add proc:rw, apparmor:unconfined)
2. [ ] **Reboot CT 200** and verify pods can start
3. [ ] **Re-run deployment** script
4. [ ] **Implement provider enhancements** for long-running commands
5. [ ] **Create consolidated deployment script**
6. [ ] **Document in runbook** for zero-to-one workflow

