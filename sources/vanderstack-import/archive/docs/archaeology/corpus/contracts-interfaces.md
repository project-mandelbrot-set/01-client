# Archaeology Review: contracts-interfaces

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `contracts-interfaces` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/contracts-interfaces-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: contracts-interfaces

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
5. **Focus on your domain**: Only analyze patterns relevant to `contracts-interfaces`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `contracts-interfaces`

```
78f0bd2 feat: add topology provider contract and debug utilities (Phase 2)
469c6ef feat: Add getExecutor() to IContext for type-safe executor access
13351e2 refactor: Add IContextExtension for pluggable features (R-OPT-05)
96c6621 feat(context): Integrate audit trail into IContext (R-AUDIT-02, R-AUDIT-04)
6c821cf refactor: unify provider interfaces - single paradigm
16e1c8a feat: add @mset/client-api contracts package
```

---

## Commit Details

### Commit: `78f0bd2`

**Message**: feat: add topology provider contract and debug utilities (Phase 2)

```
Author: Shadow Runner
Date: Mon Jan 5 15:40:42 2026 -0700

feat: add topology provider contract and debug utilities (Phase 2)

- Add topology-debug.ts: runtime topology state, formatTopology(),
  serializeTopology(), validateTransfer() pre-flight check
- Add topology-provider.ts: ITopologyProvider interface,
  TopologyEmission, TopologyDestruction, transform primitives
- Add descriptive error types: DirectSSH_NotAvailable, Host_Unknown,
  Host_Unavailable for better TypeScript error hints
- Export all new APIs from @mset/topology
- Add @mset/topology dependency to @mset/contrib
- Re-export topology provider APIs from @mset/contrib facade

Runtime utilities mirror compile-time types for dual-layer safety:
- Compile-time: type errors prevent invalid operations
- Runtime: pre-flight validation with helpful diagnostics


 packages/contrib/contrib/package.json           |   3 +-
 packages/contrib/contrib/src/index.ts           |  37 +++
 packages/core/topology/src/index.ts             |  35 +++
 packages/core/topology/src/topology-debug.ts    | 293 ++++++++++++++++++++++++
 packages/core/topology/src/topology-provider.ts | 168 ++++++++++++++
 pnpm-lock.yaml                                  |   3 +
 6 files changed, 538 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/package.json b/packages/contrib/contrib/package.json
index 2c65b68..4253b37 100644
--- a/packages/contrib/contrib/package.json
+++ b/packages/contrib/contrib/package.json
@@ -25,7 +25,8 @@
         "@mset/context": "workspace:*",
         "@mset/executor": "workspace:*",
         "@mset/types": "workspace:*",
-        "@mset/provider-core": "workspace:*"
+        "@mset/provider-core": "workspace:*",
+        "@mset/topology": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/contrib/contrib/src/index.ts b/packages/contrib/contrib/src/index.ts
index 4e4de62..fe58d96 100644
--- a/packages/contrib/contrib/src/index.ts
+++ b/packages/contrib/contrib/src/index.ts
@@ -149,3 +149,40 @@ export {
     TailscaleExecutionHandler,
     LocalExecutionHandler,
 } from '@mset/executor';
+
+// =============================================================================
+// Topology Provider Contract (from @mset/topology)
+// For providers that modify infrastructure topology.
+// =============================================================================
+
+export type {
+    // Provider interface
+    TopologyEmission,
+    TopologyDestruction,
+    ITopologyProvider,
+    TopologyProviderOptions,
+    TopologyTransform,
+    // Runtime topology state
+    RuntimeTopologyState,
+    RuntimeHostState,
+    TopologyStateSnapshot,
+    TopologyValidation,
+    // Descriptive error types
+    DirectSSH_NotAvailable,
+    Host_Unknown,
+    Host_Unavailable,
+} from '@mset/topology';
+
+export {
+    // Transform primitives
+    addHostTransform,
+    addNodeTransform,
+    destroyTransform,
+    // Runtime utilities
+    createEmptyRuntimeTopology,
+    runtimeAddHost,
+    runtimeAddNode,
+    formatTopology,
+    serializeTopology,
+    validateTransfer,
+} from '@mset/topology';
diff --git a/packages/core/topology/src/index.ts b/packages/core/topology/src/index.ts
index 097a8ff..81b2ce5 100644
--- a/packages/core/topology/src/index.ts
+++ b/packages/core/topology/src/index.ts
@@ -99,3 +99,38 @@ export type {
     LxcNodeId,
     DockerNodeId,
 } from './topology-state.js';
+
+// Topology Debugging & Runtime Utilities
+export type {
+    RuntimeTopologyState,
+    RuntimeHostState,
+    TopologyStateSnapshot,
+    TopologyValidation,
+    DirectSSH_NotAvailable,
+    Host_Unknown,
+    Host_Unavailable,
+} from './topology-debug.js';
+
+export {
+    createEmptyRuntimeTopology,
+    runtimeAddHost,
+    runtimeAddNode,
+    formatTopology,
+    serializeTopology,
+    validateTransfer,
+} from './topology-debug.js';
+
+// Topology Provider Contract
+export type {
+    TopologyEmission,
+    TopologyDestruction,
+    ITopologyProvider,
+    TopologyProviderOptions,
+    TopologyTransform,
+} from './topology-provider.js';
+
+export {
+    addHostTransform,
+    addNodeTransform,
+    destroyTransform,
+} from './topology-provider.js';
diff --git a/packages/core/topology/src/topology-debug.ts b/packages/core/topology/src/topology-debug.ts
new file mode 100644
index 0000000..59bd8e9
--- /dev/null
+++ b/packages/core/topology/src/topology-debug.ts
@@ -0,0 +1,293 @@
+/**
+ * Topology Debugging Utilities
+ *
+ * Runtime utilities for inspecting and debugging topology state.
+ * These complement compile-time type safety with rich runtime diagnostics.
+ *
+ * @example
+ * ```typescript
+ * // During development, inspect accumulated topology
+ * const chain = mset().ssh('p1').ssh('p2').pct(100);
+ * console.log(inspectTopology(chain));
+ *
+ * // Output:
+ * // Topology State:
+ * //   currentHost: proxmox-2:lxc:100
+ * //   currentPlatform: linux
+ * //   path: local → proxmox-1 → proxmox-2 → proxmox-2:lxc:100
+ * //   hosts: 3 known (proxmox-1, proxmox-2, proxmox-2:lxc:100)
+ * //   edges: 3 proven connections
+ * ```
+ */
+
+import type { TopologyState, EmptyTopology } from './topology-state.js';
+
+// =============================================================================
+// Runtime Topology State
+// =============================================================================
+
+/**
+ * Runtime representation of topology state.
+ * Mirrors the compile-time TopologyState but with actual values.
+ */
+export interface RuntimeTopologyState {
+    readonly hosts: Map<string, RuntimeHostState>;
+    readonly edges: Array<[string, string]>;
+    readonly path: string[];
+    readonly currentHost: string;
+    readonly currentPlatform: string;
+}
+
+export interface RuntimeHostState {
+    readonly platform: string;
+    readonly parent?: string;
+    readonly available: boolean;
+    readonly metadata?: Record<string, unknown>;
+}
+
+/**
+ * Create an empty runtime topology state.
+ */
+export function createEmptyRuntimeTopology(): RuntimeTopologyState {
+    return {
+        hosts: new Map(),
+        edges: [],
+        path: ['local'],
+        currentHost: 'local',
+        currentPlatform: 'unknown',
+    };
+}
+
+/**
+ * Add a host to runtime topology state.
+ */
+export function runtimeAddHost(
+    state: RuntimeTopologyState,
+    hostId: string,
+    platform: string = 'linux'
+): RuntimeTopologyState {
+    const newHosts = new Map(state.hosts);
+    newHosts.set(hostId, {
+        platform,
+        available: true,
+    });
+
+    return {
+        hosts: newHosts,
+        edges: [...state.edges, [state.currentHost, hostId]],
+        path: [...state.path, hostId],
+        currentHost: hostId,
+        currentPlatform: platform,
+    };
+}
+
+/**
+ * Add a child node to runtime topology state.
+ */
+export function runtimeAddNode(
+    state: RuntimeTopologyState,
+    nodeId: string,
+    platform: string = 'linux'
+): RuntimeTopologyState {
+    const newHosts = new Map(state.hosts);
+    newHosts.set(nodeId, {
+        platform,
+        parent: state.currentHost,
+        available: true,
+    });
+
+    return {
+        hosts: newHosts,
+        edges: [...state.edges, [state.currentHost, nodeId]],
+        path: [...state.path, nodeId],
+        currentHost: nodeId,
+        currentPlatform: platform,
+    };
+}
+
+// =============================================================================
+// Topology Inspection
+// =============================================================================
+
+/**
+ * Format topology state as a human-readable string.
+ * Useful for debugging and logging.
+ */
+export function formatTopology(state: RuntimeTopologyState): string {
+    const lines: string[] = [];
+
+    lines.push('Topology State:');
+    lines.push(`  currentHost: ${state.currentHost}`);
+    lines.push(`  currentPlatform: ${state.currentPlatform}`);
+    lines.push(`  path: ${state.path.join(' → ')}`);
+    lines.push(`  hosts: ${state.hosts.size} known`);
+
+    if (state.hosts.size > 0) {
+        for (const [id, info] of state.hosts) {
+            const parent = info.parent ? ` (child of ${info.parent})` : '';
+            const avail = info.available ? '' : ' [UNAVAILABLE]';
+            lines.push(`    - ${id}: ${info.platform}${parent}${avail}`);
+        }
+    }
+
+    lines.push(`  edges: ${state.edges.length} proven connections`);
+    for (const [from, to] of state.edges) {
+        lines.push(`    - ${from} → ${to}`);
+    }
+
+    return lines.join('\n');
+}
+
+/**
+ * Serialize topology state to JSON for audit logs.
+ */
+export function serializeTopology(state: RuntimeTopologyState): TopologyStateSnapshot {
+    return {
+        timestamp: new Date().toISOString(),
+        currentHost: state.currentHost,
+        currentPlatform: state.currentPlatform,
+        path: [...state.path],
+        hosts: Object.fromEntries(
+            Array.from(state.hosts.entries()).map(([id, info]) => [
+                id,
+                {
+                    platform: info.platform,
+                    parent: info.parent,
+                    available: info.available,
+                },
+            ])
+        ),
+        edges: state.edges.map(([from, to]) => ({ from, to })),
+    };
+}
+
+/**
+ * Serialized snapshot of topology state for audit logs.
+ */
+export interface TopologyStateSnapshot {
+    readonly timestamp: string;
+    readonly currentHost: string;
+    readonly currentPlatform: string;
+    readonly path: string[];
+    readonly hosts: Record<string, {
+        platform: string;
+        parent?: string;
+        available: boolean;
+    }>;
+    readonly edges: Array<{ from: string; to: string }>;
+}
+
+// =============================================================================
+// Pre-Flight Validation
+// =============================================================================
+
+/**
+ * Validation result with diagnostics.
+ */
+export interface TopologyValidation {
+    readonly valid: boolean;
+    readonly operation: string;
+    readonly source: string;
+    readonly destination: string;
+    readonly reason?: string;
+    readonly suggestions: string[];
+}
+
+/**
+ * Validate a transfer operation at runtime.
+ * Provides helpful diagnostics when operation would fail.
+ */
+export function validateTransfer(
+    state: RuntimeTopologyState,
+    destination: string,
+    method: 'rsync' | 'scp' | 'http' | 'auto'
+): TopologyValidation {
+    const source = state.currentHost;
+
+    // Check if destination is known
+    const destHost = state.hosts.get(destination);
+
+    // Check if there's a proven edge
+    const hasEdge = state.edges.some(
+        ([from, to]) =>
+            (from === source && to === destination) ||
+            (from === destination && to === source)
+    );
+
+    // For SSH-based methods, we need to know about the destination
+    if (method === 'rsync' || method === 'scp') {
+        if (!destHost) {
+            return {
+                valid: false,
+                operation: `transfer (${method})`,
+                source,
+                destination,
+                reason: `Destination '${destination}' is not in known topology`,
+                suggestions: [
+                    `Use method: 'auto' to let the system choose`,
+                    `SSH to '${destination}' first to establish connectivity`,
+                    `If host is external, consider using http transfer`,
+                ],
+            };
+        }
+
+        if (!hasEdge && !destHost.parent) {
+            return {
+                valid: false,
+                operation: `transfer (${method})`,
+                source,
+                destination,
+                reason: `No proven connection between '${source}' and '${destination}'`,
+                suggestions: [
+                    `Use method: 'http' for hosts without direct SSH`,
+                    `Use method: 'auto' to let the system choose`,
+                    `Establish SSH connection to prove connectivity`,
+                ],
+            };
+        }
+    }
+
+    return {
+        valid: true,
+        operation: `transfer (${method})`,
+        source,
+        destination,
+        suggestions: [],
+    };
+}
+
+// =============================================================================
+// Descriptive Error Types (for better TypeScript errors)
+// =============================================================================
+
+/**
+ * These branded types embed error context in the type name.
+ * When TypeScript shows an error, the type name hints at the cause.
+ */
+
+declare const __topologyError: unique symbol;
+
+/**
+ * Error type indicating direct SSH is not available.
+ * Type name appears in error messages, hinting at the issue.
+ */
+export type DirectSSH_NotAvailable<Source extends string, Dest extends string> = {
+    readonly [__topologyError]: `Cannot use rsync/scp: no direct SSH from '${Source}' to '${Dest}'`;
+    readonly suggestion: 'Use method: "http" or "auto" instead';
+};
+
+/**
+ * Error type indicating a host is unknown.
+ */
+export type Host_Unknown<H extends string> = {
+    readonly [__topologyError]: `Host '${H}' is not in the topology`;
+    readonly suggestion: 'SSH to this host first to add it to topology';
+};
+
+/**
+ * Error type indicating a host is unavailable (destroyed).
+ */
+export type Host_Unavailable<H extends string> = {
+    readonly [__topologyError]: `Host '${H}' was destroyed and is no longer available`;
+    readonly suggestion: 'Re-provision the host or target a different destination';
+};
diff --git a/packages/core/topology/src/topology-provider.ts b/packages/core/topology/src/topology-provider.ts
new file mode 100644
index 0000000..4dfa9b3
--- /dev/null
+++ b/packages/core/topology/src/topology-provider.ts
@@ -0,0 +1,168 @@
+/**
+ * Topology Provider Contract
+ *
+ * Defines how providers participate in topology accumulation.
+ * Providers use this interface to emit topology changes through
+ * core primitives (grants, nodes) rather than provider-specific types.
+ *
+ * @example
+ * ```typescript
+ * class ProxmoxProvider implements ITopologyProvider {
+ *     createLxc(config: LxcConfig): TopologyEmission {
+ *         // Create the LXC at runtime
+ *         await this.runPct('create', config.vmid, ...);
+ *
+ *         // Emit topology change using primitives
+ *         return {
+ *             nodeId: `${this.host}:lxc:${config.vmid}`,
+ *             platform: 'linux',
+ *             grants: [topoGrant(`lxc:${config.vmid}`), platGrant('linux')],
+ *         };
+ *     }
+ * }
+ * ```
+ */
+
+import type { Grant } from '@mset/grants';
+
+// =============================================================================
+// Topology Emission Interface
+// =============================================================================
+
+/**
+ * Result of a provider operation that modifies topology.
+ * Uses only core primitives - no provider-specific types.
+ */
+export interface TopologyEmission {
+    /**
+     * The node ID for the created/modified resource.
+     * Format: `parent:type:identifier` (e.g., 'proxmox-1:lxc:100')
+     */
+    readonly nodeId: string;
+
+    /**
+     * Platform of the resource (for PlatGrant).
+     * @default 'linux'
+     */
+    readonly platform?: string;
+
+    /**
+     * Parent host if this is a child node.
+     */
+    readonly parent?: string;
+
+    /**
+     * Grants to add to the context.
+     * Should include topoGrant, platGrant, and any capabilities.
+     */
+    readonly grants: readonly Grant[];
+
+    /**
+     * Optional metadata for the node.
+     */
+    readonly metadata?: Record<string, unknown>;
+}
+
+/**
+ * Result of a provider operation that destroys topology resources.
+ */
+export interface TopologyDestruction {
+    /**
+     * Node IDs that were destroyed.
+     */
+    readonly destroyedNodeIds: readonly string[];
+
+    /**
+     * Whether the destruction was successful.
+     */
+    readonly success: boolean;
+}
+
+// =============================================================================
+// Provider Interface
+// =============================================================================
+
+/**
+ * Interface for providers that participate in topology accumulation.
+ *
+ * Providers implement this to declare that their operations can modify
+ * the runtime topology. The type system uses this information to update
+ * compile-time topology state.
+ *
+ * CRITICAL: Providers emit primitives (grants, node IDs), NOT provider-specific types.
+ */
```

