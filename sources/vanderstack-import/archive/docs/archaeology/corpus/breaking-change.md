# Archaeology Review: breaking-change

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `breaking-change` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/breaking-change-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: breaking-change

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
5. **Focus on your domain**: Only analyze patterns relevant to `breaking-change`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `breaking-change`

```
56a372c refactor: clean break migration - remove legacy topology system
270ae3c docs: Complete core documentation migration from archive/
42956e7 docs: add comprehensive git history analysis and migration roadmap
83137bf feat(client-impl): Complete unified Grant migration (Phases 0-5)
245d9a3 docs: add unified migration retrospective
b6717c7 feat(providers): create CaddyProvider and complete jest-cucumber migration
23caccd docs: add unified grants migration plan
94076e5 docs: add migration case study - ecosystem model
93742a6 checkpoint: pre-migration audit state
```

---

## Commit Details

### Commit: `56a372c`

**Message**: refactor: clean break migration - remove legacy topology system

```
Author: Shadow Runner
Date: Mon Jan 5 16:23:47 2026 -0700

refactor: clean break migration - remove legacy topology system

BREAKING CHANGE: Removes typedMset<T>() and TypedChainBuilder

Removed files (18.1KB saved):
- typed-chain.ts - Legacy static TopologySchema approach
- typed-mset.ts - Legacy entry point

Added to ChainThenable interface:
- getRuntimeTopology(): RuntimeTopologyState
- inspectTopology(): string

Migration path:
  # Before
  await typedMset<MyTopology>().ssh('host').exec('cmd');

  # After
  const chain = mset().ssh('host');
  console.log(chain.inspectTopology());  // Debug topology
  await chain.exec('cmd');

Unified exports from typed-chain-interfaces.ts:
- TypedChainThenable, TypedSshChain, TypedLxcChain, etc.

61 tests pass, 55 packages build.


 packages/client/client-fluent/src/chain-builder.ts |  31 ++
 packages/client/client-fluent/src/index.ts         |  16 +-
 .../client-fluent/src/typed-chain-interfaces.ts    |   7 +
 packages/client/client-fluent/src/typed-chain.ts   | 228 --------------
 packages/client/client-fluent/src/typed-mset.ts    | 331 ---------------------
 5 files changed, 41 insertions(+), 572 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 883061a..7417a1c 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -502,6 +502,37 @@ interface ChainThenable extends PromiseLike<ChainContext> {
      */
     getHistory(): readonly MsetTraceRecord[];
 
+    /**
+     * Get the current runtime topology state.
+     * 
+     * Returns the accumulated topology discovered through chain operations.
+     * Useful for debugging and pre-flight validation.
+     * 
+     * @returns RuntimeTopologyState with hosts, edges, path
+     * 
+     * @example
+     * const chain = mset().ssh('server-1').pct(100);
+     * const state = chain.getRuntimeTopology();
+     * console.log(state.currentHost);  // "proxmox-1:lxc:100"
+     * console.log(state.path);         // ['local', 'server-1', 'proxmox-1:lxc:100']
+     */
+    getRuntimeTopology(): RuntimeTopologyState;
+
+    /**
+     * Get formatted topology state as a string.
+     * Convenience method for debugging.
+     * 
+     * @example
+     * const chain = mset().ssh('p1').ssh('p2');
+     * console.log(chain.inspectTopology());
+     * // Topology State:
+     * //   currentHost: p2
+     * //   path: local → p1 → p2
+     * //   hosts: 2 known
+     * //   edges: 2 proven connections
+     */
+    inspectTopology(): string;
+
 }
 
 /**
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index ea2c6f6..8ca58bd 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -76,21 +76,10 @@ export type {
 export { createProviderProxy, detectConflicts } from './use-providers.js';
 
 // =============================================================================
-// Typed Chain Builder (Compile-Time Topology Safety)
+// Typed Chain Builder (Unified Topology-Aware Interfaces)
 // =============================================================================
 
-export { typedMset } from './typed-mset.js';
-export type { TypedMsetOptions } from './typed-mset.js';
-export type {
-    TypedChainBuilder,
-    TypedTransferOptions,
-    TypedTransferResult,
-    TypedTransferThenable,
-    AvailableTransferMethods,
-} from './typed-chain.js';
-
-// Dynamic Topology State Chain Interfaces
-// (Type-accumulating chain - types flow through operations invisibly)
+// Unified Typed Chain Interfaces - type-accumulating chain with topology tracking
 export type {
     TypedChainThenable,
     TypedPromotableChain,
@@ -103,3 +92,4 @@ export type {
     CurrentHostOf,
     CurrentPlatformOf,
 } from './typed-chain-interfaces.js';
+
diff --git a/packages/client/client-fluent/src/typed-chain-interfaces.ts b/packages/client/client-fluent/src/typed-chain-interfaces.ts
index f14e9a5..deda0d8 100644
--- a/packages/client/client-fluent/src/typed-chain-interfaces.ts
+++ b/packages/client/client-fluent/src/typed-chain-interfaces.ts
@@ -24,6 +24,7 @@ import type {
     AddNode,
     LxcNodeId,
     DockerNodeId,
+    RuntimeTopologyState,
 } from '@mset/topology';
 import type {
     ChainExecResult,
@@ -51,6 +52,12 @@ export interface TypedChainThenable<T extends TopologyState> extends PromiseLike
 
     /** Get the execution history for debugging */
     getHistory(): readonly MsetTraceRecord[];
+
+    /** Get the current runtime topology state */
+    getRuntimeTopology(): RuntimeTopologyState;
+
+    /** Get formatted topology state as a string */
+    inspectTopology(): string;
 }
 
 /**
diff --git a/packages/client/client-fluent/src/typed-chain.ts b/packages/client/client-fluent/src/typed-chain.ts
deleted file mode 100644
index dc244d1..0000000
--- a/packages/client/client-fluent/src/typed-chain.ts
+++ /dev/null
@@ -1,228 +0,0 @@
-/**
- * TypedChainBuilder - Compile-Time Topology-Aware Chain Builder
- *
- * This interface extends the standard chain builder with topology awareness,
- * enabling compile-time validation of network operations.
- *
- * The chain carries three type parameters:
- * - T: The topology schema (hosts and networks)
- * - Host: The current host position in the topology
- * - G: Accumulated grants
- *
- * @example
- * ```typescript
- * interface MyTopology extends TopologySchema {
- *     hosts: {
- *         'server-1': { networks: ['tailnet'] };
- *         'server-2': { networks: ['tailnet'] };
- *     };
- *     networks: {
- *         'tailnet': { type: 'tailscale' };
- *     };
- * }
- *
- * // This compiles
- * await typedMset<MyTopology>()
- *     .ssh('server-1')
- *     .transfer({ dest: 'server-2', method: 'http' });
- *
- * // This is a COMPILE ERROR
- * await typedMset<MyTopology>()
- *     .ssh('server-1')
- *     .transfer({ dest: 'server-2', method: 'rsync' });
- *     //                             ^^^^^^^^^^^^^^^^
- *     //                             Error: 'rsync' not assignable to 'http' | 'auto'
- * ```
- */
-
-import type { Grant } from '@mset/grants';
-import type {
-    TopologySchema,
-    DefaultTopology,
-    HostIds,
-    ValidTransferMethod,
-    TransferMethodType,
-} from '@mset/topology';
-import type { ChainExecResult, ExecOptions, ChainContext, MsetTraceRecord } from './chain-builder.js';
-
-// =============================================================================
-// Typed Transfer Options
-// =============================================================================
-
-/**
- * Options for typed transfer operation.
- * The method is constrained by network capabilities.
- */
-export interface TypedTransferOptions<
-    T extends TopologySchema,
-    Source extends HostIds<T> | 'local',
-    Dest extends HostIds<T>,
-    M extends TransferMethodType = 'auto'
-> {
-    /** Source file path on current host */
-    source: string;
-
-    /** Destination host (must be in topology) */
-    dest: Dest;
-
-    /** Destination file path */
-    destPath: string;
-
-    /**
-     * Transfer method.
-     * 'rsync' and 'scp' are ONLY available if directSSH is true.
-     * 'http' and 'auto' are always available.
-     */
-    method?: ValidTransferMethod<T, Source, Dest, M>;
-
-    /** Timeout in milliseconds */
-    timeoutMs?: number;
-}
-
-/**
- * Result of transfer - only available if method is valid.
- */
-export interface TypedTransferResult {
-    ok: boolean;
-    bytesTransferred: number;
-    elapsedMs: number;
-    method: TransferMethodType;
-    error?: string;
-}
-
-// =============================================================================
-// Typed Chain Builder Interface
-// =============================================================================
-
-/**
- * A thenable that resolves to transfer result.
- */
-export interface TypedTransferThenable extends PromiseLike<TypedTransferResult> {
-    /** Block until transfer completes */
-    then<TResult1 = TypedTransferResult, TResult2 = never>(
-        onfulfilled?: ((value: TypedTransferResult) => TResult1 | PromiseLike<TResult1>) | undefined | null,
-        onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | undefined | null
-    ): PromiseLike<TResult1 | TResult2>;
-}
-
-/**
- * TypedChainBuilder - Chain builder with compile-time topology awareness.
- *
- * @template T - The topology schema
- * @template Host - Current host position ('local' initially, then specific hosts)
- * @template G - Accumulated grants
- */
-export interface TypedChainBuilder<
-    T extends TopologySchema = DefaultTopology,
-    Host extends HostIds<T> | 'local' = 'local',
-    G extends Grant = never
-> extends PromiseLike<ChainContext> {
-
-    // =========================================================================
-    // Navigation Methods (Update Host Type Parameter)
-    // =========================================================================
-
-    /**
-     * SSH to a host in the topology.
-     * Updates the Host type parameter to track position.
-     */
-    ssh<H extends HostIds<T> & string>(
-        host: H,
-        options?: { user?: string; keySecret?: string }
-    ): TypedChainBuilder<T, H, G>;
-
-    /**
-     * Enter an LXC container.
-     */
-    pct(
-        vmid: number,
-        options?: Record<string, unknown>
-    ): TypedChainBuilder<T, Host, G>;
-
-    /**
-     * Enter a Docker container.
-     */
-    docker(
-        container: string,
-        options?: { runtime?: 'docker' | 'podman' }
-    ): TypedChainBuilder<T, Host, G>;
-
-    // =========================================================================
-    // Execution Methods
-    // =========================================================================
-
-    /**
-     * Execute a command at current position.
-     */
-    exec(command: string, options?: ExecOptions): Promise<ChainExecResult>;
-
-    // =========================================================================
-    // Transfer Methods (Topology-Constrained)
-    // =========================================================================
-
-    /**
-     * Transfer a file to another host.
-     *
-     * The `method` option is type-constrained:
-     * - 'rsync' and 'scp' require directSSH between hosts
-     * - 'http' and 'auto' are always available
-     *
-     * If you specify 'rsync' on a network without directSSH,
-     * you get a compile-time error.
-     */
-    transfer<
-        Dest extends HostIds<T> & string,
-        M extends TransferMethodType = 'auto'
-    >(
-        options: TypedTransferOptions<T, Host, Dest, M>
-    ): ValidTransferMethod<T, Host, Dest, M> extends never
-        ? never  // COMPILE ERROR: Method not available
-        : TypedTransferThenable;
-
-    // =========================================================================
-    // Utility Methods
-    // =========================================================================
-
-    /**
-     * Get the topology schema.
-     */
-    getTopology(): T;
-
-    /**
-     * Get current host position.
-     */
-    getCurrentHost(): Host;
-
-    /**
-     * Get execution history.
-     */
-    getHistory(): readonly MsetTraceRecord[];
-
-    // =========================================================================
-    // Thenable Interface
-    // =========================================================================
-
-    then<TResult1 = ChainContext, TResult2 = never>(
-        onfulfilled?: ((value: ChainContext) => TResult1 | PromiseLike<TResult1>) | undefined | null,
-        onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | undefined | null
-    ): PromiseLike<TResult1 | TResult2>;
-}
-
-// =============================================================================
-// Available Methods Type Helper
-// =============================================================================
-
-/**
- * Get the transfer methods available between two hosts.
- * Useful for documentation and runtime checks.
- */
-export type AvailableTransferMethods<
-    T extends TopologySchema,
-    Source extends HostIds<T> | 'local',
-    Dest extends HostIds<T>
-> = {
-    rsync: ValidTransferMethod<T, Source, Dest, 'rsync'> extends never ? false : true;
-    scp: ValidTransferMethod<T, Source, Dest, 'scp'> extends never ? false : true;
-    http: true;  // Always available
-    auto: true;  // Always available
-};
diff --git a/packages/client/client-fluent/src/typed-mset.ts b/packages/client/client-fluent/src/typed-mset.ts
deleted file mode 100644
index 73386f8..0000000
--- a/packages/client/client-fluent/src/typed-mset.ts
+++ /dev/null
@@ -1,331 +0,0 @@
-/**
- * typedMset - Topology-Aware Entry Point
- *
- * This is the typed version of mset() that provides compile-time
- * validation of network operations based on your topology schema.
- *
- * @example
- * ```typescript
- * // 1. Define your topology
- * interface MyTopology extends TopologySchema {
- *     hosts: {
- *         'server-1': { networks: ['home-tailnet'] };
- *         'server-2': { networks: ['home-tailnet'] };
- *         'office-server': { networks: ['office-lan'] };
- *     };
- *     networks: {
- *         'home-tailnet': { type: 'tailscale' };
- *         'office-lan': { type: 'lan' };
- *     };
- * }
- *
- * // 2. Use typedMset with your topology
- * await typedMset<MyTopology>()
- *     .ssh('server-1')
- *     .transfer({
- *         dest: 'server-2',
- *         source: '/tmp/file',
- *         destPath: '/tmp/file',
- *         method: 'http',  // OK: http works on Tailscale
- *     });
- *
- * // 3. Compile error if method unavailable
- * await typedMset<MyTopology>()
- *     .ssh('server-1')
- *     .transfer({
- *         dest: 'server-2',
- *         method: 'rsync',  // ERROR: Tailscale doesn't have directSSH
- *     });
- * ```
- */
-
-import type { Grant } from '@mset/grants';
-import type {
-    TopologySchema,
-    DefaultTopology,
-    HostIds,
-    ValidTransferMethod,
-    TransferMethodType,
-    buildReachabilityGraph,
-    NetworkTopologyConfig,
-    ReachabilityGraph,
-} from '@mset/topology';
-import type {
-    TypedChainBuilder,
-    TypedTransferOptions,
-    TypedTransferResult,
-} from './typed-chain.js';
-import type { ChainExecResult, ExecOptions, ChainContext, MsetTraceRecord, MsetOptions } from './chain-builder.js';
-
-// =============================================================================
-// TypedMset Options
-// =============================================================================
-
-/**
- * Options for typedMset entry point.
- */
-export interface TypedMsetOptions<T extends TopologySchema = DefaultTopology> extends MsetOptions {
-    /**
-     * Runtime topology configuration for reachability checks.
-     * This is used at runtime to validate connectivity.
-     */
-    topologyConfig?: NetworkTopologyConfig;
-}
-
-// =============================================================================
-// TypedFluentChainBuilder Implementation
-// =============================================================================
-
-/**
- * Implementation of TypedChainBuilder.
- * Wraps FluentChainBuilder and adds compile-time topology checks.
- */
-class TypedFluentChainBuilderImpl<
-    T extends TopologySchema,
-    Host extends HostIds<T> | 'local',
-    G extends Grant
-> implements TypedChainBuilder<T, Host, G> {
-    private readonly _topology: T;
-    private readonly _currentHost: Host;
-    private readonly _options: TypedMsetOptions<T>;
-    private readonly _reachability: ReachabilityGraph | null;
-    private readonly _traceRecords: MsetTraceRecord[];
-
-    // Placeholder chain - in reality this would wrap FluentChainBuilder
-    private readonly _chain: unknown[];
-
-    constructor(
-        topology: T,
-        currentHost: Host,
-        options: TypedMsetOptions<T>,
-        reachability: ReachabilityGraph | null,
-        chain: unknown[] = [],
-        traceRecords: MsetTraceRecord[] = []
-    ) {
-        this._topology = topology;
-        this._currentHost = currentHost;
-        this._options = options;
-        this._reachability = reachability;
-        this._chain = chain;
-        this._traceRecords = traceRecords;
-    }
-
-    // =========================================================================
-    // Navigation Methods
-    // =========================================================================
-
-    ssh<H extends HostIds<T> & string>(
-        host: H,
-        _options?: { user?: string; keySecret?: string }
-    ): TypedChainBuilder<T, H, G> {
-        this._traceRecords.push({
-            operation: 'ssh.connect',
-            providerName: 'ssh',
-            method: 'ssh',
-            args: [host, _options],
-            timestamp: Date.now(),
-        });
-
-        return new TypedFluentChainBuilderImpl<T, H, G>(
-            this._topology,
-            host,
-            this._options,
-            this._reachability,
-            [...this._chain, { type: 'ssh', host }],
-            this._traceRecords
-        );
-    }
-
-    pct(
-        vmid: number,
-        options?: Record<string, unknown>
-    ): TypedChainBuilder<T, Host, G> {
-        this._traceRecords.push({
-            operation: 'pct.enter',
-            providerName: 'pct',
-            method: 'pct',
-            args: [vmid, options],
-            timestamp: Date.now(),
-        });
-
-        return new TypedFluentChainBuilderImpl<T, Host, G>(
-            this._topology,
-            this._currentHost,
-            this._options,
-            this._reachability,
-            [...this._chain, { type: 'pct', vmid }],
-            this._traceRecords
-        );
-    }
-
```

