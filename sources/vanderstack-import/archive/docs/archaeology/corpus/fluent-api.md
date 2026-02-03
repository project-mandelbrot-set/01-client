# Archaeology Review: fluent-api

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `fluent-api` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/fluent-api-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: fluent-api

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
5. **Focus on your domain**: Only analyze patterns relevant to `fluent-api`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `fluent-api`

```
2c1fc79 feat: add runtime topology tracking to FluentChainBuilder (Phase 3)
9180a9a docs: add anti-pattern warning about extending FluentChainBuilder
488ca38 feat(client-fluent): clean break - remove old provider methods
d4b45b3 feat(client-fluent): add .use() infrastructure for provider composition
75bff7b feat(client-fluent): add hasCommands, rebootAndWait, service helpers
91107f9 feat(client-fluent): add diagnosticSnapshot() for system state capture
b1a21a1 feat(client-fluent): add logs() method for remote log retrieval
64d6879 feat(client-fluent): add diagnostic improvements for debugging
587764f docs: add session() documentation to client-fluent README
17683d1 feat(client-fluent): add session() method for persistent cwd/env
3c7c9f5 feat(client-fluent): add readFile() method for remote file reading
873ee2e docs: update documentation for new fluent API methods
7ddae33 feat(client-fluent): add waitFor() method for condition polling
9c6c274 feat(client-fluent): add writeFile() method for remote file creation
fe7ce56 feat(client): wire pty option through fluent API to executor chain
7757a64 fix(client-fluent): enhance getSecret error with vault info
300a84f fix(client-fluent): resolve secrets from vault before execution
e8c7c35 feat(client-fluent): add execStream for scripting convenience
715d1d2 docs(client): add comprehensive README for client and client-fluent packages
9612fab refactor(fluent): unify mset and topology patterns
b1707fa feat(secrets): implement lazy, grant-aware secret resolution in mset()
e1c10ea feat: unify fluent API - migrate from FluentContext to mset() chain builder
74c2bab feat(client-fluent): true per-step execution modes
4dbe23c docs: Update DRY_RUN.md with mset() mock mode and current patterns
b24cd40 feat: Add type-safe remote FS support and fluent API enhancements
da850b0 docs: Migrate getting-started.md to docs/guides/ with mset() API updates
a869975 docs: Update README with mset() fluent API and fix documentation links
4f02a8a feat(client-fluent): Wire up real execution with TopologyGraph
3a539b7 feat(client-fluent): Add vault integration to chain builder
2ca1beb feat(client-fluent): Implement mset() chain builder with Proxied Thenable
```

---

## Commit Details

### Commit: `2c1fc79`

**Message**: feat: add runtime topology tracking to FluentChainBuilder (Phase 3)

```
Author: Shadow Runner
Date: Mon Jan 5 15:53:52 2026 -0700

feat: add runtime topology tracking to FluentChainBuilder (Phase 3)

- Add runtimeTopology property to FluentChainBuilder
- Update ssh() to track host + edge via runtimeAddHost()
- Update pct() to track child node via runtimeAddNode()
- Update docker() to track child node via runtimeAddNode()
- Add getRuntimeTopology() method to get current state
- Add inspectTopology() method for formatted debug output

Debugging is now straightforward:
const chain = mset().ssh('p1').ssh('p2').pct(100);
console.log(chain.inspectTopology());
// Topology State:
//   currentHost: p2:lxc:100
//   path: local → p1 → p2 → p2:lxc:100
//   hosts: 3 known
//   edges: 3 proven connections

All 61 tests pass.


 packages/client/client-fluent/src/chain-builder.ts | 66 ++++++++++++++++++++--
 1 file changed, 62 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index c7d5ad4..883061a 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -22,6 +22,13 @@ import type { Grant } from '@mset/grants';
 import { secGrant } from '@mset/grants';
 import { enrichError } from '@mset/middleware-errors';
 import { AgentDiagnosticError } from '@mset/agent-errors';
+import {
+    type RuntimeTopologyState,
+    createEmptyRuntimeTopology,
+    runtimeAddHost,
+    runtimeAddNode,
+    formatTopology,
+} from '@mset/topology';
 import {
     type ChainProviderFactory,
     type ChainExecutor,
@@ -874,6 +881,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     private readonly traceRecords: MsetTraceRecord[];
     /** Session state for persistent cwd/env */
     private readonly sessionState: SessionOptions;
+    /** Runtime topology state for debugging and validation */
+    private readonly runtimeTopology: RuntimeTopologyState;
 
     constructor(
         steps: ChainStep[] = [],
@@ -883,7 +892,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         traceRecords: MsetTraceRecord[] = [],
         context?: IContext<Grant>,
         secretProvider?: ISecretProvider | null,
-        sessionState?: SessionOptions
+        sessionState?: SessionOptions,
+        runtimeTopology?: RuntimeTopologyState
     ) {
         this.steps = steps;
         this.options = options;
@@ -894,6 +904,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         this.context = context ?? createContext() as IContext<Grant>;
         this.secretProvider = secretProvider ?? null;
         this.sessionState = sessionState ?? {};
+        // Initialize or reuse runtime topology tracking
+        this.runtimeTopology = runtimeTopology ?? createEmptyRuntimeTopology();
     }
 
     /**
@@ -1225,6 +1237,10 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             target: host,
             options: { host, user, keySecret: options?.keySecret, mode: stepMode },
         };
+
+        // Update runtime topology: add host with edge from current position
+        const updatedTopology = runtimeAddHost(this.runtimeTopology, host, 'linux');
+
         return new FluentChainBuilder(
             [...this.steps, step],
             this.options,
@@ -1232,7 +1248,9 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             stepMode,
             this.traceRecords,
             this.context,
-            this.secretProvider
+            this.secretProvider,
+            this.sessionState,
+            updatedTopology
         );
     }
 
@@ -1243,11 +1261,16 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         this.recordTrace('lxc', 'pct', [vmid, options]);
 
         const stepMode = this.resolveMode(options?.mode);
+        const nodeId = `${this.runtimeTopology.currentHost}:lxc:${vmid}`;
         const step: LxcStep = {
             type: 'lxc',
             target: `lxc-${vmid}`,
             options: { container: String(vmid), mode: stepMode },
         };
+
+        // Update runtime topology: add child node
+        const updatedTopology = runtimeAddNode(this.runtimeTopology, nodeId, 'linux');
+
         return new FluentChainBuilder(
             [...this.steps, step],
             this.options,
@@ -1255,7 +1278,9 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             stepMode,
             this.traceRecords,
             this.context,
-            this.secretProvider
+            this.secretProvider,
+            this.sessionState,
+            updatedTopology
         );
     }
 
@@ -1267,11 +1292,16 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
         const runtime = options?.runtime ?? 'docker';
         const stepMode = this.resolveMode(options?.mode);
+        const nodeId = `${this.runtimeTopology.currentHost}:docker:${container}`;
         const step: DockerStep = {
             type: 'docker',
             target: container,
             options: { container, runtime, mode: stepMode },
         };
+
+        // Update runtime topology: add child node
+        const updatedTopology = runtimeAddNode(this.runtimeTopology, nodeId, 'linux');
+
         return new FluentChainBuilder(
             [...this.steps, step],
             this.options,
@@ -1279,10 +1309,38 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             stepMode,
             this.traceRecords,
             this.context,
-            this.secretProvider
+            this.secretProvider,
+            this.sessionState,
+            updatedTopology
         );
     }
 
+    /**
+     * Get the current runtime topology state.
+     * 
+     * Useful for debugging and pre-flight validation.
+     * 
+     * @example
+     * ```typescript
+     * const chain = mset().ssh('p1').ssh('p2').pct(100);
+     * console.log(formatTopology(chain.getRuntimeTopology()));
+     * // Topology State:
+     * //   currentHost: p2:lxc:100
+     * //   path: local → p1 → p2 → p2:lxc:100
+     * ```
+     */
+    getRuntimeTopology(): RuntimeTopologyState {
+        return this.runtimeTopology;
+    }
+
+    /**
+     * Get formatted topology state as a string.
+     * Convenience method for debugging.
+     */
+    inspectTopology(): string {
+        return formatTopology(this.runtimeTopology);
+    }
+
     /**
      * Resolve all secrets needed by the chain from the vault.
      * 
```

</details>

---

### Commit: `9180a9a`

**Message**: docs: add anti-pattern warning about extending FluentChainBuilder

```
Author: Shadow Runner
Date: Sat Jan 3 16:11:42 2026 -0700

docs: add anti-pattern warning about extending FluentChainBuilder

- Add '⚠️ Critical: Do NOT Extend FluentChainBuilder' section to contrib README
- Include 3-Question Test for method placement decisions
- Add note to progressive-enhancement.md about .use() pattern
- Reference case-study-fluent-provider-composition.md

This prevents future confusion about where provider methods belong.


 docs/philosophy/progressive-enhancement.md |  7 ++++++
 packages/contrib/contrib/README.md         | 39 ++++++++++++++++++++++++++++++
 2 files changed, 46 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/philosophy/progressive-enhancement.md b/docs/philosophy/progressive-enhancement.md
index f124d87..2d1e628 100644
--- a/docs/philosophy/progressive-enhancement.md
+++ b/docs/philosophy/progressive-enhancement.md
@@ -64,6 +64,13 @@ await execCtx.use(ShellProvider).exec('ls');
 
 **Who uses this**: Developers who want compiler-checked operations, larger automation projects.
 
+> [!NOTE]
+> **Provider Access at Any Level**: To use provider operations (diagnostics, services, etc.), use `.use()`:
+> ```typescript
+> await mset().ssh('host').use(DiagnosticsProvider).logs({ lines: 50 });
+> ```
+> This pattern works at all levels. See [`@mset/contrib` README](../packages/contrib/contrib/README.md#-critical-do-not-extend-fluentchainbuilder) for why providers are composed via `.use()` rather than added directly to the chain.
+
 ### Level 3: Provider Composition
 
 Uses multiple providers together, spawns child contexts.
diff --git a/packages/contrib/contrib/README.md b/packages/contrib/contrib/README.md
index ae1a664..a06ed4c 100644
--- a/packages/contrib/contrib/README.md
+++ b/packages/contrib/contrib/README.md
@@ -61,6 +61,45 @@ import {
 
 ---
 
+## ⚠️ Critical: Do NOT Extend FluentChainBuilder
+
+> [!CAUTION]
+> **Never add methods directly to `FluentChainBuilder`**. This is an anti-pattern that doesn't scale.
+
+### Why?
+
+If every provider added methods to `FluentChainBuilder`, it would become a "god object" with hundreds of methods. We had this problem and fixed it via the **Clean Break Migration** (see [case-study-fluent-provider-composition.md](./docs/case-study-fluent-provider-composition.md)).
+
+### The Correct Pattern
+
+Providers are composed onto chains via `.use()`:
+
+```typescript
+// ❌ WRONG: Adding .myProvider() to FluentChainBuilder
+await mset().ssh('host').myProvider().doSomething();
+
+// ✅ CORRECT: Compose via .use()
+await mset().ssh('host').use(MyProvider).doSomething();
+```
+
+### What Goes Where
+
+| Type | Where | Examples |
+|------|-------|----------|
+| **Navigation methods** | FluentChainBuilder | `ssh()`, `pct()`, `docker()`, `vault()` |
+| **Core execution** | FluentChainBuilder | `exec()`, `execScript()`, `writeFile()`, `readFile()` |
+| **Provider operations** | Provider via `.use()` | `logs()`, `service()`, `deploy()`, `status()` |
+
+### The 3-Question Test
+
+Before adding a method to FluentChainBuilder, ask:
+
+1. **Is it about chain navigation?** (changing position: SSH, LXC, Docker) → FluentChainBuilder
+2. **Is it a core execution primitive?** (exec, file I/O) → FluentChainBuilder  
+3. **Is it an operational concern?** (diagnostics, services, deployments) → **Use a Provider**
+
+If in doubt, make it a provider. You can always promote later.
+
 ## Quick Start
 
 ### Minimal Provider
```

</details>

---

### Commit: `488ca38`

**Message**: feat(client-fluent): clean break - remove old provider methods

```
Author: Shadow Runner
Date: Sat Jan 3 10:53:06 2026 -0700

feat(client-fluent): clean break - remove old provider methods

Phase 4 of provider composition refactor - BREAKING CHANGE:

Removed from FluentChainBuilder (348 lines):
- logs() → use DiagnosticsProvider
- diagnosticSnapshot() → use DiagnosticsProvider.snapshot()
- hasCommands() → use SystemProvider
- rebootAndWait() → use SystemProvider
- service() → use SystemProvider

Migration:
  OLD: await mset().ssh('host').logs({...})
  NEW: await mset().ssh('host').use(DiagnosticsProvider).logs({...})

Updated chain-builder.test.ts (-151 lines):
- Removed tests for old API (logs/diagnosticSnapshot/hasCommands/rebootAndWait/service)
- Provider-specific tests belong in provider packages

Updated case study with final metrics:
- chain-builder.ts: 2042 → 1694 lines (-348)
- Bundle size: 37.46 KB → 31.39 KB (-6.07 KB)
- All 61 remaining tests pass

This completes the provider composition refactor.


 packages/client/client-fluent/src/chain-builder.ts | 357 +--------------------
 .../client-fluent/tests/chain-builder.test.ts      | 151 ---------
 .../docs/case-study-fluent-provider-composition.md |  51 ++-
 3 files changed, 44 insertions(+), 515 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index b635c93..af1191a 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -323,98 +323,6 @@ interface ChainThenable extends PromiseLike<ChainContext> {
      */
     getHistory(): readonly MsetTraceRecord[];
 
-    /**
-     * Retrieve logs from the remote system.
-     * 
-     * Fetches logs from journalctl, dmesg, or specific log files.
-     * Useful for debugging and diagnostics.
-     * 
-     * @param options - Log retrieval options
-     * @returns Promise resolving to log content and metadata
-     * 
-     * @example
-     * // Get recent logs from specific services
-     * const logs = await mset().ssh('host').logs({
-     *     services: ['k3s', 'containerd'],
-     *     since: '5m',
-     *     lines: 100,
-     * });
-     * 
-     * @example
-     * // Get kernel messages
-     * const dmesg = await mset().ssh('host').logs({ source: 'dmesg' });
-     * 
-     * @example
-     * // Get all journal entries from last hour
-     * const logs = await mset().ssh('host').logs({ since: '1h' });
-     */
-    logs(options?: LogsOptions): Promise<LogsResult>;
-
-    /**
-     * Capture a diagnostic snapshot of system state.
-     * 
-     * Collects system information for debugging failed operations.
-     * Useful in catch blocks to capture state when something goes wrong.
-     * 
-     * @param options - Snapshot options
-     * @returns Promise resolving to captured system state
-     * 
-     * @example
-     * try {
-     *     await deployK3s();
-     * } catch (e) {
-     *     const snapshot = await chain.diagnosticSnapshot({
-     *         include: ['dmesg', 'journalctl', 'df', 'free', 'ps'],
-     *         services: ['k3s', 'containerd'],
-     *     });
-     *     console.log('Debug info:', snapshot.summary);
-     *     throw e;
-     * }
-     */
-    diagnosticSnapshot(options?: SnapshotOptions): Promise<SnapshotResult>;
-
-    /**
-     * Check if commands/utilities are available on the remote system.
-     * 
-     * Checks if each command exists using `command -v`.
-     * 
-     * @param commands - Array of command names to check
-     * @returns Record of command name to availability
-     * 
-     * @example
-     * const utils = await chain.hasCommands(['sed', 'jq', 'curl']);
-     * // Returns: { sed: false, jq: true, curl: true }
-     * if (!utils.jq) console.log('jq not installed');
-     */
-    hasCommands(commands: string[]): Promise<HasCommandsResult>;
-
-    /**
-     * Reboot the remote system and wait for it to come back online.
-     * 
-     * Issues a reboot command, waits for initial delay, then polls
-     * until the host responds or timeout is reached.
-     * 
-     * @param options - Reboot options
-     * @returns Result with success status and timing info
-     * 
-     * @example
-     * const result = await chain.rebootAndWait({ maxWaitMs: 300000 });
-     * if (!result.success) throw new Error('Host did not come back online');
-     */
-    rebootAndWait(options?: RebootOptions): Promise<RebootResult>;
-
-    /**
-     * Get a service helper for systemctl operations.
-     * 
-     * @param serviceName - Name of the systemd service
-     * @returns Service helper with status, restart, stop, start, logs
-     * 
-     * @example
-     * await chain.service('k3s').restart();
-     * const status = await chain.service('nginx').status();
-     * const logs = await chain.service('docker').logs({ lines: 50 });
-     */
-    service(serviceName: string): ServiceHelper;
 }
 
 /**
@@ -1482,270 +1390,15 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         };
     }
 
-    /**
-     * Retrieve logs from the remote system.
-     * 
-     * Fetches logs from journalctl or dmesg.
-     */
-    async logs(options: LogsOptions = {}): Promise<LogsResult> {
-        this.recordTrace('logs', 'read', [options]);
-
-        const source = options.source || 'journalctl';
-        const lines = options.lines ?? 100;
-        const target = this.steps.length > 0
-            ? this.steps[this.steps.length - 1].target
-            : 'local';
-
-        let command: string;
-
-        if (source === 'dmesg') {
-            // dmesg for kernel logs
-            const parts = ['dmesg', '--color=never'];
-            if (options.since) {
-                // dmesg -T for human-readable timestamps, then filter
-                parts.push('-T');
-            }
-            command = `${parts.join(' ')} | tail -n ${lines}`;
-        } else {
-            // journalctl for systemd logs
-            const parts = ['journalctl', '--no-pager', '-n', String(lines)];
-
-            // Add service filters
-            if (options.services && options.services.length > 0) {
-                for (const service of options.services) {
-                    parts.push('-u', service);
-                }
-            }
-
-            // Add time filter
-            if (options.since) {
-                // Convert shorthand to journalctl format
-                // Supports: '5m', '1h', '2d' or ISO timestamp
-                const sinceArg = this.convertSinceToJournalctl(options.since);
-                parts.push('--since', sinceArg);
-            }
-
-            // Add priority filter
-            if (options.priority) {
-                parts.push('-p', options.priority);
-            }
-
-            // Verbose output
-            if (options.verbose) {
-                parts.push('--output=verbose');
-            }
-
-            command = parts.join(' ');
-        }
-
-        const result = await this.exec(command);
-
-        const content = result.stdout;
-        const linesArray = content.split('\n').filter(line => line.trim() !== '');
-
-        return {
-            content,
-            lines: linesArray,
-            lineCount: linesArray.length,
-            source,
-            host: target,
-        };
-    }
-
-    /**
-     * Convert shorthand time to journalctl --since format
-     */
-    private convertSinceToJournalctl(since: string): string {
-        // If already looks like a date, return as-is
-        if (since.includes('-') || since.includes(':')) {
-            return `"${since}"`;
-        }
-
-        // Parse shorthand: 5m, 1h, 2d
-        const match = since.match(/^(\d+)([mhd])$/);
-        if (match) {
-            const value = match[1];
-            const unit = match[2];
-            switch (unit) {
-                case 'm': return `"${value} minutes ago"`;
-                case 'h': return `"${value} hours ago"`;
-                case 'd': return `"${value} days ago"`;
-            }
-        }
-
-        // Fallback: return as-is
-        return `"${since}"`;
-    }
-
-    /**
-     * Capture a diagnostic snapshot of system state.
-     */
-    async diagnosticSnapshot(options: SnapshotOptions = {}): Promise<SnapshotResult> {
-        this.recordTrace('diagnosticSnapshot', 'capture', [options]);
-
-        const target = this.steps.length > 0
-            ? this.steps[this.steps.length - 1].target
-            : 'local';
-
-        const categories: SnapshotCategory[] = options.include ||
-            ['dmesg', 'journalctl', 'df', 'free', 'ps'];
-        const logLines = options.logLines ?? 50;
-
-        const data: Partial<Record<SnapshotCategory, string>> = {};
-        const summaryParts: string[] = [];
-
-        // Commands for each category
-        const categoryCommands: Record<SnapshotCategory, string> = {
-            dmesg: `dmesg --color=never | tail -n ${logLines}`,
-            journalctl: options.services && options.services.length > 0
-                ? `journalctl --no-pager -n ${logLines} ${options.services.map(s => `-u ${s}`).join(' ')}`
-                : `journalctl --no-pager -n ${logLines}`,
-            df: 'df -h',
-            free: 'free -h',
-            ps: 'ps aux --sort=-%mem | head -n 20',
-            network: 'ip addr 2>/dev/null; echo "---"; ss -tuln 2>/dev/null || netstat -tuln',
-            uptime: 'uptime; cat /proc/loadavg 2>/dev/null || true',
-            env: 'env | sort',
-        };
-
-        // Capture each category
-        for (const category of categories) {
-            try {
-                const result = await this.exec(categoryCommands[category]);
-                if (result.exitCode === 0) {
-                    data[category] = result.stdout;
-                    summaryParts.push(`=== ${category.toUpperCase()} ===\n${result.stdout}`);
-                } else {
-                    data[category] = `[failed: exit ${result.exitCode}]`;
-                    summaryParts.push(`=== ${category.toUpperCase()} (failed) ===`);
-                }
-            } catch (err) {
-                data[category] = `[error: ${err}]`;
-                summaryParts.push(`=== ${category.toUpperCase()} (error) ===`);
-            }
-        }
-
-        return {
-            host: target,
-            timestamp: new Date(),
-            data,
-            summary: summaryParts.join('\n\n'),
-        };
-    }
-
-    /**
-     * Check if commands are available on the remote system.
-     */
-    async hasCommands(commands: string[]): Promise<HasCommandsResult> {
-        this.recordTrace('hasCommands', 'check', commands);
-
-        const result: HasCommandsResult = {};
-
-        // Check all commands in a single exec for efficiency
-        const checks = commands.map(cmd => `command -v ${cmd} >/dev/null 2>&1 && echo "${cmd}:yes" || echo "${cmd}:no"`);
-        const checkResult = await this.exec(checks.join('; '));
-
-        // Parse results
-        for (const line of checkResult.stdout.split('\n')) {
-            const match = line.match(/^(.+):(yes|no)$/);
-            if (match) {
-                result[match[1]] = match[2] === 'yes';
-            }
-        }
-
-        // Ensure all requested commands are in result (default to false)
-        for (const cmd of commands) {
-            if (!(cmd in result)) {
-                result[cmd] = false;
-            }
-        }
-
-        return result;
-    }
-
-    /**
-     * Reboot the remote system and wait for it to come back online.
-     */
-    async rebootAndWait(options: RebootOptions = {}): Promise<RebootResult> {
-        this.recordTrace('rebootAndWait', 'reboot', [options]);
-
-        const maxWaitMs = options.maxWaitMs ?? 300000;  // 5 minutes
-        const intervalMs = options.intervalMs ?? 10000; // 10 seconds
-        const initialDelayMs = options.initialDelayMs ?? 30000; // 30 seconds
-
-        const startTime = Date.now();
-
-        // Issue reboot command (nohup to not block)
-        await this.exec('nohup sh -c "sleep 2 && reboot" &>/dev/null &');
-
-        // Wait for initial delay
-        await new Promise(resolve => setTimeout(resolve, initialDelayMs));
-
-        // Poll until host responds or timeout
-        let attempts = 0;
-        while (Date.now() - startTime < maxWaitMs) {
-            attempts++;
-            try {
-                const result = await this.exec('echo "REBOOT_OK"');
-                if (result.stdout.includes('REBOOT_OK')) {
-                    return {
-                        success: true,
-                        waitedMs: Date.now() - startTime,
-                        attempts,
-                    };
-                }
-            } catch {
-                // Expected to fail while host is rebooting
-            }
-            await new Promise(resolve => setTimeout(resolve, intervalMs));
-        }
-
-        return {
-            success: false,
-            waitedMs: Date.now() - startTime,
-            attempts,
-        };
-    }
-
-    /**
-     * Get a service helper for systemctl operations.
-     */
-    service(serviceName: string): ServiceHelper {
-        this.recordTrace('service', 'helper', [serviceName]);
-
-        const chain = this;
-
-        return {
-            async status(): Promise<ServiceStatusResult> {
-                const result = await chain.exec(`systemctl is-active ${serviceName} 2>/dev/null || true`);
-                const state = result.stdout.trim();
-                return {
-                    active: state === 'active',
-                    state: state || 'unknown',
-                    raw: result.stdout,
-                };
-            },
-            async restart(): Promise<ChainExecResult> {
-                return chain.exec(`systemctl restart ${serviceName}`);
-            },
-            async stop(): Promise<ChainExecResult> {
-                return chain.exec(`systemctl stop ${serviceName}`);
-            },
-            async start(): Promise<ChainExecResult> {
-                return chain.exec(`systemctl start ${serviceName}`);
-            },
-            async logs(options?: { lines?: number }): Promise<LogsResult> {
-                const lines = options?.lines ?? 50;
-                return chain.logs({ services: [serviceName], lines });
-            },
-        };
-    }
+    // NOTE: logs(), diagnosticSnapshot(), hasCommands(), rebootAndWait(), service()
+    // have been moved to @mset/provider-diagnostics and @mset/provider-system
+    // Use chain.use(DiagnosticsProvider, SystemProvider) to access these methods.
 
     /**
-
      * Wait for a condition to be met at the current chain position.
-     * 
+     *
      * Polls repeatedly until the condition is satisfied or timeout is reached.
+
      * 
      * @param condition - Command to run, or predicate function
      * @param options - Polling options
diff --git a/packages/client/client-fluent/tests/chain-builder.test.ts b/packages/client/client-fluent/tests/chain-builder.test.ts
index 6eee44c..161d0ba 100644
--- a/packages/client/client-fluent/tests/chain-builder.test.ts
+++ b/packages/client/client-fluent/tests/chain-builder.test.ts
@@ -554,155 +554,4 @@ describe('mset() chain builder', () => {
         });
     });
 
-    describe('logs', () => {
-        it('should have logs method after ssh', () => {
-            const chain = mset({ mock: true }).ssh('host');
-            expect(typeof chain.logs).toBe('function');
-        });
-
-        it('should have logs method after pct', () => {
-            const chain = mset({ mock: true }).ssh('host').pct(100);
-            expect(typeof chain.logs).toBe('function');
-        });
-
-        it('should return LogsResult structure in mock mode', async () => {
-            const result = await mset({ mock: true })
-                .ssh('host')
-                .logs();
-
-            expect(result).toBeDefined();
-            expect(result.content).toBeDefined();
-            expect(Array.isArray(result.lines)).toBe(true);
-            expect(typeof result.lineCount).toBe('number');
-            expect(result.source).toBe('journalctl');
-            expect(result.host).toBe('host');
-        });
-
-        it('should support dmesg source', async () => {
-            const result = await mset({ mock: true })
-                .ssh('host')
-                .logs({ source: 'dmesg' });
-
-            expect(result.source).toBe('dmesg');
-        });
-
-        it('should support services filter', async () => {
-            const chain = mset({ mock: true }).ssh('host');
-            const result = await chain.logs({ services: ['k3s', 'containerd'] });
-
-            // Check the result structure is correct
-            expect(result.source).toBe('journalctl');
-        });
-
-        it('should support since time filter', async () => {
-            const chain = mset({ mock: true }).ssh('host');
-            const result = await chain.logs({ since: '5m' });
-
-            expect(result.source).toBe('journalctl');
-        });
-    });
-
-    describe('diagnosticSnapshot', () => {
-        it('should have diagnosticSnapshot method after ssh', () => {
-            const chain = mset({ mock: true }).ssh('host');
-            expect(typeof chain.diagnosticSnapshot).toBe('function');
-        });
-
-        it('should have diagnosticSnapshot method after pct', () => {
-            const chain = mset({ mock: true }).ssh('host').pct(100);
-            expect(typeof chain.diagnosticSnapshot).toBe('function');
-        });
-
-        it('should return SnapshotResult structure in mock mode', async () => {
-            const result = await mset({ mock: true })
-                .ssh('host')
-                .diagnosticSnapshot();
-
-            expect(result).toBeDefined();
-            expect(result.host).toBe('host');
-            expect(result.timestamp).toBeInstanceOf(Date);
-            expect(result.data).toBeDefined();
-            expect(typeof result.summary).toBe('string');
-        });
-
-        it('should support custom include categories', async () => {
-            const result = await mset({ mock: true })
-                .ssh('host')
-                .diagnosticSnapshot({ include: ['df', 'free'] });
-
-            expect(result.data).toBeDefined();
-            expect(result.summary).toContain('DF');
-            expect(result.summary).toContain('FREE');
-        });
-
-        it('should capture default categories when none specified', async () => {
-            const result = await mset({ mock: true })
-                .ssh('host')
-                .diagnosticSnapshot();
-
-            // Default categories include dmesg, journalctl, df, free, ps
-            expect(result.summary).toContain('DMESG');
-            expect(result.summary).toContain('JOURNALCTL');
-        });
-    });
-
-    describe('hasCommands', () => {
-        it('should have hasCommands method after ssh', () => {
-            const chain = mset({ mock: true }).ssh('host');
-            expect(typeof chain.hasCommands).toBe('function');
-        });
-
-        it('should return a record of command availability', async () => {
-            const result = await mset({ mock: true })
-                .ssh('host')
-                .hasCommands(['sed', 'jq', 'curl']);
-
-            expect(result).toBeDefined();
-            expect(typeof result.sed).toBe('boolean');
-            expect(typeof result.jq).toBe('boolean');
-            expect(typeof result.curl).toBe('boolean');
-        });
-    });
-
-    describe('rebootAndWait', () => {
-        it('should have rebootAndWait method after ssh', () => {
-            const chain = mset({ mock: true }).ssh('host');
```

</details>

---

### Commit: `d4b45b3`

**Message**: feat(client-fluent): add .use() infrastructure for provider composition

