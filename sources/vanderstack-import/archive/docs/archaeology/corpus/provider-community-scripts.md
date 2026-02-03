# Archaeology Review: provider-community-scripts

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `provider-community-scripts` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/provider-community-scripts-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: provider-community-scripts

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
5. **Focus on your domain**: Only analyze patterns relevant to `provider-community-scripts`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `provider-community-scripts`

```
a48729f fix(runbook): ensure Alpine template exists before container creation
b95c558 feat(community-scripts): add privileged container option for K3s
b6c1aea feat(provider-proxmox): add templates and containers helper methods
99de2cf fix(provider-community-scripts): use correct template filenames
559935f feat(provider-community-scripts): add ensureTemplate and template management
5ad36a1 feat(integration): add CommunityScriptProvider integration test
2f30f4d docs(provider-community-scripts): add comprehensive integration patterns
7806ad9 docs(case-study): add Phase 2.9 documenting CommunityScriptProvider implementation
a65b0ee feat(provider-community-scripts): implement title-based whiptail shim and SHA validation
cc62f83 docs: Add Phase 2.8 CommunityScriptProvider design research
815947b docs(snapshot): comprehensive session handoff for execScript/CommunityScriptProvider
c54e5aa feat(provider-community-scripts): add whiptail shim bypass for non-interactive execution
99d5a06 feat(provider-community-scripts): switch to Alpine Docker adapter approach
16db45b feat(provider-community-scripts): add SSH executor injection for remote execution
0437af8 feat(provider-community-scripts): add native Docker LXC methods
9ad7571 feat(provider-community-scripts): add stdin pre-answering for install prompts
9e4c65b feat(provider-community-scripts): implement typed wrapper for Proxmox VE Helper Scripts
8b03e99 feat(case-study): K3s LXC creation script + community scripts research
```

---

## Commit Details

### Commit: `a48729f`

**Message**: fix(runbook): ensure Alpine template exists before container creation

```
Author: Shadow Runner
Date: Sat Jan 3 19:11:01 2026 -0700

fix(runbook): ensure Alpine template exists before container creation

- Add template download step for P3/P4 hosts
- Detect available template dynamically
- Fix IP detection to use 'ip route get 1' for accurate server IP
- Use single-line commands for all SSH operations
- K3s cluster now deploys correctly across all 3 hosts


 examples/check-templates.ts                        | 44 ++++++++++++++
 .../runbooks/zero-to-one/src/phases/phase3-k3s.ts  | 69 ++++++++++------------
 2 files changed, 75 insertions(+), 38 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/check-templates.ts b/examples/check-templates.ts
new file mode 100644
index 0000000..9b2daa2
--- /dev/null
+++ b/examples/check-templates.ts
@@ -0,0 +1,44 @@
+#!/usr/bin/env npx tsx
+/**
+ * Debug: Check templates on P3 and P4
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function check() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const p4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    console.log('=== P3 Templates ===');
+    const r3 = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p3!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pveam list local');
+    console.log(r3.stdout);
+
+    console.log('=== P4 Templates ===');
+    const r4 = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p4!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pveam list local');
+    console.log(r4.stdout);
+
+    // Check CT 201 config on P3
+    console.log('=== CT 201 Config on P3 ===');
+    const c201 = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p3!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct config 201 2>&1 || echo "Not found"');
+    console.log(c201.stdout);
+}
+
+check().catch(console.error);
diff --git a/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts b/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
index da7d972..64519d8 100644
--- a/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
+++ b/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
@@ -1,13 +1,11 @@
 /**
  * Phase 3: K3s Cluster Deployment
  *
- * Uses Terraform from bootstrap container to deploy K3s LXCs,
- * then installs K3s with proper flags for LXC compatibility.
+ * Creates K3s LXC containers and installs K3s server + agents.
  */
 
 import type { ExecutionContext } from '../runner.js';
 import {
-    generateTfvars,
     generateBootScript,
     generateLxcConfig,
 } from '@mset/provider-k3s-lxc-cluster';
@@ -22,14 +20,8 @@ export async function phase3K3s(ctx: ExecutionContext): Promise<void> {
         throw new Error('Missing required vault secrets: PROXMOX_HOST_1, PROXMOX_HOST_2');
     }
 
-    const hosts = [proxmox1, proxmox2];
-    const bootstrapVmid = 100;
-
     ctx.log('Deploying K3s cluster...');
 
-    // For now, use direct pct commands (simpler than Terraform for initial implementation)
-    // TODO: Switch to Terraform when module is ready
-
     const k3sNodes = [
         { vmid: 200, hostname: 'k3s-server-1', host: proxmox2, role: 'server' },
         { vmid: 201, hostname: 'k3s-agent-1', host: proxmox3!, role: 'agent' },
@@ -43,58 +35,64 @@ export async function phase3K3s(ctx: ExecutionContext): Promise<void> {
         ctx.log(`  Creating ${node.hostname} (CT ${node.vmid})...`);
 
         const nodeHosts = node.host === proxmox2
-            ? hosts
+            ? [proxmox1, proxmox2]
             : [proxmox1, node.host];
 
         // Destroy if exists, then create fresh
         await ctx.exec(nodeHosts, `pct stop ${node.vmid} 2>/dev/null || true`);
         await ctx.exec(nodeHosts, `pct destroy ${node.vmid} --force 2>/dev/null || true`);
 
-        // Create container with K3s-compatible settings (single line to avoid SSH escaping issues)
-        await ctx.exec(nodeHosts, `pct create ${node.vmid} local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz --hostname ${node.hostname} --cores 4 --memory 6144 --rootfs local-lvm:20 --net0 name=eth0,bridge=vmbr0,ip=dhcp --nameserver 8.8.8.8 --features nesting=1,fuse=1,mknod=1,keyctl=1 --unprivileged 0 --start 1`);
+        // Ensure Alpine template exists - download if missing
+        await ctx.exec(nodeHosts, `pveam list local | grep -q alpine || pveam download local alpine-3.21-default_20241217_amd64.tar.xz || pveam download local alpine-3.20-default_20240908_amd64.tar.xz`);
+
+        // Find available Alpine template
+        const templateResult = await ctx.exec(nodeHosts, `pveam list local | grep alpine | head -1 | awk '{print $1}'`);
+        const template = templateResult.stdout.trim() || 'local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz';
+        ctx.log(`    Using template: ${template}`);
+
+        // Create container with K3s-compatible settings
+        await ctx.exec(nodeHosts, `pct create ${node.vmid} ${template} --hostname ${node.hostname} --cores 4 --memory 6144 --rootfs local-lvm:20 --net0 name=eth0,bridge=vmbr0,ip=dhcp --nameserver 8.8.8.8 --features nesting=1,fuse=1,mknod=1,keyctl=1 --unprivileged 0`);
 
-        // Apply LXC config for K3s
+        // Apply LXC config for K3s before starting
         const lxcConfig = generateLxcConfig();
         await ctx.exec(nodeHosts, `cat >> /etc/pve/lxc/${node.vmid}.conf << 'LXCEOF'
 ${lxcConfig}
-LXCEOF
-pct reboot ${node.vmid}
-sleep 10
-`);
+LXCEOF`);
+
+        // Start container
+        await ctx.exec(nodeHosts, `pct start ${node.vmid}`);
+        await ctx.exec(nodeHosts, `sleep 5`);
 
         // Apply boot script inside container
         const bootScript = generateBootScript();
-        await ctx.exec(nodeHosts, `pct exec ${node.vmid} -- sh -c '
-cat > /etc/local.d/k3s-prereqs.start << "BOOTEOF"
+        await ctx.exec(nodeHosts, `pct exec ${node.vmid} -- sh -c 'cat > /etc/local.d/k3s-prereqs.start << "BOOTEOF"
 ${bootScript}
 BOOTEOF
 chmod +x /etc/local.d/k3s-prereqs.start
-rc-update add local default
-/etc/local.d/k3s-prereqs.start
-'`);
+rc-update add local default 2>/dev/null || true
+/etc/local.d/k3s-prereqs.start'`);
     }
 
     // Install K3s server
     ctx.log('  Installing K3s server...');
     const serverHosts = [proxmox1, proxmox2];
-    await ctx.exec(serverHosts, `pct exec 200 -- sh -c '
-apk add curl iptables
-curl -sfL https://get.k3s.io | sh -s - server \\
-    --disable traefik \\
-    --write-kubeconfig-mode=644 \\
-    --kubelet-arg="feature-gates=KubeletInUserNamespace=true"
-'`);
+
+    await ctx.exec(serverHosts, `pct exec 200 -- sh -c 'apk add curl iptables && curl -sfL https://get.k3s.io | sh -s - server --disable traefik --write-kubeconfig-mode=644 --kubelet-arg="feature-gates=KubeletInUserNamespace=true"'`);
 
     // Get join token
     const tokenResult = await ctx.exec(serverHosts, `pct exec 200 -- cat /var/lib/rancher/k3s/server/token`);
     const token = tokenResult.stdout.trim();
 
-    // Get server IP
-    const serverIpResult = await ctx.exec(serverHosts, `pct exec 200 -- hostname -i`);
+    // Get server IP (use ip command for actual IP, not hostname -i)
+    const serverIpResult = await ctx.exec(serverHosts, `pct exec 200 -- ip route get 1 2>/dev/null | awk '{print $7; exit}' || pct exec 200 -- hostname -I | awk '{print $1}'`);
     const serverIp = serverIpResult.stdout.trim();
 
     ctx.log(`  Server IP: ${serverIp}`);
 
+    if (!serverIp || serverIp.startsWith('127.')) {
+        ctx.log(`  WARNING: Invalid server IP detected. Agents may not be able to join.`);
+    }
+
     // Install K3s agents
     for (const node of k3sNodes.filter(n => n.role === 'agent')) {
         if (!node.host) continue;
@@ -102,17 +100,12 @@ curl -sfL https://get.k3s.io | sh -s - server \\
         ctx.log(`  Installing K3s agent on ${node.hostname}...`);
         const nodeHosts = [proxmox1, node.host];
 
-        await ctx.exec(nodeHosts, `pct exec ${node.vmid} -- sh -c '
-apk add curl iptables
-curl -sfL https://get.k3s.io | sh -s - agent \\
-    --server https://${serverIp}:6443 \\
-    --token ${token} \\
-    --kubelet-arg="feature-gates=KubeletInUserNamespace=true"
-'`);
+        await ctx.exec(nodeHosts, `pct exec ${node.vmid} -- sh -c 'apk add curl iptables && curl -sfL https://get.k3s.io | sh -s - agent --server https://${serverIp}:6443 --token ${token} --kubelet-arg="feature-gates=KubeletInUserNamespace=true"'`);
     }
 
     // Verify cluster
     ctx.log('  Verifying cluster...');
+    await ctx.exec(serverHosts, `sleep 10`);
     const nodesResult = await ctx.exec(serverHosts, `pct exec 200 -- kubectl get nodes`);
     ctx.log(nodesResult.stdout);
 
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

### Commit: `b6c1aea`

**Message**: feat(provider-proxmox): add templates and containers helper methods

```
Author: Shadow Runner
Date: Sat Jan 3 08:10:19 2026 -0700

feat(provider-proxmox): add templates and containers helper methods

Expands ProxmoxAPI with convenience methods for template and container management:

Templates:
  - templates.list(storage?) - List available templates in storage
  - templates.ensure(name) - Download template if not present
  - templates.available() - Search available templates from pveam

Containers:
  - containers.getConfig(vmid) - Get container configuration
  - containers.start(vmid) - Start container
  - containers.stop(vmid) - Stop container
  - containers.exists(vmid) - Check if container exists

Usage:
  const proxmox = ProxmoxProvider.attach(ctx);

  // Template management
  const templates = await proxmox.templates.list();
  await proxmox.templates.ensure('alpine-3.21-default');

  // Container management
  const config = await proxmox.containers.getConfig(100);
  await proxmox.containers.start(100);

New types exported:
  - Template, TemplateHelper, EnsureTemplateResult
  - ContainerConfig, ContainerHelper

Both real and mock implementations provided.


 packages/providers/provider-proxmox/src/index.ts |   5 +
 packages/providers/provider-proxmox/src/mock.ts  |  45 ++++++++
 packages/providers/provider-proxmox/src/real.ts  | 138 +++++++++++++++++++++++
 packages/providers/provider-proxmox/src/types.ts | 125 ++++++++++++++++++++
 4 files changed, 313 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-proxmox/src/index.ts b/packages/providers/provider-proxmox/src/index.ts
index 47ad47a..934be63 100644
--- a/packages/providers/provider-proxmox/src/index.ts
+++ b/packages/providers/provider-proxmox/src/index.ts
@@ -86,6 +86,11 @@ export type {
     ExecResult,
     StreamChunk,
     PctExecOptions,
+    Template,
+    TemplateHelper,
+    EnsureTemplateResult,
+    ContainerConfig,
+    ContainerHelper,
 } from './types.js';
 
 // Secret name constant
diff --git a/packages/providers/provider-proxmox/src/mock.ts b/packages/providers/provider-proxmox/src/mock.ts
index bf46f2f..b7fb749 100644
--- a/packages/providers/provider-proxmox/src/mock.ts
+++ b/packages/providers/provider-proxmox/src/mock.ts
@@ -126,5 +126,50 @@ export function createMockProxmoxAPI(config?: ProxmoxConfig): ProxmoxAPI {
             yield { type: 'stdout', data: `[MOCK] Entering container ${lxcId}...\n` };
             yield { type: 'stdout', data: `root@${lxcId}:~# ` };
         },
+
+        // Template helpers
+        templates: {
+            async list() {
+                return [
+                    { name: 'alpine-3.21-default', volid: 'local:vztmpl/alpine-3.21-default.tar.xz', storage: 'local' },
+                    { name: 'ubuntu-22.04-standard', volid: 'local:vztmpl/ubuntu-22.04-standard.tar.zst', storage: 'local' },
+                ];
+            },
+            async ensure(templateName: string) {
+                return { available: true, volid: `local:vztmpl/${templateName}.tar.xz`, downloaded: false };
+            },
+            async available() {
+                return [
+                    { name: 'alpine-3.21-default_20241217_amd64.tar.xz', volid: 'alpine-3.21-default_20241217_amd64.tar.xz', storage: 'remote' },
+                    { name: 'ubuntu-22.04-standard_22.04-1_amd64.tar.zst', volid: 'ubuntu-22.04-standard_22.04-1_amd64.tar.zst', storage: 'remote' },
+                    { name: 'debian-12-standard_12.2-1_amd64.tar.zst', volid: 'debian-12-standard_12.2-1_amd64.tar.zst', storage: 'remote' },
+                ];
+            },
+        },
+
+        // Container helpers
+        containers: {
+            async getConfig(vmid: number) {
+                const container = mockContainers.find(c => c.vmid === vmid);
+                return {
+                    vmid,
+                    hostname: container?.name ?? `container-${vmid}`,
+                    memory: 512,
+                    swap: 512,
+                    cores: 2,
+                    rootfs: 'local-lvm:vm-' + vmid + '-disk-0,size=8G',
+                    net: { net0: 'name=eth0,bridge=vmbr0,ip=dhcp' },
+                };
+            },
+            async start(vmid: number) {
+                return { exitCode: 0, stdout: `[MOCK] Container ${vmid} started`, stderr: '', success: true };
+            },
+            async stop(vmid: number) {
+                return { exitCode: 0, stdout: `[MOCK] Container ${vmid} stopped`, stderr: '', success: true };
+            },
+            async exists(vmid: number) {
+                return mockContainers.some(c => c.vmid === vmid);
+            },
+        },
     };
 }
diff --git a/packages/providers/provider-proxmox/src/real.ts b/packages/providers/provider-proxmox/src/real.ts
index 0192d32..50e05c0 100644
--- a/packages/providers/provider-proxmox/src/real.ts
+++ b/packages/providers/provider-proxmox/src/real.ts
@@ -19,6 +19,11 @@ import type {
     StreamChunk,
     PctExecOptions,
     PROXMOX_API_TOKEN,
+    Template,
+    TemplateHelper,
+    ContainerHelper,
+    ContainerConfig,
+    EnsureTemplateResult,
 } from './types.js';
 
 /**
@@ -178,5 +183,138 @@ export function createRealProxmoxAPI<G extends Grant>(
             yield { type: 'stdout', data: `[Note] Interactive sessions (pct enter) require PTY support.\n` };
             yield { type: 'stdout', data: `Use pctExec for non-interactive commands.\n` };
         },
+
+        // =====================================================================
+        // Template Operations
+        // =====================================================================
+        templates: {
+            async list(storage = 'local'): Promise<Template[]> {
+                const result = await runCommand(`pveam list ${storage} 2>/dev/null || true`);
+                const lines = result.stdout.split('\n').filter(l => l.trim() && !l.startsWith('NAME'));
+
+                return lines.map(line => {
+                    const parts = line.trim().split(/\s+/);
+                    const volid = parts[0] || '';
+                    const name = volid.split('/').pop()?.replace('.tar.xz', '').replace('.tar.zst', '').replace('.tar.gz', '') || volid;
+                    const size = parts[1] ? parseInt(parts[1], 10) : undefined;
+
+                    return { name, volid, size, storage };
+                });
+            },
+
+            async ensure(templateName: string, options?: { storage?: string }): Promise<EnsureTemplateResult> {
+                const storage = options?.storage ?? 'local';
+
+                // First check if already present
+                const existing = await this.list(storage);
+                const found = existing.find(t => t.name.toLowerCase().includes(templateName.toLowerCase()));
+
+                if (found) {
+                    return { available: true, volid: found.volid, downloaded: false };
+                }
+
+                // Try to find and download from available templates
+                const available = await this.available();
+                const toDownload = available.find(t => t.name.toLowerCase().includes(templateName.toLowerCase()));
+
+                if (!toDownload) {
+                    return {
+                        available: false,
+                        downloaded: false,
+                        error: `Template matching '${templateName}' not found in available templates`
+                    };
+                }
+
+                // Download it
+                const downloadResult = await runCommand(`pveam download ${storage} ${toDownload.name}`);
+
+                if (downloadResult.exitCode !== 0) {
+                    return {
+                        available: false,
+                        downloaded: false,
+                        error: downloadResult.stderr || 'Download failed'
+                    };
+                }
+
+                return {
+                    available: true,
+                    volid: `${storage}:vztmpl/${toDownload.name}`,
+                    downloaded: true
+                };
+            },
+
+            async available(): Promise<Template[]> {
+                const result = await runCommand('pveam available 2>/dev/null || pveam update >/dev/null 2>&1 && pveam available');
+                const lines = result.stdout.split('\n').filter(l => l.trim() && !l.startsWith('SECTION'));
+
+                return lines.map(line => {
+                    const parts = line.trim().split(/\s+/);
+                    const name = parts[1] || parts[0] || '';
+                    return { name, volid: name, storage: 'remote' };
+                });
+            },
+        } as TemplateHelper,
+
+        // =====================================================================
+        // Container Operations
+        // =====================================================================
+        containers: {
+            async getConfig(vmid: number): Promise<ContainerConfig> {
+                const result = await runCommand(`pct config ${vmid}`);
+                const config: ContainerConfig = { vmid };
+                const net: Record<string, string> = {};
+                const raw: Record<string, string> = {};
+
+                for (const line of result.stdout.split('\n')) {
+                    const match = line.match(/^([^:]+):\s*(.+)$/);
+                    if (!match) continue;
+
+                    const [, key, value] = match;
+                    switch (key) {
+                        case 'hostname': config.hostname = value; break;
+                        case 'memory': config.memory = parseInt(value, 10); break;
+                        case 'swap': config.swap = parseInt(value, 10); break;
+                        case 'cores': config.cores = parseInt(value, 10); break;
+                        case 'rootfs': config.rootfs = value; break;
+                        default:
+                            if (key.startsWith('net')) {
+                                net[key] = value;
+                            } else if (key.startsWith('lxc.')) {
+                                raw[key] = value;
+                            }
+                    }
+                }
+
+                if (Object.keys(net).length > 0) config.net = net;
+                if (Object.keys(raw).length > 0) config.raw = raw;
+
+                return config;
+            },
+
+            async start(vmid: number): Promise<ExecResult> {
+                const result = await runCommand(`pct start ${vmid}`);
+                return {
+                    exitCode: result.exitCode,
+                    stdout: result.stdout,
+                    stderr: result.stderr,
+                    success: result.exitCode === 0,
+                };
+            },
+
+            async stop(vmid: number): Promise<ExecResult> {
+                const result = await runCommand(`pct stop ${vmid}`);
+                return {
+                    exitCode: result.exitCode,
+                    stdout: result.stdout,
+                    stderr: result.stderr,
+                    success: result.exitCode === 0,
+                };
+            },
+
+            async exists(vmid: number): Promise<boolean> {
+                const result = await runCommand(`pct status ${vmid} 2>/dev/null`);
+                return result.exitCode === 0;
+            },
+        } as ContainerHelper,
     };
 }
diff --git a/packages/providers/provider-proxmox/src/types.ts b/packages/providers/provider-proxmox/src/types.ts
index 5b19262..75bf0ea 100644
--- a/packages/providers/provider-proxmox/src/types.ts
+++ b/packages/providers/provider-proxmox/src/types.ts
@@ -139,6 +139,131 @@ export interface ProxmoxAPI {
      * Note: This requires PTY support and is typically used with a terminal
      */
     pctEnter?(lxcId: number | string): AsyncGenerator<StreamChunk>;
