# Gap Analysis: Agent Developer Experience Improvements

> **Purpose**: Identify opportunities to improve the 01 client based on real friction encountered during implementation journeys. Every "raw script" or workaround is a missed opportunity for the fluent API to provide value.

---

## Implementation Status

> Last updated: 2026-01-03

### ✅ Completed

| Feature | Package | Commit |
|---------|---------|--------|
| `writeFile()`, `readFile()` | @mset/client-fluent | Earlier |
| `waitFor()` - condition polling | @mset/client-fluent | Earlier |
| `session()` - persistent cwd/env | @mset/client-fluent | Earlier |
| `logs()` - journalctl/dmesg | @mset/client-fluent | `b1a21a1` |
| `diagnosticSnapshot()` - 8 categories | @mset/client-fluent | `91107f9` |
| `getHistory()`, timing, command | @mset/client-fluent | `64d6879` |
| `hasCommands()` - utility detection | @mset/client-fluent | `75bff7b` |
| `rebootAndWait()` | @mset/client-fluent | `75bff7b` |
| `service().status/restart/logs` | @mset/client-fluent | `75bff7b` |
| `templates.list/ensure/available` | @mset/provider-proxmox | `b6c1aea` |
| `containers.getConfig/start/stop/exists` | @mset/provider-proxmox | `b6c1aea` |
| 24 error patterns | @mset/middleware-errors | `755ec68` |

### 🟡 Remaining (Low-Hanging Fruit)

| Feature | Package | Priority |
|---------|---------|----------|
| `pct.create(options)` | provider-proxmox | P0 |
| `pct.destroy(vmid)` | provider-proxmox | P1 |
| `pct.resize(vmid, opts)` | provider-proxmox | P1 |
| `parallel()` | client-fluent | P1 |
| `retry()` options | client-fluent | P2 |
| K8s fluent helpers | provider-k8s (new) | P2 |

### 🔴 Future (Architectural)

| Feature | Notes |
|---------|-------|
| Cross-host file relay | Requires agent forwarding |
| Terraform output extraction | Provider-specific state |
| Dynamic Ansible inventory | Integration concern |

---

## Executive Summary

After reviewing 5,500+ lines of implementation case studies and 150+ example scripts, this analysis identifies **42 concrete improvements** across 8 categories. The core finding: **we frequently violated the 01 client's spirit** by falling back to raw shell commands, `execSync`, and manual orchestration when providers should have handled these concerns.

---

## Category 1: Raw Script Violations (Should Be Provider Methods)

### 1.1 Proxmox LXC Operations

**What we did** (raw shell):
```typescript
// In k3s-fix-network.ts, k3s-deploy-agent-p4.ts
await runOnProxmox(jumpBox, targetHost, `pct create ${vmid} ${template} --hostname ${hostname}...`);
await runOnProxmox(jumpBox, targetHost, `pct stop ${vmid} --force`);
await runOnProxmox(jumpBox, targetHost, `pct destroy ${vmid} --force`);
await runOnProxmox(jumpBox, targetHost, `pct resize 200 rootfs +10G`);
await runOnProxmox(jumpBox, targetHost, `pct start ${vmid}`);
await runOnProxmox(jumpBox, targetHost, `echo '${line}' >> /etc/pve/lxc/${vmid}.conf`);
```

**What the fluent API should offer**:
```typescript
await mset().vault()
  .ssh('proxmox-2')
  .proxmox()
    .pct.create({
      vmid: 200,
      template: 'ubuntu-22.04',
      hostname: 'k3s-server-1',
      cores: 2,
      memory: 4096,
      features: ['nesting', 'fuse', 'mknod', 'keyctl'],
      privileged: true,
      lxcConfig: [
        'lxc.apparmor.profile: unconfined',
        'lxc.cgroup.devices.allow: a',
        'lxc.mount.auto: "proc:rw sys:rw"',
      ]
    })
    .pct.start(200)
    .pct.waitForNetwork(200, { timeout: 30000 })
    .pct.resize(200, { rootfs: '+10G' });
```

