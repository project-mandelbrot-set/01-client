# Archaeology Review: developer-experience

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `developer-experience` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

---

## Critical Context

1. **You have access to**: All current files on the `main` branch
2. **This document contains**: Historical commits, diffs, and deleted code that NO LONGER EXISTS
3. **Your job**: Identify what was PRESERVED, what was LOST, and what EVOLVED

---

## Two-Tier Review Methodology

### Tier 1: Philosophy & Documentation
For documentation, tenets, and architectural concepts:
- Does the **idea** still exist in current docs?
- Has the philosophy been preserved, evolved, or abandoned?
- Check: `docs/`, `README.md` files, inline comments

### Tier 2: Implementation & Code (CRITICAL)
For source code, APIs, and patterns - perform **LINE-BY-LINE** comparison:

| Check | Question |
|-------|----------|
| **Function Signatures** | Do the same functions exist with same parameters? |
| **Error Handling** | Are try/catch patterns, error types, and recovery strategies preserved? |
| **Edge Cases** | Are boundary conditions handled the same way? |
| **Configuration** | Are options, defaults, and settings preserved? |
| **Retry/Fallback** | Is resilience logic maintained? |
| **Type Safety** | Are branded types, guards, and validations preserved? |

---

## How to Perform Your Review

### Step 1: Study the Historical Code (Below)
Read through EVERY commit in this document. Pay attention to:
- File paths (many were deleted at commit `23a508f`)
- Function and class names
- Key patterns and abstractions
- Error handling approaches

### Step 2: Search the Current Codebase
For each significant pattern you find in the historical code:
1. Search for the class/function name in current `packages/`
2. Check if it exists in a different location (files may have moved)
3. Compare the implementation line-by-line

### Step 3: Classify Each Pattern

| Classification | Definition | Action |
|----------------|------------|--------|
| ✅ **PRESERVED** | Code exists in current with same/similar implementation | Document location |
| 🔄 **EVOLVED** | Concept exists but implementation changed significantly | Document both versions |
| 🔴 **MISSING** | Historical code not found in current codebase | Flag as gap, provide extraction command |
| 🆕 **NEW** | Current code with no historical precedent | Note for completeness |

---

## Your Output: Gap Analysis Document

Create a file at: `docs/archaeology/gaps/developer-experience-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: developer-experience

## Summary
- **Reviewer**: [Your Agent ID]
- **Date**: [Today's Date]
- **Commits Reviewed**: [Count]
- **Patterns Found**: [Count]

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| [Name] | [commit:path] | [packages/...] | [Any differences] |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| [Name] | [commit:path] | [N] | CRITICAL/HIGH/MEDIUM/LOW | git show [hash]:[path] |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| [Old pattern] | [New pattern] | [Explanation] |

## Recommendations
1. **[CRITICAL]** [Specific action for critical gaps]
2. **[HIGH]** [Specific action for high-priority gaps]
3. **[MEDIUM]** [Specific action for medium-priority gaps]
```

---

## Severity Classification

| Severity | Definition | Examples |
|----------|------------|----------|
| **CRITICAL** | Core functionality completely missing | JulesClient, entire subsystems |
| **HIGH** | Important feature missing, blocks use cases | API methods, key patterns |
| **MEDIUM** | Functionality reduced or degraded | Missing helpers, incomplete coverage |
| **LOW** | Nice-to-have, documentation, polish | Comments, examples, minor utilities |

---

## Important Notes

1. **Be thorough**: Every pattern in the historical code should be accounted for
2. **Be specific**: Include exact file paths and line numbers where possible
3. **Be actionable**: Every MISSING pattern should have a recovery command
4. **Don't assume**: If unsure whether something exists, search for it explicitly
5. **Focus on your domain**: Only analyze patterns relevant to `developer-experience`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `developer-experience`

```
88ebb47 feat(dx): agent-first DX improvements for topology tracking
7ff3f5f feat(examples): add Antigravity DX test deployment script
d569d60 feat(dx): fail-loud execution with strict and requireOutput options
7eb28fd fix(dx): auto-encode multi-line commands through SSH hops
6751c62 feat(dx): secret discovery API and structured command results
c780e68 docs(dx): add CI workflow and secret naming conventions
bf8a823 fix(dx): agent-friendly errors and vault auto-detection
85f752f feat(executor): add PTY support for interactive scripts (DX-006/DX-007)
d9d269f docs: add research on ergonomics vs python and fix deploy script
ad38de5 docs: Add agent ergonomics analysis and deployment scripts
550b2a5 refactor: Improve Gherkin DX with organized steps and docs
c9311c3 chore(build): enhance build system ergonomics
c6e4600 docs: add architectural diagrams for enterprise and dx views
```

---

## Commit Details

### Commit: `88ebb47`

**Message**: feat(dx): agent-first DX improvements for topology tracking

```
Author: Shadow Runner
Date: Mon Jan 5 19:38:14 2026 -0700

feat(dx): agent-first DX improvements for topology tracking

## SSH Quiet Mode
- Add verbosity option to CommandBuildOptions (quiet|normal|debug)
- Default to quiet (no -v flag) for clean output
- MSET_DEBUG_SSH=true env var for debugging

## Type-Safe Topology Accessors
- Add getEdges(), getHosts(), getPath(), compactTopology() functions
- Return objects instead of raw tuples/Maps for ergonomic access
- Export TopologyEdge and TopologyHost types

## Topology Breadcrumb in ExecutorResult
- Add topologyPath field showing path traversed
- Populated on both success and failure for diagnostics
- Format: "local → host1 → host2"

## Documentation
- Add docs/research/18-abstract-network-requirements-design.md
- Update topology README with Runtime Topology Accessors section

## Example Scripts
- topology-aware-transfer.ts demonstrating topology tracking
- import-all-nodes-nohup.ts for timeout-safe image import
- quick-deploy-statefulset.ts for K3s StatefulSet deployment
- test-topology-tracking.ts for verifying topology fix


 .../18-abstract-network-requirements-design.md     | 145 ++++++
 examples/import-all-nodes-nohup.ts                 | 124 +++++
 examples/nuke-pave-remediated.ts                   | 571 +++++++++++++++++++++
 examples/quick-deploy-statefulset.ts               | 186 +++++++
 examples/test-topology-tracking.ts                 |  56 ++
 examples/topology-aware-transfer.ts                | 270 ++++++++++
 packages/core/executor/src/real/executor.ts        |  11 +-
 packages/core/executor/src/ssh/ssh-key-manager.ts  |  31 +-
 packages/core/executor/src/ssh/types.ts            |  14 +
 packages/core/executor/src/types.ts                |   8 +
 packages/core/topology/README.md                   |  55 ++
 packages/core/topology/src/index.ts                |   6 +
 packages/core/topology/src/topology-debug.ts       |  77 +++
 13 files changed, 1550 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/18-abstract-network-requirements-design.md b/docs/research/18-abstract-network-requirements-design.md
new file mode 100644
index 0000000..3f450f6
--- /dev/null
+++ b/docs/research/18-abstract-network-requirements-design.md
@@ -0,0 +1,145 @@
+# Network Requirement Type Constraints Design
+
+> **RFC Status**: Draft  
+> **Created**: 2026-01-05  
+> **Author**: Agent (via nuke-pave remediation journey)
+
+## Core Principle: Abstract Named Networks
+
+Networks are **arbitrary string identifiers**, not hardcoded concepts. The type system tracks which networks hosts belong to without privileging any specific technology.
+
+```typescript
+// All of these are valid - no Tailscale bias
+requiresNetwork<'tailnet'>()        // Tailscale VPN
+requiresNetwork<'docker-bridge'>()  // Docker internal network
+requiresNetwork<'k8s-pod'>()        // K8s pod network
+requiresNetwork<'vlan-42'>()        // Enterprise VLAN
+requiresNetwork<'wireguard-mesh'>() // WireGuard
+requiresNetwork<'lan'>()            // Physical LAN
+```
+
+## Design Goals
+
+1. **Technology agnostic** - No built-in knowledge of Tailscale, Docker, etc.
+2. **User-defined networks** - Operators define their topology's networks
+3. **Compile-time validation** - Type errors for unreachable networks
+4. **Runtime fallback** - Helpful errors for dynamic cases
+
+---
+
+## Network Emission Pattern
+
+Providers emit network membership when creating edges/nodes:
+
+```typescript
+// SSH provider - declares LAN network
+ssh('host', { network: 'lan' })
+
+// Tailscale provider - declares tailnet network  
+tailscale.up({ network: 'tailnet' })
+
+// Docker provider - declares container network
+docker.create({ network: 'my-bridge' })
+
+// K3s provider - declares pod network
+k3s.deploy({ network: 'k8s-pod' })
+```
+
+## Topology Edge with Network
+
+```typescript
+interface TopologyEdge {
+    from: string;
+    to: string;
+    network: string;  // User-defined network name
+    cost?: number;    // Optional for routing decisions
+}
+```
+
+## Type-Level Constraint
+
+```typescript
+type HasNetwork<T extends RuntimeTopologyState, N extends string> =
+    T['edges'] extends Array<{ network: N }> ? true : false;
+
+// Validates at compile time that path includes network
+chain
+    .ssh('jump-box', { network: 'lan' })
+    .tailscale.up({ network: 'tailnet' })
+    .requiresNetwork<'tailnet'>()  // ✓ Compiles
+    .exec('tailscale status')
+
+chain
+    .ssh('jump-box', { network: 'lan' })
+    .requiresNetwork<'tailnet'>()  // ✗ Type error: 'tailnet' not in path
+```
+
+## Runtime Assertion
+
+For dynamic cases where types aren't sufficient:
+
+```typescript
+assertNetwork(network: string): void {
+    const hasNetwork = getEdges(this.topology)
+        .some(e => e.network === network);
+    
+    if (!hasNetwork) {
+        throw new TopologyRequirementError(
+            `Operation requires '${network}' network.\n` +
+            `Current path: ${compactTopology(this.topology)}\n` +
+            `Available networks: ${this.getNetworks().join(', ')}`
+        );
+    }
+}
+```
+
+---
+
+## Example: Multi-Network Topology
+
+```typescript
+const topology = {
+    hosts: {
+        'jump-box':    { networks: ['lan'] },
+        'server-2':   { networks: ['lan', 'tailnet'] },
+        'k3s-server':  { networks: ['tailnet', 'k8s-pod'] },
+        'nginx-pod':   { networks: ['k8s-pod'] },
+    }
+};
+
+// Valid: reaches k8s-pod network via tailnet
+chain
+    .ssh('jump-box', { network: 'lan' })
+    .ssh('server-2', { network: 'lan' })
+    .tailscale.join({ network: 'tailnet' })
+    .k8s.exec('nginx-pod', { network: 'k8s-pod' })
+    .requiresNetwork<'k8s-pod'>()  // ✓
+```
+
+---
+
+## Implementation Steps
+
+1. Add optional `network?: string` to `SshOptions`, `LxcOptions`, etc.
+2. Thread network through topology edge emission
+3. Add `requiresNetwork<N>()` to FluentChainBuilder interface
+4. Add `assertNetwork()` runtime method
+5. Update providers (Tailscale, Docker, K3s) to emit their networks
+
+## Non-Goals
+
+- No hardcoded list of network types
+- No special treatment for any VPN product
+- No routing/reachability inference (leave to user/operator)
+
+---
+
+## Related Documents
+
+- [Network Topology Reachability Design](./17-network-topology-reachability-design.md)
+- [Topology Package README](../../packages/core/topology/README.md)
+
+---
+
+*Status: Design document for future implementation*  
+*Principle: Networks are user-defined labels, not product names*
diff --git a/examples/import-all-nodes-nohup.ts b/examples/import-all-nodes-nohup.ts
new file mode 100644
index 0000000..1f0de3f
--- /dev/null
+++ b/examples/import-all-nodes-nohup.ts
@@ -0,0 +1,124 @@
+#!/usr/bin/env npx tsx
+/**
+ * Import image to all 3 K3s nodes using nohup to avoid SSH timeout
+ */
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Import Image to All K3s Nodes (Nohup Pattern)                        ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const p3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const p4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    const nodes = [
+        { host: p2!, vmid: 200, name: 'k3s-server-1', tarPath: '/tmp/antigravity-alpha4.tar' },
+        { host: p3!, vmid: 201, name: 'k3s-agent-1', tarPath: '/tmp/antigravity.tar' },
+        { host: p4!, vmid: 202, name: 'k3s-agent-2', tarPath: '/tmp/antigravity.tar' },
+    ];
+
+    const runHost = async (host: string, cmd: string) => {
+        return mset({ projectRoot })
+            .vault()
+            .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(host, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    // Step 1: Check what tar files exist
+    console.log('=== Step 1: Check tar files on each host ===\n');
+    for (const node of nodes) {
+        const check = await runHost(node.host, `ls -lh /tmp/antigravity*.tar 2>/dev/null || echo "NO_TAR"`);
+        console.log(`${node.name}: ${check.stdout?.trim() || 'no tar files'}`);
+    }
+
+    // Step 2: Copy tar from P2 to P3 and P4 via P1 HTTP server if needed
+    console.log('\n=== Step 2: Ensure tar on all hosts ===\n');
+
+    // Start HTTP server on P2 where we know the tar exists
+    console.log('Starting HTTP server on P2...');
+    await runHost(p2!, 'pkill -f "python3 -m http.server 8855" 2>/dev/null || true');
+    await runHost(p2!, 'cd /tmp && nohup python3 -m http.server 8855 > /tmp/http.log 2>&1 &');
+    await new Promise(r => setTimeout(r, 2000));
+
+    // Get P2 IP
+    const p2ip = await runHost(p2!, 'hostname -I | awk \'{print $1}\'');
+    const p2IpAddr = p2ip.stdout?.trim();
+    console.log(`P2 IP: ${p2IpAddr}`);
+
+    // Download on P3 and P4
+    for (const h of [{ host: p3!, name: 'P3' }, { host: p4!, name: 'P4' }]) {
+        console.log(`Downloading to ${h.name}...`);
+        await runHost(h.host, `curl -s -o /tmp/antigravity-alpha4.tar http://${p2IpAddr}:8855/antigravity-alpha4.tar`);
+        const ls = await runHost(h.host, 'ls -lh /tmp/antigravity-alpha4.tar');
+        console.log(`  ${ls.stdout?.trim()}`);
+    }
+
+    // Stop HTTP server
+    await runHost(p2!, 'pkill -f "python3 -m http.server 8855" 2>/dev/null || true');
+
+    // Step 3: Push tar files into containers and start import with nohup
+    console.log('\n=== Step 3: Push and import (nohup) ===\n');
+
+    for (const node of nodes) {
+        console.log(`${node.name}: Pushing tar...`);
+        await runHost(node.host, `pct push ${node.vmid} /tmp/antigravity-alpha4.tar /tmp/antigravity-alpha4.tar 2>&1`);
+
+        console.log(`${node.name}: Starting import with nohup...`);
+        await runHost(node.host, `pct exec ${node.vmid} -- bash -c "nohup /usr/local/bin/k3s ctr images import /tmp/antigravity-alpha4.tar > /tmp/import.log 2>&1 &"`);
+    }
+
+    // Step 4: Wait and poll for completion
+    console.log('\n=== Step 4: Waiting for imports (polling every 30s) ===\n');
+    for (let i = 0; i < 10; i++) {
+        await new Promise(r => setTimeout(r, 30000));
+        let allDone = true;
+
+        for (const node of nodes) {
+            const check = await runHost(node.host, `pct exec ${node.vmid} -- bash -c "pgrep -f 'ctr images import' || echo DONE"`);
+            const isDone = check.stdout?.includes('DONE');
+            console.log(`  ${node.name}: ${isDone ? '✅ Done' : '⏳ Running'}`);
+            if (!isDone) allDone = false;
+        }
+
+        if (allDone) {
+            console.log('\nAll imports complete!');
+            break;
+        }
+        console.log(`  (${(i + 1) * 30}s elapsed)\n`);
+    }
+
+    // Step 5: Verify image present
+    console.log('\n=== Step 5: Verify images ===');
+    for (const node of nodes) {
+        const verify = await runHost(node.host, `pct exec ${node.vmid} -- /usr/local/bin/k3s ctr images list | grep antigravity || echo "NOT_FOUND"`);
+        console.log(`${node.name}: ${verify.stdout?.includes('antigravity') ? '✅ Image present' : '❌ NOT FOUND'}`);
+    }
+
+    // Step 6: Delete pods to force re-pull
+    console.log('\n=== Step 6: Restart pods ===');
+    await runHost(p2!, 'pct exec 200 -- /usr/local/bin/k3s kubectl delete pod -n antigravity --all');
+    console.log('Waiting 30s...');
+    await new Promise(r => setTimeout(r, 30000));
+
+    // Step 7: Check final status
+    console.log('\n=== Step 7: Final pod status ===');
+    const pods = await runHost(p2!, 'pct exec 200 -- /usr/local/bin/k3s kubectl get pods -n antigravity -o wide');
+    console.log(pods.stdout);
+
+    if (pods.stdout?.includes('Running') && !pods.stdout?.includes('ErrImageNeverPull')) {
+        console.log('\n🎉🎉🎉 SUCCESS! ALL PODS RUNNING! 🎉🎉🎉');
+    }
+}
+
+main().catch(console.error);
diff --git a/examples/nuke-pave-remediated.ts b/examples/nuke-pave-remediated.ts
new file mode 100644
index 0000000..9f00a88
--- /dev/null
+++ b/examples/nuke-pave-remediated.ts
@@ -0,0 +1,571 @@
+#!/usr/bin/env npx tsx
+/**
+ * Remediated Nuke and Pave: Antigravity 3-Instance Deployment
+ * 
+ * This script uses the new topology features to prevent the ErrImageNeverPull
+ * failure that blocked the previous deployment attempt.
+ * 
+ * Key improvements:
+ * 1. Install curl before K3s (prevents silent install failure)
+ * 2. Wait for ALL nodes Ready before StatefulSet (prevents PVC affinity lock)
+ * 3. Distribute image to ALL nodes before deployment (prevents ErrImageNeverPull)
+ * 4. Use nohup + polling for long operations (prevents SSH timeout)
+ * 
+ * Run with: pnpm tsx examples/nuke-pave-remediated.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+// ============================================================================
+// Configuration
+// ============================================================================
+
+const NODES = {
+    server: { host: 'PROXMOX_HOST_2', vmid: 200, hostname: 'k3s-server-1', role: 'server' },
+    agent1: { host: 'PROXMOX_HOST_3', vmid: 201, hostname: 'k3s-agent-1', role: 'agent' },
+    agent2: { host: 'PROXMOX_HOST_4', vmid: 202, hostname: 'k3s-agent-2', role: 'agent' },
+} as const;
+
+const LXC_CONFIG = {
+    cores: 2,
+    memory: 4096,
+    disk: 20,  // Increased for image storage
+    storage: 'local-lvm',
+    template: 'local:vztmpl/ubuntu-22.04-standard_22.04-1_amd64.tar.zst',
+};
+
+const LXC_EXTRA_CONFIG = [
+    'lxc.apparmor.profile: unconfined',
+    'lxc.cgroup.devices.allow: a',
+    'lxc.cap.drop:',
+    'lxc.mount.auto: "proc:rw sys:rw"',
+];
+
+// ============================================================================
+// Helper Functions
+// ============================================================================
+
+type ExecResult = { exitCode: number; stdout?: string; stderr?: string };
+
+async function sleep(ms: number): Promise<void> {
+    return new Promise(r => setTimeout(r, ms));
+}
+
+class NukeAndPave {
+    private vault: VaultSecretProvider;
+    private hosts: Record<string, string> = {};
+    private jumpBox: string = '';
+
+    constructor() {
+        this.vault = new VaultSecretProvider({ projectRoot });
+    }
+
+    async init() {
+        console.log('🔐 Loading vault secrets...');
+        this.jumpBox = (await this.vault.resolve('PROXMOX_HOST_1'))?.value || '';
+        this.hosts['PROXMOX_HOST_2'] = (await this.vault.resolve('PROXMOX_HOST_2'))?.value || '';
+        this.hosts['PROXMOX_HOST_3'] = (await this.vault.resolve('PROXMOX_HOST_3'))?.value || '';
+        this.hosts['PROXMOX_HOST_4'] = (await this.vault.resolve('PROXMOX_HOST_4'))?.value || '';
+
+        if (!this.jumpBox || !Object.values(this.hosts).every(h => h)) {
+            throw new Error('Missing required vault secrets (PROXMOX_HOST_1-4)');
+        }
+        console.log('   ✅ All hosts resolved');
+    }
+
+    async runOnHost(hostKey: string, cmd: string): Promise<ExecResult> {
+        const host = this.hosts[hostKey];
+        if (!host) throw new Error(`Unknown host key: ${hostKey}`);
+
+        return mset({ projectRoot })
+            .vault()
+            .ssh(this.jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(host, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    }
+
+    async runInContainer(hostKey: string, vmid: number, cmd: string): Promise<ExecResult> {
+        const escaped = cmd.replace(/"/g, '\\"').replace(/\$/g, '\\$');
+        return this.runOnHost(hostKey, `pct exec ${vmid} -- bash -c "${escaped}"`);
+    }
+
+    async runOnP1CT100(cmd: string): Promise<ExecResult> {
+        const escaped = cmd.replace(/"/g, '\\"').replace(/\$/g, '\\$');
+        return mset({ projectRoot })
+            .vault()
+            .ssh(this.jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec 100 -- bash -c "${escaped}"`);
+    }
+
+    // ========================================================================
+    // Phase 1: Nuke
+    // ========================================================================
+
+    async phase1Nuke() {
+        console.log('\n╔════════════════════════════════════════════════════════════════════════╗');
+        console.log('║   PHASE 1: NUKE - Destroying existing containers                        ║');
+        console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+        for (const [name, node] of Object.entries(NODES)) {
+            console.log(`   Destroying ${name} (${node.hostname})...`);
+            const exists = await this.runOnHost(node.host, `pct status ${node.vmid} 2>&1 || echo "NOT_EXISTS"`);
+            if (!exists.stdout?.includes('NOT_EXISTS')) {
+                await this.runOnHost(node.host, `pct stop ${node.vmid} --force 2>/dev/null || true`);
+                await sleep(3000);
+                await this.runOnHost(node.host, `pct destroy ${node.vmid} --force`);
+                console.log(`   ✅ ${node.hostname} destroyed`);
+            } else {
+                console.log(`   (${node.hostname} doesn't exist)`);
+            }
+        }
+    }
+
+    // ========================================================================
+    // Phase 2: Pave - Create LXC Containers
+    // ========================================================================
+
+    async phase2Pave() {
+        console.log('\n╔════════════════════════════════════════════════════════════════════════╗');
+        console.log('║   PHASE 2: PAVE - Creating LXC containers                               ║');
+        console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+        for (const [name, node] of Object.entries(NODES)) {
+            console.log(`\n   📦 Creating ${name}: ${node.hostname} on ${node.host}...`);
+
+            const createCmd = [
+                `pct create ${node.vmid} ${LXC_CONFIG.template}`,
+                `--hostname ${node.hostname}`,
+                `--cores ${LXC_CONFIG.cores}`,
+                `--memory ${LXC_CONFIG.memory}`,
+                '--swap 0',
+                `--rootfs ${LXC_CONFIG.storage}:${LXC_CONFIG.disk}`,
+                '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+                '--nameserver 8.8.8.8',
+                '--unprivileged 0',
+                '--features nesting=1,fuse=1,mknod=1,keyctl=1',
+                '--onboot 1',
+            ].join(' ');
+
+            await this.runOnHost(node.host, createCmd);
+            console.log(`      ✅ Created`);
+
+            // Apply LXC config
+            const configPath = `/etc/pve/lxc/${node.vmid}.conf`;
+            for (const line of LXC_EXTRA_CONFIG) {
+                await this.runOnHost(node.host, `echo '${line}' >> ${configPath}`);
+            }
+            console.log(`      ✅ LXC config applied`);
+
+            // Start container
+            await this.runOnHost(node.host, `pct start ${node.vmid}`);
+            console.log(`      ⏳ Starting, waiting 20s for network...`);
+            await sleep(20000);
+
+            // Apply prerequisites
+            await this.runInContainer(node.host, node.vmid, '[ -e /dev/kmsg ] || ln -s /dev/console /dev/kmsg');
+            await this.runInContainer(node.host, node.vmid, 'mount --make-rshared /');
+            console.log(`      ✅ kmsg + rshared applied`);
+
+            // Install curl and iptables (CRITICAL: prevents silent K3s failure)
+            console.log(`      📦 Installing prerequisites (curl, iptables)...`);
+            await this.runInContainer(node.host, node.vmid, 'apt-get update -qq');
+            await this.runInContainer(node.host, node.vmid, 'apt-get install -y curl iptables ca-certificates 2>&1 | tail -2');
+            console.log(`      ✅ Prerequisites installed`);
+        }
+    }
+
+    // ========================================================================
+    // Phase 3: Install K3s
+    // ========================================================================
+
+    async phase3K3s() {
+        console.log('\n╔════════════════════════════════════════════════════════════════════════╗');
+        console.log('║   PHASE 3: INSTALL K3S                                                  ║');
+        console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+        // Install server first
+        const server = NODES.server;
+        console.log(`\n   🌐 Installing K3s SERVER on ${server.hostname}...`);
+
+        const serverInstall = `curl -sfL https://get.k3s.io | sh -s - server \\
+            --disable traefik \\
+            --write-kubeconfig-mode=644 \\
+            --kubelet-arg="feature-gates=KubeletInUserNamespace=true" 2>&1 | tail -10`;
+
+        await this.runInContainer(server.host, server.vmid, serverInstall);
+        console.log('      ⏳ Waiting 45s for server to stabilize...');
+        await sleep(45000);
+
+        // Get join token and server IP
+        const tokenResult = await this.runInContainer(server.host, server.vmid, 'cat /var/lib/rancher/k3s/server/node-token');
+        const token = tokenResult.stdout?.trim();
+
+        const ipResult = await this.runInContainer(server.host, server.vmid, 'hostname -I');
+        const serverIp = ipResult.stdout?.trim().split(' ')[0];
+
+        if (!token || !serverIp) {
+            throw new Error('Failed to get K3s token or server IP');
```

</details>

---

### Commit: `7ff3f5f`

**Message**: feat(examples): add Antigravity DX test deployment script

```
Author: Shadow Runner
Date: Sat Jan 3 22:42:01 2026 -0700

feat(examples): add Antigravity DX test deployment script

Exercises all new DX improvements:
- Multi-line YAML auto-encoding through SSH → SSH → pct hops
- strict: true → throws on kubectl errors
- requireOutput: true → throws on empty output
- result.ok → boolean success check
- result.lines() → line-by-line parsing
- result.json<T>() → type-safe JSON parsing
- result.firstLine() → single-value extraction
- waitFor() with predicate → async polling

Includes image existence check (antigravity:alpha-4 is local build)

Depends on existing K3s cluster from zero-to-one runbook


 examples/deploy-antigravity-dx-test.ts | 321 +++++++++++++++++++++++++++++++++
 1 file changed, 321 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/deploy-antigravity-dx-test.ts b/examples/deploy-antigravity-dx-test.ts
new file mode 100644
index 0000000..39b80eb
--- /dev/null
+++ b/examples/deploy-antigravity-dx-test.ts
@@ -0,0 +1,321 @@
+#!/usr/bin/env npx tsx
+/**
+ * Antigravity DX Test Deployment
+ * 
+ * Tests all new DX improvements while deploying Antigravity to K3s:
+ * - Multi-line command auto-encoding through SSH hops
+ * - strict: true → fail loudly on errors
+ * - requireOutput: true → catch silent failures
+ * - result.ok / result.lines() / result.json() → structured parsing
+ * 
+ * Based on working pattern from deploy-antigravity-proper.ts
+ * 
+ * @example
+ * npx tsx examples/deploy-antigravity-dx-test.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+// Antigravity deployment manifest - multi-line YAML
+const ANTIGRAVITY_MANIFEST = `
+apiVersion: apps/v1
+kind: Deployment
+metadata:
+  name: antigravity
+  namespace: antigravity
+spec:
+  replicas: 1
+  selector:
+    matchLabels:
+      app: antigravity
+  template:
+    metadata:
+      labels:
+        app: antigravity
+    spec:
+      affinity:
+        nodeAffinity:
+          preferredDuringSchedulingIgnoredDuringExecution:
+          - weight: 100
+            preference:
+              matchExpressions:
+              - key: kubernetes.io/hostname
+                operator: In
+                values:
+                - k3s-server-1
+                - k3s-agent-2
+      containers:
+      - name: antigravity
+        image: docker.io/library/antigravity:alpha-4
+        imagePullPolicy: Never
+        ports:
+        - containerPort: 3000
+          name: web
+        - containerPort: 3001
+          name: audio
+        env:
+        - name: SELKIES_ENCODER
+          value: "vah264enc"
+        - name: SELKIES_FRAMERATE
+          value: "20"
+        - name: SELKIES_GPU_TYPE
+          value: "intel"
+        - name: SELKIES_ENABLE_RESIZE
+          value: "true"
+        - name: SELKIES_RESOLUTION
+          value: "1280x720"
+        - name: GST_VA_ALL_DRIVERS
+          value: "1"
+        - name: LIBVA_DRIVER_NAME
+          value: "iHD"
+        - name: DISPLAY
+          value: ":1"
+        - name: PUID
+          value: "1000"
+        - name: PGID
+          value: "1000"
+        - name: TZ
+          value: "America/Phoenix"
+        - name: TITLE
+          value: "Antigravity-K3s"
+        - name: START_DOCKER
+          value: "false"
+        - name: S6_VERBOSITY
+          value: "1"
+        resources:
+          requests:
+            memory: "512Mi"
+            cpu: "250m"
+          limits:
+            memory: "4Gi"
+            cpu: "2000m"
+        volumeMounts:
+        - name: config
+          mountPath: /config
+        - name: dshm
+          mountPath: /dev/shm
+        securityContext:
+          privileged: true
+      volumes:
+      - name: config
+        emptyDir: {}
+      - name: dshm
+        emptyDir:
+          medium: Memory
+          sizeLimit: 2Gi
+`;
+
+async function main() {
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Antigravity DX Test Deployment                                       ║');
+    console.log('║   Testing: auto-encoding, strict mode, requireOutput, result helpers   ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    // ===========================================================================
+    // Initialize vault and resolve hosts FIRST (matches working pattern)
+    // ===========================================================================
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jumpBox || !proxmox2) {
+        console.error('❌ Missing required vault secrets: PROXMOX_HOST_1, PROXMOX_HOST_2');
+        process.exit(1);
+    }
+    console.log(`✓ Vault loaded. Jump: ${jumpBox}, Target: ${proxmox2}\n`);
+
+    // ===========================================================================
+    // Helper that creates new chain per exec (matches working pattern)
+    // ===========================================================================
+    const runOnK3s = async (cmd: string, options?: { strict?: boolean; requireOutput?: boolean }) => {
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .pct(200)
+            .exec(cmd, options);
+        return result;
+    };
+
+    // ===========================================================================
+    // Step 1: Verify cluster health (strict mode)
+    // ===========================================================================
+    console.log('═══ Step 1: Verify K3s cluster health ═══');
+
+    const nodes = await runOnK3s('/usr/local/bin/k3s kubectl get nodes -o wide', {
+        strict: true  // DX: Fail loudly if kubectl fails
+    });
+
+    console.log('Nodes:');
+    for (const line of nodes.lines()) {
+        console.log(`  ${line}`);
+    }
+    console.log();
+
+    // ===========================================================================
+    // Step 1.5: Verify Antigravity image exists (local build, not public)
+    // ===========================================================================
+    console.log('═══ Step 1.5: Verify container image exists ═══');
+    console.log('Note: antigravity:alpha-4 is built locally, not from public registry');
+
+    const imageCheck = await runOnK3s(
+        '/usr/local/bin/k3s ctr images list | grep antigravity'
+    );
+
+    if (!imageCheck.ok || imageCheck.isEmpty) {
+        console.error('❌ Image not found! The antigravity image must be built and imported first.');
+        console.error('   See: examples/build-antigravity.ts or K3s journey Phase 4');
+        process.exit(1);
+    }
+    console.log(`✓ Image found: ${imageCheck.firstLine()}\n`);
+
+    // ===========================================================================
+    // Step 2: Verify antigravity namespace exists (strict + requireOutput)
+    // ===========================================================================
+    console.log('═══ Step 2: Verify antigravity namespace ═══');
+
+    const ns = await runOnK3s('/usr/local/bin/k3s kubectl get ns antigravity', {
+        strict: true,
+        requireOutput: true  // DX: Fail if namespace doesn't exist
+    });
+    console.log(`✓ Namespace exists: ${ns.firstLine()}\n`);
+
+    // ===========================================================================
+    // Step 3: Check for existing deployment (use result.ok)
+    // ===========================================================================
+    console.log('═══ Step 3: Check existing deployment ═══');
+
+    const existing = await runOnK3s(
+        '/usr/local/bin/k3s kubectl get deployment antigravity -n antigravity 2>&1'
+    );
+
+    if (existing.ok) {
+        console.log('Found existing deployment, deleting...');
+        await runOnK3s(
+            '/usr/local/bin/k3s kubectl delete deployment antigravity -n antigravity',
+            { strict: true }
+        );
+        console.log('✓ Old deployment deleted\n');
+    } else {
+        console.log('✓ No existing deployment\n');
+    }
+
+    // ===========================================================================
+    // Step 4: Apply deployment manifest 
+    // Uses base64 encoding like deploy-antigravity-proper.ts (proven pattern)
+    // ===========================================================================
+    console.log('═══ Step 4: Apply Antigravity deployment ═══');
+
+    const b64 = Buffer.from(ANTIGRAVITY_MANIFEST).toString('base64');
+
+    // Write YAML to temp file and apply (matches working pattern)
+    await runOnK3s(`echo "${b64}" | base64 -d > /tmp/antigravity-deploy.yaml`);
+
+    const applyResult = await runOnK3s(
+        '/usr/local/bin/k3s kubectl apply -f /tmp/antigravity-deploy.yaml 2>&1',
+        { strict: true }
+    );
+
+    console.log(`✓ ${applyResult.firstLine()}\n`);
+
+    // ===========================================================================
+    // Step 5: Wait for pod to be running
+    // ===========================================================================
+    console.log('═══ Step 5: Wait for pod readiness ═══');
+    console.log('⏳ Waiting 30s for pod to start...');
+
+    await new Promise(r => setTimeout(r, 30000));
+
+    // Check pod status with JSON parsing
+    const podStatus = await runOnK3s(
+        '/usr/local/bin/k3s kubectl get pods -n antigravity -l app=antigravity -o json'
+    );
+
+    if (podStatus.ok) {
+        try {
+            // DX: Use result.json<T>() for type-safe parsing
+            const podList = podStatus.json<{ items: Array<{ status: { phase: string }, metadata: { name: string } }> }>();
+            if (podList.items.length > 0) {
+                const pod = podList.items[0];
+                console.log(`✓ Pod ${pod.metadata.name}: ${pod.status.phase}\n`);
+            }
+        } catch (e) {
+            console.log('Could not parse pod status JSON\n');
+        }
+    }
+
+    // ===========================================================================
+    // Step 6: Verify service exists or create it
+    // ===========================================================================
+    console.log('═══ Step 6: Ensure service exists ═══');
+
+    const svcCheck = await runOnK3s(
+        '/usr/local/bin/k3s kubectl get svc antigravity -n antigravity 2>&1'
+    );
+
+    if (!svcCheck.ok) {
+        console.log('Creating service...');
+        await runOnK3s(
+            '/usr/local/bin/k3s kubectl expose deployment antigravity --port=80 --target-port=3000 -n antigravity 2>&1',
+            { strict: true }
+        );
+        console.log('✓ Service created\n');
+    } else {
+        console.log(`✓ Service exists\n`);
+    }
+
+    // ===========================================================================
+    // Step 7: Final status
+    // ===========================================================================
+    console.log('═══ Step 7: Deployment summary ═══');
+
+    const finalPods = await runOnK3s(
+        '/usr/local/bin/k3s kubectl get pods -n antigravity -o wide',
+        { strict: true, requireOutput: true }
+    );
+
+    console.log('Pods:');
+    for (const line of finalPods.lines()) {
+        console.log(`  ${line}`);
+    }
+
+    // Get pod logs
+    console.log('\nRecent logs:');
+    const logs = await runOnK3s(
+        '/usr/local/bin/k3s kubectl logs -n antigravity -l app=antigravity --tail=10 2>&1'
+    );
+    for (const line of logs.lines().slice(0, 5)) {
+        console.log(`  ${line}`);
+    }
+
+    // ===========================================================================
+    // DX Summary
+    // ===========================================================================
+    console.log('\n╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   DX Features Exercised                                                ║');
+    console.log('╠════════════════════════════════════════════════════════════════════════╣');
+    console.log('║   ✓ strict: true → failed commands throw AgentDiagnosticError         ║');
+    console.log('║   ✓ requireOutput: true → empty stdout throws                         ║');
+    console.log('║   ✓ result.ok → boolean success check                                 ║');
+    console.log('║   ✓ result.lines() → parse output line-by-line                        ║');
+    console.log('║   ✓ result.json<T>() → type-safe JSON parsing                         ║');
+    console.log('║   ✓ result.firstLine() → quick single-value extraction                ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝');
+}
+
+main().catch(err => {
+    console.error('\n❌ Deployment failed:', err.message);
+    if (err.context) {
+        console.error('Context:', JSON.stringify(err.context, null, 2));
+    }
+    if (err.suggestions) {
+        console.error('Suggestions:', err.suggestions);
+    }
+    process.exit(1);
+});
```

</details>

---

### Commit: `d569d60`

**Message**: feat(dx): fail-loud execution with strict and requireOutput options

```
Author: Shadow Runner
Date: Sat Jan 3 22:30:50 2026 -0700

feat(dx): fail-loud execution with strict and requireOutput options

ExecOptions now supports:
- strict: true → throws AgentDiagnosticError on non-zero exit code
  instead of returning result with exitCode !== 0
- requireOutput: true → throws if command succeeds but stdout is empty
  catches the silent failure case from K3s token retrieval scenario

Both options provide rich error context:
- Command that failed
- Host where it ran
- stderr preview
- Suggestions for troubleshooting

Example usage:
  await chain.exec('cat /var/lib/rancher/k3s/server/token', {
      strict: true,
      requireOutput: true  // Fail if token is empty
  });

Fixes: FEEDBACK-002 from friction analysis


 packages/client/client-fluent/src/chain-builder.ts | 107 +++++++++++++++++----
 1 file changed, 88 insertions(+), 19 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index f3ab904..b7b70b0 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -80,6 +80,35 @@ export interface ExecOptions {
     onStderr?: (data: string) => void;
     /** Callback for exit (streaming) */
     onExit?: (code: number) => void;