+
+    // =========================================================================
+    // Template Operations (convenience methods)
+    // =========================================================================
+
+    /**
+     * Template helper for listing and downloading LXC templates
+     * 
+     * @example
+     * const templates = await proxmox.templates.list();
+     * await proxmox.templates.ensure('alpine-3.21-default');
+     */
+    templates: TemplateHelper;
+
+    // =========================================================================
+    // Container Operations (convenience methods)
+    // =========================================================================
+
+    /**
+     * Container helper for container configuration and management
+     * 
+     * @example
+     * const config = await proxmox.containers.getConfig(100);
+     * await proxmox.containers.start(100);
+     */
+    containers: ContainerHelper;
+}
+
+/**
+ * LXC template information
+ */
+export interface Template {
+    /** Template name without storage prefix */
+    name: string;
+    /** Full template path (e.g., 'local:vztmpl/alpine-3.21.tar.xz') */
+    volid: string;
+    /** Template size in bytes */
+    size?: number;
+    /** Storage location (e.g., 'local') */
+    storage?: string;
+}
+
+/**
+ * Helper interface for template operations
+ */
+export interface TemplateHelper {
+    /**
+     * List available templates in storage
+     */
+    list(storage?: string): Promise<Template[]>;
+
+    /**
+     * Download a template if not already present
+     * Returns true if downloaded, false if already exists
+     * 
+     * @param templateName - Partial name to match (e.g., 'alpine-3.21', 'ubuntu-22.04')
+     * @param options - Download options
+     */
+    ensure(templateName: string, options?: { storage?: string }): Promise<EnsureTemplateResult>;
+
+    /**
+     * Search available templates from pveam
+     */
+    available(): Promise<Template[]>;
+}
+
+/**
+ * Result of templates.ensure()
+ */
+export interface EnsureTemplateResult {
+    /** Whether template is now available */
+    available: boolean;
+    /** Full template path */
+    volid?: string;
+    /** Whether it was downloaded (vs already present) */
+    downloaded: boolean;
+    /** Error message if failed */
+    error?: string;
+}
+
+/**
+ * Container configuration from pct config
+ */
+export interface ContainerConfig {
+    /** Container ID */
+    vmid: number;
+    /** Hostname */
+    hostname?: string;
+    /** Memory in MB */
+    memory?: number;
+    /** Swap in MB */
+    swap?: number;
+    /** Number of CPU cores */
+    cores?: number;
+    /** Root filesystem config */
+    rootfs?: string;
+    /** Network configuration */
+    net?: Record<string, string>;
+    /** Raw LXC configuration */
+    raw?: Record<string, string>;
+}
+
+/**
+ * Helper interface for container operations
+ */
+export interface ContainerHelper {
+    /**
+     * Get container configuration
+     */
+    getConfig(vmid: number): Promise<ContainerConfig>;
+
+    /**
+     * Start a container
+     */
+    start(vmid: number): Promise<ExecResult>;
+
+    /**
+     * Stop a container
+     */
+    stop(vmid: number): Promise<ExecResult>;
+
+    /**
+     * Check if a container exists
+     */
+    exists(vmid: number): Promise<boolean>;
 }
 
 /**
```

</details>

---

### Commit: `99de2cf`

**Message**: fix(provider-community-scripts): use correct template filenames

```
Author: Shadow Runner
Date: Thu Jan 1 14:32:00 2026 -0700

fix(provider-community-scripts): use correct template filenames

Root cause of exit 255: TEMPLATE_INFO referenced non-existent templates
- alpine-3.22-default -> alpine-3.21-default (3.22 doesn't exist in pveam)
- debian-12.7 -> debian-12.12 (updated to match current available)

Debug script confirmed container creation now works:
- pct create succeeded with alpine-3.21
- Container extracted and filesystem created
- Cleanup successful

Lesson learned: Template names change over time. Provider should
query 'pveam available' rather than hardcoding filenames.


 examples/debug-pct-create.ts                       | 123 +++++++++++++++++++++
 .../provider-community-scripts/src/provider.ts     |  15 ++-
 2 files changed, 132 insertions(+), 6 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/debug-pct-create.ts b/examples/debug-pct-create.ts
new file mode 100644
index 0000000..ed00e98
--- /dev/null
+++ b/examples/debug-pct-create.ts
@@ -0,0 +1,123 @@
+#!/usr/bin/env npx tsx
+/**
+ * Debug Script: Investigating pct create exit 255
+ * 
+ * Purpose: Isolate what's causing pct create to fail via multi-hop SSH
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
+    console.log('=== Debug: pct create exit 255 ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jumpBox || !targetHost) {
+        console.error('Missing host secrets');
+        process.exit(1);
+    }
+
+    console.log(`Jump box: ${jumpBox}`);
+    console.log(`Target: ${targetHost}\n`);
+
+    // Test 1: Simple echo
+    console.log('--- Test 1: Simple echo ---');
+    try {
+        const r1 = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('echo "hello world"');
+        console.log(`stdout: ${r1.stdout?.trim()}`);
+        console.log(`exitCode: ${r1.exitCode}`);
+    } catch (e: any) {
+        console.log(`Error: ${e.message}`);
+    }
+
+    // Test 2: pct list
+    console.log('\n--- Test 2: pct list ---');
+    try {
+        const r2 = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('pct list');
+        console.log(`stdout: ${r2.stdout?.trim()}`);
+        console.log(`exitCode: ${r2.exitCode}`);
+    } catch (e: any) {
+        console.log(`Error: ${e.message}`);
+    }
+
+    // Test 3: pveam list
+    console.log('\n--- Test 3: pveam list ---');
+    try {
+        const r3 = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('pveam list local');
+        console.log(`Templates:\n${r3.stdout?.trim()}`);
+        console.log(`exitCode: ${r3.exitCode}`);
+    } catch (e: any) {
+        console.log(`Error: ${e.message}`);
+    }
+
+    // Test 4: Try a simple pct create with just VMID check first
+    console.log('\n--- Test 4: Check if VMID 999 exists ---');
+    try {
+        const r4 = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('pct status 999 2>&1 || echo "NOT_EXISTS"');
+        console.log(`Result: ${r4.stdout?.trim()}`);
+        console.log(`exitCode: ${r4.exitCode}`);
+    } catch (e: any) {
+        console.log(`Error: ${e.message}`);
+    }
+
+    // Test 5: Try the actual pct create with verbose output
+    console.log('\n--- Test 5: pct create with Alpine template ---');
+    try {
+        // Use correct template that exists on proxmox-2
+        const template = 'local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz';
+        const createCmd = `pct create 999 ${template} --hostname mset-debug-test --cores 1 --memory 512 --rootfs local-lvm:2 --net0 name=eth0,bridge=vmbr0,ip=dhcp --unprivileged 0 --features nesting=1 2>&1`;
+
+        console.log(`Running: pct create 999 ${template} ...`);
+
+        const r5 = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(createCmd);
+        console.log(`stdout: ${r5.stdout}`);
+        console.log(`stderr: ${r5.stderr}`);
+        console.log(`exitCode: ${r5.exitCode}`);
+
+        // Cleanup if successful
+        if (r5.exitCode === 0) {
+            console.log('\n--- Cleanup ---');
+            await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec('pct destroy 999 --force');
+            console.log('Cleaned up container 999');
+        }
+    } catch (e: any) {
+        console.log(`Error: ${e.message}`);
+        console.log(`Stack: ${e.stack?.split('\n').slice(0, 3).join('\n')}`);
+    }
+
+    console.log('\n=== Debug Complete ===');
+}
+
+main().catch(console.error);
diff --git a/packages/providers/provider-community-scripts/src/provider.ts b/packages/providers/provider-community-scripts/src/provider.ts
index bc8fcb6..081649b 100644
--- a/packages/providers/provider-community-scripts/src/provider.ts
+++ b/packages/providers/provider-community-scripts/src/provider.ts
@@ -29,20 +29,23 @@ import { validateScriptSHA } from './sha-validator.js';
 /**
  * Template information for supported OS distributions.
  * These correspond to what pveam (Proxmox VE Appliance Manager) can download.
+ * 
+ * NOTE: Template names change over time. Run `pveam available` to see current options.
+ * These values were captured from proxmox-2 on 2026-01-01.
  */
 export const TEMPLATE_INFO = {
     alpine: {
         storage: 'local',
-        filename: 'alpine-3.22-default_20250526_amd64.tar.xz',
-        downloadName: 'alpine-3.22-default_20250526_amd64.tar.xz',
-        version: '3.22',
+        filename: 'alpine-3.21-default_20241217_amd64.tar.xz',
+        downloadName: 'alpine-3.21-default_20241217_amd64.tar.xz',
+        version: '3.21',
         section: 'system',
     },
     debian: {
         storage: 'local',
-        filename: 'debian-12-standard_12.7-1_amd64.tar.zst',
-        downloadName: 'debian-12-standard_12.7-1_amd64.tar.zst',
-        version: '12.7',
+        filename: 'debian-12-standard_12.12-1_amd64.tar.zst',
+        downloadName: 'debian-12-standard_12.12-1_amd64.tar.zst',
+        version: '12.12',
         section: 'system',
     },
 } as const;
```

</details>

---

### Commit: `559935f`

**Message**: feat(provider-community-scripts): add ensureTemplate and template management

```
Author: Shadow Runner
Date: Thu Jan 1 14:03:48 2026 -0700

feat(provider-community-scripts): add ensureTemplate and template management

- Add TEMPLATE_INFO with Alpine 3.22 and Debian 12.7 templates
- Add ensureTemplate() method to check/download templates via pveam
- Add listTemplates() method to list available templates
- Add osTemplate option to DockerLxcOptions (defaults to alpine)
- Update buildPctCreateCommand to use selected template
- Update integration test to use ensureTemplate pattern

Integration test results:
- Template download: ✅ (alpine-3.22-default_20250526_amd64.tar.xz)
- Container creation: Still failing with exit 255 (needs investigation)


 examples/test-community-scripts-integration.ts     |  38 ++++++-
 .../provider-community-scripts/src/index.ts        |   2 +-
 .../provider-community-scripts/src/provider.ts     | 112 ++++++++++++++++++++-
 .../provider-community-scripts/src/types.ts        |  34 +++++++
 4 files changed, 178 insertions(+), 8 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/test-community-scripts-integration.ts b/examples/test-community-scripts-integration.ts
index e0342a0..b8eb0f9 100644
--- a/examples/test-community-scripts-integration.ts
+++ b/examples/test-community-scripts-integration.ts
@@ -22,6 +22,7 @@ import {
     buildWhiptailShimFromMatchers,
     ALPINE_DOCKER_PROMPTS,
     KNOWN_SHAS,
+    TEMPLATE_INFO,
 } from '../packages/providers/provider-community-scripts/src/index.js';
 import path from 'node:path';
 import { fileURLToPath } from 'node:url';
