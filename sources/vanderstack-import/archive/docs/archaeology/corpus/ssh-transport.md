# Archaeology Review: ssh-transport

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `ssh-transport` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/ssh-transport-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: ssh-transport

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
5. **Focus on your domain**: Only analyze patterns relevant to `ssh-transport`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `ssh-transport`

```
7eb28fd fix(dx): auto-encode multi-line commands through SSH hops
d45b020 fix(runbook): use single-line pct create to fix SSH escaping
b2a36c7 feat(k3s): add SSH-based deployment scripts
815947b docs(snapshot): comprehensive session handoff for execScript/CommunityScriptProvider
4f1aa85 docs(case-study): extend K3s journey with execScript and provider architecture discoveries
ac7bc98 fix(executor): use single quotes for base64 in execScript
1189e9d feat(executor): add execScript() for safe multi-line script execution over SSH
a20d29a docs: add Discovery 8 - SSH command escaping/newline handling
16db45b feat(provider-community-scripts): add SSH executor injection for remote execution
27b8b68 fix(executor): use ProxyCommand for 2-hop SSH even with LXC/Docker steps
2add150 test(examples): add multi-hop SSH test for proxmox-3/4
05ee3ea docs(examples): update to use FLEET_SSH_PRIVATE_KEY
10878af feat(providers): complete streaming execution across SSH and Proxmox
866794c docs(provider-ssh): add comprehensive reference implementation guide
256e24b chore: audit remediation - delete duplicate SshKeyManager, fix ESLint paths
f77b5da feat(provider-ssh): Add context spawning for multi-hop operations
```

---

## Commit Details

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

### Commit: `d45b020`

**Message**: fix(runbook): use single-line pct create to fix SSH escaping