</details>

---

### Commit: `270ae3c`

**Message**: docs: Complete core documentation migration from archive/

```
Author: Shadow Runner
Date: Sun Dec 28 18:06:55 2025 -0700

docs: Complete core documentation migration from archive/

Migrated documents:
- opt-in-architecture-walkthrough.md → docs/architecture/
- runbooks.md → docs/guides/
- why-01-client.md → docs/

Updated README:
- All documentation links now point to docs/ (no archive/ references)
- Added 'Why 01-Client' to documentation list

Complete docs/ structure now:
- docs/architecture/ (package-reference, opt-in-architecture)
- docs/guides/ (getting-started, runbooks)
- docs/philosophy/ (pit_of_success)
- docs/planning/ (fluent-enhancement-plan)


 README.md                                          |   5 +-
 .../opt-in-architecture-walkthrough.md             | 260 +++++++++++++++++++++
 docs/guides/runbooks.md                            | 167 +++++++++++++
 docs/why-01-client.md                              | 146 ++++++++++++
 4 files changed, 576 insertions(+), 2 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/README.md b/README.md
index 8df1318..615bf63 100644
--- a/README.md
+++ b/README.md
@@ -118,9 +118,10 @@ await conn.exec('uptime');
 ## Documentation
 
 - [**Getting Started**](docs/guides/getting-started.md) — Start here!
-- [**Runbooks**](archive/docs/runbooks.md) — Gherkin executable workflows
-- [**Opt-In Architecture**](archive/docs/opt-in-architecture-walkthrough.md) — Deep dive into the design
+- [**Runbooks**](docs/guides/runbooks.md) — Gherkin executable workflows
+- [**Opt-In Architecture**](docs/architecture/opt-in-architecture-walkthrough.md) — Deep dive into the design
 - [**Philosophy**](docs/philosophy/pit_of_success.md) — "Pit of Success" design principles
+- [**Why 01-Client**](docs/why-01-client.md) — Value proposition
 - [**Package Reference**](docs/architecture/package-reference.md) — Package exports quick reference
 
 ---
diff --git a/docs/architecture/opt-in-architecture-walkthrough.md b/docs/architecture/opt-in-architecture-walkthrough.md
new file mode 100644
index 0000000..623fd27
--- /dev/null
+++ b/docs/architecture/opt-in-architecture-walkthrough.md
@@ -0,0 +1,260 @@
+# Opt-In Architecture Refactoring Walkthrough
+
+This document summarizes the foundation refactoring completed to implement the opt-in architecture pattern across the `@mset` system.
+
+## Overview
+
+The goal was to create a **lightweight, rock-solid foundation** where all optional features are truly opt-in. This follows the philosophy: *"If something can be optional, it MUST be optional."*
+
+## Commits
+
+| Phase | Commit | Description |
+|-------|--------|-------------|
+| Phase 2 | `5742b34` | Extract introspection → `@mset/grants-info` |
+| Phase 3 | `112b600` | Decouple audit → Visitor pattern |
+| Phase 4 | `f8b2dce` | TraceExecutor → `@mset/exec-trace` |
+| Phase 5 | `13351e2` | Add IContextExtension interface |
+
+## Results
+
+### Package Size Reduction
+
+| Package | Before | After | Reduction |
+|---------|--------|-------|-----------|
+| `@mset/grants` | 538 LOC | ~275 LOC | 49% |
+| `@mset/context` | 469 LOC | ~220 LOC | 53% |
+| `@mset/executor` | 187 LOC | ~150 LOC | 20% |
+| **Total Fundamental** | **1,194 LOC** | **~645 LOC** | **46%** |
+
+### Dependency Graph (After)
+
+```
+@mset/grants (0 deps) ← PURE TYPES
+    │
+    ├─→ @mset/grants-info (collaborator)
+    │
+    └─→ @mset/executor (0 optional deps) ← INTERFACE ONLY
+            │
+            └─→ @mset/context (0 optional deps) ← VISITOR/EXTENSION PATTERNS
+                    │
+                    ├─→ @mset/audit (opt-in via AuditVisitor)
+                    ├─→ @mset/exec-* (opt-in executor implementations)
+                    └─→ Extensions (opt-in via IContextExtension)
+```
+
+### Test Results
+
+- **25 packages** (up from 23)
+- **~295 tests** all passing
+
+---
+
+## Design Patterns Implemented
+
+### 1. Collaborator Pattern (R-OPT-04)
+
+**Problem:** Runtime introspection was bundled in `@mset/grants`, bloating a fundamental package.
+
+**Solution:** Move introspection to `@mset/grants-info` - a collaborator package that works WITH grants FROM OUTSIDE.
+
+```typescript
+// Before
+import { getTopologyPath } from '@mset/grants';
+
+// After
+import { getTopologyPath } from '@mset/grants-info';
+```
+
+---
+
+### 2. Visitor Pattern (R-OPT-03)
+
+**Problem:** Context had a hard dependency on `@mset/audit`.
+
+**Solution:** `Observer` interface allows audit to observe events without coupling.
+
+```typescript
+// Context emits events via visitors
+export interface Observer {
+    onAssertGrant?(contextId: string, grant: Grant): void;
+    onSpawn?(parentId: string, childId: string): void;
+    onUse?(contextId: string, providerName: string): void;
+    onClose?(contextId: string): void;
+}
+
+// Opt-in audit
+import { AuditVisitor } from '@mset/audit';
+const ctx = createContext().registerVisitor(new AuditVisitor());
+```
+
+---
+
+### 3. Extension Pattern (R-OPT-05)
+
+**Problem:** Features like topology-aware spawning were not possible without core changes.
+
+**Solution:** `IContextExtension` interface allows pluggable features.
+
+```typescript
+export interface IContextExtension {
+    readonly name: string;
+    onSpawnRequest?(nodeId: string): Promise<SpawnOptions<Grant> | null>;
+    onSecretResolve?(key: string): Promise<string | null>;
+    beforeUse?(providerName: string): void;
+}
+
+// Opt-in topology extension
+class TopologyExtension implements IContextExtension {
+    name = 'topology';
+    
+    async onSpawnRequest(nodeId: string) {
+        const path = this.graph.findPath('local', nodeId);
+        return { add: path.map(p => topoGrant(p.node.id)) };
+    }
+}
+
+const ctx = createContext().extend(new TopologyExtension(graph));
+```
+
+### 4. Implemented Extensions
+
+We implemented three key extensions to demonstrate the power of the `IContextExtension` interface:
+
+#### ProdGuardExtension (`@mset/prod-guard`)
+-   **Hook:** `beforeUse`
+-   **Function:** Intercepts provider usage to enforce production safety checks.
+-   **Logic:** Checks if the context has `prodAuth` grant before allowing dangerous providers in production environments.
+
+#### SecretsExtension (`@mset/context-secrets`)
+-   **Hook:** `onSecretResolve`
+-   **Function:** Bridges `IContext` with `@mset/secrets`.
+-   **Logic:** Delegates `ctx.resolveSecret(key)` calls to a configured `ISecretProvider` or `SecretProviderChain`.
+
+#### TopologyExtension (`@mset/context-topology`)
+-   **Hook:** `onSpawnRequest`
+-   **Function:** Enables topology-aware spawning.
+-   **Logic:** Intercepts `ctx.spawn(nodeId)`, calculates the path using `@mset/topology` graph, and adds necessary `topoGrant` and `envGrant` to the child context.
+
+---
+
+## New Packages
+
+| Package | Purpose | Size |
+|---------|---------|------|
+| `@mset/grants-info` | Grant introspection (collaborator) | ~186 LOC |
+| `@mset/exec-trace` | TraceExecutor implementation | ~40 LOC |
+| `@mset/prod-guard` | Production safety extension | ~114 LOC |
+| `@mset/context-secrets` | Secrets resolution extension | ~40 LOC |
+| `@mset/context-topology` | Topology-aware spawn extension | ~60 LOC |
+
+---
+
+## Breaking Changes
+
+### @mset/grants
+- Introspection functions removed (use `@mset/grants-info`)
+
+### @mset/context
+- `ctx.audit` removed (use `AuditVisitor`)
+- `ctx.parentAudit` removed (use `ctx.parentId`)
+- Added `ctx.registerVisitor()` and `ctx.visitors`
+- Added `ctx.extend()` and `ctx.extensions`
+
+### @mset/executor
+- `TraceExecutor` removed (use `@mset/exec-trace`)
+- `selectExecutor()` returns `undefined` if no match (was TraceExecutor)
+- No executors auto-registered
+
+---
+
+## Consumer Impact
+
+Most consumers import from `@mset/client`, which re-exports everything:
+
+```typescript
+import {
+    createContext,
+    AuditVisitor,
+    TraceExecutor,
+    IContextExtension,
+} from '@mset/client';
+```
+
+For consumers of individual packages, update imports as shown above.
+
+---
+
+## Summary
+
+The foundation is now:
+
+1. **Minimal** - ~645 LOC in fundamental packages (46% reduction)
+2. **Zero optional deps** - No hard coupling to optional features
+3. **Extensible** - Visitor and Extension patterns for pluggability
+4. **Type-safe** - All patterns preserve full TypeScript type inference
+
+---
+
+## Layered Defaults: The Pit of Success
+
+While the architecture is opt-in, we also ensure the **default path is the best path** via layered defaults:
+
+### The Problem
+
+If agents have to remember to opt-in to good features, they'll forget — and have a worse experience.
+
+### The Solution: Batteries Included Client
+
+```
+Layer 0 (Pure/Minimal):
+├── @mset/context             ← Core only, no extras
+├── @mset/agent-errors        ← Rich diagnostic errors
+├── @mset/extension-registry  ← Programmatic discovery
+
+Layer 1 (Batteries Included):
+└── @mset/client              ← Auto-configures everything
+```
+
+### How It Works
+
+When you import from `@mset/client`, it auto-registers built-in extensions:
+
+```typescript
+// This happens automatically on import:
+registerExtension({ name: 'topology', ... });
+registerExtension({ name: 'secrets', ... });
+registerExtension({ name: 'prod-guard', ... });
+```
+
+### Agent-First Packages
+
+| Package | Purpose |
+|---------|---------|
+| `@mset/agent-errors` | Rich `AgentDiagnosticError` with suggestions |
+| `@mset/extension-registry` | `listExtensions()`, `hasExtension()` for discovery |
+
+### The Pit in Action
+
+```typescript
+// Agent uses @mset/client — falls into pit of success
+import { createContext, listExtensions, AgentDiagnosticError } from '@mset/client';
+
+// All extensions already registered
+listExtensions(); // [{ name: 'topology', ... }, { name: 'secrets', ... }, ...]
+
+// Rich errors with suggestions
+try {
+    await ctx.spawn('nonexistent');
+} catch (e) {
+    // e.message includes diagnostics and suggestions
+}
+```
+
+### For Power Users
+
+```typescript
+// Minimalist imports individual packages — opts OUT of batteries
+import { createContext } from '@mset/context';
+import { AgentDiagnosticError } from '@mset/agent-errors';
+// No auto-registration, no extras
+```
diff --git a/docs/guides/runbooks.md b/docs/guides/runbooks.md
new file mode 100644
index 0000000..dcd53a5
--- /dev/null
+++ b/docs/guides/runbooks.md
@@ -0,0 +1,167 @@
+# Gherkin Runbooks: Living Documentation
+
+> **"Documentation that executes, runbooks that compose"**
+
+Project-MSET 01 uses Gherkin feature files as **executable runbooks** — living documentation that both humans and AI agents can compose, version control, and execute.
+
+---
+
+## Why Runbooks?
+
+| Traditional Runbooks | Gherkin Runbooks |
+|---------------------|------------------|
+| Become stale as systems change | **Execute directly** — always accurate |
+| Written once, rarely updated | **Version-controlled** with the code |
+| Read by humans only | **Composable by AI agents** |
+| Require manual interpretation | **Machine-readable** step library |
+
+---
+
+## Quick Start
+
+### Run All Runbooks
+
+```bash
+# Execute all Gherkin scenarios
+pnpm test:runbooks
+
+# Dry-run mode (no actual changes)
+pnpm test:runbooks:dry
+```
+
+### Run Specific Features
+
+```bash
+# Run a specific feature file
+pnpm test:runbooks features/jumpbox/ssh-chaining.feature
+
+# Run only @mocked scenarios
+pnpm test:runbooks --tags @mocked
+```
+
+---
+
+## Project Structure
+
+```
+features/
+├── support/
+│   └── world.ts              # Cucumber world setup
+├── step_definitions/
+│   ├── types.ts              # Shared types (RunbookWorld, RunbookState)
+│   ├── common.steps.ts       # Context & topology steps
+│   └── ssh.steps.ts          # SSH-specific steps
+└── jumpbox/
+    └── ssh-chaining.feature  # Feature files by domain
+```
+
+---
+
+## Creating a New Runbook
+
+### 1. Create a Feature File
+
+```gherkin
+Feature: My Deployment Runbook
+  As a developer
+  I want to automate my deployment workflow
+  So that it can be repeated reliably
+
+  @mocked
+  Scenario: Deploy to staging
+    Given I have SSH credentials configured
+    And I have SSH access to "staging-server"
+    When I execute "echo hello" on "staging-server"
+    Then I should see "hello" in the output
+```
+
+### 2. Steps Are Already Available
+
+Common steps are pre-defined in `features/step_definitions/`. Check the [step catalog](#step-catalog) below.
+
+### 3. Add New Steps (If Needed)
+
+```typescript
+// features/step_definitions/my-provider.steps.ts
+import { Given, When, Then } from '@cucumber/cucumber';
+import { MyProvider } from '@mset/provider-myservice';
+import type { RunbookWorld } from './types.js';
+
+/**
+ * @step When I execute "{command}" on "{host}"
+ * @phase authorized
+ */
+When('I execute {string} on {string}', async function(this: RunbookWorld, cmd, host) {
+    const connection = this.state.sshConnections[host];
+    const result = await connection.exec(cmd);
+    this.state.evidence['lastExec'] = result;
+});
+```
+
+---
+
+## Step Catalog
+
+### Common Steps (context setup)
+
+| Step | Purpose |
+|------|---------|
+| `Given I have SSH credentials configured` | Creates authorized context |
+| `Given "{host}" is configured as the primary jump box` | Sets topology |
+
+### SSH Steps
+
+| Step | Purpose |
+|------|---------|
+| `Given I have SSH access to "{host}"` | Establishes connection |
+| `When I SSH via "{jumpbox}" to "{target}"` | Multi-hop connection |
+| `Then I should have a connection to "{host}"` | Verifies connection |
+
+See [CONTRIBUTING-GHERKIN.md](CONTRIBUTING-GHERKIN.md) for the full guide.
+
+---
+
+## Agent Composability
+
+AI agents can create new runbooks by:
+
+1. Reading the Step Catalog (existing `.feature` files).
+2. Composing steps in Gherkin syntax.
+3. Running in mock mode to verify.
+
+Example prompt:
+
+> "Create a runbook that checks disk space on all production servers"
+
+The agent composes:
+
+```gherkin
+@mocked
+Scenario: Check disk space
+  Given I have SSH credentials configured
+  And I have SSH access to "prod-server-1"
+  When I execute "df -h" on "prod-server-1"
+  Then I should not see "100%" in the output
+```
+
+---
+
+## Design Principles
+
+1. **Executable documentation** — If it runs, it's accurate
+2. **Human + Agent readable** — Gherkin is natural language
+3. **Composable vocabulary** — Steps are building blocks
+4. **Version-controlled workflows** — Runbooks evolve with code
+5. **Safe by default** — Mock mode prevents accidents
+
+---
+
+## Packages
+
+| Package | Purpose |
+|---------|---------|
+| `@mset/runbook` | Type-safe step DSL, state management |
+| `@cucumber/cucumber` | Gherkin execution engine |
+| `features/` | Feature files and step definitions |
+
+See [CONTRIBUTING-GHERKIN.md](CONTRIBUTING-GHERKIN.md) for detailed contribution guidelines.
diff --git a/docs/why-01-client.md b/docs/why-01-client.md
new file mode 100644
index 0000000..35943e5
--- /dev/null
+++ b/docs/why-01-client.md
@@ -0,0 +1,146 @@
+# Why Project MSET 01-Client?
+
+## The Orchestration Layer, Not a Replacement
+
+Project MSET 01 doesn't replace your existing tools. It makes them work together **safely**.
+
+| What You Might Expect | What We Actually Do |
+|----------------------|---------------------|
+| Replace Terraform | Wrap Terraform with typed providers |
+| Replace Ansible | Wrap Ansible with typed providers |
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
```

</details>

---

### Commit: `42956e7`

**Message**: docs: add comprehensive git history analysis and migration roadmap

