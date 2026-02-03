# Archaeology Review: provider-long-running

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `provider-long-running` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/provider-long-running-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: provider-long-running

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
5. **Focus on your domain**: Only analyze patterns relevant to `provider-long-running`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `provider-long-running`

```
cc6313a feat(provider-long-running): add pre-flight topology validation to transferFile
7b29f83 feat(provider-long-running): add rsync transfer method with resume support
c3401b2 docs: complete K3s Phase 4 - Antigravity deployment via cross-host transfer
6260ed1 feat: Add deploy-file.ts example with Base64 file transfer
```

---

## Commit Details

### Commit: `cc6313a`

**Message**: feat(provider-long-running): add pre-flight topology validation to transferFile

```
Author: Shadow Runner
Date: Mon Jan 5 16:59:36 2026 -0700

feat(provider-long-running): add pre-flight topology validation to transferFile

- Add optional topology parameter to TransferFileOptions
- Call validateTransfer() before transfer if topology provided
- Return helpful error with suggestions on validation failure
- Add @mset/topology dependency

Usage:
  const result = await transferFile(execSrc, execDest, {
    source: '/tmp/file.tar',
    destHost: 'k3s-server-1',
    destPath: '/tmp/file.tar',
    topology: chain.getRuntimeTopology(),  // Pre-flight check
  });

55 packages build successfully.


 .../providers/provider-long-running/package.json   |  3 +-
 .../provider-long-running/src/file-transfer.ts     | 39 ++++++++++++++++++++++
 pnpm-lock.yaml                                     |  3 ++
 3 files changed, 44 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-long-running/package.json b/packages/providers/provider-long-running/package.json
index bf767a6..0d58024 100644
--- a/packages/providers/provider-long-running/package.json
+++ b/packages/providers/provider-long-running/package.json
@@ -17,7 +17,8 @@
         "typecheck": "tsc --noEmit"
     },
     "dependencies": {
-        "@mset/executor": "workspace:*"
+        "@mset/executor": "workspace:*",
+        "@mset/topology": "workspace:*"
     },
     "devDependencies": {
         "tsup": "^8.0.0",
diff --git a/packages/providers/provider-long-running/src/file-transfer.ts b/packages/providers/provider-long-running/src/file-transfer.ts
index 39161d8..b6d5810 100644
--- a/packages/providers/provider-long-running/src/file-transfer.ts
+++ b/packages/providers/provider-long-running/src/file-transfer.ts
@@ -16,6 +16,8 @@
  */
 
 import type { ExecutorResult } from '@mset/executor';
+import type { RuntimeTopologyState } from '@mset/topology';
+import { validateTransfer } from '@mset/topology';
 import { executeLongRunning } from './long-running-exec.js';
 
 /**
@@ -53,6 +55,19 @@ export interface TransferFileOptions {
 
     /** Callback for progress updates */
     onProgress?: (transferred: number, total: number) => void;
+
+    /**
+     * Runtime topology for pre-flight validation.
+     * If provided, validateTransfer() is called before transfer.
+     */
+    topology?: RuntimeTopologyState;
+
+    /**
+     * Whether to throw on pre-flight validation failure.
+     * Default: true (throws TopologyValidationError)
+     * Set to false to just log warning and continue.
+     */
+    validateBeforeTransfer?: boolean;
 }
 
 /**
@@ -496,6 +511,30 @@ export async function transferFile(
     options: TransferFileOptions
 ): Promise<TransferResult> {
     const method = options.method || 'auto';
+    const shouldValidate = options.validateBeforeTransfer !== false;
+
+    // Pre-flight validation if topology is provided
+    if (options.topology && shouldValidate) {
+        const validation = validateTransfer(
+            options.topology,
+            options.destHost,
+            method === 'auto' ? 'rsync' : method
+        );
+
+        if (!validation.valid) {
+            const suggestions = validation.suggestions.length > 0
+                ? ` Suggestions: ${validation.suggestions.join('; ')}`
+                : '';
+
+            return {
+                ok: false,
+                bytesTransferred: 0,
+                elapsedMs: 0,
+                error: `Pre-flight validation failed: ${validation.reason}${suggestions}`,
+                method,
+            };
+        }
+    }
 
     // Explicit method selection
     if (method === 'rsync') {
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index 0bb61ac..242ef35 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -832,6 +832,9 @@ importers:
       '@mset/executor':
         specifier: workspace:*
         version: link:../../core/executor
+      '@mset/topology':
+        specifier: workspace:*
+        version: link:../../core/topology
     devDependencies:
       tsup:
         specifier: ^8.0.0
```