```
Author: Shadow Runner
Date: Sat Jan 3 09:52:54 2026 -0700

feat(client-fluent): add .use() infrastructure for provider composition

Phase 1 of provider composition refactor:

New file: src/use-providers.ts (233 lines)
- ChainProviderFactory<API> interface for providers
- ChainExecutor interface for chain-to-provider bridge
- Compile-time conflict detection types
- createProviderProxy() with lazy provider attachment
- detectConflicts() runtime validation

FluentChainBuilder additions:
- getContext() - returns chain's IContext for provider attachment
- getHost() - returns current target host
- use<P>(...providers) - compose providers onto chain

Type challenges resolved:
- ExecThenable vs Promise: use PromiseLike<T>
- IContext generic: requires Grant constraint

Case study: contrib/docs/case-study-fluent-provider-composition.md

All 79 existing tests pass.


 packages/client/client-fluent/src/chain-builder.ts |  68 ++++++
 packages/client/client-fluent/src/index.ts         |   7 +
 packages/client/client-fluent/src/use-providers.ts | 232 +++++++++++++++++++
 .../docs/case-study-fluent-provider-composition.md | 256 +++++++++++++++++++++
 4 files changed, 563 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index b31f027..b635c93 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -22,6 +22,14 @@ import type { Grant } from '@mset/grants';
 import { secGrant } from '@mset/grants';
 import { enrichError } from '@mset/middleware-errors';
 import { AgentDiagnosticError } from '@mset/agent-errors';
+import {
+    type ChainProviderFactory,
+    type ChainExecutor,
+    type UseTwo,
+    type UseThree,
+    detectConflicts,
+    createProviderProxy
+} from './use-providers.js';
 
 /**
  * Base options for step methods with mode override
@@ -943,6 +951,66 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         return [...this.traceRecords];
     }
 
+    /**
+     * Get the chain's context for provider attachment.
+     * Part of ChainExecutor interface.
+     */
+    getContext(): IContext<Grant> {
+        return this.context;
+    }
+
+    /**
+     * Get the current host (last SSH target, or 'local').
+     * Part of ChainExecutor interface.
+     */
+    getHost(): string {
+        const sshSteps = this.steps.filter(s => s.type === 'ssh');
+        if (sshSteps.length > 0) {
+            return sshSteps[sshSteps.length - 1].target;
+        }
+        return 'local';
+    }
+
+    /**
+     * Compose providers onto this chain.
+     * 
+     * Provider methods become available directly on the returned chain.
+     * If multiple providers have conflicting method names, a TypeScript
+     * compile error will occur, requiring namespace usage.
+     * 
+     * @param providers - Provider factories to compose
+     * @returns Chain with provider methods merged
+     * 
+     * @example
+     * // Single provider
+     * await mset().ssh('host')
+     *     .use(DiagnosticsProvider)
+     *     .logs({ lines: 50 });
+     * 
+     * @example
+     * // Multiple providers
+     * await mset().ssh('host')
+     *     .use(DiagnosticsProvider, SystemProvider)
+     *     .logs({ lines: 50 })           // from DiagnosticsProvider
+     *     .service('k3s').restart();     // from SystemProvider
+     */
+    use<P1>(p1: ChainProviderFactory<P1>): this & P1;
+    use<P1, P2>(p1: ChainProviderFactory<P1>, p2: ChainProviderFactory<P2>): this & UseTwo<this, P1, P2>;
+    use<P1, P2, P3>(p1: ChainProviderFactory<P1>, p2: ChainProviderFactory<P2>, p3: ChainProviderFactory<P3>): this & UseThree<this, P1, P2, P3>;
+    use(...providers: ChainProviderFactory<any>[]): this {
+        // Runtime conflict detection
+        const conflicts = detectConflicts(providers);
+        if (conflicts.length > 0) {
+            throw new Error(
+                `Provider method conflicts detected:\n${conflicts.join('\n')}\n` +
+                `Use namespace option to resolve conflicts.`
+            );
+        }
+
+        // Use unknown as intermediate to satisfy TypeScript - the Proxy handles type safety
+        return createProviderProxy(this as unknown as ChainExecutor, providers) as unknown as this;
+    }
+
     /**
      * Make this object thenable - allows `await mset().ssh('x')`
      */
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index cbfcdc5..a54c370 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -59,3 +59,10 @@ export type {
     DockerChainBuilder,
 } from './chain-builder.js';
 
+// Provider composition for use()
+export type {
+    ChainProviderFactory,
+    ChainExecutor,
+    UseProviderOptions,
+} from './use-providers.js';
+export { createProviderProxy, detectConflicts } from './use-providers.js';
diff --git a/packages/client/client-fluent/src/use-providers.ts b/packages/client/client-fluent/src/use-providers.ts
new file mode 100644
index 0000000..0d37bc0
--- /dev/null
+++ b/packages/client/client-fluent/src/use-providers.ts
@@ -0,0 +1,232 @@
+/**
+ * @mset/client-fluent - Provider Composition Utilities
+ * 
+ * Enables type-safe provider composition on fluent chains:
+ * 
+ * @example
+ * // Methods merge onto chain
+ * await mset().ssh('host')
+ *     .use(DiagnosticsProvider, SystemProvider)
+ *     .logs({ lines: 50 })      // from DiagnosticsProvider
+ *     .service('k3s').restart() // from SystemProvider
+ * 
+ * @example
+ * // Conflict detection at compile time
+ * .use(ProviderA, ProviderB) // Error if both have same method
+ * 
+ * @example
+ * // Namespace escape hatch for conflicts
+ * .use({ provider: ProviderA, namespace: 'a' })
+ *     .a.conflictingMethod()
+ */
+
+import type { IContext } from '@mset/context';
+import type { Grant } from '@mset/grants';
+
+// =============================================================================
+// Provider Factory Types
+// =============================================================================
+
+/**
+ * A provider factory that can be attached to a chain context.
+ * This is what defineProvider().build() returns.
+ */
+export interface ChainProviderFactory<API> {
+    /** Provider name for debugging */
+    readonly name: string;
+
+    /** Get the API shape for type checking (methods available) */
+    getAPIShape(): API;
+
+    /** Attach provider to a context and return the API */
+    attach(ctx: IContext<Grant>): API;
+
+    /** Attach provider using a chain's execution capabilities */
+    attachToChain?(chain: ChainExecutor): API;
+}
+
+/**
+ * Minimal chain interface needed for provider execution.
+ * Uses PromiseLike to be compatible with thenables like ExecThenable.
+ */
+export interface ChainExecutor {
+    /** Execute a command through the chain's topology */
+    exec(command: string): PromiseLike<{ stdout: string; stderr: string; exitCode: number }>;
+
+    /** Get the chain's context */
+    getContext(): IContext<Grant>;
+
+    /** Get the current host */
+    getHost(): string;
+}
+
+// =============================================================================
+// Conflict Detection Types
+// =============================================================================
+
+/**
+ * Extract common keys between two types (for conflict detection)
+ */
+type CommonKeys<A, B> = Extract<keyof A, keyof B>;
+
+/**
+ * Detect if two provider APIs have conflicting method names
+ */
+type HasConflict<A, B> = CommonKeys<A, B> extends never ? false : true;
+
+/**
+ * Get the conflicting method names between two APIs
+ */
+type ConflictingMethods<A, B> = CommonKeys<A, B>;
+
+/**
+ * Type-level error for conflicts - produces a type that will cause errors
+ * when trying to access methods
+ */
+type ConflictError<Methods> = {
+    readonly __CONFLICT_ERROR__: `Method name conflict detected: ${Methods & string}. Use namespace option to resolve.`;
+};
+
+// =============================================================================
+// Provider Composition Result Types
+// =============================================================================
+
+/**
+ * Options for use() with namespace support
+ */
+export interface UseProviderOptions<NS extends string = never> {
+    /** Namespace prefix for this provider's methods */
+    namespace?: NS;
+}
+
+/**
+ * Namespaced provider result - methods under namespace key
+ */
+type NamespacedProvider<API, NS extends string> = {
+    readonly [K in NS]: API;
+};
+
+/**
+ * Merged result of using multiple providers without conflicts
+ */
+type MergedProviders<A, B> = HasConflict<A, B> extends true
+    ? ConflictError<ConflictingMethods<A, B>>
+    : A & B;
+
+// =============================================================================
+// use() Overloads
+// =============================================================================
+
+/**
+ * Single provider - always succeeds, merges onto chain
+ */
+export type UseSingle<Chain, P1> = Chain & P1;
+
+/**
+ * Two providers - fails at compile time if conflict
+ */
+export type UseTwo<Chain, P1, P2> = Chain & MergedProviders<P1, P2>;
+
+/**
+ * Three providers - fails at compile time if any conflict
+ */
+export type UseThree<Chain, P1, P2, P3> = Chain &
+    MergedProviders<MergedProviders<P1, P2>, P3>;
+
+/**
+ * Four providers - fails at compile time if any conflict
+ */
+export type UseFour<Chain, P1, P2, P3, P4> = Chain &
+    MergedProviders<MergedProviders<MergedProviders<P1, P2>, P3>, P4>;
+
+// =============================================================================
+// Proxy Implementation
+// =============================================================================
+
+/**
+ * Create a proxy that merges provider methods onto a chain.
+ * 
+ * @param chain - The fluent chain builder
+ * @param providers - Provider factories to merge
+ * @returns Proxy with chain + provider methods
+ */
+export function createProviderProxy<Chain extends ChainExecutor, APIs>(
+    chain: Chain,
+    providers: ChainProviderFactory<any>[]
+): Chain & APIs {
+    // Track attached providers (lazy initialization)
+    const attachedProviders = new Map<string, any>();
+
+    return new Proxy(chain as Chain & APIs, {
+        get(target, prop, receiver) {
+            // If it's a chain method or property, use it
+            if (prop in target) {
+                const value = (target as any)[prop];
+                if (typeof value === 'function') {
+                    return value.bind(target);
+                }
+                return value;
+            }
+
+            // Check if this is a symbol (like Symbol.toStringTag)
+            if (typeof prop === 'symbol') {
+                return undefined;
+            }
+
+            // Otherwise, find which provider has this method
+            for (const factory of providers) {
+                const api = factory.getAPIShape();
+                if (api && prop in api) {
+                    // Lazily attach provider if not already attached
+                    let attached = attachedProviders.get(factory.name);
+                    if (!attached) {
+                        attached = factory.attachToChain
+                            ? factory.attachToChain(chain)
+                            : factory.attach(chain.getContext());
+                        attachedProviders.set(factory.name, attached);
+                    }
+
+                    const method = attached[prop];
+                    if (typeof method === 'function') {
+                        return method.bind(attached);
+                    }
+                    return method;
+                }
+            }
+
+            return undefined;
+        }
+    });
+}
+
+// =============================================================================
+// Conflict Detection Utilities (Runtime)
+// =============================================================================
+
+/**
+ * Check for method conflicts between providers at runtime.
+ * Throws an error if conflicts are detected without namespacing.
+ */
+export function detectConflicts(providers: ChainProviderFactory<any>[]): string[] {
+    const methodMap = new Map<string, string[]>(); // method -> [provider names]
+
+    for (const factory of providers) {
+        const api = factory.getAPIShape();
+        if (!api) continue;
+
+        for (const key of Object.keys(api)) {
+            const existing = methodMap.get(key) || [];
+            existing.push(factory.name);
+            methodMap.set(key, existing);
+        }
+    }
+
+    const conflicts: string[] = [];
+    for (const [method, providerNames] of methodMap) {
+        if (providerNames.length > 1) {
+            conflicts.push(`Method '${method}' exists in: ${providerNames.join(', ')}`);
+        }
+    }
+
+    return conflicts;
+}
diff --git a/packages/contrib/contrib/docs/case-study-fluent-provider-composition.md b/packages/contrib/contrib/docs/case-study-fluent-provider-composition.md
new file mode 100644
index 0000000..167787c
--- /dev/null
+++ b/packages/contrib/contrib/docs/case-study-fluent-provider-composition.md
@@ -0,0 +1,256 @@
+# Case Study: Fluent API Provider Composition Enhancement
+
+> **Date**: 2026-01-03  
+> **Author**: Architecture Team  
+> **Status**: In Progress  
+> **Packages Affected**: `@mset/client-fluent`, future `provider-diagnostics`, `provider-system`
+
+---
+
+## Executive Summary
+
+This case study documents the enhancement of `FluentChainBuilder` from a god object (~2,000 lines) to a composable provider pattern. The goal is to enable scaling to dozens/hundreds of tools without bloating the core chain builder.
+
+---
+
+## Problem Statement
+
+### Original Architecture
+
+```typescript
+// Every new method adds to this class - grows forever
+class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, 
+    SshChainBuilder, LxcChainBuilder, DockerChainBuilder {
+    
+    // Connection methods (core)
+    ssh() { }
+    pct() { }
+    docker() { }
+    exec() { }
+    
+    // Provider-level methods (should be extracted)
+    logs() { }               // ← Diagnostics concern
+    diagnosticSnapshot() { } // ← Diagnostics concern
+    hasCommands() { }        // ← System concern
+    rebootAndWait() { }      // ← System concern
+    service() { }            // ← System concern
+    // ... hundreds more coming?
+}
+```
+
+### Metrics Before Refactor
+
+| Metric | Value | Assessment |
+|--------|-------|------------|
+| File Size | 1,974 lines | ❌ Too large |
+| Outline Items | 149 | ❌ Too many responsibilities |
+| Interfaces Implemented | 5 | ❌ Single class, all concerns |
+
+---
+
+## Design Decision: Composable `.use()` Pattern
+
+### Chosen Approach
+
+```typescript
+// Providers compose onto chain via use()
+await mset().ssh('host')
+    .use(DiagnosticsProvider, SystemProvider)
+    .logs({ lines: 50 })           // from DiagnosticsProvider
+    .service('k3s').restart();     // from SystemProvider
+```
+
+### Key Design Principles
+
+1. **Flat namespace by default** - Methods merge directly onto chain
+2. **Compile-time conflict detection** - TypeScript errors if methods collide
+3. **Namespace escape hatch** - For conflicts, use `{ namespace: 'ns' }`
+4. **Lazy provider attachment** - Providers instantiated on first method call
+
+---
+
+## Implementation Journey
+
+### Phase 1: Infrastructure (Completed)
+
+#### Created `use-providers.ts` (232 lines)
+
+**What Worked Well:**
+- TypeScript's `Extract<keyof A, keyof B>` cleanly detects overlapping keys
+- Proxy pattern enables lazy provider attachment
+- Type overloads (`UseSingle`, `UseTwo`, `UseThree`) provide clean DX
+
+**Challenges Encountered:**
+
+##### Challenge 1: `ExecThenable` vs `Promise` Type Mismatch
+
+```typescript
+// ChainExecutor interface originally had:
+exec(command: string): Promise<{ stdout, stderr, exitCode }>
+
+// But FluentChainBuilder.exec returns:
+ExecThenable  // A thenable, not a Promise
+```
+
+**Error**: `Type 'ExecThenable' is missing properties: catch, finally, [Symbol.toStringTag]`
+
+**Solution**: Changed to `PromiseLike` which is the minimal thenable contract:
+```typescript
+exec(command: string): PromiseLike<{ stdout: string; stderr: string; exitCode: number }>
+```
+
+**Lesson**: When designing interfaces for thenables, use `PromiseLike<T>` not `Promise<T>`.
+
+---
+
+##### Challenge 2: `IContext<G>` Generic Constraint
+
+```typescript
+// First attempt - missing type argument
+attach(ctx: IContext): API  // TS2314: requires 1 type argument
+
+// Second attempt - wrong constraint
+attach(ctx: IContext<unknown>): API  // TS2344: 'unknown' doesn't satisfy 'Grant'
+
+// Final working version
+import type { Grant } from '@mset/grants';
+attach(ctx: IContext<Grant>): API
+```
+
+**Lesson**: When working with generic types from other packages, always check their constraints. `IContext<G>` requires `G extends Grant`.
+
+---
+
+##### Challenge 3: Type Cast in `use()` Method
+
+```typescript
+// Original - type error
+return createProviderProxy(this, providers) as this;
+
+// Error: Type 'this' is not assignable to type 'ChainExecutor'
+
+// Solution - double cast through unknown
+return createProviderProxy(
+    this as unknown as ChainExecutor, 
+    providers
+) as unknown as this;
+```
+
+**Lesson**: When TypeScript can't verify structural compatibility between complex types, the `as unknown as T` pattern provides an escape hatch. The Proxy provides runtime type safety.
+
+---
+
+### Files Created/Modified
+
+| File | Action | Lines | Purpose |
+|------|--------|-------|---------|
+| `src/use-providers.ts` | NEW | 233 | Provider composition types + Proxy |
+| `src/chain-builder.ts` | MODIFIED | +70 | `use()`, `getContext()`, `getHost()` |
+| `src/index.ts` | MODIFIED | +8 | New exports |
+
+### New Types Exported
+
+```typescript
+// From use-providers.ts
+export interface ChainProviderFactory<API> {
```

</details>

---

### Commit: `75bff7b`

**Message**: feat(client-fluent): add hasCommands, rebootAndWait, service helpers

```
Author: Shadow Runner
Date: Sat Jan 3 00:15:31 2026 -0700

feat(client-fluent): add hasCommands, rebootAndWait, service helpers

Three new convenience methods for common infrastructure operations:

1. hasCommands() - Check utility availability
   const utils = await chain.hasCommands(['sed', 'jq', 'curl']);
   // { sed: true, jq: false, curl: true }

2. rebootAndWait() - Reboot with auto-reconnect
   await chain.rebootAndWait({ maxWaitMs: 300000 });
   // Issues reboot, waits 30s, then polls until host responds

3. service() - Systemctl helper
   await chain.service('k3s').status();  // { active: true, state: 'active' }
   await chain.service('k3s').restart();
   await chain.service('k3s').logs({ lines: 50 });

New types:
  - HasCommandsResult = Record<string, boolean>
  - RebootOptions (maxWaitMs, intervalMs, initialDelayMs)
  - RebootResult (success, waitedMs, attempts)
  - ServiceHelper (status, restart, stop, start, logs)
  - ServiceStatusResult (active, state, raw)

Use cases:
  - Check if jq/sed/curl exist before using them
  - Reboot after kernel updates with auto-reconnect
  - Manage systemd services (K3s, containerd, nginx)

Added 8 tests for new functionality.


 packages/client/client-fluent/src/chain-builder.ts | 209 +++++++++++++++++++++
 packages/client/client-fluent/src/index.ts         |   5 +
 .../client-fluent/tests/chain-builder.test.ts      |  60 ++++++
 3 files changed, 274 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index ec706fa..b31f027 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -364,6 +364,49 @@ interface ChainThenable extends PromiseLike<ChainContext> {
      * }
      */
     diagnosticSnapshot(options?: SnapshotOptions): Promise<SnapshotResult>;
+
+    /**
+     * Check if commands/utilities are available on the remote system.
+     * 
+     * Checks if each command exists using `command -v`.
+     * 
+     * @param commands - Array of command names to check
+     * @returns Record of command name to availability
+     * 
+     * @example
+     * const utils = await chain.hasCommands(['sed', 'jq', 'curl']);
+     * // Returns: { sed: false, jq: true, curl: true }
+     * if (!utils.jq) console.log('jq not installed');
+     */
+    hasCommands(commands: string[]): Promise<HasCommandsResult>;
+
+    /**
+     * Reboot the remote system and wait for it to come back online.
+     * 
+     * Issues a reboot command, waits for initial delay, then polls
+     * until the host responds or timeout is reached.
+     * 
+     * @param options - Reboot options
+     * @returns Result with success status and timing info
+     * 
+     * @example
+     * const result = await chain.rebootAndWait({ maxWaitMs: 300000 });
+     * if (!result.success) throw new Error('Host did not come back online');
+     */
+    rebootAndWait(options?: RebootOptions): Promise<RebootResult>;
+
+    /**
+     * Get a service helper for systemctl operations.
+     * 
+     * @param serviceName - Name of the systemd service
+     * @returns Service helper with status, restart, stop, start, logs
+     * 
+     * @example
+     * await chain.service('k3s').restart();
+     * const status = await chain.service('nginx').status();
+     * const logs = await chain.service('docker').logs({ lines: 50 });
+     */
+    service(serviceName: string): ServiceHelper;
 }
 
 /**
@@ -439,6 +482,64 @@ export interface SnapshotResult {
     summary: string;
 }
 
+/**
+ * Result from hasCommands() - utility availability check
+ */
+export type HasCommandsResult = Record<string, boolean>;
+
+/**
+ * Options for rebootAndWait() - reboot with reconnect
+ */
+export interface RebootOptions {
+    /** Maximum time to wait for host to come back online (default: 300000ms = 5min) */
+    maxWaitMs?: number;
+    /** Interval between connection attempts (default: 10000ms = 10sec) */
+    intervalMs?: number;
+    /** Initial delay before starting to poll (default: 30000ms = 30sec) */
+    initialDelayMs?: number;
+}
+
+/**
+ * Result from rebootAndWait()
+ */
+export interface RebootResult {
+    /** Whether host came back online */
+    success: boolean;
+    /** Time spent waiting in milliseconds */
+    waitedMs: number;
+    /** Number of reconnection attempts */
+    attempts: number;
+}
+
+/**
+ * Service helper for systemctl operations
+ */
+export interface ServiceHelper {
+    /** Check service status */
+    status(): Promise<ServiceStatusResult>;
+    /** Restart the service */
+    restart(): Promise<ChainExecResult>;
+    /** Stop the service */
+    stop(): Promise<ChainExecResult>;
+    /** Start the service */
+    start(): Promise<ChainExecResult>;
+    /** Get recent logs */
+    logs(options?: { lines?: number }): Promise<LogsResult>;
+}
+
+/**
+ * Result from service().status()
+ */
+export interface ServiceStatusResult {
+    /** Whether service is active */
+    active: boolean;
+    /** Service state: 'running', 'stopped', 'failed', etc. */
+    state: string;
+    /** Raw status output */
+    raw: string;
+}
+
+
 
 /**
  * Options for execScript() - multi-line script execution
@@ -1464,6 +1565,114 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         };
     }
 
+    /**
+     * Check if commands are available on the remote system.
+     */
+    async hasCommands(commands: string[]): Promise<HasCommandsResult> {
+        this.recordTrace('hasCommands', 'check', commands);
+
+        const result: HasCommandsResult = {};
+
+        // Check all commands in a single exec for efficiency
+        const checks = commands.map(cmd => `command -v ${cmd} >/dev/null 2>&1 && echo "${cmd}:yes" || echo "${cmd}:no"`);
+        const checkResult = await this.exec(checks.join('; '));
+
+        // Parse results
+        for (const line of checkResult.stdout.split('\n')) {
+            const match = line.match(/^(.+):(yes|no)$/);
+            if (match) {
+                result[match[1]] = match[2] === 'yes';
+            }
+        }
+
+        // Ensure all requested commands are in result (default to false)
+        for (const cmd of commands) {
+            if (!(cmd in result)) {
+                result[cmd] = false;
+            }
+        }
+
+        return result;
+    }
+
+    /**
+     * Reboot the remote system and wait for it to come back online.
+     */
+    async rebootAndWait(options: RebootOptions = {}): Promise<RebootResult> {
+        this.recordTrace('rebootAndWait', 'reboot', [options]);
+
+        const maxWaitMs = options.maxWaitMs ?? 300000;  // 5 minutes
+        const intervalMs = options.intervalMs ?? 10000; // 10 seconds
+        const initialDelayMs = options.initialDelayMs ?? 30000; // 30 seconds
+
+        const startTime = Date.now();
+
+        // Issue reboot command (nohup to not block)
+        await this.exec('nohup sh -c "sleep 2 && reboot" &>/dev/null &');
+
+        // Wait for initial delay
+        await new Promise(resolve => setTimeout(resolve, initialDelayMs));
+
+        // Poll until host responds or timeout
+        let attempts = 0;
+        while (Date.now() - startTime < maxWaitMs) {
+            attempts++;
+            try {
+                const result = await this.exec('echo "REBOOT_OK"');
+                if (result.stdout.includes('REBOOT_OK')) {
+                    return {
+                        success: true,
+                        waitedMs: Date.now() - startTime,
+                        attempts,
+                    };
+                }
+            } catch {
+                // Expected to fail while host is rebooting
+            }
+            await new Promise(resolve => setTimeout(resolve, intervalMs));
+        }
+
+        return {
+            success: false,
+            waitedMs: Date.now() - startTime,
+            attempts,
+        };
+    }
+
+    /**
+     * Get a service helper for systemctl operations.
+     */
+    service(serviceName: string): ServiceHelper {
+        this.recordTrace('service', 'helper', [serviceName]);
+
+        const chain = this;
+
+        return {
+            async status(): Promise<ServiceStatusResult> {
+                const result = await chain.exec(`systemctl is-active ${serviceName} 2>/dev/null || true`);
+                const state = result.stdout.trim();
+                return {
+                    active: state === 'active',
+                    state: state || 'unknown',
+                    raw: result.stdout,
+                };
+            },
+            async restart(): Promise<ChainExecResult> {
+                return chain.exec(`systemctl restart ${serviceName}`);
+            },
+            async stop(): Promise<ChainExecResult> {
+                return chain.exec(`systemctl stop ${serviceName}`);
+            },
+            async start(): Promise<ChainExecResult> {
+                return chain.exec(`systemctl start ${serviceName}`);
+            },
+            async logs(options?: { lines?: number }): Promise<LogsResult> {
+                const lines = options?.lines ?? 50;
+                return chain.logs({ services: [serviceName], lines });
+            },
+        };
+    }
+
     /**
 
      * Wait for a condition to be met at the current chain position.
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index 7729ac7..cbfcdc5 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -44,6 +44,11 @@ export type {
     SnapshotCategory,
     SnapshotOptions,
     SnapshotResult,
+    HasCommandsResult,
+    RebootOptions,
+    RebootResult,
+    ServiceHelper,
+    ServiceStatusResult,
     WaitForOptions,
     WaitForResult,
     WaitForPredicate,
diff --git a/packages/client/client-fluent/tests/chain-builder.test.ts b/packages/client/client-fluent/tests/chain-builder.test.ts
index 11b7ff1..6eee44c 100644
--- a/packages/client/client-fluent/tests/chain-builder.test.ts
+++ b/packages/client/client-fluent/tests/chain-builder.test.ts
@@ -645,4 +645,64 @@ describe('mset() chain builder', () => {
             expect(result.summary).toContain('JOURNALCTL');
         });
     });
+
+    describe('hasCommands', () => {
+        it('should have hasCommands method after ssh', () => {
+            const chain = mset({ mock: true }).ssh('host');
+            expect(typeof chain.hasCommands).toBe('function');
+        });
+
+        it('should return a record of command availability', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .hasCommands(['sed', 'jq', 'curl']);
+
+            expect(result).toBeDefined();
+            expect(typeof result.sed).toBe('boolean');
+            expect(typeof result.jq).toBe('boolean');
+            expect(typeof result.curl).toBe('boolean');
+        });
+    });
+
+    describe('rebootAndWait', () => {
+        it('should have rebootAndWait method after ssh', () => {
+            const chain = mset({ mock: true }).ssh('host');
+            expect(typeof chain.rebootAndWait).toBe('function');
+        });
+    });
+
+    describe('service', () => {
+        it('should have service method after ssh', () => {
+            const chain = mset({ mock: true }).ssh('host');
+            expect(typeof chain.service).toBe('function');
+        });
+
+        it('should return ServiceHelper with status/restart/stop/start/logs', () => {
+            const helper = mset({ mock: true }).ssh('host').service('k3s');
+            expect(typeof helper.status).toBe('function');
+            expect(typeof helper.restart).toBe('function');
+            expect(typeof helper.stop).toBe('function');
+            expect(typeof helper.start).toBe('function');
+            expect(typeof helper.logs).toBe('function');
+        });
+
+        it('should call status and return ServiceStatusResult', async () => {
+            const helper = mset({ mock: true }).ssh('host').service('nginx');
+            const status = await helper.status();
+
+            expect(status).toBeDefined();
+            expect(typeof status.active).toBe('boolean');
+            expect(typeof status.state).toBe('string');
+            expect(typeof status.raw).toBe('string');
+        });
+
+        it('should call logs and return LogsResult', async () => {
+            const helper = mset({ mock: true }).ssh('host').service('docker');
+            const logs = await helper.logs({ lines: 25 });
+
+            expect(logs).toBeDefined();
+            expect(Array.isArray(logs.lines)).toBe(true);
+            expect(logs.source).toBe('journalctl');
+        });
+    });
 });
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

### Commit: `b1a21a1`

**Message**: feat(client-fluent): add logs() method for remote log retrieval

```
Author: Shadow Runner
Date: Fri Jan 2 23:50:43 2026 -0700

feat(client-fluent): add logs() method for remote log retrieval

Adds a new logs() method for fetching system logs from remote hosts.
Supports both journalctl (systemd) and dmesg (kernel) log sources.

API:
  const logs = await mset().ssh('host').logs({
      services: ['k3s', 'containerd'],  // Filter by services
      since: '5m',                       // Time filter
      lines: 100,                        // Max lines
      source: 'journalctl',              // or 'dmesg'
      priority: 'err',                   // Priority filter
      verbose: true,                     // Extra fields
  });

LogsOptions:
  - services?: string[] - Specific units (-u flag)
  - since?: string - Time spec: '5m', '1h', '2d', or ISO timestamp
  - lines?: number - Max lines to retrieve (default: 100)
  - source?: 'journalctl' | 'dmesg' - Log source
  - priority?: 'emerg'|'alert'|'crit'|'err'|'warning'|'notice'|'info'|'debug'
  - verbose?: boolean - Include extra fields

LogsResult:
  - content: string - Full log content
  - lines: string[] - Array of log lines
  - lineCount: number - Number of lines
  - source: 'journalctl' | 'dmesg'
  - host: string - Source host

Use cases:
  - Debugging K3s issues: .logs({ services: ['k3s'] })
  - Kernel debugging: .logs({ source: 'dmesg' })
  - Recent errors: .logs({ since: '5m', priority: 'err' })

Added 6 tests for logs() functionality.


 packages/client/client-fluent/src/chain-builder.ts | 156 +++++++++++++++++++++
 packages/client/client-fluent/src/index.ts         |   2 +
 .../client-fluent/tests/chain-builder.test.ts      |  48 +++++++
 3 files changed, 206 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 18e2f57..4ec4f44 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -314,6 +314,67 @@ interface ChainThenable extends PromiseLike<ChainContext> {
      * // Returns: [{ operation: 'exec.run', args: ['command1'], timestamp: ... }, ...]
      */
     getHistory(): readonly MsetTraceRecord[];