**Impact**: High - Every K3s deployment script reimplements these operations.

---

### 1.2 Cross-Host File Transfer

**What we did** (raw execSync with SSH agent):
```typescript
// In agent-forward-upload.ts
execSync('pkill ssh-agent || true');
const agentOutput = execSync('ssh-agent -s').toString();
process.env.SSH_AUTH_SOCK = sockMatch[1];
execSync(`ssh-add ${keyPath}`);
execSync(`cat ${LOCAL_TAR} | ssh -A -J root@${jumpBox} root@${proxmox2} 'cat > /tmp/file.tar'`);
```

**What the fluent API should offer**:
```typescript
await mset().vault()
  .relay({
    from: mset().ssh('proxmox-1').file('/tmp/image.tar'),
    to: mset().ssh('proxmox-2').file('/tmp/image.tar'),
    via: 'proxmox-1',  // ProxyJump + agent forwarding handled internally
  });
```

**Impact**: Critical - Cross-host transfers are common; our workaround was complex and fragile.

---

### 1.3 Kubernetes Operations

**What we did** (raw kubectl strings):
```typescript
// In various k3s scripts
await runInContainer(vmid, 'k3s kubectl get nodes -o wide');
await runInContainer(vmid, 'kubectl create deployment nginx --image=nginx:alpine -n nginx-test');
await runInContainer(vmid, `kubectl create ingress nginx-ingress --class=tailscale --rule="/*=nginx:80"`);
```

**What the fluent API should offer**:
```typescript
await mset().vault()
  .ssh('proxmox-2').pct(200)
  .k8s({ kubeconfig: '/etc/rancher/k3s/k3s.yaml' })
    .getNodes({ wide: true })
    .createDeployment('nginx', { image: 'nginx:alpine', namespace: 'nginx-test' })
    .createIngress('nginx-ingress', { 
      class: 'tailscale', 
      rules: [{ path: '/*', service: 'nginx:80' }]
    });
```

---

### 1.4 Remote File Content Injection

**What we did** (base64 workaround):
```typescript
// Discovered in K3s Phase 6
await chain.exec(`echo "${btoa(yamlContent)}" | base64 -d | kubectl apply -f -`);
// Or the escaping nightmare:
await runOnProxmox(jumpBox, targetHost, `echo '${line}' >> ${configPath}`);
```

**What the fluent API should offer**:
```typescript
await mset().vault()
  .ssh('proxmox-2')
  .writeFile('/etc/pve/lxc/200.conf', lxcConfig, { append: true })
  .writeFile('/tmp/manifest.yaml', yamlContent)
  .exec('kubectl apply -f /tmp/manifest.yaml');
```

**Impact**: Critical - This blocked standard kubectl workflows.

---

### 1.5 Service Management

**What we did** (raw systemctl):
```typescript
await runInContainer(vmid, 'systemctl status k3s --no-pager | head -15');
await runInContainer(vmid, 'systemctl restart k3s');
await runInContainer(vmid, 'journalctl -u k3s --no-pager -n 25');
```

**What the fluent API should offer**:
```typescript
await mset().vault()
  .ssh('proxmox-2').pct(200)
  .service('k3s')
    .status()
    .restart()
    .logs({ lines: 25 });
```

---

## Category 2: Missing Orchestration Primitives

### 2.1 Wait For Condition

**What we did** (manual polling):
```typescript
// In k3s-complete-pipeline.ts
async function waitForHost(jumpBox: string, targetHost: string, maxWaitSeconds: number): Promise<boolean> {
    const startTime = Date.now();
    while ((Date.now() - startTime) < maxWaitSeconds * 1000) {
        try {
            const result = await mset()...exec('echo "ONLINE"');
            if (result.stdout?.includes('ONLINE')) return true;
        } catch (e) { }
        await new Promise(r => setTimeout(r, 10000));
    }
    return false;
}
```