</details>

---

### Commit: `469c6ef`

**Message**: feat: Add getExecutor() to IContext for type-safe executor access

```
Author: MSET Agent
Date: Sat Dec 27 22:34:34 2025 -0700

feat: Add getExecutor() to IContext for type-safe executor access

- Added getExecutor() method to IContext interface
- Implemented in ContextImpl using selectExecutor from registry
- Updated provider-proxmox/real.ts to use ctx.getExecutor() and ctx.resolveSecret()
- Updated provider-core/exec-command.ts to use ctx.getExecutor()
- Removed 3 'as unknown as' casts in favor of typed methods

This provides a clean, type-safe way for providers to access the executor
without unsafe type assertions.


 packages/context/package.json              |  3 ++-
 packages/context/src/impl.ts               |  7 +++++++
 packages/context/src/types.ts              | 14 ++++++++++++++
 packages/provider-core/src/exec-command.ts | 17 ++++-------------
 packages/provider-proxmox/src/real.ts      | 16 ++++++----------
 5 files changed, 33 insertions(+), 24 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/context/package.json b/packages/context/package.json
index 34a8b3e..4237fa5 100644
--- a/packages/context/package.json
+++ b/packages/context/package.json
@@ -30,7 +30,8 @@
     "dependencies": {
         "@mset/grants": "workspace:*",
         "@mset/grants-info": "workspace:*",
-        "@mset/agent-errors": "workspace:*"
+        "@mset/agent-errors": "workspace:*",
+        "@mset/executor": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/context/src/impl.ts b/packages/context/src/impl.ts
index 781dc72..4a3350d 100644
--- a/packages/context/src/impl.ts
+++ b/packages/context/src/impl.ts
@@ -18,6 +18,8 @@ import {
     getPlatforms,
     getResources,
 } from '@mset/grants-info';
+import type { IExecutor } from '@mset/executor';
+import { selectExecutor } from '@mset/executor';
 import type { IContext, Observer, IContextExtension, IProvider, SpawnOptions } from './types.js';
 import { applyStrategies } from './spawn.js';
 import { AgentDiagnosticError } from '@mset/agent-errors';
@@ -104,6 +106,11 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
         return undefined;
     }
 
+    getExecutor(): IExecutor | undefined {
+        // Use the executor registry to find the best executor for our grants
+        return selectExecutor(this._grants);
+    }
+
     // Notify all visitors of an event
     private notifyVisitors(
         eventName: 'onAssertGrant' | 'onSpawn' | 'onUse' | 'onClose',
diff --git a/packages/context/src/types.ts b/packages/context/src/types.ts
index 0fe135d..af77316 100644
--- a/packages/context/src/types.ts
+++ b/packages/context/src/types.ts
@@ -7,6 +7,7 @@
  */
 
 import type { Grant, Has, Gated, ResourceGrant } from '@mset/grants';
+import type { IExecutor } from '@mset/executor';
 
 // =============================================================================
 // Context Visitor Pattern (R-OPT-03)
@@ -221,6 +222,19 @@ export interface IContext<G extends Grant> {
      */
     resolveSecret(key: string): Promise<string | undefined>;
 
+    /**
+     * Get the executor for this context.
+     * Returns the highest-priority executor that matches the context's grants.
+     * May return undefined if no executor is available.
+     * 
+     * @example
+     * const executor = ctx.getExecutor();
+     * if (executor) {
+     *     const result = await executor.execute('uptime');
+     * }
+     */
+    getExecutor(): IExecutor | undefined;
+
     /**
      * Unique identifier for this context
      */
diff --git a/packages/provider-core/src/exec-command.ts b/packages/provider-core/src/exec-command.ts
index 4f1f960..4197558 100644
--- a/packages/provider-core/src/exec-command.ts
+++ b/packages/provider-core/src/exec-command.ts
@@ -119,25 +119,16 @@ function buildCommandString(cmd: string, args: string[]): string {
 
 /**
  * Get the executor from the context.
- * 
- * This is a compatibility layer. In a future refactor, IContext should
- * directly expose an executor property.
  */
 function getExecutorFromContext<G extends Grant>(ctx: IContext<G>): IExecutor {
-    // Check if context has a direct executor property
-    const ctxAny = ctx as unknown as { executor?: IExecutor; getExecutor?: () => IExecutor };
-
-    if (ctxAny.executor) {
-        return ctxAny.executor;
-    }
+    const executor = ctx.getExecutor();
 
-    if (typeof ctxAny.getExecutor === 'function') {
-        return ctxAny.getExecutor();
+    if (executor) {
+        return executor;
     }
 
-    // Fallback: throw an error indicating the context needs an executor
     throw new Error(
         'execCommand: Context does not have an executor. ' +
-        'Ensure the context is created with an executor or use provider-specific execution.'
+        'Ensure an executor is registered in the executor registry.'
     );
 }
diff --git a/packages/provider-proxmox/src/real.ts b/packages/provider-proxmox/src/real.ts
index 45c9112..60047ad 100644
--- a/packages/provider-proxmox/src/real.ts
+++ b/packages/provider-proxmox/src/real.ts
@@ -35,21 +35,17 @@ export function createRealProxmoxAPI<G extends Grant>(
 
     // Helper to get the API token from context secrets
     const getToken = async (): Promise<string> => {
-        // Try to get from context's secret resolver if available
-        const ctxAny = ctx as unknown as { secrets?: { get: (name: string) => string | undefined } };
-        if (ctxAny.secrets) {
-            const token = ctxAny.secrets.get('PROXMOX_API_TOKEN');
-            if (token) return token;
-        }
+        // Use the context's resolveSecret method
+        const token = await ctx.resolveSecret('PROXMOX_API_TOKEN');
+        if (token) return token;
         throw new Error('PROXMOX_API_TOKEN not found in context secrets');
     };
 
     // Helper to run a command through the context's executor
     const runCommand = async (command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> => {
-        // Get executor from context if available
-        const ctxAny = ctx as unknown as { executor?: { execute: (cmd: string) => Promise<{ output: string; error?: string }> } };
-        if (ctxAny.executor) {
-            const result = await ctxAny.executor.execute(command);
+        const executor = ctx.getExecutor();
+        if (executor) {
+            const result = await executor.execute(command);
             return {
                 stdout: result.output,
                 stderr: result.error || '',
```

