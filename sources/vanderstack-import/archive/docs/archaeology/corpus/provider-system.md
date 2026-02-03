# Archaeology Review: provider-system

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `provider-system` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/provider-system-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: provider-system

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
5. **Focus on your domain**: Only analyze patterns relevant to `provider-system`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `provider-system`

```
7ca67b4 feat: add provider-diagnostics and provider-system for chain composition
75bff7b feat(client-fluent): add hasCommands, rebootAndWait, service helpers
```

---

## Commit Details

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