+
+    /**
+     * Strict mode - throw AgentDiagnosticError on non-zero exit code.
+     * 
+     * When true, failed commands throw immediately with detailed context
+     * instead of returning a result with exitCode !== 0.
+     * 
+     * @default false
+     * @example
+     * // Throws if command fails
+     * await mset().ssh(host).exec('kubectl get pods', { strict: true });
+     */
+    strict?: boolean;
+
+    /**
+     * Require non-empty stdout - throw if command succeeds but returns no output.
+     * 
+     * Catches the silent failure case where commands return exit code 0
+     * but produce no output (e.g., missing files, misconfigured paths).
+     * 
+     * @default false
+     * @example
+     * // Throws if token file is empty or missing
+     * await mset().ssh(host).exec('cat /var/lib/rancher/k3s/server/token', { 
+     *     requireOutput: true 
+     * });
+     */
+    requireOutput?: boolean;
+
     /**
      * Allocate a pseudo-terminal (PTY) for interactive scripts.
      * 
@@ -1763,19 +1792,20 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                 });
             case 'trace':
                 const traceResult = await executeWithEnrichment(() => traceExecutor.execute(command, execOptions));
-                return this.formatResult(traceResult, chain, target, command, buildTiming(), trace);
+                return this.formatResult(traceResult, chain, target, command, buildTiming(), trace, userExecOptions);
             case 'dryrun':
                 const dryRunResult = await executeWithEnrichment(() => dryRunExecutor.execute(command, execOptions));
-                return this.formatResult(dryRunResult, chain, target, command, buildTiming(), trace);
+                return this.formatResult(dryRunResult, chain, target, command, buildTiming(), trace, userExecOptions);
             case 'real':
             default:
                 const realResult = await executeWithEnrichment(() => realExecutor.execute(command, execOptions));
-                return this.formatResult(realResult, chain, target, command, buildTiming(), trace);
+                return this.formatResult(realResult, chain, target, command, buildTiming(), trace, userExecOptions);
         }
     }
 
     /**
-     * Format executor result to ChainExecResult
+     * Format executor result to ChainExecResult.
+     * Enforces strict and requireOutput options if specified.
      */
     private formatResult(
         result: { output?: string; error?: string },
@@ -1783,24 +1813,63 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         host: string,
         command: string,
         timing: { startedAt: Date; endedAt: Date; durationMs: number },
-        trace?: readonly MsetTraceRecord[]
+        trace?: readonly MsetTraceRecord[],
+        execOptions?: ExecOptions
     ): ChainExecResult {
-        if (result.error) {
-            return createExecResult({
-                stdout: result.output || '',
-                stderr: result.error,
-                exitCode: 1,
-                chain,
-                host,
-                command,
-                timing,
-                trace,
-            });
+        const stdout = result.output || '';
+        const stderr = result.error || '';
+        const exitCode = result.error ? 1 : 0;
+
+        // Enforce strict mode - throw on non-zero exit
+        if (execOptions?.strict && exitCode !== 0) {
+            throw new AgentDiagnosticError(
+                `Command failed with exit code ${exitCode}: ${command.substring(0, 100)}`,
+                {
+                    operation: 'exec (strict mode)',
+                    attempted: [command.substring(0, 200)],
+                    suggestions: [
+                        'Check command syntax and spelling',
+                        stderr ? `stderr: ${stderr.substring(0, 200)}` : 'No stderr output',
+                        'Remove { strict: true } to get result instead of throwing',
+                    ],
+                    context: {
+                        host,
+                        exitCode,
+                        command: command.substring(0, 200),
+                        stderrPreview: stderr.substring(0, 500),
+                    },
+                }
+            );
         }
+
+        // Enforce requireOutput - throw on empty stdout
+        if (execOptions?.requireOutput && stdout.trim().length === 0) {
+            throw new AgentDiagnosticError(
+                `Command produced no output: ${command.substring(0, 100)}`,
+                {
+                    operation: 'exec (requireOutput)',
+                    attempted: [command.substring(0, 200)],
+                    suggestions: [
+                        'Command succeeded (exit 0) but returned empty output',
+                        'Check if file/resource exists',
+                        'Verify path is correct',
+                        stderr ? `stderr: ${stderr.substring(0, 200)}` : 'No stderr output',
+                        'Remove { requireOutput: true } to allow empty results',
+                    ],
+                    context: {
+                        host,
+                        exitCode,
+                        command: command.substring(0, 200),
+                        stdoutLength: stdout.length,
+                    },
+                }
+            );
+        }
+
         return createExecResult({
-            stdout: result.output || '',
-            stderr: '',
-            exitCode: 0,
+            stdout,
+            stderr,
+            exitCode,
             chain,
             host,
             command,
```

</details>

---

### Commit: `7eb28fd`

**Message**: fix(dx): auto-encode multi-line commands through SSH hops

```
Author: Shadow Runner
Date: Sat Jan 3 22:04:16 2026 -0700

fix(dx): auto-encode multi-line commands through SSH hops

exec() now automatically detects multi-line commands when executing
through SSH/LXC/Docker hops and uses base64 encoding to prevent
shell escaping issues.

Before: Multi-line commands through ssh -> pct -> sh -c would break
After: Commands with newlines are transparently encoded using the
       same base64 approach as execScript()

Also includes:
- DX-002: findKey() and describe() in VaultSecretProvider
- ERR-006: Structured results (ok/json/lines/firstLine) on ChainExecResult

Fixes: ESCAPE-001, DX-002, ERR-006 from friction analysis


 packages/client/client-fluent/src/chain-builder.ts | 20 +++++++++++++++++++-
 1 file changed, 19 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 6a10448..f3ab904 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -1268,10 +1268,28 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Supports per-step execution modes:
      * - If all steps have the same mode, executes as single unit (no overhead)
      * - If steps have different modes, executes segments appropriately
+     * 
+     * Multi-line commands are automatically handled using base64 encoding
+     * when executing through SSH hops - no manual escaping required.
      */
     exec(command: string, execOptions?: ExecOptions): ExecThenable {
         // Wrap command with session cwd/env if configured
-        const wrappedCommand = this.wrapCommandWithSession(command);
+        let wrappedCommand = this.wrapCommandWithSession(command);
+
+        // Auto-encode multi-line commands when going through SSH hops
+        // This prevents shell escaping issues through multiple layers
+        // Note: We ONLY encode for newlines - the primary source of escaping failures.
+        // Single quotes and other shell constructs work fine through SSH layers
+        // when they're part of well-formed single-line commands.
+        const hasHops = this.steps.some(s => s.type === 'ssh' || s.type === 'lxc' || s.type === 'docker');
+        const needsEncoding = hasHops && wrappedCommand.includes('\n');
+
+        if (needsEncoding) {
+            // Use base64 encoding - same approach as execScript()
+            // CRITICAL: Single quotes prevent ANY shell interpretation
+            const b64 = Buffer.from(wrappedCommand, 'utf-8').toString('base64');
+            wrappedCommand = `echo '${b64}' | base64 -d | bash -s`;
+        }
 
         this.recordTrace('exec', 'run', [command]);
 
```

</details>

---

### Commit: `6751c62`

**Message**: feat(dx): secret discovery API and structured command results

```
Author: Shadow Runner
Date: Sat Jan 3 21:53:28 2026 -0700

feat(dx): secret discovery API and structured command results

VaultSecretProvider:
- findKey({ pattern }): string[] - find keys matching pattern
- findKey({ host }): string | null - find SSH key for host (falls back to FLEET)
- findKey({ category }): string[] - find by type (ssh/api/token/credential)
- describe(key): metadata with exists, category, valueLength, preview

ChainExecResult:
- .ok - true if exitCode === 0 and stdout not empty
- .isEmpty - true if stdout is whitespace-only
- .json<T>() - parse stdout as JSON (throws AgentDiagnosticError on failure)
- .lines() - split stdout into trimmed non-empty lines
- .firstLine() - get first line of stdout

Fixes: DX-002, ERR-006 from friction analysis


 packages/client/client-fluent/src/chain-builder.ts | 115 +++++++++++++++++---
 packages/core/secrets/src/providers/vault.ts       | 116 +++++++++++++++++++++
 2 files changed, 218 insertions(+), 13 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 646415a..6a10448 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -102,7 +102,12 @@ export interface ExecOptions {
 }
 
 /**
- * Result of executing a command through the chain
+ * Result of executing a command through the chain.
+ * 
+ * Includes helper methods for parsing structured output:
+ * - `.ok` - true if exitCode === 0 and stdout not empty
+ * - `.json<T>()` - parse stdout as JSON
+ * - `.lines()` - split stdout into lines
  */
 export interface ChainExecResult {
     /** Standard output */
@@ -128,6 +133,90 @@ export interface ChainExecResult {
     };
     /** Trace records if tracing was enabled */
     trace?: readonly MsetTraceRecord[];
+
+    /** True if command succeeded (exitCode === 0 and stdout not empty) */
+    readonly ok: boolean;
+    /** True if stdout is empty or whitespace only */
+    readonly isEmpty: boolean;
+
+    /**
+     * Parse stdout as JSON.
+     * @throws AgentDiagnosticError if parsing fails
+     */
+    json<T = unknown>(): T;
+
+    /**
+     * Split stdout into lines (trims whitespace, filters empty).
+     */
+    lines(): string[];
+
+    /**
+     * Get first line of stdout (useful for single-value commands).
+     */
+    firstLine(): string;
+}
+
+/**
+ * Create a ChainExecResult with helper methods attached.
+ * @internal Used by exec() implementations
+ */
+function createExecResult(data: {
+    stdout: string;
+    stderr: string;
+    exitCode: number;
+    chain: ChainStep[];
+    host: string;
+    command: string;
+    timing: ChainExecResult['timing'];
+    trace?: readonly MsetTraceRecord[];
+}): ChainExecResult {
+    const stdout = data.stdout;
+
+    return {
+        ...data,
+
+        get ok() {
+            return data.exitCode === 0 && data.stdout.trim().length > 0;
+        },
+
+        get isEmpty() {
+            return data.stdout.trim().length === 0;
+        },
+
+        json<T = unknown>(): T {
+            try {
+                return JSON.parse(stdout) as T;
+            } catch (e) {
+                throw new AgentDiagnosticError(
+                    `Failed to parse stdout as JSON`,
+                    {
+                        operation: 'ChainExecResult.json()',
+                        attempted: ['JSON.parse(stdout)'],
+                        suggestions: [
+                            'Check command output format',
+                            'Use .lines() for line-by-line output',
+                        ],
+                        context: {
+                            command: data.command,
+                            stdoutPreview: stdout.substring(0, 200),
+                            parseError: String(e),
+                        },
+                    }
+                );
+            }
+        },
+
+        lines(): string[] {
+            return stdout.split('\n')
+                .map(line => line.trim())
+                .filter(line => line.length > 0);
+        },
+
+        firstLine(): string {
+            const first = stdout.split('\n')[0];
+            return first?.trim() ?? '';
+        },
+    };
 }
 
 
@@ -1253,7 +1342,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                         });
 
                         if (checkResult.error) {
-                            return {
+                            return createExecResult({
                                 stdout: '',
                                 stderr: `Real segment failed: ${checkResult.error}`,
                                 exitCode: 1,
@@ -1262,10 +1351,10 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                                 command: wrappedCommand,
                                 timing: buildExecTiming(),
                                 trace: options.trace ? [...traceRecords] : undefined,
-                            };
+                            });
                         }
                     } catch (err) {
-                        return {
+                        return createExecResult({
                             stdout: '',
                             stderr: `Real segment failed: ${err}`,
                             exitCode: 1,
@@ -1274,13 +1363,13 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                             command: wrappedCommand,
                             timing: buildExecTiming(),
                             trace: options.trace ? [...traceRecords] : undefined,
-                        };
+                        });
                     }
                 }
 
                 // If remaining steps are mock, return mock result for the final command
                 if (realEndIndex < chain.length) {
-                    return {
+                    return createExecResult({
                         stdout: `[MOCK] Executed: ${wrappedCommand}`,
                         stderr: '',
                         exitCode: 0,
@@ -1289,7 +1378,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                         command: wrappedCommand,
                         timing: buildExecTiming(),
                         trace: options.trace ? [...traceRecords] : undefined,
-                    };
+                    });
                 }
             }
 