</details>

---

### Commit: `13351e2`

**Message**: refactor: Add IContextExtension for pluggable features (R-OPT-05)

```
Author: MSET Agent
Date: Fri Dec 26 11:33:17 2025 -0700

refactor: Add IContextExtension for pluggable features (R-OPT-05)

Phase 5 of opt-in architecture: Extension pattern

## Changes
- Added IContextExtension interface to context/types.ts
- Added extend() method to ContextImpl
- Extensions are inherited by spawned child contexts
- Extension hooks: onSpawnRequest, onSecretResolve, beforeUse
- Updated client to export IContextExtension

## Usage (pluggable features)
```typescript
class TopologyExtension implements IContextExtension {
    name = 'topology';

    async onSpawnRequest(nodeId: string) {
        const path = this.graph.findPath('local', nodeId);
        return { add: path.map(p => topoGrant(p.node.id)) };
    }
}

const ctx = createContext().extend(new TopologyExtension(graph));
```

This follows R-OPT-05: Context supports Extension pattern for pluggable features.

All 25 packages pass (~295 tests).


 packages/client/src/index.ts  |  2 +-
 packages/context/src/impl.ts  | 16 ++++++++++-
 packages/context/src/index.ts |  2 +-
 packages/context/src/types.ts | 65 ++++++++++++++++++++++++++++++++++++++++++-
 4 files changed, 81 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/src/index.ts b/packages/client/src/index.ts
index 9b255b5..6c2a666 100644
--- a/packages/client/src/index.ts
+++ b/packages/client/src/index.ts
@@ -36,7 +36,7 @@ export {
 } from '@mset/grants';
 
 // Context
-export type { IContext, Observer, IProvider, SpawnOptions } from '@mset/context';
+export type { IContext, Observer, IContextExtension, IProvider, SpawnOptions } from '@mset/context';
 export { createContext, ContextImpl } from '@mset/context';
 
 // Executor (interface + registry only)
diff --git a/packages/context/src/impl.ts b/packages/context/src/impl.ts
index fda9079..4030b5e 100644
--- a/packages/context/src/impl.ts
+++ b/packages/context/src/impl.ts
@@ -18,7 +18,7 @@ import {
     getPlatforms,
     getResources,
 } from '@mset/grants-info';
-import type { IContext, Observer, IProvider, SpawnOptions } from './types.js';
+import type { IContext, Observer, IContextExtension, IProvider, SpawnOptions } from './types.js';
 import { applyStrategies } from './spawn.js';
 
 // =============================================================================
@@ -47,6 +47,7 @@ function generateContextId(): string {
 export class ContextImpl<G extends Grant> implements IContext<G> {
     private readonly _grants: Grant[];
     private readonly _visitors: Observer[];
+    private readonly _extensions: IContextExtension[];
     private readonly _parentId: string | undefined;
     readonly id: string;
 
@@ -55,12 +56,14 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
         options?: {
             id?: string | undefined;
             visitors?: Observer[] | undefined;
+            extensions?: IContextExtension[] | undefined;
             parentId?: string | undefined;
         }
     ) {
         this._grants = grants;
         this.id = options?.id ?? generateContextId();
         this._visitors = options?.visitors ? [...options.visitors] : [];
+        this._extensions = options?.extensions ? [...options.extensions] : [];
         this._parentId = options?.parentId;
     }
 
@@ -81,6 +84,15 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
         return this;
     }
 
+    get extensions(): readonly IContextExtension[] {
+        return this._extensions;
+    }
+
+    extend(extension: IContextExtension): this {
+        this._extensions.push(extension);
+        return this;
+    }
+
     // Notify all visitors of an event
     private notifyVisitors(
         eventName: 'onAssertGrant' | 'onSpawn' | 'onUse' | 'onClose',
@@ -120,6 +132,7 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
         // This is safe because we've just added the grant to the array
         return new ContextImpl<G | R>(newGrants, {
             visitors: this._visitors,  // Inherit visitors
+            extensions: this._extensions,  // Inherit extensions
             parentId: this._parentId,
         }) as IContext<G | R>;
     }
@@ -148,6 +161,7 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
 
         const childContext = new ContextImpl<G | New>(childGrants, {
             visitors: this._visitors,  // Inherit visitors
+            extensions: this._extensions,  // Inherit extensions
             parentId: this.id,  // Track lineage
         });
 
diff --git a/packages/context/src/index.ts b/packages/context/src/index.ts
index e9445cb..fff0e28 100644
--- a/packages/context/src/index.ts
+++ b/packages/context/src/index.ts
@@ -3,7 +3,7 @@
  */
 
 // Types
-export type { IContext, Observer, IProvider, SpawnOptions, GrantStrategy } from './types.js';
+export type { IContext, Observer, IContextExtension, IProvider, SpawnOptions, GrantStrategy } from './types.js';
 
 // Implementation (internal, but needed for extensions)
 export { ContextImpl } from './impl.js';
diff --git a/packages/context/src/types.ts b/packages/context/src/types.ts
index f595fdb..78fe2d5 100644
--- a/packages/context/src/types.ts
+++ b/packages/context/src/types.ts
@@ -43,7 +43,56 @@ export interface Observer {
 }
 
 // =============================================================================
-// Provider Types (forward declaration for use())
+// Context Extension Pattern (R-OPT-05)
+// =============================================================================
+
+/**
+ * Extension interface for pluggable context features.
+ * 
+ * Extensions can intercept and handle context operations like spawn
+ * and secret resolution. They're registered with extend() and inherited
+ * by spawned child contexts.
+ * 
+ * @example
+ * class TopologyExtension implements IContextExtension {
+ *     name = 'topology';
+ *     
+ *     constructor(private graph: TopologyGraph) {}
+ *     
+ *     async onSpawnRequest(nodeId: string) {
+ *         const path = this.graph.findPath('local', nodeId);
+ *         if (!path) return null;
+ *         return {
+ *             add: path.map(p => topoGrant(p.node.id)),
+ *         };
+ *     }
+ * }
+ * 
+ * const ctx = createContext().extend(new TopologyExtension(graph));
+ * const remote = await ctx.spawn('prod-web-1'); // Uses topology to resolve
+ */
+export interface IContextExtension {
+    /** Unique name for this extension */
+    readonly name: string;
+
+    /**
+     * Called when spawn() is invoked with a string node ID.
+     * Return SpawnOptions to handle the spawn, or null to pass to next extension.
+     */
+    onSpawnRequest?(nodeId: string): Promise<SpawnOptions<Grant> | null>;
+
+    /**
+     * Called when resolveSecret() is invoked.
+     * Return the secret value to handle, or null to pass to next extension.
+     */
+    onSecretResolve?(key: string): Promise<string | null>;
+
+    /**
+     * Called before a provider is attached.
+     * Can be used for validation or preparation.
+     */
+    beforeUse?(providerName: string): void;
+}
 // =============================================================================
 
 /**
@@ -146,6 +195,20 @@ export interface IContext<G extends Grant> {
      */
     readonly visitors: readonly Observer[];
 
+    /**
+     * Register an extension for pluggable features (R-OPT-05).
+     * Extensions are inherited by spawned child contexts.
+     * 
+     * @example
+     * ctx.extend(new TopologyExtension(graph));
+     */
+    extend(extension: IContextExtension): this;
+
+    /**
+     * Get all registered extensions.
+     */
+    readonly extensions: readonly IContextExtension[];
+
     /**
      * Unique identifier for this context
      */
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

### Commit: `6c821cf`

**Message**: refactor: unify provider interfaces - single paradigm

```
Author: MSET Agent
Date: Mon Dec 22 19:17:24 2025 -0700