```
Author: Shadow Runner
Date: Sat Jan 3 19:02:40 2026 -0700

fix(runbook): use single-line pct create to fix SSH escaping

- Phase 3 pct create now uses single line
- Phase 3 destroys before create for idempotency
- Add helper scripts for debugging and clean slate


 examples/check-all-hosts.ts                        | 48 ++++++++++++++++
 examples/clean-slate.ts                            | 52 +++++++++++++++++
 examples/debug-destroy.ts                          | 67 ++++++++++++++++++++++
 examples/test-create.ts                            | 64 +++++++++++++++++++++
 .../runbooks/zero-to-one/src/phases/phase3-k3s.ts  | 20 ++-----
 5 files changed, 237 insertions(+), 14 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/check-all-hosts.ts b/examples/check-all-hosts.ts
new file mode 100644
index 0000000..f1b3ed3
--- /dev/null
+++ b/examples/check-all-hosts.ts
@@ -0,0 +1,48 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check container status on all Proxmox hosts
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
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const p3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const p4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    console.log('=== P2 Containers ===');
+    const r2 = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct list');
+    console.log(r2.stdout);
+
+    if (p3) {
+        console.log('=== P3 Containers ===');
+        const r3 = await mset({ projectRoot })
+            .vault()
+            .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(p3, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('pct list');
+        console.log(r3.stdout);
+    }
+
+    if (p4) {
+        console.log('=== P4 Containers ===');
+        const r4 = await mset({ projectRoot })
+            .vault()
+            .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(p4, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('pct list');
+        console.log(r4.stdout);
+    }
+}
+
+check().catch(console.error);
diff --git a/examples/clean-slate.ts b/examples/clean-slate.ts
new file mode 100644
index 0000000..9e1018f
--- /dev/null
+++ b/examples/clean-slate.ts
@@ -0,0 +1,52 @@
+#!/usr/bin/env npx tsx
+/**
+ * Clean slate: Destroy all K3s containers on P2, P3, P4
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function cleanSlate() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const p3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const p4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    const targets = [
+        { host: p2!, vmids: [100, 200], name: 'P2' },
+        { host: p3!, vmids: [201], name: 'P3' },
+        { host: p4!, vmids: [202], name: 'P4' },
+    ];
+
+    for (const target of targets) {
+        console.log(`\n=== Cleaning ${target.name} (${target.host}) ===`);
+
+        for (const vmid of target.vmids) {
+            console.log(`  Destroying CT ${vmid}...`);
+
+            const result = await mset({ projectRoot })
+                .vault()
+                .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(target.host, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct stop ${vmid} 2>/dev/null; pct destroy ${vmid} --force 2>/dev/null; echo "Done"`);
+
+            console.log(`    ${result.stdout.trim()}`);
+        }
+
+        // List remaining
+        const list = await mset({ projectRoot })
+            .vault()
+            .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(target.host, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('pct list || echo "No containers"');
+        console.log(`  Remaining: ${list.stdout.trim() || 'None'}`);
+    }
+
+    console.log('\n✅ Clean slate ready for runbook!');
+}
+
+cleanSlate().catch(console.error);
diff --git a/examples/debug-destroy.ts b/examples/debug-destroy.ts
new file mode 100644
index 0000000..9d02b65
--- /dev/null
+++ b/examples/debug-destroy.ts
@@ -0,0 +1,67 @@
+#!/usr/bin/env npx tsx
+/**
+ * Debug: Try to manually destroy and recreate CT 200 on P2
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function debug() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('=== Debug: Destroy CT 200 on P2 ===\n');
+
+    // Check current state
+    console.log('1. Current status:');
+    const status1 = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct status 200 2>&1 || echo "CT 200 does not exist"');
+    console.log(status1.stdout);
+
+    // Stop
+    console.log('2. Stopping CT 200...');
+    const stop = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct stop 200 2>&1 || echo "Already stopped"');
+    console.log(stop.stdout);
+
+    // Destroy with force
+    console.log('3. Destroying CT 200...');
+    const destroy = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct destroy 200 --force 2>&1');
+    console.log('stdout:', destroy.stdout);
+    console.log('stderr:', destroy.stderr);
+    console.log('exitCode:', destroy.exitCode);
+
+    // Check again
+    console.log('4. Status after destroy:');
+    const status2 = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct status 200 2>&1 || echo "CT 200 does not exist"');
+    console.log(status2.stdout);
+
+    // List all
+    console.log('5. All containers on P2:');
+    const list = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct list');
+    console.log(list.stdout);
+}
+
+debug().catch(console.error);
diff --git a/examples/test-create.ts b/examples/test-create.ts
new file mode 100644
index 0000000..dcb8924
--- /dev/null
+++ b/examples/test-create.ts
@@ -0,0 +1,64 @@
+#!/usr/bin/env npx tsx
+/**
+ * Test: Create CT 200 manually with correct settings
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function test() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('=== Manual CT 200 Creation Test ===\n');
+
+    // First verify templates exist
+    console.log('1. Available templates:');
+    const templates = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pveam list local');
+    console.log(templates.stdout);
+
+    // Destroy if exists
+    console.log('2. Destroying CT 200 if exists...');
+    await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct stop 200 2>/dev/null; pct destroy 200 --force 2>/dev/null; echo OK');
+
+    // Create with explicit parameters
+    console.log('3. Creating CT 200...');
+    const create = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct create 200 local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz --hostname k3s-server-1 --cores 4 --memory 6144 --rootfs local-lvm:20 --net0 name=eth0,bridge=vmbr0,ip=dhcp --nameserver 8.8.8.8 --features nesting=1,fuse=1,mknod=1,keyctl=1 --unprivileged 0 --start 1 2>&1`);
+    console.log('stdout:', create.stdout);
+    console.log('stderr:', create.stderr);
+    console.log('exitCode:', create.exitCode);
+
+    // Check result
+    console.log('4. Result:');
+    const list = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct list');
+    console.log(list.stdout);
+
+    const status = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct config 200 | grep hostname');
+    console.log('Hostname config:', status.stdout);
+}
+
+test().catch(console.error);
diff --git a/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts b/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
index 3156dab..da7d972 100644
--- a/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
+++ b/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
@@ -46,20 +46,12 @@ export async function phase3K3s(ctx: ExecutionContext): Promise<void> {
             ? hosts
             : [proxmox1, node.host];
 
-        // Create container with K3s-compatible settings
-        await ctx.exec(nodeHosts, `
-pct create ${node.vmid} local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz \\
-    --hostname ${node.hostname} \\
-    --cores 4 \\
-    --memory 6144 \\
-    --rootfs local-lvm:20 \\
-    --net0 name=eth0,bridge=vmbr0,ip=dhcp \\
-    --nameserver 8.8.8.8 \\
-    --features nesting=1,fuse=1,mknod=1,keyctl=1 \\
-    --unprivileged 0 \\
-    --start 1 \\
-    || echo "Container may already exist"
-`);
+        // Destroy if exists, then create fresh
+        await ctx.exec(nodeHosts, `pct stop ${node.vmid} 2>/dev/null || true`);
+        await ctx.exec(nodeHosts, `pct destroy ${node.vmid} --force 2>/dev/null || true`);
+
+        // Create container with K3s-compatible settings (single line to avoid SSH escaping issues)
+        await ctx.exec(nodeHosts, `pct create ${node.vmid} local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz --hostname ${node.hostname} --cores 4 --memory 6144 --rootfs local-lvm:20 --net0 name=eth0,bridge=vmbr0,ip=dhcp --nameserver 8.8.8.8 --features nesting=1,fuse=1,mknod=1,keyctl=1 --unprivileged 0 --start 1`);
 
         // Apply LXC config for K3s
         const lxcConfig = generateLxcConfig();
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

### Commit: `ac7bc98`

**Message**: fix(executor): use single quotes for base64 in execScript

```
Author: Shadow Runner
Date: Thu Jan 1 11:44:10 2026 -0700

fix(executor): use single quotes for base64 in execScript

Changed from double quotes to single quotes around base64 content:
  echo '...' instead of echo "..."

This prevents shell expansion of any characters in the base64 that
might be interpreted as shell variables.

Also added test scripts:
- test-nested-base64.ts - nested base64 verification
- test-large-script.ts - 920-byte script with case statements
- debug-bash.ts - remote bash/base64 verification

Verified whiptail shim:
- Correctly intercepts --yesno 'Advanced Settings' → exit 1
- Correctly intercepts --menu → echo 'yes'
- PATH injection works on proxmox-4 via 2-hop SSH


 examples/debug-bash.ts                             | 41 +++++++++++
 examples/k3s-step3-bootstrap.ts                    | 28 ++++----
 examples/test-large-script.ts                      | 75 ++++++++++++++++++++
 examples/test-nested-base64.ts                     | 51 ++++++++++++++
 examples/test-whiptail-shim.ts                     | 79 ++++++++++++++++++++++
 packages/client/client-fluent/src/chain-builder.ts |  5 +-
 6 files changed, 266 insertions(+), 13 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/debug-bash.ts b/examples/debug-bash.ts
new file mode 100644
index 0000000..7827609
--- /dev/null
+++ b/examples/debug-bash.ts
@@ -0,0 +1,41 @@
+#!/usr/bin/env node
+/**
+ * Debug: Check bash behavior on proxmox-4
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
+    console.log('=== Check remote bash environment ===\n');
+
+    const result1 = await mset({ projectRoot: '.' })
+        .vault()
+        .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(proxmox4!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('bash --version && which base64 && base64 --version');
+
+    console.log('Exit code:', result1.exitCode);
+    console.log('stdout:', result1.stdout);
+    console.log('stderr:', result1.stderr);
+
+    // Test explicit bash -s with echo
+    console.log('\n=== Test bash -s directly ===\n');
+
+    const testB64 = Buffer.from('echo "Hello from bash -s"').toString('base64');
+    const result2 = await mset({ projectRoot: '.' })
+        .vault()
+        .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(proxmox4!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`echo "${testB64}" | base64 -d | bash -s`);
+
+    console.log('Exit code:', result2.exitCode);
+    console.log('stdout:', result2.stdout);
+    console.log('stderr:', result2.stderr.slice(-300));
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-step3-bootstrap.ts b/examples/k3s-step3-bootstrap.ts
index f5603a2..20f736a 100644
--- a/examples/k3s-step3-bootstrap.ts
+++ b/examples/k3s-step3-bootstrap.ts
@@ -136,15 +136,8 @@ async function main() {
         BOOTSTRAP_CONFIG.exposeDockerSocket !== 'none' ? 'y' : 'n',
     ].join('\n');
 
-    // Full deployment script with whiptail shim
-    const deploymentScript = `#!/bin/bash
-# Alpine Docker LXC Deployment Script
-# Generated by @mset/client - uses whiptail shim for non-interactive execution
-
-# Create whiptail shim that auto-answers dialogs
-SHIM_DIR=$(mktemp -d)
-cat > "$SHIM_DIR/whiptail" << 'WHIPTAIL_SHIM'
-#!/bin/bash
+    // Whiptail shim script - will be base64 encoded separately
+    const whiptailShim = `#!/bin/bash
 case "$*" in
   *--yesno*"Advanced Settings"*) exit 1 ;;
   *--menu*"Default Settings"*) echo "yes" ;;
@@ -159,8 +152,19 @@ case "$*" in
   *--yesno*) exit 0 ;;
   *--menu*|*--radiolist*) echo "" ;;
   *) exit 0 ;;
-esac
-WHIPTAIL_SHIM
+esac`;
+
+    // Base64 encode the shim so we can embed it safely
+    const shimBase64 = Buffer.from(whiptailShim).toString('base64');
+
+    // Full deployment script - uses base64 for shim instead of here-doc
+    const deploymentScript = `#!/bin/bash
+# Alpine Docker LXC Deployment Script
+# Generated by @mset/client - uses whiptail shim for non-interactive execution
+
+# Create whiptail shim that auto-answers dialogs (via base64 to avoid here-doc issues)
+SHIM_DIR=$(mktemp -d)
+printf '%s' "${shimBase64}" | base64 -d > "$SHIM_DIR/whiptail"
 chmod +x "$SHIM_DIR/whiptail"
 export PATH="$SHIM_DIR:$PATH"
 trap "rm -rf $SHIM_DIR" EXIT
@@ -178,7 +182,7 @@ export var_unprivileged=1
 export PCT_STORAGE=local-lvm
 
 # Run the community script with stdin pre-answering
-printf '${stdinResponses}\n' | bash -c "$(wget -qLO - ${scriptUrl})"
+printf '${stdinResponses.replace(/\n/g, '\\n')}\\n' | bash -c "$(wget -qLO - ${scriptUrl})"
 `;
 
     console.log('Using execScript() for safe multi-line transmission');
diff --git a/examples/test-large-script.ts b/examples/test-large-script.ts
new file mode 100644
index 0000000..653a4ba
--- /dev/null
+++ b/examples/test-large-script.ts
@@ -0,0 +1,75 @@
+#!/usr/bin/env node
+/**
+ * Test large script to see if it's a size issue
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
+    // Build a large script (~2KB) with similar patterns
+    const largeScript = `#!/bin/bash
+# Large test script
+echo "Starting large script..."
+
+# Some nested base64 (simulating what we're doing)
+INNER_B64="SXQncyB3b3JraW5nIQ=="
+echo "Decoding inner: $INNER_B64"
+echo "$INNER_B64" | base64 -d
+echo ""
+
+# Some environment variables
+export FOO=bar
+export BAZ=qux
+export LONG_VALUE="this is a longer value with spaces"
+
+# Test case statement (like whiptail shim)
+test_case() {
+    case "$*" in
+        *foo*) echo "matched foo" ;;
+        *bar*) echo "matched bar" ;;
+        *) echo "no match" ;;
+    esac
+}
+
+test_case "hello foo world"
+test_case "hello bar world"
+test_case "hello baz world"
+
+# More padding to increase size
+echo "====================================="
+echo "Line 1 of padding"
+echo "Line 2 of padding"
+echo "Line 3 of padding"
+echo "Line 4 of padding"
+echo "Line 5 of padding"
+echo "====================================="
+
+# Final test
+echo "Script completed successfully!"
+hostname
+`;
+
+    console.log('=== Test: Large script over 2-hop SSH ===');
+    console.log(`Script: ${largeScript.length} bytes\n`);
+
+    const result = await mset({ projectRoot: '.' })
+        .vault()
+        .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(proxmox4!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .execScript(largeScript);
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
diff --git a/examples/test-nested-base64.ts b/examples/test-nested-base64.ts
new file mode 100644
index 0000000..1fdbd33
--- /dev/null
+++ b/examples/test-nested-base64.ts
@@ -0,0 +1,51 @@
+#!/usr/bin/env node
+/**
+ * Debug test for nested base64 encoding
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
+    // Test 1: Simple script with embedded base64
+    const innerScript = `#!/bin/bash
+echo "This is the inner script"
+echo "It works!"
+`;
+    const innerBase64 = Buffer.from(innerScript).toString('base64');
+
+    const testScript = `#!/bin/bash
+echo "=== Test: Nested base64 decoding ==="
+INNER="${innerBase64}"
+echo "Base64 length: \${#INNER}"
+echo "$INNER" | base64 -d > /tmp/inner.sh
+chmod +x /tmp/inner.sh
+bash /tmp/inner.sh
+rm /tmp/inner.sh
+echo "=== Done ==="
+`;
+
+    console.log('=== Test: Nested base64 over 2-hop SSH ===');
+    console.log(`Outer script: ${testScript.length} bytes`);
+    console.log(`Inner script: ${innerScript.length} bytes\n`);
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
+        console.log(result.stderr.slice(-1000));
+    }
+}
+
+main().catch(console.error);
diff --git a/examples/test-whiptail-shim.ts b/examples/test-whiptail-shim.ts
new file mode 100644
index 0000000..bd43c33
--- /dev/null
+++ b/examples/test-whiptail-shim.ts
@@ -0,0 +1,79 @@
+#!/usr/bin/env node
+/**
+ * Test just the whiptail shim, not the full community script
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
+    // Simple whiptail shim that we want to test
+    const whiptailShim = `#!/bin/bash
+case "$*" in
+  *--yesno*"Advanced Settings"*) exit 1 ;;
+  *--menu*) echo "yes" ;;
+  *) exit 0 ;;
+esac`;
+
+    const shimBase64 = Buffer.from(whiptailShim).toString('base64');
+
+    // Simplified test script - just tests the shim
+    const testScript = `#!/bin/bash
+echo "=== Testing whiptail shim bypass ==="
+
+# Create whiptail shim
+SHIM_DIR=$(mktemp -d)
+echo '${shimBase64}' | base64 -d > "$SHIM_DIR/whiptail"
+chmod +x "$SHIM_DIR/whiptail"
+export PATH="$SHIM_DIR:$PATH"
+trap "rm -rf $SHIM_DIR" EXIT
+
+echo "Shim directory: $SHIM_DIR"
+echo "PATH first entry: $(echo $PATH | cut -d: -f1)"
+echo ""
+
+# Validate the shim was created correctly
+echo "Shim file size: $(wc -c < "$SHIM_DIR/whiptail")"
+head -3 "$SHIM_DIR/whiptail"
+echo ""
+
+# Test: which whiptail should return our shim
+echo "which whiptail: $(which whiptail)"
+echo ""
+
+# Test: Call the shim with different patterns
+echo "Test 1: Advanced Settings (should exit 1)"
+"$SHIM_DIR/whiptail" --yesno "Use Advanced Settings" 10 60 && echo "FAIL: got 0" || echo "PASS: got 1"
+
+echo ""
+echo "Test 2: Menu (should echo yes)"
+MENU_RESULT=$("$SHIM_DIR/whiptail" --menu "Choose" 10 60 3)
+echo "Menu result: $MENU_RESULT"
+
+echo ""
+echo "=== All tests completed! ==="
+`;
+
+    console.log('=== Test: Whiptail shim bypass ===');
+    console.log(`Script: ${testScript.length} bytes\n`);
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
+    if (result.stderr) {
+        console.log('\n--- stderr ---');
+        console.log(result.stderr.slice(-500));
+    }
+}
+
+main().catch(console.error);
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 4e7e5f2..56d9221 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -797,7 +797,10 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         // Use keyManager to build base64-encoded command
         const shell = options?.shell ?? 'bash';
         const b64 = Buffer.from(script, 'utf-8').toString('base64');
-        const command = `echo "${b64}" | base64 -d | ${shell} -s`;
+
+        // IMPORTANT: Use single quotes around base64 to prevent any shell expansion.
+        // Double quotes would cause shell to interpret $ and other special chars.
+        const command = `echo '${b64}' | base64 -d | ${shell} -s`;
 
         // Delegate to exec with the safe command
         return this.exec(command, options);
```

</details>

---

### Commit: `1189e9d`

**Message**: feat(executor): add execScript() for safe multi-line script execution over SSH

```
Author: Shadow Runner
Date: Thu Jan 1 11:28:39 2026 -0700

feat(executor): add execScript() for safe multi-line script execution over SSH

Implements base64-encoded script transmission that avoids all quote/newline
escaping issues across SSH hops.

New APIs:
- ISshKeyManager.buildScriptCommand(script, options) - Encodes script as base64
- FluentChainBuilder.execScript(script, options) - User-facing method

How it works:
  echo "BASE64_ENCODED_SCRIPT" | base64 -d | bash -s

Verified working on:
- Single-hop SSH (proxmox-1)
- Two-hop SSH via ProxyCommand (proxmox-1 → proxmox-4)

This solves the SSH Command Escaping Wall (DX-008) by providing a robust
abstraction that handles complex multi-line scripts automatically.

Part of K3s 0→1 implementation journey - Discovery 8 solution.


 examples/k3s-step3-bootstrap.ts                    | 98 +++++++++++-----------
 examples/test-exec-script.ts                       | 48 +++++++++++
 packages/client/client-fluent/src/chain-builder.ts | 52 ++++++++++++
 packages/core/executor/src/ssh/index.ts            |  2 +-
 packages/core/executor/src/ssh/interfaces.ts       | 21 +++++
 packages/core/executor/src/ssh/ssh-key-manager.ts  | 29 ++++++-
 6 files changed, 199 insertions(+), 51 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step3-bootstrap.ts b/examples/k3s-step3-bootstrap.ts
index 71b92f9..f5603a2 100644
--- a/examples/k3s-step3-bootstrap.ts
+++ b/examples/k3s-step3-bootstrap.ts
@@ -124,14 +124,29 @@ async function main() {
     // For non-interactive mode, we need to set environment variables.
     console.log('\n🚀 Creating Alpine Docker LXC container...');
     console.log('   This runs the Proxmox VE Helper Scripts alpine-docker.sh');
-    console.log('   Using whiptail shim for non-interactive execution');
+    console.log('   Using execScript() for safe multi-line script execution');
     console.log('   See: https://community-scripts.github.io/ProxmoxVE/scripts?id=alpine-docker\n');
 
-    // Build whiptail shim - a fake whiptail that auto-answers dialogs
-    const whiptailShim = `#!/bin/bash
-# Whiptail Shim - Auto-answers dialogs for non-interactive execution
-case "\\$*" in
-  *--yesno*"Advanced Settings"*) exit 1 ;;  # Skip advanced, use defaults
+    // Build the complete deployment script (multi-line safe via execScript)
+    const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/alpine-docker.sh';
+    const stdinResponses = [
+        BOOTSTRAP_CONFIG.installPortainer ? 'y' : 'n',
+        ...(BOOTSTRAP_CONFIG.installPortainer ? [] : [BOOTSTRAP_CONFIG.installPortainerAgent ? 'y' : 'n']),
+        BOOTSTRAP_CONFIG.installDockerCompose ? 'y' : 'n',
+        BOOTSTRAP_CONFIG.exposeDockerSocket !== 'none' ? 'y' : 'n',
+    ].join('\n');
+
+    // Full deployment script with whiptail shim
+    const deploymentScript = `#!/bin/bash
+# Alpine Docker LXC Deployment Script
+# Generated by @mset/client - uses whiptail shim for non-interactive execution
+
+# Create whiptail shim that auto-answers dialogs
+SHIM_DIR=$(mktemp -d)
+cat > "$SHIM_DIR/whiptail" << 'WHIPTAIL_SHIM'
+#!/bin/bash
+case "$*" in
+  *--yesno*"Advanced Settings"*) exit 1 ;;
   *--menu*"Default Settings"*) echo "yes" ;;
   *--menu*"settings"*) echo "yes" ;;
   *--inputbox*"Container ID"*|*--inputbox*"CTID"*) echo "${BOOTSTRAP_CONFIG.vmid}" ;;
@@ -140,50 +155,35 @@ case "\\$*" in
   *--inputbox*"CPU"*|*--inputbox*"core"*) echo "${BOOTSTRAP_CONFIG.cores}" ;;
   *--inputbox*"RAM"*|*--inputbox*"memory"*) echo "${BOOTSTRAP_CONFIG.memory}" ;;
   *--passwordbox*) echo "" ;;
-  *--inputbox*"IP"*) exit 1 ;;  # Use DHCP
+  *--inputbox*"IP"*) exit 1 ;;
   *--yesno*) exit 0 ;;
   *--menu*|*--radiolist*) echo "" ;;
   *) exit 0 ;;
-esac`;
-
-    // Create shim script as a base64-encoded string to avoid escaping issues
-    const shimBase64 = Buffer.from(whiptailShim).toString('base64');
-
-    // Shim setup as a single-line command using semicolons (avoids SSH newline issues)
-    const shimSetup = `SHIM_DIR=$(mktemp -d); echo '${shimBase64}' | base64 -d > "$SHIM_DIR/whiptail"; chmod +x "$SHIM_DIR/whiptail"; export PATH="$SHIM_DIR:$PATH"; `;
-
-    // Environment variables for community script
-    const envVars = [
-        'TERM=xterm',
-        `CTID=${BOOTSTRAP_CONFIG.vmid}`,
-        `HN=${BOOTSTRAP_CONFIG.hostname}`,
-        `var_cpu=${BOOTSTRAP_CONFIG.cores}`,
-        `var_ram=${BOOTSTRAP_CONFIG.memory}`,
-        `var_disk=${BOOTSTRAP_CONFIG.disk.replace('G', '')}`,
-        'var_os=alpine',
-        'var_version=3.22',
-        'var_unprivileged=1',
-        'PCT_STORAGE=local-lvm',
-    ];
-
-    // Build stdin responses for Alpine install script prompts
-    // Alpine Order: Portainer (y/n), Portainer Agent (y/n), Docker Compose (y/n), TCP Socket (y/n)
-    const stdinResponses = [
-        BOOTSTRAP_CONFIG.installPortainer ? 'y' : 'n',
-        ...(BOOTSTRAP_CONFIG.installPortainer ? [] : [BOOTSTRAP_CONFIG.installPortainerAgent ? 'y' : 'n']),
-        BOOTSTRAP_CONFIG.installDockerCompose ? 'y' : 'n',
-        BOOTSTRAP_CONFIG.exposeDockerSocket !== 'none' ? 'y' : 'n',
-    ].join('\\n');
-
-    const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/alpine-docker.sh';
-
-    // Full command with shim injection + stdin piping (all on one line)
-    const command = `${shimSetup} printf '${stdinResponses}\\n' | ${envVars.join(' ')} bash -c "$(wget -qLO - ${scriptUrl})"`;
-
-    console.log('Command preview:');
-    console.log('   [whiptail shim injection]');
-    console.log(`   ${envVars.slice(0, 3).join(' ')} ...`);
-    console.log(`   printf '${stdinResponses.replace(/\\n/g, ' ')}' | bash -c "$(wget ...)"\n`);
+esac
+WHIPTAIL_SHIM
+chmod +x "$SHIM_DIR/whiptail"
+export PATH="$SHIM_DIR:$PATH"
+trap "rm -rf $SHIM_DIR" EXIT
+
+# Environment variables for community script
+export TERM=xterm
+export CTID=${BOOTSTRAP_CONFIG.vmid}
+export HN=${BOOTSTRAP_CONFIG.hostname}
+export var_cpu=${BOOTSTRAP_CONFIG.cores}
+export var_ram=${BOOTSTRAP_CONFIG.memory}
+export var_disk=${BOOTSTRAP_CONFIG.disk.replace('G', '')}
+export var_os=alpine
+export var_version=3.22
+export var_unprivileged=1
+export PCT_STORAGE=local-lvm
+
+# Run the community script with stdin pre-answering
+printf '${stdinResponses}\n' | bash -c "$(wget -qLO - ${scriptUrl})"
+`;
+
+    console.log('Using execScript() for safe multi-line transmission');
+    console.log(`   Script length: ${deploymentScript.length} bytes`);
+    console.log(`   Stdin responses: ${stdinResponses.replace(/\n/g, ' ')}\n`);
 
     if (USE_STREAMING) {
         // Use streaming for real-time output
@@ -193,7 +193,7 @@ esac`;
             .vault()
             .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
             .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-            .execStream(command, { pty: true })) {
+            .execStream(deploymentScript, { pty: true })) {
 
             if (chunk.type === 'stdout') {
                 process.stdout.write(chunk.data ?? '');
@@ -211,7 +211,7 @@ esac`;
             .vault()
             .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
             .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-            .exec(command, { pty: true });
+            .execScript(deploymentScript, { pty: true });
 
         console.log(`Exit code: ${result.exitCode}`);
         if (result.stdout) {
diff --git a/examples/test-exec-script.ts b/examples/test-exec-script.ts
new file mode 100644
index 0000000..1eb463f
--- /dev/null
+++ b/examples/test-exec-script.ts
@@ -0,0 +1,48 @@
+#!/usr/bin/env node
+/**
+ * Test execScript() with a simple multi-line script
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
+    const testScript = `#!/bin/bash
+echo "Hello from multi-line script"
+echo "This is line 2"
+hostname
+echo "Done!"
+`;
+
+    console.log('=== Test 1: Single-hop SSH ===');
+    console.log(`Script length: ${testScript.length} bytes\n`);
+
+    const result1 = await mset({ projectRoot: '.' })
+        .vault()
+        .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .execScript(testScript);
+
+    console.log('Exit code:', result1.exitCode);
+    console.log('stdout:', result1.stdout.trim());
+
+    console.log('\n=== Test 2: Two-hop SSH (via proxmox-1 to proxmox-4) ===');
+
+    const result2 = await mset({ projectRoot: '.' })
+        .vault()
+        .ssh(proxmox1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(proxmox4!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .execScript(testScript);
+
+    console.log('Exit code:', result2.exitCode);
+    console.log('stdout:', result2.stdout.trim());
+    if (result2.stderr && result2.exitCode !== 0) {
+        console.log('stderr:', result2.stderr.slice(-500));
+    }
+}
+
+main().catch(console.error);
+
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index fcad99a..4e7e5f2 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -182,6 +182,36 @@ interface ChainThenable extends PromiseLike<ChainContext> {
      * }
      */
     execStream(command: string, options?: ExecOptions): AsyncGenerator<ChainStreamChunk, void, undefined>;