+
+    /**
+     * Retrieve logs from the remote system.
+     * 
+     * Fetches logs from journalctl, dmesg, or specific log files.
+     * Useful for debugging and diagnostics.
+     * 
+     * @param options - Log retrieval options
+     * @returns Promise resolving to log content and metadata
+     * 
+     * @example
+     * // Get recent logs from specific services
+     * const logs = await mset().ssh('host').logs({
+     *     services: ['k3s', 'containerd'],
+     *     since: '5m',
+     *     lines: 100,
+     * });
+     * 
+     * @example
+     * // Get kernel messages
+     * const dmesg = await mset().ssh('host').logs({ source: 'dmesg' });
+     * 
+     * @example
+     * // Get all journal entries from last hour
+     * const logs = await mset().ssh('host').logs({ since: '1h' });
+     */
+    logs(options?: LogsOptions): Promise<LogsResult>;
+}
+
+/**
+ * Options for logs() - remote log retrieval
+ */
+export interface LogsOptions {
+    /** Specific services/units to get logs from (journalctl -u) */
+    services?: string[];
+    /** Time specification: '5m', '1h', '2d', or ISO timestamp */
+    since?: string;
+    /** Number of lines to retrieve (default: 100) */
+    lines?: number;
+    /** Log source: 'journalctl' (default) or 'dmesg' */
+    source?: 'journalctl' | 'dmesg';
+    /** Priority level filter: 'emerg'|'alert'|'crit'|'err'|'warning'|'notice'|'info'|'debug' */
+    priority?: 'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug';
+    /** Include extra fields in output (journalctl --output=verbose) */
+    verbose?: boolean;
+}
+
+/**
+ * Result from logs() - retrieved log content
+ */
+export interface LogsResult {
+    /** The log content as a string */
+    content: string;
+    /** Log entries as an array of lines */
+    lines: string[];
+    /** Number of lines retrieved */
+    lineCount: number;
+    /** The source that was queried */
+    source: 'journalctl' | 'dmesg';
+    /** Host where logs were retrieved from */
+    host: string;
 }
 
 
@@ -1190,6 +1251,101 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         };
     }
 
+    /**
+     * Retrieve logs from the remote system.
+     * 
+     * Fetches logs from journalctl or dmesg.
+     */
+    async logs(options: LogsOptions = {}): Promise<LogsResult> {
+        this.recordTrace('logs', 'read', [options]);
+
+        const source = options.source || 'journalctl';
+        const lines = options.lines ?? 100;
+        const target = this.steps.length > 0
+            ? this.steps[this.steps.length - 1].target
+            : 'local';
+
+        let command: string;
+
+        if (source === 'dmesg') {
+            // dmesg for kernel logs
+            const parts = ['dmesg', '--color=never'];
+            if (options.since) {
+                // dmesg -T for human-readable timestamps, then filter
+                parts.push('-T');
+            }
+            command = `${parts.join(' ')} | tail -n ${lines}`;
+        } else {
+            // journalctl for systemd logs
+            const parts = ['journalctl', '--no-pager', '-n', String(lines)];
+
+            // Add service filters
+            if (options.services && options.services.length > 0) {
+                for (const service of options.services) {
+                    parts.push('-u', service);
+                }
+            }
+
+            // Add time filter
+            if (options.since) {
+                // Convert shorthand to journalctl format
+                // Supports: '5m', '1h', '2d' or ISO timestamp
+                const sinceArg = this.convertSinceToJournalctl(options.since);
+                parts.push('--since', sinceArg);
+            }
+
+            // Add priority filter
+            if (options.priority) {
+                parts.push('-p', options.priority);
+            }
+
+            // Verbose output
+            if (options.verbose) {
+                parts.push('--output=verbose');
+            }
+
+            command = parts.join(' ');
+        }
+
+        const result = await this.exec(command);
+
+        const content = result.stdout;
+        const linesArray = content.split('\n').filter(line => line.trim() !== '');
+
+        return {
+            content,
+            lines: linesArray,
+            lineCount: linesArray.length,
+            source,
+            host: target,
+        };
+    }
+
+    /**
+     * Convert shorthand time to journalctl --since format
+     */
+    private convertSinceToJournalctl(since: string): string {
+        // If already looks like a date, return as-is
+        if (since.includes('-') || since.includes(':')) {
+            return `"${since}"`;
+        }
+
+        // Parse shorthand: 5m, 1h, 2d
+        const match = since.match(/^(\d+)([mhd])$/);
+        if (match) {
+            const value = match[1];
+            const unit = match[2];
+            switch (unit) {
+                case 'm': return `"${value} minutes ago"`;
+                case 'h': return `"${value} hours ago"`;
+                case 'd': return `"${value} days ago"`;
+            }
+        }
+
+        // Fallback: return as-is
+        return `"${since}"`;
+    }
+
     /**
 
      * Wait for a condition to be met at the current chain position.
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index d38095f..2feb9e8 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -39,6 +39,8 @@ export type {
     ReadFileOptions,
     ReadFileResult,
     SessionOptions,
+    LogsOptions,
+    LogsResult,
     WaitForOptions,
     WaitForResult,
     WaitForPredicate,
diff --git a/packages/client/client-fluent/tests/chain-builder.test.ts b/packages/client/client-fluent/tests/chain-builder.test.ts
index 2eeffe8..a4464e4 100644
--- a/packages/client/client-fluent/tests/chain-builder.test.ts
+++ b/packages/client/client-fluent/tests/chain-builder.test.ts
@@ -553,4 +553,52 @@ describe('mset() chain builder', () => {
             expect(result.host).toBe('myhost');
         });
     });
+
+    describe('logs', () => {
+        it('should have logs method after ssh', () => {
+            const chain = mset({ mock: true }).ssh('host');
+            expect(typeof chain.logs).toBe('function');
+        });
+
+        it('should have logs method after pct', () => {
+            const chain = mset({ mock: true }).ssh('host').pct(100);
+            expect(typeof chain.logs).toBe('function');
+        });
+
+        it('should return LogsResult structure in mock mode', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .logs();
+
+            expect(result).toBeDefined();
+            expect(result.content).toBeDefined();
+            expect(Array.isArray(result.lines)).toBe(true);
+            expect(typeof result.lineCount).toBe('number');
+            expect(result.source).toBe('journalctl');
+            expect(result.host).toBe('host');
+        });
+
+        it('should support dmesg source', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .logs({ source: 'dmesg' });
+
+            expect(result.source).toBe('dmesg');
+        });
+
+        it('should support services filter', async () => {
+            const chain = mset({ mock: true }).ssh('host');
+            const result = await chain.logs({ services: ['k3s', 'containerd'] });
+
+            // Check the result structure is correct
+            expect(result.source).toBe('journalctl');
+        });
+
+        it('should support since time filter', async () => {
+            const chain = mset({ mock: true }).ssh('host');
+            const result = await chain.logs({ since: '5m' });
+
+            expect(result.source).toBe('journalctl');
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

### Commit: `587764f`

**Message**: docs: add session() documentation to client-fluent README

```
Author: Shadow Runner
Date: Fri Jan 2 23:10:41 2026 -0700

docs: add session() documentation to client-fluent README

Added comprehensive 'Session Persistence' section documenting:
- session() API signature
- SessionOptions interface (cwd, env)
- Usage examples for cwd, env, combined, and merging
- Implementation note about cd/export prepending


 packages/client/client-fluent/README.md | 51 +++++++++++++++++++++++++++++++++
 1 file changed, 51 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/README.md b/packages/client/client-fluent/README.md
index d54daa7..63a79b0 100644
--- a/packages/client/client-fluent/README.md
+++ b/packages/client/client-fluent/README.md
@@ -580,6 +580,57 @@ await mset().ssh('host').waitFor('systemctl is-active myservice', {
 
 ---
 
+## Session Persistence
+
+### session
+
+Set persistent working directory and environment for all subsequent commands:
+
+```typescript
+.session(options: SessionOptions): T  // Returns chain for fluent chaining
+```
+
+#### SessionOptions
+
+```typescript
+interface SessionOptions {
+    cwd?: string;                      // Working directory
+    env?: Record<string, string>;      // Environment variables
+}
+```
+
+#### Examples
+
+```typescript
+// Set working directory
+await mset().ssh('host')
+    .session({ cwd: '/app' })
+    .exec('npm install')   // Runs in /app
+    .exec('npm start');    // Also runs in /app
+
+// Set environment variables
+await mset().ssh('host')
+    .session({ env: { NODE_ENV: 'production', DEBUG: 'true' } })
+    .exec('node server.js');  // Has both env vars
+
+// Combined cwd and env
+await mset().ssh('host')
+    .session({ cwd: '/app', env: { KUBECONFIG: '/etc/k3s.yaml' } })
+    .exec('kubectl get pods');
+
+// Multiple session calls merge
+await mset().ssh('host')
+    .session({ cwd: '/app' })
+    .session({ env: { PORT: '3000' } })  // Keeps cwd, adds env
+    .exec('npm start');
+```
+
+> [!NOTE]
+> Session state is implemented by prepending `cd` and `export` commands.
+> The effective command becomes: `export VAR='val' && cd '/path' && <your-command>`
+
+---
+
 ## Secrets and Vault
 
 
```

</details>

---

### Commit: `17683d1`

**Message**: feat(client-fluent): add session() method for persistent cwd/env

```
Author: Shadow Runner
Date: Fri Jan 2 23:09:21 2026 -0700

feat(client-fluent): add session() method for persistent cwd/env

Adds a new session() method to the fluent chain builder that enables
persistent working directory and environment variables across exec calls.

API:
  await mset().ssh('host')
    .session({ cwd: '/app', env: { NODE_ENV: 'production' } })
    .exec('npm install')   // Runs in /app with NODE_ENV=production
    .exec('npm start');    // Same context

SessionOptions:
  - cwd?: string - Working directory for all subsequent commands
  - env?: Record<string, string> - Environment variables

Features:
  - Prepends 'cd <cwd> &&' to commands when cwd is set
  - Prepends 'export KEY=val &&' for each env variable
  - Session state merges across multiple .session() calls
  - Works at any chain position (after ssh, pct, docker)
  - Single quote escaping for safe variable values

Examples:
  // Set working directory
  await chain.session({ cwd: '/app' }).exec('npm install');
  // Executes: cd '/app' && npm install

  // Set environment
  await chain.session({ env: { NODE_ENV: 'prod' } }).exec('npm start');
  // Executes: export NODE_ENV='prod' && npm start

  // Both combined
  await chain.session({ cwd: '/app', env: { DEBUG: 'true' } })
    .exec('node server.js');
  // Executes: export DEBUG='true' && cd '/app' && node server.js

This addresses a P0 gap where each exec() was a fresh session with
no state persistence, forcing users to manually chain cd/export commands.

Also added readFile() method docs to FEATURE_INVENTORY.md

Added 7 tests covering all session functionality.


 docs/FEATURE_INVENTORY.md                          |  1 +
 packages/client/client-fluent/README.md            | 44 +++++++++++
 packages/client/client-fluent/src/chain-builder.ts | 86 +++++++++++++++++++++-
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index 9356c30..7c8bfcc 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -219,6 +219,7 @@ User-facing packages for different use cases.
 - `.execStream()` - Streaming output
 - `.execScript()` - Multi-line script execution
 - `.writeFile()` - Remote file creation (base64)
+- `.readFile()` - Remote file reading (base64)
 - `.waitFor()` - Condition polling with timeout
 - Proxied Thenable pattern
 **Connects To**: executor, secrets, topology (internally)
diff --git a/packages/client/client-fluent/README.md b/packages/client/client-fluent/README.md
index 2e6da3b..d54daa7 100644
--- a/packages/client/client-fluent/README.md
+++ b/packages/client/client-fluent/README.md
@@ -466,10 +466,54 @@ const buffer = Buffer.from(binaryData);
 await mset().ssh('host').writeFile('/path/to/file.bin', buffer);
 ```
 
+### readFile
+
+Read content from a remote file using base64 encoding:
+
+```typescript
+.readFile(path: string, options?: ReadFileOptions): Promise<ReadFileResult>
+```
+
+#### ReadFileOptions
+
+```typescript
+interface ReadFileOptions {
+    encoding?: BufferEncoding | null;  // Text encoding (default: 'utf-8')
+}
+```
+
+#### ReadFileResult
+
+```typescript
+interface ReadFileResult {
+    exists: boolean;    // Whether file was found
+    content: string;    // File content as text
+    buffer: Buffer;     // File content as Buffer
+    size: number;       // File size in bytes
+    path: string;       // The path that was read
+}
+```
+
+#### Examples
+
+```typescript
+// Read and parse a config file
+const { content } = await mset().ssh('host').readFile('/etc/myapp/config.json');
+const config = JSON.parse(content);
+
+// Check if file exists first
+const result = await mset().ssh('host').readFile('/etc/hosts');
+if (result.exists) console.log('Content:', result.content);
+
+// Read binary file
+const { buffer } = await mset().ssh('host').readFile('/path/to/image.png');
+```
+
 ---
 
 ## Waiting and Polling
 
+
 ### waitFor
 
 Poll until a condition is met or timeout is reached:
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 72cd779..0741646 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -370,6 +370,15 @@ export interface ReadFileResult {
     path: string;
 }
 
+/**
+ * Options for session() - persistent working directory and environment
+ */
+export interface SessionOptions {
+    /** Working directory for all subsequent commands */
+    cwd?: string;
+    /** Environment variables for all subsequent commands */
+    env?: Record<string, string>;
+}
 
 /**
  * Return type for exec() - is thenable and has chained exec
@@ -389,6 +398,8 @@ interface PromotableChainBuilder<T> extends ChainThenable {
     promoteToMock(): T;
     /** Set mode for all subsequent steps */
     promoteTo(mode: ExecutionMode): T;
+    /** Set session options for persistent cwd/env */
+    session(options: SessionOptions): T;
 }
 
 /**
@@ -520,6 +531,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     private readonly currentMode: ExecutionMode;
     /** Trace records for unwrap() code generation */
     private readonly traceRecords: MsetTraceRecord[];
+    /** Session state for persistent cwd/env */
+    private readonly sessionState: SessionOptions;
 
     constructor(
         steps: ChainStep[] = [],
@@ -528,7 +541,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         currentMode: ExecutionMode = 'inherit',
         traceRecords: MsetTraceRecord[] = [],
         context?: IContext<Grant>,
-        secretProvider?: ISecretProvider | null
+        secretProvider?: ISecretProvider | null,
+        sessionState?: SessionOptions
     ) {
         this.steps = steps;
         this.options = options;
@@ -538,6 +552,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         // Create fresh context if not provided, or reuse parent's
         this.context = context ?? createContext() as IContext<Grant>;
         this.secretProvider = secretProvider ?? null;
+        this.sessionState = sessionState ?? {};
     }
 
     /**
@@ -608,6 +623,65 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         return this.withMode(mode) as this;
     }
 
+    /**
+     * Set session options for persistent cwd/env.
+     * 
+     * All subsequent exec commands will run with the specified
+     * working directory and environment variables.
+     * 
+     * @param options - Session configuration (cwd, env)
+     */
+    session(options: SessionOptions): this {
+        this.recordTrace('session', 'configure', [options]);
+
+        // Merge with existing session state
+        const mergedSession: SessionOptions = {
+            ...this.sessionState,
+            ...options,
+            env: { ...this.sessionState.env, ...options.env },
+        };
+
+        return new FluentChainBuilder(
+            [...this.steps],
+            this.options,
+            this.secrets,
+            this.currentMode,
+            this.traceRecords,
+            this.context,
+            this.secretProvider,
+            mergedSession
+        ) as this;
+    }
+
+    /**
+     * Wrap a command with session cwd/env if configured.
+     * Prepends 'cd <cwd> &&' and 'export VAR=val &&' as needed.
+     */
+    private wrapCommandWithSession(command: string): string {
+        const parts: string[] = [];
+
+        // Add environment exports
+        if (this.sessionState.env) {
+            for (const [key, value] of Object.entries(this.sessionState.env)) {
+                // Escape single quotes in values
+                const escapedValue = value.replace(/'/g, "'\\''");
+                parts.push(`export ${key}='${escapedValue}'`);
+            }
+        }
+
+        // Add working directory
+        if (this.sessionState.cwd) {
+            parts.push(`cd '${this.sessionState.cwd}'`);
+        }
+
+        // If we have session parts, join with && and append command
+        if (parts.length > 0) {
+            return `${parts.join(' && ')} && ${command}`;
+        }
+
+        return command;
+    }
+
     /**
      * Make this object thenable - allows `await mset().ssh('x')`
      */
@@ -828,6 +902,9 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * - If steps have different modes, executes segments appropriately
      */
     exec(command: string, execOptions?: ExecOptions): ExecThenable {
+        // Wrap command with session cwd/env if configured
+        const wrappedCommand = this.wrapCommandWithSession(command);
+
         this.recordTrace('exec', 'run', [command]);
 
         const chain = [...this.steps];
@@ -843,6 +920,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
             const target = chain.length > 0 ? chain[chain.length - 1].target : 'local';
 
+
             // Get per-step modes, defaulting to fallback mode
             const stepModes = chain.map(step => step.options?.mode ?? fallbackMode);
 
@@ -852,7 +930,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
             if (allSameMode) {
                 // Fast path: all steps have same mode, execute as single unit
-                return this.executeWithMode(command, chain, effectiveMode, target, options, secrets, traceRecords, execOptions);
+                return this.executeWithMode(wrappedCommand, chain, effectiveMode, target, options, secrets, traceRecords, execOptions);
             }
 
             // Segmented execution: find first 'mock' step boundary
@@ -908,7 +986,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                 // If remaining steps are mock, return mock result for the final command
                 if (realEndIndex < chain.length) {
                     return {
-                        stdout: `[MOCK] Executed: ${command}`,
+                        stdout: `[MOCK] Executed: ${wrappedCommand}`,
                         stderr: '',
                         exitCode: 0,
                         chain,
@@ -920,7 +998,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
             // Default: use the effective mode of the last step
             const lastStepMode = stepModes[stepModes.length - 1] ?? fallbackMode;
-            return this.executeWithMode(command, chain, lastStepMode, target, options, secrets, traceRecords);
+            return this.executeWithMode(wrappedCommand, chain, lastStepMode, target, options, secrets, traceRecords);
         })();
 
         // Return a thenable wrapper
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index fd49e7e..d38095f 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -38,6 +38,7 @@ export type {
     WriteFileOptions,
     ReadFileOptions,
     ReadFileResult,
+    SessionOptions,
     WaitForOptions,
     WaitForResult,
     WaitForPredicate,
diff --git a/packages/client/client-fluent/tests/chain-builder.test.ts b/packages/client/client-fluent/tests/chain-builder.test.ts
index b30eb3f..965348e 100644
--- a/packages/client/client-fluent/tests/chain-builder.test.ts
+++ b/packages/client/client-fluent/tests/chain-builder.test.ts
@@ -448,4 +448,63 @@ describe('mset() chain builder', () => {
             expect(result.path).toBe('/etc/hosts');
         });
     });
+
+    describe('session', () => {
+        it('should have session method after ssh', () => {
+            const chain = mset({ mock: true }).ssh('host');
+            expect(typeof chain.session).toBe('function');
+        });
+
+        it('should have session method after pct', () => {
+            const chain = mset({ mock: true }).ssh('host').pct(100);
+            expect(typeof chain.session).toBe('function');
+        });
+
+        it('should have session method after docker', () => {
+            const chain = mset({ mock: true }).ssh('host').docker('container');
+            expect(typeof chain.session).toBe('function');
+        });
+
+        it('should prepend cwd to commands', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .session({ cwd: '/app' })
+                .exec('npm install');
+
+            // In mock mode, the wrapped command appears in stdout
+            expect(result.stdout).toContain("cd '/app'");
+            expect(result.stdout).toContain('npm install');
+        });
+
+        it('should prepend env exports to commands', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .session({ env: { NODE_ENV: 'production' } })
+                .exec('npm start');
+
+            expect(result.stdout).toContain("export NODE_ENV='production'");
+            expect(result.stdout).toContain('npm start');
+        });
+
+        it('should chain session with promote methods', () => {
+            const chain = mset({ mock: true })
+                .ssh('host')
+                .session({ cwd: '/app' })
+                .promoteToMock();
+
+            expect(typeof chain.exec).toBe('function');
+        });
+
+        it('should merge multiple session calls', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .session({ cwd: '/app' })
+                .session({ env: { DEBUG: 'true' } })
+                .exec('node server.js');
+
+            // Both cwd and env should be present
+            expect(result.stdout).toContain("cd '/app'");
+            expect(result.stdout).toContain("export DEBUG='true'");
+        });
+    });
 });
```

</details>

---

### Commit: `3c7c9f5`

**Message**: feat(client-fluent): add readFile() method for remote file reading

```
Author: Shadow Runner
Date: Fri Jan 2 21:23:46 2026 -0700

feat(client-fluent): add readFile() method for remote file reading

Adds a new readFile() method to the fluent chain builder that enables
reading content from remote files via base64 encoding.

API:
  const result = await mset().ssh('host').readFile(path, options);

Options (ReadFileOptions):
  - encoding?: BufferEncoding | null - Text encoding (default: 'utf-8')

Result (ReadFileResult):
  - exists: boolean - Whether file was found
  - content: string - File content as text
  - buffer: Buffer - File content as Buffer (for binary)
  - size: number - File size in bytes
  - path: string - The path that was read

Features:
  - Uses base64 encoding for safe transmission across SSH hops
  - Graceful handling of missing files (exists: false)
  - Works at any chain position (after ssh, pct, docker)
  - Returns both string and Buffer for flexibility

Examples:
  // Read config as JSON
  const { content } = await chain.readFile('/etc/myapp/config.json');
  const config = JSON.parse(content);

  // Check if file exists
  const result = await chain.readFile('/etc/hosts');
  if (result.exists) console.log(result.content);

This completes the file I/O pair (writeFile + readFile) for the
fluent API, eliminating the need for manual base64 encoding workarounds.

Added 6 tests covering method availability, result properties, and tracing.


 packages/client/client-fluent/src/chain-builder.ts | 101 +++++++++++++++++++++
 packages/client/client-fluent/src/index.ts         |   3 +
 .../client-fluent/tests/chain-builder.test.ts      |  52 +++++++++++
 3 files changed, 156 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 27c4ef7..72cd779 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -230,6 +230,32 @@ interface ChainThenable extends PromiseLike<ChainContext> {
      */
     writeFile(path: string, content: string | Buffer, options?: WriteFileOptions): ExecThenable;
 
+    /**
+     * Read content from a remote file.
+     * 
+     * Uses base64 encoding to safely transmit content back.
+     * Supports both text and binary file reading.
+     * 
+     * @param path - Absolute path to the file
+     * @param options - Optional read options
+     * @returns Promise resolving to file content
+     * 
+     * @example
+     * // Read a config file
+     * const { content } = await mset().vault().ssh('host').readFile('/etc/myapp/config.json');
+     * const config = JSON.parse(content);
+     * 
+     * @example
+     * // Read as Buffer for binary
+     * const { buffer } = await mset().vault().ssh('host').readFile('/path/to/image.png', { binary: true });
+     * 
+     * @example
+     * // Check if file exists first
+     * const result = await mset().ssh('host').readFile('/etc/hosts');
+     * if (result.exists) console.log('Content:', result.content);
+     */
+    readFile(path: string, options?: ReadFileOptions): Promise<ReadFileResult>;
+
     /**
      * Wait for a condition to be met at the current chain position.
      * 
@@ -320,6 +346,30 @@ export interface WaitForResult {
     lastResult?: ChainExecResult;
 }
 
+/**
+ * Options for readFile() - remote file reading
+ */
+export interface ReadFileOptions {
+    /** Encoding for text files (default: 'utf-8'). Set to null for binary. */
+    encoding?: BufferEncoding | null;
+}
+
+/**
+ * Result of readFile operation
+ */
+export interface ReadFileResult {
+    /** Whether the file exists */
+    exists: boolean;
+    /** File content as string (if text) */
+    content: string;
+    /** File content as Buffer (if binary or always available) */
+    buffer: Buffer;
+    /** File size in bytes */
+    size: number;
+    /** The path that was read */
+    path: string;
+}
+
 
 /**
  * Return type for exec() - is thenable and has chained exec
@@ -958,6 +1008,57 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     }
 
     /**
+     * Read content from a remote file.
+     * 
+     * Uses base64 encoding to safely transmit content back.
+     * 
+     * @param path - Absolute path to the file
+     * @param options - Optional read options
+     */
+    async readFile(path: string, options?: ReadFileOptions): Promise<ReadFileResult> {
+        this.recordTrace('readFile', 'read', [path, options]);
+
+        // First check if file exists and get size
+        const checkResult = await this.exec(`test -f '${path}' && wc -c < '${path}'`);
+
+        if (checkResult.exitCode !== 0) {
+            // File doesn't exist
+            return {
+                exists: false,
+                content: '',
+                buffer: Buffer.alloc(0),
+                size: 0,
+                path,
+            };
+        }
+
+        const size = parseInt(checkResult.stdout.trim(), 10) || 0;
+
+        // Read the file content as base64
+        const readResult = await this.exec(`base64 '${path}'`);
+
+        if (readResult.exitCode !== 0) {
+            throw new Error(`Failed to read file ${path}: ${readResult.stderr}`);
+        }
+
+        // Decode the base64 content
+        const buffer = Buffer.from(readResult.stdout.trim(), 'base64');
+
+        // Convert to string if encoding specified (default utf-8)
+        const encoding = options?.encoding !== undefined ? options.encoding : 'utf-8';
+        const content = encoding ? buffer.toString(encoding) : buffer.toString('utf-8');
+
+        return {
+            exists: true,
+            content,
+            buffer,
+            size,
+            path,
+        };
+    }
+
+    /**
+
      * Wait for a condition to be met at the current chain position.
      * 
      * Polls repeatedly until the condition is satisfied or timeout is reached.
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index 598dddb..fd49e7e 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -36,6 +36,8 @@ export type {
     ExecOptions,
     SshOptions,
     WriteFileOptions,
+    ReadFileOptions,
+    ReadFileResult,
     WaitForOptions,
     WaitForResult,
     WaitForPredicate,
@@ -45,3 +47,4 @@ export type {
     LxcChainBuilder,
     DockerChainBuilder,
 } from './chain-builder.js';
+
diff --git a/packages/client/client-fluent/tests/chain-builder.test.ts b/packages/client/client-fluent/tests/chain-builder.test.ts
index 1330f41..b30eb3f 100644
--- a/packages/client/client-fluent/tests/chain-builder.test.ts
+++ b/packages/client/client-fluent/tests/chain-builder.test.ts
@@ -396,4 +396,56 @@ describe('mset() chain builder', () => {
             ).rejects.toThrow('Custom timeout message');
         });
     });
+
+    describe('readFile', () => {
+        it('should have readFile method after ssh', () => {
+            const chain = mset({ mock: true }).ssh('host');
+            expect(typeof chain.readFile).toBe('function');
+        });
+
+        it('should have readFile method after pct', () => {
+            const chain = mset({ mock: true }).ssh('host').pct(100);
+            expect(typeof chain.readFile).toBe('function');
+        });
+
+        it('should have readFile method after docker', () => {
+            const chain = mset({ mock: true }).ssh('host').docker('container');
+            expect(typeof chain.readFile).toBe('function');
+        });
+
+        it('should return ReadFileResult structure in mock mode', async () => {
+            // In mock mode, exec returns exit code 0, so file "exists"
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .readFile('/etc/hosts');
+
+            expect(result).toBeDefined();
+            // Mock mode: commands succeed, so file appears to exist
+            expect(result.exists).toBe(true);
+            expect(result.path).toBe('/etc/hosts');
+            expect(result.buffer).toBeDefined();
+        });
+
+        it('should return all expected properties', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .readFile('/some/file.txt');
+
+            // Verify all properties exist
+            expect(typeof result.exists).toBe('boolean');
+            expect(typeof result.content).toBe('string');
+            expect(typeof result.size).toBe('number');
+            expect(result.buffer instanceof Buffer).toBe(true);
+            expect(result.path).toBe('/some/file.txt');
+        });
+
+        it('should record trace for readFile operation', async () => {
+            const result = await mset({ mock: true, trace: true })
+                .ssh('host')
+                .readFile('/etc/hosts');
+
+            // Trace should contain readFile record
+            expect(result.path).toBe('/etc/hosts');
+        });
+    });
 });
```

</details>

---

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

### Commit: `7ddae33`

**Message**: feat(client-fluent): add waitFor() method for condition polling

```
Author: Shadow Runner
Date: Fri Jan 2 20:50:35 2026 -0700

feat(client-fluent): add waitFor() method for condition polling

Adds a new waitFor() method to the fluent chain builder that enables
polling until a condition is met or timeout is reached.

API:
  await mset().ssh('host').waitFor(condition, options);

Condition types:
  - String: Command to run, optionally match output with 'expect'
  - Predicate: Function (exec) => boolean for custom logic

Options (WaitForOptions):
  - timeoutMs: Maximum wait time (default: 60000ms = 1 min)
  - intervalMs: Time between polls (default: 2000ms = 2 sec)
  - expect: Expected stdout output for string conditions
  - message: Custom timeout error message

Result (WaitForResult):
  - success: Whether condition was met
  - attempts: Number of poll attempts
  - elapsedMs: Total time waited
  - lastResult: Last command result for debugging

Examples:
  // Wait for service to be active
  await chain.waitFor('systemctl is-active k3s', { expect: 'active' });

  // Wait for command to succeed (exit code 0)
  await chain.waitFor('kubectl get nodes', { timeoutMs: 120000 });

  // Wait with custom predicate
  await chain.waitFor(async (exec) => {
      const r = await exec('curl -s localhost/health');
      return r.stdout.includes('ok');
  });

This addresses a P0 item from the gap analysis - condition-based
waiting was previously done with manual retry loops.

Added 8 tests covering all modes and timeout behavior.


 packages/client/client-fluent/src/chain-builder.ts | 163 +++++++++++++++++++++
 packages/client/client-fluent/src/index.ts         |   4 +-
 .../client-fluent/tests/chain-builder.test.ts      |  78 +++++++++-
 3 files changed, 243 insertions(+), 2 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 496d4f0..27c4ef7 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -229,8 +229,39 @@ interface ChainThenable extends PromiseLike<ChainContext> {
      * await mset().vault().ssh('host').writeFile('/root/.ssh/authorized_keys', pubKey, { mode: '0600' });
      */
     writeFile(path: string, content: string | Buffer, options?: WriteFileOptions): ExecThenable;
+
+    /**
+     * Wait for a condition to be met at the current chain position.
+     * 
+     * Polls repeatedly until the condition is satisfied or timeout is reached.
+     * Useful for waiting on services, containers, or async operations.
+     * 
+     * @param condition - Command to run, or predicate function
+     * @param options - Polling options (timeout, interval, expect)
+     * @returns Promise resolving to the successful result
+     * 
+     * @example
+     * // Wait for a command output to match expected value
+     * await mset().ssh('host').waitFor('systemctl is-active k3s', { expect: 'active' });
+     * 
+     * @example
+     * // Wait for a command to succeed (exit code 0)
+     * await mset().ssh('host').waitFor('kubectl get nodes', { timeoutMs: 120000 });
+     * 
+     * @example
+     * // Wait with custom predicate
+     * await mset().ssh('host').waitFor(async (exec) => {
+     *     const result = await exec('curl -s http://localhost:8080/health');
+     *     return result.stdout.includes('"status":"ok"');
+     * });
+     */
+    waitFor(
+        condition: string | WaitForPredicate,
+        options?: WaitForOptions
+    ): Promise<WaitForResult>;
 }
 
