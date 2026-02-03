# Archaeology Review: safety-rails

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `safety-rails` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/safety-rails-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: safety-rails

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
5. **Focus on your domain**: Only analyze patterns relevant to `safety-rails`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `safety-rails`

```
c89c0c9 feat: add compile-time topology safety (Phase B+C)
dfecb13 refactor(client-fluent): remediate type safety workarounds
4ee9875 docs: improve type safety pattern - eliminate runtime footgun
```

---

## Commit Details

### Commit: `c89c0c9`

**Message**: feat: add compile-time topology safety (Phase B+C)

```
Author: Shadow Runner
Date: Mon Jan 5 13:30:20 2026 -0700

feat: add compile-time topology safety (Phase B+C)

Phase B: Type-Level Schema (@mset/topology)
- Added schema.ts (TopologySchema, HostSchema, NetworkSchema)
- Added network-types.ts (SharedNetworks, CanDirectSSH, ValidTransferMethod)
- Type-level computation of network capabilities between hosts

Phase C: TypedChainBuilder (@mset/client-fluent)
- Added typed-chain.ts (TypedChainBuilder interface)
- Added typed-mset.ts (typedMset<T>() entry point)
- Transfer methods constrained by network capabilities
- 'rsync'/'scp' require directSSH=true at compile time
- 'http'/'auto' always available

typedMset<MyTopology>() enables:
- Compile-time validation of transfer methods
- Host position tracked as type parameter
- Network between hosts computed from topology schema
- Invalid operations become 'never' type = compile error


 packages/client/client-fluent/src/index.ts       |  30 +-
 packages/client/client-fluent/src/typed-chain.ts | 228 ++++++++++++++++
 packages/client/client-fluent/src/typed-mset.ts  | 331 +++++++++++++++++++++++
 packages/core/topology/src/index.ts              |  31 ++-
 packages/core/topology/src/network-types.ts      | 206 ++++++++++++++
 packages/core/topology/src/schema.ts             |  81 ++++++
 6 files changed, 901 insertions(+), 6 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index a54c370..af02a61 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -1,20 +1,28 @@
 /**
  * @mset/client-fluent - Public API
- * 
+ *
  * DX-focused fluent API for infrastructure workflows.
  * Use this for quick prototyping and troubleshooting.
- * 
+ *
  * @example
  * import { mset, unwrap } from '@mset/client-fluent';
- * 
+ *
  * // Quick prototyping with trace enabled
  * const result = await mset({ trace: true })
  *     .vault()
  *     .ssh('gateway', { keySecret: 'SSH_KEY' })
  *     .exec('uptime');
- * 
+ *
  * // Generate explicit code for production
  * console.log(unwrap(result));
+ *
+ * @example
+ * // Compile-time topology safety
+ * import { typedMset } from '@mset/client-fluent';
+ *
+ * await typedMset<MyTopology>()
+ *     .ssh('server-1')
+ *     .transfer({ dest: 'server-2', method: 'http' });
  */
 
 export {
@@ -66,3 +74,17 @@ export type {
     UseProviderOptions,
 } from './use-providers.js';
 export { createProviderProxy, detectConflicts } from './use-providers.js';
+
+// =============================================================================
+// Typed Chain Builder (Compile-Time Topology Safety)
+// =============================================================================
+
+export { typedMset } from './typed-mset.js';
+export type { TypedMsetOptions } from './typed-mset.js';
+export type {
+    TypedChainBuilder,
+    TypedTransferOptions,
+    TypedTransferResult,
+    TypedTransferThenable,
+    AvailableTransferMethods,
+} from './typed-chain.js';
diff --git a/packages/client/client-fluent/src/typed-chain.ts b/packages/client/client-fluent/src/typed-chain.ts
new file mode 100644
index 0000000..dc244d1
--- /dev/null
+++ b/packages/client/client-fluent/src/typed-chain.ts
@@ -0,0 +1,228 @@
+/**
+ * TypedChainBuilder - Compile-Time Topology-Aware Chain Builder
+ *
+ * This interface extends the standard chain builder with topology awareness,
+ * enabling compile-time validation of network operations.
+ *
+ * The chain carries three type parameters:
+ * - T: The topology schema (hosts and networks)
+ * - Host: The current host position in the topology
+ * - G: Accumulated grants
+ *
+ * @example
+ * ```typescript
+ * interface MyTopology extends TopologySchema {
+ *     hosts: {
+ *         'server-1': { networks: ['tailnet'] };
+ *         'server-2': { networks: ['tailnet'] };
+ *     };
+ *     networks: {
+ *         'tailnet': { type: 'tailscale' };
+ *     };
+ * }
+ *
+ * // This compiles
+ * await typedMset<MyTopology>()
+ *     .ssh('server-1')
+ *     .transfer({ dest: 'server-2', method: 'http' });
+ *
+ * // This is a COMPILE ERROR
+ * await typedMset<MyTopology>()
+ *     .ssh('server-1')
+ *     .transfer({ dest: 'server-2', method: 'rsync' });
+ *     //                             ^^^^^^^^^^^^^^^^
+ *     //                             Error: 'rsync' not assignable to 'http' | 'auto'
+ * ```
+ */
+
+import type { Grant } from '@mset/grants';
+import type {
+    TopologySchema,
+    DefaultTopology,
+    HostIds,
+    ValidTransferMethod,
+    TransferMethodType,
+} from '@mset/topology';
+import type { ChainExecResult, ExecOptions, ChainContext, MsetTraceRecord } from './chain-builder.js';
+
+// =============================================================================
+// Typed Transfer Options
+// =============================================================================
+
+/**
+ * Options for typed transfer operation.
+ * The method is constrained by network capabilities.
+ */
+export interface TypedTransferOptions<
+    T extends TopologySchema,
+    Source extends HostIds<T> | 'local',
+    Dest extends HostIds<T>,
+    M extends TransferMethodType = 'auto'
+> {
+    /** Source file path on current host */
+    source: string;
+
+    /** Destination host (must be in topology) */
+    dest: Dest;
+
+    /** Destination file path */
+    destPath: string;
+
+    /**
+     * Transfer method.
+     * 'rsync' and 'scp' are ONLY available if directSSH is true.
+     * 'http' and 'auto' are always available.
+     */
+    method?: ValidTransferMethod<T, Source, Dest, M>;
+
+    /** Timeout in milliseconds */
+    timeoutMs?: number;
+}
+
+/**
+ * Result of transfer - only available if method is valid.
+ */
+export interface TypedTransferResult {
+    ok: boolean;
+    bytesTransferred: number;
+    elapsedMs: number;
+    method: TransferMethodType;
+    error?: string;
+}
+
+// =============================================================================
+// Typed Chain Builder Interface
+// =============================================================================
+
+/**
+ * A thenable that resolves to transfer result.
+ */
+export interface TypedTransferThenable extends PromiseLike<TypedTransferResult> {
+    /** Block until transfer completes */
+    then<TResult1 = TypedTransferResult, TResult2 = never>(
+        onfulfilled?: ((value: TypedTransferResult) => TResult1 | PromiseLike<TResult1>) | undefined | null,
+        onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | undefined | null
+    ): PromiseLike<TResult1 | TResult2>;
+}
+
+/**
+ * TypedChainBuilder - Chain builder with compile-time topology awareness.
+ *
+ * @template T - The topology schema
+ * @template Host - Current host position ('local' initially, then specific hosts)
+ * @template G - Accumulated grants
+ */
+export interface TypedChainBuilder<
+    T extends TopologySchema = DefaultTopology,
+    Host extends HostIds<T> | 'local' = 'local',
+    G extends Grant = never
+> extends PromiseLike<ChainContext> {
+
+    // =========================================================================
+    // Navigation Methods (Update Host Type Parameter)
+    // =========================================================================
+
+    /**
+     * SSH to a host in the topology.
+     * Updates the Host type parameter to track position.
+     */
+    ssh<H extends HostIds<T> & string>(
+        host: H,
+        options?: { user?: string; keySecret?: string }
+    ): TypedChainBuilder<T, H, G>;
+
+    /**
+     * Enter an LXC container.
+     */
+    pct(
+        vmid: number,
+        options?: Record<string, unknown>
+    ): TypedChainBuilder<T, Host, G>;
+
+    /**
+     * Enter a Docker container.
+     */
+    docker(
+        container: string,
+        options?: { runtime?: 'docker' | 'podman' }
+    ): TypedChainBuilder<T, Host, G>;
+
+    // =========================================================================
+    // Execution Methods
+    // =========================================================================
+
+    /**
+     * Execute a command at current position.
+     */
+    exec(command: string, options?: ExecOptions): Promise<ChainExecResult>;
+
+    // =========================================================================
+    // Transfer Methods (Topology-Constrained)
+    // =========================================================================
+
+    /**
+     * Transfer a file to another host.
+     *
+     * The `method` option is type-constrained:
+     * - 'rsync' and 'scp' require directSSH between hosts
+     * - 'http' and 'auto' are always available
+     *
+     * If you specify 'rsync' on a network without directSSH,
+     * you get a compile-time error.
+     */
+    transfer<
+        Dest extends HostIds<T> & string,
+        M extends TransferMethodType = 'auto'
+    >(
+        options: TypedTransferOptions<T, Host, Dest, M>
+    ): ValidTransferMethod<T, Host, Dest, M> extends never
+        ? never  // COMPILE ERROR: Method not available
+        : TypedTransferThenable;
+
+    // =========================================================================
+    // Utility Methods
+    // =========================================================================
+
+    /**
+     * Get the topology schema.
+     */
+    getTopology(): T;
+
+    /**
+     * Get current host position.
+     */
+    getCurrentHost(): Host;
+
+    /**
+     * Get execution history.
+     */
+    getHistory(): readonly MsetTraceRecord[];
+
+    // =========================================================================
+    // Thenable Interface
+    // =========================================================================
+
+    then<TResult1 = ChainContext, TResult2 = never>(
+        onfulfilled?: ((value: ChainContext) => TResult1 | PromiseLike<TResult1>) | undefined | null,
+        onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | undefined | null
+    ): PromiseLike<TResult1 | TResult2>;
+}
+
+// =============================================================================
+// Available Methods Type Helper
+// =============================================================================
+
+/**
+ * Get the transfer methods available between two hosts.
+ * Useful for documentation and runtime checks.
+ */
+export type AvailableTransferMethods<
+    T extends TopologySchema,
+    Source extends HostIds<T> | 'local',
+    Dest extends HostIds<T>
+> = {
+    rsync: ValidTransferMethod<T, Source, Dest, 'rsync'> extends never ? false : true;
+    scp: ValidTransferMethod<T, Source, Dest, 'scp'> extends never ? false : true;
+    http: true;  // Always available
+    auto: true;  // Always available
+};
diff --git a/packages/client/client-fluent/src/typed-mset.ts b/packages/client/client-fluent/src/typed-mset.ts
new file mode 100644
index 0000000..73386f8
--- /dev/null
+++ b/packages/client/client-fluent/src/typed-mset.ts
@@ -0,0 +1,331 @@
+/**
+ * typedMset - Topology-Aware Entry Point
+ *
+ * This is the typed version of mset() that provides compile-time
+ * validation of network operations based on your topology schema.
+ *
+ * @example
+ * ```typescript
+ * // 1. Define your topology
+ * interface MyTopology extends TopologySchema {
+ *     hosts: {
+ *         'server-1': { networks: ['home-tailnet'] };
+ *         'server-2': { networks: ['home-tailnet'] };
+ *         'office-server': { networks: ['office-lan'] };
+ *     };
+ *     networks: {
+ *         'home-tailnet': { type: 'tailscale' };
+ *         'office-lan': { type: 'lan' };
+ *     };
+ * }
+ *
+ * // 2. Use typedMset with your topology
+ * await typedMset<MyTopology>()
+ *     .ssh('server-1')
+ *     .transfer({
+ *         dest: 'server-2',
+ *         source: '/tmp/file',
+ *         destPath: '/tmp/file',
+ *         method: 'http',  // OK: http works on Tailscale
+ *     });
+ *
+ * // 3. Compile error if method unavailable
+ * await typedMset<MyTopology>()
+ *     .ssh('server-1')
+ *     .transfer({
+ *         dest: 'server-2',
+ *         method: 'rsync',  // ERROR: Tailscale doesn't have directSSH
+ *     });
+ * ```
+ */
+
+import type { Grant } from '@mset/grants';
+import type {
+    TopologySchema,
+    DefaultTopology,
+    HostIds,
+    ValidTransferMethod,
+    TransferMethodType,
+    buildReachabilityGraph,
+    NetworkTopologyConfig,
+    ReachabilityGraph,
+} from '@mset/topology';
+import type {
+    TypedChainBuilder,
+    TypedTransferOptions,
+    TypedTransferResult,
+} from './typed-chain.js';
+import type { ChainExecResult, ExecOptions, ChainContext, MsetTraceRecord, MsetOptions } from './chain-builder.js';
+
+// =============================================================================
+// TypedMset Options
+// =============================================================================
+
+/**
+ * Options for typedMset entry point.
+ */
+export interface TypedMsetOptions<T extends TopologySchema = DefaultTopology> extends MsetOptions {
+    /**
+     * Runtime topology configuration for reachability checks.
+     * This is used at runtime to validate connectivity.
+     */
+    topologyConfig?: NetworkTopologyConfig;
+}
+
+// =============================================================================
+// TypedFluentChainBuilder Implementation
+// =============================================================================
+
+/**
+ * Implementation of TypedChainBuilder.
+ * Wraps FluentChainBuilder and adds compile-time topology checks.
+ */
+class TypedFluentChainBuilderImpl<
+    T extends TopologySchema,
+    Host extends HostIds<T> | 'local',
+    G extends Grant
+> implements TypedChainBuilder<T, Host, G> {
+    private readonly _topology: T;
+    private readonly _currentHost: Host;
+    private readonly _options: TypedMsetOptions<T>;
+    private readonly _reachability: ReachabilityGraph | null;
+    private readonly _traceRecords: MsetTraceRecord[];
+
+    // Placeholder chain - in reality this would wrap FluentChainBuilder
+    private readonly _chain: unknown[];
+
+    constructor(
+        topology: T,
+        currentHost: Host,
+        options: TypedMsetOptions<T>,
+        reachability: ReachabilityGraph | null,
+        chain: unknown[] = [],
+        traceRecords: MsetTraceRecord[] = []
+    ) {
+        this._topology = topology;
+        this._currentHost = currentHost;
+        this._options = options;
+        this._reachability = reachability;
+        this._chain = chain;
+        this._traceRecords = traceRecords;
+    }
+
+    // =========================================================================
+    // Navigation Methods
+    // =========================================================================
+
+    ssh<H extends HostIds<T> & string>(
+        host: H,
+        _options?: { user?: string; keySecret?: string }
+    ): TypedChainBuilder<T, H, G> {
+        this._traceRecords.push({
+            operation: 'ssh.connect',
+            providerName: 'ssh',
+            method: 'ssh',
+            args: [host, _options],
+            timestamp: Date.now(),
+        });
+
+        return new TypedFluentChainBuilderImpl<T, H, G>(
+            this._topology,
+            host,
+            this._options,
+            this._reachability,
+            [...this._chain, { type: 'ssh', host }],
+            this._traceRecords
+        );
+    }
+
+    pct(
+        vmid: number,
+        options?: Record<string, unknown>
+    ): TypedChainBuilder<T, Host, G> {
+        this._traceRecords.push({
+            operation: 'pct.enter',
+            providerName: 'pct',
+            method: 'pct',
+            args: [vmid, options],
+            timestamp: Date.now(),
+        });
+
+        return new TypedFluentChainBuilderImpl<T, Host, G>(
+            this._topology,
+            this._currentHost,
+            this._options,
+            this._reachability,
+            [...this._chain, { type: 'pct', vmid }],
+            this._traceRecords
+        );
+    }
+
+    docker(
+        container: string,
+        options?: { runtime?: 'docker' | 'podman' }
+    ): TypedChainBuilder<T, Host, G> {
+        this._traceRecords.push({
+            operation: 'docker.enter',
+            providerName: 'docker',
+            method: 'docker',
+            args: [container, options],
+            timestamp: Date.now(),
+        });
+
+        return new TypedFluentChainBuilderImpl<T, Host, G>(
+            this._topology,
+            this._currentHost,
+            this._options,
+            this._reachability,
+            [...this._chain, { type: 'docker', container }],
+            this._traceRecords
+        );
+    }
+
+    // =========================================================================
+    // Execution
+    // =========================================================================
+
+    async exec(command: string, _options?: ExecOptions): Promise<ChainExecResult> {
+        this._traceRecords.push({
+            operation: 'exec.run',
+            providerName: 'exec',
+            method: 'exec',
+            args: [command, _options],
+            timestamp: Date.now(),
+        });
+
+        // In full implementation, this would call the real executor
+        // For now, return a placeholder
+        throw new Error('TypedChainBuilder.exec() not yet fully implemented - use mset() for now');
+    }
+
+    // =========================================================================
+    // Transfer (Topology-Constrained)
+    // =========================================================================
+
+    transfer<
```