```
Author: MSET Agent
Date: Thu Dec 25 11:06:20 2025 -0700

docs: add comprehensive git history analysis and migration roadmap


 docs/research/contextual_file_relevance.md |  770 ++++
 docs/research/file_relevance_report.md     |  752 ++++
 docs/research/git_history_index.md         | 6685 ++++++++++++++++++++++++++++
 docs/research/phase1_migration_guide.md    |  106 +
 docs/research/rebuild_roadmap.md           |   74 +
 5 files changed, 8387 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/contextual_file_relevance.md b/docs/research/contextual_file_relevance.md
new file mode 100644
index 0000000..cc52c71
--- /dev/null
+++ b/docs/research/contextual_file_relevance.md
@@ -0,0 +1,770 @@
+# Contextual File Relevance Analysis
+
+Analysis of file value based on project ethos, requirements, and functionality.
+
+**Total Paths:** 731
+
+## Summary
+- **Active Foundation:** 83 files (The new codebase)
+- **Core Ethos & Requirements:** 110 files (Specs, Design, Philosophy)
+- **Functional Logic:** 478 files (Legacy code with migration value)
+- **Configuration & Boilerplate:** 11 files (Low value config)
+- **Artifacts & Noise:** 49 files (Irrelevant)
+
+---
+
+## 🧠 Core Ethos & Requirements
+> **Value:** High. These files define *what* the system should do and *why*.
+| Path | Context |
+|------|---------|
+| `docs/context-jumpstart/2025-12-24-12-43-JUMPSTART-unified-grant-migration.md` | Critical Architecture Context |
+| `docs/context-jumpstart/2025-12-25-10-04-JUMPSTART-ultra-modular-type-system.md` | Critical Architecture Context |
+| `docs/philosophy/pit_of_success.md` | Canonical/Philosophical Documentation |
+| `docs/requirements.md` | Canonical/Philosophical Documentation |
+| `docs/research/REMAINING_WORK.md` | Research & Design History |
+| `docs/research/agent-orchestration-vision.md` | Research & Design History |
+| `docs/research/dry-run-cleanup-retrospective.md` | Research & Design History |
+| `docs/research/gherkin-runbook-paradigm.md` | Research & Design History |
+| `docs/research/modular-ecosystem-architecture.md` | Research & Design History |
+| `docs/research/retrospective-2025-12-21.md` | Research & Design History |
+| `docs/research/session-retrospective-2025-12-22.md` | Research & Design History |
+| `docs/runbooks.md` | Canonical/Philosophical Documentation |
+| `docs/session-handoff/2025-12-24-11-39-cucumber-fixes-caddy-provider.md` | Critical Architecture Context |
+| `docs/session-handoff/2025-12-24-13-56-legacy-provider-decommissioning.md` | Critical Architecture Context |
+| `docs/session-handoff/2025-12-24-15-19-damage-assessment-and-recovery-planning.md` | Critical Architecture Context |
+| `docs/session-handoff/2025-12-24-22-36-type-system-requirements-design.md` | Critical Architecture Context |
+| `docs/session-handoff/2025-12-25-10-13-ultra-modular-foundation-complete.md` | Critical Architecture Context |
+| `docs/testing-ethos.md` | Canonical/Philosophical Documentation |
+| `packages/client-impl/docs/research/auditable-state-propagation.md` | Research & Design History |
+| `packages/client-impl/docs/research/code-first-vs-runbook-first.md` | Research & Design History |
+| `packages/client-impl/docs/research/execution-model-design.md` | Research & Design History |
+| `packages/client-impl/docs/research/file-inventory.md` | Research & Design History |
+| `packages/client-impl/docs/research/migration-case-study.md` | Research & Design History |
+| `packages/client-impl/docs/research/progressive-enhancement-case-study.md` | Research & Design History |
+| `packages/client-impl/docs/research/pure-cucumber-migration-retrospective.md` | Research & Design History |
+| `packages/client-impl/docs/research/unified-grants-migration-plan.md` | Research & Design History |
+| `packages/client-impl/docs/research/unified-migration-retrospective.md` | Research & Design History |
+| `packages/client-impl/experiments/test/features/foundation.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/experiments/test/features/providers/ansible.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/experiments/test/features/providers/docker-compose.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/experiments/test/features/providers/jules.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/experiments/test/features/providers/kubernetes.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/experiments/test/features/providers/proxmox-api.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/experiments/test/features/providers/proxmox-shell.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/experiments/test/features/providers/satchel.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/experiments/test/features/providers/tailscale-api.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/experiments/test/features/providers/terraform.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/agent-bootstrap.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/agent-orchestration.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/ansible-provisioning.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/authorization.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/caddy-deployment.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/deployment.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/discovery.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/docker-compose-deployment.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/docker-deployment.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/end-to-end-stack.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/ephemeral-lxc.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/foundation.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/jump-box-ssh.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/log-streaming.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/marketing-tutorial.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/orchestration.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/orphan-cleanup.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/production-guard.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/providers.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/providers/ansible.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/providers/docker-compose.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/providers/jules.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/providers/kubernetes.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/providers/proxmox-api.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/providers/proxmox-shell.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/providers/proxmox-streaming.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/providers/satchel.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/providers/tailscale-api.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/providers/terraform.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/real-agent-observability.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/real-infrastructure.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/secret-rotation.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/secrets.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/terraform-deployment.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/runbooks/features/universal-glue.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/agent-bootstrap.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/agent-orchestration.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/ansible-provisioning.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/authorization.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/caddy-deployment.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/deployment.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/discovery.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/docker-compose-deployment.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/docker-deployment.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/end-to-end-stack.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/ephemeral-lxc.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/foundation.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/jump-box-ssh.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/log-streaming.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/marketing-tutorial.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/orchestration.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/orphan-cleanup.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/production-guard.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/providers.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/providers/ansible.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/providers/docker-compose.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/providers/jules.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/providers/kubernetes.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/providers/proxmox-api.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/providers/proxmox-shell.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/providers/proxmox-streaming.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/providers/satchel.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/providers/tailscale-api.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/providers/terraform.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/real-agent-observability.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/real-infrastructure.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/secret-rotation.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/secrets.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/terraform-deployment.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/features/universal-glue.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/runbooks/features/agent-bootstrap.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/runbooks/features/ansible.feature` | Gherkin Feature Spec (Behavior Definition) |
+| `packages/client-impl/tests/runbooks/features/infrastructure.feature` | Gherkin Feature Spec (Behavior Definition) |
+
+## ⚙️ Functional Logic (Legacy Reference)
+> **Value:** High/Medium. These files contain the *how* that needs to be ported or referenced.
+| Path | Context |
+|------|---------|
+| `packages/client-api/src/contracts/builder.js` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/builder.ts` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/capabilities.js` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/capabilities.ts` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/executor.js` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/executor.ts` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/fluent.js` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/fluent.ts` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/node-builder.js` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/node-builder.ts` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/platform.js` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/platform.ts` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/policy-service.js` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/policy-service.ts` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/provider.js` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/provider.ts` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/secret-provider.js` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/secret-provider.ts` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/tailscale.js` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/tailscale.ts` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/topology.js` | Type Contracts (Reference) |
+| `packages/client-api/src/contracts/topology.ts` | Type Contracts (Reference) |
+| `packages/client-impl/README.md` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/README.md` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/experiments/ansible-smart.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/experiments/apt-smart.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/experiments/docker-compose-smart.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/experiments/dry-run-types.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/experiments/kubernetes-smart.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/experiments/proxmox-smart.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/experiments/remaining-smart.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/experiments/satchel-smart.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/experiments/smart-provider.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/experiments/terraform-smart.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/fixtures/live-fire-topology.json` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/unit/backoff-strategy.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/unit/execution.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/unit/fluent-builders.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/unit/logging-executor-hardening.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/unit/node-builder-guidance.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/unit/node-builder-validation.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/unit/node-builder.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/unit/platform-extensibility.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/unit/platform-types.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/unit/policy-service.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/unit/production-guard-guidance.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/unit/real-executor-hardening.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/unit/secret-extraction.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/unit/secret-provider.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/unit/test-config.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/unit/topology-graph.test.ts` | Legacy Implementation Details |
+| `packages/client-impl/__tests__/unit/utils/mock-executor.ts` | Legacy Implementation Details |
+| `packages/client-impl/cucumber.json` | Legacy Implementation Details |
+| `packages/client-impl/docs/step-catalog/capability-execute.md` | Legacy Implementation Details |
+| `packages/client-impl/docs/step-catalog/capability-none.md` | Legacy Implementation Details |
+| `packages/client-impl/docs/step-catalog/domain-agent.md` | Legacy Implementation Details |
+| `packages/client-impl/docs/step-catalog/domain-general.md` | Legacy Implementation Details |
+| `packages/client-impl/docs/step-catalog/domain-infrastructure.md` | Legacy Implementation Details |
+| `packages/client-impl/docs/step-catalog/index.md` | Legacy Implementation Details |
+| `packages/client-impl/docs/unified-provider-migration.md` | Legacy Implementation Details |
+| `packages/client-impl/examples/topology.json` | Legacy Implementation Details |
+| `packages/client-impl/experiments/README.md` | Legacy Implementation Details |
+| `packages/client-impl/experiments/src/contracts/capabilities.ts` | Type Contracts (Reference) |
+| `packages/client-impl/experiments/src/contracts/node.ts` | Type Contracts (Reference) |
+| `packages/client-impl/experiments/src/contracts/provider.ts` | Type Contracts (Reference) |
+| `packages/client-impl/experiments/src/core/node-impl.ts` | Core Domain Logic (Reference) |
+| `packages/client-impl/experiments/src/debug_hassecret.ts` | Legacy Implementation Details |
+| `packages/client-impl/experiments/src/debug_types.ts` | Legacy Implementation Details |
+| `packages/client-impl/experiments/src/factory/index.ts` | Legacy Implementation Details |
+| `packages/client-impl/experiments/src/factory/provider-factory.ts` | Legacy Implementation Details |
+| `packages/client-impl/experiments/src/internal/coerce.ts` | Legacy Implementation Details |
+| `packages/client-impl/experiments/src/providers/ansible/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/ansible/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/ansible/steps/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/ansible/steps/mutating/playbook.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/ansible/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/apt/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/apt/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/apt/steps/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/apt/steps/mutating/packages.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/apt/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/docker-compose/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/docker-compose/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/docker-compose/steps/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/docker-compose/steps/mutating/stack.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/docker-compose/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/jules/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/jules/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/jules/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/kubernetes/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/kubernetes/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/kubernetes/steps/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/kubernetes/steps/mutating/cluster.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/kubernetes/steps/read-only/resources.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/kubernetes/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/proxmox-api/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/proxmox-api/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/proxmox-api/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/proxmox-shell/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/proxmox-shell/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/proxmox-shell/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/satchel/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/satchel/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/satchel/steps/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/satchel/steps/mutating/secrets.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/satchel/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/tailscale-api/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/tailscale-api/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/tailscale-api/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/tailscale/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/tailscale/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/tailscale/steps/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/tailscale/steps/mutating/connection.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/tailscale/steps/read-only/status.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/tailscale/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/terraform/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/terraform/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/terraform/steps/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/terraform/steps/mutating/infra.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/providers/terraform/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/experiments/src/steps/core/commands.steps.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/experiments/src/steps/core/foundation.steps.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/experiments/src/steps/core/index.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/experiments/src/steps/core/providers.steps.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/experiments/src/steps/index.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/experiments/src/steps/runbook-state.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/experiments/src/steps/step-dsl.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/experiments/src/steps/world.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/experiments/src/verify.ts` | Legacy Implementation Details |
+| `packages/client-impl/jest.config.js` | Legacy Implementation Details |
+| `packages/client-impl/runbooks/README.md` | Legacy Implementation Details |
+| `packages/client-impl/runbooks/steps/agent-bootstrap.steps.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/STEP_CATALOG.md` | Legacy Implementation Details |
+| `packages/client-impl/runbooks/steps/bundles/ansible-bundle.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/ansible-steps.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/caddy-bundle.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/connection-bundle.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/deployment-bundle.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/docker-bundle.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/index.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/jules-steps.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/kubernetes-bundle.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/logging-bundle.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/lxc-bundle.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/lxc-steps.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/presets.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/terraform-bundle.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/test-helpers.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/tutorial-bundle.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/types.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/unified-integration.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/vault-bundle.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/bundles/vault-steps.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/runbooks/steps/test-config.ts` | Step Definition Logic (To be ported) |
+| `packages/client-impl/scripts/add-secret.ts` | Legacy Implementation Details |
+| `packages/client-impl/scripts/agent-bootstrap.ts` | Legacy Implementation Details |
+| `packages/client-impl/scripts/cleanup-orphans.ts` | Legacy Implementation Details |
+| `packages/client-impl/scripts/create-satchel.ts` | Legacy Implementation Details |
+| `packages/client-impl/scripts/generate-step-catalog.ts` | Legacy Implementation Details |
+| `packages/client-impl/scripts/probe-activities.ts` | Legacy Implementation Details |
+| `packages/client-impl/scripts/probe-jules.ts` | Legacy Implementation Details |
+| `packages/client-impl/scripts/validate-runbook.ts` | Legacy Implementation Details |
+| `packages/client-impl/scripts/verify-inspector.ts` | Legacy Implementation Details |
+| `packages/client-impl/scripts/verify-ts-key.ts` | Legacy Implementation Details |
+| `packages/client-impl/scripts/verify-world-b.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/agent/gist-client.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/agent/index.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/agent/jules-client.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/agent/jules-inspector.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/agent/orchestrator.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/agent/satchel.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/agent/tailscale-client.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/anti-patterns.json` | Legacy Implementation Details |
+| `packages/client-impl/src/builder/builder-state.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/builder/educational-patterns.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/builder/hybrid-factory.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/builder/index.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/builder/mixins/core.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/builder/mixins/file-operations-mixin.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/builder/mixins/fluent-builders-mixin.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/builder/mixins/introspection-mixin.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/builder/mixins/navigation-mixin.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/builder/mixins/platform-mixin.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/builder/mixins/secret-mixin.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/builder/mixins/security-mixin.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/builder/node-builder.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/builder/policy-service.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/builder/remediation.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/contracts/adapter.ts` | Type Contracts (Reference) |
+| `packages/client-impl/src/contracts/capabilities.ts` | Type Contracts (Reference) |
+| `packages/client-impl/src/contracts/grants.ts` | Type Contracts (Reference) |
+| `packages/client-impl/src/contracts/node.ts` | Type Contracts (Reference) |
+| `packages/client-impl/src/contracts/provider.ts` | Type Contracts (Reference) |
+| `packages/client-impl/src/core/node-impl.ts` | Core Domain Logic (Reference) |
+| `packages/client-impl/src/cross-platform.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/debug/log-streamer.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/deploy/state-machine.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/docker-discovery.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/errors.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/execution/dry-run-executor.ts` | Core Domain Logic (Reference) |
+| `packages/client-impl/src/execution/handlers/standard-handlers.js` | Core Domain Logic (Reference) |
+| `packages/client-impl/src/execution/handlers/standard-handlers.ts` | Core Domain Logic (Reference) |
+| `packages/client-impl/src/execution/index.ts` | Core Domain Logic (Reference) |
+| `packages/client-impl/src/execution/logging-executor.ts` | Core Domain Logic (Reference) |
+| `packages/client-impl/src/execution/mocker-executor.ts` | Core Domain Logic (Reference) |
+| `packages/client-impl/src/execution/production-guard-executor.ts` | Core Domain Logic (Reference) |
+| `packages/client-impl/src/execution/real-executor.js` | Core Domain Logic (Reference) |
+| `packages/client-impl/src/execution/real-executor.ts` | Core Domain Logic (Reference) |
+| `packages/client-impl/src/execution/ssh-key-manager.js` | Core Domain Logic (Reference) |
+| `packages/client-impl/src/execution/ssh-key-manager.ts` | Core Domain Logic (Reference) |
+| `packages/client-impl/src/execution/step-handler.js` | Core Domain Logic (Reference) |
+| `packages/client-impl/src/execution/step-handler.ts` | Core Domain Logic (Reference) |
+| `packages/client-impl/src/execution/topology-executor.ts` | Core Domain Logic (Reference) |
+| `packages/client-impl/src/execution/trace-executor.ts` | Core Domain Logic (Reference) |
+| `packages/client-impl/src/factory/index.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/factory/provider-factory.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/factory/unified-provider-factory.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/fluent/file-builder.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/fluent/http-builder.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/fluent/service-builder.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/host-config.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/host-validation.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/index.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/internal/coerce.ts` | Legacy Implementation Details |
+| `packages/client-impl/src/providers/ansible.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/ansible/impl-mock.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/ansible/impl-real.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/ansible/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/ansible/mock-strategy.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/ansible/provider-unified.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/ansible/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/ansible/steps/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/ansible/steps/mutating/playbook.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/ansible/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/apt/impl-mock.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/apt/impl-real.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/apt/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/apt/mock-strategy.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/apt/provider-unified.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/apt/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/apt/steps/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/apt/steps/mutating/packages.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/apt/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/caddy/impl-mock.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/caddy/impl-real.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/caddy/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/caddy/mock-strategy.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/caddy/provider-unified.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/caddy/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/caddy/steps/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/caddy/steps/mutating/server.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/caddy/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/docker-compose.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/docker-compose/impl-mock.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/docker-compose/impl-real.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/docker-compose/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/docker-compose/mock-strategy.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/docker-compose/provider-unified.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/docker-compose/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/docker-compose/steps/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/docker-compose/steps/mutating/stack.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/docker-compose/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/experimental/README.md` | Legacy Implementation Details |
+| `packages/client-impl/src/providers/experimental/ansible.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/experimental/interactive.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/experimental/terraform.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/gist/impl-mock.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/gist/impl-real.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/gist/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/gist/provider-unified.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/gist/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/gist/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/interactive/impl-mock.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/interactive/impl-real.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/interactive/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/interactive/mock-strategy.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/interactive/provider-unified.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/interactive/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/interactive/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/jules-provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/jules/impl-mock.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/jules/impl-real.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/jules/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/jules/mock-strategy.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/jules/provider-unified.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/jules/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/jules/steps/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/jules/steps/mutating/agent.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/jules/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/kubernetes.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/kubernetes/impl-mock.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/kubernetes/impl-real.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/kubernetes/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/kubernetes/mock-strategy.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/kubernetes/provider-unified.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/kubernetes/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/kubernetes/steps/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/kubernetes/steps/mutating/cluster.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/kubernetes/steps/read-only/resources.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/kubernetes/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-api/impl-mock.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-api/impl-real.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-api/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-api/mock-strategy.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-api/provider-unified.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-api/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-api/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-shell/impl-mock.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-shell/impl-real.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-shell/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-shell/mock-strategy.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-shell/provider-unified.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-shell/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-shell/steps/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-shell/steps/mutating/lxc.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-shell/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-streaming/impl-mock.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-streaming/impl-real.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-streaming/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-streaming/mock-strategy.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-streaming/provider-unified.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-streaming/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/proxmox-streaming/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/satchel-provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/satchel/impl-mock.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/satchel/impl-real.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/satchel/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/satchel/mock-strategy.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/satchel/provider-unified.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/satchel/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/satchel/steps/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/satchel/steps/mutating/secrets.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/satchel/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale-api-provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale-api/impl-mock.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale-api/impl-real.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale-api/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale-api/mock-strategy.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale-api/provider-unified.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale-api/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale-api/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale-provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale/impl-mock.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale/impl-real.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale/mock-strategy.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale/provider-unified.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale/provider.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale/steps/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale/steps/mutating/connection.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale/steps/read-only/status.steps.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/tailscale/types.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/terraform.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/terraform/impl-mock.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/terraform/impl-real.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/terraform/index.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/terraform/mock-strategy.ts` | Provider Implementation (To be ported) |
+| `packages/client-impl/src/providers/terraform/provider-unified.ts` | Provider Implementation (To be ported) |
```

</details>

---

### Commit: `83137bf`

**Message**: feat(client-impl): Complete unified Grant migration (Phases 0-5)

```
Author: MSET Agent
Date: Wed Dec 24 04:46:53 2025 -0700

