# Archaeology Review: package-extraction

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `package-extraction` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/package-extraction-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: package-extraction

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
5. **Focus on your domain**: Only analyze patterns relevant to `package-extraction`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `package-extraction`

```
f8b2dce refactor: Extract TraceExecutor to @mset/exec-trace (R-OPT-06)
5742b34 refactor: Extract introspection to @mset/grants-info (collaborator pattern)
cf74834 refactor: extract NodeBuilder utilities to mixins
```

---

## Commit Details

### Commit: `f8b2dce`

**Message**: refactor: Extract TraceExecutor to @mset/exec-trace (R-OPT-06)

```
Author: MSET Agent
Date: Fri Dec 26 11:19:17 2025 -0700

refactor: Extract TraceExecutor to @mset/exec-trace (R-OPT-06)

Phase 4 of opt-in architecture: Pure interface packages

## Changes
- Created @mset/exec-trace package with TraceExecutor
- Removed trace.ts from executor package
- Updated registry to not auto-register executors
- Registry now returns undefined if no matching executor
- Added clearExecutorRegistry() for testing
- Updated client to re-export from exec-trace
- Also added AuditVisitor exports to client

## Breaking changes in @mset/executor
- TraceExecutor/traceExecutor removed (import from @mset/exec-trace)
- selectExecutor() now returns IExecutor | undefined
- No executors auto-registered

## Package structure now
- @mset/executor: Interface + registry only (~150 LOC)
- @mset/exec-trace: TraceExecutor (~40 LOC)
- @mset/exec-mock: MockExecutor (~90 LOC)
- @mset/exec-real: RealExecutor (~80 LOC)
- @mset/exec-dryrun: DryRunExecutor (~50 LOC)

All 25 packages pass (~295 tests).


 packages/client/package.json                       |  1 +
 packages/client/src/index.ts                       | 14 ++++++----
 packages/exec-trace/package.json                   | 31 +++++++++++++++++++++
 .../src/trace.ts => exec-trace/src/executor.ts}    |  4 +--
 packages/exec-trace/src/index.ts                   |  8 ++++++
 .../{executor => exec-trace}/tests/trace.test.ts   |  0
 packages/exec-trace/tsconfig.json                  | 26 ++++++++++++++++++
 packages/exec-trace/vitest.config.ts               |  9 ++++++
 packages/executor/src/index.ts                     | 17 +++++++++---
 packages/executor/src/registry.ts                  | 32 ++++++++++++++--------
 pnpm-lock.yaml                                     | 19 +++++++++++++
 11 files changed, 138 insertions(+), 23 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/package.json b/packages/client/package.json
index 3671cdc..c223775 100644
--- a/packages/client/package.json
+++ b/packages/client/package.json
@@ -23,6 +23,7 @@
         "@mset/grants": "workspace:*",
         "@mset/context": "workspace:*",
         "@mset/executor": "workspace:*",
+        "@mset/exec-trace": "workspace:*",
         "@mset/exec-mock": "workspace:*",
         "@mset/exec-dryrun": "workspace:*",
         "@mset/exec-real": "workspace:*",
diff --git a/packages/client/src/index.ts b/packages/client/src/index.ts
index 7039336..9b255b5 100644
--- a/packages/client/src/index.ts
+++ b/packages/client/src/index.ts
@@ -36,17 +36,20 @@ export {
 } from '@mset/grants';
 
 // Context
-export type { IContext, IProvider, SpawnOptions } from '@mset/context';
+export type { IContext, Observer, IProvider, SpawnOptions } from '@mset/context';
 export { createContext, ContextImpl } from '@mset/context';
 
-// Executor (TraceExecutor + registry)
+// Executor (interface + registry only)
 export type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
-export { TraceExecutor, traceExecutor, registerExecutor, selectExecutor } from '@mset/executor';
+export { registerExecutor, selectExecutor } from '@mset/executor';
 
 // ============================================================================
 // Layer 1: Execution Modes
 // ============================================================================
 
+// TraceExecutor (safe default - moved to own package)
+export { TraceExecutor, traceExecutor } from '@mset/exec-trace';
+
 export { MockExecutor, mockExecutor, configureMock } from '@mset/exec-mock';
 export { DryRunExecutor, dryRunExecutor } from '@mset/exec-dryrun';
 export { RealExecutor, realExecutor } from '@mset/exec-real';
@@ -55,10 +58,11 @@ export { RealExecutor, realExecutor } from '@mset/exec-real';
 // Layer 2: Extensions
 // ============================================================================
 
-// Audit
+// Audit (now opt-in via Visitor pattern)
 export type { AuditEntry, AuditAction, AuditTrail } from '@mset/audit';
-export { AuditCollector, globalAudit } from '@mset/audit';
+export { AuditCollector, globalAudit, AuditVisitor, createAuditVisitor } from '@mset/audit';
 
 // Contrib (provider builder, authorization)
 export type { ProviderDefinition, MockFactory, RealFactory } from '@mset/contrib';
 export { defineProvider, ProviderBuilder, authorize, authorizeMock, authorizeDryRun } from '@mset/contrib';
+
diff --git a/packages/exec-trace/package.json b/packages/exec-trace/package.json
new file mode 100644
index 0000000..b467460
--- /dev/null
+++ b/packages/exec-trace/package.json
@@ -0,0 +1,31 @@
+{
+    "name": "@mset/exec-trace",
+    "version": "0.1.0",
+    "description": "TraceExecutor - safe default executor that only logs",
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
+        "@mset/executor": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/executor/src/trace.ts b/packages/exec-trace/src/executor.ts
similarity index 94%
rename from packages/executor/src/trace.ts
rename to packages/exec-trace/src/executor.ts
index 5c2859b..ae65c39 100644
--- a/packages/executor/src/trace.ts
+++ b/packages/exec-trace/src/executor.ts
@@ -2,11 +2,11 @@
  * TraceExecutor - The safe default executor
  * 
  * Only logs what would happen. Zero side effects.
- * This is the ONLY executor bundled in core.
+ * This is the recommended default for all contexts.
  */
 
 import { capGrant } from '@mset/grants';
-import type { IExecutor, ExecutorResult, ExecutorOptions } from './types.js';
+import type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
 
 /**
  * TraceExecutor logs operations without executing them.
diff --git a/packages/exec-trace/src/index.ts b/packages/exec-trace/src/index.ts
new file mode 100644
index 0000000..62bbfa5
--- /dev/null
+++ b/packages/exec-trace/src/index.ts
@@ -0,0 +1,8 @@
+/**
+ * @mset/exec-trace - Public API
+ * 
+ * TraceExecutor - the safe default executor that only logs.
+ * Zero side effects, perfect for debugging and dry runs.
+ */
+
+export { TraceExecutor, traceExecutor } from './executor.js';
diff --git a/packages/executor/tests/trace.test.ts b/packages/exec-trace/tests/trace.test.ts
similarity index 100%
rename from packages/executor/tests/trace.test.ts
rename to packages/exec-trace/tests/trace.test.ts
diff --git a/packages/exec-trace/tsconfig.json b/packages/exec-trace/tsconfig.json
new file mode 100644
index 0000000..f4819e3
--- /dev/null
+++ b/packages/exec-trace/tsconfig.json
@@ -0,0 +1,26 @@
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
+        "esModuleInterop": true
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
diff --git a/packages/exec-trace/vitest.config.ts b/packages/exec-trace/vitest.config.ts
new file mode 100644
index 0000000..9ba0d9c
--- /dev/null
+++ b/packages/exec-trace/vitest.config.ts
@@ -0,0 +1,9 @@
+import { defineConfig } from 'vitest/config';
+
+export default defineConfig({
+    test: {
+        globals: true,
+        environment: 'node',
+        include: ['tests/**/*.test.ts'],
+    },
+});
diff --git a/packages/executor/src/index.ts b/packages/executor/src/index.ts
index b269cfc..0b506de 100644
--- a/packages/executor/src/index.ts
+++ b/packages/executor/src/index.ts
@@ -1,12 +1,21 @@
 /**
- * @mset/executor - Public API
+ * @mset/executor - Public API (Interface-Only Package)
+ * 
+ * This package contains ONLY the IExecutor interface and registry.
+ * Executor implementations live in separate packages:
+ * - @mset/exec-trace - TraceExecutor (safe default)
+ * - @mset/exec-mock - MockExecutor
+ * - @mset/exec-real - RealExecutor
+ * - @mset/exec-dryrun - DryRunExecutor
  */
 
 // Types
 export type { IExecutor, ExecutorResult, ExecutorOptions } from './types.js';
 
-// TraceExecutor (the only bundled executor)
-export { TraceExecutor, traceExecutor } from './trace.js';
-
 // Registry
 export { registerExecutor, selectExecutor, getRegisteredExecutors } from './registry.js';
+
+// NOTE: TraceExecutor has been moved to @mset/exec-trace
+// Import from there instead:
+// import { TraceExecutor, traceExecutor } from '@mset/exec-trace';
+
diff --git a/packages/executor/src/registry.ts b/packages/executor/src/registry.ts
index 7cce3d6..c33d515 100644
--- a/packages/executor/src/registry.ts
+++ b/packages/executor/src/registry.ts
@@ -1,10 +1,18 @@
 /**
  * Executor Registry - Grant-based executor selection
+ * 
+ * NOTE: This registry does NOT auto-register any executors.
+ * Executors must be registered by the consumer:
+ * 
+ * @example
+ * import { registerExecutor } from '@mset/executor';
+ * import { traceExecutor } from '@mset/exec-trace';
+ * 
+ * registerExecutor(traceExecutor);
  */
 
-import type { Grant, CapGrant, Has } from '@mset/grants';
+import type { Grant } from '@mset/grants';
 import type { IExecutor } from './types.js';
-import { traceExecutor } from './trace.js';
 
 // =============================================================================
 // Registry
@@ -28,9 +36,9 @@ export function registerExecutor(executor: IExecutor): void {
  * Selection logic:
  * 1. Filter to executors whose required grant is in the grant set
  * 2. Select the highest priority executor
- * 3. Fall back to TraceExecutor if no other matches
+ * 3. Return undefined if no matching executor
  */
-export function selectExecutor<G extends Grant>(grants: readonly Grant[]): IExecutor {
+export function selectExecutor(grants: readonly Grant[]): IExecutor | undefined {
     // Find all matching executors
     for (const executor of executorRegistry) {
         const requiredCap = executor.requiredGrant[Symbol.for('__cap') as keyof typeof executor.requiredGrant];
@@ -46,8 +54,8 @@ export function selectExecutor<G extends Grant>(grants: readonly Grant[]): IExec
         }
     }
 
-    // Fall back to trace executor
-    return traceExecutor;
+    // No matching executor found
+    return undefined;
 }
 
 /**
@@ -57,9 +65,9 @@ export function getRegisteredExecutors(): readonly IExecutor[] {
     return executorRegistry;
 }
 
-// =============================================================================
-// Initialize with TraceExecutor
-// =============================================================================
-
-// Register TraceExecutor as the default
-registerExecutor(traceExecutor);
+/**
+ * Clear all registered executors (for testing)
+ */
+export function clearExecutorRegistry(): void {
+    executorRegistry.length = 0;
+}
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index ed6d629..7c0d8ca 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -66,6 +66,9 @@ importers:
       '@mset/exec-real':
         specifier: workspace:*
         version: link:../exec-real
+      '@mset/exec-trace':
+        specifier: workspace:*
+        version: link:../exec-trace
       '@mset/executor':
         specifier: workspace:*
         version: link:../executor
@@ -163,6 +166,22 @@ importers:
         specifier: ^3.2.4
         version: 3.2.4(@types/node@25.0.3)(yaml@2.8.2)
 
+  packages/exec-trace:
+    dependencies:
+      '@mset/executor':
+        specifier: workspace:*
+        version: link:../executor
+      '@mset/grants':
+        specifier: workspace:*
+        version: link:../grants
+    devDependencies:
+      typescript:
+        specifier: ^5.9.3
+        version: 5.9.3
+      vitest:
+        specifier: ^3.2.4
+        version: 3.2.4(@types/node@25.0.3)(yaml@2.8.2)
+
   packages/executor:
     dependencies:
       '@mset/grants':
```