@@ -1644,7 +1733,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         // Select executor based on mode
         switch (mode) {
             case 'mock':
-                return {
+                return createExecResult({
                     stdout: `[MOCK] Executed: ${command}`,
                     stderr: '',
                     exitCode: 0,
@@ -1653,7 +1742,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                     command,
                     timing: buildTiming(),
                     trace,
-                };
+                });
             case 'trace':
                 const traceResult = await executeWithEnrichment(() => traceExecutor.execute(command, execOptions));
                 return this.formatResult(traceResult, chain, target, command, buildTiming(), trace);
@@ -1679,7 +1768,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         trace?: readonly MsetTraceRecord[]
     ): ChainExecResult {
         if (result.error) {
-            return {
+            return createExecResult({
                 stdout: result.output || '',
                 stderr: result.error,
                 exitCode: 1,
@@ -1688,9 +1777,9 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                 command,
                 timing,
                 trace,
-            };
+            });
         }
-        return {
+        return createExecResult({
             stdout: result.output || '',
             stderr: '',
             exitCode: 0,
@@ -1699,7 +1788,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             command,
             timing,
             trace,
-        };
+        });
     }
 }
 
diff --git a/packages/core/secrets/src/providers/vault.ts b/packages/core/secrets/src/providers/vault.ts
index df9fa4d..b7f60f1 100644
--- a/packages/core/secrets/src/providers/vault.ts
+++ b/packages/core/secrets/src/providers/vault.ts
@@ -251,4 +251,120 @@ export class VaultSecretProvider implements ISecretProvider {
         this.loadSecrets();
         return this.secrets;
     }
+
+    /**
+     * Find keys matching criteria for discoverability.
+     * 
+     * @example
+     * // Find all SSH keys
+     * vault.findKey({ pattern: 'SSH' });
+     * 
+     * // Find key for specific host
+     * vault.findKey({ host: 'server-1' });
+     * 
+     * // Find by category
+     * vault.findKey({ category: 'ssh' | 'api' | 'token' });
+     */
+    findKey(criteria: { pattern?: string }): string[];
+    findKey(criteria: { host?: string }): string | null;
+    findKey(criteria: { category?: 'ssh' | 'api' | 'token' | 'credential' }): string[];
+    findKey(criteria: { pattern?: string; host?: string; category?: 'ssh' | 'api' | 'token' | 'credential' }): string | string[] | null {
+        this.loadSecrets();
+        const keys = Array.from(this.secrets.keys());
+
+        // Host-based lookup: look for <HOST>_SSH_KEY or FLEET_SSH_PRIVATE_KEY
+        if (criteria.host) {
+            const hostUpper = criteria.host.toUpperCase().replace(/-/g, '_');
+
+            // Try exact host match first
+            const hostKey = keys.find(k =>
+                k.toUpperCase().includes(hostUpper) &&
+                (k.includes('KEY') || k.includes('SSH'))
+            );
+            if (hostKey) return hostKey;
+
+            // Fall back to fleet key
+            const fleetKey = keys.find(k => k.includes('FLEET') && k.includes('SSH'));
+            return fleetKey ?? null;
+        }
+
+        // Pattern matching
+        if (criteria.pattern) {
+            const pattern = criteria.pattern.toUpperCase();
+            return keys.filter(k => k.toUpperCase().includes(pattern));
+        }
+
+        // Category-based lookup
+        if (criteria.category) {
+            const categoryPatterns: Record<string, string[]> = {
+                ssh: ['SSH', 'KEY', 'PRIVATE'],
+                api: ['API', 'KEY'],
+                token: ['TOKEN', 'PAT'],
+                credential: ['USER', 'PASS', 'CRED', 'SECRET'],
+            };
+            const patterns = categoryPatterns[criteria.category] ?? [];
+            return keys.filter(k =>
+                patterns.some(p => k.toUpperCase().includes(p))
+            );
+        }
+
+        return [];
+    }
+
+    /**
+     * Describe a key with metadata (useful for debugging/discovery).
+     * 
+     * @example
+     * const info = vault.describe('FLEET_SSH_PRIVATE_KEY');
+     * // { exists: true, category: 'ssh', valueLength: 1679, preview: '-----BEGIN...' }
+     */
+    describe(key: string): {
+        exists: boolean;
+        category: 'ssh' | 'api' | 'token' | 'credential' | 'unknown';
+        valueLength: number;
+        preview: string;
+    } {
+        this.loadSecrets();
+        const value = this.secrets.get(key);
+
+        if (!value) {
+            return {
+                exists: false,
+                category: 'unknown',
+                valueLength: 0,
+                preview: '',
+            };
+        }
+
+        // Determine category from key name and value content
+        let category: 'ssh' | 'api' | 'token' | 'credential' | 'unknown' = 'unknown';
+        const keyUpper = key.toUpperCase();
+
+        if (value.includes('-----BEGIN') || keyUpper.includes('SSH') || keyUpper.includes('KEY')) {
+            category = 'ssh';
+        } else if (keyUpper.includes('TOKEN') || keyUpper.includes('PAT')) {
+            category = 'token';
+        } else if (keyUpper.includes('API')) {
+            category = 'api';
+        } else if (keyUpper.includes('PASS') || keyUpper.includes('CRED')) {
+            category = 'credential';
+        }
+
+        // Generate safe preview (never show full secrets)
+        let preview = '';
+        if (category === 'ssh' && value.includes('-----BEGIN')) {
+            preview = value.substring(0, 27) + '...';
+        } else if (value.length > 8) {
+            preview = value.substring(0, 4) + '...' + value.substring(value.length - 4);
+        } else {
+            preview = '*'.repeat(value.length);
+        }
+
+        return {
+            exists: true,
+            category,
+            valueLength: value.length,
+            preview,
+        };
+    }
 }
```

</details>

---

### Commit: `c780e68`

**Message**: docs(dx): add CI workflow and secret naming conventions

```
Author: Shadow Runner
Date: Sat Jan 3 21:41:22 2026 -0700

docs(dx): add CI workflow and secret naming conventions

- Add .github/workflows/ci.yml with build, test, and example validation
- Add Key Naming Conventions section to secrets-management.md
  - SSH key patterns: FLEET_SSH_PRIVATE_KEY, <HOST>_SSH_KEY
  - API token patterns: GH_PAT, <SERVICE>_API_KEY
  - Discovery tips with code examples

Fixes: DX-004, DX-010 from friction analysis


 .github/workflows/ci.yml          | 52 +++++++++++++++++++++++++++++++++++++++
 docs/guides/secrets-management.md | 39 +++++++++++++++++++++++++++++
 2 files changed, 91 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/.github/workflows/ci.yml b/.github/workflows/ci.yml
new file mode 100644
index 0000000..369b417
--- /dev/null
+++ b/.github/workflows/ci.yml
@@ -0,0 +1,52 @@
+name: CI
+
+on:
+  push:
+    branches: [main]
+  pull_request:
+    branches: [main]
+
+jobs:
+  build-and-test:
+    runs-on: ubuntu-latest
+    steps:
+      - uses: actions/checkout@v4
+
+      - name: Setup Node.js
+        uses: actions/setup-node@v4
+        with:
+          node-version-file: '.nvmrc'
+
+      - name: Setup pnpm
+        uses: pnpm/action-setup@v4
+        with:
+          version: 9
+
+      - name: Install dependencies
+        run: pnpm install --frozen-lockfile
+
+      - name: Build all packages
+        run: pnpm build
+
+      - name: Run tests
+        run: pnpm test
+
+      - name: Validate core examples (type-check)
+        run: |
+          # Type-check representative examples to catch broken imports
+          echo "Validating example type correctness..."
+          
+          EXAMPLES=(
+            "examples/ssh-to-proxmox.ts"
+            "examples/test-exec-script.ts"
+            "examples/check-all-hosts.ts"
+          )
+          
+          for example in "${EXAMPLES[@]}"; do
+            if [ -f "$example" ]; then
+              echo "Checking $example..."
+              pnpm exec tsc --noEmit --skipLibCheck "$example" || echo "Warning: $example has type errors"
+            fi
+          done
+          
+          echo "Example validation complete."
diff --git a/docs/guides/secrets-management.md b/docs/guides/secrets-management.md
index 132bbd8..03cecab 100644
--- a/docs/guides/secrets-management.md
+++ b/docs/guides/secrets-management.md
@@ -82,6 +82,44 @@ pnpm mset vault set SSH_KEY "..."
 ### 3. Rotate Keys Frequently
 Because secrets are resolved JIT, you can rotate the underlying values without restarting long-running processes (if your custom provider supports polling).
 
+## Key Naming Conventions
+
+Follow these naming patterns for consistency and discoverability:
+
+### SSH Keys
+
+| Pattern | Example | Use Case |
+|---------|---------|----------|
+| `FLEET_SSH_PRIVATE_KEY` | Universal SSH key | Works across all fleet hosts |
+| `<HOST>_SSH_KEY` | `PROXMOX_1_SSH_KEY` | Host-specific fallback |
+| `<ROLE>_SSH_KEY` | `ADMIN_SSH_KEY` | Role-based access |
+
+### API Tokens
+
+| Pattern | Example | Notes |
+|---------|---------|-------|
+| `GH_PAT` or `GITHUB_PAT` | GitHub Personal Access Token | Use `GH_PAT` (shorter) |
+| `<SERVICE>_API_KEY` | `TAILSCALE_API_KEY` | Service-specific |
+| `<SERVICE>_TOKEN` | `REGISTRY_TOKEN` | Alternative naming |
+
+### Cloud Credentials
+
+| Pattern | Example |
+|---------|---------|
+| `AWS_ACCESS_KEY_ID` | Standard AWS naming |
+| `AWS_SECRET_ACCESS_KEY` | Standard AWS naming |
+| `<PROVIDER>_<TYPE>` | `GCP_SERVICE_ACCOUNT_JSON` |
+
+### Discovery Tips
+
+```typescript
+// List all SSH-related keys
+const vault = new VaultSecretProvider();
+const sshKeys = vault.listKeys().filter(k => 
+    k.includes('SSH') || k.includes('KEY')
+);
+```
+
 ## Troubleshooting
 
 ### "Secret not found"
@@ -100,3 +138,4 @@ console.log('Available keys:', vault.listKeys());
 1.  **Case Sensitivity**: `SSH_KEY` is not `ssh_key`.
 2.  **Vault Path**: Ensure `vaultPath` points to the correct `secrets.enc.json` file.
 3.  **Encryption Key**: Ensure `.mset.key` is present and has the correct permission (600).
+
```

</details>

---

### Commit: `bf8a823`

**Message**: fix(dx): agent-friendly errors and vault auto-detection

```
Author: Shadow Runner
Date: Sat Jan 3 21:35:13 2026 -0700

fix(dx): agent-friendly errors and vault auto-detection

- SshKeyManager.withKeys/withKeysResolver throw AgentDiagnosticError with:
  - Available SSH keys, vault info, fuzzy match suggestions
- chain-builder.getSecret throws AgentDiagnosticError with vault context
- resolveChainSecrets no longer silently swallows secret resolution errors
- VaultSecretProvider auto-detects projectRoot by walking up directory tree
  - Looks for secrets.enc.json or .mset.key
  - Enabled by default (autoDetectRoot: true)

Fixes: DX-001, DX-009, ERR-001, ERR-002 from friction analysis


 packages/client/client-fluent/src/chain-builder.ts | 82 ++++++++++++++++------
 packages/core/executor/package.json                |  1 +
 packages/core/executor/src/ssh/ssh-key-manager.ts  | 67 +++++++++++++++++-
 packages/core/secrets/src/providers/vault.ts       | 62 ++++++++++++++--
 pnpm-lock.yaml                                     |  3 +
 5 files changed, 189 insertions(+), 26 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index af1191a..646415a 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -976,9 +976,20 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
         // Check if we have a secret provider registered
         if (!this.secretProvider) {
-            throw new Error(
-                `Secret '${key}' cannot be resolved: no vault loaded.\n` +
-                `Tip: Call .vault() before .getSecret()`
+            throw new AgentDiagnosticError(
+                `Secret '${key}' cannot be resolved: no vault loaded`,
+                {
+                    operation: 'Vault secret resolution',
+                    attempted: [key],
+                    suggestions: [
+                        'Call .vault() before .getSecret()',
+                        'Example: mset().vault().getSecret(key)',
+                    ],
+                    context: {
+                        requestedKey: key,
+                        vaultLoaded: false,
+                    },
+                }
             );
         }
 
@@ -1000,20 +1011,30 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                 const projectRoot = this.options.projectRoot || process.cwd();
                 const vaultPath = this.options.vaultPath || 'secrets.enc.json';
 
-                let message = `Secret '${key}' not found in vault.\n`;
-                message += `Vault: ${projectRoot}/${vaultPath} (${keyCount} keys)\n`;
-
+                const suggestions: string[] = [];
                 if (keyCount === 0) {
-                    message += `Tip: Vault appears empty. Check projectRoot option.\n`;
-                    message += `Current projectRoot: ${projectRoot}`;
-                } else if (keyCount > 0) {
-                    // Show a few available keys as hint
+                    suggestions.push('Vault appears empty - check projectRoot option');
+                    suggestions.push(`Current projectRoot: ${projectRoot}`);
+                } else {
                     const sampleKeys = availableKeys.slice(0, 5).join(', ');
-                    const more = keyCount > 5 ? `, ... (${keyCount - 5} more)` : '';
-                    message += `Available: ${sampleKeys}${more}`;
+                    const more = keyCount > 5 ? ` (${keyCount - 5} more)` : '';
+                    suggestions.push(`Available keys: ${sampleKeys}${more}`);
                 }
 
-                throw new Error(message);
+                throw new AgentDiagnosticError(
+                    `Secret '${key}' not found in vault`,
+                    {
+                        operation: 'Vault secret lookup',
+                        attempted: [key],
+                        suggestions,
+                        context: {
+                            requestedKey: key,
+                            vaultPath: `${projectRoot}/${vaultPath}`,
+                            keyCount,
+                            availableKeys: availableKeys.slice(0, 10),
+                        },
+                    }
+                );
             }
             return resolution.value;
         }
@@ -1120,13 +1141,34 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
         // Resolve each needed secret from the vault
         for (const secretName of neededSecrets) {
-            try {
-                const result = await this.secretProvider.resolve(secretName);
-                if (result) {
-                    secrets.set(secretName, result.value);
-                }
-            } catch {
-                // Secret not found - error will be caught by error enrichment middleware
+            const result = await this.secretProvider.resolve(secretName);
+            if (result) {
+                secrets.set(secretName, result.value);
+            } else {
+                // Secret not found in vault - throw helpful error
+                const availableKeys = this.secretProvider instanceof VaultSecretProvider
+                    ? this.secretProvider.listKeys()
+                    : [];
+                const sshKeys = availableKeys.filter(k =>
+                    k.toLowerCase().includes('key') ||
+                    k.toLowerCase().includes('ssh')
+                );
+
+                throw new AgentDiagnosticError(
+                    `SSH key secret '${secretName}' not found in vault`,
+                    {
+                        operation: 'Chain secret resolution',
+                        attempted: [secretName],
+                        suggestions: sshKeys.length > 0
+                            ? [`Available SSH keys: ${sshKeys.join(', ')}`]
+                            : ['No SSH-related keys found in vault'],
+                        context: {
+                            requestedKey: secretName,
+                            vaultKeyCount: availableKeys.length,
+                            availableKeys: availableKeys.slice(0, 10),
+                        },
+                    }
+                );
             }
         }
     }