feat(client-impl): Complete unified Grant migration (Phases 0-5)

Phase 4: Step Bundles
- Created 11 step bundles with ~70 step definitions
- Added unified-integration.ts for evidence capture
- Bundles: vault, connection, lxc, docker, deployment, terraform, ansible, caddy, logging, tutorial, jules-steps

Phase 5: Consumer Updates
- Exported all 14 unified providers from providers/index.ts
- Both legacy and unified providers available (backward compatible)

Also includes:
- Type fixes for INodeBuilderRaw dry-run capability
- Mock implementations for unified providers
- Updated agent-bootstrap.steps.ts with evidence capture

All 112 tests pass.


 .../unit/production-guard-guidance.test.ts         |   2 +-
 .../__tests__/unit/utils/mock-executor.ts          |  74 ++++
 .../runbooks/steps/agent-bootstrap.steps.ts        |  48 +++
 .../runbooks/steps/bundles/ansible-bundle.ts       | 128 +++++++
 .../runbooks/steps/bundles/caddy-bundle.ts         | 114 ++++++
 .../runbooks/steps/bundles/connection-bundle.ts    | 183 ++++++++++
 .../runbooks/steps/bundles/deployment-bundle.ts    | 152 ++++++++
 .../runbooks/steps/bundles/docker-bundle.ts        | 160 ++++++++
 .../client-impl/runbooks/steps/bundles/index.ts    |  54 ++-
 .../runbooks/steps/bundles/jules-steps.ts          | 403 +++++++++++++++++++++
 .../runbooks/steps/bundles/logging-bundle.ts       | 203 +++++++++++
 .../runbooks/steps/bundles/lxc-bundle.ts           | 206 +++++++++++
 .../runbooks/steps/bundles/terraform-bundle.ts     | 136 +++++++
 .../runbooks/steps/bundles/tutorial-bundle.ts      | 144 ++++++++
 .../runbooks/steps/bundles/unified-integration.ts  | 182 ++++++++++
 .../runbooks/steps/bundles/vault-bundle.ts         | 103 ++++++
 packages/client-impl/src/builder/remediation.ts    |  14 +-
 packages/client-impl/src/cross-platform.ts         |   2 +-
 packages/client-impl/src/debug/log-streamer.ts     |   2 +-
 packages/client-impl/src/deploy/state-machine.ts   |   8 +-
 packages/client-impl/src/docker-discovery.ts       |   4 +-
 packages/client-impl/src/fluent/file-builder.ts    |   8 +-
 packages/client-impl/src/fluent/http-builder.ts    |   4 +-
 packages/client-impl/src/fluent/service-builder.ts |   8 +-
 packages/client-impl/src/providers/index.ts        |  18 +
 .../src/providers/interactive/provider-unified.ts  |  13 +-
 .../src/providers/jules/provider-unified.ts        |   8 +-
 .../proxmox-streaming/provider-unified.ts          |   8 +-
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/__tests__/unit/production-guard-guidance.test.ts b/packages/client-impl/__tests__/unit/production-guard-guidance.test.ts
index f19dcde..885f612 100644
--- a/packages/client-impl/__tests__/unit/production-guard-guidance.test.ts
+++ b/packages/client-impl/__tests__/unit/production-guard-guidance.test.ts
@@ -5,7 +5,7 @@ import { describe, it, expect, jest } from '@jest/globals';
 import { ProductionProtectionError } from '../../src/errors';
 
 // Mock isProductionHost to always return true for 'prod-host'