</details>

---

### Commit: `7b29f83`

**Message**: feat(provider-long-running): add rsync transfer method with resume support

```
Author: Shadow Runner
Date: Mon Jan 5 10:59:13 2026 -0700

feat(provider-long-running): add rsync transfer method with resume support

- Add transferViaRsync() with --partial for resume, -z for compression
- Update transferFile() auto mode: rsync > HTTP > SCP preference order
- Parse rsync-specific errors for better guidance
- Export transferViaRsync from provider-long-running

Part of P1 implementation for right-tool-for-job analysis


 .../provider-long-running/src/file-transfer.ts     | 164 +++++++++++++++++++--
 .../providers/provider-long-running/src/index.ts   |   1 +
 2 files changed, 156 insertions(+), 9 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-long-running/src/file-transfer.ts b/packages/providers/provider-long-running/src/file-transfer.ts
index 3f9188d..a3a23fb 100644
--- a/packages/providers/provider-long-running/src/file-transfer.ts
+++ b/packages/providers/provider-long-running/src/file-transfer.ts
@@ -279,8 +279,130 @@ export async function transferViaScp(
     };
 }
 
+/**
+ * Transfer file using rsync with resume support
+ * 
+ * rsync is the recommended method for large file transfers because:
+ * - `--partial` enables resume if transfer is interrupted
+ * - `--progress` provides transfer feedback
+ * - `--compress` reduces bandwidth for compressible files
+ * - Checksum verification ensures integrity
+ * 
+ * @example
+ * ```typescript
+ * const result = await transferViaRsync(execOnSource, {
+ *   source: '/tmp/image.tar',
+ *   destHost: 'server-2',
+ *   destPath: '/tmp/image.tar',
+ *   rsyncOptions: { compress: true, partial: true },
+ * });
+ * ```
+ */
+export async function transferViaRsync(
+    execOnSource: (cmd: string) => Promise<ExecutorResult>,
+    options: TransferFileOptions & {
+        /** rsync-specific options */
+        rsyncOptions?: {
+            /** Enable compression (-z) */
+            compress?: boolean;
+            /** Enable partial/resume support (--partial) */
+            partial?: boolean;
+            /** Preserve permissions, times, etc (-a implies this) */
+            archive?: boolean;
+            /** Extra rsync flags */
+            extraFlags?: string;
+        };
+    }
+): Promise<TransferResult> {
+    const {
+        source,
+        destHost,
+        destPath,
+        timeoutMs = 600000,
+        rsyncOptions = {},
+    } = options;
+
+    const startTime = Date.now();
+
+    // Build rsync flags
+    const flags: string[] = [];
+
+    // Archive mode (-a) preserves permissions, timestamps, etc.
+    if (rsyncOptions.archive !== false) {
+        flags.push('-a');
+    }
+
+    // Compression for network transfer
+    if (rsyncOptions.compress !== false) {
+        flags.push('-z');
+    }
+
+    // Partial for resume support (critical for large files)
+    if (rsyncOptions.partial !== false) {
+        flags.push('--partial');
+    }
+
+    // Progress output (useful but not essential for background)
+    flags.push('--progress');
+
+    // SSH options for strict key checking bypass
+    flags.push('-e "ssh -o StrictHostKeyChecking=no -o BatchMode=yes"');
+
+    // Extra user-provided flags
+    if (rsyncOptions.extraFlags) {
+        flags.push(rsyncOptions.extraFlags);
+    }
+
+    const rsyncCmd = `rsync ${flags.join(' ')} "${source}" root@${destHost}:"${destPath}"`;
+
+    // Use long-running pattern for reliability
+    const result = await executeLongRunning(
+        execOnSource,
+        rsyncCmd,
+        { timeoutMs }
+    );
+
+    if (result.ok) {
+        // Get file size for verification
+        const sizeResult = await execOnSource(`stat -c %s "${source}" 2>/dev/null || echo "0"`);
+        const fileSize = parseInt(sizeResult.output?.trim() || '0');
+
+        return {
+            ok: true,
+            bytesTransferred: fileSize,
+            elapsedMs: result.elapsedMs,
+            method: 'rsync',
+        };
+    }
+
+    // Parse rsync-specific errors for better guidance
+    const stderr = result.stderr || '';
+    let error = result.stderr || result.stdout;
+
+    if (stderr.includes('command not found')) {
+        error = 'rsync not installed on source host. Install with: apt install rsync';
+    } else if (stderr.includes('connection refused')) {
+        error = 'rsync daemon or SSH connection refused. Check SSH access to destination.';
+    } else if (stderr.includes('No space left')) {
+        error = 'No space left on destination. Free up space and retry (--partial allows resume).';
+    }
+
+    return {
+        ok: false,
+        bytesTransferred: 0,
+        elapsedMs: result.elapsedMs,
+        error,
+        method: 'rsync',
+    };
+}
+
 /**
  * Main transfer function that auto-selects method
+ * 
+ * Method preference order for 'auto':
+ * 1. rsync - Best for large files (resume support, checksums)
+ * 2. http  - Reliable when SSH agent context is lost
+ * 3. scp   - Simple fallback
  */
 export async function transferFile(
     execOnSource: (cmd: string) => Promise<ExecutorResult>,
@@ -289,17 +411,40 @@ export async function transferFile(
 ): Promise<TransferResult> {
     const method = options.method || 'auto';
 
-    if (method === 'http' || method === 'auto') {
-        // Try HTTP first (more reliable for large files)
-        const result = await transferViaHttp(execOnSource, execOnDest, options);
-        if (result.ok || method === 'http') {
-            return result;
-        }
+    // Explicit method selection
+    if (method === 'rsync') {
+        return transferViaRsync(execOnSource, options);
     }
+    if (method === 'http') {
+        return transferViaHttp(execOnSource, execOnDest, options);
+    }
+    if (method === 'scp') {
+        return transferViaScp(execOnSource, options);
+    }
+
+    // Auto mode: try rsync first (best for large files)
+    if (method === 'auto') {
+        // Check if rsync is available on source
+        const rsyncCheck = await execOnSource('which rsync 2>/dev/null || echo "NOT_FOUND"');
+        const hasRsync = !rsyncCheck.output?.includes('NOT_FOUND');
+
+        if (hasRsync) {
+            const rsyncResult = await transferViaRsync(execOnSource, options);
+            if (rsyncResult.ok) {
+                return rsyncResult;
+            }
+            // Log rsync failure for debugging
+            console.log(`[transferFile] rsync failed, trying HTTP: ${rsyncResult.error}`);
+        }
+
+        // Fall back to HTTP (reliable for large files when SSH context is complex)
+        const httpResult = await transferViaHttp(execOnSource, execOnDest, options);
+        if (httpResult.ok) {
+            return httpResult;
+        }
 
-    if (method === 'scp' || method === 'auto') {
-        // Fall back to SCP
-        return transferViaScp(execOnSource, { ...options, method: 'scp' });
+        // Final fallback to SCP
+        return transferViaScp(execOnSource, options);
     }
 
     return {
@@ -320,4 +465,5 @@ export default {
     transferFile,
     transferViaHttp,
     transferViaScp,
+    transferViaRsync,
 };
diff --git a/packages/providers/provider-long-running/src/index.ts b/packages/providers/provider-long-running/src/index.ts
index bdf12f3..287ea2c 100644
--- a/packages/providers/provider-long-running/src/index.ts
+++ b/packages/providers/provider-long-running/src/index.ts
@@ -52,6 +52,7 @@ export {
     transferFile,
     transferViaHttp,
     transferViaScp,
+    transferViaRsync,
     type TransferFileOptions,
     type TransferResult,
     type TransferMethod,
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

### Commit: `6260ed1`

**Message**: feat: Add deploy-file.ts example with Base64 file transfer

```
Author: MSET Agent
Date: Sun Dec 28 16:39:09 2025 -0700