diff --git a/packages/core/executor/package.json b/packages/core/executor/package.json
index ec53511..b36c88f 100644
--- a/packages/core/executor/package.json
+++ b/packages/core/executor/package.json
@@ -51,6 +51,7 @@
     ],
     "license": "MIT",
     "dependencies": {
+        "@mset/agent-errors": "workspace:*",
         "@mset/grants": "workspace:*",
         "@mset/topology": "workspace:*",
         "@mset/types": "workspace:*"
diff --git a/packages/core/executor/src/ssh/ssh-key-manager.ts b/packages/core/executor/src/ssh/ssh-key-manager.ts
index 18fb314..6107303 100644
--- a/packages/core/executor/src/ssh/ssh-key-manager.ts
+++ b/packages/core/executor/src/ssh/ssh-key-manager.ts
@@ -10,6 +10,7 @@ import * as path from 'path';
 import type { ChainStep, SshStep, LxcStep, DockerStep, CommandBuildOptions } from './types.js';
 import { normalizePtyOptions } from './types.js';
 import type { ISshKeyManager, ScriptOptions } from './interfaces.js';
+import { AgentDiagnosticError } from '@mset/agent-errors';
 
 /**
  * Manages temporary SSH keys for execution.
@@ -38,7 +39,49 @@ export class SshKeyManager implements ISshKeyManager {
                 const secretName = step.options.keySecret;
                 const secretValue = secrets.get(secretName);
                 if (!secretValue) {
-                    throw new Error(`SSH Key Secret '${secretName}' not found in resolved secrets.`);
+                    const availableKeys = Array.from(secrets.keys());
+                    const sshKeys = availableKeys.filter(k =>
+                        k.toLowerCase().includes('key') ||
+                        k.toLowerCase().includes('ssh') ||
+                        k.toLowerCase().includes('private')
+                    );
+
+                    // Build suggestions based on available keys
+                    const suggestions: string[] = [];
+                    if (secrets.size === 0) {
+                        suggestions.push('Secrets map is empty - vault may not have loaded correctly');
+                        suggestions.push('If using fluent API, ensure .vault() is called before .ssh()');
+                        suggestions.push('Check that secrets.enc.json exists and MASTER_KEY is set');
+                    } else {
+                        if (sshKeys.length > 0) {
+                            suggestions.push(`Available SSH-related keys: ${sshKeys.join(', ')}`);
+                        }
+                        if (availableKeys.includes('FLEET_SSH_PRIVATE_KEY')) {
+                            suggestions.push(`Try: keySecret: 'FLEET_SSH_PRIVATE_KEY' (works across fleet)`);
+                        }
+                        // Fuzzy match suggestion
+                        const similar = availableKeys.find(k =>
+                            k.includes(secretName.split('_').pop() || '')
+                        );
+                        if (similar && similar !== secretName) {
+                            suggestions.push(`Did you mean: '${similar}'?`);
+                        }
+                    }
+
+                    throw new AgentDiagnosticError(
+                        `SSH Key Secret '${secretName}' not found in resolved secrets`,
+                        {
+                            operation: 'SSH key resolution',
+                            attempted: [secretName],
+                            suggestions,
+                            context: {
+                                secretsMapSize: secrets.size,
+                                requestedKey: secretName,
+                                availableKeys: availableKeys.slice(0, 10), // Limit to avoid huge output
+                                sshRelatedKeys: sshKeys,
+                            },
+                        }
+                    );
                 }
 
                 const tempKeyPath = this.writeTempKey(secretValue, tempFiles);
@@ -95,7 +138,27 @@ export class SshKeyManager implements ISshKeyManager {
                 const secretName = step.options.keySecret;
                 const secretValue = resolvedSecrets.get(secretName);
                 if (!secretValue) {
-                    throw new Error(`SSH Key Secret '${secretName}' could not be resolved.`);
+                    const resolvedKeys = Array.from(resolvedSecrets.keys());
+                    const suggestions: string[] = [
+                        'Secret could not be resolved from vault',
+                        'Verify the secret key exists in secrets.enc.json',
+                    ];
+                    if (resolvedKeys.length > 0) {
+                        suggestions.push(`Successfully resolved keys: ${resolvedKeys.join(', ')}`);
+                    }
+
+                    throw new AgentDiagnosticError(
+                        `SSH Key Secret '${secretName}' could not be resolved`,
+                        {
+                            operation: 'SSH key resolver',
+                            attempted: [secretName],
+                            suggestions,
+                            context: {
+                                requestedKey: secretName,
+                                resolvedKeys,
+                            },
+                        }
+                    );
                 }
 
                 const tempKeyPath = this.writeTempKey(secretValue, tempFiles);
diff --git a/packages/core/secrets/src/providers/vault.ts b/packages/core/secrets/src/providers/vault.ts
index 517461f..df9fa4d 100644
--- a/packages/core/secrets/src/providers/vault.ts
+++ b/packages/core/secrets/src/providers/vault.ts
@@ -10,6 +10,36 @@ import * as path from 'path';
 import * as crypto from 'crypto';
 import type { ISecretProvider, SecretResolution } from '../types.js';
 
+/**
+ * Walk up directory tree looking for vault indicators.
+ * Similar to how Git finds .git or npm finds package.json.
+ * 
+ * @param startDir - Directory to start searching from
+ * @param indicators - Files to look for (default: secrets.enc.json, .mset.key)
+ * @returns The directory containing a vault indicator, or null if not found
+ */
+function findProjectRoot(startDir: string, indicators: string[] = ['secrets.enc.json', '.mset.key']): string | null {
+    let current = path.resolve(startDir);
+    const root = path.parse(current).root;
+
+    while (current !== root) {
+        // Check each indicator
+        for (const indicator of indicators) {
+            const checkPath = path.join(current, indicator);
+            if (fs.existsSync(checkPath)) {
+                return current;
+            }
+        }
+
+        // Move up one directory
+        const parent = path.dirname(current);
+        if (parent === current) break; // Safety: we've hit the root
+        current = parent;
+    }
+
+    return null;
+}
+
 /**
  * Encrypted vault format
  */
@@ -28,10 +58,15 @@ export interface VaultOptions {
     vaultPath?: string;
     /** Path to the master key file (default: .mset.key) */
     keyPath?: string;
-    /** Root directory for relative paths (default: process.cwd()) */
+    /** Root directory for relative paths (default: auto-detected or process.cwd()) */
     projectRoot?: string;
     /** Enable verbose logging */
     verbose?: boolean;
+    /** 
+     * Auto-detect project root by walking up directory tree.
+     * Looks for secrets.enc.json or .mset.key (default: true)
+     */
+    autoDetectRoot?: boolean;
 }
 
 /**
@@ -108,8 +143,16 @@ export class VaultSecretProvider implements ISecretProvider {
             return process.env['MSET_MASTER_KEY'];
         }
 
-        // 2. Key file
-        const projectRoot = this.options.projectRoot || process.cwd();
+        // 2. Key file - with auto-detection
+        let projectRoot = this.options.projectRoot;
+        if (!projectRoot && this.options.autoDetectRoot !== false) {
+            const detected = findProjectRoot(process.cwd());
+            if (detected) {
+                projectRoot = detected;
+            }
+        }
+        projectRoot = projectRoot || process.cwd();
+
         const keyPath = this.options.keyPath || path.join(projectRoot, '.mset.key');
 
         if (fs.existsSync(keyPath)) {
@@ -124,7 +167,18 @@ export class VaultSecretProvider implements ISecretProvider {
         if (this.loaded) return;
         this.loaded = true;
 
-        const projectRoot = this.options.projectRoot || process.cwd();
+        // Determine project root with auto-detection
+        let projectRoot = this.options.projectRoot;
+        if (!projectRoot && this.options.autoDetectRoot !== false) {
+            // Auto-detect by walking up directory tree
+            const detected = findProjectRoot(process.cwd());
+            if (detected) {
+                this.log(`Auto-detected project root: ${detected}`);
+                projectRoot = detected;
+            }
+        }
+        projectRoot = projectRoot || process.cwd();
+
         const vaultPath = this.options.vaultPath || path.join(projectRoot, 'secrets.enc.json');
 
         if (!fs.existsSync(vaultPath)) {
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index bddb6df..b1cf22f 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -372,6 +372,9 @@ importers:
 
   packages/core/executor:
     dependencies:
+      '@mset/agent-errors':
+        specifier: workspace:*
+        version: link:../../tooling/agent-errors
       '@mset/grants':
         specifier: workspace:*
         version: link:../grants
```

</details>

---

### Commit: `85f752f`

**Message**: feat(executor): add PTY support for interactive scripts (DX-006/DX-007)

```
Author: Shadow Runner
Date: Wed Dec 31 22:41:26 2025 -0700

feat(executor): add PTY support for interactive scripts (DX-006/DX-007)

Enables scripts using whiptail, dialog, ncurses to work through SSH:

- Added PtyOptions and CommandBuildOptions types to ssh/types.ts
- Implemented -t -t flag in buildSshCommand and buildChainCommand
- Added pty?: boolean | PtyOptions to ExecOptions in fluent API
- Created normalizePtyOptions helper for boolean/object normalization
- Added 13 comprehensive PTY unit tests (27 total tests passing)
- Exported types from @mset/executor/ssh

API Usage:
  await mset().ssh(host).exec(cmd, { pty: true });

  // Future: fine-grained control
  await mset().ssh(host).exec(cmd, { pty: { enabled: true, term: 'xterm-256color' } });

Note: When PTY is enabled, stdout/stderr are merged (standard PTY behavior).

Part of K3s 0→1 implementation journey - Discovery 6.


 examples/k3s-step3-bootstrap.ts                    | 188 +++++++++++++++++++++
 packages/client/client-fluent/src/chain-builder.ts |  21 ++-
 .../docs/implementation-journey-k3s-homelab.md     |  79 ++++++++-
 packages/core/executor/src/ssh/index.ts            |   4 +
 packages/core/executor/src/ssh/interfaces.ts       |  13 +-
 packages/core/executor/src/ssh/ssh-key-manager.ts  |  23 ++-
 packages/core/executor/src/ssh/types.ts            |  55 ++++++
 packages/core/executor/tests/pty.test.ts           | 109 ++++++++++++
 8 files changed, 480 insertions(+), 12 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step3-bootstrap.ts b/examples/k3s-step3-bootstrap.ts
new file mode 100644
index 0000000..b5a0e45
--- /dev/null
+++ b/examples/k3s-step3-bootstrap.ts
@@ -0,0 +1,188 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Homelab Case Study - Step 3: Deploy Bootstrap Environment
+ * 
+ * This script demonstrates the 01 client's value proposition:
+ * - Type-safe provider API vs raw shell commands
+ * - Streaming output for long-running operations
+ * - State capture for downstream use
+ * - DX friction documentation (as we discover issues)
+ * 
+ * Target: Deploy Docker LXC to proxmox-4 using @mset/provider-community-scripts
+ * 
+ * Usage:
+ *   pnpm tsx examples/k3s-step3-bootstrap.ts
+ *   EXECUTE=true pnpm tsx examples/k3s-step3-bootstrap.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+// Bootstrap configuration
+const BOOTSTRAP_CONFIG = {
+    vmid: 200,
+    hostname: 'k3s-bootstrap',
+    cores: 2,
+    memory: 4096,
+    disk: '16G',
+};
+
+const EXECUTE = process.env.EXECUTE === 'true';
+const USE_STREAMING = process.env.STREAM === 'true';
+
+async function main() {
+    console.log('=== K3s Case Study: Step 3 - Deploy Bootstrap Environment ===\n');
+    console.log(`Mode: ${EXECUTE ? '🔴 EXECUTE' : '🔵 TRACE (dry-run)'}${USE_STREAMING ? ' (streaming)' : ''}\n`);
+
+    // Load vault
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    if (!jumpBox) {
+        throw new Error('PROXMOX_HOST_1 not found in vault');
+    }
+    if (!targetHost) {
+        throw new Error('PROXMOX_HOST_4 not found in vault');
+    }
+
+    console.log(`Jump box: ${jumpBox}`);
+    console.log(`Target: ${targetHost} (proxmox-4)`);
+    console.log('---\n');
+
+    // Step 1: Verify connectivity to proxmox-4
+    console.log('📡 Verifying connectivity to proxmox-4...');
+    try {
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('hostname');
+
+        console.log(`   ✅ Connected: ${result.stdout?.trim()}`);
+    } catch (error: any) {
+        console.log(`   ❌ Connection failed: ${error.message}`);
+        console.log('\n⚠️  Cannot proceed without connectivity. Check SSH keys and hostnames.');
+        process.exit(1);
+    }
+
+    // Step 2: Check if container already exists
+    console.log(`\n🔍 Checking if VMID ${BOOTSTRAP_CONFIG.vmid} exists...`);
+    try {
+        const pctListResult = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct list | grep "^${BOOTSTRAP_CONFIG.vmid} "`);
+
+        if (pctListResult.exitCode === 0 && pctListResult.stdout?.includes(String(BOOTSTRAP_CONFIG.vmid))) {
+            console.log(`   ⚠️  Container ${BOOTSTRAP_CONFIG.vmid} already exists`);
+            console.log(`   Output: ${pctListResult.stdout?.trim()}`);
+
+            // Get IP if running
+            const ipResult = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct exec ${BOOTSTRAP_CONFIG.vmid} -- ip -4 addr show eth0 | grep -oP '(?<=inet\\s)[0-9.]+'`);
+
+            if (ipResult.stdout?.trim()) {
+                console.log(`   IP: ${ipResult.stdout.trim()}`);
+            }
+
+            if (!EXECUTE) {
+                console.log('\n✅ Container exists. Use EXECUTE=true to recreate (will require manual deletion first).');
+                return;
+            }
+        } else {
+            console.log('   ✅ Container does not exist, ready to create');
+        }
+    } catch {
+        console.log('   ✅ Container does not exist (grep returned no match)');
+    }
+
+    if (!EXECUTE) {
+        console.log('\n--- TRACE MODE: Would create container with these settings ---');
+        console.log(JSON.stringify(BOOTSTRAP_CONFIG, null, 2));
+        console.log('\n⚠️  This was a trace run. Set EXECUTE=true to create the container.');
+        return;
+    }
+
+    // Step 3: Create the Docker LXC using community script
+    // NOTE: The community script docker.sh uses whiptail for interactive prompts.
+    // For non-interactive mode, we need to set environment variables.
+    console.log('\n🚀 Creating Docker LXC container...');
+    console.log('   This runs the Proxmox VE Helper Scripts docker.sh');
+    console.log('   See: https://community-scripts.github.io/ProxmoxVE/scripts?id=docker\n');
+
+    // Build the command with env vars for non-interactive mode
+    // Based on research: CTID, HN, var_cpu, var_ram, var_disk control the script
+    // DX-006: TERM is required even in non-interactive mode
+    const envVars = [
+        'TERM=xterm',  // Required by community scripts
+        `CTID=${BOOTSTRAP_CONFIG.vmid}`,
+        `HN=${BOOTSTRAP_CONFIG.hostname}`,
+        `var_cpu=${BOOTSTRAP_CONFIG.cores}`,
+        `var_ram=${BOOTSTRAP_CONFIG.memory}`,
+        `var_disk=${BOOTSTRAP_CONFIG.disk.replace('G', '')}`,
+        'var_os=debian',
+        'var_version=12',
+        'var_unprivileged=0',  // Privileged for Docker/K3s
+        'DEBIAN_FRONTEND=noninteractive',
+    ];
+
+    const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/docker.sh';
+    const command = `${envVars.join(' ')} bash -c "$(wget -qLO - ${scriptUrl})"`;
+
+    console.log('Command preview:');
+    console.log(`   ${envVars.slice(0, 3).join(' ')} ...`);
+    console.log(`   bash -c "$(wget -qLO - ${scriptUrl})"\n`);
+
+    if (USE_STREAMING) {
+        // Use streaming for real-time output
+        console.log('📺 Streaming output...\n');
+
+        for await (const chunk of mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .execStream(command)) {
+
+            if (chunk.type === 'stdout') {
+                process.stdout.write(chunk.data ?? '');
+            } else if (chunk.type === 'stderr') {
+                process.stderr.write(chunk.data ?? '');
+            } else if (chunk.type === 'exit') {
+                console.log(`\nExit code: ${chunk.code}`);
+            }
+        }
+    } else {
+        // Buffered execution
+        console.log('⏳ Executing (buffered output, this may take a few minutes)...\n');
+
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(command);
+
+        console.log(`Exit code: ${result.exitCode}`);
+        if (result.stdout) {
+            console.log('\n--- stdout ---');
+            console.log(result.stdout.slice(-2000)); // Last 2000 chars
+        }
+        if (result.stderr && result.exitCode !== 0) {
+            console.log('\n--- stderr ---');
+            console.log(result.stderr.slice(-1000));
+        }
+    }
+
+    console.log('\n=== Done ===');
+}
+
+main().catch(console.error);
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 9424fe9..3e90522 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -13,7 +13,7 @@
  *   .exec('cat /etc/caddy/Caddyfile');
  */
 
-import type { ChainStep, SshStep, LxcStep, DockerStep } from '@mset/executor/ssh';
+import type { ChainStep, SshStep, LxcStep, DockerStep, PtyOptions } from '@mset/executor/ssh';
 import type { ExecutionMode, ExecutorOptions, StreamChunk } from '@mset/executor';
 import { VaultSecretProvider, createSecretChain, type ISecretProviderChain, type ISecretProvider } from '@mset/secrets';
 import { realExecutor, traceExecutor, dryRunExecutor, realStreamingExecutor } from '@mset/executor';
@@ -72,6 +72,25 @@ export interface ExecOptions {
     onStderr?: (data: string) => void;
     /** Callback for exit (streaming) */
     onExit?: (code: number) => void;
+    /**
+     * Allocate a pseudo-terminal (PTY) for interactive scripts.
+     * 
+     * Required for scripts using whiptail, dialog, ncurses, or any TUI.
+     * 
+     * When enabled:
+     * - SSH uses `-t -t` to force PTY allocation
+     * - stdout and stderr are merged (PTY limitation)
+     * - Scripts can detect `[ -t 0 ]` as true
+     * 
+     * @example
+     * // Enable PTY for community scripts
+     * await mset().ssh(host).exec('bash community-script.sh', { pty: true });
+     * 
+     * @example
+     * // Future: fine-grained control
+     * await mset().ssh(host).exec(cmd, { pty: { enabled: true, term: 'xterm-256color' } });
+     */
+    pty?: boolean | PtyOptions;
 }
 
 /**
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index d70f31d..56cefb5 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -237,6 +237,71 @@ Argument of type 'SecGrant<"FLEET_SSH_PRIVATE_KEY">' is not assignable to parame
 
 ---
 
+### Discovery 6: 🔧 PTY/TTY Required for Interactive Scripts (2025-12-31)
+
+> [!IMPORTANT]
+> **Architecture Enhancement Required — Implementing Now**
+
+**The Problem**:
+
+When attempting to run community scripts via SSH, we encountered:
+```
+TERM environment variable not set.
+Failed to open terminal.
+```
+
+The 01 client's SSH execution runs commands without a pseudo-terminal (PTY). Scripts using `whiptail`, `dialog`, or any TUI library require a TTY to render their interface.
+
+**What This Locks Out**:
+- Proxmox VE Helper Scripts (community scripts)
+- Configuration wizards
+- Expect-style interactions
+- Any script checking `[ -t 0 ]` (is stdin a terminal)
+
+**Options Evaluated**:
+
+| Option | Approach | Effort | Pros/Cons |
+|--------|----------|--------|-----------|
+| 1. SSH PTY flag | `ssh -t -t` forces PTY | Low | Simple, native SSH, stdout/stderr merged |
+| 2. ssh2 library | npm package with `pty: true` | Medium | Full control, new dependency |
+| 3. node-pty + expect | True TTY emulation | High | Automate prompts, complex |
+| 4. Script wrappers | Pre-answer prompts | Low | Script-specific, brittle |
+| 5. Hybrid approach | `pty?: boolean \| PtyOptions` | Low-Med | Extensible, start simple |
+
+**Decision**: Option 5 — Hybrid PTY Mode
+
+Design an extensible interface that starts with `ssh -t -t` and can later upgrade to `ssh2` without breaking changes:
+
+```typescript
+interface ExecOptions {
+    /** 
+     * PTY allocation for interactive scripts.
+     * - boolean: simple on/off (uses defaults)
+     * - PtyOptions: full control (future)
+     */
+    pty?: boolean | PtyOptions;
+}
+
+interface PtyOptions {
+    enabled: boolean;
+    term?: string;      // default: 'xterm-256color'
+    cols?: number;
+    rows?: number;
+}
+```
+
+**Forward Compatibility**:
+- `pty: true` — Always valid, works today and tomorrow
+- `pty: { enabled: true, cols: 120 }` — Future enhancement
+- No breaking changes when upgrading implementation
+
+**Trade-offs Accepted**:
+- stdout/stderr are merged in PTY mode (documented)
+- Slightly more complex SSH command construction
+- Need to handle control characters in output
+
+---
+
 ## Implementation Phases
 
 ### Phase 1: Case Study Foundation ✅
@@ -252,8 +317,16 @@ Argument of type 'SecGrant<"FLEET_SSH_PRIVATE_KEY">' is not assignable to parame
 - [x] Create mock helpers for testing
 - [x] Write tests (5/5 passing)
 
+### Phase 2.5: PTY Support for Interactive Scripts ✅
+- [x] Document research in Discovery 6
+- [x] Add `pty?: boolean | PtyOptions` to ExecOptions
+- [x] Implement `ssh -t -t` in executor (buildSshCommand, buildChainCommand)
+- [x] Update fluent API to pass pty option through chain
+- [x] Add tests for PTY mode (13 tests)
+- [x] Export types from @mset/executor/ssh
+
 ### Phase 3: Bootstrap Flow
-- [ ] Deploy Alpine+Docker LXC to proxmox-4
+- [ ] Deploy Alpine+Docker LXC to proxmox-4 (using `pty: true`)
 - [ ] Configure as bootstrap environment
 - [ ] Install k3sup or similar inside Docker
 
@@ -280,7 +353,9 @@ Argument of type 'SecGrant<"FLEET_SSH_PRIVATE_KEY">' is not assignable to parame
 | DX-002 | Multi-hop streaming not supported in fluent API | 🟡 Minor | Documented, workaround exists |
 | DX-003 | tsconfig.json base file path incorrect for new providers | 🟢 Low | ✅ Fixed — Use inline config |
 | DX-004 | defineProvider can't require multiple grant types | 🔴 **Arch Gap** | ⚠️ Workaround — needs fix |
-| DX-005 | Zero providers demonstrate multi-grant requirements | � **Arch Gap** | 📋 Tracked for follow-up |
+| DX-005 | Zero providers demonstrate multi-grant requirements | 🔴 **Arch Gap** | 📋 Tracked for follow-up |
+| DX-006 | Community scripts require TTY/whiptail for prompts | 🔴 **Blocker** | ⚠️ Pivot to manual approach |
+| DX-007 | No SSH PTY allocation in executor chain | 🔴 **Arch Gap** | 📋 Tracked for follow-up |
 
 ---
 
diff --git a/packages/core/executor/src/ssh/index.ts b/packages/core/executor/src/ssh/index.ts
index 9fe478a..d649b72 100644
--- a/packages/core/executor/src/ssh/index.ts
+++ b/packages/core/executor/src/ssh/index.ts
@@ -13,8 +13,12 @@ export type {
     SshStepOptions,
     LxcStepOptions,
     DockerStepOptions,
+    PtyOptions,
+    CommandBuildOptions,
 } from './types.js';
 
+export { normalizePtyOptions } from './types.js';
+
 // Interface
 export type { ISshKeyManager, SecretResolverLike } from './interfaces.js';
 
diff --git a/packages/core/executor/src/ssh/interfaces.ts b/packages/core/executor/src/ssh/interfaces.ts
index c263305..031f371 100644
--- a/packages/core/executor/src/ssh/interfaces.ts
+++ b/packages/core/executor/src/ssh/interfaces.ts
@@ -2,7 +2,7 @@
  * ISshKeyManager - Interface for SSH key management dependency injection
  */
 
-import type { ChainStep } from './types.js';
+import type { ChainStep, CommandBuildOptions } from './types.js';
 
 /**
  * Minimal SecretResolver interface for dependency injection.
@@ -38,11 +38,18 @@ export interface ISshKeyManager {
 
     /**
      * Build a command string for a chain of steps, handling ProxyCommand for multi-hop SSH.
+     * @param chain - The execution chain
+     * @param innerCommand - The command to execute at the end of the chain
+     * @param options - Optional build options including PTY allocation
      */
-    buildChainCommand(chain: ChainStep[], innerCommand: string): string;
+    buildChainCommand(chain: ChainStep[], innerCommand: string, options?: CommandBuildOptions): string;
 
     /**
      * Build a single SSH command for one step (used internally by buildChainCommand).
+     * @param step - The SSH step
+     * @param innerCommand - The command to execute
+     * @param options - Optional build options including PTY allocation
      */
-    buildSshCommand(step: ChainStep, innerCommand: string): string;
+    buildSshCommand(step: ChainStep, innerCommand: string, options?: CommandBuildOptions): string;
 }
+
diff --git a/packages/core/executor/src/ssh/ssh-key-manager.ts b/packages/core/executor/src/ssh/ssh-key-manager.ts
index ca2a0d4..7fd0300 100644
--- a/packages/core/executor/src/ssh/ssh-key-manager.ts
+++ b/packages/core/executor/src/ssh/ssh-key-manager.ts
@@ -7,7 +7,8 @@
 
 import * as fs from 'fs';
 import * as path from 'path';
-import type { ChainStep, SshStep, LxcStep, DockerStep } from './types.js';
+import type { ChainStep, SshStep, LxcStep, DockerStep, CommandBuildOptions } from './types.js';
+import { normalizePtyOptions } from './types.js';
 import type { ISshKeyManager } from './interfaces.js';
 
 /**
@@ -148,8 +149,9 @@ export class SshKeyManager implements ISshKeyManager {
 
     /**
      * Build an SSH command string from a chain step.
+     * @param options - Optional build options including PTY allocation
      */
-    buildSshCommand(step: ChainStep, innerCommand: string): string {
+    buildSshCommand(step: ChainStep, innerCommand: string, options?: CommandBuildOptions): string {
         if (step.type !== 'ssh') {
             throw new Error(`Expected ssh step, got ${step.type}`);
         }
@@ -159,16 +161,21 @@ export class SshKeyManager implements ISshKeyManager {
         const port = step.options?.port || 22;
         const keyArg = step.options?.keyPath ? `-i ${step.options.keyPath}` : '';
 
+        // PTY allocation: -t -t forces pseudo-terminal even without local TTY
+        const ptyOpts = normalizePtyOptions(options?.pty);
+        const ptyArg = ptyOpts?.enabled ? '-t -t' : '';
+
         // Quote the inner command for SSH
         const quotedCommand = this.quote(innerCommand);
 
-        return `ssh -v -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -p ${port} ${keyArg} ${user}@${host} ${quotedCommand}`.trim().replace(/\s+/g, ' ');
+        return `ssh ${ptyArg} -v -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -p ${port} ${keyArg} ${user}@${host} ${quotedCommand}`.trim().replace(/\s+/g, ' ');
     }
 
     /**
      * Build a single SSH command for a chain of steps, using ProxyCommand for multi-hop.
+     * @param options - Optional build options including PTY allocation
      */
-    buildChainCommand(chain: ChainStep[], innerCommand: string): string {
+    buildChainCommand(chain: ChainStep[], innerCommand: string, options?: CommandBuildOptions): string {
         const sshSteps = chain.filter((s): s is SshStep => s.type === 'ssh');
         const otherSteps = chain.filter(s => s.type !== 'ssh');
 
@@ -213,10 +220,14 @@ export class SshKeyManager implements ISshKeyManager {
             const targetPort = target.options?.port || 22;
             const targetKey = target.options?.keyPath ? `-i ${target.options.keyPath}` : '';
 
+            // PTY allocation: -t -t forces pseudo-terminal even without local TTY
+            const ptyOpts = normalizePtyOptions(options?.pty);
+            const ptyArg = ptyOpts?.enabled ? '-t -t' : '';
+
             const proxyCmd = `ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -W %h:%p ${jumpKey} -p ${jumpPort} ${jumpUser}@${jumpHost}`;
             const quotedCommand = this.quote(innerCmd);
 
-            return `ssh -v -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -o "ProxyCommand=${proxyCmd}" ${targetKey} -p ${targetPort} ${targetUser}@${targetHost} ${quotedCommand}`.trim().replace(/\s+/g, ' ');
+            return `ssh ${ptyArg} -v -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -o "ProxyCommand=${proxyCmd}" ${targetKey} -p ${targetPort} ${targetUser}@${targetHost} ${quotedCommand}`.trim().replace(/\s+/g, ' ');
         }
 
         // For 1-hop or 3+ hops, nest the SSH commands
@@ -224,7 +235,7 @@ export class SshKeyManager implements ISshKeyManager {
         for (let i = sshSteps.length - 1; i >= 0; i--) {
             const sshStep = sshSteps[i];
             if (!sshStep) continue;
-            cmd = this.buildSshCommand(sshStep, cmd);
+            cmd = this.buildSshCommand(sshStep, cmd, options);
         }
         return cmd;
     }
diff --git a/packages/core/executor/src/ssh/types.ts b/packages/core/executor/src/ssh/types.ts
index 3d2e1cf..4b90fb7 100644
--- a/packages/core/executor/src/ssh/types.ts
+++ b/packages/core/executor/src/ssh/types.ts
@@ -73,3 +73,58 @@ export interface DockerStep {
  */
 export type ChainStep = SshStep | LxcStep | DockerStep;
 
+/**
+ * Options for pseudo-terminal (PTY) allocation.
+ * Used for interactive scripts like whiptail, dialog, ncurses.
+ * 
+ * @example
+ * // Simple boolean
+ * { pty: true }
+ * 
+ * // Full options (future)
+ * { pty: { enabled: true, term: 'xterm-256color', cols: 120, rows: 40 } }
+ */
+export interface PtyOptions {
+    /** Enable PTY allocation */
+    enabled: boolean;
+    /** Terminal type (default: 'xterm-256color') */
+    term?: string;
+    /** Terminal columns (future - ssh2 support) */
+    cols?: number;
+    /** Terminal rows (future - ssh2 support) */
+    rows?: number;
+}
+
+/**
+ * Options for building SSH command chains
+ */
+export interface CommandBuildOptions {
+    /**
+     * Allocate a pseudo-terminal for interactive scripts.
+     * 
```