refactor: unify provider interfaces - single paradigm

BREAKING CHANGE: ITypedProvider.attachTyped renamed to attach

- Renamed attachTyped() to attach() in client-api ITypedProvider
- Updated node-builder.ts use() to accept structural type:
  { name, requiredCapabilities, attach }
- Updated ProviderCapability interface to match
- Migrated InteractiveProvider to defineProvider pattern
- Deleted providers/experimental/ directory
- Removed unused ITypedProvider imports
- Removed stale experiments/ comments

All providers now use unified attach() method.
Build verified passing.

13 providers in src/providers/:
ansible, apt, docker-compose, interactive, jules, kubernetes,
proxmox-api, proxmox-shell, proxmox-streaming, satchel,
tailscale, tailscale-api, terraform


 packages/client-api/src/contracts/provider.ts      |  2 +-
 packages/client-impl/src/builder/builder-state.ts  |  4 +-
 .../src/builder/mixins/fluent-builders-mixin.ts    |  3 +-
 packages/client-impl/src/builder/node-builder.ts   | 33 ++++++---------
 packages/client-impl/src/builder/remediation.ts    |  2 -
 packages/client-impl/src/core/node-impl.ts         |  1 -
 .../src/providers/experimental/README.md           | 43 -------------------
 .../src/providers/experimental/interactive.ts      | 49 ----------------------
 packages/client-impl/src/providers/index.ts        |  6 ++-
 .../client-impl/src/providers/interactive/index.ts |  5 +++
 .../src/providers/interactive/provider.ts          | 46 ++++++++++++++++++++
 .../client-impl/src/providers/interactive/types.ts | 23 ++++++++++
 12 files changed, 97 insertions(+), 120 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-api/src/contracts/provider.ts b/packages/client-api/src/contracts/provider.ts