</details>

---

### Commit: `dfecb13`

**Message**: refactor(client-fluent): remediate type safety workarounds

```
Author: vanderstack
Date: Sat Dec 27 15:56:06 2025 -0700

refactor(client-fluent): remediate type safety workarounds

- Replace 'any' usage with proper typed interfaces
- Fix missing SshAPI import
- Use explicit IProvider casting for registry lookups
- Properly type FluentSshConnection generics


 packages/client-fluent/src/fluent-context.ts | 21 +++++--------
 pnpm-lock.yaml                               | 44 ++++++++++++++++++++++++++++
 2 files changed, 52 insertions(+), 13 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-fluent/src/fluent-context.ts b/packages/client-fluent/src/fluent-context.ts
index 6d8e39d..cbf98ba 100644
--- a/packages/client-fluent/src/fluent-context.ts
+++ b/packages/client-fluent/src/fluent-context.ts
@@ -9,10 +9,11 @@ import type { IContext } from '@mset/context';
 import type { Grant } from '@mset/grants';
 import { createContext, capGrant } from '@mset/client';
 import { SshProvider } from '@mset/provider-ssh';
-import type { SshConnection } from '@mset/provider-ssh';
+import type { SshConnection, SshAPI } from '@mset/provider-ssh';
 import { ShellProvider } from '@mset/provider-shell';
 import type { ShellAPI } from '@mset/provider-shell';
 import type { ProviderRegistry } from '@mset/provider-registry';
+import type { IProvider } from '@mset/context';
 
 /**
  * Trace record for unwrap() code generation.
@@ -98,8 +99,7 @@ export class FluentContext {
     async ssh(host: string): Promise<FluentSshConnection> {
         this._recordTrace('ssh', 'connect', [host]);
         const provider = this._options.registry?.get('ssh') ?? SshProvider;
-        // eslint-disable-next-line @typescript-eslint/no-explicit-any
-        const sshApi = this._ctx.use(provider) as any;
+        const sshApi = this._ctx.use(provider as IProvider<SshAPI, Grant>);
         const conn = await sshApi.connect(host);
         return new FluentSshConnection(conn, this._options, this._trace);
     }
@@ -110,8 +110,7 @@ export class FluentContext {
     async exec(command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
         this._recordTrace('shell', 'exec', [command]);
         const provider = this._options.registry?.get('shell') ?? ShellProvider;
-        // eslint-disable-next-line @typescript-eslint/no-explicit-any
-        const shell = this._ctx.use(provider) as ShellAPI;
+        const shell = this._ctx.use(provider as IProvider<ShellAPI, Grant>);
         const result = await shell.exec(command);
         return { stdout: result.stdout, stderr: result.stderr ?? '', exitCode: result.exitCode };
     }
@@ -122,8 +121,7 @@ export class FluentContext {
     shell(): ShellAPI {
         this._recordTrace('shell', 'use', []);
         const provider = this._options.registry?.get('shell') ?? ShellProvider;
-        // eslint-disable-next-line @typescript-eslint/no-explicit-any
-        return this._ctx.use(provider) as ShellAPI;
+        return this._ctx.use(provider as IProvider<ShellAPI, Grant>);
     }
 
     private _recordTrace(providerName: string, method: string, args: unknown[]): void {
@@ -145,13 +143,11 @@ export class FluentContext {
  * Provides chainable methods for remote operations.
  */
 export class FluentSshConnection {
-    // eslint-disable-next-line @typescript-eslint/no-explicit-any
-    private readonly _conn: any;
+    private readonly _conn: SshConnection<any>;
     private readonly _trace: FluentTraceRecord[];
     private readonly _options: FluentContextOptions;
 
-    // eslint-disable-next-line @typescript-eslint/no-explicit-any
-    constructor(conn: any, options: FluentContextOptions = {}, trace: FluentTraceRecord[] = []) {
+    constructor(conn: SshConnection<any>, options: FluentContextOptions = {}, trace: FluentTraceRecord[] = []) {
         this._conn = conn;
         this._options = options;
         this._trace = options.trace ? trace : [];
@@ -160,8 +156,7 @@ export class FluentSshConnection {
     /**
      * Get the underlying connection.
      */
-    // eslint-disable-next-line @typescript-eslint/no-explicit-any
-    get connection(): any {
+    get connection(): SshConnection<any> {
         return this._conn;
     }
 
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index ba8c7aa..81b872e 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -208,6 +208,34 @@ importers:
         specifier: ^5.9.3
         version: 5.9.3
 
+  packages/client-fluent:
+    dependencies:
+      '@mset/client':
+        specifier: workspace:*
+        version: link:../client
+      '@mset/context':
+        specifier: workspace:*
+        version: link:../context
+      '@mset/grants':
+        specifier: workspace:*
+        version: link:../grants
+      '@mset/provider-registry':
+        specifier: workspace:*
+        version: link:../provider-registry
+      '@mset/provider-shell':
+        specifier: workspace:*
+        version: link:../provider-shell
+      '@mset/provider-ssh':
+        specifier: workspace:*
+        version: link:../provider-ssh
+    devDependencies:
+      typescript:
+        specifier: ^5.9.3
+        version: 5.9.3
+      vitest:
+        specifier: ^3.2.4
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+
   packages/context:
     dependencies:
       '@mset/agent-errors':
@@ -549,6 +577,22 @@ importers:
         specifier: ^3.2.4
         version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
+  packages/provider-registry:
+    dependencies:
+      '@mset/context':
+        specifier: workspace:*
+        version: link:../context
+      '@mset/grants':
+        specifier: workspace:*
+        version: link:../grants
+    devDependencies:
+      typescript:
+        specifier: ^5.9.3
+        version: 5.9.3
+      vitest:
+        specifier: ^3.2.4
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+
   packages/provider-satchel:
     dependencies:
       '@mset/context':
```