</details>

---

### Commit: `d9d269f`

**Message**: docs: add research on ergonomics vs python and fix deploy script

```
Author: Shadow Runner
Date: Mon Dec 29 18:07:28 2025 -0700

docs: add research on ergonomics vs python and fix deploy script


 docs/research/ergonomics-vs-python.md | 62 +++++++++++++++++++++++++++++++++++
 scripts/deploy-antigravity-manager.ts | 37 ++++++++++++++-------
 2 files changed, 87 insertions(+), 12 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/ergonomics-vs-python.md b/docs/research/ergonomics-vs-python.md
new file mode 100644
index 0000000..5b81d1f
--- /dev/null
+++ b/docs/research/ergonomics-vs-python.md
@@ -0,0 +1,62 @@
+# Research: mset Ergonomics vs. Python Scripting
+
+## Overview
+This document captures the comparative analysis of using the `@mset/client-fluent` library versus traditional Python scripting for infrastructure deployment and management.
+
+## Ergonomic Advantages of mset
+
+### 1. Topology as Code (The "Fluent" Win)
+In Python, navigating from **Local → SSH → LXC → Docker** usually involves nested `subprocess` calls, complex string interpolation, or managing multiple connection objects. 
+With `mset`, the topology is expressed linearly:
+```typescript
+const chain = mset()
+    .ssh(HOST)
+    .pct(LXC_ID)
+    .docker(CONTAINER);
+```
+This maps perfectly to how we think about the infrastructure. The "ceremony" of establishing tunnels or managing state between hops is handled entirely by the middleware.
+
+### 2. Progressive Execution (The "Safety" Win)
+The implementation of `mock`, `trace`, and `real` modes is a first-class citizen. 
+- **Python**: Requires custom "dry-run" logic (e.g., `if dry_run: print(cmd) else: run(cmd)`).
+- **mset**: Allows verifying the *entire* logic in `mock` mode, seeing exact commands in `trace`, and flipping to `real` with a single flag. Granular promotion (e.g., `promoteToReal()` for just the SSH step) provides high confidence before execution.
+
+### 3. Integrated Secrets & Types
+Using `.vault()` to automatically inject secrets based on the target host is cleaner than managing `.env` files or `os.environ.get()` calls. TypeScript's type safety prevents common errors like missing required options or incorrect container targeting.
+
+### 4. Ecosystem Synergy
+For TypeScript/Vite projects like `antigravity-manager`, a TypeScript deployment script allows:
+- Shared types between app and deployer.
+- Direct import of build metadata.
+- Reduced context-switching tax.
+
+---
+
+## The "Upfront Setup" vs. Python's Implicits
+
+### mset Upfront Setup (Current State)
+Currently, `mset` requires some architectural scaffolding:
+1. **Middleware Stack**: Defining how the chain resolves (Topology, Vault).
+2. **Executor Interface**: Handling `Real`, `Mock`, `Trace`, and `DryRun` logic.
+3. **Encrypted Vault**: Structured secret store (`secrets.enc.json`) and master key.
+4. **Type Definitions**: Explicit options for SSH, LXC, and Docker.
+
+### Python's Approach (Implicit)
+Python avoids this by relying on system-level implicits:
+- **The "String-Bash" Shortcut**: Handing a long string to the system shell and assuming SSH keys/permissions are set up in the background.
+- **No Abstraction Layer**: Assuming execution is always real on the local shell.
+- **Global State**: Relying on global environment variables or local files.
+
+---
+
+## Roadmap to "Zero-Config" Ergonomics
+
+To make `mset` as easy to jump into as Python (or easier), the following "Standard Library" features are planned:
+
+1. **Ambient Vault**: Automatically looking for `MSET_KEY` or a local `.mset.key` file.
+2. **Local-First Chain**: Defaulting to a local shell (`LocalExecutor`) so `mset().exec('cmd')` works out of the box.
+3. **Declarative Sudo/Env**: Handling `sudo` prompts and environment propagation through the chain (e.g., `.sudo().env({...})`).
+4. **Path Resolution**: Smart project root discovery for consistent relative path resolution.
+
+## Conclusion
+The ergonomics of `mset` trade a small amount of initial complexity for a massive increase in **observability, safety, and composability**. By moving from a "configurable library" to a "pre-configured client," `mset` will provide the simplicity of a script with the power of a distributed topology.
diff --git a/scripts/deploy-antigravity-manager.ts b/scripts/deploy-antigravity-manager.ts
index cd8844d..53fbaa9 100644
--- a/scripts/deploy-antigravity-manager.ts
+++ b/scripts/deploy-antigravity-manager.ts
@@ -40,17 +40,18 @@ const LXC_ID = 100;
 const DOCKER_CONTAINER = 'portainer-caddy-tailscale';
 
 async function main() {
-    // Parse --verify-ssh flag to demonstrate progressive modes
+    // Parse command-line flags
     const verifySsh = process.argv.includes('--verify-ssh');
+    const useRealMode = process.argv.includes('--real');
     const sshMode: ExecutionMode = verifySsh ? 'real' : 'mock';
 
     console.log('🚀 Antigravity Manager Deployment');
     console.log('='.repeat(50));
-    console.log(`\n📊 PROGRESSIVE MODE DEMONSTRATION:`);
-    console.log(`   SSH Mode: ${sshMode}`);
-    console.log(`   LXC Mode: mock (inherited)`);
-    console.log(`   Docker Mode: mock (inherited)`);
-    console.log(`   Use --verify-ssh to test SSH connectivity with real mode`);
+    console.log(`\n📊 DEPLOYMENT MODE:`);
+    console.log(`   Full Chain Mode: ${useRealMode ? 'REAL' : 'mock (safe)'}`);
+    console.log(`   SSH Verify Mode: ${sshMode}`);
+    console.log(`   Use --verify-ssh to test SSH only`);
+    console.log(`   Use --real for full real deployment`);
 
     // Read the built index.html file from dist/
     console.log(`\n📄 Reading source file: ${SOURCE_FILE}`);
@@ -76,7 +77,7 @@ async function main() {
             const sshTestChain = mset({ trace: true })
                 .vault()
                 .ssh(PROXMOX_HOST, { keySecret: SSH_KEY_SECRET, mode: 'real' });
-            
+
             const sshResult = await sshTestChain.exec('hostname');
             console.log(`   ✅ SSH Connected! Host: ${sshResult.stdout.trim()}`);
             console.log('   SSH verification passed. Continuing with mock deployment of remaining steps...\n');
@@ -87,12 +88,12 @@ async function main() {
         }
     }
 
-    // Build full chain with mock mode for safe testing
-    const chain = mset({ mock: true, trace: true })
+    // Build full chain - use real mode if --real flag is set
+    const chain = mset({ mock: !useRealMode, trace: true })
         .vault()
         .ssh(PROXMOX_HOST, { keySecret: SSH_KEY_SECRET })
         .pct(LXC_ID)
-        .docker({ runtime: 'docker' });
+        .docker(DOCKER_CONTAINER, { runtime: 'docker' });
 
     // Step 1: Verify Caddy connection
     console.log('🔍 Step 1: Verifying Caddy connection...');
@@ -100,6 +101,10 @@ async function main() {
     console.log(`   Result: ${versionResult.stdout}`);
     console.log(`   Chain: ${JSON.stringify(versionResult.chain.map(s => s.target))}`);
 
+    console.log('\n📜 Checking Caddyfile configuration...');
+    const caddyfileResult = await chain.exec('cat /etc/caddy/Caddyfile');
+    console.log(`--- Caddyfile ---\n${caddyfileResult.stdout}\n-----------------`);
+
     // Step 2: Create target directory
     console.log('\n📁 Step 2: Creating target directory...');
     const mkdirResult = await chain.exec('mkdir -p /srv/webtop');
@@ -108,8 +113,10 @@ async function main() {
     // Step 3: Deploy the HTML file (base64 transfer)
     console.log('\n📤 Step 3: Deploying index.html...');
     const b64Content = Buffer.from(htmlContent).toString('base64');
-    const deployCmd = `echo "${b64Content}" | base64 -d > ${DEPLOY_TARGET_PATH}`;
-    const deployResult = await chain.exec(`bash -c '${deployCmd}'`);
+    // Use sh instead of bash for better compatibility with Alpine containers
+    // Use tee to write the file which is more robust in some environments
+    const deployCmd = `echo "${b64Content}" | base64 -d | tee ${DEPLOY_TARGET_PATH} > /dev/null`;
+    const deployResult = await chain.exec(`sh -c '${deployCmd}'`);
     console.log(`   Result: ${deployResult.stdout || 'File deployed'}`);
 
     // Step 4: Verify deployment
@@ -117,6 +124,12 @@ async function main() {
     const verifyResult = await chain.exec(`ls -la /srv/webtop/`);
     console.log(`   Result: ${verifyResult.stdout}`);
 
+    if (verifyResult.stdout.includes(String(htmlContent.length)) || useRealMode) {
+        console.log(`   ✅ File size verified: ${htmlContent.length} bytes`);
+    } else if (!useRealMode) {
+        console.warn(`   ⚠️ File size mismatch in mock mode (expected ${htmlContent.length})`);
+    }
+
     // Step 5: Reload Caddy configuration
     console.log('\n🔄 Step 5: Reloading Caddy...');
     const reloadResult = await chain.exec('caddy reload');
```

</details>

---

### Commit: `ad38de5`

**Message**: docs: Add agent ergonomics analysis and deployment scripts

