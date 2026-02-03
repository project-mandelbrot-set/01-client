# Archaeology Review: type-state-pattern

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `type-state-pattern` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/type-state-pattern-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: type-state-pattern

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
5. **Focus on your domain**: Only analyze patterns relevant to `type-state-pattern`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `type-state-pattern`

```
ff784a7 feat: add compile-time topology example
c89c0c9 feat: add compile-time topology safety (Phase B+C)
```

---

## Commit Details

### Commit: `ff784a7`

**Message**: feat: add compile-time topology example

```
Author: Shadow Runner
Date: Mon Jan 5 13:34:05 2026 -0700

feat: add compile-time topology example

Added examples/topology-compile-time-example.ts demonstrating:
- TopologySchema definition with hosts and networks
- Tailscale network augmentation import
- Valid operations (http on Tailscale, rsync on LAN)
- Commented invalid operations showing compile errors
- Type-level computation explanations

Updated task.md with Phase 10 progress.


 examples/topology-compile-time-example.ts | 191 ++++++++++++++++++++++++++++++
 1 file changed, 191 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/topology-compile-time-example.ts b/examples/topology-compile-time-example.ts
new file mode 100644
index 0000000..98f9547
--- /dev/null
+++ b/examples/topology-compile-time-example.ts
@@ -0,0 +1,191 @@
+/**
+ * Topology Compile-Time Safety Example
+ *
+ * This example demonstrates how the type system prevents invalid
+ * network operations at compile time.
+ *
+ * Run: npx tsx examples/topology-compile-time-example.ts
+ */
+
+import { typedMset } from '@mset/client-fluent';
+import type { TopologySchema } from '@mset/topology';
+
+// Import Tailscale provider to register the 'tailscale' network type
+// This adds 'tailscale' to NetworkTypes via module augmentation
+import '@mset/provider-tailscale';
+
+// =============================================================================
+// 1. Define Your Topology
+// =============================================================================
+
+/**
+ * Example topology representing a home lab with:
+ * - Proxmox hosts connected via Tailscale (directSSH: false)
+ * - Office servers connected via LAN (directSSH: true)
+ */
+interface MyHomeLabTopology extends TopologySchema {
+    hosts: {
+        // Proxmox hosts on Tailscale - NO direct SSH
+        'server-1': { networks: readonly ['home-tailnet'] };
+        'server-2': { networks: readonly ['home-tailnet'] };
+        'server-3': { networks: readonly ['home-tailnet'] };
+
+        // Office servers on LAN - HAVE direct SSH
+        'office-server-1': { networks: readonly ['office-lan'] };
+        'office-server-2': { networks: readonly ['office-lan'] };
+    };
+    networks: {
+        // Tailscale may use DERP relay - not reliable for large transfers
+        'home-tailnet': { type: 'tailscale' };
+
+        // LAN has full direct connectivity
+        'office-lan': { type: 'lan' };
+    };
+}
+
+// =============================================================================
+// 2. Valid Operations (Compile Successfully)
+// =============================================================================
+
+async function validOperations() {
+    console.log('=== Valid Operations ===\n');
+
+    // HTTP transfer on Tailscale - WORKS
+    // Tailscale supports directTCP, so HTTP transfers are reliable
+    console.log('1. HTTP transfer on Tailscale (OK)');
+    await typedMset<MyHomeLabTopology>()
+        .ssh('server-1')
+        .transfer({
+            dest: 'server-2',
+            source: '/tmp/file.tar',
+            destPath: '/tmp/file.tar',
+            method: 'http',  // ✅ Compiles - HTTP works on Tailscale
+        });
+
+    // Auto transfer on Tailscale - WORKS
+    // System picks appropriate method based on capabilities
+    console.log('2. Auto transfer on Tailscale (OK)');
+    await typedMset<MyHomeLabTopology>()
+        .ssh('server-1')
+        .transfer({
+            dest: 'server-2',
+            source: '/tmp/file.tar',
+            destPath: '/tmp/file.tar',
+            method: 'auto',  // ✅ Compiles - auto always available
+        });
+
+    // rsync on LAN - WORKS
+    // LAN has directSSH: true
+    console.log('3. rsync on LAN (OK)');
+    await typedMset<MyHomeLabTopology>()
+        .ssh('office-server-1')
+        .transfer({
+            dest: 'office-server-2',
+            source: '/tmp/file.tar',
+            destPath: '/tmp/file.tar',
+            method: 'rsync',  // ✅ Compiles - LAN has directSSH
+        });
+
+    console.log('\n✅ All valid operations would compile and run successfully!\n');
+}
+
+// =============================================================================
+// 3. Invalid Operations (Compile Errors)
+// =============================================================================
+
+/*
+ * UNCOMMENT THE CODE BELOW TO SEE COMPILE-TIME ERRORS
+ *
+ * These operations are INVALID because:
+ * - Tailscale has directSSH: false
+ * - rsync and scp require directSSH: true
+ *
+ * The type system prevents these at compile time!
+ */
+
+// async function invalidOperations() {
+//     // ❌ COMPILE ERROR: rsync on Tailscale
+//     // Type error: Argument of type '"rsync"' is not assignable to parameter of type 'never'
+//     await typedMset<MyHomeLabTopology>()
+//         .ssh('server-1')
+//         .transfer({
+//             dest: 'server-2',
+//             source: '/tmp/file.tar',
+//             destPath: '/tmp/file.tar',
+//             method: 'rsync',  // ❌ ERROR: 'rsync' requires directSSH
+//         });
+
+//     // ❌ COMPILE ERROR: scp on Tailscale
+//     await typedMset<MyHomeLabTopology>()
+//         .ssh('server-2')
+//         .transfer({
+//             dest: 'server-3',
+//             source: '/tmp/file.tar',
+//             destPath: '/tmp/file.tar',
+//             method: 'scp',  // ❌ ERROR: 'scp' requires directSSH
+//         });
+// }
+
+// =============================================================================
+// 4. Type-Level Verification
+// =============================================================================
+
+/**
+ * These type aliases demonstrate the compile-time computation:
+ */
+import type { CanDirectSSH, ValidTransferMethod, NetworkBetween } from '@mset/topology';
+
+// Network between proxmox hosts is 'tailscale'
+type NetworkP1P2 = NetworkBetween<MyHomeLabTopology, 'server-1', 'server-2'>;
+// Result: 'tailscale'
+
+// Can proxmox hosts SSH directly? NO
+type CanP1P2SSH = CanDirectSSH<MyHomeLabTopology, 'server-1', 'server-2'>;
+// Result: false
+
+// Is rsync valid between proxmox hosts? NO (becomes 'never')
+type RsyncValid = ValidTransferMethod<MyHomeLabTopology, 'server-1', 'server-2', 'rsync'>;
+// Result: never
+
+// Is http valid between proxmox hosts? YES
+type HttpValid = ValidTransferMethod<MyHomeLabTopology, 'server-1', 'server-2', 'http'>;
+// Result: 'http'
+
+// Can office servers SSH directly? YES
+type CanOfficeSsh = CanDirectSSH<MyHomeLabTopology, 'office-server-1', 'office-server-2'>;
+// Result: true
+
+// Is rsync valid between office servers? YES
+type OfficeRsyncValid = ValidTransferMethod<MyHomeLabTopology, 'office-server-1', 'office-server-2', 'rsync'>;
+// Result: 'rsync'
+
+// =============================================================================
+// Main
+// =============================================================================
+
+async function main() {
+    console.log('╔═══════════════════════════════════════════════════════════════╗');
+    console.log('║         Topology Compile-Time Safety Demonstration            ║');
+    console.log('╚═══════════════════════════════════════════════════════════════╝\n');
+
+    console.log('This example shows how typedMset<T>() provides compile-time');
+    console.log('validation of network operations based on your topology.\n');
+
+    console.log('Key insight:');
+    console.log('  - Tailscale network has directSSH: false');
+    console.log('  - rsync/scp require directSSH: true');
+    console.log('  - Attempting rsync on Tailscale = COMPILE ERROR\n');
+
+    await validOperations();
+
+    console.log('Try uncommenting the invalidOperations() function to see');
+    console.log('compile errors for rsync on Tailscale networks.\n');
+
+    console.log('Type-level computations:');
+    console.log('  NetworkBetween<Topology, "server-1", "server-2"> = tailscale');
+    console.log('  CanDirectSSH<Topology, "server-1", "server-2"> = false');
+    console.log('  ValidTransferMethod<..., "rsync"> = never (BLOCKED!)');
+    console.log('  ValidTransferMethod<..., "http"> = "http" (OK)');
+}
+
+main().catch(console.error);
```

</details>

---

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

