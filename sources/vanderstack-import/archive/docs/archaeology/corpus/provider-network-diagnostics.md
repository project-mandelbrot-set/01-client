# Archaeology Review: provider-network-diagnostics

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `provider-network-diagnostics` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/provider-network-diagnostics-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: provider-network-diagnostics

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
5. **Focus on your domain**: Only analyze patterns relevant to `provider-network-diagnostics`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `provider-network-diagnostics`

```
d45b020 fix(runbook): use single-line pct create to fix SSH escaping
a20d29a docs: add Discovery 8 - SSH command escaping/newline handling
2b09724 docs: validate provider enhancements with doc mapping
8c5e2ce feat(topology): add graph algorithms for infrastructure mapping
```

---

## Commit Details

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

### Commit: `2b09724`

**Message**: docs: validate provider enhancements with doc mapping

```
Author: google-labs-jules[bot]
Date: Wed Dec 31 21:13:53 2025 +0000

docs: validate provider enhancements with doc mapping

Update `docs/planning/provider_enhancements.md` to include a validation strategy.
Map proposed enhancements to specific documentation scenarios (e.g., "getting-started", "troubleshooting") to demonstrate value for Homelab, Provider Author, and Enterprise personas.
This ensures the proposal is grounded in real-world use cases.


 docs/planning/provider_enhancements.md | 40 ++++++++++++++++++++++++++++++++++
 1 file changed, 40 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/planning/provider_enhancements.md b/docs/planning/provider_enhancements.md
index 341eea5..04b15ca 100644
--- a/docs/planning/provider_enhancements.md
+++ b/docs/planning/provider_enhancements.md
@@ -154,3 +154,43 @@ This proposal identifies 30+ typescript-only enhancements to the `defineProvider
 *   **Goal**: Proper cleanup.
 *   **Action**: Update `IContext` and `IProvider` to support `teardown/dispose`.
 *   **Impact**: Requires core package update. Providers opting in to `withTeardown` will have their resources cleaned up automatically.
+
+## Validation & Documentation Strategy
+
+To validate the value proposition, each feature is mapped to a specific documentation scenario where it delivers demonstrable value to a target persona.
+
+### 1. Simple Scenarios (Homelab / Scripting)
+*Target: Low friction, improved error messages, "it just works".*
+
+| Feature | Target Doc | Scenario | Value Prop |
+| :--- | :--- | :--- | :--- |
+| **`withDescription`** | `docs/guides/getting-started.md` | "Quick Start" | IDE tooltip shows what `ssh()` does immediately. |
+| **`withExamples`** | `docs/guides/getting-started.md` | "Quick Start" | Agent suggests correct usage based on provider metadata. |
+| **`withDefaultConfig`** | `docs/guides/getting-started.md` | "Simple Execution" | `ssh('host')` works without config object (defaults used). |
+| **`withSchema`** | `docs/guides/troubleshooting.md` | "Common Issues" | "Invalid Config" error is now precise ("Missing port") vs vague. |
+| **`withPrompts`** | `docs/guides/getting-started.md` | "Interactive Mode" | CLI asks for missing password if not provided in config. |
+| **`withEnvMapping`** | `docs/guides/secrets-management.md` | "Env Provider" | `SSH_KEY` env var is automatically mapped to config without code. |
+
+### 2. Provider Authoring Scenarios (Contributor)
+*Target: Reduced boilerplate, type safety, easier maintenance.*
+
+| Feature | Target Doc | Scenario | Value Prop |
+| :--- | :--- | :--- | :--- |
+| **`withSchema`** | `packages/providers/README.md` | "New Provider" | Replace 20 lines of manual validation with 1 schema def. |
+| **`withRetry`** | `docs/guides/troubleshooting.md` | "Flakiness" | Author declares `withRetry()` instead of writing loop logic. |
+| **`withErrorMapping`** | `docs/guides/troubleshooting.md` | "Error Handling" | Vendor errors (AWS generic 500) become actionable `AgentDiagnosticError`. |
+| **`withDryRun`** | `docs/guides/execution-modes.md` | "Dry Run" | Author easily implements safe "read-only" check mode. |
+| **`dependsOn`** | `docs/guides/topology-routing.md` | "Dependencies" | `DockerProvider` declares it needs `SshProvider` explicitly. |
+| **`withSetup`** | `docs/guides/fluent-vs-context.md` | "Context API" | DB connection logic is separated from factory instantiation. |
+
+### 3. Enterprise Scenarios (Compliance / Ops)
+*Target: Reliability, Audit, Governance.*
+
+| Feature | Target Doc | Scenario | Value Prop |
+| :--- | :--- | :--- | :--- |
+| **`withAuditContext`** | `docs/guides/runbooks.md` | "Evidence" | Provider automatically logs "instance-id" to audit trail. |
+| **`withCircuitBreaker`** | `docs/guides/troubleshooting.md` | "Cascading Failure" | System stops hammering dead API automatically. |
+| **`withSecretMapping`** | `docs/guides/secrets-management.md` | "Security" | Secrets are injected safely, never logged or leaked. |
+| **`withTeardown`** | `docs/guides/execution-modes.md` | "Resource Mgmt" | Database connections are closed automatically on context end. |
+| **`withVersion`** | `docs/guides/runbooks.md` | "Reproducibility" | Audit log records exactly which version of `aws-provider` ran. |
+| **`withHealthCheck`** | `docs/guides/topology-routing.md` | "Pre-flight" | Routing checks health of jumpbox before attempting connection. |
```

</details>

---

### Commit: `8c5e2ce`

**Message**: feat(topology): add graph algorithms for infrastructure mapping

```
Author: vanderstack
Date: Sat Dec 27 16:46:14 2025 -0700