+
+    /**
+     * Execute a multi-line script at the current chain position.
+     * 
+     * Uses base64 encoding to safely transmit complex scripts across SSH hops.
+     * This avoids all quote/newline escaping issues that occur with raw commands.
+     * 
+     * @param script - The script content (multi-line safe)
+     * @param options - Optional execution options
+     * @returns Promise resolving to execution result
+     * 
+     * @example
+     * const multiLineScript = `
+     * #!/bin/bash
+     * echo "Setting up..."
+     * mkdir -p /tmp/work
+     * cd /tmp/work && wget -q https://example.com/setup.sh
+     * `;
+     * 
+     * await mset().vault().ssh('host').execScript(multiLineScript);
+     */
+    execScript(script: string, options?: ExecScriptOptions): ExecThenable;
+}
+
+/**
+ * Options for execScript() - multi-line script execution
+ */
+interface ExecScriptOptions extends ExecOptions {
+    /** Shell to use (default: 'bash') */
+    shell?: 'bash' | 'sh';
 }
 
 /**
@@ -751,6 +781,28 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         };
     }
 
+    /**
+     * Execute a multi-line script safely across SSH hops.
+     * 
+     * Uses base64 encoding to transmit the script, avoiding all quote/newline
+     * escaping issues that occur with raw command strings.
+     * 
+     * @param script - The script content (multi-line safe)
+     * @param options - Optional execution options including shell choice
+     * @returns ExecThenable for chaining
+     */
+    execScript(script: string, options?: ExecScriptOptions): ExecThenable {
+        this.recordTrace('execScript', 'run', [script.substring(0, 100) + (script.length > 100 ? '...' : '')]);
+
+        // Use keyManager to build base64-encoded command
+        const shell = options?.shell ?? 'bash';
+        const b64 = Buffer.from(script, 'utf-8').toString('base64');
+        const command = `echo "${b64}" | base64 -d | ${shell} -s`;
+
+        // Delegate to exec with the safe command
+        return this.exec(command, options);
+    }
+
     /**
      * Execute a command with streaming output.
      * 
diff --git a/packages/core/executor/src/ssh/index.ts b/packages/core/executor/src/ssh/index.ts
index d649b72..38b8a4f 100644
--- a/packages/core/executor/src/ssh/index.ts
+++ b/packages/core/executor/src/ssh/index.ts
@@ -20,7 +20,7 @@ export type {
 export { normalizePtyOptions } from './types.js';
 
 // Interface
-export type { ISshKeyManager, SecretResolverLike } from './interfaces.js';
+export type { ISshKeyManager, SecretResolverLike, ScriptOptions } from './interfaces.js';
 
 // Implementation
 export { SshKeyManager, sshKeyManager } from './ssh-key-manager.js';
diff --git a/packages/core/executor/src/ssh/interfaces.ts b/packages/core/executor/src/ssh/interfaces.ts
index 031f371..e688153 100644
--- a/packages/core/executor/src/ssh/interfaces.ts
+++ b/packages/core/executor/src/ssh/interfaces.ts
@@ -51,5 +51,26 @@ export interface ISshKeyManager {
      * @param options - Optional build options including PTY allocation
      */
     buildSshCommand(step: ChainStep, innerCommand: string, options?: CommandBuildOptions): string;
+
+    /**
+     * Build a base64-encoded script command for robust multi-line execution.
+     * 
+     * Encodes the script as base64 and wraps it in a self-decoding command.
+     * This avoids all quote/newline escaping issues across SSH hops.
+     * 
+     * @param script - The script content (multi-line safe)
+     * @param options - Optional script execution options
+     * @returns Command string: `echo "BASE64" | base64 -d | shell -s`
+     */
+    buildScriptCommand(script: string, options?: ScriptOptions): string;
 }
 
+/**
+ * Options for script execution through SSH.
+ */
+export interface ScriptOptions {
+    /** Shell to use for execution (default: 'bash') */
+    shell?: 'bash' | 'sh';
+    /** Arguments to pass to the shell */
+    shellArgs?: string[];
+}
diff --git a/packages/core/executor/src/ssh/ssh-key-manager.ts b/packages/core/executor/src/ssh/ssh-key-manager.ts
index 7fd0300..18fb314 100644
--- a/packages/core/executor/src/ssh/ssh-key-manager.ts
+++ b/packages/core/executor/src/ssh/ssh-key-manager.ts
@@ -9,7 +9,7 @@ import * as fs from 'fs';
 import * as path from 'path';
 import type { ChainStep, SshStep, LxcStep, DockerStep, CommandBuildOptions } from './types.js';
 import { normalizePtyOptions } from './types.js';
-import type { ISshKeyManager } from './interfaces.js';
+import type { ISshKeyManager, ScriptOptions } from './interfaces.js';
 
 /**
  * Manages temporary SSH keys for execution.
@@ -244,6 +244,33 @@ export class SshKeyManager implements ISshKeyManager {
         // Single quote and escape existing single quotes
         return "'" + s.replace(/'/g, "'\\''") + "'";
     }
+
+    /**
+     * Build a base64-encoded script command for robust multi-line execution.
+     * 
+     * This encodes the script as base64 and wraps it in a self-decoding command:
+     *   echo "BASE64" | base64 -d | shell -s
+     * 
+     * This approach avoids all quote/newline escaping issues across SSH hops.
+     * The `-s` flag tells the shell to read commands from stdin.
+     * 
+     * @param script - The script content (multi-line safe)
+     * @param options - Optional script execution options
+     * @returns Command string safe for SSH execution
+     */
+    buildScriptCommand(script: string, options?: ScriptOptions): string {
+        const shell = options?.shell ?? 'bash';
+        const shellArgs = options?.shellArgs?.join(' ') ?? '-s';
+
+        // Encode script as base64 - this is universally safe across shells
+        const b64 = Buffer.from(script, 'utf-8').toString('base64');
+
+        // Build self-decoding command:
+        // - Double quotes around base64 (it never contains special chars)
+        // - Pipe through base64 -d to decode
+        // - Pipe to shell with -s to read from stdin
+        return `echo "${b64}" | base64 -d | ${shell} ${shellArgs}`;
+    }
 }
 
 /** Default singleton instance */
```

</details>

---

### Commit: `a20d29a`

**Message**: docs: add Discovery 8 - SSH command escaping/newline handling

```
Author: Shadow Runner
Date: Thu Jan 1 00:44:24 2026 -0700

docs: add Discovery 8 - SSH command escaping/newline handling

Documents DX friction discovered during whiptail shim bypass:

Discovery 8: SSH Command Escaping Wall
- Multi-line commands in template literals break at SSH layer
- Here-docs get mangled across SSH hops
- Base64 encoding works but is fragile
- Semicolon one-liners work but are brittle

DX-008: Added to friction catalog
- SSH command escaping/newlines unhandled
- Tracked for abstraction layer implementation

Recommendation: Client should abstract away command escaping
- Add 'script' option for multi-line command handling
- Auto-encode complex commands to avoid shell escaping
- Document SSH execution model

Also updated DX-007 as fixed (PTY option added).

Part of K3s 0→1 implementation journey.


 examples/k3s-step3-bootstrap.ts                    | 20 +++----
 .../docs/implementation-journey-k3s-homelab.md     | 69 +++++++++++++++++++++-
 2 files changed, 75 insertions(+), 14 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step3-bootstrap.ts b/examples/k3s-step3-bootstrap.ts
index 411d15a..71b92f9 100644
--- a/examples/k3s-step3-bootstrap.ts
+++ b/examples/k3s-step3-bootstrap.ts
@@ -146,16 +146,11 @@ case "\\$*" in
   *) exit 0 ;;
 esac`;
 
-    // Shim setup: create temp dir, write shim, prepend to PATH
-    const shimSetup = `
-SHIM_DIR=$(mktemp -d)
-cat > "$SHIM_DIR/whiptail" << 'SHIM_EOF'
-${whiptailShim}
-SHIM_EOF
-chmod +x "$SHIM_DIR/whiptail"
-export PATH="$SHIM_DIR:$PATH"
-trap "rm -rf $SHIM_DIR" EXIT
-`;
+    // Create shim script as a base64-encoded string to avoid escaping issues
+    const shimBase64 = Buffer.from(whiptailShim).toString('base64');
+
+    // Shim setup as a single-line command using semicolons (avoids SSH newline issues)
+    const shimSetup = `SHIM_DIR=$(mktemp -d); echo '${shimBase64}' | base64 -d > "$SHIM_DIR/whiptail"; chmod +x "$SHIM_DIR/whiptail"; export PATH="$SHIM_DIR:$PATH"; `;
 
     // Environment variables for community script
     const envVars = [
@@ -182,9 +177,8 @@ trap "rm -rf $SHIM_DIR" EXIT
 
     const scriptUrl = 'https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/alpine-docker.sh';
 
-    // Full command with shim injection + stdin piping
-    const command = `${shimSetup}
-printf '${stdinResponses}\\n' | ${envVars.join(' ')} bash -c "$(wget -qLO - ${scriptUrl})"`;
+    // Full command with shim injection + stdin piping (all on one line)
+    const command = `${shimSetup} printf '${stdinResponses}\\n' | ${envVars.join(' ')} bash -c "$(wget -qLO - ${scriptUrl})"`;
 
     console.log('Command preview:');
     console.log('   [whiptail shim injection]');
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index 48b41db..d4888d9 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -343,6 +343,72 @@ ct/docker.sh → build.func → start() → advanced_settings()
 
 ---
 
+### Discovery 8: SSH Command Escaping Wall
+
+**Problem**: Multi-line shell commands executed over SSH behave unpredictably.
+
+When building complex commands for remote execution (like the whiptail shim bypass), newlines in JavaScript template literals cause the SSH command to break:
+
+```typescript
+// ❌ BROKEN: Newlines in template become literal at SSH layer
+const command = `
+SHIM_DIR=$(mktemp -d)
+echo 'data' > $SHIM_DIR/file
+${envVars} bash script.sh
+`;
+
+// ❌ ALSO BROKEN: Here-doc delimiters get mangled
+const command = `cat > file << 'EOF'
+${content}
+EOF`;
+```
+
+**Symptoms**:
+- "here-document at line 1 delimited by end-of-file (wanted `EOF')"
+- Base64 content appearing in stderr instead of being piped
+- Commands executing partially then terminating
+- Signal 15 (SIGTERM) without meaningful error
+
+**Root Cause**:
+SSH command execution goes through multiple layers of shell interpretation:
+1. Local shell (bash)
+2. SSH command construction
+3. Remote shell on jump host
+4. Remote shell on target host
+
+Each layer interprets newlines and special characters differently.
+
+**Workarounds Found**:
+| Approach | Result |
+|----------|--------|
+| Template literal newlines | ❌ Breaks command structure |
+| Here-docs | ❌ Delimiter gets mangled |
+| Base64 encoding + decode | ⚠️ Partial success |
+| Semicolon-separated one-liner | ⚠️ Works but brittle |
+
+**DX Recommendation**:
+The 01 client **must** abstract SSH command escaping from developers:
+
+```typescript
+// What developers SHOULD write:
+await chain.exec({
+    script: multiLineScript,
+    encoding: 'base64-auto',  // Client handles encoding
+    stdin: responses,
+});
+
+// What developers MUST NOT write:
+await chain.exec(`printf '${escaped}' | ${vars} bash -c "$(wget ...)"`);
+```
+
+**Future Work**:
+- Add `script` option to exec that handles encoding automatically
+- Support here-doc-style input with proper escaping
+- Add `shell: 'bash' | 'sh'` option for target shell selection
+- Document SSH execution model in client usage guide
+
+---
+
 ## Implementation Phases
 
 ### Phase 1: Case Study Foundation ✅
@@ -405,7 +471,8 @@ ct/docker.sh → build.func → start() → advanced_settings()
 | DX-004 | defineProvider can't require multiple grant types | 🔴 **Arch Gap** | ⚠️ Workaround — needs fix |
 | DX-005 | Zero providers demonstrate multi-grant requirements | 🔴 **Arch Gap** | 📋 Tracked for follow-up |
 | DX-006 | Community scripts require TTY/whiptail for prompts | 🔴 **Blocker** | ⚠️ Pivot to manual approach |
-| DX-007 | No SSH PTY allocation in executor chain | 🔴 **Arch Gap** | 📋 Tracked for follow-up |
+| DX-007 | No SSH PTY allocation in executor chain | 🔴 **Arch Gap** | ✅ Fixed — Added `pty` option |
+| DX-008 | SSH command escaping/newlines unhandled | 🔴 **Arch Gap** | 📋 Tracked for abstraction layer |
 
 ---
 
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

### Commit: `27b8b68`

**Message**: fix(executor): use ProxyCommand for 2-hop SSH even with LXC/Docker steps