**What the fluent API should offer**:
```typescript
await mset().vault()
  .ssh('proxmox-2')
  .waitFor({
    condition: async (chain) => {
      const r = await chain.exec('echo "ONLINE"');
      return r.stdout?.includes('ONLINE');
    },
    timeout: 300000,
    interval: 10000,
    onRetry: (attempt) => console.log(`Attempt ${attempt}...`),
  });
```

---

### 2.2 Host Reboot with Wait

**What we did** (manual nohup dance):
```typescript
// In k3s-complete-pipeline.ts
await mset()...exec('nohup sh -c "sleep 2 && reboot" &>/dev/null &');
await new Promise(r => setTimeout(r, 30000));  // Wait for reboot to begin
const online = await waitForHost(jumpBox, targetHost, 300);  // Manual wait
```

**What the fluent API should offer**:
```typescript
await mset().vault()
  .ssh('proxmox-2')
  .reboot({ 
    waitForOnline: true, 
    timeout: 300000,
    onProgress: (status) => console.log(status),
  });
```

---

### 2.3 Inventory Discovery

**What we did** (manual iteration):
```typescript
// In check-inventory.ts
for (const host of hosts) {
    const result = await mset()...exec('pct list');
    // Manual parsing...
}
```

**What the fluent API should offer**:
```typescript
const inventory = await mset().vault()
  .proxmox.cluster()
  .getInventory({
    hosts: ['proxmox-2', 'proxmox-3', 'proxmox-4'],
    include: ['containers', 'vms', 'templates'],
  });
// Returns typed: { host: string, containers: LxcInfo[], vms: VmInfo[] }[]
```

---

### 2.4 Template Management

**What we did** (fragile piped commands):
```typescript
const templateList = await runOnProxmox(jumpBox, targetHost, 
  'pveam list local | grep "ubuntu-22" | head -1 || pveam list local | grep ubuntu | head -1');
let templateName = templateList.stdout?.trim().split(/\s+/)[0];

if (!templateName?.includes('22')) {
    await runOnProxmox(jumpBox, targetHost, 
      'pveam download local ubuntu-22.04-standard_22.04-1_amd64.tar.zst');
}
```

**What the fluent API should offer**:
```typescript
const template = await mset().vault()
  .ssh('proxmox-2')
  .proxmox()
    .templates.ensure('ubuntu-22.04', {
      storage: 'local',
      downloadIfMissing: true,
    });
// Returns: { path: 'local:vztmpl/ubuntu-22.04-...', cached: true|false }
```

---

### 2.5 Network Diagnostics

**What we did** (raw shell pipeline):
```typescript
// In network-deep-diag.ts
const statsBefore = await runOn(proxmox4, 'ip -s link show enp1s0 | tail -8');
const dl = await runOn(proxmox4, 'rm -f /tmp/ubuntu.tar.zst; wget --progress=dot:mega...');
const dmesg = await runOn(proxmox4, 'dmesg | grep -iE "r8169|eth|link|drop|error" | tail -10');
```

**What the fluent API should offer**:
```typescript
const diag = await mset().vault()
  .ssh('proxmox-4')
  .network.diagnose({
    interface: 'enp1s0',
    tests: ['stats', 'connectivity', 'download-test', 'dmesg-errors'],
    downloadTestUrl: 'http://download.proxmox.com/...',
  });
// Returns typed results for each test
```

---

## Category 3: Missing Error Guidance

### 3.1 Template Not Found

**What happened**: `pct create` failed with exit 255, no helpful message.

**What should happen**:
```
Error: LXC template 'alpine-3.22-default_...' not found

📋 Diagnostics:
  Operation: pct create 200
  Attempted: local:vztmpl/alpine-3.22-default_20250526_amd64.tar.xz
  
💡 Suggestions:
  1. Available templates: alpine-3.21-default_..., debian-12-standard_...
  2. Run: pveam download local alpine-3.21-default_20241217_amd64.tar.xz
  3. Or use: await proxmox.templates.ensure('alpine', { downloadIfMissing: true })
```

---

