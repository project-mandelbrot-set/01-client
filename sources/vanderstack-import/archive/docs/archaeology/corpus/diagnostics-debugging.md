# Archaeology Review: diagnostics-debugging

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `diagnostics-debugging` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/diagnostics-debugging-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: diagnostics-debugging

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
5. **Focus on your domain**: Only analyze patterns relevant to `diagnostics-debugging`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `diagnostics-debugging`

```
9768930 chore(examples): add k3s diagnostic scripts
7ca67b4 feat: add provider-diagnostics and provider-system for chain composition
32e6203 docs: add logs, diagnosticSnapshot, and diagnostics documentation
91107f9 feat(client-fluent): add diagnosticSnapshot() for system state capture
64d6879 feat(client-fluent): add diagnostic improvements for debugging
296d262 feat(k3s): complete pipeline with host reboot and cgroup diagnostics
4dbe23c docs: Update DRY_RUN.md with mset() mock mode and current patterns
59ce49b checkpoint: Gherkin E2E test suite, philosophy docs, dry-run consolidation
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

### Commit: `7ca67b4`

**Message**: feat: add provider-diagnostics and provider-system for chain composition

```
Author: Shadow Runner
Date: Sat Jan 3 10:18:48 2026 -0700

feat: add provider-diagnostics and provider-system for chain composition

Phase 2 of provider composition refactor:

New package: @mset/provider-diagnostics
- DiagnosticsProvider with logs() and snapshot() methods
- Implements ChainProviderFactory interface
- Uses ChainExecutor for remote execution

New package: @mset/provider-system
- SystemProvider with hasCommands(), rebootAndWait(), service()
- Service helper with status(), restart(), stop(), start(), logs()

Updated case study with clean break design decision:
- Remove old methods entirely (not deprecate)
- Pit of success for new developers

These providers replace the god object methods in FluentChainBuilder.
Phase 4 will remove the old methods for a clean break.


 .../docs/case-study-fluent-provider-composition.md |  55 +++++-
 .../providers/provider-diagnostics/package.json    |  33 ++++
 .../providers/provider-diagnostics/src/index.ts    |  23 +++
 .../providers/provider-diagnostics/src/provider.ts | 197 +++++++++++++++++++++
 .../providers/provider-diagnostics/src/types.ts    |  88 +++++++++
 .../providers/provider-diagnostics/tsconfig.json   |  15 ++
 packages/providers/provider-system/package.json    |  33 ++++
 packages/providers/provider-system/src/index.ts    |  24 +++
 packages/providers/provider-system/src/provider.ts | 183 +++++++++++++++++++
 packages/providers/provider-system/src/types.ts    |  83 +++++++++
 packages/providers/provider-system/tsconfig.json   |  15 ++
 11 files changed, 745 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/case-study-fluent-provider-composition.md b/packages/contrib/contrib/docs/case-study-fluent-provider-composition.md
index 167787c..1f46ea0 100644
--- a/packages/contrib/contrib/docs/case-study-fluent-provider-composition.md
+++ b/packages/contrib/contrib/docs/case-study-fluent-provider-composition.md
@@ -182,6 +182,52 @@ export type UseThree<Chain, P1, P2, P3>
 
 ---
 
+## Design Decision: Clean Break Migration
+
+> **Decision Date**: 2026-01-03  
+> **Decision**: Remove old methods entirely, not deprecate
+
+### Rationale
+
+1. **Pit of Success** - New developers should find only one way to do things, and that way should be correct
+2. **No Misleading Artifacts** - `@deprecated` annotations leave breadcrumbs that confuse newcomers
+3. **Clean Codebase** - Removing ~400 lines of duplicate code is better than maintaining two implementations
+4. **Clear Documentation** - New developers should encounter the `.use()` pattern from day one
+
+### What This Means
+
+```typescript
+// ❌ Old pattern (will be REMOVED, not deprecated)
+await mset().ssh('host').logs({ lines: 50 });
+
+// ✅ New pattern (only way)
+await mset().ssh('host').use(DiagnosticsProvider).logs({ lines: 50 });
+```
+
+### Migration Impact
+
+| Aspect | Deprecation Approach | Clean Break Approach |
+|--------|---------------------|----------------------|
+| Old scripts | Continue working | Must update |
+| New developers | See confusing `@deprecated` | See only correct pattern |
+| Codebase | +400 lines of dead code | -400 lines |
+| Maintenance | Two code paths | One code path |
+
+**We chose Clean Break** because the fluent API is internal tooling used by AI agents - not a public npm library with external consumers. Breaking changes are acceptable.
+
+---
+
+## Verification Results
+
+| Check | Status |
+|-------|--------|
+| Build passes | ✅ |
+| DTS generation | ✅ |
+| 79 existing tests | ✅ Pass |
+| Type inference | ✅ Working |
+
+---
+
 ## Remaining Work (Phase 2-4)
 
 ### Phase 2: Create Providers
@@ -192,10 +238,11 @@ export type UseThree<Chain, P1, P2, P3>
 - [ ] Add `attachToChain()` to `defineProvider()`
 - [ ] Enable remote execution through chain topology
 
-### Phase 4: Migration
-- [ ] Mark old methods `@deprecated`
-- [ ] Update documentation
-- [ ] Create migration guide
+### Phase 4: Clean Break Migration
+- [ ] **REMOVE** old methods from FluentChainBuilder (not deprecate)
+- [ ] Update all tests to use `.use()` pattern
+- [ ] Update documentation to show only new pattern
+- [ ] No migration guide needed - internal tooling
 
 ---
 
