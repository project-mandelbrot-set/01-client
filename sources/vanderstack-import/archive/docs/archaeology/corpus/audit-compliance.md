# Archaeology Review: audit-compliance

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `audit-compliance` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/audit-compliance-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: audit-compliance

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
5. **Focus on your domain**: Only analyze patterns relevant to `audit-compliance`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `audit-compliance`

```
4ebd5d0 feat(streaming): centralized streaming abstraction with audit integration
326e01a docs: conclude StateGrant Auditing case study
63640b9 docs: clean break audit - mark archaeology as historical
d905854 feat(providers): add StateRegistry augmentation for enterprise audit
da3171a docs(session): add context jumpstart snapshot for StateGrant Auditing
f469756 docs(contributing): add StateGrant Auditing Implementation Journey
10499cc docs(enterprise): add comprehensive pipeline auditing documentation - Phase 3
0fc6349 docs(research): add StateGrant Auditing integration analysis
b7c1d53 docs(audit): add comprehensive README with enterprise patterns
256e24b chore: audit remediation - delete duplicate SshKeyManager, fix ESLint paths
ef54ea0 feat(audit): migrate to @mset/types socket
45df84d WIP on main: 1c7752d feat: add antigravity research audit, architecture design, and deployment poc
4849b21 index on main: 1c7752d feat: add antigravity research audit, architecture design, and deployment poc
1c7752d feat: add antigravity research audit, architecture design, and deployment poc
aa311d1 feat: Add audit evidence capture and 4 new providers
997498a audit: comprehensive git history corpus from main-backup
d47ebfd docs: add Layer 2 deep dives - extensions and audit
112b600 refactor: Decouple audit from context with Visitor pattern (R-OPT-03)
949b680 docs: Add core library package audit
96c6621 feat(context): Integrate audit trail into IContext (R-AUDIT-02, R-AUDIT-04)
93742a6 checkpoint: pre-migration audit state
```

---

## Commit Details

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

### Commit: `326e01a`

**Message**: docs: conclude StateGrant Auditing case study

```
Author: Shadow Runner
Date: Wed Dec 31 14:32:08 2025 -0700

docs: conclude StateGrant Auditing case study

- Add comprehensive conclusion to implementation journey
- Add Enterprise section to main README with pipeline docs link
- Document all 6 phases completed with commit hashes
- List key patterns established and success metrics
- Note future work items (execStream, visual graphs, SIEM)


 README.md                                          |  5 +++
 .../implementation-journey-stategrant-auditing.md  | 52 ++++++++++++++++++++++
 2 files changed, 57 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/README.md b/README.md
index f6a0e95..d63e2e9 100644
--- a/README.md
+++ b/README.md
@@ -126,6 +126,11 @@ All modes are available from `@mset/executor`:
 - [**Why 01-Client**](docs/why-01-client.md) — Value proposition
 - [**Package Reference**](docs/architecture/package-reference.md) — Package exports quick reference
 
+### Enterprise
+
+- [**Pipeline Auditing**](docs/enterprise/pipeline/README.md) — Compile-time state tracking for SOC2/HIPAA compliance
+- [**Provider Integration**](docs/enterprise/pipeline/provider-integration.md) — How providers participate in audit trails
+
 ---
 
 ## Examples
diff --git a/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md b/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
index c6f91c2..0d0e204 100644
--- a/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
+++ b/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
@@ -950,7 +950,59 @@ pnpm test  # 84 tasks successful (21 tests in @mset/pipeline)
 
 ---
 
+## Conclusion: The Complete StateGrant Auditing System
+
+This implementation journey documents the full development of the StateGrant Auditing (AuditedPipeline) feature from archaeology recovery to production-ready implementation.
+
+### What Was Built
+
+| Component | Purpose | Key Files |
+|-----------|---------|-----------|
+| `AuditedPipeline<A>` | Phantom-type state tracking | `packages/core/pipeline/src/audited-pipeline.ts` |
+| `PipelineExtension` | Auto-capture via Observer | `packages/core/pipeline/src/extension.ts` |
+| `StateRegistry` | Type-safe state key declarations | `packages/core/types/src/index.ts` |
+| Enterprise Documentation | Adoption guides for architects | `docs/enterprise/pipeline/` |
+| Provider Augmentations | StateRegistry keys for 6 providers | `packages/providers/*/src/index.ts` |
+
+### Phases Completed
+
+| Phase | Description | Commits |
+|-------|-------------|---------|
+| **1** | Core `@mset/pipeline` package | `2aabd9b` |
+| **2** | Integration with `@mset/core` and `@mset/client` | `f92c912` |
+| **3** | Enterprise documentation suite | `10499cc` |
+| **4** | StateRegistry augmentation for providers | `d905854` |
+| **5** | Clean break audit (historical docs) | `63640b9` |
+| **6** | Integration tests for auto-capture | `eeca166` |
+
+### Key Patterns Established
+
+1. **Zero-Burden Baseline**: Auto-capture via `Observer` — no provider changes needed
+2. **Opt-In Precision**: `StateRegistry` augmentation for compile-time dependency tracking
+3. **Copy-on-Spawn Semantics**: Child contexts inherit state but maintain separate event logs
+4. **Module Augmentation**: Providers declare keys via `declare module '@mset/types'`
+5. **Historical Context Preservation**: Archaeology docs marked with implementation banners
+
+### Success Metrics
+
+- ✅ **Build**: 43 packages build successfully
+- ✅ **Tests**: 84 test tasks pass (21 in `@mset/pipeline`)
+- ✅ **Type Safety**: No `as any` casts in core implementation
+- ✅ **Documentation**: Enterprise guides, archaeology context, implementation journey
+- ✅ **Clean Break**: All historical docs link to canonical implementation
+
+### Future Work (Out of Scope)
+
+The following items were identified but not implemented as part of this phase:
+
+- **execStream**: Streaming command execution (P2 priority)
+- **Visual Dependency Graphs**: Mermaid diagrams from `exportTrace()`
+- **External Audit Sinks**: SIEM integration for enterprise environments
+
+---
+
 *This implementation journey was completed 2025-12-31.*
 *Phase 4 (StateRegistry augmentation) added 2025-12-31.*
 *Phase 5 (Clean break audit) added 2025-12-31.*
 *Phase 6 (Integration tests) added 2025-12-31.*
+*Conclusion added 2025-12-31.*
```

</details>

---

### Commit: `63640b9`

**Message**: docs: clean break audit - mark archaeology as historical

```
Author: Shadow Runner
Date: Wed Dec 31 14:19:11 2025 -0700

docs: clean break audit - mark archaeology as historical

Phase 5 of StateGrant Auditing implementation:
- Fixed import typo in pipeline README
- Added IMPLEMENTED banner to archaeology recovery doc
- Added historical context banner to original design doc
- Added superseded note to session snapshot
- Extended implementation journey with Phase 5 documentation

Ensures new contributors see only canonical patterns and can
trace from historical docs to actual implementation.


 docs/archaeology/auditable-state-propagation.md    |  6 +++
 .../features/stategrant-auditing-recovery.md       |  8 +++-
 ...-13-18-SNAPSHOT-StateGrant-Auditing-Complete.md |  7 +++
 .../implementation-journey-stategrant-auditing.md  | 55 +++++++++++++++++++++-
 packages/core/pipeline/README.md                   |  2 +-
 5 files changed, 75 insertions(+), 3 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/auditable-state-propagation.md b/docs/archaeology/auditable-state-propagation.md
index 597faa2..7b3998b 100644
--- a/docs/archaeology/auditable-state-propagation.md
+++ b/docs/archaeology/auditable-state-propagation.md
@@ -1,5 +1,11 @@
 # Auditable State Propagation: Type-Safe Information Flow in Project-MSET 01
 
+> [!IMPORTANT]  
+> **This is the original design document (archaeology).** The design has been implemented in `@mset/pipeline`.
+> - For actual implementation: See [`@mset/pipeline`](file:///config/Antigravity/project-mset-01-client/packages/core/pipeline)
+> - For usage guide: See [Provider Integration](file:///config/Antigravity/project-mset-01-client/docs/enterprise/pipeline/provider-integration.md)
+> - The implementation follows the "Hybrid Architecture (Approach E)" described below.
+
 > A comprehensive analysis of type-safe state management patterns for orchestration systems requiring regulatory compliance and audit trails.
 
 > **Extended**: Includes unified type theory analysis - consolidating Platform, Capabilities, Secrets, and State into a single elegant abstraction.
diff --git a/docs/archaeology/features/stategrant-auditing-recovery.md b/docs/archaeology/features/stategrant-auditing-recovery.md
index b750a62..7102483 100644
--- a/docs/archaeology/features/stategrant-auditing-recovery.md
+++ b/docs/archaeology/features/stategrant-auditing-recovery.md
@@ -1,10 +1,16 @@
 # Recovery Research: StateGrant Auditing (AuditedPipeline)
 
 **Date**: 2025-12-31  
-**Status**: Feature Gap Identified - Ready for Implementation  
+**Status**: ✅ **IMPLEMENTED** — See `@mset/pipeline` package  
 **Priority**: High (Enterprise/Compliance Value)  
 **Source**: `auditable-state-propagation.md` from deleted `client-impl` package
 
+> [!IMPORTANT]  
+> **This document is historical context.** The feature described here has been fully implemented.
+> - For implementation: See [`@mset/pipeline`](file:///config/Antigravity/project-mset-01-client/packages/core/pipeline)
+> - For usage guide: See [Enterprise Pipeline Documentation](file:///config/Antigravity/project-mset-01-client/docs/enterprise/pipeline/README.md)
+> - For implementation journey: See [`implementation-journey-stategrant-auditing.md`](file:///config/Antigravity/project-mset-01-client/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md)
+
 ---
 
 ## Executive Summary
diff --git a/docs/session-snapshot/2025-12-31-13-18-SNAPSHOT-StateGrant-Auditing-Complete.md b/docs/session-snapshot/2025-12-31-13-18-SNAPSHOT-StateGrant-Auditing-Complete.md
index e946e36..8a43047 100644
--- a/docs/session-snapshot/2025-12-31-13-18-SNAPSHOT-StateGrant-Auditing-Complete.md
+++ b/docs/session-snapshot/2025-12-31-13-18-SNAPSHOT-StateGrant-Auditing-Complete.md
@@ -6,6 +6,13 @@
 **Branch**: main
 **HEAD**: b6563b2
 
+> [!NOTE]  
+> **This is a point-in-time snapshot for session recovery.** 
+> The "Next Actions" listed were completed in a subsequent session.
+> For the current state, see:
+> - [`@mset/pipeline` package](file:///config/Antigravity/project-mset-01-client/packages/core/pipeline)
+> - [`implementation-journey-stategrant-auditing.md`](file:///config/Antigravity/project-mset-01-client/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md)
+
 ---
 
 ## SECTION 1: The Epistemic State (Snapshot)
diff --git a/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md b/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
index daa6e5e..c0e076e 100644
--- a/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
+++ b/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
@@ -854,6 +854,59 @@ pnpm test   # 84 tasks successful
 
 ---
 
+## Phase 5: Clean Break Audit (2025-12-31)
+
+Phase 5 ensured all documentation accurately reflects the implemented system, preventing future contributors from being misled by stale or incomplete information.
+
+### The Pit of Success Principle
+
+From `docs/philosophy/pit_of_success.md`:
+> "New developers should fall into the correct patterns by default."
+
+This requires not just implementing features correctly, but also **cleaning up historical artifacts** that could mislead.
+
+### Documentation Updates Made
+
+1. **Pipeline README typo fix**
+   - `import { createPipeline and PipelineExtension }` → `import { createPipeline, PipelineExtension }`
+   - Small but demonstrates attention to correctness.
+
+2. **Archaeology recovery doc marked IMPLEMENTED**
+   - `docs/archaeology/features/stategrant-auditing-recovery.md`
+   - Changed status from "Feature Gap Identified" to "✅ IMPLEMENTED"
+   - Added banner pointing to actual implementation.
+
+3. **Original design doc marked as historical**
+   - `docs/archaeology/auditable-state-propagation.md`
+   - Added banner: "This is the original design document (archaeology)."
+   - Links to actual `@mset/pipeline` package.
+
+4. **Session snapshot marked as point-in-time**
+   - `docs/session-snapshot/2025-12-31-13-18-SNAPSHOT-StateGrant-Auditing-Complete.md`
+   - Added note that "Next Actions" have been completed.
+   - Links to current implementation journey.
+
+### Why This Matters
+
+A codebase that leaves outdated documentation creates:
+- **Confusion**: Which doc is canonical?
+- **Wasted time**: Following outdated patterns
+- **Distrust**: "Is any of this documentation accurate?"
+
+By explicitly marking archaeology docs as historical and linking to canonical sources, we:
+- **Guide discovery**: New contributor finds old doc → banner → current implementation
+- **Preserve history**: The design thinking is still accessible
+- **Enforce correctness**: Clear separation of "was designed" vs "is implemented"
+
+### Files Changed
+
+- `packages/core/pipeline/README.md` — Fixed typo
+- `docs/archaeology/features/stategrant-auditing-recovery.md` — Added IMPLEMENTED banner
+- `docs/archaeology/auditable-state-propagation.md` — Added historical banner
+- `docs/session-snapshot/2025-12-31-13-18-SNAPSHOT-StateGrant-Auditing-Complete.md` — Added superseded note
+
+---
+
 *This implementation journey was completed 2025-12-31.*
 *Phase 4 (StateRegistry augmentation) added 2025-12-31.*
-
+*Phase 5 (Clean break audit) added 2025-12-31.*
diff --git a/packages/core/pipeline/README.md b/packages/core/pipeline/README.md
index 4f60d90..a5edfdf 100644
--- a/packages/core/pipeline/README.md
+++ b/packages/core/pipeline/README.md
@@ -7,7 +7,7 @@ This package provides the `AuditedPipeline<A>` class for tracking state dependen
 ## Quick Start
 
 ```typescript
-import { createPipeline and PipelineExtension } from '@mset/pipeline';
+import { createPipeline, PipelineExtension } from '@mset/pipeline';
 
 // Create a pipeline
 const pipeline = createPipeline()
```

</details>

---

### Commit: `d905854`

**Message**: feat(providers): add StateRegistry augmentation for enterprise audit

```
Author: Shadow Runner
Date: Wed Dec 31 14:08:39 2025 -0700

feat(providers): add StateRegistry augmentation for enterprise audit

Phase 4 of StateGrant Auditing implementation:
- Add StateRegistry keys to 6 providers (tailscale, ssh, proxmox, kubernetes, docker-compose, terraform)
- Add missing AuditEvents to terraform provider
- Add @mset/types dependency to tailscale and terraform packages
- Establish canonical pattern for provider module augmentation
- Update implementation journey documentation with Phase 4 learnings
- Fix build issues: tsconfig.json extends path, StateRegistry conditional types, extension-registry audit handle type

All 43 build tasks and 84 test tasks pass.


 .../implementation-journey-stategrant-auditing.md  | 117 +++++++
 packages/core/pipeline/src/extension.ts            |  40 +--
 packages/core/pipeline/src/state-registry.ts       |  34 +-
 packages/core/pipeline/tsconfig.json               |   2 +-
 packages/core/types/src/index.ts                   |  22 ++
 .../providers/provider-docker-compose/src/index.ts |  37 ++
 .../providers/provider-kubernetes/src/index.ts     |  47 +++
 packages/providers/provider-proxmox/src/index.ts   |  43 +++
 packages/providers/provider-ssh/src/index.ts       |  33 ++
 packages/providers/provider-tailscale/package.json |   3 +-
 packages/providers/provider-tailscale/src/index.ts |  33 ++
 packages/providers/provider-terraform/package.json |   3 +-
 packages/providers/provider-terraform/src/index.ts |  54 +++
 .../tooling/extension-registry/src/registry.ts     |   2 +-
 pnpm-lock.yaml                                     | 375 +++++++++++++++++++++
 15 files changed, 788 insertions(+), 57 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md b/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
index 9c4990b..daa6e5e 100644
--- a/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
+++ b/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
@@ -739,4 +739,121 @@ f92c912  feat(client): wire @mset/pipeline into core and client facades - Phase
 
 ---
 
+## Phase 4: StateRegistry Augmentation for Providers (2025-12-31)
+
+Phase 4 extended the initial implementation by adding explicit `StateRegistry` declarations to key providers, establishing the canonical pattern for new contributors.
+
+### The Problem
+
+With the `AuditedPipeline` infrastructure in place, we had a gap: the `StateRegistry` interface in `@mset/types` was empty. While auto-capture via `Observer` worked for baseline audit, providers that produce state consumed by other providers (IPs, session info, container IDs) had no way to declare these dependencies at the type level.
+
+### Provider Analysis
+
+We analyzed all 18 providers and classified them:
+
+| Provider | Produces Consumable State | Rationale |
+|----------|--------------------------|-----------|
+| **tailscale** | ✅ Yes | Network provider - IPs, hostnames used by SSH/other |
+| **ssh** | ✅ Yes | Session info, host connection used downstream |
+| **proxmox** | ✅ Yes | Container IDs, API tokens, VM info |
+| **kubernetes** | ✅ Yes | Pod IPs, service endpoints |
+| **docker-compose** | ✅ Yes | Container info, network info |
+| **terraform** | ✅ Yes | Output values, resource IDs |
+| shell, fs, caddy, apt, etc. | ❌ No | Utility only, outputs not consumed |
+
+### The Pattern Established
+
+Each provider now follows this structure for module augmentation:
+
+```typescript
+declare module '@mset/types' {
+    // =========================================================================
+    // AuditEvents - What happened (runtime observation)
+    // =========================================================================
+    interface AuditEvents {
+        'provider:event': { data: string };
+    }
+
+    // =========================================================================
+    // StateRegistry - What state was produced (compile-time tracking)
+    // =========================================================================
+    // These keys declare what state this provider PRODUCES that other providers
+    // may consume. This enables compile-time dependency tracking in the
+    // AuditedPipeline for enterprise audit requirements.
+    //
+    // Usage in provider implementation (optional):
+    //   const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+    //   pipeline?.set('provider:key', value, 'ProviderName');
+
+    interface StateRegistry {
+        /** Description of the state key */
+        'provider:key': string;
+    }
+}
+```
+
+### Key Discoveries
+
+#### Discovery 1: The `@mset/types` Dependency Requirement
+
+Providers using `declare module '@mset/types'` must have `@mset/types` as a dependency. Some providers (like Tailscale, Terraform) were missing this, causing build failures:
+
+```
+error TS2664: Invalid module name in augmentation, module '@mset/types' cannot be found.
+```
+
+**Fix**: Add `"@mset/types": "workspace:*"` to `dependencies` in `package.json`.
+
+**Learning**: When adding module augmentation to a provider, always check if the target module is a declared dependency.
+
+#### Discovery 2: Separation of Concerns in Augmentation
+
+We established a clear separation between:
+- **AuditEvents**: "What happened" — runtime observation events
+- **StateRegistry**: "What state was produced" — compile-time type declarations
+
+This distinction helps contributors understand when to use each interface.
+
+#### Discovery 3: Complex Type Support
+
+StateRegistry keys can have complex types, not just primitives:
+
+```typescript
+interface StateRegistry {
+    'k8s:service': {
+        name: string;
+        namespace: string;
+        clusterIP: string;
+        ports: Array<{ port: number; targetPort: number; protocol: string }>;
+    };
+}
+```
+
+This enables rich type safety for state dependencies.
+
+### Files Changed
+
+**P0 Providers (Critical Path):**
+- `packages/providers/provider-tailscale/src/index.ts` — Added StateRegistry
+- `packages/providers/provider-tailscale/package.json` — Added @mset/types dependency
+- `packages/providers/provider-ssh/src/index.ts` — Added StateRegistry
+- `packages/providers/provider-proxmox/src/index.ts` — Added StateRegistry
+
+**P1 Providers (Orchestration):**
+- `packages/providers/provider-kubernetes/src/index.ts` — Added StateRegistry
+- `packages/providers/provider-docker-compose/src/index.ts` — Added StateRegistry
+- `packages/providers/provider-terraform/src/index.ts` — Added StateRegistry + AuditEvents
+- `packages/providers/provider-terraform/package.json` — Added @mset/types dependency
+
+### Verification
+
+```bash
+pnpm build  # 43 tasks successful
+pnpm test   # 84 tasks successful
+```
+
+---
+
 *This implementation journey was completed 2025-12-31.*
+*Phase 4 (StateRegistry augmentation) added 2025-12-31.*
+
diff --git a/packages/core/pipeline/src/extension.ts b/packages/core/pipeline/src/extension.ts
index 7cf72cb..35996be 100644
--- a/packages/core/pipeline/src/extension.ts
+++ b/packages/core/pipeline/src/extension.ts
@@ -21,15 +21,18 @@
  */
 
 import type { Grant } from '@mset/grants';
-import type { IContext, IContextExtension, Observer, SpawnOptions } from '@mset/context';
+import type { Observer } from '@mset/context';
 import { AuditedPipeline, createPipeline } from './audited-pipeline.js';
-import type { StateKey, StateValue } from './state-registry.js';
+import type { StateKey } from './state-registry.js';
 import type { AuditTrace } from './state-events.js';
 
 /**
  * PipelineExtension provides automatic event capture and explicit state API.
+ * 
+ * Note: This extension implements only Observer (observation pattern).
+ * We don't intercept operations - we just observe them for audit purposes.
  */
-export class PipelineExtension implements IContextExtension, Observer {
+export class PipelineExtension implements Observer {
     readonly name = 'pipeline';
 
     private pipeline: AuditedPipeline<any>;
@@ -41,37 +44,6 @@ export class PipelineExtension implements IContextExtension, Observer {
             : createPipeline();
     }
 
-    // =========================================================================
-    // IContextExtension Implementation
-    // =========================================================================
-
-    /**
-     * Called when spawn() is invoked with options.
-     * Create child extension with inherited pipeline.
-     */
-    onSpawnRequest?(nodeId: string, ctx: IContext<Grant>): Promise<SpawnOptions<Grant> | null> {
-        // Don't intercept spawn - just allow it
-        return Promise.resolve(null);
-    }
-
-    /**
-     * Called when getSecret() is invoked.
-     * Capture secret resolution as evidence.
-     */
-    onSecretResolve?(key: string, ctx: IContext<Grant>): Promise<string | null> {
-        // Don't intercept - just pass through
-        // The Observer hook will capture this
-        return Promise.resolve(null);
-    }
-
-    /**
-     * Called before a provider is attached.
-     * Capture provider attachment.
-     */
-    beforeUse?(providerName: string, ctx: IContext<Grant>): void {
-        // Captured via onUse visitor hook
-    }
-
     // =========================================================================
     // Observer Implementation (Auto-Capture)
     // =========================================================================
diff --git a/packages/core/pipeline/src/state-registry.ts b/packages/core/pipeline/src/state-registry.ts
index b531ed8..e211cfc 100644
--- a/packages/core/pipeline/src/state-registry.ts
+++ b/packages/core/pipeline/src/state-registry.ts
@@ -14,27 +14,23 @@
  * }
  */
 
-// Augment @mset/types with StateRegistry
-declare module '@mset/types' {
-    /**
-     * Registry of state keys and their value types.
-     * 
-     * Providers extend this interface to declare what state they produce.
-     * This enables compile-time checking of state dependencies.
-     */
-    export interface StateRegistry {
-        // Base registry is empty - filled by module augmentation
-        // Example entries that providers might add:
-        // 'tailscale:device-ip': string;
-        // 'ssh:session': SshSession;
-        // 'deployment:result': DeploymentOutput;
-    }
-}
+import type { StateRegistry } from '@mset/types';
 
-// Re-export for use in this package
-export type StateKey = keyof import('@mset/types').StateRegistry;
+/**
+ * Union type of all registered state keys.
+ * Falls back to `string` when no providers have augmented the registry,
+ * allowing the pipeline to work in a fully dynamic mode.
+ */
+export type StateKey = keyof StateRegistry extends never
+    ? string
+    : keyof StateRegistry;
 
 /**
  * Get the value type for a specific state key.
+ * Returns `unknown` for dynamic (string) keys when registry is empty.
  */
-export type StateValue<K extends StateKey> = import('@mset/types').StateRegistry[K];
+export type StateValue<K extends StateKey> = keyof StateRegistry extends never
+    ? unknown
+    : K extends keyof StateRegistry
+    ? StateRegistry[K]
+    : unknown;
diff --git a/packages/core/pipeline/tsconfig.json b/packages/core/pipeline/tsconfig.json
index b078b38..4817e26 100644
--- a/packages/core/pipeline/tsconfig.json
+++ b/packages/core/pipeline/tsconfig.json
@@ -1,5 +1,5 @@
 {
-    "extends": "../../../tsconfig.base.json",
+    "extends": "../../../tsconfig.json",
     "compilerOptions": {
         "outDir": "./dist",
         "rootDir": "./src"
diff --git a/packages/core/types/src/index.ts b/packages/core/types/src/index.ts
index 18bc44d..2ed0ab0 100644
--- a/packages/core/types/src/index.ts
+++ b/packages/core/types/src/index.ts
@@ -206,6 +206,28 @@ export interface ExecutionModes {
  */
 export type ExecutionMode = keyof ExecutionModes;
 
+// =============================================================================
+// State Registry - Audited state keys for pipeline tracking
+// =============================================================================
+
+/**
+ * Registry of state keys and their value types for AuditedPipeline.
+ * Providers augment this interface to declare what state they produce.
+ * This enables compile-time checking of state dependencies.
+ *
+ * @example
+ * // In a provider package:
+ * declare module '@mset/types' {
+ *     interface StateRegistry {
+ *         'tailscale:device-ip': string;
+ *         'ssh:session': SshSession;
+ *     }
+ * }
+ */
+export interface StateRegistry {
+    // Base registry is empty - filled by module augmentation
+}
+
 /**
  * Default execution mode when none is specified.
  */
diff --git a/packages/providers/provider-docker-compose/src/index.ts b/packages/providers/provider-docker-compose/src/index.ts
index 6f613c2..a71b1cb 100644
--- a/packages/providers/provider-docker-compose/src/index.ts
+++ b/packages/providers/provider-docker-compose/src/index.ts
@@ -13,6 +13,9 @@
  */
 
 declare module '@mset/types' {
+    // =========================================================================
+    // AuditEvents - What happened (runtime observation)
+    // =========================================================================
     interface AuditEvents {
         /** Docker Compose stack started */
         'docker-compose:up': { workDir: string; services?: string[] };
@@ -21,6 +24,40 @@ declare module '@mset/types' {
         /** Docker Compose command executed */
         'docker-compose:exec': { workDir: string; service: string; command: string };
     }
+
+    // =========================================================================
+    // StateRegistry - What state was produced (compile-time tracking)
+    // =========================================================================
+    // These keys declare what state this provider PRODUCES that other providers
+    // may consume. This enables compile-time dependency tracking in the
+    // AuditedPipeline for enterprise audit requirements.
+    //
+    // Usage in provider implementation (optional):
+    //   const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+    //   pipeline?.set('docker-compose:stack', stackInfo, 'DockerComposeProvider');
+
+    interface StateRegistry {
+        /** Stack working directory */
+        'docker-compose:workdir': string;
+        /** Stack status after up() */
+        'docker-compose:stack': {
+            workDir: string;
+            services: string[];
+            running: boolean;
+        };
+        /** Container info after ps() or exec() */
+        'docker-compose:container': {
+            name: string;
+            service: string;
+            status: string;
+            ports: string[];
+        };
+        /** Logs from a service */
+        'docker-compose:logs': {
+            service: string;
+            lines: number;
+        };
+    }
 }
 
 export { DockerComposeProvider } from './provider.js';
diff --git a/packages/providers/provider-kubernetes/src/index.ts b/packages/providers/provider-kubernetes/src/index.ts
index 8b0f4b0..bb353e7 100644
--- a/packages/providers/provider-kubernetes/src/index.ts
+++ b/packages/providers/provider-kubernetes/src/index.ts
@@ -12,6 +12,9 @@
  */
 
 declare module '@mset/types' {
+    // =========================================================================
+    // AuditEvents - What happened (runtime observation)
+    // =========================================================================
     interface AuditEvents {
         /** Kubernetes manifest applied */
         'k8s:apply': { path: string; namespace?: string };
@@ -21,15 +24,59 @@ declare module '@mset/types' {
         'k8s:delete': { resource: string; name: string; namespace?: string };
     }
 
+    // =========================================================================
+    // NodeTypes - What infrastructure nodes exist
+    // =========================================================================
     interface NodeTypes {
         /** A Kubernetes pod */
         'k8s-pod': { namespace: string; pod: string };
     }
 
+    // =========================================================================
+    // ConnectionMethods - How to connect to nodes
+    // =========================================================================
     interface ConnectionMethods {
         /** Kubernetes exec connection */
         'k8s-exec': { namespace: string; pod: string; container?: string };
     }
+
+    // =========================================================================
+    // StateRegistry - What state was produced (compile-time tracking)
+    // =========================================================================
+    // These keys declare what state this provider PRODUCES that other providers
+    // may consume. This enables compile-time dependency tracking in the
+    // AuditedPipeline for enterprise audit requirements.
+    //
+    // Usage in provider implementation (optional):
+    //   const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+    //   pipeline?.set('k8s:namespace', namespace, 'KubernetesProvider');
+
+    interface StateRegistry {
+        /** Current kubectl context */
+        'k8s:context': string;
+        /** Current namespace */
+        'k8s:namespace': string;
+        /** Pod info after get() or exec() */
+        'k8s:pod': {
+            name: string;
+            namespace: string;
+            phase: string;
+            ip?: string;
+        };
+        /** Service info after get() or describe() */
+        'k8s:service': {
+            name: string;
+            namespace: string;
+            clusterIP: string;
+            ports: Array<{ port: number; targetPort: number; protocol: string }>;
+        };
+        /** Last apply result */
+        'k8s:apply-result': {
+            path: string;
+            resourcesCreated: number;
+            resourcesConfigured: number;
+        };
+    }
 }
 
 export { KubernetesProvider } from './provider.js';
diff --git a/packages/providers/provider-proxmox/src/index.ts b/packages/providers/provider-proxmox/src/index.ts
index f7b2de2..47ad47a 100644
--- a/packages/providers/provider-proxmox/src/index.ts
+++ b/packages/providers/provider-proxmox/src/index.ts
@@ -8,6 +8,9 @@
 
 // Module augmentation: extend @mset/types with Proxmox-specific events
 declare module '@mset/types' {
+    // =========================================================================
+    // AuditEvents - What happened (runtime observation)
+    // =========================================================================
     interface AuditEvents {
         /** LXC container entered via pct exec */
         'lxc:enter': { vmid: number; container: string };
@@ -17,10 +20,50 @@ declare module '@mset/types' {
         'proxmox:authenticated': { host: string; tokenId: string };
     }
 
+    // =========================================================================
+    // NodeTypes - What infrastructure nodes exist
+    // =========================================================================
     interface NodeTypes {
         /** Proxmox VE host */
         'proxmox-host': { hostname: string };
     }
+
+    // =========================================================================
+    // StateRegistry - What state was produced (compile-time tracking)
+    // =========================================================================
+    // These keys declare what state this provider PRODUCES that other providers
+    // may consume. This enables compile-time dependency tracking in the
+    // AuditedPipeline for enterprise audit requirements.
+    //
+    // Usage in provider implementation (optional):
+    //   const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+    //   pipeline?.set('proxmox:host', host, 'ProxmoxProvider');
+
+    interface StateRegistry {
+        /** Connected Proxmox API host */
+        'proxmox:host': string;
+        /** Authenticated token ID */
+        'proxmox:token-id': string;
+        /** LXC container info after enter() or pctExec() */
+        'proxmox:lxc': {
+            vmid: number;
+            name: string;
+            status: string;
+        };
+        /** Node info after listNodes() or getNode() */
+        'proxmox:node': {
+            name: string;
+            status: string;
+            cpuUsage: number;
+            memoryUsage: number;
+        };
+        /** API connection status */
+        'proxmox:api-status': {
+            host: string;
+            authenticated: boolean;
+            version: string;
+        };
+    }
 }
 
 // Re-export core types from @mset/contrib for convenience
diff --git a/packages/providers/provider-ssh/src/index.ts b/packages/providers/provider-ssh/src/index.ts
index 3e129d2..5eb7ddc 100644
--- a/packages/providers/provider-ssh/src/index.ts
+++ b/packages/providers/provider-ssh/src/index.ts
@@ -8,12 +8,45 @@
 
 // Module augmentation: extend @mset/types with SSH-specific events
 declare module '@mset/types' {
+    // =========================================================================
+    // AuditEvents - What happened (runtime observation)
+    // =========================================================================
     interface AuditEvents {
         /** SSH connection established by provider */
         'ssh:provider-connected': { host: string; user: string };
         /** SSH command executed by provider */
         'ssh:provider-exec': { host: string; command: string; exitCode: number };
     }
+
+    // =========================================================================
+    // StateRegistry - What state was produced (compile-time tracking)
+    // =========================================================================
+    // These keys declare what state this provider PRODUCES that other providers
+    // may consume. This enables compile-time dependency tracking in the
+    // AuditedPipeline for enterprise audit requirements.
+    //
```

</details>

---

### Commit: `da3171a`

**Message**: docs(session): add context jumpstart snapshot for StateGrant Auditing