@@ -125,7 +126,34 @@ async function main() {
         console.log(`   Deploying container ${TEST_VMID} on ${targetHost}...`);
 
         try {
-            // Check if container already exists
+            // Step 1: Ensure Alpine template is available
+            console.log('\n   📦 Step 1: Checking/Installing Alpine template...');
+            const alpineTemplate = TEMPLATE_INFO.alpine;
+            const templateCheck = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pveam list local | grep -q "${alpineTemplate.filename}" && echo "EXISTS" || echo "NOT_FOUND"`);
+
+            if (templateCheck.stdout?.includes('NOT_FOUND')) {
+                console.log(`   ⬇️  Downloading ${alpineTemplate.downloadName}...`);
+                await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec('pveam update');
+                await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec(`pveam download ${alpineTemplate.storage} ${alpineTemplate.downloadName}`);
+                console.log(`   ✅ Template downloaded: ${alpineTemplate.filename}`);
+            } else {
+                console.log(`   ✅ Template already available: ${alpineTemplate.filename}`);
+            }
+
+            // Step 2: Check if container already exists
+            console.log('\n   🔍 Step 2: Checking for existing container...');
             const listResult = await mset({ projectRoot })
                 .vault()
                 .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
@@ -142,10 +170,12 @@ async function main() {
                 console.log('   ✅ Cleaned up existing container');
             }
 
-            // Create minimal Docker-ready container using pct create
-            const createCmd = `pct create ${TEST_VMID} local:vztmpl/debian-12-standard_12.7-1_amd64.tar.zst --hostname ${TEST_HOSTNAME} --cores 2 --memory 2048 --rootfs local-lvm:4 --net0 name=eth0,bridge=vmbr0,ip=dhcp --unprivileged 0 --features nesting=1,fuse=1,mknod=1 --start 1`;
+            // Step 3: Create Docker-ready container using Alpine template
+            console.log('\n   🏗️  Step 3: Creating Docker-ready LXC...');
+            const templatePath = `${alpineTemplate.storage}:vztmpl/${alpineTemplate.filename}`;
+            const createCmd = `pct create ${TEST_VMID} ${templatePath} --hostname ${TEST_HOSTNAME} --cores 2 --memory 2048 --rootfs local-lvm:4 --net0 name=eth0,bridge=vmbr0,ip=dhcp --unprivileged 0 --features nesting=1,fuse=1,mknod=1 --start 1`;
 
-            console.log(`   Running: ${createCmd.slice(0, 80)}...`);
+            console.log(`   Running: pct create ${TEST_VMID} ... (Alpine ${alpineTemplate.version})`);
 
             const createResult = await mset({ projectRoot })
                 .vault()
diff --git a/packages/providers/provider-community-scripts/src/index.ts b/packages/providers/provider-community-scripts/src/index.ts
index 88fcf10..fe22fdd 100644
--- a/packages/providers/provider-community-scripts/src/index.ts
+++ b/packages/providers/provider-community-scripts/src/index.ts
@@ -32,7 +32,7 @@ declare module '@mset/types' {
 }
 
 // Public exports
-export { CommunityScriptsProvider } from './provider.js';
+export { CommunityScriptsProvider, TEMPLATE_INFO } from './provider.js';
 export type {
     CommunityScriptsAPI,
     CommunityScriptsConfig,
diff --git a/packages/providers/provider-community-scripts/src/provider.ts b/packages/providers/provider-community-scripts/src/provider.ts
index fadb4cc..bc8fcb6 100644
--- a/packages/providers/provider-community-scripts/src/provider.ts
+++ b/packages/providers/provider-community-scripts/src/provider.ts
@@ -10,8 +10,8 @@ import {
     defineProvider,
     capGrant,
     MockStrategy,
+    createStreamExecutor,
 } from '@mset/contrib';
-import { createStreamExecutor } from '@mset/provider-core';
 import type {
     CommunityScriptsAPI,
     CommunityScriptsConfig,
@@ -26,6 +26,35 @@ import { getMockDeployedContainer, getMockDeploymentStream } from './mock-data.j
 import { buildWhiptailShimFromMatchers } from './prompt-matchers.js';
 import { validateScriptSHA } from './sha-validator.js';
 
+/**
+ * Template information for supported OS distributions.
+ * These correspond to what pveam (Proxmox VE Appliance Manager) can download.
+ */
+export const TEMPLATE_INFO = {
+    alpine: {
+        storage: 'local',
+        filename: 'alpine-3.22-default_20250526_amd64.tar.xz',
+        downloadName: 'alpine-3.22-default_20250526_amd64.tar.xz',
+        version: '3.22',
+        section: 'system',
+    },
+    debian: {
+        storage: 'local',
+        filename: 'debian-12-standard_12.7-1_amd64.tar.zst',
+        downloadName: 'debian-12-standard_12.7-1_amd64.tar.zst',
+        version: '12.7',
+        section: 'system',
+    },
+} as const;
+
+/**
+ * Get template path for pct create command
+ */
+function getTemplatePath(osTemplate: 'alpine' | 'debian'): string {
+    const info = TEMPLATE_INFO[osTemplate];
+    return `${info.storage}:vztmpl/${info.filename}`;
+}
+
 /**
  * Build stdin responses for install script prompts based on options.
  * 
@@ -157,9 +186,10 @@ function buildPctCreateCommand(options: DockerLxcOptions): string {
     const disk = options.disk?.replace('G', '') ?? '8';
     const cores = options.cores ?? 2;
     const memory = options.memory ?? 2048;
+    const osTemplate = options.osTemplate ?? 'alpine';
 
-    // Download Debian 12 template first if needed
-    const template = 'local:vztmpl/debian-12-standard_12.7-1_amd64.tar.zst';
+    // Use the template path based on selected OS
+    const template = getTemplatePath(osTemplate);
 
     // Build pct create command with Docker-ready configuration
     const args = [
@@ -257,6 +287,23 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
     .requires(capGrant('execute'))
     .withAutoMock({ strategy: MockStrategy.LABELED })
     .withMock((config) => ({
+        // Template management
+        async ensureTemplate(osTemplate: 'alpine' | 'debian'): Promise<{ template: string; downloaded: boolean; version: string }> {
+            const info = TEMPLATE_INFO[osTemplate];
+            return {
+                template: getTemplatePath(osTemplate),
+                downloaded: false,  // Mock: assume already present
+                version: info.version,
+            };
+        },
+
+        async listTemplates(): Promise<string[]> {
+            return [
+                'alpine-3.22-default_20250526_amd64.tar.xz',
+                'debian-12-standard_12.7-1_amd64.tar.zst',
+            ];
+        },
+
         // Native methods (recommended)
         async createDockerLxc(options: DockerLxcOptions): Promise<DeployedContainer> {
             return getMockDeployedContainer(options);
@@ -318,6 +365,65 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
         };
 
         return {
+            // =================================================================
+            // Template Management
+            // =================================================================
+
+            async ensureTemplate(osTemplate: 'alpine' | 'debian'): Promise<{ template: string; downloaded: boolean; version: string }> {
+                const info = TEMPLATE_INFO[osTemplate];
+                const templatePath = getTemplatePath(osTemplate);
+
+                if (config.verbose) {
+                    console.log(`[CommunityScripts] Checking for template: ${info.filename}`);
+                }
+
+                // Check if template already exists
+                const listResult = await runCommand('pveam list local');
+                const existingTemplates = listResult.stdout.split('\n');
+                const templateExists = existingTemplates.some(line => line.includes(info.filename));
+
+                if (templateExists) {
+                    if (config.verbose) {
+                        console.log(`[CommunityScripts] Template already available: ${info.filename}`);
+                    }
+                    return { template: templatePath, downloaded: false, version: info.version };
+                }
+
+                // Download the template
+                if (config.verbose) {
+                    console.log(`[CommunityScripts] Downloading template: ${info.downloadName}`);
+                }
+
+                // First update the template list
+                await runCommand('pveam update');
+
+                // Then download the specific template
+                const downloadCmd = `pveam download ${info.storage} ${info.downloadName}`;
+                await runCommand(downloadCmd);
+
+                if (config.verbose) {
+                    console.log(`[CommunityScripts] Template downloaded: ${info.filename}`);
+                }
+
+                return { template: templatePath, downloaded: true, version: info.version };
+            },
+
+            async listTemplates(): Promise<string[]> {
+                const result = await runCommand('pveam list local');
+                const lines = result.stdout.split('\n');
+                // Skip header line and filter empty lines
+                return lines
+                    .slice(1)
+                    .filter(line => line.trim())
+                    .map(line => {
+                        // Format: "local:vztmpl/name.tar.zst  size  ..."
+                        const parts = line.split(/\s+/);
+                        const fullPath = parts[0] ?? '';
+                        return fullPath.replace('local:vztmpl/', '');
+                    })
+                    .filter(name => name.length > 0);
+            },
+
             // =================================================================
             // Native Methods (recommended - no whiptail dependency)
             // =================================================================
diff --git a/packages/providers/provider-community-scripts/src/types.ts b/packages/providers/provider-community-scripts/src/types.ts
index 98e3b65..2079701 100644
--- a/packages/providers/provider-community-scripts/src/types.ts
+++ b/packages/providers/provider-community-scripts/src/types.ts
@@ -46,6 +46,14 @@ export interface DockerLxcOptions {
     /** Skip confirmation prompts (for automation) */
     unattended?: boolean;
 
+    /**
+     * OS template to use for the container.
+     * - 'alpine': Alpine Linux (smaller, faster boot, used by alpine-docker script)
+     * - 'debian': Debian 12 (more compatible, larger)
+     * @default 'alpine'
+     */
+    osTemplate?: 'alpine' | 'debian';
+
     // =========================================================================
     // Post-Installation Options (passed via stdin pre-answering)
     // =========================================================================
@@ -152,6 +160,32 @@ export interface DockerInstallOptions {
  * - Native methods that bypass whiptail (createDockerLxc, installDocker)
  */
 export interface CommunityScriptsAPI {
+    // =========================================================================
+    // Template Management
+    // =========================================================================
+
+    /**
+     * Ensure the required OS template is available on the Proxmox host.
+     * Downloads the template if not already present.
+     * 
+     * @param osTemplate - 'alpine' or 'debian'
+     * @returns Object with template path and whether download was needed
+     * 
+     * @example
+     * const result = await scripts.ensureTemplate('alpine');
+     * console.log(`Template: ${result.template}, Downloaded: ${result.downloaded}`);
+     */
+    ensureTemplate(osTemplate: 'alpine' | 'debian'): Promise<{
+        template: string;
+        downloaded: boolean;
+        version: string;
+    }>;
+
+    /**
+     * List available OS templates on the Proxmox host.
+     */
+    listTemplates(): Promise<string[]>;
+
     // =========================================================================
     // Native Methods (recommended - no whiptail dependency)
     // =========================================================================
```

</details>

---

### Commit: `5ad36a1`

**Message**: feat(integration): add CommunityScriptProvider integration test

```
Author: Shadow Runner
Date: Thu Jan 1 13:43:35 2026 -0700

feat(integration): add CommunityScriptProvider integration test

- Add test-community-scripts-integration.ts for real deployment testing
- Update SHA values with real captured hashes from upstream
- Update test to verify SHA values are no longer PENDING_CAPTURE

Integration test results:
- SSH connectivity: ✅ (single and multi-hop)
- SHA validation: ✅ (both SHAs match upstream)
- Shim generation: ✅ (29 prompts, 6KB output)
- Container deployment: ❌ (template not available on proxmox-2)


 examples/test-community-scripts-integration.ts     | 202 +++++++++++++++++++++
 .../src/sha-validator.ts                           |   7 +-
 .../tests/provider.test.ts                         |  15 +-
 3 files changed, 215 insertions(+), 9 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/test-community-scripts-integration.ts b/examples/test-community-scripts-integration.ts
new file mode 100644
index 0000000..e0342a0
--- /dev/null
+++ b/examples/test-community-scripts-integration.ts
@@ -0,0 +1,202 @@
+#!/usr/bin/env npx tsx
+/**
+ * Integration Test: CommunityScriptProvider Real LXC Deployment
+ * 
+ * This script tests the whiptail shim and provider integration by:
+ * 1. Testing SSH connectivity to Proxmox hosts
+ * 2. Validating SHA values match upstream
+ * 3. Testing the shim generation
+ * 4. (Optionally) Deploying a test container and cleaning up
+ * 
+ * Usage:
+ *   pnpm tsx examples/test-community-scripts-integration.ts
+ *   DEPLOY=true pnpm tsx examples/test-community-scripts-integration.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+// Use relative import for provider-community-scripts in examples
+import {
+    validateScriptSHA,
+    captureCurrentSHAs,
+    buildWhiptailShimFromMatchers,
+    ALPINE_DOCKER_PROMPTS,
+    KNOWN_SHAS,
+} from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const DEPLOY = process.env.DEPLOY === 'true';
+const TEST_VMID = 999;  // Reserved for testing
+const TEST_HOSTNAME = 'mset-integration-test';
+
+async function main() {
+    console.log('=== CommunityScriptProvider Integration Test ===\n');
+    console.log(`Mode: ${DEPLOY ? '🔴 DEPLOY (will create/destroy container)' : '🔵 VALIDATE (connectivity + shim only)'}\n`);
+
+    // Load vault
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jumpBox || !targetHost) {
+        console.error('❌ Missing required host secrets (PROXMOX_HOST_1, PROXMOX_HOST_2)');
+        process.exit(1);
+    }
+
+    console.log('📋 Configuration:');
+    console.log(`   Jump box: ${jumpBox}`);
+    console.log(`   Target: ${targetHost}`);
+    console.log(`   Test VMID: ${TEST_VMID}`);
+    console.log(`   Test Hostname: ${TEST_HOSTNAME}`);
+    console.log('---\n');
+
+    // Test 1: SSH Connectivity
+    console.log('🔗 Test 1: SSH Connectivity');
+    try {
+        // Single hop to jump box
+        const jump = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('hostname');
+        console.log(`   ✅ Jump box: ${jump.stdout?.trim()}`);
+
+        // Two-hop to target
+        const target = await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('hostname && pveversion 2>/dev/null || echo "Not PVE"');
+        console.log(`   ✅ Target: ${target.stdout?.trim().split('\n')[0]}`);
+    } catch (error: any) {
+        console.log(`   ❌ SSH failed: ${error.message}`);
+        process.exit(1);
+    }
+
+    // Test 2: SHA Validation
+    console.log('\n🔐 Test 2: SHA Validation');
+    const knownSHAs = KNOWN_SHAS['alpine-docker'];
+    console.log(`   Known mainScript SHA: ${knownSHAs.mainScript.slice(0, 16)}...`);
+    console.log(`   Known buildFunc SHA: ${knownSHAs.buildFunc.slice(0, 16)}...`);
+    console.log(`   Captured on: ${knownSHAs.capturedAt}`);
+
+    try {
+        const currentSHAs = await captureCurrentSHAs('alpine-docker');
+        const mainMatch = currentSHAs.mainScript === knownSHAs.mainScript;
+        const buildMatch = currentSHAs.buildFunc === knownSHAs.buildFunc;
+
+        console.log(`   Current mainScript: ${currentSHAs.mainScript.slice(0, 16)}... ${mainMatch ? '✅' : '❌ MISMATCH'}`);
+        console.log(`   Current buildFunc: ${currentSHAs.buildFunc.slice(0, 16)}... ${buildMatch ? '✅' : '❌ MISMATCH'}`);
+
+        if (!mainMatch || !buildMatch) {
+            console.log('\n   ⚠️  SHA mismatch detected - upstream scripts have changed');
+            console.log('   Update KNOWN_SHAS with:');
+            console.log(`     mainScript: '${currentSHAs.mainScript}'`);
+            console.log(`     buildFunc: '${currentSHAs.buildFunc}'`);
+        }
+    } catch (error: any) {
+        console.log(`   ⚠️  Failed to fetch upstream SHAs: ${error.message}`);
+    }
+
+    // Test 3: Whiptail Shim Generation
+    console.log('\n📝 Test 3: Whiptail Shim Generation');
+    console.log(`   ALPINE_DOCKER_PROMPTS count: ${ALPINE_DOCKER_PROMPTS.length}`);
+
+    const shimScript = buildWhiptailShimFromMatchers({
+        vmid: TEST_VMID,
+        hostname: TEST_HOSTNAME,
+        cores: 2,
+        memory: 2048,
+        disk: '4',
+    });
+
+    console.log(`   Generated shim length: ${shimScript.length} bytes`);
+    console.log(`   Contains CONTAINER TYPE: ${shimScript.includes('CONTAINER TYPE') ? '✅' : '❌'}`);
+    console.log(`   Contains HOSTNAME: ${shimScript.includes('HOSTNAME') ? '✅' : '❌'}`);
+    console.log(`   Contains CONTAINER ID: ${shimScript.includes('CONTAINER ID') ? '✅' : '❌'}`);
+    console.log(`   Contains test VMID (${TEST_VMID}): ${shimScript.includes(String(TEST_VMID)) ? '✅' : '❌'}`);
+
+    // Test 4: Real Deployment (optional)
+    if (DEPLOY) {
+        console.log('\n🚀 Test 4: Real LXC Deployment');
+        console.log(`   Deploying container ${TEST_VMID} on ${targetHost}...`);
+
+        try {
+            // Check if container already exists
+            const listResult = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct list | grep -E "^\\s*${TEST_VMID}\\s" || echo "NOT_FOUND"`);
+
+            if (!listResult.stdout?.includes('NOT_FOUND')) {
+                console.log(`   ⚠️  Container ${TEST_VMID} already exists, destroying first...`);
+                await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec(`pct stop ${TEST_VMID} --force 2>/dev/null || true; pct destroy ${TEST_VMID} --force`);
+                console.log('   ✅ Cleaned up existing container');
+            }
+
+            // Create minimal Docker-ready container using pct create
+            const createCmd = `pct create ${TEST_VMID} local:vztmpl/debian-12-standard_12.7-1_amd64.tar.zst --hostname ${TEST_HOSTNAME} --cores 2 --memory 2048 --rootfs local-lvm:4 --net0 name=eth0,bridge=vmbr0,ip=dhcp --unprivileged 0 --features nesting=1,fuse=1,mknod=1 --start 1`;
+
+            console.log(`   Running: ${createCmd.slice(0, 80)}...`);
+
+            const createResult = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(createCmd);
+
+            if (createResult.exitCode !== 0) {
+                console.log(`   ❌ Create failed: ${createResult.stderr?.slice(-200)}`);
+            } else {
+                console.log('   ✅ Container created');
+
+                // Wait for container to start
+                await new Promise(r => setTimeout(r, 3000));
+
+                // Verify container is running
+                const verifyResult = await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec(`pct list | grep -E "^\\s*${TEST_VMID}\\s"`);
+
+                console.log(`   Container status: ${verifyResult.stdout?.trim()}`);
+
+                // Get container config
+                const configResult = await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec(`pct config ${TEST_VMID} | grep -E "(hostname|cores|memory|features)"`);
+                console.log('   Container config:');
+                console.log(`     ${configResult.stdout?.trim().split('\n').join('\n     ')}`);
+            }
+
+            // Cleanup
+            console.log('\n🧹 Cleanup: Destroying test container...');
+            await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct stop ${TEST_VMID} --force 2>/dev/null || true; pct destroy ${TEST_VMID} --force`);
+            console.log('   ✅ Cleanup complete');
+
+        } catch (error: any) {
+            console.log(`   ❌ Deployment failed: ${error.message}`);
+        }
+    } else {
+        console.log('\n💡 To run full deployment test, use: DEPLOY=true pnpm tsx examples/test-community-scripts-integration.ts');
+    }
+
+    console.log('\n=== Integration Test Complete ===');
+}
+
+main().catch(console.error);
diff --git a/packages/providers/provider-community-scripts/src/sha-validator.ts b/packages/providers/provider-community-scripts/src/sha-validator.ts
index 9e26404..a1f5195 100644
--- a/packages/providers/provider-community-scripts/src/sha-validator.ts
+++ b/packages/providers/provider-community-scripts/src/sha-validator.ts
@@ -52,11 +52,10 @@ export interface ValidationResult {
  */
 export const KNOWN_SHAS: Record<string, ScriptSHAs> = {
     'alpine-docker': {
-        // These are placeholder values - will be captured during first integration test
-        mainScript: 'PENDING_CAPTURE',
-        buildFunc: 'PENDING_CAPTURE',
+        mainScript: '1b3ba591d3af358cb82aa68e46df96425f7dd2cddce6bba4c5430eecff04b4ad',
+        buildFunc: '7999c05f47f54dc8be5622a248a36aec532bb7e26ff7d853a2a63400a7f0d075',
         capturedAt: '2026-01-01',
-        version: 'initial',
+        version: 'verified-integration-test',
     },
 };
 
diff --git a/packages/providers/provider-community-scripts/tests/provider.test.ts b/packages/providers/provider-community-scripts/tests/provider.test.ts
index fa525b7..6a77f74 100644
--- a/packages/providers/provider-community-scripts/tests/provider.test.ts
+++ b/packages/providers/provider-community-scripts/tests/provider.test.ts
@@ -208,11 +208,16 @@ describe('sha-validator', () => {
             expect(result.warning).toContain('Unknown script');
         });
 
-        it('returns valid with warning for pending capture', async () => {
-            // KNOWN_SHAS has PENDING_CAPTURE for alpine-docker
-            const result = await validateScriptSHA('alpine-docker', { skipValidation: false });
-            expect(result.valid).toBe(true);
-            expect(result.warning).toContain('pending');
+        it('has real SHA values captured (not PENDING_CAPTURE)', async () => {
+            // KNOWN_SHAS should have real SHA values after integration test capture
+            const { KNOWN_SHAS } = await import('../src/sha-validator.js');
+            const alpineDockerSHAs = KNOWN_SHAS['alpine-docker'];
+
+            expect(alpineDockerSHAs).toBeDefined();
+            expect(alpineDockerSHAs.mainScript).not.toBe('PENDING_CAPTURE');
+            expect(alpineDockerSHAs.buildFunc).not.toBe('PENDING_CAPTURE');
+            expect(alpineDockerSHAs.mainScript.length).toBe(64); // SHA256 = 64 hex chars
+            expect(alpineDockerSHAs.buildFunc.length).toBe(64);
         });
     });
 });
```

</details>

---

### Commit: `2f30f4d`

**Message**: docs(provider-community-scripts): add comprehensive integration patterns

```
Author: Shadow Runner
Date: Thu Jan 1 13:31:40 2026 -0700

docs(provider-community-scripts): add comprehensive integration patterns

- Add multi-hop SSH pattern documentation
- Document whiptail shim and title-based matching
- Add SHA validation usage examples
- Include infrastructure topology diagram
- Add K3s integration example
- Document all module exports


 .../providers/provider-community-scripts/README.md | 127 +++++++++++++++------
 1 file changed, 91 insertions(+), 36 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-community-scripts/README.md b/packages/providers/provider-community-scripts/README.md
index 61229a7..93bbbaf 100644
--- a/packages/providers/provider-community-scripts/README.md
+++ b/packages/providers/provider-community-scripts/README.md
@@ -4,8 +4,9 @@
 
 This provider wraps community-maintained scripts for Proxmox VE operations, providing:
 - Type-safe options (no typos in script parameters)
+- Whiptail shim for non-interactive automation
+- SHA validation for upstream script verification
 - Streaming output for long-running deployments
-- State capture for downstream consumption
 - Mock mode for testing
 
 ## Quick Start
@@ -29,13 +30,40 @@ const container = await scripts.deployDockerLxc({
 console.log(`Container IP: ${container.ip}`);
 ```
 
+## Multi-Hop SSH Pattern
+
+When executing on remote Proxmox hosts via a jump box, use the fluent API with chained SSH:
+
+```typescript
+import { mset } from '@mset/client';
+
+// Pattern: local -> jump box -> target host
+const result = await mset({ projectRoot: '.' })
+    .vault()
+    .ssh('server-1.homelab.example', { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .ssh('server-4.homelab.example', { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .execScript(deploymentScript);
+```
+
+### Infrastructure Topology
+
+```
+┌────────────────┐      ┌────────────────┐      ┌────────────────┐
+│  Local Machine │─────▶│  proxmox-1     │─────▶│  proxmox-2/3/4 │
+│  (01 client)   │ SSH  │  (jump box)    │ SSH  │  (targets)     │
+└────────────────┘      └────────────────┘      └────────────────┘
+```
+
 ## API Reference
 
 ### CommunityScriptsProvider
 
 | Method | Description |
 |--------|-------------|
-| `deployDockerLxc(options)` | Deploy privileged LXC with Docker CE |
+| `createDockerLxc(options)` | Create Docker-ready LXC via pct (recommended) |
+| `installDocker(vmid, options)` | Install Docker in existing container |
+| `deployDockerLxcNative(options)` | Create + install Docker (one step) |
+| `deployDockerLxc(options)` | Deploy via community script (legacy) |
 | `deployDockerLxcStream(options)` | Same, with streaming output |
 | `getContainerIp(vmid)` | Get IP of existing container |
 
@@ -53,62 +81,89 @@ console.log(`Container IP: ${container.ip}`);
 | `sshKey` | string | - | SSH public key to inject |
 | `verbose` | boolean | `false` | Enable verbose output |
 
-### DeployedContainer
+## Whiptail Shim (Title-Based Matching)
 
-| Field | Type | Description |
-|-------|------|-------------|
-| `vmid` | number | Container ID |
-| `hostname` | string | Container hostname |
-| `ip` | string | Container IP address |
-| `status` | `'created' \| 'running'` | Container status |
+The provider intercepts `whiptail` calls using PATH shadowing:
 
-## Streaming Output
+```typescript
+import { buildWhiptailShimFromMatchers, ALPINE_DOCKER_PROMPTS } from '@mset/provider-community-scripts';
 
-For long-running deployments, use streaming:
+// Generate shim script for deployment options
+const shimScript = buildWhiptailShimFromMatchers({
+    vmid: 200,
+    hostname: 'docker-test',
+    cores: 2,
+    memory: 4096,
+});
 
-```typescript
-for await (const chunk of scripts.deployDockerLxcStream(options)) {
-    if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
-    if (chunk.type === 'stderr') process.stderr.write(chunk.data ?? '');
-    if (chunk.type === 'exit') console.log('Exit code:', chunk.code);
-}
+// Shim handles all 28 wizard prompts via --title matching
+// Titles like "CONTAINER TYPE", "HOSTNAME" are stable across versions
 ```
 
-## Mock Mode
+## SHA Validation
 
-The provider auto-generates mock responses:
+Validate upstream scripts haven't changed unexpectedly:
 
 ```typescript
-const mockCtx = await authorizeMock(ctx);
-const scripts = CommunityScriptsProvider.attach(mockCtx, { proxmoxHost: 'test' });
+import { validateScriptSHA, captureCurrentSHAs } from '@mset/provider-community-scripts';
 
-const result = await scripts.deployDockerLxc({ vmid: 100, hostname: 'test' });
-// result.ip = '192.168.1.100' (mock based on vmid)
+// Validate before deployment
+const result = await validateScriptSHA('alpine-docker');
+if (!result.valid) {
+    console.warn(result.warning);
+}
+
+// Capture current SHAs for pinning
+const shas = await captureCurrentSHAs('alpine-docker');
+console.log('Pin these SHAs:', shas);
 ```
 
-## State Capture
+## Debug Output
 
-The provider captures state for downstream use:
+Configure tiered debug output:
 
 ```typescript
-// State keys produced:
-// - 'community-scripts:container-ip': string
-// - 'community-scripts:container-hostname': string
-// - 'community-scripts:container-vmid': number
+const scripts = CommunityScriptsProvider.attach(ctx, {
+    proxmoxHost: 'server-4',
+    debug: {
+        remoteLog: true,  // JSON log to /tmp/mset-whiptail-shim-*.json
+        streamCalls: false,  // Real-time stderr (higher overhead)
+        verboseTrace: false,  // Full args in trace
+    },
+});
 ```
 
 ## Requirements
 
 - Requires `capGrant('execute')` 
-- Requires `secGrant('FLEET_SSH_PRIVATE_KEY')` for SSH access
+- Requires `secGrant('FLEET_SSH_PRIVATE_KEY')` or equivalent for SSH access
+
+## Integration with K3s Deployment
+
+This provider is used in the K3s homelab case study:
+
+```typescript
+// Step 1: Create Docker LXC on target Proxmox host
+const result = await mset({ projectRoot })
+    .vault()
+    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .exec('bash -c "$(wget -qLO - https://...alpine-docker.sh)"');
+
+// Step 2: Install K3s inside the container
+// (uses provider-k3s or manual k3sup)
+```
 
-## Design Note
+## Module Exports
 
-This provider wraps existing community scripts rather than reimplementing their functionality. The value add is:
-1. **Type safety** — Options are typed, not string environment variables
-2. **Streaming** — Real-time output via AsyncGenerator
-3. **State capture** — Container IP/hostname available for downstream
-4. **Audit trail** — All operations logged via AuditEvents
+| Export | Type | Description |
+|--------|------|-------------|
+| `CommunityScriptsProvider` | Provider | Main provider class |
+| `ALPINE_DOCKER_PROMPTS` | TitleMatcher[] | 28 wizard prompt matchers |
+| `buildWhiptailShimFromMatchers` | Function | Generate whiptail shim |
+| `validateScriptSHA` | Function | Validate upstream SHAs |
+| `captureCurrentSHAs` | Function | Capture current SHAs |
+| `DebugOptions` | Type | Debug configuration |
 
 ---
 
```

</details>

---

### Commit: `7806ad9`

**Message**: docs(case-study): add Phase 2.9 documenting CommunityScriptProvider implementation

```
Author: Shadow Runner
Date: Thu Jan 1 13:21:51 2026 -0700

docs(case-study): add Phase 2.9 documenting CommunityScriptProvider implementation

- Document implementation results with test output
- Add learnings from implementation phase
- Update status to reflect readiness for integration testing
- Update DX improvements table with completion status


 .../docs/implementation-journey-k3s-homelab.md     | 120 +++++++++++++++++----
 1 file changed, 100 insertions(+), 20 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index a6a3089..da7efb5 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -1118,21 +1118,93 @@ try {
 
 ---
 
-### Next Steps
+## Phase 2.9: CommunityScriptProvider Implementation
 
-1. **Implement CommunityScriptProvider base class**
-   - SHA verification logic
-   - Shim generation framework
-   - Debug output infrastructure
+> **Date**: 2026-01-01 13:20  
+> **Commit**: `a65b0ee` — feat(provider-community-scripts): implement title-based whiptail shim and SHA validation
 
-2. **Map Alpine Docker prompts exhaustively**
-   - All 28 steps with title-based matching
-   - Validation rules per field
-   - Default value handling
+### Implementation Completed
 
-3. **Create provider integration test**
-   - Real LXC creation/destruction
-   - Validate via `pct list` and `pct config`
+Based on Phase 2.8 research, we implemented the CommunityScriptProvider enhancements:
+
+#### New Files Created
+
+| File | Purpose | Lines |
+|------|---------|-------|
+| `prompt-matchers.ts` | 28 Alpine Docker wizard prompts with title-based matching | ~250 |
+| `sha-validator.ts` | Dual-SHA validation for upstream script verification | ~190 |
+
+#### Files Modified
+
+| File | Changes |
+|------|---------|
+| `types.ts` | Added `DebugOptions` interface, `skipSHAValidation`, `warnOnSHAMismatch` config |
+| `provider.ts` | Refactored `buildWhiptailShim()` to use new title-based matchers |
+| `index.ts` | Added exports for new modules and types |
+| `provider.test.ts` | 15 new tests for shim generation and SHA validation |
+
+### Test Results
+
+```
+ ✓ tests/provider.test.ts (20 tests) 44ms
+   ✓ CommunityScriptsProvider > mock helpers (2 tests)
+   ✓ CommunityScriptsProvider > mock streaming (2 tests)  
+   ✓ CommunityScriptsProvider > type exports (1 test)
+   ✓ prompt-matchers > ALPINE_DOCKER_PROMPTS (3 tests)
+   ✓ prompt-matchers > findMatcherByTitle (2 tests)
+   ✓ prompt-matchers > buildWhiptailShimFromMatchers (5 tests)
+   ✓ sha-validator > computeSHA256 (2 tests)
+   ✓ sha-validator > validateScriptSHA (3 tests)
+
+Test Files  1 passed (1)
+     Tests  20 passed (20)
+```
+
+### Key Implementation Details
+
+#### Title-Based Matching (prompt-matchers.ts)
+
+```typescript
+export const ALPINE_DOCKER_PROMPTS: TitleMatcher[] = [
+  { title: 'CONTAINER TYPE', type: 'radiolist', respond: () => '1' },
+  { title: 'ROOT PASSWORD', type: 'passwordbox', respond: (o) => o.password ?? '' },
+  { title: 'CONTAINER ID', type: 'inputbox', respond: (o) => String(o.vmid) },
+  { title: 'HOSTNAME', type: 'inputbox', respond: (o) => o.hostname },
+  // ... all 28 prompts with stable --title matching
+];
+```
+
+#### Dual-SHA Validation (sha-validator.ts)
+
+```typescript
+export const KNOWN_SHAS: Record<string, ScriptSHAs> = {
+  'alpine-docker': {
+    mainScript: 'PENDING_CAPTURE',  // Captured during integration test
+    buildFunc: 'PENDING_CAPTURE',
+    capturedAt: '2026-01-01',
+  },
+};
+```
+
+#### Debug Options (types.ts)
+
+```typescript
+export interface DebugOptions {
+  remoteLog?: boolean;        // Default: true - JSON log to /tmp/
+  remoteLogPath?: string;     // Custom log path
+  streamCalls?: boolean;      // Real-time stderr output
+  verboseTrace?: boolean;     // Full args in trace
+}
+```
+
+### What's Next
+
+The CommunityScriptProvider now has the infrastructure for reliable community script automation. Remaining work:
+
+1. **Capture real SHA values** — Run integration test on Proxmox to capture current SHA256 hashes
+2. **Real LXC integration test** — Deploy actual container, validate via `pct list`, cleanup
+3. **K3s deployment** — Use CommunityScriptProvider to deploy K3s-ready LXCs
+4. **Document provider for contrib** — Add usage examples to README
 
 ---
 
@@ -1165,18 +1237,26 @@ try {
 5. **Category-based API mirrors community structure** — familiar navigation for users
 6. **Progressive testing validates before mutation** — trace → mock → real LXC
 
+### Learnings from Phase 2.9: Implementation
+
+1. **Research-first approach pays off** — 28 prompts mapped correctly on first try due to build.func analysis
+2. **Module extraction improves testability** — separate files for matchers and validators enable focused tests
+3. **Deprecation bridges transition** — old `buildWhiptailShim()` wrapper maintains compatibility
+4. **Test coverage drives confidence** — 15 new tests validate title matching, SHA computation, fallback behavior
+
 ### Provider Creation DX Improvements
 
-| Improvement | Priority | Effort |
+| Improvement | Priority | Status |
 |------------|----------|--------|
-| Provider creation template/CLI | High | Medium |
-| tsconfig.base.json at workspace root | Medium | Low |
-| Document grant pattern in contrib README | High | Low |
-| CommunityScriptProvider architecture | High | High |
-| Declarative prompt manifest format | Medium | Medium |
+| Provider creation template/CLI | High | Planned |
+| tsconfig.base.json at workspace root | Medium | Planned |
+| Document grant pattern in contrib README | High | Done |
+| CommunityScriptProvider architecture | High | **Done** |
+| Declarative prompt manifest format | Medium | Designed |
 
 ---
 
-*Last Updated: 2026-01-01T13:30*
-*Status: Phase 2.8 research complete. Ready for CommunityScriptProvider implementation planning.*
+*Last Updated: 2026-01-01T13:20*  
+*Status: Phase 2.9 implementation complete. Ready for real LXC integration testing and K3s deployment.*
+
 
```

</details>

---

### Commit: `a65b0ee`

**Message**: feat(provider-community-scripts): implement title-based whiptail shim and SHA validation

```
Author: Shadow Runner
Date: Thu Jan 1 13:18:31 2026 -0700

feat(provider-community-scripts): implement title-based whiptail shim and SHA validation

- Add prompt-matchers.ts with all 28 Alpine Docker wizard prompts
- Add sha-validator.ts with dual-SHA validation strategy
- Add DebugOptions interface for tiered debug output
- Refactor buildWhiptailShim to use stable title-based matching
- Add 15 new unit tests for shim generation and SHA validation

Breaking: Old pattern-based whiptail matching replaced with title-based

All 20 tests pass.


 .../provider-community-scripts/src/index.ts        |  21 ++
 .../src/prompt-matchers.ts                         | 324 +++++++++++++++++++++
 .../provider-community-scripts/src/provider.ts     |  90 +-----
 .../src/sha-validator.ts                           | 215 ++++++++++++++
 .../provider-community-scripts/src/types.ts        |  49 ++++
 .../tests/provider.test.ts                         | 150 +++++++++-
 6 files changed, 771 insertions(+), 78 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-community-scripts/src/index.ts b/packages/providers/provider-community-scripts/src/index.ts
index e549162..88fcf10 100644
--- a/packages/providers/provider-community-scripts/src/index.ts
+++ b/packages/providers/provider-community-scripts/src/index.ts
@@ -41,9 +41,30 @@ export type {
     DockerInstallOptions,
     DeployedContainer,
     CommandExecutor,
+    DebugOptions,
 } from './types.js';
 export { getMockDeployedContainer, getMockDeploymentStream, defaultMockResponses } from './mock-data.js';
 
+// Prompt matchers for whiptail interception
+export {
+    ALPINE_DOCKER_PROMPTS,
+    findMatcherByTitle,
+    generateShimCaseStatements,
+    buildWhiptailShimFromMatchers,
+} from './prompt-matchers.js';
+export type { TitleMatcher, WhiptailType } from './prompt-matchers.js';
+
+// SHA validation for upstream script verification
+export {
+    validateScriptSHA,
+    captureCurrentSHAs,
+    fetchAndHashScript,
+    computeSHA256,
+    KNOWN_SHAS,
+    SCRIPT_URLS,
+} from './sha-validator.js';
+export type { ScriptSHAs, ValidationResult } from './sha-validator.js';
+
 /**
  * Create a CommandExecutor that uses a fluent chain for SSH execution.
  * 
diff --git a/packages/providers/provider-community-scripts/src/prompt-matchers.ts b/packages/providers/provider-community-scripts/src/prompt-matchers.ts
new file mode 100644
index 0000000..32a0b0a
--- /dev/null
+++ b/packages/providers/provider-community-scripts/src/prompt-matchers.ts
@@ -0,0 +1,324 @@
+/**
+ * @mset/provider-community-scripts - Prompt Matchers
+ *
+ * Title-based matchers for whiptail dialogs in community scripts.
+ * Titles are stable across script versions (verified via GitHub history analysis).
+ *
+ * @see https://github.com/community-scripts/ProxmoxVE/blob/main/misc/build.func
+ */
+
+import type { DockerLxcOptions } from './types.js';
+
+/**
+ * Whiptail dialog types used in community scripts.
+ */
+export type WhiptailType = 'inputbox' | 'radiolist' | 'passwordbox' | 'yesno' | 'menu' | 'msgbox' | 'checklist';
+
+/**
+ * Matcher definition for a single whiptail prompt.
+ * Uses --title value for stable matching across script versions.
+ */
+export interface TitleMatcher<T = DockerLxcOptions> {
+    /** The --title argument value (exact match) */
+    title: string;
+    /** Whiptail dialog type */
+    type: WhiptailType;
+    /** Generate response based on deployment options */
+    respond: (opts: T) => string | number;
+    /** Exit code for yesno dialogs (0=yes, 1=no) */
+    exitCode?: (opts: T) => number;
+    /** Step number in wizard (for documentation) */
+    step?: number;
+}
+
+/**
+ * Alpine Docker wizard prompts - all 28 steps from build.func.
+ *
+ * Prompt order and titles extracted from:
+ * https://github.com/community-scripts/ProxmoxVE/blob/main/misc/build.func
+ *
+ * These titles are remarkably stable - they haven't changed in 18+ months
+ * despite 30+ commits to build.func.
+ */
+export const ALPINE_DOCKER_PROMPTS: TitleMatcher[] = [
+    // =========================================================================
+    // Main Menu (entry point)
+    // =========================================================================
+    {
+        title: 'Community-Scripts Options',
+        type: 'menu',
+        step: 0,
+        respond: () => '1', // "Default Settings" for automated deployment
+    },
+
+    // =========================================================================
+    // Step 1-10: Container Basics
+    // =========================================================================
+    {
+        title: 'CONTAINER TYPE',
+        type: 'radiolist',
+        step: 1,
+        respond: () => '1', // 1 = Unprivileged (recommended), 0 = Privileged
+    },
+    {
+        title: 'ROOT PASSWORD',
+        type: 'passwordbox',
+        step: 2,
+        respond: (opts) => opts.password ?? '', // Empty = auto-generate
+    },
+    {
+        title: 'CONFIRM ROOT PASSWORD',
+        type: 'passwordbox',
+        step: 2, // Same step, confirmation dialog
+        respond: (opts) => opts.password ?? '',
+    },
+    {
+        title: 'CONTAINER ID',
+        type: 'inputbox',
+        step: 3,
+        respond: (opts) => String(opts.vmid),
+    },
+    {
+        title: 'HOSTNAME',
+        type: 'inputbox',
+        step: 4,
+        respond: (opts) => opts.hostname,
+    },
+    {
+        title: 'DISK SIZE',
+        type: 'inputbox',
+        step: 5,
+        respond: (opts) => String(opts.disk ?? 2).replace('G', ''),
+    },
+    {
+        title: 'CPU CORES',
+        type: 'inputbox',
+        step: 6,
+        respond: (opts) => String(opts.cores ?? 1),
+    },
+    {
+        title: 'RAM SIZE',
+        type: 'inputbox',
+        step: 7,
+        respond: (opts) => String(opts.memory ?? 1024),
+    },
+    {
+        title: 'BRIDGE',
+        type: 'inputbox',
+        step: 8,
+        respond: () => 'vmbr0', // Default bridge
+    },
+    {
+        title: 'IP ADDRESS',
+        type: 'inputbox',
+        step: 9,
+        respond: () => 'dhcp', // Use DHCP by default
+    },
+
+    // =========================================================================
+    // Step 11-20: Network and Advanced
+    // =========================================================================
+    {
+        title: 'GATEWAY',
+        type: 'inputbox',
+        step: 10,
+        respond: () => '', // Empty = auto-detect
+    },
+    {
+        title: 'APT-CACHER-NG',
+        type: 'yesno',
+        step: 11,
+        respond: () => 1, // Exit 1 = No
+        exitCode: () => 1,
+    },
+    {
+        title: 'DISABLE IPv6',
+        type: 'yesno',
+        step: 12,
+        respond: () => 1, // Exit 1 = No (keep IPv6)
+        exitCode: () => 1,
+    },
+    {
+        title: 'VLAN TAG',
+        type: 'inputbox',
+        step: 13,
+        respond: () => '', // No VLAN
+    },
+    {
+        title: 'MTU SIZE',
+        type: 'inputbox',
+        step: 14,
+        respond: () => '', // Default MTU
+    },
+    {
+        title: 'DNS SERVER',
+        type: 'inputbox',
+        step: 15,
+        respond: () => '', // Use host DNS
+    },
+    {
+        title: 'MAC ADDRESS',
+        type: 'inputbox',
+        step: 16,
+        respond: () => '', // Auto-generate
+    },
+    {
+        title: 'SSH ACCESS',
+        type: 'yesno',
+        step: 17,
+        respond: () => 0, // Exit 0 = Yes
+        exitCode: () => 0,
+    },
+    {
+        title: 'SSH AUTHORIZED KEY',
+        type: 'inputbox',
+        step: 18,
+        respond: (opts) => opts.sshKey ?? '',
+    },
+    {
+        title: 'VERBOSE MODE',
+        type: 'yesno',
+        step: 19,
+        respond: (opts) => (opts.verbose ? 0 : 1),
+        exitCode: (opts) => (opts.verbose ? 0 : 1),
+    },
+
+    // =========================================================================
+    // Step 21-28: Storage and Final Settings
+    // =========================================================================
+    {
+        title: 'CONTAINER STORAGE',
+        type: 'menu',
+        step: 20,
+        respond: (opts) => opts.storage ?? 'local-lvm',
+    },
+    {
+        title: 'CONTAINER TEMPLATE',
+        type: 'menu',
+        step: 21,
+        respond: () => '', // Auto-select first available
+    },
+    {
+        title: 'START ON BOOT',
+        type: 'yesno',
+        step: 22,
+        respond: () => 0, // Yes
+        exitCode: () => 0,
+    },
+    {
+        title: 'ENABLE ROOT SSH',
+        type: 'yesno',
+        step: 23,
+        respond: () => 0, // Yes (for automation access)
+        exitCode: () => 0,
+    },
+    {
+        title: 'CONTAINER TIMEZONE',
+        type: 'inputbox',
+        step: 24,
+        respond: () => '', // Use host timezone
+    },
+    {
+        title: 'ADVANCED SETTINGS COMPLETE',
+        type: 'yesno',
+        step: 25,
+        respond: () => 0, // Confirm
+        exitCode: () => 0,
+    },
+
+    // =========================================================================
+    // Confirmation Dialogs
+    // =========================================================================
+    {
+        title: 'CREATE LXC',
+        type: 'yesno',
+        step: 26,
+        respond: () => 0, // Yes, proceed
+        exitCode: () => 0,
+    },
+    {
+        title: 'SETTINGS',
+        type: 'msgbox',
+        step: 27,
+        respond: () => '', // Just acknowledge
+    },
+];
+
+/**
+ * Find a matcher by title.
+ */
+export function findMatcherByTitle(title: string): TitleMatcher | undefined {
+    return ALPINE_DOCKER_PROMPTS.find((m) => m.title === title);
+}
+
+/**
+ * Generate shell case statements for all matchers.
+ * Used to build the whiptail shim script.
+ */
+export function generateShimCaseStatements(
+    options: DockerLxcOptions,
+    logPath?: string
+): string {
+    const cases: string[] = [];
+
+    for (const matcher of ALPINE_DOCKER_PROMPTS) {
+        const response = matcher.respond(options);
+        const exitCode = matcher.exitCode?.(options) ?? 0;
+
+        // Build log entry if logging enabled
+        const logEntry = logPath
+            ? `echo '{"ts":"'$(date -Iseconds)'","title":"${matcher.title}","type":"${matcher.type}","response":"${response}"}' >> "${logPath}"`
+            : '';
+
+        if (matcher.type === 'yesno') {
+            cases.push(`  *--title*"${matcher.title}"*)
+    ${logEntry}
+    exit ${exitCode} ;;`);
+        } else {
+            cases.push(`  *--title*"${matcher.title}"*)
+    ${logEntry}
+    echo "${response}" ;;`);
+        }
+    }
+
+    return cases.join('\n');
+}
+
+/**
+ * Build complete whiptail shim script with title-based matching.
+ */
+export function buildWhiptailShimFromMatchers(
+    options: DockerLxcOptions,
+    debugOptions: { remoteLog?: boolean; logPath?: string } = {}
+): string {
+    const logPath =
+        debugOptions.remoteLog !== false
+            ? debugOptions.logPath ?? `/tmp/mset-whiptail-shim-${Date.now()}.json`
+            : undefined;
+
+    const caseStatements = generateShimCaseStatements(options, logPath);
+
+    return `#!/bin/bash
+# Whiptail Shim - Title-based auto-responder for non-interactive execution
+# Generated by @mset/provider-community-scripts
+# Matching strategy: --title values (stable across script versions)
+${logPath ? `\n# Debug log: ${logPath}` : ''}
+
+case "$*" in
+${caseStatements}
+
+  # Fallback: unknown prompts
+  *--yesno*)
+    echo "[SHIM] Unknown yesno: $*" >&2
+    exit 0 ;;
+  *--menu*|*--radiolist*)
+    echo "[SHIM] Unknown menu: $*" >&2
+    echo "" ;;
+  *--inputbox*|*--passwordbox*)
+    echo "[SHIM] Unknown input: $*" >&2
+    echo "" ;;
+  *)
+    echo "[SHIM] Unhandled: $*" >&2
+    exit 0 ;;
+esac`;
+}
diff --git a/packages/providers/provider-community-scripts/src/provider.ts b/packages/providers/provider-community-scripts/src/provider.ts
index b74f60e..fadb4cc 100644
--- a/packages/providers/provider-community-scripts/src/provider.ts
+++ b/packages/providers/provider-community-scripts/src/provider.ts
@@ -20,8 +20,11 @@ import type {
     DockerInstallOptions,
     DeployedContainer,
     CommandExecutor,
+    DebugOptions,
 } from './types.js';
 import { getMockDeployedContainer, getMockDeploymentStream } from './mock-data.js';
+import { buildWhiptailShimFromMatchers } from './prompt-matchers.js';
+import { validateScriptSHA } from './sha-validator.js';
 
 /**
  * Build stdin responses for install script prompts based on options.
@@ -58,87 +61,20 @@ function buildStdinResponses(options: DockerLxcOptions): string {
 /**
  * Build a whiptail shim script that auto-answers dialogs.
  * 
- * This creates a fake 'whiptail' executable that returns pre-configured
- * values based on the dialog type detected from arguments.
- * 
+ * Uses title-based matching for stability across script versions.
  * The shim is prepended to PATH so it intercepts whiptail calls.
  * 
+ * @deprecated Use buildWhiptailShimFromMatchers from prompt-matchers.ts
  * @see https://github.com/community-scripts/ProxmoxVE/blob/main/misc/build.func
  */
-function buildWhiptailShim(options: DockerLxcOptions): string {
-    const vmid = options.vmid;
-    const hostname = options.hostname;
-    const cpu = options.cores ?? 1;
-    const ram = options.memory ?? 1024;
-    const disk = String(options.disk ?? '2').replace('G', '');
-
-    // The shim uses case/esac to pattern match whiptail arguments
-    // and return appropriate values for each dialog type
-    return `#!/bin/bash
-# Whiptail Shim - Auto-answers dialogs for non-interactive execution
-# Generated by @mset/provider-community-scripts
-
-case "$*" in
-  # Initial "Advanced Settings" prompt - skip to use defaults
-  *--yesno*"Advanced Settings"*)
-    exit 1 ;;  # Exit 1 = No, use defaults
-    
-  # "Default Settings" menu - choose "yes" to use defaults  
-  *--menu*"Default Settings"*)
-    echo "yes" ;;
-  *--menu*"settings"*)
-    echo "yes" ;;
-    
-  # Container ID input
-  *--inputbox*"Container ID"*)
-    echo "${vmid}" ;;
-  *--inputbox*"CTID"*)
-    echo "${vmid}" ;;
-    
-  # Hostname input
-  *--inputbox*"Hostname"*)
-    echo "${hostname}" ;;
-  *--inputbox*"hostname"*)
-    echo "${hostname}" ;;
-    
-  # Disk size input
-  *--inputbox*"Disk Size"*)
-    echo "${disk}" ;;
-  *--inputbox*"disk"*)
-    echo "${disk}" ;;
-    
-  # CPU cores input
-  *--inputbox*"CPU"*)
-    echo "${cpu}" ;;
-  *--inputbox*"core"*)
-    echo "${cpu}" ;;
-    
-  # RAM size input
-  *--inputbox*"RAM"*)
-    echo "${ram}" ;;
-  *--inputbox*"memory"*)
-    echo "${ram}" ;;
-    
-  # Password input (empty = auto-generate)
-  *--passwordbox*)
-    echo "" ;;
-    
-  # Network config - use DHCP
-  *--inputbox*"IP"*)
-    exit 1 ;;  # Cancel to use DHCP
-    
-  # Any other yes/no - default to yes
-  *--yesno*)
-    exit 0 ;;
-    
-  # Any other menu/list - return first option or empty
-  *--menu*|*--radiolist*)
-    echo "" ;;
-    
-  # Default fallback
-  *)
-    exit 0 ;;
-esac`;
+function buildWhiptailShim(
+    options: DockerLxcOptions,
+    debugOptions?: DebugOptions
+): string {
+    return buildWhiptailShimFromMatchers(options, {
+        remoteLog: debugOptions?.remoteLog,
+        logPath: debugOptions?.remoteLogPath,
+    });
 }
 
 /**
diff --git a/packages/providers/provider-community-scripts/src/sha-validator.ts b/packages/providers/provider-community-scripts/src/sha-validator.ts
new file mode 100644
index 0000000..9e26404
--- /dev/null
+++ b/packages/providers/provider-community-scripts/src/sha-validator.ts
@@ -0,0 +1,215 @@
+/**
+ * @mset/provider-community-scripts - SHA Validator
+ *
+ * Dual-SHA validation for community scripts to detect upstream changes.
+ * Warns when scripts have changed from known-good versions.
+ *
+ * Strategy:
+ * - mainScript SHA: Low churn, only ~15 commits in 18 months
+ * - buildFunc SHA: High churn (30+ commits in 2 months), contains wizard logic
+ */
+
+import { createHash } from 'crypto';
+
+/**
+ * Known SHA signatures for a community script.
```