### 3.2 K3s Installation Failures

**What happened**: K3s failed with cryptic cgroup errors. We spent hours debugging.

**What should happen**:
```
Error: K3s installation failed in LXC container

📋 Diagnostics:
  Error: "open /sys/fs/cgroup/k8s.io/.../cpu.weight: no such file or directory"
  Cgroup version: v2 (detected)
  Container type: privileged LXC
  
💡 Known issue detected: K3s on LXC with cgroup v2

Solutions:
  1. Add to LXC config: lxc.mount.auto: "proc:rw sys:rw"
  2. Inside container: mount --make-rshared /
  3. K3s flag: --kubelet-arg="feature-gates=KubeletInUserNamespace=true"
  
📚 Reference: https://github.com/rwgb/terraform-lxc-k3-cluster
```

---

### 3.3 SSH Key Not Found (Already Implemented!)

The Educational Telemetry case study addressed this with `@mset/middleware-errors`. However, coverage is incomplete.

**Additional patterns to recognize**:
- `Permission denied (publickey)` → Suggest available keys, check `~/.ssh/authorized_keys`
- `Host key verification failed` → Suggest `-o StrictHostKeyChecking=no` or known_hosts update
- `Connection refused` → Check SSH service status, firewall
- `Connection timed out` → Check network path, ping first

---

### 3.4 LXC Configuration Errors

**What happened**: Mount errors with cryptic "container failed to start".

**What should happen**:
```
Error: LXC container 200 failed to start

📋 Diagnostics:
  Config: /etc/pve/lxc/200.conf
  Last change: lxc.mount.auto: "proc:rw sys:rw"
  
💡 Suggestions:
  1. Validate LXC config syntax
  2. Check for conflicting mount entries
  3. Verify host kernel supports requested features
```

---

## Category 4: Missing Convenience Methods

### 4.1 Session Persistence

**The Problem**: Each `.exec()` is a fresh SSH session. No working directory, environment, or state persistence.

```typescript
// This DOES NOT work:
await chain.exec('cd /foo');
await chain.exec('cat bar.txt');  // Not in /foo!

// Must combine:
await chain.exec('cd /foo && cat bar.txt');
```

**Proposed Solution**:
```typescript
await mset().vault()
  .ssh('proxmox-2')
  .session({
    workingDirectory: '/foo',
    env: { KUBECONFIG: '/etc/rancher/k3s/k3s.yaml' },
  })
  .exec('cat bar.txt')        // Runs in /foo
  .exec('kubectl get nodes'); // Has KUBECONFIG set
```

---

### 4.2 Utility Detection

**The Problem**: Container environments vary. Can't assume `sed`, `jq`, `curl` exist.

**Proposed Solution**:
```typescript
const utils = await chain.hasCommands(['sed', 'jq', 'curl', 'wget']);
// Returns: { sed: false, jq: false, curl: true, wget: true }

// Or auto-install:
await chain.ensureCommands(['curl', 'jq'], { 
  installer: 'apt',  // or 'apk', 'yum', auto-detect
});
```

---

### 4.3 Container Entry Shorthand

**What we did repeatedly**:
```typescript
const escaped = cmd.replace(/"/g, '\\"').replace(/\$/g, '\\$');
return runOnProxmox(jumpBox, targetHost, `pct exec ${vmid} -- bash -c "${escaped}"`);
```

**What the fluent API should offer**:
```typescript
await mset().vault()
  .ssh('proxmox-2')
  .pct(200)  // Enters container context
  .exec(command);  // No escaping needed, handles internally
```

---

### 4.4 Retry with Backoff

**What we did**: No retry logic, just hope it works.

**Proposed Solution**:
```typescript
await mset().vault()
  .ssh('proxmox-2', { 
    retry: {
      attempts: 3,
      backoff: 'exponential',
      retryOn: ['ECONNREFUSED', 'ETIMEDOUT'],
    }
  })
  .exec(command);
```

---

### 4.5 Parallel Execution