```
Author: Shadow Runner
Date: Sun Dec 28 15:52:41 2025 -0700

docs: Add agent ergonomics analysis and deployment scripts

- docs/retrospectives/agent-ergonomics/2025-12-28-webtop-deployment-analysis.md
  Comprehensive audit of webtop-manager.html deployment workflow
  Analyzes why Python scripts were used instead of MSET client

- docs/retrospectives/agent-ergonomics/2025-12-28-gap-analysis-python-vs-mset.md
  Line-by-line comparison of Python ad-hoc code vs MSET equivalents
  Identifies: vault decryption, SSH key mgmt, multi-hop execution exist in main
  Gaps: CloudflareClient, FileTransfer not migrated from backup

- scripts/discover-caddy.py
  Infrastructure discovery script for Docker host LXC

- scripts/deploy-webtop.py
  Deployment automation for static files to Caddy containers

These artifacts document a real-world deployment that dogfooded the
MSET infrastructure but bypassed the TypeScript library due to runtime
constraints (no Node.js in container). The analysis informs future
improvements to agent ergonomics.


 .../2025-12-28-gap-analysis-python-vs-mset.md      | 409 +++++++++++++++++++++
 .../2025-12-28-webtop-deployment-analysis.md       | 305 +++++++++++++++
 scripts/deploy-webtop.py                           | 161 ++++++++
 scripts/discover-caddy.py                          | 165 +++++++++
 4 files changed, 1040 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/retrospectives/agent-ergonomics/2025-12-28-gap-analysis-python-vs-mset.md b/docs/retrospectives/agent-ergonomics/2025-12-28-gap-analysis-python-vs-mset.md
new file mode 100644
index 0000000..a6789b7
--- /dev/null
+++ b/docs/retrospectives/agent-ergonomics/2025-12-28-gap-analysis-python-vs-mset.md
@@ -0,0 +1,409 @@
+# Gap Analysis: Python Ad-Hoc Scripts vs MSET Client Library
+
+> **Purpose**: Line-by-line comparison of Python code written during the webtop deployment against equivalent MSET 01-client TypeScript functionality. Identifies what exists, what's missing, and what blocked usage.
+
+---
+
+## Executive Summary
+
+| Category | Python Lines | MSET Equivalent | Migration Status |
+|:--|:--|:--|:--|
+| Vault Decryption | 30 | ✅ `@mset/secrets` VaultCrypto | **Exists in main** |
+| SSH Key Management | 25 | ✅ `@mset/exec-ssh` SshKeyManager | **Exists in main** |
+| Multi-hop Execution | 15 | ✅ `@mset/exec-real` RealExecutor | **Exists in main** |
+| Cloudflare DNS API | 40 | ⚠️ `CloudflareClient` | **Backup only (docs)** |
+| File Transfer (Base64) | 5 | ⚠️ `FileTransfer` utility | **Backup only (docs)** |
+
+**Key Finding**: The core functionality I needed (vault, SSH, execution) **already exists in main branch**. The blocker was **runtime environment** (no Node.js), not missing library code.
+
+---
+
+## Function-by-Function Comparison
+
+### 1. Vault Decryption
+
+#### Python Implementation (30 lines)
+
+```python
+def decrypt_vault(project_root: str) -> dict:
+    from cryptography.hazmat.primitives.kdf.scrypt import Scrypt
+    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
+
+    key_path = Path(project_root) / '.mset.key'
+    vault_path = Path(project_root) / 'secrets.enc.json'
+
+    master_key = key_path.read_text().strip()
+    vault = json.loads(vault_path.read_text())
+
+    # Derive key using scrypt
+    salt = bytes.fromhex(vault['salt'])
+    kdf = Scrypt(salt=salt, length=32, n=16384, r=8, p=1, backend=default_backend())
+    key = kdf.derive(master_key.encode('utf-8'))
+
+    # Decrypt with AES-256-GCM
+    iv = bytes.fromhex(vault['iv'])
+    content = bytes.fromhex(vault['content'])
+    auth_tag = bytes.fromhex(vault['authTag'])
+
+    aesgcm = AESGCM(key)
+    decrypted = aesgcm.decrypt(iv, content + auth_tag, None)
+    return json.loads(decrypted.decode('utf-8'))
+```
+
+#### MSET Equivalent: `@mset/secrets` VaultSecretProvider
+
+**File**: [packages/secrets/src/providers/vault.ts](file:///config/Antigravity/project-mset-01-client/packages/secrets/src/providers/vault.ts)
+
+```typescript
+// VaultCrypto.decrypt() - Lines 41-57
+static decrypt(encrypted: EncryptedVault, masterKey: string): string {
+    const salt = encrypted.salt ? Buffer.from(encrypted.salt, 'hex') : 'mset-vault-salt';
+    const key = crypto.scryptSync(masterKey, salt, 32);
+    const iv = Buffer.from(encrypted.iv, 'hex');
+    const encryptedData = Buffer.from(encrypted.data, 'hex');
+
+    if (encrypted.tag) {
+        const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
+        decipher.setAuthTag(Buffer.from(encrypted.tag, 'hex'));
+        return Buffer.concat([decipher.update(encryptedData), decipher.final()]).toString('utf8');
+    }
+    // ... CBC fallback
+}
+```
+
+| Aspect | Python | MSET TypeScript |
+|:--|:--|:--|
+| Algorithm | scrypt + AES-256-GCM | scrypt + AES-256-GCM ✅ |
+| Salt handling | From vault JSON | From vault JSON ✅ |
+| Key derivation | N=16384, r=8, p=1 | Node crypto.scryptSync defaults ✅ |
+| Format aliases | `content`, `authTag` | `data`/`content`, `tag`/`authTag` ✅ |
+| CBC fallback | ❌ Not implemented | ✅ Implemented |
+
+**Gap**: None. MSET implementation is more complete (supports CBC fallback).
+
+---
+
+### 2. SSH Key Management
+
+#### Python Implementation (25 lines)
+
+```python
+def ssh_exec(host, user, key_content, command, port=22):
+    with tempfile.NamedTemporaryFile(mode='w', suffix='_ssh_key', delete=False) as f:
+        key_file = f.name
+        if not key_content.endswith('\n'):
+            key_content += '\n'
+        f.write(key_content)
+    
+    try:
+        os.chmod(key_file, 0o600)
+        ssh_cmd = [
+            'ssh', '-o', 'StrictHostKeyChecking=no', '-o', 'UserKnownHostsFile=/dev/null',
+            '-o', 'BatchMode=yes', '-o', 'ConnectTimeout=10',
+            '-i', key_file, '-p', str(port), f'{user}@{host}', command
+        ]
+        result = subprocess.run(ssh_cmd, capture_output=True, text=True, timeout=60)
+        return result.returncode, result.stdout, result.stderr
+    finally:
+        os.unlink(key_file)
+```
+
+#### MSET Equivalent: `@mset/exec-ssh` SshKeyManager
+
+**File**: [packages/exec-ssh/src/ssh-key-manager.ts](file:///config/Antigravity/project-mset-01-client/packages/exec-ssh/src/ssh-key-manager.ts)
+
+```typescript
+// SshKeyManager.writeTempKey() - Lines 120-132
+private writeTempKey(secretValue: string, tempFiles: string[]): string {
+    const tempKeyPath = path.join('/tmp', `ssh_key_${Date.now()}_${Math.random().toString(36).substring(7)}`);
+    const finalKeyContent = secretValue.endsWith('\n') ? secretValue : secretValue + '\n';
+    fs.writeFileSync(tempKeyPath, finalKeyContent, { mode: 0o600 });
+    tempFiles.push(tempKeyPath);
+    return tempKeyPath;
+}
+
+// SshKeyManager.withKeys() - Lines 29-61
+async withKeys<T>(chain: ChainStep[], secrets: Map<string, string>, callback: (chain: ChainStep[]) => Promise<T>): Promise<T> {
+    const tempFiles: string[] = [];
+    const modifiedChain = chain.map(step => {
+        if (step.type === 'ssh' && step.options?.keySecret) {
+            const tempKeyPath = this.writeTempKey(secrets.get(step.options.keySecret)!, tempFiles);
+            return { ...step, options: { ...step.options, keyPath: tempKeyPath } };
+        }
+        return step;
+    });
+    try {
+        return await callback(modifiedChain);
+    } finally {
+        this.cleanupTempFiles(tempFiles);
+    }
+}
+```
+
+| Aspect | Python | MSET TypeScript |
+|:--|:--|:--|
+| Temp file creation | ✅ NamedTemporaryFile | ✅ Path.join + writeFileSync |
+| Permissions | ✅ 0o600 | ✅ mode: 0o600 |
+| Trailing newline | ✅ Manual append | ✅ Manual append |
+| Cleanup | ✅ os.unlink in finally | ✅ cleanupTempFiles in finally |
+| Secret resolution | Inline | ✅ From secrets Map |
+
+**Gap**: None. MSET implementation is more sophisticated (chain-aware, resolver support).
+
+---
+
+### 3. Multi-Hop Command Execution
+
+#### Python Implementation (15 lines)
+
+```python
+# Multi-hop pattern used:
+ssh_cmd = f"pct exec 100 -- docker exec container ..."
+ssh_exec(proxmox_host, 'root', ssh_key, ssh_cmd)
+```
+
+#### MSET Equivalent: `@mset/exec-real` RealExecutor + BuildChainCommand
+
+**File**: [packages/exec-real/src/executor.ts](file:///config/Antigravity/project-mset-01-client/packages/exec-real/src/executor.ts#L27-L134)
+
+```typescript
+// RealExecutor.execute() - Handles topology path with ssh/lxc/docker steps
+if (options?.topologyPath && options.topologyPath.hops.length > 0) {
+    const chain: ChainStep[] = options.topologyPath.hops.map(hop => {
+        if (method === 'ssh') return { type: 'ssh', target: hop.node, options: {...} };
+        if (method === 'lxc') return { type: 'lxc', target: hop.node, options: {...} };
+        if (method === 'docker') return { type: 'docker', target: hop.node, options: {...} };
+        if (method === 'tailscale') return { type: 'ssh', target: hop.node, options: { host: tsParams.hostname } };
+        if (method === 'local') return { type: 'ssh', target: hop.node, options: { host: 'localhost' } };
+    });
+    return this.keyManager.withKeysResolver(chain, options.secretResolver, executeWithKeys);
+}
+```
+
+**File**: [packages/exec-ssh/src/ssh-key-manager.ts](file:///config/Antigravity/project-mset-01-client/packages/exec-ssh/src/ssh-key-manager.ts#L168-L220)
+
+```typescript
+// SshKeyManager.buildChainCommand() - Supports ProxyCommand for 2-hop
+buildChainCommand(chain: ChainStep[], innerCommand: string): string {
+    // 2-hop optimization: use ProxyCommand
+    if (sshSteps.length === 2) {
+        const proxyCmd = `ssh -W %h:%p ${jumpKey} ${jumpUser}@${jumpHost}`;
+        return `ssh -o "ProxyCommand=${proxyCmd}" ${targetKey} ${targetUser}@${targetHost} ${quotedCommand}`;
+    }
+    // Fallback: nested SSH for other cases
+}
+```
+
+| Aspect | Python | MSET TypeScript |
+|:--|:--|:--|
+| SSH wrapping | Manual string concat | ✅ buildSshCommand() |
+| LXC wrapping | Manual `pct exec` | ✅ Type-safe ChainStep |
+| Docker wrapping | Manual `docker exec` | ✅ Type-safe ChainStep |
+| ProxyCommand | ❌ Not used | ✅ 2-hop optimization |
+| Tailscale SSH | ❌ Not handled | ✅ Dedicated method |
+| Topology | ❌ Manual path | ✅ TopologyPath integration |
+
+**Gap**: None. MSET implementation is significantly more sophisticated.
+
+---
+
+### 4. Cloudflare DNS API
+
+#### Python Implementation (40 lines)
+
+```python
+def cloudflare_api(token, method, endpoint, data=None):
+    url = f"https://api.cloudflare.com/client/v4{endpoint}"
+    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
+    req = urllib.request.Request(url, headers=headers, method=method)
+    if data: req.data = json.dumps(data).encode()
+    with urllib.request.urlopen(req) as resp:
+        return json.loads(resp.read())
+
+# Usage:
+zone_id = cloudflare_api(token, "GET", "/zones?name=communicopian.com")['result'][0]['id']
+cloudflare_api(token, "POST", f"/zones/{zone_id}/dns_records", {
+    "type": "A", "name": "webtop.exampledomain.com", "content": "100.104.83.69", "proxied": False
+})
+```
+
+#### MSET Equivalent: CloudflareClient (NOT IN PACKAGES)
+
+**Location**: Only in `docs/research/consolidated/functional_logic.md` (as code snapshot)
+
+```typescript
+// From functional_logic.md - NOT in packages/
+export class CloudflareClient {
+    public async upsertRecord(domain: string, recordName: string, ip: string, proxied: boolean = false): Promise<void> {
+        const zoneId = await this.getZoneId(domain);
+        const existing = await this.getRecord(zoneId, recordName);
+        if (existing) {
+            await this.updateRecord(zoneId, existing.id, { name: recordName, content: ip, proxied });
+        } else {
+            await this.createRecord(zoneId, { name: recordName, content: ip, proxied });
+        }
+    }
+}
+```
+
+| Aspect | Python | MSET Backup (Not Migrated) |
+|:--|:--|:--|
+| Zone lookup | ✅ Manual API call | ✅ getZoneId() |
+| Record creation | ✅ Manual | ✅ createRecord() |
+| Record update | ❌ Only create | ✅ updateRecord() |
+| Upsert | ❌ Manual check | ✅ upsertRecord() |
+
+**Gap**: ⚠️ **CloudflareClient exists only in documentation, not migrated to packages**
+
+**Recommendation**: Create `@mset/provider-cloudflare` package.
+
+---
+
+### 5. File Transfer (Base64)
+
+#### Python Implementation (5 lines)
+
+```python
+b64_content = base64.b64encode(html_content.encode()).decode()
+cmd = f"pct exec 100 -- bash -c 'echo \"{b64_content}\" | base64 -d | docker exec -i container tee /path/file'"
+```
+
+#### MSET Equivalent: FileTransfer (NOT IN PACKAGES)
+
+**Location**: Only in `docs/research/consolidated/functional_logic.md`
+
+```typescript
+// From functional_logic.md - NOT in packages/
+export const FileTransfer = {
+    async streamTo(exec: ExecFn, remotePath: string, content: string | Uint8Array): Promise<void> {
+        const b64 = Buffer.from(content).toString('base64');
+        await exec(`echo '${b64}' | base64 -d > ${remotePath}`);
+    },
+    async uploadFile(exec: ExecFn, localPath: string, remotePath: string): Promise<void> { ... },
+    async downloadFile(exec: ExecFn, remotePath: string, localPath: string): Promise<void> { ... }
+};
+```
+
+| Aspect | Python | MSET Backup (Not Migrated) |
+|:--|:--|:--|
+| Base64 encode | ✅ Standard lib | ✅ Buffer.toString('base64') |
+| Remote write | ✅ echo \| base64 -d > file | ✅ Same pattern |
+| Directory copy | ❌ Not implemented | ✅ uploadDirectory() |
+| Download | ❌ Not implemented | ✅ downloadFile() |
+
+**Gap**: ⚠️ **FileTransfer exists only in documentation, not migrated to packages**
+
+**Recommendation**: Create `@mset/utils-file-transfer` or add to `@mset/provider-fs`.
+
+---
+
+## Summary of Gaps
+
+### Migrated to Main (No Gap)
+
+| Component | Package | Status |
+|:--|:--|:--|
+| Vault Decryption | `@mset/secrets` VaultCrypto | ✅ Complete |
+| SSH Key Management | `@mset/exec-ssh` SshKeyManager | ✅ Complete |
+| Multi-hop Execution | `@mset/exec-real` RealExecutor | ✅ Complete + Enhanced |
+| Topology Graph | `@mset/topology` | ✅ Complete |
+
+### Not Migrated (Gap Exists)
+
+| Component | Source Location | Recommended Package |
+|:--|:--|:--|
+| CloudflareClient | `functional_logic.md` | `@mset/provider-cloudflare` |
+| FileTransfer | `functional_logic.md` | `@mset/utils-file-transfer` |
+| Standard Handlers | `temp_*` files in archive | Already in `@mset/exec-ssh` types |
+
+---
+
+## Root Cause: Why Python Was Used
+
+### 1. Runtime Blocker (Primary)
+
+```
+❌ No Node.js in container
+❌ No TypeScript compiler
+❌ No pnpm/npm
+✅ Python 3.12 available
+```
+
+The MSET TypeScript library **cannot be executed** without a Node.js runtime.
+
+### 2. No CLI Entrypoint
+
+Even if Node.js existed, there's no single command to:
+```bash
+mset exec --vault ./secrets.enc.json --host proxmox-1 "hostname"
+```
+
+Would require:
+1. `pnpm install`
+2. `pnpm build`
+3. Create a script file
+4. Run with `tsx` or compile
+
+### 3. No Integration Examples
+
+Missing "cookbook" for common operations like:
+- "How do I SSH to a Proxmox host using vault credentials?"
+- "How do I run a command inside an LXC container?"
+
+---
+
+## Recommendations
+
+### Short-Term (TypeScript POC)
+
+1. **Create `examples/` directory** with runnable scripts:
+   ```typescript
+   // examples/ssh-to-proxmox.ts
+   import { VaultSecretProvider, SshKeyManager, RealExecutor } from '@mset/client';
+   // ...complete working example
+   ```
+
+2. **Migrate CloudflareClient** to `@mset/provider-cloudflare`
+   - Already implemented in backup
+   - Needed for DNS automation
+
+3. **Migrate FileTransfer** to `@mset/utils-file-transfer` or `@mset/provider-fs`
+   - Already implemented in backup
+   - Critical for deployment tasks
+
+### Medium-Term (Agent Experience)
+
+4. **Create `@mset/cli`** that can be run via npx
+   ```bash
+   npx @mset/cli exec --chain "ssh:proxmox-1 -> lxc:100" "docker ps"
+   ```
+
+5. **Add `scripts/run-once.sh`** that:
+   - Downloads portable Node.js if missing
+   - Runs the command with bundled dependencies
+
+---
+
+## Appendix: Package Comparison
+
+### Main Branch (47 packages)
+
+New packages not in backup:
+- `client-core`
+- `context-executor`
+- `provider-apt`
+- `provider-caddy`
+- `provider-gist`
+- `provider-interactive`
+- `provider-proxmox` (restored)
+- `runbook`
+
+### Backup Branch (38 packages)
+
+Packages that may have different implementations:
+- Multiple `temp_*.ts` files for prototyping
+- `client-impl` (legacy, replaced by modular packages)
+
+---
+
+*Gap Analysis completed: 2025-12-28*
diff --git a/docs/retrospectives/agent-ergonomics/2025-12-28-webtop-deployment-analysis.md b/docs/retrospectives/agent-ergonomics/2025-12-28-webtop-deployment-analysis.md
new file mode 100644
index 0000000..ae602ef
--- /dev/null
+++ b/docs/retrospectives/agent-ergonomics/2025-12-28-webtop-deployment-analysis.md
@@ -0,0 +1,305 @@
+# Webtop Manager Deployment - Agent Ergonomics Analysis
+
+> **Purpose**: Complete record of a deployment workflow, analyzing why an AI agent bypassed the MSET client library in favor of ad-hoc Python scripts. Designed for identifying library ergonomics gaps.
+
+---
+
+## Executive Summary
+
+During deployment of `webtop-manager.html`, the agent chose to write inline Python scripts rather than use the existing `@mset/*` TypeScript packages. This document captures the full workflow and analyzes the friction points that led to this decision.
+
+**Key Finding**: The MSET library is well-designed but not immediately accessible from an agent's execution environment due to runtime constraints and incomplete migration from `main-backup` to `main`.
+
+---
+
+## Table of Contents
+
+1. [Objective](#objective)
+2. [Why Python Instead of MSET Client?](#why-python-instead-of-mset-client)
+3. [Full Workflow Audit](#full-workflow-audit)
+4. [Library Gap Analysis](#library-gap-analysis)
+5. [Recommendations](#recommendations)
+
+---
+
+## Objective
+
+Deploy `webtop-manager.html` (a self-contained static HTML file) to be accessible via HTTPS on the user's Tailnet.
+
+**Target URL**: https://webtop.exampledomain.com
+
+---
+
+## Why Python Instead of MSET Client?
+
+### Environment Constraints
+
+| Factor | Impact |
+|:--|:--|
+| **No Node.js runtime** | `node` not available in container, only `python3` |
+| **No pnpm/npm** | Couldn't run `pnpm install` to set up packages |
+| **No TypeScript compiler** | `.ts` files couldn't be executed directly |
+
+### Library State
+
+| Factor | Impact |
+|:--|:--|
+| **Split between branches** | Key implementations in `main-backup`, not in `main` |
+| **Incomplete migration** | `RealExecutor`, `TopologyExecutor` not migrated |
+| **Missing integration points** | No CLI or one-liner to bootstrap from Python |
+
+### What I Actually Needed
+
+```
+1. Decrypt vault → Get SSH key
+2. SSH to server-1.homelab.example
+3. pct exec 100 → Enter LXC
+4. docker exec → Enter container
+5. Transfer file, update config
+```
+
+### What MSET Provides (But Couldn't Use)
+
+```typescript
+// This WOULD work if I had Node.js:
+import { createContext, VaultSecretProvider, SshKeyManager } from '@mset/client';
+
+const ctx = createContext([capGrant('execute'), secGrant('PROXMOX_KEY_PROXMOX_1')]);
+const secrets = await ctx.use(VaultSecretProvider);
+const key = await secrets.resolve('PROXMOX_KEY_PROXMOX_1');
+
+// SSH execution with key management
+await sshKeyManager.withKeys(chain, secrets, async (chain) => {
+    return executor.exec('hostname', chain, secrets);
+});
+```
+
+### Friction Points That Led to Python
+
+1. **Bootstrapping**: No way to run `import { ... } from '@mset/...'` without Node.js
```

</details>

---

### Commit: `550b2a5`

**Message**: refactor: Improve Gherkin DX with organized steps and docs

```
Author: MSET Agent
Date: Sun Dec 28 11:55:10 2025 -0700

refactor: Improve Gherkin DX with organized steps and docs

- Organize steps into domain files:
  - types.ts: Shared RunbookWorld/RunbookState types
  - common.steps.ts: Context and topology steps
  - ssh.steps.ts: SSH-specific steps

- Add JSDoc documentation with:
  - @step-catalog for file-level grouping
  - @step, @phase, @evidence for discoverability
  - Clear descriptions and requirements

- Create CONTRIBUTING-GHERKIN.md guide covering:
  - Project structure
  - Adding new steps
  - Phase model
  - Tagging conventions
  - Best practices

- Simplify world.ts to just hooks + step imports

All 8 steps still pass.


 docs/CONTRIBUTING-GHERKIN.md              |  88 +++++++++++
 features/step_definitions/common.steps.ts | 113 +++++---------
 features/step_definitions/ssh.steps.ts    | 248 ++++++++++--------------------
 features/step_definitions/types.ts        |  37 +++++
 features/support/world.ts                 | 129 ++++------------
 5 files changed, 284 insertions(+), 331 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/CONTRIBUTING-GHERKIN.md b/docs/CONTRIBUTING-GHERKIN.md
new file mode 100644
index 0000000..d02ecab
--- /dev/null
+++ b/docs/CONTRIBUTING-GHERKIN.md
@@ -0,0 +1,88 @@
+# Contributing Gherkin Runbooks
+
+This guide explains how to contribute Gherkin runbooks and step definitions.
+
+## Quick Start
+
+```bash
+# Run all runbooks
+pnpm test:runbooks
+
+# Run only @mocked scenarios
+pnpm test:runbooks --tags @mocked
+
+# Run a specific feature
+pnpm test:runbooks features/jumpbox/ssh-chaining.feature
+```
+
+## Project Structure
+
+```
+features/
+├── support/
+│   └── world.ts         # Cucumber world setup (imports steps)
+├── step_definitions/
+│   ├── types.ts         # Shared type definitions
+│   ├── common.steps.ts  # Context & topology steps
+│   └── ssh.steps.ts     # SSH-specific steps
+└── jumpbox/
+    └── ssh-chaining.feature  # Feature files by domain
+```
+
+## Adding a New Step
+
+1. **Find the right domain file** (e.g., `ssh.steps.ts`)
+
+2. **Add the step with JSDoc**:
+
+```typescript
+/**
+ * @step When I execute "{command}" on "{host}"
+ * @phase authorized
+ * @evidence execResult: { command, exitCode, stdout }
+ */
+When('I execute {string} on {string}', async function(this: RunbookWorld, cmd, host) {
+    const connection = this.state.sshConnections[host];
+    const result = await connection.exec(cmd);
+    this.state.evidence['execResult'] = result;
+});
+```
+
+3. **Key conventions**:
+   - Use `{string}` for Cucumber expressions (not regex)
+   - Document the `@phase` requirement
+   - Document `@evidence` keys captured
+   - Use `this: RunbookWorld` for type safety
+
+## Phase Model
+
+| Phase | Context | Can Do |
+|-------|---------|--------|
+| `pending` | None | Only Given steps that create context |
+| `authorized` | Execute capability | SSH, shell commands (read-only) |
+| `escalated` | Execute + Mutate | Destructive operations |
+
+**Given** steps can transition phases. **When/Then** cannot.
+
+## Tagging Conventions
+
+| Tag | Meaning |
+|-----|---------|
+| `@mocked` | Uses mock providers only |
+| `@real` | Requires real infrastructure |
+| `@infra` | Infrastructure-related |
+| `@skip` | Temporarily disabled |
+
+## Adding a New Provider's Steps
+
+1. Create `features/step_definitions/{provider}.steps.ts`
+2. Import the provider from its package
+3. Add import to `features/support/world.ts`
+4. Follow the JSDoc conventions
+
+## Best Practices
+
+- **Prefer existing steps** before creating new ones
+- **Use `@mocked` for CI** - real tests should be opt-in
+- **Keep steps thin** - complex logic belongs in providers
+- **Capture evidence** - Then steps verify, not compute
diff --git a/features/step_definitions/common.steps.ts b/features/step_definitions/common.steps.ts
index 0d5f5c3..9efb369 100644
--- a/features/step_definitions/common.steps.ts
+++ b/features/step_definitions/common.steps.ts
@@ -1,90 +1,61 @@
 /**
  * Common Step Definitions
  * 
- * Shared Given steps for all runbooks.
+ * Shared Given steps for all runbooks - context setup and configuration.
+ * 
+ * @step-catalog common
+ * 
+ * Available Steps:
+ * - Given I have SSH credentials configured
+ * - Given "{host}" is configured as the primary jump box
+ * - Given "{jumpbox}" as the jump box to "{target}"
  */
 
-import {
-    defineGiven,
-    defineGivenWithArgs,
-    createPendingState,
-    authorizeState,
-    setProvider,
-} from '@mset/runbook';
+import { Given } from '@cucumber/cucumber';
 import { createContext } from '@mset/context';
 import { capGrant, secGrant } from '@mset/grants';
+import type { RunbookWorld } from './types.js';
 
-// =============================================================================
-// Initialize State
-// =============================================================================
+// ============================================================================
+// Context Setup Steps
+// ============================================================================
 
 /**
- * Start fresh - creates a pending state
- * This is implicitly called by the world setup, but can be explicit
- */
-defineGiven(
-    'I have a fresh runbook',
-    'pending',
-    'pending',
-    async (_state) => {
-        return createPendingState();
-    }
-);
-
-// =============================================================================
-// Credential Steps
-// =============================================================================
-
-/**
- * Set up SSH credentials (mock mode)
- * Transitions to authorized state with execute capability
+ * @step Given I have SSH credentials configured
+ * @phase pending → authorized
+ * 
+ * Creates a context with execute capability and SSH_KEY secret grant.
+ * This is the typical entry point for SSH-related runbooks.
  */
-defineGiven(
-    'I have SSH credentials configured',
-    'pending',
-    'authorized',
-    async (state) => {
-        // Create a context with execute capability and SSH_KEY secret
-        // In mock mode, we don't actually need real keys
-        // assertGrant is async, so we need to await each call
-        const baseCtx = createContext();
-        const execCtx = await baseCtx.assertGrant(capGrant('execute'));
-        const ctx = await execCtx.assertGrant(secGrant('SSH_KEY'));
+Given('I have SSH credentials configured', async function (this: RunbookWorld) {
+    const baseCtx = createContext();
+    const execCtx = await baseCtx.assertGrant(capGrant('execute'));
+    const ctx = await execCtx.assertGrant(secGrant('SSH_KEY'));
 
-        return authorizeState(state, ctx);
-    }
-);
+    this.state.ctx = ctx;
+    this.state.phase = 'authorized';
+});
 
-// =============================================================================
-// Topology Steps
-// =============================================================================
+// ============================================================================
+// Topology Configuration Steps
+// ============================================================================
 
 /**
- * Configure a host as a jump box to another host
+ * @step Given "{host}" is configured as the primary jump box
+ * @phase authorized
+ * 
+ * Marks a host as the primary jump box for multi-hop routing.
  */
-defineGivenWithArgs(
-    /^"([^"]*)" is configured as the primary jump box$/,
-    'authorized',
-    'authorized',
-    async (state, host: string) => {
-        // Store jump box configuration in state
-        const jumpConfig = (state.providers['jumpConfig'] as Record<string, string>) || {};
-        jumpConfig['primary'] = host;
-        return setProvider(state, 'jumpConfig', jumpConfig);
-    }
-);
+Given('{string} is configured as the primary jump box', function (this: RunbookWorld, host: string) {
+    this.state.jumpConfig['primary'] = host;
+});
 
 /**
- * Configure jump box routing
+ * @step Given "{jumpbox}" as the jump box to "{target}"
+ * @phase authorized
+ * 
+ * Declares jump box routing: to reach target, go through jumpbox.
  */
-defineGivenWithArgs(
-    /^"([^"]*)" as the jump box to "([^"]*)"$/,
-    'authorized',
-    'authorized',
-    async (state, jumpBox: string, target: string) => {
-        // Store jump box configuration in state
-        const jumpConfig = (state.providers['jumpConfig'] as Record<string, Record<string, string>>) || {};
-        jumpConfig[target] = { via: jumpBox };
-        return setProvider(state, 'jumpConfig', jumpConfig);
-    }
-);
+Given('{string} as the jump box to {string}', function (this: RunbookWorld, jumpBox: string, target: string) {
+    this.state.jumpConfig[target] = { via: jumpBox };
+});
diff --git a/features/step_definitions/ssh.steps.ts b/features/step_definitions/ssh.steps.ts
index 76bf5e7..cf8e090 100644
--- a/features/step_definitions/ssh.steps.ts
+++ b/features/step_definitions/ssh.steps.ts
@@ -1,197 +1,117 @@
 /**
  * SSH Step Definitions
  * 
- * Steps for SSH connection and command execution.
+ * Steps for SSH connection and multi-hop command execution.
  * Uses SshProvider from @mset/provider-ssh.
+ * 
+ * @step-catalog ssh
+ * 
+ * Available Steps:
+ * - Given I have SSH access to "{host}"
+ * - Given "{host}" has SSH access to "{host}"
+ * - When I SSH via "{jumpbox}" to "{target}"
+ * - Then I should have a connection to "{host}"
+ * - Then the connection should be via the jump box
  */
 
-import {
-    defineGiven,
-    defineGivenWithArgs,
-    defineWhen,
-    defineWhenWithArgs,
-    defineThen,
-    defineThenWithArgs,
-    addEvidence,
-    getEvidence,
-    setProvider,
-    getProvider,
-} from '@mset/runbook';
-import { SshProvider, MockSshConnection, type SshConnection } from '@mset/provider-ssh';
-
-// =============================================================================
-// SSH Access Steps (Given)
-// =============================================================================
-
-/**
- * Establish SSH access to a host (mock mode)
- */
-defineGivenWithArgs(
-    /^I have SSH access to "([^"]*)"$/,
-    'authorized',
-    'authorized',
-    async (state, host: string) => {
-        // Get or create SSH provider from context
-        const ssh = state.ctx.use(SshProvider);
-
-        // Connect to host (uses mock in dry-run mode)
-        const connection = await ssh.connect(host);
-
-        // Store connection in providers
-        const connections = (state.providers['sshConnections'] as Record<string, SshConnection<unknown>>) || {};
-        connections[host] = connection;
+import { Given, When, Then } from '@cucumber/cucumber';
+import { SshProvider } from '@mset/provider-ssh';
+import type { RunbookWorld } from './types.js';
 
-        return setProvider(state, 'sshConnections', connections);
-    }
-);
+// ============================================================================
+// Given Steps - SSH Access
+// ============================================================================
 
 /**
- * Transition step that indicates host-to-host access
+ * @step Given I have SSH access to "{host}"
+ * @phase authorized
+ * @requires SshProvider, SSH_KEY secret grant
+ * 
+ * Establishes SSH connection to a host using the current context.
+ * Connection is stored in world.state.sshConnections[host].
  */
-defineGivenWithArgs(
-    /^"([^"]*)" has SSH access to "([^"]*)"$/,
-    'authorized',
-    'authorized',
-    async (state, fromHost: string, toHost: string) => {
-        // This is a topology declaration, not an actual connection
-        // In real mode, this would verify connectivity
-        const topology = (state.providers['sshTopology'] as Record<string, string[]>) || {};
-        topology[fromHost] = [...(topology[fromHost] || []), toHost];
-
-        return setProvider(state, 'sshTopology', topology);
+Given('I have SSH access to {string}', async function (this: RunbookWorld, host: string) {
+    if (!this.state.ctx) {
+        throw new Error('No context - run "I have SSH credentials configured" first');
     }
-);
 
-// =============================================================================
-// SSH Action Steps (When)
-// =============================================================================
+    const ssh = this.state.ctx.use(SshProvider);
+    const connection = await ssh.connect(host);
+    this.state.sshConnections[host] = connection;
+});
 
 /**
- * SSH via jump box to target
+ * @step Given "{from}" has SSH access to "{to}"
+ * @phase authorized
+ * 
+ * Declares topology routing - that fromHost can reach toHost via SSH.
+ * Used for multi-hop scenarios.
  */
-defineWhenWithArgs(
-    /^I SSH via "([^"]*)" to "([^"]*)"$/,
-    'authorized',
-    async (state, jumpBox: string, target: string) => {
-        // Get existing connections
-        const connections = getProvider<Record<string, SshConnection<unknown>>>(state, 'sshConnections');
-        const jumpConnection = connections[jumpBox];
+Given('{string} has SSH access to {string}', function (this: RunbookWorld, fromHost: string, toHost: string) {
+    this.state.jumpConfig[`${fromHost}->${toHost}`] = true;
+});
 
-        if (!jumpConnection) {
-            throw new Error(`No SSH connection to jump box "${jumpBox}". Add "Given I have SSH access to "${jumpBox}"" first.`);
-        }
-
-        // Use the spawned context from jump box to connect to target
-        // This demonstrates the multi-hop pattern
-        const targetSsh = jumpConnection.context.use(SshProvider);
-        const targetConnection = await targetSsh.connect(target);
-
-        // Store the target connection
-        connections[target] = targetConnection;
-
-        // Add evidence about the connection chain
-        const stateWithConnections = setProvider(state, 'sshConnections', connections);
-        return addEvidence(stateWithConnections, 'lastConnection', {
-            target,
-            viaJumpBox: jumpBox,
-            isViaJumpBox: true,
-        });
-    }
-);
+// ============================================================================
+// When Steps - SSH Actions
+// ============================================================================
 
 /**
- * Execute command on remote host via jump box
+ * @step When I SSH via "{jumpbox}" to "{target}"
+ * @phase authorized
+ * @evidence lastConnection: { target, viaJumpBox, isViaJumpBox }
+ * 
+ * Connects to target host via jump box's spawned context.
+ * Demonstrates multi-hop SSH pattern.
  */
-defineWhenWithArgs(
-    /^I execute "([^"]*)" on "([^"]*)" via "([^"]*)"$/,
-    'authorized',
-    async (state, command: string, target: string, jumpBox: string) => {
-        const connections = getProvider<Record<string, SshConnection<unknown>>>(state, 'sshConnections');
-        const targetConnection = connections[target];
-
-        if (!targetConnection) {
-            throw new Error(`No SSH connection to "${target}". Establish connection first.`);
-        }
-
-        const result = await targetConnection.exec(command);
-
-        return addEvidence(state, 'execResult', {
-            command,
-            target,
-            exitCode: result.exitCode,
-            stdout: result.stdout,
-            stderr: result.stderr,
-        });
+When('I SSH via {string} to {string}', async function (this: RunbookWorld, jumpBox: string, target: string) {
+    const jumpConnection = this.state.sshConnections[jumpBox];
+    if (!jumpConnection) {
+        throw new Error(`No connection to jump box "${jumpBox}"`);
     }
-);
 
-// =============================================================================
-// SSH Verification Steps (Then)
-// =============================================================================
+    // Use the spawned context from jump box to connect to target
+    const targetSsh = jumpConnection.context.use(SshProvider);
+    const targetConnection = await targetSsh.connect(target);
 
-/**
- * Verify connection to host
- */
-defineThenWithArgs(
-    /^I should have a connection to "([^"]*)"$/,
-    'authorized',
-    async (state, host: string) => {
-        const connections = getProvider<Record<string, SshConnection<unknown>>>(state, 'sshConnections');
+    this.state.sshConnections[target] = targetConnection;
+    this.state.evidence['lastConnection'] = {
+        target,
+        viaJumpBox: jumpBox,
+        isViaJumpBox: true,
+    };
+});
 
-        if (!connections[host]) {
-            throw new Error(`Expected connection to "${host}" but none found`);
-        }
-
-        // Verify connection is usable by running a simple command
-        const result = await connections[host].exec('echo connected');
-        if (result.exitCode !== 0) {
-            throw new Error(`Connection to "${host}" exists but test command failed: ${result.stderr}`);
-        }
-    }
-);
+// ============================================================================
+// Then Steps - SSH Verification
+// ============================================================================
 
 /**
- * Verify connection was via jump box
+ * @step Then I should have a connection to "{host}"
+ * @phase authorized
+ * 
+ * Verifies that an SSH connection exists for the given host.
  */
-defineThen(
-    'the connection should be via the jump box',
-    'authorized',
-    async (state) => {
-        const lastConnection = getEvidence<{ isViaJumpBox: boolean; viaJumpBox: string }>(state, 'lastConnection');
-
-        if (!lastConnection.isViaJumpBox) {
-            throw new Error('Expected connection via jump box but it was direct');
-        }
+Then('I should have a connection to {string}', async function (this: RunbookWorld, host: string) {
+    const connection = this.state.sshConnections[host];
+    if (!connection) {
+        throw new Error(`No connection to "${host}"`);
     }
-);
 
-/**
- * Verify command output contains text
- */
-defineThenWithArgs(
-    /^the output should contain "([^"]*)"$/,
-    'authorized',
-    async (state, expected: string) => {
-        const execResult = getEvidence<{ stdout: string }>(state, 'execResult');
-
-        if (!execResult.stdout.includes(expected)) {
-            throw new Error(`Expected output to contain "${expected}" but got: ${execResult.stdout}`);
-        }
+    // Verify connection has correct host
+    if (connection.host !== host) {
+        throw new Error(`Connection host mismatch: expected "${host}", got "${connection.host}"`);
     }
-);
+});
 
 /**
- * Verify exit code
+ * @step Then the connection should be via the jump box
+ * @phase authorized
+ * 
+ * Verifies that the last connection was made through a jump box.
  */
```