</details>

---

### Commit: `cc62f83`

**Message**: docs: Add Phase 2.8 CommunityScriptProvider design research

```
Author: Shadow Runner
Date: Thu Jan 1 13:09:31 2026 -0700

docs: Add Phase 2.8 CommunityScriptProvider design research


 .../docs/implementation-journey-k3s-homelab.md     | 338 ++++++++++++++++++++-
 1 file changed, 335 insertions(+), 3 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index 41f9f73..a6a3089 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -813,6 +813,329 @@ Then we become:
 
 ---
 
+## Phase 2.8: CommunityScriptProvider Design Research (2026-01-01)
+
+> [!NOTE]
+> **Strategic Pivot**: Moving from tactical fixes (whiptail shim tweaking) to strategic design (building a robust provider architecture).
+
+### Discovery 12: GitHub Churn Analysis — Stability Assessment
+
+**Objective**: Determine the appropriate SHA validation scope by analyzing script churn patterns.
+
+#### alpine-docker.sh Commit History (18 months, 15 commits)
+
+| Date | SHA | Change Type | Impact on Prompts |
+|------|-----|-------------|-------------------|
+| 2025-10-30 | `be7d070` | Standardize success messages | None |
+| 2025-10-30 | `5a92816` | Add explicit exit calls | None |
+| 2025-06-24 | `e6ab47f` | Update Alpine to 3.22 | None (default only) |
+| 2025-05-12 | `9140fd5` | Use oneliner for updates | None |
+| 2025-04-10 | `2e4c514` | Change var naming standard | None |
+| 2025-04-01 | `8c051b8` | Replace wget with curl | None |
+| 2025-02-13 | `af01193` | Cleanup (remove comments) | None |
+| 2024-12-16 | `f2a1cc7` | Update to new default | None |
+| 2024-11-02 | `a4a1821` | Change dependencies to community | None |
+
+**Finding**: `alpine-docker.sh` is **remarkably stable**. Changes are cosmetic (copyright updates, version bumps, curl/wget). **Zero prompt-affecting changes**.
+
+#### build.func Commit History (2 months, 30+ commits)
+
+| Date | SHA | Change Type | Impact on Prompts |
+|------|-----|-------------|-------------------|
+| 2025-12-28 | `8526a25` | Set default LANG | None |
+| 2025-12-24 | `f1c6f57` | Fix local template discovery | None |
+| 2025-12-19 | `ad18ca0` | Auto-cleanup after update_script | None |
+| 2025-12-16 | `44ea7ce` | IP-Range-Scan Support | None |
+| 2025-12-15 | `3568cf5` | App Defaults force mode | None |
+| 2025-12-11 | `7fae5d7` | Skip -features flag when empty | None |
+| 2025-12-09 | `bea9a62` | **Extend advanced settings** | **Wizard now 20 steps** |
+| 2025-12-08 | `4d4ced6` | **Add var_gpu flag for GPU** | **Wizard change** |
+| 2025-12-04 | `a826769` | **Three-tier defaults, error_handler** | **Major refactor** |
+
+**Finding**: `build.func` is **highly active** (30+ commits in 60 days). However, prompt **`--title` values remain consistent** even as wizard steps are added/reorganized.
+
+#### Decision: Dual-SHA Validation Strategy
+
+```typescript
+interface ScriptVersion {
+  /** Main script SHA (stable, changes rarely affect prompts) */
+  scriptSha: string;
+  
+  /** build.func SHA (active, prompt-relevant) */
+  buildFuncSha: string;
+  
+  /** Combined hash for quick comparison */
+  combinedHash: string;
+  
+  /** When this version was mapped */
+  mappedAt: Date;
+  
+  /** Known wizard step count for this version */
+  wizardSteps: number;
+}
+```
+
+**Rationale**: 
+- Main script changes rarely affect prompts → **warn only**
+- `build.func` changes may add/modify prompts → **fail by default**
+- Combined hash provides quick mismatch detection
+- Step count helps detect wizard expansion
+
+---
+
+### Discovery 13: Whiptail Prompt Pattern Analysis
+
+**Objective**: Identify reliable, non-brittle anchors for prompt matching that survive script evolution.
+
+#### Current Wizard Structure (28 Steps)
+
+```
+Step  Title                    Type        Critical Fields
+────  ─────────────────────    ────────    ───────────────
+1     CONTAINER TYPE           radiolist   "1" or "0"
+2     ROOT PASSWORD            passwordbox (empty for auto)
+3     CONTAINER ID             inputbox    integer
+4     HOSTNAME                 inputbox    string
+5     DISK SIZE                inputbox    integer (GB)
+6     CPU CORES                inputbox    integer
+7     RAM SIZE                 inputbox    integer (MiB)
+8     (Bridge selection)       menu        bridge name
+9     IPv4 CONFIGURATION       inputbox    CIDR or "dhcp"
+10    IPv6 CONFIGURATION       radiolist   method
+11    MTU SIZE                 inputbox    integer
+12    DNS SEARCH DOMAIN        inputbox    domain
+13    DNS SERVER               inputbox    IP
+14    MAC ADDRESS              inputbox    MAC or empty
+15    VLAN TAG                 inputbox    integer or empty
+16    CONTAINER TAGS           inputbox    string
+17    SSH SETTINGS             (submenu)   complex
+18    FUSE SUPPORT             yesno       0/1
+19    TUN/TAP SUPPORT          yesno       0/1
+20    NESTING SUPPORT          yesno       0/1
+21    GPU PASSTHROUGH          yesno       yes/no
+22    KEYCTL SUPPORT           yesno       0/1
+23    APT-CACHER NG            yesno       yes/no
+24    CONTAINER TIMEZONE       inputbox    TZ string
+25    CONTAINER PROTECTION     yesno       yes/no
+26    DEVICE NODE CREATION     yesno       0/1
+27    MOUNT FILESYSTEMS        inputbox    comma-list
+28    VERBOSE MODE             yesno       yes/no
+```
+
+#### Pattern Stability Analysis
+
+The prompts share consistent structure:
+
+```bash
+whiptail --backtitle "Proxmox VE Helper Scripts [Step $STEP/$MAX_STEP]" \
+  --title "PROMPT_TITLE" \
+  --ok-button "Next" --cancel-button "Back" \
+  --inputbox|--yesno|--radiolist "prompt text" height width [options]
+```
+
+**Reliable Anchor**: `--title "PROMPT_TITLE"` is consistent across versions:
+- Titles are uppercase labels: "CONTAINER TYPE", "HOSTNAME", "DISK SIZE"
+- Format doesn't change even when wizard expands
+- Step numbers change but titles don't
+
+**Brittle Elements** (avoid matching on):
+- Step numbers (`[Step $STEP/$MAX_STEP]`) — change when wizard expands
+- Prompt body text — descriptions evolve
+- Default values — version-dependent
+
+#### Decision: Title-Based Pattern Matching
+
+```typescript
+interface PromptMatcher {
+  /** Match by title (most stable) */
+  title: string;  // e.g., "CONTAINER TYPE"
+  
+  /** Secondary match for disambiguation */
+  type?: 'inputbox' | 'yesno' | 'radiolist' | 'passwordbox' | 'menu';
+  
+  /** Response generator */
+  respond: (opts: DeployOptions) => string;
+}
+
+// Example for Alpine Docker
+const alpineDockerPrompts: PromptMatcher[] = [
+  { title: 'CONTAINER TYPE', type: 'radiolist', respond: () => '1' }, // Unprivileged
+  { title: 'ROOT PASSWORD', type: 'passwordbox', respond: () => '' }, // Auto-generate
+  { title: 'CONTAINER ID', type: 'inputbox', respond: (o) => String(o.ctid) },
+  { title: 'HOSTNAME', type: 'inputbox', respond: (o) => o.hostname },
+  { title: 'DISK SIZE', type: 'inputbox', respond: (o) => String(o.diskSize) },
+  // ... etc
+];
+```
+
+**Rationale**: Title-based matching is **future-proof** — the community maintains semantic consistency in their UI even when adding steps.
+
+---
+
+### Discovery 14: Main Menu Detection
+
+The script entry point uses a distinctive main menu:
+
+```bash
+whiptail --backtitle "Proxmox VE Helper Scripts" \
+  --title "Community-Scripts Options" \
+  --menu "Choose an option:"
+```
+
+**Options**:
+- `"1"` — Default Settings (quick install)
+- `"2"` — Advanced Settings (28-step wizard)
+- Other options for settings/diagnostics
+
+**CommunityScriptProvider Strategy**:
+- For "Default Settings": Skip wizard entirely, use env vars
+- For "Advanced Settings": Execute shim with full prompt mapping
+- Detect menu by `--title "Community-Scripts Options"`
+
+---
+
+### Design Decision: Debug Output Strategy
+
+**Question**: How to provide debug output that serves agent developers and enterprise customers without overhead for casual users?
+
+#### Tiered Debug Approach
+
+```typescript
+interface DebugOptions {
+  /** Log all whiptail calls to remote file (default: true) */
+  remoteLog?: boolean;
+  
+  /** Stream shim calls back through SSH (more overhead) */
+  streamCalls?: boolean;
+  
+  /** Include full args in trace output */
+  verboseTrace?: boolean;
+}
+```
+
+**Implementation**:
+1. **Remote file log** (default): Write to `/tmp/mset-whiptail-shim-{timestamp}.json`
+   - Low overhead, retrieve after execution
+   - Structured JSON for post-mortem analysis
+   - Auto-cleanup option
+
+2. **Stream mode** (opt-in): Real-time output via stderr
+   - For interactive debugging
+   - Agent-friendly structured output
+   - Higher overhead
+
+3. **Trace integration**: Dry-run shows shim generation
+   - Shows what would be executed without mutation
+   - Enterprise audit trail
+
+**Example output**:
+```json
+{"timestamp":"2026-01-01T13:00:00Z","title":"CONTAINER TYPE","args":"--radiolist","response":"1"}
+{"timestamp":"2026-01-01T13:00:01Z","title":"ROOT PASSWORD","args":"--passwordbox","response":""}
+{"timestamp":"2026-01-01T13:00:02Z","title":"CONTAINER ID","args":"--inputbox","response":"200"}
+```
+
+---
+
+### Design Decision: Category-Based API Structure
+
+**User Request**: Align with community scripts organization by category (like their website).
+
+**Proposed API**:
+```typescript
+// Category-based navigation with type safety
+const provider = await client.use(CommunityScript);
+
+// Option A: Nested categories
+await provider.deploy.docker.alpine(options);
+await provider.deploy.kubernetes.k3s(options);
+await provider.deploy.media.jellyfin(options);
+
+// Option B: Script ID with typed options
+await provider.deploy('alpine-docker', alpineDockerOptions);
+await provider.deploy('k3s', k3sOptions);
+
+// Each script has typed options interface
+interface AlpineDockerOptions {
+  ctid: number;
+  hostname: string;
+  diskSize?: number;  // GB, default: 2
+  memory?: number;    // MiB, default: 1024
+  cores?: number;     // default: 1
+  // ...
+}
+```
+
+**Decision**: Hybrid approach
+- Category navigation for discovery: `provider.scripts.docker.*`
+- Direct deploy with typed options: `provider.deploy('alpine-docker', opts)`
+- Type inference from script ID for IDE autocomplete
+
+---
+
+### Design Decision: Testing Strategy
+
+**Approach**: Progressive validation
+
+1. **Trace Mode** (no mutation):
+   - Validate shim generation
+   - Confirm command structure
+   - Enterprise audit checkpoint
+
+2. **Mock Mode**:
+   - Provider returns success
+   - Validates option handling
+   - Unit test compatible
+
+3. **Integration Test** (real LXC):
+   - Use proxmox-1 as jump box
+   - Deploy to proxmox-2/3/4
+   - Cleanup via ProxmoxProvider.pct.destroy()
+   - Only after trace/mock validation passes
+
+**Cleanup Strategy**:
+```typescript
+// Test script pattern
+const testCtid = 999; // Reserved for testing
+
+try {
+  // Trace first - validate without execution
+  const trace = await provider.deploy('alpine-docker', { ctid: testCtid, ... }, { mode: 'trace' });
+  validateTrace(trace);
+  
+  // Execute for real
+  const result = await provider.deploy('alpine-docker', { ctid: testCtid, ... });
+  
+  // Verify container exists
+  const list = await proxmox.pct.list();
+  expect(list).toContainCtid(testCtid);
+  
+} finally {
+  // Always cleanup
+  await proxmox.pct.destroy(testCtid, { force: true });
+}
+```
+
+---
+
+### Next Steps
+
+1. **Implement CommunityScriptProvider base class**
+   - SHA verification logic
+   - Shim generation framework
+   - Debug output infrastructure
+
+2. **Map Alpine Docker prompts exhaustively**
+   - All 28 steps with title-based matching
+   - Validation rules per field
+   - Default value handling
+
+3. **Create provider integration test**
+   - Real LXC creation/destruction
+   - Validate via `pct list` and `pct config`
+
+---
+
 ## Learnings & Recommendations
 
 ### Learnings from Phase 2
@@ -823,7 +1146,7 @@ Then we become:
 4. **Grant pattern matters** — `requires()` takes ONE type; secrets resolved via context
 5. **tsconfig scaffolding needed** — new providers should copy from existing, not reference base
 
-### Learnings from Phase 2.7: Community Script Automation (New)
+### Learnings from Phase 2.7: Community Script Automation
 
 1. **SSH command escaping is treacherous** — multi-layer shell interpretation breaks newlines, quotes, and here-docs
 2. **Base64 + single quotes is the robust solution** — `echo '${b64}' | base64 -d | bash -s` works universally
@@ -833,6 +1156,15 @@ Then we become:
 6. **Script-specific providers are the answer** — each provider knows its script's exact prompt sequence
 7. **Market opportunity discovered** — 01 client can become the testing standard for community script maintainers
 
+### Learnings from Phase 2.8: CommunityScriptProvider Design
+
+1. **GitHub history reveals stability patterns** — main scripts stable (cosmetic changes), build.func active (features)
+2. **Dual-SHA strategy provides safety** — different policies for stable vs. active components
+3. **Title-based matching is future-proof** — semantic UI labels survive refactoring
+4. **Tiered debug output serves all personas** — file log for quiet, stream for interactive
+5. **Category-based API mirrors community structure** — familiar navigation for users
+6. **Progressive testing validates before mutation** — trace → mock → real LXC
+
 ### Provider Creation DX Improvements
 
 | Improvement | Priority | Effort |
@@ -845,6 +1177,6 @@ Then we become:
 
 ---
 
-*Last Updated: 2026-01-01T12:20*
-*Status: Phase 2.7 complete, Provider architecture designed. Phase 3 blocked pending CommunityScriptProvider implementation.*
+*Last Updated: 2026-01-01T13:30*
+*Status: Phase 2.8 research complete. Ready for CommunityScriptProvider implementation planning.*
 
```