**What we did**: Sequential execution of independent operations.

**Proposed Solution**:
```typescript
await mset().vault()
  .parallel([
    mset().ssh('proxmox-2').exec('apt update'),
    mset().ssh('proxmox-3').exec('apt update'),
    mset().ssh('proxmox-4').exec('apt update'),
  ], { concurrency: 3 });
```

---

## Category 5: Missing Diagnostic/Artifact Gathering

### 5.1 Structured Execution Results

**Current**: `{ stdout: string, stderr: string, exitCode: number }`

**Proposed Enhancement**:
```typescript
interface EnhancedResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  
  // New fields:
  timing: {
    started: Date;
    ended: Date;
    duration: number;
  };
  host: string;
  command: string;
  
  // Parsing helpers:
  json<T>(): T;           // Parse stdout as JSON
  lines(): string[];      // Split stdout by lines
  table(): string[][];    // Parse tabular output
}
```

---

### 5.2 Command History/Replay

**The Problem**: When debugging, hard to see what commands were actually run.

**Proposed Solution**:
```typescript
const chain = mset({ trace: true }).vault().ssh('proxmox-2');
await chain.exec('command1');
await chain.exec('command2');

const history = chain.getHistory();
// Returns: [
//   { command: 'command1', result: {...}, timing: {...} },
//   { command: 'command2', result: {...}, timing: {...} },
// ]

// Export as replay script:
chain.exportReplayScript('/tmp/replay.sh');
```

---

### 5.3 Log Aggregation

**What we did**: Manually captured logs with `journalctl -u k3s --no-pager -n 25`

**Proposed Solution**:
```typescript
const logs = await mset().vault()
  .ssh('proxmox-2').pct(200)
  .logs({
    services: ['k3s', 'containerd'],
    since: '5m ago',
    format: 'structured',  // Returns parsed JSON logs
  });
```

---

### 5.4 State Snapshots

**The Problem**: When something fails, we need to capture state for debugging.

**Proposed Solution**:
```typescript
try {
  await deployK3s();
} catch (e) {
  const snapshot = await mset().vault()
    .ssh('proxmox-2')
    .diagnosticSnapshot({
      include: ['dmesg', 'journalctl', 'df', 'free', 'ps', 'network-stats'],
      saveTo: '/tmp/debug-snapshot.tar.gz',
    });
  console.log('Debug snapshot saved:', snapshot.path);
  throw e;
}
```

---

## Category 6: Provider-Specific Gaps

### 6.1 Proxmox Provider Gaps

| Gap | Priority | Notes |
|-----|----------|-------|
| `pct.create()` with full options | P0 | Most common operation |
| `pct.resize()` | P1 | Disk expansion |
| `pct.config.set()` / `get()` | P1 | LXC config manipulation |
| `templates.list()` / `ensure()` | P1 | Template management |
| `cluster.inventory()` | P2 | Multi-host discovery |

### 6.2 Kubernetes Provider Gaps

| Gap | Priority | Notes |
|-----|----------|-------|
| Multi-hop kubectl support | P0 | k8s through SSH+LXC chain |
| `createDeployment()` fluent | P1 | Avoid YAML strings |
| `createIngress()` fluent | P1 | Especially for Tailscale class |
| `waitForPod()` | P1 | Wait for pod ready |
| Node affinity/cordon helpers | P2 | For scheduling workarounds |

### 6.3 Terraform Provider Gaps

| Gap | Priority | Notes |
|-----|----------|-------|
| Output extraction | P1 | Get terraform outputs into pipeline state |
| Plan diff visualization | P2 | Show what will change |
| State inspection | P2 | Query current state |

### 6.4 Ansible Provider Gaps

| Gap | Priority | Notes |
|-----|----------|-------|
| Dynamic inventory from mset topology | P1 | Generate inventory from graph |
| Variable injection from pipeline state | P1 | Pass captured state to playbooks |

---

## Category 7: Python Developer Experience Tests

These are scenarios where a Python developer with paramiko would solve the problem faster than our current API:

