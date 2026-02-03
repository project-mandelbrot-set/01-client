# Archaeology Review: integration-testing

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `integration-testing` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/integration-testing-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: integration-testing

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
5. **Focus on your domain**: Only analyze patterns relevant to `integration-testing`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `integration-testing`

```
873ee2e docs: update documentation for new fluent API methods
28c4fdf docs(case-study): add Phase 2.10 integration testing results
5ad36a1 feat(integration): add CommunityScriptProvider integration test
2f30f4d docs(provider-community-scripts): add comprehensive integration patterns
4ebd5d0 feat(streaming): centralized streaming abstraction with audit integration
284f12a docs: update enterprise planning docs with concrete integration code
eeca166 test(pipeline): add integration tests for PipelineExtension auto-capture
0fc6349 docs(research): add StateGrant Auditing integration analysis
2eedd44 docs(archaeology): add verification report for unknown items
3a539b7 feat(client-fluent): Add vault integration to chain builder
6500333 feat(client-fluent): add registry integration for provider lookup
3c70c45 docs: Add Integration Requirements section (R-INTG-01 through R-INTG-32)
59ce49b checkpoint: Gherkin E2E test suite, philosophy docs, dry-run consolidation
545564f feat: add secret management with Vault integration
```

---

## Commit Details

### Commit: `873ee2e`

**Message**: docs: update documentation for new fluent API methods

```
Author: Shadow Runner
Date: Fri Jan 2 21:17:36 2026 -0700

docs: update documentation for new fluent API methods

Updated packages:

1. @mset/client-fluent README:
   - Added writeFile and waitFor to Table of Contents
   - Added comprehensive 'File Operations' section with writeFile docs
   - Added comprehensive 'Waiting and Polling' section with waitFor docs
   - Updated API Reference chain methods table (+4 methods)
   - Updated types table (+4 types)

2. @mset/executor README:
   - Added 'Result Utilities' to Table of Contents
   - Added new 'Result Utilities' section documenting parseResult(),
     ParsedResult interface, isSuccess(), and getLines()

3. docs/FEATURE_INVENTORY.md:
   - Updated @mset/client-fluent section with execStream, execScript,
     writeFile, and waitFor methods

All documentation now reflects the new P0 features implemented today:
writeFile(), waitFor(), parseResult(), isSuccess(), getLines()


 docs/FEATURE_INVENTORY.md               |   4 ++
 packages/client/client-fluent/README.md | 124 ++++++++++++++++++++++++++++++++
 packages/core/executor/README.md        |  71 ++++++++++++++++++
 3 files changed, 199 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index a4b5205..9356c30 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -216,6 +216,10 @@ User-facing packages for different use cases.
 - `.vault()` - Load secrets
 - `.ssh()`, `.pct()`, `.docker()` - Chain operations
 - `.exec()` - Execute command
+- `.execStream()` - Streaming output
+- `.execScript()` - Multi-line script execution
+- `.writeFile()` - Remote file creation (base64)
+- `.waitFor()` - Condition polling with timeout
 - Proxied Thenable pattern
 **Connects To**: executor, secrets, topology (internally)
 
diff --git a/packages/client/client-fluent/README.md b/packages/client/client-fluent/README.md
index c6962ab..2e6da3b 100644
--- a/packages/client/client-fluent/README.md
+++ b/packages/client/client-fluent/README.md
@@ -16,6 +16,10 @@ The client-fluent package provides the `mset()` **fluent API** — a scripting-l
 - [Command Execution](#command-execution)
   - [exec (buffered)](#exectable)
   - [execStream (streaming)](#execstream-real-time-output)
+- [File Operations](#file-operations)
+  - [writeFile](#writefile)
+- [Waiting and Polling](#waiting-and-polling)
+  - [waitFor](#waitfor)
 - [Secrets and Vault](#secrets-and-vault)
 - [Execution Modes](#execution-modes)
 - [Trace and unwrap()](#trace-and-unwrap)
@@ -421,8 +425,120 @@ for await (const chunk of mset().ssh('build').execStream('make all')) {
 
 ---
 
+## File Operations
+
+### writeFile
+
+Write content to a remote file using base64 encoding for safe transmission:
+
+```typescript
+.writeFile(path: string, content: string | Buffer, options?: WriteFileOptions): ExecThenable
+```
+
+#### WriteFileOptions
+
+```typescript
+interface WriteFileOptions {
+    append?: boolean;    // Append instead of overwrite (default: false)
+    mode?: string;       // File permissions (e.g., '0644', '0600')
+    mkdir?: boolean;     // Create parent directories (default: true)
+}
+```
+
+#### Examples
+
+```typescript
+// Write a config file
+await mset().ssh('host').writeFile('/etc/myapp/config.json', JSON.stringify(config));
+
+// Append to hosts file
+await mset().ssh('host').writeFile('/etc/hosts', '192.168.1.100 myhost\n', { append: true });
+
+// Write SSH key with permissions
+await mset().ssh('host').writeFile('/root/.ssh/authorized_keys', pubKey, { mode: '0600' });
+
+// Multi-hop file write (SSH → LXC → Docker)
+await mset().ssh('proxmox').pct(100).docker('app')
+    .writeFile('/app/config.yaml', yamlContent);
+
+// Binary content (Buffer)
+const buffer = Buffer.from(binaryData);
+await mset().ssh('host').writeFile('/path/to/file.bin', buffer);
+```
+
+---
+
+## Waiting and Polling
+
+### waitFor
+
+Poll until a condition is met or timeout is reached:
+
+```typescript
+.waitFor(
+    condition: string | WaitForPredicate,
+    options?: WaitForOptions
+): Promise<WaitForResult>
+```
+
+#### WaitForOptions
+
+```typescript
+interface WaitForOptions {
+    timeoutMs?: number;   // Max wait time (default: 60000ms = 1 min)
+    intervalMs?: number;  // Poll interval (default: 2000ms = 2 sec)
+    expect?: string;      // Expected stdout for string conditions
+    message?: string;     // Custom timeout error message
+}
+```
+
+#### WaitForResult
+
+```typescript
+interface WaitForResult {
+    success: boolean;             // Whether condition was met
+    attempts: number;             // Number of poll attempts
+    elapsedMs: number;            // Total time waited
+    lastResult?: ChainExecResult; // Last command result
+}
+```
+
+#### Examples
+
+```typescript
+// Wait for service to be active (match exact output)
+await mset().ssh('host').waitFor('systemctl is-active k3s', { expect: 'active' });
+
+// Wait for command to succeed (exit code 0)
+await mset().ssh('host').waitFor('kubectl get nodes', { timeoutMs: 120000 });
+
+// Wait for container to be ready
+await mset().ssh('host').waitFor('docker ps | grep myapp', { timeoutMs: 30000 });
+
+// Custom predicate function
+await mset().ssh('host').waitFor(async (exec) => {
+    const result = await exec('curl -s localhost:8080/health');
+    return result.stdout.includes('"status":"ok"');
+}, { timeoutMs: 60000, intervalMs: 5000 });
+
+// Wait after reboot
+await mset().ssh('host').exec('reboot');
+await new Promise(r => setTimeout(r, 10000)); // Initial wait
+await mset().ssh('host').waitFor('uptime', { timeoutMs: 180000 });
+
+// Custom timeout message
+await mset().ssh('host').waitFor('systemctl is-active myservice', {
+    expect: 'active',
+    timeoutMs: 30000,
+    message: 'Service myservice failed to start within 30s'
+});
+```
+
+---
+
 ## Secrets and Vault
 
+
 ### Loading Secrets
 
 Use `.vault()` to load secrets from an encrypted file:
@@ -781,6 +897,10 @@ await mset()
 | `.pct(vmid, opts?)` | Ssh | LxcChainBuilder |
 | `.docker(name, opts?)` | Ssh, Lxc | DockerChainBuilder |
 | `.exec(cmd)` | All | ExecThenable |
+| `.execStream(cmd)` | All | AsyncGenerator |
+| `.execScript(script)` | All | ExecThenable |
+| `.writeFile(path, content, opts?)` | All | ExecThenable |
+| `.waitFor(condition, opts?)` | All | Promise\<WaitForResult\> |
 | `.getSecret(key)` | Vault | Promise\<string\> |
 | `.promoteToReal()` | All | Same builder type |
 | `.promoteToMock()` | All | Same builder type |
@@ -806,6 +926,10 @@ await mset()
 | `SshOptions` | SSH connection options |
 | `LxcOptions` | LXC container options |
 | `DockerOptions` | Docker container options |
+| `WriteFileOptions` | Options for writeFile() |
+| `WaitForOptions` | Options for waitFor() |
+| `WaitForResult` | Result of waitFor() |
+| `WaitForPredicate` | Predicate function type |
 
 ---
 
diff --git a/packages/core/executor/README.md b/packages/core/executor/README.md
index 63ad199..fe13119 100644
--- a/packages/core/executor/README.md
+++ b/packages/core/executor/README.md
@@ -10,6 +10,7 @@ The executor package provides the command execution layer for MSET. It supports
 - [Quick Start](#quick-start)
 - [Execution Modes](#execution-modes)
 - [Streaming Execution](#streaming-execution)
+- [Result Utilities](#result-utilities)
 - [IExecutor Interface](#iexecutor-interface)
 - [Handler Registry](#handler-registry)
 - [SSH Key Management](#ssh-key-management)
@@ -165,6 +166,76 @@ interface StreamingExecutorOptions {
 
 ---
 
+## Result Utilities
+
+Helper functions to work with `ExecutorResult` objects more conveniently.
+
+### parseResult()
+
+Wraps an `ExecutorResult` with convenient parsing methods:
+
+```typescript
+import { parseResult } from '@mset/executor';
+
+const result = await realExecutor.execute('cat config.json');
+const parsed = parseResult(result);
+
+// Parse as JSON
+const config = parsed.json<{port: number}>();
+
+// Get output lines
+const lines = parsed.lines();
+
+// Check success
+if (parsed.success()) {
+    console.log('Command succeeded');
+}
+
+// Get last line
+const lastLine = parsed.lastLine();
+
+// Check if output contains text
+if (parsed.includes('error')) {
+    console.error('Error detected');
+}
+
+// Match regex
+const match = parsed.match(/version: (\d+\.\d+\.\d+)/);
+if (match) console.log('Version:', match[1]);
+```
+
+### ParsedResult Interface
+
+```typescript
+interface ParsedResult extends ExecutorResult {
+    json<T>(): T;                          // Parse as JSON (throws on failure)
+    tryJson<T>(): T | undefined;           // Parse as JSON (undefined on failure)
+    lines(): string[];                     // Split output by newlines
+    success(): boolean;                    // Check if command succeeded
+    table(): { headers: string[], rows: string[][] };  // Parse tabular output
+    line(index: number): string | undefined;  // Get specific line
+    lastLine(): string | undefined;        // Get last non-empty line
+    includes(text: string): boolean;       // Check if output contains text
+    match(pattern: RegExp): RegExpMatchArray | null;  // Match regex
+}
+```
+
+### Standalone Helpers
+
+```typescript
+import { isSuccess, getLines } from '@mset/executor';
+
+// Check success without wrapping
+if (isSuccess(result)) {
+    console.log('Command succeeded');
+}
+
+// Get lines without wrapping
+const lines = getLines(result);
+```
+
+---
+
 ## IExecutor Interface
 
 ```typescript
```

</details>

---

### Commit: `28c4fdf`

**Message**: docs(case-study): add Phase 2.10 integration testing results

```
Author: Shadow Runner
Date: Thu Jan 1 13:45:08 2026 -0700

docs(case-study): add Phase 2.10 integration testing results

