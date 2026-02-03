# Archaeology Review: extension-system

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `extension-system` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/extension-system-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: extension-system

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
5. **Focus on your domain**: Only analyze patterns relevant to `extension-system`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `extension-system`

```
13351e2 refactor: Add IContextExtension for pluggable features (R-OPT-05)
112b600 refactor: Decouple audit from context with Visitor pattern (R-OPT-03)
```

---

## Commit Details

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