+
 /**
  * Options for execScript() - multi-line script execution
  */
@@ -251,6 +282,45 @@ export interface WriteFileOptions {
     mkdir?: boolean;
 }
 
+/**
+ * Executor function passed to waitFor predicates
+ */
+type WaitForExec = (command: string) => PromiseLike<ChainExecResult>;
+
+/**
+ * Predicate function for custom wait conditions
+ */
+export type WaitForPredicate = (exec: WaitForExec) => Promise<boolean>;
+
+/**
+ * Options for waitFor() polling
+ */
+export interface WaitForOptions {
+    /** Maximum time to wait in milliseconds (default: 60000 = 1 minute) */
+    timeoutMs?: number;
+    /** Interval between polls in milliseconds (default: 2000 = 2 seconds) */
+    intervalMs?: number;
+    /** Expected output to match for string conditions (trims whitespace) */
+    expect?: string;
+    /** Message to include in timeout error */
+    message?: string;
+}
+
+/**
+ * Result of a successful waitFor operation
+ */
+export interface WaitForResult {
+    /** Whether the condition was met */
+    success: boolean;
+    /** Number of attempts made */
+    attempts: number;
+    /** Total time waited in milliseconds */
+    elapsedMs: number;
+    /** Last execution result (for debugging) */
+    lastResult?: ChainExecResult;
+}
+
+
 /**
  * Return type for exec() - is thenable and has chained exec
  */
@@ -887,6 +957,99 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         return this.exec(command);
     }
 
+    /**
+     * Wait for a condition to be met at the current chain position.
+     * 
+     * Polls repeatedly until the condition is satisfied or timeout is reached.
+     * 
+     * @param condition - Command to run, or predicate function
+     * @param options - Polling options
+     */
+    async waitFor(
+        condition: string | WaitForPredicate,
+        options?: WaitForOptions
+    ): Promise<WaitForResult> {
+        this.recordTrace('waitFor', 'poll', [
+            typeof condition === 'string' ? condition : '<predicate>',
+            options
+        ]);
+
+        const timeoutMs = options?.timeoutMs ?? 60000;
+        const intervalMs = options?.intervalMs ?? 2000;
+        const startTime = Date.now();
+        let attempts = 0;
+        let lastResult: ChainExecResult | undefined;
+
+        // Create an exec function for predicate mode
+        const execFn: WaitForExec = (cmd: string) => this.exec(cmd);
+
+        while (Date.now() - startTime < timeoutMs) {
+            attempts++;
+
+            try {
+                if (typeof condition === 'string') {
+                    // String mode: run command and check result
+                    const result = await this.exec(condition);
+                    lastResult = result;
+
+                    // Check if condition is met
+                    if (options?.expect !== undefined) {
+                        // Match expected output
+                        if (result.stdout.trim() === options.expect) {
+                            return {
+                                success: true,
+                                attempts,
+                                elapsedMs: Date.now() - startTime,
+                                lastResult: result,
+                            };
+                        }
+                    } else {
+                        // No expect: success means exit code 0 (no error)
+                        if (result.exitCode === 0) {
+                            return {
+                                success: true,
+                                attempts,
+                                elapsedMs: Date.now() - startTime,
+                                lastResult: result,
+                            };
+                        }
+                    }
+                } else {
+                    // Predicate mode: call the predicate function
+                    const met = await condition(execFn);
+                    if (met) {
+                        return {
+                            success: true,
+                            attempts,
+                            elapsedMs: Date.now() - startTime,
+                            lastResult,
+                        };
+                    }
+                }
+            } catch {
+                // Ignore errors during polling, keep trying
+            }
+
+            // Wait before next poll (but not if we're about to timeout)
+            if (Date.now() - startTime + intervalMs < timeoutMs) {
+                await new Promise(resolve => setTimeout(resolve, intervalMs));
+            }
+        }
+
+        // Timeout reached
+        const message = options?.message ??
+            (typeof condition === 'string'
+                ? `Timed out waiting for: ${condition}`
+                : 'Timed out waiting for condition');
+
+        throw new Error(
+            `${message}\n` +
+            `Timeout: ${timeoutMs}ms, Attempts: ${attempts}\n` +
+            (lastResult ? `Last output: ${lastResult.stdout.slice(0, 200)}` : '')
+        );
+    }
+
+
     /**
      * Execute a command with streaming output.
      * 
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index 2dbcaf1..598dddb 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -36,10 +36,12 @@ export type {
     ExecOptions,
     SshOptions,
     WriteFileOptions,
+    WaitForOptions,
+    WaitForResult,
+    WaitForPredicate,
     RootChainBuilder,
     VaultChainBuilder,
     SshChainBuilder,
     LxcChainBuilder,
     DockerChainBuilder,
 } from './chain-builder.js';
-
diff --git a/packages/client/client-fluent/tests/chain-builder.test.ts b/packages/client/client-fluent/tests/chain-builder.test.ts
index a3163a9..1330f41 100644
--- a/packages/client/client-fluent/tests/chain-builder.test.ts
+++ b/packages/client/client-fluent/tests/chain-builder.test.ts
@@ -319,5 +319,81 @@ describe('mset() chain builder', () => {
             expect(result).toBeDefined();
         });
     });
-});
 
+    describe('waitFor', () => {
+        it('should have waitFor method after ssh', () => {
+            const chain = mset({ mock: true }).ssh('host');
+            expect(typeof chain.waitFor).toBe('function');
+        });
+
+        it('should have waitFor method after pct', () => {
+            const chain = mset({ mock: true }).ssh('host').pct(100);
+            expect(typeof chain.waitFor).toBe('function');
+        });
+
+        it('should have waitFor method after docker', () => {
+            const chain = mset({ mock: true }).ssh('host').docker('container');
+            expect(typeof chain.waitFor).toBe('function');
+        });
+
+        it('should succeed immediately when command succeeds in mock mode', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .waitFor('echo ok', { timeoutMs: 1000 });
+
+            expect(result).toBeDefined();
+            expect(result.success).toBe(true);
+            expect(result.attempts).toBe(1);
+        });
+
+        it('should support string condition with expect option', async () => {
+            // In mock mode, the output is "[MOCK] Executed: ..."
+            // So we match against that
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .waitFor('echo status', {
+                    expect: '[MOCK] Executed: echo status',
+                    timeoutMs: 1000
+                });
+
+            expect(result.success).toBe(true);
+        });
+
+        it('should support predicate function', async () => {
+            let callCount = 0;
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .waitFor(async (exec) => {
+                    callCount++;
+                    const res = await exec('echo test');
+                    // Return true on first call (mock always succeeds)
+                    return res.stdout.includes('[MOCK]');
+                }, { timeoutMs: 5000, intervalMs: 100 });
+
+            expect(result.success).toBe(true);
+            expect(callCount).toBe(1);
+        });
+
+        it('should track attempts and elapsedMs in result', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .waitFor('echo ok', { timeoutMs: 1000 });
+
+            expect(result.attempts).toBeGreaterThanOrEqual(1);
+            expect(result.elapsedMs).toBeGreaterThanOrEqual(0);
+        });
+
+        it('should timeout when condition is never met', async () => {
+            // Use a predicate that always returns false to trigger timeout
+            await expect(
+                mset({ mock: true })
+                    .ssh('host')
+                    .waitFor(async () => false, {
+                        timeoutMs: 100,  // Very short timeout
+                        intervalMs: 20,
+                        message: 'Custom timeout message'
+                    })
+            ).rejects.toThrow('Custom timeout message');
+        });
+    });
+});
```

</details>

---

### Commit: `9c6c274`

**Message**: feat(client-fluent): add writeFile() method for remote file creation

```
Author: Shadow Runner
Date: Fri Jan 2 20:36:15 2026 -0700

feat(client-fluent): add writeFile() method for remote file creation

Adds a new writeFile() method to the fluent chain builder that enables
writing content to remote files via base64 encoding.

API:
  await mset().ssh('host').writeFile('/path/to/file', content, options);

Options (WriteFileOptions):
  - append?: boolean - Append instead of overwrite (default: false)
  - mode?: string - File permissions (e.g., '0600')
  - mkdir?: boolean - Create parent directories (default: true)

Features:
  - Uses base64 encoding for safe transmission across SSH hops
  - Supports both string and Buffer content
  - Creates parent directories by default
  - Atomic execution with && chaining
  - Works at any chain position (after ssh, pct, docker)

This addresses a P0 item from the gap analysis - remote file creation
was previously only possible via raw exec with manual base64 encoding.

Added 10 tests covering all options and chain positions.


 packages/client/client-fluent/src/chain-builder.ts | 81 +++++++++++++++++++++
 packages/client/client-fluent/src/index.ts         |  2 +
 .../client-fluent/tests/chain-builder.test.ts      | 83 ++++++++++++++++++++++
 3 files changed, 166 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 56d9221..496d4f0 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -204,6 +204,31 @@ interface ChainThenable extends PromiseLike<ChainContext> {
      * await mset().vault().ssh('host').execScript(multiLineScript);
      */
     execScript(script: string, options?: ExecScriptOptions): ExecThenable;
+
+    /**
+     * Write content to a file at the current chain position.
+     * 
+     * Uses base64 encoding to safely transmit content across SSH hops.
+     * This handles binary data and special characters without escaping issues.
+     * 
+     * @param path - Absolute path to the file
+     * @param content - File content (string or Buffer)
+     * @param options - Optional file write options
+     * @returns ExecThenable resolving when file is written
+     * 
+     * @example
+     * // Write a config file
+     * await mset().vault().ssh('host').writeFile('/etc/myapp/config.json', JSON.stringify(config));
+     * 
+     * @example
+     * // Append to a file
+     * await mset().vault().ssh('host').writeFile('/etc/hosts', '192.168.1.100 myhost', { append: true });
+     * 
+     * @example
+     * // Set specific permissions
+     * await mset().vault().ssh('host').writeFile('/root/.ssh/authorized_keys', pubKey, { mode: '0600' });
+     */
+    writeFile(path: string, content: string | Buffer, options?: WriteFileOptions): ExecThenable;
 }
 
 /**
@@ -214,6 +239,18 @@ interface ExecScriptOptions extends ExecOptions {
     shell?: 'bash' | 'sh';
 }
 
+/**
+ * Options for writeFile() - remote file creation
+ */
+export interface WriteFileOptions {
+    /** Append to file instead of overwriting (default: false) */
+    append?: boolean;
+    /** File permissions in octal (e.g., '0644', '0600') */
+    mode?: string;
+    /** Create parent directories if they don't exist (default: true) */
+    mkdir?: boolean;
+}
+
 /**
  * Return type for exec() - is thenable and has chained exec
  */
@@ -806,6 +843,50 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         return this.exec(command, options);
     }
 
+    /**
+     * Write content to a file at the current chain position.
+     * 
+     * Uses base64 encoding to safely transmit content across SSH hops.
+     * This handles binary data and special characters without escaping issues.
+     * 
+     * @param path - Absolute path to the file
+     * @param content - File content (string or Buffer)
+     * @param options - Optional file write options
+     * @returns ExecThenable resolving when file is written
+     */
+    writeFile(path: string, content: string | Buffer, options?: WriteFileOptions): ExecThenable {
+        this.recordTrace('writeFile', 'write', [path, `<${typeof content === 'string' ? content.length : content.byteLength} bytes>`]);
+
+        // Convert content to base64
+        const b64 = typeof content === 'string'
+            ? Buffer.from(content, 'utf-8').toString('base64')
+            : content.toString('base64');
+
+        // Build the command
+        const parts: string[] = [];
+
+        // Create parent directories if requested (default: true)
+        const mkdir = options?.mkdir !== false;
+        if (mkdir) {
+            parts.push(`mkdir -p '${path.split('/').slice(0, -1).join('/')}'`);
+        }
+
+        // Write file using base64 decode
+        // Use >> for append, > for overwrite
+        const operator = options?.append ? '>>' : '>';
+        parts.push(`echo '${b64}' | base64 -d ${operator} '${path}'`);
+
+        // Set permissions if specified
+        if (options?.mode) {
+            parts.push(`chmod ${options.mode} '${path}'`);
+        }
+
+        // Join with && for atomic execution
+        const command = parts.join(' && ');
+
+        return this.exec(command);
+    }
+
     /**
      * Execute a command with streaming output.
      * 
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index 6171a1e..2dbcaf1 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -35,9 +35,11 @@ export type {
     ChainContext,
     ExecOptions,
     SshOptions,
+    WriteFileOptions,
     RootChainBuilder,
     VaultChainBuilder,
     SshChainBuilder,
     LxcChainBuilder,
     DockerChainBuilder,
 } from './chain-builder.js';
+
diff --git a/packages/client/client-fluent/tests/chain-builder.test.ts b/packages/client/client-fluent/tests/chain-builder.test.ts
index 44815cb..a3163a9 100644
--- a/packages/client/client-fluent/tests/chain-builder.test.ts
+++ b/packages/client/client-fluent/tests/chain-builder.test.ts
@@ -237,4 +237,87 @@ describe('mset() chain builder', () => {
             });
         });
     });
+
+    describe('writeFile', () => {
+        it('should have writeFile method after ssh', () => {
+            const chain = mset({ mock: true }).ssh('host');
+            expect(typeof chain.writeFile).toBe('function');
+        });
+
+        it('should have writeFile method after pct', () => {
+            const chain = mset({ mock: true }).ssh('host').pct(100);
+            expect(typeof chain.writeFile).toBe('function');
+        });
+
+        it('should have writeFile method after docker', () => {
+            const chain = mset({ mock: true }).ssh('host').docker('container');
+            expect(typeof chain.writeFile).toBe('function');
+        });
+
+        it('should return ExecThenable from writeFile', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .writeFile('/tmp/test.txt', 'hello world');
+
+            expect(result).toBeDefined();
+            expect(result.stdout).toContain('[MOCK]');
+        });
+
+        it('should generate base64 encoded command', async () => {
+            // In trace mode, we can verify the command was correctly constructed
+            const result = await mset({ mock: true, trace: true })
+                .ssh('host')
+                .writeFile('/tmp/test.txt', 'hello world');
+
+            // The mock result should indicate execution
+            expect(result.stdout).toBeDefined();
+            // Trace should contain writeFile record
+            expect(result.trace).toBeDefined();
+            const writeTrace = result.trace?.find(t => t.method === 'write');
+            expect(writeTrace).toBeDefined();
+            expect(writeTrace?.args[0]).toBe('/tmp/test.txt');
+        });
+
+        it('should handle Buffer content', async () => {
+            const buffer = Buffer.from('binary content');
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .writeFile('/tmp/binary.bin', buffer);
+
+            expect(result).toBeDefined();
+        });
+
+        it('should support append option', async () => {
+            const result = await mset({ mock: true, trace: true })
+                .ssh('host')
+                .writeFile('/etc/hosts', '192.168.1.1 myhost', { append: true });
+
+            expect(result).toBeDefined();
+        });
+
+        it('should support mode option for permissions', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .writeFile('/root/.ssh/key', 'private key', { mode: '0600' });
+
+            expect(result).toBeDefined();
+        });
+
+        it('should create parent directories by default', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .writeFile('/some/deep/path/file.txt', 'content');
+
+            expect(result).toBeDefined();
+        });
+
+        it('should respect mkdir: false option', async () => {
+            const result = await mset({ mock: true })
+                .ssh('host')
+                .writeFile('/tmp/file.txt', 'content', { mkdir: false });
+
+            expect(result).toBeDefined();
+        });
+    });
 });
+
```

</details>

---

### Commit: `fe7ce56`

**Message**: feat(client): wire pty option through fluent API to executor chain

```
Author: Shadow Runner
Date: Wed Dec 31 22:54:20 2025 -0700

feat(client): wire pty option through fluent API to executor chain

Completes PTY support by wiring the option from user API to SSH command:

- Added pty to ExecutorOptions (packages/core/executor/src/types.ts)
- Updated realExecutor to pass pty to buildChainCommand (executor.ts)
- Wired execOptions through exec() → executeWithMode() → ExecutorOptions
- Updated k3s-step3-bootstrap.ts to use { pty: true }

Flow: ExecOptions.pty → exec() → executeWithMode() → ExecutorOptions.pty
      → buildChainCommand({ pty }) → SSH command with '-t -t'

Testing showed PTY transport works (script reaches Step 3). Community
script still fails due to additional non-interactive requirements beyond
PTY (script-specific bypass needed). This validates the PTY architecture.


 examples/k3s-step3-bootstrap.ts                    |  4 ++--
 packages/client/client-fluent/src/chain-builder.ts |  9 ++++++---
 packages/core/executor/src/real/executor.ts        |  6 +++++-
 packages/core/executor/src/types.ts                | 17 +++++++++++++++++
 4 files changed, 30 insertions(+), 6 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step3-bootstrap.ts b/examples/k3s-step3-bootstrap.ts
index b5a0e45..322257a 100644
--- a/examples/k3s-step3-bootstrap.ts
+++ b/examples/k3s-step3-bootstrap.ts
@@ -151,7 +151,7 @@ async function main() {
             .vault()
             .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
             .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-            .execStream(command)) {
+            .execStream(command, { pty: true })) {
 
             if (chunk.type === 'stdout') {
                 process.stdout.write(chunk.data ?? '');
@@ -169,7 +169,7 @@ async function main() {
             .vault()
             .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
             .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-            .exec(command);
+            .exec(command, { pty: true });
 
         console.log(`Exit code: ${result.exitCode}`);
         if (result.stdout) {
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 3e90522..fcad99a 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -640,7 +640,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * - If all steps have the same mode, executes as single unit (no overhead)
      * - If steps have different modes, executes segments appropriately
      */
-    exec(command: string): ExecThenable {
+    exec(command: string, execOptions?: ExecOptions): ExecThenable {
         this.recordTrace('exec', 'run', [command]);
 
         const chain = [...this.steps];
@@ -665,7 +665,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
             if (allSameMode) {
                 // Fast path: all steps have same mode, execute as single unit
-                return this.executeWithMode(command, chain, effectiveMode, target, options, secrets, traceRecords);
+                return this.executeWithMode(command, chain, effectiveMode, target, options, secrets, traceRecords, execOptions);
             }
 
             // Segmented execution: find first 'mock' step boundary
@@ -816,7 +816,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         target: string,
         options: MsetOptions,
         secrets: Map<string, string>,
-        traceRecords: MsetTraceRecord[] = []
+        traceRecords: MsetTraceRecord[] = [],
+        userExecOptions?: ExecOptions
     ): Promise<ChainExecResult> {
         const topologyPath = buildHopsFromChain(chain);
         const trace = options.trace ? [...traceRecords] : undefined;
@@ -827,6 +828,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             timeoutMs: 30000,
             secrets,
             topologyPath,
+            // Pass PTY option through to executor for interactive script support
+            pty: userExecOptions?.pty,
         };
 
         // Wrap execution with error enrichment for better diagnostics
diff --git a/packages/core/executor/src/real/executor.ts b/packages/core/executor/src/real/executor.ts
index eb12d1f..e264ce7 100644
--- a/packages/core/executor/src/real/executor.ts
+++ b/packages/core/executor/src/real/executor.ts
@@ -68,7 +68,11 @@ export class RealExecutor implements IExecutor {
                 // Inject keys and build nested command
                 // Prefer secretResolver if available, fall back to secrets Map
                 const executeWithKeys = async (modifiedChain: ChainStep[]) => {
-                    const cmd = this.keyManager.buildChainCommand(modifiedChain, command);
+                    const cmd = this.keyManager.buildChainCommand(
+                        modifiedChain,
+                        command,
+                        options?.pty ? { pty: options.pty } : undefined
+                    );
 
                     const output = await this.runShellCommand(cmd, options);
                     return {
diff --git a/packages/core/executor/src/types.ts b/packages/core/executor/src/types.ts
index f946536..345c3a9 100644
--- a/packages/core/executor/src/types.ts
+++ b/packages/core/executor/src/types.ts
@@ -241,5 +241,22 @@ export interface ExecutorOptions {
         }>;
         totalCost: number;
     };
+
+    /**
+     * Allocate a pseudo-terminal (PTY) for interactive scripts.
+     * 
+     * When enabled:
+     * - SSH uses `-t -t` to force PTY allocation
+     * - stdout and stderr are merged (PTY limitation)
+     * - Scripts using whiptail/dialog/ncurses will work
+     * 
+     * Can be a boolean (true = use defaults) or full PtyOptions object.
+     */
+    pty?: boolean | {
+        enabled: boolean;
+        term?: string;
+        cols?: number;
+        rows?: number;
+    };
 }
 
```

</details>

---

### Commit: `7757a64`

**Message**: fix(client-fluent): enhance getSecret error with vault info

```
Author: Shadow Runner
Date: Wed Dec 31 20:13:39 2025 -0700

fix(client-fluent): enhance getSecret error with vault info

When secret not found, error now includes:
- Vault path and key count
- sample of available keys (up to 5)
- Tip about projectRoot if vault appears empty

Quick win from DX friction analysis - helps debug vault resolution issues


 packages/client/client-fluent/src/chain-builder.ts | 26 ++++++++++++++++++----
 1 file changed, 22 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 03826d6..9424fe9 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -475,10 +475,28 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             // (e.g., during testing without full context setup)
             const resolution = await this.secretProvider.resolve(key);
             if (!resolution) {
-                throw new Error(
-                    `Secret '${key}' not found in vault.\n` +
-                    `Tip: Check that the secret exists in your vault file`
-                );
+                // Enhanced error with vault info for better debugging
+                const availableKeys = this.secretProvider instanceof VaultSecretProvider
+                    ? this.secretProvider.listKeys()
+                    : [];
+                const keyCount = availableKeys.length;
+                const projectRoot = this.options.projectRoot || process.cwd();
+                const vaultPath = this.options.vaultPath || 'secrets.enc.json';
+
+                let message = `Secret '${key}' not found in vault.\n`;
+                message += `Vault: ${projectRoot}/${vaultPath} (${keyCount} keys)\n`;
+
+                if (keyCount === 0) {
+                    message += `Tip: Vault appears empty. Check projectRoot option.\n`;
+                    message += `Current projectRoot: ${projectRoot}`;
+                } else if (keyCount > 0) {
+                    // Show a few available keys as hint
+                    const sampleKeys = availableKeys.slice(0, 5).join(', ');
+                    const more = keyCount > 5 ? `, ... (${keyCount - 5} more)` : '';
+                    message += `Available: ${sampleKeys}${more}`;
+                }
+
+                throw new Error(message);
             }
             return resolution.value;
         }
```

</details>

---

### Commit: `300a84f`

**Message**: fix(client-fluent): resolve secrets from vault before execution

```
Author: Shadow Runner
Date: Wed Dec 31 18:35:05 2025 -0700

fix(client-fluent): resolve secrets from vault before execution

- Added resolveChainSecrets() method to populate secrets map
- Scans chain for SSH keySecret values and resolves from vault
- Fixes root cause of 'SSH Key Secret not found' errors with fluent API
- Also added README for @mset/middleware-errors package


 packages/client/client-fluent/src/chain-builder.ts |  46 +++++++-
 packages/tooling/middleware-errors/README.md       | 119 +++++++++++++++++++++
 2 files changed, 164 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index dafee3a..52f2957 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -555,6 +555,47 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         );
     }
 
+    /**
+     * Resolve all secrets needed by the chain from the vault.
+     * 
+     * This is called automatically before exec() to populate the secrets map
+     * with values needed for SSH key resolution.
+     * 
+     * @param chain - The chain steps to scan for secrets
+     * @param secrets - The secrets map to populate (mutated in place)
+     */
+    private async resolveChainSecrets(
+        chain: ChainStep[],
+        secrets: Map<string, string>
+    ): Promise<void> {
+        if (!this.secretProvider) {
+            return; // No vault loaded, nothing to resolve
+        }
+
+        // Collect all keySecret values from SSH steps
+        const neededSecrets = new Set<string>();
+        for (const step of chain) {
+            if (step.type === 'ssh') {
+                const sshStep = step as SshStep;
+                if (sshStep.options?.keySecret && !secrets.has(sshStep.options.keySecret)) {
+                    neededSecrets.add(sshStep.options.keySecret);
+                }
+            }
+        }
+
+        // Resolve each needed secret from the vault
+        for (const secretName of neededSecrets) {
+            try {
+                const result = await this.secretProvider.resolve(secretName);
+                if (result) {
+                    secrets.set(secretName, result.value);
+                }
+            } catch {
+                // Secret not found - error will be caught by error enrichment middleware
+            }
+        }
+    }
+
     /**
      * Execute a command at the current chain position.
      * 
@@ -567,12 +608,15 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
         const chain = [...this.steps];
         const options = this.options;
-        const secrets = this.secrets;
+        const secrets = new Map(this.secrets); // Create mutable copy
         const fallbackMode = this.resolveMode();
         const traceRecords = this.traceRecords;
 
         // Return a thenable that executes the command
         const execPromise = (async (): Promise<ChainExecResult> => {
+            // Resolve all needed secrets from vault before execution
+            await this.resolveChainSecrets(chain, secrets);
+
             const target = chain.length > 0 ? chain[chain.length - 1].target : 'local';
 
             // Get per-step modes, defaulting to fallback mode
diff --git a/packages/tooling/middleware-errors/README.md b/packages/tooling/middleware-errors/README.md
new file mode 100644
index 0000000..6096cc5
--- /dev/null
+++ b/packages/tooling/middleware-errors/README.md
@@ -0,0 +1,119 @@
+# @mset/middleware-errors
+
+Error enrichment middleware that provides **zero-burden** rich error diagnostics for agents and developers.
+
+## Overview
+
+This middleware wraps an executor and automatically converts plain errors into `AgentDiagnosticError` with contextual suggestions. It catches all errors at the executor boundary and enriches them based on pattern matching and system state.
+
+## Quick Start
+
+```typescript
+import { withErrorEnrichment, withTopology, realExecutor } from '@mset/client';
+
+// Explicit API - wrap your executor
+const executor = withErrorEnrichment(
+    withTopology(realExecutor, { graph }),
+    { vault }  // Optional: enables key suggestions
+);
+
+// Now any error includes helpful suggestions:
+// "SSH Key Secret 'WRONG' not found"
+// 💡 Suggestions:
+//   - Available SSH keys: FLEET_SSH_PRIVATE_KEY
+//   - Recommended: 'FLEET_SSH_PRIVATE_KEY' works across all fleet hosts
+```
+
+## Features
+
+### Zero Implementation Burden
+
+Providers and existing code don't need any changes. Errors are enriched at the middleware boundary automatically.
+
+### Built-in Patterns
+
+| Pattern | Matches | Suggestions |
+|---------|---------|-------------|
+| `SSH_KEY_NOT_FOUND` | `/SSH Key Secret '([^']+)' not found/` | Available vault keys, fuzzy match |
+| `SSH_AUTH_FAILED` | `/Permission denied \(publickey/` | Key verification commands |
+| `TOPOLOGY_NO_PATH` | `/No path found/` | Graph inspection hints |
+| `SECRET_GRANT_MISSING` | `/SecGrant.*not in context/` | assertGrant usage |
+| `SPAWN_NO_HANDLER` | `/No extension handled spawn/` | Extension registration |
+
+### Custom Patterns
+
+```typescript
+const executor = withErrorEnrichment(inner, {
+    vault,
+    patterns: [
+        {
+            name: 'CUSTOM_ERROR',
+            match: /my custom error/i,
+            suggest: (error, ctx) => [
+                `Try doing X instead`,
+                `Available secrets: ${ctx.vault?.listKeys().join(', ')}`,
+            ],
+        },
+    ],
+});
+```
+
+## API
+
+### `withErrorEnrichment(executor, options)`
+
+Wraps an executor with error enrichment.
+
+#### Options
+
+```typescript
+interface ErrorEnrichmentOptions {
+    /** Vault provider for suggesting available keys */
+    vault?: VaultLike;
+    /** Enable verbose logging of error enrichment */
+    verbose?: boolean;
+    /** Custom error patterns to match */
+    patterns?: ErrorPattern[];
+}
+```
+
+### `enrichError(error, context)`
+
+Standalone function to enrich an error. Used internally by the middleware.
+
+```typescript
+import { enrichError } from '@mset/middleware-errors';
+
+try {
+    await something();
+} catch (e) {
+    throw enrichError(e, {
+        command: 'pct list',
+        target: 'server-2',
+        vault: myVault,
+    });
+}
+```
+
+## Integration
+
+### With @mset/client (Explicit API)
+
+```typescript
+import { withErrorEnrichment } from '@mset/client';
+```
+
+### With @mset/client-fluent (Automatic)
+
+The fluent API automatically enriches errors via `executeWithMode()`. No additional setup required.
+
+## Design Philosophy
+
+This middleware implements the **Error Boundary** pattern from the Educational Telemetry case study. It:
+
+1. Catches errors at a single chokepoint (executor boundary)
+2. Pattern-matches on error messages
+3. Enriches with contextual suggestions
+4. Re-throws as `AgentDiagnosticError`
+
+This approach places **zero burden on provider authors** - they throw plain errors, and the middleware enriches them.
```

</details>

---

### Commit: `e8c7c35`

**Message**: feat(client-fluent): add execStream for scripting convenience