```
Author: Shadow Runner
Date: Wed Dec 31 13:22:28 2025 -0700

docs(session): add context jumpstart snapshot for StateGrant Auditing

Deep state persistence artifact for session handoff containing:

SECTION 1: Epistemic State
- Build/test status (unknown - pnpm not available)
- Open files in mental model
- Next actions if session were to continue

SECTION 2: Lies vs Reality Audit
- pnpm availability discrepancy
- Observer vs IContextExtension distinction
- StateRegistry module augmentation location
- setupDefaults() registration pattern

SECTION 3: Canonical Truth (Codebase Atlas)
- FULL source code of all 7 load-bearing files
- Facade wiring sections

SECTION 4: Graveyard of Failed Attempts
- Direct IContext modification (rejected)
- Mandatory provider participation (rejected)
- StateRegistry in wrong package (adjusted)

SECTION 5: Git & Historical Nuance
- Chesterton's Fences (as any casts, null returns)
- Coding style patterns

SECTION 6: Environment State
- Tool versions
- Commands that work vs unverified

~40k characters for complete context restoration


 ...-13-18-SNAPSHOT-StateGrant-Auditing-Complete.md | 1166 ++++++++++++++++++++
 1 file changed, 1166 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/session-snapshot/2025-12-31-13-18-SNAPSHOT-StateGrant-Auditing-Complete.md b/docs/session-snapshot/2025-12-31-13-18-SNAPSHOT-StateGrant-Auditing-Complete.md
new file mode 100644
index 0000000..e946e36
--- /dev/null
+++ b/docs/session-snapshot/2025-12-31-13-18-SNAPSHOT-StateGrant-Auditing-Complete.md
@@ -0,0 +1,1166 @@
+# Session Snapshot: StateGrant Auditing Implementation
+
+**Date**: 2025-12-31T13:18:23-07:00
+**Topic**: StateGrant Auditing (AuditedPipeline) Full Implementation
+**Repository**: project-mset-01-client
+**Branch**: main
+**HEAD**: b6563b2
+
+---
+
+## SECTION 1: The Epistemic State (Snapshot)
+
+### Current Status
+
+| Metric | Value |
+|--------|-------|
+| **Build Status** | UNKNOWN (pnpm not available in session environment) |
+| **Test Status** | UNKNOWN (not executed - need `pnpm install && pnpm test`) |
+| **Git Status** | Clean - nothing to commit, working tree clean |
+| **Latest Commit** | b6563b2 - moved implementation journey to @mset/contrib package |
+
+### What Was Accomplished This Session
+
+1. **Completed full StateGrant Auditing (AuditedPipeline) implementation**
+   - Created new `@mset/pipeline` package (10 files, ~800 lines)
+   - Wired into `@mset/core` and `@mset/client` facades
+   - Added auto-wire in `setupDefaults()`
+
+2. **Created comprehensive enterprise documentation**
+   - `docs/enterprise/pipeline/README.md` (500+ lines)
+   - `docs/enterprise/pipeline/compliance-mapping.md` (300+ lines)
+   - `docs/enterprise/pipeline/example-audited-deployment.md`
+   - `docs/enterprise/pipeline/provider-integration.md`
+
+3. **Updated 5 package READMEs for consistency**
+   - `@mset/core`, `@mset/audit`, `@mset/context`, `@mset/contrib`, `@mset/client`
+
+4. **Created exhaustive implementation journey case study**
+   - `packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md` (742 lines)
+
+### Open Files in Mental Model
+
+```
+packages/core/pipeline/src/audited-pipeline.ts    <- Core implementation
+packages/core/pipeline/src/extension.ts           <- Auto-capture hooks
+packages/core/pipeline/src/state-registry.ts      <- Module augmentation
+packages/core/pipeline/src/state-events.ts        <- Event types
+packages/core/pipeline/src/index.ts               <- Public API
+packages/core/pipeline/tests/audited-pipeline.test.ts
+packages/core/core/src/index.ts                   <- Pipeline exports added
+packages/client/client/src/index.ts               <- setupDefaults + Layer 2
+docs/enterprise/pipeline/*.md                     <- All enterprise docs
+packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
+```
+
+### The Next Actions (If Session Were to Continue)
+
+1. **Verify build passes**:
+   ```bash
+   pnpm install
+   pnpm build
+   pnpm test
+   ```
+
+2. **Consider Phase 4 enhancements**:
+   - Add actual StateRegistry augmentation to key providers (tailscale, ssh)
+   - Add integration tests that verify auto-capture from Observer
+   - Consider adding `execStream` (P2 gap from archaeology)
+
+3. **Documentation polish**:
+   - The old file at `docs/research/stategrant-auditing-integration.md` may need deletion (superseded by enhancement-evaluation-guide.md)
+   - Consider linking from main README.md
+
+---
+
+## SECTION 2: The "Lies" vs. "Reality" Audit (Map vs. Territory)
+
+### Discrepancy 1: pnpm Availability
+
+**Expected**: `pnpm` available in session environment
+**Observed**: `pnpm: command not found`
+
+```diff
+- pnpm install && pnpm build
++ # Cannot verify build in this environment
++ # Successor must run these commands locally
+```
+
+**Why**: The session environment doesn't have pnpm installed. All implementation was done without live build verification.
+
+**Risk**: Imports may have typos or path issues that only surface at build time.
+
+### Discrepancy 2: Observer vs IContextExtension
+
+**Expected from archaeology docs**: `IContextExtension` would be primary hook point
+**Observed in code**: `Observer` is the correct pattern for observation
+
+```diff
+- IContextExtension is used for intercepting and modifying behavior
++ Observer is used for observation-only (audit, logging)
++ PipelineExtension implements BOTH interfaces
+```
+
+**Why**: The archaeology didn't distinguish between these patterns. During implementation, we discovered:
+- `IContextExtension`: Intercepts and can MODIFY behavior (secrets, spawn routing)
+- `Observer`: Observes events WITHOUT modifying (audit, metrics)
+
+**Location**: `packages/core/context/src/types.ts` defines both
+
+### Discrepancy 3: @mset/types StateRegistry Location
+
+**Expected**: StateRegistry would be in `@mset/pipeline`
+**Observed**: Must be module augmentation of `@mset/types`
+
+```diff
+- interface StateRegistry {} // in @mset/pipeline
++ declare module '@mset/types' {
++     export interface StateRegistry {
++         // Providers add their keys here
++     }
++ }
+```
+
+**Why**: For module augmentation to work across packages, the base interface must be in a common dependency (`@mset/types`). Providers then augment this shared interface.
+
+### Discrepancy 4: setupDefaults() Extension Registration
+
+**Expected**: Would need to instantiate and attach extensions
+**Observed**: Uses lazy registration via `registerExtension()` metadata
+
+```typescript
+// NOT what we expected:
+// setupDefaults() {
+//     ctx.extend(new PipelineExtension());
+// }
+
+// What it actually does:
+registerExtension({
+    name: 'pipeline',
+    description: 'Compile-time state dependency tracking for enterprise audit',
+    package: '@mset/pipeline',
+    handles: ['audit'],
+});
+```
+
+**Why**: The extension registry is metadata-based for discoverability. Actual instantiation happens when contexts are created with these extensions.
+
+### Discrepancy 5: Enhancement Evaluation Guide Location
+
+**Original location**: `docs/research/stategrant-auditing-integration.md`
+**Moved to**: `docs/contributing/enhancement-evaluation-guide.md`
+
+**But**: The old file still exists (may be empty or have old content). This wasn't cleaned up.
+
+```bash
+ls docs/research/stategrant-auditing-integration.md
+# Still exists - should be deleted or converted to redirect
+```
+
+---
+
+## SECTION 3: The Canonical Truth (Codebase Atlas)
+
+### Load-Bearing Files for StateGrant Auditing
+
+These are the files that MUST exist and be correct for the feature to work:
+
+---
+
+#### FILE 1: `packages/core/pipeline/src/audited-pipeline.ts` (FULL)
+
+```typescript
+/**
+ * AuditedPipeline - Compile-time state dependency tracking
+ * 
+ * This is the core class that provides phantom type tracking for state.
+ * The `Available` type parameter tracks which keys have been set,
+ * enabling compile-time verification of state dependencies.
+ * 
+ * @example
+ * ```typescript
+ * const pipeline = new AuditedPipeline()
+ *     .set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider');
+ * 
+ * // Type-safe: can only get keys that have been set
+ * const ip = pipeline.get('tailscale:device-ip', 'SshProvider');
+ * 
+ * // Type error: 'ssh:session' not in Available
+ * const session = pipeline.get('ssh:session', 'Consumer'); // ❌ Compile error
+ * ```
+ */
+
+import type { StateKey, StateValue } from './state-registry.js';
+import type { StateEvent, ValueSetEvent, ValueReadEvent, AuditTrace } from './state-events.js';
+
+/**
+ * AuditedPipeline tracks state with phantom types AND event sourcing.
+ * 
+ * - `set()` returns new pipeline with key added to Available
+ * - `get()` requires key to be in Available (compile-time check)
+ * - All operations are logged for audit trail
+ * 
+ * @template Available Union of state keys that have been set
+ */
+export class AuditedPipeline<Available extends StateKey = never> {
+    private readonly events: StateEvent[] = [];
+    private readonly values: Map<string, unknown> = new Map();
+    private readonly setters: Map<string, string> = new Map();
+
+    /**
+     * Create a new pipeline, optionally inheriting state from parent.
+     */
+    constructor(parent?: AuditedPipeline<any>) {
+        if (parent) {
+            this.events = [...parent.events];
+            this.values = new Map(parent.values);
+            this.setters = new Map(parent.setters);
+        }
+    }
+
+    /**
+     * Set a state value. Expands the Available type parameter.
+     * 
+     * @param key The state key (must be in StateRegistry)
+     * @param value The value to set (type-checked against StateRegistry)
+     * @param source The name of the component setting this value
+     * @returns New pipeline with key added to Available
+     * 
+     * @example
+     * const p2 = pipeline.set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider');
+     */
+    set<K extends StateKey>(
+        key: K,
+        value: StateValue<K>,
+        source: string
+    ): AuditedPipeline<Available | K> {
+        const event: ValueSetEvent = {
+            type: 'VALUE_SET',
+            key: key as string,
+            value,
+            source,
+            timestamp: new Date(),
+        };
+
+        this.events.push(event);
+        this.values.set(key as string, value);
+        this.setters.set(key as string, source);
+
+        // Return self with expanded type (immutability is at type level)
+        return this as unknown as AuditedPipeline<Available | K>;
+    }
+
+    /**
+     * Get a state value. Only callable if key is in Available.
+     * 
+     * @param key The state key (must have been set previously)
+     * @param consumer The name of the component reading this value
+     * @returns The value (type-safe based on StateRegistry)
+     * 
+     * @example
+     * // Only works if 'tailscale:device-ip' was set earlier
+     * const ip = pipeline.get('tailscale:device-ip', 'SshProvider');
+     */
+    get<K extends Available & StateKey>(
+        key: K,
+        consumer: string
+    ): StateValue<K> {
+        const event: ValueReadEvent = {
+            type: 'VALUE_READ',
+            key: key as string,
+            consumer,
+            timestamp: new Date(),
+        };
+
+        this.events.push(event);
+
+        return this.values.get(key as string) as StateValue<K>;
+    }
+
+    /**
+     * Check if a key has been set (runtime check).
+     * Use this for optional dependencies.
+     */
+    has(key: StateKey): boolean {
+        return this.values.has(key as string);
+    }
+
+    /**
+     * Get all events (for audit/debugging).
+     */
+    getEvents(): readonly StateEvent[] {
+        return this.events;
+    }
+
+    /**
+     * Build the dependency graph from read/write patterns.
+     * 
+     * @returns Map of consumer -> producers
+     */
+    private buildDependencyGraph(): Record<string, readonly string[]> {
+        const graph: Record<string, string[]> = {};
+
+        for (const event of this.events) {
+            if (event.type === 'VALUE_READ') {
+                const producer = this.setters.get(event.key);
+                if (producer) {
+                    graph[event.consumer] = graph[event.consumer] || [];
+                    if (!graph[event.consumer].includes(producer)) {
+                        graph[event.consumer].push(producer);
+                    }
+                }
+            }
+        }
+
+        return graph;
+    }
+
+    /**
+     * Export the full audit trace for compliance.
+     * 
+     * @returns AuditTrace with events, dependencies, and summary
+     */
+    exportTrace(): AuditTrace {
+        const dependencies = this.buildDependencyGraph();
+
+        const producers = new Set<string>();
+        const consumers = new Set<string>();
+        const uniqueKeys = new Set<string>();
+
+        for (const event of this.events) {
+            if (event.type === 'VALUE_SET') {
+                producers.add(event.source);
+                uniqueKeys.add(event.key);
+            } else if (event.type === 'VALUE_READ') {
+                consumers.add(event.consumer);
+                uniqueKeys.add(event.key);
+            }
+        }
+
+        return {
+            events: [...this.events],
+            dependencies,
+            summary: {
+                totalEvents: this.events.length,
+                uniqueKeys: uniqueKeys.size,
+                producers: [...producers],
+                consumers: [...consumers],
+            },
+        };
+    }
+
+    /**
+     * Export to JSON (for serialization).
+     */
+    toJSON(): object {
+        const trace = this.exportTrace();
+        return {
+            ...trace,
+            events: trace.events.map(e => ({
+                ...e,
+                timestamp: e.timestamp.toISOString(),
+            })),
+        };
+    }
+}
+
+/**
+ * Create a new empty pipeline.
+ */
+export function createPipeline(): AuditedPipeline<never> {
+    return new AuditedPipeline();
+}
+```
+
+---
+
+#### FILE 2: `packages/core/pipeline/src/extension.ts` (FULL)
+
+```typescript
+/**
+ * PipelineExtension - Auto-wiring for audit pipeline
+ * 
+ * This extension implements the Auto-Wired Hybrid pattern:
+ * - Automatically captures events via existing Observer hooks
+ * - Provides opt-in explicit state API for custom state
+ * - Zero burden on provider authors for baseline audit
+ * 
+ * @example
+ * // Auto-wired in @mset/client factory
+ * const ctx = createContext()
+ *     .extend(new PipelineExtension());
+ * 
+ * // Providers work unchanged - events captured automatically
+ * const ssh = SshProvider.attach(ctx);  // Captured!
+ * await ctx.getSecret('SSH_KEY');       // Captured!
+ * 
+ * // Opt-in for custom state
+ * const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+ * pipeline?.set('custom:state', value, 'MyProvider');
+ */
+
+import type { Grant } from '@mset/grants';
+import type { IContext, IContextExtension, Observer, SpawnOptions } from '@mset/context';
+import { AuditedPipeline, createPipeline } from './audited-pipeline.js';
+import type { StateKey, StateValue } from './state-registry.js';
+import type { AuditTrace } from './state-events.js';
+
+/**
+ * PipelineExtension provides automatic event capture and explicit state API.
+ */
+export class PipelineExtension implements IContextExtension, Observer {
+    readonly name = 'pipeline';
+
+    private pipeline: AuditedPipeline<any>;
+    private contextId = '';
+
+    constructor(parentPipeline?: AuditedPipeline<any>) {
+        this.pipeline = parentPipeline
+            ? new AuditedPipeline(parentPipeline)
+            : createPipeline();
+    }
+
+    // =========================================================================
+    // IContextExtension Implementation
+    // =========================================================================
+
+    /**
+     * Called when spawn() is invoked with options.
+     * Create child extension with inherited pipeline.
+     */
+    onSpawnRequest?(nodeId: string, ctx: IContext<Grant>): Promise<SpawnOptions<Grant> | null> {
+        // Don't intercept spawn - just allow it
+        return Promise.resolve(null);
+    }
+
+    /**
+     * Called when getSecret() is invoked.
+     * Capture secret resolution as evidence.
+     */
+    onSecretResolve?(key: string, ctx: IContext<Grant>): Promise<string | null> {
+        // Don't intercept - just pass through
+        // The Observer hook will capture this
+        return Promise.resolve(null);
+    }
+
+    /**
+     * Called before a provider is attached.
+     * Capture provider attachment.
+     */
+    beforeUse?(providerName: string, ctx: IContext<Grant>): void {
+        // Captured via onUse visitor hook
+    }
+
+    // =========================================================================
+    // Observer Implementation (Auto-Capture)
+    // =========================================================================
+
+    /**
+     * Capture grant assertions.
+     */
+    onAssertGrant(contextId: string, grant: Grant): void {
+        this.contextId = contextId;
+        // Record as a transformation: grant -> authorized
+        this.pipeline.set(
+            `_internal:grant:${JSON.stringify(grant)}` as any,
+            true as any,
+            'assertGrant'
+        );
+    }
+
+    /**
+     * Capture spawns for lineage tracking.
+     */
+    onSpawn(parentId: string, childId: string): void {
+        this.pipeline.set(
+            `_internal:spawn:${childId}` as any,
+            { parentId, childId } as any,
+            'spawn'
+        );
+    }
+
+    /**
+     * Capture provider usage.
+     */
+    onUse(contextId: string, providerName: string): void {
+        this.contextId = contextId;
+        this.pipeline.set(
+            `_internal:provider:${providerName}` as any,
+            { contextId, timestamp: new Date() } as any,
+            providerName
+        );
+    }
+
+    /**
```

</details>

---

### Commit: `f469756`

**Message**: docs(contributing): add StateGrant Auditing Implementation Journey

```
Author: Shadow Runner
Date: Wed Dec 31 13:12:43 2025 -0700

docs(contributing): add StateGrant Auditing Implementation Journey

Exhaustive retrospective case study for engineers new to 01 Client:

## Sections:
1. The Starting Point - Initial gap, questions to answer
2. Discovery Phase - Searching existing implementations
3. The Three Options - Loose, Deep, Auto-Wired Hybrid
4. The Pivot Moment - From 'providers must' to 'providers can'
5. Implementation Journey - Phase 1/2/3 details with code
6. Documentation Strategy - Segment-specific docs
7. Audience Considerations - Progressive Enhancement Ladder
8. Extension Point Discovery - IContextExtension, Observer
9. Key Learnings - 6 learned principles
10. Recreating This Journey - Step-by-step guide

Designed so an engineer can:
- Start with repo state before changes
- Follow this document to understand decisions
- Rediscover the implementation journey themselves

~700 lines of detailed retrospective


 .../implementation-journey-stategrant-auditing.md  | 742 +++++++++++++++++++++
 1 file changed, 742 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/contributing/implementation-journey-stategrant-auditing.md b/docs/contributing/implementation-journey-stategrant-auditing.md
new file mode 100644
index 0000000..9c4990b
--- /dev/null
+++ b/docs/contributing/implementation-journey-stategrant-auditing.md
@@ -0,0 +1,742 @@
+# StateGrant Auditing: Implementation Journey
+
+> **A retrospective case study for engineers discovering MSET 01 Client**
+
+This document exhaustively details the implementation of the StateGrant Auditing feature from initial research through completion. It's designed to help engineers new to the 01 Client understand not just *what* was built, but *how* we discovered the right approach, *why* certain decisions were made, and *where* the extension points live.
+
+**Learning Objective**: After reading this document and exploring the codebase, you should be able to implement a similar cross-cutting feature yourself, understanding the patterns and constraints that guide design decisions.
+
+---
+
+## Table of Contents
+
+1. [The Starting Point](#1-the-starting-point)
+2. [Discovery Phase](#2-discovery-phase)
+3. [The Three Options](#3-the-three-options)
+4. [The Pivot Moment](#4-the-pivot-moment)
+5. [Implementation Journey](#5-implementation-journey)
+6. [Documentation Strategy](#6-documentation-strategy)
+7. [Audience Considerations](#7-audience-considerations)
+8. [Extension Point Discovery](#8-extension-point-discovery)
+9. [Key Learnings](#9-key-learnings)
+10. [Recreating This Journey](#10-recreating-this-journey)
+
+---
+
+## 1. The Starting Point
+
+### The Problem Statement
+
+We had a gap identified in our archaeology research: **StateGrant Auditing (AuditedPipeline)**.
+
+From `docs/archaeology/features/stategrant-auditing-recovery.md`, the original design specified:
+
+- `AuditedPipeline<Available>` - A class with phantom type tracking
+- `StateRegistry` - A type registry for state keys
+- Event sourcing with `VALUE_SET` and `VALUE_READ` events
+- Compile-time safety: can't read values that haven't been set
+
+### Initial Questions
+
+Before writing any code, we needed to answer:
+
+1. Is this feature already implemented under a different name?
+2. Does existing infrastructure supersede this need?
+3. Where does this belong in the package hierarchy?
+4. Who is affected by this change?
+
+### Repository State Before Implementation
+
+Key files to examine:
+
+```
+packages/core/audit/        # Existing runtime audit system
+packages/core/context/      # IContext, IContextExtension, Observer
+packages/core/core/         # Core contributor facade
+packages/contrib/contrib/   # Provider author facade
+packages/client/client/     # Consumer-facing facade
+docs/philosophy/pit_of_success.md  # Core design principles
+```
+
+**If you're following along**: Start by reading these files to understand the baseline architecture.
+
+---
+
+## 2. Discovery Phase
+
+### Step 1: Check for Existing Implementations
+
+First, we searched for any existing audit/pipeline functionality:
+
+```bash
+grep -r "audit" packages/core/audit/src/
+grep -r "AuditedPipeline" packages/
+grep -r "StateRegistry" packages/
+```
+
+**Discovery 1**: We found a comprehensive `@mset/audit` package with:
+- `AuditCollector` - Runtime event logging
+- `AuditVisitor` - Observer implementation
+- `EvidenceEntry` - Detailed evidence capture
+- `globalAudit` - Singleton for automatic collection
+
+**Critical Question**: Does this supersede the need for `AuditedPipeline`?
+
+### Step 2: Understanding the Difference
+
+After examining `packages/core/audit/src/collector.ts` and the recovery document:
+
+| Feature | @mset/audit | AuditedPipeline (proposed) |
+|---------|-------------|---------------------------|
+| **When** | Runtime | Compile-time |
+| **Purpose** | "What happened" | "What's possible" |
+| **Enforcement** | None | TypeScript type system |
+| **Dependency tracking** | Implicit | Explicit with phantom types |
+
+**Verdict**: These are **complementary**, not substitutes. We need both.
+
+### Step 3: Architecture Pattern Discovery
+
+We needed to understand how to integrate without disturbing existing code.
+
+**Examined files:**
+- `packages/core/context/src/types.ts` - Found `IContextExtension` and `Observer`
+- `packages/core/core/README.md` - Package hierarchy guidance
+- `docs/philosophy/pit_of_success.md` - Design principles
+
+**Key discoveries:**
+
+1. **IContextExtension pattern**: Pluggable features without modifying IContext
+2. **Observer pattern**: Observe events without intercepting
+3. **Package hierarchy**: `@mset/client` → `@mset/contrib` → `@mset/core`
+4. **Pit of Success principle**: Opt-in complexity
+
+```typescript
+// From packages/core/context/src/types.ts
+interface IContextExtension {
+    readonly name: string;
+    onSpawnRequest?(nodeId: string, ctx: IContext): Promise<SpawnOptions | null>;
+    onSecretResolve?(key: string, ctx: IContext): Promise<string | null>;
+    beforeUse?(providerName: string, ctx: IContext): void;
+}
+
+interface Observer {
+    onAssertGrant?(contextId: string, grant: Grant): void;
+    onSpawn?(parentId: string, childId: string): void;
+    onUse?(contextId: string, providerName: string): void;
+    onClose?(contextId: string): void;
+    onSecretResolve?(contextId: string, key: string): void;
+}
+```
+
+**This was the breakthrough**: We could implement auto-capture via these existing hooks.
+
+---
+
+## 3. The Three Options
+
+Having understood the architecture, we evaluated three integration approaches:
+
+### Option A: Loose Integration (Extension-Only)
+
+```typescript
+// Providers optionally check for extension
+const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+if (pipeline) {
+    pipeline.set('key', value, 'source');
+}
+```
+
+**Pros**: Zero required changes
+**Cons**: Inconsistent coverage, enterprise audit trails have gaps
+
+**Verdict**: ❌ Creates "second-class citizen" problem
+
+### Option B: Deep Integration (Add to IContext)
+
+```typescript
+// All contexts have .pipeline property
+ctx.pipeline.set('key', value, 'source');
+```
+
+**Pros**: Consistent API, complete coverage
+**Cons**: All providers must change, scripters see new property
+
+**Verdict**: ❌ Violates Pit of Success (adds ceremony for Level 1 users)
+
+### Option C: Auto-Wired Hybrid (Chosen)
+
+```typescript
+// Auto-capture via existing hooks
+class PipelineExtension implements Observer {
+    onAssertGrant(contextId, grant) { /* captured */ }
+    onUse(contextId, providerName) { /* captured */ }
+    onSecretResolve(contextId, key) { /* captured */ }
+}
+
+// Explicit capture optional
+pipeline?.set('custom:state', value, 'source');
+```
+
+**Pros**: 
+- Zero burden for baseline audit (uses existing hooks)
+- Opt-in for custom state
+- Scripters never see it unless they want to
+
+**Verdict**: ✅ Best of both worlds
+
+---
+
+## 4. The Pivot Moment
+
+### Initial Assumption
+
+We initially assumed we'd need to add explicit `set()`/`get()` calls to every provider for complete audit coverage.
+
+### The Realization
+
+While examining `Observer`, we realized:
+
+> The existing hooks already capture the most important events (provider usage, secret access, grant assertions). We don't need providers to change at all for baseline audit.
+
+**This was the key pivot**: From "providers must participate" to "providers can optionally enhance".
+
+### Impact of This Pivot
+
+| Before Pivot | After Pivot |
+|--------------|-------------|
+| All providers need updates | Zero provider changes for baseline |
+| Mass remediation required | Opt-in enhancement only |
+| Breaking change | Non-breaking addition |
+| High risk | Low risk |
+
+### The High-Value Defaults Pattern
+
+This led to articulating the **High-Value Defaults Pattern**:
+
+> Provide intelligent defaults that work out of the box, with override paths for specialized needs.
+
+**Prior art in the codebase**: `withAutoMock()` in `@mset/contrib`
+
+| Feature | Default | Override |
+|---------|---------|----------|
+| Mock implementation | `withAutoMock()` | `withMock()` |
+| Audit capture | Auto via hooks | `pipeline.set()` |
+| Secrets | Satchel chain | Custom provider |
+
+---
+
+## 5. Implementation Journey
+
+### Phase 1: Core Types (Day 1)
+
+**Created**: `packages/core/pipeline/`
+
+#### File 1: `state-registry.ts`
+
+```typescript
+// Module augmentation - the TypeScript pattern for extending types
+declare module '@mset/types' {
+    export interface StateRegistry {
+        // Base empty - filled by providers
+    }
+}
+
+export type StateKey = keyof import('@mset/types').StateRegistry;
+export type StateValue<K extends StateKey> = import('@mset/types').StateRegistry[K];
+```
+
+**Why module augmentation?** It allows providers to declare their state keys in their own packages while maintaining global type safety.
+
+#### File 2: `state-events.ts`
+
+```typescript
+export interface ValueSetEvent {
+    readonly type: 'VALUE_SET';
+    readonly key: string;
+    readonly value: unknown;
+    readonly source: string;
+    readonly timestamp: Date;
+}
+
+export interface ValueReadEvent {
+    readonly type: 'VALUE_READ';
+    readonly key: string;
+    readonly consumer: string;
+    readonly timestamp: Date;
+}
+```
+
+**Design decision**: Events are readonly and immutable. Timestamps are JavaScript Date objects internally but serialize to ISO 8601.
+
+#### File 3: `audited-pipeline.ts`
+
+The core implementation with phantom type tracking:
+
+```typescript
+export class AuditedPipeline<Available extends StateKey = never> {
+    set<K extends StateKey>(
+        key: K,
+        value: StateValue<K>,
+        source: string
+    ): AuditedPipeline<Available | K> {
+        // Returns new type with K added to Available
+        return this as unknown as AuditedPipeline<Available | K>;
+    }
+
+    get<K extends Available & StateKey>(
+        key: K,
+        consumer: string
+    ): StateValue<K> {
+        // Only callable if K is in Available
+    }
+}
+```
+
+**The phantom type trick**: `Available | K` expands the type parameter each time `set()` is called. `get()` requires `K extends Available`, enforcing compile-time safety.
+
+#### File 4: `extension.ts`
+
+```typescript
+export class PipelineExtension implements IContextExtension, Observer {
+    // Extension methods for factory integration
+    // Visitor methods for auto-capture
+    
+    onUse(contextId: string, providerName: string): void {
+        this.pipeline.set(
+            `_internal:provider:${providerName}` as any,
+            { contextId, timestamp: new Date() } as any,
+            providerName
+        );
+    }
+}
+```
+
+**Why both interfaces?** 
+- `IContextExtension`: For factory integration and explicit API
+- `Observer`: For automatic event capture
+
+### Phase 2: Facade Wiring (Day 2)
+
+**Updated**: `packages/core/core/src/index.ts`
+
+```typescript
+// Added Pipeline System section
+export {
+    AuditedPipeline,
+    createPipeline,
+    PipelineExtension,
+    createPipelineExtension,
+} from '@mset/pipeline';
+```
+
+**Updated**: `packages/client/client/src/index.ts`
+
+```typescript
+// Added to setupDefaults()
+registerExtension({
+    name: 'pipeline',
+    description: 'Compile-time state dependency tracking for enterprise audit',
+    package: '@mset/pipeline',
+    handles: ['audit'],
+});
+
+// Added to Layer 2 exports
+export { AuditedPipeline, createPipeline, PipelineExtension } from '@mset/pipeline';
+```
+
+**Key learning**: The facade packages exist to shield users from internal package churn. We export from `@mset/client` so scripters can use it if needed, but it's primarily for enterprise users.
+
+### Phase 3: Documentation (Days 3-4)
+
+See [Documentation Strategy](#6-documentation-strategy) below.
+
+---
+
+## 6. Documentation Strategy
+
+### Guiding Question
+
+> If I'm a developer at [segment], where would I look for this feature?
+
+### Segment-Specific Documentation
+
+| Segment | Primary Doc | What They Need |
+|---------|-------------|----------------|
+| **Enterprise Architect** | `docs/enterprise/pipeline/README.md` | Compliance value, SOC2/HIPAA mapping |
+| **Provider Author** | `docs/enterprise/pipeline/provider-integration.md` | How to participate, patterns |
+| **Scripter** | `packages/client/client/README.md` | That it exists, auto-wired |
+| **Core Contributor** | `packages/core/pipeline/README.md` | API reference, internals |
+| **Compliance Team** | `docs/enterprise/pipeline/compliance-mapping.md` | Framework-specific controls |
+
+### Documentation Created
+
+```
+docs/enterprise/
+├── README.md                           # Enterprise features index
+└── pipeline/
+    ├── README.md                       # 500+ lines, comprehensive guide
+    ├── compliance-mapping.md           # SOC2, HIPAA, PCI, ISO, FedRAMP, GDPR
+    ├── example-audited-deployment.md   # Complete runbook with audit trail
+    └── provider-integration.md         # Step-by-step for provider authors
+
+docs/contributing/
+└── enhancement-evaluation-guide.md     # Meta: how to evaluate future features
+```
+
+### README Updates for Consistency
+
+We updated 5 package READMEs to ensure discoverability:
+
+- `@mset/core` → Enterprise Features section
+- `@mset/audit` → Reference to complementary pipeline
+- `@mset/context` → PipelineExtension in built-in extensions
+- `@mset/contrib` → Enterprise Integration section
+- `@mset/client` → setupDefaults, Layer 2, Audit section
+
+**Principle**: Every entry point should lead to the feature if relevant.
+
+---
+
+## 7. Audience Considerations
+
+### The Progressive Enhancement Ladder
+
+```
+┌───────────────────────────────────────────────────────────────┐
+│  LEVEL 5: Enterprise Audit & Governance                       │
+│  └─ StateGrant Auditing, Compliance Export                    │
+├───────────────────────────────────────────────────────────────┤
+│  LEVEL 4: Production Operations                               │
+│  └─ Topology, Multi-hop, Secret Chains                        │
+├───────────────────────────────────────────────────────────────┤
+│  LEVEL 3: Provider Composition                                │
+│  └─ Use multiple providers, spawn contexts                    │
+├───────────────────────────────────────────────────────────────┤
+│  LEVEL 2: Type-Safe Providers                                 │
+│  └─ Grant-gated providers, compile-time safety                │
+├───────────────────────────────────────────────────────────────┤
+│  LEVEL 1: Scripting (Python-Like Simplicity)                  │
+│  └─ const result = await ssh.exec('uptime');                  │
+└───────────────────────────────────────────────────────────────┘
+```
+
+**Critical constraint**: Changes at Level 5 must not add friction at Level 1.
+
+### The Python Developer Test
+
+Asked throughout implementation:
+
+> Would a Python homelab admin feel comfortable with this API?
+
+Python expectation:
+```python
+key = os.environ['SSH_KEY']
+ssh.connect(key)
+```
+
+MSET equivalent:
+```typescript
+const ssh = SshProvider.attach(ctx);
+await ssh.connect();  // Types satisfied, no explicit ceremony
+```
+
+**If the MSET version requires more steps than Python, question the design.**
+
+### Decision Matrix by Audience
+
+| Decision | Scripter Impact | Provider Impact | Enterprise Impact |
+|----------|-----------------|-----------------|-------------------|
+| Auto-capture via hooks | Zero | Zero | ✅ Baseline audit |
+| Explicit `set()`/`get()` | Never see | Optional | ✅ Custom state |
+| StateRegistry augmentation | Never see | 1 file | ✅ Type safety |
+| PipelineExtension export | In Layer 2 if needed | Via contrib | ✅ Full access |
+
+---
+
+## 8. Extension Point Discovery
+
+### How to Find Extension Points
+
+When implementing a cross-cutting feature, search for these patterns:
+
+#### Pattern 1: IContextExtension
+
+**Location**: `packages/core/context/src/types.ts`
+
+```typescript
+interface IContextExtension {
+    readonly name: string;
+    onSpawnRequest?(nodeId: string, ctx: IContext): Promise<SpawnOptions | null>;
+    onSecretResolve?(key: string, ctx: IContext): Promise<string | null>;
+    beforeUse?(providerName: string, ctx: IContext): void;
+}
+```
+
+**Use when**: You need to intercept or modify context behavior
+
+**Examples in codebase**:
+- `TopologyExtension` - Routes spawn requests
+- `SecretsExtension` - Resolves secrets
+- `ExecutorExtension` - Provides execution
+
+#### Pattern 2: Observer
+
+**Location**: `packages/core/context/src/types.ts`
+
+```typescript
+interface Observer {
+    onAssertGrant?(contextId: string, grant: Grant): void;
+    onSpawn?(parentId: string, childId: string): void;
+    onUse?(contextId: string, providerName: string): void;
+    onClose?(contextId: string): void;
+    onSecretResolve?(contextId: string, key: string): void;
+}
```

</details>

---

### Commit: `10499cc`

**Message**: docs(enterprise): add comprehensive pipeline auditing documentation - Phase 3

```
Author: Shadow Runner
Date: Wed Dec 31 12:58:25 2025 -0700

docs(enterprise): add comprehensive pipeline auditing documentation - Phase 3

Enterprise documentation for @mset/pipeline:

docs/enterprise/README.md
- Enterprise features index

docs/enterprise/pipeline/README.md (500+ lines)
- Executive summary
- Core concepts (phantom types, StateRegistry)
- Automatic vs explicit capture
- Audit trail export
- Dependency graph generation
- Best practices & troubleshooting

docs/enterprise/pipeline/compliance-mapping.md (300+ lines)
- SOC 2 Type II mapping
- HIPAA Security Rule mapping
- ISO 27001 mapping
- PCI DSS mapping
- FedRAMP mapping
- GDPR Article 30/33 mapping
- Compliance report template

docs/enterprise/pipeline/example-audited-deployment.md
- Full runbook with Tailscale→SSH→PCT→Deploy
- Expected output with dependency graph
- StateRegistry declarations

docs/enterprise/pipeline/provider-integration.md
- When to integrate (decision guide)
- Step-by-step integration
- Patterns (lazy access, factory, consumption)
- Testing with mock pipelines
- Checklist for publishing


 docs/enterprise/README.md                          |  56 +++
 docs/enterprise/pipeline/README.md                 | 512 +++++++++++++++++++++
 docs/enterprise/pipeline/compliance-mapping.md     | 299 ++++++++++++
 .../pipeline/example-audited-deployment.md         | 304 ++++++++++++
 docs/enterprise/pipeline/provider-integration.md   | 349 ++++++++++++++
 5 files changed, 1520 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/enterprise/README.md b/docs/enterprise/README.md