diff --git a/packages/providers/provider-diagnostics/package.json b/packages/providers/provider-diagnostics/package.json
new file mode 100644
index 0000000..7523551
--- /dev/null
+++ b/packages/providers/provider-diagnostics/package.json
@@ -0,0 +1,33 @@
+{
+    "name": "@mset/provider-diagnostics",
+    "version": "0.1.0",
+    "description": "Diagnostics provider - logs and system snapshot capture",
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
+    "dependencies": {
+        "@mset/grants": "workspace:*",
+        "@mset/contrib": "workspace:*",
+        "@mset/context": "workspace:*",
+        "@mset/client-fluent": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/providers/provider-diagnostics/src/index.ts b/packages/providers/provider-diagnostics/src/index.ts
new file mode 100644
index 0000000..7133efd
--- /dev/null
+++ b/packages/providers/provider-diagnostics/src/index.ts
@@ -0,0 +1,23 @@
+/**
+ * @mset/provider-diagnostics - Public API
+ * 
+ * Diagnostics provider for fluent chain composition.
+ * Provides logs() and snapshot() methods for system diagnostics.
+ * 
+ * @example
+ * import { DiagnosticsProvider } from '@mset/provider-diagnostics';
+ * 
+ * await mset().ssh('host')
+ *     .use(DiagnosticsProvider)
+ *     .logs({ lines: 50 });
+ */
+
+export { DiagnosticsProvider } from './provider.js';
+export type {
+    LogsOptions,
+    LogsResult,
+    SnapshotOptions,
+    SnapshotResult,
+    SnapshotCategory,
+    DiagnosticsAPI,
+} from './types.js';
diff --git a/packages/providers/provider-diagnostics/src/provider.ts b/packages/providers/provider-diagnostics/src/provider.ts
new file mode 100644
index 0000000..2442cd7
--- /dev/null
+++ b/packages/providers/provider-diagnostics/src/provider.ts
@@ -0,0 +1,197 @@
+/**
+ * @mset/provider-diagnostics - Provider Implementation
+ * 
+ * Provides logs() and snapshot() operations for fluent chain composition.
+ * 
+ * @example
+ * import { DiagnosticsProvider } from '@mset/provider-diagnostics';
+ * 
+ * await mset().ssh('host')
+ *     .use(DiagnosticsProvider)
+ *     .logs({ lines: 50 });
+ */
+
+import type { ChainExecutor, ChainProviderFactory } from '@mset/client-fluent';
+import type {
+    LogsOptions,
+    LogsResult,
+    SnapshotOptions,
+    SnapshotResult,
+    SnapshotCategory,
+    DiagnosticsAPI
+} from './types.js';
+
+/**
+ * Convert shorthand time format to journalctl's --since format
+ */
+function convertSinceToJournalctl(since: string): string {
+    // Check for shorthand format: 5m, 1h, 2d
+    const match = since.match(/^(\d+)([mhd])$/);
+    if (match) {
+        const value = parseInt(match[1], 10);
+        const unit = match[2];
+        switch (unit) {
+            case 'm':
+                return `${value} minutes ago`;
+            case 'h':
+                return `${value} hours ago`;
+            case 'd':
+                return `${value} days ago`;
+        }
+    }
+    // Assume ISO format or journalctl-compatible format
+    return since;
+}
+
+/**
+ * Create the DiagnosticsProvider attached to a chain executor.
+ */
+function createDiagnosticsAPI(chain: ChainExecutor): DiagnosticsAPI {
+    return {
+        /**
+         * Retrieve logs from the remote system.
+         */
+        async logs(options: LogsOptions = {}): Promise<LogsResult> {
+            const source = options.source || 'journalctl';
+            const lines = options.lines ?? 100;
+            const target = chain.getHost();
+
+            let command: string;
+
+            if (source === 'dmesg') {
+                // dmesg for kernel logs
+                const parts = ['dmesg', '--color=never'];
+                if (options.since) {
+                    parts.push('-T');
+                }
+                command = `${parts.join(' ')} | tail -n ${lines}`;
+            } else {
+                // journalctl for systemd logs
+                const parts = ['journalctl', '--no-pager', '-n', String(lines)];
+
+                // Add service filters
+                if (options.services && options.services.length > 0) {
+                    for (const service of options.services) {
+                        parts.push('-u', service);
+                    }
+                }
+
+                // Add time filter
+                if (options.since) {
+                    const sinceArg = convertSinceToJournalctl(options.since);
+                    parts.push('--since', sinceArg);
+                }
+
+                // Add priority filter
+                if (options.priority) {
+                    parts.push('-p', options.priority);
+                }
+
+                // Verbose output
+                if (options.verbose) {
+                    parts.push('--output=verbose');
+                }
+
+                command = parts.join(' ');
+            }
+
+            const result = await chain.exec(command);
+            const content = result.stdout;
+            const linesArray = content.split('\n').filter(line => line.trim() !== '');
+
+            return {
+                content,
+                lines: linesArray,
+                lineCount: linesArray.length,
+                source,
+                host: target,
+            };
+        },
+
+        /**
+         * Capture a diagnostic snapshot of system state.
+         */
+        async snapshot(options: SnapshotOptions = {}): Promise<SnapshotResult> {
+            const target = chain.getHost();
+            const categories: SnapshotCategory[] = options.include ||
+                ['dmesg', 'journalctl', 'df', 'free', 'ps'];
+            const logLines = options.logLines ?? 50;
+
+            const data: Partial<Record<SnapshotCategory, string>> = {};
+            const summaryParts: string[] = [];
+
+            // Commands for each category
+            const categoryCommands: Record<SnapshotCategory, string> = {
+                dmesg: `dmesg --color=never | tail -n ${logLines}`,
+                journalctl: options.services && options.services.length > 0
+                    ? `journalctl --no-pager -n ${logLines} ${options.services.map(s => `-u ${s}`).join(' ')}`
+                    : `journalctl --no-pager -n ${logLines}`,
+                df: 'df -h',
+                free: 'free -h',
+                ps: 'ps aux --sort=-%mem | head -n 20',
+                network: 'ip addr 2>/dev/null; echo "---"; ss -tuln 2>/dev/null || netstat -tuln',
+                uptime: 'uptime; cat /proc/loadavg 2>/dev/null || true',
+                env: 'env | sort',
+            };
+
+            // Capture each category
+            for (const category of categories) {
+                try {
+                    const result = await chain.exec(categoryCommands[category]);
+                    if (result.exitCode === 0) {
+                        data[category] = result.stdout;
+                        summaryParts.push(`=== ${category.toUpperCase()} ===\n${result.stdout}`);
+                    } else {
+                        data[category] = `[failed: exit ${result.exitCode}]`;
+                        summaryParts.push(`=== ${category.toUpperCase()} (failed) ===`);
+                    }
+                } catch (err) {
+                    data[category] = `[error: ${err}]`;
+                    summaryParts.push(`=== ${category.toUpperCase()} (error) ===`);
+                }
+            }
+
+            return {
+                host: target,
+                timestamp: new Date(),
+                data,
+                summary: summaryParts.join('\n\n'),
+            };
+        },
+    };
+}
+
+/**
+ * API shape for type checking (methods available on provider)
+ */
+const apiShape: DiagnosticsAPI = {
+    logs: async () => ({ content: '', lines: [], lineCount: 0, source: 'journalctl', host: '' }),
+    snapshot: async () => ({ host: '', timestamp: new Date(), data: {}, summary: '' }),
+};
+
+/**
+ * DiagnosticsProvider factory for fluent chain composition.
+ * 
+ * Provides logs() and snapshot() methods when used with chain.use().
+ * 
+ * @example
+ * await mset().ssh('host')
+ *     .use(DiagnosticsProvider)
+ *     .logs({ lines: 50 });
+ */
+export const DiagnosticsProvider: ChainProviderFactory<DiagnosticsAPI> = {
+    name: 'DiagnosticsProvider',
+
+    getAPIShape(): DiagnosticsAPI {
+        return apiShape;
+    },
+
+    attach(ctx) {
+        // For standalone usage without chain - limited functionality
+        throw new Error('DiagnosticsProvider requires chain context. Use with chain.use(DiagnosticsProvider)');
+    },
+
+    attachToChain(chain: ChainExecutor): DiagnosticsAPI {
+        return createDiagnosticsAPI(chain);
+    },
+};
diff --git a/packages/providers/provider-diagnostics/src/types.ts b/packages/providers/provider-diagnostics/src/types.ts
new file mode 100644
index 0000000..63e2794
--- /dev/null
+++ b/packages/providers/provider-diagnostics/src/types.ts
@@ -0,0 +1,88 @@
+/**
+ * @mset/provider-diagnostics - Types
+ * 
+ * Types for logs and diagnostic snapshot operations.
+ */
+
+/**
+ * Options for logs() - remote log retrieval
+ */
+export interface LogsOptions {
+    /** Services to filter (for journalctl) */
+    services?: string[];
+    /** Time filter: '5m', '1h', '2d', or ISO timestamp */
+    since?: string;
+    /** Number of lines to retrieve (default: 100) */
+    lines?: number;
+    /** Log source: 'journalctl' or 'dmesg' */
+    source?: 'journalctl' | 'dmesg';
+    /** Priority filter for journalctl */
+    priority?: 'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug';
+    /** Verbose output mode */
+    verbose?: boolean;
+}
+
+/**
+ * Result from logs() - retrieved log content
+ */
+export interface LogsResult {
+    /** Raw log content */
+    content: string;
+    /** Lines as array */
+    lines: string[];
+    /** Number of lines */
+    lineCount: number;
+    /** Source used */
+    source: 'journalctl' | 'dmesg';
+    /** Target host */
+    host: string;
+}
+
+/**
+ * Categories of data to include in diagnostic snapshot
+ */
+export type SnapshotCategory =
+    | 'dmesg'
+    | 'journalctl'
+    | 'df'
+    | 'free'
+    | 'ps'
+    | 'network'
+    | 'uptime'
+    | 'env';
+
+/**
+ * Options for diagnosticSnapshot() - system state capture
+ */
+export interface SnapshotOptions {
+    /** Categories to include (default: dmesg, journalctl, df, free, ps) */
+    include?: SnapshotCategory[];
+    /** Services for journalctl filter */
+    services?: string[];
+    /** Number of log lines per category (default: 50) */
+    logLines?: number;
+}
+
+/**
+ * Result from diagnosticSnapshot() - captured system state
+ */
+export interface SnapshotResult {
+    /** Target host */
+    host: string;
+    /** When snapshot was taken */
+    timestamp: Date;
+    /** Captured data by category */
+    data: Partial<Record<SnapshotCategory, string>>;
+    /** Combined summary text */
+    summary: string;
+}
+
+/**
+ * API interface for DiagnosticsProvider
+ */
+export interface DiagnosticsAPI {
+    /** Retrieve logs from the remote system */
+    logs(options?: LogsOptions): Promise<LogsResult>;
+    /** Capture a diagnostic snapshot of system state */
+    snapshot(options?: SnapshotOptions): Promise<SnapshotResult>;
+}
diff --git a/packages/providers/provider-diagnostics/tsconfig.json b/packages/providers/provider-diagnostics/tsconfig.json
new file mode 100644
index 0000000..9bc44b8
--- /dev/null
+++ b/packages/providers/provider-diagnostics/tsconfig.json
@@ -0,0 +1,15 @@
+{
+    "extends": "../../../tsconfig.json",
+    "compilerOptions": {
+        "rootDir": "src",
+        "outDir": "dist"
+    },
+    "include": [
+        "src/**/*.ts"
+    ],
+    "exclude": [
+        "node_modules",
+        "dist",
+        "tests"
+    ]
+}
\ No newline at end of file
diff --git a/packages/providers/provider-system/package.json b/packages/providers/provider-system/package.json
new file mode 100644
index 0000000..057123f
--- /dev/null
+++ b/packages/providers/provider-system/package.json
@@ -0,0 +1,33 @@
+{
+    "name": "@mset/provider-system",
+    "version": "0.1.0",
+    "description": "System provider - command checks, reboot, service management",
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
+    "dependencies": {
+        "@mset/grants": "workspace:*",
+        "@mset/contrib": "workspace:*",
+        "@mset/context": "workspace:*",
+        "@mset/client-fluent": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
```

</details>

---

### Commit: `32e6203`

**Message**: docs: add logs, diagnosticSnapshot, and diagnostics documentation

```
Author: Shadow Runner
Date: Sat Jan 3 00:04:27 2026 -0700

docs: add logs, diagnosticSnapshot, and diagnostics documentation

Updates client-fluent README with new Diagnostics and Debugging section:
- logs() - Remote log retrieval (journalctl/dmesg)
- diagnosticSnapshot() - Capture system state (8 categories)
- getHistory() - Access trace records
- Timing and Command in Results

Updates FEATURE_INVENTORY.md:
- Added 4 new client-fluent features
- Updated types table with new types

Documentation now covers all implemented features:
  writeFile, readFile, waitFor, session,
  logs, diagnosticSnapshot, getHistory, timing


 docs/FEATURE_INVENTORY.md               |   4 +
 packages/client/client-fluent/README.md | 178 +++++++++++++++++++++++++++++++-
 2 files changed, 181 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index c208b33..b52bbbf 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -238,6 +238,10 @@ User-facing packages for different use cases.
 - `.readFile()` - Remote file reading (base64)
 - `.waitFor()` - Condition polling with timeout
 - `.session()` - Persistent cwd/env across commands
+- `.logs()` - Remote log retrieval (journalctl/dmesg)
+- `.diagnosticSnapshot()` - Capture system state (8 categories)
+- `.getHistory()` - Access trace records for debugging
+- Timing info in results (startedAt, endedAt, durationMs)
 - Proxied Thenable pattern
 **Connects To**: executor, secrets, topology (internally)
 
diff --git a/packages/client/client-fluent/README.md b/packages/client/client-fluent/README.md
index 63a79b0..3f4c1f5 100644
--- a/packages/client/client-fluent/README.md
+++ b/packages/client/client-fluent/README.md
@@ -18,8 +18,15 @@ The client-fluent package provides the `mset()` **fluent API** — a scripting-l
   - [execStream (streaming)](#execstream-real-time-output)
 - [File Operations](#file-operations)
   - [writeFile](#writefile)
+  - [readFile](#readfile)
 - [Waiting and Polling](#waiting-and-polling)
   - [waitFor](#waitfor)
+- [Diagnostics and Debugging](#diagnostics-and-debugging)
+  - [logs()](#logs)
+  - [diagnosticSnapshot()](#diagnosticsnapshot)
+  - [getHistory()](#gethistory)
+  - [Timing and Command in Results](#timing-and-command-in-results)
+- [Session Persistence](#session-persistence)
 - [Secrets and Vault](#secrets-and-vault)
 - [Execution Modes](#execution-modes)
 - [Trace and unwrap()](#trace-and-unwrap)
@@ -580,6 +587,167 @@ await mset().ssh('host').waitFor('systemctl is-active myservice', {
 
 ---
 
+## Diagnostics and Debugging
+
+### logs()
+
+Retrieve logs from the remote system:
+
+```typescript
+.logs(options?: LogsOptions): Promise<LogsResult>
+```
+
+#### LogsOptions
+
+```typescript
+interface LogsOptions {
+    services?: string[];      // Specific services (journalctl -u)
+    since?: string;           // Time: '5m', '1h', '2d', or ISO timestamp
+    lines?: number;           // Max lines (default: 100)
+    source?: 'journalctl' | 'dmesg';  // Log source
+    priority?: 'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug';
+    verbose?: boolean;        // Include extra fields
+}
+```
+
+#### LogsResult
+
+```typescript
+interface LogsResult {
+    content: string;          // Full log content
+    lines: string[];          // Log lines as array
+    lineCount: number;        // Number of lines
+    source: 'journalctl' | 'dmesg';
+    host: string;
+}
+```
+
+#### Examples
+
+```typescript
+// Get K3s and containerd logs from last 5 minutes
+const logs = await mset().ssh('host').logs({
+    services: ['k3s', 'containerd'],
+    since: '5m',
+    lines: 100,
+});
+
+// Get kernel messages
+const dmesg = await mset().ssh('host').logs({ source: 'dmesg' });
+
+// Get only errors
+const errors = await mset().ssh('host').logs({ priority: 'err' });
+```
+
+---
+
+### diagnosticSnapshot()
+
+Capture system state for debugging failed operations:
+
+```typescript
+.diagnosticSnapshot(options?: SnapshotOptions): Promise<SnapshotResult>
+```
+
+#### SnapshotCategory
+
+8 categories available:
+
+| Category | Command |
+|----------|---------|
+| `'dmesg'` | Kernel messages |
+| `'journalctl'` | Systemd journal |
+| `'df'` | Disk usage |
+| `'free'` | Memory usage |
+| `'ps'` | Process list (by memory) |
+| `'network'` | ip addr, ss -tuln |
+| `'uptime'` | System uptime and load |
+| `'env'` | Environment variables |
+
+#### SnapshotOptions
+
+```typescript
+interface SnapshotOptions {
+    include?: SnapshotCategory[];  // Categories (default: 5)
+    services?: string[];           // For journalctl filter
+    logLines?: number;             // Log lines (default: 50)
+}
+```
+
+#### SnapshotResult
+
+```typescript
+interface SnapshotResult {
+    host: string;                  // Where snapshot was taken
+    timestamp: Date;               // When captured
+    data: Record<SnapshotCategory, string>;  // Raw data by category
+    summary: string;               // Human-readable combined output
+}
+```
+
+#### Examples
+
+```typescript
+// Capture state on failure
+try {
+    await deployK3s();
+} catch (e) {
+    const snapshot = await chain.diagnosticSnapshot({
+        include: ['dmesg', 'journalctl', 'df', 'free', 'ps'],
+        services: ['k3s', 'containerd'],
+    });
+    console.log(snapshot.summary);
+    throw e;
+}
+
+// Quick disk/memory check
+const snapshot = await chain.diagnosticSnapshot({
+    include: ['df', 'free'],
+});
+```
+
+---
+
+### getHistory()
+
+Access trace records for debugging:
+
+```typescript
+.getHistory(): readonly MsetTraceRecord[]
+```
+
+```typescript
+const chain = mset({ trace: true }).ssh('host');
+await chain.exec('command1');
+await chain.exec('command2');
+
+const history = chain.getHistory();
+// Returns: [{ operation: 'exec.run', args: ['command1'], timestamp: ... }, ...]
+```
+
+---
+
+### Timing and Command in Results
+
+`ChainExecResult` includes timing and command information:
+
+```typescript
+const result = await mset().ssh('host').exec('npm install');
+
+// Timing information
+console.log(result.timing.startedAt);   // Date when execution started
+console.log(result.timing.endedAt);     // Date when execution completed
+console.log(result.timing.durationMs);  // Duration in milliseconds
+
+// The actual command executed (includes session wrapping)
+console.log(result.command);            // "npm install" or "cd '/app' && npm install"
+
+// Host where command ran
+console.log(result.host);               // "host"
+```
+
+---
+
 ## Session Persistence
 
 ### session
@@ -1017,11 +1185,19 @@ await mset()
 | `MsetOptions` | Options for mset() |
 | `MsetTraceRecord` | Trace record entry |
 | `ChainContext` | Result of awaiting builder |
-| `ChainExecResult` | Result of awaiting exec |
+| `ChainExecResult` | Result of awaiting exec (includes timing, command) |
 | `SshOptions` | SSH connection options |
 | `LxcOptions` | LXC container options |
 | `DockerOptions` | Docker container options |
 | `WriteFileOptions` | Options for writeFile() |
+| `ReadFileOptions` | Options for readFile() |
+| `ReadFileResult` | Result of readFile() |
+| `SessionOptions` | Options for session() |
+| `LogsOptions` | Options for logs() |
+| `LogsResult` | Result of logs() |
+| `SnapshotCategory` | Category for diagnosticSnapshot |
+| `SnapshotOptions` | Options for diagnosticSnapshot() |
+| `SnapshotResult` | Result of diagnosticSnapshot() |
 | `WaitForOptions` | Options for waitFor() |
 | `WaitForResult` | Result of waitFor() |
 | `WaitForPredicate` | Predicate function type |
```

</details>

---

### Commit: `91107f9`

**Message**: feat(client-fluent): add diagnosticSnapshot() for system state capture

```
Author: Shadow Runner
Date: Fri Jan 2 23:59:16 2026 -0700

feat(client-fluent): add diagnosticSnapshot() for system state capture

Adds diagnosticSnapshot() method for capturing system state when
debugging failed operations. Useful in catch blocks to preserve
diagnostic information.

API:
  try {
      await deployK3s();
  } catch (e) {
      const snapshot = await chain.diagnosticSnapshot({
          include: ['dmesg', 'journalctl', 'df', 'free', 'ps'],
          services: ['k3s', 'containerd'],
      });
      console.log(snapshot.summary);
      throw e;
  }

SnapshotCategory (8 supported):
  - 'dmesg'      - Kernel messages
  - 'journalctl' - Systemd journal
  - 'df'         - Disk usage
  - 'free'       - Memory usage
  - 'ps'         - Process list (sorted by memory)
  - 'network'    - ip addr + ss -tuln
  - 'uptime'     - System uptime and load
  - 'env'        - Environment variables

SnapshotOptions:
  - include?: SnapshotCategory[] - What to capture (default: 5)
  - services?: string[] - Specific services for journalctl
  - logLines?: number - Lines of logs (default: 50)

SnapshotResult:
  - host: string - Where snapshot was taken
  - timestamp: Date - When captured
  - data: Record<category, string> - Raw data by category
  - summary: string - Human-readable combined output

Use cases:
  - Debugging K3s failures with cgroup issues
  - Capturing disk/memory state at failure time
  - Preserving network configuration when SSH fails

Added 5 tests for diagnosticSnapshot functionality.


```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 4ec4f44..ec706fa 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -341,6 +341,29 @@ interface ChainThenable extends PromiseLike<ChainContext> {
      * const logs = await mset().ssh('host').logs({ since: '1h' });
      */
     logs(options?: LogsOptions): Promise<LogsResult>;
+
+    /**
+     * Capture a diagnostic snapshot of system state.
+     * 
+     * Collects system information for debugging failed operations.
+     * Useful in catch blocks to capture state when something goes wrong.
+     * 
+     * @param options - Snapshot options
+     * @returns Promise resolving to captured system state
+     * 
+     * @example
+     * try {
+     *     await deployK3s();
+     * } catch (e) {
+     *     const snapshot = await chain.diagnosticSnapshot({
+     *         include: ['dmesg', 'journalctl', 'df', 'free', 'ps'],
+     *         services: ['k3s', 'containerd'],
+     *     });
+     *     console.log('Debug info:', snapshot.summary);
+     *     throw e;
+     * }
+     */
+    diagnosticSnapshot(options?: SnapshotOptions): Promise<SnapshotResult>;
 }
 
 /**
@@ -377,6 +400,45 @@ export interface LogsResult {
     host: string;
 }
 
+/**
+ * Categories of data to include in diagnostic snapshot
+ */
+export type SnapshotCategory =
+    | 'dmesg'          // Kernel messages
+    | 'journalctl'     // Systemd journal
+    | 'df'             // Disk usage
+    | 'free'           // Memory usage
+    | 'ps'             // Process list
+    | 'network'        // Network stats (ip addr, ss -tuln)
+    | 'uptime'         // System uptime and load
+    | 'env';           // Environment variables
+
+/**
+ * Options for diagnosticSnapshot() - system state capture
+ */
+export interface SnapshotOptions {
+    /** Categories to include (default: ['dmesg', 'journalctl', 'df', 'free', 'ps']) */
+    include?: SnapshotCategory[];
+    /** Specific services for journalctl (overrides default all services) */
+    services?: string[];
+    /** Lines of logs to capture (default: 50) */
+    logLines?: number;
+}
+
+/**
+ * Result from diagnosticSnapshot() - captured system state
+ */
+export interface SnapshotResult {
+    /** Host where snapshot was taken */
+    host: string;
+    /** Timestamp when snapshot was taken */
+    timestamp: Date;
+    /** Captured data by category */
+    data: Partial<Record<SnapshotCategory, string>>;
+    /** Combined human-readable summary */
+    summary: string;
+}
+
 
 /**
  * Options for execScript() - multi-line script execution
@@ -1346,6 +1408,62 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         return `"${since}"`;
     }
 
+    /**
+     * Capture a diagnostic snapshot of system state.
+     */
+    async diagnosticSnapshot(options: SnapshotOptions = {}): Promise<SnapshotResult> {
+        this.recordTrace('diagnosticSnapshot', 'capture', [options]);
+
+        const target = this.steps.length > 0
+            ? this.steps[this.steps.length - 1].target
+            : 'local';
+
+        const categories: SnapshotCategory[] = options.include ||
+            ['dmesg', 'journalctl', 'df', 'free', 'ps'];
+        const logLines = options.logLines ?? 50;
+
+        const data: Partial<Record<SnapshotCategory, string>> = {};
+        const summaryParts: string[] = [];
+
+        // Commands for each category
+        const categoryCommands: Record<SnapshotCategory, string> = {
+            dmesg: `dmesg --color=never | tail -n ${logLines}`,
+            journalctl: options.services && options.services.length > 0
+                ? `journalctl --no-pager -n ${logLines} ${options.services.map(s => `-u ${s}`).join(' ')}`
+                : `journalctl --no-pager -n ${logLines}`,
+            df: 'df -h',
+            free: 'free -h',
+            ps: 'ps aux --sort=-%mem | head -n 20',
+            network: 'ip addr 2>/dev/null; echo "---"; ss -tuln 2>/dev/null || netstat -tuln',
+            uptime: 'uptime; cat /proc/loadavg 2>/dev/null || true',
+            env: 'env | sort',
+        };
+
+        // Capture each category
+        for (const category of categories) {
+            try {
+                const result = await this.exec(categoryCommands[category]);
+                if (result.exitCode === 0) {
+                    data[category] = result.stdout;
+                    summaryParts.push(`=== ${category.toUpperCase()} ===\n${result.stdout}`);
+                } else {
+                    data[category] = `[failed: exit ${result.exitCode}]`;
+                    summaryParts.push(`=== ${category.toUpperCase()} (failed) ===`);
+                }
+            } catch (err) {
+                data[category] = `[error: ${err}]`;
+                summaryParts.push(`=== ${category.toUpperCase()} (error) ===`);
+            }
+        }
+
+        return {
+            host: target,
+            timestamp: new Date(),
+            data,
+            summary: summaryParts.join('\n\n'),
+        };
+    }
+
     /**
 
      * Wait for a condition to be met at the current chain position.
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index 2feb9e8..7729ac7 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -41,6 +41,9 @@ export type {
     SessionOptions,
     LogsOptions,
     LogsResult,
+    SnapshotCategory,
+    SnapshotOptions,
+    SnapshotResult,
     WaitForOptions,
     WaitForResult,
     WaitForPredicate,
diff --git a/packages/client/client-fluent/tests/chain-builder.test.ts b/packages/client/client-fluent/tests/chain-builder.test.ts
index a4464e4..11b7ff1 100644
--- a/packages/client/client-fluent/tests/chain-builder.test.ts
+++ b/packages/client/client-fluent/tests/chain-builder.test.ts
@@ -601,4 +601,48 @@ describe('mset() chain builder', () => {
             expect(result.source).toBe('journalctl');
         });
     });
+
+    describe('diagnosticSnapshot', () => {
+        it('should have diagnosticSnapshot method after ssh', () => {
+            const chain = mset({ mock: true }).ssh('host');
+            expect(typeof chain.diagnosticSnapshot).toBe('function');
+        });
+
+        it('should have diagnosticSnapshot method after pct', () => {
+            const chain = mset({ mock: true }).ssh('host').pct(100);
+            expect(typeof chain.diagnosticSnapshot).toBe('function');
+        });
+
+        it('should return SnapshotResult structure in mock mode', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .diagnosticSnapshot();
+
+            expect(result).toBeDefined();
+            expect(result.host).toBe('host');
+            expect(result.timestamp).toBeInstanceOf(Date);
+            expect(result.data).toBeDefined();
+            expect(typeof result.summary).toBe('string');
+        });
+
+        it('should support custom include categories', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .diagnosticSnapshot({ include: ['df', 'free'] });
+
+            expect(result.data).toBeDefined();
+            expect(result.summary).toContain('DF');
+            expect(result.summary).toContain('FREE');
+        });
+
+        it('should capture default categories when none specified', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .diagnosticSnapshot();
+
+            // Default categories include dmesg, journalctl, df, free, ps
+            expect(result.summary).toContain('DMESG');
+            expect(result.summary).toContain('JOURNALCTL');
+        });
+    });
 });
```

</details>

---

### Commit: `64d6879`

**Message**: feat(client-fluent): add diagnostic improvements for debugging

```
Author: Shadow Runner
Date: Fri Jan 2 23:44:38 2026 -0700

feat(client-fluent): add diagnostic improvements for debugging

Enhances ChainExecResult with timing and command fields for better
debugging and performance analysis.

Changes:
1. Added timing to ChainExecResult:
   - startedAt: Date when execution began
   - endedAt: Date when execution completed
   - durationMs: Execution duration in milliseconds

2. Added command field to ChainExecResult:
   - Shows the actual command that was executed
   - Includes session wrapping (cd/export prefixes)

3. Added getHistory() method:
   - Returns trace records for debugging
   - Shows all recorded operations when trace: true

API:
  const result = await mset({ trace: true }).ssh('host').exec('ls');

  console.log(result.command);            // 'ls'
  console.log(result.timing.durationMs);  // 42
  console.log(result.timing.startedAt);   // Date

  const history = chain.getHistory();
  // [{ operation: 'exec.run', args: ['ls'], timestamp: ... }]

Use cases:
  - Performance profiling: See how long each command takes
  - Debugging: See what command was actually sent
  - Replay: Export history for debugging failed scripts

Added 5 tests for diagnostic features.


 packages/client/client-fluent/src/chain-builder.ts | 80 +++++++++++++++++++++-
 .../client-fluent/tests/chain-builder.test.ts      | 46 +++++++++++++
 2 files changed, 123 insertions(+), 3 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 0741646..18e2f57 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -107,10 +107,22 @@ export interface ChainExecResult {
     chain: ChainStep[];
     /** Host where command ran */
     host: string;
+    /** The command that was executed */
+    command: string;
+    /** Timing information for performance analysis */
+    timing: {
+        /** When execution started */
+        startedAt: Date;
+        /** When execution completed */
+        endedAt: Date;
+        /** Duration in milliseconds */
+        durationMs: number;
+    };
     /** Trace records if tracing was enabled */
     trace?: readonly MsetTraceRecord[];
 }
 
+
 /**
  * A chunk of streaming output from execStream()
  */
@@ -285,6 +297,23 @@ interface ChainThenable extends PromiseLike<ChainContext> {
         condition: string | WaitForPredicate,
         options?: WaitForOptions
     ): Promise<WaitForResult>;
+
+    /**
+     * Get the execution history for debugging.
+     * 
+     * Returns all recorded trace entries if tracing is enabled.
+     * Useful for debugging failed operations or understanding what was executed.
+     * 
+     * @returns Array of trace records
+     * 
+     * @example
+     * const chain = mset({ trace: true }).ssh('host');
+     * await chain.exec('command1');
+     * await chain.exec('command2');
+     * const history = chain.getHistory();
+     * // Returns: [{ operation: 'exec.run', args: ['command1'], timestamp: ... }, ...]
+     */
+    getHistory(): readonly MsetTraceRecord[];
 }
 
 
@@ -682,6 +711,14 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         return command;
     }
 
+    /**
+     * Get the execution history for debugging.
+     * Returns all recorded trace entries.
+     */
+    getHistory(): readonly MsetTraceRecord[] {
+        return [...this.traceRecords];
+    }
+
     /**
      * Make this object thenable - allows `await mset().ssh('x')`
      */
@@ -915,6 +952,18 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
         // Return a thenable that executes the command
         const execPromise = (async (): Promise<ChainExecResult> => {
+            const execStartedAt = new Date();
+
+            // Helper to build timing info
+            const buildExecTiming = () => {
+                const endedAt = new Date();
+                return {
+                    startedAt: execStartedAt,
+                    endedAt,
+                    durationMs: endedAt.getTime() - execStartedAt.getTime(),
+                };
+            };
+
             // Resolve all needed secrets from vault before execution
             await this.resolveChainSecrets(chain, secrets);
 
@@ -968,6 +1017,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                                 exitCode: 1,
                                 chain,
                                 host: realTarget,
+                                command: wrappedCommand,
+                                timing: buildExecTiming(),
                                 trace: options.trace ? [...traceRecords] : undefined,
                             };
                         }
@@ -978,6 +1029,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                             exitCode: 1,
                             chain,
                             host: realTarget,
+                            command: wrappedCommand,
+                            timing: buildExecTiming(),
                             trace: options.trace ? [...traceRecords] : undefined,
                         };
                     }
@@ -991,6 +1044,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                         exitCode: 0,
                         chain,
                         host: target,
+                        command: wrappedCommand,
+                        timing: buildExecTiming(),
                         trace: options.trace ? [...traceRecords] : undefined,
                     };
                 }
@@ -1297,6 +1352,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         traceRecords: MsetTraceRecord[] = [],
         userExecOptions?: ExecOptions
     ): Promise<ChainExecResult> {
+        const startedAt = new Date();
         const topologyPath = buildHopsFromChain(chain);
         const trace = options.trace ? [...traceRecords] : undefined;
 
@@ -1329,6 +1385,16 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             }
         };
 
+        // Helper to build timing info
+        const buildTiming = () => {
+            const endedAt = new Date();
+            return {
+                startedAt,
+                endedAt,
+                durationMs: endedAt.getTime() - startedAt.getTime(),
+            };
+        };
+
         // Select executor based on mode
         switch (mode) {
             case 'mock':
@@ -1338,18 +1404,20 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                     exitCode: 0,
                     chain,
                     host: target,
+                    command,
+                    timing: buildTiming(),
                     trace,
                 };
             case 'trace':
                 const traceResult = await executeWithEnrichment(() => traceExecutor.execute(command, execOptions));
-                return this.formatResult(traceResult, chain, target, trace);
+                return this.formatResult(traceResult, chain, target, command, buildTiming(), trace);
             case 'dryrun':
                 const dryRunResult = await executeWithEnrichment(() => dryRunExecutor.execute(command, execOptions));
-                return this.formatResult(dryRunResult, chain, target, trace);
+                return this.formatResult(dryRunResult, chain, target, command, buildTiming(), trace);
             case 'real':
             default:
                 const realResult = await executeWithEnrichment(() => realExecutor.execute(command, execOptions));
-                return this.formatResult(realResult, chain, target, trace);
+                return this.formatResult(realResult, chain, target, command, buildTiming(), trace);
         }
     }
 
@@ -1360,6 +1428,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         result: { output?: string; error?: string },
         chain: ChainStep[],
         host: string,
+        command: string,
+        timing: { startedAt: Date; endedAt: Date; durationMs: number },
         trace?: readonly MsetTraceRecord[]
     ): ChainExecResult {
         if (result.error) {
@@ -1369,6 +1439,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                 exitCode: 1,
                 chain,
                 host,
+                command,
+                timing,
                 trace,
             };
         }
@@ -1378,6 +1450,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             exitCode: 0,
             chain,
             host,
+            command,
+            timing,
             trace,
         };
     }
diff --git a/packages/client/client-fluent/tests/chain-builder.test.ts b/packages/client/client-fluent/tests/chain-builder.test.ts
index 965348e..2eeffe8 100644
--- a/packages/client/client-fluent/tests/chain-builder.test.ts
+++ b/packages/client/client-fluent/tests/chain-builder.test.ts
@@ -507,4 +507,50 @@ describe('mset() chain builder', () => {
             expect(result.stdout).toContain("export DEBUG='true'");
         });
     });
+
+    describe('diagnostics', () => {
+        it('should have getHistory method', () => {
+            const chain = mset({ mock: true, trace: true }).ssh('host');
+            expect(typeof chain.getHistory).toBe('function');
+        });
+
+        it('should return trace records from getHistory', async () => {
+            const chain = mset({ mock: true, trace: true }).ssh('host');
+            await chain.exec('command1');
+            await chain.exec('command2');
+
+            const history = chain.getHistory();
+            expect(Array.isArray(history)).toBe(true);
+            expect(history.length).toBeGreaterThan(0);
+        });
+
+        it('should include timing in exec result', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .exec('echo test');
+
+            expect(result.timing).toBeDefined();
+            expect(result.timing.startedAt).toBeInstanceOf(Date);
+            expect(result.timing.endedAt).toBeInstanceOf(Date);
+            expect(typeof result.timing.durationMs).toBe('number');
+            expect(result.timing.durationMs).toBeGreaterThanOrEqual(0);
+        });
+
+        it('should include command in exec result', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .exec('echo hello world');
+
+            expect(result.command).toBeDefined();
+            expect(result.command).toBe('echo hello world');
+        });
+
+        it('should include host in exec result', async () => {
+            const result = await mset({ mock: true })
+                .ssh('myhost')
+                .exec('ls');
+
+            expect(result.host).toBe('myhost');
+        });
+    });
 });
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

### Commit: `4dbe23c`

**Message**: docs: Update DRY_RUN.md with mset() mock mode and current patterns

```
Author: Shadow Runner
Date: Mon Dec 29 00:07:35 2025 -0700

docs: Update DRY_RUN.md with mset() mock mode and current patterns

- Added mset({ mock: true }) as recommended approach
- Replaced deprecated ctx.audit references with opt-in AuditVisitor
- Updated best practices to reflect current architecture


 docs/guides/DRY_RUN.md | 52 +++++++++++++++++++++++++++++++++-----------------
 1 file changed, 35 insertions(+), 17 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/guides/DRY_RUN.md b/docs/guides/DRY_RUN.md
index 55ec30c..a1c6bcd 100644
--- a/docs/guides/DRY_RUN.md
+++ b/docs/guides/DRY_RUN.md
@@ -6,17 +6,24 @@ This document outlines the strategy for running code safely without side effects
 
 The 01 Client uses a **Trace by Default** philosophy. You don't need a special "Dry Run" mode because the default mode *is* a dry run.
 
-### The Old Way (Deprecated)
-Previously, we used a `DRY_RUN=1` environment variable and `DryRunExecutor` classes.
-```bash
-DRY_RUN=1 pnpm test
+### The Fluent API Way (Recommended)
+
+```typescript
+import { mset } from '@mset/client-fluent';
+
+// Mock mode for testing - no real execution
+await mset({ mock: true })
+  .ssh('prod-gateway')
+  .exec('rm -rf /');
+// Returns: { stdout: '[MOCK] Executed: rm -rf /', exitCode: 0 }
 ```
 
-### The New Way (Trace by Default)
-Now, every `Context` starts in Trace mode.
+### The Explicit API Way
 
 ```typescript
-// Default context = Trace Mode
+import { createContext } from '@mset/client';
+
+// Default context = Trace Mode (no execution)
 const ctx = createContext();
 
 // This logs the command but DOES NOT execute it
@@ -24,11 +31,21 @@ await ctx.use(ShellProvider).exec('rm -rf /');
 // Output: [TRACE] exec: rm -rf /
 ```
 
-## How it Works
+## How It Works
 
-1.  **Trace Executor**: The default executor in `Context` is `TraceExecutor`. It records operations to `ctx.audit` but performs no side effects.
-2.  **Mock Providers**: Providers like `TailscaleProvider` have a `withMock()` implementation. By default, they use this mock implementation unless you explicitly configure them otherwise.
-3.  **Audit Trail**: You can inspect `ctx.audit.entries` to verify what *would* have happened.
+1. **Mock Mode**: In `mset({ mock: true })`, commands are simulated without side effects
+2. **Trace Executor**: The default executor records operations but performs no side effects
+3. **Opt-In Audit**: Use `AuditVisitor` if you need to capture operation history:
+
+```typescript
+import { AuditVisitor } from '@mset/audit';
+
+const audit = new AuditVisitor();
+const ctx = createContext().registerVisitor(audit);
+
+// Later, inspect what would have happened
+console.log(audit.entries);
+```
 
 ## Running Tests
 
@@ -39,12 +56,13 @@ pnpm test
 ```
 
 Tests should generally use:
-1.  **Trace Mode** for verifying command generation logic.
-2.  **Mock Providers** for verifying data parsing and logic flow.
-3.  **Real Mode** (only in specific E2E suites) for verifying actual infrastructure interaction.
+1. **Mock Mode** (`mset({ mock: true })`) for verifying command chains
+2. **Trace Mode** for verifying command generation logic
+3. **Real Mode** (only in specific E2E suites) for verifying actual infrastructure
 
 ## Best Practices
 
--   **Trust the Default**: Don't try to force "Real" execution unless you absolutely need it.
--   **Inspect the Audit**: Use `ctx.audit` to verify behavior.
--   **Use Mock Data**: Providers export helper functions to generate mock data for tests.
+- **Use Mock Mode**: For scripts and chain testing, use `mset({ mock: true })`
+- **Trust the Default**: Don't force "Real" execution unless you absolutely need it
+- **Opt-In Audit**: Register `AuditVisitor` only when you need to verify behavior
+- **Use Mock Data**: Providers export helper functions to generate mock data for tests
```

</details>

---

### Commit: `59ce49b`

**Message**: checkpoint: Gherkin E2E test suite, philosophy docs, dry-run consolidation

```
Author: MSET Agent
Date: Sun Dec 21 15:41:17 2025 -0700

checkpoint: Gherkin E2E test suite, philosophy docs, dry-run consolidation

- Added Gherkin test suite with jest-cucumber (authorization, secrets, providers, discovery features)
- Created centralized test-config.ts for mode switching (DRY_RUN=1 for mocked)
- Added template/container discovery to EphemeralLxcFactory
- Created cleanup-orphans.ts script for safe test container removal
- Added why-01-client.md philosophy doc (orchestration, not replacement)
- Added DockerComposeProvider and DeploymentService
- Updated VaultManager for configurable paths (self-contained vault)
- Test results: 108/113 passing


 .mset.key                                          |   1 +
 README.md                                          |   1 +
 docs/testing-ethos.md                              | 215 ++++++++++++
 docs/why-01-client.md                              | 156 +++++++++
 packages/client-impl/jest.config.js                |   2 +-
 packages/client-impl/package.json                  |   1 +
 packages/client-impl/scripts/cleanup-orphans.ts    |  51 +++
 packages/client-impl/src/builder/builder-state.ts  |   6 +-
 .../src/builder/mixins/fluent-builders-mixin.ts    |   2 +-
 .../client-impl/src/builder/mixins/secret-mixin.ts |   4 +-
 .../src/builder/mixins/security-mixin.ts           |   6 +-
 packages/client-impl/src/builder/node-builder.ts   |  23 +-
 packages/client-impl/src/index.ts                  |   1 +
 .../client-impl/src/providers/docker-compose.ts    | 140 ++++++++
 packages/client-impl/src/providers/index.ts        |   1 +
 packages/client-impl/src/secrets/vault-manager.ts  |  34 +-
 packages/client-impl/src/services/deployment.ts    | 205 ++++++++++++
 .../client-impl/src/testing/ephemeral-factory.ts   | 173 +++++++++-
 .../tests/features/authorization.feature           |  38 +++
 .../client-impl/tests/features/deployment.feature  |  30 ++
 .../client-impl/tests/features/discovery.feature   |  36 ++
 .../tests/features/production-guard.feature        |  35 ++
 .../client-impl/tests/features/providers.feature   |  26 ++
 .../tests/features/real-infrastructure.feature     |  46 +++
 .../client-impl/tests/features/secrets.feature     |  41 +++
 .../tests/step-definitions/authorization.steps.ts  | 172 ++++++++++
 .../tests/step-definitions/deployment.steps.ts     | 177 ++++++++++
 .../tests/step-definitions/discovery.steps.ts      | 204 ++++++++++++
 .../tests/step-definitions/providers.steps.ts      | 138 ++++++++
 .../step-definitions/real-infrastructure.steps.ts  | 361 +++++++++++++++++++++
 .../tests/step-definitions/secrets.steps.ts        | 256 +++++++++++++++
 .../tests/step-definitions/test-helpers.ts         |  50 +++
 packages/client-impl/tests/test-config.ts          | 144 ++++++++
 pnpm-lock.yaml                                     | 198 +++++++++++
 34 files changed, 2951 insertions(+), 23 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/.mset.key b/.mset.key
new file mode 100644
index 0000000..0bbf886
--- /dev/null
+++ b/.mset.key
@@ -0,0 +1 @@
+1308ce8f723b03df34e7f86c2dc19fb61d4a5f1484e01762652c34bfb84bae50
\ No newline at end of file
diff --git a/README.md b/README.md
index 2eb03f9..470fbcd 100644
--- a/README.md
+++ b/README.md
@@ -64,6 +64,7 @@ Complex deployments with checkpoints and automatic rollback.
 
 Read about our approach:
 
+- [**Why 01-Client?**](docs/why-01-client.md) — Orchestration, not replacement
 - [**Pit of Success**](docs/philosophy/pit_of_success.md) — Make the right thing easy
 - [**Product Vision**](docs/product_vision.md) — From anywhere to anywhere
 
diff --git a/docs/testing-ethos.md b/docs/testing-ethos.md
new file mode 100644
index 0000000..48afd34
--- /dev/null
+++ b/docs/testing-ethos.md
@@ -0,0 +1,215 @@
+# Testing Ethos
+
+> **Philosophy**: Tests should be as composable as the code they test.
+
+The Project-MSET 01 Client's Gherkin test suite is designed around the same principles that guide the library itself: **infinite chainability, type safety, and the pit of success**.
+
+---
+
+## Core Principles
+
+### 1. Composable Steps (The Building Blocks)
+
+Just as `NodeBuilder` chains operations (`ssh().lxc().docker().exec()`), test steps should compose naturally:
+
+```gherkin
+# Atomic steps that combine for complex scenarios
+Given I have vault access
+And I connect to "server-1" using vault key "PROXMOX_KEY_PROXMOX_1"
+And I have an ephemeral LXC for testing
+When I deploy the stack
+```
+
+**Each step is a reusable "lego block"** that can be combined in different orders for different scenarios.
+
+### 2. Two-Tier Testing
+
+| Tier | Tag | Speed | Purpose |
+|------|-----|-------|---------|
+| **Dry-Run** | `@mocked` | Fast (~5s) | CI/CD, rapid iteration |
+| **Real/Non-Mocked** | `@real @non-mocked` | Slow (~30s+) | Pre-deploy verification |
+
+```gherkin
+@mocked
+Scenario: Deploy a stack (dry-run)
+  # Uses DryRunExecutor - no real infrastructure touched
+
+@real @non-mocked
+Scenario: Deploy a stack (real)
+  # Connects to actual proxmox-1, creates real LXCs
+```
+
+### 3. Graceful Degradation
+
+**Real tests skip gracefully** when infrastructure/secrets are unavailable:
+
+```typescript
+function canRunRealTests(): boolean {
+    const vault = VaultManager.getInstance({ ... });
+    return !!vault.getSecret('PROXMOX_KEY_PROXMOX_1');
+}
+
+// In beforeAll:
+if (skipRealTests) {
+    console.log('⏭️ Skipping - key not in vault');
+}
+```
+
+This means:
+- CI runs fast with mocked tests
+- Developers with vault access can run full E2E locally
+- No test failures from missing infrastructure
+
+---
+
+## Step Definition Patterns
+
+### Shared World Objects
+
+All tests share a typed `TestWorld`:
+
+```typescript
+interface TestWorld {
+    vault: VaultManager | null;
+    client: INodeBuilderRaw<'execute' | 'mutate'> | null;
+    ephemeralFactory: EphemeralLxcFactory | null;
+    lxcNode: INodeBuilderRaw<'execute' | 'mutate'> | null;
+    lxcId: number | null;
+    // ... feature-specific state
+}
+```
+
+### Reusable Step Helpers
+
+Common steps are extracted to helper functions:
+
+```typescript
+// Define once
+const givenVaultAccess = (given: Function) => {
+    given('I have vault access', () => {
+        world.vault = VaultManager.getInstance({ ... });
+    });
+};
+
+// Reuse across scenarios
+test('Scenario A', ({ given, when, then }) => {
+    givenVaultAccess(given);
+    // ...
+});
+
+test('Scenario B', ({ given, when, then }) => {
+    givenVaultAccess(given);
+    // ...
+});
+```
+
+### Parameterized Steps
+
+Use regex groups for flexible matching:
+
+```gherkin
+Given I connect to "server-1.homelab.example" using vault key "PROXMOX_KEY_PROXMOX_1"
+Given I connect to "server-2.homelab.example" using vault key "PROXMOX_KEY_PROXMOX_2"
+```
+
+```typescript
+given(/^I connect to "([^"]*)" using vault key "([^"]*)"$/, async (host, keyName) => {
+    const sshKey = asSecretKey(keyName);
+    const builder = createHybridBuilder(host, { sshKeySecret: sshKey });
+    world.client = await builder.withSecret(sshKey).authorize();
+});
+```
+
+---
+
+## File Organization
+
+```
+packages/client-impl/
+├── tests/
+│   ├── features/           # Gherkin feature files
+│   │   ├── deployment.feature      # Mocked deployment tests
+│   │   └── real-infrastructure.feature  # Real E2E tests
+│   └── step-definitions/   # TypeScript implementations
+│       ├── common.steps.ts         # Shared helpers and TestWorld
+│       ├── deployment.steps.ts     # Deployment scenarios
+│       └── real-infrastructure.steps.ts  # Real infra scenarios
+└── src/testing/            # Test infrastructure
+    ├── ephemeral-factory.ts    # LXC lifecycle management
+    ├── ephemeral-interface.ts  # Abstract ephemeral node interface
+    └── runner.ts               # TestRunner with cleanup
+```
+
+---
+
+## Adding New Features
+
+### 1. Define the Feature (Gherkin)
+
+```gherkin
+# tests/features/tailscale.feature
+Feature: Tailscale Integration
+  
+  Scenario: Join a Tailscale network
+    Given I have an authorized node
+    When I join Tailscale with auth key "TAILSCALE_AUTH_KEY"
+    Then the node should be connected to the tailnet
+```
+
+### 2. Implement Step Definitions
+
+```typescript
+// tests/step-definitions/tailscale.steps.ts
+import { loadFeature, defineFeature } from 'jest-cucumber';
+
+const feature = loadFeature('tests/features/tailscale.feature');
+
+defineFeature(feature, (test) => {
+    test('Join a Tailscale network', ({ given, when, then }) => {
+        given('I have an authorized node', async () => { /* ... */ });
+        when(/^I join Tailscale with auth key "([^"]*)"$/, async (key) => { /* ... */ });
+        then('the node should be connected to the tailnet', async () => { /* ... */ });
+    });
+});
+```
+
+### 3. Extract Reusable Steps
+
+If a step is used across multiple features, move it to `common.steps.ts`:
+
+```typescript
+// common.steps.ts
+export const givenAuthorizedNode = (given: Function, world: TestWorld) => {
+    given('I have an authorized node', async () => {
+        world.client = await createDryRunClient().authorize();
+    });
+};
+```
+
+---
+
+## Running Tests
+
+```bash
+# All tests (mocked + real if secrets available)
+pnpm test
+
+# Specific feature
+pnpm test tests/step-definitions/deployment.steps.ts
+
+# Only mocked tests (CI-safe)
+pnpm test -- --testPathPattern="deployment.steps"
+
+# Real tests only (requires vault)
+pnpm test -- --testPathPattern="real-infrastructure"
+```
+
+---
+
+## Design Goals
+
+1. **Zero friction** - New developers can run mocked tests immediately
+2. **Progressive disclosure** - Real tests available when ready
+3. **Self-documenting** - Gherkin files serve as living documentation
+4. **Composable** - Steps combine like the builder pattern they test
+5. **Deterministic** - Ephemeral resources cleaned up automatically
diff --git a/docs/why-01-client.md b/docs/why-01-client.md
new file mode 100644
index 0000000..97b2c77
--- /dev/null
+++ b/docs/why-01-client.md
@@ -0,0 +1,156 @@
+# Why Project MSET 01-Client?
+
+## The Orchestration Layer, Not a Replacement
+
+Project MSET 01 doesn't replace your existing tools. It makes them work together **safely**.
+
+| What You Might Expect | What We Actually Do |
+|----------------------|---------------------|
+| Replace Terraform | Wrap Terraform with typed providers |
+| Replace Ansible | Compose Ansible roles through fluent API |
+| Replace Docker | Integrate `docker compose` via provider |
+| Invent new state | **Respect existing state**, add capability gates |
+
+---
+
+## Standing on Giants
+
+We believe the best infrastructure tools already exist:
+
+- **Terraform** for declarative state management
+- **Ansible** for configuration management
+- **Docker/Compose** for container orchestration
+- **SSH** for remote execution
+
+The gap isn't in these tools—it's in **safely composing** them.
+
+### The Problem
+
+```bash
+# This works... until it doesn't
+ssh prod-server "cd /app && terraform apply"
+ansible-playbook deploy.yml --limit prod
+docker compose up -d
+```
+
+Each tool is excellent. But combining them is:
+- **Error-prone** - Wrong host? Wrong order? Wrong secrets?
+- **Untyped** - Bash doesn't know what's production vs dev
+- **Unsafe** - No guardrails prevent dangerous operations
+
+---
+
+## The "Anywhere to Anywhere" Principle
+
+Traditional provisioning thinks in terms of "0 → 1" (creation). But real infrastructure is messier:
+
+- Customers on legacy versions
+- Manual patches creating drift
+- Snowflake environments with custom configurations
+
+**"0 → 1" is just a special case of "Anywhere → Anywhere."**
+
+We don't force infrastructure into a golden image. We **meet it where it is**:
+
+```typescript
+// Discover current state using existing tools
+const host = await client.ssh('legacy-customer');
+const facts = await host.exec('ansible all -m setup');
+
+// Type-safe decisions based on reality
+if (parsedFacts.os.version < 12) {
+    const legacy = host.use(LegacyProvider);
+    await legacy.patchSecure(); // Only safe ops exposed
+} else {
+    const modern = host.use(ModernProvider);
+    await modern.upgrade();
+}
+```
+
+---
+
+## Type-Safe Composition
+
+The core insight: infrastructure operations should be **type-checked** like application code.
+
+### Capability Gates
+
+```typescript
+// You literally cannot call dangerous operations without elevation
+const node = await client.authorize();  // execute capability only
+await node.exec('ls -la');              // ✅ Safe
+await node.uploadFile(...);             // ❌ Compile error
+
+const elevated = await node.elevate();  // mutate capability
+await elevated.uploadFile(...);         // ✅ Now allowed
+```
+
+### Production Protection
+
+```typescript
+// The type system knows prod hosts are special
+const prod = client.ssh('prod-web-01');
+await prod.exec('rm -rf /data');        // ❌ Blocked
+
+// Explicit opt-in required
+await prod.exec('rm -rf /data', { force: true, reason: 'cleanup' });
+```
+
+---
+
+## How We Use Existing Tools
+
+### Docker Compose Provider
+
+```typescript
+const dockerCompose = node.use(DockerComposeProvider);
+await dockerCompose.up('/opt/myapp');      // Runs: docker compose up -d
+await dockerCompose.logs('web', { tail: 100 });
+```
+
+Behind the scenes, it's just `docker compose`. We add:
+- Type safety
+- Capability checks
+- Consistent error handling
+- Audit logging
+
+### Terraform Provider (Coming Soon)
+
+```typescript
+const tf = node.use(TerraformProvider);
+await tf.plan('/infra/modules/vpc');
+await tf.apply({ autoApprove: false });    // Requires elevation
+```
+
+---
+
+## The Secret Satchel
+
+Secrets don't exist until needed. They're declared, not resolved:
+
+```typescript
+const builder = client
+    .withSecret('DB_PASSWORD')           // Declared
+    .withSecret('API_KEY');              // Declared
+
+const node = await builder.authorize();  // NOW resolved from vault
+```
+
+This enables:
+- **Lazy resolution** - Secrets only fetched when needed
+- **Scoped exposure** - Each command gets only its required secrets
+- **Audit trails** - Every secret use is logged
+
+---
+
+## Summary
+
+| Principle | Implementation |
+|-----------|----------------|
+| **Don't reinvent** | Use Docker, Terraform, Ansible |
+| **Add safety** | Type system prevents dangerous ops |
+| **Meet reality** | "Anywhere to Anywhere" state transitions |
+| **Fail fast** | Compile-time errors > runtime crashes |
+| **Audit everything** | Every operation is traceable |
+
+We're not a new infrastructure tool. We're the **type-safe glue** that makes your existing tools work together safely.
diff --git a/packages/client-impl/jest.config.js b/packages/client-impl/jest.config.js
index f4b9078..4db921f 100644
--- a/packages/client-impl/jest.config.js
+++ b/packages/client-impl/jest.config.js
@@ -2,7 +2,7 @@ module.exports = {
     preset: 'ts-jest',
     testEnvironment: 'node',
     roots: ['<rootDir>/tests'],
-    testMatch: ['**/*.test.ts'],
+    testMatch: ['**/*.test.ts', '**/*.steps.ts'],
     moduleFileExtensions: ['ts', 'js'],
     transform: {
         '^.+\\.ts$': 'ts-jest'
diff --git a/packages/client-impl/package.json b/packages/client-impl/package.json
index d190420..5777227 100644
--- a/packages/client-impl/package.json
+++ b/packages/client-impl/package.json
@@ -29,6 +29,7 @@
         "@types/node": "^25.0.2",
         "@types/ssh2": "^1.15.0",
         "jest": "^29.7.0",
+        "jest-cucumber": "^4.5.0",
         "ts-jest": "^29.2.5",
         "typescript": "^5.9.3"
     }
diff --git a/packages/client-impl/scripts/cleanup-orphans.ts b/packages/client-impl/scripts/cleanup-orphans.ts
new file mode 100644
index 0000000..f50ce12
--- /dev/null
+++ b/packages/client-impl/scripts/cleanup-orphans.ts
@@ -0,0 +1,51 @@
+/**
+ * Cleanup orphaned test LXC containers
+ * 
+ * SAFE: Only targets containers in range 9000-9999
+ * Production containers (e.g., 100) are never touched.
+ */
+
+import { createHybridBuilder } from '../src/builder/hybrid-factory';
+import { EphemeralLxcFactory } from '../src/testing/ephemeral-factory';
+import { VaultManager } from '../src/secrets/vault-manager';
+import { asSecretKey } from '@mset/client-api';
+import * as path from 'path';
+
+async function main() {
+    console.log('🧹 LXC Orphan Cleanup Script');
+    console.log('   Range: 9000-9999 only (production containers are safe)');
+    console.log('');
+
+    // Load vault - path relative to project root (packages/client-impl/../../ = project root)
+    const projectRoot = path.resolve(__dirname, '../../..');
+    VaultManager.reset();
+    VaultManager.getInstance({
+        vaultPath: path.join(projectRoot, 'secrets.enc.json'),
+        keyPath: path.join(projectRoot, '.mset.key')
+    });
+
+    // Connect to proxmox
+    const builder = createHybridBuilder('server-1.homelab.example', {
+        sshKeySecret: asSecretKey('PROXMOX_KEY_PROXMOX_1')
+    }).withSecret(asSecretKey('PROXMOX_KEY_PROXMOX_1'));
+
+    const client = await builder.authorize();
+    const factory = new EphemeralLxcFactory(client, { dryRun: false });
+
+    // List all containers first
+    console.log('📋 Current containers:');
+    const containers = await factory.listContainers();
+    for (const c of containers) {
+        const safe = c.id < 9000 ? '✅ PROTECTED' : '🧪 EPHEMERAL';
+        console.log(`   ${c.id}: ${c.name} (${c.status}) ${safe}`);
+    }
+    console.log('');
+
+    // Cleanup orphans
+    const destroyed = await factory.cleanupOrphanedTestContainers();
+
+    console.log('');
+    console.log(`✅ Done. Destroyed ${destroyed.length} orphaned containers.`);
+}
+
+main().catch(console.error);
diff --git a/packages/client-impl/src/builder/builder-state.ts b/packages/client-impl/src/builder/builder-state.ts
index 0c038b0..156b55b 100644
--- a/packages/client-impl/src/builder/builder-state.ts
+++ b/packages/client-impl/src/builder/builder-state.ts
@@ -1,4 +1,4 @@
-import { ChainStep, Capability, SecretValue } from '@mset/client-api';
+import { ChainStep, Capability, SecretValue, SecretResolution } from '@mset/client-api';
 import { NodeBuilderImplConfig } from './node-builder';
 
 /**
@@ -10,7 +10,7 @@ import { NodeBuilderImplConfig } from './node-builder';
 export interface BuilderState {
     readonly chain: ChainStep[];
     readonly secrets: Array<{ key: string; optional?: boolean }>;
-    readonly resolvedSecrets: Map<string, SecretValue>;
```

</details>

---