feat: Add deploy-file.ts example with Base64 file transfer

Demonstrates complete file deployment chain:
- SSH to Proxmox
- pct exec into LXC (Proxmox runtime)
- docker exec into container
- Base64 encoded file transfer (avoids shell escaping)

Key learning: pct exec requires bash -c wrapper for piped commands.


 examples/deploy-file.ts | 189 ++++++++++++++++++++++++++++++++++++++++++++++++
 examples/package.json   |   3 +-
 2 files changed, 191 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/deploy-file.ts b/examples/deploy-file.ts
new file mode 100644
index 0000000..6ff0b23
--- /dev/null
+++ b/examples/deploy-file.ts
@@ -0,0 +1,189 @@
+/**
+ * Example: Deploy File to Docker Container
+ *
+ * This example demonstrates how to:
+ * 1. SSH to Proxmox
+ * 2. Execute commands inside an LXC container (pct exec)
+ * 3. Execute commands inside a Docker container (docker exec)
+ * 4. Transfer a file using Base64 encoding (avoids shell escaping)
+ *
+ * Run with: pnpm -C examples deploy-file
+ */
+
+import 'dotenv/config';
+import * as path from 'path';
+import * as fs from 'fs';
+import { fileURLToPath } from 'url';
+import { createSecretChain, VaultSecretProvider } from '@mset/secrets';
+import { realExecutor, withTopology, withProdCommands } from '@mset/exec-real';
+import { createTopologyGraph } from '@mset/topology';
+
+const __filename = fileURLToPath(import.meta.url);
+const __dirname = path.dirname(__filename);
+const projectRoot = path.resolve(__dirname, '..');
+
+/**
+ * Encode content to Base64 for safe transfer through shell
+ */
+function toBase64(content: string): string {
+    return Buffer.from(content, 'utf-8').toString('base64');
+}
+
+async function main() {
+    console.log('🔐 Initializing Vault...');
+    const vault = new VaultSecretProvider({ projectRoot, verbose: false });
+    const secrets = createSecretChain([vault]);
+
+    // Resolve all secrets into a Map for the executor
+    const allSecrets = new Map<string, string>();
+    for (const key of vault.listKeys()) {
+        const res = await secrets.resolve(key);
+        if (res) allSecrets.set(key, res.value);
+    }
+    console.log(`✅ Loaded ${allSecrets.size} secrets from vault`);
+
+    console.log('\n🌐 Initializing Topology...');
+    const graph = createTopologyGraph();
+
+    // Define topology: local -> proxmox-1 -> lxc-100 (Docker Host)
+    graph.addNode({ id: 'local', type: 'local', name: 'Antigravity' });
+    graph.addNode({ id: 'server-1', type: 'host', name: 'Proxmox Jump Box' });
+    graph.addNode({ id: 'lxc-100', type: 'lxc', name: 'Docker Host LXC' });
+
+    graph.addEdge({
+        from: 'local',
+        to: 'server-1',
+        method: 'ssh',
+        params: {
+            host: process.env.PROXMOX_1_HOST || 'server-1.homelab.example',
+            user: process.env.PROXMOX_1_USER || 'root',
+            keySecret: 'PROXMOX_KEY_PROXMOX_1'
+        }
+    });
+
+    graph.addEdge({
+        from: 'server-1',
+        to: 'lxc-100',
+        method: 'lxc',
+        params: { container: '100', runtime: 'proxmox' }
+    });
+
+    console.log('\n⚙️ Initializing Executor Stack...');
+    const executor = withProdCommands(withTopology(realExecutor, { graph, verbose: true }), { verbose: true });
+
+    // Create a test file to deploy
+    const testContent = `<!DOCTYPE html>
+<html>
+<head><title>MSET Deploy Test</title></head>
+<body>
+<h1>🎉 Deployed via 01 Client!</h1>
+<p>Timestamp: ${new Date().toISOString()}</p>
+<p>This file was deployed using:</p>
+<ul>
+  <li>SSH to server-1.homelab.example</li>
+  <li>pct exec 100 (Proxmox LXC)</li>
+  <li>docker exec (inside container)</li>
+  <li>Base64 transfer (safe shell encoding)</li>
+</ul>
+</body>
+</html>`;
+
+    const targetContainer = 'portainer-caddy-tailscale';
+    const targetPath = '/srv/mset-test/index.html';
+
+    console.log(`\n📄 Preparing file (${testContent.length} bytes)...`);
+    const b64Content = toBase64(testContent);
+    console.log(`   Base64 encoded: ${b64Content.length} chars`);
+
+    // Step 1: List running containers to verify access
+    // IMPORTANT: Wrap in bash -c since pct exec runs commands directly, not through a shell
+    console.log('\n🚀 Step 1: Verifying Docker access on LXC 100...');
+    const dockerPs = await executor.execute('bash -c "docker ps --format \\"{{.Names}}\\""', {
+        target: 'lxc-100',
+        timeoutMs: 15000,
+        secrets: allSecrets
+    });
+
+    if (dockerPs.error) {
+        console.error('❌ Docker access failed:', dockerPs.error);
+        process.exit(1);
+    }
+    const containers = dockerPs.output.trim().split('\n').filter(Boolean);
+    console.log(`   Found ${containers.length} containers`);
+
+    if (!containers.includes(targetContainer)) {
+        console.error(`❌ Target container '${targetContainer}' not found`);
+        console.log('   Available containers:', containers.join(', '));
+        process.exit(1);
+    }
+    console.log(`   ✅ Target container '${targetContainer}' is running`);
+
+    // Step 2: Create the target directory
+    console.log('\n🚀 Step 2: Creating target directory...');
+    const mkdirCmd = `docker exec ${targetContainer} mkdir -p /srv/mset-test`;
+    const mkdirResult = await executor.execute(mkdirCmd, {
+        target: 'lxc-100',
+        timeoutMs: 10000,
+        secrets: allSecrets
+    });
+
+    if (mkdirResult.error) {
+        console.error('❌ mkdir failed:', mkdirResult.error);
+        // Don't exit - directory might already exist
+    } else {
+        console.log('   ✅ Directory created (or already exists)');
+    }
+
+    // Step 3: Deploy file using Base64 transfer
+    console.log('\n🚀 Step 3: Deploying file via Base64 transfer...');
+    // IMPORTANT: Wrap in bash -c since pct exec doesn't interpret shell pipes
+    // Escape single quotes in content by ending quote, adding escaped quote, resuming quote
+    const escapedB64 = b64Content.replace(/'/g, "'\\''");
+    const deployCmd = `bash -c 'echo "${escapedB64}" | base64 -d | docker exec -i ${targetContainer} tee ${targetPath} > /dev/null'`;
+
+    const deployResult = await executor.execute(deployCmd, {
+        target: 'lxc-100',
+        timeoutMs: 15000,
+        secrets: allSecrets
+    });
+
+    if (deployResult.error) {
+        console.error('❌ Deploy failed:', deployResult.error);
+        process.exit(1);
+    }
+    console.log('   ✅ File deployed successfully!');
+
+    // Step 4: Verify the deployment
+    console.log('\n🚀 Step 4: Verifying deployment...');
+    const verifyCmd = `docker exec ${targetContainer} ls -la ${targetPath}`;
+    const verifyResult = await executor.execute(verifyCmd, {
+        target: 'lxc-100',
+        timeoutMs: 10000,
+        secrets: allSecrets
+    });
+
+    if (verifyResult.error) {
+        console.error('❌ Verification failed:', verifyResult.error);
+        process.exit(1);
+    }
+    console.log('   ' + verifyResult.output.trim());
+
+    // Step 5: Check file content (first 100 chars)
+    console.log('\n🚀 Step 5: Checking file content...');
+    const contentCmd = `docker exec ${targetContainer} head -c 200 ${targetPath}`;
+    const contentResult = await executor.execute(contentCmd, {
+        target: 'lxc-100',
+        timeoutMs: 10000,
+        secrets: allSecrets
+    });
+
+    if (!contentResult.error) {
+        console.log('   Preview:');
+        console.log('   ' + contentResult.output.trim().split('\n').slice(0, 5).join('\n   '));
+    }
+
+    console.log('\n✅ File Deployment Complete!');
+    console.log(`\n📍 File deployed to: ${targetContainer}:${targetPath}`);
+}
+
+main().catch(console.error);
diff --git a/examples/package.json b/examples/package.json
index d71e587..64a934e 100644
--- a/examples/package.json
+++ b/examples/package.json
@@ -6,7 +6,8 @@
     "type": "module",
     "scripts": {
         "ssh-to-proxmox": "tsx ssh-to-proxmox.ts",
-        "lxc-probe": "tsx lxc-probe.ts"
+        "lxc-probe": "tsx lxc-probe.ts",
+        "deploy-file": "tsx deploy-file.ts"
     },
     "dependencies": {
         "@mset/secrets": "workspace:*",
```

</details>

---