feat(topology): add graph algorithms for infrastructure mapping


 packages/topology/package.json        |  27 ++++
 packages/topology/src/graph.ts        | 284 ++++++++++++++++++++++++++++++++++
 packages/topology/src/index.ts        |  23 +++
 packages/topology/src/types.ts        |  70 +++++++++
 packages/topology/tests/graph.test.ts | 224 +++++++++++++++++++++++++++
 packages/topology/tsconfig.json       |  28 ++++
 packages/topology/vitest.config.ts    |   9 ++
 7 files changed, 665 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/topology/package.json b/packages/topology/package.json
new file mode 100644
index 0000000..a173fdf
--- /dev/null
+++ b/packages/topology/package.json
@@ -0,0 +1,27 @@
+{
+    "name": "@mset/topology",
+    "version": "0.1.0",
+    "description": "Infrastructure topology graph with BFS pathfinding",
+    "type": "module",
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "exports": {
+        ".": {
+            "types": "./dist/index.d.ts",
+            "import": "./dist/index.js"
+        }
+    },
+    "files": [
+        "dist"
+    ],
+    "scripts": {
+        "build": "tsc",
+        "test": "vitest run",
+        "clean": "rm -rf dist"
+    },
+    "license": "MIT",
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/topology/src/graph.ts b/packages/topology/src/graph.ts
new file mode 100644
index 0000000..3905e01
--- /dev/null
+++ b/packages/topology/src/graph.ts
@@ -0,0 +1,284 @@
+/**
+ * TopologyGraph - Infrastructure graph with BFS pathfinding
+ */
+
+import type { GraphNode, GraphEdge, GraphPath, ConnectionMethod, TopologyConfig, NodeType } from './types.js';
+
+/**
+ * A graph representing infrastructure topology.
+ * 
+ * Nodes are infrastructure elements (hosts, containers, pods).
+ * Edges are connections between them (ssh, docker exec, kubectl exec).
+ * 
+ * @example
+ * const graph = new TopologyGraph();
+ * graph.addNode({ id: 'local', type: 'host' });
+ * graph.addNode({ id: 'prod-web-1', type: 'host' });
+ * graph.addEdge({ from: 'local', to: 'prod-web-1', method: 'ssh' });
+ * 
+ * const path = graph.findPath('local', 'prod-web-1');
+ * // => [{ from: 'local', to: 'prod-web-1', method: 'ssh' }]
+ */
+export class TopologyGraph {
+    private nodes: Map<string, GraphNode> = new Map();
+    private edges: Map<string, GraphEdge[]> = new Map();
+    private pathCache: Map<string, GraphPath | null> = new Map();
+
+    /**
+     * Add a node to the graph.
+     */
+    addNode(node: GraphNode): void {
+        this.nodes.set(node.id, node);
+        this.invalidateCache();
+    }
+
+    /**
+     * Get a node by ID.
+     */
+    getNode(id: string): GraphNode | undefined {
+        return this.nodes.get(id);
+    }
+
+    /**
+     * Check if a node exists.
+     */
+    hasNode(id: string): boolean {
+        return this.nodes.has(id);
+    }
+
+    /**
+     * Add an edge between two nodes.
+     */
+    addEdge(edge: GraphEdge): void {
+        let nodeEdges = this.edges.get(edge.from);
+        if (!nodeEdges) {
+            nodeEdges = [];
+            this.edges.set(edge.from, nodeEdges);
+        }
+        nodeEdges.push(edge);
+        this.invalidateCache();
+    }
+
+    /**
+     * Get all edges from a node.
+     */
+    getEdges(from: string): GraphEdge[] {
+        return this.edges.get(from) ?? [];
+    }
+
+    /**
+     * Find the shortest path between two nodes using BFS.
+     * Returns null if no path exists.
+     */
+    findPath(startId: string, endId: string): GraphPath | null {
+        // Check cache
+        const cacheKey = `${startId}->${endId}`;
+        if (this.pathCache.has(cacheKey)) {
+            const cached = this.pathCache.get(cacheKey);
+            return cached ?? null;
+        }
+
+        // Validate nodes exist
+        if (!this.nodes.has(startId) || !this.nodes.has(endId)) {
+            this.pathCache.set(cacheKey, null);
+            return null;
+        }
+
+        // Same node = empty path
+        if (startId === endId) {
+            const emptyPath: GraphPath = [];
+            this.pathCache.set(cacheKey, emptyPath);
+            return emptyPath;
+        }
+
+        // BFS
+        const queue: Array<{ id: string; path: GraphPath }> = [
+            { id: startId, path: [] }
+        ];
+        const visited = new Set<string>();
+
+        while (queue.length > 0) {
+            const current = queue.shift()!;
+            const { id, path } = current;
+
+            if (visited.has(id)) {
+                continue;
+            }
+            visited.add(id);
+
+            const neighbors = this.edges.get(id) ?? [];
+            for (const edge of neighbors) {
+                const newPath = [...path, edge];
+
+                if (edge.to === endId) {
+                    this.pathCache.set(cacheKey, newPath);
+                    return newPath;
+                }
+
+                if (!visited.has(edge.to)) {
+                    queue.push({ id: edge.to, path: newPath });
+                }
+            }
+        }
+
+        // No path found
+        this.pathCache.set(cacheKey, null);
+        return null;
+    }
+
+    /**
+     * Get all nodes of a specific type.
+     */
+    getNodesByType(type: NodeType): GraphNode[] {
+        return Array.from(this.nodes.values()).filter(n => n.type === type);
+    }
+
+    /**
+     * Get all nodes.
+     */
+    getAllNodes(): GraphNode[] {
+        return Array.from(this.nodes.values());
+    }
+
+    /**
+     * Get all edges.
+     */
+    getAllEdges(): GraphEdge[] {
+        const allEdges: GraphEdge[] = [];
+        for (const edges of this.edges.values()) {
+            allEdges.push(...edges);
+        }
+        return allEdges;
+    }
+
+    /**
+     * Remove a node and its edges.
+     */
+    removeNode(id: string): boolean {
+        const existed = this.nodes.delete(id);
+        this.edges.delete(id);
+        // Note: We don't remove edges pointing TO this node for performance
+        // The cache invalidation handles correctness
+        this.invalidateCache();
+        return existed;
+    }
+
+    /**
+     * Clear the entire graph.
+     */
+    clear(): void {
+        this.nodes.clear();
+        this.edges.clear();
+        this.invalidateCache();
+    }
+
+    /**
+     * Invalidate the path cache.
+     */
+    private invalidateCache(): void {
+        this.pathCache.clear();
+    }
+
+    /**
+     * Load nodes and edges from a configuration object.
+     */
+    loadFromConfig(config: TopologyConfig): void {
+        for (const node of config.nodes) {
+            this.addNode({
+                id: node.id,
+                type: node.type as NodeType,
+                name: node.name,
+                parent: node.parent,
+                metadata: node.metadata,
+            });
+        }
+
+        for (const edge of config.edges) {
+            this.addEdge({
+                from: edge.from,
+                to: edge.to,
+                method: edge.method as ConnectionMethod,
+                cost: edge.cost,
+                params: edge.params,
+            });
+        }
+    }
+
+    /**
+     * Add a link between two nodes, auto-creating nodes if needed.
+     */
+    addLink(
+        from: string,
+        to: string,
+        method: ConnectionMethod,
+        params?: Record<string, unknown>
+    ): void {
+        // Auto-create nodes if they don't exist
+        if (!this.nodes.has(from)) {
+            this.addNode({ id: from, type: 'host' });
+        }
+        if (!this.nodes.has(to)) {
+            // Infer type from method
+            const type: NodeType = method === 'docker' ? 'docker'
+                : method === 'lxc' ? 'lxc'
+                    : method === 'k8s-exec' ? 'k8s-pod'
+                        : 'host';
+            this.addNode({ id: to, type });
+        }
+
+        this.addEdge({
+            from,
+            to,
+            method,
+            cost: 1,
+            params,
+        });
+    }
+
+    /**
+     * Get the number of nodes.
+     */
+    get nodeCount(): number {
+        return this.nodes.size;
+    }
+
+    /**
+     * Get the number of edges.
+     */
+    get edgeCount(): number {
+        let count = 0;
+        for (const edges of this.edges.values()) {
+            count += edges.length;
+        }
+        return count;
+    }
+}
+
+// Singleton instance
+let instance: TopologyGraph | null = null;
+
+/**
+ * Get the global topology graph singleton.
+ */
+export function getTopologyGraph(): TopologyGraph {
+    if (!instance) {
+        instance = new TopologyGraph();
+    }
+    return instance;
+}
+
+/**
+ * Reset the global topology graph (clear all nodes/edges).
+ */
+export function resetTopologyGraph(): void {
+    if (instance) {
+        instance.clear();
+    }
+}
+
+/**
+ * Create a new independent topology graph.
+ */
+export function createTopologyGraph(): TopologyGraph {
+    return new TopologyGraph();
+}
diff --git a/packages/topology/src/index.ts b/packages/topology/src/index.ts
new file mode 100644
index 0000000..328818e
--- /dev/null
+++ b/packages/topology/src/index.ts
@@ -0,0 +1,23 @@
+/**
+ * @mset/topology - Public API
+ * 
+ * Infrastructure topology graph with BFS pathfinding.
+ */
+
+// Types
+export type {
+    NodeType,
+    ConnectionMethod,
+    GraphNode,
+    GraphEdge,
+    GraphPath,
+    TopologyConfig,
+} from './types.js';
+
+// Graph
+export {
+    TopologyGraph,
+    getTopologyGraph,
+    resetTopologyGraph,
+    createTopologyGraph,
+} from './graph.js';
diff --git a/packages/topology/src/types.ts b/packages/topology/src/types.ts
new file mode 100644
index 0000000..c6f8307
--- /dev/null
+++ b/packages/topology/src/types.ts
@@ -0,0 +1,70 @@
+/**
+ * @mset/topology - Type definitions
+ */
+
+/**
+ * Type of infrastructure node
+ */
+export type NodeType = 'host' | 'lxc' | 'docker' | 'k8s-pod' | 'tailscale' | 'vm' | 'local';
+
+/**
+ * Method used to connect between nodes
+ */
+export type ConnectionMethod = 'ssh' | 'lxc' | 'docker' | 'tailscale' | 'k8s-exec' | 'local';
+
+/**
+ * A node in the infrastructure topology
+ */
+export interface GraphNode {
+    /** Unique identifier for this node */
+    id: string;
+    /** Type of node */
+    type: NodeType;
+    /** Human-readable name (optional) */
+    name?: string;
+    /** Parent node ID (for nested nodes like containers) */
+    parent?: string;
+    /** Additional metadata */
+    metadata?: Record<string, unknown>;
+}
+
+/**
+ * An edge connecting two nodes
+ */
+export interface GraphEdge {
+    /** Source node ID */
+    from: string;
+    /** Destination node ID */
+    to: string;
+    /** Connection method to use */
+    method: ConnectionMethod;
+    /** Cost for pathfinding (lower = preferred, default: 1) */
+    cost?: number;
+    /** Connection parameters (e.g., port, user) */
+    params?: Record<string, unknown>;
+}
+
+/**
+ * A path through the topology (sequence of edges)
+ */
+export type GraphPath = GraphEdge[];
+
+/**
+ * Configuration for loading a topology from JSON
+ */
+export interface TopologyConfig {
+    nodes: Array<{
+        id: string;
+        type: string;
+        name?: string;
+        parent?: string;
+        metadata?: Record<string, unknown>;
+    }>;
+    edges: Array<{
+        from: string;
+        to: string;
+        method: string;
+        cost?: number;
+        params?: Record<string, unknown>;
+    }>;
+}
diff --git a/packages/topology/tests/graph.test.ts b/packages/topology/tests/graph.test.ts
new file mode 100644
index 0000000..21d63de
--- /dev/null
+++ b/packages/topology/tests/graph.test.ts
@@ -0,0 +1,224 @@
+import { describe, it, expect, beforeEach } from 'vitest';
+import {
+    TopologyGraph,
+    createTopologyGraph,
+    getTopologyGraph,
+    resetTopologyGraph,
+} from '../src/index.js';
+
+describe('TopologyGraph', () => {
+    let graph: TopologyGraph;
+
+    beforeEach(() => {
+        graph = createTopologyGraph();
+    });
+
+    describe('nodes', () => {
+        it('should add and retrieve nodes', () => {
+            graph.addNode({ id: 'node1', type: 'host', name: 'Server 1' });
+
+            const node = graph.getNode('node1');
+            expect(node).toBeDefined();
+            expect(node?.name).toBe('Server 1');
+            expect(node?.type).toBe('host');
+        });
+
+        it('should check node existence', () => {
+            graph.addNode({ id: 'exists', type: 'host' });
+
+            expect(graph.hasNode('exists')).toBe(true);
+            expect(graph.hasNode('missing')).toBe(false);
+        });
+
+        it('should remove nodes', () => {
+            graph.addNode({ id: 'to-remove', type: 'host' });
+            expect(graph.hasNode('to-remove')).toBe(true);
+
+            graph.removeNode('to-remove');
+            expect(graph.hasNode('to-remove')).toBe(false);
+        });
+
+        it('should get nodes by type', () => {
+            graph.addNode({ id: 'h1', type: 'host' });
+            graph.addNode({ id: 'h2', type: 'host' });
+            graph.addNode({ id: 'd1', type: 'docker' });
+
+            const hosts = graph.getNodesByType('host');
+            expect(hosts).toHaveLength(2);
+
+            const containers = graph.getNodesByType('docker');
+            expect(containers).toHaveLength(1);
+        });
+    });
+
+    describe('edges', () => {
+        it('should add and retrieve edges', () => {
+            graph.addNode({ id: 'a', type: 'host' });
+            graph.addNode({ id: 'b', type: 'host' });
+            graph.addEdge({ from: 'a', to: 'b', method: 'ssh' });
+
+            const edges = graph.getEdges('a');
+            expect(edges).toHaveLength(1);
+            expect(edges[0]?.to).toBe('b');
+            expect(edges[0]?.method).toBe('ssh');
+        });
+
```

</details>

---