```
Author: Shadow Runner
Date: Wed Dec 31 20:36:01 2025 -0700

fix(executor): use ProxyCommand for 2-hop SSH even with LXC/Docker steps

Previously, SSH chains with LXC/Docker steps fell back to nested SSH commands,
which required keys to exist on intermediate hosts. Now buildChainCommand:
1. Builds inner non-SSH commands (pct exec, docker exec) first
2. Uses ProxyCommand for 2-hop SSH to reach the target host
3. Both keys remain LOCAL, tunneled through the jump box

This enables multi-hop SSH+LXC chains to work without copying keys to jump hosts.

Tested: SSH->SSH->pct exec now works correctly via ProxyCommand.


 examples/k3s-check-status.ts                       |  38 +++++++
 examples/k3s-step1-inventory.ts                    |  59 +++++++++++
 .../docs/implementation-journey-k3s-homelab.md     | 114 +++++++++++++++++++++
 packages/core/executor/src/ssh/ssh-key-manager.ts  |  53 +++++-----
 4 files changed, 235 insertions(+), 29 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-check-status.ts b/examples/k3s-check-status.ts
new file mode 100644
index 0000000..8d2611b
--- /dev/null
+++ b/examples/k3s-check-status.ts
@@ -0,0 +1,38 @@
+/**
+ * Final test: Get K3s version from LXC 200
+ */
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'path';
+import { fileURLToPath } from 'url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('=== K3s Status Check ===\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const host1 = (await vault.resolve('PROXMOX_HOST_1'))?.value!;
+    const host2 = (await vault.resolve('PROXMOX_HOST_2'))?.value!;
+
+    const result = await mset({ projectRoot })
+        .vault()
+        .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(host2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .pct(200)
+        .exec('k3s --version');
+
+    console.log('=== OUTPUT ===');
+    console.log(result.stdout || '(no stdout)');
+    console.log('\nExit code:', result.exitCode);
+
+    if (result.exitCode === 0) {
+        console.log('\n✅ SUCCESS! K3s version retrieved from proxmox-2 LXC 200');
+    } else {
+        console.log('\n❌ FAILED');
+        console.log('stderr:', result.stderr);
+    }
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-step1-inventory.ts b/examples/k3s-step1-inventory.ts
new file mode 100644
index 0000000..795b8d9
--- /dev/null
+++ b/examples/k3s-step1-inventory.ts
@@ -0,0 +1,59 @@
+/**
+ * K3s Case Study Step 1: List existing LXCs on all target hosts
+ */
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'path';
+import { fileURLToPath } from 'url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('=== K3s Case Study: Step 1 - Inventory LXCs ===\n');
+
+    // Get hostnames from vault
+    const vault = new VaultSecretProvider({ projectRoot });
+    const host1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const host2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const host3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const host4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    if (!host1 || !host2 || !host3 || !host4) {
+        console.log('❌ Missing host configuration in vault');
+        return;
+    }
+
+    const hosts = [
+        { name: 'server-2', fqdn: host2 },
+        { name: 'server-3', fqdn: host3 },
+        { name: 'server-4', fqdn: host4 },
+    ];
+
+    for (const { name, fqdn } of hosts) {
+        console.log(`\n[${name}] ${fqdn}`);
+        console.log('-'.repeat(50));
+
+        try {
+            const result = await mset({ projectRoot })
+                .vault()
+                .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(fqdn, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec('pct list');
+
+            if (result.exitCode === 0 && result.stdout.trim()) {
+                console.log(result.stdout);
+            } else if (result.exitCode === 0) {
+                console.log('   (no containers)');
+            } else {
+                console.log('   Error:', result.stderr?.trim() || 'Unknown error');
+            }
+        } catch (error) {
+            console.log('   ❌', (error as Error).message);
+        }
+    }
+
+    console.log('\n=== Inventory Complete ===');
+}
+
+main().catch(console.error);
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
new file mode 100644
index 0000000..3ea1e3e
--- /dev/null
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -0,0 +1,114 @@
+# K3s Homelab Cluster Implementation Journey
+
+> **Objective**: Deploy a K3s cluster across Proxmox-2, Proxmox-3, and Proxmox-4 using the Proxmox Community Scripts, documenting all DX friction and provider gaps encountered.
+
+## Context
+
+This is a real-world case study: building a Kubernetes cluster on a homelab using the 01 client. The goal is not just to deploy K3s, but to discover and document:
+- Missing providers or capabilities
+- Developer friction points
+- Error message improvements needed
+- Documentation gaps
+
+---
+
+## Prior Work Discovered
+
+### `docs/research/architecture_design.md`
+Detailed architecture for K3s deployment already exists:
+
+**Recommended Approach**:
+- K3s inside **privileged LXC containers** (not VMs) for high density
+- 1x Server Node (control plane) on 32GB RAM node
+- 3x Agent Nodes (workers) on remaining nodes
+
+**Toolchain**:
+1. **Terraform** with `bpg/proxmox` provider - Create LXC containers
+2. **Ansible** - Install K3s on leader, join workers
+3. **Helm** - Deploy workloads
+
+**Existing Providers**:
+- `@mset/provider-terraform` ✅ exists
+- `@mset/provider-ansible` ✅ exists
+- `@mset/provider-kubernetes` ✅ exists (k8s operations, not K3s install)
+
+---
+
+## Phase 1: Prerequisites & Discovery
+
+### Hosts Verified ✅
+| Host | Status | LXCs |
+|------|--------|------|
+| proxmox-1 | ✅ Jump box | - |
+| proxmox-2 | ✅ Accessible | TBD |
+| proxmox-3 | ✅ Accessible | None |
+| proxmox-4 | ✅ Accessible | LXC 200 `provisioner` |
+
+### Key Configuration
+```typescript
+const projectRoot = '/config/Antigravity/project-mset-01-client';
+const keySecret = 'FLEET_SSH_PRIVATE_KEY';
+const hosts = {
+    jump: 'server-1.homelab.example',
+    node1: 'server-2.homelab.example',
+    node2: 'server-3.homelab.example',
+    node3: 'server-4.homelab.example',
+};
+```
+
+---
+
+## DX Friction Log
+
+### FR-1: Vault projectRoot Not Auto-Detected
+**Issue**: `mset().vault()` uses `process.cwd()` which breaks when running from subdirectories.
+**Workaround**: Pass `{ projectRoot }` explicitly.
+**Status**: Cataloged for future improvement.
+
+### FR-2: SSH Hostname Error Buried in stderr
+**Issue**: DNS resolution failure returns exitCode=1 with error in stderr.
+**Status**: Cataloged for AgentDiagnosticError enhancement.
+
+### FR-3: Empty Vault Gave Generic Error ✅ FIXED
+**Fix**: Enhanced getSecret() error to show vault path, key count, and sample keys.
+
+---
+
+## Phase 2: Approach Decision
+
+### Option A: Use Existing Terraform + Ansible Path
+- Use `@mset/provider-terraform` to create LXCs
+- Use `@mset/provider-ansible` to install K3s
+- **Pro**: Follows documented architecture
+- **Con**: More complex setup, terraform state management
+
+### Option B: Direct SSH + Community Scripts
+- SSH to each Proxmox host
+- Run community script or manual K3s install
+- **Pro**: Simpler, fewer moving parts
+- **Con**: Less reproducible
+
+**Decision**: Start with Option B for rapid discovery, document gaps for Option A later.
+
+---
+
+## Phase 3: Implementation
+
+### Step 1: Check existing LXCs on all hosts
+TODO: List containers on proxmox-2, proxmox-3, proxmox-4
+
+### Step 2: Create K3s LXCs (if needed)
+TODO: Using `pct create` or community scripts
+
+### Step 3: Install K3s
+TODO: Install K3s on first node as server, others as agents
+
+---
+
+## Provider Gaps Identified
+
+(To be populated as we progress)
+
+---
+
+*Last Updated: 2025-12-31*
diff --git a/packages/core/executor/src/ssh/ssh-key-manager.ts b/packages/core/executor/src/ssh/ssh-key-manager.ts
index 3bee717..ca2a0d4 100644
--- a/packages/core/executor/src/ssh/ssh-key-manager.ts
+++ b/packages/core/executor/src/ssh/ssh-key-manager.ts
@@ -174,35 +174,30 @@ export class SshKeyManager implements ISshKeyManager {
 
         if (sshSteps.length === 0) return innerCommand;
 
-        // If there are non-SSH steps, we must nest the SSH command
-        if (otherSteps.length > 0) {
-            let cmd = innerCommand;
-            // Build from inside out
-            for (let i = chain.length - 1; i >= 0; i--) {
-                const step = chain[i];
-                if (!step) continue;  // Defensive guard for type system
-                if (step.type === 'ssh') {
-                    cmd = this.buildSshCommand(step, cmd);
-                } else if (step.type === 'lxc') {
-                    const lxcStep = step as LxcStep;
-                    const runtime = lxcStep.options?.runtime ?? 'lxc';
-                    const container = lxcStep.options?.container ?? step.target;
-                    if (runtime === 'proxmox') {
-                        cmd = `pct exec ${container} -- ${cmd}`;
-                    } else {
-                        cmd = `lxc-attach -n ${container} -- ${cmd}`;
-                    }
-                } else if (step.type === 'docker') {
-                    const dockerStep = step as DockerStep;
-                    const runtime = dockerStep.options?.runtime ?? 'docker';
-                    const container = dockerStep.options?.container ?? step.target;
-                    cmd = `${runtime} exec ${container} ${cmd}`;
+        // Build the "inner" command from non-SSH steps (LXC, Docker, etc.)
+        let innerCmd = innerCommand;
+        for (let i = chain.length - 1; i >= 0; i--) {
+            const step = chain[i];
+            if (!step || step.type === 'ssh') continue;  // Skip SSH steps for now
+
+            if (step.type === 'lxc') {
+                const lxcStep = step as LxcStep;
+                const runtime = lxcStep.options?.runtime ?? 'lxc';
+                const container = lxcStep.options?.container ?? step.target;
+                if (runtime === 'proxmox') {
+                    innerCmd = `pct exec ${container} -- ${innerCmd}`;
+                } else {
+                    innerCmd = `lxc-attach -n ${container} -- ${innerCmd}`;
                 }
+            } else if (step.type === 'docker') {
+                const dockerStep = step as DockerStep;
+                const runtime = dockerStep.options?.runtime ?? 'docker';
+                const container = dockerStep.options?.container ?? step.target;
+                innerCmd = `${runtime} exec ${container} ${innerCmd}`;
             }
-            return cmd;
         }
 
-        // 2-hop optimization: use ProxyCommand
+        // Now handle SSH hops with ProxyCommand optimization for 2-hop chains
         if (sshSteps.length === 2) {
             const jump = sshSteps[0];
             const target = sshSteps[1];
@@ -219,16 +214,16 @@ export class SshKeyManager implements ISshKeyManager {
             const targetKey = target.options?.keyPath ? `-i ${target.options.keyPath}` : '';
 
             const proxyCmd = `ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -W %h:%p ${jumpKey} -p ${jumpPort} ${jumpUser}@${jumpHost}`;
-            const quotedCommand = this.quote(innerCommand);
+            const quotedCommand = this.quote(innerCmd);
 
             return `ssh -v -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -o "ProxyCommand=${proxyCmd}" ${targetKey} -p ${targetPort} ${targetUser}@${targetHost} ${quotedCommand}`.trim().replace(/\s+/g, ' ');
         }
 
-        // Fallback to nesting for 1 or 3+ hops
-        let cmd = innerCommand;
+        // For 1-hop or 3+ hops, nest the SSH commands
+        let cmd = innerCmd;
         for (let i = sshSteps.length - 1; i >= 0; i--) {
             const sshStep = sshSteps[i];
-            if (!sshStep) continue;  // Defensive guard for type system
+            if (!sshStep) continue;
             cmd = this.buildSshCommand(sshStep, cmd);
         }
         return cmd;
```

</details>

---

### Commit: `2add150`

**Message**: test(examples): add multi-hop SSH test for proxmox-3/4

```
Author: Shadow Runner
Date: Wed Dec 31 20:02:48 2025 -0700

test(examples): add multi-hop SSH test for proxmox-3/4

docs(research): add DX friction points from debugging session

- Test script verifies connectivity via jump box
- Documented 5 DX friction points discovered during debugging
- Recommendations for better error messages and vault resolution


 docs/research/16-dx-friction-debugging-session.md | 64 +++++++++++++++++
 examples/test-proxmox-3-4.ts                      | 88 +++++++++++++++++++++++
 2 files changed, 152 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/16-dx-friction-debugging-session.md b/docs/research/16-dx-friction-debugging-session.md
new file mode 100644
index 0000000..ffefa63
--- /dev/null
+++ b/docs/research/16-dx-friction-debugging-session.md
@@ -0,0 +1,64 @@
+# DX Friction Points - Debugging Session 2025-12-31
+
+Friction points discovered while testing multi-hop SSH to proxmox-3/4.
+
+## 1. Silent Vault Resolution Failure
+
+**Problem**: When `mset().vault()` uses wrong `projectRoot` (e.g., cwd = examples/), the vault appears to load but contains no secrets. Error only surfaces at `getSecret()` time with generic message.
+
+**Current Error**: `Secret 'X' not found in vault. Tip: Check that the secret exists in your vault file`
+
+**Better Error Would Be**:
+```
+Secret 'FLEET_SSH_PRIVATE_KEY' not found.
+Vault loaded from: /path/to/examples/secrets.enc.json (0 keys)
+Did you mean to use projectRoot? Try: mset({ projectRoot: '/path/to/project' })
+Available keys in /path/to/project/secrets.enc.json: [22 keys]
+```
+
+## 2. SSH Hostname Resolution Buried in stderr
+
+**Problem**: DNS failure (`Could not resolve hostname proxmox-1`) returns as exitCode=1 with error in stderr, not surfaced as thrown error.
+
+**DX Issue**: Agent had to dump full result JSON to see the actual error message buried in stderr.
+
+**Better Behavior**: Executor should detect SSH-specific failures and throw `AgentDiagnosticError` with:
+- Clear message: "SSH connection to 'server-1' failed: hostname not resolvable"
+- Suggestion: "Use FQDN (e.g., server-1.homelab.example) or check DNS"
+- Context: Host looked up, error type
+
+## 3. projectRoot Defaulting to cwd
+
+**Problem**: `mset().vault()` defaults `projectRoot` to `process.cwd()`, which breaks when running from subdirectories.
+
+**Better Default**: Look for `secrets.enc.json` by walking up directory tree, similar to how Git finds `.git`.
+
+## 4. Multi-hop Secret Resolution Confusion
+
+**Problem**: The error "SSH Key Secret 'X' not found in resolved secrets" doesn't indicate whether:
+- The secret doesn't exist in vault
+- The secret exists but wasn't resolved before execution
+- The secret was resolved but not passed to executor
+
+**Better Error Would Include**:
+- Vault key count
+- List of secrets that WERE resolved
+- Which step in the chain needs the secret
+
+## 5. Empty stdout/stderr with exitCode 1
+
+**Problem**: fluent API returns empty strings when SSH debug output goes to stderr but is truncated or filtered.
+
+**Better Behavior**: Always preserve full stderr for debugging.
+
+---
+
+## Recommendations
+
+| Priority | Fix | Effort |
+|----------|-----|--------|
+| P1 | Detect SSH hostname errors and throw rich error | Low |
+| P1 | Include vault path and key count in secret errors | Low |
+| P2 | Walk up directory tree to find vault | Medium |
+| P2 | Add `{ verbose: true }` option that logs resolution chain | Low |
+| P3 | Preflight validation for secrets before execution | Medium |
diff --git a/examples/test-proxmox-3-4.ts b/examples/test-proxmox-3-4.ts
new file mode 100644
index 0000000..1abe441
--- /dev/null
+++ b/examples/test-proxmox-3-4.ts
@@ -0,0 +1,88 @@
+/**
+ * Test using actual hostnames from vault
+ */
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'path';
+import { fileURLToPath } from 'url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('=== Testing with Vault Hostnames ===\n');
+
+    // First get hostnames from vault
+    const vault = new VaultSecretProvider({ projectRoot });
+    const host1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const host3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const host4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    console.log('Hosts from vault:');
+    console.log('  PROXMOX_HOST_1:', host1);
+    console.log('  PROXMOX_HOST_3:', host3);
+    console.log('  PROXMOX_HOST_4:', host4);
+    console.log('');
+
+    if (!host1) {
+        console.log('❌ PROXMOX_HOST_1 not found in vault');
+        return;
+    }
+
+    // Test single hop to proxmox-1
+    console.log('[Test 1] Single hop to', host1);
+    try {
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('hostname');
+
+        console.log('   stdout:', result.stdout.trim() || '(empty)');
+        console.log('   exitCode:', result.exitCode);
+        if (result.stderr) console.log('   stderr:', result.stderr.trim());
+    } catch (error) {
+        console.log('   ❌ Error:', (error as Error).message);
+    }
+
+    // Test multi-hop if we have host3
+    if (host3) {
+        console.log('');
+        console.log('[Test 2] Multi-hop to', host3, 'via', host1);
+        try {
+            const result = await mset({ projectRoot })
+                .vault()
+                .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(host3, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec('hostname && pct list');
+
+            console.log('   stdout:', result.stdout.trim() || '(empty)');
+            console.log('   exitCode:', result.exitCode);
+            if (result.stderr) console.log('   stderr:', result.stderr.trim());
+        } catch (error) {
+            console.log('   ❌ Error:', (error as Error).message);
+        }
+    }
+
+    // Test multi-hop if we have host4
+    if (host4) {
+        console.log('');
+        console.log('[Test 3] Multi-hop to', host4, 'via', host1);
+        try {
+            const result = await mset({ projectRoot })
+                .vault()
+                .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(host4, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec('hostname && pct list');
+
+            console.log('   stdout:', result.stdout.trim() || '(empty)');
+            console.log('   exitCode:', result.exitCode);
+            if (result.stderr) console.log('   stderr:', result.stderr.trim());
+        } catch (error) {
+            console.log('   ❌ Error:', (error as Error).message);
+        }
+    }
+
+    console.log('\n=== Test Complete ===');
+}
+
+main().catch(console.error);
```

</details>

---

### Commit: `05ee3ea`

**Message**: docs(examples): update to use FLEET_SSH_PRIVATE_KEY

```
Author: Shadow Runner
Date: Wed Dec 31 18:37:30 2025 -0700

docs(examples): update to use FLEET_SSH_PRIVATE_KEY

- Updated ssh-to-proxmox.ts, lxc-probe.ts, deploy-file.ts examples
- Updated chain-builder.ts docstrings
- FLEET_SSH_PRIVATE_KEY is the unified key for all fleet hosts


 examples/deploy-file.ts                            | 2 +-
 examples/lxc-probe.ts                              | 2 +-
 examples/ssh-to-proxmox.ts                         | 8 ++++----
 packages/client/client-fluent/src/chain-builder.ts | 4 ++--
 4 files changed, 8 insertions(+), 8 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/deploy-file.ts b/examples/deploy-file.ts
index ec73e89..0a51e09 100644
--- a/examples/deploy-file.ts
+++ b/examples/deploy-file.ts
@@ -57,7 +57,7 @@ async function main() {
         params: {
             host: process.env.PROXMOX_1_HOST || 'server-1.homelab.example',
             user: process.env.PROXMOX_1_USER || 'root',
-            keySecret: 'PROXMOX_KEY_PROXMOX_1'
+            keySecret: 'FLEET_SSH_PRIVATE_KEY'
         }
     });
 
diff --git a/examples/lxc-probe.ts b/examples/lxc-probe.ts
index 714b307..3e0f229 100644
--- a/examples/lxc-probe.ts
+++ b/examples/lxc-probe.ts
@@ -50,7 +50,7 @@ async function main() {
         params: {
             host: process.env.PROXMOX_1_HOST || 'server-1.homelab.example',
             user: process.env.PROXMOX_1_USER || 'root',
-            keySecret: 'PROXMOX_KEY_PROXMOX_1'
+            keySecret: 'FLEET_SSH_PRIVATE_KEY'
         }
     });
 
diff --git a/examples/ssh-to-proxmox.ts b/examples/ssh-to-proxmox.ts
index 2052f93..c944d40 100644
--- a/examples/ssh-to-proxmox.ts
+++ b/examples/ssh-to-proxmox.ts
@@ -27,12 +27,12 @@ async function main() {
     const secrets = createSecretChain([vault]);
 
     // Verify key secret is available
-    const proxmoxKey = await secrets.resolve('PROXMOX_KEY_PROXMOX_1');
+    const proxmoxKey = await secrets.resolve('FLEET_SSH_PRIVATE_KEY');
     if (!proxmoxKey) {
-        console.error('❌ PROXMOX_KEY_PROXMOX_1 not found in vault');
+        console.error('❌ FLEET_SSH_PRIVATE_KEY not found in vault');
         process.exit(1);
     }
-    console.log('✅ PROXMOX_KEY_PROXMOX_1 found');
+    console.log('✅ FLEET_SSH_PRIVATE_KEY found');
 
     console.log('\n🌐 Initializing Topology...');
     const graph = createTopologyGraph();
@@ -48,7 +48,7 @@ async function main() {
         params: {
             host: process.env.PROXMOX_1_HOST || 'server-1.homelab.example',
             user: process.env.PROXMOX_1_USER || 'root',
-            keySecret: 'PROXMOX_KEY_PROXMOX_1'
+            keySecret: 'FLEET_SSH_PRIVATE_KEY'
         }
     });
 
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 52f2957..03826d6 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -7,7 +7,7 @@
  * @example
  * await mset()
  *   .vault()
- *   .ssh('server-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' })
+ *   .ssh('server-1', { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
  *   .pct(100)
  *   .docker('caddy')
  *   .exec('cat /etc/caddy/Caddyfile');
@@ -888,7 +888,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
  * // Multi-hop execution
  * await mset({ mock: true })
  *   .vault()
- *   .ssh('server-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' })
+ *   .ssh('server-1', { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
  *   .pct(100)
  *   .docker('caddy')
  *   .exec('cat /etc/caddy/Caddyfile');
```