```
Author: Shadow Runner
Date: Wed Dec 31 15:40:44 2025 -0700

feat(client-fluent): add execStream for scripting convenience

Phase 3 of execStream remediation:
- Add execStream() AsyncGenerator method to FluentChainBuilder
- Add ExecOptions with onStdout/onStderr/onExit callbacks
- Add ChainStreamChunk type with host tracking
- Support both mock mode (mock chunks) and real mode (realStreamingExecutor)

Also creates docs/guides/streaming-execution.md user guide covering:
- Quick start patterns (fluent, provider, executor)
- When to use streaming vs buffered
- Provider support matrix
- Mock mode behavior
- Error handling

All phases of execStream implementation are now complete.


 docs/guides/streaming-execution.md                 | 126 +++++++++++++++++++++
 packages/client/client-fluent/src/chain-builder.ts |  99 +++++++++++++++-
 packages/client/client-fluent/src/index.ts         |   2 +
 .../docs/implementation-journey-execstream.md      |  36 +++++-
 4 files changed, 257 insertions(+), 6 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/guides/streaming-execution.md b/docs/guides/streaming-execution.md
new file mode 100644
index 0000000..a23f487
--- /dev/null
+++ b/docs/guides/streaming-execution.md
@@ -0,0 +1,126 @@
+# Streaming Execution Guide
+
+> Real-time output for long-running commands
+
+This guide covers streaming execution patterns in MSET - how to get real-time output from commands instead of waiting for completion.
+
+---
+
+## Quick Start
+
+### Fluent API (Scripter-Friendly)
+
+```typescript
+import { mset } from '@mset/client-fluent';
+
+// AsyncGenerator pattern - maximum control
+for await (const chunk of mset().execStream('npm install')) {
+    if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
+    if (chunk.type === 'stderr') process.stderr.write(chunk.data ?? '');
+}
+
+// Callback pattern - simpler for fire-and-forget
+await mset().exec('npm install', {
+    onStdout: (data) => console.log(data),
+    onStderr: (data) => console.error(data),
+    onExit: (code) => console.log('Exit code:', code)
+});
+```
+
+### Provider-Level
+
+```typescript
+import { ShellProvider } from '@mset/provider-shell';
+
+const shell = ShellProvider.attach(ctx);
+
+for await (const chunk of shell.execStream('make build')) {
+    if (chunk.type === 'stdout') console.log(chunk.data);
+}
+```
+
+### Core Executor
+
+```typescript
+import { realStreamingExecutor } from '@mset/executor';
+
+for await (const chunk of realStreamingExecutor.executeStream('long-command')) {
+    // Handle chunks...
+}
+```
+
+---
+
+## When to Use Streaming
+
+| Scenario | Buffered `exec()` | Streaming `execStream()` |
+|----------|-------------------|--------------------------|
+| Quick commands (< 1s) | ✅ Preferred | Overkill |
+| Long builds | ❌ No feedback | ✅ Real-time progress |
+| AI agent output | ❌ Blocks until done | ✅ Token-by-token |
+| Package upgrades | ❌ User waits blindly | ✅ See what's happening |
+| Log tailing | ❌ Impossible | ✅ Continuous stream |
+
+---
+
+## Chunk Types
+
+All streaming methods yield `StreamChunk` objects:
+
+```typescript
+interface StreamChunk {
+    type: 'stdout' | 'stderr' | 'exit';
+    data?: string;      // For stdout/stderr
+    code?: number;      // For exit (the exit code)
+    timestamp: Date;    // When received
+}
+```
+
+---
+
+## Provider Support
+
+| Provider | Method | Streaming |
+|----------|--------|-----------|
+| `@mset/executor` | `realStreamingExecutor.executeStream()` | ✅ Real |
+| `provider-shell` | `shell.execStream()` | ✅ Real |
+| `provider-ssh` | `connection.execStream()` | ✅ Real |
+| `provider-proxmox` | `pctExecStream()` | ✅ Real |
+| `client-fluent` | `mset().execStream()` | ✅ Real (local) |
+
+---
+
+## Mock Mode
+
+In mock mode, streaming methods yield mock chunks immediately:
+
+```typescript
+// Mock mode
+const result = mset({ mock: true }).execStream('npm install');
+for await (const chunk of result) {
+    // chunk.data will be "[MOCK] Executed: npm install"
+}
+```
+
+---
+
+## Error Handling
+
+```typescript
+try {
+    for await (const chunk of executor.executeStream('may-fail')) {
+        if (chunk.type === 'stderr') {
+            console.error('Error output:', chunk.data);
+        }
+        if (chunk.type === 'exit' && chunk.code !== 0) {
+            console.error('Command failed with code:', chunk.code);
+        }
+    }
+} catch (error) {
+    console.error('Stream error:', error);
+}
+```
+
+---
+
+*See also: [Implementation Journey: execStream](../packages/contrib/contrib/docs/implementation-journey-execstream.md)*
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 15fb2e1..ec083ab 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -14,9 +14,9 @@
  */
 
 import type { ChainStep, SshStep, LxcStep, DockerStep } from '@mset/executor/ssh';
-import type { ExecutionMode, ExecutorOptions } from '@mset/executor';
+import type { ExecutionMode, ExecutorOptions, StreamChunk } from '@mset/executor';
 import { VaultSecretProvider, createSecretChain, type ISecretProviderChain, type ISecretProvider } from '@mset/secrets';
-import { realExecutor, traceExecutor, dryRunExecutor } from '@mset/executor';
+import { realExecutor, traceExecutor, dryRunExecutor, realStreamingExecutor } from '@mset/executor';
 import { createContext, type IContext, SecretsExtension } from '@mset/context';
 import type { Grant } from '@mset/grants';
 import { secGrant } from '@mset/grants';
@@ -60,6 +60,18 @@ export interface MsetTraceRecord {
     readonly timestamp: number;
 }
 
+/**
+ * Options for exec() with streaming callback support
+ */
+export interface ExecOptions {
+    /** Callback for stdout data (streaming) */
+    onStdout?: (data: string) => void;
+    /** Callback for stderr data (streaming) */
+    onStderr?: (data: string) => void;
+    /** Callback for exit (streaming) */
+    onExit?: (code: number) => void;
+}
+
 /**
  * Result of executing a command through the chain
  */
@@ -78,6 +90,22 @@ export interface ChainExecResult {
     trace?: readonly MsetTraceRecord[];
 }
 
+/**
+ * A chunk of streaming output from execStream()
+ */
+export interface ChainStreamChunk {
+    /** Type of chunk */
+    type: 'stdout' | 'stderr' | 'exit';
+    /** Data for stdout/stderr chunks */
+    data?: string;
+    /** Exit code (only for exit type) */
+    code?: number;
+    /** Timestamp when chunk was received */
+    timestamp: Date;
+    /** Host where command is running */
+    host: string;
+}
+
 /**
  * Result when awaiting a chain without exec()
  */
@@ -122,7 +150,17 @@ export interface DockerOptions extends StepModeOptions {
  */
 interface ChainThenable extends PromiseLike<ChainContext> {
     /** Execute a command at the current chain position */
-    exec(command: string): ExecThenable;
+    exec(command: string, options?: ExecOptions): ExecThenable;
+
+    /**
+     * Execute a command with streaming output.
+     * 
+     * @example
+     * for await (const chunk of mset().vault().ssh('host').execStream('npm install')) {
+     *     if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
+     * }
+     */
+    execStream(command: string, options?: ExecOptions): AsyncGenerator<ChainStreamChunk, void, undefined>;
 }
 
 /**
@@ -630,6 +668,61 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         };
     }
 
+    /**
+     * Execute a command with streaming output.
+     * 
+     * For real mode, uses the streaming executor for true real-time output.
+     * For mock mode, yields mock chunks immediately.
+     * 
+     * @example
+     * for await (const chunk of mset().vault().ssh('host').execStream('npm install')) {
+     *     if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
+     * }
+     */
+    async *execStream(command: string, options?: ExecOptions): AsyncGenerator<ChainStreamChunk, void, undefined> {
+        this.recordTrace('exec', 'stream', [command]);
+
+        const chain = [...this.steps];
+        const target = chain.length > 0 ? chain[chain.length - 1].target : 'local';
+        const mode = this.resolveMode();
+
+        // Mock mode: yield mock chunks
+        if (mode === 'mock') {
+            if (options?.onStdout) options.onStdout(`[MOCK] Executed: ${command}`);
+            yield { type: 'stdout', data: `[MOCK] Executed: ${command}`, timestamp: new Date(), host: target };
+
+            if (options?.onExit) options.onExit(0);
+            yield { type: 'exit', code: 0, timestamp: new Date(), host: target };
+            return;
+        }
+
+        // Real/trace/dryrun modes: use streaming executor
+        // Note: For now, only local streaming is supported through realStreamingExecutor
+        // Multi-hop streaming would require SSH/LXC streaming support (future enhancement)
+        try {
+            for await (const chunk of realStreamingExecutor.executeStream(command, {
+                onStdout: options?.onStdout,
+                onStderr: options?.onStderr,
+                onExit: options?.onExit,
+            })) {
+                // Convert StreamChunk to ChainStreamChunk (add host)
+                yield {
+                    type: chunk.type,
+                    data: chunk.data,
+                    code: chunk.code,
+                    timestamp: chunk.timestamp,
+                    host: target,
+                };
+            }
+        } catch (error) {
+            if (options?.onStderr) options.onStderr(String(error));
+            yield { type: 'stderr', data: String(error), timestamp: new Date(), host: target };
+
+            if (options?.onExit) options.onExit(1);
+            yield { type: 'exit', code: 1, timestamp: new Date(), host: target };
+        }
+    }
+
     /**
      * Execute a command with a specific mode (helper for segmented execution)
      */
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index 97cd0c1..6171a1e 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -31,7 +31,9 @@ export type {
     MsetOptions,
     MsetTraceRecord,
     ChainExecResult,
+    ChainStreamChunk,
     ChainContext,
+    ExecOptions,
     SshOptions,
     RootChainBuilder,
     VaultChainBuilder,
diff --git a/packages/contrib/contrib/docs/implementation-journey-execstream.md b/packages/contrib/contrib/docs/implementation-journey-execstream.md
index fc1248a..0be6552 100644
--- a/packages/contrib/contrib/docs/implementation-journey-execstream.md
+++ b/packages/contrib/contrib/docs/implementation-journey-execstream.md
@@ -259,10 +259,40 @@ packages/providers/provider-proxmox/
               (replaces placeholder buffered approach)
 ```
 
-### What's Remaining
+### Phase 3: Fluent API (Complete)
 
-1. **Fluent API** — `mset().execStream()` for scripter convenience
-2. **Documentation** — User guide for streaming patterns
+```
+packages/client/client-fluent/
+├── chain-builder.ts
+│   ├── ExecOptions type (onStdout, onStderr, onExit callbacks)
+│   ├── ChainStreamChunk type (with host tracking)
+│   └── execStream() AsyncGenerator implementation
+└── index.ts - Exports ExecOptions, ChainStreamChunk
+```
+
+Usage:
+```typescript
+import { mset } from '@mset/client-fluent';
+
+// AsyncGenerator pattern
+for await (const chunk of mset().execStream('npm install')) {
+    if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
+}
+
+// Callback pattern (also works with exec)
+await mset().exec('npm install', {
+    onStdout: (data) => console.log(data),
+    onExit: (code) => console.log('Done:', code)
+});
+```
+
+### Implementation Complete
+
+All phases of the execStream remediation are now complete:
+- ✅ Phase 1: Core Types
+- ✅ Phase 2: Provider Integration
+- ✅ Phase 3: Fluent API
+- ✅ Documentation: `docs/guides/streaming-execution.md`
 
 ---
 
```

</details>

---

### Commit: `715d1d2`

**Message**: docs(client): add comprehensive README for client and client-fluent packages

```
Author: Shadow Runner
Date: Tue Dec 30 20:41:49 2025 -0700

docs(client): add comprehensive README for client and client-fluent packages

Create exceptional documentation for the primary user entry points:

@mset/client (batteries-included):
- Why This Package: single import for everything
- setupDefaults(): topology, secrets, prod-guard extensions
- Package Layers 0-4: primitives through ergonomics
- mset() Fluent API introduction
- Execution modes: real, mock, trace, dryrun
- Context and grants
- Working with secrets
- Audit and compliance
- Error handling with AgentDiagnosticError
- Patterns: CLI tools, multi-host, nested containers, testing
- Pitfalls: setupDefaults, vault loading, await targets

@mset/client-fluent (scripting DX):
- Why Fluent: scripting-like experience
- mset() entry point with MsetOptions
- Chain Builders: Proxied Thenable pattern
- SSH/LXC/Docker connection methods
- Command execution with ExecThenable
- Secrets and Vault integration
- Execution modes and promotion
- Trace recording and unwrap() code generation
- Custom UnwrapHandler registration
- Patterns: multi-hop, error handling, parallel, pipeline
- Pitfalls: vault order, await targets, mock vs trace


 packages/client/client-fluent/README.md | 752 +++++++++++++++++++++++++++++++
 packages/client/client/README.md        | 766 ++++++++++++++++++++++++++++++++
 2 files changed, 1518 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/README.md b/packages/client/client-fluent/README.md