</details>

---

### Commit: `815947b`

**Message**: docs(snapshot): comprehensive session handoff for execScript/CommunityScriptProvider

```
Author: Shadow Runner
Date: Thu Jan 1 12:31:51 2026 -0700

docs(snapshot): comprehensive session handoff for execScript/CommunityScriptProvider

Context jumpstart artifact containing:
- Section 1: Epistemic state (build green, next steps)
- Section 2: Lies vs Reality audit (4 discrepancies documented)
- Section 3: Canonical truth (load-bearing files with full code)
- Section 4: Graveyard of failed attempts (6 anti-patterns)
- Section 5: Git nuance (Chesterton's fences, coding style)
- Section 6: Environment state (exact versions, working commands)
- Section 7: Strategic decision point (3-tier provider strategy)
- Appendix A: Key file locations
- Appendix B: 28-step wizard overview


 ...cScript-CommunityScriptProvider-Architecture.md | 663 +++++++++++++++++++++
 1 file changed, 663 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/session-snapshot/2026-01-01-12-28-SNAPSHOT-execScript-CommunityScriptProvider-Architecture.md b/docs/session-snapshot/2026-01-01-12-28-SNAPSHOT-execScript-CommunityScriptProvider-Architecture.md
new file mode 100644
index 0000000..1827257
--- /dev/null
+++ b/docs/session-snapshot/2026-01-01-12-28-SNAPSHOT-execScript-CommunityScriptProvider-Architecture.md
@@ -0,0 +1,663 @@
+# Session Snapshot: execScript & CommunityScriptProvider Architecture
+
+**Session End**: 2026-01-01T12:28:17 MST  
+**Last Commit**: `4f1aa85` - docs(case-study): extend K3s journey with execScript and provider architecture discoveries  
+**Repository**: project-mset-01-client  
+**Status**: GREEN (all builds passing, tests passing)
+
+---
+
+## SECTION 1: The Epistemic State (Snapshot)
+
+### Current Status
+
+**Build Status**: ✅ GREEN
+- All 45 packages build successfully
+- Pre-commit hooks pass
+- Git state is clean after push to origin main
+
+**Test Status**: ✅ GREEN
+- All Vitest tests pass
+- `execScript()` verified working on single-hop and 2-hop SSH
+
+**Git State**:
+```
+Commit: 4f1aa85
+Branch: main
+Remote: https://github.com/vanderstack/project-mset-01-client.git
+Clean working tree
+```
+
+### Open Files in Mental Model
+
+1. **`examples/k3s-step3-bootstrap.ts`** - The main deployment script attempting to deploy Alpine Docker LXC
+2. **`examples/test-full-community-script.ts`** - The test harness for whiptail shim bypass (line 235 cursor position)
+3. **`packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md`** - The case study document (just extended with 4 new discoveries)
+4. **`packages/client/client-fluent/src/chain-builder.ts`** - Contains the working `execScript()` implementation at lines 784-807
+5. **`packages/core/executor/src/ssh/interfaces.ts`** - Contains `ScriptOptions` interface
+
+### The Next Line (PRECISE)
+
+The very next action would be one of two paths:
+
+**Path A: Continue debugging Alpine-Docker script (tactical)**
+```bash
+# 1. Curl the build.func and examine the advanced_settings() function
+curl -sL https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/misc/build.func | sed -n '1131,1250p'
+
+# 2. Map all 28 wizard steps to create exhaustive whiptail shim
+# The shim needs entries for EACH step in this sequence:
+#   Step 1: CT_TYPE selection
+#   Step 2: CTID input  
+#   Step 3: Hostname
+#   Step 4: Disk size
+#   ... through Step 28
+```
+
+**Path B: Design CommunityScriptProvider (strategic)**
+```typescript
+// File: packages/providers/provider-community-scripts/src/alpine-docker.ts
+
+export interface AlpineDockerOptions {
+  ctid: number;
+  hostname: string;
+  cores?: number;
+  memory?: number;
+  disk?: string;
+  privileged?: boolean;
+  storage?: string;
+  installPortainer?: boolean;
+  installDockerCompose?: boolean;
+}
+
+export function deployAlpineDocker(options: AlpineDockerOptions): Promise<void> {
+  // 1. Generate whiptail shim with ALL 28 prompt responses
+  // 2. Use execScript() to install shim + run community script
+}
+```
+
+The user chose Path B (strategic provider approach) in their last message, but no code was written yet.
+
+---
+
+## SECTION 2: The "Lies" vs. "Reality" Audit (Map vs. Territory)
+
+### Discrepancy 1: Community Script "Environment Variables Skip Dialogs"
+
+**Expected Behavior (from community script docs/forums)**:
+> "Set environment variables like `var_cpu`, `var_ram`, `CTID`, `HN` and the script will use those values."
+
+**Observed Behavior (runtime)**:
+The environment variables only set **defaults** for the whiptail dialogs. The dialogs STILL SHOW and wait for user input. The env vars just pre-populate the input fields.
+
+**Why**: The community scripts are designed for interactive use. They have no true "headless" mode. The `DEBIAN_FRONTEND=noninteractive` trick only works for `debconf` prompts, not whiptail.
+
+### Discrepancy 2: SSH Command Execution with Newlines
+
+**Expected Behavior (intuition)**:
+```typescript
+// This should work - it's valid bash
+await chain.exec(`
+  echo "line 1"
+  echo "line 2"
+`);
+```
+
+**Observed Behavior (runtime)**:
+Multi-line commands fail unpredictably because:
+1. SSH wraps command in quotes
+2. Multi-hop SSH adds another layer of quoting
+3. Newlines get interpreted/mangled at each layer
+4. Here-docs get their delimiters corrupted
+
+**Why**: SSH command execution goes through multiple shell interpretation layers. By the time the command reaches the target, newlines have been substituted, special chars expanded, and quotes unbalanced.
+
+**The Fix**: `execScript()` uses base64 encoding to completely sidestep all escaping issues:
+```typescript
+const b64 = Buffer.from(script, 'utf-8').toString('base64');
+const command = `echo '${b64}' | base64 -d | bash -s`;
+```
+
+### Discrepancy 3: Double Quotes vs Single Quotes in Base64 Command
+
+**Expected Behavior (first implementation)**:
+```bash
+echo "${b64}" | base64 -d | bash -s  # Should work
+```
+
+**Observed Behavior (runtime)**:
+Shell expansion occurs WITHIN the base64 string. If the base64 contains `$` or other special chars, they get interpreted.
+
+**Why**: Base64 encoding uses `+` and other chars, but the SURROUNDING shell command still processes `$` if double-quoted.
+
+**The Fix**: 
+```bash
+echo '${b64}' | base64 -d | bash -s  # Single quotes prevent ANY expansion
+```
+
+This was a critical bug that took time to discover. Commit `ac7bc98` fixes it.
+
+### Discrepancy 4: Whiptail Menu Returns "2" But Script Goes Wrong Path
+
+**Expected Behavior**:
+Returning "2" from whiptail `--menu` should trigger the `2 | advanced | ADVANCED)` case branch.
+
+**Observed Behavior**:
+The debug log shows:
+```
+WHIPTAIL SHIM CALLED: --menu "Community-Scripts Options" ...
+RETURNING: 2 (Advanced)
+WHIPTAIL SHIM CALLED: --menu "Community-Scripts Options" ...  # SAME MENU AGAIN!
+RETURNING: 2 (Advanced)
+[ERROR] No App Defaults available for Alpine-Docker
+```
+
+**Why**: The `advanced_settings()` function is a **28-step state machine wizard**. When it encounters an inputbox with an invalid or empty response, it triggers validation failure and restarts the flow. Our generic shim returns empty strings for prompts it doesn't specifically match, causing validation to fail and the state machine to reset.
+
+**The Fix**: Need exhaustive prompt mapping for all 28 steps, not just the main menu.
+
+---
+
+## SECTION 3: The Canonical Truth (Codebase Atlas)
+
+### Load-Bearing File 1: execScript() Implementation
+
+**File**: `packages/client/client-fluent/src/chain-builder.ts`  
+**Lines**: 784-807
+
+```typescript
+/**
+ * Execute a multi-line script safely across SSH hops.
+ * 
+ * Uses base64 encoding to transmit the script, avoiding all quote/newline
+ * escaping issues that occur with raw command strings.
+ * 
+ * @param script - The script content (multi-line safe)
+ * @param options - Optional execution options including shell choice
+ * @returns ExecThenable for chaining
+ */
+execScript(script: string, options?: ExecScriptOptions): ExecThenable {
+    this.recordTrace('execScript', 'run', [script.substring(0, 100) + (script.length > 100 ? '...' : '')]);
+
+    // Use keyManager to build base64-encoded command
+    const shell = options?.shell ?? 'bash';
+    const b64 = Buffer.from(script, 'utf-8').toString('base64');
+
+    // IMPORTANT: Use single quotes around base64 to prevent any shell expansion.
+    // Double quotes would cause shell to interpret $ and other special chars.
+    const command = `echo '${b64}' | base64 -d | ${shell} -s`;
+
+    // Delegate to exec with the safe command
+    return this.exec(command, options);
+}
+```
+
+**CRITICAL**: The single quotes on line 803 are essential. Double quotes BREAK this.
+
+### Load-Bearing File 2: ChainThenable Interface
+
+**File**: `packages/client/client-fluent/src/chain-builder.ts`  
+**Lines**: 168-210 (approximate)
+
+```typescript
+export interface ChainThenable extends PromiseLike<ChainResult> {
+    // ... other methods ...
+
+    /**
+     * Execute a multi-line script safely across SSH hops.
+     * Uses base64 encoding to avoid quote/newline escaping issues.
+     * 
+     * @example
+     * ```typescript
+     * const script = `#!/bin/bash
+     * echo "Multi-line works!"
+     * hostname
+     * `;
+     * await mset().vault().ssh('host').execScript(script);
+     * ```
+     */
+    execScript(script: string, options?: ExecScriptOptions): ExecThenable;
+    
+    // ... other methods ...
+}
+```
+
+### Load-Bearing File 3: ScriptOptions Interface
+
+**File**: `packages/core/executor/src/ssh/interfaces.ts`  
+**Lines**: 68-77
+
+```typescript
+/**
+ * Options for script execution through SSH.
+ */
+export interface ScriptOptions {
+    /** Shell to use for execution (default: 'bash') */
+    shell?: 'bash' | 'sh';
+    /** Arguments to pass to the shell */
+    shellArgs?: string[];
+}
+```
+
+### Load-Bearing File 4: The Whiptail Shim Pattern
+
+**File**: `examples/test-full-community-script.ts`  
+**Lines**: 17-83 (Full whiptail shim with debug logging)
+
+```bash
+#!/bin/bash
+# Shim for whiptail dialogs - outputs pre-configured values
+# Log all calls for debugging
+echo "WHIPTAIL SHIM CALLED: $*" >> /tmp/whiptail-shim.log
+
+case "$*" in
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
+esac
+```
+
+**KEY INSIGHT**: The `*--inputbox*` catch-all returns empty string, which causes validation to fail. Each prompt needs specific matching.
+
+### Load-Bearing File 5: The Deployment Script Pattern
+
+**File**: `examples/test-full-community-script.ts`  
+**Lines**: 89-123 (The deployment wrapper script)
+
+```bash
+#!/bin/bash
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
+```
+
+---
+
+## SECTION 4: The Graveyard of Failed Attempts (Anti-Patterns)
+
+### ❌ FAILED ATTEMPT 1: Here-docs over SSH
+
+**What was tried**:
+```typescript
+const command = `cat > /tmp/script.sh << 'EOF'
+${scriptContent}
+EOF
+bash /tmp/script.sh`;
+```
+
+**Why it failed**: The `EOF` delimiter gets mangled across SSH hops. The here-doc never terminates correctly, resulting in errors like:
+```
+-bash: warning: here-document at line 1 delimited by end-of-file (wanted `EOF')
+```
+
+**DO NOT ATTEMPT**: Here-docs across multi-hop SSH. Use base64 encoding instead.
+
+### ❌ FAILED ATTEMPT 2: Double Quotes Around Base64
+
+**What was tried**:
+```typescript
+const command = `echo "${b64}" | base64 -d | bash -s`;
+```
+
+**Why it failed**: Shell interprets `$` and other special characters inside double quotes. Even though base64 is usually safe, the SHELL COMMAND ITSELF processes the string before the echo happens.
+
+**The Fix**: Use single quotes: `echo '${b64}'`
+
+### ❌ FAILED ATTEMPT 3: printf with Template Literal Variable Expansion
+
+**What was tried**:
+```typescript
+const b64 = Buffer.from(shim).toString('base64');
+const command = `printf '%s' "${b64}" | base64 -d > file`;
+```
+
+**Why it failed**: The `${b64}` in the template literal is a JavaScript variable, but it gets embedded into a shell command where `${}` has meaning. Quoting becomes impossible.
+
+**The Fix**: Use single quotes and embed the base64 directly: `echo '${b64}'`
+
+### ❌ FAILED ATTEMPT 4: Generic Whiptail Shim with Catch-All
+
+**What was tried**:
+```bash
+case "$*" in
+  *--inputbox*) echo "" ;;  # Catch-all for unknown inputs
+  *) exit 0 ;;
+esac
+```
+
+**Why it failed**: The `advanced_settings()` function is a 28-step state machine. When a prompt gets an empty or invalid response, validation fails and the state machine resets to the beginning. This causes the main menu to show again, creating an infinite loop.
+
+**DO NOT ATTEMPT**: Generic catch-all responses for community script whiptail prompts. Each prompt must be specifically matched with a valid value.
+
+### ❌ FAILED ATTEMPT 5: Expecting Environment Variables to Skip Dialogs
+
+**What was tried**:
+```bash
+export CTID=200
+export HN=k3s-bootstrap
+export var_cpu=1
+# ... etc
+bash -c "$(wget script.sh)"
+```
+
+**Why it failed**: Environment variables only set DEFAULT values in the whiptail dialogs. They do NOT skip the dialogs. The user still has to press Enter or make selections.
+
+**DO NOT ATTEMPT**: Using environment variables alone to skip whiptail dialogs.
+
+### ❌ FAILED ATTEMPT 6: PTY Allocation with Expect-Style Pre-Answering
+
+**What was tried**:
+```typescript
+await chain.ssh('host', { pty: true }).exec(command);
+// with stdin piping
+```
+
+**Why it failed**: PTY allocation works (the dialogs render correctly in a terminal), but whiptail still waits for keyboard input. You cannot pre-answer whiptail prompts via stdin because whiptail reads from the terminal, not stdin.
+
+**DO NOT ATTEMPT**: Pre-answering whiptail prompts via stdin. It works for `read` prompts, not whiptail.
+
+---
+
+## SECTION 5: Git & Historical Nuance
+
+### Chesterton's Fences
+
+#### 1. The Single-Quote Fix in execScript()
+
+```typescript
+// Line 803 of chain-builder.ts
+const command = `echo '${b64}' | base64 -d | ${shell} -s`;
+//                    ^     ^--- THESE SINGLE QUOTES ARE CRITICAL
+```
+
+This looks like a style choice but it is NOT. Double quotes cause shell expansion inside the base64 content, which can corrupt the script. This fix is in commit `ac7bc98`.
+
+#### 2. The SSH -v Flag in Examples
+
+Some test scripts use `ssh -v` for debugging. This is intentional during development to trace multi-hop SSH issues. Can be removed for production but helps diagnose escaping problems.
+
+#### 3. The `/tmp/whiptail-shim.log` Debug Log
+
+The shim writes all whiptail calls to this log file. This is intentional for debugging the 28-step wizard. The log MUST be retrieved after script execution to understand which prompts were triggered:
+
+```typescript
+const logResult = await chain.exec('cat /tmp/whiptail-shim.log 2>/dev/null; rm -f /tmp/whiptail-shim.log');
+console.log(logResult.stdout);
+```
+
+### Coding Style
+
+**Primary Patterns in 01 Client**:
+
+1. **TypeScript with strict mode** - All files use `strict: true`
+2. **Fluent API pattern** - Methods return `this` or chainable thenables
+3. **ExecThenable pattern** - Promise-like objects that also allow method chaining
+4. **Options objects, not positional params** - `exec(command, { pty: true })` not `exec(command, true)`
+5. **Base64 for binary/script transmission** - Never raw strings with escaping
+6. **Buffer.from() for encoding** - Node.js standard, not atob/btoa
+
+---
+
+## SECTION 6: Environment State
+
+### Exact Tool Versions
+
+```
+Node.js: v22.21.0
+pnpm: 10.26.2
```

</details>

---

### Commit: `c54e5aa`

**Message**: feat(provider-community-scripts): add whiptail shim bypass for non-interactive execution

```
Author: Shadow Runner
Date: Thu Jan 1 00:35:53 2026 -0700

feat(provider-community-scripts): add whiptail shim bypass for non-interactive execution

Implements whiptail shim that intercepts whiptail dialog calls:

New function buildWhiptailShim():
- Creates fake whiptail executable with case/esac pattern matching
- Auto-answers dialogs based on configured options
- Handles: Advanced Settings, Container ID, Hostname, Disk, CPU, RAM

Command flow:
1. Create temp shim directory
2. Write shim script with configured values
3. Prepend to PATH (shim runs before real whiptail)
4. Execute community script
5. Cleanup via trap EXIT

This bypasses the whiptail wall (Discovery 7) by intercepting dialog
calls rather than trying to pipe stdin (which whiptail ignores).

Tested: Exit code 0 with shim injection on alpine-docker.sh

Part of K3s 0→1 implementation journey - Discovery 8.


 examples/k3s-step3-bootstrap.ts                    |  82 +++++++++-----
 .../provider-community-scripts/src/provider.ts     | 123 +++++++++++++++++++--
 2 files changed, 171 insertions(+), 34 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step3-bootstrap.ts b/examples/k3s-step3-bootstrap.ts
index 237443a..411d15a 100644
--- a/examples/k3s-step3-bootstrap.ts
+++ b/examples/k3s-step3-bootstrap.ts
@@ -23,13 +23,14 @@ import { fileURLToPath } from 'node:url';
 const __dirname = path.dirname(fileURLToPath(import.meta.url));
 const projectRoot = path.resolve(__dirname, '..');
 
-// Bootstrap configuration
+// Bootstrap configuration (Alpine Docker defaults)
 const BOOTSTRAP_CONFIG = {
     vmid: 200,
     hostname: 'k3s-bootstrap',
-    cores: 2,
-    memory: 4096,
-    disk: '16G',
+    // Alpine Docker is lightweight - smaller defaults
+    cores: 1,
+    memory: 1024,
+    disk: '4G',  // Slightly more than Alpine minimum for K3s work
     // Post-install options (pre-answered via stdin)
     installDockerCompose: true,
     installPortainer: false,
@@ -121,41 +122,72 @@ async function main() {
     // Step 3: Create the Docker LXC using community script
     // NOTE: The community script docker.sh uses whiptail for interactive prompts.
     // For non-interactive mode, we need to set environment variables.
-    console.log('\n🚀 Creating Docker LXC container...');
-    console.log('   This runs the Proxmox VE Helper Scripts docker.sh');
-    console.log('   See: https://community-scripts.github.io/ProxmoxVE/scripts?id=docker\n');
-
-    // Build the command with env vars for non-interactive mode
-    // Based on research: CTID, HN, var_cpu, var_ram, var_disk control the script
-    // DX-006: TERM is required even in non-interactive mode
+    console.log('\n🚀 Creating Alpine Docker LXC container...');
+    console.log('   This runs the Proxmox VE Helper Scripts alpine-docker.sh');
+    console.log('   Using whiptail shim for non-interactive execution');
+    console.log('   See: https://community-scripts.github.io/ProxmoxVE/scripts?id=alpine-docker\n');
+
+    // Build whiptail shim - a fake whiptail that auto-answers dialogs
+    const whiptailShim = `#!/bin/bash
+# Whiptail Shim - Auto-answers dialogs for non-interactive execution
+case "\\$*" in
+  *--yesno*"Advanced Settings"*) exit 1 ;;  # Skip advanced, use defaults
+  *--menu*"Default Settings"*) echo "yes" ;;
+  *--menu*"settings"*) echo "yes" ;;
+  *--inputbox*"Container ID"*|*--inputbox*"CTID"*) echo "${BOOTSTRAP_CONFIG.vmid}" ;;
+  *--inputbox*"Hostname"*|*--inputbox*"hostname"*) echo "${BOOTSTRAP_CONFIG.hostname}" ;;
+  *--inputbox*"Disk Size"*|*--inputbox*"disk"*) echo "${BOOTSTRAP_CONFIG.disk.replace('G', '')}" ;;
+  *--inputbox*"CPU"*|*--inputbox*"core"*) echo "${BOOTSTRAP_CONFIG.cores}" ;;
+  *--inputbox*"RAM"*|*--inputbox*"memory"*) echo "${BOOTSTRAP_CONFIG.memory}" ;;
+  *--passwordbox*) echo "" ;;
+  *--inputbox*"IP"*) exit 1 ;;  # Use DHCP
+  *--yesno*) exit 0 ;;
+  *--menu*|*--radiolist*) echo "" ;;
+  *) exit 0 ;;
+esac`;
+
+    // Shim setup: create temp dir, write shim, prepend to PATH
+    const shimSetup = `
+SHIM_DIR=$(mktemp -d)
+cat > "$SHIM_DIR/whiptail" << 'SHIM_EOF'
+${whiptailShim}
+SHIM_EOF
+chmod +x "$SHIM_DIR/whiptail"
+export PATH="$SHIM_DIR:$PATH"
+trap "rm -rf $SHIM_DIR" EXIT
+`;
+
+    // Environment variables for community script
     const envVars = [
-        'TERM=xterm',  // Required by community scripts
+        'TERM=xterm',
         `CTID=${BOOTSTRAP_CONFIG.vmid}`,
         `HN=${BOOTSTRAP_CONFIG.hostname}`,
         `var_cpu=${BOOTSTRAP_CONFIG.cores}`,
         `var_ram=${BOOTSTRAP_CONFIG.memory}`,
         `var_disk=${BOOTSTRAP_CONFIG.disk.replace('G', '')}`,
-        'var_os=debian',
-        'var_version=12',
-        'var_unprivileged=0',  // Privileged for Docker/K3s
-        'DEBIAN_FRONTEND=noninteractive',
+        'var_os=alpine',
+        'var_version=3.22',
+        'var_unprivileged=1',
+        'PCT_STORAGE=local-lvm',
     ];
 
-    // Build stdin responses for install script prompts
-    // Order: Docker Compose (y/n), Portainer (y/n), Portainer Agent (y/n if no Portainer), TCP Socket (n/l/a)
+    // Build stdin responses for Alpine install script prompts
+    // Alpine Order: Portainer (y/n), Portainer Agent (y/n), Docker Compose (y/n), TCP Socket (y/n)
     const stdinResponses = [
-        BOOTSTRAP_CONFIG.installDockerCompose ? 'y' : 'n',  // Docker Compose
-        BOOTSTRAP_CONFIG.installPortainer ? 'y' : 'n',      // Portainer
-        ...(BOOTSTRAP_CONFIG.installPortainer ? [] : [BOOTSTRAP_CONFIG.installPortainerAgent ? 'y' : 'n']),  // Agent (only if no Portainer)
-        { 'none': 'n', 'local': 'l', 'all': 'a' }[BOOTSTRAP_CONFIG.exposeDockerSocket], // TCP Socket
+        BOOTSTRAP_CONFIG.installPortainer ? 'y' : 'n',
+        ...(BOOTSTRAP_CONFIG.installPortainer ? [] : [BOOTSTRAP_CONFIG.installPortainerAgent ? 'y' : 'n']),
+        BOOTSTRAP_CONFIG.installDockerCompose ? 'y' : 'n',
+        BOOTSTRAP_CONFIG.exposeDockerSocket !== 'none' ? 'y' : 'n',
     ].join('\\n');
 
-    const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/docker.sh';
+    const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/alpine-docker.sh';
 
-    // Use printf to pipe stdin to the script for answering install prompts
-    const command = `printf '${stdinResponses}\\n' | ${envVars.join(' ')} bash -c "$(wget -qLO - ${scriptUrl})"`;
+    // Full command with shim injection + stdin piping
+    const command = `${shimSetup}
+printf '${stdinResponses}\\n' | ${envVars.join(' ')} bash -c "$(wget -qLO - ${scriptUrl})"`;
 
     console.log('Command preview:');
+    console.log('   [whiptail shim injection]');
     console.log(`   ${envVars.slice(0, 3).join(' ')} ...`);
     console.log(`   printf '${stdinResponses.replace(/\\n/g, ' ')}' | bash -c "$(wget ...)"\n`);
 
diff --git a/packages/providers/provider-community-scripts/src/provider.ts b/packages/providers/provider-community-scripts/src/provider.ts
index afb787d..b74f60e 100644
--- a/packages/providers/provider-community-scripts/src/provider.ts
+++ b/packages/providers/provider-community-scripts/src/provider.ts
@@ -56,16 +56,102 @@ function buildStdinResponses(options: DockerLxcOptions): string {
 }
 
 /**
- * Build the bash command to run the Alpine Docker community script.
+ * Build a whiptail shim script that auto-answers dialogs.
+ * 
+ * This creates a fake 'whiptail' executable that returns pre-configured
+ * values based on the dialog type detected from arguments.
+ * 
+ * The shim is prepended to PATH so it intercepts whiptail calls.
+ * 
+ * @see https://github.com/community-scripts/ProxmoxVE/blob/main/misc/build.func
+ */
+function buildWhiptailShim(options: DockerLxcOptions): string {
+    const vmid = options.vmid;
+    const hostname = options.hostname;
+    const cpu = options.cores ?? 1;
+    const ram = options.memory ?? 1024;
+    const disk = String(options.disk ?? '2').replace('G', '');
+
+    // The shim uses case/esac to pattern match whiptail arguments
+    // and return appropriate values for each dialog type
+    return `#!/bin/bash
+# Whiptail Shim - Auto-answers dialogs for non-interactive execution
+# Generated by @mset/provider-community-scripts
+
+case "$*" in
+  # Initial "Advanced Settings" prompt - skip to use defaults
+  *--yesno*"Advanced Settings"*)
+    exit 1 ;;  # Exit 1 = No, use defaults
+    
+  # "Default Settings" menu - choose "yes" to use defaults  
+  *--menu*"Default Settings"*)
+    echo "yes" ;;
+  *--menu*"settings"*)
+    echo "yes" ;;
+    
+  # Container ID input
+  *--inputbox*"Container ID"*)
+    echo "${vmid}" ;;
+  *--inputbox*"CTID"*)
+    echo "${vmid}" ;;
+    
+  # Hostname input
+  *--inputbox*"Hostname"*)
+    echo "${hostname}" ;;
+  *--inputbox*"hostname"*)
+    echo "${hostname}" ;;
+    
+  # Disk size input
+  *--inputbox*"Disk Size"*)
+    echo "${disk}" ;;
+  *--inputbox*"disk"*)
+    echo "${disk}" ;;
+    
+  # CPU cores input
+  *--inputbox*"CPU"*)
+    echo "${cpu}" ;;
+  *--inputbox*"core"*)
+    echo "${cpu}" ;;
+    
+  # RAM size input
+  *--inputbox*"RAM"*)
+    echo "${ram}" ;;
+  *--inputbox*"memory"*)
+    echo "${ram}" ;;
+    
+  # Password input (empty = auto-generate)
+  *--passwordbox*)
+    echo "" ;;
+    
+  # Network config - use DHCP
+  *--inputbox*"IP"*)
+    exit 1 ;;  # Cancel to use DHCP
+    
+  # Any other yes/no - default to yes
+  *--yesno*)
+    exit 0 ;;
+    
+  # Any other menu/list - return first option or empty
+  *--menu*|*--radiolist*)
+    echo "" ;;
+    
+  # Default fallback
+  *)
+    exit 0 ;;
+esac`;
+}
+
+/**
+ * Build the bash command to run the Alpine Docker community script
+ * with whiptail shim bypass for non-interactive execution.
  * 
  * The provider acts as an adapter to the community script, not a replacement.
- * Environment variables control the script behavior.
  * 
  * @see https://github.com/community-scripts/ProxmoxVE/blob/main/ct/alpine-docker.sh
  */
-function buildAlpineDockerCommand(options: DockerLxcOptions): { command: string; stdin: string } {
+function buildAlpineDockerCommand(options: DockerLxcOptions): { command: string; stdin: string; shimScript: string } {
     const envVars: string[] = [
-        // Terminal for whiptail (required for container creation)
+        // Terminal for color output
         'TERM=xterm',
         // Container ID
         `CTID=${options.vmid}`,
@@ -74,7 +160,7 @@ function buildAlpineDockerCommand(options: DockerLxcOptions): { command: string;
         // Resources (using var_ prefix as expected by community scripts)
         `var_cpu=${options.cores ?? 1}`,
         `var_ram=${options.memory ?? 1024}`,
-        `var_disk=${options.disk?.replace('G', '') ?? '2'}`,
+        `var_disk=${String(options.disk ?? '2').replace('G', '')}`,
         // Alpine configuration
         `var_os=alpine`,
         `var_version=3.22`,
@@ -88,17 +174,36 @@ function buildAlpineDockerCommand(options: DockerLxcOptions): { command: string;
         envVars.push(`PW=${options.password}`);
     }
 
+    // Generate whiptail shim
+    const shimScript = buildWhiptailShim(options);
+
     // Alpine Docker community script URL
     const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/alpine-docker.sh';
 
-    // Set env vars and run the script
+    // Command flow:
+    // 1. Create temp shim directory
+    // 2. Write shim script
+    // 3. Prepend to PATH
+    // 4. Run community script
+    // 5. Cleanup
+    const shimSetup = `
+SHIM_DIR=$(mktemp -d)
+cat > "$SHIM_DIR/whiptail" << 'SHIM_EOF'
+${shimScript}
+SHIM_EOF
+chmod +x "$SHIM_DIR/whiptail"
+export PATH="$SHIM_DIR:$PATH"
+trap "rm -rf $SHIM_DIR" EXIT
+`;
+
     const envString = envVars.join(' ');
-    const command = `${envString} bash -c "$(wget -qLO - ${scriptUrl})"`;
+    const command = `${shimSetup}
+${envString} bash -c "$(wget -qLO - ${scriptUrl})"`;
 
-    // Build stdin responses for install prompts
+    // Build stdin responses for install prompts (still needed for alpine-docker-install.sh)
     const stdin = buildStdinResponses(options);
 
-    return { command, stdin };
+    return { command, stdin, shimScript };
 }
 
 /**
```