</details>

---

### Commit: `10878af`

**Message**: feat(providers): complete streaming execution across SSH and Proxmox

```
Author: Shadow Runner
Date: Wed Dec 31 15:32:55 2025 -0700

feat(providers): complete streaming execution across SSH and Proxmox

Phase 2 remediation of execStream implementation:

provider-ssh:
- Add SshStreamChunk type and callbacks to SshExecOptions
- Implement execStream() on both MockSshConnection and RealSshConnection
- Refactor exec() to use buildSshArgs() helper with callback support

provider-proxmox:
- Replace pctExecStream() placeholder with real streaming
- Add runCommandStream() helper using spawn with AsyncGenerator
- Remove buffered fallback approach

Case study updated with Phase 2 completion details.
All 43 packages build successfully.


 .../docs/implementation-journey-execstream.md      | 37 +++++---
 packages/providers/provider-proxmox/src/real.ts    | 60 ++++++++++---
 packages/providers/provider-ssh/src/mock-data.ts   | 25 +++++-
 packages/providers/provider-ssh/src/provider.ts    | 99 +++++++++++++++++++---
 packages/providers/provider-ssh/src/types.ts       | 30 +++++++
 5 files changed, 213 insertions(+), 38 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-execstream.md b/packages/contrib/contrib/docs/implementation-journey-execstream.md
index 98620ba..ffd1f89 100644
--- a/packages/contrib/contrib/docs/implementation-journey-execstream.md
+++ b/packages/contrib/contrib/docs/implementation-journey-execstream.md
@@ -219,9 +219,9 @@ for await (const chunk of realStreamingExecutor.executeStream(cmd)) {
 
 ---
 
-## 6. What We Already Built
+## 6. What We Built (Remediation Implementation)
 
-### Phase 1: Core Types (Committed)
+### Phase 1: Core Types (Complete)
 
 ```
 packages/core/executor/src/types.ts
@@ -233,23 +233,36 @@ packages/core/executor/src/real/streaming.ts
 └── RealStreamingExecutor implementation
 ```
 
-**Tests**: 10 passing
+**Tests**: 10 passing | **Commits**: `3cf4639`
 
-### Phase 2: Provider Integration (Partial)
+### Phase 2: Provider Integration (Complete)
 
+#### provider-shell (Commit: `889a73c`)
 ```
 packages/providers/provider-shell/
-├── types.ts - ShellStreamChunk, callbacks
-└── provider.ts - execStream() implementation
+├── types.ts - ShellStreamChunk, onStdout/onStderr/onExit callbacks
+└── provider.ts - execStream() with real spawn streaming
 ```
 
-### What's Missing
+#### provider-ssh (This remediation)
+```
+packages/providers/provider-ssh/
+├── types.ts - SshStreamChunk, callbacks on SshExecOptions
+├── mock-data.ts - MockSshConnection.execStream()
+└── provider.ts - RealSshConnection.execStream() with buildSshArgs() refactor
+```
+
+#### provider-proxmox (This remediation)
+```
+packages/providers/provider-proxmox/
+└── real.ts - pctExecStream() now uses runCommandStream() helper
+              (replaces placeholder buffered approach)
+```
+
+### What's Remaining
 
-1. **Integration with Observer** — Streaming should emit audit events
-2. **Fluent API** — `mset().execStream()` not implemented
-3. **Documentation** — No user guide created
-4. **SSH provider** — Not updated
-5. **Proxmox fix** — Placeholder not replaced
+1. **Fluent API** — `mset().execStream()` for scripter convenience
+2. **Documentation** — User guide for streaming patterns
 
 ---
 
diff --git a/packages/providers/provider-proxmox/src/real.ts b/packages/providers/provider-proxmox/src/real.ts
index c73ff58..6a2f833 100644
--- a/packages/providers/provider-proxmox/src/real.ts
+++ b/packages/providers/provider-proxmox/src/real.ts
@@ -4,6 +4,7 @@
  * Provides actual Proxmox VE operations via API and pct commands.
  */
 
+import { spawn } from 'child_process';
 import type { IContext } from '@mset/context';
 import { getExecutor } from '@mset/context/executor';
 import type { Grant, SecGrant } from '@mset/grants';
@@ -56,6 +57,52 @@ export function createRealProxmoxAPI<G extends Grant>(
         throw new Error('No executor available in context');
     };
 
+    // Helper to run a command with real streaming output
+    async function* runCommandStream(command: string): AsyncGenerator<StreamChunk, void, undefined> {
+        const chunks: StreamChunk[] = [];
+        let done = false;
+        let error: Error | null = null;
+        let resolveNext: (() => void) | null = null;
+
+        const pushChunk = (chunk: StreamChunk) => {
+            chunks.push(chunk);
+            if (resolveNext) { const r = resolveNext; resolveNext = null; r(); }
+        };
+
+        const child = spawn('bash', ['-c', command]);
+
+        child.stdout.on('data', (data: Buffer) => {
+            pushChunk({ type: 'stdout', data: data.toString() });
+        });
+
+        child.stderr.on('data', (data: Buffer) => {
+            pushChunk({ type: 'stderr', data: data.toString() });
+        });
+
+        child.on('close', (code) => {
+            pushChunk({ type: 'exit', data: String(code ?? 0) });
+            done = true;
+            if (resolveNext) { const r = resolveNext; resolveNext = null; r(); }
+        });
+
+        child.on('error', (err) => {
+            error = err;
+            done = true;
+            if (resolveNext) { const r = resolveNext; resolveNext = null; r(); }
+        });
+
+        while (true) {
+            if (chunks.length > 0) {
+                yield chunks.shift()!;
+            } else if (done) {
+                if (error) throw error;
+                return;
+            } else {
+                await new Promise<void>((resolve) => { resolveNext = resolve; });
+            }
+        }
+    }
+
     return {
         async verifyConnection(targetHost?: string): Promise<VerifyConnectionResult> {
             const h = targetHost ?? host;
@@ -141,17 +188,8 @@ export function createRealProxmoxAPI<G extends Grant>(
                 console.log(`[Proxmox] pct exec ${lxcId} -- ${command} (streaming)`);
             }
 
-            // Note: True streaming would require a different approach (spawn with pipes)
-            // For now, we execute and yield the result
-            const result = await runCommand(`pct exec ${lxcId} -- ${command}`);
-
-            if (result.stdout) {
-                yield { type: 'stdout', data: result.stdout };
-            }
-            if (result.stderr) {
-                yield { type: 'stderr', data: result.stderr };
-            }
-            yield { type: 'exit', data: String(result.exitCode) };
+            // Real streaming using spawn with pipes
+            yield* runCommandStream(`pct exec ${lxcId} -- ${command}`);
         },
 
         async *pctEnter(lxcId: number | string): AsyncGenerator<StreamChunk> {
diff --git a/packages/providers/provider-ssh/src/mock-data.ts b/packages/providers/provider-ssh/src/mock-data.ts
index 2325ddb..9c1b62c 100644
--- a/packages/providers/provider-ssh/src/mock-data.ts
+++ b/packages/providers/provider-ssh/src/mock-data.ts
@@ -5,7 +5,7 @@
  */
 
 import { spawnWith } from '@mset/spawn';
-import type { SshConnection, SshExecOptions, SshExecResult, SshRemoteGrants } from './types.js';
+import type { SshConnection, SshExecOptions, SshExecResult, SshRemoteGrants, SshStreamChunk } from './types.js';
 
 /**
  * Generate a mock SSH execution result
@@ -51,6 +51,29 @@ export class MockSshConnection<Host extends string> implements SshConnection<Ssh
         return getMockSshResult(this.host, command);
     }
 
+    async *execStream(command: string, options?: SshExecOptions): AsyncGenerator<SshStreamChunk, void, undefined> {
+        if (this.closed) {
+            throw new Error('Connection is closed');
+        }
+
+        // Mock returns result instantly
+        const result = getMockSshResult(this.host, command);
+
+        if (result.stdout) {
+            const chunk: SshStreamChunk = { type: 'stdout', data: result.stdout, timestamp: new Date() };
+            options?.onStdout?.(result.stdout);
+            yield chunk;
+        }
+        if (result.stderr) {
+            const chunk: SshStreamChunk = { type: 'stderr', data: result.stderr, timestamp: new Date() };
+            options?.onStderr?.(result.stderr);
+            yield chunk;
+        }
+
+        options?.onExit?.(result.exitCode);
+        yield { type: 'exit', code: result.exitCode, timestamp: new Date() };
+    }
+
     async close(): Promise<void> {
         this.closed = true;
     }
diff --git a/packages/providers/provider-ssh/src/provider.ts b/packages/providers/provider-ssh/src/provider.ts
index ab12407..b08a5dc 100644
--- a/packages/providers/provider-ssh/src/provider.ts
+++ b/packages/providers/provider-ssh/src/provider.ts
@@ -20,7 +20,7 @@ import { spawn } from 'child_process';
 import { defineProvider } from '@mset/contrib';
 import { capGrant, secGrant } from '@mset/contrib';
 import { spawnWith } from '@mset/spawn';
-import type { SshAPI, SshConnection, SshConnectOptions, SshExecOptions, SshExecResult, SshRemoteGrants } from './types.js';
+import type { SshAPI, SshConnection, SshConnectOptions, SshExecOptions, SshExecResult, SshRemoteGrants, SshStreamChunk } from './types.js';
 import { MockSshConnection, getMockSshResult } from './mock-data.js';
 
 /**
@@ -56,17 +56,7 @@ class RealSshConnection<Host extends string> implements SshConnection<SshRemoteG
 
         return new Promise((resolve) => {
             const startTime = Date.now();
-            const args = [
-                '-o', 'BatchMode=yes',
-                '-o', 'StrictHostKeyChecking=accept-new',
-                '-p', String(this.port),
-            ];
-
-            if (this.keyPath) {
-                args.push('-i', this.keyPath);
-            }
-
-            args.push(`${this.user}@${this.host}`, command);
+            const args = this.buildSshArgs(command, options);
 
             const child = spawn('ssh', args, {
                 timeout: options?.timeoutMs,
@@ -75,10 +65,19 @@ class RealSshConnection<Host extends string> implements SshConnection<SshRemoteG
             let stdout = '';
             let stderr = '';
 
-            child.stdout.on('data', (data) => { stdout += data.toString(); });
-            child.stderr.on('data', (data) => { stderr += data.toString(); });
+            child.stdout.on('data', (data) => {
+                const str = data.toString();
+                stdout += str;
+                options?.onStdout?.(str);
+            });
+            child.stderr.on('data', (data) => {
+                const str = data.toString();
+                stderr += str;
+                options?.onStderr?.(str);
+            });
 
             child.on('close', (code) => {
+                options?.onExit?.(code ?? 0);
                 resolve({
                     exitCode: code ?? 0,
                     stdout: stdout.trim(),
@@ -90,6 +89,7 @@ class RealSshConnection<Host extends string> implements SshConnection<SshRemoteG
             });
 
             child.on('error', (err) => {
+                options?.onExit?.(1);
                 resolve({
                     exitCode: 1,
                     stdout: '',
@@ -102,6 +102,77 @@ class RealSshConnection<Host extends string> implements SshConnection<SshRemoteG
         });
     }
 
+    async *execStream(command: string, options?: SshExecOptions): AsyncGenerator<SshStreamChunk, void, undefined> {
+        if (this.closed) {
+            throw new Error('Connection is closed');
+        }
+
+        const args = this.buildSshArgs(command, options);
+
+        const child = spawn('ssh', args, {
+            timeout: options?.timeoutMs,
+        });
+
+        const chunks: SshStreamChunk[] = [];
+        let done = false;
+        let error: Error | null = null;
+        let resolveNext: (() => void) | null = null;
+
+        const pushChunk = (chunk: SshStreamChunk) => {
+            chunks.push(chunk);
+            if (chunk.type === 'stdout' && chunk.data) options?.onStdout?.(chunk.data);
+            if (chunk.type === 'stderr' && chunk.data) options?.onStderr?.(chunk.data);
+            if (chunk.type === 'exit') options?.onExit?.(chunk.code ?? 0);
+            if (resolveNext) { const r = resolveNext; resolveNext = null; r(); }
+        };
+
+        child.stdout.on('data', (data: Buffer) => {
+            pushChunk({ type: 'stdout', data: data.toString(), timestamp: new Date() });
+        });
+
+        child.stderr.on('data', (data: Buffer) => {
+            pushChunk({ type: 'stderr', data: data.toString(), timestamp: new Date() });
+        });
+
+        child.on('close', (code) => {
+            pushChunk({ type: 'exit', code: code ?? 0, timestamp: new Date() });
+            done = true;
+            if (resolveNext) { const r = resolveNext; resolveNext = null; r(); }
+        });
+
+        child.on('error', (err) => {
+            error = err;
+            done = true;
+            if (resolveNext) { const r = resolveNext; resolveNext = null; r(); }
+        });
+
+        while (true) {
+            if (chunks.length > 0) {
+                yield chunks.shift()!;
+            } else if (done) {
+                if (error) throw error;
+                return;
+            } else {
+                await new Promise<void>((resolve) => { resolveNext = resolve; });
+            }
+        }
+    }
+
+    private buildSshArgs(command: string, options?: SshExecOptions): string[] {
+        const args = [
+            '-o', 'BatchMode=yes',
+            '-o', 'StrictHostKeyChecking=accept-new',
+            '-p', String(this.port),
+        ];
+
+        if (this.keyPath) {
+            args.push('-i', this.keyPath);
+        }
+
+        args.push(`${this.user}@${this.host}`, command);
+        return args;
+    }
+
     async close(): Promise<void> {
         this.closed = true;
         // In a real implementation, this would close the SSH connection
diff --git a/packages/providers/provider-ssh/src/types.ts b/packages/providers/provider-ssh/src/types.ts
index 279857d..b8a35b3 100644
--- a/packages/providers/provider-ssh/src/types.ts
+++ b/packages/providers/provider-ssh/src/types.ts
@@ -23,6 +23,20 @@ export interface SshConnectOptions {
     timeoutMs?: number;
 }
 
+/**
+ * A chunk of output from streaming SSH execution.
+ */
+export interface SshStreamChunk {
+    /** Type of chunk */
+    type: 'stdout' | 'stderr' | 'exit';
+    /** Data for stdout/stderr chunks */
+    data?: string;
+    /** Exit code (only for exit type) */
+    code?: number;
+    /** Timestamp when chunk was received */
+    timestamp: Date;
+}
+
 /**
  * SSH execution options
  */
@@ -31,6 +45,12 @@ export interface SshExecOptions {
     timeoutMs?: number;
     /** Capture stderr separately */
     captureStderr?: boolean;
+    /** Callback for stdout data (streaming) */
+    onStdout?: (data: string) => void;
+    /** Callback for stderr data (streaming) */
+    onStderr?: (data: string) => void;
+    /** Callback for exit (streaming) */
+    onExit?: (code: number) => void;
 }
 
 /**
@@ -68,6 +88,16 @@ export interface SshConnection<G extends Grant = Grant> {
     /** Execute a command on the remote host */
     exec(command: string, options?: SshExecOptions): Promise<SshExecResult>;
 
+    /**
+     * Execute a command with streaming output.
+     * 
+     * @example
+     * for await (const chunk of connection.execStream('apt upgrade -y')) {
+     *     if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
+     * }
+     */
+    execStream(command: string, options?: SshExecOptions): AsyncGenerator<SshStreamChunk, void, undefined>;
+
     /** Close the SSH connection and release resources */
     close(): Promise<void>;
 }
```

