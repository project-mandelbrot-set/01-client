# Archaeology Review: provider-k3s-lxc-cluster

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `provider-k3s-lxc-cluster` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/provider-k3s-lxc-cluster-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: provider-k3s-lxc-cluster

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
5. **Focus on your domain**: Only analyze patterns relevant to `provider-k3s-lxc-cluster`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `provider-k3s-lxc-cluster`

```
9768930 chore(examples): add k3s diagnostic scripts
71ecd50 fix: use Ubuntu 22.04 for K3s LXC containers
b95c558 feat(community-scripts): add privileged container option for K3s
cce2a39 docs: add PoC-to-Enterprise secrets case study and enhance K3s provider
ed4a08b feat(provider-k3s-lxc-cluster): add K3s LXC cluster provider
b480d7e feat(k8s): Reconfigure K3s LXC resources (4 cores/28GB)
046e6e6 docs: Add session handoff for K3s Antigravity success
b214f53 docs: K3s Antigravity SUCCESS - mobile access via Tailscale
c3401b2 docs: complete K3s Phase 4 - Antigravity deployment via cross-host transfer
d724e53 docs: add Phase 3.4 - Project Titan historical context and K3s evolution path
e323d26 docs: update K3s case study Phase 3 - post-switch network investigation and P4 agent deployment
98c49ca feat(k3s): successful K3s deployment on Proxmox LXC - working config found
69208f0 docs(k3s): Phase 2.15 - Proxmox LXC cgroup namespace deep dive
296d262 feat(k3s): complete pipeline with host reboot and cgroup diagnostics
a48e122 docs(k3s): comprehensive cgroup v2 limitation research
b7662c6 feat(k3s): comprehensive LXC/cgroup debugging scripts
b2a36c7 feat(k3s): add SSH-based deployment scripts
0fd2882 feat(infra): add Terraform module for K3s-ready LXC containers
1794bba docs(case-study): add Phase 2.12 K3s deployment failure analysis
4f1aa85 docs(case-study): extend K3s journey with execScript and provider architecture discoveries
8b03e99 feat(case-study): K3s LXC creation script + community scripts research
41d46b1 docs(case-study): K3s research and provider analysis
```

---

## Commit Details

### Commit: `9768930`

**Message**: chore(examples): add k3s diagnostic scripts

```
Author: Shadow Runner
Date: Mon Jan 5 11:22:49 2026 -0700

chore(examples): add k3s diagnostic scripts

- check-k3s-cluster.ts: Cluster status, kubectl commands via pct
- verify-image-distribution.ts: Check image files across hosts
- test-rsync-transfer.ts: Test rsync nohup transfer pattern
- check-rsync-status.ts: Debug rsync process and logs

Discovered: P1→P2 direct SSH fails (Tailscale IP not routable),
requires HTTP transfer pattern for multi-hop image distribution


 examples/check-k3s-cluster.ts         |  78 ++++++++++++++++++++++++
 examples/check-rsync-status.ts        |  36 +++++++++++
 examples/test-rsync-transfer.ts       | 111 ++++++++++++++++++++++++++++++++++
 examples/verify-image-distribution.ts |  60 ++++++++++++++++++
 4 files changed, 285 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/check-k3s-cluster.ts b/examples/check-k3s-cluster.ts
new file mode 100644
index 0000000..2abba9f
--- /dev/null
+++ b/examples/check-k3s-cluster.ts
@@ -0,0 +1,78 @@
+/**
+ * Check K3s cluster status on Proxmox infrastructure
+ * Used to evaluate remaining friction after P0/P1 fixes
+ */
+import { mset } from '@mset/client';
+
+async function main() {
+    console.log('=== K3s Cluster Status Check ===\n');
+
+    const p1 = 'server-1.homelab.example';
+    const p2 = 'server-2.homelab.example';
+
+    // Check container 200 on P2
+    console.log('--- Container 200 Status ---');
+    try {
+        const containerStatus = await mset()
+            .vault()
+            .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('pct status 200 && pct config 200 | grep -E "hostname|memory|cores"');
+        console.log(containerStatus.stdout || containerStatus.stderr);
+        console.log('Exit:', containerStatus.exitCode);
+    } catch (e) {
+        console.error('Error checking container:', e);
+    }
+
+    // Check K3s with full path
+    console.log('\n--- K3s Full Path Check ---');
+    try {
+        const k3sCheck = await mset()
+            .vault()
+            .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .pct(200)
+            .exec('ls -la /usr/local/bin/k3s 2>/dev/null || ls -la /opt/bin/k3s 2>/dev/null || find / -name k3s -type f 2>/dev/null | head -3', { timeoutMs: 30000 });
+        console.log(k3sCheck.stdout || k3sCheck.stderr);
+        console.log('Exit:', k3sCheck.exitCode);
+    } catch (e) {
+        console.error('Error checking k3s binary:', e);
+    }
+
+    // Try k3s kubectl with full paths
+    console.log('\n--- K3s Kubectl Nodes ---');
+    try {
+        const nodesCheck = await mset()
+            .vault()
+            .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .pct(200)
+            .exec('/usr/local/bin/k3s kubectl get nodes -o wide 2>&1 || /opt/bin/k3s kubectl get nodes -o wide 2>&1', { timeoutMs: 30000 });
+        console.log(nodesCheck.stdout || nodesCheck.stderr);
+        console.log('Exit:', nodesCheck.exitCode);
+        if (nodesCheck.wasTimeout) console.log('⏱️ TIMED OUT');
+        if (nodesCheck.failureType) console.log('Failure type:', nodesCheck.failureType);
+    } catch (e) {
+        console.error('Error running kubectl:', e);
+    }
+
+    // Check pods
+    console.log('\n--- K3s Kubectl Pods ---');
+    try {
+        const podsCheck = await mset()
+            .vault()
+            .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .pct(200)
+            .exec('/usr/local/bin/k3s kubectl get pods -A 2>&1 | head -20', { timeoutMs: 30000 });
+        console.log(podsCheck.stdout || podsCheck.stderr);
+        console.log('Exit:', podsCheck.exitCode);
+    } catch (e) {
+        console.error('Error running kubectl:', e);
+    }
+
+    console.log('\n=== Check Complete ===');
+}
+
+main().catch(console.error);
+
diff --git a/examples/check-rsync-status.ts b/examples/check-rsync-status.ts
new file mode 100644
index 0000000..96606f8
--- /dev/null
+++ b/examples/check-rsync-status.ts
@@ -0,0 +1,36 @@
+/**
+ * Check rsync log and process status on P1
+ */
+import { mset } from '@mset/client';
+
+async function main() {
+    console.log('=== Checking rsync status ===\n');
+
+    const p1 = 'server-1.homelab.example';
+
+    // Check rsync.log
+    console.log('--- /tmp/rsync.log ---');
+    const log = await mset()
+        .vault()
+        .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('tail -30 /tmp/rsync.log 2>&1');
+    console.log(log.stdout);
+
+    // Check running processes
+    console.log('\n--- rsync process ---');
+    const ps = await mset()
+        .vault()
+        .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('ps aux | grep rsync | grep -v grep || echo "not running"');
+    console.log(ps.stdout);
+
+    // Check SSH connectivity P1 -> P2
+    console.log('\n--- P1 -> P2 SSH Test ---');
+    const ssh = await mset()
+        .vault()
+        .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('ssh -o StrictHostKeyChecking=no -o BatchMode=yes -o ConnectTimeout=5 root@100.107.151.32 "echo OK" 2>&1');
+    console.log(ssh.stdout || ssh.stderr);
+}
+
+main().catch(console.error);
diff --git a/examples/test-rsync-transfer.ts b/examples/test-rsync-transfer.ts
new file mode 100644
index 0000000..e547c0e
--- /dev/null
+++ b/examples/test-rsync-transfer.ts
@@ -0,0 +1,111 @@
+/**
+ * Test rsync transfer from P1 to P2 for image distribution
+ * Uses direct rsync command (same logic as transferViaRsync)
+ */
+import { mset } from '@mset/client';
+
+async function main() {
+    console.log('=== Testing rsync Image Transfer ===\n');
+
+    const p1 = 'server-1.homelab.example';
+    const p2 = 'server-2.homelab.example';
+
+    // Check source file
+    console.log('--- Checking source file on P1 ---');
+    const sourceCheck = await mset()
+        .vault()
+        .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('ls -lh /tmp/antigravity-export.tar');
+    console.log(sourceCheck.stdout);
+
+    // Get P2 IP address
+    console.log('\n--- Getting P2 IP ---');
+    const p2IpResult = await mset()
+        .vault()
+        .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec("hostname -I | awk '{print $1}'");
+    const p2Ip = p2IpResult.stdout?.trim();
+    console.log('P2 IP:', p2Ip);
+
+    if (!p2Ip) {
+        console.error('Could not get P2 IP!');
+        return;
+    }
+
+    // Start rsync in background with nohup pattern
+    console.log('\n--- Starting rsync transfer (nohup background) ---');
+    console.log('Using: rsync -avz --partial --progress ...');
+
+    const startTime = Date.now();
+
+    // Start rsync in background
+    const rsyncCmd = `nohup rsync -avz --partial --progress -e "ssh -o StrictHostKeyChecking=no -o BatchMode=yes" /tmp/antigravity-export.tar root@${p2Ip}:/tmp/antigravity-export.tar > /tmp/rsync.log 2>&1 &`;
+
+    await mset()
+        .vault()
+        .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(rsyncCmd);
+    console.log('rsync started in background');
+
+    // Poll for completion
+    console.log('\n--- Polling for transfer completion ---');
+    let lastSize = 0;
+    let stableCount = 0;
+
+    for (let i = 0; i < 120; i++) { // 120 * 5s = 10 min max
+        await new Promise(r => setTimeout(r, 5000));
+
+        const check = await mset()
+            .vault()
+            .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('stat -c %s /tmp/antigravity-export.tar 2>/dev/null || echo "0"');
+
+        const size = parseInt(check.stdout?.trim() || '0');
+        const sizeMB = (size / 1024 / 1024).toFixed(0);
+        console.log(`  [${i + 1}] Size on P2: ${sizeMB} MB`);
+
+        // Check for file size matching source (~3.4GB = 3,622,793,216 bytes)
+        if (size >= 3600000000) {
+            console.log('✅ Transfer complete!');
+            break;
+        }
+
+        // Stable size detection
+        if (size === lastSize && size > 0) {
+            stableCount++;
+            if (stableCount >= 3) {
+                console.log('Size stable for 15s, assuming complete');
+                break;
+            }
+        } else {
+            stableCount = 0;
+        }
+        lastSize = size;
+    }
+
+    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
+    console.log('Wall clock:', elapsed, 'seconds');
+
+    // Verify final state
+    console.log('\n--- Final Verification on P2 ---');
+    const p2Check = await mset()
+        .vault()
+        .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('ls -lh /tmp/antigravity-export.tar 2>&1');
+    console.log(p2Check.stdout);
+
+    // Check rsync log for errors
+    console.log('\n--- rsync log (tail) ---');
+    const logCheck = await mset()
+        .vault()
+        .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('tail -10 /tmp/rsync.log 2>&1');
+    console.log(logCheck.stdout);
+
+    console.log('\n=== Test Complete ===');
+}
+
+main().catch(console.error);
diff --git a/examples/verify-image-distribution.ts b/examples/verify-image-distribution.ts
new file mode 100644
index 0000000..ece4a84
--- /dev/null
+++ b/examples/verify-image-distribution.ts
@@ -0,0 +1,60 @@
+/**
+ * Verify image distribution across K3s cluster nodes
+ */
+import { mset } from '@mset/client';
+
+async function main() {
+    console.log('=== Image Distribution Verification ===\n');
+
+    const p1 = 'server-1.homelab.example';
+    const p2 = 'server-2.homelab.example';
+
+    // Check P1 for image file
+    console.log('--- P1: Check temp file ---');
+    const p1File = await mset()
+        .vault()
+        .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('ls -lah /tmp/antigravity-export.tar 2>&1 || echo "NOT_FOUND"');
+    console.log(p1File.stdout);
+
+    // Check P2 for image file  
+    console.log('\n--- P2: Check temp file ---');
+    const p2File = await mset()
+        .vault()
+        .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('ls -lah /tmp/antigravity-export.tar 2>&1 || echo "NOT_FOUND"');
+    console.log(p2File.stdout);
+
+    // Server node (CT 200 on P2) - check containerd images
+    console.log('\n--- Server (CT 200): containerd images ---');
+    const serverImages = await mset()
+        .vault()
+        .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .pct(200)
+        .exec('/usr/local/bin/k3s ctr images ls | grep -E "antigravity|DIGEST" | head -5');
+    console.log(serverImages.stdout || 'No antigravity images found');
+
+    // Check pod status
+    console.log('\n--- Pod Status ---');
+    const pods = await mset()
+        .vault()
+        .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .pct(200)
+        .exec('/usr/local/bin/k3s kubectl get pods -n antigravity -o wide');
+    console.log(pods.stdout || pods.stderr);
+
+    // Check rsync availability
+    console.log('\n--- rsync Availability on P1 ---');
+    const rsync = await mset()
+        .vault()
+        .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('which rsync && rsync --version | head -1');
+    console.log(rsync.stdout || 'rsync NOT FOUND');
+
+    console.log('\n=== Verification Complete ===');
+}
+
+main().catch(console.error);
```

</details>

---

### Commit: `71ecd50`

**Message**: fix: use Ubuntu 22.04 for K3s LXC containers

```
Author: Shadow Runner
Date: Sat Jan 3 20:57:14 2026 -0700

fix: use Ubuntu 22.04 for K3s LXC containers

- Alpine has cgroup v2 compatibility issues with K3s
- Ubuntu 22.04 has proper cgroup handling for nested containers
- Uses systemd instead of OpenRC for K3s service management
- Uses apt instead of apk for package installation
- Separate commands for each step ensure reliable SSH execution
- Runbook now completes successfully with 3 Ready nodes


 examples/check-cluster.ts                          | 59 ++++++++++++++
 examples/debug-k3s-deep.ts                         | 59 ++++++++++++++
 examples/debug-k3s.ts                              | 45 +++++++++++
 examples/fix-k3s-boot.ts                           | 66 +++++++++++++++
 examples/force-kmsg-fix.ts                         | 71 ++++++++++++++++
 examples/test-kubeconfig.ts                        | 42 ++++++++++
 examples/test-kubectl.ts                           | 49 +++++++++++
 .../runbooks/zero-to-one/src/phases/phase3-k3s.ts  | 94 +++++++++++++---------
 8 files changed, 445 insertions(+), 40 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/check-cluster.ts b/examples/check-cluster.ts
new file mode 100644
index 0000000..ca515f6
--- /dev/null
+++ b/examples/check-cluster.ts
@@ -0,0 +1,59 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check K3s cluster status
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function check() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('=== Cluster Nodes ===');
+    const nodes = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- kubectl get nodes 2>/dev/null || echo "kubectl not available"');
+    console.log(nodes.stdout);
+
+    console.log('\n=== Namespaces ===');
+    const ns = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- kubectl get ns 2>/dev/null');
+    console.log(ns.stdout);
+
+    console.log('\n=== Sealed Secrets Controller ===');
+    const ss = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- kubectl get pods -n kube-system -l name=sealed-secrets-controller 2>/dev/null');
+    console.log(ss.stdout || 'No pods found');
+
+    console.log('\n=== Tailscale Namespace ===');
+    const ts = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- kubectl get all -n tailscale 2>/dev/null');
+    console.log(ts.stdout || 'No resources');
+
+    console.log('\n=== Antigravity Namespace ===');
+    const ag = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- kubectl get all -n antigravity 2>/dev/null');
+    console.log(ag.stdout || 'No resources');
+
+    console.log('\n=== All Running Pods ===');
+    const pods = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- kubectl get pods -A 2>/dev/null');
+    console.log(pods.stdout);
+}
+
+check().catch(console.error);
diff --git a/examples/debug-k3s-deep.ts b/examples/debug-k3s-deep.ts
new file mode 100644
index 0000000..630eb25
--- /dev/null
+++ b/examples/debug-k3s-deep.ts
@@ -0,0 +1,59 @@
+#!/usr/bin/env npx tsx
+/**
+ * Deep debug K3s API server
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function debug() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('=== Deep K3s Debug ===\n');
+
+    // Check if API server is listening
+    console.log('1. Checking port 6443...');
+    const port = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- sh -c "ss -tlnp | grep 6443 || netstat -tlnp | grep 6443 || echo No listener on 6443"');
+    console.log(port.stdout);
+
+    // Check k3s process
+    console.log('2. K3s processes...');
+    const ps = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- ps aux | grep k3s | head -5');
+    console.log(ps.stdout);
+
+    // Check recent K3s log errors
+    console.log('3. K3s error logs...');
+    const errors = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- sh -c "cat /var/log/k3s.log | grep -i error | tail -10 || echo No errors"');
+    console.log(errors.stdout);
+
+    // Test curl to API
+    console.log('4. Testing API with curl...');
+    const curl = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- sh -c "curl -k https://127.0.0.1:6443/healthz 2>&1 || echo curl failed"');
+    console.log(curl.stdout);
+
+    // Check containerd
+    console.log('5. Containerd status...');
+    const containerd = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- sh -c "ls -la /run/k3s/containerd/ 2>/dev/null | head -5 || echo containerd not running"');
+    console.log(containerd.stdout);
+}
+
+debug().catch(console.error);
diff --git a/examples/debug-k3s.ts b/examples/debug-k3s.ts
new file mode 100644
index 0000000..8120a0d
--- /dev/null
+++ b/examples/debug-k3s.ts
@@ -0,0 +1,45 @@
+#!/usr/bin/env npx tsx
+/**
+ * Debug K3s service and kubectl on CT 200
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function debug() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('=== CT 200 Status ===');
+    const status = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct status 200');
+    console.log(status.stdout);
+
+    console.log('\n=== K3s Service Status ===');
+    const service = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- rc-status 2>/dev/null; pct exec 200 -- service k3s status 2>/dev/null || echo "K3s service not found"');
+    console.log(service.stdout);
+
+    console.log('\n=== kubectl binary ===');
+    const kubectl = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- which kubectl 2>/dev/null; pct exec 200 -- ls -la /usr/local/bin/kubectl 2>/dev/null || echo "kubectl not found"');
+    console.log(kubectl.stdout);
+
+    console.log('\n=== K3s logs (last 20 lines) ===');
+    const logs = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- tail -20 /var/log/k3s.log 2>/dev/null || echo "No K3s log found"');
+    console.log(logs.stdout);
+}
+
+debug().catch(console.error);
diff --git a/examples/fix-k3s-boot.ts b/examples/fix-k3s-boot.ts
new file mode 100644
index 0000000..24ef611
--- /dev/null
+++ b/examples/fix-k3s-boot.ts
@@ -0,0 +1,66 @@
+#!/usr/bin/env npx tsx
+/**
+ * Fix K3s boot requirements on all nodes
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function fix() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const p3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const p4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    const nodes = [
+        { host: p2, vmid: 200, name: 'k3s-server-1' },
+        { host: p3, vmid: 201, name: 'k3s-agent-1' },
+        { host: p4, vmid: 202, name: 'k3s-agent-2' },
+    ];
+
+    for (const node of nodes) {
+        console.log(`\n=== Fixing ${node.name} (CT ${node.vmid}) ===`);
+
+        // Apply boot requirements
+        const fix = await mset({ projectRoot }).vault()
+            .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(node.host!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${node.vmid} -- sh -c '
+# Create /dev/kmsg symlink
+if [ ! -e /dev/kmsg ]; then
+    ln -s /dev/console /dev/kmsg
+    echo "Created /dev/kmsg"
+fi
+
+# Enable mount propagation
+mount --make-rshared / 2>/dev/null || true
+echo "Mount propagation enabled"
+
+# Restart K3s service
+if [ -f /etc/init.d/k3s ]; then
+    service k3s restart
+    echo "K3s server restarted"
+elif [ -f /etc/init.d/k3s-agent ]; then
+    service k3s-agent restart
+    echo "K3s agent restarted"
+fi
+'`);
+        console.log(fix.stdout);
+    }
+
+    // Wait and check
+    console.log('\n=== Waiting for K3s to stabilize... ===');
+    await new Promise(r => setTimeout(r, 15000));
+
+    console.log('\n=== Cluster Status ===');
+    const status = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- kubectl get nodes 2>/dev/null || echo "Still starting..."');
+    console.log(status.stdout);
+}
+
+fix().catch(console.error);
diff --git a/examples/force-kmsg-fix.ts b/examples/force-kmsg-fix.ts
new file mode 100644
index 0000000..b93f443
--- /dev/null
+++ b/examples/force-kmsg-fix.ts
@@ -0,0 +1,71 @@
+#!/usr/bin/env npx tsx
+/**
+ * Force create /dev/kmsg and verify K3s
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function fix() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('=== Force /dev/kmsg fix on CT 200 ===\n');
+
+    // Check current /dev/kmsg state
+    console.log('1. Current /dev/kmsg state...');
+    const check1 = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- ls -la /dev/kmsg 2>&1 || echo "does not exist"');
+    console.log(check1.stdout);
+
+    // Force create it
+    console.log('2. Force creating /dev/kmsg...');
+    const create = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- sh -c "rm -f /dev/kmsg; ln -s /dev/console /dev/kmsg; ls -la /dev/kmsg"');
+    console.log(create.stdout);
+
+    // Apply mount propagation
+    console.log('3. Enabling mount propagation...');
+    const mount = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- mount --make-rshared / 2>&1');
+    console.log(mount.stdout || 'Done');
+
+    // Restart K3s service
+    console.log('4. Restarting K3s...');
+    const restart = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- service k3s restart 2>&1');
+    console.log(restart.stdout || 'Restarted');
+
+    // Wait
+    console.log('5. Waiting 20 seconds...');
+    await new Promise(r => setTimeout(r, 20000));
+
+    // Check if API is up
+    console.log('6. Checking API...');
+    const api = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- sh -c "curl -k https://127.0.0.1:6443/healthz 2>&1"');
+    console.log(api.stdout);
+
+    // Check kubectl
+    console.log('7. Testing kubectl...');
+    const kubectl = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- sh -c "KUBECONFIG=/etc/rancher/k3s/k3s.yaml /usr/local/bin/kubectl get nodes 2>&1"');
+    console.log(kubectl.stdout);
+}
+
+fix().catch(console.error);
diff --git a/examples/test-kubeconfig.ts b/examples/test-kubeconfig.ts
new file mode 100644
index 0000000..86bac8d
--- /dev/null
+++ b/examples/test-kubeconfig.ts
@@ -0,0 +1,42 @@
+#!/usr/bin/env npx tsx
+/**
+ * Test kubectl with explicit KUBECONFIG
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function test() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('=== Testing kubectl with KUBECONFIG ===\n');
+
+    // Test with explicit KUBECONFIG
+    const kubectl = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- sh -c "KUBECONFIG=/etc/rancher/k3s/k3s.yaml /usr/local/bin/kubectl get nodes 2>&1"');
+    console.log('kubectl get nodes (with KUBECONFIG):');
+    console.log(kubectl.stdout);
+    console.log('exitCode:', kubectl.exitCode);
+
+    // Check if kubeconfig exists
+    const config = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- ls -la /etc/rancher/k3s/k3s.yaml 2>&1');
+    console.log('\nkubeconfig file:', config.stdout);
+
+    // Check k3s service
+    const service = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- service k3s status 2>&1');
+    console.log('\nK3s service status:', service.stdout);
+}
+
+test().catch(console.error);
diff --git a/examples/test-kubectl.ts b/examples/test-kubectl.ts
new file mode 100644
index 0000000..985e63e
--- /dev/null
+++ b/examples/test-kubectl.ts
@@ -0,0 +1,49 @@
+#!/usr/bin/env npx tsx
+/**
+ * Direct kubectl test on CT 200
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function test() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('=== Direct kubectl test ===');
+
+    // Test 1: Check PATH
+    const path1 = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- sh -c "echo PATH=$PATH"');
+    console.log('PATH:', path1.stdout);
+
+    // Test 2: Find kubectl
+    const which = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- which kubectl 2>&1 || echo "not in PATH"');
+    console.log('which kubectl:', which.stdout);
+
+    // Test 3: Use full path
+    const kubectl = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- /usr/local/bin/kubectl get nodes 2>&1');
+    console.log('kubectl get nodes (full path):', kubectl.stdout);
+    console.log('stderr:', kubectl.stderr);
+    console.log('exitCode:', kubectl.exitCode);
+
+    // Test 4: K3s kubectl
+    const k3s = await mset({ projectRoot }).vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- k3s kubectl get nodes 2>&1');
+    console.log('k3s kubectl get nodes:', k3s.stdout);
+}
+
+test().catch(console.error);
diff --git a/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts b/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
index 64519d8..5827630 100644
--- a/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
+++ b/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
@@ -1,14 +1,12 @@
 /**
  * Phase 3: K3s Cluster Deployment
  *
- * Creates K3s LXC containers and installs K3s server + agents.
+ * CRITICAL: Uses Ubuntu 22.04, NOT Alpine. Alpine has cgroup v2 compatibility issues.
+ * Uses separate commands for each step to ensure reliable execution through SSH chains.
  */
 
 import type { ExecutionContext } from '../runner.js';
-import {
-    generateBootScript,
-    generateLxcConfig,
-} from '@mset/provider-k3s-lxc-cluster';
+import { generateLxcConfig } from '@mset/provider-k3s-lxc-cluster';
 
 export async function phase3K3s(ctx: ExecutionContext): Promise<void> {
     const proxmox1 = (await ctx.vault.resolve('PROXMOX_HOST_1'))?.value;
@@ -31,29 +29,24 @@ export async function phase3K3s(ctx: ExecutionContext): Promise<void> {
     // Create K3s LXC containers
     for (const node of k3sNodes) {
         if (!node.host) continue;
-
         ctx.log(`  Creating ${node.hostname} (CT ${node.vmid})...`);
 
-        const nodeHosts = node.host === proxmox2
-            ? [proxmox1, proxmox2]
-            : [proxmox1, node.host];
+        const nodeHosts = node.host === proxmox2 ? [proxmox1, proxmox2] : [proxmox1, node.host];
 
-        // Destroy if exists, then create fresh
         await ctx.exec(nodeHosts, `pct stop ${node.vmid} 2>/dev/null || true`);
         await ctx.exec(nodeHosts, `pct destroy ${node.vmid} --force 2>/dev/null || true`);
 
-        // Ensure Alpine template exists - download if missing
-        await ctx.exec(nodeHosts, `pveam list local | grep -q alpine || pveam download local alpine-3.21-default_20241217_amd64.tar.xz || pveam download local alpine-3.20-default_20240908_amd64.tar.xz`);
+        // Download Ubuntu 22.04 template if not present (K3s works best on Ubuntu 22.04)
+        await ctx.exec(nodeHosts, `pveam list local | grep -q ubuntu-22.04 || pveam download local ubuntu-22.04-standard_22.04-1_amd64.tar.zst`);
 
-        // Find available Alpine template
-        const templateResult = await ctx.exec(nodeHosts, `pveam list local | grep alpine | head -1 | awk '{print $1}'`);
-        const template = templateResult.stdout.trim() || 'local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz';
+        const templateResult = await ctx.exec(nodeHosts, `pveam list local | grep ubuntu-22.04 | head -1 | awk '{print $1}'`);
+        const template = templateResult.stdout.trim() || 'local:vztmpl/ubuntu-22.04-standard_22.04-1_amd64.tar.zst';
         ctx.log(`    Using template: ${template}`);
 
-        // Create container with K3s-compatible settings
+        // Create PRIVILEGED container (required for K3s)
         await ctx.exec(nodeHosts, `pct create ${node.vmid} ${template} --hostname ${node.hostname} --cores 4 --memory 6144 --rootfs local-lvm:20 --net0 name=eth0,bridge=vmbr0,ip=dhcp --nameserver 8.8.8.8 --features nesting=1,fuse=1,mknod=1,keyctl=1 --unprivileged 0`);
 
-        // Apply LXC config for K3s before starting
+        // Apply LXC config BEFORE starting
         const lxcConfig = generateLxcConfig();
         await ctx.exec(nodeHosts, `cat >> /etc/pve/lxc/${node.vmid}.conf << 'LXCEOF'
 ${lxcConfig}
@@ -61,51 +54,72 @@ LXCEOF`);
 
         // Start container
         await ctx.exec(nodeHosts, `pct start ${node.vmid}`);
-        await ctx.exec(nodeHosts, `sleep 5`);
-
-        // Apply boot script inside container
-        const bootScript = generateBootScript();
```

</details>

---

### Commit: `b95c558`

**Message**: feat(community-scripts): add privileged container option for K3s

```
Author: Shadow Runner
Date: Sat Jan 3 17:58:25 2026 -0700

feat(community-scripts): add privileged container option for K3s

- Added `privileged` option to DockerLxcOptions (default: false)
- Updated CONTAINER TYPE whiptail matcher to respond '0' when privileged
- Required for K3s deployment and Docker-in-Docker scenarios

Also includes:
- Zero to One Homelab case study documenting full 0→1 bootstrap journey
- Utility scripts for migration planning and storage investigation


 examples/check-migration.ts                        |  68 ++++
 examples/check-p1-containers.ts                    |  32 ++
 examples/check-p1-docker.ts                        |  54 +++
 examples/delete-ct9608.ts                          |  45 +++
 examples/investigate-storage.ts                    |  73 ++++
 .../contrib/docs/case-study-zero-to-one-homelab.md | 401 +++++++++++++++++++++
 .../src/prompt-matchers.ts                         |   3 +-
 .../provider-community-scripts/src/types.ts        |   8 +
 8 files changed, 683 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/check-migration.ts b/examples/check-migration.ts
new file mode 100644
index 0000000..dadb5b8
--- /dev/null
+++ b/examples/check-migration.ts
@@ -0,0 +1,68 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check Proxmox 1 resources for migration planning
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
+    const vault = new VaultSecretProvider({ projectRoot });
+    const proxmox1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runOnP1 = async (cmd: string) => {
+        return mset({ projectRoot })
+            .vault()
+            .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    const runOnP2 = async (cmd: string) => {
+        return mset({ projectRoot })
+            .vault()
+            .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Migration Planning: P2 → P1                                          ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    // Proxmox 1 containers
+    console.log('=== Proxmox 1: Current Containers ===');
+    const p1Containers = await runOnP1('pct list');
+    console.log(p1Containers.stdout || 'No containers\n');
+
+    // Proxmox 1 storage
+    console.log('\n=== Proxmox 1: Storage Status ===');
+    const p1Storage = await runOnP1('pvesm status');
+    console.log(p1Storage.stdout);
+
+    // Proxmox 1 resources
+    console.log('\n=== Proxmox 1: Available Resources ===');
+    const p1Resources = await runOnP1('echo "Memory:" && free -h | grep -E "Mem|total" && echo && echo "Disk (local-lvm):" && lvs --units g 2>/dev/null | head -5 && echo && echo "CPUs:" && nproc');
+    console.log(p1Resources.stdout);
+
+    // CT 101 details
+    console.log('\n=== CT 101 (titan-alpine-test) Details ===');
+    const ct101 = await runOnP2('pct config 101');
+    console.log(ct101.stdout);
+
+    // CT 105 details
+    console.log('\n=== CT 105 (proxmox-docker.lan) Details ===');
+    const ct105 = await runOnP2('pct config 105');
+    console.log(ct105.stdout);
+
+    // CT 105 disk usage
+    console.log('\n=== CT 105 Disk Usage (running container) ===');
+    const ct105Disk = await runOnP2('pct exec 105 -- df -h / 2>/dev/null || echo "Could not query disk"');
+    console.log(ct105Disk.stdout);
+}
+
+main().catch(console.error);
diff --git a/examples/check-p1-containers.ts b/examples/check-p1-containers.ts
new file mode 100644
index 0000000..67b3c52
--- /dev/null
+++ b/examples/check-p1-containers.ts
@@ -0,0 +1,32 @@
+#!/usr/bin/env npx tsx
+/**
+ * Get P1 CT 100 Docker containers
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
+    const vault = new VaultSecretProvider({ projectRoot });
+    const proxmox1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+
+    console.log('=== P1 CT 100: Running Containers ===');
+    const running = await mset({ projectRoot })
+        .vault()
+        .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 100 -- docker ps --format "table {{.Names}}\\t{{.Image}}\\t{{.Status}}"');
+    console.log(running.stdout);
+
+    console.log('\n=== P1 CT 100: All Containers (including stopped) ===');
+    const all = await mset({ projectRoot })
+        .vault()
+        .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 100 -- docker ps -a --format "table {{.Names}}\\t{{.Status}}"');
+    console.log(all.stdout);
+}
+
+main().catch(console.error);
diff --git a/examples/check-p1-docker.ts b/examples/check-p1-docker.ts
new file mode 100644
index 0000000..72af9bd
--- /dev/null
+++ b/examples/check-p1-docker.ts
@@ -0,0 +1,54 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check Docker workloads on P1 CT 100 (the main Docker host)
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
+    const vault = new VaultSecretProvider({ projectRoot });
+    const proxmox1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+
+    const runOnP1 = async (cmd: string) => {
+        return mset({ projectRoot })
+            .vault()
+            .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   P1 CT 100 Docker Workloads (the 128GB container)                     ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    // Docker containers
+    console.log('=== Docker Containers ===');
+    const containers = await runOnP1('pct exec 100 -- docker ps -a --format "table {{.Names}}\\t{{.Image}}\\t{{.Status}}\\t{{.Size}}"');
+    console.log(containers.stdout || containers.stderr || 'No output');
+
+    // Docker disk usage
+    console.log('\n=== Docker System Disk Usage ===');
+    const diskUsage = await runOnP1('pct exec 100 -- docker system df');
+    console.log(diskUsage.stdout || diskUsage.stderr || 'No output');
+
+    // Docker images
+    console.log('\n=== Docker Images ===');
+    const images = await runOnP1('pct exec 100 -- docker images --format "table {{.Repository}}\\t{{.Tag}}\\t{{.Size}}"');
+    console.log(images.stdout || images.stderr || 'No output');
+
+    // Large directories
+    console.log('\n=== /var/lib/docker Breakdown ===');
+    const dirs = await runOnP1('pct exec 100 -- du -sh /var/lib/docker/* 2>/dev/null | sort -hr');
+    console.log(dirs.stdout || dirs.stderr || 'No output');
+
+    // Container rootfs
+    console.log('\n=== Container Disk Usage ===');
+    const rootfs = await runOnP1('pct exec 100 -- df -h /');
+    console.log(rootfs.stdout || rootfs.stderr || 'No output');
+}
+
+main().catch(console.error);
diff --git a/examples/delete-ct9608.ts b/examples/delete-ct9608.ts
new file mode 100644
index 0000000..973d8cd
--- /dev/null
+++ b/examples/delete-ct9608.ts
@@ -0,0 +1,45 @@
+#!/usr/bin/env npx tsx
+/**
+ * Investigate and delete CT 9608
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
+    const vault = new VaultSecretProvider({ projectRoot });
+    const proxmox1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+
+    const run = async (cmd: string) => {
+        return mset({ projectRoot })
+            .vault()
+            .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    console.log('=== CT 9608 Status ===');
+    const status = await run('pct status 9608 2>&1');
+    console.log(status.stdout);
+
+    console.log('\n=== CT 9608 Config ===');
+    const config = await run('pct config 9608 2>&1');
+    console.log(config.stdout);
+
+    console.log('\n=== Attempting unlock first ===');
+    const unlock = await run('pct unlock 9608 2>&1 && echo "Unlocked" || echo "Unlock failed or not needed"');
+    console.log(unlock.stdout);
+
+    console.log('\n=== Now destroying ===');
+    const destroy = await run('pct destroy 9608 --purge 2>&1');
+    console.log(destroy.stdout || 'No output from destroy command');
+
+    console.log('\n=== Final Container List ===');
+    const list = await run('pct list');
+    console.log(list.stdout);
+}
+
+main().catch(console.error);
diff --git a/examples/investigate-storage.ts b/examples/investigate-storage.ts
new file mode 100644
index 0000000..ff3da53
--- /dev/null
+++ b/examples/investigate-storage.ts
@@ -0,0 +1,73 @@
+#!/usr/bin/env npx tsx
+/**
+ * Investigate storage and Docker workloads for migration planning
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
+    const vault = new VaultSecretProvider({ projectRoot });
+    const proxmox1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runOnP1 = async (cmd: string) => {
+        return mset({ projectRoot })
+            .vault()
+            .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    const runOnP2 = async (cmd: string) => {
+        return mset({ projectRoot })
+            .vault()
+            .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Storage & Docker Investigation                                       ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    // Check if vm-100-disk-0 is attached to CT 100
+    console.log('=== P1: Is vm-100-disk-0 attached to CT 100? ===');
+    const ct100Config = await runOnP1('pct config 100 2>/dev/null || echo "Container 100 not found"');
+    console.log(ct100Config.stdout);
+
+    // Check locked container 9608
+    console.log('\n=== P1: CT 9608 (locked) Details ===');
+    const ct9608 = await runOnP1('pct config 9608 2>/dev/null || echo "Container 9608 not found"');
+    console.log(ct9608.stdout);
+
+    // List all LVM volumes on P1
+    console.log('\n=== P1: All LVM Volumes ===');
+    const lvs = await runOnP1('lvs -o lv_name,lv_size,data_percent pve 2>/dev/null | head -20');
+    console.log(lvs.stdout);
+
+    // P2 CT 105 Docker containers
+    console.log('\n=== P2 CT 105: Docker Containers ===');
+    const docker = await runOnP2('pct exec 105 -- docker ps -a --format "table {{.Names}}\\t{{.Image}}\\t{{.Status}}\\t{{.Size}}" 2>/dev/null || echo "Docker not accessible"');
+    console.log(docker.stdout);
+
+    // P2 CT 105 Docker images
+    console.log('\n=== P2 CT 105: Docker Images ===');
+    const images = await runOnP2('pct exec 105 -- docker images --format "table {{.Repository}}\\t{{.Tag}}\\t{{.Size}}" 2>/dev/null || echo "Docker not accessible"');
+    console.log(images.stdout);
+
+    // P2 CT 105 Docker volumes
+    console.log('\n=== P2 CT 105: Docker Volumes (space usage) ===');
+    const volumes = await runOnP2('pct exec 105 -- docker system df 2>/dev/null || echo "Docker not accessible"');
+    console.log(volumes.stdout);
+
+    // P2 CT 105 What's in /var/lib/docker
+    console.log('\n=== P2 CT 105: /var/lib/docker breakdown ===');
+    const dockerDir = await runOnP2('pct exec 105 -- du -sh /var/lib/docker/* 2>/dev/null | sort -hr | head -10');
+    console.log(dockerDir.stdout);
+}
+
+main().catch(console.error);
diff --git a/packages/contrib/contrib/docs/case-study-zero-to-one-homelab.md b/packages/contrib/contrib/docs/case-study-zero-to-one-homelab.md
new file mode 100644
index 0000000..aba5d5d
--- /dev/null
+++ b/packages/contrib/contrib/docs/case-study-zero-to-one-homelab.md
@@ -0,0 +1,401 @@
+# Zero to One: Homelab Bootstrap Journey
+
+> **A case study demonstrating how the 01 client enables going from bare Proxmox hosts to a fully operational K3s cluster using only industry-standard tools**
+
+---
+
+## Table of Contents
+
+1. [The Vision](#the-vision)
+2. [Architecture Overview](#architecture-overview)
+3. [Phase 0: The Nuke](#phase-0-the-nuke)
+4. [Phase 1: Bootstrap Docker LXC](#phase-1-bootstrap-docker-lxc)
+5. [Phase 2: Deploy Infrastructure Tools](#phase-2-deploy-infrastructure-tools)
+6. [Phase 3: Provision K3s Cluster](#phase-3-provision-k3s-cluster)
+7. [Phase 4: Deploy Workloads](#phase-4-deploy-workloads)
+8. [Phase 5: Teardown Bootstrap](#phase-5-teardown-bootstrap)
+9. [Gap Analysis](#gap-analysis)
+10. [Implementation Plan](#implementation-plan)
+
+---
+
+## The Vision
+
+**Starting Point**: Bare Proxmox hosts with nothing but SSH access
+**Ending Point**: Fully operational K3s cluster with Tailscale ingress and workloads
+**Only Tool Required**: The 01 client
+
+This case study demonstrates the 01 client's value proposition: **a single tool that orchestrates your entire infrastructure from zero**.
+
+---
+
+## Architecture Overview
+
+```
+┌─────────────────────────────────────────────────────────────────────────────┐
+│  WHAT WE HAVE                                                                │
+│                                                                              │
+│  ┌─────────────┐      ┌─────────────┐ ┌─────────────┐ ┌─────────────┐       │
+│  │ Antigravity │ SSH  │ Proxmox 2   │ │ Proxmox 3   │ │ Proxmox 4   │       │
+│  │ (on P1)     │─────►│ (empty)     │ │ (empty)     │ │ (empty)     │       │
+│  │             │      │             │ │             │ │             │       │
+│  │ ┌─────────┐ │      │  No LXCs    │ │  No LXCs    │ │  No LXCs    │       │
+│  │ │01 Client│ │      │  No Docker  │ │  No Docker  │ │  No Docker  │       │
+│  │ └─────────┘ │      │  No TF      │ │  No TF      │ │  No TF      │       │
+│  └─────────────┘      └─────────────┘ └─────────────┘ └─────────────┘       │
+│                                                                              │
+│  Jump Box (P1)        Target Hosts (P2, P3, P4) - BARE after nuke           │
+└─────────────────────────────────────────────────────────────────────────────┘
+
+                                    │
+                                    ▼
+
+┌─────────────────────────────────────────────────────────────────────────────┐
+│  BOOTSTRAP PHASE (Temporary)                                                 │
+│                                                                              │
+│  ┌─────────────────────────────────────────────────────────────────────┐    │
+│  │  Proxmox 2                                                           │    │
+│  │  ┌───────────────────┐                                              │    │
+│  │  │ CT 100: Alpine    │  ◄── Created by 01 client via community     │    │
+│  │  │ Docker LXC        │      scripts (pct + whiptail shim)          │    │
+│  │  │                   │                                              │    │
+│  │  │ ┌───────────────┐ │                                              │    │
+│  │  │ │ Terraform     │ │  ◄── Deployed via docker-compose            │    │
+│  │  │ │ Ansible       │ │      by 01 client                           │    │
+│  │  │ │ kubectl       │ │                                              │    │
+│  │  │ └───────────────┘ │                                              │    │
+│  │  └───────────────────┘                                              │    │
+│  └─────────────────────────────────────────────────────────────────────┘    │
+└─────────────────────────────────────────────────────────────────────────────┘
+
+                                    │
+                                    ▼
+
+┌─────────────────────────────────────────────────────────────────────────────┐
+│  FINAL STATE                                                                 │
+│                                                                              │
+│  ┌───────────────┐ ┌───────────────┐ ┌───────────────┐                      │
+│  │ P2: CT 200    │ │ P3: CT 201    │ │ P4: CT 202    │                      │
+│  │ k3s-server-1  │ │ k3s-agent-1   │ │ k3s-agent-2   │                      │
+│  │               │ │               │ │               │                      │
+│  │ • K3s control │ │ • K3s agent   │ │ • K3s agent   │                      │
+│  │ • Tailscale   │ │ • Workloads   │ │ • Workloads   │                      │
+│  │ • Sealed Sec  │ │               │ │               │                      │
+│  └───────────────┘ └───────────────┘ └───────────────┘                      │
+│                                                                              │
+│  CT 100 (bootstrap) → DESTROYED after K3s is operational                    │
+└─────────────────────────────────────────────────────────────────────────────┘
+```
+
+---
+
+## The Dependency Chain
+
+```
+SSH Access to Proxmox Hosts
+         │
+         ▼
+01 Client (community-scripts provider)
+         │
+         ▼
+Alpine Docker LXC (CT 100)
+         │
+         ▼
+Docker ────► Terraform Container
+    │
+    └─────► Ansible Container (optional)
+    │
+    └─────► kubectl Container
+         │
+         ▼
+K3s Cluster (CT 200, 201, 202)
+         │
+         ├─► Tailscale Operator (Helm)
+         ├─► Sealed Secrets Controller
+         └─► Workloads (Antigravity, etc.)
+```
+
+---
+
+## Phase 0: The Nuke
+
+### What Gets Destroyed
+
+| Host | Container | Purpose |
+|------|-----------|---------|
+| P2 | CT 200 | k3s-server-1 |
+| P3 | CT 201 | k3s-agent-1 |
+| P4 | CT 202 | k3s-agent-2 |
+
+### What Remains
+
+- SSH access to P2, P3, P4 via jump box (P1)
+- 01 client running in Antigravity container on P1
+- secrets.enc.json with all credentials
+
+### The Command
+
+```typescript
+// From 01 client
+await mset()
+    .vault()
+    .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .exec('pct stop 200; pct destroy 200; pct stop 105; pct destroy 105; pct stop 101; pct destroy 101');
+
+// Repeat for P3, P4
+```
+
+---
+
+## Phase 1: Bootstrap Docker LXC
+
+### Objective
+
+Deploy an Alpine Docker LXC using the community-scripts provider. This gives us Docker, which unlocks Terraform/Ansible.
+
+### The 01 Client Approach
+
+```typescript
+import { mset } from '@mset/client';
+import { CommunityScriptsProvider } from '@mset/provider-community-scripts';
+
+// Connect to Proxmox 2
+const chain = mset()
+    .vault()
+    .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' });
+
+// Use community-scripts provider
+const cs = chain.use(CommunityScriptsProvider);
+
+await cs.deploy('alpine-docker', {
+    vmid: 100,
+    hostname: 'bootstrap',
+    cores: 4,
+    memory: 6144,
+    disk: '20G',
+    privileged: true,
+    features: ['nesting', 'fuse', 'keyctl'],
+});
+```
+
+### Gap: Whiptail Shim
+
+Community scripts use `whiptail` for interactive dialogs. The 01 client has a shim that provides non-interactive responses.
+
+**Status**: 🔍 Need to verify shim is working
+
+---
+
+## Phase 2: Deploy Infrastructure Tools
+
```

</details>

---

### Commit: `cce2a39`

**Message**: docs: add PoC-to-Enterprise secrets case study and enhance K3s provider

```
Author: Shadow Runner
Date: Sat Jan 3 16:45:36 2026 -0700

docs: add PoC-to-Enterprise secrets case study and enhance K3s provider

Case Study:
- Added case-study-poc-to-enterprise-secrets.md documenting evolution from
  Gist Drop (Tier 1) to Sealed Secrets (Tier 2) to ESO (Tier 3)
- Complete nuke-and-pave checklist with all learnings from K3s homelab

K3s LXC Provider Enhancements:
- Updated defaults: 4 cores, 6GB+ memory, 20GB disk (from case study)
- Added generateBootScript() for /dev/kmsg + mount --make-rshared /
- Added generateLxcConfig() for K3s-compatible LXC configuration
- Exported new utilities for advanced usage


 examples/k8s-apply-sealed-secret.ts                |  62 ++--
 examples/k8s-diagnose-server.ts                    |  58 ++++
 examples/k8s-fix-kmsg.ts                           |  63 ++++
 examples/k8s-fix-netfilter.ts                      |  55 +++
 examples/k8s-get-logs.ts                           |  44 +++
 examples/k8s-restart-service.ts                    |  47 +++
 .../docs/case-study-poc-to-enterprise-secrets.md   | 377 +++++++++++++++++++++
 .../provider-k3s-lxc-cluster/src/index.ts          |   2 +
 .../provider-k3s-lxc-cluster/src/types.ts          |   6 +-
 .../provider-k3s-lxc-cluster/src/utils.ts          |  57 ++++
 10 files changed, 730 insertions(+), 41 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k8s-apply-sealed-secret.ts b/examples/k8s-apply-sealed-secret.ts
index bdd6260..0de938a 100644
--- a/examples/k8s-apply-sealed-secret.ts
+++ b/examples/k8s-apply-sealed-secret.ts
@@ -1,8 +1,6 @@
 #!/usr/bin/env npx tsx
 /**
- * Apply SealedSecret using file write approach
- * 
- * Writes manifest to temp file on target, then applies
+ * Apply SealedSecret with validation bypass
  */
 
 import { mset } from '@mset/client';
@@ -12,7 +10,7 @@ import path from 'node:path';
 
 async function main() {
     console.log('═'.repeat(60));
-    console.log('🔐 Applying SealedSecret (File Approach)');
+    console.log('🔐 Applying SealedSecret (with validation bypass)');
     console.log('═'.repeat(60));
 
     const vault = new VaultSecretProvider();
@@ -23,66 +21,54 @@ async function main() {
     const manifestPath = path.join(process.cwd(), 'infra', 'k3s-lxc', 'antigravity-sealed-secret.yaml');
     const manifest = readFileSync(manifestPath, 'utf-8');
     console.log(`\n📄 Loaded manifest: ${manifestPath}`);
-    console.log(`   Size: ${manifest.length} bytes`);
 
     // Base64 encode
     const b64 = Buffer.from(manifest).toString('base64');
     console.log(`   Base64 size: ${b64.length} chars`);
 
-    // Split into chunks (bash has arg length limits)
-    const CHUNK_SIZE = 30000;
-    const chunks: string[] = [];
-    for (let i = 0; i < b64.length; i += CHUNK_SIZE) {
-        chunks.push(b64.slice(i, i + CHUNK_SIZE));
-    }
-    console.log(`   Chunks: ${chunks.length}`);
-
     const runSsh = async (cmd: string) => {
-        const result = await mset({ projectRoot: process.cwd() })
+        return await mset({ projectRoot: process.cwd() })
             .vault()
             .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
             .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
             .exec(cmd);
-        return result;
     };
 
-    // Write chunks to temp file on target
-    console.log('\n📤 Writing manifest chunks to target...');
-    for (let i = 0; i < chunks.length; i++) {
-        const op = i === 0 ? '>' : '>>';
-        const cmd = `pct exec 200 -- bash -c 'echo "${chunks[i]}" ${op} /tmp/sealedsecret.b64'`;
-        const result = await runSsh(cmd);
-        if (result.exitCode !== 0) {
-            console.error(`Failed to write chunk ${i}:`, result.stderr);
-            process.exit(1);
-        }
-        console.log(`   Chunk ${i + 1}/${chunks.length} written`);
+    // Check K3s readiness first
+    console.log('\n🔍 Checking K3s readiness...');
+    const nodes = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get nodes');
+    console.log(nodes.stdout);
+
+    if (!nodes.stdout?.includes('Ready')) {
+        console.log('⚠️  K3s not ready yet, waiting 30s...');
+        await new Promise(r => setTimeout(r, 30000));
     }
 
-    // Decode and apply
-    console.log('\n📦 Decoding and applying...');
-    const applyCmd = `pct exec 200 -- bash -c 'base64 -d /tmp/sealedsecret.b64 | /usr/local/bin/k3s kubectl apply -f - && rm /tmp/sealedsecret.b64'`;
-    const applyResult = await runSsh(applyCmd);
-    console.log(applyResult.stdout);
-    if (applyResult.stderr) console.error('stderr:', applyResult.stderr);
+    // Write manifest to temp file
+    console.log('\n📤 Writing manifest to CT 200...');
+    await runSsh(`pct exec 200 -- bash -c 'echo "${b64}" > /tmp/ss.b64 && base64 -d /tmp/ss.b64 > /tmp/sealed-secret.yaml'`);
 
-    // Wait and verify
-    console.log('\n⏳ Waiting for controller to process...');
-    await new Promise(r => setTimeout(r, 5000));
+    // Apply with --validate=false to bypass OpenAPI issues
+    console.log('\n📦 Applying SealedSecret (--validate=false)...');
+    const applyResult = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl apply -f /tmp/sealed-secret.yaml --validate=false');
+    console.log(applyResult.stdout || applyResult.stderr);
 
-    console.log('\n🔍 Checking results...');
+    // Wait for controller to process
+    console.log('\n⏳ Waiting 10 seconds for controller...');
+    await new Promise(r => setTimeout(r, 10000));
 
+    // Check results
     console.log('\n📋 SealedSecrets:');
     const ss = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get sealedsecrets -n antigravity');
     console.log(ss.stdout || '(none)');
 
-    console.log('\n📋 Secrets:');
+    console.log('\n📋 Secrets (decrypted by controller):');
     const secrets = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get secrets -n antigravity');
     console.log(secrets.stdout || '(none)');
 
     console.log('\n📋 Controller logs:');
     const logs = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl logs -n kube-system -l name=sealed-secrets-controller --tail=10');
-    console.log(logs.stdout);
+    console.log(logs.stdout || '(no logs)');
 }
 
 main().catch(console.error);
diff --git a/examples/k8s-diagnose-server.ts b/examples/k8s-diagnose-server.ts
new file mode 100644
index 0000000..62f33b8
--- /dev/null
+++ b/examples/k8s-diagnose-server.ts
@@ -0,0 +1,58 @@
+#!/usr/bin/env npx tsx
+/**
+ * Diagnose K3s server status and restart if needed
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🔧 K3s Server Diagnostics');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runSsh = async (cmd: string) => {
+        const result = await mset({ projectRoot: process.cwd() })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        return result;
+    };
+
+    // Check K3s service status
+    console.log('\n📋 K3s Service Status:');
+    const status = await runSsh('pct exec 200 -- systemctl status k3s --no-pager');
+    console.log(status.stdout || status.stderr);
+
+    // Check if K3s is listening
+    console.log('\n🔍 Checking port 6443:');
+    const port = await runSsh('pct exec 200 -- ss -tlnp | grep 6443 || echo "Not listening"');
+    console.log(port.stdout);
+
+    // Try to restart K3s if not running
+    console.log('\n🔄 Restarting K3s service...');
+    const restart = await runSsh('pct exec 200 -- systemctl restart k3s');
+    console.log(restart.stdout || '(restarting...)');
+    if (restart.stderr) console.error(restart.stderr);
+
+    // Wait for startup
+    console.log('\n⏳ Waiting for K3s to start...');
+    await new Promise(r => setTimeout(r, 15000));
+
+    // Check again
+    console.log('\n📋 K3s Status after restart:');
+    const status2 = await runSsh('pct exec 200 -- systemctl status k3s --no-pager | head -10');
+    console.log(status2.stdout);
+
+    // Test API
+    console.log('\n🧪 Testing K3s API:');
+    const test = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get nodes');
+    console.log(test.stdout || test.stderr);
+}
+
+main().catch(console.error);
diff --git a/examples/k8s-fix-kmsg.ts b/examples/k8s-fix-kmsg.ts
new file mode 100644
index 0000000..5aeae81
--- /dev/null
+++ b/examples/k8s-fix-kmsg.ts
@@ -0,0 +1,63 @@
+#!/usr/bin/env npx tsx
+/**
+ * Fix /dev/kmsg issue and restart K3s
+ * 
+ * K3s kubelet needs /dev/kmsg for kernel log access, which doesn't exist in LXC.
+ * Solution: Create a symlink from /dev/kmsg to /dev/console
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🔧 Fixing /dev/kmsg for K3s in LXC');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runSsh = async (cmd: string) => {
+        const result = await mset({ projectRoot: process.cwd() })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        return result;
+    };
+
+    // Create /dev/kmsg symlink inside CT 200
+    console.log('\n📁 Creating /dev/kmsg symlink in CT 200...');
+    const fix = await runSsh('pct exec 200 -- bash -c "ln -sf /dev/console /dev/kmsg"');
+    console.log(fix.stdout || fix.stderr || '(done)');
+
+    // Also make it persistent on boot
+    console.log('\n📝 Making /dev/kmsg fix persistent...');
+    await runSsh('pct exec 200 -- bash -c "echo \'ln -sf /dev/console /dev/kmsg\' > /etc/rc.local && chmod +x /etc/rc.local"');
+
+    // Restart K3s
+    console.log('\n🔄 Restarting K3s service...');
+    await runSsh('pct exec 200 -- systemctl restart k3s');
+
+    // Wait for startup
+    console.log('\n⏳ Waiting 30 seconds for K3s to fully start...');
+    await new Promise(r => setTimeout(r, 30000));
+
+    // Check K3s status
+    console.log('\n📋 K3s service status:');
+    const status = await runSsh('pct exec 200 -- systemctl is-active k3s');
+    console.log('   Status:', status.stdout?.trim() || 'unknown');
+
+    // Test kubectl
+    console.log('\n🧪 Testing kubectl get nodes:');
+    const nodes = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get nodes');
+    console.log(nodes.stdout || nodes.stderr);
+
+    // Check pods
+    console.log('\n📋 Checking pods:');
+    const pods = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get pods -A');
+    console.log(pods.stdout || pods.stderr);
+}
+
+main().catch(console.error);
diff --git a/examples/k8s-fix-netfilter.ts b/examples/k8s-fix-netfilter.ts
new file mode 100644
index 0000000..53d1bee
--- /dev/null
+++ b/examples/k8s-fix-netfilter.ts
@@ -0,0 +1,55 @@
+#!/usr/bin/env npx tsx
+/**
+ * Fix br_netfilter and restart K3s
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🔧 Fixing br_netfilter and Restarting K3s');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runSsh = async (cmd: string) => {
+        const result = await mset({ projectRoot: process.cwd() })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        return result;
+    };
+
+    // Load br_netfilter on the Proxmox host (not inside LXC container)
+    console.log('\n📦 Loading br_netfilter module on Proxmox 2 host...');
+    const modprobe = await runSsh('modprobe br_netfilter');
+    console.log(modprobe.stdout || modprobe.stderr || '(done)');
+
+    // Make it persistent
+    console.log('\n📝 Making module load persistent...');
+    await runSsh('echo "br_netfilter" > /etc/modules-load.d/k3s-modules.conf');
+
+    // Restart K3s inside CT 200
+    console.log('\n🔄 Restarting K3s service in CT 200...');
+    await runSsh('pct exec 200 -- systemctl restart k3s');
+
+    // Wait for startup
+    console.log('\n⏳ Waiting 30 seconds for K3s to fully start...');
+    await new Promise(r => setTimeout(r, 30000));
+
+    // Check K3s status
+    console.log('\n📋 K3s service status:');
+    const status = await runSsh('pct exec 200 -- systemctl is-active k3s');
+    console.log('   Status:', status.stdout?.trim() || 'unknown');
+
+    // Test kubectl
+    console.log('\n🧪 Testing kubectl get nodes:');
+    const nodes = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get nodes');
+    console.log(nodes.stdout || nodes.stderr);
+}
+
+main().catch(console.error);
diff --git a/examples/k8s-get-logs.ts b/examples/k8s-get-logs.ts
new file mode 100644
index 0000000..97eb50b
--- /dev/null
+++ b/examples/k8s-get-logs.ts
@@ -0,0 +1,44 @@
+#!/usr/bin/env npx tsx
+/**
+ * Get K3s logs to diagnose startup issue
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('📋 K3s Service Logs');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runSsh = async (cmd: string) => {
+        const result = await mset({ projectRoot: process.cwd() })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        return result;
+    };
+
+    console.log('\n📋 systemctl status k3s:');
+    const status = await runSsh('pct exec 200 -- systemctl status k3s 2>&1 | head -20');
+    console.log(status.stdout || status.stderr);
+
+    console.log('\n📜 journalctl -u k3s (last 30 lines):');
+    const journal = await runSsh('pct exec 200 -- journalctl -u k3s -n 30 --no-pager 2>&1');
+    console.log(journal.stdout || journal.stderr || '(no output)');
+
+    console.log('\n🔍 Is k3s binary present?');
+    const binary = await runSsh('pct exec 200 -- ls -la /usr/local/bin/k3s');
+    console.log(binary.stdout);
+
+    console.log('\n🔍 K3s service file:');
+    const svcFile = await runSsh('pct exec 200 -- cat /etc/systemd/system/k3s.service 2>&1 | head -15');
+    console.log(svcFile.stdout || '(not found)');
+}
+
+main().catch(console.error);
diff --git a/examples/k8s-restart-service.ts b/examples/k8s-restart-service.ts
new file mode 100644
index 0000000..b50cbb4
--- /dev/null
+++ b/examples/k8s-restart-service.ts
@@ -0,0 +1,47 @@
+#!/usr/bin/env npx tsx
+/**
+ * Restart K3s service in CT 200
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🔄 Restarting K3s Service');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runSsh = async (cmd: string) => {
+        const result = await mset({ projectRoot: process.cwd() })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        return result;
+    };
+
+    // Restart K3s
+    console.log('\n🔄 Restarting K3s service...');
+    await runSsh('pct exec 200 -- systemctl restart k3s');
+    console.log('   Command sent');
+
+    // Wait for it to come up
+    console.log('\n⏳ Waiting 20 seconds for K3s to start...');
+    await new Promise(r => setTimeout(r, 20000));
+
+    // Check status
+    console.log('\n📋 Checking K3s status...');
+    const status = await runSsh('pct exec 200 -- systemctl is-active k3s');
+    console.log('   Status:', status.stdout?.trim() || 'unknown');
+
+    // Test kubectl
+    console.log('\n🧪 Testing kubectl...');
+    const nodes = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get nodes');
+    console.log(nodes.stdout);
+}
+
+main().catch(console.error);
diff --git a/packages/contrib/contrib/docs/case-study-poc-to-enterprise-secrets.md b/packages/contrib/contrib/docs/case-study-poc-to-enterprise-secrets.md
new file mode 100644
index 0000000..e3a4b70
--- /dev/null
+++ b/packages/contrib/contrib/docs/case-study-poc-to-enterprise-secrets.md
@@ -0,0 +1,377 @@
+# From PoC to Enterprise: Secrets Evolution Journey
+
+> **A case study documenting the 01 client's progressive secrets management — from homelab bootstrapping to enterprise GitOps**
+
+This document captures the evolution from proof-of-concept (Gist Drop pattern) to industry-standard enterprise secrets management, demonstrating the 01 client's value proposition: **start simple, scale to enterprise without rewriting**.
+
+---
+
+## Table of Contents
+
+1. [The Challenge](#the-challenge)
+2. [The Three-Tier Model](#the-three-tier-model)
+3. [Tier 1: Bootstrap (Gist Drop)](#tier-1-bootstrap-gist-drop)
+4. [Tier 2: GitOps Static (Sealed Secrets)](#tier-2-gitops-static-sealed-secrets)
+5. [Tier 3: Enterprise External (ESO)](#tier-3-enterprise-external-eso)
+6. [Complete Nuke-and-Pave Checklist](#complete-nuke-and-pave-checklist)
+7. [Provider Enhancements](#provider-enhancements)
+8. [Learnings & Recommendations](#learnings--recommendations)
+
+---
+
+## The Challenge
+
+### The Chicken-and-Egg Problem
+
+```
+┌─────────────────────────────────────────────────────────────────┐
+│  AGENT NEEDS SECRETS TO GET SECRETS                             │
+│                                                                  │
+│  Agent needs:                                                    │
+│  1. GitHub PAT → to clone private repo                          │
+│  2. secrets.enc.json → to use 01 Client                         │
+│                                                                  │
+│  But both are IN the private repo!                              │
+└─────────────────────────────────────────────────────────────────┘
+```
+
+We solved this with **Gist Drop** (proven in `implementation-journey-secrets-bootstrap.md`). Now we evolve to industry standards.
+
+---
+
+## The Three-Tier Model
+
+```
+┌─────────────────────────────────────────────────────────────────────────────┐
+│  TIER 3: Enterprise Multi-Cloud (External Secrets Operator)                 │
+│  └─ Secrets stored in external vaults (Vault, AWS SM, Azure KV)             │
+│  └─ ESO syncs references from Git to K8s Secrets automatically              │
+│  └─ Dynamic secrets, automatic rotation, centralized audit                  │
+├─────────────────────────────────────────────────────────────────────────────┤
+│  TIER 2: GitOps Static Secrets (Sealed Secrets)                             │
+│  └─ Encrypted secrets checked into Git                                      │
+│  └─ Controller decrypts on cluster                                          │
+│  └─ Perfect for infrastructure secrets that rarely change                   │
+├─────────────────────────────────────────────────────────────────────────────┤
+│  TIER 1: Bootstrap/PoC (Gist Drop + K8s Secrets)                            │
+│  └─ Ephemeral satchel for initial onboarding                                │
+│  └─ Native K8s Secrets mounted as volumes or env vars                       │
+│  └─ Proven in previous case study, now evolve to Tier 2                     │
+└─────────────────────────────────────────────────────────────────────────────┘
+```
+
+### When to Use Each Tier
+
+| Tier | Use Case | Complexity | Rotation |
+|------|----------|------------|----------|
+| **1** | AI agent onboarding, dev bootstrap | Low | Manual |
+| **2** | Homelab, GitOps, infrastructure secrets | Medium | Commit + push |
+| **3** | Enterprise, multi-cloud, compliance | High | Automatic |
+
+---
+
+## Tier 1: Bootstrap (Gist Drop)
+
+> **Status**: ✅ Proven working in `implementation-journey-secrets-bootstrap.md`
+
+### The Pattern
+
+```
+┌─────────────────────────────────────────────────────────────────┐
+│  ORCHESTRATOR                                                    │
+│  1. Create satchel with GH_PAT + FLEET_SSH_PRIVATE_KEY          │
+│  2. Upload to secret GitHub Gist                                 │
+│  3. Pass URL + passphrase to target                             │
+└─────────────────────────────────────────────────────────────────┘
```

</details>

---

### Commit: `ed4a08b`

**Message**: feat(provider-k3s-lxc-cluster): add K3s LXC cluster provider

```
Author: Shadow Runner
Date: Sat Jan 3 15:49:01 2026 -0700

feat(provider-k3s-lxc-cluster): add K3s LXC cluster provider

Adds @mset/provider-k3s-lxc-cluster for type-safe K3s cluster deployment
on Proxmox LXC containers via remote Terraform execution.

Features:
- Multi-hop SSH execution through jump boxes
- Type-safe configuration with compile-time validation
- Vault integration for secrets (API tokens, SSH keys)
- StateGrant auditing for enterprise compliance
- Full API: deploy, scale, destroy, status, kubeconfig, plan, validate

Architecture:
- Executes Terraform remotely via SSH chains
- Generates terraform.tfvars from typed config
- Uses execScript() for safe multi-hop script transmission
- Integrates with existing topology patterns

Tests: 22/22 passing


 .../providers/provider-k3s-lxc-cluster/README.md   | 319 ++++++++++++
 .../provider-k3s-lxc-cluster/package.json          |  39 ++
 .../provider-k3s-lxc-cluster/src/index.ts          |  82 +++
 .../provider-k3s-lxc-cluster/src/provider.ts       | 494 +++++++++++++++++++
 .../provider-k3s-lxc-cluster/src/types.ts          | 548 +++++++++++++++++++++
 .../provider-k3s-lxc-cluster/src/utils.ts          | 439 +++++++++++++++++
 .../tests/provider.test.ts                         | 290 +++++++++++
 .../provider-k3s-lxc-cluster/tsconfig.json         |  30 ++
 .../provider-k3s-lxc-cluster/vitest.config.ts      |   8 +
 pnpm-lock.yaml                                     |  25 +
 10 files changed, 2274 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-k3s-lxc-cluster/README.md b/packages/providers/provider-k3s-lxc-cluster/README.md
new file mode 100644
index 0000000..f51a5db
--- /dev/null
+++ b/packages/providers/provider-k3s-lxc-cluster/README.md
@@ -0,0 +1,319 @@
+# @mset/provider-k3s-lxc-cluster
+
+> **Type-safe K3s cluster deployment on Proxmox LXC containers via Terraform**
+
+This provider wraps the [terraform-lxc-k3-cluster](https://github.com/rwgb/terraform-lxc-k3-cluster) pattern to enable fully automated K3s cluster deployment with:
+
+- **Multi-hop SSH execution** — Deploy from anywhere through jump boxes
+- **Type-safe configuration** — Compile-time validation of all settings
+- **Vault integration** — Secrets resolved just-in-time from encrypted vault
+- **Enterprise audit** — Full StateGrant tracking for compliance
+
+## Installation
+
+```bash
+pnpm add @mset/provider-k3s-lxc-cluster
+```
+
+## Quick Start
+
+```typescript
+import { K3sLxcClusterProvider } from '@mset/provider-k3s-lxc-cluster';
+import { authorize } from '@mset/contrib';
+import { createContext } from '@mset/context';
+
+// 1. Create authorized context
+const ctx = await authorize(createContext());
+
+// 2. Attach provider
+const k3s = K3sLxcClusterProvider.attach(ctx);
+
+// 3. Deploy cluster
+const result = await k3s.deploy({
+    terraformRunner: {
+        jumpBox: 'server-1.homelab.example',
+        terraformHost: '10.0.1.100',  // LXC with Terraform installed
+        keySecret: 'FLEET_SSH_PRIVATE_KEY',
+    },
+    cluster: {
+        nodeCount: 3,
+        k3sVersion: 'v1.28.4+k3s1',
+    },
+    proxmox: {
+        apiUrl: 'https://proxmox-1:8006/api2/json',
+        tokenId: 'terraform@pam!terraform',
+        tokenSecretKey: 'PROXMOX_API_SECRET',
+        targetNode: 'server-2',
+    },
+    network: {
+        ipPrefix: '192.168.1.',
+        startIp: 101,
+        gateway: '192.168.1.1',
+    },
+});
+
+console.log(`🎉 K3s cluster deployed!`);
+console.log(`   Server IP: ${result.serverIp}`);
+console.log(`   Nodes: ${result.containerHostnames.join(', ')}`);
+console.log(`   Kubeconfig: ${result.kubeconfigPath}`);
+```
+
+## Architecture
+
+The provider executes Terraform commands **remotely** via SSH chain:
+
+```
+┌─────────────────────────────────────────────────────────────────────────┐
+│  YOUR ENVIRONMENT (Antigravity, CI/CD, local machine)                   │
+│  └─ K3sLxcClusterProvider.deploy()                                      │
+└───────────────────────────┬─────────────────────────────────────────────┘
+                            │ SSH (via FLEET_SSH_PRIVATE_KEY)
+                            ▼
+┌─────────────────────────────────────────────────────────────────────────┐
+│  JUMP BOX (proxmox-1)                                                    │
+└───────────────────────────┬─────────────────────────────────────────────┘
+                            │ SSH
+                            ▼
+┌─────────────────────────────────────────────────────────────────────────┐
+│  TERRAFORM RUNNER (LXC with Terraform installed)                        │
+│  └─ terraform init && terraform apply                                    │
+└───────────────────────────┬─────────────────────────────────────────────┘
+                            │ Proxmox API
+                            ▼
+┌─────────────────────────────────────────────────────────────────────────┐
+│  PROXMOX HOSTS — K3s LXC containers created                             │
+│  └─ k3s-node-1 (server), k3s-node-2 (agent), k3s-node-3 (agent)         │
+└─────────────────────────────────────────────────────────────────────────┘
+```
+
+## API Reference
+
+### `deploy(config: K3sClusterConfig): Promise<K3sClusterResult>`
+
+Deploy a new K3s cluster. Creates LXC containers via Terraform and installs K3s.
+
+**Returns:**
+```typescript
+interface K3sClusterResult {
+    exitCode: number;          // 0 = success
+    serverIp: string;          // K3s control plane IP
+    containerIps: string[];    // All container IPs
+    containerHostnames: string[]; // All hostnames
+    k3sToken: string;          // Cluster join token
+    kubeconfigPath: string;    // Path to kubeconfig
+    durationMs: number;        // Deployment time
+}
+```
+
+### `status(config: K3sClusterConfig): Promise<K3sClusterStatus>`
+
+Check cluster status. Returns node readiness information.
+
+```typescript
+const status = await k3s.status(config);
+console.log(`Ready: ${status.readyNodes}/${status.totalNodes}`);
+```
+
+### `scale(config: K3sClusterConfig, nodeCount: number): Promise<K3sClusterResult>`
+
+Scale cluster by changing node count. Runs `terraform apply` with updated `node_count`.
+
+```typescript
+// Add 2 more workers
+const result = await k3s.scale(config, 5);
+```
+
+### `destroy(config: K3sClusterConfig): Promise<void>`
+
+Destroy cluster. Runs `terraform destroy`.
+
+```typescript
+await k3s.destroy(config);
+```
+
+### `kubeconfig(config: K3sClusterConfig): Promise<string>`
+
+Fetch kubeconfig content from the K3s server node.
+
+```typescript
+const kubeconfig = await k3s.kubeconfig(config);
+fs.writeFileSync('./kubeconfig.yaml', kubeconfig);
+```
+
+### `validate(config: K3sClusterConfig): Promise<ValidationResult>`
+
+Validate configuration without executing. Runs local and Terraform validation.
+
+```typescript
+const { valid, errors, warnings } = await k3s.validate(config);
+if (!valid) {
+    console.error('Errors:', errors);
+}
+```
+
+### `plan(config: K3sClusterConfig): Promise<string>`
+
+Preview changes (dry-run). Runs `terraform plan`.
+
+```typescript
+const plan = await k3s.plan(config);
+console.log(plan);
+```
+
+## Configuration
+
+### `terraformRunner` (required)
+
+| Field | Type | Description |
+|-------|------|-------------|
+| `jumpBox` | `string` | Jump box hostname for SSH chain |
+| `terraformHost` | `string` | Host where Terraform is installed |
+| `keySecret` | `string` | Vault key for SSH private key |
+| `workDir` | `string?` | Terraform working directory (default: `/opt/terraform/k3s-cluster`) |
+
+### `cluster` (required)
+
+| Field | Type | Description |
+|-------|------|-------------|
+| `nodeCount` | `number` | Number of nodes (1-10) |
+| `namePrefix` | `string?` | Hostname prefix (default: `k3s-node`) |
+| `k3sVersion` | `string?` | K3s version (default: `latest`) |
+| `installK3s` | `boolean?` | Auto-install K3s (default: `true`) |
+
+### `proxmox` (required)
+
+| Field | Type | Description |
+|-------|------|-------------|
+| `apiUrl` | `string` | Proxmox API URL |
+| `tokenId` | `string` | API token ID |
+| `tokenSecretKey` | `string` | Vault key for API token secret |
+| `targetNode` | `string` | Proxmox node for containers |
+| `osTemplate` | `string?` | LXC template path |
+
+### `network` (required)
+
+| Field | Type | Description |
+|-------|------|-------------|
+| `ipPrefix` | `string` | IP prefix (e.g., `192.168.1.`) |
+| `startIp` | `number` | Starting IP suffix |
+| `gateway` | `string` | Network gateway |
+| `cidr` | `string?` | CIDR notation (default: `/24`) |
+| `bridge` | `string?` | Proxmox bridge (default: `vmbr0`) |
+
+### `resources` (optional)
+
+| Field | Type | Default |
+|-------|------|---------|
+| `cpuCores` | `number` | `2` |
+| `memoryMb` | `number` | `2048` |
+| `diskSize` | `string` | `8G` |
+| `storage` | `string` | `local-lvm` |
+
+## Prerequisites
+
+### Terraform Runner
+
+The provider requires a host with:
+- Terraform >= 1.0
+- SSH access from the jump box
+- Network access to Proxmox API
+
+### Proxmox
+
+- API token with container creation permissions
+- LXC template downloaded (`pveam download local <template>`)
+- Network bridge configured
+
+### Vault Secrets
+
+Required vault keys:
+- SSH private key (e.g., `FLEET_SSH_PRIVATE_KEY`)
+- Proxmox API token secret (e.g., `PROXMOX_API_SECRET`)
+
+## Testing
+
+### Mock Mode
+
+```typescript
+const k3s = K3sLxcClusterProvider.createMock();
+
+const result = await k3s.deploy(config);
+// Returns mock data for testing
+```
+
+### Dry-Run
+
+```typescript
+const plan = await k3s.plan(config);
+console.log(plan);  // Preview changes without execution
+```
+
+## Enterprise Features
+
+### StateGrant Auditing
+
+When using the `PipelineExtension`, the provider automatically captures:
+
+| State Key | Description |
+|-----------|-------------|
+| `k3s:server-ip` | Control plane IP address |
+| `k3s:container-ids` | Created container IDs |
+| `k3s:kubeconfig-path` | Path to kubeconfig file |
+
+```typescript
+import { createPipelineExtension } from '@mset/pipeline';
+
+const pipelineExt = createPipelineExtension();
+const ctx = createContext().extend(pipelineExt);
+
+const k3s = K3sLxcClusterProvider.attach(ctx);
+await k3s.deploy(config);
+
+// View audit trail
+const evidence = pipelineExt.getEvidence();
+```
+
+## Troubleshooting
+
+### SSH Connection Fails
+
+```
+Error: SSH connection to terraform-runner failed
+```
+
+**Check:**
+1. Jump box is reachable
+2. SSH key is in vault
+3. Terraform runner is running
+
+### Terraform Init Fails
+
+```
+Error: Failed to install provider
+```
+
+**Check:**
+1. Terraform runner has internet access
+2. Proxmox provider version is compatible
+3. Working directory is writable
+
+### K3s Doesn't Start
+
+```
+Warning: k3sRunning = false
+```
+
+**Check:**
+1. Container has enough resources (min 2 cores, 2GB RAM)
+2. LXC features enabled (nesting, keyctl)
+3. `lxc.mount.auto: proc:rw sys:rw` is set
+
+## Related
+
+- [`@mset/provider-terraform`](../provider-terraform) — Generic Terraform operations
+- [`@mset/provider-proxmox`](../provider-proxmox) — Proxmox LXC/VM management
+- [`@mset/provider-kubernetes`](../provider-kubernetes) — kubectl operations
+
+## License
+
+MIT
diff --git a/packages/providers/provider-k3s-lxc-cluster/package.json b/packages/providers/provider-k3s-lxc-cluster/package.json
new file mode 100644
index 0000000..6d581a0
--- /dev/null
+++ b/packages/providers/provider-k3s-lxc-cluster/package.json
@@ -0,0 +1,39 @@
+{
+    "name": "@mset/provider-k3s-lxc-cluster",
+    "version": "0.1.0",
+    "description": "K3s cluster deployment on Proxmox LXC containers via Terraform",
+    "type": "module",
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "exports": {
+        ".": "./dist/index.js"
+    },
+    "scripts": {
+        "build": "tsup src/index.ts --format esm --dts --clean",
+        "test": "vitest run",
+        "typecheck": "tsc --noEmit"
+    },
+    "keywords": [
+        "k3s",
+        "kubernetes",
+        "proxmox",
+        "lxc",
+        "terraform",
+        "mset"
+    ],
+    "author": "MSET Contributors",
+    "license": "MIT",
+    "peerDependencies": {
+        "@mset/contrib": "workspace:*"
+    },
+    "dependencies": {
+        "@mset/client-fluent": "workspace:*",
+        "@mset/secrets": "workspace:*",
+        "@mset/types": "workspace:*"
+    },
+    "devDependencies": {
+        "tsup": "^8.0.0",
+        "typescript": "^5.3.0",
+        "vitest": "^1.0.0"
+    }
+}
diff --git a/packages/providers/provider-k3s-lxc-cluster/src/index.ts b/packages/providers/provider-k3s-lxc-cluster/src/index.ts
new file mode 100644
index 0000000..1f2909d
--- /dev/null
+++ b/packages/providers/provider-k3s-lxc-cluster/src/index.ts
@@ -0,0 +1,82 @@
+/**
+ * @mset/provider-k3s-lxc-cluster
+ *
+ * Type-safe K3s cluster deployment on Proxmox LXC containers via Terraform.
+ *
+ * @example
+ * ```typescript
+ * import { K3sLxcClusterProvider } from '@mset/provider-k3s-lxc-cluster';
+ * import { authorize } from '@mset/contrib';
+ *
+ * const ctx = await authorize(createContext());
+ * const provider = K3sLxcClusterProvider.attach(ctx);
+ *
+ * const result = await provider.deploy({
+ *     terraformRunner: {
+ *         jumpBox: 'server-1.homelab.example',
+ *         terraformHost: '10.0.1.100',
+ *         keySecret: 'FLEET_SSH_PRIVATE_KEY',
+ *     },
+ *     cluster: { nodeCount: 3 },
+ *     proxmox: {
+ *         apiUrl: 'https://proxmox-1:8006/api2/json',
+ *         tokenId: 'terraform@pam!terraform',
+ *         tokenSecretKey: 'PROXMOX_API_SECRET',
+ *         targetNode: 'server-2',
+ *     },
+ *     network: {
+ *         ipPrefix: '192.168.1.',
+ *         startIp: 101,
+ *         gateway: '192.168.1.1',
+ *     },
+ * });
+ *
+ * console.log(result.serverIp);  // 192.168.1.101
+ * ```
+ *
+ * @packageDocumentation
+ */
+
+// Provider
+export { K3sLxcClusterProvider } from './provider.js';
+
+// Types
+export type {
+    // Configuration types
+    K3sClusterConfig,
+    TerraformRunnerConfig,
+    ClusterConfig,
+    ProxmoxConfig,
+    NetworkConfig,
+    ResourceConfig,
+    TerraformModuleConfig,
+
+    // Result types
+    K3sClusterResult,
+    K3sClusterStatus,
+    ValidationResult,
+
+    // API type
+    K3sClusterAPI,
+} from './types.js';
+
+// Constants
+export { K3S_DEFAULTS } from './types.js';
+
+// Utilities (for advanced usage)
+export {
+    generateTfvars,
+    generateDeployScript,
+    generateDestroyScript,
+    generateKubeconfigScript,
+    generateStatusScript,
+    validateConfig,
+    parseTerraformOutput,
+    computeContainerIps,
+    computeContainerHostnames,
+    computeSshConnectionStrings,
+    mergeWithDefaults,
+} from './utils.js';
+
+// Side-effect: Register module augmentation
+import './types.js';
diff --git a/packages/providers/provider-k3s-lxc-cluster/src/provider.ts b/packages/providers/provider-k3s-lxc-cluster/src/provider.ts
new file mode 100644
index 0000000..7583b4c
--- /dev/null
+++ b/packages/providers/provider-k3s-lxc-cluster/src/provider.ts
@@ -0,0 +1,494 @@
+/**
+ * K3s LXC Cluster Provider
+ *
+ * Type-safe provider for deploying K3s clusters on Proxmox LXC containers
+ * via remote Terraform execution.
+ *
+ * @example
+ * ```typescript
+ * import { K3sLxcClusterProvider } from '@mset/provider-k3s-lxc-cluster';
+ *
+ * const provider = K3sLxcClusterProvider.attach(ctx);
+ *
+ * const result = await provider.deploy({
+ *     terraformRunner: {
+ *         jumpBox: 'server-1.homelab.example',
+ *         terraformHost: '10.0.1.100',
+ *         keySecret: 'FLEET_SSH_PRIVATE_KEY',
+ *     },
+ *     cluster: { nodeCount: 3 },
+ *     proxmox: {
+ *         apiUrl: 'https://proxmox-1:8006/api2/json',
+ *         tokenId: 'terraform@pam!terraform',
+ *         tokenSecretKey: 'PROXMOX_API_SECRET',
+ *         targetNode: 'server-2',
+ *     },
+ *     network: {
+ *         ipPrefix: '192.168.1.',
+ *         startIp: 101,
+ *         gateway: '192.168.1.1',
+ *     },
+ * });
+ *
+ * console.log(result.serverIp);  // 192.168.1.101
+ * ```
+ */
+
```

</details>

---

### Commit: `b480d7e`

**Message**: feat(k8s): Reconfigure K3s LXC resources (4 cores/28GB)

```
Author: Shadow Runner
Date: Sat Jan 3 14:28:42 2026 -0700

feat(k8s): Reconfigure K3s LXC resources (4 cores/28GB)

- Increased CPU from 2 to 4 cores
- Increased memory from 4GB to 28GB (90% of host)
- Added k8s-reconfigure-lxc-resources.ts script
- Updated case study with Phase 2 progress

This addresses the root cause of UI responsiveness issues:
- Antigravity pod alone was using 1.27 cores/2.8GB
- K3s server was at 60% CPU, 89% memory utilization


 examples/k8s-investigate-resources.ts              | 73 +++++++++++++++++++
 examples/k8s-reconfigure-lxc-resources.ts          | 83 ++++++++++++++++++++++
 .../implementation-journey-secrets-bootstrap.md    |  5 +-
 3 files changed, 159 insertions(+), 2 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k8s-investigate-resources.ts b/examples/k8s-investigate-resources.ts
new file mode 100644
index 0000000..8c013d0
--- /dev/null
+++ b/examples/k8s-investigate-resources.ts
@@ -0,0 +1,73 @@
+#!/usr/bin/env npx tsx
+/**
+ * Investigate K3s LXC and cluster resource configuration
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🔍 K3s Infrastructure Resource Investigation');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    // Check LXC configuration on Proxmox 2 (where K3s server is)
+    console.log('\n📦 LXC 200 (K3s Server) Configuration on Proxmox 2:');
+    const lxcConfig = await mset({ projectRoot: process.cwd() })
+        .vault()
+        .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct config 200');
+    console.log(lxcConfig.stdout);
+
+    // Check LXC resource limits
+    console.log('\n📊 LXC Resource Stats:');
+    const lxcStats = await mset({ projectRoot: process.cwd() })
+        .vault()
+        .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct status 200');
+    console.log(lxcStats.stdout);
+
+    // Check Proxmox host resources
+    console.log('\n🖥️  Proxmox 2 Host Resources:');
+    const hostResources = await mset({ projectRoot: process.cwd() })
+        .vault()
+        .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('cat /proc/cpuinfo | grep processor | wc -l && free -h | head -2');
+    console.log(hostResources.stdout);
+
+    // Check K3s node resources
+    console.log('\n🎛️  K3s Node Resources:');
+    const k3sNodes = await mset({ projectRoot: process.cwd() })
+        .vault()
+        .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- /usr/local/bin/k3s kubectl top nodes 2>/dev/null || echo "(metrics not available)"');
+    console.log(k3sNodes.stdout);
+
+    // Check K3s pod resources
+    console.log('\n📈 K3s Pod Resource Usage:');
+    const podResources = await mset({ projectRoot: process.cwd() })
+        .vault()
+        .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct exec 200 -- /usr/local/bin/k3s kubectl top pods -A 2>/dev/null || echo "(metrics not available)"');
+    console.log(podResources.stdout);
+
+    // List all containers on Proxmox 2
+    console.log('\n📋 All containers on Proxmox 2:');
+    const allContainers = await mset({ projectRoot: process.cwd() })
+        .vault()
+        .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct list');
+    console.log(allContainers.stdout);
+}
+
+main().catch(console.error);
diff --git a/examples/k8s-reconfigure-lxc-resources.ts b/examples/k8s-reconfigure-lxc-resources.ts
new file mode 100644
index 0000000..5197f81
--- /dev/null
+++ b/examples/k8s-reconfigure-lxc-resources.ts
@@ -0,0 +1,83 @@
+#!/usr/bin/env npx tsx
+/**
+ * Reconfigure K3s LXC Resources
+ * 
+ * Stops CT 200, increases resources to 4 cores/28GB, restarts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+async function main() {
+    console.log('═'.repeat(60));
+    console.log('🔧 Reconfiguring K3s LXC Resources');
+    console.log('═'.repeat(60));
+
+    const vault = new VaultSecretProvider();
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runSsh = async (cmd: string) => {
+        const result = await mset({ projectRoot: process.cwd() })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        return result;
+    };
+
+    // Step 1: Stop the container
+    console.log('\n⏹️  Step 1: Stopping K3s LXC (CT 200)...');
+    const stopResult = await runSsh('pct stop 200');
+    console.log(stopResult.stdout || '(stopped)');
+    if (stopResult.exitCode !== 0) {
+        console.log('  Warning:', stopResult.stderr);
+    }
+
+    // Wait for clean shutdown
+    console.log('  Waiting for shutdown...');
+    await new Promise(r => setTimeout(r, 5000));
+
+    // Step 2: Reconfigure CPU cores
+    console.log('\n⚙️  Step 2: Setting CPU cores to 4...');
+    const cpuResult = await runSsh('pct set 200 --cores 4');
+    console.log(cpuResult.stdout || '(done)');
+    if (cpuResult.exitCode !== 0) {
+        console.error('  Error:', cpuResult.stderr);
+    }
+
+    // Step 3: Reconfigure memory (28GB = 28672 MB)
+    console.log('\n💾 Step 3: Setting memory to 28GB...');
+    const memResult = await runSsh('pct set 200 --memory 28672');
+    console.log(memResult.stdout || '(done)');
+    if (memResult.exitCode !== 0) {
+        console.error('  Error:', memResult.stderr);
+    }
+
+    // Step 4: Start the container
+    console.log('\n▶️  Step 4: Starting K3s LXC...');
+    const startResult = await runSsh('pct start 200');
+    console.log(startResult.stdout || '(started)');
+    if (startResult.exitCode !== 0) {
+        console.error('  Error:', startResult.stderr);
+    }
+
+    // Wait for startup
+    console.log('  Waiting for startup...');
+    await new Promise(r => setTimeout(r, 10000));
+
+    // Step 5: Verify new configuration
+    console.log('\n✅ Step 5: Verifying new configuration...');
+    const verifyResult = await runSsh('pct config 200 | grep -E "cores|memory"');
+    console.log(verifyResult.stdout);
+
+    // Step 6: Check K3s is back up
+    console.log('\n🔍 Step 6: Checking K3s status...');
+    const k3sResult = await runSsh('pct exec 200 -- /usr/local/bin/k3s kubectl get nodes');
+    console.log(k3sResult.stdout);
+
+    console.log('\n🎉 Reconfiguration complete!');
+    console.log('   Wait 1-2 minutes for pods to restart, then check resources.');
+}
+
+main().catch(console.error);
diff --git a/packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md b/packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md
index ca9c146..ce570d9 100644
--- a/packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md
+++ b/packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md
@@ -457,10 +457,11 @@ Implement:
 |------|-------------|--------|
 | 1 | Create PDB for current pod | ✅ Done |
 | 2 | Install Sealed Secrets controller | ✅ Done |
-| 3 | Fetch cluster public key | ⏳ Next |
-| 4 | Create `@mset/provider-sealed-secrets` | ⏳ Pending |
+| 3 | Fetch cluster public key | ✅ Done |
+| 4 | Create `@mset/provider-sealed-secrets` | ✅ Done |
 | 5 | Create StatefulSet manifest with PVC | ⏳ Pending |
 | 6 | Test Sealed Secret → Pod secrets flow | ⏳ Pending |
+| 7 | Optimize LXC resources | ✅ Done (4 cores/28GB) |
 
 ### 2.6 Discovery: Remote Manifest Application (2026-01-03)
 
```

</details>

---

### Commit: `046e6e6`

**Message**: docs: Add session handoff for K3s Antigravity success

```
Author: Shadow Runner
Date: Fri Jan 2 17:36:50 2026 -0700

docs: Add session handoff for K3s Antigravity success


 ...1-02-17-35-k3s-antigravity-tailscale-success.md | 282 +++++++++++++++++++++
 1 file changed, 282 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/session-handoff/2026-01-02-17-35-k3s-antigravity-tailscale-success.md b/docs/session-handoff/2026-01-02-17-35-k3s-antigravity-tailscale-success.md
new file mode 100644
index 0000000..504e2e4
--- /dev/null
+++ b/docs/session-handoff/2026-01-02-17-35-k3s-antigravity-tailscale-success.md
@@ -0,0 +1,282 @@
+# Deep Context Handoff: K3s Antigravity Deployment SUCCESS
+
+**Session Date**: 2026-01-02
+**Time**: 17:35 MST (00:35 UTC+1)
+**Status**: ✅ **SESSION COMPLETE - SUCCESS**
+
+---
+
+## A. The Epistemic State
+
+### What We Were Working On
+
+**Primary Objective**: Deploy Antigravity (WebRTC remote desktop container) to a K3s cluster on Proxmox LXC containers, accessible via Tailscale from any device on the tailnet.
+
+**Final Status**: 🎉 **SUCCESS** - Antigravity confirmed accessible from mobile device on cellular network via Tailscale.
+
+**Domain**: `https://antigravity-antigravity-ingress-ingress.fossa-panga.ts.net`
+
+### Build/Test Status
+
+- **Build**: ✅ GREEN - `pnpm build` succeeds
+- **Pre-commit**: ✅ GREEN - All checks pass
+- **K3s Cluster**: ✅ HEALTHY - 3 nodes (server-1, agent-1, agent-2)
+- **Antigravity Pod**: ✅ RUNNING on k3s-server-1
+- **Tailscale Ingress**: ✅ REGISTERED and accessible
+
+### Files Currently Modified/Open
+
+```
+/config/Antigravity/project-mset-01-client/
+├── packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md  # HEAVILY MODIFIED - main case study
+├── examples/
+│   ├── deploy-antigravity-simple.ts    # Working deployment script
+│   ├── fix-antigravity-ingress.ts      # Working ingress fix script
+│   ├── get-real-antigravity-config.ts  # Extracts Docker config from CT100
+│   └── ~30 other debug/test scripts created this session
+```
+
+### Last Commits
+
+```
+b214f53 - docs: K3s Antigravity SUCCESS - mobile access via Tailscale
+c3401b2 - docs: Update K3s case study Phase 4.3-4.5 with 28 discoveries
+```
+
+---
+
+## B. Anti-Patterns & Foot Guns (CRITICAL)
+
+### ❌ DO NOT ATTEMPT THE FOLLOWING
+
+#### 1. kubectl apply with temp files across SSH sessions
+
+**What Failed**:
+```typescript
+// Session 1: Creates file
+await chain.exec('echo "yaml" > /tmp/manifest.yaml');
+// Session 2: File doesn't exist!
+await chain.exec('kubectl apply -f /tmp/manifest.yaml');
+// Error: the path "/tmp/manifest.yaml" does not exist
+```
+
+**Why**: Each `mset().exec()` call is a new SSH session. No state persists between sessions.
+
+**Workaround**:
+```typescript
+// Use kubectl create + patch + set env instead
+await runOnP2CT200('kubectl create deployment antigravity --image=antigravity:alpha-4 -n antigravity');
+await runOnP2CT200('kubectl patch deployment antigravity -n antigravity --type=json -p=\'[{"op":"add","path":"/spec/template/spec/containers/0/securityContext","value":{"privileged":true}}]\'');
+await runOnP2CT200('kubectl set env deployment/antigravity -n antigravity DISPLAY=:1 SELKIES_ENCODER=vah264enc ...');
+```
+
+#### 2. Tailscale ingress on k3s-agent-1
+
+**What Failed**:
+```
+x509: certificate is not valid for any names, 
+but wanted to match controlplane.tailscale.com
+```
+
+**Why**: k3s-agent-1 (on Proxmox 4) has a node-specific network issue - likely a proxy or stale CA certs at the hypervisor level. The clock was correct (NTP synced).
+
+**Workaround**:
+```bash
+# Cordon agent-1 BEFORE creating ingress
+kubectl cordon k3s-agent-1
+kubectl create ingress foo-ingress --class=tailscale ...
+# Wait for pod to land on agent-2 or server-1
+kubectl uncordon k3s-agent-1
+```
+
+#### 3. FsProvider base64 for large files
+
+**What Failed**:
+```
+E2BIG: argument list too long
+```
+
+**Why**: `FsProvider.write()` uses base64-encoded shell arguments. A 3.3GB file encoded to base64 exceeds shell argument limits.
+
+**Workaround**: Use SSH ProxyJump with agent forwarding and pipes:
+```bash
+cat /path/to/large-file | ssh -A -J root@proxmox-1 root@proxmox-2 'cat > /tmp/file'
+```
+
+#### 4. Assuming `sed`, `jq`, etc. exist in containers
+
+**What Failed**:
+```bash
+kubectl create deployment ... --dry-run=client -o yaml | sed 's/Always/Never/' | kubectl apply -f -
+# bash: sed: command not found
+```
+
+**Why**: K3s LXC container is minimal - doesn't have common utilities.
+
+**Workaround**: Use kubectl native flags or multi-step patching.
+
+#### 5. Direct P1 → P2 SSH
+
+**What Failed**:
+```
+Permission denied (publickey,password)
+```
+
+**Why**: The SSH key on P1 is not authorized on P2. Only the local client's key is authorized on both.
+
+**Workaround**: SSH ProxyJump with agent forwarding (`ssh -A -J`).
+
+---
+
+## C. Architectural Discovery & Nuance
+
+### K3s on Proxmox LXC Requirements
+
+| Requirement | Value |
+|-------------|-------|
+| Privileged container | Yes |
+| Nesting enabled | Yes |
+| `mount --make-rshared /` | Required at boot (add to systemd) |
+| FUSE support | Yes |
+| Kernel modules | keyctl, fuse |
+
+### Antigravity Container Requirements (from Docker inspect)
+
+```yaml
+privileged: true
+devices:
+  - /dev/dri  # Intel GPU
+shm_size: 2GB
+env:
+  SELKIES_ENCODER: vah264enc
+  SELKIES_GPU_TYPE: intel
+  LIBVA_DRIVER_NAME: iHD
+  DISPLAY: ":1"
+  PUID: "1000"
+  PGID: "1000"
+  TZ: America/Phoenix
+  START_DOCKER: "false"  # No DinD in K8s
+```
+
+### Tailscale Operator Behavior
+
+- Creates StatefulSet pod for each Ingress: `ts-{ingress-name}-{hash}-0`
+- Pod must connect to Tailscale control plane (needs working TLS)
+- Device name format: `{namespace}-{ingress-name}-ingress.{tailnet}.ts.net`
+- IP allocated by Tailscale (100.x.x.x range)
+
+### 01 Client Session Model
+
+Each `.exec()` is a completely new SSH connection:
+- Working directory resets to home
+- Environment variables not preserved
+- Temp files not accessible
+- No shell session state
+
+This is by design (stateless orchestration) but creates friction for K8s workflows that expect file-based manifest application.
+
+### Hidden Dependencies
+
+1. **Tailscale Operator v1.92.4** - Uses images that may have stale CA certs in certain network conditions
+2. **K3s containerd** - Uses `k3s ctr` not `ctr` directly
+3. **LXC bind propagation** - `mount --make-rshared /` required for K3s to work
+
+---
+
+## D. The "To-Do" Stack
+
+### ✅ Completed This Session
+
+1. ✅ nginx ground truth test (HTTP 200 via Tailscale)
+2. ✅ Antigravity deployment with proper config
+3. ✅ Tailscale ingress working
+4. ✅ Case study updated (Phase 5-6 + friction catalog)
+5. ✅ All changes committed and pushed
+
+### Next Steps (For Future Sessions)
+
+1. **Fix k3s-agent-1 TLS issue** - Investigate Proxmox 4 network, check for proxy/firewall intercepting HTTPS
+
+2. **Add GPU passthrough to K3s** - Current deployment has privileged=true but /dev/dri not mounted. For hardware acceleration:
+   ```yaml
+   volumes:
+   - name: dri
+     hostPath:
+       path: /dev/dri
+   volumeMounts:
+   - name: dri
+     mountPath: /dev/dri
+   ```
+
+3. **Create PersistentVolumeClaim for /config** - Current deployment uses emptyDir (ephemeral)
+
+4. **Implement 01 client improvements**:
+   - `writeFile(path, content)` method
+   - `relay(from, to)` for cross-host transfer
+   - Session persistence option
+
+### Technical Debt Introduced
+
+| Debt | Location | Priority |
+|------|----------|----------|
+| ~30 debug scripts in examples/ | `/examples/*.ts` | Low - can clean up later |
+| k3s-agent-1 still has cert issue | Proxmox 4 | Medium - investigate root cause |
+| No persistent storage for Antigravity | K8s deployment | Medium - add PVC |
+| Hardcoded ClusterIPs in some scripts | `/examples/*.ts` | Low - scripts are one-off |
+
+---
+
+## E. Key Files & Artifacts
+
+### Primary Documentation
+
+```
+/config/Antigravity/project-mset-01-client/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+```
+
+This is the **canonical case study** with all discoveries (31 total), Phase 1-6, friction catalog, and final architecture.
+
+### Working Scripts
+
+```
+examples/deploy-antigravity-simple.ts    # kubectl create + patch workflow
+examples/fix-antigravity-ingress.ts      # Cordon agent-1, recreate ingress
+examples/get-real-antigravity-config.ts  # Extract Docker config from CT100
+examples/k3s-phase6-ingress.ts           # Full ingress setup script
+```
+
+### Environment & Secrets
+
+All secrets in Vault (`secrets.enc.json`):
+- `PROXMOX_HOST_1` - IP of Proxmox 1
+- `PROXMOX_HOST_2` - IP of Proxmox 2  
+- `FLEET_SSH_PRIVATE_KEY` - SSH key for all hosts
+- `TAILSCALE_API_KEY` - For device listing API
+
+---
+
+## F. Verification Commands
+
+### Check Antigravity Status
+
+```bash
+pnpm tsx examples/test-antigravity-http.ts
+```
+
+### Check All Tailscale Ingresses
+
+```bash
+pnpm tsx examples/k3s-phase6-ingress.ts
+```
+
+### Fix Ingress if on Wrong Node
+
+```bash
+pnpm tsx examples/fix-antigravity-ingress.ts
+```
+
+---
+
+*Generated: 2026-01-02T17:35 MST*
+*Session Duration: ~6 hours*
+*Outcome: SUCCESS*
```

</details>

---

### Commit: `b214f53`

**Message**: docs: K3s Antigravity SUCCESS - mobile access via Tailscale

```
Author: Shadow Runner
Date: Fri Jan 2 16:44:09 2026 -0700

docs: K3s Antigravity SUCCESS - mobile access via Tailscale

Phase 5: Tailscale Ingress Configuration
- Ground truth verification with nginx (HTTP 200)
- k3s-agent-1 x509 cert issue (discovery #29) - workaround: cordon node
- Antigravity Docker config extracted (discovery #30)
- kubectl apply silent failures (discovery #31) - use create+patch workflow

Phase 6: Friction Catalog
- File persistence across SSH sessions
- Cross-host file transfer gaps
- Large file E2BIG errors
- 01 client improvement recommendations

SUCCESS: Antigravity accessible via cellular on mobile device
Domain: antigravity-antigravity-ingress-ingress.fossa-panga.ts.net


 examples/apply-antigravity-inline.ts               |  87 +++++++
 examples/check-antigravity-ingress.ts              |  67 +++++
 examples/compare-tailscale-proxies.ts              |  67 +++++
 examples/debug-apply.ts                            |  49 ++++
 examples/debug-k3s-nginx.ts                        | 109 ++++++++
 examples/debug-kubectl-apply.ts                    |  89 +++++++
 examples/debug-tailscale-access.ts                 |  73 ++++++
 examples/deploy-antigravity-proper.ts              | 160 ++++++++++++
 examples/deploy-antigravity-simple.ts              |  72 ++++++
 examples/final-verify-nginx.ts                     |  72 ++++++
 examples/fix-antigravity-ingress.ts                |  86 +++++++
 examples/fix-tailscale-cert.ts                     |  76 ++++++
 examples/force-nginx-to-agent2.ts                  |  86 +++++++
 examples/get-real-antigravity-config.ts            | 100 ++++++++
 examples/nginx-proxy-logs.ts                       |  37 +++
 examples/quick-pod-check.ts                        |  27 ++
 examples/recreate-nginx-ingress.ts                 |  56 +++++
 examples/test-antigravity-http.ts                  |  71 ++++++
 examples/test-from-ct100.ts                        |  52 ++++
 examples/test-http-debug-ingress.ts                |  96 +++++++
 examples/test-nginx-tailscale.ts                   |  46 ++++
 examples/verify-and-investigate.ts                 | 157 ++++++++++++
 .../docs/implementation-journey-k3s-homelab.md     | 280 ++++++++++++++++++++-
 packages/providers/provider-tailscale/README.md    |  27 ++
 24 files changed, 2032 insertions(+), 10 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/apply-antigravity-inline.ts b/examples/apply-antigravity-inline.ts
new file mode 100644
index 0000000..2b84eac
--- /dev/null
+++ b/examples/apply-antigravity-inline.ts
@@ -0,0 +1,87 @@
+#!/usr/bin/env npx tsx
+/**
+ * Apply Antigravity manifest inline using kubectl apply with heredoc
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
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runOnP2CT200 = async (cmd: string) => {
+        const r = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .pct(200)
+            .exec(cmd);
+        console.log(`[${r.exitCode}]`, r.stdout || r.stderr || '(no output)');
+        return r;
+    };
+
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Apply Antigravity Manifest Inline                                    ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    // Create deployment using kubectl create
+    console.log('=== Create deployment directly ===');
+
+    // First delete if exists
+    await runOnP2CT200('/usr/local/bin/k3s kubectl delete deployment antigravity -n antigravity 2>&1 || true');
+
+    // Create deployment step by step
+    await runOnP2CT200(`/usr/local/bin/k3s kubectl create deployment antigravity \\
+      --image=docker.io/library/antigravity:alpha-4 \\
+      -n antigravity \\
+      --dry-run=client -o yaml | \\
+    sed 's/imagePullPolicy: Always/imagePullPolicy: Never/' | \\
+    /usr/local/bin/k3s kubectl apply -f - 2>&1`);
+
+    console.log('\n⏳ Waiting 10s for deployment...');
+    await new Promise(r => setTimeout(r, 10000));
+
+    console.log('\n=== Check deployment ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get deployment -n antigravity 2>&1');
+
+    console.log('\n=== Patch with privileged and env ===');
+    await runOnP2CT200(`/usr/local/bin/k3s kubectl patch deployment antigravity -n antigravity --type='json' -p='[
+      {"op": "add", "path": "/spec/template/spec/containers/0/securityContext", "value": {"privileged": true}},
+      {"op": "replace", "path": "/spec/template/spec/containers/0/imagePullPolicy", "value": "Never"},
+      {"op": "add", "path": "/spec/template/spec/containers/0/env", "value": [
+        {"name": "SELKIES_ENCODER", "value": "vah264enc"},
+        {"name": "SELKIES_GPU_TYPE", "value": "intel"},
+        {"name": "LIBVA_DRIVER_NAME", "value": "iHD"},
+        {"name": "DISPLAY", "value": ":1"},
+        {"name": "PUID", "value": "1000"},
+        {"name": "PGID", "value": "1000"},
+        {"name": "TZ", "value": "America/Phoenix"},
+        {"name": "TITLE", "value": "Antigravity-K3s"},
+        {"name": "START_DOCKER", "value": "false"}
+      ]},
+      {"op": "add", "path": "/spec/template/spec/volumes", "value": [
+        {"name": "dshm", "emptyDir": {"medium": "Memory", "sizeLimit": "2Gi"}}
+      ]},
+      {"op": "add", "path": "/spec/template/spec/containers/0/volumeMounts", "value": [
+        {"name": "dshm", "mountPath": "/dev/shm"}
+      ]}
+    ]' 2>&1`);
+
+    console.log('\n⏳ Waiting 30s for pod (rollout)...');
+    await new Promise(r => setTimeout(r, 30000));
+
+    console.log('\n=== Pod status ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get pods -n antigravity -o wide 2>&1');
+
+    console.log('\n=== Pod logs ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl logs -n antigravity -l app=antigravity --tail=20 2>&1');
+}
+
+main().catch(console.error);
diff --git a/examples/check-antigravity-ingress.ts b/examples/check-antigravity-ingress.ts
new file mode 100644
index 0000000..b8b4a55
--- /dev/null
+++ b/examples/check-antigravity-ingress.ts
@@ -0,0 +1,67 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check Antigravity ingress domain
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
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const apiKey = (await vault.resolve('TAILSCALE_API_KEY'))?.value;
+
+    console.log('Checking Antigravity Ingress status...\n');
+
+    const runOnP2CT200 = async (cmd: string) => {
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .pct(200)
+            .exec(cmd);
+        console.log(`[${result.exitCode}]`, result.stdout || result.stderr || '(no output)');
+        return result;
+    };
+
+    console.log('=== Ingresses in antigravity namespace ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get ingress -n antigravity -o wide 2>&1');
+
+    console.log('\n=== All ingresses ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get ingress -A -o wide 2>&1');
+
+    console.log('\n=== Tailscale devices (checking for antigravity) ===');
+    const headers = { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' };
+    const devicesResp = await fetch('https://api.tailscale.com/api/v2/tailnet/-/devices', { headers });
+    if (devicesResp.ok) {
+        const data = await devicesResp.json() as { devices: Array<{ name: string; hostname: string; addresses?: string[] }> };
+        const antigravityDevices = data.devices.filter(d =>
+            d.hostname.toLowerCase().includes('antigravity') ||
+            d.name.toLowerCase().includes('antigravity')
+        );
+
+        if (antigravityDevices.length > 0) {
+            console.log('\n✅ Antigravity Tailscale Ingress device(s) found:');
+            for (const device of antigravityDevices) {
+                console.log(`   Name: ${device.name}`);
+                console.log(`   Hostname: ${device.hostname}`);
+                console.log(`   Addresses: ${device.addresses?.join(', ')}`);
+                console.log('');
+            }
+        } else {
+            console.log('\n⚠️  No Antigravity ingress device found in Tailscale.');
+            console.log('Checking if ingress needs to be created...');
+        }
+    }
+
+    console.log('\n=== Antigravity service ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get svc -n antigravity -o wide 2>&1');
+}
+
+main().catch(console.error);
diff --git a/examples/compare-tailscale-proxies.ts b/examples/compare-tailscale-proxies.ts
new file mode 100644
index 0000000..123aae8
--- /dev/null
+++ b/examples/compare-tailscale-proxies.ts
@@ -0,0 +1,67 @@
+#!/usr/bin/env npx tsx
+/**
+ * Compare working and failing Tailscale proxies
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
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runOnP2CT200 = async (cmd: string) => {
+        const r = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .pct(200)
+            .exec(cmd);
+        console.log(`[${r.exitCode}]`, r.stdout || r.stderr || '(no output)');
+        return r;
+    };
+
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Compare Working vs Failing Tailscale Proxies                         ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    // Check all proxy pods
+    console.log('=== All Tailscale pods ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get pods -n tailscale -o wide 2>&1');
+
+    // Check echo-ingress logs (should be working)
+    console.log('\n=== echo-ingress logs (should be working) ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl logs -n tailscale ts-echo-ingress-bsr9d-0 --tail=10 2>&1');
+
+    // Check antigravity-ingress logs (should be working) 
+    console.log('\n=== antigravity-ingress logs (should be working) ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl logs -n tailscale ts-antigravity-ingress-tgdgt-0 --tail=10 2>&1');
+
+    // Check nginx-ingress logs
+    console.log('\n=== nginx-ingress logs (failing) ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl logs -n tailscale -l tailscale.com/parent-resource=nginx-ingress --tail=10 2>&1');
+
+    // Compare images
+    console.log('\n=== Container images used ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get pods -n tailscale -o jsonpath="{range .items[*]}{.metadata.name}{\"\\t\"}{.spec.containers[0].image}{\"\\n\"}{end}" 2>&1');
+
+    // Check Tailscale operator version
+    console.log('\n=== Tailscale operator image ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get deployment operator -n tailscale -o jsonpath="{.spec.template.spec.containers[0].image}" 2>&1');
+
+    // Check if operator restarted properly 
+    console.log('\n\n=== Operator pod status ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get pods -n tailscale -l app=operator 2>&1');
+
+    // Try to exec into working proxy and check certs
+    console.log('\n=== Check certs inside working echo proxy ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl exec -n tailscale ts-echo-ingress-bsr9d-0 -- ls /etc/ssl/certs 2>&1 | head -5');
+}
+
+main().catch(console.error);
diff --git a/examples/debug-apply.ts b/examples/debug-apply.ts
new file mode 100644
index 0000000..27ab835
--- /dev/null
+++ b/examples/debug-apply.ts
@@ -0,0 +1,49 @@
+#!/usr/bin/env npx tsx
+/**
+ * Debug kubectl apply failure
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
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runOnP2CT200 = async (cmd: string) => {
+        const r = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .pct(200)
+            .exec(cmd);
+        console.log(`[${r.exitCode}]`, r.stdout || r.stderr || '(no output)');
+        return r;
+    };
+
+    console.log('=== Check if yaml file exists ===');
+    await runOnP2CT200('cat /tmp/antigravity-deploy.yaml 2>&1 | head -10');
+
+    console.log('\n=== Check antigravity namespace ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get ns antigravity 2>&1');
+
+    console.log('\n=== All deployments ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get deployments -A 2>&1');
+
+    console.log('\n=== Try apply with verbose ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl apply -f /tmp/antigravity-deploy.yaml -v=5 2>&1 | head -30');
+
+    console.log('\n=== Check pods in antigravity ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get pods -n antigravity 2>&1');
+
+    console.log('\n=== All pods ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get pods -A 2>&1');
+}
+
+main().catch(console.error);
diff --git a/examples/debug-k3s-nginx.ts b/examples/debug-k3s-nginx.ts
new file mode 100644
index 0000000..f9fcf34
--- /dev/null
+++ b/examples/debug-k3s-nginx.ts
@@ -0,0 +1,109 @@
+#!/usr/bin/env npx tsx
+/**
+ * Debug K3s kubectl and properly deploy nginx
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
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runOnP2CT200 = async (cmd: string) => {
+        const r = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .pct(200)
+            .exec(cmd);
+        console.log(`[${r.exitCode}]`, r.stdout || r.stderr || '(no output)');
+        return r;
+    };
+
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Debug K3s Cluster Health                                             ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    console.log('=== K3s service status ===');
+    await runOnP2CT200('systemctl is-active k3s 2>&1');
+
+    console.log('\n=== Node status ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get nodes 2>&1');
+
+    console.log('\n=== All pods ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get pods -A 2>&1');
+
+    console.log('\n=== kubectl version ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl version --short 2>&1');
+
+    console.log('\n╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Deploy Simple Nginx (Step by Step)                                   ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    // Create namespace first
+    console.log('=== Step 1: Create namespace ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl create namespace nginx-test 2>&1 || echo "namespace may exist"');
+
+    // Deploy nginx pod directly
+    console.log('\n=== Step 2: Create nginx deployment ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl create deployment nginx --image=nginx:alpine -n nginx-test 2>&1 || echo "deployment may exist"');
+
+    // Expose service
+    console.log('\n=== Step 3: Expose nginx service ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl expose deployment nginx --port=80 --target-port=80 -n nginx-test 2>&1 || echo "service may exist"');
+
+    console.log('\n⏳ Waiting 10s for pod to start...');
+    await new Promise(r => setTimeout(r, 10000));
+
+    // Check pod
+    console.log('\n=== Step 4: Check pods ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get pods -n nginx-test -o wide 2>&1');
+
+    console.log('\n=== Step 5: Check services ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get svc -n nginx-test 2>&1');
+
+    // Test HTTP from within cluster
+    console.log('\n=== Step 6: Test HTTP from within cluster ===');
+    await runOnP2CT200('curl -sI --connect-timeout 5 $(kubectl get svc nginx -n nginx-test -o jsonpath="{.spec.clusterIP}"):80 2>&1 | head -5');
+
+    // Create Tailscale ingress  
+    console.log('\n=== Step 7: Create Tailscale Ingress ===');
+    const ingressYaml = `apiVersion: networking.k8s.io/v1
+kind: Ingress
+metadata:
+  name: nginx-ingress
+  namespace: nginx-test
+spec:
+  ingressClassName: tailscale
+  rules:
+  - http:
+      paths:
+      - path: /
+        pathType: Prefix
+        backend:
+          service:
+            name: nginx
+            port:
+              number: 80`;
+
+    const b64 = Buffer.from(ingressYaml).toString('base64');
+    await runOnP2CT200(`echo "${b64}" | base64 -d | /usr/local/bin/k3s kubectl apply -f - 2>&1`);
+
+    console.log('\n⏳ Waiting 30s for Tailscale ingress proxy...');
+    await new Promise(r => setTimeout(r, 30000));
+
+    console.log('\n=== Step 8: Check ingress ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get ingress -n nginx-test -o wide 2>&1');
+
+    console.log('\n=== Step 9: Tailscale proxy pods ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get pods -n tailscale 2>&1');
+}
+
+main().catch(console.error);
diff --git a/examples/debug-kubectl-apply.ts b/examples/debug-kubectl-apply.ts
new file mode 100644
index 0000000..5dcb991
--- /dev/null
+++ b/examples/debug-kubectl-apply.ts
@@ -0,0 +1,89 @@
+#!/usr/bin/env npx tsx
+/**
+ * Debug ingress apply - check why it's silent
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
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runOnP2CT200 = async (cmd: string) => {
+        const r = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .pct(200)
+            .exec(cmd);
+        console.log(`[${r.exitCode}]`, r.stdout || r.stderr || '(no output)');
+        return r;
+    };
+
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Debug kubectl apply                                                  ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    // Check if file was created
+    console.log('=== Check yaml file ===');
+    await runOnP2CT200('cat /tmp/nginx-ingress.yaml 2>&1');
+
+    // Try apply with --dry-run first
+    console.log('\n=== Dry run apply ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl apply -f /tmp/nginx-ingress.yaml --dry-run=client -o yaml 2>&1 | head -20');
+
+    // Try apply with verbose flags
+    console.log('\n=== Apply with --v=6 ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl apply -f /tmp/nginx-ingress.yaml --v=6 2>&1 | head -30');
+
+    // Check existing ingresses
+    console.log('\n=== All ingresses in cluster ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get ingress -A 2>&1');
+
+    // Check ingress API resource
+    console.log('\n=== Ingress API resource check ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl api-resources | grep ingress 2>&1');
+
+    // Try creating ingress directly with kubectl create
+    console.log('\n=== Try kubectl create ingress ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl create ingress nginx-ingress --class=tailscale --rule="/*=nginx:80" -n nginx-test 2>&1');
+
+    console.log('\n=== Check ingress now ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get ingress -n nginx-test 2>&1');
+
+    console.log('\n⏳ Waiting 30s for Tailscale proxy...');
+    await new Promise(r => setTimeout(r, 30000));
+
+    console.log('\n=== Final ingress status ===');
+    await runOnP2CT200('/usr/local/bin/k3s kubectl get ingress -n nginx-test -o wide 2>&1');
+
+    console.log('\n=== Tailscale devices (check for nginx) ===');
+    const apiKey = (await vault.resolve('TAILSCALE_API_KEY'))?.value;
+    const resp = await fetch('https://api.tailscale.com/api/v2/tailnet/-/devices', {
+        headers: { 'Authorization': `Bearer ${apiKey}` }
+    });
+    if (resp.ok) {
+        const data = await resp.json() as { devices: Array<{ name: string; hostname: string }> };
+        const nginxDevices = data.devices.filter(d =>
+            d.hostname.toLowerCase().includes('nginx') ||
+            d.name.toLowerCase().includes('nginx')
+        );
+        console.log('\nNginx devices in Tailscale:');
+        if (nginxDevices.length) {
+            for (const d of nginxDevices) {
+                console.log(`  - ${d.name}`);
+            }
+        } else {
+            console.log('  None found (ingress may not have registered yet)');
+        }
```

</details>

---

### Commit: `c3401b2`

**Message**: docs: complete K3s Phase 4 - Antigravity deployment via cross-host transfer

```
Author: Shadow Runner
Date: Fri Jan 2 14:49:06 2026 -0700

docs: complete K3s Phase 4 - Antigravity deployment via cross-host transfer

- Phase 4.3: Documented base image tag discovery failure
- Phase 4.4: Cross-host transfer challenge (P1 cannot SSH to P2)
  - Attempted chunked base64 (E2BIG failure)
  - Discovered FsProvider capabilities
  - Solution: SSH ProxyJump with agent forwarding
- Phase 4.5: Successful deployment verification
- Added extension recommendation for cross-host relay pattern
- Created helper scripts for future use

Key discoveries 24-28 documented with solutions.


 examples/agent-forward-upload.ts                   | 127 +++++++
 examples/build-antigravity.ts                      | 180 ++++++++++
 examples/check-disk-space.ts                       |  91 +++++
 examples/check-tar.ts                              |  70 ++++
 examples/complete-import.ts                        |  77 +++++
 examples/continue-upload.ts                        | 111 +++++++
 examples/cross-host-transfer.ts                    | 170 ++++++++++
 examples/debug-buildah.ts                          |  56 ++++
 examples/debug-import.ts                           |  48 +++
 examples/debug-p1-p2.ts                            |  58 ++++
 examples/debug-tar-import.ts                       |  56 ++++
 examples/diagnose-k3s.ts                           |  53 +++
 examples/expand-ct200-disk.ts                      | 129 +++++++
 examples/export-import-antigravity.ts              | 189 +++++++++++
 examples/find-selkies-tags.ts                      |  59 ++++
 examples/fix-deployment.ts                         |  59 ++++
 examples/fix-k3s-import.ts                         | 131 ++++++++
 examples/full-transfer.ts                          |  89 +++++
 examples/k3s-authkey-deploy.ts                     | 122 +++++++
 examples/k3s-authkey-operator.ts                   | 136 ++++++++
 examples/k3s-build-antigravity.ts                  | 178 ++++++++++
 examples/k3s-build-background.ts                   | 123 +++++++
 examples/k3s-buildah-build.ts                      | 144 ++++++++
 examples/k3s-buildah-fixed.ts                      | 134 ++++++++
 examples/k3s-check-build.ts                        | 101 ++++++
 examples/k3s-check-clock.ts                        |  65 ++++
 examples/k3s-check-credentials.ts                  |  56 ++++
 examples/k3s-check-disk.ts                         |  77 +++++
 examples/k3s-check-helm.ts                         |  51 +++
 examples/k3s-check-oauth.ts                        |  79 +++++
 examples/k3s-clean-install.ts                      |  77 +++++
 examples/k3s-clusterissuer-b64.ts                  |  77 +++++
 examples/k3s-configure-tailscale-acl.ts            | 127 +++++++
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/agent-forward-upload.ts b/examples/agent-forward-upload.ts
new file mode 100644
index 0000000..5790d9a
--- /dev/null
+++ b/examples/agent-forward-upload.ts
@@ -0,0 +1,127 @@
+#!/usr/bin/env npx tsx
+/**
+ * Upload using SSH agent forwarding
+ * 
+ * Strategy: Use -A to forward the SSH agent through the hops
+ */
+
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+import { statSync, writeFileSync, unlinkSync, chmodSync } from 'node:fs';
+import { execSync, spawn } from 'node:child_process';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const LOCAL_TAR = '/tmp/antigravity-relay.tar';
+
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const sshKey = (await vault.resolve('FLEET_SSH_PRIVATE_KEY'))?.value;
+
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Upload via SSH ProxyJump + Agent Forwarding                          ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    // Write SSH key to temp file
+    const keyPath = '/tmp/upload_ssh_key';
+    writeFileSync(keyPath, sshKey!, { mode: 0o600 });
+
+    const localSize = statSync(LOCAL_TAR).size;
+    console.log(`Local file: ${LOCAL_TAR} (${(localSize / 1024 / 1024 / 1024).toFixed(2)} GB)`);
+
+    console.log('\n=== Setting up SSH agent ===');
+
+    // Start ssh-agent and add key
+    try {
+        // Kill any existing agent
+        try { execSync('pkill ssh-agent 2>/dev/null || true'); } catch { }
+
+        // Start new agent
+        const agentOutput = execSync('ssh-agent -s').toString();
+        const sockMatch = agentOutput.match(/SSH_AUTH_SOCK=([^;]+)/);
+        const pidMatch = agentOutput.match(/SSH_AGENT_PID=(\d+)/);
+
+        if (!sockMatch || !pidMatch) {
+            throw new Error('Failed to parse ssh-agent output');
+        }
+
+        process.env.SSH_AUTH_SOCK = sockMatch[1];
+        process.env.SSH_AGENT_PID = pidMatch[1];
+
+        console.log(`Agent started: PID=${pidMatch[1]}`);
+
+        // Add key to agent
+        execSync(`ssh-add ${keyPath}`, { stdio: 'inherit' });
+        console.log('Key added to agent');
+
+    } catch (error) {
+        console.error('Agent setup failed:', error);
+        process.exit(1);
+    }
+
+    console.log('\n=== Streaming via ProxyJump with agent forwarding ===');
+    console.log('⏳ This will take ~10 minutes for 3.3GB...\n');
+
+    const startTime = Date.now();
+
+    try {
+        // Use ProxyJump (-J) with agent forwarding (-A)
+        // This allows P1 to authenticate to P2 using the forwarded key
+        console.log('Step 1: Streaming to P2 host...');
+
+        const cmd = `cat ${LOCAL_TAR} | ssh -A -o StrictHostKeyChecking=no -J root@${jumpBox} root@${proxmox2} 'cat > /tmp/antigravity-alpha4.tar'`;
+        console.log(`Command: ${cmd}\n`);
+
+        execSync(cmd, { stdio: 'inherit' });
+
+        const part1Time = ((Date.now() - startTime) / 1000).toFixed(0);
+        console.log(`\n✓ Streamed to P2 host in ${part1Time}s`);
+
+        console.log('\nStep 2: Pushing into CT 200...');
+        execSync(
+            `ssh -A -o StrictHostKeyChecking=no -J root@${jumpBox} root@${proxmox2} 'pct push 200 /tmp/antigravity-alpha4.tar /tmp/antigravity-alpha4.tar'`,
+            { stdio: 'inherit' }
+        );
+
+        console.log('\nStep 3: Verifying in CT 200...');
+        execSync(
+            `ssh -A -o StrictHostKeyChecking=no -J root@${jumpBox} root@${proxmox2} 'pct exec 200 -- ls -lh /tmp/antigravity-alpha4.tar'`,
+            { stdio: 'inherit' }
+        );
+
+        console.log('\nStep 4: Importing into K3s containerd...');
+        execSync(
+            `ssh -A -o StrictHostKeyChecking=no -J root@${jumpBox} root@${proxmox2} 'pct exec 200 -- /usr/local/bin/k3s ctr images import /tmp/antigravity-alpha4.tar 2>&1'`,
+            { stdio: 'inherit' }
+        );
+
+        console.log('\nStep 5: Verifying import...');
+        execSync(
+            `ssh -A -o StrictHostKeyChecking=no -J root@${jumpBox} root@${proxmox2} 'pct exec 200 -- /usr/local/bin/k3s ctr images ls 2>&1 | grep -i antigravity'`,
+            { stdio: 'inherit' }
+        );
+
+        const totalTime = ((Date.now() - startTime) / 1000).toFixed(0);
+        console.log(`\n✅ Transfer complete in ${totalTime}s!`);
+
+    } catch (error) {
+        console.error('Transfer failed:', error);
+    } finally {
+        // Cleanup
+        try { unlinkSync(keyPath); } catch { }
+        try { execSync(`kill ${process.env.SSH_AGENT_PID} 2>/dev/null`); } catch { }
+    }
+
+    console.log('\n╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║                     ✅ COMPLETE                                        ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝');
+}
+
+main().catch(err => {
+    console.error('Error:', err);
+    process.exit(1);
+});
diff --git a/examples/build-antigravity.ts b/examples/build-antigravity.ts
new file mode 100644
index 0000000..c802d55
--- /dev/null
+++ b/examples/build-antigravity.ts
@@ -0,0 +1,180 @@
+#!/usr/bin/env npx tsx
+/**
+ * Build Antigravity container image on K3s server (CT 200)
+ * 
+ * This script:
+ * 1. Copies the Dockerfile to CT 200
+ * 2. Builds the image using buildah
+ * 3. Imports the image into K3s containerd
+ * 4. Updates the Kubernetes deployment
+ * 
+ * Usage: pnpm tsx examples/build-antigravity.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+import fs from 'node:fs';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const DOCKERFILE_PATH = path.join(projectRoot, 'packages/tooling/antigravity-deployment/Dockerfile');
+const IMAGE_NAME = 'localhost/antigravity:latest';
+
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Build Antigravity Container Image on K3s Server                      ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    console.log(`JumpBox: ${jumpBox}`);
+    console.log(`Proxmox 2: ${proxmox2}`);
+    console.log(`Image: ${IMAGE_NAME}\n`);
+
+    if (!jumpBox || !proxmox2) {
+        console.error('❌ Required hosts not found in vault');
+        return;
+    }
+
+    // Read Dockerfile content
+    const dockerfile = fs.readFileSync(DOCKERFILE_PATH, 'utf-8');
+    console.log(`Dockerfile size: ${dockerfile.length} bytes`);
+
+    const runOnP2Host = async (cmd: string, description: string) => {
+        console.log(`\n--- ${description} ---`);
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+
+        console.log('Exit:', result.exitCode);
+        if (result.stdout) console.log(result.stdout);
+        if (result.stderr && result.exitCode !== 0) console.log('STDERR:', result.stderr);
+        return result;
+    };
+
+    const runInsideCT200 = async (cmd: string, description: string) => {
+        console.log(`\n--- ${description} ---`);
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec 200 -- sh -c '${cmd.replace(/'/g, "'\\''")}'`);
+
+        console.log('Exit:', result.exitCode);
+        if (result.stdout) console.log(result.stdout);
+        if (result.stderr && result.exitCode !== 0) console.log('STDERR:', result.stderr);
+        return result;
+    };
+
+    // Step 1: Check current disk space
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+    console.log('                     STEP 1: VERIFY DISK SPACE');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+    await runInsideCT200('df -h / | tail -1', 'Current disk space');
+
+    // Step 2: Check if buildah is available
+    console.log('\n═══════════════════════════════════════════════════════════════════════════');
+    console.log('                     STEP 2: VERIFY BUILD TOOLS');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+    const buildahCheck = await runInsideCT200('which buildah 2>&1 || echo "NOT FOUND"', 'Check buildah');
+
+    if (buildahCheck.stdout?.includes('NOT FOUND')) {
+        console.log('Installing buildah...');
+        await runInsideCT200('apt-get update && apt-get install -y buildah', 'Install buildah');
+    }
+
+    // Step 3: Create build directory and copy Dockerfile
+    console.log('\n═══════════════════════════════════════════════════════════════════════════');
+    console.log('                     STEP 3: PREPARE BUILD CONTEXT');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+
+    await runInsideCT200('mkdir -p /root/antigravity-build', 'Create build directory');
+
+    // Encode Dockerfile as base64 to safely transfer
+    const dockerfileB64 = Buffer.from(dockerfile).toString('base64');
+    await runInsideCT200(
+        `echo "${dockerfileB64}" | base64 -d > /root/antigravity-build/Dockerfile`,
+        'Copy Dockerfile'
+    );
+    await runInsideCT200('head -5 /root/antigravity-build/Dockerfile', 'Verify Dockerfile');
+
+    // Step 4: Build the image
+    console.log('\n═══════════════════════════════════════════════════════════════════════════');
+    console.log('                     STEP 4: BUILD CONTAINER IMAGE');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+    console.log('⏳ This will take several minutes...\n');
+
+    const buildResult = await runInsideCT200(
+        `cd /root/antigravity-build && buildah bud --format docker -t ${IMAGE_NAME} . 2>&1`,
+        'Build image with buildah'
+    );
+
+    if (buildResult.exitCode !== 0) {
+        console.error('❌ Build failed!');
+        return;
+    }
+
+    // Step 5: Export image to OCI format
+    console.log('\n═══════════════════════════════════════════════════════════════════════════');
+    console.log('                     STEP 5: EXPORT IMAGE FOR K3S');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+
+    await runInsideCT200(
+        `buildah push ${IMAGE_NAME} oci-archive:/root/antigravity-build/antigravity.tar`,
+        'Export to OCI archive'
+    );
+
+    // Step 6: Import into K3s containerd
+    console.log('\n═══════════════════════════════════════════════════════════════════════════');
+    console.log('                     STEP 6: IMPORT INTO K3S CONTAINERD');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+
+    await runInsideCT200(
+        'k3s ctr images import /root/antigravity-build/antigravity.tar',
+        'Import into containerd'
+    );
+
+    await runInsideCT200(
+        'k3s ctr images ls | grep antigravity',
+        'Verify image in containerd'
+    );
+
+    // Step 7: Update Kubernetes deployment (if exists)
+    console.log('\n═══════════════════════════════════════════════════════════════════════════');
+    console.log('                     STEP 7: UPDATE KUBERNETES DEPLOYMENT');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+
+    await runInsideCT200(
+        `export KUBECONFIG=/etc/rancher/k3s/k3s.yaml && k3s kubectl set image deployment/antigravity antigravity=${IMAGE_NAME} -n antigravity 2>&1 || echo "Deployment not found or not ready"`,
+        'Update deployment image'
+    );
+
+    await runInsideCT200(
+        'export KUBECONFIG=/etc/rancher/k3s/k3s.yaml && k3s kubectl get pods -n antigravity 2>&1 || echo "No pods in antigravity namespace"',
+        'Check pods'
+    );
+
+    // Step 8: Cleanup
+    console.log('\n═══════════════════════════════════════════════════════════════════════════');
+    console.log('                     STEP 8: FINAL STATUS');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+
+    await runInsideCT200('df -h / | tail -1', 'Disk usage after build');
+    await runInsideCT200('du -sh /root/antigravity-build', 'Build directory size');
+
+    console.log('\n╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║                     ✅ BUILD COMPLETE                                  ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝');
+}
+
+main().catch(err => {
+    console.error('Error:', err);
+    process.exit(1);
+});
diff --git a/examples/check-disk-space.ts b/examples/check-disk-space.ts
new file mode 100644
index 0000000..b127914
--- /dev/null
+++ b/examples/check-disk-space.ts
@@ -0,0 +1,91 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check disk space on Proxmox-2 and its LXC containers
+ * 
+ * Usage: pnpm tsx examples/check-disk-space.ts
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
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   Disk Space Analysis for Proxmox-2 and LXC Containers                 ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    console.log(`JumpBox: ${jumpBox}`);
+    console.log(`Proxmox 2: ${proxmox2}\n`);
+
+    if (!jumpBox || !proxmox2) {
+        console.error('❌ Required hosts not found in vault');
+        return;
+    }
+
+    const runOnP2 = async (cmd: string, description: string) => {
+        console.log(`\n--- ${description} ---`);
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+
+        if (result.stdout) console.log(result.stdout);
+        if (result.stderr && result.exitCode !== 0) console.log('STDERR:', result.stderr);
+        return result;
+    };
+
+    // 1. Check Proxmox-2 host disk space
+    await runOnP2('df -h', 'Proxmox-2 Host Disk Space (df -h)');
+
+    // 2. Check LVM storage info
+    await runOnP2('vgs 2>&1', 'LVM Volume Groups (vgs)');
+    await runOnP2('lvs -o lv_name,vg_name,lv_size,data_percent,pool_lv 2>&1', 'LVM Logical Volumes (lvs)');
+
+    // 3. List LXC containers
+    await runOnP2('pct list', 'LXC Containers on Proxmox-2');
+
+    // 4. Get container configs with disk size
+    await runOnP2(`
+        for id in $(pct list 2>/dev/null | tail -n +2 | awk '{print $1}'); do
+            echo "=== Container $id ==="
+            pct config $id 2>/dev/null | grep -E '^(rootfs|mp[0-9]|hostname|memory)' || echo "(no config)"
+        done
+    `, 'Container Disk Configurations');
+
+    // 5. Check disk usage INSIDE the K3s server container (CT 200)
+    await runOnP2('pct exec 200 -- df -h 2>&1', 'CT 200 Internal Disk Usage (df -h)');
+
+    // 6. Check K3s and container storage
+    await runOnP2('pct exec 200 -- du -sh /var/lib/rancher 2>&1 || echo "No rancher dir"', 'CT 200 Rancher/K3s Storage');
+    await runOnP2('pct exec 200 -- du -sh /var/lib/containers 2>&1 || echo "No containers dir"', 'CT 200 Buildah/Containers Storage');
+
+    // 7. Check largest directories in CT 200
+    await runOnP2('pct exec 200 -- du -sh /* 2>/dev/null | sort -hr | head -10', 'CT 200 Largest Directories');
+
+    // 8. Free space summary
+    console.log('\n═══════════════════════════════════════════════════════════════════════════');
+    console.log('                              SUMMARY');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+
+    const vgFree = await runOnP2('vgs --noheadings -o vg_name,vg_free 2>&1 | head -5', 'VG Free Space Available');
+
+    const ct200Free = await runOnP2('pct exec 200 -- df -h / 2>&1 | tail -1', 'CT 200 Root Filesystem Free');
+
+    console.log('\n═══════════════════════════════════════════════════════════════════════════');
+    console.log('                         Analysis Complete');
+    console.log('═══════════════════════════════════════════════════════════════════════════');
+}
+
+main().catch(err => {
+    console.error('Error:', err);
+    process.exit(1);
+});
diff --git a/examples/check-tar.ts b/examples/check-tar.ts
new file mode 100644
index 0000000..2aad4ef
--- /dev/null
+++ b/examples/check-tar.ts
@@ -0,0 +1,70 @@
+#!/usr/bin/env npx tsx
+/**
+ * Simple check - does tar exist in CT 200?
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
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    const runOnP2Host = async (cmd: string) => {
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+        return result;
+    };
+
+    // Step 1: Check tar on P2 host
+    console.log('Checking tar locations...\n');
+
+    let result = await runOnP2Host('ls -lh /tmp/antigravity-alpha4.tar 2>&1');
+    console.log('P2 Host /tmp:', result.stdout || result.stderr);
+
+    // Step 2: Check tar in CT 200
+    result = await runOnP2Host('pct exec 200 -- ls -lh /tmp/antigravity-alpha4.tar 2>&1');
+    console.log('CT 200 /tmp:', result.stdout || result.stderr);
+
+    // Step 3: If tar exists on P2 but not CT 200, the push is failing
+    // Let's try copying differently - cat through pct
+    if (result.stdout?.includes('No such file')) {
+        console.log('\n⚠️ Tar not in CT 200. Trying alternative copy method...');
+
+        // Check disk space first
+        result = await runOnP2Host('pct exec 200 -- df -h / 2>&1 | tail -1');
+        console.log('CT 200 disk:', result.stdout);
+
+        // Try direct cat pipe
+        result = await runOnP2Host('cat /tmp/antigravity-alpha4.tar | pct exec 200 -- sh -c "cat > /tmp/antigravity-alpha4.tar" 2>&1');
+        console.log('Cat pipe result:', result.exitCode, result.stdout || result.stderr);
+
+        // Verify
+        result = await runOnP2Host('pct exec 200 -- ls -lh /tmp/antigravity-alpha4.tar 2>&1');
+        console.log('After copy:', result.stdout || result.stderr);
+    }
+
+    // Step 4: Try import if tar exists
+    result = await runOnP2Host('pct exec 200 -- ls /tmp/antigravity-alpha4.tar 2>&1');
+    if (result.exitCode === 0) {
+        console.log('\n✅ Tar exists in CT 200! Attempting import...');
+        result = await runOnP2Host('pct exec 200 -- /usr/local/bin/k3s ctr images import /tmp/antigravity-alpha4.tar 2>&1');
+        console.log('Import exit:', result.exitCode);
+        console.log('Import output:', result.stdout || result.stderr);
+
+        // Check images
+        result = await runOnP2Host('pct exec 200 -- /usr/local/bin/k3s ctr images ls 2>&1 | grep antigravity');
+        console.log('Antigravity in containerd:', result.stdout || 'NOT FOUND');
+    }
+}
+
+main().catch(console.error);
diff --git a/examples/complete-import.ts b/examples/complete-import.ts
new file mode 100644
index 0000000..0f4c339
--- /dev/null
+++ b/examples/complete-import.ts
@@ -0,0 +1,77 @@
+#!/usr/bin/env npx tsx
+/**
```

</details>

---

### Commit: `d724e53`

**Message**: docs: add Phase 3.4 - Project Titan historical context and K3s evolution path

```
Author: Shadow Runner
Date: Fri Jan 2 10:01:40 2026 -0700

docs: add Phase 3.4 - Project Titan historical context and K3s evolution path

- Discovery 18: Titan was BLOCKED 2025-11-28 (Proxmox 2 host overload)
- Discovery 19: antigravity-deployment Dockerfile is from alpha-4
- Discovery 20: Production instances 1-2 online on Proxmox 1
- Document why K3s simplifies the Triple Sidecar topology


 .../docs/implementation-journey-k3s-homelab.md     | 81 +++++++++++++++++++++-
 1 file changed, 79 insertions(+), 2 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index e750e13..fe32958 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -2337,6 +2337,83 @@ systemctl restart k3s
 
 ---
 
-*Last Updated: 2026-01-02T09:45*
-*Status: Phase 3.3 complete. Agent deployed on P4. Services running. API server may need additional startup time.*
+### Phase 3.4: Historical Context — Project Titan and the Path to K3s
+
+**Date**: 2026-01-02 16:59
+
+During this investigation, we researched the conversation history to understand the Cloudflare/Tailscale/Antigravity deployment architecture. This revealed **Project Titan** — the foundational Docker Compose deployment that preceded the K3s approach.
+
+#### Discovery 18: Project Titan Was Blocked
+
+**Location**: `/config/Antigravity/project-titan/`
+
+**Status as of 2025-11-28**: `BLOCKED (Host Infrastructure)`
+
+The Singularity Mode verification (autonomous self-improvement) was never completed due to:
+- Proxmox 2 host overload (225+ load average)
+- 9+ SSH commands hanging for 20-40 minutes
+- Unable to verify container state
+
+#### Project Titan Architecture (For Reference)
+
+The Docker Compose template (`templates/docker-compose.yml.tpl`) defined a **Triple Sidecar Network Topology**:
+
+| Service | Image | Purpose |
+|---------|-------|---------|
+| `egress` | `linuxserver/wireguard` | Routes outbound traffic via Cloudflare WARP |
+| `app` | `antigravity:latest` | Antigravity IDE on Selkies webtop |
+| `sidecar` | `sidecar:latest` | Mission Control for agent artifacts |
+| `tailscale` | `tailscale/tailscale` | Secure inbound mesh network |
+| `ingress` | `caddy-tailscale` | Reverse proxy with Cloudflare DNS |
+
+**Key Pattern**: Network mode chaining (`network_mode: service:egress`)
+
+#### Discovery 19: The Reverse-Engineered Dockerfile is Canonical
+
+**Located at**: `packages/tooling/antigravity-deployment/Dockerfile`
+
+This Dockerfile was reverse-engineered from `antigravity:alpha-4` by inspecting image layers (`docker history --no-trunc`). It's now the canonical build process:
+
+```dockerfile
+FROM lscr.io/linuxserver/baseimage-selkies:ubuntu-noble
+# Installs: dbus-x11, libgtk-3-0, libnss3, firefox-esr
+# Adds Google's Antigravity apt repository
+# Configures Openbox kiosk or XFCE desktop
+```
+
+**Validation**: The `@mset/antigravity-deployment` package README confirms:
+> "Dockerfile: Reconstructed build process for `antigravity:alpha-4`."
+
+#### Discovery 20: Production Antigravity Instances on Proxmox 1
+
+**Source**: `docs/research/01-client-antigravity-audit.md` (2025-12-29)
+
+| Instance | Status | Tailscale IP |
+|----------|--------|--------------|
+| antigravity-1 | ✅ Online | 100.75.155.121 |
+| antigravity-2 | ✅ Online | 100.103.122.101 |
+| antigravity-3 | ❌ Offline | 100.104.138.95 |
+| antigravity-4 | ❌ Offline | 100.112.56.29 |
+
+These are running on **Proxmox 1, LXC 100** using the Docker Compose pattern.
+
+#### Why K3s is the Evolution
+
+The user noted: *"I decided to hold off because the network topology would be much simpler with Kubernetes"*
+
+| Aspect | Docker Compose (Titan) | K3s (Current) |
+|--------|------------------------|---------------|
+| Network complexity | 5-service sidecar chain | Native CNI (flannel) |
+| WARP egress | Per-container config | Single egress node |
+| Tailscale mesh | Container per stack | Host-level or sidecar |
+| Scaling | Manual compose up | `kubectl scale` |
+| Health | Docker health checks | Kubernetes probes |
+| Self-healing | `restart: unless-stopped` | Native pod restart |
+
+**Conclusion**: K3s provides the same isolation/networking goals with less configuration overhead. The Antigravity workload can be deployed as a Kubernetes Deployment with Tailscale as a DaemonSet, simplifying the "Triple Sidecar" pattern to native Kubernetes resources.
+
+---
+
+*Last Updated: 2026-01-02T10:00*
+*Status: Phase 3.4 complete. Project Titan historical context documented. K3s evolution path established.*
 
```

</details>

---

### Commit: `e323d26`

**Message**: docs: update K3s case study Phase 3 - post-switch network investigation and P4 agent deployment

```
Author: Shadow Runner
Date: Fri Jan 2 09:46:36 2026 -0700

docs: update K3s case study Phase 3 - post-switch network investigation and P4 agent deployment

- Added case-studies-index.md bridging archaeology docs to impl journeys
- Phase 3.1: Network verification after switch replacement
- Phase 3.2: Pre-staged template via internal network (113MB/s)
- Phase 3.3: Deployed K3s agent on Proxmox 4 (CT 202)
- Discovery 15-17: NIC missed packets, cluster state, mount --make-rshared
- Created diagnostic and deployment scripts


 examples/check-inventory.ts                        |  90 +++++++++++
 examples/k3s-agent2-debian.ts                      | 112 +++++++++++++
 examples/k3s-alpine-deploy.ts                      | 135 ++++++++++++++++
 examples/k3s-bring-online.ts                       |  87 ++++++++++
 examples/k3s-check-resources.ts                    |  66 ++++++++
 examples/k3s-copy-template.ts                      | 140 ++++++++++++++++
 examples/k3s-deep-network-diag.ts                  | 104 ++++++++++++
 examples/k3s-deploy-agent-p4.ts                    | 174 ++++++++++++++++++++
 examples/k3s-diagnose-cluster.ts                   |  95 +++++++++++
 examples/k3s-diagnose-proxmox4.ts                  |  72 +++++++++
 examples/k3s-final-verify.ts                       |  55 +++++++
 examples/k3s-fix-agent2.ts                         | 125 +++++++++++++++
 examples/k3s-fix-cluster.ts                        |  82 ++++++++++
 examples/k3s-fix-r8169.ts                          |  90 +++++++++++
 examples/k3s-fix-server.ts                         |  68 ++++++++
 examples/k3s-fix-template.ts                       |  81 ++++++++++
 examples/k3s-health-check.ts                       |  85 ++++++++++
 examples/k3s-http-deploy.ts                        | 139 ++++++++++++++++
 examples/k3s-https-diag.ts                         |  80 +++++++++
 examples/k3s-multinode-deploy.ts                   | 161 +++++++++++++++++++
 examples/k3s-network-diag.ts                       | 105 ++++++++++++
 examples/k3s-prestage-template.ts                  |  88 ++++++++++
 examples/k3s-proxmox4-deploy.ts                    | 135 ++++++++++++++++
 examples/k3s-quick-status.ts                       |  38 +++++
 examples/k3s-recreate-agent2.ts                    | 122 ++++++++++++++
 examples/k3s-verify-template.ts                    |  77 +++++++++
 examples/k3s-wget-deploy.ts                        | 121 ++++++++++++++
 examples/network-deep-diag.ts                      |  89 +++++++++++
 examples/network-stability-test.ts                 |  75 +++++++++
 .../docs/implementation-journey-k3s-homelab.md     | 178 +++++++++++++++++++++
 30 files changed, 3069 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/check-inventory.ts b/examples/check-inventory.ts
new file mode 100644
index 0000000..04d1c6d
--- /dev/null
+++ b/examples/check-inventory.ts
@@ -0,0 +1,90 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check LXC containers on all Proxmox hosts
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
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const hosts = [
+        { name: 'Proxmox 2', secret: 'PROXMOX_HOST_2' },
+        { name: 'Proxmox 3', secret: 'PROXMOX_HOST_3' },
+        { name: 'Proxmox 4', secret: 'PROXMOX_HOST_4' },
+    ];
+
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   LXC Container Inventory                                               ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    for (const host of hosts) {
+        const hostAddr = (await vault.resolve(host.secret))?.value;
+        if (!hostAddr) {
+            console.log(`📍 ${host.name}: ❌ No address found\n`);
+            continue;
+        }
+
+        console.log(`📍 ${host.name} (${hostAddr}):`);
+        try {
+            const result = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(hostAddr, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec('pct list 2>&1');
+
+            if (result.stdout?.trim()) {
+                console.log(result.stdout);
+            } else {
+                console.log('   (no containers)\n');
+            }
+        } catch (e: any) {
+            console.log(`   ❌ Error: ${e.message}\n`);
+        }
+    }
+
+    // Also check if there's a K3s server anywhere
+    console.log('═══ K3s Service Status ═══\n');
+
+    for (const host of hosts) {
+        const hostAddr = (await vault.resolve(host.secret))?.value;
+        if (!hostAddr) continue;
+
+        console.log(`📍 ${host.name}:`);
+        try {
+            // Check for any running containers and their K3s status
+            const containers = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(hostAddr, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec('pct list 2>/dev/null | grep -v VMID | awk "{print \\$1}" | head -3');
+
+            const ctIds = containers.stdout?.trim().split('\n').filter(Boolean) || [];
+
+            for (const ctId of ctIds) {
+                const status = await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(hostAddr, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec(`pct exec ${ctId} -- sh -c "systemctl is-active k3s 2>/dev/null || service k3s status 2>/dev/null | head -1 || echo 'no k3s'" 2>&1 | head -1`);
+                console.log(`   CT ${ctId}: ${status.stdout?.trim() || 'unknown'}`);
+            }
+
+            if (ctIds.length === 0) {
+                console.log('   (no containers)');
+            }
+        } catch (e: any) {
+            console.log(`   ❌ Error: ${e.message}`);
+        }
+        console.log('');
+    }
+
+    console.log('═══ INVENTORY COMPLETE ═══');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-agent2-debian.ts b/examples/k3s-agent2-debian.ts
new file mode 100644
index 0000000..e2d081a
--- /dev/null
+++ b/examples/k3s-agent2-debian.ts
@@ -0,0 +1,112 @@
+#!/usr/bin/env npx tsx
+/**
+ * Deploy K3s agent 2 on Proxmox 4 using Debian 12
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
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const proxmox4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    const runOn = async (target: string, cmd: string) => {
+        return mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(target, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    const runIn = async (target: string, vmid: number, cmd: string) => {
+        const escaped = cmd.replace(/"/g, '\\"').replace(/\$/g, '\\$');
+        return runOn(target, `pct exec ${vmid} -- bash -c "${escaped}"`);
+    };
+
+    console.log('=== Deploy Agent 2 on Proxmox 4 with Debian 12 ===\n');
+
+    // Download Debian 12 (using exact name from available list)
+    console.log('1. Downloading Debian 12...');
+    const dl = await runOn(proxmox4!, 'pveam download local debian-12-standard_12.12-1_amd64.tar.zst 2>&1');
+    console.log(`   Result: ${dl.stdout?.includes('successfully') || dl.exitCode === 0 ? '✅' : dl.stdout?.substring(0, 150)}`);
+
+    // Check templates
+    const templates = await runOn(proxmox4!, 'pveam list local');
+    console.log('\n2. Templates now:');
+    console.log(templates.stdout);
+
+    const tplLine = templates.stdout?.split('\n').find(l => l.includes('debian-12'));
+    const tplPath = tplLine?.trim().split(/\s+/)[0];
+
+    if (!tplPath) {
+        console.log('❌ No Debian template found');
+        return;
+    }
+    console.log(`   Using: ${tplPath}`);
+
+    // Get server info
+    const tokenResult = await runIn(proxmox2!, 200, 'cat /var/lib/rancher/k3s/server/node-token');
+    const k3sToken = tokenResult.stdout?.trim();
+    const ipResult = await runIn(proxmox2!, 200, "ip route get 8.8.8.8 | grep -oP 'src \\K[^ ]+'");
+    const serverIp = ipResult.stdout?.trim();
+    console.log(`\n3. Server: ${serverIp}`);
+
+    // Deploy
+    console.log('\n4. Deploying k3s-agent-2...');
+    await runOn(proxmox4!, 'pct stop 202 --force 2>/dev/null; pct destroy 202 --force 2>/dev/null');
+    await new Promise(r => setTimeout(r, 2000));
+
+    const K3S_LXC_CONFIG = [
+        'lxc.apparmor.profile: unconfined',
+        'lxc.cgroup.devices.allow: a',
+        'lxc.cap.drop:',
+        'lxc.mount.auto: "proc:rw sys:rw"',
+    ];
+
+    const createCmd = `pct create 202 ${tplPath} --hostname k3s-agent-2 --cores 2 --memory 2048 --swap 0 --rootfs local-lvm:8 --net0 name=eth0,bridge=vmbr0,ip=dhcp --nameserver 8.8.8.8 --unprivileged 0 --features nesting=1,fuse=1,mknod=1,keyctl=1 --onboot 1`;
+    const create = await runOn(proxmox4!, createCmd);
+    console.log(`   Create: ${create.exitCode === 0 ? '✅' : '❌ ' + create.stdout}`);
+
+    for (const line of K3S_LXC_CONFIG) {
+        await runOn(proxmox4!, `echo '${line}' >> /etc/pve/lxc/202.conf`);
+    }
+
+    await runOn(proxmox4!, 'pct start 202');
+    console.log('   ⏳ Waiting 30s...');
+    await new Promise(r => setTimeout(r, 30000));
+
+    await runIn(proxmox4!, 202, '[ -e /dev/kmsg ] || ln -s /dev/console /dev/kmsg');
+    await runIn(proxmox4!, 202, 'mount --make-rshared /');
+
+    console.log('   📦 Installing packages...');
+    await runIn(proxmox4!, 202, 'apt-get update -qq && apt-get install -y -qq curl iptables 2>/dev/null');
+
+    console.log('   🚀 Installing K3s agent...');
+    const installCmd = `curl -sfL https://get.k3s.io | K3S_URL="https://${serverIp}:6443" K3S_TOKEN="${k3sToken}" sh -s - agent --kubelet-arg="feature-gates=KubeletInUserNamespace=true" 2>&1 | tail -5`;
+    const install = await runIn(proxmox4!, 202, installCmd);
+    console.log(install.stdout);
+
+    // Wait
+    console.log('\n5. Waiting 45s for join...');
+    await new Promise(r => setTimeout(r, 45000));
+
+    // Final check
+    console.log('\n=== CLUSTER STATUS ===');
+    const nodes = await runIn(proxmox2!, 200, 'k3s kubectl get nodes -o wide');
+    console.log(nodes.stdout || 'No nodes');
+
+    const readyCount = nodes.stdout?.split('\n').filter(l => l.includes('Ready')).length || 0;
+    if (readyCount >= 3) {
+        console.log('\n🎉🎉🎉 3-NODE CLUSTER RUNNING! 🎉🎉🎉');
+    } else {
+        console.log(`\nNodes ready: ${readyCount}/3`);
+    }
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-alpine-deploy.ts b/examples/k3s-alpine-deploy.ts
new file mode 100644
index 0000000..1e93c62
--- /dev/null
+++ b/examples/k3s-alpine-deploy.ts
@@ -0,0 +1,135 @@
+#!/usr/bin/env npx tsx
+/**
+ * Quick r8169 fix and deploy - simplified version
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
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const proxmox4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    const runOn = async (target: string, cmd: string) => {
+        return mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(target, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    const runIn = async (target: string, vmid: number, cmd: string) => {
+        const escaped = cmd.replace(/"/g, '\\"').replace(/\$/g, '\\$');
+        return runOn(target, `pct exec ${vmid} -- bash -c "${escaped}"`);
+    };
+
+    console.log('=== Quick r8169 Fix & Deploy ===\n');
+
+    // 1. Apply NIC fixes
+    console.log('1. Applying NIC fixes...');
+    await runOn(proxmox4!, 'ethtool --set-eee enp1s0 eee off 2>/dev/null || true');
+    await runOn(proxmox4!, 'ethtool -s enp1s0 wol d 2>/dev/null || true');
+    console.log('   EEE and WoL disabled');
+
+    // 2. Check current link
+    const link = await runOn(proxmox4!, 'ethtool enp1s0 | grep -E "Link|Speed"');
+    console.log(`   ${link.stdout?.trim()}`);
+
+    // 3. Check existing template
+    const tpl = await runOn(proxmox4!, 'ls -la /var/lib/vz/template/cache/*.zst 2>/dev/null | head -1');
+    console.log(`\n2. Template: ${tpl.stdout?.trim() || 'none'}`);
+
+    // 4. Alternative approach: Use Alpine template (3MB) which worked
+    console.log('\n3. Using Alpine template instead (works with flaky network)');
+    const alpine = await runOn(proxmox4!, 'pveam list local | grep alpine');
+    console.log(`   ${alpine.stdout?.trim()}`);
+
+    const alpineTpl = alpine.stdout?.trim().split(/\s+/)[0];
+    if (!alpineTpl) {
+        console.log('   Downloading Alpine...');
+        await runOn(proxmox4!, 'pveam download local alpine-3.20-default_20240908_amd64.tar.xz 2>&1');
+    }
+
+    // Get template path
+    const alpineList = await runOn(proxmox4!, 'pveam list local | grep alpine | head -1');
+    const template = alpineList.stdout?.trim().split(/\s+/)[0];
+    console.log(`   Using: ${template}`);
+
+    if (!template) {
+        console.log('❌ No Alpine template available');
+        return;
+    }
+
+    // 5. Deploy container with Alpine
+    console.log('\n4. Deploying k3s-agent-2 with Alpine...');
+    await runOn(proxmox4!, 'pct stop 202 --force 2>/dev/null; pct destroy 202 --force 2>/dev/null');
+    await new Promise(r => setTimeout(r, 2000));
+
+    const createCmd = `pct create 202 ${template} --hostname k3s-agent-2 --cores 2 --memory 2048 --swap 0 --rootfs local-lvm:8 --net0 name=eth0,bridge=vmbr0,ip=dhcp --nameserver 8.8.8.8 --unprivileged 0 --features nesting=1,fuse=1,mknod=1,keyctl=1 --onboot 1`;
+    const create = await runOn(proxmox4!, createCmd);
+    console.log(`   Create: ${create.exitCode === 0 ? '✅' : '❌ ' + (create.stdout || create.stderr)}`);
+
+    if (create.exitCode !== 0) return;
+
+    // Apply LXC config
+    const K3S_LXC_CONFIG = [
+        'lxc.apparmor.profile: unconfined',
+        'lxc.cgroup.devices.allow: a',
+        'lxc.cap.drop:',
+        'lxc.mount.auto: "proc:rw sys:rw"',
+    ];
+    for (const line of K3S_LXC_CONFIG) {
+        await runOn(proxmox4!, `echo '${line}' >> /etc/pve/lxc/202.conf`);
+    }
+
+    await runOn(proxmox4!, 'pct start 202');
+    console.log('   ⏳ Waiting 20s...');
+    await new Promise(r => setTimeout(r, 20000));
+
+    // Setup container (Alpine uses apk, not apt)
+    await runIn(proxmox4!, 202, '[ -e /dev/kmsg ] || ln -s /dev/console /dev/kmsg');
+    await runIn(proxmox4!, 202, 'mount --make-rshared /');
+
+    const ping = await runIn(proxmox4!, 202, 'ping -c 1 8.8.8.8 2>&1');
+    console.log(`   Network: ${ping.stdout?.includes('1 received') ? '✅' : '❌'}`);
+
+    // Install packages (Alpine)
+    console.log('   Installing packages (apk)...');
+    await runIn(proxmox4!, 202, 'apk update && apk add curl iptables bash');
+
+    // Get server info
+    const tokenResult = await runIn(proxmox2!, 200, 'cat /var/lib/rancher/k3s/server/node-token');
+    const k3sToken = tokenResult.stdout?.trim();
+    const serverIp = '192.168.1.148';
+    console.log(`\n5. Server: ${serverIp}`);
+
+    // Install K3s agent
+    console.log('   Installing K3s agent...');
+    const installCmd = `curl -sfL https://get.k3s.io | K3S_URL="https://${serverIp}:6443" K3S_TOKEN="${k3sToken}" sh -s - agent --kubelet-arg="feature-gates=KubeletInUserNamespace=true" 2>&1 | tail -5`;
+    const install = await runIn(proxmox4!, 202, installCmd);
+    console.log(install.stdout);
+
+    // Wait
+    console.log('\n6. Waiting 45s...');
+    await new Promise(r => setTimeout(r, 45000));
+
+    // Check
+    console.log('\n=== CLUSTER STATUS ===');
+    const nodes = await runIn(proxmox2!, 200, '/usr/local/bin/k3s kubectl get nodes -o wide');
+    console.log(nodes.stdout);
+
+    const readyCount = nodes.stdout?.split('\n').filter(l => l.includes('Ready')).length || 0;
+    if (readyCount >= 3) {
+        console.log('\n🎉🎉🎉 3-NODE CLUSTER RUNNING! 🎉🎉🎉');
+    } else {
+        console.log(`\nNodes ready: ${readyCount}/3`);
+    }
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-bring-online.ts b/examples/k3s-bring-online.ts
new file mode 100644
index 0000000..72e7450
--- /dev/null
+++ b/examples/k3s-bring-online.ts
@@ -0,0 +1,87 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check K3s server status and bring cluster online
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
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const proxmox3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+
+    const execOnHost = async (host: string, cmd: string) => {
+        return mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(host, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    const execInContainer = async (host: string, ctId: number, cmd: string) => {
+        return execOnHost(host, `pct exec ${ctId} -- sh -c "${cmd.replace(/"/g, '\\"')}" 2>&1`);
+    };
+
+    console.log('╔════════════════════════════════════════════════════════════════════════╗');
+    console.log('║   K3s Cluster Status Check                                              ║');
+    console.log('╚════════════════════════════════════════════════════════════════════════╝\n');
+
+    // 1. Check K3s server on Proxmox 2 (CT 200)
+    console.log('📍 Proxmox 2 - K3s Server (CT 200):');
+
+    const serverStatus = await execInContainer(proxmox2!, 200, 'systemctl is-active k3s 2>/dev/null || rc-service k3s status 2>&1 | head -1');
+    console.log(`   Service: ${serverStatus.stdout?.trim()}`);
+
+    // Try to start if not running
+    if (!serverStatus.stdout?.includes('active') && !serverStatus.stdout?.includes('started')) {
+        console.log('   ⚠️  K3s not running, attempting to start...');
+
+        // Run mount propagation fix first
+        await execInContainer(proxmox2!, 200, 'mount --make-rshared / 2>/dev/null');
+
+        // Create kmsg symlink if missing
+        await execInContainer(proxmox2!, 200, '[ -e /dev/kmsg ] || ln -s /dev/console /dev/kmsg');
+
+        // Start K3s 
+        const startResult = await execInContainer(proxmox2!, 200, 'systemctl start k3s 2>&1 || rc-service k3s start 2>&1');
+        console.log(`   Start result: ${startResult.stdout?.trim()}`);
+
+        // Wait a bit
+        console.log('   ⏳ Waiting 20s for K3s to start...');
+        await new Promise(r => setTimeout(r, 20000));
+
+        // Check again
+        const checkAgain = await execInContainer(proxmox2!, 200, 'systemctl is-active k3s 2>/dev/null || rc-service k3s status 2>&1 | head -1');
+        console.log(`   Service now: ${checkAgain.stdout?.trim()}`);
+    }
+
+    // Check nodes
+    console.log('\n   Checking kubectl...');
+    const nodes = await execInContainer(proxmox2!, 200, 'kubectl get nodes 2>&1');
+    console.log(nodes.stdout);
+
+    // Get token for agents
+    console.log('   Getting join token...');
+    const token = await execInContainer(proxmox2!, 200, 'cat /var/lib/rancher/k3s/server/node-token 2>/dev/null | head -c 40');
+    console.log(`   Token (partial): ${token.stdout?.trim() || '(not available)'}...`);
+
+    // 2. Check K3s agent on Proxmox 3 (CT 201)
+    console.log('\n📍 Proxmox 3 - K3s Agent (CT 201):');
+
+    const agentStatus = await execInContainer(proxmox3!, 201, 'systemctl is-active k3s-agent 2>/dev/null || rc-service k3s-agent status 2>&1 | head -1');
+    console.log(`   Service: ${agentStatus.stdout?.trim()}`);
+
+    // 3. Summary
+    console.log('\n═══ CLUSTER STATUS SUMMARY ═══');
+    console.log(`   Server (P2/CT200): ${serverStatus.stdout?.includes('active') ? '✅ Running' : '⚠️ Not running'}`);
+    console.log(`   Agent (P3/CT201):  ${agentStatus.stdout?.includes('active') ? '✅ Running' : '⚠️ Not running'}`);
+    console.log(`   Agent (P4):        ❌ Not deployed`);
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-check-resources.ts b/examples/k3s-check-resources.ts
new file mode 100644
index 0000000..849799a
--- /dev/null
+++ b/examples/k3s-check-resources.ts
@@ -0,0 +1,66 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check resources on Proxmox 3 and 4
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
+    console.log('=== Checking Proxmox Resources ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const proxmox4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    console.log(`Jump: ${jumpBox}`);
+    console.log(`Proxmox 3: ${proxmox3}`);
+    console.log(`Proxmox 4: ${proxmox4}`);
+
+    // Check Proxmox 3
+    console.log('\n--- PROXMOX 3 ---');
+    try {
+        const r3 = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox3!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('echo "Hostname: $(hostname)" && echo "RAM: $(free -h | grep Mem: | awk \'{print $2}\')" && echo "CPUs: $(nproc)" && echo "Disk: $(df -h / | tail -1 | awk \'{print $4}\' ) free"');
+        console.log(r3.stdout);
+    } catch (e: any) {
+        console.log('Error:', e.message);
+    }
+
+    // Check Proxmox 4
+    console.log('\n--- PROXMOX 4 ---');
+    try {
+        const r4 = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(proxmox4!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('echo "Hostname: $(hostname)" && echo "RAM: $(free -h | grep Mem: | awk \'{print $2}\')" && echo "CPUs: $(nproc)" && echo "Disk: $(df -h / | tail -1 | awk \'{print $4}\' ) free"');
+        console.log(r4.stdout);
```

</details>

---

### Commit: `98c49ca`

**Message**: feat(k3s): successful K3s deployment on Proxmox LXC - working config found

```
Author: Shadow Runner
Date: Thu Jan 1 19:41:22 2026 -0700

feat(k3s): successful K3s deployment on Proxmox LXC - working config found


 examples/k3s-bind-cgroup.ts                        | 174 +++++++++++
 examples/k3s-cgroupfs-config.ts                    | 171 +++++++++++
 examples/k3s-cgroupfs-driver.ts                    |  85 ++++++
 examples/k3s-cgroupv2-delegation.ts                | 191 ++++++++++++
 examples/k3s-cluster-status.ts                     |  44 +++
 examples/k3s-combined.ts                           | 167 +++++++++++
 examples/k3s-debian-systemd.ts                     | 171 +++++++++++
 examples/k3s-debug-cgroup.ts                       |  71 +++++
 examples/k3s-debug-detect.ts                       |  58 ++++
 examples/k3s-debug-detect2.ts                      |  72 +++++
 examples/k3s-debug-install.ts                      |  65 ++++
 examples/k3s-debug-status.ts                       |  55 ++++
 examples/k3s-final-check.ts                        |  42 +++
 examples/k3s-final.ts                              | 185 ++++++++++++
 examples/k3s-fix-network.ts                        | 194 ++++++++++++
 examples/k3s-gist-config.ts                        | 210 +++++++++++++
 examples/k3s-host-cgroup.ts                        | 193 ++++++++++++
 examples/k3s-install-v126.ts                       |  88 ++++++
 examples/k3s-kubelet-userns.ts                     | 105 +++++++
 examples/k3s-mask-unified.ts                       | 143 +++++++++
 examples/k3s-pure-bind.ts                          | 168 +++++++++++
 examples/k3s-pure-cgroupv2.ts                      | 204 +++++++++++++
 examples/k3s-quick-check.ts                        |  22 ++
 examples/k3s-reinstall-v126.ts                     |  89 ++++++
 examples/k3s-selective-cgroup.ts                   | 162 ++++++++++
 examples/k3s-status.ts                             |  63 ++++
 examples/k3s-umount-cgroup2.ts                     |  78 +++++
 .../docs/implementation-journey-k3s-homelab.md     | 328 +++++++++++++++++++++
 28 files changed, 3598 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-bind-cgroup.ts b/examples/k3s-bind-cgroup.ts
new file mode 100644
index 0000000..d2c42c3
--- /dev/null
+++ b/examples/k3s-bind-cgroup.ts
@@ -0,0 +1,174 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s with Bind Mounted Host cgroups
+ * 
+ * Directly bind mount the host's cgroup directories into the container
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import { TEMPLATE_INFO } from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const K3S_CONFIG = {
+    vmid: 200,
+    hostname: 'k3s-server-1',
+    cores: 2,
+    memory: 2048,
+    disk: 8,
+    storage: 'local-lvm',
+};
+
+// LXC config with bind mounts for host cgroups
+const K3S_LXC_CONFIG = [
+    'lxc.apparmor.profile: unconfined',
+    'lxc.cap.drop:',
+    // Use mount.auto for proc and sys, but we'll mount cgroup manually
+    'lxc.mount.auto: proc:rw sys:rw',
+    // Bind mount host's cgroup v1 hierarchy
+    'lxc.mount.entry: /sys/fs/cgroup sys/fs/cgroup none bind,create=dir 0 0',
+    // Allow all devices
+    'lxc.cgroup.devices.allow: a',
+];
+
+const K3S_FLAGS = [
+    '--disable=traefik',
+    '--write-kubeconfig-mode=644',
+].join(' ');
+
+async function runOnProxmox(jumpBox: string, targetHost: string, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    return mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(command);
+}
+
+async function runInContainer(jumpBox: string, targetHost: string, vmid: number, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    const escaped = command.replace(/"/g, '\\"');
+    return runOnProxmox(jumpBox, targetHost, `pct exec ${vmid} -- sh -c "${escaped}"`);
+}
+
+async function main() {
+    console.log('╔═══════════════════════════════════════════════════════════════╗');
+    console.log('║   K3s with Bind Mounted Host cgroups                          ║');
+    console.log('╚═══════════════════════════════════════════════════════════════╝\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jumpBox || !targetHost) {
+        console.error('❌ Missing secrets');
+        process.exit(1);
+    }
+
+    // Verify host is cgroup v1
+    console.log('🔍 Verifying host cgroup...');
+    const hostCgroup = await runOnProxmox(jumpBox, targetHost, 'stat -fc %T /sys/fs/cgroup && ls /sys/fs/cgroup/');
+    console.log(hostCgroup.stdout?.trim());
+
+    // Destroy existing
+    console.log('\n🗑️  Destroying existing container...');
+    const exists = await runOnProxmox(jumpBox, targetHost, `pct status ${K3S_CONFIG.vmid} 2>&1 || echo "NOT_EXISTS"`);
+    if (!exists.stdout?.includes('NOT_EXISTS')) {
+        await runOnProxmox(jumpBox, targetHost, `pct stop ${K3S_CONFIG.vmid} --force 2>/dev/null || true`);
+        await new Promise(r => setTimeout(r, 3000));
+        await runOnProxmox(jumpBox, targetHost, `pct destroy ${K3S_CONFIG.vmid} --force`);
+    }
+    console.log('   ✅ Done');
+
+    // Create container
+    console.log('\n🏗️  Creating container...');
+    const templatePath = `${TEMPLATE_INFO.alpine.storage}:vztmpl/${TEMPLATE_INFO.alpine.filename}`;
+    const createCmd = [
+        `pct create ${K3S_CONFIG.vmid} ${templatePath}`,
+        `--hostname ${K3S_CONFIG.hostname}`,
+        `--cores ${K3S_CONFIG.cores}`,
+        `--memory ${K3S_CONFIG.memory}`,
+        `--rootfs ${K3S_CONFIG.storage}:${K3S_CONFIG.disk}`,
+        '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+        '--unprivileged 0',
+        '--features nesting=1,fuse=1,mknod=1',
+        '--onboot 1',
+    ].join(' ');
+
+    await runOnProxmox(jumpBox, targetHost, createCmd);
+    console.log('   ✅ Created');
+
+    // Apply LXC config
+    console.log('\n🔧 Applying LXC config with bind mount...');
+    const configPath = `/etc/pve/lxc/${K3S_CONFIG.vmid}.conf`;
+    for (const line of K3S_LXC_CONFIG) {
+        console.log(`   Adding: ${line}`);
+        await runOnProxmox(jumpBox, targetHost, `echo '${line}' >> ${configPath}`);
+    }
+
+    // Show config
+    console.log('\n📄 Final config:');
+    const config = await runOnProxmox(jumpBox, targetHost, `cat ${configPath}`);
+    console.log(config.stdout);
+
+    // Start container
+    console.log('🚀 Starting container...');
+    const startResult = await runOnProxmox(jumpBox, targetHost, `pct start ${K3S_CONFIG.vmid} 2>&1`);
+    if (startResult.exitCode !== 0) {
+        console.log(`   ❌ Start failed: ${startResult.stdout} ${startResult.stderr}`);
+        return;
+    }
+    console.log('   ⏳ Waiting 10s...');
+    await new Promise(r => setTimeout(r, 10000));
+
+    const ipResult = await runOnProxmox(jumpBox, targetHost,
+        `pct exec ${K3S_CONFIG.vmid} -- ip -4 addr show eth0 | grep -oP '(?<=inet\\s)\\d+(\\.\\d+){3}'`);
+    console.log(`   🌐 IP: ${ipResult.stdout?.trim()}`);
+
+    // Check container cgroup structure
+    console.log('\n🔍 Checking container cgroup structure...');
+    const ctCgroup = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'stat -fc %T /sys/fs/cgroup 2>/dev/null || echo "UNKNOWN"');
+    console.log(`   /sys/fs/cgroup type: ${ctCgroup.stdout?.trim()}`);
+
+    const ctLs = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ls -la /sys/fs/cgroup/ 2>/dev/null | head -15');
+    console.log(ctLs.stdout);
+
+    const hasCpuDir = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'test -d /sys/fs/cgroup/cpu && echo "YES" || test -d "/sys/fs/cgroup/cpu,cpuacct" && echo "YES-COMBINED" || echo "NO"');
+    console.log(`   Has cpu cgroup: ${hasCpuDir.stdout?.trim()}`);
+
+    // Install prerequisites
+    console.log('\n📦 Installing prerequisites...');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'apk update && apk add --no-cache curl bash openrc');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ln -sf /dev/console /dev/kmsg');
+    console.log('   ✅ Done');
+
+    // Install K3s
+    console.log('\n🚀 Installing K3s...');
+    const installCmd = `curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC='server ${K3S_FLAGS}' sh -`;
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, installCmd);
+
+    // Wait and verify
+    console.log('\n⏳ Waiting 60s for K3s to start...');
+    await new Promise(r => setTimeout(r, 60000));
+
+    const nodes = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s kubectl get nodes 2>&1');
+    console.log(nodes.stdout?.trim() || 'No output');
+
+    if (nodes.stdout?.includes('Ready')) {
+        console.log('\n🎉🎉🎉 K3S IS RUNNING! 🎉🎉🎉');
+
+        const pods = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s kubectl get pods -A');
+        console.log('\n📊 Pods:');
+        console.log(pods.stdout?.trim());
+    } else {
+        console.log('\n📜 K3s logs:');
+        const logs = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'tail -15 /var/log/k3s.log 2>&1');
+        console.log(logs.stdout?.trim());
+    }
+
+    console.log('\n═══ Complete ═══');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-cgroupfs-config.ts b/examples/k3s-cgroupfs-config.ts
new file mode 100644
index 0000000..5681171
--- /dev/null
+++ b/examples/k3s-cgroupfs-config.ts
@@ -0,0 +1,171 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s: Configure containerd to use cgroup v1 explicitly
+ * 
+ * The K3s containerd config can be customized via config.toml.tmpl
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import { TEMPLATE_INFO } from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const K3S_CONFIG = {
+    vmid: 200,
+    hostname: 'k3s-server-1',
+    cores: 2,
+    memory: 2048,
+    disk: 8,
+    storage: 'local-lvm',
+};
+
+const K3S_LXC_CONFIG = [
+    'lxc.apparmor.profile: unconfined',
+    'lxc.cap.drop:',
+    'lxc.mount.auto: proc:rw sys:rw',
+    'lxc.mount.entry: /sys/fs/cgroup sys/fs/cgroup none rbind,rw,create=dir 0 0',
+];
+
+// containerd config template to force cgroup v1
+const CONTAINERD_CONFIG_TEMPLATE = `
+# K3s containerd config template
+# Force cgroup v1/cgroupfs driver
+
+[plugins."io.containerd.grpc.v1.cri"]
+  [plugins."io.containerd.grpc.v1.cri".cni]
+    bin_dir = "/var/lib/rancher/k3s/data/current/bin"
+    conf_dir = "/var/lib/rancher/k3s/agent/etc/cni/net.d"
+  [plugins."io.containerd.grpc.v1.cri".containerd]
+    disable_snapshot_annotations = true
+    snapshotter = "overlayfs"
+    [plugins."io.containerd.grpc.v1.cri".containerd.runtimes.runc]
+      runtime_type = "io.containerd.runc.v2"
+      [plugins."io.containerd.grpc.v1.cri".containerd.runtimes.runc.options]
+        SystemdCgroup = false
+`;
+
+// Kubelet extra config
+const KUBELET_CONFIG = `apiVersion: kubelet.config.k8s.io/v1beta1
+kind: KubeletConfiguration
+cgroupDriver: cgroupfs
+cgroupRoot: /
+cgroupsPerQOS: false
+`;
+
+async function runOnProxmox(jumpBox: string, targetHost: string, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    return mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(command);
+}
+
+async function runInContainer(jumpBox: string, targetHost: string, vmid: number, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    const escaped = command.replace(/"/g, '\\"').replace(/\$/g, '\\$');
+    return runOnProxmox(jumpBox, targetHost, `pct exec ${vmid} -- sh -c "${escaped}"`);
+}
+
+async function main() {
+    console.log('╔═══════════════════════════════════════════════════════════════════╗');
+    console.log('║   K3s: Force containerd cgroupfs driver                           ║');
+    console.log('╚═══════════════════════════════════════════════════════════════════╝\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jumpBox || !targetHost) {
+        console.error('❌ Missing secrets');
+        process.exit(1);
+    }
+
+    // Destroy & Create container
+    console.log('🏗️  Setting up container...');
+    const exists = await runOnProxmox(jumpBox, targetHost, `pct status ${K3S_CONFIG.vmid} 2>&1 || echo "NOT_EXISTS"`);
+    if (!exists.stdout?.includes('NOT_EXISTS')) {
+        await runOnProxmox(jumpBox, targetHost, `pct stop ${K3S_CONFIG.vmid} --force 2>/dev/null || true`);
+        await new Promise(r => setTimeout(r, 3000));
+        await runOnProxmox(jumpBox, targetHost, `pct destroy ${K3S_CONFIG.vmid} --force`);
+    }
+
+    const templatePath = `${TEMPLATE_INFO.alpine.storage}:vztmpl/${TEMPLATE_INFO.alpine.filename}`;
+    const createCmd = [
+        `pct create ${K3S_CONFIG.vmid} ${templatePath}`,
+        `--hostname ${K3S_CONFIG.hostname}`,
+        `--cores ${K3S_CONFIG.cores}`,
+        `--memory ${K3S_CONFIG.memory}`,
+        `--rootfs ${K3S_CONFIG.storage}:${K3S_CONFIG.disk}`,
+        '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+        '--unprivileged 0',
+        '--features nesting=1,fuse=1,mknod=1',
+        '--onboot 1',
+    ].join(' ');
+
+    await runOnProxmox(jumpBox, targetHost, createCmd);
+    const configPath = `/etc/pve/lxc/${K3S_CONFIG.vmid}.conf`;
+    for (const line of K3S_LXC_CONFIG) {
+        await runOnProxmox(jumpBox, targetHost, `echo '${line}' >> ${configPath}`);
+    }
+
+    await runOnProxmox(jumpBox, targetHost, `pct start ${K3S_CONFIG.vmid}`);
+    await new Promise(r => setTimeout(r, 10000));
+    console.log('   ✅ Container ready');
+
+    // Setup
+    console.log('\n📦 Installing prerequisites...');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'apk update && apk add --no-cache curl bash openrc');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ln -sf /dev/console /dev/kmsg');
+    console.log('   ✅ Done');
+
+    // Create containerd config before K3s install
+    console.log('\n🔧 Creating containerd config...');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'mkdir -p /var/lib/rancher/k3s/agent/etc/containerd');
+    const escapedTemplate = CONTAINERD_CONFIG_TEMPLATE.replace(/'/g, "'\\''");
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+        `printf '%s' '${escapedTemplate}' > /var/lib/rancher/k3s/agent/etc/containerd/config.toml.tmpl`);
+    console.log('   ✅ Done');
+
+    // Create kubelet config 
+    console.log('\n🔧 Creating kubelet config...');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'mkdir -p /etc/rancher/k3s');
+    const escapedKubelet = KUBELET_CONFIG.replace(/'/g, "'\\''");
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+        `printf '%s' '${escapedKubelet}' > /etc/rancher/k3s/kubelet.config`);
+    console.log('   ✅ Done');
+
+    // Install K3s with extra kubelet args
+    console.log('\n🚀 Installing K3s v1.26.15 with cgroupfs config...');
+    const installCmd = `curl -sfL https://get.k3s.io | INSTALL_K3S_VERSION="v1.26.15+k3s1" INSTALL_K3S_EXEC="server --disable=traefik --write-kubeconfig-mode=644 --kubelet-arg=cgroup-driver=cgroupfs --kubelet-arg=cgroups-per-qos=false --kubelet-arg=enforce-node-allocatable=" sh -`;
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, installCmd);
+    console.log('   ✅ Installed');
+
+    // Wait
+    console.log('\n⏳ Waiting 60s...');
+    await new Promise(r => setTimeout(r, 60000));
+
+    // Check
+    console.log('\n=== CLUSTER STATUS ===');
+    const nodes = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s kubectl get nodes -o wide');
+    console.log('\nNODES:');
+    console.log(nodes.stdout || 'No output');
+
+    const pods = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s kubectl get pods -A');
+    console.log('\nPODS:');
+    console.log(pods.stdout || 'No output');
+
+    if (nodes.stdout?.includes('Ready')) {
+        console.log('\n╔════════════════════════════════════════════════════════════════════════╗');
+        console.log('║              🎉🎉🎉 K3S IS RUNNING! 🎉🎉🎉                                ║');
+        console.log('╚════════════════════════════════════════════════════════════════════════╝');
+    } else {
+        console.log('\n📜 K3s logs:');
+        const logs = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'tail -20 /var/log/k3s.log');
+        console.log(logs.stdout);
+    }
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-cgroupfs-driver.ts b/examples/k3s-cgroupfs-driver.ts
new file mode 100644
index 0000000..6e83d6e
--- /dev/null
+++ b/examples/k3s-cgroupfs-driver.ts
@@ -0,0 +1,85 @@
+#!/usr/bin/env npx tsx
+/**
+ * Try K3s with explicit cgroupfs driver (not systemd)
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
+async function main() {
+    console.log('=== K3s with cgroupfs driver ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+
+    async function run(cmd: string) {
+        const escaped = cmd.replace(/"/g, '\\"').replace(/\$/g, '\\$');
+        return mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${VMID} -- sh -c "${escaped}" 2>&1`);
+    }
+
+    // Stop K3s
+    console.log('Stopping K3s...');
+    await run('rc-service k3s stop || true');
+    await run('killall -9 k3s 2>/dev/null || true');
+    await run('rm -rf /var/lib/rancher /etc/rancher /var/log/k3s.log');
+
+    // Check /sys/fs/cgroup
+    console.log('\nCgroup structure:');
+    const ls = await run('ls /sys/fs/cgroup/');
+    console.log(ls.stdout);
+
+    // Check if unified exists (cgroup v2 is also mounted in hybrid mode)
+    const unified = await run('cat /sys/fs/cgroup/unified/cgroup.controllers 2>/dev/null || echo "No unified"');
+    console.log('Unified controllers:', unified.stdout?.trim());
+
+    // Install K3s with explicit kubelet-arg to use cgroupfs
+    console.log('\nInstalling K3s with cgroupfs driver...');
+
+    const installCmd = [
+        'curl -sfL https://get.k3s.io |',
+        'INSTALL_K3S_VERSION="v1.26.15+k3s1"',
+        'INSTALL_K3S_EXEC="server',
+        '--disable=traefik',
+        '--write-kubeconfig-mode=644',
+        '--kubelet-arg=cgroup-driver=cgroupfs',
+        '--container-runtime-endpoint=unix:///run/containerd/containerd.sock',
+        '"',
+        'sh -',
+    ].join(' ');
+
+    const install = await run(installCmd);
+    console.log('Install exit code:', install.exitCode);
+
+    // kmsg
+    await run('ln -sf /dev/console /dev/kmsg');
+
+    // Wait
+    console.log('\nWaiting 60s...');
+    await new Promise(r => setTimeout(r, 60000));
+
+    // Check
+    const nodes = await run('k3s kubectl get nodes');
+    console.log('\nNodes:', nodes.stdout?.trim() || 'No output');
+
+    if (nodes.stdout?.includes('Ready')) {
+        console.log('\n🎉 K3S IS RUNNING!');
+        const pods = await run('k3s kubectl get pods -A');
+        console.log('\nPods:', pods.stdout);
+    } else {
+        const logs = await run('tail -20 /var/log/k3s.log');
+        console.log('\nLogs:', logs.stdout?.trim());
+    }
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-cgroupv2-delegation.ts b/examples/k3s-cgroupv2-delegation.ts
new file mode 100644
index 0000000..d544bdf
--- /dev/null
+++ b/examples/k3s-cgroupv2-delegation.ts
@@ -0,0 +1,191 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s: cgroup v2 delegation for LXC
+ * 
+ * The container needs:
+ * 1. Proper cgroup v2 delegation from the host
+ * 2. Ability to create child cgroups
+ * 3. Controllers enabled in subtree_control
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import { TEMPLATE_INFO } from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const K3S_CONFIG = {
+    vmid: 200,
+    hostname: 'k3s-server-1',
+    cores: 2,
+    memory: 4096,
+    disk: 10,
+    storage: 'local-lvm',
+};
+
+// LXC config for FULL cgroup v2 delegation
+const K3S_LXC_CONFIG = [
+    'lxc.apparmor.profile: unconfined',
+    'lxc.cap.drop:',
+    // Mount cgroup with read-write and force
+    'lxc.mount.auto: proc:rw sys:rw cgroup:rw:force',
+    // Allow all devices (cgroup2 syntax)
+    'lxc.cgroup2.devices.allow: a',
+    // Give the container full cgroup namespace ownership
+    'lxc.cgroup2.memory.limit_in_bytes:',
+];
+
+async function runOnProxmox(jumpBox: string, targetHost: string, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    return mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(command);
```

</details>

---

### Commit: `69208f0`

**Message**: docs(k3s): Phase 2.15 - Proxmox LXC cgroup namespace deep dive

```
Author: Shadow Runner
Date: Thu Jan 1 16:16:12 2026 -0700

docs(k3s): Phase 2.15 - Proxmox LXC cgroup namespace deep dive

Root cause identified:
- Host correctly shows cgroup v1 hybrid after kernel param + reboot
- BUT Proxmox LXC still mounts cgroup v2 namespace into containers
- lxc.mount.auto: cgroup:mixed:force doesn't fix this on Proxmox 8

This is a Proxmox-level issue with LXC cgroup namespace handling.
Recommend VM for K3s deployment.


 .../docs/implementation-journey-k3s-homelab.md     | 81 ++++++++++++++++++++++
 1 file changed, 81 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index f6a66e2..19eed8f 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -1752,4 +1752,85 @@ The LXC approach, while resource-efficient, is blocked by a fundamental Linux ke
 *Last Updated: 2026-01-01T15:50*  
 *Status: Phase 2.14 complete. K3s on LXC blocked by cgroup v2 delegation. Recommend VM or host kernel modification.*
 
+---
+
+## Phase 2.15: Proxmox LXC cgroup Namespace Deep Dive
+
+> **Date**: 2026-01-01 16:15  
+> **Outcome**: Identified Proxmox LXC cgroup namespace isolation as the root cause
+
+### Summary
+
+After applying `systemd.unified_cgroup_hierarchy=0` to the Proxmox host and rebooting, the **host** correctly shows cgroup v1 hybrid mode. However, **containers** still receive cgroup v2 namespace view.
+
+### Host State After Reboot ✅
+
+```bash
+# Host shows cgroup v1 hybrid (tmpfs)
+stat -fc %T /sys/fs/cgroup
+# Output: tmpfs
+
+# Host has v1 controllers
+ls /sys/fs/cgroup/
+# Output: blkio  cpu,cpuacct  cpuset  devices  freezer  hugetlb  memory  misc  net_cls,net_prio  perf_event  pids  ...
+
+# Kernel cmdline includes our fix
+cat /proc/cmdline
+# Output: ... systemd.unified_cgroup_hierarchy=0
+```
+
+### Container State ❌
+
+Despite the host being cgroup v1 hybrid, the container sees cgroup v2:
+
+```bash
+# Container shows cgroup v2 files
+ls /sys/fs/cgroup/
+# Output: cgroup.controllers  cgroup.events  cgroup.freeze  cgroup.procs  cpu.stat  memory.pressure ...
+#         (NOT: blkio/  cpu/  memory/  as expected for v1)
+```
+
+### Root Cause
+
+Proxmox LXC uses **cgroup namespaces** to isolate containers. Even when the host is in cgroup v1 hybrid mode, Proxmox mounts a **cgroup v2 unified view** into the container's namespace.
+
+The `lxc.mount.auto: cgroup:mixed:force` option should theoretically mount v1 cgroups, but on Proxmox 8, this appears to still provide the v2 unified view.
+
+### K3s Error
+
+```
+time="2026-01-01T23:10:53Z" level=fatal msg="Error: failed to find cpu cgroup (v2)"
+```
+
+K3s detects cgroup.controllers (v2 indicator) but can't find a writable cpu controller. The cgroup v2 files are read-only or incomplete.
+
+### Options to Fully Resolve
+
+1. **Modify Proxmox's LXC configuration** to use legacy cgroup namespace (may require Proxmox source changes)
+
+2. **Disable cgroup namespaces entirely** with `lxc.namespace.keep: cgroup` (may break container isolation)
+
+3. **Use Debian instead of Alpine** - some distros handle cgroup mounts differently
+
+4. **Use a VM** - Full kernel access, no cgroup namespace issues
+
+### Scripts Created in This Phase
+
+| Script | Purpose |
+|--------|---------|
+| `k3s-complete-pipeline.ts` | Full pave→reboot→deploy automation |
+| `k3s-diagnose-cgroup.ts` | Diagnose cgroup state on host/container |
+| `k3s-cgroup-mixed.ts` | Try cgroup:mixed:force mount |
+
+### Recommendation
+
+The LXC cgroup namespace issue is a **Proxmox-level configuration** that may require changes to `/etc/lxc` or Proxmox packages. For immediate K3s deployment:
+
+**Use a VM instead of LXC**
+
+---
+
+*Last Updated: 2026-01-01T16:20*  
+*Status: Phase 2.15 complete. LXC cgroup namespace provides v2 view despite host v1 hybrid. Recommend VM.*
+
 
```

</details>

---

### Commit: `296d262`

**Message**: feat(k3s): complete pipeline with host reboot and cgroup diagnostics

```
Author: Shadow Runner
Date: Thu Jan 1 16:15:17 2026 -0700

feat(k3s): complete pipeline with host reboot and cgroup diagnostics

Scripts added:
- k3s-complete-pipeline.ts: Full pave→reboot→deploy automation
- k3s-cgroup-mixed.ts: Try cgroup:mixed:force mount option
- k3s-diagnose-cgroup.ts: Post-reboot cgroup diagnostics
- k3s-fix-symlinks.ts: Attempt to create cgroup symlinks
- k3s-try-v128.ts: Try older K3s version

Findings:
- Host reboot with systemd.unified_cgroup_hierarchy=0 WORKS
- Host now shows tmpfs cgroup (v1 hybrid mode)
- BUT: Proxmox LXC still mounts cgroup v2 namespace into container
- K3s fails: 'failed to find cpu cgroup (v2)'

Container shows cgroup.controllers, cpu.stat (v2 style)
instead of cpu/, memory/, blkio/ directories (v1 style)

Next steps:
- Configure Proxmox to use cgroup v1 namespace for containers
- Or use VM instead of LXC


 examples/k3s-cgroup-mixed.ts      | 171 ++++++++++++++++++++
 examples/k3s-complete-pipeline.ts | 325 ++++++++++++++++++++++++++++++++++++++
 examples/k3s-diagnose-cgroup.ts   |  80 ++++++++++
 examples/k3s-fix-symlinks.ts      |  79 +++++++++
 examples/k3s-try-v128.ts          |  85 ++++++++++
 5 files changed, 740 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-cgroup-mixed.ts b/examples/k3s-cgroup-mixed.ts
new file mode 100644
index 0000000..54c74cf
--- /dev/null
+++ b/examples/k3s-cgroup-mixed.ts
@@ -0,0 +1,171 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Final Deploy: After cgroup v1 host, use proper LXC cgroup mount
+ * 
+ * The host now has cgroup v1/hybrid, but LXC was still mounting cgroup v2.
+ * We need to use: lxc.mount.auto: cgroup:mixed:force
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import { TEMPLATE_INFO } from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const K3S_CONFIG = {
+    vmid: 200,
+    hostname: 'k3s-server-1',
+    cores: 2,
+    memory: 2048,
+    disk: 8,
+    storage: 'local-lvm',
+};
+
+// Updated LXC config with cgroup:mixed:force for v1 cgroups
+const K3S_LXC_CONFIG = [
+    'lxc.apparmor.profile: unconfined',
+    'lxc.cap.drop:',
+    // Use mixed cgroup mode to get v1 controllers
+    'lxc.mount.auto: proc:rw sys:rw cgroup:mixed:force',
+];
+
+const K3S_FLAGS = [
+    '--disable=traefik',
+    '--write-kubeconfig-mode=644',
+].join(' ');
+
+async function runOnProxmox(jumpBox: string, targetHost: string, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    return mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(command);
+}
+
+async function runInContainer(jumpBox: string, targetHost: string, vmid: number, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    const escaped = command.replace(/"/g, '\\"');
+    return runOnProxmox(jumpBox, targetHost, `pct exec ${vmid} -- sh -c "${escaped}"`);
+}
+
+async function main() {
+    console.log('╔═══════════════════════════════════════════════════════════════╗');
+    console.log('║   K3s Final Deploy: cgroup v1 LXC Mount Configuration         ║');
+    console.log('╚═══════════════════════════════════════════════════════════════╝\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jumpBox || !targetHost) {
+        console.error('❌ Missing secrets');
+        process.exit(1);
+    }
+
+    // Verify host is cgroup v1
+    console.log('🔍 Verifying host cgroup version...');
+    const hostCgroup = await runOnProxmox(jumpBox, targetHost, 'stat -fc %T /sys/fs/cgroup');
+    console.log(`   Host cgroup: ${hostCgroup.stdout?.trim()}`);
+
+    if (hostCgroup.stdout?.includes('cgroup2fs')) {
+        console.log('\n❌ Host is still cgroup v2. Run k3s-complete-pipeline.ts first.');
+        process.exit(1);
+    }
+    console.log('   ✅ Host is cgroup v1 (hybrid mode)');
+
+    // Destroy existing
+    console.log('\n🗑️  Destroying existing container...');
+    const exists = await runOnProxmox(jumpBox, targetHost, `pct status ${K3S_CONFIG.vmid} 2>&1 || echo "NOT_EXISTS"`);
+    if (!exists.stdout?.includes('NOT_EXISTS')) {
+        await runOnProxmox(jumpBox, targetHost, `pct stop ${K3S_CONFIG.vmid} --force 2>/dev/null || true`);
+        await new Promise(r => setTimeout(r, 3000));
+        await runOnProxmox(jumpBox, targetHost, `pct destroy ${K3S_CONFIG.vmid} --force`);
+    }
+    console.log('   ✅ Done');
+
+    // Create container
+    console.log('\n🏗️  Creating container...');
+    const templatePath = `${TEMPLATE_INFO.alpine.storage}:vztmpl/${TEMPLATE_INFO.alpine.filename}`;
+    const createCmd = [
+        `pct create ${K3S_CONFIG.vmid} ${templatePath}`,
+        `--hostname ${K3S_CONFIG.hostname}`,
+        `--cores ${K3S_CONFIG.cores}`,
+        `--memory ${K3S_CONFIG.memory}`,
+        `--rootfs ${K3S_CONFIG.storage}:${K3S_CONFIG.disk}`,
+        '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+        '--unprivileged 0',
+        '--features nesting=1,fuse=1,mknod=1',
+        '--onboot 1',
+    ].join(' ');
+
+    await runOnProxmox(jumpBox, targetHost, createCmd);
+    console.log('   ✅ Created');
+
+    // Apply LXC config with cgroup:mixed
+    console.log('\n🔧 Applying LXC config with cgroup:mixed:force...');
+    const configPath = `/etc/pve/lxc/${K3S_CONFIG.vmid}.conf`;
+    for (const line of K3S_LXC_CONFIG) {
+        console.log(`   Adding: ${line}`);
+        await runOnProxmox(jumpBox, targetHost, `echo '${line}' >> ${configPath}`);
+    }
+
+    // Show config
+    console.log('\n📄 Final config:');
+    const config = await runOnProxmox(jumpBox, targetHost, `cat ${configPath}`);
+    console.log(config.stdout);
+
+    // Start container
+    console.log('🚀 Starting container...');
+    await runOnProxmox(jumpBox, targetHost, `pct start ${K3S_CONFIG.vmid}`);
+    console.log('   ⏳ Waiting 10s...');
+    await new Promise(r => setTimeout(r, 10000));
+
+    const ipResult = await runOnProxmox(jumpBox, targetHost,
+        `pct exec ${K3S_CONFIG.vmid} -- ip -4 addr show eth0 | grep -oP '(?<=inet\\s)\\d+(\\.\\d+){3}'`);
+    console.log(`   🌐 IP: ${ipResult.stdout?.trim()}`);
+
+    // Check container cgroup structure
+    console.log('\n🔍 Checking container cgroup structure...');
+    const ctCgroup = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ls -la /sys/fs/cgroup/ | head -20');
+    console.log(ctCgroup.stdout);
+
+    const ctCpuCgroup = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ls -la /sys/fs/cgroup/cpu 2>/dev/null || echo "NO cpu cgroup"');
+    console.log(`   cpu cgroup: ${ctCpuCgroup.stdout?.includes('NO') ? '❌ NOT FOUND' : '✅ FOUND'}`);
+
+    // Install prerequisites
+    console.log('\n📦 Installing prerequisites...');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'apk update && apk add --no-cache curl bash openrc');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ln -sf /dev/console /dev/kmsg');
+    console.log('   ✅ Done');
+
+    // Install K3s
+    console.log('\n🚀 Installing K3s...');
+    const installCmd = `curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC='server ${K3S_FLAGS}' sh -`;
+    const installResult = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, installCmd);
+    console.log(`   Exit code: ${installResult.exitCode}`);
+
+    // Wait and verify
+    console.log('\n⏳ Waiting 60s for K3s to start...');
+    await new Promise(r => setTimeout(r, 60000));
+
+    const nodes = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s kubectl get nodes 2>&1');
+    console.log(nodes.stdout?.trim());
+
+    if (nodes.stdout?.includes('Ready')) {
+        console.log('\n🎉🎉🎉 K3S IS RUNNING! 🎉🎉🎉');
+
+        const pods = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s kubectl get pods -A');
+        console.log('\n📊 Pods:');
+        console.log(pods.stdout?.trim());
+    } else {
+        console.log('\n📜 K3s logs:');
+        const logs = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'tail -30 /var/log/k3s.log 2>&1');
+        console.log(logs.stdout?.trim());
+    }
+
+    console.log('\n═══ Complete ═══');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-complete-pipeline.ts b/examples/k3s-complete-pipeline.ts
new file mode 100644
index 0000000..3cdd59a
--- /dev/null
+++ b/examples/k3s-complete-pipeline.ts
@@ -0,0 +1,325 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Complete Pipeline: Pave → Reboot → Deploy
+ * 
+ * End-to-end agent-complete deployment that:
+ * 1. Checks cgroup version on Proxmox host
+ * 2. Applies cgroup v1 kernel parameter if needed
+ * 3. Reboots the host and waits for it to come back
+ * 4. Deploys K3s using nuke-and-pave approach
+ * 
+ * Usage:
+ *   DEPLOY=true pnpm tsx examples/k3s-complete-pipeline.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import { TEMPLATE_INFO } from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const DEPLOY = process.env.DEPLOY === 'true';
+const CGROUP_V1_PARAM = 'systemd.unified_cgroup_hierarchy=0';
+
+const K3S_CONFIG = {
+    vmid: 200,
+    hostname: 'k3s-server-1',
+    cores: 2,
+    memory: 2048,
+    disk: 8,
+    storage: 'local-lvm',
+};
+
+const K3S_LXC_CONFIG = [
+    'lxc.apparmor.profile: unconfined',
+    'lxc.cap.drop:',
+    'lxc.mount.auto: proc:rw sys:rw cgroup:rw:force',
+    'lxc.cgroup2.devices.allow: a',
+];
+
+const K3S_FLAGS = [
+    '--disable=traefik',
+    '--write-kubeconfig-mode=644',
+].join(' ');
+
+async function runOnProxmox(jumpBox: string, targetHost: string, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    return mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(command);
+}
+
+async function runInContainer(jumpBox: string, targetHost: string, vmid: number, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    const escaped = command.replace(/"/g, '\\"');
+    return runOnProxmox(jumpBox, targetHost, `pct exec ${vmid} -- sh -c "${escaped}"`);
+}
+
+async function waitForHost(jumpBox: string, targetHost: string, maxWaitSeconds: number = 300): Promise<boolean> {
+    const startTime = Date.now();
+    const checkInterval = 10000; // 10 seconds
+
+    console.log(`   Waiting up to ${maxWaitSeconds}s for host to come back online...`);
+
+    while ((Date.now() - startTime) < maxWaitSeconds * 1000) {
+        try {
+            const result = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY', connectTimeout: 10 })
+                .exec('echo "ONLINE"');
+
+            if (result.stdout?.includes('ONLINE')) {
+                const elapsed = Math.round((Date.now() - startTime) / 1000);
+                console.log(`   ✅ Host online after ${elapsed}s`);
+                return true;
+            }
+        } catch (e) {
+            // Host not ready yet, continue waiting
+            const elapsed = Math.round((Date.now() - startTime) / 1000);
+            process.stdout.write(`\r   ⏳ Waiting... ${elapsed}s elapsed    `);
+        }
+        await new Promise(r => setTimeout(r, checkInterval));
+    }
+
+    console.log('\n   ❌ Host did not come back online within timeout');
+    return false;
+}
+
+async function rebootHost(jumpBox: string, targetHost: string): Promise<void> {
+    console.log('   Initiating reboot...');
+    try {
+        // Use nohup to ensure reboot happens even if SSH connection drops
+        await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('nohup sh -c "sleep 2 && reboot" &>/dev/null &');
+    } catch (e) {
+        // Expected - connection will drop during reboot
+    }
+
+    // Wait a bit for reboot to initiate
+    console.log('   Waiting 30s for reboot to begin...');
+    await new Promise(r => setTimeout(r, 30000));
+}
+
+async function main() {
+    console.log('╔═══════════════════════════════════════════════════════════════╗');
+    console.log('║      K3s Complete Pipeline: Pave → Reboot → Deploy            ║');
+    console.log('╚═══════════════════════════════════════════════════════════════╝\n');
+    console.log(`Mode: ${DEPLOY ? '🔴 DEPLOY' : '🟡 DRY RUN'}`);
+    console.log('---\n');
+
+    if (!DEPLOY) {
+        console.log('Run with DEPLOY=true to execute the full pipeline.\n');
+        console.log('This will:');
+        console.log('  1. Modify GRUB on proxmox-2 to enable cgroup v1');
+        console.log('  2. REBOOT proxmox-2');
+        console.log('  3. Wait for it to come back online');
+        console.log('  4. Deploy K3s in an LXC container');
+        return;
+    }
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jumpBox || !targetHost) {
+        console.error('❌ Missing Proxmox host secrets');
+        process.exit(1);
+    }
+
+    console.log(`Jump box: ${jumpBox}`);
+    console.log(`Target:   ${targetHost}`);
+    console.log('---\n');
+
+    // =========================================================================
+    // PHASE 1: CHECK AND PAVE HOST
+    // =========================================================================
+    console.log('═══════════════════════════════════════════════════════════════');
+    console.log('PHASE 1: HOST PAVING');
+    console.log('═══════════════════════════════════════════════════════════════\n');
+
+    // Check cgroup version
+    console.log('🔍 Checking cgroup version...');
+    const cgroupType = await runOnProxmox(jumpBox, targetHost, 'stat -fc %T /sys/fs/cgroup');
+    const isCgroupV2 = cgroupType.stdout?.trim() === 'cgroup2fs';
+    console.log(`   Type: ${cgroupType.stdout?.trim()}`);
+    console.log(`   Is cgroup v2: ${isCgroupV2 ? '❌ YES' : '✅ NO'}`);
+
+    let needsReboot = false;
+
+    if (isCgroupV2) {
+        // Check if param already in GRUB
+        const grubCheck = await runOnProxmox(jumpBox, targetHost,
+            `grep -q "${CGROUP_V1_PARAM}" /etc/default/grub && echo "SET" || echo "NOT_SET"`);
+
+        if (grubCheck.stdout?.includes('NOT_SET')) {
+            console.log('\n🔧 Applying cgroup v1 kernel parameter...');
+
+            // Backup
+            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
+            await runOnProxmox(jumpBox, targetHost, `cp /etc/default/grub /etc/default/grub.backup.${timestamp}`);
+            console.log(`   Backed up GRUB config`);
+
+            // Add param
+            const sedCmd = `sed -i 's/^GRUB_CMDLINE_LINUX_DEFAULT="\\(.*\\)"/GRUB_CMDLINE_LINUX_DEFAULT="\\1 ${CGROUP_V1_PARAM}"/' /etc/default/grub`;
+            await runOnProxmox(jumpBox, targetHost, sedCmd);
+
+            // Update GRUB
+            await runOnProxmox(jumpBox, targetHost, 'update-grub 2>&1');
+            console.log('   ✅ GRUB updated');
+
+            needsReboot = true;
+        } else {
+            console.log('\n   Param already in GRUB - checking if reboot needed...');
+            const cmdline = await runOnProxmox(jumpBox, targetHost, 'cat /proc/cmdline');
+            if (!cmdline.stdout?.includes(CGROUP_V1_PARAM)) {
+                needsReboot = true;
+                console.log('   ⚠️  Reboot pending (param not active in kernel)');
+            } else {
+                console.log('   ⚠️  Param in kernel but still showing cgroup v2 - unusual');
+            }
+        }
+    }
+
+    // =========================================================================
+    // PHASE 2: REBOOT IF NEEDED
+    // =========================================================================
+    if (needsReboot) {
+        console.log('\n═══════════════════════════════════════════════════════════════');
+        console.log('PHASE 2: HOST REBOOT');
+        console.log('═══════════════════════════════════════════════════════════════\n');
+
+        console.log('🔄 Rebooting host to apply cgroup v1...');
+        await rebootHost(jumpBox, targetHost);
+
+        const online = await waitForHost(jumpBox, targetHost, 300);
+        if (!online) {
+            console.log('\n❌ Host did not come back online. Please check manually.');
+            process.exit(1);
+        }
+
+        // Verify cgroup is now v1
+        console.log('\n🔍 Verifying cgroup version after reboot...');
+        const newCgroupType = await runOnProxmox(jumpBox, targetHost, 'stat -fc %T /sys/fs/cgroup');
+        console.log(`   Type: ${newCgroupType.stdout?.trim()}`);
+
+        if (newCgroupType.stdout?.trim() === 'cgroup2fs') {
+            console.log('   ❌ Still cgroup v2 - fix did not apply');
+            process.exit(1);
+        }
+        console.log('   ✅ Now using cgroup v1!');
+    } else if (!isCgroupV2) {
+        console.log('\n✅ Host already has cgroup v1 - skipping reboot');
+    }
+
+    // =========================================================================
+    // PHASE 3: DEPLOY K3S
+    // =========================================================================
+    console.log('\n═══════════════════════════════════════════════════════════════');
+    console.log('PHASE 3: K3S DEPLOYMENT');
+    console.log('═══════════════════════════════════════════════════════════════\n');
+
+    // Destroy existing container
+    console.log('🗑️  Cleaning up existing container...');
+    const exists = await runOnProxmox(jumpBox, targetHost, `pct status ${K3S_CONFIG.vmid} 2>&1 || echo "NOT_EXISTS"`);
+    if (!exists.stdout?.includes('NOT_EXISTS')) {
+        await runOnProxmox(jumpBox, targetHost, `pct stop ${K3S_CONFIG.vmid} --force 2>/dev/null || true`);
+        await new Promise(r => setTimeout(r, 3000));
+        await runOnProxmox(jumpBox, targetHost, `pct destroy ${K3S_CONFIG.vmid} --force`);
+        console.log('   ✅ Destroyed');
+    } else {
+        console.log('   ✅ No existing container');
+    }
+
+    // Create container
+    console.log('\n🏗️  Creating K3s container...');
+    const templatePath = `${TEMPLATE_INFO.alpine.storage}:vztmpl/${TEMPLATE_INFO.alpine.filename}`;
+    const createCmd = [
+        `pct create ${K3S_CONFIG.vmid} ${templatePath}`,
+        `--hostname ${K3S_CONFIG.hostname}`,
+        `--cores ${K3S_CONFIG.cores}`,
+        `--memory ${K3S_CONFIG.memory}`,
+        `--rootfs ${K3S_CONFIG.storage}:${K3S_CONFIG.disk}`,
+        '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+        '--unprivileged 0',
+        '--features nesting=1,fuse=1,mknod=1',
+        '--onboot 1',
+    ].join(' ');
+
+    await runOnProxmox(jumpBox, targetHost, createCmd);
+    console.log('   ✅ Created');
+
+    // Apply LXC config
+    console.log('\n🔧 Applying LXC configuration...');
+    const configPath = `/etc/pve/lxc/${K3S_CONFIG.vmid}.conf`;
+    for (const line of K3S_LXC_CONFIG) {
+        await runOnProxmox(jumpBox, targetHost, `echo '${line}' >> ${configPath}`);
+    }
+    console.log('   ✅ Applied');
+
+    // Start container
+    console.log('\n🚀 Starting container...');
+    await runOnProxmox(jumpBox, targetHost, `pct start ${K3S_CONFIG.vmid}`);
+    await new Promise(r => setTimeout(r, 10000));
+
+    const ipResult = await runOnProxmox(jumpBox, targetHost,
+        `pct exec ${K3S_CONFIG.vmid} -- ip -4 addr show eth0 | grep -oP '(?<=inet\\s)\\d+(\\.\\d+){3}'`);
+    console.log(`   🌐 IP: ${ipResult.stdout?.trim()}`);
+
+    // Install prerequisites
+    console.log('\n📦 Installing prerequisites...');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'apk update && apk add --no-cache curl bash openrc');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ln -sf /dev/console /dev/kmsg');
+    console.log('   ✅ Done');
+
+    // Install K3s
+    console.log('\n🚀 Installing K3s...');
+    const installCmd = `curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC='server ${K3S_FLAGS}' sh -`;
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, installCmd);
+    console.log('   ✅ Installation initiated');
+
+    // =========================================================================
+    // PHASE 4: VERIFY
+    // =========================================================================
+    console.log('\n═══════════════════════════════════════════════════════════════');
+    console.log('PHASE 4: VERIFICATION');
+    console.log('═══════════════════════════════════════════════════════════════\n');
+
+    console.log('⏳ Waiting 60s for K3s to start...');
+    await new Promise(r => setTimeout(r, 60000));
+
+    const nodes = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s kubectl get nodes 2>&1');
+    console.log(nodes.stdout?.trim());
+
+    if (nodes.stdout?.includes('Ready')) {
+        console.log('\n╔═══════════════════════════════════════════════════════════════╗');
+        console.log('║           🎉 K3S CLUSTER IS RUNNING! 🎉                        ║');
+        console.log('╚═══════════════════════════════════════════════════════════════╝\n');
+
+        const version = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s --version');
+        console.log(`📦 ${version.stdout?.trim()}`);
+
+        console.log('\n📊 System pods:');
+        const pods = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s kubectl get pods -A');
+        console.log(pods.stdout?.trim());
+
+        console.log('\n📋 Kubeconfig:');
+        console.log(`   pct exec ${K3S_CONFIG.vmid} -- cat /etc/rancher/k3s/k3s.yaml`);
+    } else {
+        console.log('\n⚠️  K3s not ready yet. Logs:');
+        const logs = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'tail -30 /var/log/k3s.log 2>&1');
+        console.log(logs.stdout?.trim());
```

</details>

---

### Commit: `a48e122`

**Message**: docs(k3s): comprehensive cgroup v2 limitation research

```
Author: Shadow Runner
Date: Thu Jan 1 15:51:59 2026 -0700

docs(k3s): comprehensive cgroup v2 limitation research

Phase 2.14: Definitive K3s on LXC conclusion

## Key Finding
K3s cannot run in Proxmox LXC on cgroup v2 hosts due to
cgroup.subtree_control delegation limitation.

## What Works
- LXC creation, AppArmor unconfined, /proc/sys write access
- K3s kubelet starts with --kubelet-arg=cgroups-per-qos=false

## What Fails
- openat2 /sys/fs/cgroup/k8s.io/.../cpu.weight: no such file
- cgroup.subtree_control cannot be written from inside LXC
- Both Docker and containerd hit same issue

## Solutions
1. Enable cgroup v1 on Proxmox (kernel param + reboot)
2. Use VM instead of LXC
3. Use K3d on capable host

Scripts added:
- k3s-nuke-and-pave.ts: Clean containerd deployment
- k3s-nuke-pave-v2.ts: cgroup v2 fixes attempted


 examples/k3s-nuke-and-pave.ts                      | 314 +++++++++++++++++++++
 examples/k3s-nuke-pave-v2.ts                       | 204 +++++++++++++
 .../docs/implementation-journey-k3s-homelab.md     | 119 ++++++++
 3 files changed, 637 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-nuke-and-pave.ts b/examples/k3s-nuke-and-pave.ts
new file mode 100644
index 0000000..c5be9e0
--- /dev/null
+++ b/examples/k3s-nuke-and-pave.ts
@@ -0,0 +1,314 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Nuke and Pave Deployment
+ * 
+ * Industry-standard approach: destroy existing → create fresh → configure → deploy
+ * 
+ * Key differences from previous attempts:
+ * - Uses containerd (K3s default) instead of Docker
+ * - Fewer layers = simpler cgroup management
+ * - Complete nuke-and-pave, no remediation
+ * 
+ * Usage:
+ *   DEPLOY=true pnpm tsx examples/k3s-nuke-and-pave.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import { TEMPLATE_INFO } from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+// Configuration
+const DEPLOY = process.env.DEPLOY === 'true';
+const DRY_RUN = !DEPLOY;
+
+const K3S_CONFIG = {
+    vmid: 200,
+    hostname: 'k3s-server-1',
+    proxmoxNode: 'PROXMOX_HOST_2',
+    cores: 2,
+    memory: 2048,
+    disk: 8,
+    storage: 'local-lvm',
+};
+
+// LXC configuration lines required for K3s
+const K3S_LXC_CONFIG = [
+    'lxc.apparmor.profile: unconfined',
+    'lxc.cgroup.devices.allow: a',
+    'lxc.cap.drop:',
+    'lxc.mount.auto: proc:rw sys:rw',
+];
+
+// K3s installation flags (NO Docker - uses containerd)
+const K3S_FLAGS = [
+    '--disable=traefik',
+    '--kubelet-arg=cgroups-per-qos=false',
+    '--kubelet-arg=enforce-node-allocatable=',
+    '--write-kubeconfig-mode=644',
+].join(' ');
+
+async function runOnProxmox(jumpBox: string, targetHost: string, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    return mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(command);
+}
+
+async function runInContainer(jumpBox: string, targetHost: string, vmid: number, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    const escaped = command.replace(/"/g, '\\"');
+    return runOnProxmox(jumpBox, targetHost, `pct exec ${vmid} -- sh -c "${escaped}"`);
+}
+
+async function main() {
+    console.log('╔══════════════════════════════════════════════════════════════╗');
+    console.log('║         K3s Nuke and Pave Deployment (containerd)            ║');
+    console.log('╚══════════════════════════════════════════════════════════════╝\n');
+    console.log(`Mode: ${DEPLOY ? '🔴 DEPLOY (destructive)' : '🟡 DRY RUN'}`);
+    console.log(`Runtime: containerd (K3s built-in, no Docker)`);
+    console.log('---\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve(K3S_CONFIG.proxmoxNode))?.value;
+
+    if (!jumpBox || !targetHost) {
+        console.error('❌ Missing Proxmox host secrets');
+        process.exit(1);
+    }
+
+    console.log('📋 Configuration:');
+    console.log(`   Jump box: ${jumpBox}`);
+    console.log(`   Target: ${targetHost}`);
+    console.log(`   VMID: ${K3S_CONFIG.vmid}`);
+    console.log(`   Hostname: ${K3S_CONFIG.hostname}`);
+    console.log(`   Resources: ${K3S_CONFIG.cores} cores, ${K3S_CONFIG.memory}MB RAM, ${K3S_CONFIG.disk}GB disk`);
+    console.log('---\n');
+
+    // =========================================================================
+    // PHASE 1: NUKE - Destroy existing container
+    // =========================================================================
+    console.log('═══════════════════════════════════════════════════════════════');
+    console.log('PHASE 1: NUKE - Destroying existing container');
+    console.log('═══════════════════════════════════════════════════════════════\n');
+
+    const existsCheck = await runOnProxmox(jumpBox, targetHost,
+        `pct status ${K3S_CONFIG.vmid} 2>&1 || echo "NOT_EXISTS"`);
+
+    if (!existsCheck.stdout?.includes('NOT_EXISTS')) {
+        console.log(`🗑️  Container ${K3S_CONFIG.vmid} exists. Destroying...`);
+        if (!DRY_RUN) {
+            // Force stop if running
+            await runOnProxmox(jumpBox, targetHost,
+                `pct stop ${K3S_CONFIG.vmid} --force 2>/dev/null || true`);
+            await new Promise(r => setTimeout(r, 3000));
+
+            // Destroy
+            const destroyResult = await runOnProxmox(jumpBox, targetHost,
+                `pct destroy ${K3S_CONFIG.vmid} --force`);
+            if (destroyResult.exitCode !== 0) {
+                console.log(`   ⚠️  Destroy warning: ${destroyResult.stderr}`);
+            }
+        }
+        console.log('   ✅ Container destroyed');
+    } else {
+        console.log('   ✅ No existing container to destroy');
+    }
+
+    // =========================================================================
+    // PHASE 2: PAVE - Create fresh container with K3s config
+    // =========================================================================
+    console.log('\n═══════════════════════════════════════════════════════════════');
+    console.log('PHASE 2: PAVE - Creating fresh K3s-ready container');
+    console.log('═══════════════════════════════════════════════════════════════\n');
+
+    // Step 2.1: Ensure template available
+    console.log('📦 Step 2.1: Checking template...');
+    const templateCheck = await runOnProxmox(jumpBox, targetHost,
+        `pveam list local | grep -q "${TEMPLATE_INFO.alpine.filename}" && echo "EXISTS" || echo "MISSING"`);
+
+    if (templateCheck.stdout?.includes('MISSING')) {
+        console.log(`   ⬇️ Downloading ${TEMPLATE_INFO.alpine.filename}...`);
+        if (!DRY_RUN) {
+            await runOnProxmox(jumpBox, targetHost, 'pveam update');
+            await runOnProxmox(jumpBox, targetHost,
+                `pveam download ${TEMPLATE_INFO.alpine.storage} ${TEMPLATE_INFO.alpine.downloadName}`);
+        }
+    }
+    console.log('   ✅ Template ready');
+
+    // Step 2.2: Create container (NOT started yet - we need to modify config first)
+    console.log('\n🏗️  Step 2.2: Creating container...');
+    const templatePath = `${TEMPLATE_INFO.alpine.storage}:vztmpl/${TEMPLATE_INFO.alpine.filename}`;
+    const createCmd = [
+        `pct create ${K3S_CONFIG.vmid} ${templatePath}`,
+        `--hostname ${K3S_CONFIG.hostname}`,
+        `--cores ${K3S_CONFIG.cores}`,
+        `--memory ${K3S_CONFIG.memory}`,
+        `--rootfs ${K3S_CONFIG.storage}:${K3S_CONFIG.disk}`,
+        '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+        '--unprivileged 0',
+        '--features nesting=1,fuse=1,mknod=1',
+        '--onboot 1',
+        // NOT starting yet: need to add LXC config first
+    ].join(' ');
+
+    if (DRY_RUN) {
+        console.log(`   [DRY RUN] Would run: pct create ${K3S_CONFIG.vmid} ...`);
+    } else {
+        const createResult = await runOnProxmox(jumpBox, targetHost, `${createCmd} 2>&1`);
+        if (createResult.exitCode !== 0) {
+            console.log(`   ❌ Create failed: ${createResult.stdout}`);
+            process.exit(1);
+        }
+    }
+    console.log('   ✅ Container created (not started)');
+
+    // Step 2.3: Add K3s-specific LXC configuration
+    console.log('\n🔧 Step 2.3: Applying K3s LXC configuration...');
+    const configPath = `/etc/pve/lxc/${K3S_CONFIG.vmid}.conf`;
+
+    for (const line of K3S_LXC_CONFIG) {
+        console.log(`   Adding: ${line}`);
+        if (!DRY_RUN) {
+            await runOnProxmox(jumpBox, targetHost, `echo '${line}' >> ${configPath}`);
+        }
+    }
+    console.log('   ✅ K3s LXC config applied');
+
+    // Step 2.4: Show final config
+    console.log('\n📄 Step 2.4: Final LXC configuration:');
+    if (!DRY_RUN) {
+        const config = await runOnProxmox(jumpBox, targetHost, `cat ${configPath}`);
+        console.log(config.stdout);
+    }
+
+    // Step 2.5: Start container
+    console.log('🚀 Step 2.5: Starting container...');
+    if (!DRY_RUN) {
+        await runOnProxmox(jumpBox, targetHost, `pct start ${K3S_CONFIG.vmid}`);
+        console.log('   ⏳ Waiting 10s for boot...');
+        await new Promise(r => setTimeout(r, 10000));
+    }
+    console.log('   ✅ Container started');
+
+    // Get IP
+    let containerIp = 'unknown';
+    if (!DRY_RUN) {
+        const ipResult = await runOnProxmox(jumpBox, targetHost,
+            `pct exec ${K3S_CONFIG.vmid} -- ip -4 addr show eth0 2>/dev/null | grep -oP '(?<=inet\\s)\\d+(\\.\\d+){3}'`);
+        containerIp = ipResult.stdout?.trim() || 'unknown';
+    }
+    console.log(`   🌐 IP: ${containerIp}`);
+
+    // =========================================================================
+    // PHASE 3: PROVISION - Install K3s with containerd
+    // =========================================================================
+    console.log('\n═══════════════════════════════════════════════════════════════');
+    console.log('PHASE 3: PROVISION - Installing K3s (containerd runtime)');
+    console.log('═══════════════════════════════════════════════════════════════\n');
+
+    // Step 3.1: Install prerequisites
+    console.log('📦 Step 3.1: Installing prerequisites...');
+    if (!DRY_RUN) {
+        await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+            'apk update && apk add --no-cache curl bash openrc');
+    }
+    console.log('   ✅ Prerequisites installed');
+
+    // Step 3.2: Create /dev/kmsg symlink
+    console.log('\n🔧 Step 3.2: Creating /dev/kmsg symlink...');
+    if (!DRY_RUN) {
+        await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ln -sf /dev/console /dev/kmsg');
+    }
+    console.log('   ✅ /dev/kmsg ready');
+
+    // Step 3.3: Test /proc/sys write access
+    console.log('\n🔧 Step 3.3: Verifying /proc/sys write access...');
+    if (!DRY_RUN) {
+        const writeTest = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+            'echo 0 > /proc/sys/vm/overcommit_memory 2>&1 && echo "WRITE OK" || echo "WRITE FAILED"');
+        console.log(`   Result: ${writeTest.stdout?.trim()}`);
+        if (writeTest.stdout?.includes('FAILED')) {
+            console.log('   ❌ /proc/sys not writable - K3s will fail');
+            process.exit(1);
+        }
+    }
+    console.log('   ✅ /proc/sys writable');
+
+    // Step 3.4: Install K3s with containerd (NO Docker)
+    console.log('\n🚀 Step 3.4: Installing K3s (containerd runtime)...');
+    console.log(`   Flags: ${K3S_FLAGS}`);
+
+    const installCmd = `curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC='server ${K3S_FLAGS}' sh -`;
+
+    if (!DRY_RUN) {
+        const installResult = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, installCmd);
+        console.log(`   Exit code: ${installResult.exitCode}`);
+        if (installResult.exitCode !== 0) {
+            console.log(`   ⚠️  Install may have issues`);
+        }
+    }
+    console.log('   ✅ K3s installation initiated');
+
+    // =========================================================================
+    // PHASE 4: VERIFY - Check K3s cluster
+    // =========================================================================
+    console.log('\n═══════════════════════════════════════════════════════════════');
+    console.log('PHASE 4: VERIFY - Checking K3s cluster');
+    console.log('═══════════════════════════════════════════════════════════════\n');
+
+    console.log('⏳ Waiting 60s for K3s to start...');
+    if (!DRY_RUN) {
+        await new Promise(r => setTimeout(r, 60000));
+    }
+
+    console.log('\n🔍 Checking nodes...');
+    if (!DRY_RUN) {
+        const nodes = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+            'k3s kubectl get nodes 2>&1');
+        console.log(nodes.stdout?.trim() || 'No output');
+
+        if (nodes.stdout?.includes('Ready')) {
+            console.log('\n╔══════════════════════════════════════════════════════════════╗');
+            console.log('║          🎉 K3S CLUSTER IS RUNNING! 🎉                        ║');
+            console.log('╚══════════════════════════════════════════════════════════════╝\n');
+
+            // Version
+            const version = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s --version');
+            console.log(`📦 Version: ${version.stdout?.trim()}`);
+
+            // Pods
+            console.log('\n📊 System pods:');
+            const pods = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+                'k3s kubectl get pods -A 2>&1');
+            console.log(pods.stdout?.trim());
+
+            // Container runtime
+            console.log('\n🔧 Container runtime:');
+            const runtime = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+                'k3s kubectl get nodes -o wide 2>&1 | head -2');
+            console.log(runtime.stdout?.trim());
+
+            console.log('\n📋 Next steps:');
+            console.log(`   Get kubeconfig: pct exec ${K3S_CONFIG.vmid} -- cat /etc/rancher/k3s/k3s.yaml`);
+            console.log(`   Container IP: ${containerIp}`);
+        } else {
+            console.log('\n⚠️  K3s not Ready yet. Checking logs...');
+            const logs = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+                'tail -30 /var/log/k3s.log 2>&1');
+            console.log(logs.stdout?.trim());
+        }
+    }
+
+    console.log('\n═══════════════════════════════════════════════════════════════');
+    console.log('Nuke and Pave Complete');
+    console.log('═══════════════════════════════════════════════════════════════');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-nuke-pave-v2.ts b/examples/k3s-nuke-pave-v2.ts
new file mode 100644
index 0000000..701a6e3
--- /dev/null
+++ b/examples/k3s-nuke-pave-v2.ts
@@ -0,0 +1,204 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Nuke and Pave v2 - Proper cgroup v2 Configuration
+ * 
+ * Key fixes from research:
+ * 1. Use lxc.cgroup2.* syntax (lxc.cgroup.* is IGNORED on cgroup v2)
+ * 2. Enable cgroup controller delegation properly
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import { TEMPLATE_INFO } from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const K3S_CONFIG = {
+    vmid: 200,
+    hostname: 'k3s-server-1',
+    proxmoxNode: 'PROXMOX_HOST_2',
+    cores: 2,
+    memory: 2048,
+    disk: 8,
+    storage: 'local-lvm',
+};
+
+// Updated LXC config for cgroup v2
+// Note: lxc.cgroup2.* must be used instead of lxc.cgroup.* on cgroup v2 hosts
+const K3S_LXC_CONFIG = [
+    'lxc.apparmor.profile: unconfined',
+    'lxc.cap.drop:',
+    'lxc.mount.auto: proc:rw sys:rw cgroup:rw:force',
+    // For cgroup v2, we need cgroup2 syntax:
+    'lxc.cgroup2.devices.allow: a',
+    // Enable all controllers
+    'lxc.cgroup2.memory.max: max',
+];
+
+const K3S_FLAGS = [
+    '--disable=traefik',
+    '--kubelet-arg=cgroups-per-qos=false',
+    '--kubelet-arg=enforce-node-allocatable=',
+    '--kubelet-arg=fail-swap-on=false',
+    '--write-kubeconfig-mode=644',
+].join(' ');
+
+async function runOnProxmox(jumpBox: string, targetHost: string, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    return mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(command);
+}
+
+async function runInContainer(jumpBox: string, targetHost: string, vmid: number, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    const escaped = command.replace(/"/g, '\\"');
+    return runOnProxmox(jumpBox, targetHost, `pct exec ${vmid} -- sh -c "${escaped}"`);
+}
+
+async function main() {
+    console.log('╔═══════════════════════════════════════════════════════════════╗');
+    console.log('║   K3s Nuke and Pave v2 - Proper cgroup v2 Configuration       ║');
+    console.log('╚═══════════════════════════════════════════════════════════════╝\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve(K3S_CONFIG.proxmoxNode))?.value;
+
+    if (!jumpBox || !targetHost) {
+        console.error('❌ Missing secrets');
+        process.exit(1);
+    }
+
+    // Phase 1: NUKE
+    console.log('═══ PHASE 1: NUKE ═══\n');
+    const exists = await runOnProxmox(jumpBox, targetHost, `pct status ${K3S_CONFIG.vmid} 2>&1 || echo "NOT_EXISTS"`);
+    if (!exists.stdout?.includes('NOT_EXISTS')) {
+        console.log('🗑️  Destroying existing container...');
+        await runOnProxmox(jumpBox, targetHost, `pct stop ${K3S_CONFIG.vmid} --force 2>/dev/null || true`);
+        await new Promise(r => setTimeout(r, 3000));
+        await runOnProxmox(jumpBox, targetHost, `pct destroy ${K3S_CONFIG.vmid} --force`);
+        console.log('   ✅ Destroyed');
+    } else {
+        console.log('   ✅ No existing container');
+    }
+
+    // Phase 2: PAVE
+    console.log('\n═══ PHASE 2: PAVE ═══\n');
+
+    // Create container
+    const templatePath = `${TEMPLATE_INFO.alpine.storage}:vztmpl/${TEMPLATE_INFO.alpine.filename}`;
+    const createCmd = [
+        `pct create ${K3S_CONFIG.vmid} ${templatePath}`,
+        `--hostname ${K3S_CONFIG.hostname}`,
+        `--cores ${K3S_CONFIG.cores}`,
+        `--memory ${K3S_CONFIG.memory}`,
+        `--rootfs ${K3S_CONFIG.storage}:${K3S_CONFIG.disk}`,
+        '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+        '--unprivileged 0',
+        '--features nesting=1,fuse=1,mknod=1',
+        '--onboot 1',
+    ].join(' ');
+
+    console.log('🏗️  Creating container...');
+    const createResult = await runOnProxmox(jumpBox, targetHost, `${createCmd} 2>&1`);
+    if (createResult.exitCode !== 0) {
+        console.log(`   ❌ Failed: ${createResult.stdout}`);
+        process.exit(1);
+    }
+    console.log('   ✅ Created');
+
+    // Apply LXC config
+    console.log('\n🔧 Applying cgroup v2 configuration...');
+    const configPath = `/etc/pve/lxc/${K3S_CONFIG.vmid}.conf`;
+    for (const line of K3S_LXC_CONFIG) {
+        console.log(`   Adding: ${line}`);
+        await runOnProxmox(jumpBox, targetHost, `echo '${line}' >> ${configPath}`);
+    }
+
+    // Show config
+    console.log('\n📄 Final config:');
+    const config = await runOnProxmox(jumpBox, targetHost, `cat ${configPath}`);
+    console.log(config.stdout);
+
+    // Start
+    console.log('🚀 Starting...');
+    await runOnProxmox(jumpBox, targetHost, `pct start ${K3S_CONFIG.vmid}`);
+    console.log('   ⏳ Waiting 10s...');
+    await new Promise(r => setTimeout(r, 10000));
+
+    // Get IP
+    const ipResult = await runOnProxmox(jumpBox, targetHost,
+        `pct exec ${K3S_CONFIG.vmid} -- ip -4 addr show eth0 | grep -oP '(?<=inet\\s)\\d+(\\.\\d+){3}'`);
+    console.log(`   🌐 IP: ${ipResult.stdout?.trim()}`);
+
+    // Phase 3: PROVISION
+    console.log('\n═══ PHASE 3: PROVISION ═══\n');
+
+    // Check cgroup structure inside container
+    console.log('🔍 Checking cgroup structure...');
+    const cgroupType = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'stat -fc %T /sys/fs/cgroup');
+    console.log(`   Cgroup type: ${cgroupType.stdout?.trim()}`);
+
+    const controllers = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+        'cat /sys/fs/cgroup/cgroup.controllers 2>/dev/null || echo "none"');
+    console.log(`   Controllers: ${controllers.stdout?.trim()}`);
+
+    const subtree = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+        'cat /sys/fs/cgroup/cgroup.subtree_control 2>/dev/null || echo "none"');
+    console.log(`   Subtree control: ${subtree.stdout?.trim()}`);
+
+    // Prerequisites
+    console.log('\n📦 Installing prerequisites...');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'apk update && apk add --no-cache curl bash openrc');
+    console.log('   ✅ Done');
+
+    // kmsg
+    console.log('\n🔧 Creating /dev/kmsg...');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ln -sf /dev/console /dev/kmsg');
+    console.log('   ✅ Done');
+
+    // Try to enable cgroup controllers
+    console.log('\n🔧 Enabling cgroup controllers...');
+    const enableResult = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+        'echo "+cpu +cpuset +memory +pids" > /sys/fs/cgroup/cgroup.subtree_control 2>&1 || echo "Failed to enable"');
+    console.log(`   Result: ${enableResult.stdout?.trim() || 'OK'}`);
+
+    // Verify subtree control
+    const subtree2 = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+        'cat /sys/fs/cgroup/cgroup.subtree_control 2>/dev/null || echo "none"');
+    console.log(`   Subtree control now: ${subtree2.stdout?.trim()}`);
+
```

</details>

---

### Commit: `b7662c6`

**Message**: feat(k3s): comprehensive LXC/cgroup debugging scripts

```
Author: Shadow Runner
Date: Thu Jan 1 15:34:41 2026 -0700

feat(k3s): comprehensive LXC/cgroup debugging scripts

Research findings for K3s on Proxmox LXC with cgroups v2:

LXC Config (all required):
- lxc.apparmor.profile: unconfined
- lxc.cgroup.devices.allow: a
- lxc.cap.drop: (empty)
- lxc.mount.auto: proc:rw sys:rw

K3s flags for LXC:
- --kubelet-arg=cgroups-per-qos=false
- --kubelet-arg=enforce-node-allocatable=

Remaining issue:
Docker inside LXC has nested cgroup v2 delegation issues.
Error: openat2 /sys/fs/cgroup/docker/.../cpu.weight: no such file

Scripts added:
- k3s-complete-fix.ts: Full LXC config
- k3s-cgroup-fix.ts: Diagnose cgroup controllers
- k3s-cgroupv2-fix.ts: K3s flags for cgroups v2


 examples/k3s-cgroup-fix.ts   | 116 +++++++++++++++++++++++++++++
 examples/k3s-cgroupv2-fix.ts | 128 ++++++++++++++++++++++++++++++++
 examples/k3s-complete-fix.ts | 169 +++++++++++++++++++++++++++++++++++++++++++
 3 files changed, 413 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-cgroup-fix.ts b/examples/k3s-cgroup-fix.ts
new file mode 100644
index 0000000..a89a8f8
--- /dev/null
+++ b/examples/k3s-cgroup-fix.ts
@@ -0,0 +1,116 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Cgroup Fix: Add cgroup2 controller delegation
+ * 
+ * K3s on cgroups v2 needs proper controller delegation.
+ * This script adds the necessary cgroup2 configuration.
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
+async function main() {
+    console.log('=== K3s Cgroup Fix ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+
+    if (!jumpBox || !targetHost) {
+        console.error('Missing host secrets');
+        process.exit(1);
+    }
+
+    // Check cgroup version on host
+    console.log('🔍 Step 1: Checking cgroup version on Proxmox host...');
+    const cgroupCheck = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`stat -fc %T /sys/fs/cgroup`);
+    console.log(`   Host cgroup type: ${cgroupCheck.stdout?.trim()}`);
+    // cgroup2fs = cgroups v2, tmpfs = cgroups v1
+
+    // Check what controllers are available
+    console.log('\n🔍 Step 2: Checking available cgroup controllers...');
+    const controllersCheck = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`cat /sys/fs/cgroup/cgroup.controllers 2>/dev/null || cat /proc/cgroups`);
+    console.log(`   Controllers: ${controllersCheck.stdout?.trim()}`);
+
+    // Check cgroup version inside container
+    console.log('\n🔍 Step 3: Checking cgroup inside container...');
+    const containerCgroupCheck = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- stat -fc %T /sys/fs/cgroup 2>/dev/null || echo "Not available"`);
+    console.log(`   Container cgroup type: ${containerCgroupCheck.stdout?.trim()}`);
+
+    // Check container's cgroup controllers
+    console.log('\n🔍 Step 4: Container cgroup controllers...');
+    const containerControllers = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- cat /sys/fs/cgroup/cgroup.controllers 2>/dev/null || echo "None"`);
+    console.log(`   Controllers: ${containerControllers.stdout?.trim()}`);
+
+    // Try reinstalling K3s with cgroupfs driver
+    console.log('\n🔧 Step 5: Reinstalling K3s with cgroup fix...');
+
+    // First, stop existing K3s
+    console.log('   Stopping existing K3s...');
+    await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "k3s-killall.sh 2>/dev/null || rc-service k3s stop 2>/dev/null || true"`);
+
+    // Reinstall K3s with proper flags for LXC
+    console.log('   Installing K3s with LXC-compatible flags...');
+    const k3sInstall = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC='server --docker --disable traefik --kubelet-arg=cgroup-driver=cgroupfs --kubelet-arg=enforce-node-allocatable=' sh -"`);
+
+    console.log(`   Exit code: ${k3sInstall.exitCode}`);
+
+    console.log('   ⏳ Waiting 60s for K3s to start...');
+    await new Promise(r => setTimeout(r, 60000));
+
+    // Verify
+    console.log('\n✅ Step 6: Verifying K3s...');
+    const nodes = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- k3s kubectl get nodes 2>&1`);
+    console.log(nodes.stdout?.trim() || 'No output');
+
+    if (nodes.stdout?.includes('Ready')) {
+        console.log('\n🎉 K3S IS RUNNING!');
+    } else {
+        // Check recent logs
+        console.log('\n📜 Recent K3s logs:');
+        const logs = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${VMID} -- tail -20 /var/log/k3s.log 2>&1`);
+        console.log(logs.stdout?.trim() || 'No logs');
+    }
+
+    console.log('\n=== Cgroup Fix Complete ===');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-cgroupv2-fix.ts b/examples/k3s-cgroupv2-fix.ts
new file mode 100644
index 0000000..4285448
--- /dev/null
+++ b/examples/k3s-cgroupv2-fix.ts
@@ -0,0 +1,128 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Final Fix: cgroups v2 compatibility
+ * 
+ * K3s on cgroups v2 in LXC needs to disable QoS cgroups because
+ * the container doesn't have permission to create cgroup hierarchies.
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
+async function main() {
+    console.log('=== K3s cgroups v2 Final Fix ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+
+    if (!jumpBox || !targetHost) {
+        console.error('Missing host secrets');
+        process.exit(1);
+    }
+
+    // Stop K3s
+    console.log('🛑 Step 1: Stopping K3s...');
+    await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "k3s-killall.sh 2>/dev/null || rc-service k3s stop 2>/dev/null || true"`);
+
+    // Uninstall K3s cleanly
+    console.log('\n🗑️ Step 2: Cleaning up K3s...');
+    await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "k3s-uninstall.sh 2>/dev/null || true"`);
+
+    // Create /dev/kmsg symlink
+    console.log('\n🔧 Step 3: Creating /dev/kmsg symlink...');
+    await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- ln -sf /dev/console /dev/kmsg`);
+
+    // Install K3s with cgroups v2 compatible flags
+    console.log('\n🚀 Step 4: Installing K3s with cgroups v2 compatibility...');
+
+    // Key flags:
+    // --kubelet-arg=cgroups-per-qos=false : Disable QoS cgroups (we can't create kubepods hierarchy)
+    // --kubelet-arg=enforce-node-allocatable= : Empty means don't enforce
+    // --kubelet-arg=feature-gates=KubeletCgroupDriverFromCRI=false : Use legacy detection
+    const k3sFlags = [
+        '--docker',
+        '--disable=traefik',
+        '--kubelet-arg=cgroups-per-qos=false',
+        '--kubelet-arg=enforce-node-allocatable=',
+        '--write-kubeconfig-mode=644',
+    ].join(' ');
+
+    const installCmd = `curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC='server ${k3sFlags}' sh -`;
+    console.log(`   Command flags: ${k3sFlags}`);
+
+    const result = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "${installCmd}"`);
+
+    console.log(`   Exit code: ${result.exitCode}`);
+
+    console.log('\n   ⏳ Waiting 60s for K3s to start...');
+    await new Promise(r => setTimeout(r, 60000));
+
+    // Check nodes
+    console.log('\n✅ Step 5: Checking K3s nodes...');
+    const nodes = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- k3s kubectl get nodes 2>&1`);
+    console.log(nodes.stdout?.trim() || 'No output');
+
+    if (nodes.stdout?.includes('Ready')) {
+        console.log('\n🎉🎉🎉 K3S CLUSTER IS RUNNING! 🎉🎉🎉');
+
+        // Get version
+        const version = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${VMID} -- k3s --version`);
+        console.log(`\n📦 Version: ${version.stdout?.trim()}`);
+
+        // Get pods
+        console.log('\n📊 System pods:');
+        const pods = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${VMID} -- k3s kubectl get pods -A 2>&1`);
+        console.log(pods.stdout?.trim() || 'No pods');
+
+        console.log('\n📋 Kubeconfig location:');
+        console.log(`   pct exec ${VMID} -- cat /etc/rancher/k3s/k3s.yaml`);
+    } else {
+        // Show logs for debugging
+        console.log('\n📜 K3s logs (last 30 lines):');
+        const logs = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${VMID} -- tail -30 /var/log/k3s.log 2>&1`);
+        console.log(logs.stdout?.trim() || 'No logs');
+    }
+
+    console.log('\n=== Fix Complete ===');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-complete-fix.ts b/examples/k3s-complete-fix.ts
new file mode 100644
index 0000000..8b20f1a
--- /dev/null
+++ b/examples/k3s-complete-fix.ts
@@ -0,0 +1,169 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Fix: Apply complete LXC configuration for K3s
+ * 
+ * Based on research, K3s on Proxmox LXC requires:
+ * 1. lxc.apparmor.profile: unconfined  (disable AppArmor)
+ * 2. lxc.cgroup.devices.allow: a       (allow all devices)
+ * 3. lxc.cap.drop:                     (don't drop any capabilities)
+ * 4. lxc.mount.auto: proc:rw sys:rw    (rw access to /proc and /sys)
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
+async function main() {
+    console.log('=== K3s LXC Complete Fix ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+    const configPath = `/etc/pve/lxc/${VMID}.conf`;
+
+    if (!jumpBox || !targetHost) {
+        console.error('Missing host secrets');
+        process.exit(1);
+    }
+
+    // Step 1: Stop container
+    console.log('🛑 Step 1: Stopping container...');
+    await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct stop ${VMID} 2>/dev/null || true`);
+    await new Promise(r => setTimeout(r, 3000));
+    console.log('   ✅ Stopped');
+
+    // Step 2: Show current config
+    console.log('\n📄 Step 2: Current config:');
+    const currentConfig = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`cat ${configPath}`);
+    console.log(currentConfig.stdout);
+
+    // Step 3: Add K3s-required configuration lines
+    console.log('🔧 Step 3: Adding K3s configuration...');
+
+    // Configuration lines required for K3s:
+    const k3sConfig = [
+        'lxc.apparmor.profile: unconfined',
+        'lxc.cgroup.devices.allow: a',
+        'lxc.cap.drop:',
+        'lxc.mount.auto: proc:rw sys:rw',
+    ];
+
+    for (const line of k3sConfig) {
+        const key = line.split(':')[0];
+        // Check if line already exists
+        const check = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`grep -q "^${key}:" ${configPath} && echo "EXISTS" || echo "MISSING"`);
+
+        if (check.stdout?.includes('MISSING')) {
+            console.log(`   Adding: ${line}`);
+            await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`echo '${line}' >> ${configPath}`);
+        } else {
+            console.log(`   Already present: ${key}`);
+        }
+    }
+    console.log('   ✅ Configuration applied');
+
+    // Step 4: Show updated config
+    console.log('\n📄 Step 4: Updated config:');
+    const newConfig = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`cat ${configPath}`);
+    console.log(newConfig.stdout);
+
+    // Step 5: Start container
+    console.log('🚀 Step 5: Starting container...');
+    await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct start ${VMID}`);
+
+    console.log('   ⏳ Waiting 10s for boot...');
+    await new Promise(r => setTimeout(r, 10000));
+    console.log('   ✅ Started');
+
+    // Step 6: Test /proc/sys write
+    console.log('\n🔧 Step 6: Testing /proc/sys write access...');
+    const writeTest = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "echo 0 > /proc/sys/vm/overcommit_memory 2>&1 && echo 'WRITE SUCCESS' || echo 'WRITE FAILED'"`);
+    console.log(`   Result: ${writeTest.stdout?.trim()}`);
+
+    if (writeTest.stdout?.includes('SUCCESS')) {
+        console.log('\n✅ /proc/sys is now WRITABLE!');
+
+        // Step 7: Create /dev/kmsg symlink and restart K3s
+        console.log('\n🔧 Step 7: Setting up K3s...');
+        await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${VMID} -- ln -sf /dev/console /dev/kmsg`);
+
+        console.log('   Restarting K3s service...');
+        await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${VMID} -- rc-service k3s restart 2>&1 || pct exec ${VMID} -- rc-service k3s start 2>&1`);
+
+        console.log('   ⏳ Waiting 45s for K3s to start...');
+        await new Promise(r => setTimeout(r, 45000));
+
+        // Step 8: Verify K3s
+        console.log('\n✅ Step 8: Verifying K3s cluster...');
+        const nodes = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${VMID} -- k3s kubectl get nodes 2>&1`);
+        console.log(nodes.stdout?.trim() || 'No output');
+
+        if (nodes.stdout?.includes('Ready')) {
+            console.log('\n🎉🎉🎉 K3S CLUSTER IS RUNNING! 🎉🎉🎉');
+
+            // Get pods
+            console.log('\n📊 System pods:');
+            const pods = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct exec ${VMID} -- k3s kubectl get pods -A 2>&1 | head -15`);
+            console.log(pods.stdout?.trim() || 'No pods');
+        } else {
+            console.log('\n⚠️ K3s not ready yet. Check logs:');
+            console.log(`   pct exec ${VMID} -- tail -50 /var/log/k3s.log`);
+        }
+    } else {
+        console.log('\n❌ /proc/sys still not writable');
+        console.log('   The configuration may require additional host-level changes');
+    }
+
+    console.log('\n=== Fix Complete ===');
+}
+
+main().catch(console.error);
```

</details>

---

### Commit: `b2a36c7`

**Message**: feat(k3s): add SSH-based deployment scripts

```
Author: Shadow Runner
Date: Thu Jan 1 15:22:27 2026 -0700

feat(k3s): add SSH-based deployment scripts

Complete K3s deployment pipeline (blocked on /proc/sys permissions):
- k3s-deploy-full.ts: Agent-complete deployment via SSH
- k3s-diagnose.ts: Debug K3s installation issues
- k3s-check-config.ts: Inspect LXC config
- k3s-restart-test.ts: Test /proc/sys write access

Finding: lxc.mount.auto: proc:rw sys:rw is in config but
/proc/sys writes still fail. Proxmox 8 may require AppArmor
profile modification or host-level changes.


 examples/k3s-check-config.ts |  32 +++++
 examples/k3s-deploy-full.ts  | 315 +++++++++++++++++++++++++++++++++++++++++++
 examples/k3s-diagnose.ts     |  84 ++++++++++++
 examples/k3s-restart-test.ts |  76 +++++++++++
 4 files changed, 507 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-check-config.ts b/examples/k3s-check-config.ts
new file mode 100644
index 0000000..d35350d
--- /dev/null
+++ b/examples/k3s-check-config.ts
@@ -0,0 +1,32 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check LXC config file for lxc.mount.auto setting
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
+async function main() {
+    console.log('=== LXC Config Check ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+
+    // Check LXC config
+    console.log(`📄 /etc/pve/lxc/${VMID}.conf:`);
+    const configResult = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`cat /etc/pve/lxc/${VMID}.conf`);
+    console.log(configResult.stdout);
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-deploy-full.ts b/examples/k3s-deploy-full.ts
new file mode 100644
index 0000000..5dbba5f
--- /dev/null
+++ b/examples/k3s-deploy-full.ts
@@ -0,0 +1,315 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Full Deployment: Agent-Complete via SSH
+ * 
+ * This script deploys K3s entirely via SSH without requiring Proxmox API tokens.
+ * It uses direct pct commands and manual LXC config modification.
+ * 
+ * The key insight: We already have SSH access to Proxmox hosts via FLEET_SSH_PRIVATE_KEY.
+ * We can apply the lxc.mount.auto fix directly without Terraform.
+ * 
+ * Usage:
+ *   DEPLOY=true pnpm tsx examples/k3s-deploy-full.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import { TEMPLATE_INFO } from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+// Configuration
+const DEPLOY = process.env.DEPLOY === 'true';
+const DRY_RUN = !DEPLOY;
+
+const K3S_CONFIG = {
+    vmid: 200,
+    hostname: 'k3s-server-1',
+    proxmoxNode: 'PROXMOX_HOST_2',  // Vault key
+    cores: 2,
+    memory: 2048,
+    disk: 8,
+    storage: 'local-lvm',
+};
+
+async function runOnProxmox(
+    jumpBox: string,
+    targetHost: string,
+    command: string,
+    projectRoot: string
+): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    return await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(command);
+}
+
+async function runInContainer(
+    jumpBox: string,
+    targetHost: string,
+    vmid: number,
+    command: string,
+    projectRoot: string
+): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    return runOnProxmox(jumpBox, targetHost, `pct exec ${vmid} -- sh -c "${command.replace(/"/g, '\\"')}"`, projectRoot);
+}
+
+async function main() {
+    console.log('=== K3s Full Deployment via SSH ===\n');
+    console.log(`Mode: ${DEPLOY ? '🔴 DEPLOY (will create infrastructure)' : '🟡 DRY RUN (preview only)'}`);
+    console.log('---\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve(K3S_CONFIG.proxmoxNode))?.value;
+
+    if (!jumpBox || !targetHost) {
+        console.error('❌ Missing Proxmox host secrets');
+        console.error('   Required: PROXMOX_HOST_1, PROXMOX_HOST_2');
+        process.exit(1);
+    }
+
+    console.log(`📋 Configuration:`);
+    console.log(`   Jump box: ${jumpBox}`);
+    console.log(`   Target Proxmox: ${targetHost}`);
+    console.log(`   Container: VMID ${K3S_CONFIG.vmid}, hostname ${K3S_CONFIG.hostname}`);
+    console.log(`   Template: Alpine ${TEMPLATE_INFO.alpine.version}`);
+    console.log('---\n');
+
+    // =========================================================================
+    // Step 1: Check/Download Template
+    // =========================================================================
+    console.log('📦 Step 1: Checking template...');
+    const templateCheck = await runOnProxmox(
+        jumpBox, targetHost,
+        `pveam list local | grep -q "${TEMPLATE_INFO.alpine.filename}" && echo "EXISTS" || echo "MISSING"`,
+        projectRoot
+    );
+
+    if (templateCheck.stdout?.includes('MISSING')) {
+        console.log(`   ⬇️ Downloading ${TEMPLATE_INFO.alpine.filename}...`);
+        if (!DRY_RUN) {
+            await runOnProxmox(jumpBox, targetHost, 'pveam update', projectRoot);
+            await runOnProxmox(jumpBox, targetHost,
+                `pveam download ${TEMPLATE_INFO.alpine.storage} ${TEMPLATE_INFO.alpine.downloadName}`,
+                projectRoot
+            );
+        }
+        console.log('   ✅ Template ready');
+    } else {
+        console.log('   ✅ Template available');
+    }
+
+    // =========================================================================
+    // Step 2: Check if container exists
+    // =========================================================================
+    console.log('\n🔍 Step 2: Checking for existing container...');
+    const existsCheck = await runOnProxmox(
+        jumpBox, targetHost,
+        `pct status ${K3S_CONFIG.vmid} 2>&1 || echo "NOT_EXISTS"`,
+        projectRoot
+    );
+
+    if (!existsCheck.stdout?.includes('NOT_EXISTS')) {
+        console.log(`   ⚠️ Container ${K3S_CONFIG.vmid} already exists`);
+        console.log(`   Status: ${existsCheck.stdout?.trim()}`);
+
+        if (process.env.RECREATE === 'true') {
+            console.log('   🗑️ RECREATE=true, destroying existing container...');
+            if (!DRY_RUN) {
+                await runOnProxmox(jumpBox, targetHost,
+                    `pct stop ${K3S_CONFIG.vmid} --force 2>/dev/null || true; pct destroy ${K3S_CONFIG.vmid} --force`,
+                    projectRoot
+                );
+            }
+        } else {
+            console.log('   Set RECREATE=true to destroy and recreate');
+            // Skip creation, continue with config check
+        }
+    }
+
+    // =========================================================================
+    // Step 3: Create LXC Container
+    // =========================================================================
+    console.log('\n🏗️ Step 3: Creating K3s-ready LXC container...');
+
+    // Check again if exists (may have been destroyed above)
+    const existsCheck2 = await runOnProxmox(
+        jumpBox, targetHost,
+        `pct status ${K3S_CONFIG.vmid} 2>&1 || echo "NOT_EXISTS"`,
+        projectRoot
+    );
+
+    if (existsCheck2.stdout?.includes('NOT_EXISTS')) {
+        const templatePath = `${TEMPLATE_INFO.alpine.storage}:vztmpl/${TEMPLATE_INFO.alpine.filename}`;
+
+        // NOTE: We do NOT start the container yet - we need to modify config first
+        const createCmd = [
+            `pct create ${K3S_CONFIG.vmid} ${templatePath}`,
+            `--hostname ${K3S_CONFIG.hostname}`,
+            `--cores ${K3S_CONFIG.cores}`,
+            `--memory ${K3S_CONFIG.memory}`,
+            `--rootfs ${K3S_CONFIG.storage}:${K3S_CONFIG.disk}`,
+            '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+            '--unprivileged 0',  // Privileged for K3s
+            '--features nesting=1,fuse=1,mknod=1',
+            '--onboot 1',
+            // DO NOT START YET: --start 1
+        ].join(' ');
+
+        console.log(`   Running: pct create ${K3S_CONFIG.vmid}...`);
+        if (DRY_RUN) {
+            console.log(`   [DRY RUN] Would execute: ${createCmd.slice(0, 100)}...`);
+        } else {
+            const createResult = await runOnProxmox(jumpBox, targetHost, `${createCmd} 2>&1`, projectRoot);
+            if (createResult.exitCode !== 0) {
+                console.log(`   ❌ Create failed: ${createResult.stdout?.slice(-300)}`);
+                process.exit(1);
+            }
+        }
+        console.log('   ✅ Container created (not started yet)');
+    } else {
+        console.log('   ✅ Container exists');
+    }
+
+    // =========================================================================
+    // Step 4: Apply lxc.mount.auto: proc:rw sys:rw
+    // =========================================================================
+    console.log('\n🔧 Step 4: Applying K3s kernel mount config...');
+
+    const configPath = `/etc/pve/lxc/${K3S_CONFIG.vmid}.conf`;
+    const mountConfig = 'lxc.mount.auto: proc:rw sys:rw';
+
+    // Check if config already has the mount setting
+    const configCheck = await runOnProxmox(
+        jumpBox, targetHost,
+        `grep -q 'lxc.mount.auto' ${configPath} && echo "EXISTS" || echo "MISSING"`,
+        projectRoot
+    );
+
+    if (configCheck.stdout?.includes('MISSING')) {
+        console.log(`   Adding: ${mountConfig}`);
+        if (!DRY_RUN) {
+            await runOnProxmox(jumpBox, targetHost,
+                `echo '${mountConfig}' >> ${configPath}`,
+                projectRoot
+            );
+        }
+        console.log('   ✅ Mount config applied');
+    } else {
+        console.log('   ✅ Mount config already present');
+    }
+
+    // =========================================================================
+    // Step 5: Start the container
+    // =========================================================================
+    console.log('\n🚀 Step 5: Starting container...');
+    if (!DRY_RUN) {
+        const startResult = await runOnProxmox(jumpBox, targetHost,
+            `pct start ${K3S_CONFIG.vmid}`,
+            projectRoot
+        );
+        if (startResult.exitCode !== 0) {
+            console.log(`   ⚠️ Start issue: ${startResult.stderr}`);
+        }
+    }
+
+    console.log('   ⏳ Waiting 10s for container to boot...');
+    if (!DRY_RUN) {
+        await new Promise(r => setTimeout(r, 10000));
+    }
+
+    // Get IP
+    const ipResult = await runOnProxmox(jumpBox, targetHost,
+        `pct exec ${K3S_CONFIG.vmid} -- ip -4 addr show eth0 2>/dev/null | grep -oP '(?<=inet\\s)\\d+(\\.\\d+){3}' || echo "No IP"`,
+        projectRoot
+    );
+    console.log(`   🌐 Container IP: ${ipResult.stdout?.trim()}`);
+
+    // =========================================================================
+    // Step 6: Create /dev/kmsg symlink
+    // =========================================================================
+    console.log('\n🔧 Step 6: Creating /dev/kmsg symlink...');
+    if (!DRY_RUN) {
+        await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ln -sf /dev/console /dev/kmsg', projectRoot);
+    }
+    console.log('   ✅ /dev/kmsg symlink created');
+
+    // =========================================================================
+    // Step 7: Install Docker
+    // =========================================================================
+    console.log('\n📦 Step 7: Installing Docker...');
+    if (!DRY_RUN) {
+        await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+            'apk update && apk add docker docker-compose openrc curl bash',
+            projectRoot
+        );
+        await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+            'rc-update add docker boot && rc-service docker start',
+            projectRoot
+        );
+    }
+
+    const dockerVersion = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+        'docker --version 2>/dev/null || echo "Not installed"',
+        projectRoot
+    );
+    console.log(`   ✅ ${dockerVersion.stdout?.trim()}`);
+
+    // =========================================================================
+    // Step 8: Install K3s
+    // =========================================================================
+    console.log('\n🚀 Step 8: Installing K3s...');
+    if (!DRY_RUN) {
+        const k3sResult = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+            "curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC='--docker --disable traefik' sh -",
+            projectRoot
+        );
+        console.log(`   Exit code: ${k3sResult.exitCode}`);
+        if (k3sResult.exitCode !== 0) {
+            console.log(`   ⚠️ See logs: pct exec ${K3S_CONFIG.vmid} -- tail -50 /var/log/k3s.log`);
+        }
+    }
+
+    // =========================================================================
+    // Step 9: Wait and Verify
+    // =========================================================================
+    console.log('\n⏳ Step 9: Waiting 30s for K3s to start...');
+    if (!DRY_RUN) {
+        await new Promise(r => setTimeout(r, 30000));
+    }
+
+    console.log('\n✅ Step 10: Verifying K3s cluster...');
+    const nodesResult = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+        'k3s kubectl get nodes 2>&1 || echo "Not ready"',
+        projectRoot
+    );
+    console.log(nodesResult.stdout?.trim() || 'No output');
+
+    if (nodesResult.stdout?.includes('Ready')) {
+        console.log('\n🎉 K3S CLUSTER IS RUNNING!');
+
+        // Get version
+        const versionResult = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+            'k3s --version',
+            projectRoot
+        );
+        console.log(`   Version: ${versionResult.stdout?.trim()}`);
+
+        console.log('\n📋 Next steps:');
+        console.log(`   Get kubeconfig: pct exec ${K3S_CONFIG.vmid} -- cat /etc/rancher/k3s/k3s.yaml`);
+        console.log(`   Add workers by modifying K3S_CONFIG in this script`);
+    } else {
+        console.log('\n⚠️ K3s may still be starting. Check:');
+        console.log(`   pct exec ${K3S_CONFIG.vmid} -- k3s kubectl get nodes`);
+        console.log(`   pct exec ${K3S_CONFIG.vmid} -- tail -100 /var/log/k3s.log`);
+    }
+
+    console.log('\n=== Deployment Complete ===');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-diagnose.ts b/examples/k3s-diagnose.ts
new file mode 100644
index 0000000..8a2d9e6
--- /dev/null
+++ b/examples/k3s-diagnose.ts
@@ -0,0 +1,84 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Diagnostic: Check installation status and logs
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
+async function main() {
+    console.log('=== K3s Installation Diagnostics ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+
+    if (!jumpBox || !targetHost) {
+        console.error('Missing host secrets');
+        process.exit(1);
+    }
+
+    // Check if k3s binary exists
+    console.log('🔍 K3s binary location:');
+    const binaryCheck = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "which k3s 2>/dev/null || ls -la /usr/local/bin/k3s 2>/dev/null || echo 'NOT FOUND'"`);
+    console.log(binaryCheck.stdout?.trim() || 'No output');
+
+    // Check k3s service status
+    console.log('\n📊 K3s service status:');
+    const serviceCheck = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "rc-service k3s status 2>&1 || echo 'Service not found'"`);
+    console.log(serviceCheck.stdout?.trim() || 'No output');
+
+    // Check k3s log
+    console.log('\n📜 K3s log (last 50 lines):');
+    const logCheck = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "cat /var/log/k3s.log 2>/dev/null | tail -50 || echo 'No log file'"`);
+    console.log(logCheck.stdout?.trim() || 'No output');
+
+    // Check what's in /usr/local/bin
+    console.log('\n📁 /usr/local/bin contents:');
+    const binCheck = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "ls -la /usr/local/bin/ 2>/dev/null | head -20 || echo 'Empty'"`);
+    console.log(binCheck.stdout?.trim() || 'No output');
+
+    // Check what installer downloaded
+    console.log('\n📦 K3s installer files:');
+    const filesCheck = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "ls -la /var/lib/rancher/ 2>/dev/null || echo 'Not found'"`);
+    console.log(filesCheck.stdout?.trim() || 'No output');
+
+    // Check proc/sys write access
+    console.log('\n🔧 /proc/sys write test:');
+    const procTest = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "cat /proc/sys/vm/overcommit_memory && echo 'Read OK'; echo 1 > /proc/sys/vm/overcommit_memory 2>&1 && echo 'Write OK' || echo 'Write FAILED'"`);
+    console.log(procTest.stdout?.trim() || 'No output');
+
+    console.log('\n=== Diagnostics Complete ===');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-restart-test.ts b/examples/k3s-restart-test.ts
new file mode 100644
index 0000000..fcdfa97
--- /dev/null
+++ b/examples/k3s-restart-test.ts
@@ -0,0 +1,76 @@
+#!/usr/bin/env npx tsx
+/**
+ * Restart container and re-test /proc/sys write access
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
+async function main() {
+    console.log('=== Restart and Test /proc/sys ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+
+    // Restart container
+    console.log('🔄 Restarting container 200...');
+    await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct stop ${VMID} && sleep 2 && pct start ${VMID}`);
+
+    console.log('   ⏳ Waiting 10s for boot...');
+    await new Promise(r => setTimeout(r, 10000));
+
+    // Test /proc/sys write
+    console.log('\n🔧 Testing /proc/sys write access:');
+    const writeTest = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "echo 0 > /proc/sys/vm/overcommit_memory 2>&1 && echo 'WRITE SUCCESS' || echo 'WRITE FAILED'"`);
+    console.log(`   Result: ${writeTest.stdout?.trim()}`);
+
+    // If write succeeds, restart K3s
+    if (writeTest.stdout?.includes('SUCCESS')) {
+        console.log('\n✅ /proc/sys is now writable!');
+
```

</details>

---

### Commit: `0fd2882`

**Message**: feat(infra): add Terraform module for K3s-ready LXC containers

```
Author: Shadow Runner
Date: Thu Jan 1 15:09:48 2026 -0700

feat(infra): add Terraform module for K3s-ready LXC containers

Phase 2.13: Implement Paving & Provisioning pattern

Infrastructure created:
- infra/k3s-lxc/main.tf: bpg/proxmox provider with nesting, fuse
- infra/main.tf: K3s cluster configuration
- infra/README.md: Usage documentation

Orchestration script:
- examples/k3s-terraform-deploy.ts: Complete pipeline
  1. Terraform init/plan/apply
  2. Apply lxc.mount.auto via SSH
  3. Install Docker and K3s
  4. Verify cluster

The key fix: lxc.mount.auto: proc:rw sys:rw
This allows K3s kubelet to write to /proc/sys kernel params.


 examples/k3s-terraform-deploy.ts                   | 267 +++++++++++++++++++++
 infra/README.md                                    |  55 +++++
 infra/backend.tf                                   |  15 ++
 infra/k3s-lxc/README.md                            |  50 ++++
 infra/k3s-lxc/main.tf                              | 260 ++++++++++++++++++++
 infra/main.tf                                      | 132 ++++++++++
 .../docs/implementation-journey-k3s-homelab.md     |  72 ++++++
 7 files changed, 851 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-terraform-deploy.ts b/examples/k3s-terraform-deploy.ts
new file mode 100644
index 0000000..c2f7ea9
--- /dev/null
+++ b/examples/k3s-terraform-deploy.ts
@@ -0,0 +1,267 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Deployment Pipeline: Paving & Provisioning Pattern
+ * 
+ * This script orchestrates the complete K3s deployment using:
+ * 1. TerraformProvider - Creates LXC containers with proper config
+ * 2. SshProvider - Applies lxc.mount.auto fix on Proxmox host
+ * 3. SshProvider - Installs K3s via curl/k3sup
+ * 
+ * This implements the "Paving & Provisioning" pattern documented in Phase 2.12.
+ * 
+ * Usage:
+ *   # Preview mode (no changes)
+ *   pnpm tsx examples/k3s-terraform-deploy.ts
+ * 
+ *   # Apply mode (creates infrastructure)
+ *   APPLY=true pnpm tsx examples/k3s-terraform-deploy.ts
+ * 
+ * Prerequisites:
+ *   - Proxmox API token configured
+ *   - SSH access to Proxmox hosts via vault secrets
+ *   - Terraform installed (or will use Docker)
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+import { execSync, spawn } from 'node:child_process';
+import { existsSync } from 'node:fs';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+const infraDir = path.join(projectRoot, 'infra');
+
+// Configuration
+const APPLY = process.env.APPLY === 'true';
+const K3S_SERVER_VMID = 200;
+const K3S_SERVER_HOSTNAME = 'k3s-server-1';
+const PROXMOX_NODE = 'server-2';
+
+async function main() {
+    console.log('=== K3s Terraform Deployment Pipeline ===\n');
+    console.log(`Mode: ${APPLY ? '🔴 APPLY (will create infrastructure)' : '🟡 PREVIEW (plan only)'}`);
+    console.log('---\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jumpBox || !targetHost) {
+        console.error('❌ Missing Proxmox host secrets');
+        process.exit(1);
+    }
+
+    console.log(`📋 Configuration:`);
+    console.log(`   Jump box: ${jumpBox}`);
+    console.log(`   Target Proxmox: ${targetHost}`);
+    console.log(`   K3s Server: VMID ${K3S_SERVER_VMID}, hostname ${K3S_SERVER_HOSTNAME}`);
+    console.log(`   Infra dir: ${infraDir}`);
+    console.log('---\n');
+
+    // Step 1: Check if Terraform is available
+    console.log('🔍 Step 1: Checking Terraform...');
+    let terraformCmd = 'terraform';
+    try {
+        execSync('terraform version', { stdio: 'pipe' });
+        console.log('   ✅ Terraform found');
+    } catch {
+        console.log('   ⚠️  Terraform not in PATH, will use Docker');
+        terraformCmd = `docker run --rm -v ${infraDir}:/workspace -w /workspace hashicorp/terraform:latest`;
+    }
+
+    // Step 2: Initialize Terraform
+    console.log('\n📦 Step 2: Terraform Init...');
+    if (!existsSync(path.join(infraDir, '.terraform'))) {
+        try {
+            execSync(`${terraformCmd} init`, { cwd: infraDir, stdio: 'inherit' });
+            console.log('   ✅ Terraform initialized');
+        } catch (e) {
+            console.log('   ❌ Terraform init failed');
+            console.log('   Note: bpg/proxmox provider requires Proxmox API credentials');
+            console.log('   Set: PROXMOX_VE_ENDPOINT and PROXMOX_VE_API_TOKEN');
+            return;
+        }
+    } else {
+        console.log('   ✅ Already initialized');
+    }
+
+    // Step 3: Terraform Plan
+    console.log('\n📋 Step 3: Terraform Plan...');
+    try {
+        execSync(`${terraformCmd} plan -out=tfplan`, { cwd: infraDir, stdio: 'inherit' });
+        console.log('   ✅ Plan generated');
+    } catch (e) {
+        console.log('   ❌ Terraform plan failed');
+        return;
+    }
+
+    if (!APPLY) {
+        console.log('\n=== Preview Complete ===');
+        console.log('Run with APPLY=true to create infrastructure');
+        return;
+    }
+
+    // Step 4: Terraform Apply
+    console.log('\n🚀 Step 4: Terraform Apply...');
+    try {
+        execSync(`${terraformCmd} apply tfplan`, { cwd: infraDir, stdio: 'inherit' });
+        console.log('   ✅ LXC container created');
+    } catch (e) {
+        console.log('   ❌ Terraform apply failed');
+        return;
+    }
+
+    // Step 5: Apply lxc.mount.auto configuration
+    console.log('\n🔧 Step 5: Applying lxc.mount.auto (proc:rw sys:rw)...');
+    try {
+        // Check if config already has the mount setting
+        const checkConfig = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`grep -q 'lxc.mount.auto' /etc/pve/lxc/${K3S_SERVER_VMID}.conf && echo "EXISTS" || echo "MISSING"`);
+
+        if (checkConfig.stdout?.includes('MISSING')) {
+            // Stop container before modifying config
+            console.log('   Stopping container...');
+            await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct stop ${K3S_SERVER_VMID} 2>/dev/null || true`);
+
+            // Add the mount config
+            console.log('   Adding lxc.mount.auto config...');
+            await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`echo 'lxc.mount.auto: proc:rw sys:rw' >> /etc/pve/lxc/${K3S_SERVER_VMID}.conf`);
+
+            // Start container
+            console.log('   Starting container...');
+            await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct start ${K3S_SERVER_VMID}`);
+
+            console.log('   ✅ Mount config applied');
+        } else {
+            console.log('   ✅ Mount config already exists');
+        }
+    } catch (e: any) {
+        console.log(`   ❌ Failed to apply mount config: ${e.message}`);
+        return;
+    }
+
+    // Step 6: Wait for container and get IP
+    console.log('\n⏳ Step 6: Waiting for container to start...');
+    await new Promise(r => setTimeout(r, 10000));
+
+    let containerIp = '';
+    try {
+        const ipResult = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${K3S_SERVER_VMID} -- ip -4 addr show eth0 2>/dev/null | grep -oP '(?<=inet\\s)\\d+(\\.\\d+){3}'`);
+        containerIp = ipResult.stdout?.trim() || '';
+        console.log(`   🌐 Container IP: ${containerIp}`);
+    } catch {
+        console.log('   ⚠️  Could not get container IP');
+    }
+
+    // Step 7: Install Docker
+    console.log('\n📦 Step 7: Installing Docker...');
+    try {
+        await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${K3S_SERVER_VMID} -- sh -c "apk update && apk add docker docker-compose openrc curl bash"`);
+
+        await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${K3S_SERVER_VMID} -- sh -c "rc-update add docker boot && rc-service docker start"`);
+
+        const dockerVersion = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${K3S_SERVER_VMID} -- docker --version`);
+
+        console.log(`   ✅ ${dockerVersion.stdout?.trim()}`);
+    } catch (e: any) {
+        console.log(`   ❌ Docker install failed: ${e.message}`);
+        return;
+    }
+
+    // Step 8: Create /dev/kmsg symlink
+    console.log('\n🔧 Step 8: Creating /dev/kmsg symlink...');
+    try {
+        await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${K3S_SERVER_VMID} -- ln -sf /dev/console /dev/kmsg`);
+        console.log('   ✅ /dev/kmsg symlink created');
+    } catch (e: any) {
+        console.log(`   ⚠️  Could not create symlink: ${e.message}`);
+    }
+
+    // Step 9: Install K3s
+    console.log('\n🚀 Step 9: Installing K3s...');
+    try {
+        const k3sResult = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${K3S_SERVER_VMID} -- sh -c "curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC='--docker --disable traefik' sh -"`);
+
+        if (k3sResult.exitCode === 0) {
+            console.log('   ✅ K3s installation initiated');
+        } else {
+            console.log(`   ⚠️  K3s install may have issues: ${k3sResult.stderr?.slice(-200)}`);
+        }
+    } catch (e: any) {
+        console.log(`   ❌ K3s install failed: ${e.message}`);
+    }
+
+    // Step 10: Verify K3s
+    console.log('\n⏳ Step 10: Waiting 30s for K3s to start...');
+    await new Promise(r => setTimeout(r, 30000));
+
+    console.log('\n✅ Step 11: Verifying K3s cluster...');
+    try {
+        const nodesResult = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(`pct exec ${K3S_SERVER_VMID} -- k3s kubectl get nodes`);
+
+        console.log(nodesResult.stdout?.trim() || 'No nodes output');
+
+        if (nodesResult.stdout?.includes('Ready')) {
+            console.log('\n🎉 K3s CLUSTER IS RUNNING!');
+        } else {
+            console.log('\n⚠️  K3s may still be starting. Check:');
+            console.log(`   pct exec ${K3S_SERVER_VMID} -- k3s kubectl get nodes`);
+            console.log(`   pct exec ${K3S_SERVER_VMID} -- tail -50 /var/log/k3s.log`);
+        }
+    } catch (e: any) {
+        console.log(`   ⚠️  Verification failed: ${e.message}`);
+    }
+
+    console.log('\n=== Deployment Pipeline Complete ===');
+    console.log('\nNext steps:');
+    console.log('  1. If K3s is not Ready, check /var/log/k3s.log');
+    console.log('  2. Add agent nodes by enabling modules in infra/main.tf');
+    console.log('  3. Get kubeconfig: pct exec 200 -- cat /etc/rancher/k3s/k3s.yaml');
+}
+
+main().catch(console.error);
diff --git a/infra/README.md b/infra/README.md
new file mode 100644
index 0000000..333c7e3
--- /dev/null
+++ b/infra/README.md
@@ -0,0 +1,55 @@
+# Terraform Infrastructure
+
+This directory contains Terraform modules for Proxmox LXC deployment.
+
+## Modules
+
+### k3s-lxc
+
+Creates K3s-ready LXC containers with proper kernel mount configuration.
+
+## Quick Start
+
+```bash
+# 1. Set Proxmox API credentials
+export PROXMOX_VE_ENDPOINT="https://server-1.homelab.example:8006"
+export PROXMOX_VE_API_TOKEN="root@pam!terraform=your-token"
+export PROXMOX_VE_INSECURE="true"
+
+# 2. Initialize Terraform
+cd infra
+terraform init
+
+# 3. Plan the deployment
+terraform plan
+
+# 4. Apply (creates LXC containers)
+terraform apply
+```
+
+## MSET 01 Client Integration
+
+This Terraform configuration is designed to work with the 01 client's `TerraformProvider`:
+
+```typescript
+import { TerraformProvider } from '@mset/provider-terraform';
+
+const tf = ctx.use(TerraformProvider);
+await tf.init('./infra');
+await tf.apply('./infra', { autoApprove: true });
+
+const outputs = await tf.output('./infra');
+console.log('K3s server:', outputs.k3s_server);
+```
+
+## Architecture
+
+```
+infra/
+├── main.tf           # Root module - defines cluster
+├── backend.tf        # State backend configuration
+├── README.md         # This file
+└── k3s-lxc/          # Reusable module
+    ├── main.tf       # LXC resource with K3s config
+    └── README.md     # Module documentation
+```
diff --git a/infra/backend.tf b/infra/backend.tf
new file mode 100644
index 0000000..7a169bb
--- /dev/null
+++ b/infra/backend.tf
@@ -0,0 +1,15 @@
+# K3s Infrastructure - Terraform State
+#
+# This configuration manages K3s-ready LXC containers on Proxmox.
+# State is stored locally; for production, configure remote backend.
+
+# Uncomment for S3 backend (recommended for team use):
+# terraform {
+#   backend "s3" {
+#     bucket = "your-terraform-state-bucket"
+#     key    = "k3s-cluster/terraform.tfstate"
+#     region = "us-east-1"
+#   }
+# }
+
+# For local development, state is stored in terraform.tfstate
diff --git a/infra/k3s-lxc/README.md b/infra/k3s-lxc/README.md
new file mode 100644
index 0000000..0d0ede2
--- /dev/null
+++ b/infra/k3s-lxc/README.md
@@ -0,0 +1,50 @@
+# K3s-Ready LXC Terraform Module
+
+This Terraform module creates LXC containers on Proxmox that are properly configured to run K3s (Kubernetes).
+
+## Why This Module Exists
+
+LXC containers require special configuration to run K3s because:
+1. `/proc/sys` is read-only by default in LXC (security boundary)
+2. K3s kubelet needs write access to tune kernel parameters
+3. Container nesting must be enabled for containerd
+
+This module applies the necessary `lxc.mount.auto: "proc:rw sys:rw"` configuration.
+
+## Prerequisites
+
+1. **Proxmox VE 8.0+** with API access
+2. **Terraform 1.5+** (or OpenTofu)
+3. **bpg/proxmox provider** configured
+4. A Proxmox API token with VM/LXC creation permissions
+
+## Usage
+
+```hcl
+module "k3s_server" {
+  source = "./k3s-lxc"
+
+  node_name   = "server-2"
+  vmid        = 200
+  hostname    = "k3s-server-1"
+  template    = "local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz"
+  
+  cores       = 2
+  memory      = 2048
+  disk_size   = 8
+  storage     = "local-lvm"
+  bridge      = "vmbr0"
+}
+```
+
+## Outputs
+
+- `vmid` - The container ID
+- `hostname` - The container hostname
+- `ip_address` - The assigned IP address (if using DHCP, may take a moment)
+
+## Important Notes
+
+> **This module is designed for K3s workloads.** The `proc:rw sys:rw` mount options
+> allow the container to write to `/proc/sys`, which is necessary for K3s but
+> could be a security consideration in multi-tenant environments.
diff --git a/infra/k3s-lxc/main.tf b/infra/k3s-lxc/main.tf
new file mode 100644
index 0000000..6a5d15b
--- /dev/null
+++ b/infra/k3s-lxc/main.tf
@@ -0,0 +1,260 @@
+# K3s-Ready LXC Module for Proxmox
+#
+# This module creates an LXC container with the proper configuration
+# to run K3s (Kubernetes). Key features:
+# - Nesting enabled for containerd
+# - proc and sys mounted as read-write for kubelet
+# - Privileged container for full Docker/K3s support
+
+terraform {
+  required_version = ">= 1.5.0"
+
+  required_providers {
+    proxmox = {
+      source  = "bpg/proxmox"
+      version = ">= 0.50.0"
+    }
+  }
+}
+
+# =============================================================================
+# Variables
+# =============================================================================
+
+variable "node_name" {
+  description = "Proxmox node name (e.g., 'server-2')"
+  type        = string
+}
+
+variable "vmid" {
+  description = "Container ID"
+  type        = number
+}
+
+variable "hostname" {
+  description = "Container hostname"
+  type        = string
+}
+
+variable "template" {
+  description = "LXC template path (e.g., 'local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz')"
+  type        = string
+}
+
+variable "cores" {
+  description = "Number of CPU cores"
+  type        = number
+  default     = 2
+}
+
+variable "memory" {
+  description = "Memory in MB"
+  type        = number
+  default     = 2048
+}
+
+variable "disk_size" {
+  description = "Disk size in GB"
+  type        = number
+  default     = 8
+}
+
+variable "storage" {
+  description = "Storage pool for rootfs"
+  type        = string
+  default     = "local-lvm"
+}
+
+variable "bridge" {
+  description = "Network bridge"
+  type        = string
+  default     = "vmbr0"
+}
+
+variable "ip_config" {
+  description = "IP configuration (e.g., 'dhcp' or 'ip=192.168.1.100/24,gw=192.168.1.1')"
+  type        = string
+  default     = "dhcp"
+}
+
+variable "start_on_boot" {
+  description = "Start container when Proxmox boots"
+  type        = bool
+  default     = true
```

</details>

---

### Commit: `1794bba`

**Message**: docs(case-study): add Phase 2.12 K3s deployment failure analysis

```
Author: Shadow Runner
Date: Thu Jan 1 15:01:05 2026 -0700

docs(case-study): add Phase 2.12 K3s deployment failure analysis

- Document complete K3s deployment attempt on LXC
- Root cause: /proc/sys read-only in LXC containers
- Two failures analyzed: /dev/kmsg missing + kernel params read-only
- Explain 'Paving & Provisioning' pattern with Terraform + Ansible
- Show lxc.mount.auto: 'proc:rw sys:rw' fix required
- Map to existing 01 client providers (TerraformProvider, AnsibleProvider)
- Include all K3s scripts produced during investigation
- Recommended path forward: Terraform module + k3sup


 examples/k3s-debug.ts                              |  77 ++++++++++
 examples/k3s-deploy-containers.ts                  | 170 +++++++++++++++++++++
 examples/k3s-fix-kmsg.ts                           |  87 +++++++++++
 examples/k3s-install-docker.ts                     |  76 +++++++++
 examples/k3s-install-k3s.ts                        | 101 ++++++++++++
 examples/k3s-verify.ts                             |  60 ++++++++
 .../docs/implementation-journey-k3s-homelab.md     | 155 +++++++++++++++++++
 7 files changed, 726 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-debug.ts b/examples/k3s-debug.ts
new file mode 100644
index 0000000..89e8c65
--- /dev/null
+++ b/examples/k3s-debug.ts
@@ -0,0 +1,77 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Debug: Check service status and logs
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
+async function main() {
+    console.log('=== K3s Debug ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+
+    if (!jumpBox || !targetHost) {
+        console.error('Missing host secrets');
+        process.exit(1);
+    }
+
+    // Check service status
+    console.log('📊 K3s service status:');
+    const status = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- rc-service k3s status 2>&1`);
+    console.log(status.stdout?.trim() || 'No status');
+    console.log(`Exit code: ${status.exitCode}\n`);
+
+    // Check if binary exists
+    console.log('🔍 K3s binary:');
+    const binary = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- ls -la /usr/local/bin/k3s 2>&1`);
+    console.log(binary.stdout?.trim() || 'Not found');
+
+    // Check logs
+    console.log('\n📜 K3s logs (last 30 lines):');
+    const logs = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- tail -30 /var/log/k3s.log 2>&1 || echo "No log file"`);
+    console.log(logs.stdout?.trim() || 'No logs');
+
+    // Check dmesg for any kernel issues
+    console.log('\n🔧 Recent dmesg (kernel messages):');
+    const dmesg = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- dmesg 2>&1 | tail -10`);
+    console.log(dmesg.stdout?.trim() || 'No dmesg');
+
+    // Try running k3s --version directly
+    console.log('\n📦 Try k3s --version:');
+    const version = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- /usr/local/bin/k3s --version 2>&1`);
+    console.log(version.stdout?.trim() || 'No version');
+    console.log(`Exit code: ${version.exitCode}`);
+
+    console.log('\n=== Debug Complete ===');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-deploy-containers.ts b/examples/k3s-deploy-containers.ts
new file mode 100644
index 0000000..92207ac
--- /dev/null
+++ b/examples/k3s-deploy-containers.ts
@@ -0,0 +1,170 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Deployment Script: Create Docker-ready LXC Containers
+ * 
+ * This script deploys Docker-ready Alpine LXC containers on Proxmox hosts
+ * that will be used for K3s cluster nodes.
+ * 
+ * Usage:
+ *   pnpm tsx examples/k3s-deploy-containers.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import { TEMPLATE_INFO } from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+// K3s cluster configuration
+const K3S_NODES = [
+    { vmid: 200, hostname: 'k3s-server-1', host: 'PROXMOX_HOST_2', role: 'server' },
+    // Future: Add more nodes on proxmox-3 and proxmox-4
+    // { vmid: 201, hostname: 'k3s-agent-1', host: 'PROXMOX_HOST_3', role: 'agent' },
+    // { vmid: 202, hostname: 'k3s-agent-2', host: 'PROXMOX_HOST_4', role: 'agent' },
+];
+
+const LXC_CONFIG = {
+    cores: 2,
+    memory: 2048,
+    disk: '8',
+    storage: 'local-lvm',
+};
+
+async function main() {
+    console.log('=== K3s Docker Host Deployment ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+
+    if (!jumpBox) {
+        console.error('❌ Missing PROXMOX_HOST_1 secret');
+        process.exit(1);
+    }
+
+    console.log(`📋 Configuration:`);
+    console.log(`   Jump box: ${jumpBox}`);
+    console.log(`   Nodes to deploy: ${K3S_NODES.length}`);
+    console.log(`   Template: Alpine ${TEMPLATE_INFO.alpine.version}`);
+    console.log(`   Resources: ${LXC_CONFIG.cores} cores, ${LXC_CONFIG.memory}MB RAM, ${LXC_CONFIG.disk}GB disk`);
+    console.log('---\n');
+
+    for (const node of K3S_NODES) {
+        const targetHost = (await vault.resolve(node.host))?.value;
+        if (!targetHost) {
+            console.error(`❌ Missing ${node.host} secret`);
+            continue;
+        }
+
+        console.log(`\n🚀 Deploying ${node.hostname} (VMID ${node.vmid}) on ${targetHost}...`);
+
+        try {
+            // Step 1: Check if template exists, download if needed
+            console.log('   📦 Checking Alpine template...');
+            const templateCheck = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pveam list local | grep -q "${TEMPLATE_INFO.alpine.filename}" && echo "EXISTS" || echo "NOT_FOUND"`);
+
+            if (templateCheck.stdout?.includes('NOT_FOUND')) {
+                console.log(`   ⬇️  Downloading template...`);
+                await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec('pveam update');
+                await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec(`pveam download ${TEMPLATE_INFO.alpine.storage} ${TEMPLATE_INFO.alpine.downloadName}`);
+                console.log(`   ✅ Template downloaded`);
+            } else {
+                console.log(`   ✅ Template available`);
+            }
+
+            // Step 2: Check if container already exists
+            const existsCheck = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct status ${node.vmid} 2>&1 || echo "NOT_EXISTS"`);
+
+            if (!existsCheck.stdout?.includes('NOT_EXISTS')) {
+                console.log(`   ⚠️  Container ${node.vmid} already exists, skipping creation`);
+                // Check status
+                const status = await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec(`pct status ${node.vmid}`);
+                console.log(`   📊 Status: ${status.stdout?.trim()}`);
+                continue;
+            }
+
+            // Step 3: Create the container
+            console.log(`   🏗️  Creating Docker-ready LXC...`);
+            const templatePath = `${TEMPLATE_INFO.alpine.storage}:vztmpl/${TEMPLATE_INFO.alpine.filename}`;
+            const createCmd = [
+                `pct create ${node.vmid} ${templatePath}`,
+                `--hostname ${node.hostname}`,
+                `--cores ${LXC_CONFIG.cores}`,
+                `--memory ${LXC_CONFIG.memory}`,
+                `--rootfs ${LXC_CONFIG.storage}:${LXC_CONFIG.disk}`,
+                '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+                '--unprivileged 0',  // Privileged for Docker
+                '--features nesting=1,fuse=1,mknod=1',  // Docker/K3s requirements
+                '--onboot 1',
+                '--start 1',
+            ].join(' ');
+
+            const createResult = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`${createCmd} 2>&1`);
+
+            if (createResult.exitCode !== 0) {
+                console.log(`   ❌ Create failed: ${createResult.stdout?.slice(-200)}`);
+                continue;
+            }
+
+            console.log(`   ✅ Container created`);
+
+            // Step 4: Wait for container to start and get IP
+            console.log(`   ⏳ Waiting for container to start...`);
+            await new Promise(r => setTimeout(r, 5000));
+
+            const statusResult = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct list | grep -E "^\\s*${node.vmid}\\s"`);
+            console.log(`   📊 ${statusResult.stdout?.trim()}`);
+
+            // Try to get IP
+            const ipResult = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct exec ${node.vmid} -- ip -4 addr show eth0 2>/dev/null | grep -oP '(?<=inet\\s)\\d+(\\.\\d+){3}' || echo "No IP yet"`);
+            console.log(`   🌐 IP: ${ipResult.stdout?.trim()}`);
+
+            console.log(`   ✅ ${node.hostname} deployed!`);
+
+        } catch (error: any) {
+            console.log(`   ❌ Deployment failed: ${error.message}`);
+        }
+    }
+
+    console.log('\n=== Deployment Complete ===');
+    console.log('Next steps:');
+    console.log('  1. Install Docker inside containers');
+    console.log('  2. Install K3s using k3sup or manual install');
+    console.log('  3. Form the cluster');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-fix-kmsg.ts b/examples/k3s-fix-kmsg.ts
new file mode 100644
index 0000000..df70bed
--- /dev/null
+++ b/examples/k3s-fix-kmsg.ts
@@ -0,0 +1,87 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Fix: Create /dev/kmsg workaround for LXC containers
+ * 
+ * K3s kubelet requires /dev/kmsg for kernel logging, but it doesn't exist
+ * in Alpine LXC containers. The fix is to create a symlink to /dev/null
+ * or use the --kubelet-arg flag.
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
+async function main() {
+    console.log('=== K3s Fix: /dev/kmsg Workaround ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+
+    if (!jumpBox || !targetHost) {
+        console.error('Missing host secrets');
+        process.exit(1);
+    }
+
+    // Step 1: Create /dev/kmsg symlink
+    console.log('🔧 Step 1: Creating /dev/kmsg symlink...');
+    const symlinkResult = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "ln -sf /dev/console /dev/kmsg && ls -la /dev/kmsg"`);
+
+    console.log(`   ${symlinkResult.stdout?.trim()}`);
+    console.log(`   Exit code: ${symlinkResult.exitCode}`);
+
+    // Step 2: Stop k3s service
+    console.log('\n🛑 Step 2: Stopping K3s service...');
+    const stopResult = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- rc-service k3s stop 2>&1 || true`);
+
+    console.log(`   ${stopResult.stdout?.trim()}`);
+
+    // Step 3: Start k3s service again
+    console.log('\n🚀 Step 3: Starting K3s service...');
+    const startResult = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- rc-service k3s start 2>&1`);
+
+    console.log(`   ${startResult.stdout?.trim()}`);
+    console.log(`   Exit code: ${startResult.exitCode}`);
+
+    // Step 4: Wait for K3s to start
+    console.log('\n⏳ Step 4: Waiting 20 seconds for K3s to initialize...');
+    await new Promise(r => setTimeout(r, 20000));
+
+    // Step 5: Verify
+    console.log('\n✅ Step 5: Verifying K3s cluster...');
+    const verifyResult = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- k3s kubectl get nodes 2>&1`);
+
+    console.log(verifyResult.stdout?.trim() || 'No output');
+    console.log(`Exit code: ${verifyResult.exitCode}`);
+
+    if (verifyResult.exitCode === 0 && verifyResult.stdout?.includes('Ready')) {
+        console.log('\n🎉 K3s is running!');
+    } else {
+        console.log('\n⚠️  Check logs: pct exec 200 -- tail -50 /var/log/k3s.log');
+    }
+
+    console.log('\n=== Fix Complete ===');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-install-docker.ts b/examples/k3s-install-docker.ts
new file mode 100644
index 0000000..81db14b
--- /dev/null
+++ b/examples/k3s-install-docker.ts
@@ -0,0 +1,76 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Step 2: Install Docker inside containers
+ * 
+ * This script installs Docker inside Alpine LXC containers.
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
+async function main() {
+    console.log('=== K3s Step 2: Install Docker ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+
+    if (!jumpBox || !targetHost) {
+        console.error('Missing host secrets');
+        process.exit(1);
+    }
+
+    console.log(`Installing Docker in container ${VMID}...\n`);
+
+    // Step 1: Update packages and install Docker
+    console.log('📦 Step 1: Installing Docker via apk...');
+    const installResult = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "apk update && apk add docker docker-compose openrc"`);
+
+    console.log(`   Exit code: ${installResult.exitCode}`);
+    if (installResult.exitCode !== 0) {
+        console.log(`   ❌ Install failed: ${installResult.stderr}`);
+        return;
+    }
+    console.log('   ✅ Docker packages installed');
+
+    // Step 2: Enable and start Docker service
+    console.log('\n🔧 Step 2: Starting Docker service...');
+    const startResult = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "rc-update add docker boot && rc-service docker start && sleep 2 && docker --version"`);
+
+    console.log(`   stdout: ${startResult.stdout?.trim()}`);
+    console.log(`   Exit code: ${startResult.exitCode}`);
+    if (startResult.exitCode !== 0) {
+        console.log(`   ❌ Start failed: ${startResult.stderr}`);
+        return;
+    }
+    console.log('   ✅ Docker started');
+
+    // Step 3: Verify Docker is working
+    console.log('\n✅ Step 3: Verifying Docker...');
+    const verifyResult = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- docker info 2>&1 | head -5`);
+
+    console.log(`   ${verifyResult.stdout?.trim().split('\n').join('\n   ')}`);
+
+    console.log('\n=== Docker Installation Complete ===');
+    console.log('Next step: Install K3s');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-install-k3s.ts b/examples/k3s-install-k3s.ts
new file mode 100644
index 0000000..b677758
--- /dev/null
+++ b/examples/k3s-install-k3s.ts
@@ -0,0 +1,101 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Step 3: Install K3s on containers
+ * 
+ * This script installs K3s on the Alpine LXC containers.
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
+async function main() {
+    console.log('=== K3s Step 3: Install K3s ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const VMID = 200;
+    const CONTAINER_IP = '192.168.1.84';
+
+    if (!jumpBox || !targetHost) {
+        console.error('Missing host secrets');
+        process.exit(1);
+    }
+
+    console.log(`Installing K3s in container ${VMID} (${CONTAINER_IP})...\n`);
+
+    // Step 1: Install prerequisites
+    console.log('📦 Step 1: Installing prerequisites...');
+    const prereqResult = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "apk add --no-cache curl bash"`);
+
+    console.log(`   Exit code: ${prereqResult.exitCode}`);
+    if (prereqResult.exitCode !== 0) {
+        console.log(`   ❌ Prereq install failed: ${prereqResult.stderr}`);
+        return;
+    }
+    console.log('   ✅ Prerequisites installed');
+
+    // Step 2: Install K3s server
+    console.log('\n🚀 Step 2: Installing K3s server...');
+    // Use --docker flag to use Docker as runtime (since we installed Docker)
+    // Add --disable traefik to save resources for testing
+    const k3sInstall = await mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct exec ${VMID} -- sh -c "curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC='--docker --disable traefik' sh -"`);
+
+    console.log(`   Exit code: ${k3sInstall.exitCode}`);
+    if (k3sInstall.stdout) {
+        console.log(`   ${k3sInstall.stdout.slice(-500).split('\n').slice(-5).join('\n   ')}`);
+    }
```

</details>

---

### Commit: `4f1aa85`

**Message**: docs(case-study): extend K3s journey with execScript and provider architecture discoveries

```
Author: Shadow Runner
Date: Thu Jan 1 12:24:02 2026 -0700

docs(case-study): extend K3s journey with execScript and provider architecture discoveries

Comprehensive documentation of Phase 2.7 work:

New Discoveries:
- Discovery 9: execScript() abstraction with base64 + single quotes
- Discovery 10: PATH shadowing whiptail shim - verified working
- Discovery 11: 28-step wizard complexity wall
- Discovery 12: CommunityScriptProvider architecture design

DX Friction Catalog Updates:
- DX-006: ✅ Changed from 'pivot to manual' to 'solved via PATH shim'
- DX-008: ✅ Changed from 'tracked' to 'fixed via execScript()'
- DX-009: NEW - Double quotes in base64 cause shell expansion (fixed)
- DX-010: NEW - Generic shim fails on complex wizards
- DX-011: NEW - No provider abstraction for community scripts

Phase 2.7 Learnings (7 new items):
- SSH command escaping is treacherous
- Base64 + single quotes is the robust solution
- PATH shadowing defeats whiptail
- Generic shims fail on complex wizards
- Semantic execution is the right abstraction
- Script-specific providers are the answer
- Market opportunity for community script maintainer tooling

Strategic insight: 01 client can become the bridge between
click-through scripts and declarative automation.


 examples/test-full-community-script.ts             | 152 +++++++++
 examples/test-wget-script.ts                       |  77 +++++
 .../docs/implementation-journey-k3s-homelab.md     | 340 ++++++++++++++++++++-
 3 files changed, 563 insertions(+), 6 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/test-full-community-script.ts b/examples/test-full-community-script.ts
new file mode 100644
index 0000000..b9b9666
--- /dev/null
+++ b/examples/test-full-community-script.ts
@@ -0,0 +1,152 @@
+#!/usr/bin/env node
+/**
+ * Test: Run community script with shim and env vars
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+
+async function main() {
+  const vault = new VaultSecretProvider({ projectRoot: '.' });
+  const proxmox1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+  const proxmox4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+  // Comprehensive whiptail shim - returns values for all dialog types
+  // Main menu choices: 1=default, 2=advanced, 3=mydefaults, 4=settings
+  // We choose '2' (advanced) to go through individual prompts
+  const whiptailShim = `#!/bin/bash
+# Shim for whiptail dialogs - outputs pre-configured values
+# Log all calls for debugging
+echo "WHIPTAIL SHIM CALLED: \$*" >> /tmp/whiptail-shim.log
+
+case "\$*" in
+  # Main menu - select "2" for Advanced Install
+  *--menu*"Community-Scripts Options"*|*--menu*"Choose an option"*)
+    echo "RETURNING: 2 (Advanced)" >> /tmp/whiptail-shim.log
+    echo "2"
+    ;;
+  # Container ID prompt
+  *--inputbox*"Container ID"*|*--inputbox*"CTID"*|*--inputbox*"CT ID"*)
+    echo "RETURNING: 200" >> /tmp/whiptail-shim.log
+    echo "200"
+    ;;
+  # Hostname prompt  
+  *--inputbox*"Hostname"*|*--inputbox*"hostname"*)
+    echo "RETURNING: k3s-bootstrap" >> /tmp/whiptail-shim.log
+    echo "k3s-bootstrap"
+    ;;
+  # Disk size prompt
+  *--inputbox*"Disk"*)
+    echo "RETURNING: 4" >> /tmp/whiptail-shim.log
+    echo "4"
+    ;;
+  # CPU cores prompt
+  *--inputbox*"CPU"*|*--inputbox*"core"*)
+    echo "RETURNING: 1" >> /tmp/whiptail-shim.log
+    echo "1"
+    ;;
+  # RAM prompt
+  *--inputbox*"RAM"*|*--inputbox*"memory"*)
+    echo "RETURNING: 1024" >> /tmp/whiptail-shim.log
+    echo "1024"
+    ;;
+  # Password prompts - empty
+  *--passwordbox*)
+    echo "RETURNING: (empty password)" >> /tmp/whiptail-shim.log
+    echo ""
+    ;;
+  # Generic inputbox - return empty
+  *--inputbox*)
+    echo "RETURNING: (empty inputbox)" >> /tmp/whiptail-shim.log
+    echo ""
+    ;;
+  # Yes/No prompts - generally answer yes (exit 0)
+  *--yesno*)
+    echo "RETURNING: yes (exit 0)" >> /tmp/whiptail-shim.log
+    exit 0
+    ;;
+  # Radiolist - return empty (use default selection)
+  *--radiolist*)
+    echo "RETURNING: (empty radiolist)" >> /tmp/whiptail-shim.log
+    echo ""
+    ;;
+  # Other menu prompts - return first option
+  *--menu*)
+    echo "RETURNING: 1 (generic menu)" >> /tmp/whiptail-shim.log
+    echo "1"
+    ;;
+  # Default - success
+  *)
+    echo "RETURNING: (default success)" >> /tmp/whiptail-shim.log
+    exit 0
+    ;;
+esac`;
+
+  const shimBase64 = Buffer.from(whiptailShim).toString('base64');
+  const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/alpine-docker.sh';
+
+  // Run the script in a controlled way
+  const testScript = `#!/bin/bash
+echo "=== Running community script with whiptail shim ==="
+
+# Create and install whiptail shim
+SHIM_DIR=$(mktemp -d)
+echo '${shimBase64}' | base64 -d > "$SHIM_DIR/whiptail"
+chmod +x "$SHIM_DIR/whiptail"
+export PATH="$SHIM_DIR:$PATH"
+trap "rm -rf $SHIM_DIR" EXIT
+
+echo "Shim installed at: $(which whiptail)"
+
+# Set environment variables
+export TERM=xterm
+export CTID=200
+export HN=k3s-bootstrap
+export var_cpu=1
+export var_ram=1024
+export var_disk=4
+export var_os=alpine
+export var_version=3.22
+export var_unprivileged=1
+export PCT_STORAGE=local-lvm
+
+echo ""
+echo "Environment set. Downloading and running script..."
+echo ""
+
+# Run the script with stdin pre-answering (for install script prompts)
+# n=no portainer, n=no agent, y=docker compose, n=no socket
+printf 'n\\nn\\ny\\nn\\n' | bash -c "$(wget -qLO - ${scriptUrl})"
+
+echo ""
+echo "=== Script execution complete ==="
+`;
+
+  console.log('=== Test: Full community script execution ===');
+  console.log(`Script: ${testScript.length} bytes\n`);
+
+  const result = await mset({ projectRoot: '.' })
+    .vault()
+    .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .ssh(proxmox4!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .execScript(testScript, { pty: true });
+
+  console.log('Exit code:', result.exitCode);
+  console.log('\n--- stdout (last 3000 chars) ---');
+  console.log(result.stdout.slice(-3000));
+  if (result.stderr && result.exitCode !== 0) {
+    console.log('\n--- stderr (last 500 chars) ---');
+    console.log(result.stderr.slice(-500));
+  }
+
+  // Retrieve the shim log
+  console.log('\n--- Whiptail Shim Debug Log ---');
+  const logResult = await mset({ projectRoot: '.' })
+    .vault()
+    .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .ssh(proxmox4!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .exec('cat /tmp/whiptail-shim.log 2>/dev/null; rm -f /tmp/whiptail-shim.log');
+  console.log(logResult.stdout || '(no log file found)');
+}
+
+main().catch(console.error);
diff --git a/examples/test-wget-script.ts b/examples/test-wget-script.ts
new file mode 100644
index 0000000..a6b0cfd
--- /dev/null
+++ b/examples/test-wget-script.ts
@@ -0,0 +1,77 @@
+#!/usr/bin/env node
+/**
+ * Test: Download and run community script with shim
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+
+async function main() {
+    const vault = new VaultSecretProvider({ projectRoot: '.' });
+    const proxmox1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    const whiptailShim = `#!/bin/bash
+case "$*" in
+  *--yesno*"Advanced Settings"*) exit 1 ;;
+  *--menu*) echo "yes" ;;
+  *--inputbox*"Container ID"*) echo "999" ;;
+  *--inputbox*"Hostname"*) echo "test-ct" ;;
+  *) echo "" ;;
+esac`;
+
+    const shimBase64 = Buffer.from(whiptailShim).toString('base64');
+    const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/alpine-docker.sh';
+
+    // Test: Download script and check if it references whiptail
+    const testScript = `#!/bin/bash
+echo "=== Test: Download community script and verify whiptail usage ==="
+
+# Create whiptail shim
+SHIM_DIR=$(mktemp -d)
+echo '${shimBase64}' | base64 -d > "$SHIM_DIR/whiptail"
+chmod +x "$SHIM_DIR/whiptail"
+export PATH="$SHIM_DIR:$PATH"
+trap "rm -rf $SHIM_DIR" EXIT
+
+echo "Shim installed at: $(which whiptail)"
+
+# Test wget works
+echo ""
+echo "Testing wget..."
+SCRIPT=$(wget -qLO - ${scriptUrl} 2>&1)
+if [ -z "$SCRIPT" ]; then
+    echo "ERROR: wget failed or returned empty"
+    exit 1
+fi
+
+echo "Script downloaded: $(echo "$SCRIPT" | wc -c) bytes"
+echo "First 5 lines:"
+echo "$SCRIPT" | head -5
+
+echo ""
+echo "Checking whiptail references in script..."
+echo "$SCRIPT" | grep -c "whiptail" || echo "No whiptail references"
+
+echo ""
+echo "=== Download test complete ==="
+`;
+
+    console.log('=== Test: Community script download ===\n');
+
+    const result = await mset({ projectRoot: '.' })
+        .vault()
+        .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(proxmox4!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .execScript(testScript);
+
+    console.log('Exit code:', result.exitCode);
+    console.log('\n--- stdout ---');
+    console.log(result.stdout);
+    if (result.stderr && result.exitCode !== 0) {
+        console.log('\n--- stderr ---');
+        console.log(result.stderr.slice(-500));
+    }
+}
+
+main().catch(console.error);
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index d4888d9..41f9f73 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -409,8 +409,305 @@ await chain.exec(`printf '${escaped}' | ${vars} bash -c "$(wget ...)"`);
 
 ---
 
+### Discovery 9: ✅ execScript() Abstraction — Solution Implemented (2026-01-01)
+
+> [!TIP]
+> **The SSH escaping problem from Discovery 8 has been solved.**
+
+**The Solution**: Base64-encode the entire script and pipe through decoder on remote:
+
+```typescript
+// New API in FluentChainBuilder
+execScript(script: string, options?: ExecScriptOptions): ExecThenable {
+    const b64 = Buffer.from(script, 'utf-8').toString('base64');
+    // CRITICAL: Single quotes prevent shell expansion of any characters
+    const command = `echo '${b64}' | base64 -d | bash -s`;
+    return this.exec(command, options);
+}
+```
+
+**Why This Works**:
+1. Base64 contains only `[A-Za-z0-9+/=]` — no special shell characters
+2. Single quotes prevent ANY shell interpretation
+3. `bash -s` reads script from stdin — no argument escaping issues
+4. Works across all SSH hop layers (tested on 2-hop: jump → target)
+
+**Critical Fix Found During Implementation**:
+
+Initial implementation used **double quotes** around base64:
+```bash
+echo "${b64}" | base64 -d | bash -s  # ❌ BROKEN
+```
+
+This failed because shell tried to interpret `$` characters WITHIN the base64 content. Changed to single quotes:
+```bash
+echo '${b64}' | base64 -d | bash -s  # ✅ WORKS
+```
+
+**Verification Tests**:
+
+| Test | Result |
+|------|--------|
+| Simple 92-byte script on proxmox-1 | ✅ Exit 0 |
+| Simple 92-byte script on proxmox-4 (2-hop) | ✅ Exit 0, hostname = proxmox-4 |
+| 920-byte script with case statements, base64 | ✅ Exit 0 |
+| Nested base64 (outer + inner encoding) | ✅ Exit 0, inner decoded correctly |
+
+**Commit**: `1189e9d` — feat(executor): add execScript() for safe multi-line script execution over SSH
+
+---
+
+### Discovery 10: ✅ PATH Shadowing Whiptail Shim — Verified Working (2026-01-01)
+
+> [!TIP]
+> **The whiptail bypass approach from Discovery 7 is actually viable — just not with generic responses.**
+
+**Breakthrough Insight**: We CAN bypass whiptail, but through PATH injection, not automation.
+
+**The Mechanism**:
+```bash
+# 1. Create temp directory with our fake whiptail
+SHIM_DIR=$(mktemp -d)
+
+# 2. Write a script that returns our pre-configured answers
+echo '#!/bin/bash
+case "$*" in
+  *--menu*) echo "2" ;;      # Select option 2
+  *--inputbox*CTID*) echo "200" ;;
+  *) exit 0 ;;
+esac' > "$SHIM_DIR/whiptail"
+
+# 3. Make executable and prepend to PATH
+chmod +x "$SHIM_DIR/whiptail"
+export PATH="$SHIM_DIR:$PATH"
+
+# 4. Now any whiptail call invokes OUR shim, not system whiptail
+which whiptail  # Returns: /tmp/tmp.xxxxx/whiptail
+```
+
+**Verification Tests**:
+
+```
+=== Testing whiptail shim bypass ===
+Shim directory: /tmp/tmp.lyS560leE5
+PATH first entry: /tmp/tmp.lyS560leE5
+
+Shim file size: 113
+#!/bin/bash
+case "$*" in
+
+which whiptail: /tmp/tmp.lyS560leE5/whiptail
+
+Test 1: Advanced Settings (should exit 1)
+PASS: got 1
+
+Test 2: Menu (should echo yes)
+Menu result: yes
+
+=== All tests completed! ===
+Exit 0
+```
+
+**What This Proves**:
+1. We CAN intercept whiptail at the execution layer
+2. The shim correctly parses whiptail arguments (via case pattern matching)
+3. The approach works across 2-hop SSH via `execScript()`
+4. No Python, no expect, no PTY automation needed
+
+**Commit**: `ac7bc98` — Verified whiptail shim bypass
+
+---
+
+### Discovery 11: 💥 28-Step Wizard Complexity Wall (2026-01-01)
+
+> [!WARNING]  
+> **Generic shim responses fail against complex script flows.**
+
+**The Problem**:
+
+When deploying the Alpine-Docker community script with our shim:
+
+```
+    ___    __      _                  ____             __                                            
+   /   |  / /___  (_)___  ___        / __ \____  _____/ /_____  _____
+            /_/                                                          
+2                               
+  ✖️   No App Defaults available for Alpine-Docker 
+```
+
+The shim correctly returns "2" (Advanced Install), but the script shows "No App Defaults" error.
+
+**Debug Investigation**:
+
+Added logging to shim to capture all whiptail calls:
+```bash
+echo "WHIPTAIL SHIM CALLED: $*" >> /tmp/whiptail-shim.log
+```
+
+**Debug Log Output**:
+```
+WHIPTAIL SHIM CALLED: --backtitle Proxmox VE Helper Scripts --title Community-Scripts Options 
+  --menu "\nChoose an option:\n" 20 60 9 1 "Default Install" 2 "Advanced Install" 
+  3 "User Defaults" 4 "Settings" --default-item 1
+RETURNING: 2 (Advanced)
+
+WHIPTAIL SHIM CALLED: [SAME MENU AGAIN]
+RETURNING: 2 (Advanced)
+```
+
+**Key Discovery**: The menu is being called **TWICE** before the error appears.
+
+**Root Cause Analysis**:
+
+The `start()` function at line 2632 of `build.func` has a complex flow:
+
+```
+start() → while true; do
+           ↓
+    Show main menu (whiptail --menu)
+           ↓
+    case "$CHOICE" in
+      2|advanced) 
+        base_settings()  ← May contain whiptail calls
+        advanced_settings()  ← 28-STEP WIZARD
+        break
+      ;;
+    esac
+  done
+```
+
+The `advanced_settings()` function is a **28-step state machine**:
+- Uses `STEP` variable for navigation
+- Each step is a whiptail dialog
+- Supports BACK navigation (cancel goes back)
+- Has complex validation at each step
+
+**Why Our Generic Shim Fails**:
+
+| Step | Expected Response | Our Response | Problem |
+|------|------------------|--------------|---------|
+| Main Menu | "2" (Advanced) | "2" | ✅ Correct |
+| CTID inputbox | Number | Empty | ❌ Validation fails |
+| Go back to main | — | Menu repeats | ❌ Wrong state |
+
+The 28-step wizard has prompts like:
+- Container ID (CTID) — must be valid integer
+- Hostname — must be valid hostname
+- Disk Size — must be valid size
+- CPU Cores — must be integer
+- RAM — must be integer in MB
+- Bridge — must exist on system
+- IP/Gateway — complex validation
+- VLAN, MTU, MAC address...
+- SSH keys, privileged mode, features...
+
+**Each prompt requires specific pattern matching in the shim.**
+
+**Conclusion**: Generic shim approach requires **exhaustive prompt mapping** for each script variant.
+
+---
+
+### Discovery 12: 🏗️ Strategic Pivot — The CommunityScriptProvider Architecture (2026-01-01)
+
+> [!IMPORTANT]
+> **Architecture insight: The correct solution is semantic execution, not UI automation.**
+
+**The Architectural Truth** (validated through exhaustive testing):
+
+Trying to "out-automation" interactive shell scripts is the **wrong abstraction layer**.
+
+Our research validated what an external architect identified:
+
+> "There is no Go-based or cross-platform tool that can reliably defeat whiptail across arbitrary environments. The correct abstraction is **semantic execution** — understand the intent and execute directly."
+
+**The Winning Architecture for 01 Client**:
+
+```
+┌─────────────────────────────────────────────────────────────────────────┐
+│  Developer Intent (Declarative)                                         │
+│  "I want a Docker LXC with 4GB disk, 1 CPU, 1GB RAM on proxmox-4"      │
+├─────────────────────────────────────────────────────────────────────────┤
+│  CommunityScriptProvider                                                │
+│  - Knows script URL for alpine-docker                                   │
+│  - Knows ALL 28 wizard prompts → response patterns                      │
+│  - Generates perfect whiptail shim for this script                      │
+│  - Executes via execScript() with PATH injection                        │
+├─────────────────────────────────────────────────────────────────────────┤
+│  execScript() Abstraction                                               │
+│  - Base64 encoding for safe SSH transmission                            │
+│  - Single-quote protection against shell expansion                      │
+│  - Works across any number of SSH hops                                  │
+├─────────────────────────────────────────────────────────────────────────┤
+│  Raw SSH Infrastructure                                                 │
+│  - Proxmox hosts, multi-hop chains, vault secrets                       │
+└─────────────────────────────────────────────────────────────────────────┘
+```
+
+**Why This Is The Right Way**:
+
+| Approach | Problem |
+|----------|---------|
+| Fighting whiptail with expect | Brittle, OS-dependent, fails on timing |
+| Python pexpect | Requires Python installed, still timing-dependent |
+| Generic shim | Works but requires exhaustive prompt mapping |
+| **Per-script provider + shim** | **Deterministic, tested, maintainable** |
+
+**The Three-Tier Implementation Strategy**:
+
+**Tier 1: Script-Specific Providers** (Immediate Value)
+```typescript
+// packages/providers/provider-alpine-docker/
+await chain.communityScript('alpine-docker', {
+  ctid: 200,
+  hostname: 'k3s-bootstrap',
```

</details>

---

### Commit: `8b03e99`

**Message**: feat(case-study): K3s LXC creation script + community scripts research

```
Author: Shadow Runner
Date: Wed Dec 31 21:15:50 2025 -0700

feat(case-study): K3s LXC creation script + community scripts research

- Researched Proxmox Community Scripts (400+ scripts, no K3s)
- Docker script creates privileged LXC suitable for K3s
- Created k3s-step2-create-lxc.ts to run Docker script via 01 client
- Connectivity verified: SSH chain to proxmox-2 works
- Case study updated with approach and implementation


 examples/k3s-step2-create-lxc.ts                   | 126 +++++++++++++++++++++
 .../docs/implementation-journey-k3s-homelab.md     |  89 +++++++--------
 2 files changed, 169 insertions(+), 46 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step2-create-lxc.ts b/examples/k3s-step2-create-lxc.ts
new file mode 100644
index 0000000..e117bcc
--- /dev/null
+++ b/examples/k3s-step2-create-lxc.ts
@@ -0,0 +1,126 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Homelab Case Study - Step 2: Create K3s-ready LXC containers
+ * 
+ * This script uses the 01 client to SSH to Proxmox hosts and run the
+ * Proxmox Community Scripts Docker installation script.
+ * 
+ * The Docker script creates a privileged LXC container with all the
+ * necessary configurations for container runtime, which K3s also needs.
+ * 
+ * After creation, K3s will be installed inside.
+ * 
+ * Usage:
+ *   pnpm tsx examples/k3s-step2-create-lxc.ts
+ *   EXECUTE=true pnpm tsx examples/k3s-step2-create-lxc.ts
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
+// Target hosts (skip proxmox-1 - it's the jump box)
+const HOSTS_TO_DEPLOY = [
+    { host: 'PROXMOX_HOST_2', role: 'server', vmid: 300 },
+    // { host: 'PROXMOX_HOST_3', role: 'agent', vmid: 300 },
+    // { host: 'PROXMOX_HOST_4', role: 'agent', vmid: 300 },
+];
+
+const EXECUTE = process.env.EXECUTE === 'true';
+
+async function main() {
+    console.log('=== K3s Case Study: Step 2 - Create K3s LXC Containers ===\n');
+    console.log(`Mode: ${EXECUTE ? '🔴 EXECUTE' : '🔵 TRACE (dry-run)'}\n`);
+
+    // Load vault
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+
+    if (!jumpBox) {
+        throw new Error('PROXMOX_HOST_1 not found in vault');
+    }
+
+    console.log(`Jump box: ${jumpBox}`);
+    console.log('---\n');
+
+    for (const target of HOSTS_TO_DEPLOY) {
+        const hostSecret = await vault.resolve(target.host);
+        if (!hostSecret) {
+            console.log(`[${target.host}] ❌ Secret not found, skipping`);
+            continue;
+        }
+
+        const hostname = hostSecret.value;
+        console.log(`[${target.host}] ${hostname} (${target.role}, VMID ${target.vmid})`);
+
+        // The community script command to create a Docker LXC
+        // This runs interactively - for automation we need to set env vars
+        // See: https://community-scripts.github.io/ProxmoxVE/scripts?id=docker
+        const dockerScriptCmd = `
+# Create Docker LXC with specific settings for K3s compatibility
+bash -c "$(wget -qLO - https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/docker.sh)" -- \\
+    --id ${target.vmid} \\
+    --name k3s-${target.role} \\
+    --hostname k3s-${target.role} \\
+    --cores 4 \\
+    --memory 4096 \\
+    --disk 32 \\
+    --bridge vmbr0 \\
+    --privileged yes \\
+    --nesting yes \\
+    --start yes
+`.trim();
+
+        console.log('  Command:');
+        console.log('  ' + dockerScriptCmd.split('\n').join('\n  '));
+        console.log();
+
+        if (EXECUTE) {
+            try {
+                console.log('  Executing...');
+                const result = await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(hostname, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec(dockerScriptCmd);
+
+                console.log(`  ✅ Exit code: ${result.exitCode}`);
+                if (result.stdout) {
+                    console.log('  stdout:', result.stdout.slice(-500));
+                }
+                if (result.stderr && result.exitCode !== 0) {
+                    console.log('  stderr:', result.stderr.slice(-500));
+                }
+            } catch (error: any) {
+                console.log(`  ❌ Failed: ${error.message}`);
+            }
+        } else {
+            // Trace mode - just verify connectivity
+            try {
+                const result = await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(hostname, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec('hostname');
+
+                console.log(`  ✅ Connectivity OK: ${result.stdout?.trim()}`);
+            } catch (error: any) {
+                console.log(`  ❌ Connection failed: ${error.message}`);
+            }
+        }
+
+        console.log();
+    }
+
+    console.log('=== Done ===');
+    if (!EXECUTE) {
+        console.log('\n⚠️  This was a trace run. Set EXECUTE=true to actually create containers.');
+        console.log('    Note: The community script is interactive - may need manual intervention.');
+    }
+}
+
+main().catch(console.error);
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index edb687c..b0636bc 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -49,51 +49,56 @@
 | RAM | 2GB (worker) / 4GB (server) | 4-6GB |
 | Disk | 32GB | 64-100GB SSD |
 
-### Community Script Option
+---
 
-[Proxmox VE Helper-Scripts](https://community-scripts.github.io/ProxmoxVE/) provides bash scripts for various LXC setups. No direct K3s script, but Docker script could be adapted. Alternatively, Ansible is recommended for K3s deployment.
+## Phase 2: Community Scripts Approach
 
----
+### Discovery
 
-## Provider Analysis
+Explored [Proxmox VE Helper-Scripts](https://community-scripts.github.io/ProxmoxVE/):
+- **400+ scripts** available (Docker, Home Assistant, etc.)
+- **No dedicated K3s script** exists in `ct/` directory
+- **Docker script** (`ct/docker.sh`) creates privileged LXC with container runtime
+- Scripts use `bash -c "$(wget -qLO - <url>)"` pattern
 
-### Existing Providers
+### Chosen Approach
 
-| Provider | Status | Relevant? |
-|----------|--------|-----------|
-| `@mset/provider-proxmox` | ✅ Full | LXC operations via `pctExec`, `listContainers` |
-| `@mset/provider-ansible` | ✅ Exists | Could use for K3s installation |
-| `@mset/provider-community-scripts` | ⚠️ Empty shell | Needs implementation |
-| `@mset/provider-kubernetes` | ✅ Exists | For post-install k8s operations |
+**Docker Community Script + K3s Install**:
+1. SSH to Proxmox host via 01 client
+2. Run Docker community script to create privileged LXC
+3. SSH into new LXC and install K3s
 
-### Provider Gaps Identified
+This solves the **chicken-and-egg problem** - community scripts handle complex LXC config.
 
-1. **`provider-community-scripts`**: Exists but only has dist artifacts, no source. Needs implementation to wrap Proxmox Helper Scripts.
-2. **LXC Creation**: `provider-proxmox` has `pctExec` but no `pctCreate`. Would need to extend or use SSH+pct directly.
-3. **LXC Config Modification**: No provider for editing `/etc/pve/lxc/*.conf` files.
+### Implementation Script
 
-### Proposed Approach
+Created `examples/k3s-step2-create-lxc.ts`:
+```typescript
+// Uses 01 client to SSH to Proxmox and run community script
+await mset({ projectRoot })
+    .vault()
+    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .ssh(proxmoxHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .exec('bash -c "$(wget -qLO - .../ct/docker.sh)"');
+```
 
-**Option A**: Use SSH to run pct commands directly
-- Leverage existing SSH+pct chain that now works
-- Manually handle LXC creation, config editing, K3s install
-- Pros: Works now, validates 01 client
-- Cons: More manual
+---
 
-**Option B**: Extend `provider-community-scripts`
-- Implement wrapper for Proxmox Helper Scripts
-- Create K3s-specific methods
-- Pros: Reusable, clean API
-- Cons: More upfront work
+## Provider Analysis
 
-**Option C**: Hybrid Ansible approach
-- Use `provider-ansible` with K3s playbook
-- Pros: Well-tested, community maintained
-- Cons: External dependency
+| Provider | Status | Finding |
+|----------|--------|---------|
+| `@mset/provider-proxmox` | ✅ Full | Has pctExec but not pctCreate |
+| `@mset/provider-community-scripts` | ⚠️ Empty shell | Needs implementation |
+| Community Scripts (external) | ✅ Works via SSH | 400+ scripts, no K3s |
+
+### Gap Identified
+
+**`provider-community-scripts`** exists as directory but has no source - only dist artifacts. Could be extended to wrap Proxmox Helper Scripts for a cleaner API.
 
 ---
 
-## 01 Client vs Python/Paramiko Comparison
+## 01 Client vs Python/Paramiko
 
 | Aspect | Python/Paramiko | 01 Client |
 |--------|-----------------|-----------|
@@ -101,25 +106,17 @@
 | SSH multi-hop | Manual ProxyCommand | Automatic |
 | Key management | Manual file handling | Vault integration |
 | Safety | Manual checks | Trace mode built-in |
-| Error context | stderr parsing | AgentDiagnosticError |
 
 ---
 
-## Phase 2: Current State
-
-| Host | Status |
-|------|--------|
-| proxmox-2 | Ready (101, 105 preserved) |
-| proxmox-3 | Ready (empty) |
-| proxmox-4 | Ready (empty) |
-
-### Next Steps
+## Current State
 
-1. **Decide approach**: Direct SSH vs provider extension vs Ansible
-2. **Create K3s LXCs** on all 3 hosts with privileged config
-3. **Install K3s** - server on proxmox-2, agents on proxmox-3/4
-4. **Verify cluster** formation
+| Host | Status | Next |
+|------|--------|------|
+| proxmox-2 | Ready (101, 105 preserved) | Create K3s LXC (server) |
+| proxmox-3 | Ready (empty) | Create K3s LXC (agent) |
+| proxmox-4 | Ready (empty) | Create K3s LXC (agent) |
 
 ---
 
-*Last Updated: 2025-12-31T21:00*
+*Last Updated: 2025-12-31T21:10*
```

</details>

---

### Commit: `41d46b1`

**Message**: docs(case-study): K3s research and provider analysis

```
Author: Shadow Runner
Date: Wed Dec 31 21:03:33 2025 -0700

docs(case-study): K3s research and provider analysis

- Documented K3s LXC requirements (privileged containers, config mods)
- Analyzed existing providers (proxmox, ansible, kubernetes)
- Identified gaps: provider-community-scripts needs implementation
- Proposed 3 approaches: Direct SSH, extend providers, or Ansible


 .../docs/implementation-journey-k3s-homelab.md     | 145 ++++++++++++++-------
 1 file changed, 95 insertions(+), 50 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index 7b9a531..edb687c 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -15,66 +15,111 @@
 
 ## Phase 1: LXC Cleanup ✅
 
-**Before**: 30 containers on proxmox-2, 1 on proxmox-4
-**After**: 2 containers on proxmox-2 (101, 105 kept), 0 on proxmox-3/4
+| Host | Before | After |
+|------|--------|-------|
+| proxmox-2 | 30 containers | 2 (kept 101, 105) |
+| proxmox-3 | 0 | 0 |
+| proxmox-4 | 1 (provisioner) | 0 |
 
-| Host | Result |
-|------|--------|
-| proxmox-2 | ✅ Deleted 27 test containers, kept 101 + 105 |
-| proxmox-3 | ✅ Empty (no changes needed) |
-| proxmox-4 | ✅ Deleted provisioner (VMID 200) |
+**Total deleted**: 28 containers
+
+---
+
+## Research: K3s on Proxmox LXC
+
+### Key Requirements (from web research)
+
+1. **Privileged LXC containers** - K3s needs kernel features restricted in unprivileged
+2. **LXC config modifications** required in `/etc/pve/lxc/<id>.conf`:
+   ```
+   lxc.apparmor.profile: unconfined
+   lxc.cgroup.devices.allow: a
+   lxc.cap.drop:
+   lxc.mount.auto: "proc:rw sys:rw"
+   ```
+3. **Enable ip_forwarding** on Proxmox host
+4. **Create /dev/kmsg symlink** inside container
+5. **Disable default Traefik/ServiceLB** if using MetalLB
+
+### Resource Recommendations (N100/N150 homelab)
+
+| Resource | Minimum | Recommended |
+|----------|---------|-------------|
+| CPU cores | 2 | 4 |
+| RAM | 2GB (worker) / 4GB (server) | 4-6GB |
+| Disk | 32GB | 64-100GB SSD |
+
+### Community Script Option
+
+[Proxmox VE Helper-Scripts](https://community-scripts.github.io/ProxmoxVE/) provides bash scripts for various LXC setups. No direct K3s script, but Docker script could be adapted. Alternatively, Ansible is recommended for K3s deployment.
+
+---
+
+## Provider Analysis
+
+### Existing Providers
+
+| Provider | Status | Relevant? |
+|----------|--------|-----------|
+| `@mset/provider-proxmox` | ✅ Full | LXC operations via `pctExec`, `listContainers` |
+| `@mset/provider-ansible` | ✅ Exists | Could use for K3s installation |
+| `@mset/provider-community-scripts` | ⚠️ Empty shell | Needs implementation |
+| `@mset/provider-kubernetes` | ✅ Exists | For post-install k8s operations |
+
+### Provider Gaps Identified
+
+1. **`provider-community-scripts`**: Exists but only has dist artifacts, no source. Needs implementation to wrap Proxmox Helper Scripts.
+2. **LXC Creation**: `provider-proxmox` has `pctExec` but no `pctCreate`. Would need to extend or use SSH+pct directly.
+3. **LXC Config Modification**: No provider for editing `/etc/pve/lxc/*.conf` files.
+
+### Proposed Approach
+
+**Option A**: Use SSH to run pct commands directly
+- Leverage existing SSH+pct chain that now works
+- Manually handle LXC creation, config editing, K3s install
+- Pros: Works now, validates 01 client
+- Cons: More manual
+
+**Option B**: Extend `provider-community-scripts`
+- Implement wrapper for Proxmox Helper Scripts
+- Create K3s-specific methods
+- Pros: Reusable, clean API
+- Cons: More upfront work
+
+**Option C**: Hybrid Ansible approach
+- Use `provider-ansible` with K3s playbook
+- Pros: Well-tested, community maintained
+- Cons: External dependency
 
 ---
 
-## Comparison: 01 Client vs Python/Paramiko
-
-### Task: Delete 28 LXCs across 2 hosts via jump box
-
-#### Python/Paramiko Approach (estimated)
-```python
-# Would need:
-# 1. SSH key management (load from file, handle formats)
-# 2. Multi-hop connection setup with ProxyCommand or nested
-# 3. Parse pct list output
-# 4. Loop and execute pct destroy
-# 5. Error handling for each hop
-# 6. ~60-80 lines of code
-```
-- **Challenges**: ProxyCommand setup, key format handling, stderr parsing
-- **Boilerplate**: ~40 lines just for SSH connection management
-- **Safety**: Manual host verification, no built-in trace mode
-
-#### 01 Client Approach (actual)
-```typescript
-// 45 lines including safety checks and EXECUTE flag
-await mset({ projectRoot })
-    .vault()
-    .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-    .ssh(host2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-    .exec(`pct destroy ${vmid} --purge`);
-```
-- **No boilerplate**: Vault handles keys, ProxyCommand automatic
-- **Built-in safety**: Trace mode, host verification hooks
-- **Fluent API**: Chain easily readable
-
-**Verdict**: 01 client reduced complexity from ~80 LOC to ~45 LOC with better safety.
+## 01 Client vs Python/Paramiko Comparison
+
+| Aspect | Python/Paramiko | 01 Client |
+|--------|-----------------|-----------|
+| Lines of code | ~80 LOC | ~45 LOC |
+| SSH multi-hop | Manual ProxyCommand | Automatic |
+| Key management | Manual file handling | Vault integration |
+| Safety | Manual checks | Trace mode built-in |
+| Error context | stderr parsing | AgentDiagnosticError |
 
 ---
 
 ## Phase 2: Current State
 
-| Host | Containers | Ready for K3s |
-|------|------------|---------------|
-| proxmox-2 | 101, 105 (preserved) | ✅ Ready |
-| proxmox-3 | Empty | ✅ Ready |
-| proxmox-4 | Empty | ✅ Ready |
+| Host | Status |
+|------|--------|
+| proxmox-2 | Ready (101, 105 preserved) |
+| proxmox-3 | Ready (empty) |
+| proxmox-4 | Ready (empty) |
+
+### Next Steps
 
-**Next Steps**:
-1. Create K3s LXCs using community scripts
-2. Install K3s on first node (server)
-3. Join remaining nodes (agents)
-4. Form cluster
+1. **Decide approach**: Direct SSH vs provider extension vs Ansible
+2. **Create K3s LXCs** on all 3 hosts with privileged config
+3. **Install K3s** - server on proxmox-2, agents on proxmox-3/4
+4. **Verify cluster** formation
 
 ---
 
-*Last Updated: 2025-12-31*
+*Last Updated: 2025-12-31T21:00*
```

</details>

---