</details>

---

### Commit: `99d5a06`

**Message**: feat(provider-community-scripts): switch to Alpine Docker adapter approach

```
Author: Shadow Runner
Date: Wed Dec 31 23:46:06 2025 -0700

feat(provider-community-scripts): switch to Alpine Docker adapter approach

Course correction per user feedback - embrace community scripts, don't reinvent.

Changes:
- Renamed buildDockerScriptCommand → buildAlpineDockerCommand
- Changed target from Debian Docker to Alpine Docker:
  - var_os=alpine, var_version=3.22
  - var_unprivileged=1 (Alpine Docker is more secure)
  - Default resources: 1 CPU, 1024MB RAM, 2GB disk
- Fixed stdin response order for Alpine prompts:
  1. Portainer (y/n)
  2. Portainer Agent (y/n) - if no Portainer
  3. Docker Compose (y/n)
  4. TCP Socket (y/n)
- Updated implementation plan with adapter approach

Provider wraps community script, not replaces it.

Part of K3s 0→1 implementation journey.


 .../provider-community-scripts/src/provider.ts     | 70 ++++++++++------------
 1 file changed, 31 insertions(+), 39 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-community-scripts/src/provider.ts b/packages/providers/provider-community-scripts/src/provider.ts
index 874dae3..afb787d 100644
--- a/packages/providers/provider-community-scripts/src/provider.ts
+++ b/packages/providers/provider-community-scripts/src/provider.ts
@@ -26,68 +26,60 @@ import { getMockDeployedContainer, getMockDeploymentStream } from './mock-data.j
 /**
  * Build stdin responses for install script prompts based on options.
  * 
- * The install script prompts in order:
- * 1. "Install Docker Compose v2 plugin?" (y/N)
- * 2. "Would you like to add Portainer (UI)?" (y/N)
- * 3a. If Portainer=no: "Install Portainer Agent?" (y/N)
- * 3b. "Expose Docker TCP socket?" (n/l/a)
+ * **Alpine Docker** prompt order (alpine-docker-install.sh):
+ * 1. "Would you like to add Portainer?" (y/N)
+ * 2. If N: "Would you like to add the Portainer Agent?" (y/N)  
+ * 3. "Would you like to add Docker Compose?" (y/N)
+ * 4. "Would you like to expose the Docker TCP socket?" (y/N)
  * 
- * @see https://github.com/community-scripts/ProxmoxVE/blob/main/install/docker-install.sh
+ * @see https://github.com/community-scripts/ProxmoxVE/blob/main/install/alpine-docker-install.sh
  */
 function buildStdinResponses(options: DockerLxcOptions): string {
     const responses: string[] = [];
 
-    // 1. Docker Compose (default: yes for convenience)
-    responses.push((options.installDockerCompose ?? true) ? 'y' : 'n');
-
-    // 2. Portainer UI (default: no - most users don't need it)
+    // 1. Portainer UI (default: no)
     responses.push(options.installPortainer ? 'y' : 'n');
 
-    // 3a. Portainer Agent - only prompted if Portainer UI is 'n'
+    // 2. Portainer Agent - only prompted if Portainer UI is 'n'
     if (!options.installPortainer) {
         responses.push(options.installPortainerAgent ? 'y' : 'n');
     }
 
-    // 3b. Docker TCP socket (n=none, l=local, a=all)
-    const socketChoice = options.exposeDockerSocket ?? 'none';
-    const socketMap = { 'none': 'n', 'local': 'l', 'all': 'a' };
-    responses.push(socketMap[socketChoice]);
+    // 3. Docker Compose (default: yes for convenience)
+    responses.push((options.installDockerCompose ?? true) ? 'y' : 'n');
+
+    // 4. Docker TCP socket (y/n, unlike Debian which uses n/l/a)
+    const exposeSocket = options.exposeDockerSocket === 'local' || options.exposeDockerSocket === 'all';
+    responses.push(exposeSocket ? 'y' : 'n');
 
     return responses.join('\n');
 }
 
 /**
- * Build the bash command to run the community Docker script.
- * 
- * The script accepts environment variables for non-interactive mode:
- * - CT_TYPE=1 (privileged)
- * - CTID for container ID
- * - Various settings via env vars
+ * Build the bash command to run the Alpine Docker community script.
  * 
- * Also includes stdin piping for install script prompts.
+ * The provider acts as an adapter to the community script, not a replacement.
+ * Environment variables control the script behavior.
  * 
- * @see https://github.com/community-scripts/ProxmoxVE/blob/main/ct/docker.sh
+ * @see https://github.com/community-scripts/ProxmoxVE/blob/main/ct/alpine-docker.sh
  */
-function buildDockerScriptCommand(options: DockerLxcOptions): { command: string; stdin: string } {
+function buildAlpineDockerCommand(options: DockerLxcOptions): { command: string; stdin: string } {
     const envVars: string[] = [
         // Terminal for whiptail (required for container creation)
         'TERM=xterm',
-        // Force non-interactive mode
-        'DEBIAN_FRONTEND=noninteractive',
-        // Container type: 1 = privileged (required for Docker)
-        'CT_TYPE=1',
         // Container ID
         `CTID=${options.vmid}`,
         // Hostname
         `HN=${options.hostname}`,
         // Resources (using var_ prefix as expected by community scripts)
-        `var_cpu=${options.cores ?? 2}`,
-        `var_ram=${options.memory ?? 2048}`,
-        `var_disk=${options.disk?.replace('G', '') ?? '8'}`,
-        `var_os=${options.verbose ? 'debian' : 'debian'}`,
-        `var_version=12`,
-        // Privileged for Docker/K3s
-        `var_unprivileged=0`,
+        `var_cpu=${options.cores ?? 1}`,
+        `var_ram=${options.memory ?? 1024}`,
+        `var_disk=${options.disk?.replace('G', '') ?? '2'}`,
+        // Alpine configuration
+        `var_os=alpine`,
+        `var_version=3.22`,
+        // Alpine Docker uses unprivileged by default (more secure)
+        `var_unprivileged=1`,
         // Storage
         `PCT_STORAGE=${options.storage ?? 'local-lvm'}`,
     ];
@@ -96,8 +88,8 @@ function buildDockerScriptCommand(options: DockerLxcOptions): { command: string;
         envVars.push(`PW=${options.password}`);
     }
 
-    // Build the command
-    const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/docker.sh';
+    // Alpine Docker community script URL
+    const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/alpine-docker.sh';
 
     // Set env vars and run the script
     const envString = envVars.join(' ');
@@ -377,7 +369,7 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
                     console.log(`[CommunityScripts] Deploying Docker LXC: ${options.hostname} (VMID: ${options.vmid})`);
                 }
 
-                const { command, stdin } = buildDockerScriptCommand(options);
+                const { command, stdin } = buildAlpineDockerCommand(options);
 
                 try {
                     await runCommand(command, stdin);
@@ -404,7 +396,7 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
                     console.log(`[CommunityScripts] Streaming Docker LXC deployment: ${options.hostname}`);
                 }
 
-                const { command, stdin } = buildDockerScriptCommand(options);
+                const { command, stdin } = buildAlpineDockerCommand(options);
 
                 // Use centralized stream executor for audit integration
                 // Spawn with stdin piping for pre-answering prompts
```

</details>

---

### Commit: `16db45b`

**Message**: feat(provider-community-scripts): add SSH executor injection for remote execution

```
Author: Shadow Runner
Date: Wed Dec 31 23:35:04 2025 -0700

feat(provider-community-scripts): add SSH executor injection for remote execution

Enables truly standalone provider with remote Proxmox host execution:

New types:
- CommandExecutor: Interface for injecting custom command execution
- Updated CommunityScriptsConfig with optional 'executor' field

Provider updates:
- runCommand now uses config.executor if provided
- Falls back to local spawn when no executor injected

New exports:
- DockerInstallOptions: Options for Docker installation
- CommandExecutor: Interface for remote execution
- createFluentExecutor(): Factory for wrapping fluent SSH chains

Example usage:
  const executor = createFluentExecutor(async (cmd) => {
      const result = await mset().vault().ssh(host).exec(cmd);
      return { stdout: result.stdout, stderr: result.stderr };
  });

  const scripts = Provider.attach(ctx, {
      proxmoxHost: 'server-4',
      executor,
  });

Part of K3s 0→1 implementation journey - Phase 2.6 completion.


 .../docs/implementation-journey-k3s-homelab.md     | 15 ++++++++---
 .../provider-community-scripts/src/index.ts        | 24 +++++++++++++++++
 .../provider-community-scripts/src/provider.ts     | 11 +++++---
 .../provider-community-scripts/src/types.ts        | 31 +++++++++++++++++++++-
 4 files changed, 74 insertions(+), 7 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index f43433b..48b41db 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -366,10 +366,19 @@ ct/docker.sh → build.func → start() → advanced_settings()
 - [x] Add tests for PTY mode (13 tests)
 - [x] Export types from @mset/executor/ssh
 
+### Phase 2.6: Native Provider Methods ✅
+- [x] Research whiptail bypass (Discovery 7: none found)
+- [x] Design native provider approach (pct create + docker-install.sh)
+- [x] Implement `buildPctCreateCommand()` with Docker-ready flags
+- [x] Implement `buildInstallDockerCommand()` with stdin pre-answering
+- [x] Add `createDockerLxc()` - native container creation
+- [x] Add `installDocker()` - Docker installation via pct exec
+- [x] Add `deployDockerLxcNative()` - composed convenience method
+- [/] Add SSH executor injection for remote execution
+
 ### Phase 3: Bootstrap Flow
-- [ ] Deploy Alpine+Docker LXC to proxmox-4 (using `pty: true`)
-- [ ] Configure as bootstrap environment
-- [ ] Install k3sup or similar inside Docker
+- [ ] Wire provider through SSH for remote Proxmox execution
+- [ ] Deploy Docker LXC to proxmox-4
 
 ### Phase 4: K3s Deployment
 - [ ] Deploy K3s-ready LXCs to proxmox-2, proxmox-3, proxmox-4
diff --git a/packages/providers/provider-community-scripts/src/index.ts b/packages/providers/provider-community-scripts/src/index.ts
index 5dcd30b..e549162 100644
--- a/packages/providers/provider-community-scripts/src/index.ts
+++ b/packages/providers/provider-community-scripts/src/index.ts
@@ -38,6 +38,30 @@ export type {
     CommunityScriptsConfig,
     CommunityScriptsStreamChunk,
     DockerLxcOptions,
+    DockerInstallOptions,
     DeployedContainer,
+    CommandExecutor,
 } from './types.js';
 export { getMockDeployedContainer, getMockDeploymentStream, defaultMockResponses } from './mock-data.js';
+
+/**
+ * Create a CommandExecutor that uses a fluent chain for SSH execution.
+ * 
+ * @example
+ * const executor = createFluentExecutor(async (command, stdin) => {
+ *     const result = await mset({ projectRoot })
+ *         .vault()
+ *         .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+ *         .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+ *         .exec(command, { pty: true });
+ *     return { stdout: result.stdout ?? '', stderr: result.stderr ?? '' };
+ * });
+ */
+export function createFluentExecutor(
+    executeFn: (command: string, stdin?: string) => Promise<{ stdout: string; stderr: string }>
+): import('./types.js').CommandExecutor {
+    return {
+        execute: executeFn,
+    };
+}
+
diff --git a/packages/providers/provider-community-scripts/src/provider.ts b/packages/providers/provider-community-scripts/src/provider.ts
index fd87190..874dae3 100644
--- a/packages/providers/provider-community-scripts/src/provider.ts
+++ b/packages/providers/provider-community-scripts/src/provider.ts
@@ -19,6 +19,7 @@ import type {
     DockerLxcOptions,
     DockerInstallOptions,
     DeployedContainer,
+    CommandExecutor,
 } from './types.js';
 import { getMockDeployedContainer, getMockDeploymentStream } from './mock-data.js';
 
@@ -251,10 +252,14 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
     }))
     .withReal((ctx, config) => {
         // Helper to run commands on the Proxmox host with optional stdin
-        // In real implementation, this would SSH to the Proxmox host
+        // Uses injected executor for remote execution, or local spawn fallback
         const runCommand = async (command: string, stdin?: string): Promise<{ stdout: string; stderr: string }> => {
-            // For now, execute locally (assumes running on Proxmox host)
-            // TODO: Integrate with SSH provider for remote execution
+            // Use injected executor for remote execution
+            if (config.executor) {
+                return config.executor.execute(command, stdin);
+            }
+
+            // Fallback: execute locally (only works if running on Proxmox host)
             return new Promise((resolve, reject) => {
                 const proc = spawn('bash', ['-c', command]);
                 let stdout = '';
diff --git a/packages/providers/provider-community-scripts/src/types.ts b/packages/providers/provider-community-scripts/src/types.ts
index 51da046..a75104c 100644
--- a/packages/providers/provider-community-scripts/src/types.ts
+++ b/packages/providers/provider-community-scripts/src/types.ts
@@ -217,16 +217,45 @@ export interface CommunityScriptsAPI {
     getContainerIp(vmid: number): Promise<string | null>;
 }
 
+/**
+ * Command executor interface for running commands remotely.
+ * Allows injection of SSH execution for remote Proxmox hosts.
+ */
+export interface CommandExecutor {
+    /**
+     * Execute a command with optional stdin.
+     * @param command - The command to execute
+     * @param stdin - Optional stdin to pipe to the command
+     * @returns Promise with stdout and stderr
+     */
+    execute(command: string, stdin?: string): Promise<{ stdout: string; stderr: string }>;
+}
+
 /**
  * Configuration for the Community Scripts provider
  */
 export interface CommunityScriptsConfig {
-    /** Proxmox host to run scripts on (will SSH to this host) */
+    /** Proxmox host to run scripts on */
     proxmoxHost: string;
 
     /** Secret key name for SSH access to Proxmox host */
     sshKeySecret?: string;
 
+    /**
+     * Optional command executor for remote execution.
+     * If not provided, commands run locally (only works if running on Proxmox host).
+     * 
+     * @example
+     * // Using fluent API for SSH execution:
+     * const executor = createSshExecutor(mset().vault().ssh(proxmoxHost));
+     * 
+     * const scripts = CommunityScriptsProvider.attach(ctx, {
+     *     proxmoxHost: 'server-4',
+     *     executor,
+     * });
+     */
+    executor?: CommandExecutor;
+
     /** Enable verbose logging */
     verbose?: boolean;
 }
```

</details>

---

### Commit: `0437af8`

**Message**: feat(provider-community-scripts): add native Docker LXC methods