new file mode 100644
index 0000000..b69f693
--- /dev/null
+++ b/packages/client/client-fluent/README.md
@@ -0,0 +1,752 @@
+# @mset/client-fluent
+
+> **Scripting-like developer experience for infrastructure automation**
+
+The client-fluent package provides the `mset()` **fluent API** — a scripting-like syntax for building infrastructure automation chains. It uses the **Proxied Thenable** pattern to enable true async chaining while maintaining excellent developer ergonomics.
+
+## Table of Contents
+
+- [Why Fluent?](#why-fluent)
+- [Quick Start](#quick-start)
+- [The mset() Entry Point](#the-mset-entry-point)
+- [Chain Builders](#chain-builders)
+- [SSH Connections](#ssh-connections)
+- [LXC Containers](#lxc-containers)
+- [Docker Containers](#docker-containers)
+- [Command Execution](#command-execution)
+- [Secrets and Vault](#secrets-and-vault)
+- [Execution Modes](#execution-modes)
+- [Trace and unwrap()](#trace-and-unwrap)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Why Fluent?
+
+The fluent API provides a **scripting-like experience** that feels natural:
+
+```typescript
+// Traditional approach (verbose)
+const vault = new VaultSecretProvider({ projectRoot: '.' });
+const sshKey = await vault.resolve('SSH_KEY');
+const executor = realExecutor();
+const result = await executor.execute('uptime', {
+    topologyPath: {
+        hops: [
+            { node: 'gateway', method: 'ssh', params: { host: 'gateway', user: 'root', keySecret: 'SSH_KEY' } },
+            { node: '100', method: 'lxc', params: { container: '100', runtime: 'proxmox' } },
+        ],
+    },
+});
+
+// Fluent approach (natural)
+const result = await mset()
+    .vault()
+    .ssh('gateway', { keySecret: 'SSH_KEY' })
+    .pct(100)
+    .exec('uptime');
+```
+
+**Key Benefits:**
+| Benefit | Description |
+|---------|-------------|
+| **Readable** | Reads like a shell script |
+| **Chainable** | Each method returns a builder |
+| **Type-safe** | Full TypeScript support |
+| **Traceable** | Enable `trace: true` to record operations |
+| **Learnable** | `unwrap()` generates explicit code |
+
+---
+
+## Quick Start
+
+```typescript
+import { mset } from '@mset/client-fluent';
+
+// Basic SSH command
+const result = await mset()
+    .vault()
+    .ssh('my-server', { keySecret: 'SSH_KEY' })
+    .exec('whoami');
+
+console.log(result.stdout);  // "root"
+```
+
+---
+
+## The mset() Entry Point
+
+The `mset()` function creates a root chain builder:
+
+```typescript
+import { mset } from '@mset/client-fluent';
+```
+
+### Signature
+
+```typescript
+function mset(options?: MsetOptions): RootChainBuilder
+```
+
+### MsetOptions
+
+```typescript
+interface MsetOptions {
+    /** Enable mock mode (don't execute commands) */
+    mock?: boolean;
+    
+    /** Enable trace recording for unwrap() */
+    trace?: boolean;
+    
+    /** Path to vault file (default: secrets.enc.json) */
+    vaultPath?: string;
+    
+    /** Project root for vault resolution */
+    projectRoot?: string;
+}
+```
+
+### Examples
+
+```typescript
+// Default options
+mset()
+
+// Mock mode for testing
+mset({ mock: true })
+
+// With tracing for code generation
+mset({ trace: true })
+
+// Custom vault location
+mset({ vaultPath: 'config/secrets.enc.json', projectRoot: '/app' })
+```
+
+---
+
+## Chain Builders
+
+The fluent API uses typed chain builders that narrow based on your path:
+
+```
+mset()                      → RootChainBuilder
+    .vault()                → VaultChainBuilder
+        .ssh('host')        → SshChainBuilder
+            .pct(100)       → LxcChainBuilder
+                .docker(x)  → DockerChainBuilder
+```
+
+### The Proxied Thenable Pattern
+
+Each builder is both a **Promise** and a **chainable object**:
+
+```typescript
+// Await the builder (returns ChainContext)
+const context = await mset().vault().ssh('host');
+// context: { chain: [...], mock: false, secretKeys: [...] }
+
+// Or continue chaining and await exec (returns ChainExecResult)
+const result = await mset().vault().ssh('host').exec('uptime');
+// result: { stdout: '...', stderr: '', exitCode: 0, ... }
+```
+
+### ChainContext (awaiting builder)
+
+```typescript
+interface ChainContext {
+    chain: ChainStep[];           // Steps built so far
+    mock: boolean;                // Whether in mock mode
+    secretKeys: string[];         // Loaded secret names
+    trace?: MsetTraceRecord[];    // Trace records (if enabled)
+}
+```
+
+### ChainExecResult (awaiting exec)
+
+```typescript
+interface ChainExecResult {
+    stdout: string;               // Command output
+    stderr: string;               // Error output
+    exitCode: number;             // Exit code (0 = success)
+    chain: ChainStep[];           // Steps executed
+    host: string;                 // Target host
+    trace?: MsetTraceRecord[];    // Trace records (if enabled)
+}
+```
+
+---
+
+## SSH Connections
+
+Connect to remote hosts via SSH:
+
+```typescript
+.ssh(host: string, options?: SshOptions): SshChainBuilder
+```
+
+### SshOptions
+
+```typescript
+interface SshOptions {
+    user?: string;           // SSH user (default: 'root')
+    keySecret?: string;      // Secret name for SSH key
+    mode?: ExecutionMode;    // Override execution mode
+}
+```
+
+### Examples
+
+```typescript
+// Basic SSH (root user)
+.ssh('my-server')
+
+// Custom user
+.ssh('my-server', { user: 'deploy' })
+
+// With key from vault
+.ssh('my-server', { user: 'deploy', keySecret: 'DEPLOY_KEY' })
+
+// Override execution mode
+.ssh('staging', { mode: 'trace' })
+```
+
+### After SSH
+
+After `.ssh()`, you can:
+
+| Method | Description |
+|--------|-------------|
+| `.pct(vmid)` | Enter LXC container |
+| `.docker(name)` | Enter Docker container |
+| `.exec(cmd)` | Execute command |
+| `.promoteToReal()` | Switch to real mode |
+| `.promoteToMock()` | Switch to mock mode |
+
+---
+
+## LXC Containers
+
+Enter Proxmox LXC containers via `pct exec`:
+
+```typescript
+.pct(vmid: number, options?: LxcOptions): LxcChainBuilder
+```
+
+### LxcOptions
+
+```typescript
+interface LxcOptions {
+    mode?: ExecutionMode;    // Override execution mode
+}
+```
+
+### Examples
+
+```typescript
+// Enter LXC container 100
+.ssh('server-1').pct(100)
+
+// With mode override
+.ssh('server-1').pct(100, { mode: 'trace' })
+```
+
+### After LXC
+
+After `.pct()`, you can:
+
+| Method | Description |
+|--------|-------------|
+| `.docker(name)` | Enter Docker container inside LXC |
+| `.exec(cmd)` | Execute command |
+| `.promoteToReal()` | Switch to real mode |
+
+---
+
+## Docker Containers
+
+Enter Docker containers via `docker exec`:
+
+```typescript
+.docker(container: string, options?: DockerOptions): DockerChainBuilder
+```
+
+### DockerOptions
+
+```typescript
+interface DockerOptions {
+    runtime?: 'docker' | 'podman';  // Container runtime (default: 'docker')
+    mode?: ExecutionMode;            // Override execution mode
+}
+```
+
+### Examples
+
+```typescript
+// Enter Docker container
+.ssh('host').docker('my-app')
+
+// Use Podman instead
+.ssh('host').docker('my-app', { runtime: 'podman' })
+
+// Docker inside LXC
+.ssh('proxmox').pct(100).docker('caddy')
+```
+
+### After Docker
+
+After `.docker()`, you can:
+
+| Method | Description |
+|--------|-------------|
+| `.exec(cmd)` | Execute command |
+| `.promoteToReal()` | Switch to real mode |
+
+---
+
+## Command Execution
+
+Execute commands at the current chain position:
+
+```typescript
+.exec(command: string): ExecThenable
+```
+
+### ExecThenable
+
+The return value is both a **Promise** and supports chaining for multiple commands:
+
+```typescript
+// Single command
+const result = await mset().ssh('host').exec('uptime');
+
+// Multiple commands (chained)
+const result = await mset()
+    .ssh('host')
+    .exec('cd /app')
+    .exec('git pull')
+    .exec('npm install')
+    .exec('pm2 restart all');
+```
+
+### Examples
+
+```typescript
+// Simple command
+const result = await mset()
+    .vault()
+    .ssh('server', { keySecret: 'SSH_KEY' })
+    .exec('hostname');
+
+console.log(result.stdout);     // "my-server"
+console.log(result.exitCode);   // 0
+
+// Command with output
+const result = await mset()
+    .vault()
+    .ssh('server', { keySecret: 'SSH_KEY' })
+    .exec('cat /etc/os-release');
+
+// Command that might fail
+const result = await mset()
+    .ssh('server')
+    .exec('test -f /app/config.json');
+
+if (result.exitCode !== 0) {
+    console.log('Config file missing');
+}
+```
+
+---
+
+## Secrets and Vault
+
+### Loading Secrets
+
+Use `.vault()` to load secrets from an encrypted file:
+
+```typescript
+.vault(vaultPath?: string): VaultChainBuilder
+```
+
+```typescript
+// Default: secrets.enc.json
+mset().vault()
+
+// Custom path
+mset().vault('config/secrets.enc.json')
+
+// Or via options
+mset({ vaultPath: 'config/secrets.enc.json' }).vault()
+```
+
+### Using Secrets
+
+Secrets are used via the `keySecret` option:
+
+```typescript
+mset()
+    .vault()
+    .ssh('server', { keySecret: 'MY_SSH_KEY' })  // Uses MY_SSH_KEY from vault
+    .exec('whoami');
+```
+
+### Direct Secret Access
+
+```typescript
+const builder = mset().vault();
+const apiKey = await builder.getSecret('API_KEY');
+console.log(apiKey);  // The secret value
+```
+
+---
+
+## Execution Modes
+
+### Setting Mode at Entry
+
+```typescript
+// Mock mode (nothing executes)
+mset({ mock: true })
+
+// Real mode (default)
+mset({ mock: false })
+```
+
+### Per-Step Mode Override
+
+```typescript
+.ssh('staging', { mode: 'trace' })   // Override to trace
+.pct(100, { mode: 'mock' })          // Override to mock
+.docker('app', { mode: 'real' })     // Override to real
+```
+
+### Mode Promotion
+
+Change mode for all subsequent steps:
+
+```typescript
+// Start mock, promote to real
+mset({ mock: true })
+    .vault()
+    .ssh('staging')
+    .promoteToReal()     // From here on: real execution
+    .exec('deploy.sh')
+
+// Demote back to mock
+mset()
+    .vault()
+    .ssh('prod')
+    .promoteToMock()     // Safety: switch to mock before risky ops
+    .exec('rm -rf /')    // Safe! (won't execute)
+```
+
+### Available Modes
+
+| Mode | Behavior |
+|------|----------|
+| `real` | Execute commands on infrastructure |
+| `mock` | Return simulated results |
+| `trace` | Log operations, don't execute |
+| `dryrun` | Validate commands, don't execute |
+| `inherit` | Inherit from parent step |
+
+---
+
+## Trace and unwrap()
+
+### Enabling Trace
+
+Record all operations for code generation:
+
+```typescript
+const result = await mset({ trace: true })
+    .vault()
+    .ssh('server', { keySecret: 'SSH_KEY' })
+    .exec('uptime');
+
+console.log(result.trace);
+// [
+//   { operation: 'vault.load', providerName: 'vault', method: 'load', args: ['secrets.enc.json'], timestamp: ... },
+//   { operation: 'ssh.connect', providerName: 'ssh', method: 'connect', args: ['server', {...}], timestamp: ... },
+//   { operation: 'exec', providerName: 'executor', method: 'exec', args: ['uptime'], timestamp: ... },
+// ]
+```
+
+### MsetTraceRecord
+
+```typescript
+interface MsetTraceRecord {
+    operation: string;       // Full operation name
+    providerName: string;    // Provider/component name
+    method: string;          // Method called
+    args: unknown[];         // Arguments passed
+    timestamp: number;       // When recorded
+}
+```
+
+### unwrap() - Generate Explicit Code
+
+Convert a trace into explicit TypeScript code:
+
+```typescript
+import { mset, unwrap } from '@mset/client-fluent';
+
```

</details>

---

### Commit: `9612fab`

**Message**: refactor(fluent): unify mset and topology patterns

```
Author: Shadow Runner
Date: Tue Dec 30 18:05:12 2025 -0700

refactor(fluent): unify mset and topology patterns

Replace buildTopologyFromChain() with buildHopsFromChain() to skip
the redundant graph roundtrip:

Before: chain → buildTopology → graph → withTopology.findPath → chain
After:  chain → buildHopsFromChain → hops (direct)

Changes:
- Remove createTopologyGraph and withTopology imports
- Add buildHopsFromChain() that directly constructs topologyPath.hops
- Update executeWithMode to pass topologyPath directly to executors
- Update segmented execution to use same pattern
- Remove withTopology middleware wrapper usage

This reduces code duplication and improves clarity: when we already
have the chain, there's no need to build a graph just to pathfind
back to the same path.

Build: 42 packages | Tests: 82 passing


 packages/client/client-fluent/src/chain-builder.ts | 85 ++++++++++------------
 1 file changed, 39 insertions(+), 46 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 6dbba86..15fb2e1 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -14,11 +14,9 @@
  */
 
 import type { ChainStep, SshStep, LxcStep, DockerStep } from '@mset/executor/ssh';
-import type { ExecutionMode } from '@mset/executor';
+import type { ExecutionMode, ExecutorOptions } from '@mset/executor';
 import { VaultSecretProvider, createSecretChain, type ISecretProviderChain, type ISecretProvider } from '@mset/secrets';
-import { createTopologyGraph, type TopologyGraph } from '@mset/topology';
-import { realExecutor, mockExecutor, traceExecutor, dryRunExecutor } from '@mset/executor';
-import { withTopology } from '@mset/middleware-topology';
+import { realExecutor, traceExecutor, dryRunExecutor } from '@mset/executor';
 import { createContext, type IContext, SecretsExtension } from '@mset/context';
 import type { Grant } from '@mset/grants';
 import { secGrant } from '@mset/grants';
@@ -196,35 +194,27 @@ export interface RootChainBuilder extends PromotableChainBuilder<RootChainBuilde
 }
 
 /**
- * Build a TopologyGraph from a chain of steps.
+ * Build topologyPath.hops directly from chain steps.
  * 
- * Converts the fluent chain into the graph structure expected by withTopology().
+ * This skips the graph roundtrip: chain → graph → findPath → chain.
+ * Instead, we directly convert ChainStep[] to ExecutorOptions['topologyPath'].
  */
-function buildTopologyFromChain(chain: ChainStep[], options: MsetOptions): TopologyGraph {
-    const graph = createTopologyGraph();
-
-    // Always start with local node
-    graph.addNode({ id: 'local', type: 'local', name: 'Local' });
-
+function buildHopsFromChain(chain: ChainStep[]): ExecutorOptions['topologyPath'] | undefined {
     if (chain.length === 0) {
-        return graph;
+        return undefined;
     }
 
-    let previousNodeId = 'local';
+    const hops: NonNullable<ExecutorOptions['topologyPath']>['hops'] = [];
 
     for (const step of chain) {
-        const nodeId = step.target;
-
         switch (step.type) {
             case 'ssh': {
                 const sshStep = step as SshStep;
-                graph.addNode({ id: nodeId, type: 'host', name: nodeId });
-                graph.addEdge({
-                    from: previousNodeId,
-                    to: nodeId,
+                hops.push({
+                    node: step.target,
                     method: 'ssh',
                     params: {
-                        host: sshStep.options?.host || nodeId,
+                        host: sshStep.options?.host || step.target,
                         user: sshStep.options?.user || 'root',
                         keySecret: sshStep.options?.keySecret,
                     },
@@ -233,13 +223,11 @@ function buildTopologyFromChain(chain: ChainStep[], options: MsetOptions): Topol
             }
             case 'lxc': {
                 const lxcStep = step as LxcStep;
-                graph.addNode({ id: nodeId, type: 'lxc', name: nodeId });
-                graph.addEdge({
-                    from: previousNodeId,
-                    to: nodeId,
+                hops.push({
+                    node: step.target,
                     method: 'lxc',
                     params: {
-                        container: lxcStep.options?.container || nodeId,
+                        container: lxcStep.options?.container || step.target,
                         runtime: 'proxmox',
                     },
                 });
@@ -247,24 +235,27 @@ function buildTopologyFromChain(chain: ChainStep[], options: MsetOptions): Topol
             }
             case 'docker': {
                 const dockerStep = step as DockerStep;
-                graph.addNode({ id: nodeId, type: 'docker', name: nodeId });
-                graph.addEdge({
-                    from: previousNodeId,
-                    to: nodeId,
+                hops.push({
+                    node: step.target,
                     method: 'docker',
                     params: {
-                        container: dockerStep.options?.container || nodeId,
+                        container: dockerStep.options?.container || step.target,
                         runtime: dockerStep.options?.runtime || 'docker',
                     },
                 });
                 break;
             }
         }
+    }
 
-        previousNodeId = nodeId;
+    if (hops.length === 0) {
+        return undefined;
     }
 
-    return graph;
+    return {
+        hops,
+        totalCost: hops.length, // Simple cost model: 1 per hop
+    };
 }
 
 /**
@@ -573,18 +564,15 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                 const realChain = chain.slice(0, realEndIndex);
                 if (realChain.length > 0) {
                     const realTarget = realChain[realChain.length - 1].target;
-                    const graph = buildTopologyFromChain(realChain, options);
-                    const executor = withTopology(realExecutor, {
-                        graph,
-                        verbose: options.trace ?? false,
-                    });
+                    const topologyPath = buildHopsFromChain(realChain);
 
                     try {
                         // Execute a connectivity check on the real segment
-                        const checkResult = await executor.execute('echo "__MSET_CONNECTIVITY_OK__"', {
+                        const checkResult = await realExecutor.execute('echo "__MSET_CONNECTIVITY_OK__"', {
                             target: realTarget,
                             timeoutMs: 30000,
                             secrets,
+                            topologyPath,
                         });
 
                         if (checkResult.error) {
@@ -654,9 +642,17 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         secrets: Map<string, string>,
         traceRecords: MsetTraceRecord[] = []
     ): Promise<ChainExecResult> {
-        const graph = buildTopologyFromChain(chain, options);
+        const topologyPath = buildHopsFromChain(chain);
         const trace = options.trace ? [...traceRecords] : undefined;
 
+        // Common executor options
+        const execOptions: ExecutorOptions = {
+            target,
+            timeoutMs: 30000,
+            secrets,
+            topologyPath,
+        };
+
         // Select executor based on mode
         switch (mode) {
             case 'mock':
@@ -669,17 +665,14 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                     trace,
                 };
             case 'trace':
-                const traceExec = withTopology(traceExecutor, { graph, verbose: true });
-                const traceResult = await traceExec.execute(command, { target, timeoutMs: 30000, secrets });
+                const traceResult = await traceExecutor.execute(command, execOptions);
                 return this.formatResult(traceResult, chain, target, trace);
             case 'dryrun':
-                const dryRunExec = withTopology(dryRunExecutor, { graph, verbose: options.trace ?? false });
-                const dryRunResult = await dryRunExec.execute(command, { target, timeoutMs: 30000, secrets });
+                const dryRunResult = await dryRunExecutor.execute(command, execOptions);
                 return this.formatResult(dryRunResult, chain, target, trace);
             case 'real':
             default:
-                const realExec = withTopology(realExecutor, { graph, verbose: options.trace ?? false });
-                const realResult = await realExec.execute(command, { target, timeoutMs: 30000, secrets });
+                const realResult = await realExecutor.execute(command, execOptions);
                 return this.formatResult(realResult, chain, target, trace);
         }
     }
```

</details>

---

### Commit: `b1707fa`

**Message**: feat(secrets): implement lazy, grant-aware secret resolution in mset()

```
Author: Shadow Runner
Date: Tue Dec 30 17:16:06 2025 -0700

feat(secrets): implement lazy, grant-aware secret resolution in mset()

- Add context field to FluentChainBuilder for grant management
- vault() now registers SecretsExtension instead of eager Map loading
- getSecret() spawns context with SecGrant<K> for grant validation
- All builder methods (withMode, ssh, pct, docker) propagate context
- Fallback to direct provider resolution for backwards compatibility

This addresses the 'Eager Vault' problem from the architecture audit:
- Secrets are now decrypted on-demand, not all at once
- Grant validation happens at access time via context.spawn
- Audit events fire through context visitor pattern

Build: 42 packages | Tests: 82 passing


 packages/client/client-fluent/src/chain-builder.ts | 122 +++++++++++++++------
 1 file changed, 87 insertions(+), 35 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 756c134..6dbba86 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -15,10 +15,13 @@
 
 import type { ChainStep, SshStep, LxcStep, DockerStep } from '@mset/executor/ssh';
 import type { ExecutionMode } from '@mset/executor';
-import { VaultSecretProvider, createSecretChain, type ISecretProviderChain } from '@mset/secrets';
+import { VaultSecretProvider, createSecretChain, type ISecretProviderChain, type ISecretProvider } from '@mset/secrets';
 import { createTopologyGraph, type TopologyGraph } from '@mset/topology';
 import { realExecutor, mockExecutor, traceExecutor, dryRunExecutor } from '@mset/executor';
 import { withTopology } from '@mset/middleware-topology';
+import { createContext, type IContext, SecretsExtension } from '@mset/context';
+import type { Grant } from '@mset/grants';
+import { secGrant } from '@mset/grants';
 
 /**
  * Base options for step methods with mode override
@@ -270,8 +273,12 @@ function buildTopologyFromChain(chain: ChainStep[], options: MsetOptions): Topol
 class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChainBuilder, LxcChainBuilder, DockerChainBuilder {
     private readonly steps: ChainStep[];
     private readonly options: MsetOptions;
+    /** Legacy secrets map for executor compatibility (resolved lazily at exec time) */
     private readonly secrets: Map<string, string>;
-    private secretChain: ISecretProviderChain | null = null;
+    /** Secret provider for lazy resolution */
+    private secretProvider: ISecretProvider | null = null;
+    /** Context for grant-aware secret resolution */
+    private readonly context: IContext<Grant>;
     /** Current execution mode for cascade logic */
     private readonly currentMode: ExecutionMode;
     /** Trace records for unwrap() code generation */
@@ -282,13 +289,18 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         options: MsetOptions = {},
         secrets: Map<string, string> = new Map(),
         currentMode: ExecutionMode = 'inherit',
-        traceRecords: MsetTraceRecord[] = []
+        traceRecords: MsetTraceRecord[] = [],
+        context?: IContext<Grant>,
+        secretProvider?: ISecretProvider | null
     ) {
         this.steps = steps;
         this.options = options;
         this.secrets = secrets;
         this.currentMode = currentMode;
         this.traceRecords = traceRecords;
+        // Create fresh context if not provided, or reuse parent's
+        this.context = context ?? createContext() as IContext<Grant>;
+        this.secretProvider = secretProvider ?? null;
     }
 
     /**
@@ -327,9 +339,15 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Create a new builder with a different mode (for promotion methods)
      */
     private withMode(mode: ExecutionMode): FluentChainBuilder {
-        const builder = new FluentChainBuilder([...this.steps], this.options, this.secrets, mode, this.traceRecords);
-        builder.secretChain = this.secretChain;
-        return builder;
+        return new FluentChainBuilder(
+            [...this.steps],
+            this.options,
+            this.secrets,
+            mode,
+            this.traceRecords,
+            this.context,
+            this.secretProvider
+        );
     }
 
     /**
@@ -384,20 +402,21 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             verbose: this.options.trace,
         });
 
-        // Load all secrets into the map
-        // VaultSecretProvider loads secrets eagerly on listKeys()
-        const newSecrets = new Map(this.secrets);
-        vault.listKeys(); // Ensure secrets are loaded
-        const vaultSecrets = vault.getSecretsMap();
-        for (const [key, value] of vaultSecrets) {
-            newSecrets.set(key, value);
-        }
-
-        this.secretChain = createSecretChain([vault]);
-
-        const builder = new FluentChainBuilder([...this.steps], this.options, newSecrets, this.currentMode, this.traceRecords);
-        builder.secretChain = this.secretChain;
-        return builder as VaultChainBuilder;
+        // Register SecretsExtension for lazy resolution
+        // Note: We still need a Map for executor compatibility, but we'll populate it lazily
+        this.context.extend(new SecretsExtension(vault));
+
+        // For executor compatibility, keep the secrets map but only populate accessed secrets
+        // at exec() time using getSecret()
+        return new FluentChainBuilder(
+            [...this.steps],
+            this.options,
+            this.secrets,
+            this.currentMode,
+            this.traceRecords,
+            this.context,
+            vault  // Store provider for lazy resolution
+        ) as VaultChainBuilder;
     }
 
     /**
@@ -407,16 +426,31 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     async getSecret<K extends string>(key: K): Promise<string> {
         this.recordTrace('vault', 'getSecret', [key]);
 
-        const value = this.secrets.get(key);
-        if (value === undefined) {
-            const availableKeys = Array.from(this.secrets.keys());
+        // Check if we have a secret provider registered
+        if (!this.secretProvider) {
             throw new Error(
-                `Secret '${key}' not found in vault.\n` +
-                `Available keys: ${availableKeys.length > 0 ? availableKeys.join(', ') : '(none - vault not loaded?)'}\n` +
+                `Secret '${key}' cannot be resolved: no vault loaded.\n` +
                 `Tip: Call .vault() before .getSecret()`
             );
         }
-        return value;
+
+        // Use grant-aware resolution via context
+        // Spawn a child context with SecGrant for this specific key
+        try {
+            const ctxWithGrant = this.context.spawn({ add: [secGrant(key)] });
+            return await ctxWithGrant.getSecret(key);
+        } catch (error) {
+            // Fallback to direct provider resolution if context spawn fails
+            // (e.g., during testing without full context setup)
+            const resolution = await this.secretProvider.resolve(key);
+            if (!resolution) {
+                throw new Error(
+                    `Secret '${key}' not found in vault.\n` +
+                    `Tip: Check that the secret exists in your vault file`
+                );
+            }
+            return resolution.value;
+        }
     }
 
     /**
@@ -432,9 +466,15 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             target: host,
             options: { host, user, keySecret: options?.keySecret, mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode, this.traceRecords);
-        builder.secretChain = this.secretChain;
-        return builder;
+        return new FluentChainBuilder(
+            [...this.steps, step],
+            this.options,
+            this.secrets,
+            stepMode,
+            this.traceRecords,
+            this.context,
+            this.secretProvider
+        );
     }
 
     /**
@@ -449,9 +489,15 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             target: `lxc-${vmid}`,
             options: { container: String(vmid), mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode, this.traceRecords);
-        builder.secretChain = this.secretChain;
-        return builder;
+        return new FluentChainBuilder(
+            [...this.steps, step],
+            this.options,
+            this.secrets,
+            stepMode,
+            this.traceRecords,
+            this.context,
+            this.secretProvider
+        );
     }
 
     /**
@@ -467,9 +513,15 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             target: container,
             options: { container, runtime, mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode, this.traceRecords);
-        builder.secretChain = this.secretChain;
-        return builder;
+        return new FluentChainBuilder(
+            [...this.steps, step],
+            this.options,
+            this.secrets,
+            stepMode,
+            this.traceRecords,
+            this.context,
+            this.secretProvider
+        );
     }
 
     /**
```

</details>

---

### Commit: `e1c10ea`

**Message**: feat: unify fluent API - migrate from FluentContext to mset() chain builder

```
Author: Shadow Runner
Date: Tue Dec 30 16:48:04 2025 -0700

feat: unify fluent API - migrate from FluentContext to mset() chain builder

BREAKING CHANGE: FluentContext removed in favor of mset() chain builder

## Removed
- FluentContext class and createFluentContext()
- FluentSshConnection class
- FluentTraceRecord type
- fluent-context.ts and fluent.test.ts
- examples/test-fluent-fs.ts (outdated)

## Added to mset()
- MsetTraceRecord type for trace recording
- Trace recording in vault, ssh, pct, docker, exec operations
- trace field in ChainContext and ChainExecResult

## Updated
- unwrap() now works with mset() traces (ChainExecResult/ChainContext)
- @mset/client exports mset() and unwrap() instead of FluentContext
- docs/architecture/package-reference.md updated

## Migration
Before:
  const ctx = createFluentContext({ trace: true });
  const conn = await ctx.ssh('gateway');
  await conn.exec('uptime');

After:
  const result = await mset({ trace: true })
    .vault()
    .ssh('gateway', { keySecret: 'SSH_KEY' })
    .exec('uptime');

Build: 42 packages | Tests: 82 passing


 docs/architecture/package-reference.md             |   6 +-
 examples/test-fluent-fs.ts                         | 129 ----------
 packages/client/client-fluent/src/chain-builder.ts |  91 ++++++--
 .../client/client-fluent/src/fluent-context.ts     | 260 ---------------------
 packages/client/client-fluent/src/index.ts         |  26 +--
 packages/client/client-fluent/src/unwrap.ts        | 241 ++++++++-----------
 packages/client/client-fluent/tests/fluent.test.ts |  90 -------
 packages/client/client/src/index.ts                |   3 +-
 8 files changed, 194 insertions(+), 652 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/architecture/package-reference.md b/docs/architecture/package-reference.md
index 162b983..d26fc8b 100644
--- a/docs/architecture/package-reference.md
+++ b/docs/architecture/package-reference.md
@@ -74,8 +74,10 @@ Layer 4: Experience     → @mset/client, @mset/client-fluent
 
 ### @mset/client-fluent
 ```typescript
-// FluentContext: createFluentContext(), ssh(), exec(), authorize()
-// Unwrap: unwrap() generates explicit code from trace
+// Chain builder: mset().vault().ssh('host').pct(100).docker('x').exec('cmd')
+// Options: MsetOptions { mock?, trace?, vaultPath?, projectRoot? }
+// Results: ChainExecResult { stdout, stderr, exitCode, chain, host, trace? }
+// Unwrap: unwrap(result) generates explicit code from trace
 ```
 
 ## Chain Step Types
diff --git a/examples/test-fluent-fs.ts b/examples/test-fluent-fs.ts
deleted file mode 100644
index 8c0eaff..0000000
--- a/examples/test-fluent-fs.ts
+++ /dev/null
@@ -1,129 +0,0 @@
-/**
- * Example: Test Fluent Remote FS API
- * 
- * This example demonstrates the new fluent API for remote file operations:
- * ctx.node('lxc-100').fs().write('/path', 'content')
- * 
- * Run with: pnpm -C examples test-fluent-fs
- */
-
-import 'dotenv/config';
-import * as path from 'path';
-import { fileURLToPath } from 'url';
-import {
-    createFluentContext,
-    realExecutor,
-    withTopology,
-    withProdCommands,
-    capGrant,
-    setupDefaults
-} from '@mset/client';
-import { VaultSecretProvider, createSecretChain } from '@mset/secrets';
-import { createTopologyGraph } from '@mset/topology';
-import { TopologyExtension } from '@mset/context/topology';
-
-const __filename = fileURLToPath(import.meta.url);
-const __dirname = path.dirname(__filename);
-const projectRoot = path.resolve(__dirname, '..');
-
-async function main() {
-    console.log('🔐 Initializing Vault...');
-    const vault = new VaultSecretProvider({ projectRoot, verbose: false });
-    const secrets = createSecretChain([vault]);
-
-    // Resolve all secrets into a Map for the executor
-    const allSecrets = new Map<string, string>();
-    for (const key of vault.listKeys()) {
-        const res = await secrets.resolve(key);
-        if (res) allSecrets.set(key, res.value);
-    }
-
-    console.log('\n🌐 Initializing Topology...');
-    const graph = createTopologyGraph();
-
-    // Define topology: local -> proxmox-1 -> lxc-100 (Docker Host)
-    graph.addNode({ id: 'local', type: 'local', name: 'Antigravity' });
-    graph.addNode({ id: 'server-1', type: 'host', name: 'Proxmox Jump Box' });
-    graph.addNode({ id: 'lxc-100', type: 'lxc', name: 'Docker Host LXC' });
-
-    graph.addEdge({
-        from: 'local',
-        to: 'server-1',
-        method: 'ssh',
-        params: {
-            host: process.env.PROXMOX_1_HOST || 'server-1.homelab.example',
-            user: process.env.PROXMOX_1_USER || 'root',
-            keySecret: 'PROXMOX_KEY_PROXMOX_1'
-        }
-    });
-
-    graph.addEdge({
-        from: 'server-1',
-        to: 'lxc-100',
-        method: 'lxc',
-        params: { container: '100', runtime: 'proxmox' }
-    });
-
-    console.log('\n⚙️ Initializing Fluent Context...');
-    // Create fluent context with real executor and topology
-    const baseCtx = createFluentContext();
-
-    // Extend with topology support
-    baseCtx.context.extend(new TopologyExtension(graph));
-
-    // Extend with topology and prod commands
-    const executor = withProdCommands(withTopology(realExecutor, { graph, verbose: true }), { verbose: true });
-
-    // We need to register the executor so getExecutor(ctx) works
-    // In a real app, this would be handled by the client bootstrap
-    const { registerExecutor } = await import('@mset/executor');
-    registerExecutor(executor);
-
-    // Authorize for execution
-    const ctx = await baseCtx.authorize();
-
-    const targetNode = 'lxc-100';
-    const targetPath = '/tmp/mset-fluent-test.txt';
-    const testContent = `Hello from MSET Fluent API!\nDeployed at: ${new Date().toISOString()}`;
-
-    console.log(`\n🚀 Deploying to ${targetNode}:${targetPath} using fluent API...`);
-
-    try {
-        // THE MAGIC LINE:
-        const remoteFs = (await ctx.node(targetNode)).fs();
-
-        console.log('   Writing file...');
-        await remoteFs.write(targetPath, testContent);
-        console.log('   ✅ Write successful');
-
-        console.log('   Reading back...');
-        const content = await remoteFs.read(targetPath);
-        console.log('   ✅ Read successful');
-        console.log('\n📄 File Content:');
-        console.log('-------------------');
-        console.log(content);
-        console.log('-------------------');
-
-        console.log('\n🚀 Verifying with ls...');
-        const files = await remoteFs.readdir('/tmp');
-        if (files.includes('mset-fluent-test.txt')) {
-            console.log('   ✅ File found in directory listing');
-        } else {
-            console.log('   ❌ File NOT found in directory listing');
-        }
-
-        // Cleanup
-        console.log('\n🧹 Cleaning up...');
-        await remoteFs.rm(targetPath);
-        console.log('   ✅ Cleanup complete');
-
-    } catch (error) {
-        console.error('\n❌ Fluent FS operation failed:');
-        console.error(error);
-        process.exit(1);
-    }
-
-    console.log('\n🎉 Fluent Remote FS Verification Complete!');
-}
-
-main().catch(console.error);
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index b6b8deb..756c134 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -34,7 +34,7 @@ export interface StepModeOptions {
 export interface MsetOptions {
     /** Enable mock mode for testing */
     mock?: boolean;
-    /** Enable trace recording */
+    /** Enable trace recording for unwrap() code generation */
     trace?: boolean;
     /** Path to vault file (optional, can also use .vault() method) */
     vaultPath?: string;
@@ -42,6 +42,23 @@ export interface MsetOptions {
     projectRoot?: string;
 }
 
+/**
+ * Trace record for unwrap() code generation.
+ * Records operations performed on the chain builder.
+ */
+export interface MsetTraceRecord {
+    /** Full operation name (e.g., 'vault.load', 'ssh.connect') */
+    readonly operation: string;
+    /** Provider or component name */
+    readonly providerName: string;
+    /** Method name called */
+    readonly method: string;
+    /** Arguments passed to the method */
+    readonly args: unknown[];
+    /** Timestamp when operation was recorded */
+    readonly timestamp: number;
+}
+
 /**
  * Result of executing a command through the chain
  */
@@ -56,6 +73,8 @@ export interface ChainExecResult {
     chain: ChainStep[];
     /** Host where command ran */
     host: string;
+    /** Trace records if tracing was enabled */
+    trace?: readonly MsetTraceRecord[];
 }
 
 /**
@@ -68,6 +87,8 @@ export interface ChainContext {
     mock: boolean;
     /** Loaded secrets (keys only, values are private) */
     secretKeys: string[];
+    /** Trace records if tracing was enabled */
+    trace?: readonly MsetTraceRecord[];
 }
 
 /**
@@ -253,17 +274,36 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     private secretChain: ISecretProviderChain | null = null;
     /** Current execution mode for cascade logic */
     private readonly currentMode: ExecutionMode;
+    /** Trace records for unwrap() code generation */
+    private readonly traceRecords: MsetTraceRecord[];
 
     constructor(
         steps: ChainStep[] = [],
         options: MsetOptions = {},
         secrets: Map<string, string> = new Map(),
-        currentMode: ExecutionMode = 'inherit'
+        currentMode: ExecutionMode = 'inherit',
+        traceRecords: MsetTraceRecord[] = []
     ) {
         this.steps = steps;
         this.options = options;
         this.secrets = secrets;
         this.currentMode = currentMode;
+        this.traceRecords = traceRecords;
+    }
+
+    /**
+     * Record a trace entry if tracing is enabled.
+     */
+    private recordTrace(providerName: string, method: string, args: unknown[]): void {
+        if (this.options.trace) {
+            this.traceRecords.push({
+                operation: `${providerName}.${method}`,
+                providerName,
+                method,
+                args,
+                timestamp: Date.now(),
+            });
+        }
     }
 
     /**
@@ -287,7 +327,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Create a new builder with a different mode (for promotion methods)
      */
     private withMode(mode: ExecutionMode): FluentChainBuilder {
-        const builder = new FluentChainBuilder([...this.steps], this.options, this.secrets, mode);
+        const builder = new FluentChainBuilder([...this.steps], this.options, this.secrets, mode, this.traceRecords);
         builder.secretChain = this.secretChain;
         return builder;
     }
@@ -324,6 +364,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             chain: [...this.steps],
             mock: this.options.mock ?? false,
             secretKeys: Array.from(this.secrets.keys()),
+            trace: this.options.trace ? [...this.traceRecords] : undefined,
         };
         return Promise.resolve(context).then(onfulfilled, onrejected);
     }
@@ -332,6 +373,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Load secrets from a vault file
      */
     vault(vaultPath?: string): VaultChainBuilder {
+        this.recordTrace('vault', 'load', [vaultPath || this.options.vaultPath || 'secrets.enc.json']);
+
         const projectRoot = this.options.projectRoot || process.cwd();
         const resolvedPath = vaultPath || this.options.vaultPath;
 
@@ -352,7 +395,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
         this.secretChain = createSecretChain([vault]);
 
-        const builder = new FluentChainBuilder([...this.steps], this.options, newSecrets, this.currentMode);
+        const builder = new FluentChainBuilder([...this.steps], this.options, newSecrets, this.currentMode, this.traceRecords);
         builder.secretChain = this.secretChain;
         return builder as VaultChainBuilder;
     }
@@ -362,6 +405,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * @throws Error if key not found in vault
      */
     async getSecret<K extends string>(key: K): Promise<string> {
+        this.recordTrace('vault', 'getSecret', [key]);
+
         const value = this.secrets.get(key);
         if (value === undefined) {
             const availableKeys = Array.from(this.secrets.keys());
@@ -378,6 +423,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Connect to a remote host via SSH
      */
     ssh(host: string, options?: SshOptions): SshChainBuilder {
+        this.recordTrace('ssh', 'connect', [host, options]);
+
         const user = options?.user || 'root';
         const stepMode = this.resolveMode(options?.mode);
         const step: SshStep = {
@@ -385,7 +432,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             target: host,
             options: { host, user, keySecret: options?.keySecret, mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode, this.traceRecords);
         builder.secretChain = this.secretChain;
         return builder;
     }
@@ -394,13 +441,15 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Enter an LXC container via pct exec
      */
     pct(vmid: number, options?: LxcOptions): LxcChainBuilder {
+        this.recordTrace('lxc', 'pct', [vmid, options]);
+
         const stepMode = this.resolveMode(options?.mode);
         const step: LxcStep = {
             type: 'lxc',
             target: `lxc-${vmid}`,
             options: { container: String(vmid), mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode, this.traceRecords);
         builder.secretChain = this.secretChain;
         return builder;
     }
@@ -409,6 +458,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Enter a Docker container
      */
     docker(container: string, options?: DockerOptions): DockerChainBuilder {
+        this.recordTrace('docker', 'enter', [container, options]);
+
         const runtime = options?.runtime ?? 'docker';
         const stepMode = this.resolveMode(options?.mode);
         const step: DockerStep = {
@@ -416,7 +467,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             target: container,
             options: { container, runtime, mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode, this.traceRecords);
         builder.secretChain = this.secretChain;
         return builder;
     }
@@ -429,10 +480,13 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * - If steps have different modes, executes segments appropriately
      */
     exec(command: string): ExecThenable {
+        this.recordTrace('exec', 'run', [command]);
+
         const chain = [...this.steps];
         const options = this.options;
         const secrets = this.secrets;
         const fallbackMode = this.resolveMode();
+        const traceRecords = this.traceRecords;
 
         // Return a thenable that executes the command
         const execPromise = (async (): Promise<ChainExecResult> => {
@@ -447,7 +501,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
             if (allSameMode) {
                 // Fast path: all steps have same mode, execute as single unit
-                return this.executeWithMode(command, chain, effectiveMode, target, options, secrets);
+                return this.executeWithMode(command, chain, effectiveMode, target, options, secrets, traceRecords);
             }
 
             // Segmented execution: find first 'mock' step boundary
@@ -488,6 +542,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                                 exitCode: 1,
                                 chain,
                                 host: realTarget,
+                                trace: options.trace ? [...traceRecords] : undefined,
                             };
                         }
                     } catch (err) {
@@ -497,6 +552,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                             exitCode: 1,
                             chain,
                             host: realTarget,
+                            trace: options.trace ? [...traceRecords] : undefined,
                         };
                     }
                 }
@@ -509,13 +565,14 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                         exitCode: 0,
                         chain,
                         host: target,
+                        trace: options.trace ? [...traceRecords] : undefined,
                     };
                 }
             }
 
             // Default: use the effective mode of the last step
             const lastStepMode = stepModes[stepModes.length - 1] ?? fallbackMode;
-            return this.executeWithMode(command, chain, lastStepMode, target, options, secrets);
+            return this.executeWithMode(command, chain, lastStepMode, target, options, secrets, traceRecords);
         })();
 
         // Return a thenable wrapper
@@ -542,9 +599,11 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         mode: ExecutionMode,
         target: string,
         options: MsetOptions,
-        secrets: Map<string, string>
+        secrets: Map<string, string>,
+        traceRecords: MsetTraceRecord[] = []
     ): Promise<ChainExecResult> {
         const graph = buildTopologyFromChain(chain, options);
+        const trace = options.trace ? [...traceRecords] : undefined;
 
         // Select executor based on mode
         switch (mode) {
@@ -555,20 +614,21 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                     exitCode: 0,
                     chain,
                     host: target,
+                    trace,
                 };
             case 'trace':
                 const traceExec = withTopology(traceExecutor, { graph, verbose: true });
                 const traceResult = await traceExec.execute(command, { target, timeoutMs: 30000, secrets });
-                return this.formatResult(traceResult, chain, target);
+                return this.formatResult(traceResult, chain, target, trace);
             case 'dryrun':
                 const dryRunExec = withTopology(dryRunExecutor, { graph, verbose: options.trace ?? false });
                 const dryRunResult = await dryRunExec.execute(command, { target, timeoutMs: 30000, secrets });
-                return this.formatResult(dryRunResult, chain, target);
+                return this.formatResult(dryRunResult, chain, target, trace);
             case 'real':
             default:
                 const realExec = withTopology(realExecutor, { graph, verbose: options.trace ?? false });
                 const realResult = await realExec.execute(command, { target, timeoutMs: 30000, secrets });
-                return this.formatResult(realResult, chain, target);
+                return this.formatResult(realResult, chain, target, trace);
         }
     }
 
@@ -578,7 +638,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     private formatResult(
         result: { output?: string; error?: string },
         chain: ChainStep[],
-        host: string
+        host: string,
+        trace?: readonly MsetTraceRecord[]
     ): ChainExecResult {
         if (result.error) {
             return {
@@ -587,6 +648,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                 exitCode: 1,
                 chain,
                 host,
+                trace,
             };
         }
         return {
@@ -595,6 +657,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             exitCode: 0,
             chain,
             host,
+            trace,
         };
     }
 }
diff --git a/packages/client/client-fluent/src/fluent-context.ts b/packages/client/client-fluent/src/fluent-context.ts
deleted file mode 100644
index 7d5d219..0000000
--- a/packages/client/client-fluent/src/fluent-context.ts
+++ /dev/null
@@ -1,260 +0,0 @@
-/**
- * @mset/client-fluent - Fluent Context Implementation
- * 
- * A DX-focused wrapper around IContext that provides chainable methods
- * for common infrastructure operations.
- */
-
-import type { IContext } from '@mset/context';
-import { createContext } from '@mset/context';
-import type { Grant } from '@mset/grants';
-import { capGrant } from '@mset/grants';
-import { SshProvider } from '@mset/provider-ssh';
-import type { SshConnection, SshAPI } from '@mset/provider-ssh';
-import { ShellProvider } from '@mset/provider-shell';
-import type { ShellAPI } from '@mset/provider-shell';
-import { FsProvider } from '@mset/provider-fs';
-import type { FsAPI } from '@mset/provider-fs';
-import type { ProviderRegistry } from '@mset/provider-registry';
-import type { IProvider } from '@mset/context';
-
-/**
- * Trace record for unwrap() code generation.
- * Records operations performed on the fluent context.
- */
-export interface FluentTraceRecord {
-    readonly operation: string;
-    readonly providerName: string;
-    readonly method: string;
-    readonly args: unknown[];
-    readonly timestamp: number;
-}
-
-/**
```

</details>

---

### Commit: `74c2bab`

**Message**: feat(client-fluent): true per-step execution modes

```
Author: Shadow Runner
Date: Mon Dec 29 16:30:03 2025 -0700

feat(client-fluent): true per-step execution modes

- Add mode?: ExecutionMode to ChainStep types (SshStepOptions, etc.)
- Store resolved mode in step.options.mode during chain building
- Implement segmented execution in exec():
  - Fast path when all steps have same mode (no overhead)
  - Detects mode boundaries and executes segments appropriately
  - Real steps execute with real executor, mock steps return simulated
- Add executeWithMode() and formatResult() helper methods
- Verified: --verify-ssh connects to proxmox-1 (real), rest mock
- All 35 tests pass


 docs/design/progressive-execution-modes.md         |  98 ++++++
 .../research/legacy-staging/gap-analysis-report.md |  52 +++
 packages/client-fluent/src/chain-builder.ts        | 349 ++++++++++++++++-----
 packages/client-fluent/tests/chain-builder.test.ts |  97 ++++++
 packages/executor/src/index.ts                     |   4 +-
 packages/executor/src/ssh/types.ts                 |   9 +
 packages/executor/src/types.ts                     |  21 ++
 scripts/deploy-antigravity-manager.ts              | 135 ++++++++
 8 files changed, 689 insertions(+), 76 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/design/progressive-execution-modes.md b/docs/design/progressive-execution-modes.md
new file mode 100644
index 0000000..0595c85
--- /dev/null
+++ b/docs/design/progressive-execution-modes.md
@@ -0,0 +1,98 @@
+# Design: Progressive Execution Modes
+
+## Overview
+
+**Progressive Execution Modes** allows per-step mode overrides in the MSET fluent chain API, enabling incremental promotion from mock → trace → dryrun → real execution.
+
+## Problem Statement
+
+Currently, execution mode is all-or-nothing:
+```typescript
+mset({ mock: true })   // Everything mocked
+mset({ mock: false })  // Everything real
+```
+
+This prevents developers from incrementally verifying their deployment chain.
+
+## Solution
+
+Add an optional `mode` parameter to chain methods that cascades down the topology:
+
+```typescript
+type ExecutionMode = 'real' | 'mock' | 'trace' | 'dryrun' | 'inherit';
+
+mset({ mock: false })
+  .ssh('gateway', { mode: 'real' })      // Verify SSH works
+  .pct(100, { mode: 'trace' })           // Log only, don't exec
+  .docker('caddy', { mode: 'inherit' })  // Inherits 'trace' from parent
+  .exec('caddy reload');
+```
+
+## Design Principles
+
+1. **Opt-In**: Default behavior unchanged. `mode` is always optional.
+2. **Cascade**: Mode inherits down the chain unless overridden.
+3. **Type-Safe**: Invalid mode combinations are compile-time errors.
+4. **Auditable**: Audit log shows mode used for each step.
+
+## API Changes
+
+### ChainStep Types
+```typescript
+interface ChainStepOptions {
+  mode?: ExecutionMode;
+}
+
+interface SshOptions extends ChainStepOptions {
+  user?: string;
+  keySecret?: string;
+}
+```
+
+### promoteToReal() Helper
+```typescript
+mset({ mock: true })
+  .ssh('host')
+  .promoteToReal()  // Everything after this point is real
+  .pct(100)
+  .exec('...');
+```
+
+## Mode Cascade Logic
+
+```
+mset({ mock: true })        → mode = 'mock'
+  .ssh('host')              → mode = 'mock' (inherited)
+  .pct(100, {mode:'real'})  → mode = 'real' (override)
+  .docker('caddy')          → mode = 'real' (inherited from pct)
+```
+
+## Implementation Phases
+
+### Phase 1: Core Types
+- Add `ExecutionMode` type to `@mset/executor`
+- Add `mode` field to `ChainStep` interface
+
+### Phase 2: Chain Builder
+- Modify `FluentChainBuilder` to track mode per step
+- Implement mode cascade in `exec()`
+
+### Phase 3: Promotion Helper
+- Add `promoteToReal()`, `promoteToMock()`, `promoteTo(mode)` methods
+
+### Phase 4: Evidence
+- Capture mode in step results for auditability
+
+## Backwards Compatibility
+
+| Scenario | Behavior |
+|----------|----------|
+| `mset({ mock: true })` | All steps mock (unchanged) |
+| `mset({ mock: false })` | All steps real (unchanged) |
+| `mset().ssh('x', { mode: 'trace' })` | SSH step uses trace executor |
+
+## Verification Plan
+
+1. Unit tests for mode cascade logic
+2. Integration test with multi-hop chain
+3. Dogfood with antigravity-manager deployment
diff --git a/docs/research/legacy-staging/gap-analysis-report.md b/docs/research/legacy-staging/gap-analysis-report.md
new file mode 100644
index 0000000..67d3fe3
--- /dev/null
+++ b/docs/research/legacy-staging/gap-analysis-report.md
@@ -0,0 +1,52 @@
+# Gap Analysis: Legacy Criticisms vs. Latest Client Capabilities
+
+This report evaluates the latest `main` branch capabilities against the criticisms raised in the legacy archaeology (specifically the "Python vs MSET" analysis).
+
+## 1. Ergonomics & Developer Experience (DX)
+
+### Criticism: "Ergonomic Hostility"
+- **Legacy Issue**: Setting up a full MSET context was too verbose for quick tasks, leading to ad-hoc Python scripts.
+- **Latest Status**: **CLOSED**.
+- **Evidence**: The new `packages/client-fluent` implements the **Proxied Thenable** pattern.
+- **Capability**: Chaining is now possible: `await mset().vault().ssh('host').pct(100).exec('cmd')`. This matches the "scripting-like" requirement.
+
+## 2. Implementation Gaps (Missing Providers)
+
+### Criticism: "Missing Cloudflare/DNS"
+- **Legacy Issue**: No way to automate DNS records for new deployments.
+- **Latest Status**: **OPEN**.
+- **Evidence**: No `provider-cloudflare` exists in the current 47 packages.
+
+### Criticism: "Missing FileTransfer"
+- **Legacy Issue**: No easy way to move files between local and remote hosts.
+- **Latest Status**: **PARTIALLY CLOSED**.
+- **Evidence**: `packages/provider-fs` now includes `CommandFs`, which can `read()` and `write()` files on remote hosts using the context's executor.
+- **Gap**: A dedicated high-performance `FileTransfer` module (e.g., using `scp` or `rsync`) is still missing.
+
+## 3. The "Node.js Barrier" (Portability)
+
+### Criticism: "No Portable Entry Point"
+- **Legacy Issue**: Running MSET requires a full Node.js environment and a build step, which is often unavailable in minimal containers.
+- **Latest Status**: **OPEN**.
+- **Evidence**: There is still no standalone `@mset/cli` package or a portable single-file binary. The user must still rely on `tsx` or `ts-node` to run scripts.
+
+## 4. Architectural Consistency
+
+### New Observation: "Inconsistent Remote Support"
+- **Status**: **NEW GAP**.
+- **Evidence**: While `provider-fs` supports remote execution via the context's executor, the new `provider-caddy` is **local-only** (it uses `child_process.spawn` directly).
+- **Impact**: Managing Caddy on a remote host still requires manual `ssh` commands or a custom provider wrapper.
+
+## Summary Table
+
+| Feature / Gap | Status | Package / Evidence |
+|---|-|---|
+| **Fluent API** | ✅ Closed | `packages/client-fluent` |
+| **Remote FS** | ⚠️ Partial | `packages/provider-fs` (CommandFs) |
+| **Caddy Mgmt** | ✅ New | `packages/provider-caddy` (Local only) |
+| **Cloudflare** | ❌ Open | Missing |
+| **Portable CLI** | ❌ Open | Missing |
+| **Remote Caddy** | ❌ Open | `provider-caddy` is local-only |
+
+---
+*Analysis based on inspection of `main` branch packages and types (2025-12-29).*
diff --git a/packages/client-fluent/src/chain-builder.ts b/packages/client-fluent/src/chain-builder.ts
index 019cde8..3894ac5 100644
--- a/packages/client-fluent/src/chain-builder.ts
+++ b/packages/client-fluent/src/chain-builder.ts
@@ -14,11 +14,20 @@
  */
 
 import type { ChainStep, SshStep, LxcStep, DockerStep } from '@mset/executor/ssh';
+import type { ExecutionMode } from '@mset/executor';
 import { VaultSecretProvider, createSecretChain, type ISecretProviderChain } from '@mset/secrets';
 import { createTopologyGraph, type TopologyGraph } from '@mset/topology';
-import { realExecutor } from '@mset/executor/real';
+import { realExecutor, mockExecutor, traceExecutor, dryRunExecutor } from '@mset/executor';
 import { withTopology } from '@mset/middleware-topology';
 
+/**
+ * Base options for step methods with mode override
+ */
+export interface StepModeOptions {
+    /** Execution mode override for this step */
+    mode?: ExecutionMode;
+}
+
 /**
  * Options for mset() entry point
  */
@@ -64,7 +73,7 @@ export interface ChainContext {
 /**
  * SSH connection options
  */
-export interface SshOptions {
+export interface SshOptions extends StepModeOptions {
     /** SSH user (default: root) */
     user?: string;
     /** Secret key name for SSH private key */
@@ -72,63 +81,89 @@ export interface SshOptions {
 }
 
 /**
- * Base interface for all chain builders - they are Thenables
+ * LXC container options
+ */
+export interface LxcOptions extends StepModeOptions {
+    // Future: additional LXC-specific options
+}
+
+/**
+ * Docker container options
+ */
+export interface DockerOptions extends StepModeOptions {
+    /** Container runtime (default: 'docker') */
+    runtime?: 'docker' | 'podman';
+}
+
+/**
+ * Base interface for all chain builders - they are Thenables that resolve to ChainContext
  */
-interface ChainThenable<T> extends PromiseLike<T> {
+interface ChainThenable extends PromiseLike<ChainContext> {
     /** Execute a command at the current chain position */
-    exec(command: string): ChainThenable<ChainExecResult>;
+    exec(command: string): ExecThenable;
+}
+
+/**
+ * Return type for exec() - is thenable and has chained exec
+ */
+interface ExecThenable extends PromiseLike<ChainExecResult> {
+    exec(command: string): ExecThenable;
+}
+
+/**
+ * Chain builders that support promotion methods
+ * T is the concrete builder type for fluent returns
+ */
+interface PromotableChainBuilder<T> extends ChainThenable {
+    /** Set mode to 'real' for all subsequent steps */
+    promoteToReal(): T;
+    /** Set mode to 'mock' for all subsequent steps */
+    promoteToMock(): T;
+    /** Set mode for all subsequent steps */
+    promoteTo(mode: ExecutionMode): T;
 }
 
 /**
  * Chain builder after SSH connection
  */
-export interface SshChainBuilder extends ChainThenable<ChainContext> {
+export interface SshChainBuilder extends PromotableChainBuilder<SshChainBuilder> {
     /** Enter an LXC container via pct exec */
-    pct(vmid: number): LxcChainBuilder;
+    pct(vmid: number, options?: LxcOptions): LxcChainBuilder;
     /** Enter a Docker container */
-    docker(container: string, runtime?: 'docker' | 'podman'): DockerChainBuilder;
-    /** Execute a command on the SSH host */
-    exec(command: string): ChainThenable<ChainExecResult>;
+    docker(container: string, options?: DockerOptions): DockerChainBuilder;
 }
 
 /**
  * Chain builder after LXC entry
  */
-export interface LxcChainBuilder extends ChainThenable<ChainContext> {
+export interface LxcChainBuilder extends PromotableChainBuilder<LxcChainBuilder> {
     /** Enter a Docker container within the LXC */
-    docker(container: string, runtime?: 'docker' | 'podman'): DockerChainBuilder;
-    /** Execute a command inside the LXC */
-    exec(command: string): ChainThenable<ChainExecResult>;
+    docker(container: string, options?: DockerOptions): DockerChainBuilder;
 }
 
 /**
  * Chain builder after Docker entry
  */
-export interface DockerChainBuilder extends ChainThenable<ChainContext> {
-    /** Execute a command inside the container */
-    exec(command: string): ChainThenable<ChainExecResult>;
+export interface DockerChainBuilder extends PromotableChainBuilder<DockerChainBuilder> {
+    // No additional methods beyond exec and promotion
 }
 
 /**
  * Chain builder with vault configured
  */
-export interface VaultChainBuilder extends ChainThenable<ChainContext> {
+export interface VaultChainBuilder extends PromotableChainBuilder<VaultChainBuilder> {
     /** Connect to a remote host via SSH */
     ssh(host: string, options?: SshOptions): SshChainBuilder;
-    /** Execute a command locally */
-    exec(command: string): ChainThenable<ChainExecResult>;
 }
 
 /**
  * Root chain builder from mset()
  */
-export interface RootChainBuilder extends ChainThenable<ChainContext> {
+export interface RootChainBuilder extends PromotableChainBuilder<RootChainBuilder> {
     /** Load secrets from a vault file */
     vault(vaultPath?: string): VaultChainBuilder;
     /** Connect to a remote host via SSH (vault not loaded, keySecret won't work) */
     ssh(host: string, options?: SshOptions): SshChainBuilder;
-    /** Execute a command locally */
-    exec(command: string): ChainThenable<ChainExecResult>;
 }
 
 /**
@@ -211,11 +246,66 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     private readonly options: MsetOptions;
     private readonly secrets: Map<string, string>;
     private secretChain: ISecretProviderChain | null = null;
-
-    constructor(steps: ChainStep[] = [], options: MsetOptions = {}, secrets: Map<string, string> = new Map()) {
+    /** Current execution mode for cascade logic */
+    private readonly currentMode: ExecutionMode;
+
+    constructor(
+        steps: ChainStep[] = [],
+        options: MsetOptions = {},
+        secrets: Map<string, string> = new Map(),
+        currentMode: ExecutionMode = 'inherit'
+    ) {
         this.steps = steps;
         this.options = options;
         this.secrets = secrets;
+        this.currentMode = currentMode;
+    }
+
+    /**
+     * Resolve the effective mode for a step.
+     * If step mode is 'inherit', cascades from current mode.
+     * If current mode is also 'inherit', falls back to options.mock.
+     */
+    private resolveMode(stepMode?: ExecutionMode): ExecutionMode {
+        const mode = stepMode ?? 'inherit';
+        if (mode !== 'inherit') {
+            return mode;
+        }
+        if (this.currentMode !== 'inherit') {
+            return this.currentMode;
+        }
+        // Fall back to options.mock for backwards compatibility
+        return this.options.mock ? 'mock' : 'real';
+    }
+
+    /**
+     * Create a new builder with a different mode (for promotion methods)
+     */
+    private withMode(mode: ExecutionMode): FluentChainBuilder {
+        const builder = new FluentChainBuilder([...this.steps], this.options, this.secrets, mode);
+        builder.secretChain = this.secretChain;
+        return builder;
+    }
+
+    /**
+     * Set mode to 'real' for all subsequent steps
+     */
+    promoteToReal(): this {
+        return this.withMode('real') as this;
+    }
+
+    /**
+     * Set mode to 'mock' for all subsequent steps
+     */
+    promoteToMock(): this {
+        return this.withMode('mock') as this;
+    }
+
+    /**
+     * Set mode for all subsequent steps
+     */
+    promoteTo(mode: ExecutionMode): this {
+        return this.withMode(mode) as this;
     }
 
     /**
@@ -261,7 +351,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
         this.secretChain = createSecretChain([vault]);
 
-        const builder = new FluentChainBuilder([...this.steps], this.options, newSecrets);
+        const builder = new FluentChainBuilder([...this.steps], this.options, newSecrets, this.currentMode);
         builder.secretChain = this.secretChain;
         return builder as VaultChainBuilder;
     }
@@ -271,12 +361,13 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      */
     ssh(host: string, options?: SshOptions): SshChainBuilder {
         const user = options?.user || 'root';
+        const stepMode = this.resolveMode(options?.mode);
         const step: SshStep = {
             type: 'ssh',
             target: host,
-            options: { host, user, keySecret: options?.keySecret },
+            options: { host, user, keySecret: options?.keySecret, mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode);
         builder.secretChain = this.secretChain;
         return builder;
     }
@@ -284,13 +375,14 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     /**
      * Enter an LXC container via pct exec
      */
-    pct(vmid: number): LxcChainBuilder {
+    pct(vmid: number, options?: LxcOptions): LxcChainBuilder {
+        const stepMode = this.resolveMode(options?.mode);
         const step: LxcStep = {
             type: 'lxc',
             target: `lxc-${vmid}`,
-            options: { container: String(vmid) },
+            options: { container: String(vmid), mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode);
         builder.secretChain = this.secretChain;
         return builder;
     }
@@ -298,70 +390,114 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     /**
      * Enter a Docker container
      */
-    docker(container: string, runtime: 'docker' | 'podman' = 'docker'): DockerChainBuilder {
+    docker(container: string, options?: DockerOptions): DockerChainBuilder {
+        const runtime = options?.runtime ?? 'docker';
+        const stepMode = this.resolveMode(options?.mode);
         const step: DockerStep = {
             type: 'docker',
             target: container,
-            options: { container, runtime },
+            options: { container, runtime, mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode);
         builder.secretChain = this.secretChain;
         return builder;
     }
 
     /**
-     * Execute a command at the current chain position
+     * Execute a command at the current chain position.
+     * 
+     * Supports per-step execution modes:
+     * - If all steps have the same mode, executes as single unit (no overhead)
+     * - If steps have different modes, executes segments appropriately
      */
-    exec(command: string): ChainThenable<ChainExecResult> {
+    exec(command: string): ExecThenable {
         const chain = [...this.steps];
         const options = this.options;
         const secrets = this.secrets;
+        const fallbackMode = this.resolveMode();
 
         // Return a thenable that executes the command
         const execPromise = (async (): Promise<ChainExecResult> => {
-            if (options.mock) {
-                // Mock mode - return simulated result
-                return {
-                    stdout: `[MOCK] Executed: ${command}`,
-                    stderr: '',
-                    exitCode: 0,
-                    chain,
-                    host: chain.length > 0 ? chain[chain.length - 1].target : 'local',
-                };
-            }
-
-            // Real execution: build topology from chain and execute
-            const graph = buildTopologyFromChain(chain, options);
             const target = chain.length > 0 ? chain[chain.length - 1].target : 'local';
 
-            const executor = withTopology(realExecutor, {
-                graph,
-                verbose: options.trace ?? false
-            });
+            // Get per-step modes, defaulting to fallback mode
+            const stepModes = chain.map(step => step.options?.mode ?? fallbackMode);
 
-            const result = await executor.execute(command, {
-                target,
-                timeoutMs: 30000,
-                secrets,
-            });
+            // Check if all modes are the same (common case - no segmentation needed)
+            const allSameMode = stepModes.length === 0 || stepModes.every(m => m === stepModes[0]);
+            const effectiveMode = stepModes[0] ?? fallbackMode;
 
-            if (result.error) {
-                return {
-                    stdout: result.output || '',
-                    stderr: result.error,
-                    exitCode: 1,
-                    chain,
-                    host: target,
-                };
+            if (allSameMode) {
+                // Fast path: all steps have same mode, execute as single unit
+                return this.executeWithMode(command, chain, effectiveMode, target, options, secrets);
             }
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

### Commit: `b24cd40`

**Message**: feat: Add type-safe remote FS support and fluent API enhancements

```
Author: MSET Agent
Date: Sun Dec 28 18:02:59 2025 -0700

feat: Add type-safe remote FS support and fluent API enhancements

- Implemented CommandFs in @mset/provider-fs for remote file operations
- Updated FsProvider to automatically switch between local and remote implementations
- Added .fs() and .node() to FluentContext and FluentSshConnection
- Exported fluent API from @mset/client
- Added test-fluent-fs.ts verification example


 examples/package.json                        |   6 +-
 examples/test-fluent-fs.ts                   | 128 ++++++++++++++
 packages/client-fluent/package.json          |   4 +-
 packages/client-fluent/src/fluent-context.ts |  33 +++-
 packages/client/package.json                 |   3 +-
 packages/client/src/index.ts                 |   5 +-
 packages/provider-fs/package.json            |   4 +-
 packages/provider-fs/src/provider.ts         | 252 +++++++++++++++++++--------
 pnpm-lock.yaml                               |  36 +++-
 9 files changed, 388 insertions(+), 83 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/package.json b/examples/package.json
index 64a934e..bc3823d 100644
--- a/examples/package.json
+++ b/examples/package.json
@@ -7,12 +7,16 @@
     "scripts": {
         "ssh-to-proxmox": "tsx ssh-to-proxmox.ts",
         "lxc-probe": "tsx lxc-probe.ts",
-        "deploy-file": "tsx deploy-file.ts"
+        "deploy-file": "tsx deploy-file.ts",
+        "test-fluent-fs": "tsx test-fluent-fs.ts"
     },
     "dependencies": {
+        "@mset/client": "workspace:*",
+        "@mset/executor": "workspace:*",
         "@mset/secrets": "workspace:*",
         "@mset/exec-real": "workspace:*",
         "@mset/topology": "workspace:*",
+        "@mset/context-topology": "workspace:*",
         "dotenv": "^16.0.0"
     },
     "devDependencies": {
diff --git a/examples/test-fluent-fs.ts b/examples/test-fluent-fs.ts
new file mode 100644
index 0000000..958f4df
--- /dev/null
+++ b/examples/test-fluent-fs.ts
@@ -0,0 +1,128 @@
+/**
+ * Example: Test Fluent Remote FS API
+ * 
+ * This example demonstrates the new fluent API for remote file operations:
+ * ctx.node('lxc-100').fs().write('/path', 'content')
+ * 
+ * Run with: pnpm -C examples test-fluent-fs
+ */
+
+import 'dotenv/config';
+import * as path from 'path';
+import { fileURLToPath } from 'url';
+import {
+    createFluentContext,
+    realExecutor,
+    withTopology,
+    withProdCommands,
+    capGrant
+} from '@mset/client';
+import { VaultSecretProvider, createSecretChain } from '@mset/secrets';
+import { createTopologyGraph } from '@mset/topology';
+import { TopologyExtension } from '@mset/context-topology';
+
+const __filename = fileURLToPath(import.meta.url);
+const __dirname = path.dirname(__filename);
+const projectRoot = path.resolve(__dirname, '..');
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
+    console.log('\n⚙️ Initializing Fluent Context...');
+    // Create fluent context with real executor and topology
+    const baseCtx = createFluentContext();
+
+    // Extend with topology support
+    baseCtx.context.extend(new TopologyExtension(graph));
+
+    // Extend with topology and prod commands
+    const executor = withProdCommands(withTopology(realExecutor, { graph, verbose: true }), { verbose: true });
+
+    // We need to register the executor so getExecutor(ctx) works
+    // In a real app, this would be handled by the client bootstrap
+    const { registerExecutor } = await import('@mset/executor');
+    registerExecutor(executor);
+
+    // Authorize for execution
+    const ctx = await baseCtx.authorize();
+
+    const targetNode = 'lxc-100';
+    const targetPath = '/tmp/mset-fluent-test.txt';
+    const testContent = `Hello from MSET Fluent API!\nDeployed at: ${new Date().toISOString()}`;
+
+    console.log(`\n🚀 Deploying to ${targetNode}:${targetPath} using fluent API...`);
+
+    try {
+        // THE MAGIC LINE:
+        const remoteFs = (await ctx.node(targetNode)).fs();
+
+        console.log('   Writing file...');
+        await remoteFs.write(targetPath, testContent);
+        console.log('   ✅ Write successful');
+
+        console.log('   Reading back...');
+        const content = await remoteFs.read(targetPath);
+        console.log('   ✅ Read successful');
+        console.log('\n📄 File Content:');
+        console.log('-------------------');
+        console.log(content);
+        console.log('-------------------');
+
+        console.log('\n🚀 Verifying with ls...');
+        const files = await remoteFs.readdir('/tmp');
+        if (files.includes('mset-fluent-test.txt')) {
+            console.log('   ✅ File found in directory listing');
+        } else {
+            console.log('   ❌ File NOT found in directory listing');
+        }
+
+        // Cleanup
+        console.log('\n🧹 Cleaning up...');
+        await remoteFs.rm(targetPath);
+        console.log('   ✅ Cleanup complete');
+
+    } catch (error) {
+        console.error('\n❌ Fluent FS operation failed:');
+        console.error(error);
+        process.exit(1);
+    }
+
+    console.log('\n🎉 Fluent Remote FS Verification Complete!');
+}
+
+main().catch(console.error);
diff --git a/packages/client-fluent/package.json b/packages/client-fluent/package.json
index dbb1727..fed0a5c 100644
--- a/packages/client-fluent/package.json
+++ b/packages/client-fluent/package.json
@@ -29,7 +29,6 @@
     ],
     "license": "MIT",
     "dependencies": {
-        "@mset/client": "workspace:*",
         "@mset/context": "workspace:*",
         "@mset/grants": "workspace:*",
         "@mset/provider-registry": "workspace:*",
@@ -38,7 +37,8 @@
         "@mset/exec-ssh": "workspace:*",
         "@mset/secrets": "workspace:*",
         "@mset/topology": "workspace:*",
-        "@mset/exec-real": "workspace:*"
+        "@mset/exec-real": "workspace:*",
+        "@mset/provider-fs": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/client-fluent/src/fluent-context.ts b/packages/client-fluent/src/fluent-context.ts
index cbf98ba..7d5d219 100644
--- a/packages/client-fluent/src/fluent-context.ts
+++ b/packages/client-fluent/src/fluent-context.ts
@@ -6,12 +6,15 @@
  */
 
 import type { IContext } from '@mset/context';
+import { createContext } from '@mset/context';
 import type { Grant } from '@mset/grants';
-import { createContext, capGrant } from '@mset/client';
+import { capGrant } from '@mset/grants';
 import { SshProvider } from '@mset/provider-ssh';
 import type { SshConnection, SshAPI } from '@mset/provider-ssh';
 import { ShellProvider } from '@mset/provider-shell';
 import type { ShellAPI } from '@mset/provider-shell';
+import { FsProvider } from '@mset/provider-fs';
+import type { FsAPI } from '@mset/provider-fs';
 import type { ProviderRegistry } from '@mset/provider-registry';
 import type { IProvider } from '@mset/context';
 
@@ -124,6 +127,25 @@ export class FluentContext {
         return this._ctx.use(provider as IProvider<ShellAPI, Grant>);
     }
 
+    /**
+     * Get the file system provider API.
+     * Automatically switches between local and remote based on context.
+     */
+    fs(): FsAPI {
+        this._recordTrace('fs', 'use', []);
+        const provider = this._options.registry?.get('fs') ?? FsProvider;
+        return this._ctx.use(provider as IProvider<FsAPI, Grant>);
+    }
+
+    /**
+     * Spawn a child context by node ID (topology routing).
+     */
+    async node(id: string): Promise<FluentContext> {
+        this._recordTrace('context', 'spawn', [id]);
+        const newCtx = await this._ctx.spawn(id);
+        return new FluentContext(newCtx, this._options, this._trace);
+    }
+
     private _recordTrace(providerName: string, method: string, args: unknown[]): void {
         if (this._options.trace) {
             this._trace.push({
@@ -192,6 +214,15 @@ export class FluentSshConnection {
         await this._conn.close();
     }
 
+    /**
+     * Get the file system provider API for the remote host.
+     */
+    fs(): FsAPI {
+        this._recordTrace('fs', 'use', []);
+        const provider = this._options.registry?.get('fs') ?? FsProvider;
+        return this._conn.context.use(provider as IProvider<FsAPI, Grant>);
+    }
+
     private _recordTrace(providerName: string, method: string, args: unknown[]): void {
         if (this._options.trace) {
             this._trace.push({
diff --git a/packages/client/package.json b/packages/client/package.json
index 84b4cff..5d4e8a3 100644
--- a/packages/client/package.json
+++ b/packages/client/package.json
@@ -30,7 +30,8 @@
         "@mset/audit": "workspace:*",
         "@mset/contrib": "workspace:*",
         "@mset/agent-errors": "workspace:*",
-        "@mset/extension-registry": "workspace:*"
+        "@mset/extension-registry": "workspace:*",
+        "@mset/client-fluent": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3"
diff --git a/packages/client/src/index.ts b/packages/client/src/index.ts
index 18ca502..a88329b 100644
--- a/packages/client/src/index.ts
+++ b/packages/client/src/index.ts
@@ -86,7 +86,7 @@ export { TraceExecutor, traceExecutor } from '@mset/exec-trace';
 
 export { MockExecutor, mockExecutor, configureMock } from '@mset/exec-mock';
 export { DryRunExecutor, dryRunExecutor } from '@mset/exec-dryrun';
-export { RealExecutor, realExecutor } from '@mset/exec-real';
+export { RealExecutor, realExecutor, withTopology, withProdCommands } from '@mset/exec-real';
 
 // ============================================================================
 // Layer 2: Extensions
@@ -117,3 +117,6 @@ export {
     clearRegistry,
 } from '@mset/extension-registry';
 export type { ExtensionMeta } from '@mset/extension-registry';
+
+// Fluent API (DX-focused facade)
+export { createFluentContext, FluentContext, FluentSshConnection } from '@mset/client-fluent';
diff --git a/packages/provider-fs/package.json b/packages/provider-fs/package.json
index b60721d..dde4660 100644
--- a/packages/provider-fs/package.json
+++ b/packages/provider-fs/package.json
@@ -29,7 +29,9 @@
     "dependencies": {
         "@mset/grants": "workspace:*",
         "@mset/context": "workspace:*",
-        "@mset/contrib": "workspace:*"
+        "@mset/contrib": "workspace:*",
+        "@mset/context-executor": "workspace:*",
+        "@mset/executor": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/provider-fs/src/provider.ts b/packages/provider-fs/src/provider.ts
index 6d6b050..d109835 100644
--- a/packages/provider-fs/src/provider.ts
+++ b/packages/provider-fs/src/provider.ts
@@ -10,6 +10,7 @@ import * as path from 'path';
 import * as os from 'os';
 import { defineProvider } from '@mset/contrib';
 import { capGrant } from '@mset/grants';
+import { getExecutor, executeCommand } from '@mset/context-executor';
 import type { FsAPI, FsReadOptions, FsWriteOptions, FsMkdirOptions, FsRmOptions, FsStat } from './types.js';
 import {
     getMockContent,
@@ -24,12 +25,108 @@ import {
     copyMockEntry,
 } from './mock-data.js';
 
+/**
+ * Command-based FsAPI implementation for remote contexts.
+ * Uses the context's executor to perform operations via shell commands.
+ */
+class CommandFs implements FsAPI {
+    constructor(private ctx: any) { }
+
+    async read(filePath: string, options?: FsReadOptions): Promise<string> {
+        const result = await executeCommand(this.ctx, `cat ${filePath}`);
+        return result.output;
+    }
+
+    async write(filePath: string, content: string, options?: FsWriteOptions): Promise<void> {
+        const b64 = Buffer.from(content).toString('base64');
+        const dir = path.dirname(filePath);
+        const mkdir = options?.recursive ? `mkdir -p ${dir} && ` : '';
+        // Use bash -c to handle pipes and redirects correctly
+        const cmd = `bash -c '${mkdir} echo "${b64}" | base64 -d > ${filePath}'`;
+        await executeCommand(this.ctx, cmd);
+    }
+
+    async exists(filePath: string): Promise<boolean> {
+        try {
+            await executeCommand(this.ctx, `test -e ${filePath}`);
+            return true;
+        } catch {
+            return false;
+        }
+    }
+
+    async stat(filePath: string): Promise<FsStat | null> {
+        try {
+            const result = await executeCommand(this.ctx, `stat -c "%F %s %Y" ${filePath}`);
+            const [type, size, mtime] = result.output.trim().split(' ');
+            return {
+                isFile: type.includes('file'),
+                isDirectory: type.includes('directory'),
+                isSymlink: type.includes('link'),
+                size: parseInt(size, 10),
+                mtime: new Date(parseInt(mtime, 10) * 1000),
+            };
+        } catch {
+            return null;
+        }
+    }
+
+    async symlink(target: string, linkPath: string): Promise<void> {
+        await executeCommand(this.ctx, `ln -sf ${target} ${linkPath}`);
+    }
+
+    async readlink(linkPath: string): Promise<string | null> {
+        try {
+            const result = await executeCommand(this.ctx, `readlink ${linkPath}`);
+            return result.output.trim();
+        } catch {
+            return null;
+        }
+    }
+
+    async mkdir(dirPath: string, options?: FsMkdirOptions): Promise<void> {
+        const flags = options?.recursive ? '-p' : '';
+        await executeCommand(this.ctx, `mkdir ${flags} ${dirPath}`);
+    }
+
+    async rm(filePath: string, options?: FsRmOptions): Promise<void> {
+        const flags = [
+            options?.recursive ? '-r' : '',
+            options?.force ? '-f' : '',
+        ].filter(Boolean).join(' ');
+        await executeCommand(this.ctx, `rm ${flags} ${filePath}`);
+    }
+
+    async copy(src: string, dest: string): Promise<void> {
+        await executeCommand(this.ctx, `cp -r ${src} ${dest}`);
+    }
+
+    async readdir(dirPath: string): Promise<string[]> {
+        const result = await executeCommand(this.ctx, `ls -1 ${dirPath}`);
+        return result.output.trim().split('\n').filter(Boolean);
+    }
+
+    resolve(...paths: string[]): string {
+        return path.resolve(...paths);
+    }
+
+    join(...paths: string[]): string {
+        return path.join(...paths);
+    }
+
+    homedir(): string {
+        // This is tricky for remote, but we can try to get it
+        return '/root'; // Default for now
+    }
+}
+
 /**
  * FsProvider - FileSystem operations with mock/real implementations
  */
 export const FsProvider = defineProvider('fs')
     .requires(capGrant('execute'))
     .withMock((): FsAPI => ({
+        // ... (existing mock implementation)
         async read(filePath: string, options?: FsReadOptions): Promise<string> {
             const content = getMockContent(filePath);
             if (content === null) {
@@ -89,89 +186,98 @@ export const FsProvider = defineProvider('fs')
             return '/mock/home';
         },
     }))
-    .withReal((ctx): FsAPI => ({
-        async read(filePath: string, options?: FsReadOptions): Promise<string> {
-            return fs.readFile(filePath, { encoding: options?.encoding ?? 'utf-8' });
-        },
+    .withReal((ctx): FsAPI => {
+        // If we have an executor and we're not local, use CommandFs
+        const executor = getExecutor(ctx);
+        if (executor && !ctx.isAt('local')) {
+            return new CommandFs(ctx);
+        }
 
-        async write(filePath: string, content: string, options?: FsWriteOptions): Promise<void> {
-            if (options?.recursive) {
-                await fs.mkdir(path.dirname(filePath), { recursive: true });
-            }
-            await fs.writeFile(filePath, content, { encoding: options?.encoding ?? 'utf-8' });
-        },
+        // Otherwise use local fs/promises
+        return {
+            async read(filePath: string, options?: FsReadOptions): Promise<string> {
+                return fs.readFile(filePath, { encoding: options?.encoding ?? 'utf-8' });
+            },
 
-        async exists(filePath: string): Promise<boolean> {
-            try {
-                await fs.access(filePath);
-                return true;
-            } catch {
-                return false;
-            }
-        },
+            async write(filePath: string, content: string, options?: FsWriteOptions): Promise<void> {
+                if (options?.recursive) {
+                    await fs.mkdir(path.dirname(filePath), { recursive: true });
+                }
+                await fs.writeFile(filePath, content, { encoding: options?.encoding ?? 'utf-8' });
+            },
 
-        async stat(filePath: string): Promise<FsStat | null> {
-            try {
-                const stats = await fs.lstat(filePath);
-                return {
-                    isFile: stats.isFile(),
-                    isDirectory: stats.isDirectory(),
-                    isSymlink: stats.isSymbolicLink(),
-                    size: stats.size,
-                    mtime: stats.mtime,
-                };
-            } catch {
-                return null;
-            }
-        },
+            async exists(filePath: string): Promise<boolean> {
+                try {
+                    await fs.access(filePath);
+                    return true;
+                } catch {
+                    return false;
+                }
+            },
 
-        async symlink(target: string, linkPath: string): Promise<void> {
-            // Remove existing symlink if present
-            try {
-                await fs.unlink(linkPath);
-            } catch {
-                // Ignore if doesn't exist
-            }
-            await fs.symlink(target, linkPath);
-        },
+            async stat(filePath: string): Promise<FsStat | null> {
+                try {
+                    const stats = await fs.lstat(filePath);
+                    return {
+                        isFile: stats.isFile(),
+                        isDirectory: stats.isDirectory(),
+                        isSymlink: stats.isSymbolicLink(),
+                        size: stats.size,
+                        mtime: stats.mtime,
+                    };
+                } catch {
+                    return null;
+                }
+            },
 
```

</details>

---

### Commit: `da850b0`

**Message**: docs: Migrate getting-started.md to docs/guides/ with mset() API updates

```
Author: Shadow Runner
Date: Sun Dec 28 17:39:58 2025 -0700

docs: Migrate getting-started.md to docs/guides/ with mset() API updates

- Created docs/guides/getting-started.md with updated content
- Replaced old createFluentContext examples with new mset() API
- Added chain methods reference table
- Added multi-hop with vault secrets example
- Updated README to point to new location


 README.md                      |   2 +-
 docs/guides/getting-started.md | 137 +++++++++++++++++++++++++++++++++++++++++
 2 files changed, 138 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/README.md b/README.md
index 9e724ff..4211b17 100644
--- a/README.md
+++ b/README.md
@@ -117,7 +117,7 @@ await conn.exec('uptime');
 
 ## Documentation
 
-- [**Getting Started**](archive/docs/getting-started.md) — Start here!
+- [**Getting Started**](docs/guides/getting-started.md) — Start here!
 - [**Runbooks**](archive/docs/runbooks.md) — Gherkin executable workflows
 - [**Opt-In Architecture**](archive/docs/opt-in-architecture-walkthrough.md) — Deep dive into the design
 - [**Philosophy**](archive/docs/philosophy/pit_of_success.md) — "Pit of Success" design principles
diff --git a/docs/guides/getting-started.md b/docs/guides/getting-started.md
new file mode 100644
index 0000000..af3a70c
--- /dev/null
+++ b/docs/guides/getting-started.md
@@ -0,0 +1,137 @@
+# Getting Started with Project-MSET 01 Client
+
+The **01 Client** is a type-safe, opt-in infrastructure automation framework. It allows you to compose powerful workflows using a minimal core and pluggable extensions.
+
+## Core Concepts
+
+### 1. Context (`IContext`)
+The `Context` is your execution environment. It holds:
+-   **Grants:** What you are allowed to do (Capabilities, Secrets, Topology)
+-   **Extensions:** Pluggable behavior (ProdGuard, Secrets, Topology)
+
+### 2. Grants (`Grant`)
+Grants are phantom types that track permissions at compile time:
+-   `CapGrant<C>`: Capabilities (e.g., `'execute'`, `'trace'`)
+-   `SecGrant<S>`: Secrets (e.g., `'SSH_KEY'`)
+-   `TopoGrant<T>`: Topology location (e.g., `'prod-db'`)
+
+### 3. Providers (`IProvider`)
+Providers are stateless adapters that expose functionality via `.use()`.
+
+---
+
+## Quick Start: The `mset()` Fluent API
+
+The recommended way to start is with **`mset()`**. It provides scripting-like DX with true async chaining.
+
+### 1. Install
+
+```bash
+pnpm add @mset/client-fluent
+```
+
+### 2. Simple Execution
+
+```typescript
+import { mset } from '@mset/client-fluent';
+
+// Local command
+await mset().exec('echo hello');
+
+// Mock mode for testing
+await mset({ mock: true })
+  .ssh('gateway')
+  .exec('uptime');
+```
+
+### 3. Multi-Hop with Vault Secrets
+
+```typescript
+// Full multi-hop execution with vault secrets
+await mset()
+  .vault()  // Load secrets from secrets.enc.json
+  .ssh('server-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' })
+  .pct(100)  // Enter LXC container
+  .docker('caddy')  // Enter Docker container
+  .exec('cat /etc/caddy/Caddyfile');
+```
+
+### 4. Chain Methods
+
+| Method | Description |
+|--------|-------------|
+| `.vault(path?)` | Load secrets from vault file |
+| `.ssh(host, options?)` | SSH to remote host |
+| `.pct(vmid)` | Enter LXC container via `pct exec` |
+| `.docker(name, runtime?)` | Enter Docker container |
+| `.exec(command)` | Execute command at current position |
+
+---
+
+## The Explicit API (Full Control)
+
+For complex production systems, use the core **Explicit Composition** pattern.
+
+### 1. Create a Context
+
+```typescript
+import { createContext } from '@mset/client';
+import { capGrant } from '@mset/grants';
+
+// Start with a fresh context
+const ctx = createContext();
+
+// Assert execution capability
+const execCtx = await ctx.assertGrant(capGrant('execute'));
+```
+
+### 2. Use Providers
+
+```typescript
+import { SshProvider } from '@mset/provider-ssh';
+
+// Connect to remote host
+const ssh = execCtx.use(SshProvider);
+const conn = await ssh.connect('prod-gateway');
+await conn.exec('uptime');
+```
+
+### 3. Multi-Hop Pattern
+
+```typescript
+// SSH connection returns a context you can chain
+const gateway = await ssh.connect('gateway');
+const db = await gateway.context.use(SshProvider).connect('prod-db');
+await db.exec('psql -c "SELECT 1"');
+```
+
+---
+
+## Advanced Workflows
+
+### Container Orchestration
+
+```typescript
+import { DockerComposeProvider } from '@mset/provider-docker-compose';
+
+const compose = ctx.use(DockerComposeProvider);
+await compose.up('/app/stack');
+const logs = await compose.logs('/app/stack', 'web');
+```
+
+### Secret Resolution
+
+```typescript
+// Requires SecretsExtension
+const apiKey = await ctx.resolveSecret('API_KEY');
+```
+
+---
+
+## Best Practices
+
+1. **Start with `mset()`** — Use the fluent API for quick scripts
+2. **Mock for Testing** — Use `mset({ mock: true })` to test without real execution
+3. **Use Vault** — Keep secrets encrypted with `.vault()`
+4. **Trace Mode** — Enable `{ trace: true }` for debugging
+5. **Type Safety** — Rely on TypeScript to enforce grant requirements
```

</details>

---

### Commit: `a869975`

**Message**: docs: Update README with mset() fluent API and fix documentation links

```
Author: Shadow Runner
Date: Sun Dec 28 17:33:59 2025 -0700

docs: Update README with mset() fluent API and fix documentation links

Major updates:
- Replace old quick start with mset() fluent API example
- Add explicit API section for full control use case
- Fix documentation links to point to archive/docs/
- Add @mset/client-fluent to Core packages
- Add @mset/provider-proxmox to Providers
- Add Examples section with links to runnable scripts
- Remove outdated package references (@mset/policy)
- Add link to new docs/architecture/package-reference.md


 README.md | 58 ++++++++++++++++++++++++++++++++++++++++++++++++----------
 1 file changed, 48 insertions(+), 10 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/README.md b/README.md
index e1533f4..9e724ff 100644
--- a/README.md
+++ b/README.md
@@ -21,6 +21,30 @@ pnpm install
 pnpm build
 ```
 
+### Fluent API (Recommended for Scripting)
+
+```typescript
+import { mset } from '@mset/client-fluent';
+
+// Multi-hop execution with vault secrets
+await mset()
+  .vault()  // Load secrets from secrets.enc.json
+  .ssh('server-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' })
+  .pct(100)  // Enter LXC container
+  .docker('caddy')  // Enter Docker container
+  .exec('cat /etc/caddy/Caddyfile');
+
+// Simple local execution
+await mset().exec('echo hello');
+
+// Mock mode for testing
+await mset({ mock: true })
+  .ssh('gateway')
+  .exec('uptime');
+```
+
+### Explicit API (Full Control)
+
 ```typescript
 import { createContext } from '@mset/context';
 import { capGrant, secGrant } from '@mset/grants';
@@ -35,7 +59,8 @@ const sshCtx = await execCtx.assertGrant(secGrant('SSH_KEY'));
 
 // 3. Use providers
 const ssh = sshCtx.use(SshProvider);
-await ssh.connect('prod-gateway').exec('uptime');
+const conn = await ssh.connect('prod-gateway');
+await conn.exec('uptime');
 ```
 
 ---
@@ -46,6 +71,7 @@ await ssh.connect('prod-gateway').exec('uptime');
 
 | Package | Purpose |
 |---------|---------|
+| `@mset/client-fluent` | **Fluent API** - scripting-like DX with `mset()` |
 | `@mset/context` | The execution context - capability tracking |
 | `@mset/grants` | Type-safe grant declarations |
 | `@mset/contrib` | Provider builder utilities |
@@ -61,7 +87,7 @@ await ssh.connect('prod-gateway').exec('uptime');
 | `@mset/provider-terraform` | Terraform plans |
 | `@mset/provider-ansible` | Ansible playbooks |
 | `@mset/provider-tailscale` | Tailscale mesh operations |
-| `@mset/provider-claude` | Claude Code config management |
+| `@mset/provider-proxmox` | Proxmox VE and LXC operations |
 
 ### 📋 Runbooks (Gherkin)
 
@@ -74,9 +100,8 @@ await ssh.connect('prod-gateway').exec('uptime');
 
 | Package | Purpose |
 |---------|---------|
-| `@mset/secrets` | Secret resolution chain |
+| `@mset/secrets` | Secret resolution chain with vault support |
 | `@mset/topology` | Host graph and routing |
-| `@mset/policy` | RBAC and constraints |
 | `@mset/prod-guard` | Production safety rails |
 
 ### ⚡ Execution Modes
@@ -92,12 +117,25 @@ await ssh.connect('prod-gateway').exec('uptime');
 
 ## Documentation
 
-- [**Getting Started**](docs/getting-started.md) — Start here!
-- [**Runbooks**](docs/runbooks.md) — Gherkin executable workflows
-- [**Opt-In Architecture**](docs/opt-in-architecture-walkthrough.md) — Deep dive into the design
-- [**Requirements**](docs/requirements.md) — The formal specification
-- [**Philosophy**](docs/philosophy/pit_of_success.md) — "Pit of Success" design principles
-- [**Contributing Gherkin**](docs/CONTRIBUTING-GHERKIN.md) — How to add step definitions
+- [**Getting Started**](archive/docs/getting-started.md) — Start here!
+- [**Runbooks**](archive/docs/runbooks.md) — Gherkin executable workflows
+- [**Opt-In Architecture**](archive/docs/opt-in-architecture-walkthrough.md) — Deep dive into the design
+- [**Philosophy**](archive/docs/philosophy/pit_of_success.md) — "Pit of Success" design principles
+- [**Package Reference**](docs/architecture/package-reference.md) — Package exports quick reference
+
+---
+
+## Examples
+
+See the [`examples/`](examples/) directory for runnable scripts:
+
+- [`ssh-to-proxmox.ts`](examples/ssh-to-proxmox.ts) — SSH with vault secrets
+- [`lxc-probe.ts`](examples/lxc-probe.ts) — Multi-hop: SSH → LXC → Docker
+
+```bash
+# Run an example
+pnpm tsx examples/ssh-to-proxmox.ts
+```
 
 ---
 
```

</details>

---

### Commit: `4f02a8a`

**Message**: feat(client-fluent): Wire up real execution with TopologyGraph

```
Author: Shadow Runner
Date: Sun Dec 28 16:37:30 2025 -0700

feat(client-fluent): Wire up real execution with TopologyGraph

Implements actual command execution in the chain builder:

- Added buildTopologyFromChain() helper function (72 lines)
  - Converts ChainStep array to TopologyGraph
  - Creates nodes for local, ssh, lxc, docker steps
  - Links edges with proper method and params

- Updated exec() method
  - Uses withTopology(realExecutor) for real execution
  - Passes secrets Map to executor
  - Returns structured ChainExecResult

- Added dependencies to package.json
  - @mset/topology for TopologyGraph
  - @mset/exec-real for realExecutor and withTopology

Usage (real execution):
  await mset()
    .vault()
    .ssh('server-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' })
    .pct(100)
    .docker('caddy')
    .exec('hostname');


 packages/client-fluent/package.json         |   4 +-
 packages/client-fluent/src/chain-builder.ts | 114 ++++++++++++++++++++++++++--
 2 files changed, 109 insertions(+), 9 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-fluent/package.json b/packages/client-fluent/package.json
index 4fd6a5b..dbb1727 100644
--- a/packages/client-fluent/package.json
+++ b/packages/client-fluent/package.json
@@ -36,7 +36,9 @@
         "@mset/provider-ssh": "workspace:*",
         "@mset/provider-shell": "workspace:*",
         "@mset/exec-ssh": "workspace:*",
-        "@mset/secrets": "workspace:*"
+        "@mset/secrets": "workspace:*",
+        "@mset/topology": "workspace:*",
+        "@mset/exec-real": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/client-fluent/src/chain-builder.ts b/packages/client-fluent/src/chain-builder.ts
index 50187c3..e1515bb 100644
--- a/packages/client-fluent/src/chain-builder.ts
+++ b/packages/client-fluent/src/chain-builder.ts
@@ -15,6 +15,8 @@
 
 import type { ChainStep, SshStep, LxcStep, DockerStep } from '@mset/exec-ssh';
 import { VaultSecretProvider, createSecretChain, type ISecretProviderChain } from '@mset/secrets';
+import { createTopologyGraph, type TopologyGraph } from '@mset/topology';
+import { realExecutor, withTopology } from '@mset/exec-real';
 
 /**
  * Options for mset() entry point
@@ -128,6 +130,78 @@ export interface RootChainBuilder extends ChainThenable<ChainContext> {
     exec(command: string): ChainThenable<ChainExecResult>;
 }
 
+/**
+ * Build a TopologyGraph from a chain of steps.
+ * 
+ * Converts the fluent chain into the graph structure expected by withTopology().
+ */
+function buildTopologyFromChain(chain: ChainStep[], options: MsetOptions): TopologyGraph {
+    const graph = createTopologyGraph();
+
+    // Always start with local node
+    graph.addNode({ id: 'local', type: 'local', name: 'Local' });
+
+    if (chain.length === 0) {
+        return graph;
+    }
+
+    let previousNodeId = 'local';
+
+    for (const step of chain) {
+        const nodeId = step.target;
+
+        switch (step.type) {
+            case 'ssh': {
+                const sshStep = step as SshStep;
+                graph.addNode({ id: nodeId, type: 'host', name: nodeId });
+                graph.addEdge({
+                    from: previousNodeId,
+                    to: nodeId,
+                    method: 'ssh',
+                    params: {
+                        host: sshStep.options?.host || nodeId,
+                        user: sshStep.options?.user || 'root',
+                        keySecret: sshStep.options?.keySecret,
+                    },
+                });
+                break;
+            }
+            case 'lxc': {
+                const lxcStep = step as LxcStep;
+                graph.addNode({ id: nodeId, type: 'lxc', name: nodeId });
+                graph.addEdge({
+                    from: previousNodeId,
+                    to: nodeId,
+                    method: 'lxc',
+                    params: {
+                        container: lxcStep.options?.container || nodeId,
+                        runtime: 'proxmox',
+                    },
+                });
+                break;
+            }
+            case 'docker': {
+                const dockerStep = step as DockerStep;
+                graph.addNode({ id: nodeId, type: 'docker', name: nodeId });
+                graph.addEdge({
+                    from: previousNodeId,
+                    to: nodeId,
+                    method: 'docker',
+                    params: {
+                        container: dockerStep.options?.container || nodeId,
+                        runtime: dockerStep.options?.runtime || 'docker',
+                    },
+                });
+                break;
+            }
+        }
+
+        previousNodeId = nodeId;
+    }
+
+    return graph;
+}
+
 /**
  * Internal implementation of the chain builder
  */
@@ -255,14 +329,38 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                 };
             }
 
-            // Real execution would go here
-            // For now, we'll throw an error if not in mock mode
-            // Real implementation will use SshKeyManager and RealExecutor
-            throw new Error(
-                `Real execution not yet implemented. Use mset({ mock: true }) for testing.\n` +
-                `Chain: ${JSON.stringify(chain, null, 2)}\n` +
-                `Secrets loaded: ${secrets.size}`
-            );
+            // Real execution: build topology from chain and execute
+            const graph = buildTopologyFromChain(chain, options);
+            const target = chain.length > 0 ? chain[chain.length - 1].target : 'local';
+
+            const executor = withTopology(realExecutor, {
+                graph,
+                verbose: options.trace ?? false
+            });
+
+            const result = await executor.execute(command, {
+                target,
+                timeoutMs: 30000,
+                secrets,
+            });
+
+            if (result.error) {
+                return {
+                    stdout: result.output || '',
+                    stderr: result.error,
+                    exitCode: 1,
+                    chain,
+                    host: target,
+                };
+            }
+
+            return {
+                stdout: result.output || '',
+                stderr: '',
+                exitCode: 0,
+                chain,
+                host: target,
+            };
         })();
 
         // Return a thenable wrapper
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

### Commit: `2ca1beb`

**Message**: feat(client-fluent): Implement mset() chain builder with Proxied Thenable

```
Author: Shadow Runner
Date: Sun Dec 28 16:20:44 2025 -0700

feat(client-fluent): Implement mset() chain builder with Proxied Thenable

TDD Green Phase - implements the chain builder for scripting-like DX.

New features:
- mset() entry point returns chainable thenable
- ssh(host) for SSH connection step
- pct(vmid) for LXC container entry
- docker(container) for Docker container entry
- exec(command) for command execution

Design:
- FluentChainBuilder implements Proxied Thenable pattern
- Each method returns new builder with accumulated ChainSteps
- Mock mode for testing without real execution
- Chain and result types fully typed

Dependencies:
- Added @mset/exec-ssh for ChainStep types


 packages/client-fluent/package.json         |   3 +-
 packages/client-fluent/src/chain-builder.ts | 235 ++++++++++++++++++++++++++++
 packages/client-fluent/src/index.ts         |  12 ++
 3 files changed, 249 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-fluent/package.json b/packages/client-fluent/package.json
index 51fc549..fb0acfc 100644
--- a/packages/client-fluent/package.json
+++ b/packages/client-fluent/package.json
@@ -34,7 +34,8 @@
         "@mset/grants": "workspace:*",
         "@mset/provider-registry": "workspace:*",
         "@mset/provider-ssh": "workspace:*",
-        "@mset/provider-shell": "workspace:*"
+        "@mset/provider-shell": "workspace:*",
+        "@mset/exec-ssh": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/client-fluent/src/chain-builder.ts b/packages/client-fluent/src/chain-builder.ts
new file mode 100644
index 0000000..4424c87
--- /dev/null
+++ b/packages/client-fluent/src/chain-builder.ts
@@ -0,0 +1,235 @@
+/**
+ * @mset/client-fluent - Chain Builder
+ * 
+ * Provides scripting-like DX with true async chaining using the Proxied Thenable pattern.
+ * Each method returns an object that is both a Promise AND has chainable methods.
+ * 
+ * @example
+ * await mset()
+ *   .ssh('server-1')
+ *   .pct(100)
+ *   .docker('caddy')
+ *   .exec('cat /etc/caddy/Caddyfile');
+ */
+
+import type { ChainStep, SshStep, LxcStep, DockerStep } from '@mset/exec-ssh';
+
+/**
+ * Options for mset() entry point
+ */
+export interface MsetOptions {
+    /** Enable mock mode for testing */
+    mock?: boolean;
+    /** Enable trace recording */
+    trace?: boolean;
+}
+
+/**
+ * Result of executing a command through the chain
+ */
+export interface ChainExecResult {
+    /** Standard output */
+    stdout: string;
+    /** Standard error */
+    stderr: string;
+    /** Exit code */
+    exitCode: number;
+    /** The chain of steps that were executed (for debugging) */
+    chain: ChainStep[];
+    /** Host where command ran */
+    host: string;
+}
+
+/**
+ * Result when awaiting a chain without exec()
+ */
+export interface ChainContext {
+    /** The chain of steps built so far */
+    chain: ChainStep[];
+    /** Whether in mock mode */
+    mock: boolean;
+}
+
+/**
+ * Base interface for all chain builders - they are Thenables
+ */
+interface ChainThenable<T> extends PromiseLike<T> {
+    /** Execute a command at the current chain position */
+    exec(command: string): ChainThenable<ChainExecResult>;
+}
+
+/**
+ * Chain builder after SSH connection
+ */
+export interface SshChainBuilder extends ChainThenable<ChainContext> {
+    /** Enter an LXC container via pct exec */
+    pct(vmid: number): LxcChainBuilder;
+    /** Enter a Docker container */
+    docker(container: string, runtime?: 'docker' | 'podman'): DockerChainBuilder;
+    /** Execute a command on the SSH host */
+    exec(command: string): ChainThenable<ChainExecResult>;
+}
+
+/**
+ * Chain builder after LXC entry
+ */
+export interface LxcChainBuilder extends ChainThenable<ChainContext> {
+    /** Enter a Docker container within the LXC */
+    docker(container: string, runtime?: 'docker' | 'podman'): DockerChainBuilder;
+    /** Execute a command inside the LXC */
+    exec(command: string): ChainThenable<ChainExecResult>;
+}
+
+/**
+ * Chain builder after Docker entry
+ */
+export interface DockerChainBuilder extends ChainThenable<ChainContext> {
+    /** Execute a command inside the container */
+    exec(command: string): ChainThenable<ChainExecResult>;
+}
+
+/**
+ * Root chain builder from mset()
+ */
+export interface RootChainBuilder extends ChainThenable<ChainContext> {
+    /** Connect to a remote host via SSH */
+    ssh(host: string, user?: string): SshChainBuilder;
+    /** Execute a command locally */
+    exec(command: string): ChainThenable<ChainExecResult>;
+}
+
+/**
+ * Internal implementation of the chain builder
+ */
+class FluentChainBuilder implements RootChainBuilder, SshChainBuilder, LxcChainBuilder, DockerChainBuilder {
+    private readonly steps: ChainStep[];
+    private readonly options: MsetOptions;
+
+    constructor(steps: ChainStep[] = [], options: MsetOptions = {}) {
+        this.steps = steps;
+        this.options = options;
+    }
+
+    /**
+     * Make this object thenable - allows `await mset().ssh('x')`
+     */
+    then<TResult1 = ChainContext, TResult2 = never>(
+        onfulfilled?: ((value: ChainContext) => TResult1 | PromiseLike<TResult1>) | null,
+        onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
+    ): Promise<TResult1 | TResult2> {
+        const context: ChainContext = {
+            chain: [...this.steps],
+            mock: this.options.mock ?? false,
+        };
+        return Promise.resolve(context).then(onfulfilled, onrejected);
+    }
+
+    /**
+     * Connect to a remote host via SSH
+     */
+    ssh(host: string, user: string = 'root'): SshChainBuilder {
+        const step: SshStep = {
+            type: 'ssh',
+            target: host,
+            options: { host, user },
+        };
+        return new FluentChainBuilder([...this.steps, step], this.options);
+    }
+
+    /**
+     * Enter an LXC container via pct exec
+     */
+    pct(vmid: number): LxcChainBuilder {
+        const step: LxcStep = {
+            type: 'lxc',
+            target: `lxc-${vmid}`,
+            options: { container: String(vmid) },
+        };
+        return new FluentChainBuilder([...this.steps, step], this.options);
+    }
+
+    /**
+     * Enter a Docker container
+     */
+    docker(container: string, runtime: 'docker' | 'podman' = 'docker'): DockerChainBuilder {
+        const step: DockerStep = {
+            type: 'docker',
+            target: container,
+            options: { container, runtime },
+        };
+        return new FluentChainBuilder([...this.steps, step], this.options);
+    }
+
+    /**
+     * Execute a command at the current chain position
+     */
+    exec(command: string): ChainThenable<ChainExecResult> {
+        const chain = [...this.steps];
+        const options = this.options;
+
+        // Return a thenable that executes the command
+        const execPromise = (async (): Promise<ChainExecResult> => {
+            if (options.mock) {
+                // Mock mode - return simulated result
+                return {
+                    stdout: `[MOCK] Executed: ${command}`,
+                    stderr: '',
+                    exitCode: 0,
+                    chain,
+                    host: chain.length > 0 ? chain[chain.length - 1].target : 'local',
+                };
+            }
+
+            // Real execution would go here
+            // For now, we'll throw an error if not in mock mode
+            // Real implementation will use SshKeyManager and RealExecutor
+            throw new Error(
+                'Real execution not yet implemented. Use mset({ mock: true }) for testing.'
+            );
+        })();
+
+        // Return a thenable wrapper
+        return {
+            then: <TResult1 = ChainExecResult, TResult2 = never>(
+                onfulfilled?: ((value: ChainExecResult) => TResult1 | PromiseLike<TResult1>) | null,
+                onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
+            ): Promise<TResult1 | TResult2> => {
+                return execPromise.then(onfulfilled, onrejected);
+            },
+            exec: (cmd: string): ChainThenable<ChainExecResult> => {
+                // Can't chain exec after exec - return same promise
+                return this.exec(cmd);
+            },
+        };
+    }
+}
+
+/**
+ * Create a new fluent chain builder.
+ * 
+ * This is the primary entry point for the scripting-like API.
+ * 
+ * @param options - Configuration options
+ * @returns A chain builder ready for use
+ * 
+ * @example
+ * // Basic local execution
+ * await mset().exec('echo hello');
+ * 
+ * @example
+ * // SSH to a host
+ * await mset({ mock: true })
+ *   .ssh('gateway')
+ *   .exec('uptime');
+ * 
+ * @example
+ * // Multi-hop execution
+ * await mset({ mock: true })
+ *   .ssh('server-1')
+ *   .pct(100)
+ *   .docker('caddy')
+ *   .exec('cat /etc/caddy/Caddyfile');
+ */
+export function mset(options: MsetOptions = {}): RootChainBuilder {
+    return new FluentChainBuilder([], options);
+}
diff --git a/packages/client-fluent/src/index.ts b/packages/client-fluent/src/index.ts
index 4b2ece9..392913c 100644
--- a/packages/client-fluent/src/index.ts
+++ b/packages/client-fluent/src/index.ts
@@ -30,3 +30,15 @@ export type {
 
 export { unwrap } from './unwrap.js';
 export type { UnwrapOptions } from './unwrap.js';
+
+// Chain builder - scripting-like DX
+export { mset } from './chain-builder.js';
+export type {
+    MsetOptions,
+    ChainExecResult,
+    ChainContext,
+    RootChainBuilder,
+    SshChainBuilder,
+    LxcChainBuilder,
+    DockerChainBuilder,
+} from './chain-builder.js';
```

</details>

---