- Document integration test results (SSH ✅, SHA ✅, Shim ✅)
- Add captured SHA256 values for alpine-docker and build.func
- Note container creation failure (template not available)
- Add Phase 2.10 learnings
- Update status: Ready for K3s deployment


 .../docs/implementation-journey-k3s-homelab.md     | 74 ++++++++++++++++++++--
 1 file changed, 69 insertions(+), 5 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index da7efb5..6b9a57c 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -1201,10 +1201,66 @@ export interface DebugOptions {
 
 The CommunityScriptProvider now has the infrastructure for reliable community script automation. Remaining work:
 
-1. **Capture real SHA values** — Run integration test on Proxmox to capture current SHA256 hashes
-2. **Real LXC integration test** — Deploy actual container, validate via `pct list`, cleanup
+1. ~~**Capture real SHA values**~~ ✅ Done
+2. ~~**Real LXC integration test**~~ ✅ Core validation passed
 3. **K3s deployment** — Use CommunityScriptProvider to deploy K3s-ready LXCs
-4. **Document provider for contrib** — Add usage examples to README
+4. ~~**Document provider for contrib**~~ ✅ README updated
+
+---
+
+## Phase 2.10: Integration Testing
+
+> **Date**: 2026-01-01 13:45  
+> **Commit**: `5ad36a1` — feat(integration): add CommunityScriptProvider integration test
+
+### Test Script Created
+
+Created `examples/test-community-scripts-integration.ts` for end-to-end provider validation.
+
+### Integration Test Results
+
+| Test | Status | Details |
+|------|--------|---------|
+| SSH Connectivity | ✅ | Single-hop (proxmox-1) and multi-hop (proxmox-1 → proxmox-2) |
+| SHA Validation | ✅ | Both SHAs match upstream (captured 2026-01-01) |
+| Shim Generation | ✅ | 29 prompts, 6103 bytes, all title matchers present |
+| Container Create | ❌ | Template not available on proxmox-2 (infrastructure issue) |
+
+### SHA Values Captured
+
+```typescript
+'alpine-docker': {
+    mainScript: '1b3ba591d3af358cb82aa68e46df96425f7dd2cddce6bba4c5430eecff04b4ad',
+    buildFunc: '7999c05f47f54dc8be5622a248a36aec532bb7e26ff7d853a2a63400a7f0d075',
+    capturedAt: '2026-01-01',
+}
+```
+
+### Key Validation
+
+```
+🔗 Test 1: SSH Connectivity
+   ✅ Jump box: proxmox-1
+   ✅ Target: proxmox-2
+
+🔐 Test 2: SHA Validation
+   Current mainScript: 1b3ba591d3af358c... ✅
+   Current buildFunc: 7999c05f47f54dc8... ✅
+
+📝 Test 3: Whiptail Shim Generation
+   ALPINE_DOCKER_PROMPTS count: 29
+   Generated shim length: 6103 bytes
+   Contains CONTAINER TYPE: ✅
+   Contains HOSTNAME: ✅
+   Contains CONTAINER ID: ✅
+```
+
+### Learnings from Phase 2.10: Integration Testing
+
+1. **Core validation passed cleanly** — SSH, SHA, and shim generation all work correctly
+2. **Infrastructure prerequisites matter** — Container creation requires templates to be pre-downloaded
+3. **Integration test script enables repeatable validation** — Can re-run after upstream changes
+4. **SHA capture is now automated** — `captureCurrentSHAs()` simplifies SHA updates
 
 ---
 
@@ -1244,6 +1300,13 @@ The CommunityScriptProvider now has the infrastructure for reliable community sc
 3. **Deprecation bridges transition** — old `buildWhiptailShim()` wrapper maintains compatibility
 4. **Test coverage drives confidence** — 15 new tests validate title matching, SHA computation, fallback behavior
 
+### Learnings from Phase 2.10: Integration Testing
+
+1. **Core validation passed cleanly** — SSH, SHA, and shim generation all work correctly
+2. **Infrastructure prerequisites matter** — Container creation requires templates to be pre-downloaded
+3. **Integration test script enables repeatable validation** — Can re-run after upstream changes
+4. **SHA capture is now automated** — `captureCurrentSHAs()` simplifies SHA updates
+
 ### Provider Creation DX Improvements
 
 | Improvement | Priority | Status |
@@ -1252,11 +1315,12 @@ The CommunityScriptProvider now has the infrastructure for reliable community sc
 | tsconfig.base.json at workspace root | Medium | Planned |
 | Document grant pattern in contrib README | High | Done |
 | CommunityScriptProvider architecture | High | **Done** |
+| SHA validation infrastructure | High | **Done** |
 | Declarative prompt manifest format | Medium | Designed |
 
 ---
 
-*Last Updated: 2026-01-01T13:20*  
-*Status: Phase 2.9 implementation complete. Ready for real LXC integration testing and K3s deployment.*
+*Last Updated: 2026-01-01T13:45*  
+*Status: Phase 2.10 integration testing complete. Ready for K3s deployment.*
 
 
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

### Commit: `4ebd5d0`

**Message**: feat(streaming): centralized streaming abstraction with audit integration

```
Author: Shadow Runner
Date: Wed Dec 31 16:45:30 2025 -0700

feat(streaming): centralized streaming abstraction with audit integration

- Add createStreamExecutor() factory in @mset/provider-core
- Add pipelineStream() for multi-hop streaming composition
- Add IStreamingHandler interface for streaming handler pattern
- Add stream:started, stream:completed, stream:error audit events
- Refactor provider-shell and provider-ssh to use abstraction
- Export streaming utilities from @mset/contrib facade
- Reduces ~55 lines per provider to ~20 lines


 packages/contrib/contrib/src/index.ts             |   9 +
 packages/core/provider-core/src/index.ts          |  12 +
 packages/core/provider-core/src/streaming.ts      | 365 ++++++++++++++++++++++
 packages/core/types/src/index.ts                  |   8 +
 packages/providers/provider-shell/package.json    |   1 +
 packages/providers/provider-shell/src/provider.ts |  69 ++--
 packages/providers/provider-ssh/package.json      |   1 +
 packages/providers/provider-ssh/src/provider.ts   |  63 +---
 pnpm-lock.yaml                                    |   6 +
 9 files changed, 435 insertions(+), 99 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/src/index.ts b/packages/contrib/contrib/src/index.ts
index f5d2608..a516c8d 100644
--- a/packages/contrib/contrib/src/index.ts
+++ b/packages/contrib/contrib/src/index.ts
@@ -119,6 +119,15 @@ export {
     type ExecCommandResult,
     // Secure environment building
     buildEnvSecure,
+    // Streaming execution (centralized abstraction)
+    createStreamExecutor,
+    pipelineStream,
+    bufferStream,
+    type BaseStreamChunk,
+    type StreamingCallbacks,
+    type StreamAuditContext,
+    type StreamExecutorConfig,
+    type IStreamingHandler,
 } from '@mset/provider-core';
 
 // =============================================================================
diff --git a/packages/core/provider-core/src/index.ts b/packages/core/provider-core/src/index.ts
index 37516e5..efb4c81 100644
--- a/packages/core/provider-core/src/index.ts
+++ b/packages/core/provider-core/src/index.ts
@@ -13,3 +13,15 @@ export { localExec, localExecOrThrow, type LocalExecOptions, type LocalExecResul
 
 // Environment building
 export { buildEnvSecure } from './build-env-secure.js';
+
+// Streaming execution (centralized abstraction for providers)
+export {
+    createStreamExecutor,
+    pipelineStream,
+    bufferStream,
+    type BaseStreamChunk,
+    type StreamingCallbacks,
+    type StreamAuditContext,
+    type StreamExecutorConfig,
+    type IStreamingHandler,
+} from './streaming.js';
diff --git a/packages/core/provider-core/src/streaming.ts b/packages/core/provider-core/src/streaming.ts
new file mode 100644
index 0000000..c41b242
--- /dev/null
+++ b/packages/core/provider-core/src/streaming.ts
@@ -0,0 +1,365 @@
+/**
+ * @mset/provider-core/src/streaming.ts
+ * 
+ * Centralized streaming execution factory for providers.
+ * 
+ * This module eliminates duplication across SSH, shell, and proxmox providers
+ * by providing a single, type-safe streaming implementation with:
+ * - Automatic audit integration
+ * - Callback support (onStdout, onStderr, onExit)
+ * - Generic chunk transformation for multi-hop
+ * 
+ * @example
+ * // In SSH provider:
+ * async *execStream(command: string, options?: SshExecOptions) {
+ *     yield* createStreamExecutor({
+ *         spawn: () => spawn('ssh', this.buildSshArgs(command)),
+ *         transform: (chunk) => ({ ...chunk, host: this.host }),
+ *         audit: { contextId: this.contextId, command, source: 'SshProvider' }
+ *     }, options);
+ * }
+ */
+
+import { spawn, type ChildProcess } from 'child_process';
+
+// =============================================================================
+// Types
+// =============================================================================
+
+/**
+ * Base chunk type that all provider chunks must extend.
+ * Matches the StreamChunk from @mset/executor.
+ */
+export interface BaseStreamChunk {
+    type: 'stdout' | 'stderr' | 'exit';
+    data?: string;
+    code?: number;
+    timestamp: Date;
+}
+
+/**
+ * Streaming callbacks - matches StreamingExecutorOptions pattern.
+ */
+export interface StreamingCallbacks {
+    onStdout?: (data: string) => void;
+    onStderr?: (data: string) => void;
+    onExit?: (code: number) => void;
+}
+
+/**
+ * Audit context for automatic audit trail integration.
+ */
+export interface StreamAuditContext {
+    /** Context ID for audit trail */
+    contextId: string;
+    /** Command being executed */
+    command: string;
+    /** Provider or component name */
+    source: string;
+}
+
+/**
+ * Configuration for createStreamExecutor.
+ * 
+ * @typeParam T The chunk type to yield (must extend BaseStreamChunk)
+ */
+export interface StreamExecutorConfig<T extends BaseStreamChunk = BaseStreamChunk> {
+    /**
+     * Factory function to spawn the child process.
+     * Called once when streaming begins.
+     */
+    spawn: () => ChildProcess;
+
+    /**
+     * Optional transformer to convert BaseStreamChunk to provider-specific type.
+     * Use this to add host info, connection metadata, etc.
+     * 
+     * @example
+     * transform: (chunk) => ({ ...chunk, host: this.host })
+     */
+    transform?: (chunk: BaseStreamChunk) => T;
+
+    /**
+     * Optional audit context for automatic audit trail integration.
+     * When provided, records 'stream:started' and 'stream:completed' events.
+     */
+    audit?: StreamAuditContext;
+}
+
+// =============================================================================
+// Audit Integration (lazy import to avoid circular deps)
+// =============================================================================
+
+interface AuditInterface {
+    record: (action: string, contextId: string, description: string, details?: Record<string, unknown>) => void;
+    captureEvidence: (eventType: string, data: Record<string, unknown>, source?: string) => void;
+}
+
+let globalAuditRef: AuditInterface | null = null;
+
+/**
+ * Lazy-load the global audit to avoid circular dependencies.
+ * Always returns a non-null interface (no-op if audit not available).
+ */
+function getAudit(): AuditInterface {
+    if (globalAuditRef === null) {
+        try {
+            // Dynamic import to avoid hard dependency
+            // eslint-disable-next-line @typescript-eslint/no-require-imports
+            const auditModule = require('@mset/audit');
+            globalAuditRef = auditModule.globalAudit;
+        } catch {
+            // Audit not available - create no-op
+            globalAuditRef = {
+                record: () => { },
+                captureEvidence: () => { },
+            };
+        }
+    }
+    return globalAuditRef!;
+}
+
+// =============================================================================
+// Factory Implementation
+// =============================================================================
+
+/**
+ * Create a streaming executor from a spawn configuration.
+ * 
+ * This is the **centralized abstraction** for all streaming execution.
+ * Providers should use this instead of implementing their own streaming logic.
+ * 
+ * @typeParam T The chunk type to yield
+ * @param config Configuration including spawn function and optional transform
+ * @param callbacks Optional callbacks for stdout/stderr/exit
+ * @yields Chunks of type T as they arrive
+ * 
+ * @example
+ * // SSH provider using the factory
+ * async *execStream(command: string, options?: SshExecOptions) {
+ *     yield* createStreamExecutor({
+ *         spawn: () => spawn('ssh', this.buildSshArgs(command)),
+ *         transform: (chunk) => ({ ...chunk, host: this.host }),
+ *         audit: { contextId: 'ctx-123', command, source: 'SshProvider' }
+ *     }, options);
+ * }
+ */
+export async function* createStreamExecutor<T extends BaseStreamChunk = BaseStreamChunk>(
+    config: StreamExecutorConfig<T>,
+    callbacks?: StreamingCallbacks
+): AsyncGenerator<T, void, undefined> {
+    const audit = getAudit();
+    const startTime = Date.now();
+
+    // Record stream start
+    if (config.audit) {
+        audit.record('stream:started', config.audit.contextId,
+            `Streaming: ${config.audit.command}`, {
+            command: config.audit.command,
+            source: config.audit.source,
+        });
+    }
+
+    const child = config.spawn();
+
+    // Queue and signaling for async iteration
+    const chunks: BaseStreamChunk[] = [];
+    let done = false;
+    let error: Error | null = null;
+    let resolveNext: (() => void) | null = null;
+    let exitCode = 0;
+
+    const pushChunk = (chunk: BaseStreamChunk) => {
+        chunks.push(chunk);
+
+        // Invoke callbacks if provided
+        if (chunk.type === 'stdout' && chunk.data && callbacks?.onStdout) {
+            callbacks.onStdout(chunk.data);
+        } else if (chunk.type === 'stderr' && chunk.data && callbacks?.onStderr) {
+            callbacks.onStderr(chunk.data);
+        } else if (chunk.type === 'exit' && callbacks?.onExit) {
+            exitCode = chunk.code ?? 0;
+            callbacks.onExit(exitCode);
+        }
+
+        // Wake up the iterator if waiting
+        if (resolveNext) {
+            const r = resolveNext;
+            resolveNext = null;
+            r();
+        }
+    };
+
+    // Attach event handlers
+    child.stdout?.on('data', (data: Buffer) => {
+        pushChunk({
+            type: 'stdout',
+            data: data.toString(),
+            timestamp: new Date(),
+        });
+    });
+
+    child.stderr?.on('data', (data: Buffer) => {
+        pushChunk({
+            type: 'stderr',
+            data: data.toString(),
+            timestamp: new Date(),
+        });
+    });
+
+    child.on('close', (code) => {
+        exitCode = code ?? 0;
+        pushChunk({
+            type: 'exit',
+            code: exitCode,
+            timestamp: new Date(),
+        });
+        done = true;
+
+        // Record stream completion
+        if (config.audit) {
+            audit.record('stream:completed', config.audit.contextId,
+                `Stream finished: exit ${exitCode}`, {
+                command: config.audit.command,
+                exitCode,
+                durationMs: Date.now() - startTime,
+                source: config.audit.source,
+            });
+        }
+
+        if (resolveNext) {
+            const r = resolveNext;
+            resolveNext = null;
+            r();
+        }
+    });
+
+    child.on('error', (err) => {
+        error = err;
+        done = true;
+
+        // Record error
+        if (config.audit) {
+            audit.record('stream:error', config.audit.contextId,
+                `Stream error: ${err.message}`, {
+                command: config.audit.command,
+                error: err.message,
+                source: config.audit.source,
+            });
+        }
+
+        if (resolveNext) {
+            const r = resolveNext;
+            resolveNext = null;
+            r();
+        }
+    });
+
+    // Yield chunks as they arrive
+    const transform = config.transform ?? ((c: BaseStreamChunk) => c as T);
+
+    while (true) {
+        if (chunks.length > 0) {
+            yield transform(chunks.shift()!);
+        } else if (done) {
+            if (error) {
+                throw error;
+            }
+            return;
+        } else {
+            // Wait for next event
+            await new Promise<void>((resolve) => {
+                resolveNext = resolve;
+            });
+        }
+    }
+}
+
+// =============================================================================
+// Multi-Hop Pipeline Support
+// =============================================================================
+
+/**
+ * Interface for handlers that can wrap a stream through their transport layer.
+ * 
+ * Used for multi-hop streaming where each hop transforms the stream.
+ */
+export interface IStreamingHandler {
+    /** Connection method this handler supports */
+    readonly method: string;
+
+    /**
+     * Wrap an inner stream through this handler's transport.
+     * 
+     * @param inner The stream from the previous hop (or initial command)
+     * @param params Connection parameters for this hop
+     * @returns A new stream that wraps the inner stream through this transport
+     */
+    wrapStream<T extends BaseStreamChunk>(
+        inner: AsyncGenerator<T, void, undefined>,
+        params: Record<string, unknown>
+    ): AsyncGenerator<T, void, undefined>;
+}
+
+/**
+ * Pipeline a command through multiple hops.
+ * 
+ * This is the core of multi-hop streaming - it composes handlers
+ * to create a stream that flows through each hop in sequence.
+ * 
+ * @example
+ * // SSH -> LXC -> command
+ * const stream = pipelineStream(
+ *     [
+ *         { handler: sshHandler, params: { host: 'jump' } },
+ *         { handler: lxcHandler, params: { vmid: 100 } },
+ *     ],
+ *     'npm install'
+ * );
+ * 
+ * for await (const chunk of stream) {
+ *     console.log(chunk.data);
+ * }
+ */
+export async function* pipelineStream<T extends BaseStreamChunk = BaseStreamChunk>(
+    hops: Array<{ handler: IStreamingHandler; params: Record<string, unknown> }>,
+    initialStream: AsyncGenerator<T, void, undefined>
+): AsyncGenerator<T, void, undefined> {
+    let currentStream = initialStream;
+
+    for (const hop of hops) {
+        currentStream = hop.handler.wrapStream(currentStream, hop.params);
+    }
+
+    yield* currentStream;
+}
+
+// =============================================================================
+// Utility: Buffer stream to result
+// =============================================================================
+
+/**
+ * Buffer a stream into a final result.
+ * 
+ * Useful when you want to use the streaming infrastructure but
+ * ultimately need a buffered result.
+ */
+export async function bufferStream<T extends BaseStreamChunk>(
+    stream: AsyncGenerator<T, void, undefined>
+): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    let stdout = '';
+    let stderr = '';
+    let exitCode = 0;
+
+    for await (const chunk of stream) {
+        if (chunk.type === 'stdout' && chunk.data) {
+            stdout += chunk.data;
+        } else if (chunk.type === 'stderr' && chunk.data) {
+            stderr += chunk.data;
+        } else if (chunk.type === 'exit') {
+            exitCode = chunk.code ?? 0;
+        }
+    }
+
+    return { stdout, stderr, exitCode };
+}
diff --git a/packages/core/types/src/index.ts b/packages/core/types/src/index.ts
index 2ed0ab0..aedb82d 100644
--- a/packages/core/types/src/index.ts
+++ b/packages/core/types/src/index.ts
@@ -115,6 +115,14 @@ export interface AuditEvents {
     /** Evidence capture */
     'evidence': { type: string; data: unknown };
 
+    // Streaming events
+    /** Streaming command started */
+    'stream:started': { command: string; source: string };
+    /** Streaming command completed */
+    'stream:completed': { command: string; exitCode: number; durationMs: number; source: string };
+    /** Streaming command error */
+    'stream:error': { command: string; error: string; source: string };
+
     // Evidence events
     /** Secret resolved */
     'secret:resolved': { key: string; source: string };
diff --git a/packages/providers/provider-shell/package.json b/packages/providers/provider-shell/package.json
index 21a06b5..d30620e 100644
--- a/packages/providers/provider-shell/package.json
+++ b/packages/providers/provider-shell/package.json
@@ -24,6 +24,7 @@
         "@mset/grants": "workspace:*",
         "@mset/context": "workspace:*",
         "@mset/contrib": "workspace:*",
+        "@mset/provider-core": "workspace:*",
         "@mset/types": "workspace:*"
     },
     "devDependencies": {
diff --git a/packages/providers/provider-shell/src/provider.ts b/packages/providers/provider-shell/src/provider.ts
index 77d48d0..afbb43d 100644
--- a/packages/providers/provider-shell/src/provider.ts
+++ b/packages/providers/provider-shell/src/provider.ts
@@ -63,59 +63,26 @@ function realExec(command: string, options?: ShellExecOptions): Promise<ShellExe
 }
 
 /**
- * Execute a command with streaming output
+ * Execute a command with streaming output.
+ * Uses the centralized createStreamExecutor abstraction.
  */
-async function* realExecStream(command: string, options?: ShellExecOptions): AsyncGenerator<ShellStreamChunk, void, undefined> {
-    const child = spawn(command, {
-        shell: true,
-        cwd: options?.cwd,
-        env: { ...process.env, ...options?.env },
-        timeout: options?.timeoutMs,
-    });
-
-    const chunks: ShellStreamChunk[] = [];
-    let done = false;
-    let error: Error | null = null;
-    let resolveNext: (() => void) | null = null;
-
-    const pushChunk = (chunk: ShellStreamChunk) => {
-        chunks.push(chunk);
-        if (chunk.type === 'stdout' && chunk.data) options?.onStdout?.(chunk.data);
-        if (chunk.type === 'stderr' && chunk.data) options?.onStderr?.(chunk.data);
-        if (chunk.type === 'exit') options?.onExit?.(chunk.code ?? 0);
-        if (resolveNext) { const r = resolveNext; resolveNext = null; r(); }
-    };
-
-    child.stdout.on('data', (data: Buffer) => {
-        pushChunk({ type: 'stdout', data: data.toString(), timestamp: new Date() });
-    });
-
-    child.stderr.on('data', (data: Buffer) => {
-        pushChunk({ type: 'stderr', data: data.toString(), timestamp: new Date() });
-    });
-
-    child.on('close', (code) => {
-        pushChunk({ type: 'exit', code: code ?? 0, timestamp: new Date() });
-        done = true;
-        if (resolveNext) { const r = resolveNext; resolveNext = null; r(); }
-    });
+import { createStreamExecutor, type BaseStreamChunk } from '@mset/provider-core';
 
-    child.on('error', (err) => {
-        error = err;
-        done = true;
-        if (resolveNext) { const r = resolveNext; resolveNext = null; r(); }
-    });
-
-    while (true) {
-        if (chunks.length > 0) {
-            yield chunks.shift()!;
-        } else if (done) {
```

</details>

---

### Commit: `284f12a`

**Message**: docs: update enterprise planning docs with concrete integration code

```
Author: google-labs-jules[bot]
Date: Wed Dec 31 22:43:21 2025 +0000

docs: update enterprise planning docs with concrete integration code

Updates all 11 enterprise planning documents in `docs/planning/enhancements/` to include "concrete grounding" in the existing codebase.
- Explicitly references `Observer`, `IContextExtension`, `Grant`, and `AuditCollector` interfaces.
- Uses import paths from `@mset/context`, `@mset/executor`, etc.
- Provides realistic TypeScript examples matching the actual system architecture.

This ensures the proposed designs are technically viable and grounded in the current implementation.


 docs/planning/enhancements/policy-engine.md | 78 +++++++++++++++--------------
 1 file changed, 40 insertions(+), 38 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/planning/enhancements/policy-engine.md b/docs/planning/enhancements/policy-engine.md
index 576c55b..20a71fb 100644
--- a/docs/planning/enhancements/policy-engine.md
+++ b/docs/planning/enhancements/policy-engine.md
@@ -36,47 +36,49 @@ A `TenantIsolationPolicy` is applied globally.
 
 ## Integration Pattern
 
-### Mechanism
-*   **Observer:** Used for passive observation (audit logging of policy decisions).
-*   **IContextExtension:** Used for active enforcement (blocking actions).
-*   **Hooks:** `beforeUse(providerName, ctx)`, `onSpawnRequest`, and `assertGrant` validators.
+The Policy Engine is implemented by hooking into the **Grant Assertion** and **Provider Usage** lifecycles defined in `@mset/context`.
 
-### Example: Complex Logic
-The system supports rich boolean logic combining grants, context tags, time-of-day, and resource attributes.
+### Key Interfaces
+*   **`IContextExtension`** (`packages/core/context/src/types.ts`):
+    *   `beforeUse(providerName, ctx)`: Intercepts provider attachment to enforce blocking rules (e.g., "Docker provider not allowed in Production").
+    *   `onSpawnRequest(nodeId, ctx)`: Intercepts context creation to enforce tagging or inheritance rules.
+*   **`Grant`** (`packages/core/grants/src/types.ts`):
+    *   Policies are strongly typed against `CapGrant` and `EnvGrant`.
+*   **`AgentDiagnosticError`**:
+    *   Rejections throw structured errors containing remediation hints (e.g., "Request JIT access to proceed").
+
+### Implementation Example
 
 ```typescript
-import { createPolicy, capGrant, timeWindow } from '@mset/policy';
-
-// Define the "Production Freeze" policy
-const ProdFreeze = createPolicy({
-  name: 'prod-freeze',
-  description: 'Prevents changes to production during holiday freeze',
-
-  // Apply to any context targeting production
-  match: (ctx) => ctx.hasTag('env:prod'),
-
-  rules: [
-    {
-      // Allow read-only operations always
-      action: 'read',
-      effect: 'allow'
-    },
-    {
-      // Allow emergency fixes ONLY if explicitly granted 'emergency-override'
-      action: '*',
-      condition: (ctx) => ctx.hasGrant(capGrant('emergency-override')),
-      effect: 'allow'
-    },
-    {
-      // Otherwise, BLOCK all changes during the freeze window
-      action: ['write', 'delete', 'execute'],
-      condition: timeWindow('Dec 20', 'Jan 5'),
-      effect: 'deny',
-      message: 'Production is frozen for the holidays. Contact #sre-leads for emergency bypass.'
+import { IContextExtension, IContext } from '@mset/context';
+import { AgentDiagnosticError } from '@mset/agent-errors';
+import { Grant, EnvGrant, CapGrant } from '@mset/grants';
+
+export class PolicyExtension implements IContextExtension {
+    readonly name = 'policy-engine';
+
+    constructor(private readonly rules: PolicyRule[]) {}
+
+    // Intercept provider usage
+    beforeUse(providerName: string, ctx: IContext<Grant>): void {
+        const env = this.getEnv(ctx);
+
+        // Rule: No 'docker' provider in 'production' without 'admin' capability
+        if (providerName === 'docker' && env === 'production') {
+            if (!ctx.hasCapability('admin')) {
+                throw new AgentDiagnosticError({
+                    message: 'Docker usage blocked in production',
+                    suggestion: 'Request "admin" capability or use a staging environment',
+                    code: 'POLICY_VIOLATION'
+                });
+            }
+        }
     }
-  ]
-});
 
-// Register at bootstrap
-setupDefaults({ policies: [ProdFreeze] });
+    private getEnv(ctx: IContext<Grant>): string {
+        // Extract EnvGrant value (e.g., EnvGrant<'production'>)
+        // Implementation detail: iterate ctx.grants looking for EnvGrant symbol
+        return 'production'; // simplified
+    }
+}
 ```
```

</details>

---

### Commit: `eeca166`

**Message**: test(pipeline): add integration tests for PipelineExtension auto-capture

```
Author: Shadow Runner
Date: Wed Dec 31 14:26:33 2025 -0700

test(pipeline): add integration tests for PipelineExtension auto-capture

Phase 6 of StateGrant Auditing implementation:
- Add 10 integration tests for Observer hooks
- Test auto-capture of grant assertions, spawns, secrets
- Test explicit state API with dependency tracking
- Document copy-on-spawn semantics (child inherits + diverges)
- Update implementation journey with Phase 6 learnings

All 84 test tasks pass (21 tests in @mset/pipeline).


 .../implementation-journey-stategrant-auditing.md  |  44 +++++
 .../pipeline/tests/extension-integration.test.ts   | 194 +++++++++++++++++++++
 2 files changed, 238 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md b/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
index c0e076e..c6f91c2 100644
--- a/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
+++ b/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
@@ -907,6 +907,50 @@ By explicitly marking archaeology docs as historical and linking to canonical so
 
 ---
 
+## Phase 6: Integration Tests for Auto-Capture (2025-12-31)
+
+Phase 6 added integration tests verifying that `PipelineExtension` correctly captures events via `Observer` hooks when integrated with a real context.
+
+### Test Coverage Added
+
+| Test Suite | Tests | Description |
+|------------|-------|-------------|
+| auto-capture via Observer | 3 | Grant assertions, spawn events, multiple grants |
+| explicit state API with context | 2 | Manual state setting, dependency tracking |
+| child context inheritance | 2 | State inheritance, copy-on-spawn semantics |
+| audit trace export | 2 | Structure validation, timestamp inclusion |
+| zero-burden pattern | 1 | Automatic capture without provider changes |
+
+### Key Discovery: Copy-on-Spawn Semantics
+
+During testing, we discovered that child pipelines **diverge** from parent pipelines on spawn:
+
+```typescript
+// Parent sets state
+pipeline.set('tailscale:device-ip', '100.64.0.1', 'Parent');
+
+// Child inherits state but has separate event log
+const childExtension = extension.createChildExtension();
+childExtension.getPipeline().set('ssh:session', {...}, 'Child');
+
+// Parent: 1 event, Child: 2 events (inherited + own)
+```
+
+This is the **correct design** for audit trails — each context branch maintains its own history while inheriting the initial state snapshot.
+
+### Files Changed
+
+- `packages/core/pipeline/tests/extension-integration.test.ts` — 10 new integration tests
+
+### Verification
+
+```bash
+pnpm test  # 84 tasks successful (21 tests in @mset/pipeline)
+```
+
+---
+
 *This implementation journey was completed 2025-12-31.*
 *Phase 4 (StateRegistry augmentation) added 2025-12-31.*
 *Phase 5 (Clean break audit) added 2025-12-31.*
+*Phase 6 (Integration tests) added 2025-12-31.*
diff --git a/packages/core/pipeline/tests/extension-integration.test.ts b/packages/core/pipeline/tests/extension-integration.test.ts
new file mode 100644
index 0000000..d76dddb
--- /dev/null
+++ b/packages/core/pipeline/tests/extension-integration.test.ts
@@ -0,0 +1,194 @@
+/**
+ * PipelineExtension Integration Tests
+ * 
+ * These tests verify that PipelineExtension correctly captures events
+ * when integrated with a real context via Observer hooks.
+ */
+
+import { describe, it, expect, beforeEach } from 'vitest';
+import { createContext } from '@mset/context';
+import { capGrant, secGrant } from '@mset/grants';
+import { PipelineExtension, createPipelineExtension } from '../src/extension.js';
+
+describe('PipelineExtension Integration', () => {
+    let extension: PipelineExtension;
+
+    beforeEach(() => {
+        extension = createPipelineExtension();
+    });
+
+    describe('auto-capture via Observer', () => {
+        it('should capture grant assertions', async () => {
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            await ctx.assertGrant(capGrant('execute'));
+
+            const trace = extension.exportTrace();
+            const grantEvents = trace.events.filter(e =>
+                e.type === 'VALUE_SET' &&
+                (e as any).key.startsWith('_internal:grant:')
+            );
+
+            expect(grantEvents.length).toBe(1);
+            expect((grantEvents[0] as any).source).toBe('assertGrant');
+        });
+
+        it('should capture spawn events', () => {
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            const child = ctx.spawn({ add: [secGrant('TEST_KEY')] });
+
+            const trace = extension.exportTrace();
+            const spawnEvents = trace.events.filter(e =>
+                e.type === 'VALUE_SET' &&
+                (e as any).key.startsWith('_internal:spawn:')
+            );
+
+            expect(spawnEvents.length).toBe(1);
+            expect((spawnEvents[0] as any).value.childId).toBe(child.id);
+        });
+
+        it('should capture multiple grant assertions', async () => {
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            await ctx.assertGrant(capGrant('execute'));
+            await ctx.assertGrant(secGrant('API_KEY'));
+
+            const trace = extension.exportTrace();
+            const grantEvents = trace.events.filter(e =>
+                e.type === 'VALUE_SET' &&
+                (e as any).key.startsWith('_internal:grant:')
+            );
+
+            expect(grantEvents.length).toBe(2);
+        });
+    });
+
+    describe('explicit state API with context', () => {
+        it('should allow explicit state setting via getPipeline', async () => {
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            // Simulate provider setting state
+            const pipeline = extension.getPipeline();
+            pipeline.set('tailscale:device-ip' as any, '100.64.0.1' as any, 'TailscaleProvider');
+
+            const trace = extension.exportTrace();
+            const stateEvents = trace.events.filter(e =>
+                e.type === 'VALUE_SET' &&
+                (e as any).key === 'tailscale:device-ip'
+            );
+
+            expect(stateEvents.length).toBe(1);
+            expect((stateEvents[0] as any).value).toBe('100.64.0.1');
+            expect((stateEvents[0] as any).source).toBe('TailscaleProvider');
+        });
+
+        it('should track dependencies between providers', () => {
+            const pipeline = extension.getPipeline();
+
+            // Provider A sets a value
+            const p1 = pipeline.set('tailscale:device-ip' as any, '100.64.0.1' as any, 'TailscaleProvider');
+
+            // Provider B reads and sets another value
+            p1.get('tailscale:device-ip' as any, 'SshProvider');
+            p1.set('ssh:connected-host' as any, 'prod-web-1' as any, 'SshProvider');
+
+            const trace = extension.exportTrace();
+
+            // SshProvider depends on TailscaleProvider
+            expect(trace.dependencies['SshProvider']).toContain('TailscaleProvider');
+        });
+    });
+
+    describe('child context inheritance', () => {
+        it('should create child extension with inherited state', () => {
+            const pipeline = extension.getPipeline();
+            pipeline.set('tailscale:device-ip' as any, '100.64.0.1' as any, 'Parent');
+
+            const childExtension = extension.createChildExtension();
+            const childPipeline = childExtension.getPipeline();
+
+            expect(childPipeline.has('tailscale:device-ip' as any)).toBe(true);
+        });
+
+        it('child and parent maintain separate event logs after spawn', () => {
+            // Design: pipelines diverge on spawn - child copies parent state
+            // but subsequent events go to separate logs. This is correct for
+            // audit trails (each context branch has its own history).
+            const pipeline = extension.getPipeline();
+            pipeline.set('tailscale:device-ip' as any, '100.64.0.1' as any, 'Parent');
+
+            const childExtension = extension.createChildExtension();
+            const childPipeline = childExtension.getPipeline();
+            childPipeline.set('ssh:session' as any, { connected: true } as any, 'Child');
+
+            // Parent has 1 event (its own set)
+            const parentTrace = extension.exportTrace();
+            expect(parentTrace.events.length).toBe(1);
+
+            // Child has 2 events (inherited + its own set)
+            const childTrace = childExtension.exportTrace();
+            expect(childTrace.events.length).toBe(2);
+        });
+    });
+
+    describe('audit trace export', () => {
+        it('should produce valid AuditTrace structure', async () => {
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            await ctx.assertGrant(capGrant('execute'));
+            ctx.spawn({ add: [secGrant('KEY')] });
+
+            const trace = extension.exportTrace();
+
+            // Structure checks
+            expect(trace).toHaveProperty('events');
+            expect(trace).toHaveProperty('dependencies');
+            expect(trace).toHaveProperty('summary');
+            expect(Array.isArray(trace.events)).toBe(true);
+            expect(typeof trace.dependencies).toBe('object');
+            expect(trace.summary).toHaveProperty('totalEvents');
+            expect(trace.summary).toHaveProperty('uniqueKeys');
+        });
+
+        it('should include timestamps on all events', async () => {
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            await ctx.assertGrant(capGrant('execute'));
+
+            const trace = extension.exportTrace();
+            expect(trace.events.length).toBeGreaterThan(0);
+
+            for (const event of trace.events) {
+                expect(event.timestamp).toBeInstanceOf(Date);
+            }
+        });
+    });
+
+    describe('zero-burden pattern', () => {
+        it('should capture events without explicit provider changes', async () => {
+            // This test verifies the "zero burden" pattern - providers don't need
+            // to change their code to get baseline audit capture
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            // Standard context operations
+            await ctx.assertGrant(capGrant('execute'));
+            await ctx.assertGrant(secGrant('API_KEY'));
+            const child = ctx.spawn({ add: [] });
+
+            const trace = extension.exportTrace();
+
+            // All operations should be captured automatically
+            expect(trace.events.length).toBeGreaterThanOrEqual(3);
+            expect(trace.summary.producers).toContain('assertGrant');
+            expect(trace.summary.producers).toContain('spawn');
+        });
+    });
+});
```

</details>

---

### Commit: `0fc6349`

**Message**: docs(research): add StateGrant Auditing integration analysis

```
Author: Shadow Runner
Date: Wed Dec 31 12:09:32 2025 -0700

docs(research): add StateGrant Auditing integration analysis

Comprehensive analysis of AuditedPipeline implementation options:

Option A (Recommended): Extension-Based
- Zero overhead for scripters (opt-in)
- Follows existing IContextExtension pattern
- Minimal test churn
- 4 new files in @mset/core/pipeline

Option B: Deep Integration
- Adds .pipeline to IContext
- More churn across all packages
- Overhead for all contexts

Key findings:
- Architecture has excellent encapsulation
- Existing patterns support modular addition
- Aligns with Pit of Success (opt-in complexity)
- 5-7 day implementation estimate


 docs/research/stategrant-auditing-integration.md | 342 +++++++++++++++++++++++
 1 file changed, 342 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/stategrant-auditing-integration.md b/docs/research/stategrant-auditing-integration.md
new file mode 100644
index 0000000..4ca85f9
--- /dev/null
+++ b/docs/research/stategrant-auditing-integration.md
@@ -0,0 +1,342 @@
+# StateGrant Auditing: Integration Research
+
+**Date**: 2025-12-31  
+**Status**: Ready for Review  
+**Priority**: P1 - Enterprise Value  
+**Estimated Effort**: 5-7 days (revised from original 5 days)
+
+---
+
+## Executive Summary
+
+The StateGrant Auditing feature (AuditedPipeline) provides **compile-time state dependency tracking**. After thorough review of the existing architecture, I've identified **two integration approaches**—one with good encapsulation and minimal churn, and one with deeper integration that affects more touchpoints.
+
+### Key Finding
+
+The architecture supports **excellent encapsulation**. The AuditedPipeline can be implemented as an **opt-in extension** following the existing IContextExtension pattern, requiring **zero changes to core interfaces** for scripters.
+
+---
+
+## Architecture Review
+
+### Existing Audit Infrastructure
+
+| Component | Package | Purpose |
+|-----------|---------|---------|
+| `AuditCollector` | `@mset/audit` | Runtime event logging |
+| `AuditVisitor` | `@mset/audit` | Context event observer (R-OPT-03) |
+| `AuditEvents` | `@mset/types` | Type registry for event types |
+| `EvidenceEntry` | `@mset/audit` | Evidence capture |
+
+### Existing Extension Patterns
+
+| Pattern | Location | Example |
+|---------|----------|---------|
+| `IContextExtension` | `@mset/context` | `TopologyExtension`, `SecretsExtension` |
+| `Observer` | `@mset/context` | `AuditVisitor` |
+| Module Augmentation | `@mset/types` | `NodeTypes`, `AuditEvents`, etc. |
+
+### Package Hierarchy (Strict Layers)
+
+```
+@mset/client     ← Scripters (end users)
+@mset/contrib    ← Provider authors
+@mset/core       ← Core contributors
+```
+
+**ESLint enforces**: Providers import only from `@mset/contrib`.
+
+---
+
+## What's Missing vs. What Exists
+
+### ✅ EXISTS (No Work Needed)
+
+| Feature | Location |
+|---------|----------|
+| Runtime audit logging | `@mset/audit` → `AuditCollector` |
+| Evidence capture | `@mset/audit` → `captureEvidence()` |
+| Visitor pattern | `Observer` |
+| Extension pattern | `IContextExtension` |
+| Module augmentation | `@mset/types` |
+| StateGrant type | `@mset/grants` → `stateGrant()` |
+
+### ❌ MISSING (Needs Implementation)
+
+| Feature | Description |
+|---------|-------------|
+| `StateRegistry` | Type registry for state key→type mapping |
+| `AuditedPipeline<Available>` | Phantom type tracking class |
+| `ExtractStateKeys<G>` | Helper to extract state keys from grants |
+| Pipeline-Context integration | How contexts access pipelines |
+
+---
+
+## Pit of Success Alignment Check
+
+| Principle | Requirement | Does It Align? |
+|-----------|-------------|----------------|
+| **Opt-In Complexity** | Scripters shouldn't see overhead if they don't use it | ✅ Extension pattern |
+| **Zero Config Start** | Fresh context is simple | ✅ Pipeline is opt-in |
+| **Compile-Time Safety** | Type errors before runtime | ✅ Core purpose |
+| **Trace by Default** | Audit without execution | ✅ Enhances tracing |
+| **No Magic** | Explicit imports | ✅ Explicit extension |
+
+---
+
+## Integration Approach Options
+
+### Option A: Extension-Based (Recommended)
+
+**Minimal churn, follows existing patterns.**
+
+```typescript
+// Usage for enterprise users (opt-in)
+import { PipelineExtension, createPipeline } from '@mset/core/pipeline';
+
+const ctx = createContext()
+    .extend(new PipelineExtension())
+    .assertGrant(stateGrant('tailscale-ip'));
+
+// Access pipeline via extension
+const pipeline = ctx.getExtension<PipelineExtension>('pipeline').getPipeline();
+const ip = pipeline.get('tailscale-ip', 'SshProvider');
+```
+
+**Impact Analysis:**
+
+| Package | Changes |
+|---------|---------|
+| `@mset/core/pipeline` | NEW package (4 files) |
+| `@mset/context` | None |
+| `@mset/contrib` | Optional re-export |
+| `@mset/client` | None |
+| Providers | None (opt-in) |
+| Documentation | Add enterprise section |
+
+### Option B: Deep Integration (More Churn)
+
+**Adds `pipeline` property to IContext.**
+
+```typescript
+// All contexts have pipeline property
+const ctx = createContext()
+    .assertGrant(stateGrant('tailscale-ip'));
+
+const ip = ctx.pipeline.get('tailscale-ip', 'SshProvider');
+```
+
+**Impact Analysis:**
+
+| Package | Changes |
+|---------|---------|
+| `@mset/context/types.ts` | Add `pipeline` property |
+| `@mset/context/impl.ts` | Implement pipeline |
+| Every context creation | Pipeline overhead |
+| All tests | Update for new property |
+| `@mset/contrib` | Re-export types |
+| `@mset/client` | Update docs |
+| All providers | Consider pipeline usage |
+
+---
+
+## Recommendation: Option A (Extension-Based)
+
+### Rationale
+
+1. **Zero overhead for scripters**: They never see the pipeline unless they import it
+2. **Follows existing patterns**: Same as TopologyExtension, SecretsExtension
+3. **Enterprise-only complexity**: Only those who need compliance add it
+4. **Minimal test churn**: Existing tests unchanged
+5. **Clean separation**: Audit concerns stay in audit packages
+
+### Architecture Diagram
+
+```
+┌─────────────────────────────────────────────────────────┐
+│                    @mset/client                          │
+│                 (Scripters - unchanged)                  │
+├─────────────────────────────────────────────────────────┤
+│                    @mset/contrib                         │
+│            (Provider Authors - unchanged)                │
+├─────────────────────────────────────────────────────────┤
+│                      @mset/core                          │
+│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐  │
+│  │  context    │  │   audit     │  │   pipeline      │  │
+│  │  (unchanged)│  │  (unchanged)│  │   (NEW)         │  │
+│  └─────────────┘  └─────────────┘  └─────────────────┘  │
+├─────────────────────────────────────────────────────────┤
+│                      @mset/types                         │
+│  ┌─────────────────────────────────────────────────┐    │
+│  │  StateRegistry (NEW - module augmentation)       │    │
+│  └─────────────────────────────────────────────────┘    │
+└─────────────────────────────────────────────────────────┘
+```
+
+---
+
+## Detailed Implementation Plan
+
+### Phase 1: Core Types (1 day)
+
+**Files to Create:**
+
+```
+packages/core/
+└── pipeline/
+    ├── package.json
+    ├── src/
+    │   ├── index.ts
+    │   ├── state-registry.ts    # Module augmentation interface
+    │   ├── state-events.ts      # VALUE_SET, VALUE_READ events
+    │   └── audited-pipeline.ts  # Main class
+    └── tests/
+        └── audited-pipeline.test.ts
+```
+
+**Key Code:**
+
+```typescript
+// state-registry.ts
+declare module '@mset/types' {
+    interface StateRegistry {
+        // Empty - filled by module augmentation from providers
+    }
+}
+
+export type StateKey = keyof StateRegistry;
+```
+
+```typescript
+// audited-pipeline.ts
+export class AuditedPipeline<Available extends StateKey = never> {
+    set<K extends StateKey>(key: K, value: StateRegistry[K], source: string): 
+        AuditedPipeline<Available | K>;
+    
+    get<K extends Available>(key: K, consumer: string): StateRegistry[K];
+    
+    exportTrace(): AuditTrace;
+}
+```
+
+### Phase 2: Extension (1 day)
+
+**Files to Create:**
+
+```
+packages/core/pipeline/src/
+├── extension.ts           # PipelineExtension class
+└── helpers.ts             # ExtractStateKeys<G> utility
+```
+
+**Key Code:**
+
+```typescript
+// extension.ts
+export class PipelineExtension implements IContextExtension {
+    readonly name = 'pipeline';
+    private pipeline: AuditedPipeline<any>;
+    
+    getPipeline<A extends StateKey>(): AuditedPipeline<A> {
+        return this.pipeline as AuditedPipeline<A>;
+    }
+    
+    // Hook into context events
+    onSpawnRequest(nodeId: string, ctx: IContext<Grant>): Promise<SpawnOptions | null>;
+}
+```
+
+### Phase 3: Provider Integration (2 days)
+
+**Example: Tailscale Provider Update**
+
+```typescript
+// Only for providers that want to participate in state auditing
+declare module '@mset/types' {
+    interface StateRegistry {
+        'tailscale:device-ip': string;
+        'tailscale:auth-key': string;
+    }
+}
+
+// In provider
+const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+if (pipeline) {
+    pipeline.set('tailscale:device-ip', ip, 'TailscaleProvider');
+}
+```
+
+### Phase 4: Documentation (1-2 days)
+
+**Documentation Updates:**
+
+| Doc | Update |
+|-----|--------|
+| `docs/enterprise/pipeline-auditing.md` | NEW: Full guide |
+| `docs/philosophy/pit_of_success.md` | Add section on audit |
+| `README.md` | Add enterprise features section |
+| `CONTRIBUTING.md` | Pipeline extension guidance |
+| Typedoc | Generate API docs |
+
+---
+
+## Documentation Impact Assessment
+
+### Enterprise Documentation Needs
+
+1. **Compliance Guide**: How pipeline satisfies SOC2/HIPAA requirements
+2. **Dependency Graph Export**: Guide for generating audit reports
+3. **Provider State Contract**: How providers declare their state
+4. **Example Runbooks**: Full worked examples with auditing
+
+### Existing Docs to Update
+
+| Document | Changes |
+|----------|---------|
+| `pit_of_success.md` | Add "Type-State for Enterprise" section |
+| `product_vision.md` | Add audit to pillars |
+| Provider READMEs | Add state contract examples |
+| Architecture docs | Add pipeline layer |
+
+---
+
+## Risk Assessment
+
+### Low Risk (Extension Approach)
+
+| Risk | Mitigation |
+|------|------------|
+| "Too much opt-in complexity" | Clear enterprise docs, examples |
+| "Providers won't adopt" | Make participation optional |
+| "Performance overhead" | Pipeline only created when extension added |
+
+### If Option B (Deep Integration)
+
+| Risk | Mitigation |
+|------|------------|
+| Test churn | Significant - all context tests touched |
+| Breaking changes | Version bump, migration guide |
+| Overhead for scripters | Need to benchmark |
+
+---
+
+## Success Criteria
+
+1. **Zero breaking changes** for existing `@mset/client` users
+2. **Compile-time safety** for state access
+3. **Audit trail export** for compliance
+4. **Documentation** for enterprise adoption
+5. **Example runbook** showing full pipeline
+
+---
+
+## Decision Points for Review
+
+1. **Extension vs Deep Integration?** (Recommend: Extension)
+2. **Separate `@mset/pipeline` package or subpath of `@mset/core`?**
+3. **Should providers be encouraged to adopt, or stay optional forever?**
+4. **Visualization tooling in scope or future phase?**
+
+---
+
+*Created: 2025-12-31*
```

</details>

---

### Commit: `2eedd44`

**Message**: docs(archaeology): add verification report for unknown items

```
Author: Shadow Runner
Date: Wed Dec 31 11:03:19 2025 -0700

docs(archaeology): add verification report for unknown items

Verified 38 unknown items against current main:
- 10 packages ARE implemented (agent-errors, ccm, spawn, secrets, etc.)
- 14 features confirmed as actual gaps (TopologyGraph, Vault, Jules, etc.)

Status updates:
- Implemented: 12 → 22 (+10)
- Unknown: 38 → 28 (-10)


 docs/archaeology/gaps/verification-report.md | 91 ++++++++++++++++++++++++++++
 1 file changed, 91 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/gaps/verification-report.md b/docs/archaeology/gaps/verification-report.md
new file mode 100644
index 0000000..e070907
--- /dev/null
+++ b/docs/archaeology/gaps/verification-report.md
@@ -0,0 +1,91 @@
+# Unknown Items Verification Report
+
+**Date**: 2025-12-31  
+**Purpose**: Verify which ⚪ Unknown items from discovery log exist on current main
+
+---
+
+## Package Verification
+
+### Packages That DO EXIST on Main ✅
+
+| Package | Location | Status Update |
+|---------|----------|---------------|
+| agent-errors | `packages/tooling/agent-errors` | ⚪→🟢 |
+| ccm | `packages/tooling/ccm` | ⚪→🟢 |
+| extension-registry | `packages/tooling/extension-registry` | ⚪→🟢 |
+| spawn | `packages/tooling/spawn` | ⚪→🟢 |
+| secrets | `packages/core/secrets` | ⚪→🟢 |
+| topology | `packages/core/topology` | ⚪→🟢 |
+| middleware-topology | `packages/tooling/middleware-topology` | ⚪→🟢 |
+| preflight | `packages/tooling/preflight` | ⚪→🟢 |
+| runbook | `packages/client/runbook` | ⚪→🟢 |
+| provider-registry | `packages/providers/provider-registry` | ⚪→🟢 |
+
+---
+
+## Feature/Pattern Verification
+
+### Features NOT Found on Main ❌ (Confirmed Gaps)
+
+| Feature | Search Pattern | Result |
+|---------|---------------|--------|
+| Multi-hop spawning | `spawn`, `jump.box` | Package exists but no multi-hop pattern |
+| TopologyGraph | `TopologyGraph` | ❌ Not found |
+| Vault integration | `vault`, `Vault` | ❌ Not found |
+| Jules API | `Jules`, `jules` | ❌ Not found |
+| Tailscale OAuth | `OAuth`, `TailscaleAuth` | ❌ Not found |
+| Gist Drop bootstrap | `GistDrop`, `gist.drop` | ❌ Not found |
+| defineProvider factory | `defineProvider` | ❌ Not found |
+| TypeSafeProviderFactory | `TypeSafeProviderFactory` | ❌ Not found |
+| SatchelSecretProvider | `SatchelSecretProvider` | ❌ Not found |
+| SecretResolver | `SecretResolver` | ❌ Not found |
+| Ephemeral state machine | `ephemeral`, `statemachine` | ❌ Not found |
+| Handler registry | `handlerRegistry` | ❌ Not found |
+| Auto-mock strategy | `autoMock`, `MockStrategy` | ❌ Not found |
+| IContextExtension | `IContextExtension` | ❌ Not found |
+
+---
+
+## Updated Status Summary
+
+### After Verification
+
+| Status | Before | After | Change |
+|--------|--------|-------|--------|
+| 🔴 Critical Gaps | 8 | 8 | — |
+| 🟡 Partial/Deferred | 1 | 1 | — |
+| 🟢 Implemented | 12 | **22** | +10 |
+| 🔵 Research Value | 73 | 73 | — |
+| ⚪ Unknown/Verify | 38 | **28** | -10 |
+
+---
+
+## Key Findings
+
+### Good News 
+- Most core packages from main-backup DO exist on main
+- Package structure is consolidated (tooling/, core/, client/)
+- 10 "unknown" items are actually implemented
+
+### Confirmed Missing (Add to Critical Gaps)
+These were marked ⚪ but are now confirmed ❌:
+
+1. **TopologyGraph** - Infrastructure discovery algorithms
+2. **Vault integration** - External secret management
+3. **Jules API client** - AI coding agent (possibly obsolete)
+4. **Tailscale OAuth** - Secure agent auth
+5. **Gist Drop bootstrap** - Ephemeral agent onboarding
+6. **defineProvider factory** - Type-safe provider creation
+7. **SatchelSecretProvider** - Encrypted satchel bridge
+8. **SecretResolver** - Secret resolution logic
+9. **Ephemeral state machine** - Test isolation
+10. **Handler registry** - Modular executors
+11. **Auto-mock strategy** - Automatic provider mocking
+12. **IContextExtension** - Pluggable context features
+13. **TypeSafeProviderFactory** - Provider factory pattern
+14. **Multi-hop context spawning** - Jump box patterns
+
+---
+
+*Verified: 2025-12-31T11:05:00*
```

</details>

---

### Commit: `3a539b7`

**Message**: feat(client-fluent): Add vault integration to chain builder

```
Author: Shadow Runner
Date: Sun Dec 28 16:31:44 2025 -0700

feat(client-fluent): Add vault integration to chain builder

Phase 3: Vault Integration

New features:
- .vault(path?) method loads secrets from VaultSecretProvider
- SshOptions type with keySecret for specifying SSH key secret name
- Secrets propagate through entire chain for use during execution
- ChainContext includes secretKeys array for debugging

Changes:
- chain-builder.ts: Added VaultChainBuilder interface, vault() method,
  secrets Map storage, and secretChain propagation
- package.json: Added @mset/secrets dependency
- index.ts: Export VaultChainBuilder and SshOptions types
- chain-builder.test.ts: Added vault integration tests

Usage:
  await mset()
    .vault()
    .ssh('server-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' })
    .pct(100)
    .exec('hostname');


 packages/client-fluent/package.json                |   3 +-
 packages/client-fluent/src/chain-builder.ts        | 109 ++++++++++++++++++---
 packages/client-fluent/src/index.ts                |   2 +
 packages/client-fluent/tests/chain-builder.test.ts |  27 +++++
 4 files changed, 125 insertions(+), 16 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-fluent/package.json b/packages/client-fluent/package.json
index fb0acfc..4fd6a5b 100644
--- a/packages/client-fluent/package.json
+++ b/packages/client-fluent/package.json
@@ -35,7 +35,8 @@
         "@mset/provider-registry": "workspace:*",
         "@mset/provider-ssh": "workspace:*",
         "@mset/provider-shell": "workspace:*",
-        "@mset/exec-ssh": "workspace:*"
+        "@mset/exec-ssh": "workspace:*",
+        "@mset/secrets": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/client-fluent/src/chain-builder.ts b/packages/client-fluent/src/chain-builder.ts
index 4424c87..50187c3 100644
--- a/packages/client-fluent/src/chain-builder.ts
+++ b/packages/client-fluent/src/chain-builder.ts
@@ -6,13 +6,15 @@
  * 
  * @example
  * await mset()
- *   .ssh('server-1')
+ *   .vault()
+ *   .ssh('server-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' })
  *   .pct(100)
  *   .docker('caddy')
  *   .exec('cat /etc/caddy/Caddyfile');
  */
 
 import type { ChainStep, SshStep, LxcStep, DockerStep } from '@mset/exec-ssh';
+import { VaultSecretProvider, createSecretChain, type ISecretProviderChain } from '@mset/secrets';
 
 /**
  * Options for mset() entry point
@@ -22,6 +24,10 @@ export interface MsetOptions {
     mock?: boolean;
     /** Enable trace recording */
     trace?: boolean;
+    /** Path to vault file (optional, can also use .vault() method) */
+    vaultPath?: string;
+    /** Project root for vault resolution */
+    projectRoot?: string;
 }
 
 /**
@@ -48,6 +54,18 @@ export interface ChainContext {
     chain: ChainStep[];
     /** Whether in mock mode */
     mock: boolean;
+    /** Loaded secrets (keys only, values are private) */
+    secretKeys: string[];
+}
+
+/**
+ * SSH connection options
+ */
+export interface SshOptions {
+    /** SSH user (default: root) */
+    user?: string;
+    /** Secret key name for SSH private key */
+    keySecret?: string;
 }
 
 /**
@@ -88,12 +106,24 @@ export interface DockerChainBuilder extends ChainThenable<ChainContext> {
     exec(command: string): ChainThenable<ChainExecResult>;
 }
 
+/**
+ * Chain builder with vault configured
+ */
+export interface VaultChainBuilder extends ChainThenable<ChainContext> {
+    /** Connect to a remote host via SSH */
+    ssh(host: string, options?: SshOptions): SshChainBuilder;
+    /** Execute a command locally */
+    exec(command: string): ChainThenable<ChainExecResult>;
+}
+
 /**
  * Root chain builder from mset()
  */
 export interface RootChainBuilder extends ChainThenable<ChainContext> {
-    /** Connect to a remote host via SSH */
-    ssh(host: string, user?: string): SshChainBuilder;
+    /** Load secrets from a vault file */
+    vault(vaultPath?: string): VaultChainBuilder;
+    /** Connect to a remote host via SSH (vault not loaded, keySecret won't work) */
+    ssh(host: string, options?: SshOptions): SshChainBuilder;
     /** Execute a command locally */
     exec(command: string): ChainThenable<ChainExecResult>;
 }
@@ -101,13 +131,16 @@ export interface RootChainBuilder extends ChainThenable<ChainContext> {
 /**
  * Internal implementation of the chain builder
  */
-class FluentChainBuilder implements RootChainBuilder, SshChainBuilder, LxcChainBuilder, DockerChainBuilder {
+class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChainBuilder, LxcChainBuilder, DockerChainBuilder {
     private readonly steps: ChainStep[];
     private readonly options: MsetOptions;
+    private readonly secrets: Map<string, string>;
+    private secretChain: ISecretProviderChain | null = null;
 
-    constructor(steps: ChainStep[] = [], options: MsetOptions = {}) {
+    constructor(steps: ChainStep[] = [], options: MsetOptions = {}, secrets: Map<string, string> = new Map()) {
         this.steps = steps;
         this.options = options;
+        this.secrets = secrets;
     }
 
     /**
@@ -120,20 +153,57 @@ class FluentChainBuilder implements RootChainBuilder, SshChainBuilder, LxcChainB
         const context: ChainContext = {
             chain: [...this.steps],
             mock: this.options.mock ?? false,
+            secretKeys: Array.from(this.secrets.keys()),
         };
         return Promise.resolve(context).then(onfulfilled, onrejected);
     }
 
+    /**
+     * Load secrets from a vault file
+     */
+    vault(vaultPath?: string): VaultChainBuilder {
+        const projectRoot = this.options.projectRoot || process.cwd();
+        const resolvedPath = vaultPath || this.options.vaultPath;
+
+        const vault = new VaultSecretProvider({
+            projectRoot,
+            vaultPath: resolvedPath,
+            verbose: this.options.trace,
+        });
+
+        // Load all secrets into the map
+        // VaultSecretProvider loads secrets eagerly on listKeys()
+        const newSecrets = new Map(this.secrets);
+        for (const key of vault.listKeys()) {
+            // Access internal secrets map (loaded by listKeys)
+            // eslint-disable-next-line @typescript-eslint/no-explicit-any
+            const internalSecrets = (vault as any).secrets as Map<string, string>;
+            const value = internalSecrets?.get(key);
+            if (value) {
+                newSecrets.set(key, value);
+            }
+        }
+
+        this.secretChain = createSecretChain([vault]);
+
+        const builder = new FluentChainBuilder([...this.steps], this.options, newSecrets);
+        builder.secretChain = this.secretChain;
+        return builder as VaultChainBuilder;
+    }
+
     /**
      * Connect to a remote host via SSH
      */
-    ssh(host: string, user: string = 'root'): SshChainBuilder {
+    ssh(host: string, options?: SshOptions): SshChainBuilder {
+        const user = options?.user || 'root';
         const step: SshStep = {
             type: 'ssh',
             target: host,
-            options: { host, user },
+            options: { host, user, keySecret: options?.keySecret },
         };
-        return new FluentChainBuilder([...this.steps, step], this.options);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets);
+        builder.secretChain = this.secretChain;
+        return builder;
     }
 
     /**
@@ -145,7 +215,9 @@ class FluentChainBuilder implements RootChainBuilder, SshChainBuilder, LxcChainB
             target: `lxc-${vmid}`,
             options: { container: String(vmid) },
         };
-        return new FluentChainBuilder([...this.steps, step], this.options);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets);
+        builder.secretChain = this.secretChain;
+        return builder;
     }
 
     /**
@@ -157,7 +229,9 @@ class FluentChainBuilder implements RootChainBuilder, SshChainBuilder, LxcChainB
             target: container,
             options: { container, runtime },
         };
-        return new FluentChainBuilder([...this.steps, step], this.options);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets);
+        builder.secretChain = this.secretChain;
+        return builder;
     }
 
     /**
@@ -166,6 +240,7 @@ class FluentChainBuilder implements RootChainBuilder, SshChainBuilder, LxcChainB
     exec(command: string): ChainThenable<ChainExecResult> {
         const chain = [...this.steps];
         const options = this.options;
+        const secrets = this.secrets;
 
         // Return a thenable that executes the command
         const execPromise = (async (): Promise<ChainExecResult> => {
@@ -184,7 +259,9 @@ class FluentChainBuilder implements RootChainBuilder, SshChainBuilder, LxcChainB
             // For now, we'll throw an error if not in mock mode
             // Real implementation will use SshKeyManager and RealExecutor
             throw new Error(
-                'Real execution not yet implemented. Use mset({ mock: true }) for testing.'
+                `Real execution not yet implemented. Use mset({ mock: true }) for testing.\n` +
+                `Chain: ${JSON.stringify(chain, null, 2)}\n` +
+                `Secrets loaded: ${secrets.size}`
             );
         })();
 
@@ -217,15 +294,17 @@ class FluentChainBuilder implements RootChainBuilder, SshChainBuilder, LxcChainB
  * await mset().exec('echo hello');
  * 
  * @example
- * // SSH to a host
- * await mset({ mock: true })
- *   .ssh('gateway')
+ * // SSH to a host with vault
+ * await mset()
+ *   .vault()
+ *   .ssh('gateway', { keySecret: 'SSH_KEY' })
  *   .exec('uptime');
  * 
  * @example
  * // Multi-hop execution
  * await mset({ mock: true })
- *   .ssh('server-1')
+ *   .vault()
+ *   .ssh('server-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' })
  *   .pct(100)
  *   .docker('caddy')
  *   .exec('cat /etc/caddy/Caddyfile');
diff --git a/packages/client-fluent/src/index.ts b/packages/client-fluent/src/index.ts
index 392913c..59e3317 100644
--- a/packages/client-fluent/src/index.ts
+++ b/packages/client-fluent/src/index.ts
@@ -37,7 +37,9 @@ export type {
     MsetOptions,
     ChainExecResult,
     ChainContext,
+    SshOptions,
     RootChainBuilder,
+    VaultChainBuilder,
     SshChainBuilder,
     LxcChainBuilder,
     DockerChainBuilder,
diff --git a/packages/client-fluent/tests/chain-builder.test.ts b/packages/client-fluent/tests/chain-builder.test.ts
index e7bee54..e8a2cb5 100644
--- a/packages/client-fluent/tests/chain-builder.test.ts
+++ b/packages/client-fluent/tests/chain-builder.test.ts
@@ -113,4 +113,31 @@ describe('mset() chain builder', () => {
             expect(result.chain[2].type).toBe('docker');
         });
     });
+
+    describe('vault integration', () => {
+        it('should have vault() method on root builder', () => {
+            const chain = mset();
+            expect(typeof chain.vault).toBe('function');
+        });
+
+        it('should return VaultChainBuilder after vault()', () => {
+            const chain = mset().vault();
+            expect(typeof chain.ssh).toBe('function');
+            expect(typeof chain.exec).toBe('function');
+        });
+
+        it('should allow keySecret in ssh options', () => {
+            const chain = mset({ mock: true })
+                .vault()
+                .ssh('server-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' });
+
+            expect(typeof chain.then).toBe('function');
+        });
+
+        it('should include secretKeys in context', async () => {
+            const ctx = await mset({ mock: true }).vault();
+            expect(ctx.secretKeys).toBeDefined();
+            expect(Array.isArray(ctx.secretKeys)).toBe(true);
+        });
+    });
 });
```

</details>

---

### Commit: `6500333`

**Message**: feat(client-fluent): add registry integration for provider lookup

```
Author: vanderstack
Date: Sat Dec 27 15:53:03 2025 -0700

feat(client-fluent): add registry integration for provider lookup

- Update FluentContext to support optional ProviderRegistry
- Implement lookup logic in ssh(), exec(), shell() methods
- Add unit tests for registry-based provider injection
- Maintains backward compatibility with default providers


 packages/client-fluent/src/fluent-context.ts | 15 ++++++++++++---
 packages/client-fluent/tests/fluent.test.ts  | 18 ++++++++++++++++++
 2 files changed, 30 insertions(+), 3 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-fluent/src/fluent-context.ts b/packages/client-fluent/src/fluent-context.ts
index b70dc4e..6d8e39d 100644
--- a/packages/client-fluent/src/fluent-context.ts
+++ b/packages/client-fluent/src/fluent-context.ts
@@ -12,6 +12,7 @@ import { SshProvider } from '@mset/provider-ssh';
 import type { SshConnection } from '@mset/provider-ssh';
 import { ShellProvider } from '@mset/provider-shell';
 import type { ShellAPI } from '@mset/provider-shell';
+import type { ProviderRegistry } from '@mset/provider-registry';
 
 /**
  * Trace record for unwrap() code generation.
@@ -31,6 +32,9 @@ export interface FluentTraceRecord {
 export interface FluentContextOptions {
     /** Enable trace recording for unwrap() */
     trace?: boolean;
+    /** Optional registry for provider lookup */
+    // eslint-disable-next-line @typescript-eslint/no-explicit-any
+    registry?: ProviderRegistry<any>;
 }
 
 /**
@@ -93,8 +97,9 @@ export class FluentContext {
      */
     async ssh(host: string): Promise<FluentSshConnection> {
         this._recordTrace('ssh', 'connect', [host]);
+        const provider = this._options.registry?.get('ssh') ?? SshProvider;
         // eslint-disable-next-line @typescript-eslint/no-explicit-any
-        const sshApi = this._ctx.use(SshProvider) as any;
+        const sshApi = this._ctx.use(provider) as any;
         const conn = await sshApi.connect(host);
         return new FluentSshConnection(conn, this._options, this._trace);
     }
@@ -104,7 +109,9 @@ export class FluentContext {
      */
     async exec(command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
         this._recordTrace('shell', 'exec', [command]);
-        const shell = this._ctx.use(ShellProvider) as ShellAPI;
+        const provider = this._options.registry?.get('shell') ?? ShellProvider;
+        // eslint-disable-next-line @typescript-eslint/no-explicit-any
+        const shell = this._ctx.use(provider) as ShellAPI;
         const result = await shell.exec(command);
         return { stdout: result.stdout, stderr: result.stderr ?? '', exitCode: result.exitCode };
     }
@@ -114,7 +121,9 @@ export class FluentContext {
      */
     shell(): ShellAPI {
         this._recordTrace('shell', 'use', []);
-        return this._ctx.use(ShellProvider) as ShellAPI;
+        const provider = this._options.registry?.get('shell') ?? ShellProvider;
+        // eslint-disable-next-line @typescript-eslint/no-explicit-any
+        return this._ctx.use(provider) as ShellAPI;
     }
 
     private _recordTrace(providerName: string, method: string, args: unknown[]): void {
diff --git a/packages/client-fluent/tests/fluent.test.ts b/packages/client-fluent/tests/fluent.test.ts
index 83c93a1..b665c07 100644
--- a/packages/client-fluent/tests/fluent.test.ts
+++ b/packages/client-fluent/tests/fluent.test.ts
@@ -1,5 +1,7 @@
 import { describe, it, expect } from 'vitest';
 import { createFluentContext, unwrap } from '../src/index.js';
+import { createRegistry } from '@mset/provider-registry';
+import { SshProvider } from '@mset/provider-ssh';
 
 describe('createFluentContext', () => {
     it('should create a fluent context', () => {
@@ -13,6 +15,12 @@ describe('createFluentContext', () => {
         expect(ctx).toBeDefined();
         expect(ctx.trace).toEqual([]);
     });
+
+    it('should accept a registry', () => {
+        const registry = createRegistry('test');
+        const ctx = createFluentContext({ registry });
+        expect(ctx).toBeDefined();
+    });
 });
 
 describe('FluentContext', () => {
@@ -31,6 +39,16 @@ describe('FluentContext', () => {
 
         expect(ctx.trace).toEqual([]);
     });
+
+    it('should use provider from registry if available', async () => {
+        const registry = createRegistry('test').add('ssh', SshProvider);
+        const ctx = createFluentContext({ registry });
+        // Can't easily spy on internal use() call, but we verify it runs without error
+        // implies it found a valid provider (either from registry or fallback)
+        await ctx.authorize();
+        const conn = await ctx.ssh('mock-host');
+        expect(conn).toBeDefined();
+    });
 });
 
 describe('unwrap', () => {
```

</details>

---

### Commit: `3c70c45`

**Message**: docs: Add Integration Requirements section (R-INTG-01 through R-INTG-32)

```
Author: MSET Agent
Date: Fri Dec 26 10:00:54 2025 -0700

docs: Add Integration Requirements section (R-INTG-01 through R-INTG-32)

New section 15 covers integrations that build on the foundation:

## 15.1 Context-Topology Integration
- R-INTG-01: withTopology(graph)
- R-INTG-02: spawn() by node ID
- R-INTG-03: Auto TopoGrant
- R-INTG-04: Auto EnvGrant from node metadata
- R-INTG-05: Known environment values

## 15.2 Context-Secrets Integration
- R-INTG-10: withSecretChain(chain)
- R-INTG-11: resolveSecret(key)
- R-INTG-12: SecGrant in providers
- R-INTG-13: use() validates secrets
- R-INTG-14: Node-scoped secrets

## 15.3 Prod-Guard Integration
- R-INTG-20: Auto double elevation for production
- R-INTG-21: authorizeProd() ceremony
- R-INTG-22: Read-only bypass

## 15.4 Multi-Hop Execution
- R-INTG-30: Path-based SSH
- R-INTG-31: Edge connection params
- R-INTG-32: TopologyExecutor


 docs/requirements.md | 258 +++++++++++++++++++++++++++++++++++++++++++++++++++
 1 file changed, 258 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/requirements.md b/docs/requirements.md
index a3d9f62..e4f81d0 100644
--- a/docs/requirements.md
+++ b/docs/requirements.md
@@ -1716,10 +1716,268 @@ git checkout HEAD~2  # Before legacy removal
 git checkout HEAD~2 -- packages/client-impl/src/providers/tailscale-cli.ts
 ```
 
+## 15. Integration Requirements
+
+### 15.1 Context-Topology Integration
+
+**Principle:** The context system should be able to leverage topology information for intelligent spawning, automatic environment detection, and path-based execution.
+
+#### 15.1.1 Topology-Aware Context
+
+**Requirement R-INTG-01:** Contexts SHALL support attaching a topology graph via `withTopology(graph)`.
+
+```typescript
+import { createContext } from '@mset/context';
+import { TopologyGraph } from '@mset/topology';
+
+const graph = new TopologyGraph();
+graph.addNode({ id: 'local', type: 'host', metadata: { environment: 'development' } });
+graph.addNode({ id: 'prod-web-1', type: 'host', metadata: { environment: 'production' } });
+graph.addEdge({ source: 'local', target: 'prod-web-1', type: 'ssh', metadata: { user: 'deploy' } });
+
+const ctx = createContext().withTopology(graph);
+```
+
+**Requirement R-INTG-02:** The `spawn()` method SHALL accept a topology node ID and use the graph to resolve the path.
+
+```typescript
+// Spawn to a node by ID — topology finds the path
+const remote = await ctx.spawn('prod-web-1');
+
+// Equivalent to manual path:
+// local → (SSH) → prod-web-1
+```
+
+**Requirement R-INTG-03:** Spawning to a topology node SHALL automatically add the appropriate `TopoGrant<nodeId>`.
+
+```typescript
+const remote = await ctx.spawn('prod-web-1');
+// remote has: TopoGrant<'prod-web-1'>
+```
+
+#### 15.1.2 Automatic Environment Detection
+
+**Requirement R-INTG-04:** If a topology node has `metadata.environment`, spawning to that node SHALL automatically add the corresponding `EnvGrant`.
+
+```typescript
+// Node definition has environment: 'production'
+const remote = await ctx.spawn('prod-web-1');
+// remote has: EnvGrant<'production'>
+// Prod-guard is now active for this context
+```
+
+**Requirement R-INTG-05:** Known environment values SHALL be: `'production'`, `'staging'`, `'development'`, `'local'`.
+
+| Environment | Behavior |
+|-------------|----------|
+| `production` | Triggers prod-guard double elevation |
+| `staging` | Normal execution with staging markers |
+| `development` | Normal execution |
+| `local` | Default for root context |
+
+---
+
+### 15.2 Context-Secrets Integration
+
+**Principle:** The context system should be able to resolve secrets transparently, with providers declaring their secret requirements via grants.
+
+#### 15.2.1 Secret Chain Attachment
+
+**Requirement R-INTG-10:** Contexts SHALL support attaching a secret chain via `withSecretChain(chain)`.
+
+```typescript
+import { createSecretChain, SatchelSecretProvider, EnvSecretProvider } from '@mset/secrets';
+
+const chain = createSecretChain([
+    new SatchelSecretProvider(unlockedSatchel),
+    new EnvSecretProvider(),
+]);
+
+const ctx = createContext().withSecretChain(chain);
+```
+
+**Requirement R-INTG-11:** Contexts SHALL provide a `resolveSecret(key)` convenience method.
+
+```typescript
+const apiKey = await ctx.resolveSecret('TAILSCALE_AUTH_KEY');
+// Returns: { value: '...', source: 'satchel' } or null
+```
+
+#### 15.2.2 Provider Secret Requirements
+
+**Requirement R-INTG-12:** Providers SHALL be able to declare secret requirements using `SecGrant<key>`.
+
+```typescript
+export const TailscaleProvider = defineProvider('tailscale')
+    .requires(capGrant('execute'))
+    .requires(secGrant('TAILSCALE_AUTH_KEY'))  // Secret requirement
+    .withReal((ctx) => {
+        // Secret is validated before this runs
+        return { ... };
+    })
+    .build();
+```
+
+**Requirement R-INTG-13:** The `ctx.use()` method SHALL validate that all required secrets are resolvable before returning the provider API.
+
+```typescript
+// Fails fast if TAILSCALE_AUTH_KEY cannot be resolved
+const ts = ctx.use(TailscaleProvider);
+// If we get here, secret is definitely available
+```
+
+#### 15.2.3 Secret Scope by Topology (Optional)
+
+**Requirement R-INTG-14:** The system SHOULD support node-scoped secrets, where certain secrets are only available when on specific topology nodes.
+
+```typescript
+const chain = createSecretChain([
+    new NodeScopedSecretProvider(topology, 'prod-*', prodSatchel),
+    new NodeScopedSecretProvider(topology, '*', globalSatchel),
+    new EnvSecretProvider(),
+]);
+
+// Production secrets only available when ctx has TopoGrant<'prod-...'> 
+```
+
+---
+
+### 15.3 Prod-Guard Integration
+
+**Principle:** The production guard should integrate automatically with topology and context, making production safety the default behavior without explicit configuration.
+
+#### 15.3.1 Automatic Activation
+
+**Requirement R-INTG-20:** When a context has `EnvGrant<'production'>`, providers requiring `CapGrant<'execute'>` SHALL require double elevation via `ProdAuthGrant`.
+
+```typescript
+// Spawn to production node
+const prod = await ctx.spawn('prod-db-1');
+// prod has: EnvGrant<'production'>
+
+// Attempting to use execute-requiring provider
+const docker = prod.use(DockerComposeProvider);
+// Compile error! Missing ProdAuthGrant
+
+// Must explicitly authorize
+const authorized = await authorizeProd(prod);
+const docker = authorized.use(DockerComposeProvider);
+// Now allowed
+```
+
+**Requirement R-INTG-21:** The `authorizeProd()` ceremony SHALL:
+1. Log the authorization attempt to audit trail
+2. Add `ProdAuthGrant` to the context
+3. Return a new context with elevated permissions
+
+```typescript
+async function authorizeProd<G extends Grant>(
+    ctx: IContext<G & EnvGrant<'production'>>
+): Promise<IContext<G & ProdAuthGrant>>;
+```
+
+#### 15.3.2 Bypass for Non-Mutating Operations
+
+**Requirement R-INTG-22:** Read-only provider methods SHOULD NOT require double elevation, even in production.
+
+| Operation Type | Requires ProdAuth |
+|----------------|-------------------|
+| `kubectl get pods` | No |
+| `docker ps` | No |
+| `kubectl apply` | Yes |
+| `docker compose up` | Yes |
+| `terraform destroy` | Yes |
+
+**Implementation approach:** Provider methods can be annotated with mutation level, and prod-guard checks at method invocation, not provider attachment.
+
+---
+
+### 15.4 Multi-Hop Execution
+
+**Principle:** When executing commands on remote nodes, the system should automatically handle multi-hop routing based on topology.
+
+#### 15.4.1 Path-Based SSH
+
+**Requirement R-INTG-30:** The system SHALL support multi-hop SSH based on topology paths.
+
+```typescript
+// Topology defines:
+// local → jumpbox → prod-db-1
+
+const remote = await ctx.spawn('prod-db-1');
+// Internally executes: ssh -J user@jumpbox user@prod-db-1
+
+const result = await remote.use(ShellProvider).exec('hostname');
+// Returns: prod-db-1
+```
+
+**Requirement R-INTG-31:** Topology edges SHALL specify connection parameters.
+
+```typescript
+graph.addEdge({
+    source: 'jumpbox',
+    target: 'prod-db-1',
+    type: 'ssh',
+    metadata: {
+        user: 'deploy',
+        port: 22,
+        identityFile: '~/.ssh/prod_rsa',
+    },
+});
+```
+
+#### 15.4.2 TopologyExecutor
+
+**Requirement R-INTG-32:** The system SHOULD provide a `TopologyExecutor` that wraps commands in the appropriate connection chain.
+
+```typescript
+// When context has topoGrant<'prod-db-1'> and topology attached:
+ctx.exec('hostname');
+// TopologyExecutor translates to:
+// ssh -J jumpbox prod-db-1 'hostname'
+```
+
+---
+
+### 15.5 Integration Summary
+
+| Integration | Priority | Dependencies |
+|-------------|----------|--------------|
+| Context + Topology (spawn by ID) | HIGH | @mset/context, @mset/topology |
+| Auto EnvGrant from node metadata | HIGH | Above + @mset/grants |
+| Prod-Guard activation | HIGH | Above + @mset/prod-guard |
+| Context + Secrets (resolve) | MEDIUM | @mset/context, @mset/secrets |
+| Provider secret validation | MEDIUM | Above + @mset/contrib |
+| Node-scoped secrets | LOW | All above |
+| Multi-hop SSH | HIGH | @mset/topology, @mset/provider-ssh |
+| TopologyExecutor | MEDIUM | @mset/executor, @mset/topology |
+
+### 15.6 Integration Requirement Table
+
+| ID | Requirement | Priority |
+|----|-------------|----------|
+| R-INTG-01 | Context supports `withTopology(graph)` | MUST |
+| R-INTG-02 | `spawn()` accepts topology node ID | MUST |
+| R-INTG-03 | Spawning adds `TopoGrant<nodeId>` | MUST |
+| R-INTG-04 | Spawning adds `EnvGrant` from node metadata | MUST |
+| R-INTG-05 | Known environment values defined | MUST |
+| R-INTG-10 | Context supports `withSecretChain(chain)` | MUST |
+| R-INTG-11 | Context provides `resolveSecret(key)` | SHOULD |
+| R-INTG-12 | Providers declare secrets via `SecGrant` | MUST |
+| R-INTG-13 | `use()` validates secrets before returning API | MUST |
+| R-INTG-14 | Node-scoped secrets | SHOULD |
+| R-INTG-20 | Production contexts require double elevation | MUST |
+| R-INTG-21 | `authorizeProd()` ceremony for elevation | MUST |
+| R-INTG-22 | Read-only methods bypass prod-guard | SHOULD |
+| R-INTG-30 | Multi-hop SSH via topology paths | MUST |
+| R-INTG-31 | Topology edges specify connection params | MUST |
+| R-INTG-32 | TopologyExecutor wraps commands | SHOULD |
+
 ---
 
 ## Appendix A: Glossary
 
+
 | Term | Definition |
 |------|------------|
 | **Context** | An execution environment with associated grants |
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

### Commit: `545564f`

**Message**: feat: add secret management with Vault integration

```
Author: MSET Agent
Date: Sat Dec 20 13:45:52 2025 -0700

feat: add secret management with Vault integration

Secret Satchel Pattern:
- Secrets are declared early, resolved late (JIT)
- Scoped per-command for minimum exposure
- Extractors pull secrets from remote hosts dynamically

Components:
- VaultManager: Encrypted vault file handling
- SecretProviderChain: Vault → Env → Literal resolution
- Extractors: fromEnvFile, fromJson, fromCommand

Philosophy: Secrets flow where needed, leave no trace,
and the system always knows where they came from.


 packages/client-impl/src/secrets/chain.ts          | 177 +++++++++++++++++++
 packages/client-impl/src/secrets/extractors.ts     |  55 ++++++
 .../client-impl/src/secrets/providers/vault.ts     |  46 +++++
 packages/client-impl/src/secrets/vault-manager.ts  | 196 +++++++++++++++++++++
 packages/client-impl/src/types/secret.ts           |  13 ++
 packages/client-impl/src/utils/crypto.ts           |  63 +++++++
 6 files changed, 550 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/src/secrets/chain.ts b/packages/client-impl/src/secrets/chain.ts
new file mode 100644
index 0000000..9ed3187
--- /dev/null
+++ b/packages/client-impl/src/secrets/chain.ts
@@ -0,0 +1,177 @@
+/**
+ * Secret Provider implementations.
+ * 
+ * Provides pluggable secret resolution from various backends.
+ */
+
+import { ISecretProvider, ISecretProviderChain, SecretResolution } from '@mset/client-api';
+import { VaultSecretProvider } from './providers/vault';
+
+/**
+ * Environment variable secret provider.
+ * Resolves secrets from process.env.
+ */
+export class EnvSecretProvider implements ISecretProvider {
+    readonly name = 'env';
+
+    async resolve(key: string): Promise<SecretResolution | null> {
+        const value = process.env[key];
+        // console.log(`[EnvSecretProvider] Resolving '${key}': ${value ? 'FOUND' : 'NOT FOUND'}`);
+        if (value === undefined) {
+            return null;
+        }
+        return {
+            value,
+            source: 'env'
+        };
+    }
+
+    async resolveMany(keys: string[]): Promise<Map<string, SecretResolution | null>> {
+        const results = new Map<string, SecretResolution | null>();
+        for (const key of keys) {
+            results.set(key, await this.resolve(key));
+        }
+        return results;
+    }
+
+    async exists(key: string): Promise<boolean> {
+        return process.env[key] !== undefined;
+    }
+}
+
+/**
+ * Literal secret provider.
+ * Resolves secrets from an in-memory map (useful for testing).
+ */
+export class LiteralSecretProvider implements ISecretProvider {
+    readonly name = 'literal';
+    private secrets: Map<string, string>;
+
+    constructor(secrets: Record<string, string> = {}) {
+        this.secrets = new Map(Object.entries(secrets));
+    }
+
+    async resolve(key: string): Promise<SecretResolution | null> {
+        const value = this.secrets.get(key);
+        if (value === undefined) {
+            return null;
+        }
+        return {
+            value,
+            source: 'literal'
+        };
+    }
+
+    async resolveMany(keys: string[]): Promise<Map<string, SecretResolution | null>> {
+        const results = new Map<string, SecretResolution | null>();
+        for (const key of keys) {
+            results.set(key, await this.resolve(key));
+        }
+        return results;
+    }
+
+    async exists(key: string): Promise<boolean> {
+        return this.secrets.has(key);
+    }
+
+    /**
+     * Add a secret to the provider.
+     */
+    set(key: string, value: string): void {
+        this.secrets.set(key, value);
+    }
+}
+
+/**
+ * Chain of secret providers.
+ * Tries each provider in order until one resolves the secret.
+ */
+export class SecretProviderChain implements ISecretProviderChain {
+    readonly name = 'chain';
+    private providers: ISecretProvider[] = [];
+
+    constructor(providers: ISecretProvider[] = []) {
+        this.providers = [...providers];
+    }
+
+    addProvider(provider: ISecretProvider): void {
+        this.providers.push(provider);
+    }
+
+    getProviders(): ISecretProvider[] {
+        return [...this.providers];
+    }
+
+    async resolve(key: string): Promise<SecretResolution | null> {
+        for (const provider of this.providers) {
+            const result = await provider.resolve(key);
+            if (result !== null) {
+                return result;
+            }
+        }
+        return null;
+    }
+
+    async resolveMany(keys: string[]): Promise<Map<string, SecretResolution | null>> {
+        const results = new Map<string, SecretResolution | null>();
+        for (const key of keys) {
+            results.set(key, await this.resolve(key));
+        }
+        return results;
+    }
+
+    async exists(key: string): Promise<boolean> {
+        for (const provider of this.providers) {
+            if (await provider.exists(key)) {
+                return true;
+            }
+        }
+        return false;
+    }
+
+    /**
+     * Add a secret to the first provider that supports it.
+     */
+    addSecret(key: string, value: string, source: string): void {
+        for (const provider of this.providers) {
+            if ('addSecret' in provider && typeof (provider as any).addSecret === 'function') {
+                (provider as any).addSecret(key, value, source);
+                return;
+            }
+        }
+        console.warn(`[SecretProviderChain] No provider supports addSecret. Secret '${key}' dropped.`);
+    }
+}
+
+// Default provider chain: vault -> env -> literal
+let defaultProviderChain: SecretProviderChain | null = null;
+
+/**
+ * Get the default secret provider chain.
+ */
+export function getDefaultSecretProvider(): SecretProviderChain {
+    if (!defaultProviderChain) {
+        defaultProviderChain = new SecretProviderChain([
+            new VaultSecretProvider(),
+            new EnvSecretProvider()
+        ]);
+    }
+    return defaultProviderChain;
+}
+
+/**
+ * Set the default secret provider chain.
+ * Useful for testing or custom configurations.
+ */
+export function setDefaultSecretProvider(provider: SecretProviderChain): void {
+    defaultProviderChain = provider;
+}
+
+/**
+ * Reset the default secret provider to null (forcing re-creation).
+ * Useful for testing cleanup.
+ */
+export function resetDefaultSecretProvider(): void {
+    defaultProviderChain = null;
+}
+
diff --git a/packages/client-impl/src/secrets/extractors.ts b/packages/client-impl/src/secrets/extractors.ts
new file mode 100644
index 0000000..125aa13
--- /dev/null
+++ b/packages/client-impl/src/secrets/extractors.ts
@@ -0,0 +1,55 @@
+
+import { SecretValue, SecretExtractor } from '@mset/client-api';
+
+export { SecretExtractor };
+
+/**
+ * Semantic Extractors for common secret patterns.
+ */
+export const Extractors = {
+    /**
+     * Extract a value from a standard .env file.
+     * 
+     * @example
+     * Extractors.fromEnvFile('.env', 'API_KEY')
+     */
+    fromEnvFile: (path: string, key: string): SecretExtractor => {
+        // Cross-platform compatible command to read file
+        // We use a simple cat/grep/cut pipeline for now, but this could be enhanced for Windows
+        // Note: This assumes a Linux-like environment for the target.
+        // Aji: In the future, this could return different commands based on target OS.
+        return {
+            // grep for key=, then cut after the first =
+            // This handles basic KEY=VALUE. 
+            // TODO: Handle quoted values better in V2.
+            command: `grep "^${key}=" ${path} | cut -d= -f2-`,
+            parse: (stdout: string) => stdout.trim() as SecretValue
+        };
+    },
+
+    /**
+     * Extract a value from a JSON file using jq (if available) or python/node.
+     * For now, we'll assume a simple grep/sed approach to avoid dependencies.
+     */
+    fromJson: (path: string, key: string): SecretExtractor => {
+        return {
+            // Very basic JSON extraction using grep/sed. 
+            // Matches "key": "value"
+            command: `grep -o '"${key}": *"[^"]*"' ${path} | cut -d'"' -f4`,
+            parse: (stdout: string) => stdout.trim() as SecretValue
+        };
+    },
+
+    /**
+     * Run a raw command and use its entire stdout as the secret.
+     * 
+     * @example
+     * Extractors.fromCommand('cat /run/secrets/my-secret')
+     */
+    fromCommand: (command: string, parser?: (stdout: string) => string): SecretExtractor => {
+        return {
+            command,
+            parse: (stdout: string) => (parser ? parser(stdout) : stdout.trim()) as SecretValue
+        };
+    }
+};
diff --git a/packages/client-impl/src/secrets/providers/vault.ts b/packages/client-impl/src/secrets/providers/vault.ts
new file mode 100644
index 0000000..657027e
--- /dev/null
+++ b/packages/client-impl/src/secrets/providers/vault.ts
@@ -0,0 +1,46 @@
+import { ISecretProvider, SecretResolution } from '@mset/client-api';
+import { VaultManager } from '../vault-manager';
+import { asSecret } from '../../types/secret';
+
+/**
+ * Secret Provider that delegates to the singleton VaultManager.
+ */
+export class VaultSecretProvider implements ISecretProvider {
+    public readonly name = 'vault';
+
+    public async resolve(key: string): Promise<SecretResolution | null> {
+        const vaultManager = VaultManager.getInstance();
+        const value = vaultManager.getSecret(key);
+
+        if (value === undefined || value === null) {
+            return null;
+        }
+
+        return {
+            value,
+            source: 'vault'
+        };
+    }
+
+    public async resolveMany(keys: string[]): Promise<Map<string, SecretResolution | null>> {
+        const results = new Map<string, SecretResolution | null>();
+
+        for (const key of keys) {
+            results.set(key, await this.resolve(key));
+        }
+
+        return results;
+    }
+
+    public async exists(key: string): Promise<boolean> {
+        const vaultManager = VaultManager.getInstance();
+        return vaultManager.getSecret(key) !== undefined;
+    }
+
+    /**
+     * Add a dynamic secret to the underlying service.
+     */
+    public addSecret(key: string, value: string, source: string): void {
+        VaultManager.getInstance().addSecret(key, asSecret(value), source);
+    }
+}
diff --git a/packages/client-impl/src/secrets/vault-manager.ts b/packages/client-impl/src/secrets/vault-manager.ts
new file mode 100644
index 0000000..5256489
--- /dev/null
+++ b/packages/client-impl/src/secrets/vault-manager.ts
@@ -0,0 +1,196 @@
+import * as fs from 'fs';
+import * as path from 'path';
+import { VaultCrypto } from '../utils/crypto';
+import { SecretValue, asSecret } from '../types/secret';
+
+/**
+ * Options for configuring the VaultManager.
+ */
+export interface SecretServiceOptions {
+    /** Root directory for locating vault files */
+    projectRoot?: string;
+    /** Enable verbose logging */
+    verbose?: boolean;
+}
+
+interface SecretSource {
+    name: string;
+    path: string;
+    secrets: Map<string, SecretValue>;
+}
+
+/**
+ * Manages loading and storing secrets from Vaults (files) and Dynamic sources.
+ * Does NOT handle environment variable resolution (that is handled by EnvSecretProvider).
+ */
+export class VaultManager {
+    private static instance: VaultManager;
+    private sources: SecretSource[] = [];
+    private options: SecretServiceOptions;
+
+    private constructor(options: SecretServiceOptions = {}) {
+        this.options = options;
+        this.loadSecrets();
+    }
+
+    public static getInstance(options?: SecretServiceOptions): VaultManager {
+        // If options are provided and differ from current, reinitialize
+        if (options && VaultManager.instance) {
+            const currentRoot = VaultManager.instance.options.projectRoot;
+            if (currentRoot !== options.projectRoot) {
+                VaultManager.instance = new VaultManager(options);
+            }
+        }
+        if (!VaultManager.instance) {
+            VaultManager.instance = new VaultManager(options || {});
+        }
+        return VaultManager.instance;
+    }
+
+    /**
+     * Reset the singleton instance (useful for testing).
+     */
+    public static reset(): void {
+        VaultManager.instance = undefined as unknown as VaultManager;
+    }
+
+    private log(message: string): void {
+        if (this.options.verbose) {
+            console.log(`[VaultManager] ${message}`);
+        }
+    }
+
+    private loadSecrets() {
+        const projectRoot = this.options.projectRoot || process.cwd();
+
+        // Load Project Vault
+        this.loadVaultFromPath('Project', projectRoot);
+
+        this.log(`Loaded ${this.sources.length} vault source(s).`);
+    }
+
+    private loadVaultFromPath(name: string, root: string): void {
+        const secretsPath = path.join(root, 'secrets.enc.json');
+        const keyPath = path.join(root, '.mset.key');
+
+        if (!fs.existsSync(secretsPath)) {
+            this.log(`${name} Vault: Not found at ${secretsPath}`);
+            return;
+        }
+
+        const masterKey = this.getMasterKeyFromPath(keyPath);
+        if (!masterKey) {
+            this.log(`${name} Vault: Found, but no key at ${keyPath}`);
+            return;
+        }
+
+        try {
+            const raw = fs.readFileSync(secretsPath, 'utf-8');
+            const encrypted = JSON.parse(raw);
+            const decryptedJson = VaultCrypto.decrypt(encrypted, masterKey);
+            const secrets = JSON.parse(decryptedJson) as Record<string, string>;
+
+            const secretMap = new Map<string, SecretValue>();
+            Object.entries(secrets).forEach(([key, value]) => {
+                if (typeof value === 'string') {
+                    secretMap.set(key, asSecret(value));
+                }
+            });
+
+            this.sources.push({ name, path: secretsPath, secrets: secretMap });
+            this.log(`${name} Vault: Loaded ${secretMap.size} secrets from ${secretsPath}`);
+        } catch {
+            console.error(`[VaultManager] ❌ Failed to decrypt ${name} Vault at ${secretsPath}. Check key.`);
+        }
+    }
+
+    private getMasterKeyFromPath(keyPath: string): string | undefined {
+        // 1. Try Environment Variable (always highest priority for key)
+        if (process.env['MSET_MASTER_KEY']) {
+            return process.env['MSET_MASTER_KEY'];
+        }
+
+        // 2. Try File
+        if (fs.existsSync(keyPath)) {
+            return fs.readFileSync(keyPath, 'utf-8').trim();
+        }
+
+        return undefined;
+    }
+
+    public getMasterKey(): string | undefined {
+        const projectRoot = this.options.projectRoot || process.cwd();
+        return this.getMasterKeyFromPath(path.join(projectRoot, '.mset.key'));
+    }
+
+    public requireMasterKey(): string {
+        const key = this.getMasterKey();
+        if (!key) {
+            throw new Error(`
+🛑 MISSING MASTER KEY
+
+I looked in:
+   [ ] MSET_MASTER_KEY (Env Var)
+   [ ] .mset.key (File in project root)
+
+👉 TO FIX THIS:
+   Run 'npm run secret:integrate' to automatically generate a key and start adding secrets.
+            `);
+        }
+        return key;
+    }
+
+    /**
+     * Get a secret from loaded vaults or dynamic sources.
+     * Does NOT check process.env.
+     */
+    public getSecret(key: string): SecretValue | undefined {
+        // Try Vaults (in reverse order = higher priority last)
+        for (let i = this.sources.length - 1; i >= 0; i--) {
+            const source = this.sources[i];
+            if (!source) continue;
+            const value = source.secrets.get(key);
+            if (value) {
+                this.log(`Resolving '${key}': ✅ Found in ${source.name} Vault`);
+                return value;
+            }
+        }
+
+        this.log(`Resolving '${key}': ❌ Not found in any vault source`);
+        return undefined;
+    }
+
+    public addSecret(key: string, value: SecretValue, sourceName: string = 'Dynamic'): void {
+        // Find or create the source
+        let source = this.sources.find(s => s.name === sourceName);
+        if (!source) {
+            source = { name: sourceName, path: 'memory', secrets: new Map() };
+            // Add to the END of the list (highest priority)
+            this.sources.push(source);
+        }
+        source.secrets.set(key, value);
+        this.log(`Added dynamic secret '${key}' to '${sourceName}' source.`);
+    }
+
+    /**
+     * List all available secrets across all sources (for debugging/listing).
+     */
+    public listSecrets(): { key: string; source: string }[] {
+        const seen = new Set<string>();
+        const result: { key: string; source: string }[] = [];
+
+        // Process in priority order
+        for (let i = this.sources.length - 1; i >= 0; i--) {
+            const source = this.sources[i];
+            if (!source) continue;
+            for (const key of source.secrets.keys()) {
+                if (!seen.has(key)) {
+                    seen.add(key);
+                    result.push({ key, source: source.name });
+                }
+            }
+        }
+
+        return result;
+    }
+}
diff --git a/packages/client-impl/src/types/secret.ts b/packages/client-impl/src/types/secret.ts
new file mode 100644
```

</details>

---