index d3e5533..1934a68 100644
--- a/packages/client-api/src/contracts/provider.ts
+++ b/packages/client-api/src/contracts/provider.ts
@@ -49,7 +49,7 @@ export interface ITypedProvider<T, RequiredCaps extends Capability = 'execute',
      * Attach this provider to a typed node builder.
      * Only works if the node has the required capabilities AND matches the required platform.
      */
-    attachTyped<C extends Capability>(
+    attach<C extends Capability>(
         node: INodeBuilderRaw<C, any, any, P>
     ): HasCapability<C, RequiredCaps> extends true ? T : never;
 }
diff --git a/packages/client-impl/src/builder/builder-state.ts b/packages/client-impl/src/builder/builder-state.ts
index 156b55b..7f0ff64 100644
--- a/packages/client-impl/src/builder/builder-state.ts
+++ b/packages/client-impl/src/builder/builder-state.ts
@@ -28,7 +28,9 @@ export interface ExecCapability {
  * Mixins that need to attach providers should expect `this: BuilderState & ProviderCapability`.
  */
 export interface ProviderCapability {
-    use<T, R extends import('@mset/client-api').Capability>(provider: import('@mset/client-api').ITypedProvider<T, R>): T;
+    use<T, R extends import('@mset/client-api').Capability>(
+        provider: { name: string; requiredCapabilities: readonly R[]; attach: (node: any) => T }
+    ): T;
 }
 
 
diff --git a/packages/client-impl/src/builder/mixins/fluent-builders-mixin.ts b/packages/client-impl/src/builder/mixins/fluent-builders-mixin.ts
index c485a66..4e4a23a 100644
--- a/packages/client-impl/src/builder/mixins/fluent-builders-mixin.ts
+++ b/packages/client-impl/src/builder/mixins/fluent-builders-mixin.ts
@@ -24,7 +24,6 @@ export class FluentBuildersMixin {
     }
 
     tailscale(this: BuilderState & ProviderCapability): ITailscaleOperations {
-        // TODO: Remove cast after full IProvider/ITypedProvider unification
-        return this.use(TailscaleProvider() as any) as ITailscaleOperations;
+        return this.use(TailscaleProvider()) as ITailscaleOperations;
     }
 }