</details>

---

### Commit: `5742b34`

**Message**: refactor: Extract introspection to @mset/grants-info (collaborator pattern)

```
Author: MSET Agent
Date: Fri Dec 26 10:52:18 2025 -0700

refactor: Extract introspection to @mset/grants-info (collaborator pattern)

Phase 2 of opt-in architecture: Introspection as collaborator

## Changes
- Created @mset/grants-info package (186 LOC)
- Moved introspection.ts from grants to grants-info
- Updated context to import introspection from grants-info
- Removed introspection from @mset/grants (now ~275 LOC pure types)

## Package structure
- @mset/grants: Pure types, factories, registry (no runtime behavior)
- @mset/grants-info: Runtime introspection (isCapGrant, getTopologyPath, etc.)

This follows R-OPT-04: Runtime operations on types live in collaborator packages.

All 24 packages build and test successfully (~280 tests).


 packages/context/package.json                      |  1 +
 packages/context/src/impl.ts                       |  2 +-
 packages/grants-info/package.json                  | 30 +++++++++++++++++
 packages/grants-info/src/index.ts                  | 39 ++++++++++++++++++++++
 .../{grants => grants-info}/src/introspection.ts   |  2 +-
 .../tests/introspection.test.ts                    |  2 ++
 packages/grants-info/tsconfig.json                 | 26 +++++++++++++++
 packages/grants-info/vitest.config.ts              |  9 +++++
 packages/grants/src/index.ts                       | 34 +++++--------------
 pnpm-lock.yaml                                     | 16 +++++++++
 10 files changed, 133 insertions(+), 28 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/context/package.json b/packages/context/package.json
index 590220c..2746bef 100644
--- a/packages/context/package.json
+++ b/packages/context/package.json
@@ -29,6 +29,7 @@
     "license": "MIT",
     "dependencies": {
         "@mset/grants": "workspace:*",
+        "@mset/grants-info": "workspace:*",
         "@mset/audit": "workspace:*"
     },
     "devDependencies": {
diff --git a/packages/context/src/impl.ts b/packages/context/src/impl.ts
index c2ead8a..d3270f0 100644
--- a/packages/context/src/impl.ts
+++ b/packages/context/src/impl.ts
@@ -13,7 +13,7 @@ import {
     getSecrets,
     getPlatforms,
     getResources,
-} from '@mset/grants';
+} from '@mset/grants-info';
 import { AuditCollector, type AuditTrail } from '@mset/audit';
 import type { IContext, IProvider, SpawnOptions } from './types.js';
 import { applyStrategies } from './spawn.js';
diff --git a/packages/grants-info/package.json b/packages/grants-info/package.json
new file mode 100644
index 0000000..63d27aa
--- /dev/null
+++ b/packages/grants-info/package.json
@@ -0,0 +1,30 @@
+{
+    "name": "@mset/grants-info",
+    "version": "0.1.0",
+    "description": "Grant introspection collaborator - runtime analysis of grants",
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
+        "@mset/grants": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/grants-info/src/index.ts b/packages/grants-info/src/index.ts
new file mode 100644
index 0000000..f726fb9
--- /dev/null
+++ b/packages/grants-info/src/index.ts
@@ -0,0 +1,39 @@
+/**
+ * @mset/grants-info - Grant Introspection Collaborator
+ * 
+ * Runtime analysis of grants. This package works WITH grants FROM OUTSIDE,
+ * following the Collaborator pattern to keep @mset/grants as pure types.
+ * 
+ * @example
+ * import { getTopologyPath, isAtLocation } from '@mset/grants-info';
+ * 
+ * const path = getTopologyPath(ctx.grants);
+ * if (isAtLocation(ctx.grants, 'prod-web-1')) {
+ *     console.log('In production!');
+ * }
+ */
+
+export {
+    // Type checkers
+    isCapGrant,
+    isSecGrant,
+    isPlatGrant,
+    isTopoGrant,
+    isStateGrant,
+    isResourceGrant,
+    // Value extractors
+    getCapValue,
+    getSecValue,
+    getPlatValue,
+    getTopoValue,
+    getStateValue,
+    getResourceValue,
+    // High-level helpers
+    getTopologyPath,
+    isAtLocation,
+    getCapabilities,
+    getSecrets,
+    getPlatforms,
+    getResources,
+    getStateKeys,
+} from './introspection.js';
diff --git a/packages/grants/src/introspection.ts b/packages/grants-info/src/introspection.ts
similarity index 99%
rename from packages/grants/src/introspection.ts
rename to packages/grants-info/src/introspection.ts
index b67a193..d7d5302 100644
--- a/packages/grants/src/introspection.ts
+++ b/packages/grants-info/src/introspection.ts
@@ -5,7 +5,7 @@
  * what capabilities, topology, etc. are present on a context.
  */
 
-import type { Grant } from './types.js';
+import type { Grant } from '@mset/grants';
 
 // Brand symbols used for identifying grant types
 const CAP_SYMBOL = Symbol.for('__cap');
diff --git a/packages/grants/tests/introspection.test.ts b/packages/grants-info/tests/introspection.test.ts
similarity index 99%
rename from packages/grants/tests/introspection.test.ts
rename to packages/grants-info/tests/introspection.test.ts
index 770a775..653f60c 100644
--- a/packages/grants/tests/introspection.test.ts
+++ b/packages/grants-info/tests/introspection.test.ts
@@ -6,6 +6,8 @@ import {
     topoGrant,
     stateGrant,
     resourceGrant,
+} from '@mset/grants';
+import {
     // Type checkers
     isCapGrant,
     isSecGrant,
diff --git a/packages/grants-info/tsconfig.json b/packages/grants-info/tsconfig.json
new file mode 100644
index 0000000..f4819e3
--- /dev/null
+++ b/packages/grants-info/tsconfig.json
@@ -0,0 +1,26 @@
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
+        "esModuleInterop": true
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
diff --git a/packages/grants-info/vitest.config.ts b/packages/grants-info/vitest.config.ts
new file mode 100644
index 0000000..9ba0d9c
--- /dev/null
+++ b/packages/grants-info/vitest.config.ts
@@ -0,0 +1,9 @@
+import { defineConfig } from 'vitest/config';
+
+export default defineConfig({
+    test: {
+        globals: true,
+        environment: 'node',
+        include: ['tests/**/*.test.ts'],
+    },
+});
diff --git a/packages/grants/src/index.ts b/packages/grants/src/index.ts
index 81819cd..901afc8 100644
--- a/packages/grants/src/index.ts
+++ b/packages/grants/src/index.ts
@@ -1,5 +1,8 @@
 /**
- * @mset/grants - Public API
+ * @mset/grants - Public API (Pure Types Package)
+ * 
+ * This package contains ONLY types and factories.
+ * For runtime introspection, use @mset/grants-info (collaborator pattern).
  */
 
 // Types
@@ -36,28 +39,7 @@ export {
     getRegisteredCategories,
 } from './registry.js';
 
-// Introspection
-export {
-    // Type checkers
-    isCapGrant,
-    isSecGrant,
-    isPlatGrant,
-    isTopoGrant,
-    isStateGrant,
-    isResourceGrant,
-    // Value extractors
-    getCapValue,
-    getSecValue,
-    getPlatValue,
-    getTopoValue,
-    getStateValue,
-    getResourceValue,
-    // High-level helpers
-    getTopologyPath,
-    isAtLocation,
-    getCapabilities,
-    getSecrets,
-    getPlatforms,
-    getResources,
-    getStateKeys,
-} from './introspection.js';
+// NOTE: Introspection has been moved to @mset/grants-info
+// Import from there instead:
+// import { getTopologyPath, isAtLocation, ... } from '@mset/grants-info';
+
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index 55fa3ae..e9fe600 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -85,6 +85,9 @@ importers:
       '@mset/grants':
         specifier: workspace:*
         version: link:../grants
+      '@mset/grants-info':
+        specifier: workspace:*
+        version: link:../grants-info
     devDependencies:
       typescript:
         specifier: ^5.9.3
@@ -185,6 +188,19 @@ importers:
         specifier: ^3.2.4
         version: 3.2.4(@types/node@25.0.3)(yaml@2.8.2)
 
+  packages/grants-info:
+    dependencies:
+      '@mset/grants':
+        specifier: workspace:*
+        version: link:../grants
+    devDependencies:
+      typescript:
+        specifier: ^5.9.3
+        version: 5.9.3
+      vitest:
+        specifier: ^3.2.4
+        version: 3.2.4(@types/node@25.0.3)(yaml@2.8.2)
+
   packages/preflight:
     devDependencies:
       typescript:
```