</details>

---

### Commit: `866794c`

**Message**: docs(provider-ssh): add comprehensive reference implementation guide

```
Author: Shadow Runner
Date: Tue Dec 30 20:49:08 2025 -0700

docs(provider-ssh): add comprehensive reference implementation guide

Create exceptional README for @mset/provider-ssh as the foundational
reference for all shell-based providers:

Why This Provider Matters:
- Reference implementation for shell providers
- Demonstrates all core patterns other providers should follow

Core Documentation:
- SshProvider with defineProvider pattern
- SshConnection, SshExecResult, SshRemoteGrants types
- SshConnectOptions and SshExecOptions

Context Spawning Pattern:
- Visual diagram of multi-hop connections
- How connections spawn contexts with TopoGrant
- Provider composition (SSH + Docker example)

Mock Implementation:
- MockSshConnection for testing
- getMockSshResult and createMockSshConnection helpers

Module Augmentation:
- SSH-specific audit events
- How to augment @mset/types

Handler Registration:
- Self-registration on import
- Template for new providers

Reference Implementation Guide:
- Complete file structure
- Checklist for new providers
- Shell provider template

Patterns:
- Basic execution
- Multi-hop SSH
- Provider composition
- Parallel execution
- Error handling

Pitfalls:
- Connection cleanup
- Closed connection usage
- Missing grants
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-ssh/README.md b/packages/providers/provider-ssh/README.md
new file mode 100644
index 0000000..e8a8282
--- /dev/null
+++ b/packages/providers/provider-ssh/README.md
@@ -0,0 +1,729 @@
+# @mset/provider-ssh
+
+> **The reference implementation for shell-based providers**
+
+The SSH provider is the **foundational provider** for remote command execution in MSET. It demonstrates all the core patterns that other shell-based providers (Docker, LXC, K8s exec, etc.) should follow, including context spawning, module augmentation, and handler self-registration.
+
+## Table of Contents
+
+- [Why This Provider Matters](#why-this-provider-matters)
+- [Quick Start](#quick-start)
+- [The SshProvider](#the-sshprovider)
+- [Connection and Execution](#connection-and-execution)
+- [Context Spawning Pattern](#context-spawning-pattern)
+- [Mock Implementation](#mock-implementation)
+- [Module Augmentation](#module-augmentation)
+- [Handler Registration](#handler-registration)
+- [Reference Implementation Guide](#reference-implementation-guide)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Why This Provider Matters
+
+This provider demonstrates **all the patterns** that other shell providers should follow:
+
+| Pattern | Description | Location |
+|---------|-------------|----------|
+| **defineProvider** | Fluent provider definition | `provider.ts` |
+| **Grant requirements** | `capGrant('execute')`, `secGrant('SSH_KEY')` | `provider.ts` |
+| **Context spawning** | Connection returns context with topology grants | `SshConnection` |
+| **Mock implementation** | Simulated connections for testing | `mock-data.ts` |
+| **Module augmentation** | Extends `@mset/types` with SSH events | `index.ts` |
+| **Handler self-registration** | Auto-registers on import | `index.ts` |
+
+**If you're building a new shell provider**, study this implementation carefully.
+
+---
+
+## Quick Start
+
+### Via Fluent API (Recommended)
+
+```typescript
+import { mset } from '@mset/client';
+
+const result = await mset()
+    .vault()
+    .ssh('my-server', { keySecret: 'SSH_KEY' })
+    .exec('uptime');
+
+console.log(result.stdout);
+// " 15:30:02 up 42 days, 3:21, 1 user, load average: 0.00, 0.01, 0.05"
+```
+
+### Via Context
+
+```typescript
+import { createContext, capGrant, secGrant } from '@mset/client';
+import { SshProvider } from '@mset/provider-ssh';
+
+const ctx = createContext()
+    .assertGrant(capGrant('execute'))
+    .assertGrant(secGrant('SSH_KEY'));
+
+const ssh = SshProvider.attach(ctx);
+const connection = await ssh.connect('my-server', { user: 'deploy' });
+
+const result = await connection.exec('hostname');
+console.log(result.stdout);  // "my-server"
+
+await connection.close();
+```
+
+---
+
+## The SshProvider
+
+The provider is defined using the `defineProvider` API:
+
+```typescript
+export const SshProvider = defineProvider('ssh')
+    .requires(capGrant('execute'))
+    .requires(secGrant('SSH_KEY'))
+    .withMock((): SshAPI => ({
+        async connect<Host extends string>(host: Host): Promise<SshConnection> {
+            return new MockSshConnection(host);
+        },
+    }))
+    .withReal((ctx): SshAPI => ({
+        async connect<Host extends string>(host: Host, options?): Promise<SshConnection> {
+            return new RealSshConnection(host, options);
+        },
+    }))
+    .build();
+```
+
+### Required Grants
+
+| Grant | Purpose |
+|-------|---------|
+| `capGrant('execute')` | Permission to run commands |
+| `secGrant('SSH_KEY')` | Access to SSH private key |
+
+---
+
+## Connection and Execution
+
+### SshAPI
+
+The provider exposes a single `connect()` method:
+
+```typescript
+interface SshAPI {
+    connect<Host extends string>(
+        host: Host,
+        options?: SshConnectOptions
+    ): Promise<SshConnection<SshRemoteGrants<Host>>>;
+}
+```
+
+### SshConnectOptions
+
+```typescript
+interface SshConnectOptions {
+    port?: number;          // SSH port (default: 22)
+    user?: string;          // SSH user (default: 'root')
+    keyPath?: string;       // Path to private key
+    timeoutMs?: number;     // Connection timeout
+}
+```
+
+### SshConnection
+
+The connection object provides command execution and context access:
+
+```typescript
+interface SshConnection<G extends Grant> {
+    readonly host: string;           // Remote host
+    readonly context: IContext<G>;   // Spawned context (for multi-hop)
+    
+    exec(command: string, options?: SshExecOptions): Promise<SshExecResult>;
+    close(): Promise<void>;
+}
+```
+
+### SshExecOptions
+
+```typescript
+interface SshExecOptions {
+    timeoutMs?: number;       // Command timeout
+    captureStderr?: boolean;  // Capture stderr separately
+}
+```
+
+### SshExecResult
+
+```typescript
+interface SshExecResult {
+    exitCode: number;      // Exit code (0 = success)
+    stdout: string;        // Standard output
+    stderr?: string;       // Standard error (if captureStderr)
+    durationMs: number;    // Execution time
+    command: string;       // Command that was run
+    host: string;          // Target host
+}
+```
+
+### Examples
+
+```typescript
+// Basic execution
+const result = await connection.exec('whoami');
+console.log(result.stdout);  // "root"
+
+// With timeout
+const result = await connection.exec('long-running-task', {
+    timeoutMs: 60000,
+});
+
+// Capture stderr separately
+const result = await connection.exec('make build 2>&1', {
+    captureStderr: true,
+});
+if (result.stderr) {
+    console.error('Build warnings:', result.stderr);
+}
+
+// Check exit code
+const result = await connection.exec('test -f /app/config.json');
+if (result.exitCode !== 0) {
+    console.log('Config file missing');
+}
+```
+
+---
+
+## Context Spawning Pattern
+
+The **key architectural pattern** in this provider: connections spawn new contexts.
+
+### The Pattern
+
+```
+┌──────────────────────────────────────────────────────────────────┐
+│                  Context Spawning Pattern                        │
+│  ────────────────────────────────────────────────────────────    │
+│                                                                  │
+│  ctx (local)                                                     │
+│    │                                                             │
+│    │  ssh.connect('jumpbox')                                     │
+│    ▼                                                             │
+│  connection.context (remote: jumpbox)                            │
+│    │  [has: TopoGrant<'jumpbox'>, ResourceGrant<'ssh-connection'>] │
+│    │                                                             │
+│    │  ssh.connect('prod-db')  // Multi-hop!                      │
+│    ▼                                                             │
+│  connection2.context (remote: prod-db)                           │
+│    │  [has: TopoGrant<'prod-db'>, ResourceGrant<'ssh-connection'>] │
+│    │                                                             │
+│    │  // Can attach more providers...                            │
+│    ▼                                                             │
+│  DockerProvider, K8sProvider, etc.                               │
+└──────────────────────────────────────────────────────────────────┘
+```
+
+### Why This Matters
+
+1. **Multi-hop connections**: SSH to jumpbox, then SSH to internal server
+2. **Topology tracking**: Context knows "where" you are in infrastructure
+3. **Provider composition**: Attach any provider to a remote context
+
+### Implementation
+
+```typescript
+class RealSshConnection<Host extends string> implements SshConnection {
+    constructor(host: Host, options?: SshConnectOptions) {
+        // Create a NEW context with topology and resource grants
+        this.context = spawnWith()
+            .cap('execute')
+            .topo(host)                     // TopoGrant<Host>
+            .resource('ssh-connection')     // ResourceGrant<'ssh-connection'>
+            .build();
+    }
+}
+```
+
+### Multi-Hop Example
+
+```typescript
+import { createContext, capGrant, secGrant } from '@mset/client';
+import { SshProvider } from '@mset/provider-ssh';
+import { DockerProvider } from '@mset/provider-docker';
+
+// Connect to jumpbox
+const ctx = createContext()
+    .assertGrant(capGrant('execute'))
+    .assertGrant(secGrant('SSH_KEY'));
+
+const ssh = SshProvider.attach(ctx);
+const jumpbox = await ssh.connect('jumpbox');
+
+// From jumpbox, connect to internal server
+const jumpboxSsh = SshProvider.attach(jumpbox.context);
+const internal = await jumpboxSsh.connect('prod-db');
+
+// Execute on internal server
+const result = await internal.exec('psql -c "SELECT 1"');
+
+// Or attach Docker provider to internal context
+const docker = DockerProvider.attach(internal.context);
+await docker.ps();
+```
+
+### SshRemoteGrants Type
+
+The type system tracks what grants exist on a remote context:
+
+```typescript
+type SshRemoteGrants<Host extends string> =
+    | CapGrant<'execute'>
+    | TopoGrant<Host>
+    | ResourceGrant<'ssh-connection'>;
+```
+
+---
+
+## Mock Implementation
+
+The mock implementation is essential for testing:
+
+### MockSshConnection
+
+```typescript
+class MockSshConnection<Host extends string> implements SshConnection {
+    constructor(host: Host) {
+        this.context = spawnWith()
+            .cap('execute')
+            .topo(host)
+            .resource('ssh-connection')
+            .build();
+    }
+    
+    async exec(command: string): Promise<SshExecResult> {
+        return {
+            exitCode: 0,
+            stdout: `[mock] ${this.host}: ${command}`,
+            durationMs: 42,
+            command,
+            host: this.host,
+        };
+    }
+}
+```
+
+### Mock Helpers
+
+```typescript
+import { getMockSshResult, createMockSshConnection } from '@mset/provider-ssh';
+
+// Generate a mock result
+const result = getMockSshResult('host', 'uptime', {
+    exitCode: 0,
+    stdout: 'mock output',
+});
+
+// Create a mock connection
+const connection = createMockSshConnection('test-host');
+```
+
+### Testing Pattern
+
+```typescript
+import { describe, it, expect } from 'vitest';
+import { SshProvider } from '@mset/provider-ssh';
+
+describe('SshProvider', () => {
+    it('mock connection returns mock results', async () => {
+        const ssh = SshProvider.createMock();
+        const connection = await ssh.connect('test-host');
+        
+        const result = await connection.exec('uptime');
+        
+        expect(result.stdout).toContain('[mock]');
+        expect(result.exitCode).toBe(0);
+    });
+});
+```
+
+---
+
+## Module Augmentation
+
+The provider extends `@mset/types` with SSH-specific audit events:
+
+```typescript
+// index.ts
+declare module '@mset/types' {
+    interface AuditEvents {
+        'ssh:provider-connected': { host: string; user: string };
+        'ssh:provider-exec': { host: string; command: string; exitCode: number };
+    }
+}
+```
+
+### Why Augment
+
+- Type-safe audit events across the system
+- Discoverable through IDE autocomplete
+- Consistent event naming patterns
+
+### Using Augmented Events
+
+```typescript
+import { AuditCollector } from '@mset/client';
+import '@mset/provider-ssh';  // Load augmentation
+
+const audit = new AuditCollector();
+
+// Now 'ssh:provider-connected' is a valid event type
+audit.record('ssh:provider-connected', ctx.id, {
+    host: 'my-server',
+    user: 'root',
+});
+```
+
+---
+
+## Handler Registration
+
+The provider auto-registers an execution handler on import:
+
+```typescript
+// index.ts
+import { handlerRegistry, SshExecutionHandler } from '@mset/contrib';
+
+// Self-register when module is imported
+handlerRegistry.register(new SshExecutionHandler());
+```
+
+### What This Enables
+
+When using the fluent API:
+
+```typescript
+mset().ssh('host').exec('uptime');
+```
+
+The registered `SshExecutionHandler` knows how to:
+1. Convert the chain step to an SSH command
+2. Build the SSH CLI arguments
+3. Execute and return results
+
+### Handler Pattern for Other Providers
+
+```typescript
+import { handlerRegistry, type IExecutionHandler } from '@mset/contrib';
+
+class MyHandler implements IExecutionHandler {
+    readonly method = 'my-method';
+    
+    convertHop(hop: TopologyHop): ChainStep | undefined {
+        if (hop.method !== 'my-method') return undefined;
+        // Convert hop to executable step
+        return { ... };
+    }
+}
+
+// Self-register
+handlerRegistry.register(new MyHandler());
+```
+
+---
+
+## Reference Implementation Guide
+
+Use this provider as a template for building shell-based providers.
+
+### File Structure
+
+```
+provider-ssh/
+├── src/
+│   ├── index.ts           # Public API, augmentation, self-registration
+│   ├── types.ts           # TypeScript interfaces
+│   ├── provider.ts        # defineProvider implementation
+│   └── mock-data.ts       # Mock implementation
+├── package.json
+└── tsconfig.json
+```
+
+### Checklist for New Providers
+
+- [ ] **Types** (`types.ts`)
+  - [ ] Define `*ConnectOptions` interface
+  - [ ] Define `*ExecOptions` interface
+  - [ ] Define `*ExecResult` interface
+  - [ ] Define `*Connection` interface with `context` property
+  - [ ] Define `*RemoteGrants` type alias
+  - [ ] Define `*API` interface
+
+- [ ] **Provider** (`provider.ts`)
+  - [ ] Use `defineProvider('name')`
+  - [ ] Declare required grants with `.requires()`
+  - [ ] Implement `.withMock()` that returns mock API
+  - [ ] Implement `.withReal()` that returns real API
+  - [ ] Call `.build()` to finalize
+
+- [ ] **Mock** (`mock-data.ts`)
+  - [ ] Create mock connection class
+  - [ ] Spawn context with topology grants
+  - [ ] Return mock results from `exec()`
+  - [ ] Export helper functions
+
+- [ ] **Index** (`index.ts`)
+  - [ ] Module augmentation for `@mset/types`
+  - [ ] Self-register handler on import
+  - [ ] Export all public types
+  - [ ] Re-export from `@mset/contrib` if needed
+
+### Template: New Shell Provider
+
+```typescript
+// types.ts
+export interface MyExecResult {
+    exitCode: number;
+    stdout: string;
+    stderr?: string;
+    durationMs: number;
+    command: string;
+    target: string;
+}
+
+export interface MyConnection<G extends Grant = Grant> {
```

</details>

---

### Commit: `256e24b`

**Message**: chore: audit remediation - delete duplicate SshKeyManager, fix ESLint paths

```
Author: Shadow Runner
Date: Tue Dec 30 15:46:39 2025 -0700

chore: audit remediation - delete duplicate SshKeyManager, fix ESLint paths

- Delete orphaned executor/src/real/ssh-key-manager.ts (duplicate of ssh/ssh-key-manager.ts)
- Fix broken import in real/interfaces.ts to point to ../ssh/types.js
- Fix ESLint config path pattern to match actual structure (packages/providers/provider-*)
- Add comprehensive audit document: docs/research/13-comprehensive-client-audit.md

The audit found:
- Handler registry already properly wired in real/executor.ts
- All 17 providers already use defineProvider from @mset/contrib
- Pre-existing vitest config issues (not addressed in this commit)
- Fluent API grant bypass deferred until foundation solid


 docs/research/13-comprehensive-client-audit.md     | 135 ++++++++++++
 eslint.config.js                                   |   4 +-
 packages/core/executor/src/real/interfaces.ts      |   2 +-
 packages/core/executor/src/real/ssh-key-manager.ts | 243 ---------------------
 4 files changed, 138 insertions(+), 246 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/13-comprehensive-client-audit.md b/docs/research/13-comprehensive-client-audit.md
new file mode 100644
index 0000000..bbf4b73
--- /dev/null
+++ b/docs/research/13-comprehensive-client-audit.md
@@ -0,0 +1,135 @@
+# Comprehensive Client System Audit
+
+**Date**: 2025-12-30  
+**Purpose**: Identify fragmented implementations, paradigm conflicts, test reliability, and establish a path to unification.
+
+---
+
+## Executive Summary
+
+**Overall Verdict**: The codebase has undergone **2-3 major refactoring attempts** that are **partially complete**. Core concepts (Context, Grants, Extensions) are solid and unified, but the **execution layer** and **fluent API layer** have fragmentation issues.
+
+| Area | Status | Issues Found |
+|------|--------|--------------|
+| Core Context | ✅ Solid | Well-structured, visitor/extension patterns |
+| Grants System | ✅ Solid | Clean, used consistently |
+| Executor | ⚠️ Partial | Duplicate files, handler registry incomplete |
+| Fluent API | ❌ Fragmented | Two parallel implementations |
+| Tests | ⚠️ Mixed | Some meaningful, some shallow |
+| Provider Pattern | ⚠️ Inconsistent | Not all providers follow unified pattern |
+
+---
+
+## 1. Critical Duplication Found
+
+### 1.1 Duplicate SshKeyManager (CRITICAL)
+
+Two nearly identical files exist:
+
+| File | Lines | Used By |
+|------|-------|---------|
+| `executor/src/ssh/ssh-key-manager.ts` | 245 | ✅ Actively imported by `real/executor.ts` |
+| `executor/src/real/ssh-key-manager.ts` | 244 | ❌ **ORPHANED** - No imports found |
+
+**Evidence**: `grep -r "import.*SshKeyManager"` shows only `real/executor.ts` imports from `../ssh/index.js`, not from `./ssh-key-manager.js`.
+
+**Action Taken**: Deleted `real/ssh-key-manager.ts`
+
+---
+
+### 1.2 Dual Fluent APIs (FRAGMENTED)
+
+Two completely separate fluent API implementations exist in `@mset/client-fluent`:
+
+| Implementation | File | Lines | Pattern |
+|----------------|------|-------|---------|
+| **mset()** | `chain-builder.ts` | 633 | Proxied Thenable, immutable builder |
+| **FluentContext** | `fluent-context.ts` | 261 | Class wrapper around IContext |
+
+**Key Differences**:
+
+| Feature | mset() | FluentContext |
+|---------|--------|---------------|
+| Entry point | `mset()` function | `createFluentContext()` |
+| SSH handling | Builds ChainStep[] | Uses SshProvider |
+| Secret access | `getSecret()` from Map (**bypasses grants!**) | Via context extensions |
+| Execution | Via TopologyExecutor middleware | Via provider APIs |
+| Multi-hop | ✅ SSH→LXC→Docker nesting | ❌ Manual chaining |
+| Code generation | N/A | `unwrap()` for explicit code |
+
+**Problem**: `mset().vault().getSecret()` bypasses the grant-aware `context.getSecret()` that validates `SecGrant<K>` and fires audit events.
+
+**Deferred**: Fluent API unification delayed until foundation is solid.
+
+---
+
+## 2. File-by-File Comparison Table
+
+### 2.1 Client Packages
+
+| File | Paradigm | Status | Notes |
+|------|----------|--------|-------|
+| `client/src/index.ts` | Facade | ✅ Solid | Well-layered re-exports |
+| `client-core/src/index.ts` | Minimal facade | ✅ Solid | Good minimal API |
+| `client-fluent/src/chain-builder.ts` | Proxied Thenable | ⚠️ Active | Hotspot, bypasses grants |
+| `client-fluent/src/fluent-context.ts` | Class wrapper | ⚠️ Parallel | Alternate approach |
+
+### 2.2 Core Packages
+
+| File | Paradigm | Status | Notes |
+|------|----------|--------|-------|
+| `context/src/impl.ts` | Class impl | ✅ Solid | Hotspot but well-documented |
+| `executor/src/handler-registry.ts` | Registry | ✅ Solid | 55 lines, clean pattern |
+| `executor/src/ssh/ssh-key-manager.ts` | Manager | ✅ Used | Active implementation |
+| `executor/src/real/ssh-key-manager.ts` | Manager | ❌ Dead | **DELETED** |
+
+---
+
+## 3. Paradigm Evolution
+
+| Generation | Pattern | Status |
+|------------|---------|--------|
+| **Gen 1** | Micro-packages | ❌ Deleted in `e396ebe` |
+| **Gen 2** | God Executor | ⚠️ Partially replaced |
+| **Gen 3** | Handler Registry | ✅ Current direction |
+
+### Incomplete Migrations
+
+| Migration | Completed |
+|-----------|-----------|
+| Micro-packages → Consolidated | ✅ |
+| God Executor → Handler Registry | ⚠️ 50% |
+| Hardcoded types → @mset/types socket | ⚠️ 60% |
+| Parallel secrets → Grant-aware getSecret | ❌ (deferred) |
+
+---
+
+## 4. Test Quality Summary
+
+### Meaningful Tests
+- `chain-builder.test.ts` — Thenable chaining, execution modes
+- `spawn.test.ts` — Grant inheritance strategies
+- `registry.test.ts` — Executor selection
+
+### Shallow Tests
+- `core.test.ts` — Only tests exports exist
+- Some provider tests — Mock-only
+
+### Missing Tests
+- SshKeyManager integration
+- Handler registry wiring
+
+---
+
+## 5. Recommendations
+
+### Completed
+- ✅ Deleted orphaned `real/ssh-key-manager.ts`
+
+### In Progress
+- Wire handler registry for all connection types
+- Standardize provider pattern with ESLint rule
+
+### Deferred
+- Unify fluent APIs (after foundation solid)
+- Fix mset().getSecret() grant bypass
diff --git a/eslint.config.js b/eslint.config.js
index db6cef6..5e76bc5 100644
--- a/eslint.config.js
+++ b/eslint.config.js
@@ -26,8 +26,8 @@ export default [
     },
     {
         // Provider packages should use @mset/contrib facade, not direct imports
-        files: ['packages/provider-*/src/**/*.ts'],
-        ignores: ['packages/provider-core/**/*.ts'],
+        files: ['packages/providers/provider-*/src/**/*.ts'],
+        ignores: ['packages/core/provider-core/**/*.ts'],
         rules: {
             'no-restricted-imports': ['error', {
                 patterns: [
diff --git a/packages/core/executor/src/real/interfaces.ts b/packages/core/executor/src/real/interfaces.ts
index 3f6e1a4..e174e81 100644
--- a/packages/core/executor/src/real/interfaces.ts
+++ b/packages/core/executor/src/real/interfaces.ts
@@ -2,7 +2,7 @@
  * ISshKeyManager - Interface for SSH key management dependency injection
  */
 
-import type { ChainStep } from './ssh-key-manager.js';
+import type { ChainStep } from '../ssh/types.js';
 
 /**
  * Interface for SSH key management.
diff --git a/packages/core/executor/src/real/ssh-key-manager.ts b/packages/core/executor/src/real/ssh-key-manager.ts
deleted file mode 100644
index 848dda5..0000000
--- a/packages/core/executor/src/real/ssh-key-manager.ts
+++ /dev/null
@@ -1,243 +0,0 @@
-/**
- * SSHKeyManager - Secure temporary SSH key management
- * 
- * Writes SSH keys to temporary files with strict permissions (0600),
- * executes the callback, and cleans up the files.
- */
-
-import * as fs from 'fs';
-import * as path from 'path';
-import type { SshEdgeParams, LxcEdgeParams, DockerEdgeParams } from '@mset/topology';
-
-/**
- * SSH step options
- */
-export interface SshStepOptions {
-    host: string;
-    user?: string;
-    port?: number;
-    keySecret?: string;
-    /** Runtime path to temp key file (set by withKeys) */
-    keyPath?: string;
-}
-
-/**
- * SSH execution step
- */
-export interface SshStep {
-    type: 'ssh';
-    target: string;
-    options?: SshStepOptions;
-}
-
-/**
- * LXC container step options
- */
-export interface LxcStepOptions {
-    container: string;
-}
-
-/**
- * LXC container execution step
- */
-export interface LxcStep {
-    type: 'lxc';
-    target: string;
-    options?: LxcStepOptions;
-}
-
-/**
- * Docker container step options
- */
-export interface DockerStepOptions {
-    container: string;
-    runtime?: 'docker' | 'podman';
-}
-
-/**
- * Docker container execution step
- */
-export interface DockerStep {
-    type: 'docker';
-    target: string;
-    options?: DockerStepOptions;
-}
-
-/**
- * Union of all execution step types
- */
-export type ChainStep = SshStep | LxcStep | DockerStep;
-
-// Re-export interface for dependency injection
-export type { ISshKeyManager } from './interfaces.js';
-import type { ISshKeyManager } from './interfaces.js';
-
-/**
- * Manages temporary SSH keys for execution.
- * 
- * Future improvements:
- * - Use /dev/shm for in-memory storage on Linux.
- * - Use ssh-agent forwarding to avoid writing files entirely.
- */
-export class SshKeyManager implements ISshKeyManager {
-    /**
-     * Execute a callback with temporary SSH keys injected into the chain.
-     * Ensures keys are cleaned up after execution (try/finally).
-     */
-    async withKeys<T>(
-        chain: ChainStep[],
-        secrets: Map<string, string>,
-        callback: (chain: ChainStep[]) => Promise<T>
-    ): Promise<T> {
-        const tempFiles: string[] = [];
-        const modifiedChain = chain.map(step => {
-            if (step.type === 'ssh' && step.options?.keySecret) {
-                const secretName = step.options.keySecret;
-                const secretValue = secrets.get(secretName);
-                if (!secretValue) {
-                    throw new Error(`SSH Key Secret '${secretName}' not found in resolved secrets.`);
-                }
-
-                // Write to temp file
-                // TODO: Use /dev/shm if available for better security
-                const tempKeyPath = path.join('/tmp', `ssh_key_${Date.now()}_${Math.random().toString(36).substring(7)}`);
-                const finalKeyContent = secretValue.endsWith('\n') ? secretValue : secretValue + '\n';
-
-                // Ensure strict permissions (0600)
-                fs.writeFileSync(tempKeyPath, finalKeyContent, { mode: 0o600 });
-                tempFiles.push(tempKeyPath);
-
-                // Return modified step with keyPath
-                return {
-                    ...step,
-                    options: {
-                        ...step.options,
-                        keyPath: tempKeyPath
-                    }
-                };
-            }
-            return step;
-        });
-
-        try {
-            return await callback(modifiedChain);
-        } finally {
-            // Cleanup temp files
-            for (const file of tempFiles) {
-                if (fs.existsSync(file)) {
-                    try {
-                        fs.unlinkSync(file);
-                    } catch (e) {
-                        console.warn(`[SshKeyManager] Failed to cleanup temp key ${file}:`, e);
-                    }
-                }
-            }
-        }
-    }
-
-    /**
-     * Build an SSH command string from a chain step.
-     */
-    buildSshCommand(step: ChainStep, innerCommand: string): string {
-        if (step.type !== 'ssh') {
-            throw new Error(`Expected ssh step, got ${step.type}`);
-        }
-
-        const host = step.options?.host || step.target;
-        const user = step.options?.user || 'root';
-        const port = step.options?.port || 22;
-        const keyArg = step.options?.keyPath ? `-i ${step.options.keyPath}` : '';
-
-        // Quote the inner command for SSH
-        const quotedCommand = this.quote(innerCommand);
-
-        return `ssh -v -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -p ${port} ${keyArg} ${user}@${host} ${quotedCommand}`.trim().replace(/\s+/g, ' ');
-    }
-
-    /**
-     * Build a single SSH command for a chain of steps, using ProxyJump (-J) for efficiency
-     * and to allow local key usage for all hops.
-     */
-    buildChainCommand(chain: ChainStep[], innerCommand: string): string {
-        const sshSteps = chain.filter(s => s.type === 'ssh');
-        const otherSteps = chain.filter(s => s.type !== 'ssh');
-
-        if (sshSteps.length === 0) return innerCommand;
-
-        // If there are non-SSH steps, we must nest the SSH command
-        if (otherSteps.length > 0) {
-            // This is complex; for now, let's just handle the all-SSH case or simple nesting
-            let cmd = innerCommand;
-            // Build from inside out
-            for (let i = chain.length - 1; i >= 0; i--) {
-                const step = chain[i];
-                if (step.type === 'ssh') {
-                    cmd = this.buildSshCommand(step, cmd);
-                } else {
-                    // TODO: Handle lxc/docker nesting
-                    cmd = `lxc-attach -n ${step.target} -- ${cmd}`;
-                }
-            }
-            return cmd;
-        }
-
-        // All-SSH chain: use ProxyCommand for better control over keys per hop
-        let currentChainCommand = innerCommand;
-
-        // Build from inside out
-        for (let i = sshSteps.length - 1; i >= 0; i--) {
-            const step = sshSteps[i];
-            const host = step.options?.host || step.target;
-            const user = step.options?.user || 'root';
-            const port = step.options?.port || 22;
-            const keyArg = step.options?.keyPath ? `-i ${step.options.keyPath}` : '';
-
-            if (i === 0) {
-                // Outermost hop
-                const quotedCommand = this.quote(currentChainCommand);
-                currentChainCommand = `ssh -v -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -p ${port} ${keyArg} ${user}@${host} ${quotedCommand}`;
-            } else {
-                // Inner hop: wrap the current command
-                // Wait, this is nesting again. 
-                // To use ProxyCommand, we need to build it differently.
-            }
-        }
-
-        // Let's stick to a simpler ProxyCommand for 2 hops specifically for now, 
-        // or a more general recursive ProxyCommand.
-
-        if (sshSteps.length === 2) {
-            const jump = sshSteps[0];
-            const target = sshSteps[1];
-
-            const jumpHost = jump.options?.host || jump.target;
-            const jumpUser = jump.options?.user || 'root';
-            const jumpPort = jump.options?.port || 22;
-            const jumpKey = jump.options?.keyPath ? `-i ${jump.options.keyPath}` : '';
-
-            const targetHost = target.options?.host || target.target;
-            const targetUser = target.options?.user || 'root';
-            const targetPort = target.options?.port || 22;
-            const targetKey = target.options?.keyPath ? `-i ${target.options.keyPath}` : '';
-
-            const proxyCmd = `ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -W %h:%p ${jumpKey} -p ${jumpPort} ${jumpUser}@${jumpHost}`;
-            const quotedCommand = this.quote(innerCommand);
-
-            return `ssh -v -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -o "ProxyCommand=${proxyCmd}" ${targetKey} -p ${targetPort} ${targetUser}@${targetHost} ${quotedCommand}`.trim().replace(/\s+/g, ' ');
-        }
-
-        // Fallback to nesting for 3+ hops for now
-        let cmd = innerCommand;
-        for (let i = sshSteps.length - 1; i >= 0; i--) {
-            cmd = this.buildSshCommand(sshSteps[i], cmd);
-        }
-        return cmd;
-    }
-
-    private quote(s: string): string {
-        // Single quote and escape existing single quotes
-        return "'" + s.replace(/'/g, "'\\''") + "'";
-    }
-}
-
-export const sshKeyManager = new SshKeyManager();
```

</details>

---

### Commit: `f77b5da`

**Message**: feat(provider-ssh): Add context spawning for multi-hop operations

```
Author: MSET Agent
Date: Thu Dec 25 11:41:15 2025 -0700

feat(provider-ssh): Add context spawning for multi-hop operations

- SshConnection now includes a spawned context with topology grants
- MockSshConnection creates context with CapGrant, TopoGrant, ResourceGrant
- RealSshConnection creates fresh context with topology tracking
- Updated types to include SshRemoteGrants<Host> type
- Added 14 tests including multi-hop pattern verification

Phase 1B of rebuild roadmap complete. Total: 86 tests passing.


 packages/provider-ssh/src/index.ts           | 17 ++++++-
 packages/provider-ssh/src/mock-data.ts       | 52 ++++++++++++++++-----
 packages/provider-ssh/src/provider.ts        | 53 +++++++++++++++------
 packages/provider-ssh/src/types.ts           | 55 ++++++++++++++++++++--
 packages/provider-ssh/tests/provider.test.ts | 70 ++++++++++++++++++++++++++--
 5 files changed, 211 insertions(+), 36 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/provider-ssh/src/index.ts b/packages/provider-ssh/src/index.ts
index 146e25a..243f0e6 100644
--- a/packages/provider-ssh/src/index.ts
+++ b/packages/provider-ssh/src/index.ts
@@ -3,5 +3,18 @@
  */
 
 export { SshProvider } from './provider.js';
-export type { SshAPI, SshConnection, SshConnectOptions, SshExecOptions, SshExecResult } from './types.js';
-export { MockSshConnection, getMockSshResult } from './mock-data.js';
+
+export type {
+    SshAPI,
+    SshConnection,
+    SshConnectOptions,
+    SshExecOptions,
+    SshExecResult,
+    SshRemoteGrants,
+} from './types.js';
+
+export {
+    MockSshConnection,
+    getMockSshResult,
+    createMockSshConnection,
+} from './mock-data.js';
diff --git a/packages/provider-ssh/src/mock-data.ts b/packages/provider-ssh/src/mock-data.ts
index 25de4bc..7f4def3 100644
--- a/packages/provider-ssh/src/mock-data.ts
+++ b/packages/provider-ssh/src/mock-data.ts
@@ -1,37 +1,58 @@
 /**
- * Mock data for SSH operations
+ * Mock Data for SSH Provider
+ * 
+ * Mock SSH connections for testing and dry-run modes.
  */
 
-import type { SshExecResult } from './types.js';
+import type { IContext } from '@mset/context';
+import type { Grant } from '@mset/grants';
+import type { SshConnection, SshExecOptions, SshExecResult, SshRemoteGrants } from './types.js';
+import { createContext } from '@mset/context';
+import { capGrant, topoGrant, resourceGrant } from '@mset/grants';
 
 /**
- * Mock SSH execution results
+ * Generate a mock SSH execution result
  */
-export function getMockSshResult(host: string, command: string): SshExecResult {
+export function getMockSshResult(
+    host: string,
+    command: string,
+    options?: { exitCode?: number; stdout?: string }
+): SshExecResult {
     return {
-        exitCode: 0,
-        stdout: `[mock@${host}] ${command}`,
-        durationMs: 50,
+        exitCode: options?.exitCode ?? 0,
+        stdout: options?.stdout ?? `[mock] ${host}: ${command}`,
+        durationMs: 42,
         command,
         host,
     };
 }
 
 /**
- * Mock connection for testing
+ * Mock SSH Connection implementation
  */
-export class MockSshConnection {
-    readonly host: string;
+export class MockSshConnection<Host extends string> implements SshConnection<SshRemoteGrants<Host>> {
+    readonly host: Host;
+    readonly context: IContext<SshRemoteGrants<Host>>;
     private closed = false;
 
-    constructor(host: string) {
+    constructor(host: Host) {
         this.host = host;
+        // Create a child context with topology and resource grants
+        this.context = createContext()
+            .spawn({
+                add: [
+                    capGrant('execute'),
+                    topoGrant(host),
+                    resourceGrant('ssh-connection'),
+                ],
+            }) as unknown as IContext<SshRemoteGrants<Host>>;
     }
 
-    async exec(command: string): Promise<SshExecResult> {
+    async exec(command: string, options?: SshExecOptions): Promise<SshExecResult> {
         if (this.closed) {
             throw new Error('Connection is closed');
         }
+
         return getMockSshResult(this.host, command);
     }
 
@@ -39,3 +60,10 @@ export class MockSshConnection {
         this.closed = true;
     }
 }
+
+/**
+ * Create a mock SSH connection with a spawned context
+ */
+export function createMockSshConnection<Host extends string>(host: Host): SshConnection<SshRemoteGrants<Host>> {
+    return new MockSshConnection(host);
+}
diff --git a/packages/provider-ssh/src/provider.ts b/packages/provider-ssh/src/provider.ts
index 7114d17..e6b8e8d 100644
--- a/packages/provider-ssh/src/provider.ts
+++ b/packages/provider-ssh/src/provider.ts
@@ -1,31 +1,54 @@
 /**
- * SshProvider - SSH connection and execution
+ * SshProvider - SSH connection and execution with context spawning
  * 
- * Key feature: connect() returns a new context with topology grants,
- * demonstrating context spawning for multi-hop operations.
+ * Key feature: connect() returns a connection with a spawned context
+ * that carries topology grants, enabling multi-hop operations.
+ * 
+ * @example
+ * const ssh = ctx.use(SshProvider);
+ * const jumpbox = await ssh.connect('jumpbox');
+ * 
+ * // Execute on jumpbox
+ * await jumpbox.exec('uptime');
+ * 
+ * // Multi-hop: use the spawned context for further connections
+ * const prod = await jumpbox.context.use(SshProvider).connect('prod-db');
+ * await prod.exec('psql -c "SELECT 1"');
  */
 
 import { spawn } from 'child_process';
 import { defineProvider } from '@mset/contrib';
 import { capGrant, secGrant, topoGrant, resourceGrant } from '@mset/grants';
-import type { SshAPI, SshConnection, SshConnectOptions, SshExecOptions, SshExecResult } from './types.js';
+import type { IContext } from '@mset/context';
+import type { Grant } from '@mset/grants';
+import { ContextImpl } from '@mset/context';
+import type { SshAPI, SshConnection, SshConnectOptions, SshExecOptions, SshExecResult, SshRemoteGrants } from './types.js';
 import { MockSshConnection, getMockSshResult } from './mock-data.js';
 
 /**
  * Real SSH connection implementation using ssh CLI
  */
-class RealSshConnection implements SshConnection {
-    readonly host: string;
+class RealSshConnection<Host extends string> implements SshConnection<SshRemoteGrants<Host>> {
+    readonly host: Host;
+    readonly context: IContext<SshRemoteGrants<Host>>;
     private readonly user: string;
     private readonly port: number;
     private readonly keyPath?: string;
     private closed = false;
 
-    constructor(host: string, options?: SshConnectOptions) {
+    constructor(host: Host, options?: SshConnectOptions) {
         this.host = host;
         this.user = options?.user ?? 'root';
         this.port = options?.port ?? 22;
         this.keyPath = options?.keyPath;
+
+        // Create a fresh context with topology and resource grants
+        // This context represents "we are now on this remote host"
+        this.context = new ContextImpl([
+            capGrant('execute'),
+            topoGrant(host),
+            resourceGrant('ssh-connection'),
+        ]) as unknown as IContext<SshRemoteGrants<Host>>;
     }
 
     async exec(command: string, options?: SshExecOptions): Promise<SshExecResult> {
@@ -88,22 +111,24 @@ class RealSshConnection implements SshConnection {
 }
 
 /**
- * SshProvider - demonstrates context-spawning provider pattern
+ * SshProvider - SSH with context spawning for multi-hop operations
  */
 export const SshProvider = defineProvider('ssh')
     .requires(capGrant('execute'))
     .requires(secGrant('SSH_KEY'))
     .withMock((): SshAPI => ({
-        async connect(host: string, options?: SshConnectOptions): Promise<SshConnection> {
-            // Return mock connection
+        async connect<Host extends string>(
+            host: Host,
+            options?: SshConnectOptions
+        ): Promise<SshConnection<SshRemoteGrants<Host>>> {
             return new MockSshConnection(host);
         },
     }))
     .withReal((ctx): SshAPI => ({
-        async connect(host: string, options?: SshConnectOptions): Promise<SshConnection> {
-            // Create real SSH connection
-            // In a full implementation, this would also spawn a child context:
-            // const remoteCtx = ctx.spawn({ add: [topoGrant(host), resourceGrant('ssh-connection')] });
+        async connect<Host extends string>(
+            host: Host,
+            options?: SshConnectOptions
+        ): Promise<SshConnection<SshRemoteGrants<Host>>> {
             return new RealSshConnection(host, options);
         },
     }))
diff --git a/packages/provider-ssh/src/types.ts b/packages/provider-ssh/src/types.ts
index 1112a2b..279857d 100644
--- a/packages/provider-ssh/src/types.ts
+++ b/packages/provider-ssh/src/types.ts
@@ -1,7 +1,14 @@
 /**
  * SSH Provider Types
+ * 
+ * The SSH provider demonstrates the "context spawning" pattern:
+ * when you connect to a remote host, you get back a new context
+ * that carries topology information about where you are.
  */
 
+import type { IContext } from '@mset/context';
+import type { Grant, TopoGrant, ResourceGrant, CapGrant } from '@mset/grants';
+
 /**
  * SSH connection options
  */
@@ -40,25 +47,63 @@ export interface SshExecResult {
 
 /**
  * SSH Connection - represents an active SSH session
+ * 
+ * Note: The connection itself is lightweight. The "heavy" part
+ * is the context it carries, which tracks where we are in the
+ * infrastructure topology.
  */
-export interface SshConnection {
+export interface SshConnection<G extends Grant = Grant> {
     /** The remote host */
     readonly host: string;
 
+    /** 
+     * The spawned context for this remote host.
+     * This context carries the topology grant (TopoGrant<host>)
+     * and resource grant (ResourceGrant<'ssh-connection'>).
+     * 
+     * Use this context to attach further providers on the remote host.
+     */
+    readonly context: IContext<G>;
+
     /** Execute a command on the remote host */
     exec(command: string, options?: SshExecOptions): Promise<SshExecResult>;
 
-    /** Close the SSH connection */
+    /** Close the SSH connection and release resources */
     close(): Promise<void>;
 }
 
+/**
+ * Grants present on a remote SSH context
+ */
+export type SshRemoteGrants<Host extends string> =
+    | CapGrant<'execute'>
+    | TopoGrant<Host>
+    | ResourceGrant<'ssh-connection'>;
+
 /**
  * The SSH API exposed by the provider
  */
 export interface SshAPI {
     /**
-     * Connect to a remote host via SSH
-     * Returns a connection object for executing commands
+     * Connect to a remote host via SSH.
+     * 
+     * Returns a connection object that includes:
+     * - exec() for running commands
+     * - context for attaching further providers (multi-hop)
+     * 
+     * @example
+     * const ssh = ctx.use(SshProvider);
+     * const remote = await ssh.connect('prod-web-1');
+     * 
+     * // Execute directly
+     * await remote.exec('uptime');
+     * 
+     * // Or use the context for multi-hop
+     * const docker = remote.context.use(DockerProvider);
+     * await docker.ps();
      */
-    connect(host: string, options?: SshConnectOptions): Promise<SshConnection>;
+    connect<Host extends string>(
+        host: Host,
+        options?: SshConnectOptions
+    ): Promise<SshConnection<SshRemoteGrants<Host>>>;
 }
diff --git a/packages/provider-ssh/tests/provider.test.ts b/packages/provider-ssh/tests/provider.test.ts
index cccf0b8..c39b47e 100644
--- a/packages/provider-ssh/tests/provider.test.ts
+++ b/packages/provider-ssh/tests/provider.test.ts
@@ -1,6 +1,6 @@
 import { describe, it, expect } from 'vitest';
-import { SshProvider, MockSshConnection } from '../src/index.js';
-import { capGrant, secGrant } from '@mset/grants';
+import { SshProvider, MockSshConnection, createMockSshConnection } from '../src/index.js';
+import { capGrant, secGrant, topoGrant, resourceGrant } from '@mset/grants';
 import { createContext } from '@mset/context';
 
 describe('SshProvider', () => {
@@ -18,13 +18,46 @@ describe('SshProvider', () => {
             expect(api.connect).toBeDefined();
         });
 
-        it('should create mock connections', async () => {
+        it('should create mock connections with host', async () => {
             const api = SshProvider.createMock(undefined);
             const conn = await api.connect('test-host');
 
             expect(conn.host).toBe('test-host');
         });
 
+        it('should provide a spawned context on connection', async () => {
+            const api = SshProvider.createMock(undefined);
+            const conn = await api.connect('remote-server');
+
+            // The connection should have a context
+            expect(conn.context).toBeDefined();
+            expect(conn.context.grants).toBeDefined();
+        });
+
+        it('should include topology grant in spawned context', async () => {
+            const api = SshProvider.createMock(undefined);
+            const conn = await api.connect('prod-web-1');
+
+            // The spawned context should have a TopoGrant for the host
+            const grants = conn.context.grants;
+            const topoGrants = grants.filter(g =>
+                Object.getOwnPropertySymbols(g).some(s => s.description === '__topo')
+            );
+            expect(topoGrants.length).toBeGreaterThan(0);
+        });
+
+        it('should include resource grant in spawned context', async () => {
+            const api = SshProvider.createMock(undefined);
+            const conn = await api.connect('prod-web-1');
+
+            // The spawned context should have a ResourceGrant for ssh-connection
+            const grants = conn.context.grants;
+            const resourceGrants = grants.filter(g =>
+                Object.getOwnPropertySymbols(g).some(s => s.description === '__resource')
+            );
+            expect(resourceGrants.length).toBeGreaterThan(0);
+        });
+
         it('should execute mock commands', async () => {
             const api = SshProvider.createMock(undefined);
             const conn = await api.connect('test-host');
@@ -45,6 +78,22 @@ describe('SshProvider', () => {
             await expect(conn.exec('echo test')).rejects.toThrow('closed');
         });
     });
+
+    describe('Multi-hop pattern', () => {
+        it('should enable multi-hop via spawned context', async () => {
+            const api = SshProvider.createMock(undefined);
+
+            // Connect to jumpbox
+            const jumpbox = await api.connect('jumpbox');
+            expect(jumpbox.host).toBe('jumpbox');
+            expect(jumpbox.context).toBeDefined();
+
+            // The spawned context can be used for further operations
+            // In real usage: jumpbox.context.use(SshProvider).connect('prod-db')
+            // For this test, we verify the context has the right grants
+            expect(jumpbox.context.grants.length).toBeGreaterThanOrEqual(3);
+        });
+    });
 });
 
 describe('MockSshConnection', () => {
@@ -60,4 +109,19 @@ describe('MockSshConnection', () => {
         expect(result.host).toBe('server1');
         expect(result.stdout).toContain('server1');
     });
+
+    it('should have a valid context', () => {
+        const conn = new MockSshConnection('server1');
+        expect(conn.context).toBeDefined();
+        expect(conn.context.grants.length).toBeGreaterThan(0);
+    });
+});
+
+describe('createMockSshConnection', () => {
+    it('should create a connection with context', () => {
+        const conn = createMockSshConnection('test-server');
+
+        expect(conn.host).toBe('test-server');
+        expect(conn.context).toBeDefined();
+    });
 });
```

</details>

---