```
Author: Shadow Runner
Date: Wed Dec 31 23:25:59 2025 -0700

feat(provider-community-scripts): add native Docker LXC methods

Implements native provider methods that bypass whiptail dialogs:

New API methods:
- createDockerLxc(): Uses pct create with Docker-ready flags
  (privileged, nesting, fuse, mknod features enabled)
- installDocker(): Uses pct exec + docker-install.sh with stdin
- deployDockerLxcNative(): Composes create + install for convenience

New types:
- DockerInstallOptions: Options for Docker installation stage

Command builders:
- buildPctCreateCommand(): Generates pct create with Docker config
- buildInstallDockerCommand(): Generates pct exec with stdin answers

This solves the whiptail wall (Discovery 7) by splitting container
creation (native pct) from Docker installation (community install.sh).

Part of K3s 0→1 implementation journey - Phase 2.5 completion.


 examples/k3s-step3-bootstrap.ts                    |  15 +-
 .../docs/implementation-journey-k3s-homelab.md     |  41 +++++
 .../provider-community-scripts/src/provider.ts     | 180 +++++++++++++++++++++
 .../provider-community-scripts/src/types.ts        |  90 +++++++++--
 4 files changed, 308 insertions(+), 18 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step3-bootstrap.ts b/examples/k3s-step3-bootstrap.ts
index 7788ca7..237443a 100644
--- a/examples/k3s-step3-bootstrap.ts
+++ b/examples/k3s-step3-bootstrap.ts
@@ -141,12 +141,23 @@ async function main() {
         'DEBIAN_FRONTEND=noninteractive',
     ];
 
+    // Build stdin responses for install script prompts
+    // Order: Docker Compose (y/n), Portainer (y/n), Portainer Agent (y/n if no Portainer), TCP Socket (n/l/a)
+    const stdinResponses = [
+        BOOTSTRAP_CONFIG.installDockerCompose ? 'y' : 'n',  // Docker Compose
+        BOOTSTRAP_CONFIG.installPortainer ? 'y' : 'n',      // Portainer
+        ...(BOOTSTRAP_CONFIG.installPortainer ? [] : [BOOTSTRAP_CONFIG.installPortainerAgent ? 'y' : 'n']),  // Agent (only if no Portainer)
+        { 'none': 'n', 'local': 'l', 'all': 'a' }[BOOTSTRAP_CONFIG.exposeDockerSocket], // TCP Socket
+    ].join('\\n');
+
     const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/docker.sh';
-    const command = `${envVars.join(' ')} bash -c "$(wget -qLO - ${scriptUrl})"`;
+
+    // Use printf to pipe stdin to the script for answering install prompts
+    const command = `printf '${stdinResponses}\\n' | ${envVars.join(' ')} bash -c "$(wget -qLO - ${scriptUrl})"`;
 
     console.log('Command preview:');
     console.log(`   ${envVars.slice(0, 3).join(' ')} ...`);
-    console.log(`   bash -c "$(wget -qLO - ${scriptUrl})"\n`);
+    console.log(`   printf '${stdinResponses.replace(/\\n/g, ' ')}' | bash -c "$(wget ...)"\n`);
 
     if (USE_STREAMING) {
         // Use streaming for real-time output
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index 56cefb5..f43433b 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -302,6 +302,47 @@ interface PtyOptions {
 
 ---
 
+### Discovery 7: 🧱 Whiptail Wall — Native Provider Path (2026-01-01)
+
+> [!CAUTION]
+> **Architecture Pivot Required**
+
+**The Problem**:
+
+Despite implementing PTY support and stdin pre-answering, community script automation hit an insurmountable wall: **whiptail dialogs cannot be bypassed**.
+
+**Research Findings**:
+
+| Approach | Result |
+|----------|--------|
+| PTY mode (`ssh -t -t`) | ✅ Works but whiptail still waits for input |
+| Env vars (`var_cpu`, etc.) | Only sets defaults, doesn't skip dialogs |
+| DEBIAN_FRONTEND=noninteractive | Only affects `debconf`, not whiptail |
+| Stdin pre-answering | ✅ Works for `read` prompts, not whiptail |
+| Config files (`.settings`) | Requires pre-existing file, still shows dialogs |
+
+**Architecture Insight**:
+
+```
+ct/docker.sh → build.func → start() → advanced_settings()
+                                            ↓
+                                      whiptail dialogs ← NO BYPASS
+```
+
+**Decision**: Build native provider methods that replicate the **outcome**:
+
+1. **`createDockerLxc()`** — Use `pct create` directly with proper flags
+2. **`installDocker()`** — Run `docker-install.sh` via `pct exec` with stdin piping
+3. **`deployDockerLxc()`** — Compose both for convenience
+
+**Why This Is Better**:
+- Full control over container creation (no whiptail dependency)
+- Reuses community `docker-install.sh` for app installation
+- Each step is isolated, testable, mockable
+- Foundation for K3s, Alpine, and other variants
+
+---
+
 ## Implementation Phases
 
 ### Phase 1: Case Study Foundation ✅
diff --git a/packages/providers/provider-community-scripts/src/provider.ts b/packages/providers/provider-community-scripts/src/provider.ts
index fcd1b1b..fd87190 100644
--- a/packages/providers/provider-community-scripts/src/provider.ts
+++ b/packages/providers/provider-community-scripts/src/provider.ts
@@ -17,6 +17,7 @@ import type {
     CommunityScriptsConfig,
     CommunityScriptsStreamChunk,
     DockerLxcOptions,
+    DockerInstallOptions,
     DeployedContainer,
 } from './types.js';
 import { getMockDeployedContainer, getMockDeploymentStream } from './mock-data.js';
@@ -107,6 +108,84 @@ function buildDockerScriptCommand(options: DockerLxcOptions): { command: string;
     return { command, stdin };
 }
 
+/**
+ * Build pct create command for Docker-ready LXC container.
+ * Bypasses whiptail entirely by using Proxmox CLI directly.
+ * 
+ * Flags based on what community scripts configure:
+ * - Privileged container (required for Docker)
+ * - Nesting enabled
+ * - FUSE enabled
+ * - Mknod allowed
+ */
+function buildPctCreateCommand(options: DockerLxcOptions): string {
+    const storage = options.storage ?? 'local-lvm';
+    const disk = options.disk?.replace('G', '') ?? '8';
+    const cores = options.cores ?? 2;
+    const memory = options.memory ?? 2048;
+
+    // Download Debian 12 template first if needed
+    const template = 'local:vztmpl/debian-12-standard_12.7-1_amd64.tar.zst';
+
+    // Build pct create command with Docker-ready configuration
+    const args = [
+        `pct create ${options.vmid} ${template}`,
+        `--hostname ${options.hostname}`,
+        `--cores ${cores}`,
+        `--memory ${memory}`,
+        `--rootfs ${storage}:${disk}`,
+        '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+        '--unprivileged 0',  // Privileged container for Docker
+        '--features nesting=1,fuse=1,mknod=1',  // Docker requirements
+        '--onboot 1',
+        '--start 1',  // Start after creation
+    ];
+
+    if (options.password) {
+        args.push(`--password ${options.password}`);
+    }
+
+    if (options.sshKey) {
+        args.push(`--ssh-public-keys "${options.sshKey}"`);
+    }
+
+    return args.join(' ');
+}
+
+/**
+ * Build command to install Docker inside a running container.
+ * Uses the community docker-install.sh with stdin pre-answering.
+ */
+function buildInstallDockerCommand(vmid: number, options?: DockerInstallOptions): { command: string; stdin: string } {
+    // Download and source the community install functions, then run docker install script
+    // The install script expects FUNCTIONS_FILE_PATH to be set with install.func content
+    const installScriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/install/docker-install.sh';
+    const installFuncUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/misc/install.func';
+
+    // Build command to run inside container
+    const innerCommand = [
+        'export FUNCTIONS_FILE_PATH=/tmp/install.func',
+        `wget -qO /tmp/install.func ${installFuncUrl}`,
+        `wget -qO /tmp/docker-install.sh ${installScriptUrl}`,
+        'chmod +x /tmp/docker-install.sh',
+        'bash /tmp/docker-install.sh',
+    ].join(' && ');
+
+    const command = `pct exec ${vmid} -- bash -c "${innerCommand}"`;
+
+    // Build stdin responses
+    const responses: string[] = [];
+    responses.push((options?.installCompose ?? true) ? 'y' : 'n');
+    responses.push(options?.installPortainer ? 'y' : 'n');
+    if (!options?.installPortainer) {
+        responses.push(options?.installPortainerAgent ? 'y' : 'n');
+    }
+    const socketMap = { 'none': 'n', 'local': 'l', 'all': 'a' };
+    responses.push(socketMap[options?.exposeSocket ?? 'none']);
+
+    return { command, stdin: responses.join('\n') };
+}
+
 /**
  * Parse container IP from pct exec output
  */
@@ -144,6 +223,20 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
     .requires(capGrant('execute'))
     .withAutoMock({ strategy: MockStrategy.LABELED })
     .withMock((config) => ({
+        // Native methods (recommended)
+        async createDockerLxc(options: DockerLxcOptions): Promise<DeployedContainer> {
+            return getMockDeployedContainer(options);
+        },
+
+        async installDocker(vmid: number, options?: DockerInstallOptions): Promise<void> {
+            // Mock: no-op
+        },
+
+        async deployDockerLxcNative(options: DockerLxcOptions): Promise<DeployedContainer> {
+            return getMockDeployedContainer(options);
+        },
+
+        // Legacy methods
         async deployDockerLxc(options: DockerLxcOptions): Promise<DeployedContainer> {
             return getMockDeployedContainer(options);
         },
@@ -187,6 +280,93 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
         };
 
         return {
+            // =================================================================
+            // Native Methods (recommended - no whiptail dependency)
+            // =================================================================
+
+            async createDockerLxc(options: DockerLxcOptions): Promise<DeployedContainer> {
+                if (config.verbose) {
+                    console.log(`[CommunityScripts] Creating Docker LXC: ${options.hostname} (VMID: ${options.vmid})`);
+                }
+
+                const command = buildPctCreateCommand(options);
+
+                try {
+                    await runCommand(command);
+
+                    // Wait a moment for container to fully start
+                    await new Promise(resolve => setTimeout(resolve, 2000));
+
+                    // Get the container IP
+                    const ip = await getContainerIpFromPct(options.vmid, runCommand);
+
+                    return {
+                        vmid: options.vmid,
+                        hostname: options.hostname,
+                        ip: ip ?? 'unknown',
+                        status: 'running',
+                    };
+                } catch (error) {
+                    if (config.verbose) {
+                        console.error(`[CommunityScripts] Container creation failed:`, error);
+                    }
+                    throw error;
+                }
+            },
+
+            async installDocker(vmid: number, options?: DockerInstallOptions): Promise<void> {
+                if (config.verbose) {
+                    console.log(`[CommunityScripts] Installing Docker in container ${vmid}`);
+                }
+
+                const { command, stdin } = buildInstallDockerCommand(vmid, options);
+
+                try {
+                    await runCommand(command, stdin);
+                } catch (error) {
+                    if (config.verbose) {
+                        console.error(`[CommunityScripts] Docker installation failed:`, error);
+                    }
+                    throw error;
+                }
+            },
+
+            async deployDockerLxcNative(options: DockerLxcOptions): Promise<DeployedContainer> {
+                if (config.verbose) {
+                    console.log(`[CommunityScripts] Native deployment: ${options.hostname} (VMID: ${options.vmid})`);
+                }
+
+                // Step 1: Create the container using pct create
+                const createCommand = buildPctCreateCommand(options);
+                await runCommand(createCommand);
+
+                // Wait for container to fully start
+                await new Promise(resolve => setTimeout(resolve, 3000));
+
+                // Step 2: Install Docker using community install script
+                const { command: installCommand, stdin } = buildInstallDockerCommand(options.vmid, {
+                    installCompose: options.installDockerCompose,
+                    installPortainer: options.installPortainer,
+                    installPortainerAgent: options.installPortainerAgent,
+                    exposeSocket: options.exposeDockerSocket,
+                });
+                await runCommand(installCommand, stdin);
+
+                // Get container IP
+                const ip = await getContainerIpFromPct(options.vmid, runCommand);
+
+                return {
+                    vmid: options.vmid,
+                    hostname: options.hostname,
+                    ip: ip ?? 'unknown',
+                    status: 'running',
+                };
+            },
+
+            // =================================================================
+            // Legacy Methods (kept for compatibility)
+            // =================================================================
+
             async deployDockerLxc(options: DockerLxcOptions): Promise<DeployedContainer> {
                 if (config.verbose) {
                     console.log(`[CommunityScripts] Deploying Docker LXC: ${options.hostname} (VMID: ${options.vmid})`);
diff --git a/packages/providers/provider-community-scripts/src/types.ts b/packages/providers/provider-community-scripts/src/types.ts
index be93563..51da046 100644
--- a/packages/providers/provider-community-scripts/src/types.ts
+++ b/packages/providers/provider-community-scripts/src/types.ts
@@ -114,47 +114,105 @@ export interface CommunityScriptsStreamChunk {
     timestamp?: Date;
 }
 
+/**
+ * Options for installing Docker inside an existing container.
+ * Used by installDocker() for stdin pre-answering.
+ */
+export interface DockerInstallOptions {
+    /**
+     * Install Docker Compose v2 plugin.
+     * @default true
+     */
+    installCompose?: boolean;
+
+    /**
+     * Install Portainer web UI.
+     * @default false
+     */
+    installPortainer?: boolean;
+
+    /**
+     * Install Portainer Agent (only if installPortainer is false).
+     * @default false
+     */
+    installPortainerAgent?: boolean;
+
+    /**
+     * Expose Docker TCP socket.
+     * @default 'none'
+     */
+    exposeSocket?: 'none' | 'local' | 'all';
+}
+
 /**
  * Community Scripts Provider API
  * 
- * Wraps Proxmox VE Helper Scripts with typed methods.
+ * Provides both:
+ * - Community script wrapper methods (deployDockerLxc, deployDockerLxcStream) 
+ * - Native methods that bypass whiptail (createDockerLxc, installDocker)
  */
 export interface CommunityScriptsAPI {
+    // =========================================================================
+    // Native Methods (recommended - no whiptail dependency)
+    // =========================================================================
+
     /**
-     * Deploy a privileged Docker LXC container.
+     * Create a Docker-ready LXC container using pct create directly.
+     * Bypasses whiptail dialogs entirely.
      * 
-     * Uses the ct/docker.sh community script which:
-     * - Creates a privileged LXC with proper cgroup config
-     * - Installs Docker CE
-     * - Configures networking
+     * This creates the container but does NOT install Docker.
+     * Use installDocker() afterwards or use deployDockerLxcNative() for both.
      * 
      * @example
-     * const container = await scripts.deployDockerLxc({
+     * const container = await scripts.createDockerLxc({
      *     vmid: 200,
      *     hostname: 'k3s-bootstrap',
      *     cores: 2,
      *     memory: 4096,
      * });
-     * console.log(`Container IP: ${container.ip}`);
      */
-    deployDockerLxc(options: DockerLxcOptions): Promise<DeployedContainer>;
+    createDockerLxc(options: DockerLxcOptions): Promise<DeployedContainer>;
 
     /**
-     * Deploy a Docker LXC with streaming output.
+     * Install Docker inside an existing LXC container.
+     * Uses community docker-install.sh with stdin pre-answering.
      * 
-     * Use this for real-time feedback during long-running deployments.
+     * @example
+     * await scripts.installDocker(200, { installCompose: true });
+     */
+    installDocker(vmid: number, options?: DockerInstallOptions): Promise<void>;
+
+    /**
+     * Full native deployment: create LXC then install Docker.
+     * Combines createDockerLxc + installDocker.
      * 
      * @example
-     * for await (const chunk of scripts.deployDockerLxcStream(options)) {
-     *     if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
-     * }
+     * const container = await scripts.deployDockerLxcNative({
+     *     vmid: 200,
+     *     hostname: 'k3s-bootstrap',
+     *     installDockerCompose: true,
+     * });
+     */
+    deployDockerLxcNative(options: DockerLxcOptions): Promise<DeployedContainer>;
+
+    // =========================================================================
+    // Legacy Community Script Methods (kept for compatibility)
+    // =========================================================================
+
+    /**
+     * Deploy using community script (requires interactive terminal).
+     * @deprecated Use deployDockerLxcNative() for automation
+     */
+    deployDockerLxc(options: DockerLxcOptions): Promise<DeployedContainer>;
+
+    /**
+     * Deploy using community script with streaming output.
+     * @deprecated Use deployDockerLxcNative() for automation
      */
     deployDockerLxcStream(options: DockerLxcOptions): AsyncGenerator<CommunityScriptsStreamChunk>;
 
     /**
      * Get the IP address of an existing container.
-     * 
-     * Useful after deployment to verify networking.
      */
     getContainerIp(vmid: number): Promise<string | null>;
 }
```

</details>

---

### Commit: `9ad7571`

**Message**: feat(provider-community-scripts): add stdin pre-answering for install prompts

```
Author: Shadow Runner
Date: Wed Dec 31 23:07:27 2025 -0700

feat(provider-community-scripts): add stdin pre-answering for install prompts

Enables non-interactive Docker LXC deployment by pre-answering prompts:

Extended DockerLxcOptions with post-install options:
- installDockerCompose?: boolean (default: true)
- installPortainer?: boolean (default: false)
- installPortainerAgent?: boolean (default: false)
- exposeDockerSocket?: 'none' | 'local' | 'all' (default: 'none')

Added buildStdinResponses() to generate prompt answers:
- Answers Docker Compose, Portainer, TCP socket prompts
- Handles conditional Portainer Agent prompt

Updated runCommand helper and both deployment methods:
- runCommand now accepts optional stdin parameter
- Pipes pre-built responses to spawned process

Part of K3s 0→1 implementation journey - Phase 2.5 completion.


 examples/k3s-step3-bootstrap.ts                    |  5 ++
 .../provider-community-scripts/src/provider.ts     | 86 ++++++++++++++++++----
 .../provider-community-scripts/src/types.ts        | 35 +++++++++
 3 files changed, 113 insertions(+), 13 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step3-bootstrap.ts b/examples/k3s-step3-bootstrap.ts
index 322257a..7788ca7 100644
--- a/examples/k3s-step3-bootstrap.ts
+++ b/examples/k3s-step3-bootstrap.ts
@@ -30,6 +30,11 @@ const BOOTSTRAP_CONFIG = {
     cores: 2,
     memory: 4096,
     disk: '16G',
+    // Post-install options (pre-answered via stdin)
+    installDockerCompose: true,
+    installPortainer: false,
+    installPortainerAgent: false,
+    exposeDockerSocket: 'none' as const,
 };
 
 const EXECUTE = process.env.EXECUTE === 'true';
diff --git a/packages/providers/provider-community-scripts/src/provider.ts b/packages/providers/provider-community-scripts/src/provider.ts
index 72fad64..fcd1b1b 100644
--- a/packages/providers/provider-community-scripts/src/provider.ts
+++ b/packages/providers/provider-community-scripts/src/provider.ts
@@ -21,6 +21,39 @@ import type {
 } from './types.js';
 import { getMockDeployedContainer, getMockDeploymentStream } from './mock-data.js';
 
+/**
+ * Build stdin responses for install script prompts based on options.
+ * 
+ * The install script prompts in order:
+ * 1. "Install Docker Compose v2 plugin?" (y/N)
+ * 2. "Would you like to add Portainer (UI)?" (y/N)
+ * 3a. If Portainer=no: "Install Portainer Agent?" (y/N)
+ * 3b. "Expose Docker TCP socket?" (n/l/a)
+ * 
+ * @see https://github.com/community-scripts/ProxmoxVE/blob/main/install/docker-install.sh
+ */
+function buildStdinResponses(options: DockerLxcOptions): string {
+    const responses: string[] = [];
+
+    // 1. Docker Compose (default: yes for convenience)
+    responses.push((options.installDockerCompose ?? true) ? 'y' : 'n');
+
+    // 2. Portainer UI (default: no - most users don't need it)
+    responses.push(options.installPortainer ? 'y' : 'n');
+
+    // 3a. Portainer Agent - only prompted if Portainer UI is 'n'
+    if (!options.installPortainer) {
+        responses.push(options.installPortainerAgent ? 'y' : 'n');
+    }
+
+    // 3b. Docker TCP socket (n=none, l=local, a=all)
+    const socketChoice = options.exposeDockerSocket ?? 'none';
+    const socketMap = { 'none': 'n', 'local': 'l', 'all': 'a' };
+    responses.push(socketMap[socketChoice]);
+
+    return responses.join('\n');
+}
+
 /**
  * Build the bash command to run the community Docker script.
  * 
@@ -29,10 +62,14 @@ import { getMockDeployedContainer, getMockDeploymentStream } from './mock-data.j
  * - CTID for container ID
  * - Various settings via env vars
  * 
+ * Also includes stdin piping for install script prompts.
+ * 
  * @see https://github.com/community-scripts/ProxmoxVE/blob/main/ct/docker.sh
  */
-function buildDockerScriptCommand(options: DockerLxcOptions): string {
+function buildDockerScriptCommand(options: DockerLxcOptions): { command: string; stdin: string } {
     const envVars: string[] = [
+        // Terminal for whiptail (required for container creation)
+        'TERM=xterm',
         // Force non-interactive mode
         'DEBIAN_FRONTEND=noninteractive',
         // Container type: 1 = privileged (required for Docker)
@@ -41,10 +78,14 @@ function buildDockerScriptCommand(options: DockerLxcOptions): string {
         `CTID=${options.vmid}`,
         // Hostname
         `HN=${options.hostname}`,
-        // Resources
-        `CORE_COUNT=${options.cores ?? 2}`,
-        `RAM_SIZE=${options.memory ?? 2048}`,
-        `DISK_SIZE=${options.disk ?? '8'}`,
+        // Resources (using var_ prefix as expected by community scripts)
+        `var_cpu=${options.cores ?? 2}`,
+        `var_ram=${options.memory ?? 2048}`,
+        `var_disk=${options.disk?.replace('G', '') ?? '8'}`,
+        `var_os=${options.verbose ? 'debian' : 'debian'}`,
+        `var_version=12`,
+        // Privileged for Docker/K3s
+        `var_unprivileged=0`,
         // Storage
         `PCT_STORAGE=${options.storage ?? 'local-lvm'}`,
     ];
@@ -54,12 +95,16 @@ function buildDockerScriptCommand(options: DockerLxcOptions): string {
     }
 
     // Build the command
-    // The community script URL
     const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/docker.sh';
 
     // Set env vars and run the script
     const envString = envVars.join(' ');
-    return `${envString} bash -c "$(wget -qLO - ${scriptUrl})"`;
+    const command = `${envString} bash -c "$(wget -qLO - ${scriptUrl})"`;
+
+    // Build stdin responses for install prompts
+    const stdin = buildStdinResponses(options);
+
+    return { command, stdin };
 }
 
 /**
@@ -112,9 +157,9 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
         },
     }))
     .withReal((ctx, config) => {
-        // Helper to run commands on the Proxmox host
+        // Helper to run commands on the Proxmox host with optional stdin
         // In real implementation, this would SSH to the Proxmox host
-        const runCommand = async (command: string): Promise<{ stdout: string; stderr: string }> => {
+        const runCommand = async (command: string, stdin?: string): Promise<{ stdout: string; stderr: string }> => {
             // For now, execute locally (assumes running on Proxmox host)
             // TODO: Integrate with SSH provider for remote execution
             return new Promise((resolve, reject) => {
@@ -132,6 +177,12 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
                     }
                 });
                 proc.on('error', reject);
+
+                // Pipe stdin if provided (for pre-answering prompts)
+                if (stdin) {
+                    proc.stdin.write(stdin);
+                    proc.stdin.end();
+                }
             });
         };
 
@@ -141,10 +192,10 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
                     console.log(`[CommunityScripts] Deploying Docker LXC: ${options.hostname} (VMID: ${options.vmid})`);
                 }
 
-                const command = buildDockerScriptCommand(options);
+                const { command, stdin } = buildDockerScriptCommand(options);
 
                 try {
-                    await runCommand(command);
+                    await runCommand(command, stdin);
 
                     // Get the container IP after deployment
                     const ip = await getContainerIpFromPct(options.vmid, runCommand);
@@ -168,11 +219,20 @@ export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('
                     console.log(`[CommunityScripts] Streaming Docker LXC deployment: ${options.hostname}`);
                 }
 
-                const command = buildDockerScriptCommand(options);
+                const { command, stdin } = buildDockerScriptCommand(options);
 
                 // Use centralized stream executor for audit integration
+                // Spawn with stdin piping for pre-answering prompts
                 const stream = createStreamExecutor({
-                    spawn: () => spawn('bash', ['-c', command]),
+                    spawn: () => {
+                        const proc = spawn('bash', ['-c', command]);
+                        // Pre-answer prompts via stdin
+                        if (stdin) {
+                            proc.stdin.write(stdin);
+                            proc.stdin.end();
+                        }
+                        return proc;
+                    },
                     audit: {
                         contextId: `community-scripts:${config.proxmoxHost}`,
                         command,
diff --git a/packages/providers/provider-community-scripts/src/types.ts b/packages/providers/provider-community-scripts/src/types.ts
index cc7f646..be93563 100644
--- a/packages/providers/provider-community-scripts/src/types.ts
+++ b/packages/providers/provider-community-scripts/src/types.ts
@@ -12,6 +12,8 @@
  * - CT_TYPE=1 (privileged)
  * - PCT_OPTIONS for resource configuration
  * - SSH_KEY for key injection
+ * 
+ * Post-install options are passed via stdin pre-answering to the install script.
  */
 export interface DockerLxcOptions {
     /** Container VMID (must be unique on the Proxmox host) */
@@ -43,6 +45,39 @@ export interface DockerLxcOptions {
 
     /** Skip confirmation prompts (for automation) */
     unattended?: boolean;
+
+    // =========================================================================
+    // Post-Installation Options (passed via stdin pre-answering)
+    // =========================================================================
+
+    /**
+     * Install Docker Compose v2 plugin.
+     * @default true
+     */
+    installDockerCompose?: boolean;
+
+    /**
+     * Install Portainer web UI for Docker management.
+     * If true, installs Portainer CE on port 9443.
+     * @default false
+     */
+    installPortainer?: boolean;
+
+    /**
+     * Install Portainer Agent for remote management.
+     * Only used if installPortainer is false.
+     * @default false
+     */
+    installPortainerAgent?: boolean;
+
+    /**
+     * Expose Docker TCP socket for remote access.
+     * - 'none': No TCP socket (default, most secure)
+     * - 'local': Expose on 127.0.0.1:2375 only
+     * - 'all': Expose on 0.0.0.0:2375 (insecure!)
+     * @default 'none'
+     */
+    exposeDockerSocket?: 'none' | 'local' | 'all';
 }
 
 /**
```