</details>

---

### Commit: `cf74834`

**Message**: refactor: extract NodeBuilder utilities to mixins

```
Author: MSET Agent
Date: Sat Dec 20 16:30:19 2025 -0700

refactor: extract NodeBuilder utilities to mixins

Changes:
- Extract checkEducationalPatterns and validateTarget to educational-patterns.ts
- Remove unused fs/path imports from node-builder.ts
- Reduce NodeBuilderImpl complexity by delegating validation logic

This prepares the class for further splitting if needed, while keeping the core logic clean.


 .../src/builder/educational-patterns.ts            | 41 ++++++++++++++++
 packages/client-impl/src/builder/node-builder.ts   | 54 ++--------------------
 2 files changed, 46 insertions(+), 49 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/src/builder/educational-patterns.ts b/packages/client-impl/src/builder/educational-patterns.ts
new file mode 100644
index 0000000..be328af
--- /dev/null
+++ b/packages/client-impl/src/builder/educational-patterns.ts
@@ -0,0 +1,41 @@
+/**
+ * Educational Pattern Detection for Pit of Success
+ * 
+ * Provides runtime guidance when developers use raw exec() for
+ * operations that have type-safe alternatives.
+ */
+
+/**
+ * Check for patterns that have better typed alternatives and log guidance.
+ */
+export function checkEducationalPatterns(command: string): void {
+    if (command.startsWith('docker exec')) {
+        console.warn(`
+💡 TIP: You are using raw 'docker exec'. 
+   Consider using .docker(container) for a safer, typed experience.
+   Example: client.docker('my-container').exec('${command.replace(/^docker exec\s+[^\s]+\s+/, '')}')
+        `);
+    }
+    if (command.startsWith('pct exec')) {
+        console.warn(`
+💡 TIP: You are using raw 'pct exec'. 
+   Consider using .lxc(id) for a safer, typed experience.
+   Example: client.lxc(100).exec('${command.replace(/^pct exec\s+[^\s]+\s+(--\s+)?/, '')}')
+        `);
+    }
+    if (command.startsWith('ssh ')) {
+        console.warn(`
+💡 TIP: You are using raw 'ssh'. 
+   Consider using .connectTo(host) or .ssh(host) to let the client manage keys and topology.
+        `);
+    }
+}
+
+/**
+ * Validate a target identifier for shell safety.
+ */
+export function validateTarget(target: string, type: string): void {
+    if (!/^[a-zA-Z0-9-_.]+$/.test(target)) {
+        throw new Error(`Invalid ${type} target '${target}': Must contain only alphanumeric characters, dashes, underscores, or dots.`);
+    }
+}
diff --git a/packages/client-impl/src/builder/node-builder.ts b/packages/client-impl/src/builder/node-builder.ts
index db7a589..6aa3e64 100644
--- a/packages/client-impl/src/builder/node-builder.ts
+++ b/packages/client-impl/src/builder/node-builder.ts
@@ -14,8 +14,6 @@ import {
     SshOptions,
     ConditionalMethod,
     Hostname,
-    asHostname,
-    // IProvider,
     IExecutor,
     DryRunConfig,
     SecretKey,
@@ -30,9 +28,7 @@ import { getDefaultPolicyService } from './policy-service';
 import { getDefaultSecretProvider } from '../secrets/chain';
 import { FileTransfer } from '../utils/file-transfer';
 import { TopologyNavigator } from '../topology/navigator';
-
-import * as fs from 'fs';
-import * as path from 'path';
+import { checkEducationalPatterns, validateTarget } from './educational-patterns';
 
 
 
@@ -82,7 +78,7 @@ export class NodeBuilderImpl<
 
     lxc(id: number | string): INodeBuilderRaw<C, S> {
         const idStr = String(id);
-        this.validateTarget(idStr, 'lxc');
+        validateTarget(idStr, 'lxc');
 
         const next = this.clone<C, S>();
         next.chain.push({ type: 'lxc', target: idStr });
@@ -90,32 +86,13 @@ export class NodeBuilderImpl<
     }
 
     docker(container: string): INodeBuilderRaw<C, S> {
-        this.validateTarget(container, 'docker');
+        validateTarget(container, 'docker');
 
         const next = this.clone<C, S>();
         next.chain.push({ type: 'docker', target: container });
         return next;
     }
 
-    private validateTarget(target: string, type: string): void {
-        // 1. Sanity Check (No shell injection)
-        if (!/^[a-zA-Z0-9-_.]+$/.test(target)) {
-            throw new Error(`Invalid ${type} target '${target}': Must contain only alphanumeric characters, dashes, underscores, or dots.`);
-        }
-
-        // 2. Topology Check (Warn/Throw if unknown)
-        // We only check if we are NOT in a dry-run or test environment where topology might be empty.
-        // For now, we'll just log a warning if it's missing to avoid breaking existing scripts that don't use topology.
-        // In strict mode, this should throw.
-        const graph = getTopologyGraph();
-        // We can't easily check existence without knowing the full path context (which node we are on).
-        // But we can check if *any* node with this ID exists in the graph as a heuristic.
-        // const exists = graph.getNode(target);
-        // if (!exists) {
-        //     console.warn(`[NodeBuilder] Warning: Target '${target}' not found in Topology.`);
-        // }
-    }
-
     connectTo(destination: string): INodeBuilderRaw<C, S> {
         return TopologyNavigator.navigate(this as unknown as INodeBuilderRaw<C, S>, destination);
     }
@@ -269,7 +246,7 @@ export class NodeBuilderImpl<
         }
 
         // Educational Guidance: Check for patterns that have better typed alternatives
-        this.checkEducationalPatterns(command);
+        checkEducationalPatterns(command);
 
         // Delegate to the configured executor
         const result = await this.config.executor!.exec(command, this.chain, this.resolvedSecrets, options);
@@ -417,28 +394,7 @@ export class NodeBuilderImpl<
     // INTERNAL HELPERS
     // ============================================================
 
-    private checkEducationalPatterns(command: string): void {
-        if (command.startsWith('docker exec')) {
-            console.warn(`
-💡 TIP: You are using raw 'docker exec'. 
-   Consider using .docker(container) for a safer, typed experience.
-   Example: client.docker('my-container').exec('${command.replace(/^docker exec\s+[^\s]+\s+/, '')}')
-            `);
-        }
-        if (command.startsWith('pct exec')) {
-            console.warn(`
-💡 TIP: You are using raw 'pct exec'. 
-   Consider using .lxc(id) for a safer, typed experience.
-   Example: client.lxc(100).exec('${command.replace(/^pct exec\s+[^\s]+\s+(--\s+)?/, '')}')
-            `);
-        }
-        if (command.startsWith('ssh ')) {
-            console.warn(`
-💡 TIP: You are using raw 'ssh'. 
-   Consider using .connectTo(host) or .ssh(host) to let the client manage keys and topology.
-            `);
-        }
-    }
+
 
     private clone<NewC extends Capability | string, NewS extends string>(): NodeBuilderImpl<NewC, NewS> {
         const instance = new NodeBuilderImpl<NewC, NewS>(this.config);
```

</details>

---