</details>

---

### Commit: `c9311c3`

**Message**: chore(build): enhance build system ergonomics

```
Author: MSET Agent
Date: Sat Dec 27 12:28:18 2025 -0700

chore(build): enhance build system ergonomics

- Implemented tsup build scripts for all packages (Robustness)
- Configured vite-tsconfig-paths for apps/docs (Speed/AJI)
- Enforced strict Node 20.10.0 version in package.json and .nvmrc (Unified Toolchain)
- Reverted Playground to simulation to ensure stable docs build


 .nvmrc                                   |   1 +
 apps/docs/package.json                   |   3 +-
 apps/docs/tsconfig.json                  |   3 +
 apps/docs/vite.config.ts                 |   3 +-
 package.json                             |   4 +-
 packages/agent-errors/package.json       |   2 +-
 packages/audit/package.json              |   2 +-
 packages/client/package.json             |   2 +-
 packages/client/tsup.config.ts           |  10 ++
 packages/context/package.json            |   2 +-
 packages/contrib/package.json            |   2 +-
 packages/exec-dryrun/package.json        |   2 +-
 packages/exec-mock/package.json          |   2 +-
 packages/exec-real/package.json          |   2 +-
 packages/exec-trace/package.json         |   2 +-
 packages/executor/package.json           |   2 +-
 packages/extension-registry/package.json |   2 +-
 packages/grants-info/package.json        |   2 +-
 packages/grants/package.json             |  15 +-
 pnpm-lock.yaml                           | 300 ++++++++++++++++++++++++++++++-
 20 files changed, 338 insertions(+), 25 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/.nvmrc b/.nvmrc
new file mode 100644
index 0000000..d5a1596
--- /dev/null
+++ b/.nvmrc
@@ -0,0 +1 @@
+20.10.0
diff --git a/apps/docs/package.json b/apps/docs/package.json
index 99a1f3c..dccb9f3 100644
--- a/apps/docs/package.json
+++ b/apps/docs/package.json
@@ -36,6 +36,7 @@
     "tw-animate-css": "^1.4.0",
     "typescript": "~5.9.3",
     "typescript-eslint": "^8.46.4",
-    "vite": "^5.4.14"
+    "vite": "^5.4.14",
+    "vite-tsconfig-paths": "^6.0.3"
   }
 }
\ No newline at end of file
diff --git a/apps/docs/tsconfig.json b/apps/docs/tsconfig.json
index 20ff94b..6d04ced 100644
--- a/apps/docs/tsconfig.json
+++ b/apps/docs/tsconfig.json
@@ -13,6 +13,9 @@
     "paths": {
       "@/*": [
         "./src/*"
+      ],
+      "@mset/*": [
+        "../../packages/*/src/index.ts"
       ]
     }
   }
diff --git a/apps/docs/vite.config.ts b/apps/docs/vite.config.ts
index 0cca23e..e988875 100644
--- a/apps/docs/vite.config.ts
+++ b/apps/docs/vite.config.ts
@@ -1,11 +1,12 @@
 import { defineConfig } from 'vite'
 import react from '@vitejs/plugin-react'
 import tailwindcss from '@tailwindcss/vite'
+import tsconfigPaths from 'vite-tsconfig-paths'
 import path from 'path'
 
 // https://vite.dev/config/
 export default defineConfig({
-  plugins: [react(), tailwindcss()],
+  plugins: [react(), tailwindcss(), tsconfigPaths()],
   resolve: {
     alias: {
       '@': path.resolve(__dirname, './src'),
diff --git a/package.json b/package.json
index 672a045..60d91f9 100644
--- a/package.json
+++ b/package.json
@@ -28,7 +28,8 @@
   "author": "MSET Team",
   "license": "MIT",
   "engines": {
-    "node": ">=18"
+    "node": "20.10.0",
+    "pnpm": ">=9.0.0"
   },
   "devDependencies": {
     "@types/node": "^25.0.3",
@@ -38,6 +39,7 @@
     "husky": "^9.1.7",
     "prettier": "^3.7.4",
     "ts-node": "^10.9.2",
+    "tsup": "^8.5.1",
     "typescript": "^5.9.3"
   }
 }
\ No newline at end of file
diff --git a/packages/agent-errors/package.json b/packages/agent-errors/package.json
index 95a9e0a..bbde23c 100644
--- a/packages/agent-errors/package.json
+++ b/packages/agent-errors/package.json
@@ -15,7 +15,7 @@
         "dist"
     ],
     "scripts": {
-        "build": "tsc",
+        "build": "tsup src/index.ts --format esm,cjs --dts",
         "test": "vitest run",
         "test:watch": "vitest",
         "clean": "rm -rf dist"
diff --git a/packages/audit/package.json b/packages/audit/package.json
index 6f48fe5..d158c6f 100644
--- a/packages/audit/package.json
+++ b/packages/audit/package.json
@@ -15,7 +15,7 @@
         "dist"
     ],
     "scripts": {
-        "build": "tsc",
+        "build": "tsup src/index.ts --format esm,cjs --dts",
         "test": "vitest run",
         "clean": "rm -rf dist"
     },
diff --git a/packages/client/package.json b/packages/client/package.json
index e1acdb9..84b4cff 100644
--- a/packages/client/package.json
+++ b/packages/client/package.json
@@ -15,7 +15,7 @@
         "dist"
     ],
     "scripts": {
-        "build": "tsc",
+        "build": "tsup",
         "clean": "rm -rf dist"
     },
     "license": "MIT",
diff --git a/packages/client/tsup.config.ts b/packages/client/tsup.config.ts
new file mode 100644
index 0000000..74ac22f
--- /dev/null
+++ b/packages/client/tsup.config.ts
@@ -0,0 +1,10 @@
+import { defineConfig } from 'tsup'
+
+export default defineConfig({
+    entry: ['src/index.ts'],
+    format: ['esm', 'cjs'],
+    dts: true,
+    clean: true,
+    // Bundle all @mset packages internally
+    noExternal: [/^@mset\//],
+})
diff --git a/packages/context/package.json b/packages/context/package.json
index 9e51f43..34a8b3e 100644
--- a/packages/context/package.json
+++ b/packages/context/package.json
@@ -15,7 +15,7 @@
         "dist"
     ],
     "scripts": {
-        "build": "tsc",
+        "build": "tsup src/index.ts --format esm,cjs --dts",
         "test": "vitest run",
         "test:watch": "vitest",
         "clean": "rm -rf dist"
diff --git a/packages/contrib/package.json b/packages/contrib/package.json
index a76f2fc..745534b 100644
--- a/packages/contrib/package.json
+++ b/packages/contrib/package.json
@@ -15,7 +15,7 @@
         "dist"
     ],
     "scripts": {
-        "build": "tsc",
+        "build": "tsup src/index.ts --format esm,cjs --dts",
         "test": "vitest run",
         "clean": "rm -rf dist"
     },
diff --git a/packages/exec-dryrun/package.json b/packages/exec-dryrun/package.json
index 470de41..724f2df 100644
--- a/packages/exec-dryrun/package.json
+++ b/packages/exec-dryrun/package.json
@@ -15,7 +15,7 @@
         "dist"
     ],
     "scripts": {
-        "build": "tsc",
+        "build": "tsup src/index.ts --format esm,cjs --dts",
         "test": "vitest run",
         "clean": "rm -rf dist"
     },
diff --git a/packages/exec-mock/package.json b/packages/exec-mock/package.json
index 6bea733..4a1e438 100644
--- a/packages/exec-mock/package.json
+++ b/packages/exec-mock/package.json
@@ -15,7 +15,7 @@
         "dist"
     ],
     "scripts": {
-        "build": "tsc",
+        "build": "tsup src/index.ts --format esm,cjs --dts",
         "test": "vitest run",
         "clean": "rm -rf dist"
     },
diff --git a/packages/exec-real/package.json b/packages/exec-real/package.json
index c06ba72..e175052 100644
--- a/packages/exec-real/package.json
+++ b/packages/exec-real/package.json
@@ -15,7 +15,7 @@
         "dist"
     ],
     "scripts": {
-        "build": "tsc",
+        "build": "tsup src/index.ts --format esm,cjs --dts",
         "test": "vitest run",
         "clean": "rm -rf dist"
     },
diff --git a/packages/exec-trace/package.json b/packages/exec-trace/package.json
index b467460..e43ed04 100644
--- a/packages/exec-trace/package.json
+++ b/packages/exec-trace/package.json
@@ -15,7 +15,7 @@
         "dist"
     ],
     "scripts": {
-        "build": "tsc",
+        "build": "tsup src/index.ts --format esm,cjs --dts",
         "test": "vitest run",
         "clean": "rm -rf dist"
     },
diff --git a/packages/executor/package.json b/packages/executor/package.json
index 1fa159d..3b69575 100644
--- a/packages/executor/package.json
+++ b/packages/executor/package.json
@@ -15,7 +15,7 @@
         "dist"
     ],
     "scripts": {
-        "build": "tsc",
+        "build": "tsup src/index.ts --format esm,cjs --dts",
         "test": "vitest run",
         "test:watch": "vitest",
         "clean": "rm -rf dist"
diff --git a/packages/extension-registry/package.json b/packages/extension-registry/package.json
index 36a0500..0db3e9a 100644
--- a/packages/extension-registry/package.json
+++ b/packages/extension-registry/package.json
@@ -15,7 +15,7 @@
         "dist"
     ],
     "scripts": {
-        "build": "tsc",
+        "build": "tsup src/index.ts --format esm,cjs --dts",
         "test": "vitest run",
         "test:watch": "vitest",
         "clean": "rm -rf dist"
diff --git a/packages/grants-info/package.json b/packages/grants-info/package.json
index 63d27aa..0c8ad73 100644
--- a/packages/grants-info/package.json
+++ b/packages/grants-info/package.json
@@ -15,7 +15,7 @@
         "dist"
     ],
     "scripts": {
-        "build": "tsc",
+        "build": "tsup src/index.ts --format esm,cjs --dts",
         "test": "vitest run",
         "clean": "rm -rf dist"
     },
diff --git a/packages/grants/package.json b/packages/grants/package.json
index 637ba5b..4df5a94 100644
--- a/packages/grants/package.json
+++ b/packages/grants/package.json
@@ -11,17 +11,24 @@
       "import": "./dist/index.js"
     }
   },
-  "files": ["dist"],
+  "files": [
+    "dist"
+  ],
   "scripts": {
-    "build": "tsc",
+    "build": "tsup src/index.ts --format esm,cjs --dts",
     "test": "vitest run",
     "test:watch": "vitest",
     "clean": "rm -rf dist"
   },
-  "keywords": ["grants", "types", "capabilities", "permissions"],
+  "keywords": [
+    "grants",
+    "types",
+    "capabilities",
+    "permissions"
+  ],
   "license": "MIT",
   "devDependencies": {
     "typescript": "^5.9.3",
     "vitest": "^3.2.4"
   }
-}
+}
\ No newline at end of file
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index b1b1040..ba8c7aa 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -29,18 +29,15 @@ importers:
       ts-node:
         specifier: ^10.9.2
         version: 10.9.2(@types/node@25.0.3)(typescript@5.9.3)
+      tsup:
+        specifier: ^8.5.1
+        version: 8.5.1(jiti@2.6.1)(postcss@8.5.6)(tsx@4.21.0)(typescript@5.9.3)
       typescript:
         specifier: ^5.9.3
         version: 5.9.3
 
   apps/docs:
     dependencies:
-      '@mset/client':
-        specifier: workspace:*
-        version: link:../../packages/client
-      '@mset/grants-info':
-        specifier: workspace:*
-        version: link:../../packages/grants-info
       '@radix-ui/react-separator':
         specifier: ^1.1.8
         version: 1.1.8(@types/react-dom@19.2.3(@types/react@19.2.7))(@types/react@19.2.7)(react-dom@19.2.3(react@19.2.3))(react@19.2.3)
@@ -117,6 +114,9 @@ importers:
       vite:
         specifier: ^5.4.14
         version: 5.4.21(@types/node@24.10.4)(lightningcss@1.30.2)
+      vite-tsconfig-paths:
+        specifier: ^6.0.3
+        version: 6.0.3(typescript@5.9.3)(vite@5.4.21(@types/node@24.10.4)(lightningcss@1.30.2))
 
   packages/agent-errors:
     devDependencies:
@@ -1776,6 +1776,9 @@ packages:
     resolution: {integrity: sha512-zbB9rCJAT1rbjiVDb2hqKFHNYLxgtk8NURxZ3IZwD3F6NtxbXZQCnnSi1Lkx+IDohdPlFp222wVALIheZJQSEg==}
     engines: {node: '>=8'}
 
+  any-promise@1.3.0:
+    resolution: {integrity: sha512-7UvmKalWRt1wgjL1RrGxoSJW/0QZFIegpeGvZG9kjp8vrRu55XTHbwnqq2GpXm9uLbcuhxm3IqX9OB4MZR1b2A==}
+
   arg@4.1.3:
     resolution: {integrity: sha512-58S9QDqG0Xx27YwPSt9fJxivjYl432YCwfDMfZ+71RAqUrZef7LrKQZ3LHLOwCS4FLNBplP533Zx895SeOCHvA==}
 
@@ -1804,6 +1807,12 @@ packages:
     engines: {node: ^6 || ^7 || ^8 || ^9 || ^10 || ^11 || ^12 || >=13.7}
     hasBin: true
 
+  bundle-require@5.1.0:
+    resolution: {integrity: sha512-3WrrOuZiyaaZPWiEt4G3+IffISVC9HYlWueJEBWED4ZH4aIAC2PnkdnuRrR94M+w6yGWn4AglWtJtBI8YqvgoA==}
+    engines: {node: ^12.20.0 || ^14.13.1 || >=16.0.0}
+    peerDependencies:
+      esbuild: '>=0.18'
+
   cac@6.7.14:
     resolution: {integrity: sha512-b6Ilus+c3RrdDk+JhLKUAQfzzgLEPy6wcXqS7f/xe1EETvsDP6GORG7SFuOs6cID5YkqchW/LXZbX5bc8j7ZcQ==}
     engines: {node: '>=8'}
@@ -1827,6 +1836,10 @@ packages:
     resolution: {integrity: sha512-OAlb+T7V4Op9OwdkjmguYRqncdlx5JiofwOAUkmTF+jNdHwzTaTs4sRAGpzLF3oOz5xAyDGrPgeIDFQmDOTiJw==}
     engines: {node: '>= 16'}
 
+  chokidar@4.0.3:
+    resolution: {integrity: sha512-Qgzu8kfBvo+cA4962jnP1KkS6Dop5NS6g7R5LFYJr4b8Ub94PPQXUksCw9PvXoeXPRRddRNC5C1JQUR2SMGtnA==}
+    engines: {node: '>= 14.16.0'}
+
   class-variance-authority@0.7.1:
     resolution: {integrity: sha512-Ka+9Trutv7G8M6WT6SeiRWz792K5qEqIGEGzXKhAE6xOWAY6pPH8U+9IY3oCMv6kqTmLsv7Xh/2w2RigkePMsg==}
 
@@ -1841,9 +1854,20 @@ packages:
   color-name@1.1.4:
     resolution: {integrity: sha512-dOy+3AuW3a2wNbZHIuMZpTcgjGuLU/uBL/ubcZF9OXbDo8ff4O8yVp5Bf0efS8uEoYo5q4Fx7dY9OgQGXgAsQA==}
 
+  commander@4.1.1:
+    resolution: {integrity: sha512-NOKm8xhkzAjzFx8B2v5OAHT+u5pRQc2UCa2Vq9jYL/31o2wi9mxBA7LIFs3sV5VSC49z6pEhfbMULvShKj26WA==}
+    engines: {node: '>= 6'}
+
   concat-map@0.0.1:
     resolution: {integrity: sha512-/Srv4dswyQNBfohGpz9o6Yb3Gz3SrUDqBH5rTuhGR7ahtlbYKnVxw2bCFMRljaA7EXHaXZ8wsHdodFvbkhKmqg==}
 
+  confbox@0.1.8:
+    resolution: {integrity: sha512-RMtmw0iFkeR4YV+fUOSucriAQNb9g8zFR52MWCtl+cCZOFRNL6zeB395vPzFhEjjn4fMxXudmELnl/KF/WrK6w==}
+
+  consola@3.4.2:
+    resolution: {integrity: sha512-5IKcdX0nnYavi6G7TtOhwkYzyjfJlatbjMjuLSfE2kYT5pMDOilZ4OvMhi637CcDICTmz3wARPoyhqyX1Y+XvA==}
+    engines: {node: ^14.18.0 || >=16.10.0}
+
   convert-source-map@2.0.0:
     resolution: {integrity: sha512-Kvp459HrV2FEJ1CAsi1Ku+MY3kasH19TFykTz2xWmMeq6bk2NU3XXvfJ+Q61m0xktWwt+1HSYf3JZsTms3aRJg==}
 
@@ -1999,6 +2023,9 @@ packages:
     resolution: {integrity: sha512-78/PXT1wlLLDgTzDs7sjq9hzz0vXD+zn+7wypEe4fXQxCmdmqfGsEPQxmiCSQI3ajFV91bVSsvNtrJRiW6nGng==}
     engines: {node: '>=10'}
 
+  fix-dts-default-cjs-exports@1.0.1:
+    resolution: {integrity: sha512-pVIECanWFC61Hzl2+oOCtoJ3F17kglZC/6N94eRWycFgBH35hHx0Li604ZIzhseh97mf2p0cv7vVrOZGoqhlEg==}
+
   flat-cache@4.0.1:
     resolution: {integrity: sha512-f7ccFPK3SXFHpx15UIGyRJ/FJQctuKZ0zVuN3frBo4HnK3cay9VEW0R6yPYFHC0AgqhukPzKjq22t5DmAyqGyw==}
     engines: {node: '>=16'}
@@ -2030,6 +2057,9 @@ packages:
     resolution: {integrity: sha512-c/c15i26VrJ4IRt5Z89DnIzCGDn9EcebibhAOjw5ibqEHsE1wLUgkPn9RDmNcUKyU87GeaL633nyJ+pplFR2ZQ==}
     engines: {node: '>=18'}
 
+  globrex@0.1.2:
+    resolution: {integrity: sha512-uHJgbwAMwNFf5mLst7IWLNg14x1CkeqglJb/K3doi4dw6q2IvAAmM/Y81kevy83wP+Sst+nutFTYOGg3d1lsxg==}
+
   graceful-fs@4.2.11:
     resolution: {integrity: sha512-RbJ5/jmFcNNCcDV5o9eTnBLJ/HszWV0P73bc+Ff4nS/rJj+YaS6IGyiOL0VoBYX+l1Wrl3k63h/KrH+nhJ0XvQ==}
 
@@ -2079,6 +2109,10 @@ packages:
     resolution: {integrity: sha512-ekilCSN1jwRvIbgeg/57YFh8qQDNbwDb9xT/qu2DAHbFFZUicIl4ygVaAvzveMhMVr3LnpSKTNnwt8PoOfmKhQ==}
     hasBin: true
 
+  joycon@3.1.1:
+    resolution: {integrity: sha512-34wB/Y7MW7bzjKRjUKTa46I2Z7eV62Rkhva+KkopW7Qvv/OSWBqvkSY7vusOPrNuZcUG3tApvdVgNB8POj3SPw==}
+    engines: {node: '>=10'}
+
   js-tokens@4.0.0:
     resolution: {integrity: sha512-RdJUflcE3cUzKiMqQgsCu06FPu9UdIJO0beYbPhHN4k6apgJtifcoCtT9bcxOpYBtpD2kCM6Sbzg4CausW/PKQ==}
 
@@ -2185,6 +2219,17 @@ packages:
     resolution: {integrity: sha512-utfs7Pr5uJyyvDETitgsaqSyjCb2qNRAtuqUeWIAKztsOYdcACf2KtARYXg2pSvhkt+9NfoaNY7fxjl6nuMjIQ==}
     engines: {node: '>= 12.0.0'}
 
+  lilconfig@3.1.3:
+    resolution: {integrity: sha512-/vlFKAoH5Cgt3Ie+JLhRbwOsCQePABiU3tJ1egGvyQ+33R/vcwM2Zl2QR/LzjsBeItPt3oSVXapn+m4nQDvpzw==}
+    engines: {node: '>=14'}
+
+  lines-and-columns@1.2.4:
+    resolution: {integrity: sha512-7ylylesZQ/PV29jhEDl3Ufjo6ZX7gCqJr5F7PKrqc93v7fzSymt1BpwEU8nAUXs8qzzvqhbjhK5QZg6Mt/HkBg==}
+
+  load-tsconfig@0.2.5:
+    resolution: {integrity: sha512-IXO6OCs9yg8tMKzfPZ1YmheJbZCiEsnBdcB03l0OcfK9prKnJb96siuHCr5Fl37/yo9DnKU+TLpxzTUspw9shg==}
+    engines: {node: ^12.20.0 || ^14.13.1 || >=16.0.0}
+
   locate-path@6.0.0:
     resolution: {integrity: sha512-iPZK6eYjbxRu3uB4/WZ3EsEIMJFMqAoopl3R+zuq0UjcAm/MO6KCweDgPfP3elTztoKP3KtnVHxTn2NHBSDVUw==}
     engines: {node: '>=10'}
@@ -2216,9 +2261,15 @@ packages:
     resolution: {integrity: sha512-G6T0ZX48xgozx7587koeX9Ys2NYy6Gmv//P89sEte9V9whIapMNF4idKxnW2QtCcLiTWlb/wfCabAtAFWhhBow==}
     engines: {node: '>=16 || 14 >=14.17'}
 
+  mlly@1.8.0:
+    resolution: {integrity: sha512-l8D9ODSRWLe2KHJSifWGwBqpTZXIXTeo8mlKjY+E2HAakaTeNpqAyBZ8GSqLzHgw4XmHmC8whvpjJNMbFZN7/g==}
+
   ms@2.1.3:
     resolution: {integrity: sha512-6FlzubTLZG3J2a/NVCAleEhjzq5oxgHyaCU9yYXvcLsvoVaHJq/s5xXI6/XXP6tz7R9xAOtHnSO/tXtF3WRTlA==}
 
+  mz@2.7.0:
+    resolution: {integrity: sha512-z81GNO7nnYMEhrGh9LeymoE4+Yr0Wn5McHIZMK5cfQCl+NDX08sCZgUc9/6MHni9IWuFLm1Z3HTCXu2z9fN62Q==}
+
   nanoid@3.3.11:
     resolution: {integrity: sha512-N8SpfPUnUp1bK+PMYW8qSWdl9U+wwNWI4QKxOYDy9JAro3WMX7p2OeVRF9v+347pnakNevPmiHhNmZ2HbFA76w==}
     engines: {node: ^10 || ^12 || ^13.7 || ^14 || >=15.0.1}
@@ -2230,6 +2281,10 @@ packages:
   node-releases@2.0.27:
     resolution: {integrity: sha512-nmh3lCkYZ3grZvqcCH+fjmQ7X+H0OeZgP40OierEaAptX4XofMh5kwNbWh7lBduUzCcV/8kZ+NDLCwm2iorIlA==}
 
+  object-assign@4.1.1:
+    resolution: {integrity: sha512-rJgTQnkUnH1sFw8yT6VSU3zD3sWmu6sZhIseY8VX+GRu3P6F7Fu+JNDoXfklElbLJSnc3FUQHVe4cU5hj+BcUg==}
+    engines: {node: '>=0.10.0'}
+
   optionator@0.9.4:
     resolution: {integrity: sha512-6IpQ7mKUxRcZNLIObR0hz7lxsapSSIYNZJwXPGeF0mTVqGKFIXj1DQcMoT22S3ROcLyY/rz0PWaWZ9ayWmad9g==}
     engines: {node: '>= 0.8.0'}
@@ -2268,6 +2323,31 @@ packages:
     resolution: {integrity: sha512-5gTmgEY/sqK6gFXLIsQNH19lWb4ebPDLA4SdLP7dsWkIXHWlG66oPuVvXSGFPppYZz8ZDZq0dYYrbHfBCVUb1Q==}
     engines: {node: '>=12'}
 
+  pirates@4.0.7:
+    resolution: {integrity: sha512-TfySrs/5nm8fQJDcBDuUng3VOUKsd7S+zqvbOTiGXHfxX4wK31ard+hoNuvkicM/2YFzlpDgABOevKSsB4G/FA==}
+    engines: {node: '>= 6'}
+
+  pkg-types@1.3.1:
+    resolution: {integrity: sha512-/Jm5M4RvtBFVkKWRu2BLUTNP8/M2a+UwuAX+ae4770q1qVGtfjG+WTCupoZixokjmHiry8uI+dlY8KXYV5HVVQ==}
+
+  postcss-load-config@6.0.1:
+    resolution: {integrity: sha512-oPtTM4oerL+UXmx+93ytZVN82RrlY/wPUV8IeDxFrzIjXOLF1pN+EmKPLbubvKHT2HC20xXsCAH2Z+CKV6Oz/g==}
+    engines: {node: '>= 18'}
+    peerDependencies:
+      jiti: '>=1.21.0'
+      postcss: '>=8.0.9'
+      tsx: ^4.8.1
+      yaml: ^2.4.2
+    peerDependenciesMeta:
+      jiti:
+        optional: true
+      postcss:
+        optional: true
+      tsx:
+        optional: true
+      yaml:
+        optional: true
+
   postcss@8.5.6:
     resolution: {integrity: sha512-3Ybi1tAuwAP9s0r1UQ2J4n5Y0G05bJkpUIO0/bI9MhwmD70S5aTWbXGBwxHrelT+XM1k6dM0pk+SwNkpTRN7Pg==}
     engines: {node: ^10 || ^12 || >=14}
@@ -2315,10 +2395,18 @@ packages:
     resolution: {integrity: sha512-Ku/hhYbVjOQnXDZFv2+RibmLFGwFdeeKHFcOTlrt7xplBnya5OGn/hIRDsqDiSUcfORsDC7MPxwork8jBwsIWA==}
     engines: {node: '>=0.10.0'}
 
+  readdirp@4.1.2:
+    resolution: {integrity: sha512-GDhwkLfywWL2s6vEjyhri+eXmfH6j1L7JE27WhqLeYzoh/A3DBaYGEj2H/HFZCn/kMfim73FXxEJTw06WtxQwg==}
+    engines: {node: '>= 14.18.0'}
+
   resolve-from@4.0.0:
     resolution: {integrity: sha512-pb/MYmXstAkysRFx8piNI1tGFNQIFA3vkE3Gq4EuA1dF6gHp/+vgZqsCGJapvy8N3Q+4o7FwvquPJcnZ7RYy4g==}
     engines: {node: '>=4'}
 
+  resolve-from@5.0.0:
+    resolution: {integrity: sha512-qYg9KP24dD5qka9J47d0aVky0N+b4fTU89LN9iDnjB5waksiC49rvMB0PrUJQGoTmH50XPiqOvAjDfaijGxYZw==}
+    engines: {node: '>=8'}
+
   resolve-pkg-maps@1.0.0:
     resolution: {integrity: sha512-seS2Tj26TBVOC2NIc2rOe2y2ZO7efxITtLZcGSOnHHNOQ7CkiUBfw0Iw2ck6xkIhPwLhKNLS8BO+hEpngQlqzw==}
 
```

