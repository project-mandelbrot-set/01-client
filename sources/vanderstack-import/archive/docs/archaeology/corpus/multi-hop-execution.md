# Archaeology Review: multi-hop-execution

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `multi-hop-execution` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/multi-hop-execution-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: multi-hop-execution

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
5. **Focus on your domain**: Only analyze patterns relevant to `multi-hop-execution`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `multi-hop-execution`

```
27b8b68 fix(executor): use ProxyCommand for 2-hop SSH even with LXC/Docker steps
2add150 test(examples): add multi-hop SSH test for proxmox-3/4
f77b5da feat(provider-ssh): Add context spawning for multi-hop operations
```

---

## Commit Details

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