diff --git a/packages/client-impl/src/builder/node-builder.ts b/packages/client-impl/src/builder/node-builder.ts
index 3d88dc0..adcc301 100644
--- a/packages/client-impl/src/builder/node-builder.ts
+++ b/packages/client-impl/src/builder/node-builder.ts
@@ -14,7 +14,6 @@ import {
     IExecutor,
     DryRunConfig,
     SecretKey,
-    ITypedProvider,
     ChainStep,
     SecretValue,
     SecretResolution,
@@ -37,6 +36,7 @@ import { PlatformMixin } from './mixins/platform-mixin';
 import { SecretMixin } from './mixins/secret-mixin';
 import { SecurityMixin } from './mixins/security-mixin';
 
+
 /**
  * Configuration for NodeBuilderImpl.
  */
@@ -191,29 +191,22 @@ export class NodeBuilderImpl<
     // ============================================================
     // PROVIDERS
     // ============================================================
-
-    // use<T>(provider: IProvider<T>): T {
-    //     // Most providers require execution capability
-    //     if (!this.capabilities.has('execute')) {
-    //         throw new Error(`Cannot use provider '${provider.name}' without 'execute' capability. Call .authorize() first.`);
-    //     }
-
-    //     // Bridge to legacy ComputeNode
-    //     // We cast to INodeBuilderRaw<Capability, string> because we've verified the capability above.
-    //     const legacyNode = toLegacy(this as unknown as INodeBuilderRaw<Capability, string>);
-
-    //     return provider.attach(legacyNode);
-    // }
-
-    use<T, R extends Capability, ProviderPlatform extends Platform>(provider: ITypedProvider<T, R, ProviderPlatform>): HasCapability<C, R> extends true ? (P extends ProviderPlatform ? T : never) : never {
+    /**
+     * Attach a provider to this node.
+     * 
+     * Accepts any provider object with name, requiredCapabilities, and attach method.
+     * Accepts any provider with name, requiredCapabilities, and attach method.
+     */
+    use<T, R extends Capability, ProviderPlatform extends Platform>(
+        provider: { name: string; requiredCapabilities: readonly R[]; attach: (node: any) => T }
+    ): HasCapability<C, R> extends true ? (P extends ProviderPlatform ? T : never) : never {
         for (const req of provider.requiredCapabilities) {
-            if (!this.capabilities.has(req)) {
+            if (!this.capabilities.has(req as Capability)) {
                 throw new Error(`Cannot use provider '${provider.name}' without '${req}' capability.`);
             }
         }
-        // Safe cast: we've verified all required capabilities are present
-        // And TypeScript ensures P extends ProviderPlatform at compile time
-        return provider.attachTyped(this.self as unknown as INodeBuilderRaw<R, S, Topology, ProviderPlatform>) as (HasCapability<C, R> extends true ? (P extends ProviderPlatform ? T : never) : never);
+
+        return provider.attach(this.self) as (HasCapability<C, R> extends true ? (P extends ProviderPlatform ? T : never) : never);
     }
 
     // ============================================================
diff --git a/packages/client-impl/src/builder/remediation.ts b/packages/client-impl/src/builder/remediation.ts
index 4e5ed70..9c6995c 100644
--- a/packages/client-impl/src/builder/remediation.ts
+++ b/packages/client-impl/src/builder/remediation.ts
@@ -141,7 +141,6 @@ export class RemediationEngine {
             const provider = TailscaleProvider({
                 socketPath: options.userspace ? '/run/tailscale/tailscaled.sock' : undefined
             });
-            // TODO: Remove cast after full INode/INodeBuilderRaw unification
             const tailscale = provider.attach(targetNode as any);
 
             // Step 1: Install Tailscale if not present
@@ -265,7 +264,6 @@ export async function isReachableViaTailscale(
 ): Promise<boolean> {
     try {
         const provider = TailscaleProvider();
-        // TODO: Remove cast after full INode/INodeBuilderRaw unification
         const tailscale = provider.attach(node as any);
         const result = await tailscale.ping(targetIp);
         return result.reachable;
diff --git a/packages/client-impl/src/core/node-impl.ts b/packages/client-impl/src/core/node-impl.ts
index 9ac5099..5195029 100644
--- a/packages/client-impl/src/core/node-impl.ts
+++ b/packages/client-impl/src/core/node-impl.ts
@@ -11,7 +11,6 @@ import { RealExecutor } from '../execution/real-executor';
 import { ChainStep, SecretValue, SecretResolution } from '@mset/client-api';
 
 // Reusing legacy types where appropriate to avoid reinventing the wheel
-// In a full rewrite, we'd move these to experiments/src/core/types.ts
 
 
 
diff --git a/packages/client-impl/src/providers/experimental/README.md b/packages/client-impl/src/providers/experimental/README.md
deleted file mode 100644
index f91f578..0000000
--- a/packages/client-impl/src/providers/experimental/README.md
+++ /dev/null
@@ -1,43 +0,0 @@
-# Experimental Providers
-
-These providers are **experimental** and demonstrate the extensibility of the `ITypedProvider` pattern. They are not yet production-ready.
-
-## Status
-
-| Provider | Status | Notes |
-|----------|--------|-------|
-| `AnsibleProvider` | 🧪 Stub | Planned: Full playbook execution with inventory |
-| `TerraformProvider` | 🧪 Stub | Planned: init/plan/apply/destroy workflow |
-| `InteractiveProvider` | 🧪 Stub | Planned: PTY support for interactive sessions |
-
-## Philosophy: Orchestration, Not Replacement
-
-> *"We orchestrate the tools that have already solved the hard problems."*
-
-These providers will invoke Ansible and Terraform as first-class citizens, not replace them. The goal is:
-
-```typescript
-// Discover state with Project-MSET 01
-const currentState = await discoverCurrentState(node);
-const delta = generateRemediationPlan(currentState, DESIRED_STATE);
-
-// Execute with Ansible/Terraform (coming soon)
-const ansible = node.useTyped(new AnsibleProvider());
-await ansible.playbook('./remediate.yml', {
-  inventory: dynamicallyGeneratedHosts,
-  extraVars: delta
-});
-```
-
-## Contributing
-
-If you'd like to help implement these providers, see the `ITypedProvider` interface in `@mset/client-api`.
-
-```typescript
-interface ITypedProvider<T, R extends Capability> {
-  readonly name: string;
-  readonly requiredSecrets: string[];
-  readonly requiredCapabilities: readonly R[];
-  attachTyped<C extends Capability>(node: INodeBuilderRaw<C>): T;
-}
-```
diff --git a/packages/client-impl/src/providers/experimental/interactive.ts b/packages/client-impl/src/providers/experimental/interactive.ts
deleted file mode 100644
index 0df7da8..0000000
--- a/packages/client-impl/src/providers/experimental/interactive.ts
+++ /dev/null
@@ -1,49 +0,0 @@
-import {
-    ITypedProvider,
-    INodeBuilderRaw,
-    Capability,
-    ProviderSecretRequirement,
-    HasCapability
-} from '@mset/client-api';
-
-export interface IInteractiveSession {
-    interactiveExec(command: string): Promise<void>;
-}
-
-/**
- * Helper to cast operations to the conditional return type.
- */
-function asConditionalReturn<T, C extends Capability>(
-    ops: T
-): HasCapability<C, 'execute'> extends true ? T : never {
-    return ops as HasCapability<C, 'execute'> extends true ? T : never;
-}
-
-export class InteractiveProvider implements ITypedProvider<IInteractiveSession, 'execute'> {
-    readonly name = 'interactive';
-    readonly requiredSecrets: ProviderSecretRequirement[] = [];
-    readonly requiredCapabilities: ('execute')[] = ['execute'];
-
-    attachTyped<C extends Capability>(node: INodeBuilderRaw<C>): HasCapability<C, 'execute'> extends true ? IInteractiveSession : never {
-        // Safe cast: requiredCapabilities ensures 'execute' is present
-        const authorized = node as unknown as INodeBuilderRaw<'execute'>;
-
-        const operations: IInteractiveSession = {
-            interactiveExec: async (command: string) => {
-                if (typeof authorized.execStream !== 'function') {
-                    throw new Error('Node does not support execStream');
-                }
-
-                await authorized.execStream(command, {
-                    stdin: process.stdin,
-                    onStdout: (data: string) => process.stdout.write(data),
-                    onStderr: (data: string) => process.stderr.write(data),
-                    pty: true
-                });
-            }
-        };
-
-        return asConditionalReturn<IInteractiveSession, C>(operations);
-    }
-}
-
diff --git a/packages/client-impl/src/providers/index.ts b/packages/client-impl/src/providers/index.ts
index a408759..979421b 100644
--- a/packages/client-impl/src/providers/index.ts
+++ b/packages/client-impl/src/providers/index.ts
@@ -54,10 +54,14 @@ export type { IProxmoxShell } from './proxmox-shell';
 export { ProxmoxApiProvider } from './proxmox-api';
 export type { IProxmoxApi, PROXMOX_API_TOKEN } from './proxmox-api';
 
-// Proxmox Streaming (NEW - uses execStream)
+// Proxmox Streaming (uses execStream)
 export { ProxmoxStreamingProvider } from './proxmox-streaming';
 export type { IProxmoxStreaming, StreamOptions, StreamProgress } from './proxmox-streaming';
 
+// Interactive Sessions
+export { InteractiveProvider } from './interactive';
+export type { IInteractiveSession } from './interactive';
+
 // ============================================================
 // AI AGENTS
 // ============================================================
diff --git a/packages/client-impl/src/providers/interactive/index.ts b/packages/client-impl/src/providers/interactive/index.ts
new file mode 100644
index 0000000..967ec6a
--- /dev/null
+++ b/packages/client-impl/src/providers/interactive/index.ts
@@ -0,0 +1,5 @@
+/**
+ * Interactive Provider - Public Exports
+ */
+export { InteractiveProvider } from './provider';
+export type { IInteractiveSession } from './types';
diff --git a/packages/client-impl/src/providers/interactive/provider.ts b/packages/client-impl/src/providers/interactive/provider.ts
new file mode 100644
index 0000000..781ba71
--- /dev/null
+++ b/packages/client-impl/src/providers/interactive/provider.ts
@@ -0,0 +1,46 @@
+/**
+ * Interactive Provider
+ * 
+ * Provides interactive shell session support using the defineProvider pattern.
+ */
+
+import { defineProvider } from '../../factory/provider-factory';
+import { IInteractiveSession } from './types';
+import { StreamOptions } from '../../contracts/capabilities';
+
+/**
+ * Interactive provider for PTY-enabled shell sessions.
+ * 
+ * Requirements:
+ * - Capabilities: execute
+ * 
+ * @example
+ * ```typescript
+ * const session = node.use(InteractiveProvider);
+ * await session.interactiveExec('bash');
+ * ```
+ */
+export const InteractiveProvider = defineProvider<IInteractiveSession, 'execute'>({
+    name: 'interactive',
+    requires: {
+        capabilities: ['execute']
+    },
+    create: (node) => ({
+        interactiveExec: async (command: string): Promise<void> => {
+            // Check if we're in a TTY environment
+            if (typeof process === 'undefined' || !process.stdin || !process.stdout) {
+                throw new Error('Interactive execution requires a TTY environment');
+            }
+
+            // Use execStream with PTY-like behavior
+            // In a full implementation, this would use node-pty or similar
+            for await (const chunk of node.execStream(command)) {
+                process.stdout.write(chunk);
+            }
+        },
+
+        streamExec: (command: string, options?: StreamOptions): AsyncIterable<string> => {
+            return node.execStream(command, options);
+        }
+    })
+});
diff --git a/packages/client-impl/src/providers/interactive/types.ts b/packages/client-impl/src/providers/interactive/types.ts
new file mode 100644
index 0000000..853fb4b
--- /dev/null
+++ b/packages/client-impl/src/providers/interactive/types.ts
@@ -0,0 +1,23 @@
+/**
+ * Interactive Provider Types
+ * 
+ * Types for interactive shell sessions.
+ */
+
+import { StreamOptions } from '../../contracts/capabilities';
+
+/**
+ * Interface for interactive shell sessions.
+ */
+export interface IInteractiveSession {
+    /**
+     * Execute a command interactively with PTY support.
+     * Connects stdin/stdout/stderr for real-time interaction.
+     */
+    interactiveExec(command: string): Promise<void>;
+
+    /**
+     * Stream command output with optional stdin support.
+     */
+    streamExec(command: string, options?: StreamOptions): AsyncIterable<string>;
+}
```

</details>

---

### Commit: `16e1c8a`

**Message**: feat: add @mset/client-api contracts package

```
Author: MSET Agent
Date: Sat Dec 20 13:45:07 2025 -0700

feat: add @mset/client-api contracts package

Type definitions and interfaces for the Project-MSET 01 client:
- INodeBuilderRaw: Type-state builder with capability tracking
- ITypedProvider: Extension interface for domain providers
- ISecretProvider: Pluggable secret resolution
- IExecutor: Command execution strategy
- ITopologyGraph: Infrastructure graph for path discovery

This package contains contracts only, no implementations.


 packages/client-api/README.md                      | 114 +++++++++
 packages/client-api/package.json                   |  21 ++
 packages/client-api/src/contracts/builder.ts       |  64 ++++++
 packages/client-api/src/contracts/capabilities.ts  | 163 +++++++++++++
 packages/client-api/src/contracts/executor.ts      |  99 ++++++++
 packages/client-api/src/contracts/node-builder.ts  | 256 +++++++++++++++++++++
 .../client-api/src/contracts/policy-service.ts     |  81 +++++++
 packages/client-api/src/contracts/provider.ts      | 115 +++++++++
 .../client-api/src/contracts/secret-provider.ts    |  68 ++++++
 packages/client-api/src/contracts/topology.ts      | 140 +++++++++++
 packages/client-api/src/index.ts                   |  17 ++
 packages/client-api/src/types.ts                   | 109 +++++++++
 packages/client-api/tsconfig.json                  |  17 ++
 13 files changed, 1264 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-api/README.md b/packages/client-api/README.md
new file mode 100644
index 0000000..c86be76
--- /dev/null
+++ b/packages/client-api/README.md
@@ -0,0 +1,114 @@
+# @mset/client-api
+
+> **The Contract Layer for Infrastructure Clients**
+
+Type definitions and interfaces for Project-MSET 01—enabling type-safe infrastructure operations with compile-time guarantees.
+
+## Philosophy
+
+This package embodies the **[Pit of Success](../../docs/pit_of_success.md)** principle: interfaces are designed so that the "default path" is the "correct path."
+
+### Core Tenets
+
+- **Type-State Security** — Capability requirements encoded in the type system
+- **Discoverability** — IDE autocomplete guides developers to valid operations
+- **Chainability** — Operations compose fluently across network boundaries
+- **Secret Encapsulation** — Secrets tracked via phantom types, never leaked
+
+## What This Package Provides
+
+This is the **contract-only** package. It defines:
+
+| Interface | Purpose |
+|-----------|---------|
+| `INodeBuilderRaw<C, S>` | Type-state builder with capability and secret tracking |
+| `ITypedProvider<T, R>` | Extension point for domain-specific operations |
+| `ISecretProvider` | Pluggable secret resolution |
+| `IExecutor` | Command execution strategy |
+| `ITopologyGraph` | Infrastructure graph for path discovery |
+
+## Installation
+
+```bash
+npm install @mset/client-api
+```
+
+## Usage
+
+```typescript
+import type { INodeBuilderRaw, Capability } from '@mset/client-api';
+
+// Type-safe function that requires 'execute' capability
+async function healthCheck(node: INodeBuilderRaw<'execute'>): Promise<boolean> {
+  const result = await node.exec('curl -f localhost:8080/health', { safe: true });
+  return result.includes('ok');
+}
+
+// Type-safe function that requires 'mutate' capability
+async function deploy(node: INodeBuilderRaw<'mutate'>): Promise<void> {
+  await node.uploadFile('./config.yml', '/opt/app/config.yml');
+  await node.exec('systemctl restart app');
+}
+```
+
+## Type-State Security
+
+The `C` parameter tracks granted capabilities:
+
+```typescript
+// Before authorization - only navigation allowed
+const builder: INodeBuilderRaw<never> = createNodeBuilder();
+
+// After authorization - 'execute' granted
+const authorized: INodeBuilderRaw<'execute'> = await builder.authorize();
+await authorized.exec('hostname');  // ✓ Allowed
+
+// After elevation - 'mutate' granted
+const elevated: INodeBuilderRaw<'execute' | 'mutate'> = await authorized.elevate();
+await elevated.uploadFile(...);  // ✓ Allowed
+```
+
+## Secret Tracking
+
+The `S` parameter tracks declared secrets:
+
+```typescript
+const builder = createNodeBuilder()
+  .withSecret(asSecretKey('DB_PASSWORD'))
+  .withSecret(asSecretKey('API_KEY'));
+// Type: INodeBuilderRaw<never, 'DB_PASSWORD' | 'API_KEY'>
+
+const node = await builder.authorize();
+node.getSecret(asSecretKey('DB_PASSWORD'));  // ✓ Compile-time valid
+node.getSecret(asSecretKey('UNKNOWN'));      // ✗ Compile-time error
+```
+
+## Creating Typed Providers
+
+Extend the system with domain-specific operations:
+
+```typescript
+import { ITypedProvider, INodeBuilderRaw, Capability } from '@mset/client-api';
+
+interface MyOperations {
+  status(): Promise<string>;
+  restart(): Promise<void>;
+}
+
+class MyProvider implements ITypedProvider<MyOperations, 'execute'> {
+  readonly name = 'my-service';
+  readonly requiredSecrets = [];
+  readonly requiredCapabilities = ['execute'] as const;
+  
+  attachTyped<C extends Capability>(node: INodeBuilderRaw<C>): MyOperations {
+    return {
+      status: () => node.exec('my-service status', { safe: true }),
+      restart: () => node.exec('my-service restart')
+    };
+  }
+}
+```
+
+---
+
+*Part of [Project MSET](../../README.md) — Built with the Pit of Success philosophy.*
diff --git a/packages/client-api/package.json b/packages/client-api/package.json
new file mode 100644
index 0000000..0600acd
--- /dev/null
+++ b/packages/client-api/package.json
@@ -0,0 +1,21 @@
+{
+    "name": "@mset/client-api",
+    "version": "0.1.0",
+    "description": "Pure interfaces for the Proxmox Client",
+    "main": "dist/index.js",
+    "types": "dist/index.d.ts",
+    "scripts": {
+        "build": "tsc",
+        "lint": "eslint src/**/*.ts"
+    },
+    "keywords": [
+        "proxmox",
+        "client",
+        "interfaces"
+    ],
+    "author": "",
+    "license": "ISC",
+    "devDependencies": {
+        "typescript": "^5.9.3"
+    }
+}
\ No newline at end of file
diff --git a/packages/client-api/src/contracts/builder.ts b/packages/client-api/src/contracts/builder.ts
new file mode 100644
index 0000000..07c5dff
--- /dev/null
+++ b/packages/client-api/src/contracts/builder.ts
@@ -0,0 +1,64 @@
+/**
+ * Builder types for the Lazy Execution pattern.
+ * 
+ * The NodeBuilder accumulates "intent" (requirements) without executing.
+ * Resolution happens Just-In-Time when the chain is awaited.
+ * 
+ * @see INodeBuilderRaw in node-builder.ts for the primary interface.
+ */
+
+import { ResourceId } from './topology';
+import { SshOptions } from '../types';
+
+/**
+ * Types of requirements that can be accumulated.
+ */
+export type RequirementType = 'secret' | 'connection' | 'permission';
+
+/**
+ * A requirement for a secret to be available.
+ */
+export interface SecretRequirement {
+    type: 'secret';
+    key: string;
+    optional?: boolean;
+}
+
+/**
+ * A requirement for a connection to be established.
+ */
+export interface ConnectionRequirement {
+    type: 'connection';
+    target: ResourceId;
+    method?: 'ssh' | 'lxc' | 'docker' | 'tailscale';
+    params?: SshOptions;
+}
+
+/**
+ * A requirement for a permission to be granted.
+ */
+export interface PermissionRequirement {
+    type: 'permission';
+    action: 'read' | 'write' | 'execute' | 'admin';
+    resource: ResourceId;
+}
+
+/**
+ * Union of all requirement types.
+ */
+export type Requirement = SecretRequirement | ConnectionRequirement | PermissionRequirement;
+
+/**
+ * The result of an authorization check.
+ */
+export interface AuthorizationGrant {
+    /** Unique token for this grant */
+    token: string;
+
+    /** When this grant expires */
+    expiresAt?: Date;
+
+    /** The requirements that were authorized */
+    requirements: Requirement[];
+}
+
diff --git a/packages/client-api/src/contracts/capabilities.ts b/packages/client-api/src/contracts/capabilities.ts
new file mode 100644
index 0000000..da101c6
--- /dev/null
+++ b/packages/client-api/src/contracts/capabilities.ts
@@ -0,0 +1,163 @@
+/**
+ * Capability Types for Type-State Security
+ * 
+ * These types encode the authorization state of a node at compile time.
+ * Methods are conditionally available based on capabilities.
+ */
+
+/**
+ * Core capability markers.
+ * Extend this union as new authorization levels are needed.
+ */
+export type Capability = 'execute' | 'mutate' | 'destroy';
+
+/**
+ * Check if a capability is present in the capability set.
+ */
+export type HasCapability<C extends string, Required extends string> =
+    Required extends C ? true : false;
+
+/**
+ * Helper to strip properties that are `undefined` or `never` from a type.
+ * This cleans up autocomplete by hiding unavailable methods.
+ */
+export type StripNever<T> = {
+    [K in keyof T as T[K] extends never ? never : K]: T[K];
+};
+
+/**
+ * Helper to strip `undefined` from a type's properties.
+ */
+export type StripUndefined<T> = {
+    [K in keyof T as undefined extends T[K]
+    ? (T[K] extends undefined ? never : K)
+    : K
+    ]: T[K];
+};
+
+/**
+ * Combine capabilities.
+ */
+export type WithCapability<Current extends string, Add extends Capability> =
+    Current | Add;
+
+/**
+ * Remove a capability.
+ */
+export type WithoutCapability<Current extends string, Remove extends Capability> =
+    Exclude<Current, Remove>;
+
+/**
+ * Check if all required capabilities are present.
+ */
+export type HasAllCapabilities<C extends string, Required extends Capability[]> =
+    Required extends [infer First, ...infer Rest]
+    ? First extends Capability
+    ? HasCapability<C, First> extends true
+    ? Rest extends Capability[]
+    ? HasAllCapabilities<C, Rest>
+    : true
+    : false
+    : false
+    : true;
+
+/**
+ * Conditional method type - only callable if capability is present.
+ * Returns undefined (hidden from autocomplete) if not available.
+ */
+export type ConditionalMethod<
+    C extends string,
+    Required extends Capability,
+    Method
+> = HasCapability<C, Required> extends true ? Method : undefined;
+
+// ============================================================
+// SECRET KEY TYPE SAFETY (Lazy Secret Resolution)
+// ============================================================
+
+/**
+ * Branded type for secret keys.
+ * Prevents accidental use of arbitrary strings as secret identifiers.
+ * 
+ * @example
+ * ```typescript
+ * // Define well-known secret keys
+ * const API_KEY = asSecretKey('API_KEY');
+ * const DB_PASSWORD = asSecretKey('DB_PASSWORD');
+ * 
+ * // Use in builder - tracks at type level
+ * const authorized = await builder
+ *     .withSecret(API_KEY)
+ *     .withSecret(DB_PASSWORD)
+ *     .authorize();
+ * 
+ * // Now secrets are available with type-safe access
+ * authorized.getSecret(API_KEY); // ✅ Works
+ * authorized.getSecret(asSecretKey('UNKNOWN')); // ❌ Compile error (not in satchel)
+ * ```
+ */
+export type SecretKey<Name extends string = string> = Name & { readonly __brand: 'SecretKey' };
+
+/**
+ * Create a branded secret key from a string literal.
+ * Using a const assertion preserves the literal type.
+ */
+export function asSecretKey<K extends string>(key: K): SecretKey<K> {
+    return key as SecretKey<K>;
+}
+
+/**
+ * Check if a secret key is present in the secret set.
+ */
+export type HasSecret<S extends string, Required extends string> =
+    Required extends S ? true : false;
+
+/**
+ * Add a secret to the set.
+ */
+export type WithSecret<Current extends string, Add extends string> =
+    Current | Add;
+
+/**
+ * Conditional access - only available if secret is in the set.
+ */
+export type SecretAccessor<
+    S extends string,
+    Required extends string
+> = HasSecret<S, Required> extends true
+    ? () => string
+    : undefined;
+
+/**
+ * LXC Container ID - branded for type safety.
+ */
+export type LxcId = number & { readonly __brand: 'LxcId' };
+
+export function asLxcId(id: number): LxcId {
+    return id as LxcId;
+}
+
+/**
+ * Docker container name - branded for type safety.
+ */
+export type ContainerName = string & { readonly __brand: 'ContainerName' };
+
+export function asContainerName(name: string): ContainerName {
+    return name as ContainerName;
+}
+
+/**
+ * Type-level tests (compile-time assertions)
+ */
+export type __TypeTests = {
+    // execute is in 'execute | mutate'
+    test1: HasCapability<'execute' | 'mutate', 'execute'> extends true ? 'pass' : 'fail';
+    // destroy is NOT in 'execute | mutate'  
+    test2: HasCapability<'execute' | 'mutate', 'destroy'> extends false ? 'pass' : 'fail';
+    // Adding capability
+    test3: WithCapability<'execute', 'mutate'> extends 'execute' | 'mutate' ? 'pass' : 'fail';
+    // Secret key tests
+    test4: HasSecret<'API_KEY' | 'DB_PASS', 'API_KEY'> extends true ? 'pass' : 'fail';
+    test5: HasSecret<'API_KEY', 'UNKNOWN'> extends false ? 'pass' : 'fail';
+};
+
diff --git a/packages/client-api/src/contracts/executor.ts b/packages/client-api/src/contracts/executor.ts
new file mode 100644
index 0000000..04d420b
--- /dev/null
+++ b/packages/client-api/src/contracts/executor.ts
@@ -0,0 +1,99 @@
+
+import { ExecOptions } from '../types';
+
+/**
+ * Strategy for Dry Run execution.
+ */
+export type DryRunStrategy = 'mock' | 'receipt';
+
+/**
+ * Configuration for Dry Run.
+ */
+export interface DryRunConfig {
+    /**
+     * The strategy to use.
+     * - 'mock': Returns mocked string results (Holodeck).
+     * - 'receipt': Returns a DryRunReceipt (Blueprint).
+     */
+    strategy: DryRunStrategy;
+
+    /**
+     * Mocks for 'mock' strategy.
+     * Keys can be exact strings or regex strings (e.g. "/^cat .*$/").
+     */
+    mocks?: Record<string, string>;
+
+    /**
+     * Fallback return value if no mock matches.
+     * Defaults to empty string.
+     */
+    fallback?: string;
+}
+
+/**
+ * A receipt returned when in 'receipt' mode.
+ */
+export interface DryRunReceipt {
+    readonly __brand: 'DryRunReceipt';
+    command: string;
+    options?: ExecOptions;
+    chain: string[]; // Description of the node chain
+}
+
+/**
+ * A step in the execution chain.
+ */
+export interface ChainStep {
+    type: 'ssh' | 'lxc' | 'docker';
+    target: string;
+    options?: import('../types').SshOptions;
+}
+
+/**
+ * Interface for executing commands.
+ * This abstracts the actual execution logic (Real vs Dry Run).
+ */
+export interface IExecutor {
+    /**
+     * Execute a command.
+     * Returns string (Real/Mock) or DryRunReceipt (Receipt).
+     */
+    exec(command: string, chain: ChainStep[], secrets: Map<string, string>, options?: ExecOptions): Promise<string | DryRunReceipt>;
+
+    /**
+     * Stream command execution.
+     */
+    execStream(
+        command: string,
+        chain: ChainStep[],
+        secrets: Map<string, string>,
+        options?: ExecOptions & {
+            onStdout?: (data: string) => void;
+            onStderr?: (data: string) => void;
+            stdin?: unknown; // Readable stream
+            pty?: boolean;
+        }
+    ): Promise<void>;
+
+    /**
+     * Execute a command and return structured result with exit code.
+     */
+    execWithCode(
+        command: string,
+        chain: ChainStep[],
+        secrets: Map<string, string>,
+        options?: ExecOptions
+    ): Promise<{ stdout: string; stderr: string; exitCode: number }>;
+}
+
+/**
+ * Helper to unwrap a result that might be a receipt.
+ * Useful for developers who want to handle both modes generically.
+ */
+export function unwrap(result: string | DryRunReceipt): string {
+    if (typeof result === 'object' && result !== null && '__brand' in result && result.__brand === 'DryRunReceipt') {
+        console.log(`[DryRun Receipt] ${result.command} on ${result.chain.join(' -> ')}`);
+        return ''; // Return empty string for safety
+    }
+    return result as string;
+}
diff --git a/packages/client-api/src/contracts/node-builder.ts b/packages/client-api/src/contracts/node-builder.ts
new file mode 100644
index 0000000..09af82c
--- /dev/null
+++ b/packages/client-api/src/contracts/node-builder.ts
@@ -0,0 +1,256 @@
+/**
+ * NodeBuilder Interface - Type-State Secure Compute Node
```

</details>

---