</details>

---

### Commit: `4ee9875`

**Message**: docs: improve type safety pattern - eliminate runtime footgun

```
Author: MSET Agent
Date: Mon Dec 22 11:52:30 2025 -0700

docs: improve type safety pattern - eliminate runtime footgun

- Replace requireCapability() runtime checks with compile-time type erasure
- Methods only exist on types when capability is present
- TypeScript refuses to compile code calling non-existent methods
- Updated both provider and step developer examples in research doc


 docs/research/gherkin-runbook-paradigm.md | 86 ++++++++++++++++++-------------
 1 file changed, 51 insertions(+), 35 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/gherkin-runbook-paradigm.md b/docs/research/gherkin-runbook-paradigm.md
index 2d49729..70a6a0a 100644
--- a/docs/research/gherkin-runbook-paradigm.md
+++ b/docs/research/gherkin-runbook-paradigm.md
@@ -483,41 +483,50 @@ The key insight: **Each layer only needs to understand the layer immediately bel
 **Example**: Adding a new Tailscale provider
 
 ```typescript
-// 1. Define interface with capability requirements
-interface ITailscaleProvider<C extends Capability> {
-    // Read operations - available with 'execute'
-    status(): C extends 'execute' ? Promise<TailscaleStatus> : never;
+// 1. Define capability-specific operation types (methods only exist when capability is present)
+type TailscaleCore = {
+    readonly status: () => Promise<TailscaleStatus>;
+};
+
+type TailscaleMutateOps = {
+    readonly rotateKey: () => Promise<void>;
+};
+
+type TailscaleAdminOps = {
+    readonly createAuthKey: () => Promise<AuthKey>;
+};
+
+// 2. Provider type includes operations based on capability via intersection
+type TailscaleProvider<C extends Capability> = 
+    TailscaleCore &
+    (C extends 'mutate' | 'admin' | 'destroy' ? TailscaleMutateOps : {}) &
+    (C extends 'admin' ? TailscaleAdminOps : {});
+
+// 3. Factory function creates the properly-typed provider
+function createTailscaleProvider<C extends Capability>(
+    node: INodeBuilderRaw<C, any, any, any>
+): TailscaleProvider<C> {
+    const core: TailscaleCore = {
+        status: () => node.exec('tailscale status --json').then(JSON.parse)
+    };
     
-    // Write operations - require 'mutate'
-    rotateKey(): C extends 'mutate' ? Promise<void> : never;
-    
-    // Admin operations - require 'admin'
-    createAuthKey(): C extends 'admin' ? Promise<AuthKey> : never;
+    // TypeScript enforces: can only add mutateOps if C extends 'mutate'
+    return core as TailscaleProvider<C>;
 }
 
-// 2. Implement with type guards
-class TailscaleProvider<C extends Capability> implements ITailscaleProvider<C> {
-    constructor(private node: INodeBuilderRaw<C, any, any, any>) {}
-    
-    async status(): Promise<TailscaleStatus> {
-        return JSON.parse(await this.node.exec('tailscale status --json'));
-    }
-    
-    async rotateKey(): Promise<void> {
-        // Runtime check complements compile-time check
-        this.requireCapability('mutate');
-        await this.node.exec('tailscale up --authkey=...');
-    }
-}
-
-// 3. Register with 01 Client for chaining
+// 4. Register with 01 Client for chaining
 declare module '@mset/client-impl' {
     interface INodeBuilderRaw<C, P, H, S> {
-        tailscale: ITailscaleProvider<C>;
+        tailscale: TailscaleProvider<C>;
     }
 }
 ```
 
+> [!IMPORTANT]
+> **Compile-Time Enforcement**: With this pattern, `rotateKey()` **does not exist** on 
+> `TailscaleProvider<'execute'>`. TypeScript refuses to compile code that attempts to call it.
+> No runtime checks needed—the footgun is eliminated at the type level.
+
 **Entry Point**: Start here when you need to integrate a new tool or service into the ecosystem.
 
 **Output**: A typed provider that step developers can use.
@@ -547,15 +556,16 @@ declare module '@mset/client-impl' {
 **Example**: Creating Tailscale steps from the provider
 
 ```typescript
-// steps/read-only/tailscale.steps.ts
-// These steps only require 'execute' capability
+// steps/tailscale.steps.ts
+// Read-only steps (execute capability)
 
 Given('I have Tailscale status access', async function() {
-    // Establish read-only Tailscale access
-    state.tailscale = state.client.tailscale;
+    requireExecute(state);  // Narrows state.client to INodeBuilderRaw<'execute'>
+    state.tailscale = createTailscaleProvider(state.client);
 });
 
 When('I check the Tailscale status', async function() {
+    // TypeScript allows: status() exists on TailscaleProvider<'execute'>
     state.tailscaleStatus = await state.tailscale.status();
 });
 
@@ -565,20 +575,26 @@ Then('I should see {int} connected nodes', async function(count: number) {
 ```
 
 ```typescript
-// steps/mutating/tailscale.steps.ts
-// These steps require 'mutate' capability
+// steps/tailscale.steps.ts (continued)
+// Mutating steps (mutate capability)
 
 Given('I have Tailscale admin access', async function() {
-    requireCapability(state.client, 'mutate', 
-        'Tailscale admin access requires "Given I have write access"');
-    state.tailscale = state.client.tailscale;
+    requireMutate(state);  // Narrows state.client to INodeBuilderRaw<'mutate'>
+    // Now tailscale has TailscaleMutateOps included in its type
+    state.tailscale = createTailscaleProvider(state.client);
 });
 
 When('I rotate the Tailscale authentication key', async function() {
+    // TypeScript allows: rotateKey() exists on TailscaleProvider<'mutate'>
     await state.tailscale.rotateKey();
 });
 ```
 
+> [!TIP]
+> **Type Safety Cascade**: If a step developer forgets `requireMutate(state)` but still calls 
+> `rotateKey()`, TypeScript **refuses to compile**. The method doesn't exist on the type.
+> This eliminates footguns at the step definition layer.
+
 **Key Practice**: Step text should be chosen for **human clarity**, not technical accuracy:
 
 | ❌ Technical | ✅ Human |
```

</details>

---