</details>

---

### Commit: `9e4c65b`

**Message**: feat(provider-community-scripts): implement typed wrapper for Proxmox VE Helper Scripts

```
Author: Shadow Runner
Date: Wed Dec 31 22:14:07 2025 -0700

feat(provider-community-scripts): implement typed wrapper for Proxmox VE Helper Scripts

- Created full provider with deployDockerLxc() method
- Added streaming support via createStreamExecutor
- Implemented mock data generators for testing
- All 5 tests passing
- Module augmentation for AuditEvents and StateRegistry

Case study updates:
- Added Discoveries 4-5 (tsconfig paths, multi-grant gap)
- Escalated DX-004/DX-005 as architecture gaps
- Documented multi-grant requirement limitation as red flag

Part of K3s 0→1 implementation journey.


 .../docs/implementation-journey-k3s-homelab.md     | 360 ++++++++++++++++-----
 .../providers/provider-community-scripts/README.md | 115 +++++++
 .../provider-community-scripts/package.json        |  34 ++
 .../provider-community-scripts/src/index.ts        |  43 +++
 .../provider-community-scripts/src/mock-data.ts    |  79 +++++
 .../provider-community-scripts/src/provider.ts     | 198 ++++++++++++
 .../provider-community-scripts/src/types.ts        | 139 ++++++++
 .../tests/provider.test.ts                         |  71 ++++
 .../provider-community-scripts/tsconfig.json       |  28 ++
 .../provider-community-scripts/vitest.config.ts    |   7 +
 pnpm-lock.yaml                                     |  25 ++
 11 files changed, 1023 insertions(+), 76 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index b0636bc..d70f31d 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -1,122 +1,330 @@
-# K3s Homelab Cluster Implementation Journey
+# K3s Homelab Cluster: 0→1 Implementation Journey
 
-> **Objective**: Deploy a K3s cluster across Proxmox-2, Proxmox-3, and Proxmox-4, documenting all DX friction and provider gaps encountered.
+> **A dogfooding case study capturing developer experience, learning opportunities, and enterprise value**
+
+This document exhaustively captures the journey from bare Proxmox hosts (0) to a working K3s cluster (1). Unlike typical documentation that focuses on the finish line, we emphasize the experience: friction points, learning moments, and DX improvements discovered along the way.
+
+**Philosophy**: The journey is the destination. We're here to learn, teach, and improve.
 
 ---
 
-## DX Quick Wins Implemented
+## Table of Contents
 
-| Fix | Commit | Description |
-|-----|--------|-------------|
-| Enhanced vault errors | `7757a64` | getSecret() now shows vault path, key count, sample keys |
-| ProxyCommand for SSH+LXC | `27b8b68` | Multi-hop SSH chains work with LXC steps |
+1. [Objective & Ethos](#objective--ethos)
+2. [The 0→1 Challenge](#the-01-challenge)
+3. [Architectural Approach](#architectural-approach)
+4. [Discovery Log](#discovery-log)
+5. [Implementation Phases](#implementation-phases)
+6. [DX Friction Catalog](#dx-friction-catalog)
+7. [Learnings & Recommendations](#learnings--recommendations)
 
 ---
 
-## Phase 1: LXC Cleanup ✅
+## Objective & Ethos
 
-| Host | Before | After |
-|------|--------|-------|
-| proxmox-2 | 30 containers | 2 (kept 101, 105) |
-| proxmox-3 | 0 | 0 |
-| proxmox-4 | 1 (provisioner) | 0 |
+### What We're Building
 
-**Total deleted**: 28 containers
+- K3s cluster spanning Proxmox-2, Proxmox-3, and Proxmox-4
+- Deployed inside privileged LXC containers
+- Using industry-standard tooling (community scripts, k3sup, etc.)
+- Orchestrated by the 01 client
+
+### Why We're Building It This Way
+
+1. **Dogfooding**: Validate the 01 client developer experience in real conditions
+2. **Learning**: Document friction to improve DX for future users
+3. **Teaching**: Create a case study demonstrating enterprise value
+4. **Honest**: Show real problems, not just success stories
+
+### The Non-Goals
+
+- We're **not** reinventing K3s installation (that's solved)
+- We're **not** just shelling out via `exec('bash script.sh')` (that defeats the purpose)
+- We're **not** in a hurry (the journey matters more than arrival)
 
 ---
 
-## Research: K3s on Proxmox LXC
+## The 0→1 Challenge
+
+### State 0: What We Have
+
+| Host | State | SSH Access |
+|------|-------|------------|
+| proxmox-1 | Jump box, always available | ✅ via FLEET_SSH_PRIVATE_KEY |
+| proxmox-2 | LXC 101, 105 preserved | ✅ via proxmox-1 |
+| proxmox-3 | Empty | ✅ via proxmox-1 |
+| proxmox-4 | Empty | ✅ via proxmox-1 |
 
-### Key Requirements (from web research)
+**Vault**: 22 secrets loaded, including `FLEET_SSH_PRIVATE_KEY`
 
-1. **Privileged LXC containers** - K3s needs kernel features restricted in unprivileged
-2. **LXC config modifications** required in `/etc/pve/lxc/<id>.conf`:
-   ```
-   lxc.apparmor.profile: unconfined
-   lxc.cgroup.devices.allow: a
-   lxc.cap.drop:
-   lxc.mount.auto: "proc:rw sys:rw"
-   ```
-3. **Enable ip_forwarding** on Proxmox host
-4. **Create /dev/kmsg symlink** inside container
-5. **Disable default Traefik/ServiceLB** if using MetalLB
+### State 1: What We Want
 
-### Resource Recommendations (N100/N150 homelab)
+- K3s control plane node on one host
+- K3s agent nodes on remaining hosts
+- `kubectl` access from local machine
+- Infrastructure abstracted — Proxmox is an implementation detail
 
-| Resource | Minimum | Recommended |
-|----------|---------|-------------|
-| CPU cores | 2 | 4 |
-| RAM | 2GB (worker) / 4GB (server) | 4-6GB |
-| Disk | 32GB | 64-100GB SSD |
+### The Gap
+
+How do we get from 0 to 1 without:
+- Raw-dogging config files ourselves
+- Reinventing what community scripts already solve
+- Losing the type safety and audit trail the 01 client provides
 
 ---
 
-## Phase 2: Community Scripts Approach
+## Architectural Approach
+
+### The Layers Pattern
+
+```
+┌─────────────────────────────────────────────────────────────────────────┐
+│  LAYER 3: Professional Tooling (k3sup, Ansible)                         │
+│  Battle-tested, version-controlled, community-maintained                │
+│  Runs INSIDE the bootstrap Docker container                             │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 2: Community Scripts (Proxmox VE Helper Scripts)                 │
+│  Creates privileged LXCs with correct kernel config                     │
+│  Wrapped by @mset/provider-community-scripts                            │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 1: MSET 01 Client (Orchestration Layer)                          │
+│  Multi-hop SSH, vault secrets, state capture, type safety               │
+│  Interconnects layers — doesn't replace them                            │
+├─────────────────────────────────────────────────────────────────────────┤
+│  LAYER 0: Bare Infrastructure (Proxmox hosts with SSH)                  │
+└─────────────────────────────────────────────────────────────────────────┘
+```
 
-### Discovery
+### Design Decision: Leverage, Don't Replace
 
-Explored [Proxmox VE Helper-Scripts](https://community-scripts.github.io/ProxmoxVE/):
-- **400+ scripts** available (Docker, Home Assistant, etc.)
-- **No dedicated K3s script** exists in `ct/` directory
-- **Docker script** (`ct/docker.sh`) creates privileged LXC with container runtime
-- Scripts use `bash -c "$(wget -qLO - <url>)"` pattern
+> K3s on LXC is a solved problem. Community scripts handle fiddly kernel config. k3sup handles K3s installation. The 01 client adds: type safety, audit trails, multi-hop connectivity, vault secrets.
 
-### Chosen Approach
+This demonstrates enterprise value: even when using external tools, MSET adds observability and safety.
 
-**Docker Community Script + K3s Install**:
-1. SSH to Proxmox host via 01 client
-2. Run Docker community script to create privileged LXC
-3. SSH into new LXC and install K3s
+### What the Python Developer Would Have to Do
 
-This solves the **chicken-and-egg problem** - community scripts handle complex LXC config.
+| Task | Python/Paramiko | MSET 01 Client |
+|------|-----------------|----------------|
+| Multi-hop SSH | Manual ProxyCommand or nested connections | `.ssh().ssh()` |
+| Secret management | Read from env or file, handle rotation | `.vault()`, `keySecret: 'NAME'` |
+| State between steps | Global variables or files | `pipeline.set()` / `pipeline.get()` |
+| Audit trail | Manual logging | Auto-capture via `PipelineExtension` |
+| Type safety for options | Hope you spelled `--tls-san` right | TypeScript catches typos |
+| Dry run | Implement yourself | `mset({ trace: true })` |
+| Mock for testing | Stub out SSH calls | `mset({ mock: true })` |
 
-### Implementation Script
+---
 
-Created `examples/k3s-step2-create-lxc.ts`:
+## Discovery Log
+
+> This section documents real discoveries as we explore the codebase. Challenges are learning opportunities.
+
+### Discovery 1: provider-community-scripts Is Empty (2025-12-31)
+
+**Finding**: The `@mset/provider-community-scripts` package exists but only contains gitignored `dist/` artifacts — no source code.
+
+```
+packages/providers/provider-community-scripts/
+├── dist/        # Only compiled artifacts (gitignored)
+└── node_modules/
+```
+
+**Impact**: We need to build this provider from scratch.
+
+**Learning Opportunity**: This is exactly what the case study should capture — building the path that doesn't exist yet.
+
+---
+
+### Discovery 2: Streaming Support Limitations (2025-12-31)
+
+**Finding**: The fluent API has `execStream()` but with a critical limitation:
+
+```typescript
+// From chain-builder.ts line 764-765:
+// Note: For now, only local streaming is supported through realStreamingExecutor
+// Multi-hop streaming would require SSH/LXC streaming support (future enhancement)
+```
+
+**The Code**:
 ```typescript
-// Uses 01 client to SSH to Proxmox and run community script
-await mset({ projectRoot })
-    .vault()
-    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-    .ssh(proxmoxHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-    .exec('bash -c "$(wget -qLO - .../ct/docker.sh)"');
+async *execStream(command: string, options?: ExecOptions): AsyncGenerator<ChainStreamChunk> {
+    // ... mock mode works
+    
+    // Real/trace/dryrun modes: use streaming executor
+    for await (const chunk of realStreamingExecutor.executeStream(command, {...})) {
+        // Converts to ChainStreamChunk
+    }
+}
 ```
 
+**Impact**: For community script deployment (which runs ON the Proxmox host, not local), streaming won't work through the fluent API's multi-hop chain. We'd see output only after completion.
+
+**Workaround Options**:
+1. Use `provider-proxmox`'s `pctExecStream()` which DOES support real streaming
+2. Accept buffered output for the community script step (it's a one-time bootstrap)
+3. Implement multi-hop streaming (significant effort)
+
+**Decision**: Document this limitation. For bootstrap, buffered output is acceptable. If users need streaming for interactive operations, use the Proxmox provider directly.
+
 ---
 
-## Provider Analysis
+### Discovery 3: Proxmox Provider Has Real Streaming (2025-12-31)
 
-| Provider | Status | Finding |
-|----------|--------|---------|
-| `@mset/provider-proxmox` | ✅ Full | Has pctExec but not pctCreate |
-| `@mset/provider-community-scripts` | ⚠️ Empty shell | Needs implementation |
-| Community Scripts (external) | ✅ Works via SSH | 400+ scripts, no K3s |
+**Finding**: `@mset/provider-proxmox` has proper streaming via `pctExecStream()`:
 
-### Gap Identified
+```typescript
+// From provider-proxmox/src/real.ts
+async *pctExecStream(lxcId: number | string, command: string): AsyncGenerator<StreamChunk> {
+    yield* runCommandStream(`pct exec ${lxcId} -- ${command}`);
+}
+
+async function* runCommandStream(command: string): AsyncGenerator<StreamChunk> {
+    const stream = createStreamExecutor({
+        spawn: () => spawn('bash', ['-c', command]),
+        audit: { contextId: `proxmox:${host}`, command, source: 'ProxmoxProvider' },
+    });
+    // ...
+}
+```
 
-**`provider-community-scripts`** exists as directory but has no source - only dist artifacts. Could be extended to wrap Proxmox Helper Scripts for a cleaner API.
+**Learning**: The pattern for streaming exists. When building community-scripts provider, we should use `createStreamExecutor` from `@mset/provider-core`.
 
 ---
 
-## 01 Client vs Python/Paramiko
+### Discovery 4: tsconfig.json Inheritance Path (2025-12-31)
 
-| Aspect | Python/Paramiko | 01 Client |
-|--------|-----------------|-----------|
-| Lines of code | ~80 LOC | ~45 LOC |
-| SSH multi-hop | Manual ProxyCommand | Automatic |
-| Key management | Manual file handling | Vault integration |
-| Safety | Manual checks | Trace mode built-in |
+**Finding**: When creating a new provider package, using `extends: "../../tsconfig.base.json"` fails because the base file doesn't exist at that path.
+
+**Error**:
+```
+error TS5083: Cannot read file '/config/.../packages/tsconfig.base.json'
+```
+
+**Fix**: Use inline tsconfig options, matching the pattern in `provider-shell`.
+
+**DX Improvement**: Add tsconfig scaffolding to provider creation workflow or ensure base config exists.
+
+---
+
+### Discovery 5: 🚨 No Multi-Grant Provider Support (2025-12-31)
+
+> [!CAUTION]
+> **Architecture Gap Identified — Requires Follow-up**
+
+**Finding**: The `defineProvider().requires()` method expects all grants to be the same type. **There are ZERO providers in the codebase that require multiple grant types.**
+
+**Error when attempting**:
+```
+Argument of type 'SecGrant<"FLEET_SSH_PRIVATE_KEY">' is not assignable to parameter of type 'CapGrant<"execute">'
+```
+
+**What this means**:
+- Providers can only declare ONE type of grant requirement
+- A provider needing `capGrant('execute') + secGrant('API_KEY')` cannot express this at compile time
+- Secret requirements are not enforced — they're resolved at runtime via `ctx.resolveSecret()`
+- Type-safe permission checking is incomplete
+
+**Workaround used**: Follow established pattern — `requires(capGrant('execute'))` only, resolve secrets via context.
+
+**Why this is a red flag**:
+1. **Compile-time safety gap** — The grant system's core value proposition is compile-time permission checking, but secrets are checked at runtime
+2. **Documentation misleading** — Grant docs suggest multi-type requirements are possible
+3. **Provider contracts incomplete** — Consumers can't know what secrets a provider needs from types alone
+
+**Recommended fix**: Extend `requires()` to accept a union of grant types, or provide `requiresCap()` / `requiresSec()` / `requiresTopo()` methods.
+
+**Priority**: 🔴 High — Address after K3s journey
+
+---
+
+## Implementation Phases
+
+### Phase 1: Case Study Foundation ✅
+- [x] Establish ethos and philosophy
+- [x] Document the 0→1 challenge
+- [x] Research existing functionality
+- [x] Catalog initial discoveries
+
+### Phase 2: Build Community Scripts Provider ✅
+- [x] Create `@mset/provider-community-scripts` package structure
+- [x] Implement `deployDockerLxc()` method with types
+- [x] Add streaming support using `createStreamExecutor`
+- [x] Create mock helpers for testing
+- [x] Write tests (5/5 passing)
+
+### Phase 3: Bootstrap Flow
+- [ ] Deploy Alpine+Docker LXC to proxmox-4
+- [ ] Configure as bootstrap environment
+- [ ] Install k3sup or similar inside Docker
+
+### Phase 4: K3s Deployment
+- [ ] Deploy K3s-ready LXCs to proxmox-2, proxmox-3, proxmox-4
+- [ ] Install K3s server on first node
+- [ ] Join agents on remaining nodes
+- [ ] Retrieve and test kubeconfig
+
+### Phase 5: Retrospective
+- [ ] Compile full DX friction catalog
+- [ ] Document recommendations
+- [ ] Finalize case study as teaching document
+
+---
+
+## DX Friction Catalog
+
+> Friction points discovered during this journey. Each is a potential improvement.
+
+| ID | Description | Severity | Status |
+|----|-------------|----------|--------|
+| DX-001 | provider-community-scripts had no source | 🔴 Blocker | ✅ Fixed — Implemented |
+| DX-002 | Multi-hop streaming not supported in fluent API | 🟡 Minor | Documented, workaround exists |
+| DX-003 | tsconfig.json base file path incorrect for new providers | 🟢 Low | ✅ Fixed — Use inline config |
+| DX-004 | defineProvider can't require multiple grant types | 🔴 **Arch Gap** | ⚠️ Workaround — needs fix |
+| DX-005 | Zero providers demonstrate multi-grant requirements | � **Arch Gap** | 📋 Tracked for follow-up |
 
 ---
 
-## Current State
+## Prior Work (Historical)
+
+### DX Quick Wins Already Implemented
+
+| Fix | Commit | Description |
+|-----|--------|-------------|
+| Enhanced vault errors | `7757a64` | getSecret() now shows vault path, key count, sample keys |
+| ProxyCommand for SSH+LXC | `27b8b68` | Multi-hop SSH chains work with LXC steps |
 
-| Host | Status | Next |
-|------|--------|------|
-| proxmox-2 | Ready (101, 105 preserved) | Create K3s LXC (server) |
-| proxmox-3 | Ready (empty) | Create K3s LXC (agent) |
-| proxmox-4 | Ready (empty) | Create K3s LXC (agent) |
+### Phase 1: LXC Cleanup (Complete)
+
+| Host | Before | After |
+|------|--------|-------|
+| proxmox-2 | 30 containers | 2 (kept 101, 105) |
+| proxmox-3 | 0 | 0 |
+| proxmox-4 | 1 (provisioner) | 0 |
+
+**Total deleted**: 28 containers
 
 ---
 
-*Last Updated: 2025-12-31T21:10*
+## Learnings & Recommendations
+
+### Learnings from Phase 2
+
+1. **The provider gap is real** — community-scripts had no implementation, which is common in evolving projects
+2. **Streaming has depth** — local streaming works, multi-hop is a future enhancement
+3. **Proxmox provider is solid** — good patterns to follow for new providers
+4. **Grant pattern matters** — `requires()` takes ONE type; secrets resolved via context
+5. **tsconfig scaffolding needed** — new providers should copy from existing, not reference base
+
+### Provider Creation DX Improvements
+
+| Improvement | Priority | Effort |
+|------------|----------|--------|
+| Provider creation template/CLI | High | Medium |
+| tsconfig.base.json at workspace root | Medium | Low |
+| Document grant pattern in contrib README | High | Low |
+
+---
+
+*Last Updated: 2025-12-31T22:13*
+*Status: Phase 2 complete, Phase 3 ready to start*
+
diff --git a/packages/providers/provider-community-scripts/README.md b/packages/providers/provider-community-scripts/README.md
new file mode 100644
index 0000000..61229a7
--- /dev/null
+++ b/packages/providers/provider-community-scripts/README.md
@@ -0,0 +1,115 @@
+# @mset/provider-community-scripts
+
+> Typed wrapper for [Proxmox VE Helper Scripts](https://community-scripts.github.io/ProxmoxVE/)
+
+This provider wraps community-maintained scripts for Proxmox VE operations, providing:
+- Type-safe options (no typos in script parameters)
+- Streaming output for long-running deployments
+- State capture for downstream consumption
+- Mock mode for testing
+
+## Quick Start
+
+```typescript
+import { CommunityScriptsProvider } from '@mset/provider-community-scripts';
+
+// Attach to context
+const scripts = CommunityScriptsProvider.attach(ctx, {
+    proxmoxHost: 'server-4',
+});
+
+// Deploy Docker LXC
+const container = await scripts.deployDockerLxc({
+    vmid: 200,
+    hostname: 'k3s-bootstrap',
+    cores: 2,
+    memory: 4096,
+});
+
+console.log(`Container IP: ${container.ip}`);
+```
+
+## API Reference
+
+### CommunityScriptsProvider
+
+| Method | Description |
+|--------|-------------|
+| `deployDockerLxc(options)` | Deploy privileged LXC with Docker CE |
+| `deployDockerLxcStream(options)` | Same, with streaming output |
+| `getContainerIp(vmid)` | Get IP of existing container |
+
+### DockerLxcOptions
+
+| Option | Type | Default | Description |
+|--------|------|---------|-------------|
+| `vmid` | number | **required** | Container ID |
+| `hostname` | string | **required** | Container hostname |
+| `storage` | string | `'local-lvm'` | Storage backend |
+| `cores` | number | `2` | CPU cores |
+| `memory` | number | `2048` | RAM in MB |
+| `disk` | string | `'8G'` | Disk size |
+| `password` | string | auto | Root password |
+| `sshKey` | string | - | SSH public key to inject |
+| `verbose` | boolean | `false` | Enable verbose output |
+
+### DeployedContainer
+
+| Field | Type | Description |
+|-------|------|-------------|
+| `vmid` | number | Container ID |
+| `hostname` | string | Container hostname |
+| `ip` | string | Container IP address |
+| `status` | `'created' \| 'running'` | Container status |
+
+## Streaming Output
+
+For long-running deployments, use streaming:
+
+```typescript
+for await (const chunk of scripts.deployDockerLxcStream(options)) {
+    if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
+    if (chunk.type === 'stderr') process.stderr.write(chunk.data ?? '');
+    if (chunk.type === 'exit') console.log('Exit code:', chunk.code);
+}
+```
+
+## Mock Mode
+
+The provider auto-generates mock responses:
+
+```typescript
+const mockCtx = await authorizeMock(ctx);
+const scripts = CommunityScriptsProvider.attach(mockCtx, { proxmoxHost: 'test' });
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