| Scenario | Python | Current 01 Client | Gap |
|----------|--------|-------------------|-----|
| Write file to remote host | 1 line: `sftp.put()` | Base64 encode + exec | Missing `writeFile()` |
| Download file from remote | 1 line: `sftp.get()` | No equivalent | Missing `readFile()` |
| Transfer between hosts | 2 lines with agent forward | 30+ lines with execSync | Missing `relay()` |
| Session with cd/env | `exec_command` in context | Cannot persist state | Missing session mode |
| Parallel exec on multiple hosts | ThreadPoolExecutor | Sequential only | Missing `parallel()` |
| Wait for condition | Simple while loop | Manual implementation every time | Missing `waitFor()` |

---

## Category 8: Missing Patterns/Recipes

### 8.1 K3s on LXC Recipe

Should be a documented, tested pattern:
```typescript
import { k3sOnLxcRecipe } from '@mset/recipes';

await k3sOnLxcRecipe({
  proxmoxHost: 'proxmox-2',
  jumpBox: 'proxmox-1',
  vmid: 200,
  hostname: 'k3s-server-1',
  role: 'server',  // or 'agent'
  joinUrl: 'https://192.168.1.148:6443',  // for agents
  joinToken: '...',  // for agents
});
```

### 8.2 Docker Image Transfer Recipe

```typescript
import { imageTransferRecipe } from '@mset/recipes';

await imageTransferRecipe({
  from: { host: 'proxmox-1', container: 100, image: 'antigravity:alpha-4' },
  to: { host: 'proxmox-2', container: 200, runtime: 'containerd' },
  via: 'proxmox-1',  // ProxyJump
});
```

### 8.3 Tailscale Ingress Recipe

```typescript
import { tailscaleIngressRecipe } from '@mset/recipes';

await tailscaleIngressRecipe({
  k3sContext: { host: 'proxmox-2', container: 200 },
  deployment: 'antigravity',
  namespace: 'antigravity',
  port: 80,
  targetPort: 3000,
});
```

---

## Priority Matrix

| Priority | Category | Items | Impact |
|----------|----------|-------|--------|
| **P0 - Critical** | Orchestration Primitives | `writeFile()`, `relay()`, `waitFor()`, session persistence | Unblocks standard workflows |
| **P0 - Critical** | Error Guidance | Template not found, K3s cgroup errors, SSH patterns | Reduces debugging time 10x |
| **P1 - High** | Provider Methods | `pct.create()`, `pct.resize()`, `templates.ensure()` | Eliminates raw shell |
| **P1 - High** | Convenience | `parallel()`, `hasCommands()`, retry logic | Python parity |
| **P2 - Medium** | Diagnostics | Structured results, command history, state snapshots | Debugging aid |
| **P2 - Medium** | Recipes | K3s on LXC, image transfer, Tailscale ingress | Accelerates adoption |
| **P3 - Low** | Provider Gaps | Advanced k8s, terraform outputs, ansible inventory | Nice to have |

---

## Implementation Recommendations

### Phase 1: Unblock Core Workflows (2-3 weeks)
1. `writeFile()` - Remote file creation
2. `relay()` - Cross-host transfer with agent forwarding
3. `waitFor()` - Polling with condition
4. Session mode - Persistent working directory and env

### Phase 2: Eliminate Raw Proxmox Shell (2 weeks)
1. `proxmox.pct.create()` with full options
2. `proxmox.pct.config.append()`
3. `proxmox.templates.ensure()`
4. `proxmox.inventory()`

### Phase 3: Error Guidance Patterns (1 week)
1. Template not found pattern
2. K3s cgroup error pattern  
3. SSH auth failure patterns
4. LXC startup failure pattern

### Phase 4: Recipes (Ongoing)
1. K3s on LXC recipe
2. Image transfer recipe
3. Tailscale ingress recipe

---

*Generated from analysis of implementation journey case studies (5,500+ lines) and 150+ example scripts.*
*Date: 2026-01-02*