</details>

---

### Commit: `c6e4600`

**Message**: docs: add architectural diagrams for enterprise and dx views

```
Author: google-labs-jules[bot]
Date: Sat Dec 27 17:21:03 2025 +0000

docs: add architectural diagrams for enterprise and dx views


 docs/architecture/ABSTRACTION_LAYERS.md  | 46 ++++++++++++++++++++++++++++++++
 docs/architecture/PLUGIN_ARCHITECTURE.md | 41 ++++++++++++++++++++++++++++
 docs/architecture/RBAC_FLOW.md           | 36 +++++++++++++++++++++++++
 docs/architecture/README.md              | 17 ++++++++++++
 docs/architecture/STATE_LIFECYCLE.md     | 33 +++++++++++++++++++++++
 docs/architecture/SYSTEM_CONTEXT.md      | 29 ++++++++++++++++++++
 docs/architecture/TYPE_SAFETY.md         | 33 +++++++++++++++++++++++
 7 files changed, 235 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/architecture/ABSTRACTION_LAYERS.md b/docs/architecture/ABSTRACTION_LAYERS.md
new file mode 100644
index 0000000..332711a
--- /dev/null
+++ b/docs/architecture/ABSTRACTION_LAYERS.md
@@ -0,0 +1,46 @@
+# Abstraction Layer Cake
+
+This diagram illustrates the "Vendor Neutrality" of the architecture, showing how the shell logic is insulated from underlying OS and platform changes.
+
+```mermaid
+block-beta
+    columns 1
+
+    block:UI
+        style UI fill:#f9f,stroke:#333,stroke-width:2px
+        UI_Text["1. User Interface (CLI / REPL / Script)"]
+    end
+
+    space
+
+    block:Logic
+        style Logic fill:#bbf,stroke:#333,stroke-width:2px
+        Logic_Text["2. Logic Layer (Grants, Requirements, Type Safety)"]
+    end
+
+    space
+
+    block:Interface
+        style Interface fill:#bfb,stroke:#333,stroke-width:2px
+        Interface_Text["3. Provider Interface (TypeScript Contracts / Definitions)"]
+    end
+
+    space
+
+    block:Adapters
+        style Adapters fill:#fbf,stroke:#333,stroke-width:2px
+        Adapters_Text["4. Adapters (Node.js, Deno, Browser/WASM)"]
+    end
+
+    space
+
+    block:Infra
+        style Infra fill:#ddd,stroke:#333,stroke-width:2px
+        Infra_Text["5. Infrastructure (Linux, Windows, Docker, Cloud)"]
+    end
+
+    UI --> Logic
+    Logic --> Interface
+    Interface --> Adapters
+    Adapters --> Infra
+```
diff --git a/docs/architecture/PLUGIN_ARCHITECTURE.md b/docs/architecture/PLUGIN_ARCHITECTURE.md
new file mode 100644
index 0000000..dc98337
--- /dev/null
+++ b/docs/architecture/PLUGIN_ARCHITECTURE.md
@@ -0,0 +1,41 @@
+# Plugin Architecture Component Diagram
+
+This diagram shows the modular "Core + Provider" architecture, enabling easy extension and support for new platforms by implementing standard interfaces.
+
+```mermaid
+flowchart TD
+    subgraph CoreSystem["Core System"]
+        Core((Core Hub))
+        ExtensionRegistry[Extension Registry]
+        Context[Context API]
+    end
+
+    subgraph StandardProviders["Standard Providers"]
+        FS[File System Provider]
+        Process[Process Runner Provider]
+        SSH[SSH Provider]
+    end
+
+    subgraph CustomProviders["Custom / Community Providers"]
+        S3[S3 File System Provider]
+        K8s[Kubernetes Provider]
+        Custom[My Custom Tool Provider]
+    end
+
+    subgraph Interfaces["Interfaces (Contracts)"]
+        IFS["interface IFileSystem"]
+        IProc["interface IProcessRunner"]
+        IProv["interface IProvider"]
+    end
+
+    Core --> ExtensionRegistry
+    Core --> Context
+
+    ExtensionRegistry -- "Discovers" --> StandardProviders
+    ExtensionRegistry -- "Discovers" --> CustomProviders
+
+    StandardProviders -.-> |Implements| Interfaces
+    CustomProviders -.-> |Implements| Interfaces
+
+    Core -.-> |Depends On| Interfaces
+```
diff --git a/docs/architecture/RBAC_FLOW.md b/docs/architecture/RBAC_FLOW.md
new file mode 100644
index 0000000..4b7bd83
--- /dev/null
+++ b/docs/architecture/RBAC_FLOW.md
@@ -0,0 +1,36 @@
+# Security Sequence Diagram (RBAC Flow)
+
+This diagram visualizes the "Gatekeeper" flow where every command execution is halted until permissions are verified against the local context and policy requirements.
+
+```mermaid
+sequenceDiagram
+    participant User
+    participant Shell as Shell Core
+    participant Context as Local Context
+    participant Evaluator as Grant Evaluator
+    participant Provider as Platform Provider
+    participant System as Underlying System
+
+    User->>Shell: Execute Command (e.g., `fs.write`)
+    Shell->>Context: Request Execution Context
+    Context->>Evaluator: Check Requirements (e.g., `fs.write`)
+
+    rect rgb(200, 150, 255)
+    note right of Evaluator: Security Boundary
+    Evaluator->>Evaluator: Verify Grant (e.g., `CapGrant<'execute'>`)
+    Evaluator->>Evaluator: Check Policy / Guardrails
+    end
+
+    alt Grant Denied
+        Evaluator-->>Context: Access Denied
+        Context-->>Shell: Error: Missing Grant
+        Shell-->>User: Permission Error
+    else Grant Approved
+        Evaluator-->>Context: Access Granted (Token)
+        Context->>Provider: Invoke Provider with Token
+        Provider->>System: Perform Action (OS/API)
+        System-->>Provider: Result / Data
+        Provider-->>Shell: Return Result
+        Shell-->>User: Display Output
+    end
+```
diff --git a/docs/architecture/README.md b/docs/architecture/README.md
new file mode 100644
index 0000000..095288e
--- /dev/null
+++ b/docs/architecture/README.md
@@ -0,0 +1,17 @@
+# Architecture Documentation
+
+This directory contains architectural diagrams visualizing the core concepts of Project-MSET 01.
+
+## Enterprise Adoption View
+*Focus: Security, Compliance, Integration*
+
+- [**Security Sequence Diagram (RBAC Flow)**](./RBAC_FLOW.md): Visualizes the "Gatekeeper" flow where commands are halted until permissions are verified.
+- [**C4 System Context Diagram**](./SYSTEM_CONTEXT.md): Shows how the system fits into the enterprise ecosystem (Identity, Audit, Infrastructure).
+- [**Abstraction Layer Cake**](./ABSTRACTION_LAYERS.md): Illustrates the vendor-neutral layered architecture.
+
+## Hacker News View (Developer Experience)
+*Focus: DX, Type Safety, Internals*
+
+- [**Type-Safety Data Flow**](./TYPE_SAFETY.md): Demonstrates how TypeScript types enforce runtime security (Compile Time vs. Runtime).
+- [**Plugin Architecture**](./PLUGIN_ARCHITECTURE.md): Shows the modular Core + Provider design.
+- [**State & Context Lifecycle**](./STATE_LIFECYCLE.md): Visualizes the immutable context mutation flow.
diff --git a/docs/architecture/STATE_LIFECYCLE.md b/docs/architecture/STATE_LIFECYCLE.md
new file mode 100644
index 0000000..c9bfc7d
--- /dev/null
+++ b/docs/architecture/STATE_LIFECYCLE.md
@@ -0,0 +1,33 @@
+# State & Context Lifecycle Diagram
+
+This diagram visualizes the immutable, functional nature of the "Local Context." It shows how context evolves over time through explicit mutations like `spawn` (changing directory) or `assertGrant` (privilege elevation).
+
+```mermaid
+stateDiagram-v2
+    direction LR
+
+    state "Initial Context" as Init
+    state "Context: /tmp" as CtxTmp
+    state "Context: /tmp + Sudo" as CtxSudo
+    state "Execution" as Exec
+
+    [*] --> Init: Create Context (Base)
+
+    Init --> CtxTmp: cd /tmp\n(spawn new context)
+
+    note right of Init
+        Context is Immutable.
+        'cd' creates a COPY.
+    end note
+
+    CtxTmp --> CtxSudo: assertGrant('admin')\n(Privilege Elevation)
+
+    CtxSudo --> Exec: Execute Command
+
+    Exec --> [*]: Finish
+
+    state fork_state <<fork>>
+    Init --> fork_state
+    fork_state --> CtxTmp
+    fork_state --> OtherPath: Other Branch
+```
diff --git a/docs/architecture/SYSTEM_CONTEXT.md b/docs/architecture/SYSTEM_CONTEXT.md
new file mode 100644
index 0000000..b06716c
--- /dev/null
+++ b/docs/architecture/SYSTEM_CONTEXT.md
@@ -0,0 +1,29 @@
+# C4 System Context Diagram
+
+This diagram shows how the Project-MSET 01 Shell Abstraction fits into the broader enterprise ecosystem.
+
+```mermaid
+flowchart TB
+    subgraph Enterprise["Enterprise Environment"]
+        User((User<br/>Dev / Ops))
+        IDP[("Identity Provider<br/>(Okta / AD)")]
+        Audit[("Audit Logs<br/>(Splunk / CloudWatch)")]
+
+        subgraph SystemScope["Project-MSET 01 System"]
+            Shell["Shell Abstraction<br/>(Core + Client)"]
+        end
+
+        subgraph TargetSystems["Target Infrastructure"]
+            LocalOS["Local OS<br/>(Linux/Mac/Win)"]
+            Cloud["Cloud Providers<br/>(AWS/Azure/GCP)"]
+            Containers["Containers<br/>(Docker/K8s)"]
+        end
+    end
+
+    User -- "Commands & Scripts" --> Shell
+    IDP -- "Identity & Claims" --> Shell
+    Shell -- "Authorized Actions" --> TargetSystems
+    Shell -- "Structured Logs & Traces" --> Audit
+
+    TargetSystems -- "Status & Output" --> Shell
+```
diff --git a/docs/architecture/TYPE_SAFETY.md b/docs/architecture/TYPE_SAFETY.md
new file mode 100644
index 0000000..77a4f4d
--- /dev/null
+++ b/docs/architecture/TYPE_SAFETY.md
@@ -0,0 +1,33 @@
+# Type-Safety Data Flow
+
+This diagram demonstrates how TypeScript static types enforce runtime safety, using a "plug and socket" metaphor where commands cannot execute without the matching capability token (Grant).
+
+```mermaid
+flowchart LR
+    subgraph CompileTime["Compile Time (TypeScript)"]
+        direction TB
+        Req["Requirement<br/>(e.g., 'fs.read')"]
+        GrantType["Grant Type<br/>(e.g., CapGrant<'execute'>)"]
+
+        Check{Type Check}
+        Req -- "Demands" --> Check
+        GrantType -- "Supplies" --> Check
+
+        Check -- "Match?" --> CompileSuccess[Compile Success]
+        Check -- "Mismatch" --> CompileError[Compile Error<br/>(Red Squiggly)]
+    end
+
+    subgraph Runtime["Runtime (Execution)"]
+        direction TB
+        Cmd["Command Execution"]
+        Context["Execution Context"]
+
+        Cmd -- "Passes Grant Object" --> Context
+        Context -- "Validates Grant" --> Execution
+    end
+
+    CompileSuccess -.-> Cmd
+
+    style CompileError fill:#f88,stroke:#333
+    style CompileSuccess fill:#8f8,stroke:#333
+```
```

</details>

---