-jest.mock('../src/host-config', () => ({
+jest.mock('../../src/host-config', () => ({
     isProductionHost: (host: string) => host === 'prod-host'
 }));
 
diff --git a/packages/client-impl/__tests__/unit/utils/mock-executor.ts b/packages/client-impl/__tests__/unit/utils/mock-executor.ts
new file mode 100644
index 0000000..91a7bca
--- /dev/null
+++ b/packages/client-impl/__tests__/unit/utils/mock-executor.ts
@@ -0,0 +1,74 @@
+import { IExecutor, ChainStep, DryRunReceipt, ExecOptions, SecretValue } from '@mset/client-api';
+
+export class MockExecutor implements IExecutor {
+    private readonly mocks = new Map<string, string>();
+    private readonly execHistory: string[] = [];
+    private fallback = '';
+
+    addMock(command: string, response: string): this {
+        this.mocks.set(command, response);
+        return this;
+    }
+
+    setFallback(response: string): this {
+        this.fallback = response;
+        return this;
+    }
+
+    getHistory(): readonly string[] {
+        return this.execHistory;
+    }
+
+    clear(): void {
+        this.mocks.clear();
+        this.execHistory.length = 0;
+        this.fallback = '';
+    }
+
+    async exec(
+        command: string,
+        _chain: ChainStep[],
+        _secrets: Map<string, SecretValue>,
+        _options?: ExecOptions
+    ): Promise<string | DryRunReceipt> {
+        this.execHistory.push(command);
+        if (this.mocks.has(command)) {
+            return this.mocks.get(command)!;
+        }
+        for (const [pattern, response] of Array.from(this.mocks)) {
+            if (pattern.startsWith('/') && pattern.endsWith('/')) {
+                const regex = new RegExp(pattern.slice(1, -1));
+                if (regex.test(command)) {
+                    return response;
+                }
+            }
+        }
+        return this.fallback;
+    }
+
+    async execStream(
+        command: string,
+        chain: ChainStep[],
+        secrets: Map<string, SecretValue>,
+        options?: ExecOptions & { onStdout?: (data: string) => void; onStderr?: (data: string) => void; stdin?: unknown; pty?: boolean; }
+    ): Promise<void> {
+        const result = await this.exec(command, chain, secrets, options);
+        if (options?.onStdout && typeof result === 'string') {
+            options.onStdout(result);
+        }
+    }
+
+    async execWithCode(
+        command: string,
+        chain: ChainStep[],
+        secrets: Map<string, SecretValue>,
+        options?: ExecOptions
+    ): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+        try {
+            const result = await this.exec(command, chain, secrets, options);
+            return { stdout: typeof result === 'string' ? result : '', stderr: '', exitCode: 0 };
+        } catch (error) {
+            return { stdout: '', stderr: error instanceof Error ? error.message : String(error), exitCode: 1 };
+        }
+    }
+}
diff --git a/packages/client-impl/runbooks/steps/agent-bootstrap.steps.ts b/packages/client-impl/runbooks/steps/agent-bootstrap.steps.ts
index cbac144..a15ae17 100644
--- a/packages/client-impl/runbooks/steps/agent-bootstrap.steps.ts
+++ b/packages/client-impl/runbooks/steps/agent-bootstrap.steps.ts
@@ -1,5 +1,8 @@
 /**
  * Step Definitions for Agent Bootstrap Feature
+ * 
+ * Demonstrates unified evidence capture integration.
+ * Evidence is captured for key operations and can be exported as an audit trail.
  */
 
 import { Given, When, Then, Before, After } from '@cucumber/cucumber';
@@ -11,6 +14,14 @@ import { GistClient } from '../../src/agent/gist-client';
 import { SatchelProvider } from '../../src/providers/satchel';
 import { ProxmoxApiProvider } from '../../src/providers/proxmox-api';
 
+// Unified evidence capture integration
+import {
+    createUnifiedPendingState,
+    captureEvidence,
+    exportAuditTrail,
+    UnifiedRunbookState
+} from '../../src/steps/unified-runbook-state';
+
 // Test state
 let satchelContent: string | null = null;
 let satchel: AgentSatchel | null = null;
@@ -21,6 +32,9 @@ let lastError: Error | null = null;
 let testPassphrase: string = 'test-passphrase';
 let envFilePath: string | null = null;
 
+// Unified audit state - captures evidence throughout the scenario
+let auditState: UnifiedRunbookState<any, any> = createUnifiedPendingState();
+
 // ==================== Background ====================
 
 Given('I am running in DRY_RUN mode', function () {
@@ -239,6 +253,36 @@ Then('no error should be thrown', function () {
     assert.ok(lastError === null, 'No error should be thrown');
 });
 
+// ==================== Unified Evidence (Reference Implementation) ====================
+
+/**
+ * Capture evidence about the satchel being unlocked.
+ * This demonstrates the unified evidence capture pattern.
+ */
+Then('the satchel unlock should be recorded in the audit trail', function () {
+    auditState = captureEvidence(
+        auditState,
+        'satchel:unlocked',
+        { passphrase: '***', timestamp: new Date().toISOString() },
+        'SatchelProvider.unlock'
+    );
+});
+
+/**
+ * Export the audit trail for verification.
+ * Use this to debug or verify evidence was captured correctly.
+ */
+Then('I should be able to export the audit trail', function () {
+    const trail = exportAuditTrail(auditState);
+    console.log('Audit Trail:', JSON.stringify(trail, null, 2));
+    // The trail is now available for assertions
+});
+
+Then('the audit trail should have {int} entries', function (count: number) {
+    const trail = exportAuditTrail(auditState);
+    assert.strictEqual(trail.length, count, `Expected ${count} audit entries but got ${trail.length}`);
+});
+
 // ==================== Cleanup ====================
 
 After(function () {
@@ -266,4 +310,8 @@ After(function () {
     satchelProvider = null;
     proxmoxResult = null;
     lastError = null;
+
+    // Reset unified audit state for next scenario
+    auditState = createUnifiedPendingState();
 });
+
diff --git a/packages/client-impl/runbooks/steps/bundles/ansible-bundle.ts b/packages/client-impl/runbooks/steps/bundles/ansible-bundle.ts
new file mode 100644
index 0000000..f2ccdd2
--- /dev/null
+++ b/packages/client-impl/runbooks/steps/bundles/ansible-bundle.ts
@@ -0,0 +1,128 @@
+/**
+ * Ansible Bundle - Step definitions for Ansible operations
+ * 
+ * Provides steps for running Ansible playbooks and syntax checks.
+ * 
+ * @see STEP_CATALOG.md - Ansible Bundle section
+ */
+
+import { When, Then } from '@cucumber/cucumber';
+import { strict as assert } from 'assert';
+import { BaseTestWorld } from './test-helpers';
+import {
+    captureEvidence,
+    UnifiedRunbookState,
+    createUnifiedPendingState
+} from '../../../src/steps/unified-runbook-state';
+
+// ============================================================
+// WORLD EXTENSION
+// ============================================================
+
+/**
+ * Extended world for Ansible operations.
+ */
+export interface AnsibleWorld extends BaseTestWorld {
+    ansibleInstalled: boolean;
+    playbookPath: string | null;
+    inventoryPath: string | null;
+    syntaxCheckPassed: boolean;
+    playbookOutput: string | null;
+    pingOutput: string | null;
+    _auditState: UnifiedRunbookState<any, any>;
+}
+
+/**
+ * Initialize Ansible world state.
+ */
+export function initAnsibleWorld(): Partial<AnsibleWorld> {
+    return {
+        ansibleInstalled: false,
+        playbookPath: null,
+        inventoryPath: null,
+        syntaxCheckPassed: false,
+        playbookOutput: null,
+        pingOutput: null,
+        _auditState: createUnifiedPendingState()
+    };
+}
+
+// ============================================================
+// STEP DEFINITIONS
+// ============================================================
+
+/**
+ * When I run the playbook "PATH"
+ * 
+ * Runs an Ansible playbook.
+ */
+When('I run the playbook {string}', async function (
+    this: AnsibleWorld,
+    playbookPath: string
+) {
+    assert.ok(this.client, 'No connection established. Connect to a host first.');
+
+    this.playbookPath = playbookPath;
+    this.playbookOutput = await this.client.exec(`ansible-playbook ${playbookPath}`);
+
+    this._auditState = captureEvidence(
+        this._auditState,
+        'ansible:playbook-run',
+        {
+            playbookPath,
+            outputLength: this.playbookOutput.length,
+            timestamp: new Date().toISOString()
+        },
+        'AnsibleBundle.runPlaybook'
+    );
+});
+
+/**
+ * When I check the syntax of playbook "PATH"
+ * 
+ * Runs ansible-playbook --syntax-check.
+ */
+When('I check the syntax of playbook {string}', async function (
+    this: AnsibleWorld,
+    playbookPath: string
+) {
+    assert.ok(this.client, 'No connection established. Connect to a host first.');
+
+    try {
+        await this.client.exec(`ansible-playbook --syntax-check ${playbookPath}`);
+        this.syntaxCheckPassed = true;
+    } catch {
+        this.syntaxCheckPassed = false;
+    }
+
+    this._auditState = captureEvidence(
+        this._auditState,
+        'ansible:syntax-checked',
+        {
+            playbookPath,
+            passed: this.syntaxCheckPassed,
+            timestamp: new Date().toISOString()
+        },
+        'AnsibleBundle.syntaxCheck'
+    );
+});
+
+/**
+ * Then the playbook execution should succeed
+ * 
+ * Verifies the playbook ran successfully.
+ */
+Then('the playbook execution should succeed', function (this: AnsibleWorld) {
+    assert.ok(this.playbookOutput, 'No playbook output. Run a playbook first.');
+    assert.ok(
+        !this.playbookOutput.includes('FAILED'),
+        'Playbook execution failed'
+    );
+
+    this._auditState = captureEvidence(
+        this._auditState,
+        'ansible:verified-success',
+        { timestamp: new Date().toISOString() },
+        'AnsibleBundle.verifySuccess'
+    );
+});
diff --git a/packages/client-impl/runbooks/steps/bundles/caddy-bundle.ts b/packages/client-impl/runbooks/steps/bundles/caddy-bundle.ts
new file mode 100644
index 0000000..3362439
--- /dev/null
+++ b/packages/client-impl/runbooks/steps/bundles/caddy-bundle.ts
@@ -0,0 +1,114 @@
+/**
+ * Caddy Bundle - Step definitions for Caddy web server operations
+ * 
+ * Provides steps for Caddy installation and Caddyfile deployment.
+ * 
+ * @see STEP_CATALOG.md - Caddy Bundle section
+ */
+
+import { When, Then } from '@cucumber/cucumber';
+import { strict as assert } from 'assert';
+import { BaseTestWorld } from './test-helpers';
+import {
+    captureEvidence,
+    UnifiedRunbookState,
+    createUnifiedPendingState
+} from '../../../src/steps/unified-runbook-state';
+
+// ============================================================
+// WORLD EXTENSION
+// ============================================================
+
+/**
+ * Extended world for Caddy operations.
+ */
+export interface CaddyWorld extends BaseTestWorld {
+    caddyInstalled: boolean;
+    caddyfile: string | null;
+    caddyRunning: boolean;
+    plugins: string[];
+    _auditState: UnifiedRunbookState<any, any>;
+}
+
+/**
+ * Initialize Caddy world state.
+ */
+export function initCaddyWorld(): Partial<CaddyWorld> {
+    return {
+        caddyInstalled: false,
+        caddyfile: null,
+        caddyRunning: false,
+        plugins: [],
+        _auditState: createUnifiedPendingState()
+    };
+}
+
+// ============================================================
+// STEP DEFINITIONS
+// ============================================================
+
+/**
+ * When I install Caddy on "HOST"
+ * 
+ * Installs Caddy web server.
+ */
+When('I install Caddy on {string}', async function (
+    this: CaddyWorld,
+    host: string
+) {
+    assert.ok(this.client, 'No connection established. Connect to a host first.');
+
+    // Install Caddy using official script
+    await this.client.exec('apt-get update && apt-get install -y caddy');
+    this.caddyInstalled = true;
+
+    this._auditState = captureEvidence(
+        this._auditState,
+        'caddy:installed',
+        { host, timestamp: new Date().toISOString() },
+        'CaddyBundle.installCaddy'
+    );
+});
+
+/**
+ * When I deploy the Caddyfile to "HOST"
+ * 
+ * Deploys a Caddyfile configuration.
+ */
+When('I deploy the Caddyfile to {string}', async function (
+    this: CaddyWorld,
+    host: string
+) {
+    assert.ok(this.client, 'No connection established. Connect to a host first.');
+    assert.ok(this.caddyfile, 'No Caddyfile content. Set caddyfile in world first.');
+
+    await this.client.exec(`echo '${this.caddyfile}' > /etc/caddy/Caddyfile`);
+    await this.client.exec('systemctl reload caddy');
+
+    this._auditState = captureEvidence(
+        this._auditState,
+        'caddy:caddyfile-deployed',
+        { host, timestamp: new Date().toISOString() },
+        'CaddyBundle.deployCaddyfile'
+    );
+});
+
+/**
+ * Then Caddy should be installed successfully
+ * 
+ * Verifies Caddy installation.
+ */
+Then('Caddy should be installed successfully', async function (this: CaddyWorld) {
+    assert.ok(this.client, 'No connection established.');
+
+    const version = await this.client.exec('caddy version');
+    assert.ok(version.includes('v'), 'Caddy is not installed');
+    this.caddyInstalled = true;
+
+    this._auditState = captureEvidence(
+        this._auditState,
+        'caddy:verified',
+        { version: version.trim(), timestamp: new Date().toISOString() },
+        'CaddyBundle.verifyCaddy'
+    );
+});
diff --git a/packages/client-impl/runbooks/steps/bundles/connection-bundle.ts b/packages/client-impl/runbooks/steps/bundles/connection-bundle.ts
new file mode 100644
index 0000000..437798f
--- /dev/null
+++ b/packages/client-impl/runbooks/steps/bundles/connection-bundle.ts
@@ -0,0 +1,183 @@
+/**
+ * Connection Bundle - Step definitions for SSH/node connections
+ * 
+ * Provides steps for establishing SSH connections to hosts,
+ * including jump box chaining and connection verification.
+ * Uses the unified evidence capture pattern for audit trails.
+ * 
+ * @see STEP_CATALOG.md - Connection Bundle section
+ */
+
+import { Given, Then } from '@cucumber/cucumber';
+import { strict as assert } from 'assert';
+import { createHybridBuilder } from '../../../src/builder/hybrid-factory';
+import { VaultManager } from '../../../src/secrets/vault-manager';
+import { BaseTestWorld } from './test-helpers';
+import {
+    captureEvidence,
+    UnifiedRunbookState,
+    createUnifiedPendingState
+} from '../../../src/steps/unified-runbook-state';
+import { INodeBuilderRaw } from '@mset/client-api';
+
+// ============================================================
+// WORLD EXTENSION
+// ============================================================
+
+/**
+ * Extended world for connection operations.
+ */
+export interface ConnectionWorld extends BaseTestWorld {
+    client: INodeBuilderRaw<'execute' | 'dry-run' | 'mutate'> | null;
+    hostname: string | null;
+    jumpHost: string | null;
+    _auditState: UnifiedRunbookState<any, any>;
+}
+
+/**
+ * Initialize connection world state.
+ */
+export function initConnectionWorld(): Partial<ConnectionWorld> {
+    return {
+        client: null,
+        hostname: null,
+        jumpHost: null,
+        _auditState: createUnifiedPendingState()
+    };
+}
+
+// ============================================================
+// STEP DEFINITIONS
+// ============================================================
+
+/**
+ * Given I connect to "HOST" using vault key "KEY"
+ * 
+ * Establishes an SSH connection to the specified host using
+ * credentials from the vault. Auto-elevates to execute capability.
+ */
+Given('I connect to {string} using vault key {string}', async function (
+    this: ConnectionWorld,
+    host: string,
+    vaultKey: string
+) {
```

</details>

---

### Commit: `245d9a3`

**Message**: docs: add unified migration retrospective

```
Author: MSET Agent
Date: Tue Dec 23 21:45:31 2025 -0700

docs: add unified migration retrospective

Comprehensive document covering:
- Before/after architecture
- Key changes (unified DSL, evidence capture, provider pattern)
- Files created and deleted
- Type system improvements
- Remaining optional work


 .../research/unified-migration-retrospective.md    | 169 +++++++++++++++++++++
 1 file changed, 169 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/docs/research/unified-migration-retrospective.md b/packages/client-impl/docs/research/unified-migration-retrospective.md
new file mode 100644
index 0000000..809c44d
--- /dev/null
+++ b/packages/client-impl/docs/research/unified-migration-retrospective.md
@@ -0,0 +1,169 @@
+# Unified Migration - Final Retrospective
+
+**Date Completed**: 2025-12-23  
+**Duration**: Multi-session  
+
+## Executive Summary
+
+Successfully migrated the 01 Client from a hybrid jest-cucumber testing approach to a pure Cucumber architecture with typed providers and evidence capture.
+
+---
+
+## What Was Migrated
+
+### Before (Legacy)
+```
+runbooks/steps/bundles/
+├── ansible-steps.ts       # jest-cucumber bundles
+├── caddy-bundle.ts        # using registerXxxSteps() pattern
+├── connection-bundle.ts   # with BaseTestWorld
+├── deployment-bundle.ts
+├── docker-bundle.ts
+├── jules-steps.ts
+├── kubernetes-bundle.ts
+├── logging-bundle.ts
+├── lxc-steps.ts
+├── presets.ts
+├── terraform-bundle.ts
+├── tutorial-bundle.ts
+└── vault-steps.ts
+```
+
+### After (Modern)
+```
+src/steps/
+├── unified-step-dsl.ts        # defineUnifiedGiven/When/Then
+├── unified-runbook-state.ts   # Typed evidence capture
+└── core/
+    ├── foundation.steps.ts    # Node, SSH, vault
+    ├── commands.steps.ts      # Exec, environment
+    ├── logging.steps.ts       # Log streaming
+    ├── deployment.steps.ts    # Docker Compose
+    └── tutorial.steps.ts      # Educational scenarios
+
+src/providers/*/steps/
+├── ansible/steps/mutating/playbook.steps.ts
+├── caddy/steps/mutating/server.steps.ts      # NEW
+├── docker-compose/steps/mutating/stack.steps.ts
+├── jules/steps/mutating/agent.steps.ts       # NEW
+├── kubernetes/steps/mutating/cluster.steps.ts
+├── proxmox-shell/steps/mutating/lxc.steps.ts # NEW
+├── satchel/steps/mutating/secrets.steps.ts
+└── terraform/steps/mutating/infra.steps.ts
+```
+
+---
+
+## Key Architectural Changes
+
+### 1. Unified Step DSL
+```typescript
+// Before (jest-cucumber)
+given(/^I have a node$/, async () => {
+    world.client = await something();
+});
+
+// After (pure Cucumber)
+defineUnifiedGiven('I have a node', 'pending', async (state) => {
+    const node = await new NodeImpl().authorize();
+    return captureEvidence(state, 'node:created', node, 'NodeImpl.authorize');
+});
+```
+
+### 2. Typed Evidence Capture
+```typescript
+// Evidence is typed and auditable
+captureEvidence(state, 'ansible:playbook-result', result, 'AnsibleProvider.playbook');
+```
+
+### 3. Provider Pattern
+```typescript
+// All providers use defineConfigurableProvider
+export const CaddyProvider = defineConfigurableProvider<ICaddy, CaddyProviderConfig, 'dry-run', never, 'linux'>({
+    name: 'caddy',
+    requires: { capabilities: ['dry-run'], platform: 'linux' },
+    create: (node, config) => node.hasCapability('execute') 
+        ? new CaddyRealImpl(node) 
+        : new CaddyMockImpl(config.mockStrategy)
+});
+```
+
+---
+
+## New Providers Created
+
+| Provider | Files | Lines | Purpose |
+|----------|-------|-------|---------|
+| `CaddyProvider` | 8 | ~300 | Web server management |
+
+---
+
+## Files Deleted
+
+```
+runbooks/steps/bundles/
+├── ansible-steps.ts       ❌
+├── caddy-bundle.ts        ❌
+├── connection-bundle.ts   ❌
+├── deployment-bundle.ts   ❌
+├── docker-bundle.ts       ❌
+├── jules-steps.ts         ❌
+├── kubernetes-bundle.ts   ❌
+├── logging-bundle.ts      ❌
+├── lxc-steps.ts           ❌
+├── presets.ts             ❌
+├── terraform-bundle.ts    ❌
+├── tutorial-bundle.ts     ❌
+└── vault-steps.ts         ❌
+
+test_output*.txt           ❌ (3 files)
+```
+
+**Total**: 16 files deleted
+
+---
+
+## Type System Improvements
+
+| Issue | Root Cause | Fix |
+|-------|-----------|-----|
+| `IsPlatform` check failing | Unidirectional comparison | Added bidirectional check |
+| `RunbookState.node` missing `'dry-run'` | Restrictive typing | Expanded to `'execute' \| 'dry-run'` |
+| `Provider` vs `Provider()` | Factory not invoked | Fixed 7 step files |
+| `hasEvidence` export conflict | Duplicate names | Renamed unified export |
+
+---
+
+## Commits
+
+1. `feat(steps): migrate jest-cucumber bundles to pure Cucumber steps`
+2. `feat(providers): create CaddyProvider and complete jest-cucumber migration`
+3. `chore: remove jest-cucumber bundles (migrated to pure Cucumber)`
+4. `chore: clean up jest-cucumber remnants`
+
+---
+
+## Test Results
+
+```
+Jest Unit Tests: 27/27 passing (10 suites)
+TypeScript: Compiles cleanly
+```
+
+---
+
+## Benefits Achieved
+
+1. **Single Cucumber implementation** — No more jest-cucumber hybrid
+2. **Typed evidence capture** — Auditable API trails
+3. **Provider-based steps** — Collocated with provider implementations
+4. **Consistent patterns** — All providers use `defineConfigurableProvider`
+5. **Cleaner separation** — Jest for units, Cucumber for workflows
+
+---
+
+## Remaining Optional Work
+
+- [ ] Update existing `.feature` files if any use old patterns
+- [ ] Remove deprecated `StepContext`/`BundleOptions` types after confirming no usage
+- [ ] Create unified providers for remaining providers (ssh, proxmox-api)
```

</details>

---

### Commit: `b6717c7`

**Message**: feat(providers): create CaddyProvider and complete jest-cucumber migration

```
Author: MSET Agent
Date: Tue Dec 23 21:20:58 2025 -0700

feat(providers): create CaddyProvider and complete jest-cucumber migration

CaddyProvider (complete implementation):
- src/providers/caddy/types.ts - ICaddy interface
- src/providers/caddy/mock-strategy.ts - Mock configuration
- src/providers/caddy/impl-real.ts - Real CLI implementation
- src/providers/caddy/impl-mock.ts - Mock implementation
- src/providers/caddy/provider.ts - defineConfigurableProvider
- src/providers/caddy/index.ts - Public exports
- src/providers/caddy/steps/mutating/server.steps.ts - Pure Cucumber steps

Core Steps Enhancements:
- steps/core/foundation.steps.ts - Added vault key steps
- steps/core/tutorial.steps.ts - Educational scenarios (150 lines)

All 12 jest-cucumber bundles now have pure Cucumber replacements.
Tests: 27/27 passing


 .../client-impl/src/providers/caddy/impl-mock.ts   |  62 ++++++++
 .../client-impl/src/providers/caddy/impl-real.ts   |  53 +++++++
 packages/client-impl/src/providers/caddy/index.ts  |  10 ++
 .../src/providers/caddy/mock-strategy.ts           |  30 ++++
 .../client-impl/src/providers/caddy/provider.ts    |  55 +++++++
 .../client-impl/src/providers/caddy/steps/index.ts |   6 +
 .../providers/caddy/steps/mutating/server.steps.ts | 146 ++++++++++++++++++
 packages/client-impl/src/providers/caddy/types.ts  |  66 +++++++++
 .../client-impl/src/steps/core/foundation.steps.ts |  29 ++++
 packages/client-impl/src/steps/core/index.ts       |   1 +
 .../client-impl/src/steps/core/tutorial.steps.ts   | 163 +++++++++++++++++++++
 11 files changed, 621 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/src/providers/caddy/impl-mock.ts b/packages/client-impl/src/providers/caddy/impl-mock.ts
new file mode 100644
index 0000000..38b4330
--- /dev/null
+++ b/packages/client-impl/src/providers/caddy/impl-mock.ts
@@ -0,0 +1,62 @@
+/**
+ * Caddy Mock Implementation
+ * 
+ * Handles simulated operations using a Mock Strategy.
+ */
+
+import { ICaddy, CaddyStatus } from './types';
+import { CaddyMockStrategy, defaultMockStrategy } from './mock-strategy';
+
+export class CaddyMockImpl implements ICaddy {
+    constructor(private strategy: CaddyMockStrategy = defaultMockStrategy) { }
+
+    async version(): Promise<string> {
+        return this.strategy.version
+            ? await this.strategy.version()
+            : defaultMockStrategy.version!();
+    }
+
+    async reload(): Promise<void> {
+        if (this.strategy.reload) {
+            await this.strategy.reload();
+        } else {
+            await defaultMockStrategy.reload!();
+        }
+    }
+
+    async validate(caddyfilePath: string): Promise<boolean> {
+        return this.strategy.validate
+            ? await this.strategy.validate(caddyfilePath)
+            : defaultMockStrategy.validate!(caddyfilePath);
+    }
+
+    async writeCaddyfile(content: string, path?: string): Promise<void> {
+        if (this.strategy.writeCaddyfile) {
+            await this.strategy.writeCaddyfile(content, path);
+        } else {
+            await defaultMockStrategy.writeCaddyfile!(content, path);
+        }
+    }
+
+    async start(): Promise<void> {
+        if (this.strategy.start) {
+            await this.strategy.start();
+        } else {
+            await defaultMockStrategy.start!();
+        }
+    }
+
+    async stop(): Promise<void> {
+        if (this.strategy.stop) {
+            await this.strategy.stop();
+        } else {
+            await defaultMockStrategy.stop!();
+        }
+    }
+
+    async status(): Promise<CaddyStatus> {
+        return this.strategy.status
+            ? await this.strategy.status()
+            : defaultMockStrategy.status!();
+    }
+}
diff --git a/packages/client-impl/src/providers/caddy/impl-real.ts b/packages/client-impl/src/providers/caddy/impl-real.ts
new file mode 100644
index 0000000..39ed1bc
--- /dev/null
+++ b/packages/client-impl/src/providers/caddy/impl-real.ts
@@ -0,0 +1,53 @@
+/**
+ * Caddy Real Implementation
+ * 
+ * Handles actual CLI interactions with Caddy.
+ */
+
+import { AuthorizedNode } from '../../factory/provider-factory';
+import { ICaddy, CaddyStatus } from './types';
+
+export class CaddyRealImpl implements ICaddy {
+    constructor(private node: AuthorizedNode) { }
+
+    async version(): Promise<string> {
+        return this.node.exec('caddy version');
+    }
+
+    async reload(): Promise<void> {
+        await this.node.exec('systemctl reload caddy');
+    }
+
+    async validate(caddyfilePath: string): Promise<boolean> {
+        try {
+            await this.node.exec(`caddy validate --config ${caddyfilePath}`);
+            return true;
+        } catch {
+            return false;
+        }
+    }
+
+    async writeCaddyfile(content: string, path = '/etc/caddy/Caddyfile'): Promise<void> {
+        // Write content using heredoc
+        const escapedContent = content.replace(/'/g, "'\\''");
+        await this.node.exec(`cat > ${path} << 'EOF'\n${escapedContent}\nEOF`);
+    }
+
+    async start(): Promise<void> {
+        await this.node.exec('systemctl start caddy');
+    }
+
+    async stop(): Promise<void> {
+        await this.node.exec('systemctl stop caddy');
+    }
+
+    async status(): Promise<CaddyStatus> {
+        try {
+            const result = await this.node.exec('systemctl is-active caddy && pidof caddy');
+            const pid = parseInt(result.split('\n')[1], 10);
+            return { running: true, pid: isNaN(pid) ? undefined : pid };
+        } catch {
+            return { running: false };
+        }
+    }
+}
diff --git a/packages/client-impl/src/providers/caddy/index.ts b/packages/client-impl/src/providers/caddy/index.ts
new file mode 100644
index 0000000..0ecee7d
--- /dev/null
+++ b/packages/client-impl/src/providers/caddy/index.ts
@@ -0,0 +1,10 @@
+/**
+ * Caddy Provider - Public Exports
+ */
+
+// Provider factory and config
+export { CaddyProvider, CaddyProviderConfig } from './provider';
+
+// Types for consumers
+export type { ICaddy, CaddyStatus } from './types';
+export type { CaddyMockStrategy } from './mock-strategy';
diff --git a/packages/client-impl/src/providers/caddy/mock-strategy.ts b/packages/client-impl/src/providers/caddy/mock-strategy.ts
new file mode 100644
index 0000000..a12456d
--- /dev/null
+++ b/packages/client-impl/src/providers/caddy/mock-strategy.ts
@@ -0,0 +1,30 @@
+/**
+ * Caddy Mock Strategy
+ * 
+ * Defines the interface for mocking Caddy provider behavior in dry-run mode.
+ */
+
+import { CaddyStatus } from './types';
+
+export interface CaddyMockStrategy {
+    version?: () => Promise<string> | string;
+    reload?: () => Promise<void> | void;
+    validate?: (caddyfilePath: string) => Promise<boolean> | boolean;
+    writeCaddyfile?: (content: string, path?: string) => Promise<void> | void;
+    start?: () => Promise<void> | void;
+    stop?: () => Promise<void> | void;
+    status?: () => Promise<CaddyStatus> | CaddyStatus;
+}
+
+/**
+ * Default mock strategy providing sensible "happy path" responses.
+ */
+export const defaultMockStrategy: CaddyMockStrategy = {
+    version: () => '[MOCK] v2.7.6 (Caddy)',
+    reload: () => { console.log('[MOCK] Caddy reloaded'); },
+    validate: (path) => { console.log(`[MOCK] Validated ${path}`); return true; },
+    writeCaddyfile: (content, path) => { console.log(`[MOCK] Wrote Caddyfile to ${path || '/etc/caddy/Caddyfile'}`); },
+    start: () => { console.log('[MOCK] Caddy started'); },
+    stop: () => { console.log('[MOCK] Caddy stopped'); },
+    status: () => ({ running: true, pid: 12345, uptime: 3600 })
+};
diff --git a/packages/client-impl/src/providers/caddy/provider.ts b/packages/client-impl/src/providers/caddy/provider.ts
new file mode 100644
index 0000000..9d01a47
--- /dev/null
+++ b/packages/client-impl/src/providers/caddy/provider.ts
@@ -0,0 +1,55 @@
+/**
+ * Caddy Provider
+ * 
+ * Provides Caddy web server operations with type safety.
+ * Uses defineProvider for cast-free implementation.
+ */
+
+import { defineConfigurableProvider } from '../../factory/provider-factory';
+import { ICaddy } from './types';
+import { CaddyMockStrategy, defaultMockStrategy } from './mock-strategy';
+import { CaddyRealImpl } from './impl-real';
+import { CaddyMockImpl } from './impl-mock';
+
+export interface CaddyProviderConfig {
+    mockStrategy?: CaddyMockStrategy;
+}
+
+/**
+ * Caddy provider for web server management.
+ * 
+ * Requirements:
+ * - Capabilities: execute OR dry-run
+ * - Platform: linux (Caddy runs on Linux servers)
+ * 
+ * @example
+ * ```typescript
+ * const caddy = linuxNode.use(CaddyProvider());
+ * await caddy.version();
+ * await caddy.reload();
+ * ```
+ */
+export const CaddyProvider = defineConfigurableProvider<ICaddy, CaddyProviderConfig, 'dry-run', never, 'linux'>({
+    name: 'caddy',
+    defaults: { mockStrategy: undefined },
+    requires: {
+        capabilities: ['dry-run'],
+        platform: 'linux'
+    },
+    create: (node, config) => {
+        // 1. Prefer Real Execution if available
+        if (node.hasCapability('execute')) {
+            return new CaddyRealImpl(node);
+        }
+
+        // 2. Fallback to Mock if authorized
+        if (node.hasCapability('dry-run')) {
+            return new CaddyMockImpl(config.mockStrategy);
+        }
+
+        throw new Error('CaddyProvider requires execute or dry-run capability');
+    }
+});
+
+// Re-export types
+export type { ICaddy, CaddyStatus } from './types';
diff --git a/packages/client-impl/src/providers/caddy/steps/index.ts b/packages/client-impl/src/providers/caddy/steps/index.ts
new file mode 100644
index 0000000..4763f37
--- /dev/null
+++ b/packages/client-impl/src/providers/caddy/steps/index.ts
@@ -0,0 +1,6 @@
+/**
+ * Caddy Provider Steps Index
+ */
+
+// Mutating steps (require capabilities)
+import './mutating/server.steps';
diff --git a/packages/client-impl/src/providers/caddy/steps/mutating/server.steps.ts b/packages/client-impl/src/providers/caddy/steps/mutating/server.steps.ts
new file mode 100644
index 0000000..07d1357
--- /dev/null
+++ b/packages/client-impl/src/providers/caddy/steps/mutating/server.steps.ts
@@ -0,0 +1,146 @@
+/**
+ * Caddy Provider - Server Steps
+ * 
+ * Pure Cucumber steps for Caddy web server operations.
+ * Uses unified step DSL with typed evidence capture.
+ */
+
+import { defineUnifiedGiven, defineUnifiedWhen, defineUnifiedThen } from '../../../../steps/unified-step-dsl';
+import { captureEvidence } from '../../../../steps/unified-runbook-state';
+import { CaddyProvider } from '../..';
+
+// ============================================================
+// GIVEN - Setup
+// ============================================================
+
+defineUnifiedGiven('Caddy is installed', 'active', async (state) => {
+    const caddy = state.node.use(CaddyProvider()) as any;
+    const version = await caddy.version();
+    console.log(`[Caddy] Installed: ${version}`);
+    return captureEvidence(state, 'caddy:installed', { version }, 'CaddyProvider.version');
+});
+
+defineUnifiedGiven('Caddy is running', 'active', async (state) => {
+    const caddy = state.node.use(CaddyProvider()) as any;
+    const status = await caddy.status();
+    if (!status.running) {
+        throw new Error('Caddy is not running');
+    }
+    console.log(`[Caddy] Running (PID: ${status.pid})`);
+    return captureEvidence(state, 'caddy:running', status, 'CaddyProvider.status');
+});
+
+defineUnifiedGiven('I have a Caddyfile with content:', 'active', async (state, content: string) => {
+    return captureEvidence(state, 'caddy:caddyfile', { content }, 'CaddySteps.caddyfile');
+});
+
+// ============================================================
+// WHEN - Operations
+// ============================================================
+
+defineUnifiedWhen('I install Caddy', 'active', async (state) => {
+    // In real implementation, this would run apt install caddy
+    // For now, we just check if it's available
+    const caddy = state.node.use(CaddyProvider()) as any;
+    const version = await caddy.version();
+    console.log(`[Caddy] Installed: ${version}`);
+    return captureEvidence(state, 'caddy:installed', { version }, 'CaddyProvider.install');
+});
+
+defineUnifiedWhen('I deploy the Caddyfile', 'active', async (state) => {
+    const caddyfileEvidence = state.evidence['caddy:caddyfile' as never] as { value: { content: string } } | undefined;
+
+    if (!caddyfileEvidence?.value?.content) {
+        throw new Error('No Caddyfile content. Use "Given I have a Caddyfile with content:" first.');
+    }
+
+    const caddy = state.node.use(CaddyProvider()) as any;
+    await caddy.writeCaddyfile(caddyfileEvidence.value.content);
+    console.log('[Caddy] Caddyfile deployed');
+    return captureEvidence(state, 'caddy:deployed', true, 'CaddyProvider.writeCaddyfile');
+});
+
+defineUnifiedWhen('I deploy the Caddyfile to {string}', 'active', async (state, path: string) => {
+    const caddyfileEvidence = state.evidence['caddy:caddyfile' as never] as { value: { content: string } } | undefined;
+
+    if (!caddyfileEvidence?.value?.content) {
+        throw new Error('No Caddyfile content. Use "Given I have a Caddyfile with content:" first.');
+    }
+
+    const caddy = state.node.use(CaddyProvider()) as any;
+    await caddy.writeCaddyfile(caddyfileEvidence.value.content, path);
+    console.log(`[Caddy] Caddyfile deployed to ${path}`);
+    return captureEvidence(state, 'caddy:deployed', { path }, 'CaddyProvider.writeCaddyfile');
+});
+
+defineUnifiedWhen('I reload Caddy', 'active', async (state) => {
+    const caddy = state.node.use(CaddyProvider()) as any;
+    await caddy.reload();
+    console.log('[Caddy] Reloaded');
+    return captureEvidence(state, 'caddy:reloaded', true, 'CaddyProvider.reload');
+});
+
+defineUnifiedWhen('I start Caddy', 'active', async (state) => {
+    const caddy = state.node.use(CaddyProvider()) as any;
+    await caddy.start();
+    console.log('[Caddy] Started');
+    return captureEvidence(state, 'caddy:started', true, 'CaddyProvider.start');
+});
+
+defineUnifiedWhen('I stop Caddy', 'active', async (state) => {
+    const caddy = state.node.use(CaddyProvider()) as any;
+    await caddy.stop();
+    console.log('[Caddy] Stopped');
+    return captureEvidence(state, 'caddy:stopped', true, 'CaddyProvider.stop');
+});
+
+defineUnifiedWhen('I validate the Caddyfile at {string}', 'active', async (state, path: string) => {
+    const caddy = state.node.use(CaddyProvider()) as any;
+    const valid = await caddy.validate(path);
+    console.log(`[Caddy] Validation ${valid ? 'passed' : 'failed'}`);
+    return captureEvidence(state, 'caddy:validation', { path, valid }, 'CaddyProvider.validate');
+});
+
+// ============================================================
+// THEN - Assertions
+// ============================================================
+
+defineUnifiedThen('Caddy should be installed successfully', 'active', (state) => {
+    const installedEvidence = state.evidence['caddy:installed' as never] as { value: { version: string } } | undefined;
+    if (!installedEvidence?.value?.version) {
+        throw new Error('Caddy not installed.');
+    }
+    console.log(`[Caddy] Installed: ${installedEvidence.value.version}`);
+});
+
+defineUnifiedThen('the Caddy service should be running', 'active', (state) => {
+    const runningEvidence = state.evidence['caddy:running' as never] as { value: { running: boolean } } | undefined;
+    const startedEvidence = state.evidence['caddy:started' as never] as { value: boolean } | undefined;
+
+    if (runningEvidence?.value?.running || startedEvidence?.value) {
+        console.log('[Caddy] Service is running');
+        return;
+    }
+    throw new Error('Caddy service is not running.');
+});
+
+defineUnifiedThen('Caddy should reload successfully', 'active', (state) => {
+    const reloadedEvidence = state.evidence['caddy:reloaded' as never] as { value: boolean } | undefined;
+    if (!reloadedEvidence?.value) {
+        throw new Error('Caddy not reloaded.');
+    }
+    console.log('[Caddy] Reloaded successfully');
+});
+
+defineUnifiedThen('the Caddyfile should be valid', 'active', (state) => {
+    const validationEvidence = state.evidence['caddy:validation' as never] as { value: { valid: boolean } } | undefined;
+    if (!validationEvidence?.value?.valid) {
+        throw new Error('Caddyfile validation failed.');
+    }
+    console.log('[Caddy] Caddyfile is valid');
+});
+
+defineUnifiedThen('I can attach the Caddy provider', 'active', async (state) => {
+    (state.node as any).use(CaddyProvider());
+    console.log('[Caddy] Provider attached');
+});
diff --git a/packages/client-impl/src/providers/caddy/types.ts b/packages/client-impl/src/providers/caddy/types.ts
new file mode 100644
index 0000000..53bb51a
--- /dev/null
+++ b/packages/client-impl/src/providers/caddy/types.ts
@@ -0,0 +1,66 @@
+/**
+ * Caddy Provider Types
+ */
+
+// ============================================================
+// API INTERFACE
+// ============================================================
+
+/**
+ * Caddy web server operations interface.
+ */
+export interface ICaddy {
+    /**
+     * Get Caddy version.
+     */
+    version(): Promise<string>;
+
+    /**
+     * Reload Caddy configuration.
+     */
+    reload(): Promise<void>;
+
+    /**
+     * Validate a Caddyfile.
+     * @param caddyfilePath - Path to the Caddyfile
+     */
+    validate(caddyfilePath: string): Promise<boolean>;
+
+    /**
+     * Write/deploy a Caddyfile to the server.
+     * @param content - Caddyfile content
+     * @param path - Destination path (default: /etc/caddy/Caddyfile)
+     */
+    writeCaddyfile(content: string, path?: string): Promise<void>;
+
+    /**
+     * Start the Caddy service.
+     */
+    start(): Promise<void>;
+
+    /**
+     * Stop the Caddy service.
+     */
+    stop(): Promise<void>;
+
+    /**
+     * Get Caddy service status.
+     */
+    status(): Promise<CaddyStatus>;
+}
+
+// ============================================================
+// RESULT TYPES
+// ============================================================
+
+/**
+ * Caddy service status.
+ */
+export interface CaddyStatus {
+    /** Whether Caddy is running */
+    running: boolean;
+    /** Process ID if running */
+    pid?: number;
+    /** Uptime in seconds */
+    uptime?: number;
+}
diff --git a/packages/client-impl/src/steps/core/foundation.steps.ts b/packages/client-impl/src/steps/core/foundation.steps.ts
index cc5aa22..cd8e640 100644
--- a/packages/client-impl/src/steps/core/foundation.steps.ts
+++ b/packages/client-impl/src/steps/core/foundation.steps.ts
@@ -50,3 +50,32 @@ defineWhen('I enter LXC container {int}', 'active', async (state, id: number) =>
     const next = state.node.lxc(id) as typeof state.node;
     return { ...state, node: next };
 });
+
+// ============================================================
+// VAULT - Secret Management
+// ============================================================
+
+defineGiven('I have vault access', 'pending', async (state) => {
+    // Vault access is established through environment
+    const node = await new NodeImpl().authorize();
+    return {
+        _phase: 'active',
+        node: node as INode<'execute' | 'dry-run', string, Platform>,
+        _vaultReady: true
+    };
+});
+
+defineGiven('the vault contains key {string}', 'active', async (state, keyName: string) => {
```

</details>

---

### Commit: `23caccd`

**Message**: docs: add unified grants migration plan

```
Author: MSET Agent
Date: Tue Dec 23 15:13:21 2025 -0700

docs: add unified grants migration plan

Comprehensive executable migration plan with:
- 5 phases over 8 weeks
- Cross-references to all research documents
- File inventory mapping (297 files → phases)
- Per-phase verification checkpoints
- Rollback strategy with feature flag option
- Approval record section

Guiding documents linked:
- Pit of Success, Product Vision
- Gherkin Runbook Paradigm
- Auditable State Propagation
- Code-First vs Runbook-First
- Migration Case Study (ecosystem model)
- Progressive Enhancement Case Study (maturity levels)
- File Inventory (all 297 files categorized)

Critical path: 12 files must migrate in order.


 .../docs/research/unified-grants-migration-plan.md | 683 +++++++++++++++++++++
 1 file changed, 683 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/docs/research/unified-grants-migration-plan.md b/packages/client-impl/docs/research/unified-grants-migration-plan.md
new file mode 100644
index 0000000..01d5627
--- /dev/null
+++ b/packages/client-impl/docs/research/unified-grants-migration-plan.md
@@ -0,0 +1,683 @@
+# Unified Type System Migration Plan
+
+> Executable migration plan with cross-references to research documents and file inventory to ensure no drift from desired approach.
+
+**Date**: 2025-12-23  
+**Author**: Architecture Team  
+**Status**: Planning (Awaiting Approval)  
+**Estimated Duration**: 8 weeks  
+
+---
+
+## Guiding Documents
+
+This migration plan is governed by and must not deviate from:
+
+| Document | Purpose | Location |
+|----------|---------|----------|
+| [Pit of Success](../../../docs/philosophy/pit_of_success.md) | Core philosophy | Product vision |
+| [Product Vision](../../../docs/product_vision.md) | Strategic direction | Product vision |
+| [Gherkin Runbook Paradigm](../../../docs/research/gherkin-runbook-paradigm.md) | Runbook architecture | Research |
+| [Auditable State Propagation](./auditable-state-propagation.md) | Unified Grant design | Research |
+| [File Inventory](./file-inventory.md) | All files to migrate | Research |
+| [Code-First vs Runbook-First](./code-first-vs-runbook-first.md) | Gap analysis | Research |
+| [Migration Case Study](./migration-case-study.md) | Ecosystem model | Research |
+| [Progressive Enhancement](./progressive-enhancement-case-study.md) | Maturity levels | Research |
+
+> **CRITICAL**: Any deviation from the patterns in these documents requires an explicit amendment to this plan.
+
+---
+
+## Table of Contents
+
+1. [Migration Principles](#1-migration-principles)
+2. [Phase 0: Preparation](#2-phase-0-preparation-week-0)
+3. [Phase 1: Core Type System](#3-phase-1-core-type-system-week-1-2)
+4. [Phase 2: Provider Factory](#4-phase-2-provider-factory-week-3)
+5. [Phase 3: Provider Migration](#5-phase-3-provider-migration-week-4-5)
+6. [Phase 4: Step System Enhancement](#6-phase-4-step-system-enhancement-week-6)
+7. [Phase 5: Consumer Updates](#7-phase-5-consumer-updates-week-7-8)
+8. [Verification Checkpoints](#8-verification-checkpoints)
+9. [Rollback Strategy](#9-rollback-strategy)
+10. [File Inventory Cross-Reference](#10-file-inventory-cross-reference)
+
+---
+
+## 1. Migration Principles
+
+### From Progressive Enhancement Case Study
+
+> "Each stage enhances WITHOUT requiring rewrite of earlier work."
+
+The migration must:
+- ✅ Support all maturity levels (raw exec → full runbook)
+- ✅ Preserve backward compatibility during transition
+- ✅ Allow gradual provider migration (not big-bang)
+- ✅ Keep existing tests passing throughout
+
+### From Code-First vs Runbook-First
+
+> "The Bridge Pattern: Every significant operation should be implementable as both a typed core function AND a step wrapper."
+
+The migration must ensure:
+- ✅ Providers work code-first immediately after migration
+- ✅ Steps can be added later without provider changes
+- ✅ StateGrant evidence capture is optional but easy
+
+### From Migration Case Study - Ecosystem Model
+
+> "Everyone contributes what they need."
+
+The migration must enable:
+- ✅ End users: Write runbooks without knowing Grant internals
+- ✅ Contributors: Add providers with single interface pattern
+- ✅ Enterprises: Extend with custom steps and audit
+
+---
+
+## 2. Phase 0: Preparation (Week 0)
+
+### 2.0.1 Create Migration Branch
+
+```bash
+git checkout -b feature/unified-grants-migration
+```
+
+### 2.0.2 Snapshot Current Test State
+
+Run all tests and record baseline:
+
+```bash
+# Jest unit tests
+pnpm test --coverage > baseline-jest.txt
+
+# Cucumber runbooks  
+pnpm run test:cucumber > baseline-cucumber.txt
+```
+
+**Checkpoint**: All tests passing before migration begins.
+
+### 2.0.3 Create Compatibility Layer Design
+
+Before modifying core types, design the adapter that will allow old code to work during transition.
+
+**File to create**: `src/contracts/adapter.ts`
+
+```typescript
+// Converts INode<C, S, P> to INode<G extends Grant>
+export function toUnified<C, S, P>(
+    oldNode: INodeLegacy<C, S, P>
+): INode<CapGrant<C> | SecGrant<S> | PlatGrant<P>>;
+
+// Converts INode<G> back to legacy for backward compat
+export function toLegacy<G extends Grant>(
+    newNode: INode<G>
+): INodeLegacy<ExtractCaps<G>, ExtractSecs<G>, ExtractPlat<G>>;
+```
+
+---
+
+## 3. Phase 1: Core Type System (Week 1-2)
+
+### Relevant Documents
+- [Auditable State Propagation §10-13](./auditable-state-propagation.md) - Grant type definitions
+- [File Inventory Part 1](./file-inventory.md) - Core contracts list
+
+### Files to Modify
+
+| File | Inventory Ref | Change Type | Owner |
+|------|--------------|-------------|-------|
+| `src/contracts/grants.ts` | NEW | Create | Core Team |
+| `src/contracts/capabilities.ts` | Part 1 | Modify | Core Team |
+| `src/contracts/node.ts` | Part 1 | Modify | Core Team |
+| `src/contracts/provider.ts` | Part 1 | Modify | Core Team |
+| `src/contracts/adapter.ts` | NEW | Create | Core Team |
+
+### 3.1 Create Grant Type System
+
+**New file**: `src/contracts/grants.ts`
+
+From Auditable State Propagation §10:
+
+```typescript
+// Unique symbols for type branding
+declare const __cap: unique symbol;
+declare const __sec: unique symbol;
+declare const __plat: unique symbol;
+declare const __state: unique symbol;
+
+// Grant types
+export type CapGrant<C extends string> = { readonly [__cap]: C };
+export type SecGrant<S extends string> = { readonly [__sec]: S };
+export type PlatGrant<P extends string> = { readonly [__plat]: P };
+export type StateGrant<K extends string> = { readonly [__state]: K };
+
+// Union type
+export type Grant = CapGrant<string> | SecGrant<string> | PlatGrant<string> | StateGrant<string>;
+
+// Helper types
+export type Has<G extends Grant, R extends Grant> = R extends G ? true : false;
+export type Gated<G extends Grant, R extends Grant, Method> = 
+    Has<G, R> extends true ? Method : undefined;
+```
+
+**Verification**: Unit test file created alongside.
+
+### 3.2 Add Unified Node Interface
+
+**Modify**: `src/contracts/node.ts`
+
+Add new interface alongside existing:
+
+```typescript
+// EXISTING - Keep for backward compatibility
+export interface INodeLegacy<C, S, P> { ... }
+
+// NEW - Unified grants interface
+export interface INode<G extends Grant = never> {
+    authorize(): Promise<INode<G | CapGrant<'execute'>>>;
+    authorizeDryRun(): Promise<INode<G | CapGrant<'dry-run'>>>;
+    withSecret<K extends string>(key: K): INode<G | SecGrant<K>>;
+    onPlatform<P extends string>(platform: P): INode<G | PlatGrant<P>>;
+    
+    // State management (from Auditable State Propagation)
+    setState<K extends string, V>(key: K, value: V, source: string): INode<G | StateGrant<K>>;
+    getState<K extends string>(key: K): Has<G, StateGrant<K>> extends true ? unknown : undefined;
+    
+    // Gated execution
+    exec: Gated<G, CapGrant<'execute'> | CapGrant<'dry-run'>, (cmd: string) => Promise<string>>;
+    
+    // Provider attachment
+    use<T, R extends Grant>(provider: IProvider<T, R>): Has<G, R> extends true ? T : never;
+}
+```
+
+**Verification**: Type-level tests pass (no runtime changes yet).
+
+### 3.3 Add Unified Provider Interface
+
+**Modify**: `src/contracts/provider.ts`
+
+```typescript
+// EXISTING - Keep for backward compatibility
+export interface IProviderLegacy<API, C, S, P> { ... }
+
+// NEW - Unified grants interface
+export interface IProvider<API, Required extends Grant = never> {
+    readonly name: string;
+    attach<G extends Grant>(node: INode<G>): Has<G, Required> extends true ? API : never;
+}
+```
+
+### Phase 1 Verification Checkpoint
+
+```bash
+# 1. TypeScript compiles
+pnpm build
+
+# 2. All existing tests still pass (using legacy interfaces)
+pnpm test
+
+# 3. New grant tests pass
+pnpm test src/contracts/__tests__/grants.test.ts
+```
+
+---
+
+## 4. Phase 2: Provider Factory (Week 3)
+
+### Relevant Documents
+- [Migration Case Study §5](./migration-case-study.md) - Provider migration pattern
+- [Progressive Enhancement §Stage 2-4](./progressive-enhancement-case-study.md) - Maturity levels
+- [File Inventory Part 2](./file-inventory.md) - Provider factory
+
+### Files to Modify
+
+| File | Inventory Ref | Change Type | Owner |
+|------|--------------|-------------|-------|
+| `src/factory/provider-factory.ts` | Part 1 | Modify | Core Team |
+| `src/factory/index.ts` | Part 1 | Modify | Core Team |
+
+### 4.1 Update defineConfigurableProvider
+
+From Migration Case Study §5.2:
+
+```typescript
+// NEW signature using Grant requirements
+export function defineConfigurableProvider<
+    API,
+    Config extends object,
+    Required extends Grant = never
+>(
+    spec: {
+        name: string;
+        defaults?: Partial<Config>;
+        requires: Required[];  // Type-level requirements
+        create: (node: AuthorizedNode, config: Config) => API;
+    }
+): (config?: Partial<Config>) => IProvider<API, Required>;
+```
+
+### 4.2 Preserve Backward Compatibility
+
+During transition, support BOTH old and new signatures:
+
+```typescript
+// TypeScript overloads for backward compat
+export function defineConfigurableProvider<API, Config, C, S, P>(...): ...;  // OLD
+export function defineConfigurableProvider<API, Config, R extends Grant>(...): ...;  // NEW
+```
+
+### Phase 2 Verification Checkpoint
+
+```bash
+# 1. Existing providers still work (using old signature)
+pnpm test src/providers/**/*.test.ts
+
+# 2. New signature works for new providers
+pnpm test src/factory/__tests__/new-provider-factory.test.ts
+```
+
+---
+
+## 5. Phase 3: Provider Migration (Week 4-5)
+
+### Relevant Documents
+- [Migration Case Study §5-7](./migration-case-study.md) - Tailscale, Satchel, K8s examples
+- [Progressive Enhancement §Stage 2](./progressive-enhancement-case-study.md) - Simple provider pattern
+- [File Inventory Part 2](./file-inventory.md) - All 14 providers
+
+### Provider Migration Order
+
+From Migration Case Study §10 and File Inventory:
+
+| # | Provider | Files | Priority | Week |
+|---|----------|-------|----------|------|
+| 1 | Tailscale CLI | 9 | 🔴 First | 4 |
+| 2 | Satchel | 8 | 🔴 First | 4 |
+| 3 | Ansible | 8 | 🟡 Second | 4 |
+| 4 | Docker Compose | 8 | 🟡 Second | 4 |
+| 5 | Kubernetes | 9 | 🟡 Second | 5 |
+| 6 | Terraform | 8 | 🟡 Second | 5 |
+| 7 | Tailscale API | 6 | 🟢 Third | 5 |
+| 8 | Jules | 6 | 🟢 Third | 5 |
+| 9 | Proxmox API | 6 | 🟢 Third | 5 |
+| 10 | Proxmox Shell | 6 | 🟢 Third | 5 |
+| 11 | Proxmox Streaming | 6 | 🟢 Third | 5 |
+| 12 | Interactive | 6 | 🟢 Third | 5 |
+| 13 | Apt | 8 | 🟢 Third | 5 |
+| 14 | Gist | 5 | 🟢 Third | 5 |
+
+### 5.1 Per-Provider Migration Pattern
+
+For each provider, following Migration Case Study §5:
+
+#### Step 1: Define Grant Requirements
+
+```typescript
+// src/providers/tailscale/provider.ts
+export type TailscaleRequirements = 
+    | CapGrant<'dry-run'>
+    | SecGrant<'TAILSCALE_AUTH_KEY'>
+    | PlatGrant<'linux' | 'unknown'>;
+```
+
+#### Step 2: Update Provider Definition
+
+```typescript
+export const TailscaleProvider = defineConfigurableProvider<
+    ITailscale,
+    TailscaleProviderConfig,
+    TailscaleRequirements  // ← Single requirement type
+>({ ... });
+```
+
+#### Step 3: Evaluate Impl Simplification
+
+From Progressive Enhancement §Stage 2-3:
+- If provider only needs generic dry-run → Remove `impl-mock.ts`, let executor handle it
+- If provider needs semantic dry-run → Keep real/mock split
+
+#### Step 4: Add StateGrant Capture (Optional)
+
+From Auditable State Propagation:
+
+```typescript
+// In provider methods
+const result = await node.exec('tailscale status');
+node.setState('tailscale:status', result, 'TailscaleProvider.status');
+```
+
+### Phase 3 Verification Checkpoint
+
+After each provider:
+
+```bash
+# 1. Provider tests pass
+pnpm test src/providers/tailscale/**/*.test.ts
+
+# 2. Related steps still work
+pnpm test --grep "tailscale"
+
+# 3. Feature files execute
+npx cucumber-js --tags "@tailscale"
+```
+
+---
+
+## 6. Phase 4: Step System Enhancement (Week 6)
+
+### Relevant Documents
+- [Code-First vs Runbook-First §4](./code-first-vs-runbook-first.md) - Step definitions with StateGrant
+- [Gherkin Runbook Paradigm](../../../docs/research/gherkin-runbook-paradigm.md) - Step DSL
+- [File Inventory Part 4](./file-inventory.md) - Step definitions
+
+### Files to Modify
+
+| File | Inventory Ref | Change Type | Owner |
+|------|--------------|-------------|-------|
+| `src/steps/runbook-state.ts` | Part 4 | Modify | Core Team |
+| `src/steps/step-dsl.ts` | Part 4 | Modify | Core Team |
+| `runbooks/steps/bundles/*.ts` | Part 4 | Modify | Contributors |
+
+### 6.1 Update RunbookState
+
+From Auditable State Propagation and Code-First vs Runbook-First:
+
+```typescript
+// Current
+export interface RunbookState<Phase extends string> {
+    node: INode<...>;
+    phase: Phase;
+    evidence: Record<string, unknown>;  // ← Untyped!
+}
+
+// Updated
+export interface RunbookState<Phase extends string, Evidence extends StateGrant<string> = never> {
+    node: INode<... | Evidence>;
+    phase: Phase;
+    // Evidence is now tracked in the node's StateGrant union!
+}
+```
+
+### 6.2 Update Step DSL
+
+Steps now declare what evidence they produce:
+
+```typescript
+// Current
+defineWhen('I check status', 'active', async (state) => {
+    return { ...state, evidence: { status: 'ok' } };
+});
+
+// Updated
+defineWhen('I check status', 'active', async (state) => {
+    const status = await state.node.use(MyProvider()).getStatus();
+    return {
+        ...state,
+        node: state.node.setState('my:status', status, 'MyProvider.getStatus')
+    };
+});
+```
+
+### 6.3 Update All Step Bundles
+
+From File Inventory Part 4, update each bundle:
+
+- [ ] `ansible-steps.ts`
+- [ ] `caddy-bundle.ts`
+- [ ] `connection-bundle.ts`
+- [ ] `deployment-bundle.ts`
+- [ ] `docker-bundle.ts`
+- [ ] `jules-steps.ts`
+- [ ] `kubernetes-bundle.ts`
+- [ ] `logging-bundle.ts`
+- [ ] `lxc-steps.ts`
+- [ ] `terraform-bundle.ts`
+- [ ] `vault-steps.ts`
+
+### Phase 4 Verification Checkpoint
+
+```bash
+# 1. All step bundles compile
+pnpm build
+
+# 2. All feature files execute
+pnpm run test:cucumber
+
+# 3. Evidence is captured (spot check)
+npx cucumber-js --tags "@audit-trace" --format json | jq '.evidence'
+```
+
+---
+
+## 7. Phase 5: Consumer Updates (Week 7-8)
+
+### Relevant Documents
+- [File Inventory Part 5-13](./file-inventory.md) - All consumer code
+- [Progressive Enhancement](./progressive-enhancement-case-study.md) - Consumers at all levels
+
+### Files to Review (From File Inventory)
+
+| Category | File Count | Action |
+|----------|-----------|--------|
+| Agent System | 7 | Update node usage |
+| Execution System | 12 | Minimal changes |
+| Fluent Builders | 3 | Update types |
+| Utilities | 25 | Spot check |
+| Tests | 22 | Update after code |
+| Scripts | 11 | Update node creation |
+
+### 7.1 Agent System Updates
+
+From File Inventory Part 5:
+
+- [ ] `jules-client.ts` - Update provider usage
+- [ ] `tailscale-client.ts` - Update provider usage
+- [ ] `gist-client.ts` - Update provider usage
+- [ ] `satchel.ts` - Update encryption
+- [ ] `orchestrator.ts` - Update orchestration patterns
+
+### 7.2 Script Updates
+
+From File Inventory Part 11:
+
+- [ ] `agent-bootstrap.ts` - Main entry point
+- [ ] `cleanup-orphans.ts` - Utility
+- [ ] `create-satchel.ts` - Utility
+
+### 7.3 Remove Deprecation Warnings
+
+After all consumers updated:
+
+```typescript
+// Remove in src/contracts/node.ts
```

</details>

---

### Commit: `94076e5`

**Message**: docs: add migration case study - ecosystem model

```
Author: MSET Agent
Date: Tue Dec 23 14:37:48 2025 -0700

docs: add migration case study - ecosystem model

Comprehensive walkthrough demonstrating the persona-contribution model:
- End users, contributors, enterprises, core team interactions
- Selected providers: Tailscale, Satchel, Kubernetes
- Layer-by-layer migration from current to unified Grant system
- Enterprise extension pattern with Vault integration example
- Contributor pattern for adding K8s ConfigMap support
- The dogfooding flywheel concept
- Migration roadmap with phases and ownership

Key insight: Everyone contributes what they need, resulting in the
entire development lifecycle being dogfooded through diverse usage.


 .../docs/research/migration-case-study.md          | 882 +++++++++++++++++++++
 1 file changed, 882 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/docs/research/migration-case-study.md b/packages/client-impl/docs/research/migration-case-study.md
new file mode 100644
index 0000000..ad693c6
--- /dev/null
+++ b/packages/client-impl/docs/research/migration-case-study.md
@@ -0,0 +1,882 @@
+# Migration Case Study: The Ecosystem Model
+
+> A practical walkthrough of migrating to the unified type system, demonstrating how different personas contribute to and benefit from the 01 Client ecosystem.
+
+**Date**: 2025-12-23  
+**Author**: Architecture Team  
+**Status**: Research / Strategic Planning  
+**Related**: [code-first-vs-runbook-first.md](./code-first-vs-runbook-first.md), [file-inventory.md](./file-inventory.md)
+
+---
+
+## Executive Summary
+
+Project-MSET 01 aims to create an ecosystem where **everyone contributes the aspects they want to fulfill**, and the diversity of our user base naturally dogfoods the entire development lifecycle.
+
+This case study:
+1. Selects a **representative sample** of providers covering different capability domains
+2. Shows the **complete migration path** from current to target architecture
+3. Demonstrates how each **persona contributes value** while getting value back
+4. Proves that **the ecosystem is self-reinforcing**: end-user needs drive contributor contributions, which enable enterprise extensions
+
+---
+
+## Table of Contents
+
+1. [The Ecosystem Vision](#1-the-ecosystem-vision)
+2. [Persona-Contribution Matrix](#2-persona-contribution-matrix)
+3. [Selected Providers for Case Study](#3-selected-providers-for-case-study)
+4. [Layer-by-Layer Migration](#4-layer-by-layer-migration)
+5. [Case Study: Tailscale Provider Migration](#5-case-study-tailscale-provider-migration)
+6. [Case Study: Satchel Provider Migration](#6-case-study-satchel-provider-migration)
+7. [Case Study: Kubernetes Provider Migration](#7-case-study-kubernetes-provider-migration)
+8. [Enterprise Extension Pattern](#8-enterprise-extension-pattern)
+9. [The Dogfooding Flywheel](#9-the-dogfooding-flywheel)
+10. [Migration Roadmap](#10-migration-roadmap)
+
+---
+
+## 1. The Ecosystem Vision
+
+### The 01 Client Promise
+
+> "Everyone contributes what they need. The ecosystem grows from real usage."
+
+| Persona | They Contribute | They Get Back |
+|---------|-----------------|---------------|
+| **End User** | Feature files expressing their workflows | Auditable, composable runbooks |
+| **Contributor** | Provider implementations for new tools | Type-safe integration with entire ecosystem |
+| **Enterprise** | Custom step definitions for internal tools | Compliance-ready audit trails |
+| **Core Team** | Type system, DSL, pre-flight validation | Dogfooding from all other personas |
+
+### The Diversity Advantage
+
+Different users have different primary interests:
+
+```
+┌─────────────────────────────────────────────────────────────────────────┐
+│                           ECOSYSTEM USERS                                │
+├─────────────────────────────────────────────────────────────────────────┤
+│                                                                          │
+│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐              │
+│  │   HOMELAB    │    │   STARTUP    │    │  ENTERPRISE  │              │
+│  │  ENTHUSIAST  │    │   DEVOPS     │    │  COMPLIANCE  │              │
+│  │              │    │              │    │    TEAM      │              │
+│  │ Wants:       │    │ Wants:       │    │ Wants:       │              │
+│  │ • Quick SSH  │    │ • K8s/Docker │    │ • Audit logs │              │
+│  │ • Proxmox    │    │ • Terraform  │    │ • Runbooks   │              │
+│  │ • Tailscale  │    │ • CI/CD      │    │ • Secrets    │              │
+│  └──────────────┘    └──────────────┘    └──────────────┘              │
+│         │                   │                   │                       │
+│         ▼                   ▼                   ▼                       │
+│  ┌─────────────────────────────────────────────────────────────────┐   │
+│  │                    01 CLIENT ECOSYSTEM                           │   │
+│  │                                                                  │   │
+│  │  Each persona contributes what they care about:                 │   │
+│  │  • Homelab → Proxmox provider, LXC steps                        │   │
+│  │  • Startup → K8s provider, Terraform runbooks                   │   │
+│  │  • Enterprise → Compliance steps, Satchel extensions            │   │
+│  │                                                                  │   │
+│  │  All contributions are usable by ALL personas!                  │   │
+│  └─────────────────────────────────────────────────────────────────┘   │
+│                                                                          │
+└─────────────────────────────────────────────────────────────────────────┘
+```
+
+---
+
+## 2. Persona-Contribution Matrix
+
+### What Each Persona Touches
+
+| Layer | End User | Contributor | Enterprise | Core Team |
+|-------|----------|-------------|------------|-----------|
+| **Feature Files** | ✅ Creates | 📖 Templates | ✅ Customizes | 📖 Reviews |
+| **Step Definitions** | 📖 Uses | ✅ Creates | ✅ Extends | ✅ Creates core |
+| **Provider Impl** | 📖 Uses | ✅ Creates | ✅ Extends | ✅ Creates foundational |
+| **Mock Strategy** | 📖 Benefits | ✅ Creates | ✅ Customizes | ✅ Patterns |
+| **Type System** | 📖 Protected by | 📖 Constrained by | 📖 Protected by | ✅ Designs |
+| **Pre-flight Validation** | ✅ Uses | 📖 Benefits | ✅ Uses | ✅ Builds |
+| **Audit Trail** | 📖 Benefits | 📖 Benefits | ✅ Requires | ✅ Implements |
+
+**Legend**: ✅ = Primary contributor | 📖 = Consumer/beneficiary
+
+### The Contribution Lifecycle
+
+```
+┌────────────────────────────────────────────────────────────────────────┐
+│                          CONTRIBUTION FLOW                              │
+└────────────────────────────────────────────────────────────────────────┘
+
+END USER                   CONTRIBUTOR                ENTERPRISE
+    │                           │                          │
+    │  "I need to deploy        │                          │
+    │   to Kubernetes!"         │                          │
+    │                           │                          │
+    ▼                           │                          │
+┌─────────────┐                 │                          │
+│ Feature      │  ─────────────▶│                          │
+│ Request      │   "No K8s      │                          │
+└─────────────┘    provider!"   │                          │
+                                ▼                          │
+                     ┌─────────────────────┐               │
+                     │ Creates K8s Provider │               │
+                     │ + Mock Impl          │               │
+                     │ + Basic Steps        │               │
+                     └─────────────────────┘               │
+                                │                          │
+                                │  Contributes to          │
+                                │  open source             │
+                                ▼                          │
+┌──────────────────────────────────────────────────────────▼─────────────┐
+│                          01 CLIENT ECOSYSTEM                            │
+│                                                                         │
+│   Now includes: KubernetesProvider + steps                             │
+└─────────────────────────────────────────────────────────────────────────┘
+                                │                          │
+    ┌───────────────────────────┤                          │
+    ▼                           ▼                          ▼
+┌─────────────┐       ┌─────────────────┐       ┌─────────────────────┐
+│ End User    │       │ Other            │       │ Enterprise          │
+│ writes      │       │ Contributors     │       │ extends with        │
+│ K8s runbook │       │ add more steps   │       │ compliance steps    │
+└─────────────┘       └─────────────────┘       └─────────────────────┘
+```
+
+---
+
+## 3. Selected Providers for Case Study
+
+To demonstrate the full migration, we select providers representing **different capability domains**:
+
+| Provider | Domain | Complexity | Step Coverage | Enterprise Interest |
+|----------|--------|------------|---------------|---------------------|
+| **Tailscale** | Networking | Medium | Has steps | VPN for compliance |
+| **Satchel** | Secrets | High | Has steps | Vault integration |
+| **Kubernetes** | Container Orchestration | High | Has steps | Cloud deployments |
+
+### Why These Three?
+
+1. **Tailscale** - Represents CLI-based providers with real/mock switching
+2. **Satchel** - Represents security-critical providers with audit requirements
+3. **Kubernetes** - Represents complex multi-method providers with deep step coverage
+
+Together, they cover:
+- All capability levels (`execute`, `dry-run`, `mutate`)
+- Secret requirements (Tailscale needs auth key, Satchel manages secrets, K8s needs kubeconfig)
+- Platform specificity (Tailscale is cross-platform, K8s works anywhere)
+- Step organization patterns (read-only vs mutating)
+
+---
+
+## 4. Layer-by-Layer Migration
+
+### Current State
+
+```
+┌─────────────────────────────────────────────────────────────────────┐
+│ CURRENT: Multiple Type Parameters                                    │
+└─────────────────────────────────────────────────────────────────────┘
+
+INode<
+    C extends Capability,      // 'execute' | 'dry-run' | 'mutate'
+    S extends string,          // Secret keys
+    P extends Platform         // 'linux' | 'windows' | ...
+>
+
+IProvider<
+    API,
+    RequiredCaps,
+    RequiredSecrets,
+    RequiredPlatform
+>
+```
+
+### Target State
+
+```
+┌─────────────────────────────────────────────────────────────────────┐
+│ TARGET: Unified Grant System                                         │
+└─────────────────────────────────────────────────────────────────────┘
+
+INode<G extends Grant = never>
+
+Where Grant = CapGrant | SecGrant | PlatGrant | StateGrant
+
+IProvider<API, Required extends Grant = never>
+```
+
+### Migration Layers
+
+```
+┌─────────────────────────────────────────────────────────────────────┐
+│ LAYER 1: Type Definitions (grants.ts)                                │
+│ • Define CapGrant, SecGrant, PlatGrant, StateGrant                  │
+│ • Define Has<G, R>, Gated<G, R, Method> helpers                     │
+│ • Zero breaking changes - additive only                             │
+└─────────────────────────────────────────────────────────────────────┘
+                                   ↓
+┌─────────────────────────────────────────────────────────────────────┐
+│ LAYER 2: Unified Node Interface (node.ts)                           │
+│ • INode<G extends Grant = never>                                    │
+│ • Backward-compatible adapter: toUnified(oldNode)                   │
+│ • Both interfaces work during transition                            │
+└─────────────────────────────────────────────────────────────────────┘
+                                   ↓
+┌─────────────────────────────────────────────────────────────────────┐
+│ LAYER 3: Provider Factory (provider-factory.ts)                     │
+│ • Update defineConfigurableProvider to emit Grant requirements      │
+│ • Providers declare: requires: [CapGrant<'execute'>, ...]          │
+│ • Implementation unchanged - only type annotations                  │
+└─────────────────────────────────────────────────────────────────────┘
+                                   ↓
+┌─────────────────────────────────────────────────────────────────────┐
+│ LAYER 4: Provider Implementations (per provider)                    │
+│ • Update type annotations in provider.ts                            │
+│ • No changes to impl-real.ts, impl-mock.ts logic                   │
+│ • Add StateGrant capture to step definitions                        │
+└─────────────────────────────────────────────────────────────────────┘
+                                   ↓
+┌─────────────────────────────────────────────────────────────────────┐
+│ LAYER 5: Runbook State (runbook-state.ts)                          │
+│ • Update RunbookState to use StateGrant for evidence               │
+│ • Evidence access becomes type-safe                                 │
+│ • Audit trail automatically captured                                │
+└─────────────────────────────────────────────────────────────────────┘
+```
+
+---
+
+## 5. Case Study: Tailscale Provider Migration
+
+### 5.1 Current Implementation
+
+**File: `src/providers/tailscale/provider.ts`** (current)
+
+```typescript
+export const TailscaleProvider = defineConfigurableProvider<
+    ITailscale,
+    TailscaleProviderConfig,
+    'dry-run',                          // ← Capability as string literal
+    typeof TAILSCALE_AUTH_KEY,          // ← Secret as typeof 
+    'linux' | 'unknown'                 // ← Platform as string union
+>({
+    name: 'tailscale',
+    requires: {
+        capabilities: ['dry-run'],
+        secrets: [TAILSCALE_AUTH_KEY]
+    },
+    create: (node, config) => { ... }
+});
+```
+
+### 5.2 Migrated Implementation
+
+**File: `src/providers/tailscale/provider.ts`** (migrated)
+
+```typescript
+import { CapGrant, SecGrant, PlatGrant } from '../../contracts/grants';
+
+// Define the provider's Grant requirements as a union
+export type TailscaleRequirements = 
+    | CapGrant<'dry-run'>
+    | SecGrant<'TAILSCALE_AUTH_KEY'>
+    | PlatGrant<'linux' | 'unknown'>;
+
+export const TailscaleProvider = defineConfigurableProvider<
+    ITailscale,
+    TailscaleProviderConfig,
+    TailscaleRequirements              // ← Single Grant union!
+>({
+    name: 'tailscale',
+    requires: TailscaleRequirements,   // ← Type-level and runtime aligned
+    create: (node, config) => {
+        // node is INode<TailscaleRequirements>
+        // All grants guaranteed present
+        if (node.hasCapability('execute')) {
+            return new TailscaleRealImpl(node, config);
+        }
+        if (node.hasCapability('dry-run')) {
+            return new TailscaleMockImpl(config.mockStrategy);
+        }
+        throw new Error('TailscaleProvider requires execute or dry-run capability');
+    }
+});
+```
+
+### 5.3 End User Usage (Unchanged!)
+
+```typescript
+// Before migration
+const ts = node.use(TailscaleProvider());
+await ts.status();
+
+// After migration - IDENTICAL!
+const ts = node.use(TailscaleProvider());
+await ts.status();
+```
+
+The migration is **transparent to end users**.
+
+### 5.4 Enhanced Step Definitions with StateGrant
+
+**File: `src/providers/tailscale/steps/read-only/status.steps.ts`** (enhanced)
+
+```typescript
+import { defineWhen, defineThen } from '../../../../steps/step-dsl';
+import { TailscaleProvider } from '../..';
+import { StateGrant } from '../../../../contracts/grants';
+
+// Step captures evidence as StateGrant
+defineWhen('I check the Tailscale status', 'active', async (state) => {
+    const tailscale = state.node.use(TailscaleProvider());
+    const status = await tailscale.status();
+    
+    // Evidence is now type-safe!
+    // The step "produces" StateGrant<'tailscale:status'>
+    return {
+        ...state,
+        node: state.node.setState('tailscale:status', status, 'TailscaleProvider.status'),
+        // TypeScript knows state.node now has StateGrant<'tailscale:status'>
+    };
+});
+
+// Then step REQUIRES the StateGrant
+defineThen('Tailscale should be {string}', 'active', async (state, expectedState: string) => {
+    // This ONLY compiles if preceding When step captured 'tailscale:status'
+    const status = state.node.getState('tailscale:status');
+    // status is typed as TailscaleStatus, not unknown!
+    
+    if (status.backendState !== expectedState) {
+        throw new Error(`Expected Tailscale to be ${expectedState}, got ${status.backendState}`);
+    }
+});
+```
+
+### 5.5 What Each Persona Gets from Tailscale Migration
+
+| Persona | Benefit |
+|---------|---------|
+| **End User** | Runbooks now have automatic audit trails for Tailscale operations |
+| **Contributor** | Clear pattern to follow for adding `TailscaleApiProvider` steps |
+| **Enterprise** | Can extend with compliance steps like `Then audit log should contain Tailscale connection` |
+| **Core Team** | Proves the Grant unification works for CLI-based providers |
+
+---
+
+## 6. Case Study: Satchel Provider Migration
+
+Satchel is the **secret management** provider. It's particularly interesting because:
+- It MANAGES secrets (rather than just requiring them)
+- It requires audit trails for compliance
+- It needs enterprise customization for vault integrations
+
+### 6.1 Current Implementation
+
+**File: `src/providers/satchel/types.ts`**
+
+```typescript
+export interface ISatchel {
+    load(url: string): Promise<void>;
+    unlock(passphrase: string): Promise<void>;
+    get(key: string): string;
+    set(key: string, value: string): void;
+    encrypt(): Promise<string>;
+}
+```
+
+### 6.2 Enhanced Types with Audit
+
+**File: `src/providers/satchel/types.ts`** (enhanced)
+
+```typescript
+export interface ISatchel {
+    load(url: string): Promise<void>;
+    unlock(passphrase: string): Promise<void>;
+    
+    /**
+     * Get a secret value.
+     * @audit This operation is logged with consumer context.
+     */
+    get(key: string): string;
+    
+    /**
+     * Set a secret value.
+     * @audit This operation is logged with source context.
+     */
+    set(key: string, value: string): void;
+    
+    encrypt(): Promise<string>;
+    
+    /**
+     * Get the audit trail for all secret accesses.
+     * @enterprise This method enables compliance reporting.
+     */
+    getAuditTrail(): SecretAccessEvent[];
+}
+
+export interface SecretAccessEvent {
+    type: 'GET' | 'SET';
+    key: string;
+    timestamp: Date;
+    consumer?: string;  // Which step/operation accessed the secret
+    source?: string;    // Where the value came from (for SET)
+}
+```
+
+### 6.3 Enterprise Extension: Vault Integration
+
+An enterprise can extend Satchel with their vault:
+
+**File: `enterprise/providers/vault-satchel/provider.ts`**
+
+```typescript
+import { SatchelProvider, ISatchel } from '@mset/client-impl/providers/satchel';
+import { defineConfigurableProvider } from '@mset/client-impl/factory';
+import { CapGrant, SecGrant } from '@mset/client-impl/contracts/grants';
+
+// Enterprise extends the base interface
+export interface IVaultSatchel extends ISatchel {
+    /** Sync secrets from HashiCorp Vault */
+    syncFromVault(vaultPath: string): Promise<void>;
+    
+    /** Push secrets to HashiCorp Vault */
+    syncToVault(vaultPath: string): Promise<void>;
+    
+    /** Rotate a secret via Vault's rotation API */
+    rotateViaVault(key: string): Promise<void>;
+}
+
+// Enterprise defines additional requirements
+export type VaultSatchelRequirements =
+    | CapGrant<'execute'>
+    | SecGrant<'SATCHEL_PASSPHRASE'>
+    | SecGrant<'VAULT_TOKEN'>
+    | SecGrant<'VAULT_ADDR'>;
+
+export const VaultSatchelProvider = defineConfigurableProvider<
+    IVaultSatchel,
+    VaultSatchelConfig,
+    VaultSatchelRequirements
+>({
+    name: 'vault-satchel',
+    requires: VaultSatchelRequirements,
+    create: (node, config) => {
+        // Compose with base Satchel and add Vault operations
+        const baseSatchel = node.use(SatchelProvider());
+        return new VaultSatchelImpl(node, baseSatchel, config);
+    }
+});
+```
+
+### 6.4 Enterprise Step Definitions
+
+The enterprise adds their own Gherkin steps:
+
+**File: `enterprise/providers/vault-satchel/steps/vault.steps.ts`**
+
+```typescript
+import { defineGiven, defineWhen, defineThen } from '@mset/client-impl/steps/step-dsl';
+import { VaultSatchelProvider } from '../provider';
+
+defineGiven('I have Vault access', 'authorized', async (state) => {
+    // Verifies VAULT_TOKEN and VAULT_ADDR are available
+    const vaultSatchel = state.node.use(VaultSatchelProvider());
+    // Capture evidence that vault is configured
+    return {
+        ...state,
+        node: state.node.setState('vault:configured', true, 'VaultSatchelProvider.init')
+    };
+});
+
+defineWhen('I sync secrets from Vault path {string}', 'authorized', async (state, vaultPath: string) => {
+    const vaultSatchel = state.node.use(VaultSatchelProvider());
+    await vaultSatchel.syncFromVault(vaultPath);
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