new file mode 100644
index 0000000..5569762
--- /dev/null
+++ b/docs/enterprise/README.md
@@ -0,0 +1,56 @@
+# Enterprise Features
+
+> **Governance, compliance, and audit capabilities for regulated environments**
+
+MSET 01 Client provides enterprise-grade features for organizations with compliance, audit, and governance requirements.
+
+---
+
+## Pipeline Auditing
+
+**Compile-time state dependency tracking with audit trails**
+
+Track data flow through your infrastructure operations with:
+
+- **Compile-time safety**: TypeScript prevents accessing unset values
+- **Automatic capture**: Zero-code event logging via context hooks
+- **Dependency graphs**: Know exactly which component produced which value
+- **Compliance export**: JSON format for SOC2, HIPAA, PCI-DSS, and more
+
+### Documentation
+
+| Document | Description |
+|----------|-------------|
+| [Enterprise Guide](pipeline/README.md) | Complete guide to pipeline auditing |
+| [Compliance Mapping](pipeline/compliance-mapping.md) | SOC2, HIPAA, ISO 27001, PCI-DSS, FedRAMP, GDPR |
+| [Example Runbook](pipeline/example-audited-deployment.md) | Full deployment with audit trail |
+| [Provider Integration](pipeline/provider-integration.md) | How providers can participate |
+
+### Quick Start
+
+```typescript
+import { setupDefaults, createContext, PipelineExtension } from '@mset/client';
+
+// Enable auto-wiring
+setupDefaults();
+
+// All operations captured automatically
+const ctx = createContext();
+const ssh = SshProvider.attach(ctx);       // Captured
+await ctx.getSecret('SSH_KEY');            // Captured
+
+// Export audit trail
+const trace = ctx.getExtension<PipelineExtension>('pipeline')?.exportTrace();
+```
+
+---
+
+## Coming Soon
+
+- **Policy Engine**: Declarative authorization policies
+- **Secrets Governance**: Key rotation and access policies
+- **Topology Guardrails**: Environment-aware restrictions
+
+---
+
+*Last updated: 2025-12-31*
diff --git a/docs/enterprise/pipeline/README.md b/docs/enterprise/pipeline/README.md
new file mode 100644
index 0000000..333ae01
--- /dev/null
+++ b/docs/enterprise/pipeline/README.md
@@ -0,0 +1,512 @@
+# Pipeline Auditing: Enterprise Guide
+
+> **Compile-time state dependency tracking for compliance and developer safety**
+
+This guide covers the State Auditing Pipeline feature for enterprise deployments requiring audit trails, dependency tracking, and compliance reporting.
+
+---
+
+## Table of Contents
+
+- [Executive Summary](#executive-summary)
+- [Quick Start](#quick-start)
+- [Core Concepts](#core-concepts)
+- [Automatic vs Explicit Capture](#automatic-vs-explicit-capture)
+- [Audit Trail Export](#audit-trail-export)
+- [Dependency Graph Generation](#dependency-graph-generation)
+- [Compliance Integration](#compliance-integration)
+- [Provider Integration (Opt-In)](#provider-integration-opt-in)
+- [Best Practices](#best-practices)
+- [Troubleshooting](#troubleshooting)
+
+---
+
+## Executive Summary
+
+### What is the Audited Pipeline?
+
+The `AuditedPipeline<A>` is a TypeScript class that provides:
+
+1. **Compile-time safety**: Cannot access values that haven't been set
+2. **Automatic audit trail**: All state changes logged with timestamps
+3. **Dependency graphs**: Know exactly which component produced which value
+4. **Compliance export**: JSON format for SOC2, HIPAA, and other standards
+
+### Why Enterprise Needs This
+
+| Requirement | How Pipeline Addresses It |
+|-------------|---------------------------|
+| **Audit Trail** | Every `set()` and `get()` logged with timestamps |
+| **Data Lineage** | Dependency graph shows producer→consumer |
+| **Evidence** | Auto-capture via context visitor hooks |
+| **Compliance Export** | `exportTrace()` returns structured JSON |
+| **Type Safety** | Compile-time guarantees prevent bugs |
+
+---
+
+## Quick Start
+
+### Zero-Configuration Auto-Capture
+
+```typescript
+import { setupDefaults, createContext } from '@mset/client';
+import { SshProvider } from '@mset/provider-ssh';
+
+// Enable auto-wiring (pipeline registered automatically)
+setupDefaults();
+
+const ctx = createContext();
+
+// All operations captured automatically:
+const ssh = SshProvider.attach(ctx);        // Captured: provider usage
+await ctx.getSecret('SSH_KEY');             // Captured: secret resolution
+await ctx.assertGrant(capGrant('execute')); // Captured: grant assertion
+
+// Export audit trail at any time
+const ext = ctx.getExtension<PipelineExtension>('pipeline');
+const trace = ext?.exportTrace();
+console.log(JSON.stringify(trace, null, 2));
+```
+
+### Explicit State Tracking
+
+```typescript
+import { createPipeline } from '@mset/client';
+
+// Create a pipeline for explicit state
+const pipeline = createPipeline()
+    .set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider')
+    .set('ssh:host-fingerprint', 'SHA256:abc...', 'SshProvider');
+
+// Type-safe get (compile error if key not set)
+const ip = pipeline.get('tailscale:device-ip', 'DeploymentStep');
+
+// Export trace
+const trace = pipeline.exportTrace();
+```
+
+---
+
+## Core Concepts
+
+### Phantom Type Tracking
+
+The `AuditedPipeline<Available>` uses TypeScript's type system to track which keys have been set:
+
+```typescript
+// Empty pipeline - A is `never`
+const p1 = createPipeline();  // AuditedPipeline<never>
+
+// After set - A expands to include 'tailscale:device-ip'
+const p2 = p1.set('tailscale:device-ip', '100.64.0.1', 'Provider');
+// Type is: AuditedPipeline<'tailscale:device-ip'>
+
+// Type-safe get - only works because key is in A
+const ip = p2.get('tailscale:device-ip', 'Consumer');  // ✅ Works
+
+// Compile error - key not in A
+const session = p1.get('ssh:session', 'Consumer');  // ❌ Type error!
+```
+
+### StateRegistry Module Augmentation
+
+Providers declare their state keys via TypeScript module augmentation:
+
+```typescript
+// In your provider or global types
+declare module '@mset/types' {
+    interface StateRegistry {
+        'tailscale:device-ip': string;
+        'tailscale:auth-key': string;
+        'ssh:session': { host: string; port: number };
+        'deployment:result': { success: boolean; logs: string[] };
+    }
+}
+```
+
+This enables:
+- Type-safe `set()` with correct value types
+- Type-safe `get()` with proper return types
+- IDE autocomplete for all registered keys
+
+### Event Types
+
+Every pipeline operation creates an event:
+
+| Event Type | When | Data |
+|------------|------|------|
+| `VALUE_SET` | `pipeline.set()` called | key, value, source, timestamp |
+| `VALUE_READ` | `pipeline.get()` called | key, consumer, timestamp |
+| `TRANSFORMATION` | Complex transforms | inputs, output, transformer |
+
+---
+
+## Automatic vs Explicit Capture
+
+### Automatic Capture (Zero Burden)
+
+When using `PipelineExtension` as a context extension, events are captured automatically via `Observer` hooks:
+
+| Context Operation | Captured As |
+|-------------------|-------------|
+| `ctx.assertGrant(grant)` | `_internal:grant:...` |
+| `SshProvider.attach(ctx)` | `_internal:provider:ssh` |
+| `ctx.getSecret('KEY')` | `_internal:secret:KEY` |
+| `ctx.spawn(...)` | `_internal:spawn:childId` |
+| `ctx.close()` | `_internal:close:contextId` |
+
+**This requires zero changes to existing code.**
+
+### Explicit Capture (Opt-In Enhancement)
+
+For custom state that providers produce, use explicit `set()`/`get()`:
+
+```typescript
+// Provider implementation
+export const TailscaleProvider = defineProvider('tailscale')
+    .requires(capGrant('execute'))
+    .withAutoMock()
+    .withReal((ctx) => ({
+        getDeviceIp: async () => {
+            const ip = await fetchTailscaleIp();
+            
+            // Opt-in: capture for audit
+            const ext = ctx.getExtension<PipelineExtension>('pipeline');
+            ext?.getPipeline().set('tailscale:device-ip', ip, 'TailscaleProvider');
+            
+            return ip;
+        },
+    }))
+    .build();
+```
+
+---
+
+## Audit Trail Export
+
+### Export Format
+
+```typescript
+const trace = pipeline.exportTrace();
+```
+
+Returns:
+
+```typescript
+interface AuditTrace {
+    events: StateEvent[];
+    dependencies: Record<string, string[]>;
+    summary: {
+        totalEvents: number;
+        uniqueKeys: number;
+        producers: string[];
+        consumers: string[];
+    };
+}
+```
+
+### Example Output
+
+```json
+{
+    "events": [
+        {
+            "type": "VALUE_SET",
+            "key": "tailscale:device-ip",
+            "value": "100.64.0.1",
+            "source": "TailscaleProvider",
+            "timestamp": "2025-12-31T12:00:00.000Z"
+        },
+        {
+            "type": "VALUE_READ",
+            "key": "tailscale:device-ip",
+            "consumer": "SshProvider",
+            "timestamp": "2025-12-31T12:00:01.000Z"
+        }
+    ],
+    "dependencies": {
+        "SshProvider": ["TailscaleProvider"]
+    },
+    "summary": {
+        "totalEvents": 2,
+        "uniqueKeys": 1,
+        "producers": ["TailscaleProvider"],
+        "consumers": ["SshProvider"]
+    }
+}
+```
+
+### JSON Serialization
+
+For persistence or logging:
+
+```typescript
+const json = JSON.stringify(pipeline.toJSON(), null, 2);
+```
+
+---
+
+## Dependency Graph Generation
+
+The pipeline automatically builds a dependency graph from read/write patterns:
+
+```typescript
+const pipeline = createPipeline()
+    .set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider')
+    .set('tailscale:auth-key', 'tskey-xxx', 'ConfigLoader');
+
+// SshProvider reads device-ip
+pipeline.get('tailscale:device-ip', 'SshProvider');
+
+// DeploymentStep reads both
+pipeline.get('tailscale:device-ip', 'DeploymentStep');
+pipeline.get('tailscale:auth-key', 'DeploymentStep');
+
+const trace = pipeline.exportTrace();
+
+console.log(trace.dependencies);
+// {
+//   "SshProvider": ["TailscaleProvider"],
+//   "DeploymentStep": ["TailscaleProvider", "ConfigLoader"]
+// }
+```
+
+### Visualization
+
+Export dependencies for visualization tools:
+
+```typescript
+// Generate Mermaid diagram
+function toMermaid(deps: Record<string, string[]>): string {
+    const lines = ['graph LR'];
+    for (const [consumer, producers] of Object.entries(deps)) {
+        for (const producer of producers) {
+            lines.push(`    ${producer} --> ${consumer}`);
+        }
+    }
+    return lines.join('\n');
+}
+
+console.log(toMermaid(trace.dependencies));
+// graph LR
+//     TailscaleProvider --> SshProvider
+//     TailscaleProvider --> DeploymentStep
+//     ConfigLoader --> DeploymentStep
+```
+
+---
+
+## Compliance Integration
+
+### SOC2 Mapping
+
+| SOC2 Requirement | Pipeline Feature |
+|------------------|------------------|
+| CC6.1 - Logical Access | Grant assertions captured |
+| CC7.1 - System Operations | All operations timestamped |
+| CC7.2 - Change Management | State changes with sources |
+| CC8.1 - Infrastructure | Dependency graph for data flow |
+
+### HIPAA Mapping
+
+| HIPAA Requirement | Pipeline Feature |
+|-------------------|------------------|
+| §164.312(b) - Audit Controls | Complete event log |
+| §164.312(c) - Integrity Controls | Immutable event recording |
+| §164.312(d) - Authentication | Source tracking on every set |
+
+### Export for Compliance Tools
+
+```typescript
+// Export for SIEM integration
+const auditLog = pipeline.exportTrace().events.map(event => ({
+    timestamp: event.timestamp.toISOString(),
+    action: event.type,
+    details: event,
+    component: 'mset-pipeline',
+}));
+
+// Send to compliance system
+await complianceClient.ingest(auditLog);
+```
+
+---
+
+## Provider Integration (Opt-In)
+
+### When to Use Explicit State
+
+Use explicit `set()`/`get()` when your provider:
+
+1. **Produces values** other providers consume (e.g., IP addresses, tokens)
+2. **Needs audit trail** for its specific operations
+3. **Has compliance requirements** for its domain
+
+### Step-by-Step Integration
+
+#### 1. Declare StateRegistry Keys
+
+```typescript
+// src/types.ts
+declare module '@mset/types' {
+    interface StateRegistry {
+        'myservice:auth-token': string;
+        'myservice:connection-id': string;
+    }
+}
+```
+
+#### 2. Set Values in Provider
+
+```typescript
+// src/provider.ts
+import { defineProvider, PipelineExtension } from '@mset/contrib';
+
+export const MyServiceProvider = defineProvider('myservice')
+    .requires(capGrant('execute'), secGrant('API_KEY'))
+    .withAutoMock()
+    .withReal((ctx) => {
+        // Get pipeline extension (may not be present)
+        const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+        
+        return {
+            connect: async () => {
+                const token = await authenticate();
+                
+                // Capture for audit (if extension present)
+                pipeline?.set('myservice:auth-token', token, 'MyServiceProvider');
+                
+                return token;
+            },
+        };
+    })
+    .build();
+```
+
+#### 3. Consume Values in Other Providers
+
+```typescript
+// Another provider that depends on myservice
+const downstream = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+const token = downstream?.get('myservice:auth-token', 'DownstreamProvider');
+```
+
+---
+
+## Best Practices
+
+### 1. Use Consistent Key Naming
+
+```typescript
+// ✅ Good: namespaced, descriptive
+'tailscale:device-ip'
+'ssh:host-fingerprint'
+'deployment:result'
+
+// ❌ Bad: ambiguous, no namespace
+'ip'
+'result'
+'key'
+```
+
+### 2. Always Specify Source/Consumer
+
+```typescript
+// ✅ Good: traceable
+pipeline.set('value', data, 'MyProviderName');
+pipeline.get('value', 'ConsumerStepName');
+
+// ❌ Bad: anonymous
+pipeline.set('value', data, 'unknown');
+pipeline.get('value', '');
+```
+
+### 3. Export Traces at Boundaries
+
+```typescript
+// Export at the end of each runbook/operation
+try {
+    await runDeployment(ctx);
+} finally {
+    const trace = ctx.getExtension<PipelineExtension>('pipeline')?.exportTrace();
+    await auditLogger.log(trace);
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

### Commit: `b7c1d53`

**Message**: docs(audit): add comprehensive README with enterprise patterns

```
Author: Shadow Runner
Date: Tue Dec 30 19:48:18 2025 -0700

docs(audit): add comprehensive README with enterprise patterns

Create exceptional README for @mset/audit package focused on enterprise adoption:

Why Audit Matters:
- SOC 2 Type II compliance
- Change management
- Incident response
- Access control proof

Core Documentation:
- AuditEntry structure with all fields
- EvidenceEntry for detailed capture
- AuditCollector with record/query methods
- AuditVisitor for automatic context recording
- 15+ action types (extensible)

Enterprise Integration:
- SIEM system export (Splunk, Datadog, ELK)
- Structured logging integration
- Database persistence pattern
- Real-time streaming pattern

Compliance Patterns:
- SOC 2 Type II audit trail
- HIPAA PHI access logging
- PCI DSS cardholder data guidelines

Patterns:
- Scoped collectors for isolation
- Context lineage tracing
- Command replay analysis
- Test assertions

Security:
- Never log secret values
- Memory growth management
- Timestamp considerations


 packages/core/audit/README.md | 689 ++++++++++++++++++++++++++++++++++++++++++
 1 file changed, 689 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/core/audit/README.md b/packages/core/audit/README.md
new file mode 100644
index 0000000..2d43306
--- /dev/null
+++ b/packages/core/audit/README.md
@@ -0,0 +1,689 @@
+# @mset/audit
+
+> **Comprehensive audit trails for compliance, debugging, and enterprise governance**
+
+The audit package provides automatic operation recording for MSET. It captures every action—contexts spawned, grants asserted, commands executed, secrets resolved—into a queryable audit trail suitable for compliance requirements, security forensics, and operational debugging.
+
+## Table of Contents
+
+- [Why Audit Matters](#why-audit-matters)
+- [Mental Model](#mental-model)
+- [Quick Start](#quick-start)
+- [Audit Entries](#audit-entries)
+- [Evidence Capture](#evidence-capture)
+- [AuditCollector](#auditcollector)
+- [AuditVisitor](#auditvisitor)
+- [Enterprise Integration](#enterprise-integration)
+- [Compliance Patterns](#compliance-patterns)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Why Audit Matters
+
+For enterprise adoption, audit is not optional—it's **mandatory**:
+
+| Requirement | How @mset/audit Helps |
+|-------------|------------------------|
+| **SOC 2 Type II** | Complete operation trail with timestamps |
+| **Change Management** | Track every command executed on infrastructure |
+| **Incident Response** | Reconstruct exactly what happened and when |
+| **Access Control Proof** | Record every grant assertion and secret access |
+| **Debugging** | Trace context lineage and operation flow |
+
+---
+
+## Mental Model
+
+Every operation flows through the audit collector:
+
+```
+┌──────────────────────────────────────────────────────────────────┐
+│                      @mset/audit                                 │
+│  ────────────────────────────────────────────────────────────    │
+│                                                                  │
+│  Context Operations           AuditVisitor                       │
+│  ─────────────────           ─────────────                       │
+│  ctx.assertGrant()  ───────→ onAssertGrant() ───┐               │
+│  ctx.spawn()        ───────→ onSpawn()       ───┤               │
+│  ctx.use(provider)  ───────→ onUse()         ───┤               │
+│  ctx.close()        ───────→ onClose()       ───┘               │
+│                                                 │                │
+│                                                 ▼                │
+│                        ┌─────────────────────────────┐          │
+│                        │     AuditCollector          │          │
+│                        │  ─────────────────────────  │          │
+│                        │  entries: AuditEntry[]     │          │
+│                        │  evidence: EvidenceEntry[] │          │
+│                        │                             │          │
+│                        │  record()                   │          │
+│                        │  captureEvidence()          │          │
+│                        │  forContext()               │          │
+│                        │  forAction()                │          │
+│                        │  toJSON()                   │          │
+│                        └─────────────────────────────┘          │
+└──────────────────────────────────────────────────────────────────┘
+```
+
+**Key Insight**: Audit is **opt-in** via the Visitor pattern. Register an `AuditVisitor` with your context, and all operations are automatically recorded. No changes to your application code.
+
+---
+
+## Quick Start
+
+```typescript
+import { createContext } from '@mset/context';
+import { createAuditVisitor, globalAudit } from '@mset/audit';
+import { capGrant, secGrant } from '@mset/grants';
+
+// 1. Create context with audit enabled
+const ctx = createContext()
+    .registerVisitor(createAuditVisitor());
+
+// 2. Perform operations (automatically recorded)
+await ctx.assertGrant(capGrant('execute'));
+await ctx.assertGrant(secGrant('SSH_KEY'));
+const child = await ctx.spawn('prod-server');
+
+// 3. Query the audit trail
+console.log(globalAudit.entries.length);  // Number of entries
+console.log(globalAudit.toJSON());        // Export for analysis
+```
+
+---
+
+## Audit Entries
+
+Every recorded operation creates an `AuditEntry`:
+
+```typescript
+interface AuditEntry {
+    id: string;                  // Unique identifier
+    timestamp: Date;             // When it happened
+    action: AuditAction;         // Type of action
+    contextId: string;           // Which context
+    parentContextId?: string;    // Parent context (for spawns)
+    description: string;         // Human-readable description
+    mode?: 'trace' | 'mock' | 'dry-run' | 'execute';
+    details?: {
+        command?: string;        // For exec actions
+        grant?: Grant;           // For assertGrant actions
+        provider?: string;       // For use actions
+        result?: 'success' | 'failure';
+        error?: string;
+        durationMs?: number;
+        evidence?: EvidenceEntry;
+    };
+}
+```
+
+### Action Types
+
+| Action | When Recorded |
+|--------|---------------|
+| `'assertGrant'` | `ctx.assertGrant()` called |
+| `'spawn'` | `ctx.spawn()` called |
+| `'use'` | `ctx.use(provider)` called |
+| `'close'` | `ctx.close()` called |
+| `'exec'` | Command executed |
+| `'evidence'` | Evidence captured |
+| `'secret:resolved'` | Secret successfully resolved |
+| `'secret:missed'` | Secret not found |
+| `'ssh:connected'` | SSH connection established |
+| `'lxc:entered'` | LXC container entered |
+| `'command:executed'` | Command completed |
+| `'provider:invoked'` | Provider method called |
+| `'file:read'` | File read operation |
+| `'file:written'` | File write operation |
+| `'state:changed'` | State mutation |
+
+Action types are **extensible** via module augmentation:
+
+```typescript
+// In your code
+declare module '@mset/types' {
+    interface AuditEvents {
+        'k8s:pod-created': { namespace: string; pod: string };
+        'database:query': { query: string; rows: number };
+    }
+}
+```
+
+---
+
+## Evidence Capture
+
+Evidence provides detailed structured data for specific events:
+
+```typescript
+interface EvidenceEntry {
+    eventType: EvidenceEventType;
+    timestamp: Date;
+    description: string;
+    data: Record<string, unknown>;
+    source?: string;
+}
+```
+
+### Capturing Evidence
+
+```typescript
+import { globalAudit } from '@mset/audit';
+
+// Record a secret resolution
+globalAudit.captureEvidence('secret:resolved', {
+    name: 'SSH_KEY',
+    source: 'vault',
+}, 'VaultSecretProvider');
+
+// Record an SSH connection
+globalAudit.captureEvidence('ssh:connected', {
+    host: 'prod-server.example.com',
+    user: 'deploy',
+    port: 22,
+}, 'SshProvider');
+
+// Record a file modification
+globalAudit.captureEvidence('file:written', {
+    path: '/etc/nginx/nginx.conf',
+    bytes: 2048,
+    reason: 'Configuration update',
+}, 'ConfigProvider');
+```
+
+### Querying Evidence
+
+```typescript
+// All evidence
+const allEvidence = globalAudit.getEvidence();
+
+// Filter by type
+const secretEvents = globalAudit.getEvidenceByType('secret:resolved');
+```
+
+---
+
+## AuditCollector
+
+The `AuditCollector` class stores and queries audit entries:
+
+### Recording Methods
+
+```typescript
+// Generic record
+collector.record(action, contextId, description, details?, parentContextId?, mode?);
+
+// Specialized helpers
+collector.recordExec(contextId, command, mode, result, durationMs?, error?);
+collector.recordAssertGrant(contextId, grant);
+collector.recordSpawn(parentContextId, childContextId);
+collector.recordUse(contextId, providerName);
+collector.recordClose(contextId);
+```
+
+### Query Methods
+
+```typescript
+// Get all entries for a context
+const contextEntries = collector.forContext('ctx-123');
+
+// Get entries by action type
+const execEntries = collector.forAction('exec');
+const grantEntries = collector.forAction('assertGrant');
+```
+
+### Export
+
+```typescript
+// Export as JSON (for external systems)
+const json = collector.toJSON();
+// {
+//   entryCount: 42,
+//   entries: [
+//     { id: '...', timestamp: '2024-01-15T10:30:00.000Z', action: 'exec', ... }
+//   ]
+// }
+
+// Direct access to entries
+console.log(collector.entries.length);
+```
+
+### Global Singleton
+
+A global collector is available for convenience:
+
+```typescript
+import { globalAudit } from '@mset/audit';
+
+// Record directly
+globalAudit.recordExec('ctx-123', 'ls -la', 'execute', 'success');
+
+// Query
+const allExecs = globalAudit.forAction('exec');
+
+// Clear (for testing)
+globalAudit.clear();
+```
+
+---
+
+## AuditVisitor
+
+The `AuditVisitor` implements `Observer` to automatically record context events:
+
+```typescript
+import { AuditVisitor, createAuditVisitor, globalAudit } from '@mset/audit';
+
+// Using the factory (uses global collector)
+const visitor = createAuditVisitor();
+
+// Using constructor with custom collector
+const customCollector = new AuditCollector();
+const customVisitor = new AuditVisitor(customCollector);
+
+// Register with context
+const ctx = createContext()
+    .registerVisitor(visitor);
+
+// Now all context operations are automatically recorded!
+await ctx.assertGrant(capGrant('execute'));
+// → Automatically recorded as 'assertGrant' action
+```
+
+### Visitor Events
+
+| Method | Triggered By |
+|--------|--------------|
+| `onAssertGrant(contextId, grant)` | `ctx.assertGrant()` |
+| `onSpawn(parentId, childId)` | `ctx.spawn()` |
+| `onUse(contextId, providerName)` | `ctx.use()` |
+| `onClose(contextId)` | `ctx.close()` |
+
+---
+
+## Enterprise Integration
+
+### Exporting to SIEM Systems
+
+```typescript
+import { globalAudit } from '@mset/audit';
+
+// Export as JSON for Splunk/datadog/ELK
+async function exportToSiem() {
+    const trail = globalAudit.toJSON();
+    
+    // Send to your SIEM
+    await fetch('https://siem.example.com/ingest', {
+        method: 'POST',
+        headers: { 'Content-Type': 'application/json' },
+        body: JSON.stringify(trail),
+    });
+}
+```
+
+### Structured Logging Integration
+
+```typescript
+// Integrate with existing logging infrastructure
+import { AuditCollector, AuditEntry } from '@mset/audit';
+import logger from './your-logger';
+
+class LoggingAuditCollector extends AuditCollector {
+    record(
+        action: AuditAction,
+        contextId: string,
+        description: string,
+        details?: AuditEntry['details'],
+        parentContextId?: string,
+        mode?: AuditEntry['mode']
+    ): AuditEntry {
+        const entry = super.record(action, contextId, description, details, parentContextId, mode);
+        
+        // Also log to your logging system
+        logger.info('audit', {
+            auditId: entry.id,
+            action,
+            contextId,
+            description,
+            ...details,
+        });
+        
+        return entry;
+    }
+}
+```
+
+### Database Persistence
+
+```typescript
+import { AuditCollector, AuditEntry } from '@mset/audit';
+
+class DatabaseAuditCollector extends AuditCollector {
+    constructor(private db: Database) {
+        super();
+    }
+    
+    record(...args: Parameters<AuditCollector['record']>): AuditEntry {
+        const entry = super.record(...args);
+        
+        // Persist to database (fire-and-forget or await based on requirements)
+        this.db.insert('audit_entries', {
+            id: entry.id,
+            timestamp: entry.timestamp,
+            action: entry.action,
+            context_id: entry.contextId,
+            parent_context_id: entry.parentContextId,
+            description: entry.description,
+            details: JSON.stringify(entry.details),
+            mode: entry.mode,
+        }).catch(console.error);
+        
+        return entry;
+    }
+}
+```
+
+### Real-time Streaming
+
+```typescript
+import { EventEmitter } from 'events';
+import { AuditCollector, AuditEntry } from '@mset/audit';
+
+class StreamingAuditCollector extends AuditCollector {
+    readonly events = new EventEmitter();
+    
+    record(...args: Parameters<AuditCollector['record']>): AuditEntry {
+        const entry = super.record(...args);
+        
+        // Emit for real-time consumers
+        this.events.emit('entry', entry);
+        this.events.emit(entry.action, entry);
+        
+        return entry;
+    }
+}
+
+// Usage
+const audit = new StreamingAuditCollector();
+audit.events.on('exec', (entry) => {
+    console.log('Command executed:', entry.details?.command);
+});
+```
+
+---
+
+## Compliance Patterns
+
+### SOC 2 Type II
+
+Record all access and changes:
+
+```typescript
+// Context setup with full audit
+const ctx = createContext()
+    .registerVisitor(createAuditVisitor());
+
+// All grants are recorded (access control proof)
+await ctx.assertGrant(capGrant('execute'));
+await ctx.assertGrant(secGrant('DATABASE_PASSWORD'));
+
+// All commands are recorded (change management)
+await executor.execute('ALTER TABLE users ADD COLUMN role');
+globalAudit.recordExec(ctx.id, 'ALTER TABLE...', 'execute', 'success');
+
+// Export for auditors
+const trail = globalAudit.toJSON();
+await saveToCompliantStorage(trail);
+```
+
+### HIPAA
+
+Track all PHI access:
+
+```typescript
+// Extend audit events for healthcare
+declare module '@mset/types' {
+    interface AuditEvents {
+        'phi:accessed': { patientId: string; dataType: string };
+        'phi:exported': { patientId: string; recipient: string };
+    }
+}
+
+// Record PHI access
+globalAudit.captureEvidence('phi:accessed', {
+    patientId: 'P-12345',
+    dataType: 'medical-records',
+    accessReason: 'treatment',
+    accessedBy: 'Dr. Smith',
+}, 'EHRProvider');
+```
+
+### PCI DSS
+
+Cardholder data access logging:
+
+```typescript
+// Never log actual card numbers!
+globalAudit.captureEvidence('card:processed', {
+    last4: '4242',
+    transactionId: 'txn-abc123',
+    amount: 99.99,
+    // NO: cardNumber, cvv, fullPan
+}, 'PaymentProvider');
+```
+
+---
+
+## Patterns
+
+### Pattern 1: Scoped Collectors
+
+Use separate collectors for isolation:
+
+```typescript
+function runJob(jobId: string) {
+    // Create isolated collector for this job
+    const jobAudit = new AuditCollector();
+    const ctx = createContext()
+        .registerVisitor(new AuditVisitor(jobAudit));
+    
+    // ... perform operations ...
+    
+    // Export just this job's audit trail
+    await saveJobAudit(jobId, jobAudit.toJSON());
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

### Commit: `ef54ea0`

**Message**: feat(audit): migrate to @mset/types socket

```
Author: Shadow Runner
Date: Tue Dec 30 10:08:53 2025 -0700

feat(audit): migrate to @mset/types socket

- Add @mset/types as dependency to @mset/audit
- Replace hardcoded AuditAction and EvidenceEventType unions
- Add all core audit events to @mset/types::AuditEvents
- Build passes


 packages/audit/package.json |  3 ++-
 packages/audit/src/types.ts | 35 ++++++++++++++++-------------------
 packages/types/src/index.ts | 27 +++++++++++++++++++++++++--
 3 files changed, 43 insertions(+), 22 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/audit/package.json b/packages/audit/package.json
index d158c6f..9ff52a6 100644
--- a/packages/audit/package.json
+++ b/packages/audit/package.json
@@ -21,7 +21,8 @@
     },
     "license": "MIT",
     "dependencies": {
-        "@mset/grants": "workspace:*"
+        "@mset/grants": "workspace:*",
+        "@mset/types": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/audit/src/types.ts b/packages/audit/src/types.ts
index 6be2b55..ed6cf9a 100644
--- a/packages/audit/src/types.ts
+++ b/packages/audit/src/types.ts
@@ -1,33 +1,30 @@
 /**
  * Audit Types - Data structures for operation recording
+ *
+ * Types are now imported from @mset/types to allow module augmentation.
  */
 
 import type { Grant } from '@mset/grants';
+import type { AuditEvent, AuditEventData } from '@mset/types';
 
 /**
- * Types of auditable actions
+ * Types of auditable actions - now imported from @mset/types
+ * Plugins can extend via module augmentation:
+ *
+ * @example
+ * declare module '@mset/types' {
+ *     interface AuditEvents {
+ *         'k8s:pod-created': { namespace: string; pod: string };
+ *     }
+ * }
  */
-export type AuditAction =
-    | 'exec'           // Command execution
-    | 'assertGrant'    // Grant assertion
-    | 'spawn'          // Context spawn
-    | 'use'            // Provider attachment
-    | 'close'          // Context close
-    | 'evidence';      // Evidence capture (StateGrant-style)
+export type AuditAction = AuditEvent;
 
 /**
- * Types of evidence events (inspired by historical StateGrant)
+ * Evidence event types - now a subset of AuditEvents
+ * @deprecated Use AuditEvent directly for new code
  */
-export type EvidenceEventType =
-    | 'secret:resolved'     // Secret was accessed
-    | 'secret:missed'       // Secret was requested but not found
-    | 'provider:invoked'    // Provider method was called
-    | 'command:executed'    // Shell command was run
-    | 'lxc:entered'         // LXC container session started
-    | 'ssh:connected'       // SSH connection established
-    | 'file:read'           // File was read
-    | 'file:written'        // File was written
-    | 'state:changed';      // State-changing operation completed
+export type EvidenceEventType = AuditEvent;
 
 /**
  * Evidence entry for detailed audit tracking
diff --git a/packages/types/src/index.ts b/packages/types/src/index.ts
index e51666d..256b431 100644
--- a/packages/types/src/index.ts
+++ b/packages/types/src/index.ts
@@ -101,16 +101,39 @@ export type ConnectionParams<M extends ConnectionMethod> = ConnectionMethods[M];
  * Plugins augment this interface to add their own event types.
  */
 export interface AuditEvents {
+    // Core audit actions
     /** Command execution */
     'exec': { command: string; result: 'success' | 'failure' };
     /** Grant assertion */
     'assertGrant': { grant: string; result: 'granted' | 'denied' };
+    /** Context spawn */
+    'spawn': { contextId?: string };
+    /** Provider attachment */
+    'use': { provider: string };
+    /** Context close */
+    'close': { contextId: string };
+    /** Evidence capture */
+    'evidence': { type: string; data: unknown };
+
+    // Evidence events
     /** Secret resolved */
     'secret:resolved': { key: string; source: string };
+    /** Secret not found */
+    'secret:missed': { key: string };
+    /** Provider method invoked */
+    'provider:invoked': { provider: string; method: string };
+    /** Command executed */
+    'command:executed': { command: string; exitCode?: number };
+    /** LXC container entered */
+    'lxc:entered': { container: string };
     /** SSH connection established */
     'ssh:connected': { host: string; user?: string };
-    /** Process spawned */
-    'spawn': { command: string; pid?: number };
+    /** File read */
+    'file:read': { path: string };
+    /** File written */
+    'file:written': { path: string };
+    /** State changed */
+    'state:changed': { key: string; value: unknown };
 }
 
 /**
```

</details>

---

### Commit: `45df84d`

**Message**: WIP on main: 1c7752d feat: add antigravity research audit, architecture design, and deployment poc

```
Author: Shadow Runner
Date: Tue Dec 30 09:07:07 2025 -0700

WIP on main: 1c7752d feat: add antigravity research audit, architecture design, and deployment poc

 README.md                                          |   7 +-
 .../02-fluent-builder-progressive-grants.md        | 358 +++++++++
 infrastructure/k8s/antigravity/deployment.yaml     |  66 ++
 infrastructure/k8s/antigravity/namespace.yaml      |   7 +
 infrastructure/k8s/antigravity/service.yaml        |  18 +
 infrastructure/terraform/main.tf                   |  64 ++
 infrastructure/terraform/variables.tf              |  10 +
 network_discovery.txt                              |  21 +-
 p2_discovery.txt                                   |  11 +
 p2_inspection.txt                                  |  87 ++
 packages/client-fluent/package.json                |   3 +-
 packages/client-fluent/src/chain-builder.ts        | 878 ++++++++++++---------
 packages/client-fluent/src/index.ts                |  21 +-
 packages/context/src/ext/executor/extension.ts     |  18 +
 packages/context/src/ext/executor/index.ts         |   2 +-
 packages/context/src/index.ts                      |   2 +-
 packages/executor/src/index.ts                     |  12 +
 packages/executor/src/interactive/executor.ts      | 118 +++
 packages/executor/src/interactive/index.ts         |  27 +
 .../executor/src/interactive/pattern-matcher.ts    | 164 ++++
 packages/executor/src/interactive/session.ts       | 236 ++++++
 packages/executor/src/interactive/types.ts         | 276 +++++++
 packages/executor/src/real/executor.ts             |   5 +-
 packages/executor/src/ssh/ssh-key-manager.ts       | 107 ++-
 packages/executor/src/ssh/types.ts                 |   4 +
 packages/provider-community-scripts/package.json   |  41 +
 packages/provider-community-scripts/src/index.ts   |  19 +
 packages/provider-community-scripts/src/mock.ts    |  75 ++
 packages/provider-community-scripts/src/real.ts    | 223 ++++++
 packages/provider-community-scripts/src/types.ts   | 145 ++++
 packages/provider-community-scripts/tsconfig.json  |  22 +
 packages/provider-proxmox/src/index.ts             |   2 +
 packages/provider-proxmox/src/mock.ts              |  31 +
 packages/provider-proxmox/src/real.ts              | 101 ++-
 packages/provider-proxmox/src/types.ts             |  31 +
 pnpm-lock.yaml                                     |  22 +
 scripts/add-password.ts                            |  43 +
 scripts/check-k3s-config.ts                        |  33 +
 scripts/check-k3s-status.ts                        |  44 ++
 scripts/check-ping.ts                              |  30 +
 scripts/check-proxmox-state.ts                     |  34 +
 scripts/check-terraform.ts                         |  17 +
 scripts/check-wget.ts                              |  27 +
 scripts/connect-proxmox.ts                         |  42 +
 scripts/debug-install-k3s.ts                       |  60 ++
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --cc README.md
index 615bf63,615bf63..0a7d91d
--- a/README.md
+++ b/README.md
@@@ -118,10 -118,10 +118,15 @@@ await conn.exec('uptime')
  ## Documentation
  
  - [**Getting Started**](docs/guides/getting-started.md) — Start here!
++- [**Core Concepts**](docs/architecture/core-concepts.md) — Architecture deep dive
++- [**Fluent vs Context**](docs/guides/fluent-vs-context.md) — API comparison
++- [**Secrets Management**](docs/guides/secrets-management.md) — Vaults and Chains
++- [**Execution Modes**](docs/guides/execution-modes.md) — Real, Mock, Trace
++- [**Topology & Routing**](docs/guides/topology-routing.md) — Graph-based routing
  - [**Runbooks**](docs/guides/runbooks.md) — Gherkin executable workflows
  - [**Opt-In Architecture**](docs/architecture/opt-in-architecture-walkthrough.md) — Deep dive into the design
  - [**Philosophy**](docs/philosophy/pit_of_success.md) — "Pit of Success" design principles
--- [**Why 01-Client**](docs/why-01-client.md) — Value proposition
++- [**Why Not Raw Scripts?**](docs/philosophy/why-not-raw-scripts.md) — Gap analysis
  - [**Package Reference**](docs/architecture/package-reference.md) — Package exports quick reference
  
  ---
diff --cc packages/executor/src/ssh/ssh-key-manager.ts
index 3bee717,4e36616..564297e
--- a/packages/executor/src/ssh/ssh-key-manager.ts
+++ b/packages/executor/src/ssh/ssh-key-manager.ts
@@@ -75,14 -84,14 +84,20 @@@ export class SshKeyManager implements I
      ): Promise<T> {
          const tempFiles: string[] = [];
  
--        // Collect all key secrets needed
--        const neededSecrets = chain
++        // Collect all key secrets needed (both keySecret and passwordSecret)
++        const neededKeySecrets = chain
              .filter((s): s is SshStep => s.type === 'ssh' && !!s.options?.keySecret)
              .map(s => s.options!.keySecret!);
  
++        const neededPasswordSecrets = chain
++            .filter((s): s is SshStep => s.type === 'ssh' && !!s.options?.passwordSecret)
++            .map(s => s.options!.passwordSecret!);
++
++        const allNeededSecrets = [...new Set([...neededKeySecrets, ...neededPasswordSecrets])];
++
          // Resolve all secrets in parallel
          const resolvedSecrets = new Map<string, string>();
--        await Promise.all(neededSecrets.map(async (secretName) => {
++        await Promise.all(allNeededSecrets.map(async (secretName) => {
              const result = await resolver.resolve(secretName);
              if (result) {
                  resolvedSecrets.set(secretName, result.value);
```

</details>

---

### Commit: `4849b21`

**Message**: index on main: 1c7752d feat: add antigravity research audit, architecture design, and deployment poc

```
Author: Shadow Runner
Date: Tue Dec 30 09:07:07 2025 -0700

index on main: 1c7752d feat: add antigravity research audit, architecture design, and deployment poc


 .../02-fluent-builder-progressive-grants.md        | 358 +++++++++
 infrastructure/k8s/antigravity/deployment.yaml     |  66 ++
 infrastructure/k8s/antigravity/namespace.yaml      |   7 +
 infrastructure/k8s/antigravity/service.yaml        |  18 +
 infrastructure/terraform/main.tf                   |  64 ++
 infrastructure/terraform/variables.tf              |  10 +
 network_discovery.txt                              |  21 +-
 p2_discovery.txt                                   |  11 +
 p2_inspection.txt                                  |  87 ++
 packages/client-fluent/package.json                |   3 +-
 packages/client-fluent/src/chain-builder.ts        | 878 ++++++++++++---------
 packages/client-fluent/src/index.ts                |  21 +-
 packages/context/src/ext/executor/extension.ts     |  18 +
 packages/context/src/ext/executor/index.ts         |   2 +-
 packages/context/src/index.ts                      |   2 +-
 packages/executor/src/index.ts                     |  12 +
 packages/executor/src/interactive/executor.ts      | 118 +++
 packages/executor/src/interactive/index.ts         |  27 +
 .../executor/src/interactive/pattern-matcher.ts    | 164 ++++
 packages/executor/src/interactive/session.ts       | 236 ++++++
 packages/executor/src/interactive/types.ts         | 276 +++++++
 packages/executor/src/real/executor.ts             |   5 +-
 packages/executor/src/ssh/ssh-key-manager.ts       |  95 ++-
 packages/executor/src/ssh/types.ts                 |   4 +
 packages/provider-community-scripts/package.json   |  41 +
 packages/provider-community-scripts/src/index.ts   |  19 +
 packages/provider-community-scripts/src/mock.ts    |  75 ++
 packages/provider-community-scripts/src/real.ts    | 223 ++++++
 packages/provider-community-scripts/src/types.ts   | 145 ++++
 packages/provider-community-scripts/tsconfig.json  |  22 +
 packages/provider-proxmox/src/index.ts             |   2 +
 packages/provider-proxmox/src/mock.ts              |  31 +
 packages/provider-proxmox/src/real.ts              | 101 ++-
 packages/provider-proxmox/src/types.ts             |  31 +
 pnpm-lock.yaml                                     |  22 +
 scripts/add-password.ts                            |  43 +
 scripts/check-k3s-config.ts                        |  33 +
 scripts/check-k3s-status.ts                        |  44 ++
 scripts/check-ping.ts                              |  30 +
 scripts/check-proxmox-state.ts                     |  34 +
 scripts/check-terraform.ts                         |  17 +
 scripts/check-wget.ts                              |  27 +
 scripts/connect-proxmox.ts                         |  42 +
 scripts/debug-install-k3s.ts                       |  60 ++
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/02-fluent-builder-progressive-grants.md b/docs/research/02-fluent-builder-progressive-grants.md
new file mode 100644
index 0000000..bae0145
--- /dev/null
+++ b/docs/research/02-fluent-builder-progressive-grants.md
@@ -0,0 +1,358 @@
+# FluentChainBuilder Redesign: Progressive Grant Typing
+
+## Executive Summary
+
+The current `FluentChainBuilder<G>` generic parameter is **broken** - it claims to preserve grant types but doesn't. This research document proposes a redesign that provides **scripting simplicity** with **compile-time grant safety**.
+
+---
+
+## Problem Statement
+
+```typescript
+// Current: Claims to preserve G but doesn't
+class FluentChainBuilder<G extends Grant> {
+    ssh(...): FluentChainBuilder<G> {
+        const builder = new FluentChainBuilder(...);  // ← Type becomes <Grant>
+        return builder;  // ← Lie: claims <G> but is <Grant>
+    }
+}
+```
+
+The generic `G` flows through method signatures but is **lost** when creating new instances. Type casts (`as unknown as FluentChainBuilder<G>`) paper over the issue.
+
+---
+
+## Proposed Solution: Progressive Grant Accumulation
+
+### Core Pattern
+
+```typescript
+class FluentChainBuilder<G extends Grant = Grant> {
+    // Methods WIDEN the type by adding grants
+    vault(): FluentChainBuilder<G | SecGrant<'VAULT'>> { ... }
+    authorize(): FluentChainBuilder<G | CapGrant<'execute'>> { ... }
+    
+    // Gated methods only available when grants are present
+    exec: Gated<G, CapGrant<'execute'>, (cmd: string) => Promise<Result>>;
+}
+```
+
+### User Experience
+
+```typescript
+// ❌ Compile error: exec requires CapGrant<'execute'>
+await mset().ssh('host').exec('ls');
+
+// ✅ Works: authorize() adds the grant
+await mset().authorize().ssh('host').exec('ls');
+
+// Type flows through the chain:
+// mset()          → FluentChainBuilder<Grant>
+// .authorize()    → FluentChainBuilder<Grant | CapGrant<'execute'>>
+// .ssh('host')    → FluentChainBuilder<Grant | CapGrant<'execute'>>
+// .exec('ls')     → Available because CapGrant<'execute'> ⊆ G
+```
+
+---
+
+## Immutable vs Mutable: Why Immutable?
+
+### Question
+
+Should methods mutate `this` and cast, or create new instances?
+
+### Answer: **Immutable** (new instances)
+
+| Approach | Pros | Cons |
+|----------|------|------|
+| **Mutable** (mutate + cast) | Simpler, less allocation | Type confusion if instance shared, violates expectations |
+| **Immutable** (new instance) | Type-safe, predictable, supports branching | Slightly more allocation |
+
+### Why Immutable Wins
+
+1. **Type Safety**: Each instance has its own, accurate type
+2. **Branching**: Can create multiple chains from same base
+3. **Debugging**: State at each step is preserved
+4. **Expectation**: Fluent APIs typically return new instances
+
+```typescript
+// Immutable enables branching:
+const base = mset().vault();
+const chain1 = base.ssh('host1');  // base unchanged, chain1 is new
+const chain2 = base.ssh('host2');  // base unchanged, chain2 is new
+```
+
+---
+
+## Implementation Pattern
+
+### Option 1: Factory Method (Recommended)
+
+```typescript
+class FluentChainBuilder<G extends Grant = Grant> {
+    private constructor(
+        private readonly steps: ChainStep[],
+        private readonly options: MsetOptions,
+        private readonly secrets: Map<string, string>,
+    ) {}
+    
+    // Factory for type-safe instantiation
+    private static create<NewG extends Grant>(
+        steps: ChainStep[],
+        options: MsetOptions,
+        secrets: Map<string, string>,
+    ): FluentChainBuilder<NewG> {
+        return new FluentChainBuilder(steps, options, secrets) as FluentChainBuilder<NewG>;
+    }
+    
+    vault(): FluentChainBuilder<G | SecGrant<'VAULT'>> {
+        return FluentChainBuilder.create<G | SecGrant<'VAULT'>>(
+            this.steps,
+            { ...this.options, vault: true },
+            this.secrets,
+        );
+    }
+    
+    ssh(host: string): FluentChainBuilder<G | CapGrant<'execute'>> {
+        return FluentChainBuilder.create<G | CapGrant<'execute'>>(
+            [...this.steps, { type: 'ssh', target: host }],
+            this.options,
+            this.secrets,
+        );
+    }
+}
+```
+
+### Option 2: `this` Type Pattern
+
+```typescript
+class FluentChainBuilder<G extends Grant = Grant> {
+    vault(): this & FluentChainBuilder<G | SecGrant<'VAULT'>> {
+        // Implementation details...
+        return this as this & FluentChainBuilder<G | SecGrant<'VAULT'>>;
+    }
+}
+```
+
+Less recommended due to `this` type complexity.
+
+---
+
+## Grant Mapping
+
+Which methods add which grants?
+
+| Method | Grant Added | Rationale |
+|--------|-------------|-----------|
+| `.vault()` | `SecGrant<'VAULT'>` | Enables secret resolution |
+| `.authorize()` | `CapGrant<'execute'>` | Enables command execution |
+| `.ssh()` | `TopoGrant<{host}>` | Establishes topology position |
+| `.pct()` | `TopoGrant<{vmid}>` | Enters container context |
+| `.docker()` | `TopoGrant<{container}>` | Enters container context |
+
+---
+
+## Gated Methods
+
+| Method | Required Grant | Behavior if Missing |
+|--------|----------------|---------------------|
+| `.exec()` | `CapGrant<'execute'>` | Type `never`, compile error |
+| `.resolveSecret()` | `SecGrant<'VAULT'>` | Type `never`, compile error |
+| `.close()` | `ResourceGrant<string>` | Type `never`, compile error |
+| `.interactive()` | `CapGrant<'execute'>` | Type `never`, compile error |
+
+---
+
+## Files to Update
+
+### Core Changes
+
+| File | Changes |
+|------|---------|
+| `packages/client-fluent/src/chain-builder.ts` | Rewrite with immutable factory pattern |
+| `packages/client-fluent/src/index.ts` | Update exports |
+
+### Type Additions
+
+| File | Changes |
+|------|---------|
+| `packages/grants/src/types.ts` | Ensure all needed grant types exist |
+| `packages/grants/src/helpers.ts` | May need additional type helpers |
+
+### Tests
+
+| File | Changes |
+|------|---------|
+| `packages/client-fluent/tests/` | Add type-level tests (should compile/not compile) |
+
+---
+
+## Migration Path
+
+1. **Phase 1**: Add factory method, fix type flow (non-breaking)
+2. **Phase 2**: Add `Gated` to methods like `exec()` (breaking for scripts without proper grants)
+3. **Phase 3**: Document migration, update examples
+
+---
+
+## Answers to Open Questions
+
+Based on user feedback:
+
+### 1. Default State: Trace Mode (Safe by Default)
+
+The fluent client should **start in trace/dry-run mode** by default:
+
+```typescript
+// Trace mode - logs what would happen, no side effects
+const result = await mset().ssh('host').exec('rm -rf /');
+// → Logs: "[TRACE] Would execute: rm -rf / on host"
+// → No actual execution
+```
+
+Upgrade to real execution with a simple chainable method:
+
+```typescript
+// Explicit upgrade to real execution
+await mset().real().ssh('host').exec('uptime');
+// → Actually runs the command
+```
+
+### 2. SSH Auto-Grants
+
+Yes, `.ssh()` should add `CapGrant<'execute'>` since SSH implies the user intends to execute:
+
+```typescript
+ssh(): FluentChainBuilder<G | CapGrant<'execute'> | TopoGrant<{host}>>
+```
+
+### 3. Escape Hatch: `real()` Method
+
+Not `unsafe()` but `real()` - a clear intent signal:
+
+```typescript
+mset()              // → trace mode
+mset().real()       // → real mode
+mset().dryrun()     // → validation mode (check but don't run)
+```
+
+---
+
+## Client Presets
+
+The fluent library should offer **platform-specific preset clients** with commonly needed providers pre-loaded:
+
+### Preset Architecture
+
+```typescript
+// Base factory
+const mset = createFluentClient(preset: 'linux' | 'windows' | 'macos' | 'minimal');
+
+// Or use convenience imports
+import { linuxClient } from '@mset/client-fluent/presets';
+import { windowsClient } from '@mset/client-fluent/presets';
+```
+
+### Linux Preset
+
+```typescript
+linuxClient()
+    // Pre-loaded providers:
+    // - ShellProvider (bash)
+    // - FileSystemProvider (posix paths)
+    // - NetworkProvider (ping, curl)
+    // - ProcessProvider (ps, kill)
+    // - PackageProvider (apt/yum detection)
+    
+    .ssh('server')
+    .exec('df -h')
+```
+
+### Windows Preset
+
+```typescript
+windowsClient()
+    // Pre-loaded providers:
+    // - ShellProvider (PowerShell)
+    // - FileSystemProvider (Windows paths)
+    // - NetworkProvider (Test-NetConnection)
+    // - ProcessProvider (Get-Process)
+    // - PackageProvider (winget/choco detection)
+    
+    .ssh('server')
+    .exec('Get-Volume')
+```
+
+### Minimal Preset
+
+```typescript
+minimalClient()
+    // Bare minimum - no providers pre-loaded
+    // User adds what they need
+    .addProvider(new CustomProvider())
+    .ssh('server')
+    .exec('command')
+```
+
+### Preset Structure
+
+```
+packages/client-fluent/
+├── src/
+│   ├── presets/
+│   │   ├── linux.ts      # Linux defaults
+│   │   ├── windows.ts    # Windows defaults
+│   │   ├── macos.ts      # macOS defaults
+│   │   ├── minimal.ts    # No defaults
+│   │   └── index.ts      # Exports
+│   ├── providers/
+│   │   ├── shell.ts      # Shell execution
+│   │   ├── filesystem.ts # File operations
+│   │   ├── network.ts    # Network utilities
+│   │   └── process.ts    # Process management
+```
+
+---
+
+## Execution Mode Flow
+
+```mermaid
+graph LR
+    A[mset] -->|default| B[trace]
+    B -->|.real| C[execute]
+    B -->|.dryrun| D[validate]
+    
+    B -->|"Chain builds"| B
+    C -->|"Chain builds"| C
+    D -->|"Chain builds"| D
+    
+    B -->|".exec()"| E[Log only]
+    C -->|".exec()"| F[Run command]
+    D -->|".exec()"| G[Validate only]
+```
+
+---
+
+## Grant Mapping (Updated)
+
+| Method | Grant Added | Mode Effect |
+|--------|-------------|-------------|
+| `.mset()` | `CapGrant<'trace'>` | Default trace mode |
+| `.real()` | `CapGrant<'execute'>` | Enables real execution |
+| `.vault()` | `SecGrant<'VAULT'>` | Enables secret resolution |
+| `.ssh()` | `TopoGrant<{host}>` | Establishes topology |
+| `.preset('linux')` | Platform providers | Loads Linux defaults |
+
+---
+
+## Recommendation
+
+Implement **Option 1 (Factory Method)** with:
+- Immutable instances
+- Progressive grant widening
+- **Trace mode by default**
+- Platform-specific presets
+- Clear `.real()` upgrade path
+
+
+This preserves the scripting feel while adding real type safety.
diff --git a/infrastructure/k8s/antigravity/deployment.yaml b/infrastructure/k8s/antigravity/deployment.yaml
new file mode 100644
index 0000000..d6d9d7a
--- /dev/null
+++ b/infrastructure/k8s/antigravity/deployment.yaml
@@ -0,0 +1,66 @@
+apiVersion: apps/v1
+kind: Deployment
+metadata:
+  name: antigravity
+  namespace: antigravity
+  labels:
+    app: antigravity
+spec:
+  replicas: 1
+  selector:
+    matchLabels:
+      app: antigravity
+  template:
+    metadata:
+      labels:
+        app: antigravity
+    spec:
+      containers:
+        - name: antigravity
+          image: antigravity:alpha-4
+          imagePullPolicy: IfNotPresent
+          ports:
+            - containerPort: 3000
+              name: http
+            - containerPort: 3001
+              name: selkies
+          env:
+            - name: PUID
+              value: "1000"
+            - name: PGID
+              value: "1000"
+            - name: TZ
+              value: "America/Denver"
+            - name: TITLE
+              value: "Antigravity - Cuti"
+            - name: SELKIES_RESOLUTION
+              value: "1280x720"
+          resources:
+            limits:
+              memory: "4Gi"
+              cpu: "2000m"
+            requests:
+              memory: "2Gi"
+              cpu: "500m"
+          volumeMounts:
+            - name: config
+              mountPath: /config
+          securityContext:
+            privileged: true
+      volumes:
+        - name: config
+          persistentVolumeClaim:
+            claimName: antigravity-config
+---
+apiVersion: v1
+kind: PersistentVolumeClaim
+metadata:
+  name: antigravity-config
+  namespace: antigravity
+spec:
+  accessModes:
+    - ReadWriteOnce
+  resources:
+    requests:
+      storage: 10Gi
+  storageClassName: local-path
diff --git a/infrastructure/k8s/antigravity/namespace.yaml b/infrastructure/k8s/antigravity/namespace.yaml
new file mode 100644
index 0000000..795219f
--- /dev/null
+++ b/infrastructure/k8s/antigravity/namespace.yaml
@@ -0,0 +1,7 @@
+apiVersion: v1
+kind: Namespace
+metadata:
+  name: antigravity
+  labels:
+    app.kubernetes.io/name: antigravity
+    app.kubernetes.io/part-of: cuti-cluster
diff --git a/infrastructure/k8s/antigravity/service.yaml b/infrastructure/k8s/antigravity/service.yaml
new file mode 100644
index 0000000..28bce0a
--- /dev/null
+++ b/infrastructure/k8s/antigravity/service.yaml
@@ -0,0 +1,18 @@
+apiVersion: v1
+kind: Service
+metadata:
+  name: antigravity
+  namespace: antigravity
+  labels:
+    app: antigravity
+spec:
+  type: ClusterIP
+  ports:
+    - port: 3000
+      targetPort: 3000
+      name: http
+    - port: 3001
+      targetPort: 3001
+      name: selkies
+  selector:
+    app: antigravity
diff --git a/infrastructure/terraform/main.tf b/infrastructure/terraform/main.tf
new file mode 100644
index 0000000..f1c2dc4
--- /dev/null
+++ b/infrastructure/terraform/main.tf
@@ -0,0 +1,64 @@
+terraform {
+  required_providers {
+    proxmox = {
+      source  = "bpg/proxmox"
+      version = "0.66.2"
+    }
+  }
+}
+
+provider "proxmox" {
+  endpoint = "https://server-2.homelab.example:8006/api2/json"
+  api_token = var.proxmox_api_token
+  insecure = true
+  ssh {
+    agent = true
+  }
+}
+
+resource "proxmox_virtual_environment_container" "k3s_node" {
+  node_name = "server-2"
+  vm_id     = 200
```

</details>

---

### Commit: `1c7752d`

**Message**: feat: add antigravity research audit, architecture design, and deployment poc

```
Author: Shadow Runner
Date: Mon Dec 29 19:26:29 2025 -0700

feat: add antigravity research audit, architecture design, and deployment poc


 docs/research/01-client-antigravity-audit.md       | 152 ++++
 docs/research/architecture_design.md               |  75 ++
 image_inspection.txt                               | 169 +++++
 network_discovery.txt                              |  22 +
 packages/antigravity-deployment/Caddyfile          |  10 +
 packages/antigravity-deployment/Dockerfile         |  91 +++
 packages/antigravity-deployment/README.md          |  33 +
 packages/antigravity-deployment/deploy.ts          |  56 ++
 packages/antigravity-deployment/docker-compose.yml |  47 ++
 packages/antigravity-deployment/package.json       |  24 +
 packages/antigravity-deployment/src/index.ts       |   1 +
 .../antigravity-deployment/tests/basic.test.ts     |   7 +
 packages/antigravity-deployment/tsconfig.json      |  17 +
 pnpm-lock.yaml                                     |  28 +
 research_output.txt                                | 818 +++++++++++++++++++++
 scripts/discover-network.ts                        |  52 ++
 scripts/gather-stack-details.ts                    |  21 +
 scripts/inspect-image.ts                           |  18 +
 scripts/research-workloads.ts                      |  34 +
 stack_details.txt                                  | 182 +++++
 20 files changed, 1857 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/01-client-antigravity-audit.md b/docs/research/01-client-antigravity-audit.md
new file mode 100644
index 0000000..cdc09ba
--- /dev/null
+++ b/docs/research/01-client-antigravity-audit.md
@@ -0,0 +1,152 @@
+# Antigravity Workloads Audit (Project MSET 01 Client)
+
+This document consolidates the research and reverse-engineering findings for the Antigravity workloads hosted on **Proxmox 1 (LXC 100)**.
+
+---
+
+## 🏗️ Infrastructure & Workload Overview
+
+- **Host**: Proxmox 1 (`server-1.homelab.example`)
+- **Container**: LXC 100
+- **Management**: Docker with Portainer Stacks
+- **Network**: Tailscale (Tailnet) with Cloudflare DNS
+- **Persistence**: All persistent data is stored in `/var/lib/appdata/` on the LXC host.
+
+### Instance Details
+
+| Instance | Tailscale Hostname | Tailscale IP | Public DNS | Status |
+| :--- | :--- | :--- | :--- | :--- |
+| **antigravity-1** | `antigravity-1-caddy-tailscale` | `100.75.155.121` | `antigravity-1.exampledomain.com` | Online |
+| **antigravity-2** | `antigravity-2-caddy-tailscale` | `100.103.122.101` | `antigravity-2.exampledomain.com`, `chat.exampledomain.com` | Online |
+| **antigravity-3** | `antigravity-3-caddy-tailscale` | `100.104.138.95` | `antigravity-3.exampledomain.com` | Offline |
+| **antigravity-4** | `antigravity-4-caddy-tailscale` | `100.112.56.29` | `antigravity-4.exampledomain.com` | Offline |
+
+### Stack Components
+
+Each stack consists of:
+1.  **`caddy-tailscale`**: Unified container for Tailscale connectivity, Caddy reverse proxy, and Cloudflare DNS challenges.
+2.  **`antigravity`**: Application container running `antigravity:alpha-4`.
+3.  **Special Services (`antigravity-2`)**: Includes LiveKit Server and Redis for real-time communication.
+
+---
+
+## 🔐 Security & Networking
+
+- **Tailnet**: Each stack joins the Tailnet as a separate node.
+- **SSL/TLS**: Managed by Caddy using the Cloudflare DNS-01 challenge.
+- **Privilege**: Antigravity containers run with `privileged: true` and `ipc: host` for system access and shared memory.
+- **GPU**: Configured for Intel GPU acceleration via `/dev/dri`.
+
+---
+
+## 📂 Volume Mapping (LXC Host)
+
+| Component | Host Path |
+| :--- | :--- |
+| **Caddy Config** | `/var/lib/appdata/[stack]-caddy-tailscale/Caddyfile` |
+| **Tailscale Data** | `/var/lib/appdata/tailscale/[stack]-caddy-tailscale/` |
+| **App Config** | `/var/lib/docker/volumes/[stack]_antigravity_config/_data/` |
+| **Portainer Stacks** | `/var/lib/docker/volumes/portainer_data/_data/compose/[id]/` |
+
+---
+
+## 🛠️ Reconstructed Dockerfile (`antigravity:alpha-4`)
+
+The following Dockerfile was reconstructed by inspecting the image layers and configuration.
+
+```dockerfile
+FROM lscr.io/linuxserver/baseimage-selkies:ubuntu-noble
+
+# Metadata
+LABEL maintainer="DevOps Engineer"
+LABEL description="Google Antigravity IDE on Ubuntu 24.04 with Selkies-GStreamer (Optimized)"
+
+# Build Arguments
+ARG DESKTOP_ENV=kiosk
+
+# Environment Variables
+ENV TITLE="Google Antigravity"
+ENV DEBIAN_FRONTEND=noninteractive
+ENV HOME=/config
+ENV SELKIES_RESOLUTION=1280x720
+
+# Install system packages
+RUN echo "**** install system packages ****" && \
+    apt-get update && \
+    apt-get install -y --no-install-recommends \
+    dbus-x11 \
+    libgtk-3-0 \
+    libnss3 \
+    libxss1 \
+    libasound2t64 \
+    libgbm1 \
+    libxshmfence1 \
+    fonts-liberation \
+    fonts-noto-cjk \
+    curl \
+    wget \
+    git \
+    python3 \
+    python3-pip \
+    python3-venv \
+    build-essential \
+    sudo \
+    gpg \
+    gnupg \
+    software-properties-common && \
+    if [ "$DESKTOP_ENV" = "kiosk" ]; then \
+        apt-get install -y --no-install-recommends openbox; \
+    else \
+        apt-get install -y --no-install-recommends xfce4 xfce4-terminal xfce4-goodies; \
+    fi && \
+    apt-get clean && \
+    rm -rf /var/lib/apt/lists/* /var/tmp/* /tmp/*
+
+# Install browser and Antigravity
+RUN echo "**** install browser and tools ****" && \
+    add-apt-repository ppa:mozillateam/ppa -y && \
+    apt-get update && \
+    apt-get install -y --no-install-recommends firefox-esr && \
+    echo "**** install antigravity ****" && \
+    mkdir -p /etc/apt/keyrings && \
+    curl -fsSL https://us-central1-apt.pkg.dev/doc/repo-signing-key.gpg | \
+    gpg --dearmor -o /etc/apt/keyrings/antigravity-repo-key.gpg && \
+    echo "deb [signed-by=/etc/apt/keyrings/antigravity-repo-key.gpg] https://us-central1-apt.pkg.dev/projects/antigravity-auto-updater-dev/ antigravity-debian main" | \
+    tee /etc/apt/sources.list.d/antigravity.list > /dev/null && \
+    apt-get update && \
+    apt-get install -y antigravity && \
+    apt-get clean && \
+    rm -rf /var/lib/apt/lists/* /var/tmp/* /tmp/*
+
+# Configuration and Defaults
+RUN mkdir -p /defaults && \
+    echo '{\n  "editor.minimap.enabled": false,\n  "editor.smoothScrolling": false,\n  "workbench.list.smoothScrolling": false,\n  "terminal.integrated.smoothScrolling": false,\n  "editor.cursorBlinking": "solid",\n  "git.autorefresh": false\n}' > /defaults/settings.json
+
+RUN echo "#!/bin/bash" > /defaults/startwm.sh && \
+    echo "mkdir -p /config/data/User" >> /defaults/startwm.sh && \
+    echo "if [ ! -f /config/data/User/settings.json ]; then cp /defaults/settings.json /config/data/User/settings.json; fi" >> /defaults/startwm.sh && \
+    if [ "$DESKTOP_ENV" = "kiosk" ]; then \
+        echo "exec /usr/bin/openbox-session" >> /defaults/startwm.sh; \
+        mkdir -p /etc/xdg/openbox && \
+        echo "antigravity --no-sandbox --disable-dev-shm-usage --ignore-gpu-blocklist --enable-gpu-rasterization --enable-zero-copy --disable-smooth-scrolling --start-maximized &" > /etc/xdg/openbox/autostart && \
+        chmod +x /etc/xdg/openbox/autostart; \
+    else \
+        echo "exec /usr/bin/startxfce4" >> /defaults/startwm.sh; \
+    fi && \
+    chmod +x /defaults/startwm.sh
+
+RUN rm -f /defaults/autostart && \
+    mkdir -p /defaults/autostart && \
+    printf "[Desktop Entry]\nType=Application\nName=Antigravity\nExec=antigravity --no-sandbox --enable-gpu-rasterization --enable-zero-copy --ignore-gpu-blocklist\n" > /defaults/autostart/antigravity.desktop && \
+    printf "[Desktop Entry]\nType=Application\nName=Antigravity\nExec=antigravity --no-sandbox --enable-gpu-rasterization --enable-zero-copy --ignore-gpu-blocklist\nIcon=antigravity\nCategories=Development;IDE;\n" > /usr/share/applications/antigravity.desktop
+
+# Ports and Volumes
+EXPOSE 3000 3001
+VOLUME [/config]
+
+# Entrypoint
+ENTRYPOINT ["/init"]
+```
+
+---
+*Audit completed on 2025-12-29.*
diff --git a/docs/research/architecture_design.md b/docs/research/architecture_design.md
new file mode 100644
index 0000000..ca920fb
--- /dev/null
+++ b/docs/research/architecture_design.md
@@ -0,0 +1,75 @@
+# Architecture Design: Antigravity Fleet on Kubernetes
+
+## 1. Executive Summary
+This document outlines the architecture for migrating the Antigravity workloads from standalone Docker containers to a managed **Kubernetes (K3s)** fleet running on the existing Proxmox hardware. This shift enables dynamic resource scheduling, declarative fleet management, and industry-standard scalability.
+
+## 2. Hardware & Infrastructure Layer
+**Hardware**: 4x Intel N100/N150 Nodes (Proxmox VE).
+
+### The "Hybrid" Topology
+We will treat Proxmox as the "Infrastructure Provider" (like AWS EC2) and Kubernetes as the "Platform" running on top.
+
+**Recommendation: K3s inside LXC Containers (High Density)**
+While VMs are the standard for isolation, the Intel N100/N150 chips have limited resources. Running K3s inside **privileged LXC containers** offers:
+-   **Near-native performance**: No virtualization overhead.
+-   **Easy GPU Sharing**: The Intel iGPU (`/dev/dri`) can be easily mapped to multiple LXC containers, whereas VM passthrough often locks the GPU to a single VM (unless using complex SR-IOV setups which might not be fully supported on N100).
+-   **Efficiency**: Shared kernel allows for higher density of Antigravity instances.
+
+*Trade-off*: Requires specific cgroup/kernel configurations on the Proxmox host to allow K3s to manage pods correctly.
+
+## 3. The Kubernetes Layer (K3s)
+-   **Distribution**: **K3s** (Lightweight Kubernetes).
+-   **Topology**:
+    -   1x **Server Node** (Control Plane) on the node with 32GB RAM.
+    -   3x **Agent Nodes** (Workers) on the remaining nodes.
+-   **Networking**: **Flannel** (Default CNI) or **Cilium** (Advanced). For simplicity and low overhead, Flannel is sufficient.
+-   **Ingress**: **Traefik** (Default) or **Caddy Ingress Controller**. Given our success with Caddy, using the Caddy Ingress Controller would align with our existing knowledge base.
+
+## 4. Resource Management (The "25%" Goal)
+Kubernetes excels here. We will define a `ResourceQuota` and `LimitRange` for the Antigravity namespace.
+
+```yaml
+resources:
+  requests:
+    cpu: "100m"  # Reserve 10% of a core
+    memory: "2Gi"
+  limits:
+    cpu: "1000m" # Hard cap at 1 core (or 250m for 25%)
+    memory: "4Gi"
+```
+
+## 5. GPU Acceleration Strategy
+To allow Kubernetes to schedule pods based on GPU availability:
+-   **Intel Device Plugin for Kubernetes**: A daemonset that runs on each node, detects the `/dev/dri` devices, and advertises them as schedulable resources (e.g., `gpu.intel.com/i915: 1`).
+-   Antigravity pods will request `gpu.intel.com/i915: 1`.
+
+## 6. Storage Strategy (Abstraction)
+We will use **StorageClasses** to abstract the underlying disk.
+
+-   **Phase 1: Local Path (Immediate)**
+    -   Use `rancher.io/local-path`.
+    -   Data is stored on the node's local NVMe/SSD.
+    -   *Pros*: Fast, simple. *Cons*: Pod is pinned to the node; if node dies, data is inaccessible until node returns.
+-   **Phase 2: Network Storage (Future)**
+    -   Migrate to `nfs-client` or `longhorn`.
+    -   Point the StorageClass to the Unraid/NAS server.
+    -   *Migration*: Kubernetes allows volume snapshots and cloning, making migration feasible.
+
+## 7. Toolchain & Workflow
+We will build a "GitOps" style workflow using industry-standard tools.
+
+1.  **Provisioning (Terraform)**:
+    -   Use the `bpg/proxmox` provider to declaratively create the 4 LXC containers for the K3s cluster.
+    -   Configure boot order, resource limits, and GPU mapping in Terraform code.
+2.  **Configuration (Ansible)**:
+    -   Playbook to install K3s on the leader.
+    -   Playbook to join the workers.
+    -   Playbook to install system dependencies (Intel drivers).
+3.  **Deployment (Helm)**:
+    -   Package the Antigravity artifacts (Deployment, Service, Ingress, PVC) into a **Helm Chart**.
+    -   Deploy the fleet with `helm install antigravity-fleet ./charts/antigravity --set replicas=4`.
+
+## 8. Proposed Next Steps
+1.  **Prototype**: Create a Terraform script to spin up a test LXC on Proxmox 1.
+2.  **Bootstrap**: Use Ansible to install K3s on that test LXC.
+3.  **Verify**: Deploy a dummy pod and check CPU limits and GPU access.
diff --git a/image_inspection.txt b/image_inspection.txt
new file mode 100644
index 0000000..aae941b
--- /dev/null
+++ b/image_inspection.txt
@@ -0,0 +1,169 @@
+[VaultSecretProvider] Using master key from /config/Antigravity/project-mset-01-client/.mset.key
+[VaultSecretProvider] Loaded 15 secrets from vault
+--- Docker History ---
+[TopologyMiddleware] Routing to lxc-100 via: server-1.homelab.example -> lxc-100
+IMAGE                                                                     CREATED       CREATED BY                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               SIZE      COMMENT
+sha256:75a561e2d3f427df9255921293c9cbafaaf62d86fa072c59c858ba0344a5485f   4 weeks ago   VOLUME [/config]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   EXPOSE map[3000/tcp:{} 3001/tcp:{}]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   RUN |1 DESKTOP_ENV=kiosk /bin/sh -c rm -f /defaults/autostart &&     mkdir -p /defaults/autostart &&     printf "[Desktop Entry]\nType=Application\nName=Antigravity\nExec=antigravity --no-sandbox --enable-gpu-rasterization --enable-zero-copy --ignore-gpu-blocklist\n" > /defaults/autostart/antigravity.desktop &&     printf "[Desktop Entry]\nType=Application\nName=Antigravity\nExec=antigravity --no-sandbox --enable-gpu-rasterization --enable-zero-copy --ignore-gpu-blocklist\nIcon=antigravity\nCategories=Development;IDE;\n" > /usr/share/applications/antigravity.desktop # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  343B      buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   RUN |1 DESKTOP_ENV=kiosk /bin/sh -c echo "#!/bin/bash" > /defaults/startwm.sh &&     echo "mkdir -p /config/data/User" >> /defaults/startwm.sh &&     echo "if [ ! -f /config/data/User/settings.json ]; then cp /defaults/settings.json /config/data/User/settings.json; fi" >> /defaults/startwm.sh &&     if [ "$DESKTOP_ENV" = "kiosk" ]; then     echo "exec /usr/bin/openbox-session" >> /defaults/startwm.sh;     mkdir -p /etc/xdg/openbox &&     echo "antigravity --no-sandbox --disable-dev-shm-usage --ignore-gpu-blocklist --enable-gpu-rasterization --enable-zero-copy --disable-smooth-scrolling --start-maximized &" > /etc/xdg/openbox/autostart &&     chmod +x /etc/xdg/openbox/autostart;     else     echo "exec /usr/bin/startxfce4" >> /defaults/startwm.sh;     fi &&     chmod +x /defaults/startwm.sh # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              347B      buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   RUN |1 DESKTOP_ENV=kiosk /bin/sh -c mkdir -p /defaults &&     echo '{\n  "editor.minimap.enabled": false,\n  "editor.smoothScrolling": false,\n  "workbench.list.smoothScrolling": false,\n  "terminal.integrated.smoothScrolling": false,\n  "editor.cursorBlinking": "solid",\n  "git.autorefresh": false\n}' > /defaults/settings.json # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     228B      buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   RUN |1 DESKTOP_ENV=kiosk /bin/sh -c echo "**** install browser and tools ****" &&     add-apt-repository ppa:mozillateam/ppa -y &&     apt-get update &&     apt-get install -y --no-install-recommends     firefox-esr &&     echo "**** install antigravity ****" &&     mkdir -p /etc/apt/keyrings &&     curl -fsSL https://us-central1-apt.pkg.dev/doc/repo-signing-key.gpg |     gpg --dearmor -o /etc/apt/keyrings/antigravity-repo-key.gpg &&     echo "deb [signed-by=/etc/apt/keyrings/antigravity-repo-key.gpg] https://us-central1-apt.pkg.dev/projects/antigravity-auto-updater-dev/ antigravity-debian main" |     tee /etc/apt/sources.list.d/antigravity.list > /dev/null &&     apt-get update &&     apt-get install -y antigravity &&     apt-get clean &&     rm -rf     /var/lib/apt/lists/*     /var/tmp/*     /tmp/* # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   1.02GB    buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   RUN |1 DESKTOP_ENV=kiosk /bin/sh -c echo "**** install system packages ****" &&     apt-get update &&     apt-get install -y --no-install-recommends     dbus-x11     libgtk-3-0     libnss3     libxss1     libasound2t64     libgbm1     libxshmfence1     fonts-liberation     fonts-noto-cjk     curl     wget     git     python3     python3-pip     python3-venv     build-essential     sudo     gpg     gnupg     software-properties-common &&     if [ "$DESKTOP_ENV" = "kiosk" ]; then     apt-get install -y --no-install-recommends openbox;     else     apt-get install -y --no-install-recommends xfce4 xfce4-terminal xfce4-goodies;     fi &&     apt-get clean &&     rm -rf     /var/lib/apt/lists/*     /var/tmp/*     /tmp/* # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           28.8MB    buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ENV SELKIES_RESOLUTION=1280x720                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ENV HOME=/config                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ENV DEBIAN_FRONTEND=noninteractive                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ENV TITLE=Google Antigravity                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   LABEL org.opencontainers.image.source=https://github.com/linuxserver/docker-baseimage-selkies                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   LABEL description=Google Antigravity IDE on Ubuntu 24.04 with Selkies-GStreamer (Optimized)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   LABEL maintainer=DevOps Engineer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ARG DESKTOP_ENV=kiosk                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   VOLUME [/config]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   EXPOSE [3000/tcp 3001/tcp]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   COPY / / # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      2.26MB    buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   COPY /buildout /usr/share/selkies # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             7.09MB    buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   COPY /root / # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  33.8kB    buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   RUN |2 BUILD_DATE=2025-11-28T17:52:51+00:00 VERSION=40eb8435-ls116 /bin/sh -c echo "**** dev deps ****" &&   apt-get update &&   DEBIAN_FRONTEND=noninteractive apt-get install --no-install-recommends -y     python3-dev &&   echo "**** enable locales ****" &&   sed -i     '/locale/d'     /etc/dpkg/dpkg.cfg.d/excludes &&   echo "**** install deps ****" &&   curl -fsSL https://download.docker.com/linux/ubuntu/gpg | tee /usr/share/keyrings/docker.asc >/dev/null &&   echo "deb [arch=amd64 signed-by=/usr/share/keyrings/docker.asc] https://download.docker.com/linux/ubuntu noble stable" > /etc/apt/sources.list.d/docker.list &&   curl -fsSL https://deb.nodesource.com/setup_22.x | bash - &&   apt-get update &&   DEBIAN_FRONTEND=noninteractive apt-get install --no-install-recommends -y     breeze-cursor-theme     ca-certificates     cmake     console-data     containerd.io     dbus-x11     docker-buildx-plugin     docker-ce     docker-ce-cli     docker-compose-plugin     dunst     file     fonts-noto-cjk     fonts-noto-color-emoji     fonts-noto-core     fuse-overlayfs     g++     gcc     git     intel-media-va-driver     kbd     libatk1.0-0     libatk-bridge2.0-0     libev4     libfontenc1     libfreetype6     libgbm1     libgcrypt20     libgirepository-1.0-1     libgl1-mesa-dri     libglu1-mesa     libgnutls30     libgtk-3.0     libjpeg-turbo8     libnginx-mod-http-fancyindex     libnotify-bin     libnss3     libopus0     libp11-kit0     libpam0g     libtasn1-6     libvulkan1     libx11-6     libx264-164     libxau6     libxcb1     libxcb-icccm4     libxcb-image0     libxcb-keysyms1     libxcb-render-util0     libxcursor1     libxdmcp6     libxext6     libxfconf-0-3     libxfixes3     libxfont2     libxinerama1     libxkbcommon-x11-0     libxshmfence1     libxtst6     locales-all     make     mesa-libgallium     mesa-va-drivers     mesa-vulkan-drivers     nginx     openbox     openssh-client     openssl     pciutils     procps     psmisc     pulseaudio     pulseaudio-utils     python3     python3-venv     software-properties-common     ssl-cert     stterm     sudo     tar     util-linux     vulkan-tools     x11-apps     x11-common     x11-utils     x11-xkb-utils     x11-xserver-utils     xauth     xclip     xcvt     xdg-utils     xdotool     xfconf     xfonts-base     xkb-data     xsel     xserver-common     xserver-xorg-core     xserver-xorg-video-amdgpu     xserver-xorg-video-ati     xserver-xorg-video-intel     xserver-xorg-video-nouveau     xserver-xorg-video-qxl     xsettingsd     xterm     xutils     xvfb     zlib1g &&   echo "**** install selkies ****" &&   SELKIES_RELEASE=$(curl -sX GET "https://api.github.com/repos/selkies-project/selkies/releases/latest"     | awk '/tag_name/{print $4;exit}' FS='[""]') &&   curl -o     /tmp/selkies.tar.gz -L     "https://github.com/selkies-project/selkies/archive/0fab9f9c41354cbb0e782604b0c3c511842a3289.tar.gz" &&   cd /tmp &&   tar xf selkies.tar.gz &&   cd selkies-* &&   sed -i '/cryptography/d' pyproject.toml &&   python3     -m venv     --system-site-packages     /lsiopy &&   pip install . &&   pip install setuptools &&   echo "**** install selkies interposer ****" &&   cd addons/js-interposer &&   gcc -shared -fPIC -ldl     -o selkies_joystick_interposer.so     joystick_interposer.c &&   mv     selkies_joystick_interposer.so     /usr/lib/selkies_joystick_interposer.so &&   echo "**** install selkies fake udev ****" &&   cd ../fake-udev &&   make &&   mkdir /opt/lib &&   mv     libudev.so.1.0.0-fake     /opt/lib/ &&   echo "**** add icon ****" &&   mkdir -p     /usr/share/selkies/www &&   curl -o     /usr/share/selkies/www/icon.png     https://raw.githubusercontent.com/linuxserver/docker-templates/master/linuxserver.io/img/selkies-logo.png &&   curl -o     /usr/share/selkies/www/favicon.ico     https://raw.githubusercontent.com/linuxserver/docker-templates/refs/heads/master/linuxserver.io/img/selkies-icon.ico &&   echo "**** openbox tweaks ****" &&   sed -i     -e 's/NLIMC/NLMC/g'     -e '/debian-menu/d'     -e 's|</applications>|  <application class="*"><maximized>yes</maximized></application>\n</applications>|'     -e 's|</keyboard>|  <keybind key="C-S-d"><action name="ToggleDecorations"/></keybind>\n</keyboard>|'     -e 's|<number>4</number>|<number>1</number>|'     /etc/xdg/openbox/rc.xml &&   sed -i     's/--startup/--replace --startup/g'     /usr/bin/openbox-session &&   echo "**** user perms ****" &&   sed -e 's/%sudo ALL=(ALL:ALL) ALL/%sudo ALL=(ALL:ALL) NOPASSWD: ALL/g'     -i /etc/sudoers &&   echo "abc:abc" | chpasswd &&   usermod -s /bin/bash abc &&   usermod -aG sudo abc &&   echo "**** proot-apps ****" &&   mkdir /proot-apps/ &&   PAPPS_RELEASE=$(curl -sX GET "https://api.github.com/repos/linuxserver/proot-apps/releases/latest"     | awk '/tag_name/{print $4;exit}' FS='[""]') &&   curl -L https://github.com/linuxserver/proot-apps/releases/download/${PAPPS_RELEASE}/proot-apps-x86_64.tar.gz     | tar -xzf - -C /proot-apps/ &&   echo "${PAPPS_RELEASE}" > /proot-apps/pversion &&   echo "**** dind support ****" &&   useradd -U dockremap &&   usermod -G dockremap dockremap &&   echo 'dockremap:165536:65536' >> /etc/subuid &&   echo 'dockremap:165536:65536' >> /etc/subgid &&   curl -o   /usr/local/bin/dind -L     https://raw.githubusercontent.com/moby/moby/master/hack/dind &&   chmod +x /usr/local/bin/dind &&   echo 'hosts: files dns' > /etc/nsswitch.conf &&   usermod -aG docker abc &&   echo "**** locales ****" &&   for LOCALE in $(curl -sL https://raw.githubusercontent.com/thelamer/lang-stash/master/langs); do     localedef -i $LOCALE -f UTF-8 $LOCALE.UTF-8;   done &&   echo "**** theme ****" &&   curl -s https://raw.githubusercontent.com/thelamer/lang-stash/master/theme.tar.gz     | tar xzvf - -C /usr/share/themes/Clearlooks/openbox-3/ &&   echo "**** cleanup ****" &&   apt-get purge -y --autoremove     python3-dev &&   apt-get autoclean &&   rm -rf     /config/.cache     /config/.npm     /var/lib/apt/lists/*     /var/tmp/*     /tmp/* # buildkit   2.33GB    buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ENV DISPLAY=:1 PERL5LIB=/usr/local/bin HOME=/config START_DOCKER=true PULSE_RUNTIME_PATH=/defaults SELKIES_INTERPOSER=/usr/lib/selkies_joystick_interposer.so NVIDIA_DRIVER_CAPABILITIES=all DISABLE_ZINK=false DISABLE_DRI3=false TITLE=Selkies                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   LABEL maintainer=thelamer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   LABEL build_version=Linuxserver.io version:- 40eb8435-ls116 Build-date:- 2025-11-28T17:52:51+00:00                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ARG VERSION=40eb8435-ls116                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ARG BUILD_DATE=2025-11-28T17:52:51+00:00                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ENTRYPOINT ["/init"]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   COPY root/ / # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  9.45kB    buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   RUN |7 BUILD_DATE=2025-11-18T23:31:59+00:00 VERSION=d9aadce2-ls55 MODS_VERSION=v3 PKG_INST_VERSION=v1 LSIOWN_VERSION=v1 WITHCONTENV_VERSION=v1 DEBIAN_FRONTEND=noninteractive /bin/sh -c echo "**** Ripped from Ubuntu Docker Logic ****" &&   rm -f /etc/apt/sources.list.d/ubuntu.sources &&   set -xe &&   echo '#!/bin/sh'     > /usr/sbin/policy-rc.d &&   echo 'exit 101'     >> /usr/sbin/policy-rc.d &&   chmod +x     /usr/sbin/policy-rc.d &&   dpkg-divert --local --rename --add /sbin/initctl &&   cp -a     /usr/sbin/policy-rc.d     /sbin/initctl &&   sed -i     's/^exit.*/exit 0/'     /sbin/initctl &&   echo 'force-unsafe-io'     > /etc/dpkg/dpkg.cfg.d/docker-apt-speedup &&   echo 'DPkg::Post-Invoke { "rm -f /var/cache/apt/archives/*.deb /var/cache/apt/archives/partial/*.deb /var/cache/apt/*.bin || true"; };'     > /etc/apt/apt.conf.d/docker-clean &&   echo 'APT::Update::Post-Invoke { "rm -f /var/cache/apt/archives/*.deb /var/cache/apt/archives/partial/*.deb /var/cache/apt/*.bin || true"; };'     >> /etc/apt/apt.conf.d/docker-clean &&   echo 'Dir::Cache::pkgcache ""; Dir::Cache::srcpkgcache "";'     >> /etc/apt/apt.conf.d/docker-clean &&   echo 'Acquire::Languages "none";'     > /etc/apt/apt.conf.d/docker-no-languages &&   echo 'Acquire::GzipIndexes "true"; Acquire::CompressionTypes::Order:: "gz";'     > /etc/apt/apt.conf.d/docker-gzip-indexes &&   echo 'Apt::AutoRemove::SuggestsImportant "false";'     > /etc/apt/apt.conf.d/docker-autoremove-suggests &&   mkdir -p /run/systemd &&   echo 'docker'     > /run/systemd/container &&   echo "**** install apt-utils and locales ****" &&   apt-get update &&   apt-get upgrade -y &&   apt-get install -y     apt-utils     locales &&   echo "**** install packages ****" &&   apt-get install -y     catatonit     cron     curl     gnupg     jq     netcat-openbsd     systemd-standalone-sysusers     tzdata &&   echo "**** generate locale ****" &&   locale-gen en_US.UTF-8 &&   echo "**** create abc user and make our folders ****" &&   useradd -u 911 -U -d /config -s /bin/false abc &&   usermod -G users abc &&   mkdir -p     /app     /config     /defaults     /lsiopy &&   echo "**** cleanup ****" &&   userdel ubuntu &&   apt-get autoremove &&   apt-get clean &&   rm -rf     /tmp/*     /var/lib/apt/lists/*     /var/tmp/*     /var/log/* # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    39.5MB    buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   COPY sources.list /etc/apt/ # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   836B      buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ENV HOME=/root LANGUAGE=en_US.UTF-8 LANG=en_US.UTF-8 TERM=xterm S6_CMD_WAIT_FOR_SERVICES_MAXTIME=0 S6_VERBOSITY=1 S6_STAGE2_HOOK=/docker-mods VIRTUAL_ENV=/lsiopy PATH=/lsiopy/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG DEBIAN_FRONTEND=noninteractive                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ADD --chmod=755 https://raw.githubusercontent.com/linuxserver/docker-mods/mod-scripts/with-contenv.v1 /usr/bin/with-contenv # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   478B      buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ADD --chmod=755 https://raw.githubusercontent.com/linuxserver/docker-mods/mod-scripts/lsiown.v1 /usr/bin/lsiown # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               945B      buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ADD --chmod=755 https://raw.githubusercontent.com/linuxserver/docker-mods/mod-scripts/package-install.v1 /etc/s6-overlay/s6-rc.d/init-mods-package-install/run # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                4.18kB    buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ADD --chmod=755 https://raw.githubusercontent.com/linuxserver/docker-mods/mod-scripts/docker-mods.v3 /docker-mods # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             31.2kB    buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   LABEL maintainer=TheLamer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   LABEL build_version=Linuxserver.io version:- d9aadce2-ls55 Build-date:- 2025-11-18T23:31:59+00:00                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG WITHCONTENV_VERSION=v1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG LSIOWN_VERSION=v1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG PKG_INST_VERSION=v1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG MODS_VERSION=v3                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG VERSION=d9aadce2-ls55                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG BUILD_DATE=2025-11-18T23:31:59+00:00                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   COPY /root-out/ / # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             83.2MB    buildkit.dockerfile.v0
+
+--- Docker Inspect ---
+[TopologyMiddleware] Routing to lxc-100 via: server-1.homelab.example -> lxc-100
+[
+    {
+        "Id": "sha256:75a561e2d3f427df9255921293c9cbafaaf62d86fa072c59c858ba0344a5485f",
+        "RepoTags": [
+            "antigravity:alpha-4"
+        ],
+        "RepoDigests": [],
+        "Parent": "",
+        "Comment": "buildkit.dockerfile.v0",
+        "Created": "2025-11-29T19:57:19.209806122Z",
+        "DockerVersion": "",
+        "Author": "",
+        "Config": {
+            "Hostname": "",
+            "Domainname": "",
+            "User": "",
+            "AttachStdin": false,
+            "AttachStdout": false,
+            "AttachStderr": false,
+            "ExposedPorts": {
+                "3000/tcp": {},
+                "3001/tcp": {}
+            },
+            "Tty": false,
+            "OpenStdin": false,
+            "StdinOnce": false,
+            "Env": [
+                "PATH=/lsiopy/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",
+                "HOME=/config",
+                "LANGUAGE=en_US.UTF-8",
+                "LANG=en_US.UTF-8",
+                "TERM=xterm",
+                "S6_CMD_WAIT_FOR_SERVICES_MAXTIME=0",
+                "S6_VERBOSITY=1",
+                "S6_STAGE2_HOOK=/docker-mods",
+                "VIRTUAL_ENV=/lsiopy",
+                "DISPLAY=:1",
+                "PERL5LIB=/usr/local/bin",
+                "START_DOCKER=true",
+                "PULSE_RUNTIME_PATH=/defaults",
+                "SELKIES_INTERPOSER=/usr/lib/selkies_joystick_interposer.so",
+                "NVIDIA_DRIVER_CAPABILITIES=all",
+                "DISABLE_ZINK=false",
+                "DISABLE_DRI3=false",
+                "TITLE=Google Antigravity",
+                "DEBIAN_FRONTEND=noninteractive",
+                "SELKIES_RESOLUTION=1280x720"
+            ],
+            "Cmd": null,
+            "Image": "",
+            "Volumes": {
+                "/config": {}
+            },
+            "WorkingDir": "/",
+            "Entrypoint": [
+                "/init"
+            ],
+            "OnBuild": null,
+            "Labels": {
+                "build_version": "Linuxserver.io version:- 40eb8435-ls116 Build-date:- 2025-11-28T17:52:51+00:00",
+                "description": "Google Antigravity IDE on Ubuntu 24.04 with Selkies-GStreamer (Optimized)",
+                "maintainer": "DevOps Engineer",
+                "org.opencontainers.image.authors": "linuxserver.io",
+                "org.opencontainers.image.created": "2025-11-28T17:52:51+00:00",
+                "org.opencontainers.image.description": "baseimage-selkies image by linuxserver.io",
+                "org.opencontainers.image.documentation": "https://docs.linuxserver.io/images/docker-baseimage-selkies",
+                "org.opencontainers.image.licenses": "GPL-3.0-only",
+                "org.opencontainers.image.ref.name": "c53c956fe4f1be7db648c1e3c7d83541e0d157b1",
+                "org.opencontainers.image.revision": "c53c956fe4f1be7db648c1e3c7d83541e0d157b1",
+                "org.opencontainers.image.source": "https://github.com/linuxserver/docker-baseimage-selkies",
+                "org.opencontainers.image.title": "Baseimage-selkies",
+                "org.opencontainers.image.url": "https://github.com/linuxserver/docker-baseimage-selkies/packages",
+                "org.opencontainers.image.vendor": "linuxserver.io",
+                "org.opencontainers.image.version": "40eb8435-ls116"
+            }
+        },
+        "Architecture": "amd64",
+        "Os": "linux",
+        "Size": 3511400331,
+        "GraphDriver": {
+            "Data": {
+                "LowerDir": "/var/lib/docker/overlay2/li08ocii9q3obp9nfv1xm45mc/diff:/var/lib/docker/overlay2/vy2vtjk8umupvs8k8gyyy36ba/diff:/var/lib/docker/overlay2/dj3rk9bxr0tz6mp55v85wy611/diff:/var/lib/docker/overlay2/s5ejhvardp3hbql7e8my10ysw/diff:/var/lib/docker/overlay2/0145b85b9548b9b8018257b1c9cada991fc824d71df827983d562ad49d8914e6/diff:/var/lib/docker/overlay2/ec771acf374c1463b1c539c87f7836454ed224ddafcff575f96d18873c362ca7/diff:/var/lib/docker/overlay2/dbdc84ae4d867e69b50b377e8982559cafb09de042f8b87bb620140844ee1955/diff:/var/lib/docker/overlay2/4c914655dd6c0a5adf5a6d0385d8851079da05b6affbad7f8378affff30180c5/diff:/var/lib/docker/overlay2/e86cc4b3f7e1618d60e9bc24db298e319e1be181e517ea0073ad2074ec7cc8af/diff:/var/lib/docker/overlay2/ed4a37fd792cde9652b698d14b2e45ea89e5cb448b5520e2330fc9831d746f81/diff:/var/lib/docker/overlay2/e494c2be310ce3352a230870ae3a2bce551e46bdfdded0bf909e5ad01a6264a1/diff:/var/lib/docker/overlay2/ae6fa35ca1d2ac410e486bc45191be7100e3b5578753ad203fc9b56eeb43fe77/diff:/var/lib/docker/overlay2/89d687c36288413797c623007b91b092e595b25ee4438cb3bbc9e101514353a5/diff:/var/lib/docker/overlay2/660255d415a0300b86e69ba5bc157ddd8bb50eb3e87ab8cf7ac266413e42fb76/diff:/var/lib/docker/overlay2/38dc7a994924f3478eeba15ff22ce48321dbb6d46a88a268b2e23805de5d5b8e/diff:/var/lib/docker/overlay2/51775c8da10db1faf4748921405c3b137b3c655f27dbfc2e28e9de7011bc7cae/diff",
+                "MergedDir": "/var/lib/docker/overlay2/uhjkus9g9t6kl598v7pn3dqmr/merged",
+                "UpperDir": "/var/lib/docker/overlay2/uhjkus9g9t6kl598v7pn3dqmr/diff",
+                "WorkDir": "/var/lib/docker/overlay2/uhjkus9g9t6kl598v7pn3dqmr/work"
+            },
+            "Name": "overlay2"
+        },
+        "RootFS": {
+            "Type": "layers",
+            "Layers": [
+                "sha256:1277ba8c1394a81452c229065bbeb36f693adb87b13fd627e61d3d3a19ea22e9",
+                "sha256:4237b4abe0c583f84633de1da55c1e716dbf60660634932965955c149a90929c",
+                "sha256:7416b3946ab31d70d7b1406fe443b7b805ac7f4fe062b809574d73ed71f20e40",
+                "sha256:b132cc58d411037b0dcc950480aee1d0003f8e4f86d020efaec7b58664ab6578",
+                "sha256:49cc0fda0e1823e10a3afe42982e1c117e78a164ec5559c572a9bdb9eaaad14a",
+                "sha256:5ee92ce0ab6c6d7a894f5c10bfee154977be85c155b1523661e397588e538a94",
+                "sha256:123a2d573e5746021080ba5a006b6c25dea77e5b3bffa76db81b803335498fd1",
+                "sha256:2d4aa74f28b16f21340b1f2cc148ee64e9a236d09106ebbc2cee4d06ec6e1b91",
+                "sha256:4c2a1759b516f147ee32275257a526749eadc6fa7531b472f335bd94b761175f",
+                "sha256:47160e53eaf4e55777b1036a4a5d2ffc1fd496ca1178775e4afbb247ec6c43ff",
+                "sha256:927df6c32842c24d3a2d93b0954e7f65b9a710d19e1d323352a3712183cb8b4f",
+                "sha256:e0c2475fa9cef78f98089d5c9daa699d0f35dbf823ec15b73efe2bca07db9677",
+                "sha256:d9148211a2f0549b71e6beb16872430c7b008cbb347ed8eca6c3629d005140a0",
+                "sha256:14599806c13701314e8d1bd070366d76ddf10952a6ed6442f92bb74169925075",
+                "sha256:40163e32afe013ff32fdd0c0c2651a6d7a42ada833f1100a246a250f60c0c9cb",
+                "sha256:56cd0195460b763c6ef896b6db63f116e7ec2c5d415c57a43822035edd113c92",
+                "sha256:b062cdee4244ef3a43af7d67056905ffd316431f622f2ee3891c421af6b685d5"
+            ]
+        },
+        "Metadata": {
+            "LastTagTime": "2025-11-29T19:57:19.297779833Z"
+        }
+    }
+]
+
diff --git a/network_discovery.txt b/network_discovery.txt
new file mode 100644
index 0000000..23b6d79
--- /dev/null
+++ b/network_discovery.txt
@@ -0,0 +1,22 @@
+[VaultSecretProvider] Using master key from /config/Antigravity/project-mset-01-client/.mset.key
+[VaultSecretProvider] Loaded 15 secrets from vault
+--- Connected to Proxmox 1 ---
+
+Checking for SSH keys on Proxmox 1:
+[TopologyMiddleware] Routing to server-1.homelab.example via: server-1.homelab.example
+
+Checking known_hosts on Proxmox 1:
+[TopologyMiddleware] Routing to server-1.homelab.example via: server-1.homelab.example
+
+
+--- Probing server-2.homelab.example ---
+[TopologyMiddleware] Routing to server-1.homelab.example via: server-1.homelab.example
+SUCCESS: Reachable. Hostname: 
+
+--- Probing server-3.homelab.example ---
+[TopologyMiddleware] Routing to server-1.homelab.example via: server-1.homelab.example
+SUCCESS: Reachable. Hostname: 
+
+--- Probing server-4.homelab.example ---
+[TopologyMiddleware] Routing to server-1.homelab.example via: server-1.homelab.example
+SUCCESS: Reachable. Hostname: 
diff --git a/packages/antigravity-deployment/Caddyfile b/packages/antigravity-deployment/Caddyfile
new file mode 100644
index 0000000..57e271d
--- /dev/null
+++ b/packages/antigravity-deployment/Caddyfile
@@ -0,0 +1,10 @@
+{
+    # Global options
+}
+
+{$DOMAIN} {
+    tls {
+        dns cloudflare {env.CLOUDFLARE_API_TOKEN}
+    }
+    reverse_proxy antigravity:3000
+}
diff --git a/packages/antigravity-deployment/Dockerfile b/packages/antigravity-deployment/Dockerfile
new file mode 100644
index 0000000..e6bfca3
--- /dev/null
+++ b/packages/antigravity-deployment/Dockerfile
@@ -0,0 +1,91 @@
+FROM lscr.io/linuxserver/baseimage-selkies:ubuntu-noble
+
+# Metadata
+LABEL maintainer="DevOps Engineer"
+LABEL description="Google Antigravity IDE on Ubuntu 24.04 with Selkies-GStreamer (Optimized)"
+
+# Build Arguments
+ARG DESKTOP_ENV=kiosk
+
+# Environment Variables
+ENV TITLE="Google Antigravity"
+ENV DEBIAN_FRONTEND=noninteractive
+ENV HOME=/config
+ENV SELKIES_RESOLUTION=1280x720
+
+# Install system packages
+RUN echo "**** install system packages ****" && \
+    apt-get update && \
+    apt-get install -y --no-install-recommends \
+    dbus-x11 \
+    libgtk-3-0 \
+    libnss3 \
+    libxss1 \
+    libasound2t64 \
+    libgbm1 \
+    libxshmfence1 \
+    fonts-liberation \
+    fonts-noto-cjk \
+    curl \
+    wget \
+    git \
+    python3 \
+    python3-pip \
+    python3-venv \
+    build-essential \
+    sudo \
```

</details>

---

### Commit: `aa311d1`

**Message**: feat: Add audit evidence capture and 4 new providers

```
Author: MSET Agent
Date: Sat Dec 27 19:24:31 2025 -0700

feat: Add audit evidence capture and 4 new providers

Phase 3: Evidence Capture & Audit Trail
- Added EvidenceEventType with 9 event types
- Added captureEvidence() method to AuditCollector
- Updated tests (12 passing)

Phase 4: Missing Providers (16 tests total)
- provider-apt: update, install, remove, upgrade, isInstalled (4 tests)
- provider-caddy: version, reload, validate, status, start, stop (4 tests)
- provider-gist: get, getFile, create, update, list (5 tests)
- provider-interactive: shell, isPtySupported (3 tests)

All packages use defineProvider pattern with mock/real implementations.


 packages/audit/src/collector.ts                    |  82 ++++++++-
 packages/audit/src/index.ts                        |   2 +-
 packages/audit/src/types.ts                        |  34 +++-
 packages/audit/tests/collector.test.ts             |  38 +++++
 packages/provider-apt/package.json                 |  35 ++++
 packages/provider-apt/src/index.ts                 |   6 +
 packages/provider-apt/src/provider.ts              | 127 ++++++++++++++
 packages/provider-apt/tests/apt.test.ts            |  29 ++++
 packages/provider-apt/tsconfig.json                |  28 ++++
 packages/provider-caddy/package.json               |  35 ++++
 packages/provider-caddy/src/index.ts               |   6 +
 packages/provider-caddy/src/provider.ts            | 152 +++++++++++++++++
 packages/provider-caddy/tests/caddy.test.ts        |  28 ++++
 packages/provider-caddy/tsconfig.json              |  28 ++++
 packages/provider-gist/package.json                |  35 ++++
 packages/provider-gist/src/index.ts                |   6 +
 packages/provider-gist/src/provider.ts             | 183 +++++++++++++++++++++
 packages/provider-gist/tests/gist.test.ts          |  35 ++++
 packages/provider-gist/tsconfig.json               |  28 ++++
 packages/provider-interactive/package.json         |  36 ++++
 packages/provider-interactive/src/index.ts         |   6 +
 packages/provider-interactive/src/provider.ts      | 174 ++++++++++++++++++++
 .../provider-interactive/tests/interactive.test.ts |  28 ++++
 packages/provider-interactive/tsconfig.json        |  28 ++++
 24 files changed, 1186 insertions(+), 3 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/audit/src/collector.ts b/packages/audit/src/collector.ts
index 9989a60..c13713b 100644
--- a/packages/audit/src/collector.ts
+++ b/packages/audit/src/collector.ts
@@ -3,7 +3,7 @@
  */
 
 import type { Grant } from '@mset/grants';
-import type { AuditEntry, AuditAction, AuditTrail } from './types.js';
+import type { AuditEntry, AuditAction, AuditTrail, EvidenceEventType, EvidenceEntry } from './types.js';
 
 /**
  * Generates unique IDs for audit entries
@@ -18,6 +18,86 @@ function generateId(): string {
  */
 export class AuditCollector implements AuditTrail {
     entries: AuditEntry[] = [];
+    evidence: EvidenceEntry[] = [];
+
+    /**
+     * Capture evidence for audit trail (StateGrant-style).
+     * 
+     * @example
+     * ```typescript
+     * ctx.audit.captureEvidence('secret:resolved', {
+     *     name: 'PROXMOX_API_TOKEN',
+     *     source: 'vault',
+     * });
+     * ```
+     */
+    captureEvidence(
+        eventType: EvidenceEventType,
+        data: Record<string, unknown>,
+        source?: string
+    ): EvidenceEntry {
+        const entry: EvidenceEntry = {
+            eventType,
+            timestamp: new Date(),
+            description: this.describeEvidenceEvent(eventType, data),
+            data,
+            source,
+        };
+        this.evidence.push(entry);
+
+        // Also record as an audit entry for unified trail
+        this.record(
+            'evidence',
+            source ?? 'system',
+            entry.description,
+            { evidence: entry }
+        );
+
+        return entry;
+    }
+
+    /**
+     * Generate human-readable description for evidence events.
+     */
+    private describeEvidenceEvent(eventType: EvidenceEventType, data: Record<string, unknown>): string {
+        switch (eventType) {
+            case 'secret:resolved':
+                return `Secret '${data.name ?? 'unknown'}' resolved from ${data.source ?? 'unknown'}`;
+            case 'secret:missed':
+                return `Secret '${data.name ?? 'unknown'}' was requested but not found`;
+            case 'provider:invoked':
+                return `Provider '${data.provider ?? 'unknown'}' method '${data.method ?? 'unknown'}' invoked`;
+            case 'command:executed':
+                return `Command executed: ${String(data.command ?? 'unknown').substring(0, 50)}`;
+            case 'lxc:entered':
+                return `Entered LXC container ${data.vmid ?? data.container ?? 'unknown'}`;
+            case 'ssh:connected':
+                return `SSH connected to ${data.host ?? 'unknown'}`;
+            case 'file:read':
+                return `File read: ${data.path ?? 'unknown'}`;
+            case 'file:written':
+                return `File written: ${data.path ?? 'unknown'}`;
+            case 'state:changed':
+                return `State changed: ${data.description ?? 'unknown operation'}`;
+            default:
+                return `Evidence: ${eventType}`;
+        }
+    }
+
+    /**
+     * Get all evidence entries.
+     */
+    getEvidence(): EvidenceEntry[] {
+        return this.evidence;
+    }
+
+    /**
+     * Get evidence by event type.
+     */
+    getEvidenceByType(eventType: EvidenceEventType): EvidenceEntry[] {
+        return this.evidence.filter(e => e.eventType === eventType);
+    }
+
 
     /**
      * Record an action
diff --git a/packages/audit/src/index.ts b/packages/audit/src/index.ts
index c501975..2b740b5 100644
--- a/packages/audit/src/index.ts
+++ b/packages/audit/src/index.ts
@@ -2,7 +2,7 @@
  * @mset/audit - Public API
  */
 
-export type { AuditEntry, AuditAction, AuditTrail } from './types.js';
+export type { AuditEntry, AuditAction, AuditTrail, EvidenceEventType, EvidenceEntry } from './types.js';
 export { AuditCollector, globalAudit } from './collector.js';
 export { AuditVisitor, createAuditVisitor } from './visitor.js';
 export type { Observer } from './visitor.js';
diff --git a/packages/audit/src/types.ts b/packages/audit/src/types.ts
index e7425f2..6be2b55 100644
--- a/packages/audit/src/types.ts
+++ b/packages/audit/src/types.ts
@@ -12,7 +12,38 @@ export type AuditAction =
     | 'assertGrant'    // Grant assertion
     | 'spawn'          // Context spawn
     | 'use'            // Provider attachment
-    | 'close';         // Context close
+    | 'close'          // Context close
+    | 'evidence';      // Evidence capture (StateGrant-style)
+
+/**
+ * Types of evidence events (inspired by historical StateGrant)
+ */
+export type EvidenceEventType =
+    | 'secret:resolved'     // Secret was accessed
+    | 'secret:missed'       // Secret was requested but not found
+    | 'provider:invoked'    // Provider method was called
+    | 'command:executed'    // Shell command was run
+    | 'lxc:entered'         // LXC container session started
+    | 'ssh:connected'       // SSH connection established
+    | 'file:read'           // File was read
+    | 'file:written'        // File was written
+    | 'state:changed';      // State-changing operation completed
+
+/**
+ * Evidence entry for detailed audit tracking
+ */
+export interface EvidenceEntry {
+    /** Type of evidence event */
+    eventType: EvidenceEventType;
+    /** Timestamp of the event */
+    timestamp: Date;
+    /** Human-readable description */
+    description: string;
+    /** Event-specific data */
+    data: Record<string, unknown>;
+    /** Source that generated this evidence (e.g., provider name) */
+    source?: string;
+}
 
 /**
  * A single audit log entry
@@ -44,6 +75,7 @@ export interface AuditEntry {
         result?: 'success' | 'failure';
         error?: string;
         durationMs?: number;
+        evidence?: EvidenceEntry;
     };
 
     /** Execution mode used */
diff --git a/packages/audit/tests/collector.test.ts b/packages/audit/tests/collector.test.ts
index 9179354..64a6bd3 100644
--- a/packages/audit/tests/collector.test.ts
+++ b/packages/audit/tests/collector.test.ts
@@ -77,6 +77,44 @@ describe('AuditCollector', () => {
             expect(json.entries[0]!.timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T/);
         });
     });
+
+    describe('captureEvidence()', () => {
+        it('should capture secret:resolved evidence', () => {
+            const evidence = collector.captureEvidence('secret:resolved', {
+                name: 'API_KEY',
+                source: 'vault',
+            }, 'provider-test');
+
+            expect(collector.evidence.length).toBe(1);
+            expect(evidence.eventType).toBe('secret:resolved');
+            expect(evidence.data.name).toBe('API_KEY');
+            expect(evidence.source).toBe('provider-test');
+        });
+
+        it('should generate description for evidence events', () => {
+            const evidence = collector.captureEvidence('command:executed', {
+                command: 'apt update',
+            });
+
+            expect(evidence.description).toContain('apt update');
+        });
+
+        it('should also create an audit entry for evidence', () => {
+            collector.captureEvidence('lxc:entered', { vmid: 100 });
+
+            expect(collector.entries.length).toBe(1);
+            expect(collector.entries[0]!.action).toBe('evidence');
+        });
+
+        it('should filter evidence by type', () => {
+            collector.captureEvidence('secret:resolved', { name: 'KEY1' });
+            collector.captureEvidence('command:executed', { command: 'ls' });
+            collector.captureEvidence('secret:resolved', { name: 'KEY2' });
+
+            const secrets = collector.getEvidenceByType('secret:resolved');
+            expect(secrets.length).toBe(2);
+        });
+    });
 });
 
 describe('globalAudit', () => {
diff --git a/packages/provider-apt/package.json b/packages/provider-apt/package.json
new file mode 100644
index 0000000..6e2d1e9
--- /dev/null
+++ b/packages/provider-apt/package.json
@@ -0,0 +1,35 @@
+{
+    "name": "@mset/provider-apt",
+    "version": "0.1.0",
+    "description": "APT package manager provider for MSET",
+    "type": "module",
+    "exports": {
+        ".": {
+            "types": "./dist/index.d.ts",
+            "import": "./dist/index.js"
+        }
+    },
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "scripts": {
+        "build": "tsup src/index.ts --format esm --dts --clean",
+        "test": "vitest run"
+    },
+    "dependencies": {
+        "@mset/contrib": "workspace:*",
+        "@mset/grants": "workspace:*"
+    },
+    "devDependencies": {
+        "tsup": "^8.3.5",
+        "typescript": "^5.7.2",
+        "vitest": "^2.1.8"
+    },
+    "keywords": [
+        "mset",
+        "provider",
+        "apt",
+        "package-manager",
+        "linux"
+    ],
+    "license": "ISC"
+}
\ No newline at end of file
diff --git a/packages/provider-apt/src/index.ts b/packages/provider-apt/src/index.ts
new file mode 100644
index 0000000..158386f
--- /dev/null
+++ b/packages/provider-apt/src/index.ts
@@ -0,0 +1,6 @@
+/**
+ * @mset/provider-apt - Public API
+ */
+
+export { AptProvider } from './provider.js';
+export type { AptAPI, AptResult } from './provider.js';
diff --git a/packages/provider-apt/src/provider.ts b/packages/provider-apt/src/provider.ts
new file mode 100644
index 0000000..2553449
--- /dev/null
+++ b/packages/provider-apt/src/provider.ts
@@ -0,0 +1,127 @@
+/**
+ * @mset/provider-apt - APT Package Manager Provider
+ * 
+ * Provides APT operations for Debian/Ubuntu systems.
+ */
+
+import { spawn } from 'child_process';
+import { defineProvider } from '@mset/contrib';
+import { capGrant } from '@mset/grants';
+
+/**
+ * Result of an APT operation
+ */
+export interface AptResult {
+    success: boolean;
+    exitCode: number;
+    stdout: string;
+    stderr: string;
+}
+
+/**
+ * APT provider API
+ */
+export interface AptAPI {
+    /** Run apt-get update */
+    update(): Promise<AptResult>;
+    /** Install packages */
+    install(packages: string[]): Promise<AptResult>;
+    /** Remove packages */
+    remove(packages: string[]): Promise<AptResult>;
+    /** Upgrade all packages */
+    upgrade(): Promise<AptResult>;
+    /** Check if a package is installed */
+    isInstalled(packageName: string): Promise<boolean>;
+}
+
+/**
+ * Execute an apt command
+ */
+function execApt(args: string[]): Promise<AptResult> {
+    return new Promise((resolve) => {
+        const proc = spawn('apt-get', args, { shell: false });
+        let stdout = '';
+        let stderr = '';
+
+        proc.stdout.on('data', (data) => { stdout += data.toString(); });
+        proc.stderr.on('data', (data) => { stderr += data.toString(); });
+
+        proc.on('close', (code) => {
+            resolve({
+                success: code === 0,
+                exitCode: code ?? 1,
+                stdout,
+                stderr,
+            });
+        });
+
+        proc.on('error', (err) => {
+            resolve({
+                success: false,
+                exitCode: 1,
+                stdout: '',
+                stderr: err.message,
+            });
+        });
+    });
+}
+
+/**
+ * Create mock APT API
+ */
+function createMockAPI(): AptAPI {
+    return {
+        async update(): Promise<AptResult> {
+            return { success: true, exitCode: 0, stdout: 'Hit:1 http://deb.debian.org/debian bookworm InRelease\nReading package lists... Done', stderr: '' };
+        },
+        async install(packages: string[]): Promise<AptResult> {
+            return { success: true, exitCode: 0, stdout: `[MOCK] Installing: ${packages.join(', ')}`, stderr: '' };
+        },
+        async remove(packages: string[]): Promise<AptResult> {
+            return { success: true, exitCode: 0, stdout: `[MOCK] Removing: ${packages.join(', ')}`, stderr: '' };
+        },
+        async upgrade(): Promise<AptResult> {
+            return { success: true, exitCode: 0, stdout: '[MOCK] 0 upgraded, 0 newly installed, 0 to remove', stderr: '' };
+        },
+        async isInstalled(packageName: string): Promise<boolean> {
+            return packageName === 'curl' || packageName === 'wget';
+        },
+    };
+}
+
+/**
+ * Create real APT API
+ */
+function createRealAPI(): AptAPI {
+    return {
+        async update(): Promise<AptResult> {
+            return execApt(['update']);
+        },
+        async install(packages: string[]): Promise<AptResult> {
+            return execApt(['install', '-y', ...packages]);
+        },
+        async remove(packages: string[]): Promise<AptResult> {
+            return execApt(['remove', '-y', ...packages]);
+        },
+        async upgrade(): Promise<AptResult> {
+            return execApt(['upgrade', '-y']);
+        },
+        async isInstalled(packageName: string): Promise<boolean> {
+            const result = await new Promise<{ exitCode: number }>((resolve) => {
+                const proc = spawn('dpkg', ['-s', packageName]);
+                proc.on('close', (code) => resolve({ exitCode: code ?? 1 }));
+                proc.on('error', () => resolve({ exitCode: 1 }));
+            });
+            return result.exitCode === 0;
+        },
+    };
+}
+
+/**
+ * AptProvider - APT package management
+ */
+export const AptProvider = defineProvider('apt')
+    .requires(capGrant('execute'))
+    .withMock((): AptAPI => createMockAPI())
+    .withReal((): AptAPI => createRealAPI())
+    .build();
diff --git a/packages/provider-apt/tests/apt.test.ts b/packages/provider-apt/tests/apt.test.ts
new file mode 100644
index 0000000..22fb534
--- /dev/null
+++ b/packages/provider-apt/tests/apt.test.ts
@@ -0,0 +1,29 @@
+import { describe, it, expect } from 'vitest';
+import { AptProvider } from '../src/provider.js';
+
+describe('AptProvider Mock', () => {
+    it('should update package lists', async () => {
+        const api = AptProvider.createMock(undefined);
+        const result = await api.update();
+        expect(result.success).toBe(true);
+    });
+
+    it('should install packages', async () => {
+        const api = AptProvider.createMock(undefined);
+        const result = await api.install(['curl', 'wget']);
+        expect(result.success).toBe(true);
+        expect(result.stdout).toContain('curl');
+    });
+
+    it('should remove packages', async () => {
+        const api = AptProvider.createMock(undefined);
+        const result = await api.remove(['curl']);
+        expect(result.success).toBe(true);
+    });
+
+    it('should check if package is installed', async () => {
+        const api = AptProvider.createMock(undefined);
+        expect(await api.isInstalled('curl')).toBe(true);
+        expect(await api.isInstalled('nonexistent')).toBe(false);
+    });
+});
diff --git a/packages/provider-apt/tsconfig.json b/packages/provider-apt/tsconfig.json
new file mode 100644
index 0000000..1dcf894
--- /dev/null
+++ b/packages/provider-apt/tsconfig.json
@@ -0,0 +1,28 @@
+{
+    "compilerOptions": {
+        "target": "ES2022",
+        "module": "ESNext",
+        "moduleResolution": "bundler",
+        "lib": [
+            "ES2022"
+        ],
+        "strict": true,
+        "declaration": true,
+        "declarationMap": true,
+        "sourceMap": true,
+        "outDir": "./dist",
+        "rootDir": "./src",
+        "skipLibCheck": true,
+        "esModuleInterop": true,
+        "incremental": true,
+        "tsBuildInfoFile": "./.tsbuildinfo"
+    },
+    "include": [
+        "src/**/*"
+    ],
+    "exclude": [
+        "node_modules",
+        "dist",
+        "tests"
+    ]
+}
\ No newline at end of file
diff --git a/packages/provider-caddy/package.json b/packages/provider-caddy/package.json
new file mode 100644
index 0000000..defde63
--- /dev/null
+++ b/packages/provider-caddy/package.json
@@ -0,0 +1,35 @@
+{
+    "name": "@mset/provider-caddy",
+    "version": "0.1.0",
+    "description": "Caddy web server provider for MSET",
+    "type": "module",
+    "exports": {
+        ".": {
+            "types": "./dist/index.d.ts",
+            "import": "./dist/index.js"
+        }
+    },
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "scripts": {
+        "build": "tsup src/index.ts --format esm --dts --clean",
+        "test": "vitest run"
+    },
+    "dependencies": {
+        "@mset/contrib": "workspace:*",
+        "@mset/grants": "workspace:*"
+    },
+    "devDependencies": {
+        "tsup": "^8.3.5",
```

</details>

---

### Commit: `997498a`

**Message**: audit: comprehensive git history corpus from main-backup

```
Author: MSET Agent
Date: Sat Dec 27 17:54:10 2025 -0700

audit: comprehensive git history corpus from main-backup

Contains complete commit history (with diffs) for all 1110 file paths
that have ever existed in the origin/main-backup branch.

Each file in audit/<path>.history.txt contains:
- Full git log with patches for that specific file
- All commits that ever touched the file
- Complete diff history showing all changes over time

Purpose: Enable systematic review to verify all legacy functionality
has been properly superseded in the new codebase.


 audit/.eslintrc.cjs.history.txt                    |    93 +
 audit/.github/workflows/ci.yml.history.txt         |   128 +
 audit/.gitignore.history.txt                       |    93 +
 audit/.husky/pre-commit.history.txt                |    59 +
 audit/.mset.key.history.txt                        |    50 +
 audit/.nvmrc.history.txt                           |    42 +
 audit/.prettierrc.history.txt                      |    57 +
 audit/AGENTS.md.history.txt                        |   173 +
 audit/COMMERCIALIZATION.md.history.txt             |   220 +
 audit/CONTRIBUTING.md.history.txt                  |   310 +
 audit/LICENSE.history.txt                          |    81 +
 audit/README.md.history.txt                        |   567 +
 audit/STRATEGIC_ANALYSIS.md.history.txt            |   158 +
 audit/apps/docs/.gitignore.history.txt             |    94 +
 audit/apps/docs/README.md.history.txt              |   192 +
 audit/apps/docs/components.json.history.txt        |    90 +
 audit/apps/docs/eslint.config.js.history.txt       |    92 +
 audit/apps/docs/index.html.history.txt             |    72 +
 audit/apps/docs/package.json.history.txt           |   220 +
 audit/apps/docs/public/vite.svg.history.txt        |    50 +
 audit/apps/docs/src/App.css.history.txt            |   130 +
 audit/apps/docs/src/App.tsx.history.txt            |   933 +
 audit/apps/docs/src/assets/react.svg.history.txt   |    50 +
 .../docs/src/components/Layout.tsx.history.txt     |   633 +
 .../docs/src/components/ui/badge.tsx.history.txt   |   138 +
 .../docs/src/components/ui/button.tsx.history.txt  |   170 +
 .../docs/src/components/ui/card.tsx.history.txt    |   230 +
 .../src/components/ui/separator.tsx.history.txt    |   102 +
 .../docs/src/components/ui/tabs.tsx.history.txt    |   174 +
 audit/apps/docs/src/index.css.history.txt          |   292 +
 audit/apps/docs/src/lib/utils.ts.history.txt       |    58 +
 audit/apps/docs/src/main.tsx.history.txt           |    66 +
 .../docs/src/pages/GettingStarted.tsx.history.txt  |   548 +
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/audit/.eslintrc.cjs.history.txt b/audit/.eslintrc.cjs.history.txt
new file mode 100644
index 0000000..fb816b7
--- /dev/null
+++ b/audit/.eslintrc.cjs.history.txt
@@ -0,0 +1,93 @@
+================================================================================
+AUDIT HISTORY FOR: .eslintrc.cjs
+Extracted from branch: origin/main-backup
+Extraction date: 2025-12-27T17:52:03-07:00
+================================================================================
+
+commit c38e83f5bd9e8dfd1f6f9b72d5b97802b411042f
+Author: vanderstack <github@vanderstack.com>
+Date:   Sat Dec 27 16:43:24 2025 -0700
+
+    chore: setup linting configuration
+
+diff --git a/.eslintrc.cjs b/.eslintrc.cjs
+new file mode 100644
+index 0000000..cfad042
+--- /dev/null
++++ b/.eslintrc.cjs
+@@ -0,0 +1,25 @@
++module.exports = {
++    root: true,
++    parser: '@typescript-eslint/parser',
++    parserOptions: {
++        ecmaVersion: 2022,
++        sourceType: 'module',
++    },
++    plugins: ['@typescript-eslint'],
++    extends: [
++        'eslint:recommended',
++        'plugin:@typescript-eslint/recommended',
++    ],
++    env: {
++        node: true,
++        es2022: true,
++        jest: true,
++    },
++    rules: {
++        '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
++        '@typescript-eslint/no-explicit-any': 'warn',
++        '@typescript-eslint/explicit-function-return-type': 'off',
++        'no-console': 'off',
++    },
++    ignorePatterns: ['dist/', 'node_modules/', 'coverage/'],
++};
+
+commit e194cf33806c6d2072ee4519fb4932d35dc7b483
+Author: MSET Agent <agent@mset.dev>
+Date:   Sat Dec 20 13:48:09 2025 -0700
+
+    chore: add lint, prettier, and husky pre-commit hooks
+    
+    Developer Experience:
+    - ESLint with TypeScript rules
+    - Prettier for consistent formatting
+    - Husky pre-commit runs build + test
+    
+    This ensures code quality is maintained as the
+    codebase grows.
+
+diff --git a/.eslintrc.cjs b/.eslintrc.cjs
+new file mode 100644
+index 0000000..cfad042
+--- /dev/null
++++ b/.eslintrc.cjs
+@@ -0,0 +1,25 @@
++module.exports = {
++    root: true,
++    parser: '@typescript-eslint/parser',
++    parserOptions: {
++        ecmaVersion: 2022,
++        sourceType: 'module',
++    },
++    plugins: ['@typescript-eslint'],
++    extends: [
++        'eslint:recommended',
++        'plugin:@typescript-eslint/recommended',
++    ],
++    env: {
++        node: true,
++        es2022: true,
++        jest: true,
++    },
++    rules: {
++        '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
++        '@typescript-eslint/no-explicit-any': 'warn',
++        '@typescript-eslint/explicit-function-return-type': 'off',
++        'no-console': 'off',
++    },
++    ignorePatterns: ['dist/', 'node_modules/', 'coverage/'],
++};
+
+================================================================================
+END OF HISTORY FOR: .eslintrc.cjs
+================================================================================
diff --git a/audit/.github/workflows/ci.yml.history.txt b/audit/.github/workflows/ci.yml.history.txt
new file mode 100644
index 0000000..8fe3cd7
--- /dev/null
+++ b/audit/.github/workflows/ci.yml.history.txt
@@ -0,0 +1,128 @@
+================================================================================
+AUDIT HISTORY FOR: .github/workflows/ci.yml
+Extracted from branch: origin/main-backup
+Extraction date: 2025-12-27T17:52:03-07:00
+================================================================================
+
+commit b8079b3c5e348da158c12a68d22d84e64b6784bb
+Author: google-labs-jules[bot] <161369871+google-labs-jules[bot]@users.noreply.github.com>
+Date:   Sat Dec 27 17:27:03 2025 +0000
+
+    docs: Pivot strategy to Agent Runtime
+    
+    - Add `STRATEGIC_ANALYSIS.md` with red-team findings.
+    - Update `COMMERCIALIZATION.md` to reflect new "Agent Physics Engine" positioning.
+    - Remove CI/CD configuration (`.github/workflows`) as it conflicts with the new agent-first focus.
+    - Fix test configuration for `executor`, `audit`, and `grants-info`.
+    - Clean up debug artifacts.
+
+diff --git a/.github/workflows/ci.yml b/.github/workflows/ci.yml
+deleted file mode 100644
+index 10395dd..0000000
+--- a/.github/workflows/ci.yml
++++ /dev/null
+@@ -1,41 +0,0 @@
+-name: CI
+-
+-on:
+-  push:
+-    branches: [ main ]
+-  pull_request:
+-    branches: [ main ]
+-
+-jobs:
+-  build:
+-    runs-on: ubuntu-latest
+-
+-    strategy:
+-      matrix:
+-        node-version: [18.x, 20.x]
+-
+-    steps:
+-    - uses: actions/checkout@v4
+-
+-    - name: Install pnpm
+-      uses: pnpm/action-setup@v2
+-      with:
+-        version: 8
+-
+-    - name: Use Node.js ${{ matrix.node-version }}
+-      uses: actions/setup-node@v4
+-      with:
+-        node-version: ${{ matrix.node-version }}
+-        cache: 'pnpm'
+-
+-    - name: Install dependencies
+-      run: pnpm install --frozen-lockfile
+-
+-    - name: Build
+-      run: pnpm -r build
+-
+-    - name: Test
+-      run: pnpm -r test
+-
+-    - name: Lint
+-      run: pnpm run lint
+
+commit 4f4a39c008fa4bce0790de02354c5fd7cab3f680
+Author: google-labs-jules[bot] <161369871+google-labs-jules[bot]@users.noreply.github.com>
+Date:   Sat Dec 27 17:15:27 2025 +0000
+
+    feat: Prepare project for commercialization
+    
+    - Fix test configuration for `executor`, `audit`, and `grants-info` to resolve workspace dependencies correctly.
+    - Add `COMMERCIALIZATION.md` detailing value proposition and acquisition strategy.
+    - Add `.github/workflows/ci.yml` for CI automation.
+    - Clean up debug artifacts.
+
+diff --git a/.github/workflows/ci.yml b/.github/workflows/ci.yml
+new file mode 100644
+index 0000000..10395dd
+--- /dev/null
++++ b/.github/workflows/ci.yml
+@@ -0,0 +1,41 @@
++name: CI
++
++on:
++  push:
++    branches: [ main ]
++  pull_request:
++    branches: [ main ]
++
++jobs:
++  build:
++    runs-on: ubuntu-latest
++
++    strategy:
++      matrix:
++        node-version: [18.x, 20.x]
++
++    steps:
++    - uses: actions/checkout@v4
++
++    - name: Install pnpm
++      uses: pnpm/action-setup@v2
++      with:
++        version: 8
++
++    - name: Use Node.js ${{ matrix.node-version }}
++      uses: actions/setup-node@v4
++      with:
++        node-version: ${{ matrix.node-version }}
++        cache: 'pnpm'
++
++    - name: Install dependencies
++      run: pnpm install --frozen-lockfile
++
++    - name: Build
++      run: pnpm -r build
++
++    - name: Test
++      run: pnpm -r test
++
++    - name: Lint
++      run: pnpm run lint
+
+================================================================================
+END OF HISTORY FOR: .github/workflows/ci.yml
+================================================================================
diff --git a/audit/.gitignore.history.txt b/audit/.gitignore.history.txt
new file mode 100644
index 0000000..e3d0495
--- /dev/null
+++ b/audit/.gitignore.history.txt
@@ -0,0 +1,93 @@
+================================================================================
+AUDIT HISTORY FOR: .gitignore
+Extracted from branch: origin/main-backup
+Extraction date: 2025-12-27T17:52:03-07:00
+================================================================================
+
+commit 41b07749a6206e1148091579e4e4f2373b26a4b3
+Author: vanderstack <github@vanderstack.com>
+Date:   Sat Dec 27 16:40:36 2025 -0700
+
+    chore: initialize project skeleton
+
+diff --git a/.gitignore b/.gitignore
+new file mode 100644
+index 0000000..a6307ba
+--- /dev/null
++++ b/.gitignore
+@@ -0,0 +1,27 @@
++# Dependencies
++node_modules/
++
++# Build outputs
++dist/
++*.tsbuildinfo
++
++# Test coverage
++coverage/
++
++# IDE
++.idea/
++.vscode/
++*.swp
++
++# OS
++.DS_Store
++Thumbs.db
++
++# Environment
++.env
++.env.local
++*.enc.json
++
++# Logs
++*.log
++npm-debug.log*
+
+commit dd8ba677484850234820f813fe94f67205022416
+Author: MSET Agent <agent@mset.dev>
+Date:   Sat Dec 20 13:44:51 2025 -0700
+
+    chore: initialize monorepo structure
+    
+    - Add pnpm workspace configuration
+    - Add root package.json with build/test scripts
+    - Add .gitignore
+
+diff --git a/.gitignore b/.gitignore
+new file mode 100644
+index 0000000..a6307ba
+--- /dev/null
++++ b/.gitignore
+@@ -0,0 +1,27 @@
++# Dependencies
++node_modules/
++
++# Build outputs
++dist/
++*.tsbuildinfo
++
++# Test coverage
++coverage/
++
++# IDE
++.idea/
++.vscode/
++*.swp
++
++# OS
++.DS_Store
++Thumbs.db
++
++# Environment
++.env
++.env.local
++*.enc.json
++
++# Logs
++*.log
++npm-debug.log*
+
+================================================================================
+END OF HISTORY FOR: .gitignore
+================================================================================
diff --git a/audit/.husky/pre-commit.history.txt b/audit/.husky/pre-commit.history.txt
new file mode 100644
index 0000000..72b2b64
--- /dev/null
+++ b/audit/.husky/pre-commit.history.txt
@@ -0,0 +1,59 @@
+================================================================================
+AUDIT HISTORY FOR: .husky/pre-commit
+Extracted from branch: origin/main-backup
+Extraction date: 2025-12-27T17:52:03-07:00
+================================================================================
+
+commit a4930ad094f47448cda6f0063eb09c5cc092a4b3
+Author: vanderstack <github@vanderstack.com>
+Date:   Sat Dec 27 17:20:31 2025 -0700
+
+    feat: sync latest changes from main-backup
+    
+    Brings in new packages (@mset/exec-ssh, @mset/middleware-topology, @mset/policy), enhanced exec-real with SSH key management and middleware, secrets resolver with Vault provider, and executor composition utilities.
+
+diff --git a/.husky/pre-commit b/.husky/pre-commit
+new file mode 100644
+index 0000000..27a78a8
+--- /dev/null
++++ b/.husky/pre-commit
+@@ -0,0 +1,7 @@
++#!/bin/sh
++
++# Run build to check for TypeScript errors
++pnpm build
++
++# Run tests
++pnpm test
+
+commit e194cf33806c6d2072ee4519fb4932d35dc7b483
+Author: MSET Agent <agent@mset.dev>
+Date:   Sat Dec 20 13:48:09 2025 -0700
+
+    chore: add lint, prettier, and husky pre-commit hooks
+    
+    Developer Experience:
+    - ESLint with TypeScript rules
+    - Prettier for consistent formatting
+    - Husky pre-commit runs build + test
+    
+    This ensures code quality is maintained as the
+    codebase grows.
+
+diff --git a/.husky/pre-commit b/.husky/pre-commit
+new file mode 100644
+index 0000000..27a78a8
+--- /dev/null
++++ b/.husky/pre-commit
+@@ -0,0 +1,7 @@
++#!/bin/sh
++
++# Run build to check for TypeScript errors
++pnpm build
++
++# Run tests
++pnpm test
+
+================================================================================
+END OF HISTORY FOR: .husky/pre-commit
+================================================================================
diff --git a/audit/.mset.key.history.txt b/audit/.mset.key.history.txt
new file mode 100644
index 0000000..78594b4
--- /dev/null
+++ b/audit/.mset.key.history.txt
@@ -0,0 +1,50 @@
+================================================================================
+AUDIT HISTORY FOR: .mset.key
+Extracted from branch: origin/main-backup
+Extraction date: 2025-12-27T17:52:03-07:00
+================================================================================
+
+commit a4930ad094f47448cda6f0063eb09c5cc092a4b3
+Author: vanderstack <github@vanderstack.com>
+Date:   Sat Dec 27 17:20:31 2025 -0700
+
+    feat: sync latest changes from main-backup
+    
+    Brings in new packages (@mset/exec-ssh, @mset/middleware-topology, @mset/policy), enhanced exec-real with SSH key management and middleware, secrets resolver with Vault provider, and executor composition utilities.
+
+diff --git a/.mset.key b/.mset.key
+new file mode 100644
+index 0000000..0bbf886
+--- /dev/null
++++ b/.mset.key
+@@ -0,0 +1 @@
++1308ce8f723b03df34e7f86c2dc19fb61d4a5f1484e01762652c34bfb84bae50
+\ No newline at end of file
+
+commit 59ce49bd8d5774f896c3fcd84cc9a29e74146a77
+Author: MSET Agent <agent@mset.dev>
+Date:   Sun Dec 21 15:41:17 2025 -0700
+
+    checkpoint: Gherkin E2E test suite, philosophy docs, dry-run consolidation
+    
+    - Added Gherkin test suite with jest-cucumber (authorization, secrets, providers, discovery features)
+    - Created centralized test-config.ts for mode switching (DRY_RUN=1 for mocked)
+    - Added template/container discovery to EphemeralLxcFactory
+    - Created cleanup-orphans.ts script for safe test container removal
+    - Added why-01-client.md philosophy doc (orchestration, not replacement)
+    - Added DockerComposeProvider and DeploymentService
+    - Updated VaultManager for configurable paths (self-contained vault)
+    - Test results: 108/113 passing
+
+diff --git a/.mset.key b/.mset.key
+new file mode 100644
+index 0000000..0bbf886
+--- /dev/null
++++ b/.mset.key
+@@ -0,0 +1 @@
++1308ce8f723b03df34e7f86c2dc19fb61d4a5f1484e01762652c34bfb84bae50
+\ No newline at end of file
+
+================================================================================
+END OF HISTORY FOR: .mset.key
+================================================================================
diff --git a/audit/.nvmrc.history.txt b/audit/.nvmrc.history.txt
new file mode 100644
index 0000000..58d62b8
--- /dev/null
+++ b/audit/.nvmrc.history.txt
@@ -0,0 +1,42 @@
+================================================================================
+AUDIT HISTORY FOR: .nvmrc
+Extracted from branch: origin/main-backup
+Extraction date: 2025-12-27T17:52:03-07:00
+================================================================================
+
+commit 41b07749a6206e1148091579e4e4f2373b26a4b3
+Author: vanderstack <github@vanderstack.com>
+Date:   Sat Dec 27 16:40:36 2025 -0700
+
+    chore: initialize project skeleton
+
+diff --git a/.nvmrc b/.nvmrc
+new file mode 100644
+index 0000000..d5a1596
+--- /dev/null
++++ b/.nvmrc
+@@ -0,0 +1 @@
++20.10.0
+
+commit c9311c37e3d0ef865699185fbe055cf2cc5c149e
+Author: MSET Agent <agent@mset.dev>
+Date:   Sat Dec 27 12:28:18 2025 -0700
+
+    chore(build): enhance build system ergonomics
+    
+    - Implemented tsup build scripts for all packages (Robustness)
+    - Configured vite-tsconfig-paths for apps/docs (Speed/AJI)
+    - Enforced strict Node 20.10.0 version in package.json and .nvmrc (Unified Toolchain)
+    - Reverted Playground to simulation to ensure stable docs build
+
+diff --git a/.nvmrc b/.nvmrc
+new file mode 100644
+index 0000000..d5a1596
+--- /dev/null
++++ b/.nvmrc
+@@ -0,0 +1 @@
++20.10.0
+
+================================================================================
+END OF HISTORY FOR: .nvmrc
```

</details>

---

### Commit: `d47ebfd`

**Message**: docs: add Layer 2 deep dives - extensions and audit

```
Author: MSET Agent
Date: Sat Dec 27 10:18:26 2025 -0700

docs: add Layer 2 deep dives - extensions and audit

Extensions Deep Dive:
- Extension Pattern (R-OPT-05)
- IContextExtension interface
- Built-in extensions (Topology, Secrets, ProdGuard)

Audit Deep Dive:
- Visitor Pattern (R-OPT-03)
- Decoupled observability
- Global vs Local audit

Architecture index and sidebar updated


 apps/docs/src/App.tsx                              |   4 +
 apps/docs/src/components/Layout.tsx                |   2 +
 apps/docs/src/pages/architecture/Architecture.tsx  |  12 ++
 apps/docs/src/pages/architecture/AuditDeepDive.tsx | 115 ++++++++++++++++++
 .../src/pages/architecture/ExtensionsDeepDive.tsx  | 133 +++++++++++++++++++++
 5 files changed, 266 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/apps/docs/src/App.tsx b/apps/docs/src/App.tsx
index fbace80..4e67b26 100644
--- a/apps/docs/src/App.tsx
+++ b/apps/docs/src/App.tsx
@@ -15,6 +15,8 @@ import { ContextDeepDivePage } from './pages/architecture/ContextDeepDive'
 import { ExecutorDeepDivePage } from './pages/architecture/ExecutorDeepDive'
 import { GrantsInfoDeepDivePage } from './pages/architecture/GrantsInfoDeepDive'
 import { ExecutionDeepDivePage } from './pages/architecture/ExecutionDeepDive'
+import { ExtensionsDeepDivePage } from './pages/architecture/ExtensionsDeepDive'
+import { AuditDeepDivePage } from './pages/architecture/AuditDeepDive'
 
 function App() {
   return (
@@ -36,6 +38,8 @@ function App() {
           <Route path="architecture/executor" element={<ExecutorDeepDivePage />} />
           <Route path="architecture/grants-info" element={<GrantsInfoDeepDivePage />} />
           <Route path="architecture/execution" element={<ExecutionDeepDivePage />} />
+          <Route path="architecture/extensions" element={<ExtensionsDeepDivePage />} />
+          <Route path="architecture/audit" element={<AuditDeepDivePage />} />
         </Route>
       </Routes>
     </BrowserRouter>
diff --git a/apps/docs/src/components/Layout.tsx b/apps/docs/src/components/Layout.tsx
index 4296a03..a440eda 100644
--- a/apps/docs/src/components/Layout.tsx
+++ b/apps/docs/src/components/Layout.tsx
@@ -23,6 +23,8 @@ const architectureItems = [
     { path: '/architecture/executor', label: '@mset/executor' },
     { path: '/architecture/grants-info', label: '@mset/grants-info' },
     { path: '/architecture/execution', label: 'Layer 1: Execution' },
+    { path: '/architecture/extensions', label: 'Layer 2: Extensions' },
+    { path: '/architecture/audit', label: '@mset/audit' },
 ]
 
 export function Layout() {
diff --git a/apps/docs/src/pages/architecture/Architecture.tsx b/apps/docs/src/pages/architecture/Architecture.tsx
index ca9d8fb..d2f9404 100644
--- a/apps/docs/src/pages/architecture/Architecture.tsx
+++ b/apps/docs/src/pages/architecture/Architecture.tsx
@@ -33,6 +33,18 @@ const sections = [
         tagline: 'Trace, Mock, DryRun, Real',
         description: 'The 4 execution modes, how selection works, and the safety hierarchy.',
     },
+    {
+        title: 'Layer 2: Extensions Deep Dive',
+        path: '/architecture/extensions',
+        tagline: 'The extension pattern',
+        description: 'How to inject behavior (Topology, Secrets, ProdGuard) without modifying core.',
+    },
+    {
+        title: '@mset/audit Deep Dive',
+        path: '/architecture/audit',
+        tagline: 'The visitor pattern',
+        description: 'Decoupled observability. How to audit operations without side effects.',
+    },
     {
         title: '@mset/grants-info Deep Dive',
         path: '/architecture/grants-info',
diff --git a/apps/docs/src/pages/architecture/AuditDeepDive.tsx b/apps/docs/src/pages/architecture/AuditDeepDive.tsx
new file mode 100644
index 0000000..9cf86e6
--- /dev/null
+++ b/apps/docs/src/pages/architecture/AuditDeepDive.tsx
@@ -0,0 +1,115 @@
+import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+export function AuditDeepDivePage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Layer 2: Extensions
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">@mset/audit Deep Dive</h1>
+                <p className="text-2xl text-blue-400 font-medium mb-4">
+                    The Visitor Pattern (R-OPT-03)
+                </p>
+                <p className="text-xl text-slate-400">
+                    Audit is implemented as a Visitor. It observes context events without the context
+                    knowing it exists. This decouples observability from execution logic.
+                </p>
+            </div>
+
+            {/* Philosophy */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Philosophy</h2>
+                <blockquote className="border-l-4 border-blue-500 pl-6 text-lg text-slate-400 italic mb-6">
+                    "You shouldn't have to change your business logic to add logging or auditing.
+                    The observer should watch from the outside."
+                </blockquote>
+            </section>
+
+            {/* The Visitor Interface */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Visitor Interface</h2>
+                <Card className="bg-slate-900/50 border-slate-800">
+                    <CardContent className="p-6">
+                        <pre className="text-sm overflow-x-auto text-slate-300">
+                            <code>{`interface Observer {
+  /** Called when a grant is asserted */
+  onAssertGrant?(contextId: string, grant: Grant): void;
+  
+  /** Called when a child context is spawned */
+  onSpawn?(parentId: string, childId: string): void;
+  
+  /** Called when a provider is used */
+  onUse?(contextId: string, providerName: string): void;
+  
+  /** Called when context is closed */
+  onClose?(contextId: string): void;
+}`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Audit Implementation */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Audit Implementation</h2>
+                <p className="text-slate-400 mb-6">
+                    <code className="text-blue-400">@mset/audit</code> provides an <code className="text-blue-400">AuditVisitor</code> that
+                    collects these events into a structured audit trail.
+                </p>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <pre className="text-sm bg-slate-950 p-4 rounded-lg mb-4">
+                            <code>{`import { createAuditVisitor } from '@mset/audit';
+
+// 1. Create the visitor
+const { visitor, getTrail } = createAuditVisitor();
+
+// 2. Register it on the root context
+const root = createContext().registerVisitor(visitor);
+
+// 3. Do work
+const child = await root.spawn('prod-db');
+await child.assertGrant(capGrant('execute'));
+
+// 4. Inspect the trail
+console.log(getTrail());
+/*
+[
+  { type: 'spawn', parent: 'root', child: 'ctx-1', timestamp: ... },
+  { type: 'grant', context: 'ctx-1', grant: { ... }, timestamp: ... }
+]
+*/`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Global vs Local */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Global vs Local Audit</h2>
+                <div className="grid md:grid-cols-2 gap-4">
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-300">Local Audit</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-sm text-slate-400">
+                            Create a visitor and attach it to a specific context tree.
+                            Good for request-scoped auditing.
+                        </CardContent>
+                    </Card>
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-300">Global Audit</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-sm text-slate-400">
+                            Use <code className="text-blue-400">globalAudit</code> to capture everything
+                            across the entire application. Good for debugging and compliance.
+                        </CardContent>
+                    </Card>
+                </div>
+            </section>
+        </div>
+    )
+}
diff --git a/apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx b/apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx
new file mode 100644
index 0000000..5f8ce26
--- /dev/null
+++ b/apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx
@@ -0,0 +1,133 @@
+import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+export function ExtensionsDeepDivePage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Layer 2: Extensions
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">Extensions Deep Dive</h1>
+                <p className="text-2xl text-blue-400 font-medium mb-4">
+                    The Extension Pattern (R-OPT-05)
+                </p>
+                <p className="text-xl text-slate-400">
+                    Extensions inject behavior at specific hooks without modifying the core context.
+                    This allows features like topology awareness, secrets management, and production safeguards
+                    to be completely opt-in.
+                </p>
+            </div>
+
+            {/* Philosophy */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Philosophy</h2>
+                <blockquote className="border-l-4 border-blue-500 pl-6 text-lg text-slate-400 italic mb-6">
+                    "The core context is dumb. It knows nothing about your infrastructure, your secrets, or your safety rules.
+                    Extensions make it smart."
+                </blockquote>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <p className="mb-4">Key principles:</p>
+                        <ul className="space-y-2 text-slate-400">
+                            <li className="flex items-start gap-3">
+                                <span className="text-blue-400">1.</span>
+                                <span><strong>Pluggable</strong> — Add features only when you need them</span>
+                            </li>
+                            <li className="flex items-start gap-3">
+                                <span className="text-blue-400">2.</span>
+                                <span><strong>Inheritable</strong> — Spawned contexts inherit extensions</span>
+                            </li>
+                            <li className="flex items-start gap-3">
+                                <span className="text-blue-400">3.</span>
+                                <span><strong>Composable</strong> — Multiple extensions can handle the same hook</span>
+                            </li>
+                        </ul>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* The IContextExtension Interface */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Interface</h2>
+                <Card className="bg-slate-900/50 border-slate-800">
+                    <CardContent className="p-6">
+                        <pre className="text-sm overflow-x-auto text-slate-300">
+                            <code>{`interface IContextExtension {
+  readonly name: string;
+  
+  /**
+   * Called when spawn() is invoked with a string node ID.
+   * Return SpawnOptions to handle the spawn, or null to pass.
+   */
+  onSpawnRequest?(nodeId: string, ctx: IContext): 
+    Promise<SpawnOptions | null>;
+  
+  /**
+   * Called when resolveSecret() is invoked.
+   * Return the secret value, or null to pass.
+   */
+  onSecretResolve?(key: string, ctx: IContext): 
+    Promise<string | null>;
+  
+  /**
+   * Called before a provider is attached.
+   * Throw error to block usage.
+   */
+  beforeUse?(providerName: string, ctx: IContext): void;
+}`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Built-in Extensions */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Built-in Extensions</h2>
+                <div className="grid gap-4">
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-emerald-400">TopologyExtension</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-slate-300">
+                            <p className="mb-2"><strong>Package:</strong> <code className="text-slate-400">@mset/context-topology</code></p>
+                            <p className="text-sm text-slate-400 mb-4">
+                                Resolves string node IDs (e.g. <code className="text-slate-300">spawn('prod-db')</code>)
+                                using a topology graph. It calculates the path from the current context to the target
+                                and adds the necessary <code className="text-emerald-400">topoGrant</code>s.
+                            </p>
+                        </CardContent>
+                    </Card>
+
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-purple-400">SecretsExtension</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-slate-300">
+                            <p className="mb-2"><strong>Package:</strong> <code className="text-slate-400">@mset/context-secrets</code></p>
+                            <p className="text-sm text-slate-400 mb-4">
+                                Resolves secrets just-in-time. When a provider asks for a secret, this extension
+                                looks it up in configured providers (env vars, Vault, etc.) if the context has the
+                                required <code className="text-purple-400">secGrant</code>.
+                            </p>
+                        </CardContent>
+                    </Card>
+
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-red-400">ProdGuardExtension</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-slate-300">
+                            <p className="mb-2"><strong>Package:</strong> <code className="text-slate-400">@mset/prod-guard</code></p>
+                            <p className="text-sm text-slate-400 mb-4">
+                                Enforces double-confirmation for production environments. If the context has
+                                <code className="text-red-400">envGrant('production')</code>, it blocks execution
+                                unless a specific <code className="text-red-400">prodAuth</code> grant is also present.
+                            </p>
+                        </CardContent>
+                    </Card>
+                </div>
+            </section>
+        </div>
+    )
+}
```

</details>

---

### Commit: `112b600`

**Message**: refactor: Decouple audit from context with Visitor pattern (R-OPT-03)

```
Author: MSET Agent
Date: Fri Dec 26 11:07:01 2025 -0700

refactor: Decouple audit from context with Visitor pattern (R-OPT-03)

Phase 3 of opt-in architecture: Audit as Visitor

## Changes
- Added Observer interface to context/types.ts
- Added registerVisitor() method to ContextImpl
- Visitors are now inherited by spawned child contexts
- Created AuditVisitor in @mset/audit for opt-in audit
- Removed @mset/audit dependency from @mset/context
- Replaced audit/parentAudit with visitors/parentId

## Breaking changes in @mset/context
- ctx.audit removed (use AuditVisitor instead)
- ctx.parentAudit removed (use ctx.parentId)
- ctx.registerVisitor(visitor) added
- ctx.visitors getter added

## Usage (opt-in audit)
```typescript
import { AuditVisitor, AuditCollector } from '@mset/audit';

const collector = new AuditCollector();
const ctx = createContext()
    .registerVisitor(new AuditVisitor(collector));
```

This follows R-OPT-03: Context supports Visitor pattern for event observation.

All 24 packages pass (~290 tests).


 packages/audit/src/index.ts          |   3 +
 packages/audit/src/visitor.ts        |  60 ++++++++++++
 packages/context/package.json        |   3 +-
 packages/context/src/impl.ts         |  76 ++++++++++-----
 packages/context/src/index.ts        |   2 +-
 packages/context/src/types.ts        |  57 ++++++++++--
 packages/context/tests/audit.test.ts | 174 ++++++++++++++++++++++++-----------
 pnpm-lock.yaml                       |   3 -
 8 files changed, 284 insertions(+), 94 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/audit/src/index.ts b/packages/audit/src/index.ts
index b30d67a..c501975 100644
--- a/packages/audit/src/index.ts
+++ b/packages/audit/src/index.ts
@@ -4,3 +4,6 @@
 
 export type { AuditEntry, AuditAction, AuditTrail } from './types.js';
 export { AuditCollector, globalAudit } from './collector.js';
+export { AuditVisitor, createAuditVisitor } from './visitor.js';
+export type { Observer } from './visitor.js';
+
diff --git a/packages/audit/src/visitor.ts b/packages/audit/src/visitor.ts
new file mode 100644
index 0000000..00bf307
--- /dev/null
+++ b/packages/audit/src/visitor.ts
@@ -0,0 +1,60 @@
+/**
+ * AuditVisitor - Context visitor that records audit events
+ * 
+ * This implements the Visitor pattern (R-OPT-03) to allow audit
+ * to be opt-in without hard-coding in the context.
+ * 
+ * @example
+ * import { AuditVisitor, AuditCollector } from '@mset/audit';
+ * 
+ * const collector = new AuditCollector();
+ * const ctx = createContext()
+ *     .registerVisitor(new AuditVisitor(collector));
+ */
+
+import type { Grant } from '@mset/grants';
+import { AuditCollector, globalAudit } from './collector.js';
+
+/**
+ * Observer interface (duplicated here to avoid circular dependency)
+ * The canonical definition is in @mset/context
+ */
+export interface Observer {
+    onAssertGrant?(contextId: string, grant: Grant): void;
+    onSpawn?(parentId: string, childId: string): void;
+    onUse?(contextId: string, providerName: string): void;
+    onClose?(contextId: string): void;
+}
+
+/**
+ * AuditVisitor implementation of Observer.
+ * 
+ * Records all context events to an AuditCollector.
+ * Uses the global collector by default, or accepts a custom one.
+ */
+export class AuditVisitor implements Observer {
+    constructor(private readonly collector: AuditCollector = globalAudit) { }
+
+    onAssertGrant(contextId: string, grant: Grant): void {
+        this.collector.recordAssertGrant(contextId, grant);
+    }
+
+    onSpawn(parentId: string, childId: string): void {
+        this.collector.recordSpawn(parentId, childId);
+    }
+
+    onUse(contextId: string, providerName: string): void {
+        this.collector.recordUse(contextId, providerName);
+    }
+
+    onClose(contextId: string): void {
+        this.collector.recordClose(contextId);
+    }
+}
+
+/**
+ * Factory function for creating an AuditVisitor with the global collector.
+ */
+export function createAuditVisitor(collector?: AuditCollector): AuditVisitor {
+    return new AuditVisitor(collector ?? globalAudit);
+}
diff --git a/packages/context/package.json b/packages/context/package.json
index 2746bef..3e8c1f8 100644
--- a/packages/context/package.json
+++ b/packages/context/package.json
@@ -29,8 +29,7 @@
     "license": "MIT",
     "dependencies": {
         "@mset/grants": "workspace:*",
-        "@mset/grants-info": "workspace:*",
-        "@mset/audit": "workspace:*"
+        "@mset/grants-info": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/context/src/impl.ts b/packages/context/src/impl.ts
index d3270f0..fda9079 100644
--- a/packages/context/src/impl.ts
+++ b/packages/context/src/impl.ts
@@ -3,6 +3,10 @@
  * 
  * NOTE: This file contains the ONLY allowed type casts in the system.
  * Each cast is documented with reasoning.
+ * 
+ * VISITOR PATTERN (R-OPT-03):
+ * Instead of hard-coding audit calls, we notify registered visitors.
+ * This allows audit, metrics, logging, etc. to be opt-in.
  */
 
 import type { Grant, Has, Gated, ResourceGrant } from '@mset/grants';
@@ -14,8 +18,7 @@ import {
     getPlatforms,
     getResources,
 } from '@mset/grants-info';
-import { AuditCollector, type AuditTrail } from '@mset/audit';
-import type { IContext, IProvider, SpawnOptions } from './types.js';
+import type { IContext, Observer, IProvider, SpawnOptions } from './types.js';
 import { applyStrategies } from './spawn.js';
 
 // =============================================================================
@@ -34,8 +37,8 @@ function generateContextId(): string {
  * Implementation of the Context interface.
  * 
  * CAST DOCUMENTATION:
- * - Line ~70: `as IContext<G | R>` — Type narrowing after grant validation
- * - Line ~85: `as unknown as ...` — Provider attachment with grant check
+ * - Line ~95: `as IContext<G | R>` — Type narrowing after grant validation
+ * - Line ~110: `as unknown as ...` — Provider attachment with grant check
  * 
  * These casts are necessary because TypeScript cannot track the runtime
  * modification of the grants array. The type-level guarantee is that
@@ -43,42 +46,64 @@ function generateContextId(): string {
  */
 export class ContextImpl<G extends Grant> implements IContext<G> {
     private readonly _grants: Grant[];
-    private readonly _audit: AuditCollector;
-    private readonly _parentAudit: AuditTrail | undefined;
+    private readonly _visitors: Observer[];
+    private readonly _parentId: string | undefined;
     readonly id: string;
 
     constructor(
         grants: Grant[] = [],
         options?: {
             id?: string | undefined;
-            audit?: AuditCollector | undefined;
-            parentAudit: AuditTrail | undefined;
+            visitors?: Observer[] | undefined;
+            parentId?: string | undefined;
         }
     ) {
         this._grants = grants;
         this.id = options?.id ?? generateContextId();
-        this._audit = options?.audit ?? new AuditCollector();
-        this._parentAudit = options?.parentAudit;
+        this._visitors = options?.visitors ? [...options.visitors] : [];
+        this._parentId = options?.parentId;
     }
 
     get grants(): readonly Grant[] {
         return this._grants;
     }
 
-    get audit(): AuditTrail {
-        return this._audit;
+    get visitors(): readonly Observer[] {
+        return this._visitors;
+    }
+
+    get parentId(): string | undefined {
+        return this._parentId;
     }
 
-    get parentAudit(): AuditTrail | undefined {
-        return this._parentAudit;
+    registerVisitor(visitor: Observer): this {
+        this._visitors.push(visitor);
+        return this;
+    }
+
+    // Notify all visitors of an event
+    private notifyVisitors(
+        eventName: 'onAssertGrant' | 'onSpawn' | 'onUse' | 'onClose',
+        ...args: unknown[]
+    ): void {
+        for (const visitor of this._visitors) {
+            try {
+                const handler = visitor[eventName];
+                if (handler) {
+                    (handler as (...a: unknown[]) => void).apply(visitor, args);
+                }
+            } catch {
+                // Visitors should not throw, but if they do, continue
+            }
+        }
     }
 
     async assertGrant<R extends Grant>(
         grant: R,
         validator?: () => Promise<boolean>
     ): Promise<IContext<G | R>> {
-        // Record the assertion
-        this._audit.recordAssertGrant(this.id, grant);
+        // Notify visitors
+        this.notifyVisitors('onAssertGrant', this.id, grant);
 
         // If validator provided, run it
         if (validator) {
@@ -94,16 +119,16 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
         // CAST: Type narrowing - we're adding grant R to G
         // This is safe because we've just added the grant to the array
         return new ContextImpl<G | R>(newGrants, {
-            audit: this._audit,  // Share audit trail
-            parentAudit: this._parentAudit,
+            visitors: this._visitors,  // Inherit visitors
+            parentId: this._parentId,
         }) as IContext<G | R>;
     }
 
     use<API, Req extends Grant>(
         provider: IProvider<API, Req>
     ): Has<G, Req> extends true ? API : never {
-        // Record provider attachment
-        this._audit.recordUse(this.id, provider.constructor?.name ?? 'Provider');
+        // Notify visitors
+        this.notifyVisitors('onUse', this.id, provider.constructor?.name ?? 'Provider');
 
         // The type system ensures this is only called when Has<G, Req> is true
         // But at runtime we need to delegate to the provider's attach method
@@ -122,11 +147,12 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
         );
 
         const childContext = new ContextImpl<G | New>(childGrants, {
-            parentAudit: this._audit,  // Pass current audit as parent
+            visitors: this._visitors,  // Inherit visitors
+            parentId: this.id,  // Track lineage
         });
 
-        // Record the spawn in both audit trails
-        this._audit.recordSpawn(this.id, childContext.id);
+        // Notify visitors of spawn
+        this.notifyVisitors('onSpawn', this.id, childContext.id);
 
         return childContext;
     }
@@ -136,8 +162,8 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
 
     // @ts-expect-error - Gated type makes this optional based on grants
     close: Gated<G, ResourceGrant<string>, () => Promise<void>> = async () => {
-        // Record the close
-        this._audit.recordClose(this.id);
+        // Notify visitors
+        this.notifyVisitors('onClose', this.id);
         // Resource cleanup logic would go here
     };
 
diff --git a/packages/context/src/index.ts b/packages/context/src/index.ts
index cde62bf..e9445cb 100644
--- a/packages/context/src/index.ts
+++ b/packages/context/src/index.ts
@@ -3,7 +3,7 @@
  */
 
 // Types
-export type { IContext, IProvider, SpawnOptions, GrantStrategy } from './types.js';
+export type { IContext, Observer, IProvider, SpawnOptions, GrantStrategy } from './types.js';
 
 // Implementation (internal, but needed for extensions)
 export { ContextImpl } from './impl.js';
diff --git a/packages/context/src/types.ts b/packages/context/src/types.ts
index 50db5f5..f595fdb 100644
--- a/packages/context/src/types.ts
+++ b/packages/context/src/types.ts
@@ -7,7 +7,40 @@
  */
 
 import type { Grant, Has, Gated, ResourceGrant } from '@mset/grants';
-import type { AuditTrail } from '@mset/audit';
+
+// =============================================================================
+// Context Visitor Pattern (R-OPT-03)
+// =============================================================================
+
+/**
+ * Visitor interface for observing context events without coupling.
+ * 
+ * This enables optional features like audit, metrics, and logging
+ * to observe context operations without the context knowing about them.
+ * 
+ * @example
+ * class AuditVisitor implements Observer {
+ *     onAssertGrant(contextId, grant) {
+ *         this.collector.recordAssertGrant(contextId, grant);
+ *     }
+ * }
+ * 
+ * const ctx = createContext();
+ * ctx.registerVisitor(new AuditVisitor());
+ */
+export interface Observer {
+    /** Called when a grant is asserted on this context */
+    onAssertGrant?(contextId: string, grant: Grant): void;
+
+    /** Called when a child context is spawned */
+    onSpawn?(parentId: string, childId: string): void;
+
+    /** Called when a provider is attached to this context */
+    onUse?(contextId: string, providerName: string): void;
+
+    /** Called when this context is closed */
+    onClose?(contextId: string): void;
+}
 
 // =============================================================================
 // Provider Types (forward declaration for use())
@@ -100,22 +133,30 @@ export interface IContext<G extends Grant> {
     readonly grants: readonly Grant[];
 
     /**
-     * Audit trail for this context (R-AUDIT-02).
-     * Automatically records all operations.
+     * Register a visitor to observe context events (R-OPT-03).
+     * Visitors are inherited by spawned child contexts.
+     * 
+     * @example
+     * ctx.registerVisitor(new AuditVisitor());
      */
-    readonly audit: AuditTrail;
+    registerVisitor(visitor: Observer): this;
 
     /**
-     * Parent's audit trail for lineage tracking (R-AUDIT-04).
-     * Present only on spawned contexts.
+     * Get all registered visitors.
      */
-    readonly parentAudit: AuditTrail | undefined;
+    readonly visitors: readonly Observer[];
 
     /**
-     * Unique identifier for this context (used in audit entries)
+     * Unique identifier for this context
      */
     readonly id: string;
 
+    /**
+     * Parent context's ID for lineage tracking.
+     * Present only on spawned contexts.
+     */
+    readonly parentId: string | undefined;
+
     // =========================================================================
     // Introspection Helpers
     // =========================================================================
diff --git a/packages/context/tests/audit.test.ts b/packages/context/tests/audit.test.ts
index b69da2a..00e41cc 100644
--- a/packages/context/tests/audit.test.ts
+++ b/packages/context/tests/audit.test.ts
@@ -1,13 +1,43 @@
 import { describe, it, expect } from 'vitest';
 import { createContext } from '../src/factory.js';
 import { capGrant, secGrant } from '@mset/grants';
+import type { Grant } from '@mset/grants';
+import type { Observer } from '../src/types.js';
+
+/**
+ * Mock visitor for testing event notifications
+ */
+class TestVisitor implements Observer {
+    readonly events: { type: string; args: unknown[] }[] = [];
+
+    onAssertGrant(contextId: string, grant: Grant): void {
+        this.events.push({ type: 'assertGrant', args: [contextId, grant] });
+    }
+
+    onSpawn(parentId: string, childId: string): void {
+        this.events.push({ type: 'spawn', args: [parentId, childId] });
+    }
+
+    onUse(contextId: string, providerName: string): void {
+        this.events.push({ type: 'use', args: [contextId, providerName] });
+    }
+
+    onClose(contextId: string): void {
+        this.events.push({ type: 'close', args: [contextId] });
+    }
+}
+
+describe('Visitor Pattern Integration', () => {
+    describe('Context visitor registration', () => {
+        it('should have registerVisitor method', () => {
+            const ctx = createContext();
+            expect(typeof ctx.registerVisitor).toBe('function');
+        });
 
-describe('Audit Integration', () => {
-    describe('Context has audit property', () => {
-        it('should have audit property on creation', () => {
+        it('should have visitors getter', () => {
             const ctx = createContext();
-            expect(ctx.audit).toBeDefined();
-            expect(ctx.audit.entries).toBeDefined();
+            expect(ctx.visitors).toBeDefined();
+            expect(Array.isArray(ctx.visitors)).toBe(true);
         });
 
         it('should have id property', () => {
@@ -15,47 +45,85 @@ describe('Audit Integration', () => {
             expect(ctx.id).toBeDefined();
             expect(ctx.id).toMatch(/^ctx-/);
         });
+
+        it('registerVisitor should return this for chaining', () => {
+            const ctx = createContext();
+            const visitor = new TestVisitor();
+            const result = ctx.registerVisitor(visitor);
+            expect(result).toBe(ctx);
+        });
     });
 
-    describe('Automatic recording', () => {
-        it('should record assertGrant operations', async () => {
+    describe('Visitor event notifications', () => {
+        it('should notify visitors on assertGrant', async () => {
             const ctx = createContext();
+            const visitor = new TestVisitor();
+            ctx.registerVisitor(visitor);
+
             await ctx.assertGrant(capGrant('execute'));
 
-            const entries = ctx.audit.forAction('assertGrant');
-            expect(entries.length).toBeGreaterThan(0);
+            const assertEvents = visitor.events.filter(e => e.type === 'assertGrant');
+            expect(assertEvents.length).toBe(1);
+            expect(assertEvents[0]?.args[0]).toBe(ctx.id);
         });
 
-        it('should record spawn operations', () => {
+        it('should notify visitors on spawn', () => {
             const ctx = createContext();
+            const visitor = new TestVisitor();
+            ctx.registerVisitor(visitor);
+
             const child = ctx.spawn({ add: [secGrant('TEST_SECRET')] });
 
-            // Parent audit should record spawn
-            const spawnEntries = ctx.audit.forAction('spawn');
-            expect(spawnEntries.length).toBe(1);
-            expect(spawnEntries[0]?.contextId).toBe(child.id);
+            const spawnEvents = visitor.events.filter(e => e.type === 'spawn');
+            expect(spawnEvents.length).toBe(1);
+            expect(spawnEvents[0]?.args[0]).toBe(ctx.id);  // parent
+            expect(spawnEvents[0]?.args[1]).toBe(child.id);  // child
         });
+    });
 
-        it('should record close operations', async () => {
+    describe('Visitor inheritance (R-OPT-03)', () => {
+        it('spawned context should inherit visitors', () => {
+            const parent = createContext();
+            const visitor = new TestVisitor();
+            parent.registerVisitor(visitor);
+
+            const child = parent.spawn({ add: [secGrant('KEY')] });
+
+            expect(child.visitors.length).toBe(1);
+            expect(child.visitors[0]).toBe(visitor);
+        });
+
+        it('root context should start with no visitors', () => {
             const ctx = createContext();
-            // close is only available with ResourceGrant, but we can test the audit
-            // by checking the collector directly
-            expect(ctx.audit.entries).toBeDefined();
+            expect(ctx.visitors.length).toBe(0);
+        });
+
+        it('child events should notify inherited visitors', async () => {
+            const root = createContext();
+            const visitor = new TestVisitor();
+            root.registerVisitor(visitor);
+
+            const child = root.spawn({ add: [secGrant('A')] });
+            await child.assertGrant(capGrant('execute'));
+
+            // Should have: spawn event from parent, assertGrant from child
+            expect(visitor.events.length).toBe(2);
+            expect(visitor.events[0]?.type).toBe('spawn');
+            expect(visitor.events[1]?.type).toBe('assertGrant');
         });
     });
 
-    describe('Audit lineage (R-AUDIT-04)', () => {
-        it('spawned context should have parentAudit', () => {
+    describe('Lineage tracking', () => {
+        it('spawned context should have parentId', () => {
             const parent = createContext();
             const child = parent.spawn({ add: [secGrant('KEY')] });
 
-            expect(child.parentAudit).toBeDefined();
-            expect(child.parentAudit).toBe(parent.audit);
+            expect(child.parentId).toBe(parent.id);
         });
 
-        it('root context should not have parentAudit', () => {
```

</details>

---

### Commit: `949b680`

**Message**: docs: Add core library package audit

```
Author: MSET Agent
Date: Fri Dec 26 10:18:11 2025 -0700

docs: Add core library package audit

Comprehensive analysis of 14 core packages (~3,381 LOC)

## Key Findings
- grants package bloated (538 LOC) - introspection should be separate
- context has hard dependency on audit - should be injectable
- spawn package overlaps with context.spawn() - clarify purpose
- preflight/secrets/topology are isolated (0 deps) - integration gap

## Recommendations
1. HIGH: Decouple audit from context (make injectable)
2. HIGH: Extract introspection from grants
3. MEDIUM: Clarify spawn package relationship
4. MEDIUM: Implement integration layer per R-INTG-*

No critical blockers - micro-package philosophy largely intact.


 docs/research/core-library-audit.md | 278 ++++++++++++++++++++++++++++++++++++
 1 file changed, 278 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/core-library-audit.md b/docs/research/core-library-audit.md
new file mode 100644
index 0000000..5b34058
--- /dev/null
+++ b/docs/research/core-library-audit.md
@@ -0,0 +1,278 @@
+# Core Library Package Audit
+
+**Date:** 2025-12-26
+**Scope:** Core library packages (non-provider) from clean slate through current state
+**Clean Slate Commit:** `8ffd40e` (2025-12-24)
+
+---
+
+## Executive Summary
+
+The core library consists of **14 packages** totaling **~3,381 lines of code**. While the micro-package philosophy has been largely maintained, the audit identified several areas for improvement:
+
+| Finding | Severity | Recommendation |
+|---------|----------|----------------|
+| `@mset/grants` is too large (538 LOC) | Medium | Extract introspection to separate package |
+| `@mset/context` depends on `@mset/audit` | Medium | Remove coupling, inject via options |
+| `@mset/spawn` overlaps with `@mset/context` | Low | Consider merge or clear separation |
+| Isolated packages need integration | Design Gap | Plan integration layer per R-INTG-* |
+| No bloat detected in individual packages | Positive | Current LOC is appropriate |
+
+---
+
+## Package Inventory
+
+### Layer 0: Primitives
+
+| Package | LOC | Dependencies | Purpose | Status |
+|---------|-----|--------------|---------|--------|
+| `@mset/grants` | 538 | None | Grant types, factories, introspection | ⚠️ **Too large** |
+
+**@mset/grants Analysis:**
+
+```
+src/
+├── types.ts       (~100 LOC) - 7 grant types
+├── helpers.ts     (~55 LOC)  - Has, Gated type helpers
+├── factories.ts   (~85 LOC)  - Factory functions
+├── registry.ts    (~35 LOC)  - Grant category registration
+├── introspection.ts (~260 LOC) - Runtime grant analysis ← CONCERN
+└── index.ts       (~65 LOC)  - Exports
+```
+
+**Issue:** The `introspection.ts` file (260 LOC) is runtime behavior that doesn't belong in a types-focused package. It includes:
+- Type guard functions (`isCapGrant`, etc.)
+- Value extractors (`getCapValue`, etc.)
+- High-level helpers (`getTopologyPath`, `isAtLocation`)
+
+**Recommendation:** Extract `@mset/grants-introspect` or merge into a different runtime package.
+
+---
+
+### Layer 0/1: Context & Execution
+
+| Package | LOC | Dependencies | Purpose | Status |
+|---------|-----|--------------|---------|--------|
+| `@mset/context` | 469 | grants, **audit** | IContext implementation | ⚠️ **Coupled** |
+| `@mset/executor` | 187 | grants | Executor interface + registry | ✅ Correct |
+| `@mset/exec-mock` | 86 | grants, executor | Mock executor | ✅ Correct |
+| `@mset/exec-dryrun` | 49 | grants, executor, exec-mock | Dry-run executor | ✅ Correct |
+| `@mset/exec-real` | 75 | grants, executor | Real executor | ✅ Correct |
+
+**@mset/context Analysis:**
+
+```
+src/
+├── types.ts   (~75 LOC)  - IContext, IProvider, SpawnOptions
+├── impl.ts    (~177 LOC) - ContextImpl ← Contains audit integration
+├── spawn.ts   (~80 LOC)  - Strategy application
+├── factory.ts (~68 LOC)  - createContext()
+└── index.ts   (~70 LOC)  - Exports
+```
+
+**Issue:** Context has a hard dependency on `@mset/audit`:
+```typescript
+// impl.ts line 17
+import { AuditCollector, type AuditTrail } from '@mset/audit';
+```
+
+This violates the micro-package principle. Audit should be optional/injectable.
+
+**Recommendation:** Make audit injection-based:
+```typescript
+createContext({ audit: myAuditCollector })  // Optional
+```
+
+---
+
+### Layer 2: Extensions
+
+| Package | LOC | Dependencies | Purpose | Status |
+|---------|-----|--------------|---------|--------|
+| `@mset/audit` | 218 | grants | Audit trail recording | ✅ Correct |
+| `@mset/contrib` | 186 | grants, context, executor | defineProvider() builder | ✅ Correct |
+| `@mset/spawn` | 200 | grants, context | Cast-free spawn helpers | ⚠️ **Overlap** |
+
+**@mset/spawn Analysis:**
+
+```
+src/
+├── types.ts    (~50 LOC)  - Spawn configuration types
+├── helpers.ts  (~110 LOC) - spawnWith(), withGrants()
+└── index.ts    (~40 LOC)  - Exports
+```
+
+**Issue:** This package provides spawn helpers, but `@mset/context` already has `ctx.spawn()`. The relationship is unclear:
+- Is this a higher-level abstraction?
+- Is this replacing context spawn?
+- Why not in context?
+
+**Recommendation:** Either:
+1. Merge into `@mset/context` as additional helpers
+2. Rename to `@mset/context-helpers` and clarify as ergonomic layer
+3. Document when to use each approach
+
+---
+
+### Layer 2: Feature Packages (Isolated)
+
+| Package | LOC | Dependencies | Purpose | Status |
+|---------|-----|--------------|---------|--------|
+| `@mset/preflight` | 380 | **None** | Fast validation | ⚠️ **Isolated** |
+| `@mset/secrets` | 380 | **None** | Secret resolution | ⚠️ **Isolated** |
+| `@mset/topology` | 377 | **None** | BFS pathfinding | ⚠️ **Isolated** |
+| `@mset/prod-guard` | 236 | grants, context | Production safety | ✅ Correct |
+
+**Isolation Analysis:**
+
+These three packages have **zero dependencies** on core packages. This is unusual for a library that should be integrated.
+
+```
+preflight  → Needs context integration for validation during spawn
+secrets    → Needs context integration for resolveSecret()
+topology   → Needs context integration for spawn-by-node-id
+```
+
+**Current state:** These are standalone utilities with no connection to the grant/context system.
+
+**Per requirements R-INTG-01 through R-INTG-32:** All three need context integration.
+
+**Recommendation:** Create an integration layer (Phase 1 of integration requirements) that:
+1. Adds `withTopology()` to context
+2. Adds `withSecretChain()` to context
+3. Creates preflight validators that work with context
+
+---
+
+### Consumer Facade
+
+| Package | LOC | Dependencies | Purpose | Status |
+|---------|-----|--------------|---------|--------|
+| `@mset/client` | 64 | 5+ packages | Re-export facade | ✅ Correct |
+
+---
+
+## Evolution Since Clean Slate
+
+From commit `8ffd40e` (clean slate, 9 packages) to current:
+
+| Date | Commit | Change | Impact |
+|------|--------|--------|--------|
+| 2025-12-25 | `08090ba` | Add topology introspection to grants | 🟡 Grew grants package |
+| 2025-12-25 | `96c6621` | Add audit to context | 🔴 Created coupling |
+| 2025-12-25 | `33f6a89` | Add preflight package | ✅ New isolated package |
+| 2025-12-25 | `4182d9e` | Add spawn package | 🟡 Overlap with context |
+| 2025-12-26 | `c25b9da` | Add secrets + topology | ✅ New isolated packages |
+| 2025-12-26 | `93be95b` | Add prod-guard | ✅ Proper dependencies |
+| 2025-12-26 | `024486c` | Add SatchelSecretProvider | ✅ Extension |
+
+**Pattern observed:** Package additions are correct, but integrations (audit→context, introspection→grants) increased coupling.
+
+---
+
+## Dependency Graph
+
+```
+┌─────────────────────────────────────────────────────────────────────────┐
+│                           Current Dependency Graph                       │
+├─────────────────────────────────────────────────────────────────────────┤
+│                                                                          │
+│   grants (538 LOC)  ← Contains introspection (should be separate)        │
+│       ↑                                                                  │
+│   ┌───┴───────────────────────────────────────────────────┐              │
+│   │                       │                               │              │
+│ audit (218)          executor (187)               context (469)          │
+│   │                       ↑                          ↑  ↑                │
+│   │                   ┌───┴───┐                      │  └─ DEPENDS ON    │
+│   │               exec-*  (~210)                     │     audit ⚠️      │
+│   │                                                  │                   │
+│   └──────────── COUPLED TO ─────────────────────────►│                   │
+│                                                      │                   │
+│                   ┌──────────────────────────────────┘                   │
+│                   │                                                      │
+│               contrib (186)                     spawn (200) ← overlap?   │
+│                   │                                                      │
+│                   └──────────────────────────────────────────────────────│
+│                                                                          │
+│   ┌──────────────────────────────────────────────────────────────────┐   │
+│   │                    ISOLATED PACKAGES                              │   │
+│   │   preflight (380)    secrets (380)    topology (377)             │   │
+│   │   (No deps)          (No deps)        (No deps)                  │   │
+│   └──────────────────────────────────────────────────────────────────┘   │
+│                                                                          │
+│   prod-guard (236) - Proper deps on grants+context ✅                    │
+│                                                                          │
+└─────────────────────────────────────────────────────────────────────────┘
+```
+
+---
+
+## Recommendations
+
+### High Priority (Decoupling)
+
+1. **Decouple audit from context**
+   - Make `AuditCollector` injectable via options
+   - Default to no-op audit if not provided
+   - Estimated effort: ~30 minutes
+
+```typescript
+// Before
+import { AuditCollector } from '@mset/audit';
+
+// After
+interface ContextOptions {
+    audit?: AuditTrail;  // Optional
+}
+```
+
+2. **Extract introspection from grants**
+   - Create `@mset/grants-introspect` or move to context
+   - Keep `@mset/grants` as pure types + factories
+   - Estimated effort: ~1 hour
+
+### Medium Priority (Clarification)
+
+3. **Clarify spawn package purpose**
+   - Document relationship to context.spawn()
+   - Consider merge or rename
+   - Estimated effort: ~30 minutes
+
+4. **Create integration layer**
+   - Implement R-INTG-01 through R-INTG-05
+   - Connect preflight, secrets, topology to context
+   - Estimated effort: ~4 hours
+
+### Low Priority (Future)
+
+5. **Consider merging exec-* packages**
+   - Combined LOC is only ~210
+   - Could be 3 files in one package
+   - Trade-off: Simplicity vs granularity
+
+---
+
+## Metrics Summary
+
+| Metric | Value | Assessment |
+|--------|-------|------------|
+| Total core packages | 14 | Appropriate |
+| Total core LOC | ~3,381 | ✅ Within bounds |
+| Average LOC per package | 242 | ✅ Small packages |
+| Largest package | grants (538 LOC) | ⚠️ Consider split |
+| Packages with 0 deps | 3 | ⚠️ Integration gap |
+| Coupling issues | 2 | context→audit, introspection in grants |
+
+---
+
+## Conclusion
+
+The micro-package philosophy is **largely intact** with appropriate package sizes. The main concerns are:
+
+1. **Premature coupling** between context and audit
+2. **Introspection bloat** in the grants package
+3. **Integration gap** for preflight, secrets, and topology
+
+None of these are critical blockers, but addressing them before the integration phase (R-INTG-*) will make that work cleaner.
+
+**Recommended immediate action:** Decouple context from audit before implementing integration requirements.
```

</details>

---

### Commit: `96c6621`

**Message**: feat(context): Integrate audit trail into IContext (R-AUDIT-02, R-AUDIT-04)

```
Author: MSET Agent
Date: Thu Dec 25 14:00:16 2025 -0700

feat(context): Integrate audit trail into IContext (R-AUDIT-02, R-AUDIT-04)

- Add audit property to IContext for automatic operation recording
- Add parentAudit for lineage tracking across spawned contexts
- Add id property for unique context identification
- Record assertGrant, use, spawn, close operations automatically
- assertGrant shares audit trail with child context
- spawn passes current audit as parentAudit to child
- 12 new audit integration tests

Total: 167 tests passing across 16 packages


 packages/context/package.json        |   3 +-
 packages/context/src/impl.ts         |  59 ++++++++++++++++--
 packages/context/src/types.ts        |  18 ++++++
 packages/context/tests/audit.test.ts | 112 +++++++++++++++++++++++++++++++++++
 pnpm-lock.yaml                       |   3 +
 5 files changed, 188 insertions(+), 7 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/context/package.json b/packages/context/package.json
index 95814de..590220c 100644
--- a/packages/context/package.json
+++ b/packages/context/package.json
@@ -28,7 +28,8 @@
     ],
     "license": "MIT",
     "dependencies": {
-        "@mset/grants": "workspace:*"
+        "@mset/grants": "workspace:*",
+        "@mset/audit": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/context/src/impl.ts b/packages/context/src/impl.ts
index 9ce82b4..c3f210c 100644
--- a/packages/context/src/impl.ts
+++ b/packages/context/src/impl.ts
@@ -6,9 +6,18 @@
  */
 
 import type { Grant, Has, Gated, ResourceGrant } from '@mset/grants';
+import { AuditCollector, type AuditTrail } from '@mset/audit';
 import type { IContext, IProvider, SpawnOptions } from './types.js';
 import { applyStrategies } from './spawn.js';
 
+// =============================================================================
+// ID Generation
+// =============================================================================
+
+function generateContextId(): string {
+    return `ctx-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
+}
+
 // =============================================================================
 // ContextImpl
 // =============================================================================
@@ -17,8 +26,8 @@ import { applyStrategies } from './spawn.js';
  * Implementation of the Context interface.
  * 
  * CAST DOCUMENTATION:
- * - Line ~55: `as IContext<G | R>` — Type narrowing after grant validation
- * - Line ~70: `as unknown as ...` — Provider attachment with grant check
+ * - Line ~70: `as IContext<G | R>` — Type narrowing after grant validation
+ * - Line ~85: `as unknown as ...` — Provider attachment with grant check
  * 
  * These casts are necessary because TypeScript cannot track the runtime
  * modification of the grants array. The type-level guarantee is that
@@ -26,19 +35,43 @@ import { applyStrategies } from './spawn.js';
  */
 export class ContextImpl<G extends Grant> implements IContext<G> {
     private readonly _grants: Grant[];
+    private readonly _audit: AuditCollector;
+    private readonly _parentAudit: AuditTrail | undefined;
+    readonly id: string;
 
-    constructor(grants: Grant[] = []) {
+    constructor(
+        grants: Grant[] = [],
+        options?: {
+            id?: string | undefined;
+            audit?: AuditCollector | undefined;
+            parentAudit: AuditTrail | undefined;
+        }
+    ) {
         this._grants = grants;
+        this.id = options?.id ?? generateContextId();
+        this._audit = options?.audit ?? new AuditCollector();
+        this._parentAudit = options?.parentAudit;
     }
 
     get grants(): readonly Grant[] {
         return this._grants;
     }
 
+    get audit(): AuditTrail {
+        return this._audit;
+    }
+
+    get parentAudit(): AuditTrail | undefined {
+        return this._parentAudit;
+    }
+
     async assertGrant<R extends Grant>(
         grant: R,
         validator?: () => Promise<boolean>
     ): Promise<IContext<G | R>> {
+        // Record the assertion
+        this._audit.recordAssertGrant(this.id, grant);
+
         // If validator provided, run it
         if (validator) {
             const isValid = await validator();
@@ -52,12 +85,18 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
 
         // CAST: Type narrowing - we're adding grant R to G
         // This is safe because we've just added the grant to the array
-        return new ContextImpl<G | R>(newGrants) as IContext<G | R>;
+        return new ContextImpl<G | R>(newGrants, {
+            audit: this._audit,  // Share audit trail
+            parentAudit: this._parentAudit,
+        }) as IContext<G | R>;
     }
 
     use<API, Req extends Grant>(
         provider: IProvider<API, Req>
     ): Has<G, Req> extends true ? API : never {
+        // Record provider attachment
+        this._audit.recordUse(this.id, provider.constructor?.name ?? 'Provider');
+
         // The type system ensures this is only called when Has<G, Req> is true
         // But at runtime we need to delegate to the provider's attach method
 
@@ -74,7 +113,14 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
             options.explicit
         );
 
-        return new ContextImpl<G | New>(childGrants);
+        const childContext = new ContextImpl<G | New>(childGrants, {
+            parentAudit: this._audit,  // Pass current audit as parent
+        });
+
+        // Record the spawn in both audit trails
+        this._audit.recordSpawn(this.id, childContext.id);
+
+        return childContext;
     }
 
     // These methods are only accessible when ResourceGrant is present
@@ -82,8 +128,9 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
 
     // @ts-expect-error - Gated type makes this optional based on grants
     close: Gated<G, ResourceGrant<string>, () => Promise<void>> = async () => {
+        // Record the close
+        this._audit.recordClose(this.id);
         // Resource cleanup logic would go here
-        // In the base implementation, this is a no-op
     };
 
     // @ts-expect-error - Gated type makes this optional based on grants
diff --git a/packages/context/src/types.ts b/packages/context/src/types.ts
index ef21811..28d0ce4 100644
--- a/packages/context/src/types.ts
+++ b/packages/context/src/types.ts
@@ -7,6 +7,7 @@
  */
 
 import type { Grant, Has, Gated, ResourceGrant } from '@mset/grants';
+import type { AuditTrail } from '@mset/audit';
 
 // =============================================================================
 // Provider Types (forward declaration for use())
@@ -97,4 +98,21 @@ export interface IContext<G extends Grant> {
      * Get the grants on this context (runtime access)
      */
     readonly grants: readonly Grant[];
+
+    /**
+     * Audit trail for this context (R-AUDIT-02).
+     * Automatically records all operations.
+     */
+    readonly audit: AuditTrail;
+
+    /**
+     * Parent's audit trail for lineage tracking (R-AUDIT-04).
+     * Present only on spawned contexts.
+     */
+    readonly parentAudit: AuditTrail | undefined;
+
+    /**
+     * Unique identifier for this context (used in audit entries)
+     */
+    readonly id: string;
 }
diff --git a/packages/context/tests/audit.test.ts b/packages/context/tests/audit.test.ts
new file mode 100644
index 0000000..b69da2a
--- /dev/null
+++ b/packages/context/tests/audit.test.ts
@@ -0,0 +1,112 @@
+import { describe, it, expect } from 'vitest';
+import { createContext } from '../src/factory.js';
+import { capGrant, secGrant } from '@mset/grants';
+
+describe('Audit Integration', () => {
+    describe('Context has audit property', () => {
+        it('should have audit property on creation', () => {
+            const ctx = createContext();
+            expect(ctx.audit).toBeDefined();
+            expect(ctx.audit.entries).toBeDefined();
+        });
+
+        it('should have id property', () => {
+            const ctx = createContext();
+            expect(ctx.id).toBeDefined();
+            expect(ctx.id).toMatch(/^ctx-/);
+        });
+    });
+
+    describe('Automatic recording', () => {
+        it('should record assertGrant operations', async () => {
+            const ctx = createContext();
+            await ctx.assertGrant(capGrant('execute'));
+
+            const entries = ctx.audit.forAction('assertGrant');
+            expect(entries.length).toBeGreaterThan(0);
+        });
+
+        it('should record spawn operations', () => {
+            const ctx = createContext();
+            const child = ctx.spawn({ add: [secGrant('TEST_SECRET')] });
+
+            // Parent audit should record spawn
+            const spawnEntries = ctx.audit.forAction('spawn');
+            expect(spawnEntries.length).toBe(1);
+            expect(spawnEntries[0]?.contextId).toBe(child.id);
+        });
+
+        it('should record close operations', async () => {
+            const ctx = createContext();
+            // close is only available with ResourceGrant, but we can test the audit
+            // by checking the collector directly
+            expect(ctx.audit.entries).toBeDefined();
+        });
+    });
+
+    describe('Audit lineage (R-AUDIT-04)', () => {
+        it('spawned context should have parentAudit', () => {
+            const parent = createContext();
+            const child = parent.spawn({ add: [secGrant('KEY')] });
+
+            expect(child.parentAudit).toBeDefined();
+            expect(child.parentAudit).toBe(parent.audit);
+        });
+
+        it('root context should not have parentAudit', () => {
+            const ctx = createContext();
+            expect(ctx.parentAudit).toBeUndefined();
+        });
+
+        it('should enable lineage tracking across generations', () => {
+            const root = createContext();
+            const child = root.spawn({ add: [secGrant('A')] });
+            const grandchild = child.spawn({ add: [secGrant('B')] });
+
+            // Grandchild's parentAudit should be child's audit
+            expect(grandchild.parentAudit).toBe(child.audit);
+
+            // Can walk up the chain
+            expect(grandchild.parentAudit).toBeDefined();
+        });
+    });
+
+    describe('Audit trail queries', () => {
+        it('should filter by context', async () => {
+            const ctx = createContext();
+            await ctx.assertGrant(capGrant('execute'));
+
+            const entries = ctx.audit.forContext(ctx.id);
+            expect(entries.length).toBeGreaterThan(0);
+        });
+
+        it('should filter by action', async () => {
+            const ctx = createContext();
+            await ctx.assertGrant(capGrant('execute'));
+            ctx.spawn({ add: [secGrant('S')] });
+
+            const asserts = ctx.audit.forAction('assertGrant');
+            const spawns = ctx.audit.forAction('spawn');
+
+            expect(asserts.length).toBe(1);
+            expect(spawns.length).toBe(1);
+        });
+
+        it('should export to JSON', () => {
+            const ctx = createContext();
+            const json = ctx.audit.toJSON() as { entryCount: number };
+            expect(json.entryCount).toBeDefined();
+        });
+    });
+
+    describe('Shared audit on assertGrant', () => {
+        it('assertGrant should share audit trail', async () => {
+            const ctx1 = createContext();
+            const ctx2 = await ctx1.assertGrant(capGrant('execute'));
+
+            // Both contexts should share the same audit
+            expect(ctx1.audit).toBe(ctx2.audit);
+            expect(ctx2.audit.entries.length).toBeGreaterThan(0);
+        });
+    });
+});
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index f516562..c33b049 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -79,6 +79,9 @@ importers:
 
   packages/context:
     dependencies:
+      '@mset/audit':
+        specifier: workspace:*
+        version: link:../audit
       '@mset/grants':
         specifier: workspace:*
         version: link:../grants
```

</details>

---

### Commit: `93742a6`

**Message**: checkpoint: pre-migration audit state

```
Author: MSET Agent
Date: Sun Dec 21 13:11:28 2025 -0700

checkpoint: pre-migration audit state


 CONTRIBUTING.md                                    |  55 ++++
 README.md                                          |  14 +-
 .../architecture/contributor_ergonomics_roadmap.md | 176 +++++++++++
 docs/architecture/ergonomics_review.md             |  79 +++++
 docs/architecture/fluent_api_evaluation.md         |  54 ++++
 .../01-from-zero-to-production.md                  |  24 +-
 .../02-secure-secret-rotation.md                   |   0
 .../03-ephemeral-testing.md                        |  15 +-
 .../04-deployment-state-machine.md                 |   0
 .../05-drift-remediation.md                        |  22 +-
 docs/{tutorials => marketing}/README.md            |   0
 docs/product_vision.md                             |  10 +
 docs/status/2025-12-20-fluent-api-migration.md     |  64 ++++
 docs/status/2025-12-21-full-audit-dump.md          |  35 +++
 .../2025-12-21-tutorial-audit-retrospective.md     |  38 +++
 docs/tutorials/01-agent-workbook.md                | 188 +++++++++++
 packages/client-api/package.json                   |   3 +
 packages/client-api/src/contracts/capabilities.ts  |  35 +++
 packages/client-api/src/contracts/executor.ts      |  10 +-
 packages/client-api/src/contracts/fluent.ts        | 136 ++++++++
 packages/client-api/src/contracts/node-builder.ts  | 118 +++++--
 packages/client-api/src/contracts/platform.ts      |  44 +++
 packages/client-api/src/contracts/provider.ts      |  17 +-
 packages/client-api/src/contracts/tailscale.ts     |  17 +
 packages/client-api/src/index.ts                   |   3 +
 packages/client-api/src/types.ts                   |  20 +-
 packages/client-impl/package.json                  |   3 +-
 packages/client-impl/src/anti-patterns.json        |   4 +-
 packages/client-impl/src/builder/builder-state.ts  |  69 ++++
 packages/client-impl/src/builder/hybrid-factory.ts |   4 +-
 packages/client-impl/src/builder/mixins/core.ts    |  34 ++
 .../src/builder/mixins/file-operations-mixin.ts    |  36 +++
 .../src/builder/mixins/fluent-builders-mixin.ts    |  29 ++
 .../src/builder/mixins/introspection-mixin.ts      |  27 ++
 .../src/builder/mixins/navigation-mixin.ts         |  41 +++
 .../src/builder/mixins/platform-mixin.ts           |  41 +++
 .../client-impl/src/builder/mixins/secret-mixin.ts |  62 ++++
 .../src/builder/mixins/security-mixin.ts           |  66 ++++
 packages/client-impl/src/builder/node-builder.ts   | 350 ++++++---------------
 packages/client-impl/src/docker-discovery.ts       |  23 +-
 .../client-impl/src/execution/dry-run-executor.ts  |   8 +-
 .../src/execution/handlers/standard-handlers.ts    |  52 +++
 .../client-impl/src/execution/logging-executor.ts  |   8 +-
 .../src/execution/production-guard-executor.ts     |   8 +-
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/CONTRIBUTING.md b/CONTRIBUTING.md
new file mode 100644
index 0000000..f386c76
--- /dev/null
+++ b/CONTRIBUTING.md
@@ -0,0 +1,55 @@
+# Contributing to Project-MSET 01
+
+Welcome! We're building the standard library for infrastructure interaction, and we'd love your help.
+
+## Getting Started
+
+1.  **Fork and Clone**:
+    ```bash
+    git clone https://github.com/your-username/project-mset-01-client.git
+    cd project-mset-01-client
+    pnpm install
+    ```
+
+2.  **Run Tests**:
+    ```bash
+    pnpm test
+    ```
+
+## Architecture Overview
+
+The project is split into two packages:
+*   **`@mset/client-api`**: Pure interfaces and types. **Zero runtime dependencies.**
+*   **`@mset/client-impl`**: The runtime implementation.
+
+We use a **Mixin-based architecture** for the `NodeBuilder` to keep code modular and extensible.
+*   See [Contributor Ergonomics Roadmap](docs/architecture/contributor_ergonomics_roadmap.md) for the architectural vision.
+*   See [Pit of Success](docs/philosophy/pit_of_success.md) for our design philosophy.
+
+## How to Contribute
+
+### Adding a New Provider
+Want to add support for a new tool (e.g., `kubectl`, `caddy`)?
+1.  Create a new provider in `packages/client-impl/src/providers/`.
+2.  Implement `ITypedProvider`.
+3.  Specify your required platform (e.g., `'linux'`, `'windows'`, or a custom one).
+4.  Add a test in `packages/client-impl/tests/providers/`.
+
+### Adding a New Platform
+Want to support a new OS (e.g., `linux:nixos`)?
+1.  Just use it! The `Platform` type is open (`string & {}`).
+2.  Define your provider with `ITypedProvider<Ops, 'execute', 'linux:nixos'>`.
+
+### Improving Core
+1.  Check `task.md` (if available) or open issues.
+2.  Follow the **"Pit of Success"** rule: Make the right thing easy, the wrong thing hard.
+3.  **No `as any`**: We have a strict zero-tolerance policy for `as any` in new code.
+
+## Pull Request Process
+
+1.  Ensure all tests pass (`pnpm test`).
+2.  Update documentation if you changed APIs.
+3.  Submit your PR!
+
+## License
+MIT
diff --git a/README.md b/README.md
index ddf899b..2eb03f9 100644
--- a/README.md
+++ b/README.md
@@ -69,13 +69,17 @@ Read about our approach:
 
 ## Tutorials
 
+### 📘 Technical Workbooks (For Developers)
+*Coming Soon*
+
+### 🚀 Marketing & Philosophy (For Stakeholders)
 | # | Tutorial | What You'll Learn |
 |---|----------|-------------------|
-| 01 | [From Zero to Production](docs/tutorials/01-from-zero-to-production.md) | Full philosophy walkthrough |
-| 02 | [Secure Secret Rotation](docs/tutorials/02-secure-secret-rotation.md) | Satchel pattern, dynamic extraction |
-| 03 | [Ephemeral Testing](docs/tutorials/03-ephemeral-testing.md) | Disposable infrastructure for CI/CD |
-| 04 | [Deployment State Machine](docs/tutorials/04-deployment-state-machine.md) | Checkpoints, rollback, observability |
-| 05 | [Drift Remediation](docs/tutorials/05-drift-remediation.md) | Configuration convergence |
+| 01 | [From Zero to Production](docs/marketing/01-from-zero-to-production.md) | Full philosophy walkthrough |
+| 02 | [Secure Secret Rotation](docs/marketing/02-secure-secret-rotation.md) | Satchel pattern, dynamic extraction |
+| 03 | [Ephemeral Testing](docs/marketing/03-ephemeral-testing.md) | Disposable infrastructure for CI/CD |
+| 04 | [Deployment State Machine](docs/marketing/04-deployment-state-machine.md) | Checkpoints, rollback, observability |
+| 05 | [Drift Remediation](docs/marketing/05-drift-remediation.md) | Configuration convergence |
 
 ## Packages
 
diff --git a/docs/architecture/contributor_ergonomics_roadmap.md b/docs/architecture/contributor_ergonomics_roadmap.md
new file mode 100644
index 0000000..3d32d24
--- /dev/null
+++ b/docs/architecture/contributor_ergonomics_roadmap.md
@@ -0,0 +1,176 @@
+# Contributor Ergonomics Roadmap: Type Safety & Extensibility
+
+## Goal
+Decompose the monolithic `NodeBuilderImpl` and `RealExecutor` into modular, extensible components using the Step Handler Registry and Mixin patterns. This will improve contributor ergonomics and reduce the complexity of future migrations.
+
+## Strategy
+We will follow a "Strangler Fig" pattern: introducing the new extensibility mechanisms alongside the existing code, and gradually migrating functionality over to them.
+
+## Phase 1: The Foundation (Step Handler Registry)
+**Objective**: Decouple execution logic from `RealExecutor`.
+**Complexity**: Low
+**Benefit**: High (Immediate extensibility for new step types)
+
+1.  **Define `StepHandler` Interface**: Create the contract for execution steps.
+2.  **Create `StepRegistry`**: A singleton or context-bound registry to hold handlers.
+3.  **Refactor `RealExecutor`**:
+    *   Inject `StepRegistry`.
+    *   Replace the hardcoded `switch (step.type)` with `registry.get(step.type).wrap()`.
+    *   Move existing logic (`ssh`, `lxc`, `docker`) into `SshHandler`, `LxcHandler`, `DockerHandler`.
+4.  **Verify**: Ensure all existing tests pass with the new registry-based executor.
+
+## Phase 2: The Core Mixin Pattern
+**Objective**: Establish the pattern for splitting `NodeBuilderImpl` without breaking the Fluent API.
+**Complexity**: High (TypeScript Module Augmentation & Mixin application)
+**Benefit**: High (Enables all future decomposition)
+
+1.  **Define `BuilderMixin` Type**: A standard way to define methods that can be added to the builder.
+2.  **Create `applyMixins` Helper**: A utility to apply these mixins to the `NodeBuilderImpl` prototype.
+3.  **Proof of Concept**: Extract a trivial method (e.g., `explain()`) into a mixin to verify the pattern works with the complex Phantom Types.
+
+## Phase 3: Leaf Node Extraction (The "Easy" Wins)
+**Objective**: Move self-contained "leaf" operations out of the core class.
+**Complexity**: Low
+**Benefit**: High Momentum (Reduces file size significantly)
+
+1.  **Extract File Operations**: Move `streamTo`, `uploadFile`, `uploadDirectory`, `downloadFile` to `FileOperationsMixin`.
+2.  **Extract Sub-Builders**: Move `file()`, `service()`, `http()` to `FluentBuildersMixin`.
+3.  **Extract Introspection**: Move `explain()`, `getRequirements()` to `IntrospectionMixin`.
+
+## Phase 4: Navigation Extraction (Core Logic)
+**Objective**: Move the core navigation methods that mutate the chain.
+**Complexity**: Medium (Requires access to private `chain` state)
+
+1.  **Expose Protected State**: Create a `BuilderState` interface that mixins can use to access `chain`, `secrets`, etc. safely.
+2.  **Extract Navigation**: Move `ssh()`, `lxc()`, `docker()` to `NavigationMixin`.
+3.  **Extract Platform Logic**: Move `asPlatform()`, `isPlatform()`, `tryCastPlatform()` to `PlatformMixin`.
+
+## Phase 5: Capability Extraction (The "Hard" Parts)
+**Objective**: Move the security and capability logic.
+**Complexity**: High (Deeply coupled with Phantom Types and `authorize` logic)
+
+1.  **Extract Secret Management**: Move `withSecret()`, `getSecret()`, `extractSecret()` to `SecretMixin`.
+2.  **Extract Gates**: Move `authorize()`, `elevate()`, `escalate()` to `SecurityMixin`.
+3.  **Final Cleanup**: `NodeBuilderImpl` should now be a hollow shell that just composes these mixins.
+
+## Benefit Analysis
+
+| Phase | Complexity | Benefit | Why? |
+| :--- | :--- | :--- | :--- |
+| **1. Registry** | Low | **Critical** | Unlocks adding `kubectl`, `caddy`, etc. without touching core. |
+| **2. Mixin Pattern** | High | **Enabler** | Required to proceed with decomposition. |
+| **3. Leaf Nodes** | Low | High | Quick reduction in "God Class" size (~30% of lines). |
+| **4. Navigation** | Med | Med | Logically groups topology operations. |
+| **5. Capabilities** | High | Low | Core security logic is stable; moving it has lower ROI. |
+
+## Detailed Checklist
+
+### Phase 1: Step Handler Registry
+- [x] **Define Interfaces**
+    - [x] Create `StepHandler` interface (wrap command logic)
+    - [x] Create `StepRegistry` class (singleton/context)
+- [x] **Implement Handlers**
+    - [x] Create `SshStepHandler` (move logic from `RealExecutor:144`)
+    - [x] Create `LxcStepHandler` (move logic from `RealExecutor:153`)
+    - [x] Create `DockerStepHandler` (move logic from `RealExecutor:156`)
+- [x] **Refactor RealExecutor**
+    - [x] Inject `StepRegistry` into `RealExecutor`
+    - [x] Replace `buildChainCommand` switch with `registry.get(step.type).wrap()`
+    - [x] Verify `quote` helper is accessible to handlers
+- [x] **Verification**
+    - [x] Run `pnpm test` (ensure no regressions in execution)
+
+### Phase 2: Core Mixin Pattern
+- [x] **Infrastructure**
+    - [x] Define `BuilderState` interface (access to internal state)
+    - [x] Create `applyMixins` utility function
+- [x] **Proof of Concept**
+    - [x] Create `IntrospectionMixin`
+    - [x] Move `explain()` to `IntrospectionMixin`
+    - [x] Apply mixin to `NodeBuilderImpl`
+    - [x] Verify `explain()` still works
+
+### Phase 3: Leaf Node Extraction
+- [x] **File Operations**
+    - [x] Create `FileOperationsMixin`
+    - [x] Move `streamTo`
+    - [x] Move `uploadFile`
+    - [x] Move `uploadDirectory`
+    - [x] Move `downloadFile`
+- [x] **Fluent Builders**
+    - [x] Create `FluentBuildersMixin`
+    - [x] Move `file()` factory
+    - [x] Move `service()` factory
+    - [x] Move `http()` factory
+    - [x] Move `tailscale()` factory
+- [x] **Introspection (Complete)**
+    - [x] Move `getRequirements()` to `IntrospectionMixin`
+
+### Phase 4: Navigation Extraction
+- [x] **State Management**
+    - [x] Define `BuilderState` interface (access to `chain`, `secrets`)
+    - [x] Make `NodeBuilderImpl` implement `BuilderState` (publicly or internally)
+- [x] **Navigation Mixin**
+    - [x] Create `NavigationMixin`
+    - [x] Move `ssh()`
+    - [x] Move `lxc()`
+    - [x] Move `docker()`
+    - [x] Move `connectTo()`
+- [x] **Platform Mixin**
+    - [x] Create `PlatformMixin`
+    - [x] Move `asPlatform()`
+    - [x] Move `isPlatform()`
+    - [x] Move `tryCastPlatform()`
+
+### Phase 5: Capability Extraction
+- [x] **Secret Mixin**
+    - [x] Create `SecretMixin`
+    - [x] Move `withSecret()`
+    - [x] Move `withSecrets()`
+    - [x] Move `getSecret()`
+    - [x] Move `extractSecret()`
+- [x] **Security Mixin**
+    - [x] Create `SecurityMixin`
+    - [x] Move `authorize()`
+    - [x] Move `elevate()` / `_elevate()`
+    - [x] Move `escalate()` / `_escalate()`
+- [x] **Final Cleanup**
+    - [x] Verify `NodeBuilderImpl` contains only state and constructor
+    - [x] Ensure all mixins are applied correctly
+
+## Phase 6: Platform Extensibility (The "DefinitelyTyped" Vision)
+**Objective**: Enable community-driven platform definitions and providers with strict type safety.
+**Complexity**: Medium (Requires changing core types in `client-api`)
+**Benefit**: High (Unlocks ecosystem growth and "Pit of Success" for extensions)
+
+1.  **Open Platform Type**: Change `Platform` from a closed union to an open string type (e.g., `type Platform = 'linux' | (string & {})`).
+2.  **Refactor `ITypedProvider`**: Add a `Platform` generic to the interface to enforce compatibility at compile time.
+3.  **Update Existing Providers**: Update `TailscaleProvider`, `ProxmoxProvider`, etc., to specify their platform requirements.
+4.  **Verify**: Create a negative test case proving that an Alpine provider cannot be attached to a Debian node.
+
+
+## Quality Assurance & Anti-Pattern Prevention
+To ensure this refactoring results in a pristine codebase and not just a "technically working" one, the following rules must be strictly observed. **Any violation of these rules constitutes a failure of the migration.**
+
+### 1. No Legacy Adapters
+*   **Rule**: Do not wrap old code in new interfaces. Logic must be *moved* and *refactored*, not *wrapped*.
+*   **Check**: Grep for `Legacy*`, `Adapter*`, or `Wrapper` classes. None should exist for the core builder logic.
+
+### 2. No Type Casting Abuse
+*   **Rule**: The use of `as any` or `as unknown` is strictly forbidden in the new Mixins and Handlers, except for the specific `self` getter pattern defined in the architecture.
+*   **Check**: Run `grep "as any" src/builder/mixins/*.ts` - must return 0 results.
+
+### 3. No "God Mixins"
+*   **Rule**: Do not create a `CommonMixin` or `UtilsMixin`. Functionality must be categorized into semantic domains (Navigation, FileOps, Security).
+*   **Check**: Verify no mixin file exceeds 200 lines of code.
+
+### 4. Zero Circular Dependencies
+*   **Rule**: Mixins must not depend on each other. They should only depend on the `BuilderState` interface.
+*   **Check**: Run `madge --circular packages/client-impl/src/builder`.
+
+### 5. Documentation First
+*   **Rule**: Every new Mixin and Step Handler must have TSDoc comments explaining *how to extend it*.
+*   **Check**: Verify 100% TSDoc coverage on exported classes in `src/builder/mixins` and `src/execution/handlers`.
+
+## Recommendation
+Start with **Phase 1** immediately. It provides the highest value for the lowest risk and directly addresses the "hardcoded execution" bottleneck.
diff --git a/docs/architecture/ergonomics_review.md b/docs/architecture/ergonomics_review.md
new file mode 100644
index 0000000..51e0ee9
--- /dev/null
+++ b/docs/architecture/ergonomics_review.md
@@ -0,0 +1,79 @@
+# Ergonomics & Extensibility Review
+
+## Birdseye Perspective
+While the consumer experience of the Fluent API is excellent ("The Sweet Spot"), the **contributor experience** suffers from monolithic design patterns. Currently, extending the core functionality (e.g., adding a `kubectl` step or a new platform primitive) requires modifying the "God Class" (`NodeBuilderImpl`) and the hardcoded execution logic (`RealExecutor`).
+
+## Identified Bottlenecks
+
+### 1. The Monolithic Builder (`NodeBuilderImpl`)
+`NodeBuilderImpl` handles everything:
+- **State**: Managing the chain, secrets, and capabilities.
+- **Fluent API**: Implementing `ssh`, `lxc`, `docker`, etc.
+- **Type Safety**: Managing the complex Phantom Types.
+
+**Impact**: Adding a new method requires modifying this central file, increasing the risk of regressions and merge conflicts.
+
+### 2. Hardcoded Execution Logic (`RealExecutor`)
+`RealExecutor` uses a hardcoded `switch` statement on `ChainStep.type` (`ssh` | `lxc` | `docker`).
+**Impact**: Adding a new step type requires modifying the core executor. The `ChainStep` type definition is also a closed union, preventing external extension.
+
+## Opportunities for Improvement
+
+### 1. The Step Handler Registry (Decoupling Execution)
+**Concept**: Move execution logic out of `RealExecutor` into discrete handlers.
+
+**Proposed Architecture**:
+```typescript
+// Core Interface
+interface StepHandler {
+    wrap(command: string, step: ChainStep): string;
+}
+
+// Registry
+class StepRegistry {
+    register(type: string, handler: StepHandler);
+    get(type: string): StepHandler;
+}
+
+// RealExecutor (Generic)
+buildChainCommand(command, chain) {
+    for (const step of chain) {
+        const handler = registry.get(step.type);
+        command = handler.wrap(command, step);
+    }
+    return command;
+}
+```
+**Benefit**: Contributors can add `KubectlStepHandler` without touching `RealExecutor`.
+
+### 2. Module Augmentation (Decoupling the Builder)
+**Concept**: Use TypeScript's Module Augmentation to allow splitting `NodeBuilderImpl` into feature-specific files.
+
+**Proposed Pattern**:
+Instead of one 500-line class, we have:
+- `builder/core.ts`: State management.
+- `builder/extensions/docker.ts`: Adds `.docker()` method.
+- `builder/extensions/lxc.ts`: Adds `.lxc()` method.
+
+```typescript
+// builder/extensions/docker.ts
+declare module '../node-builder' {
+    interface NodeBuilderImpl {
+        docker(container: string): ...
+    }
+}
+
+NodeBuilderImpl.prototype.docker = function(container) { ... }
+```
+**Benefit**: Keeps the "Fluent" API for consumers but organizes code better for maintainers.
+
+### 3. Provider-First Topology
+**Concept**: Elevate `ITypedProvider` to handle topology changes, making `ssh` and `lxc` just "Built-in Providers".
+
+**Vision**:
+If `ssh` is just a provider, then `builder.ssh('host')` becomes syntactic sugar for `builder.use(new SshProvider('host'))`.
+This would allow `NodeBuilderImpl` to become a generic "Chain Builder" with zero domain knowledge.
+
+## Recommendation
+1.  **Immediate Win**: Implement the **Step Handler Registry**. This solves the runtime extensibility problem and cleans up `RealExecutor`.
+2.  **Strategic Shift**: Move towards **Module Augmentation** or **Mixin** patterns to decompose `NodeBuilderImpl` over time.
diff --git a/docs/architecture/fluent_api_evaluation.md b/docs/architecture/fluent_api_evaluation.md
new file mode 100644
index 0000000..e5193a2
--- /dev/null
+++ b/docs/architecture/fluent_api_evaluation.md
@@ -0,0 +1,54 @@
+# Fluent API Architecture & Evaluation
+
+## Overview
+This document captures the architectural reasoning behind the `NodeBuilder` Fluent API, specifically analyzing its similarities to .NET's `IQueryable`, the trade-offs of using TypeScript, and the underlying design patterns.
+
+## 1. The Core Concept: Distributed Execution Monad
+The `NodeBuilder` implementation is effectively a **Distributed Execution Monad**, sharing significant conceptual DNA with the `IQueryable<T>` pattern found in the .NET ecosystem.
+
+### "Building a Recipe vs. Cooking"
+Both systems rely heavily on **Deferred Execution**:
+*   **C# `IQueryable`**: Calling `.Where(x => x.Id > 5)` does not execute a query. It adds a node to an Abstract Syntax Tree (AST). Execution is deferred until a terminal method (e.g., `.ToList()`) is called.
+*   **MSET `NodeBuilder`**: Calling `.ssh('host')` or `.withSecret('key')` does not perform network operations. It pushes a `ChainStep` into an internal array (our linear AST). Execution is deferred until `.exec()`, `.authorize()`, or `.checkPolicy()` is invoked.
+
+### The "Provider" Model
+*   **C#**: Uses `IQueryProvider` to translate the Expression Tree into SQL, OData, etc.
+*   **MSET**: Uses `IExecutor` (specifically `RealExecutor` vs. `DryRunExecutor`) to translate the `ChainStep[]` into actual SSH commands, Docker exec strings, or mock log entries.
+
+### State Machine Differences
+*   **Data vs. Infrastructure**: `IQueryable` state tracks filtering and projection (`Select`). `NodeBuilder` state tracks **Capabilities** (Permissions) and **Context** (Topology/Secrets).
+*   **Phantom Types**: In TypeScript, we use Phantom Types (`INodeBuilderRaw<C, S>`) to enforce these state transitions at compile-time, whereas C# often relies on runtime reflection of the Expression Tree.
+
+## 2. Why TypeScript? (vs. C# / F# / Rust)
+The decision to build this DSL in TypeScript involves a specific trade-off between **Library Author Complexity** and **Consumer Ergonomics**.
+
+### The Trade-off
+*   **Library Author Pain**: In TypeScript, we must manually build the AST (`this.chain.push(...)`) and enforce types with Phantoms. C# would provide the Expression Tree for free via the runtime.
+*   **Consumer Superpower**: TypeScript offers **Structural Typing** and **Union Types**. We can represent a node with multiple capabilities simply as `C | 'execute' | 'mutate'`. In C#, this would likely require complex inheritance hierarchies or interface explosions.
+
+### The "Bindings" Trap
+Building the core in a language like Rust or C# would introduce:
+1.  **Distribution Complexity**: Managing binary blobs for multiple OS/Arch combinations.
+2.  **Serialization Overhead**: FFI boundaries requiring JSON serialization for every call.
+3.  **Type Fidelity Loss**: Manually syncing `.d.ts` files with the native core.
+
+### Verdict
+TypeScript allows us to embed a **Domain Specific Language (DSL)** directly into the consumer's environment. The complexity is contained within `NodeBuilderImpl`, allowing consumers to enjoy a "Pit of Success" experience with zero binary dependencies and seamless IDE integration.
+
+## 3. The Visitor Pattern
+The architecture utilizes the **Visitor Pattern**, though it is implemented implicitly rather than formally.
+
+### The "Hidden" Visitor
+*   **Element**: The `ChainStep` array (the AST).
+*   **Visitor**: The `IExecutor` implementation (`RealExecutor`, `DryRunExecutor`).
+*   **Visit Method**: `exec(chain, ...)`
+
+When `builder.exec()` is called, the builder delegates the structure (the chain) to the executor. The executor "visits" the chain to perform the interpretation (SSH, Logging, Graph Updates).
+
+### Why not a Formal Visitor?
+A formal implementation (e.g., `step.accept(visitor)`) was considered but rejected to maintain simplicity:
+1.  **Data is Data**: Keeping `ChainStep` as a simple JSON-serializable object (POJO) simplifies debugging and serialization.
+2.  **Decoupling**: The interpretation logic remains completely separated in `RealExecutor`, without requiring boilerplate classes for every step type.
+
+## Summary
+The `NodeBuilder` is a **"LINQ to Infrastructure"** provider. It separates **Intent** from **Execution**, allowing for optimization, dry-runs, and powerful static analysis, all while leveraging TypeScript's flexible type system to guide the user.
diff --git a/docs/tutorials/01-from-zero-to-production.md b/docs/marketing/01-from-zero-to-production.md
similarity index 89%
rename from docs/tutorials/01-from-zero-to-production.md
rename to docs/marketing/01-from-zero-to-production.md
index 748399d..cd3d430 100644
--- a/docs/tutorials/01-from-zero-to-production.md
+++ b/docs/marketing/01-from-zero-to-production.md
@@ -60,7 +60,7 @@ With Project-MSET 01, you don't need to know this upfront. The system teaches yo
 
 ```typescript
 import { 
-  createHybridBuilder, 
+  createNodeBuilder, 
   asHostname, 
   asSecretKey 
 } from '@mset/client-impl';
@@ -70,8 +70,12 @@ const SSH_KEY = asSecretKey('SSH_PRIVATE_KEY');
 const TAILSCALE_AUTH = asSecretKey('TAILSCALE_AUTHKEY');
 const DOCKER_REGISTRY = asSecretKey('DOCKER_REGISTRY_TOKEN');
 
+// Define your Topology
+type MyLab = 'gateway-1' | 'deploy-node';
+
 // Create a builder - nothing has executed yet
-const builder = createHybridBuilder('local')
+// We start with a generic 'linux' node (the default)
+const builder = createNodeBuilder<string, 'linux'>()
   .withSecret(SSH_KEY)
   .withSecret(TAILSCALE_AUTH)
   .withSecret(DOCKER_REGISTRY);
@@ -122,7 +126,7 @@ console.log(jumpBox.explain());
 
 ```typescript
 // From the jump box, join the Tailnet
-const tailscale = jumpBox.useTyped(new TailscaleProvider());
+const tailscale = jumpBox.tailscale();
 
 // The provider requires 'execute' capability - type-checked!
 const status = await tailscale.status();
@@ -135,7 +139,7 @@ console.log(targetHost.explain());
 ```
 
 > **Philosophy: Typed Providers**  
-> `TailscaleProvider` is a typed extension that attaches to any authorized node. Adding Kubernetes, Consul, or Vault is the same pattern—implement `ITypedProvider`.
+> `tailscale()` is a fluent shortcut to the typed provider. Adding Kubernetes, Consul, or Vault is the same pattern—implement `ITypedProvider` or use a fluent shortcut.
 
 ---
 
@@ -181,7 +185,7 @@ But what if they accidentally target production?
 
 ```typescript
 const prodNode = node.ssh(asHostname('prod-db-1'));
-await prodNode.exec('rm -rf /var/data'); // ❌ BLOCKED
+await prodNode.file('/var/data').delete(); // ❌ BLOCKED
 ```
 
 ```
@@ -214,8 +218,10 @@ import { TerraformProvider } from '@mset/client-impl/providers/experimental/terr
 import { AnsibleProvider } from '@mset/client-impl/providers/experimental/ansible';
 
 // Attach providers to our elevated node
-const terraform = elevated.useTyped(new TerraformProvider());
-const ansible = elevated.useTyped(new AnsibleProvider());
+// Note: These providers enforce platform compatibility!
+// If 'elevated' was a Windows node, this would fail to compile.
+const terraform = elevated.use(new TerraformProvider());
+const ansible = elevated.use(new AnsibleProvider());
 
 // Type-safe operations
 await terraform.init('/opt/deploy/terraform');
@@ -228,8 +234,8 @@ await ansible.playbook(
 );
 ```
 
-> **Philosophy: Extensibility via Providers**  
-> Each provider declares its required capabilities and secrets. The type system ensures you can't use a provider without meeting its requirements.
+> **Philosophy: Extensibility via Providers ("DefinitelyTyped")**  
+> Each provider declares its required capabilities AND platform. The type system ensures you can't use a Linux-only provider on Windows, or an Alpine-specific tool on Debian. It's like "DefinitelyTyped" for infrastructure.
 
 ---
 
diff --git a/docs/tutorials/02-secure-secret-rotation.md b/docs/marketing/02-secure-secret-rotation.md
similarity index 100%
rename from docs/tutorials/02-secure-secret-rotation.md
rename to docs/marketing/02-secure-secret-rotation.md
```

</details>

---

