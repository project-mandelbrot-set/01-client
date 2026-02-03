# Archaeology Review: grant-introspection

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `grant-introspection` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/grant-introspection-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: grant-introspection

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
5. **Focus on your domain**: Only analyze patterns relevant to `grant-introspection`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `grant-introspection`

```
5742b34 refactor: Extract introspection to @mset/grants-info (collaborator pattern)
08090ba feat(grants,context): Add topology and grant introspection
```

---

## Commit Details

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

### Commit: `08090ba`

**Message**: feat(grants,context): Add topology and grant introspection

```
Author: MSET Agent
Date: Thu Dec 25 14:07:27 2025 -0700

feat(grants,context): Add topology and grant introspection

- Add introspection helpers to @mset/grants:
  - Type checkers: isCapGrant, isSecGrant, isPlatGrant, isTopoGrant, etc.
  - Value extractors: getCapValue, getSecValue, getTopoValue, etc.
  - High-level: getTopologyPath, isAtLocation, getCapabilities, etc.
- Add introspection properties to IContext:
  - ctx.topology - path through infrastructure graph
  - ctx.isAt(location) - check if at specific location
  - ctx.capabilities - list of capability names
  - ctx.secrets - list of secret names
  - ctx.platforms - list of platform names
  - ctx.resources - list of held resources
- 18 grants introspection tests + 10 context introspection tests

Total: 195 tests passing across 16 packages


 packages/context/src/impl.ts                 |  36 +++++
 packages/context/src/types.ts                |  40 ++++++
 packages/context/tests/introspection.test.ts |  94 ++++++++++++++
 packages/grants/src/index.ts                 |  26 ++++
 packages/grants/src/introspection.ts         | 185 ++++++++++++++++++++++++++
 packages/grants/tests/introspection.test.ts  | 188 +++++++++++++++++++++++++++
 6 files changed, 569 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/context/src/impl.ts b/packages/context/src/impl.ts
index c3f210c..c2ead8a 100644
--- a/packages/context/src/impl.ts
+++ b/packages/context/src/impl.ts
@@ -6,6 +6,14 @@
  */
 
 import type { Grant, Has, Gated, ResourceGrant } from '@mset/grants';
+import {
+    getTopologyPath,
+    isAtLocation,
+    getCapabilities,
+    getSecrets,
+    getPlatforms,
+    getResources,
+} from '@mset/grants';
 import { AuditCollector, type AuditTrail } from '@mset/audit';
 import type { IContext, IProvider, SpawnOptions } from './types.js';
 import { applyStrategies } from './spawn.js';
@@ -137,4 +145,32 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
     [Symbol.asyncDispose]: Gated<G, ResourceGrant<string>, () => Promise<void>> = async () => {
         await this.close();
     };
+
+    // =========================================================================
+    // Introspection Helpers
+    // =========================================================================
+
+    get topology(): readonly string[] {
+        return getTopologyPath(this._grants);
+    }
+
+    isAt(location: string): boolean {
+        return isAtLocation(this._grants, location);
+    }
+
+    get capabilities(): readonly string[] {
+        return getCapabilities(this._grants);
+    }
+
+    get secrets(): readonly string[] {
+        return getSecrets(this._grants);
+    }
+
+    get platforms(): readonly string[] {
+        return getPlatforms(this._grants);
+    }
+
+    get resources(): readonly string[] {
+        return getResources(this._grants);
+    }
 }
diff --git a/packages/context/src/types.ts b/packages/context/src/types.ts
index 28d0ce4..50db5f5 100644
--- a/packages/context/src/types.ts
+++ b/packages/context/src/types.ts
@@ -115,4 +115,44 @@ export interface IContext<G extends Grant> {
      * Unique identifier for this context (used in audit entries)
      */
     readonly id: string;
+
+    // =========================================================================
+    // Introspection Helpers
+    // =========================================================================
+
+    /**
+     * Get the topology path - where this context is in the infrastructure
+     * @example ctx.topology // ['jump-host', 'prod-web-1', 'docker:app']
+     */
+    readonly topology: readonly string[];
+
+    /**
+     * Check if this context is at a specific location
+     * @example ctx.isAt('prod-web-1') // true
+     */
+    isAt(location: string): boolean;
+
+    /**
+     * Get all capability names on this context
+     * @example ctx.capabilities // ['trace', 'mock', 'execute']
+     */
+    readonly capabilities: readonly string[];
+
+    /**
+     * Get all secret names on this context
+     * @example ctx.secrets // ['SSH_KEY', 'API_TOKEN']
+     */
+    readonly secrets: readonly string[];
+
+    /**
+     * Get all platform names on this context
+     * @example ctx.platforms // ['linux', 'docker']
+     */
+    readonly platforms: readonly string[];
+
+    /**
+     * Get all resources held by this context
+     * @example ctx.resources // ['ssh-connection', 'db-pool']
+     */
+    readonly resources: readonly string[];
 }
diff --git a/packages/context/tests/introspection.test.ts b/packages/context/tests/introspection.test.ts
new file mode 100644
index 0000000..38d794d
--- /dev/null
+++ b/packages/context/tests/introspection.test.ts
@@ -0,0 +1,94 @@
+import { describe, it, expect } from 'vitest';
+import { createContext } from '../src/factory.js';
+import { capGrant, secGrant, topoGrant, platGrant, resourceGrant } from '@mset/grants';
+
+describe('Context Introspection', () => {
+    describe('topology', () => {
+        it('should return empty array for fresh context', () => {
+            const ctx = createContext();
+            expect(ctx.topology).toEqual([]);
+        });
+
+        it('should return topology from grants', () => {
+            const ctx = createContext().spawn({
+                add: [topoGrant('jump-host')],
+            }).spawn({
+                add: [topoGrant('prod-web-1')],
+            });
+
+            expect(ctx.topology).toContain('jump-host');
+            expect(ctx.topology).toContain('prod-web-1');
+        });
+    });
+
+    describe('isAt', () => {
+        it('should check if at location', () => {
+            const ctx = createContext().spawn({
+                add: [topoGrant('prod-web-1')],
+            });
+
+            expect(ctx.isAt('prod-web-1')).toBe(true);
+            expect(ctx.isAt('staging-web-1')).toBe(false);
+        });
+    });
+
+    describe('capabilities', () => {
+        it('should return trace for fresh context', () => {
+            const ctx = createContext();
+            expect(ctx.capabilities).toContain('trace');
+        });
+
+        it('should accumulate capabilities', async () => {
+            const ctx = await createContext().assertGrant(capGrant('execute'));
+            expect(ctx.capabilities).toContain('trace');
+            expect(ctx.capabilities).toContain('execute');
+        });
+    });
+
+    describe('secrets', () => {
+        it('should return empty for fresh context', () => {
+            const ctx = createContext();
+            expect(ctx.secrets).toEqual([]);
+        });
+
+        it('should return secrets from grants', async () => {
+            const ctx = await createContext()
+                .assertGrant(secGrant('SSH_KEY'))
+                .then(c => c.assertGrant(secGrant('API_TOKEN')));
+
+            expect(ctx.secrets).toContain('SSH_KEY');
+            expect(ctx.secrets).toContain('API_TOKEN');
+        });
+    });
+
+    describe('platforms', () => {
+        it('should return empty for fresh context', () => {
+            const ctx = createContext();
+            expect(ctx.platforms).toEqual([]);
+        });
+
+        it('should return platforms from grants', () => {
+            const ctx = createContext().spawn({
+                add: [platGrant('linux'), platGrant('docker')],
+            });
+
+            expect(ctx.platforms).toContain('linux');
+            expect(ctx.platforms).toContain('docker');
+        });
+    });
+
+    describe('resources', () => {
+        it('should return empty for fresh context', () => {
+            const ctx = createContext();
+            expect(ctx.resources).toEqual([]);
+        });
+
+        it('should return resources from grants', () => {
+            const ctx = createContext().spawn({
+                add: [resourceGrant('ssh-connection')],
+            });
+
+            expect(ctx.resources).toContain('ssh-connection');
+        });
+    });
+});
diff --git a/packages/grants/src/index.ts b/packages/grants/src/index.ts
index 2b24747..8b2b20b 100644
--- a/packages/grants/src/index.ts
+++ b/packages/grants/src/index.ts
@@ -33,3 +33,29 @@ export {
     getGrantStrategy,
     getRegisteredCategories,
 } from './registry.js';
+
+// Introspection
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
diff --git a/packages/grants/src/introspection.ts b/packages/grants/src/introspection.ts
new file mode 100644
index 0000000..b67a193
--- /dev/null
+++ b/packages/grants/src/introspection.ts
@@ -0,0 +1,185 @@
+/**
+ * Grant Introspection - Extract values from grant objects
+ * 
+ * These helpers allow runtime inspection of grants to determine
+ * what capabilities, topology, etc. are present on a context.
+ */
+
+import type { Grant } from './types.js';
+
+// Brand symbols used for identifying grant types
+const CAP_SYMBOL = Symbol.for('__cap');
+const SEC_SYMBOL = Symbol.for('__sec');
+const PLAT_SYMBOL = Symbol.for('__plat');
+const TOPO_SYMBOL = Symbol.for('__topo');
+const STATE_SYMBOL = Symbol.for('__state');
+const RESOURCE_SYMBOL = Symbol.for('__resource');
+
+/**
+ * Check if a grant is a capability grant
+ */
+export function isCapGrant(grant: Grant): boolean {
+    return CAP_SYMBOL in (grant as object);
+}
+
+/**
+ * Check if a grant is a secret grant
+ */
+export function isSecGrant(grant: Grant): boolean {
+    return SEC_SYMBOL in (grant as object);
+}
+
+/**
+ * Check if a grant is a platform grant
+ */
+export function isPlatGrant(grant: Grant): boolean {
+    return PLAT_SYMBOL in (grant as object);
+}
+
+/**
+ * Check if a grant is a topology grant
+ */
+export function isTopoGrant(grant: Grant): boolean {
+    return TOPO_SYMBOL in (grant as object);
+}
+
+/**
+ * Check if a grant is a state grant
+ */
+export function isStateGrant(grant: Grant): boolean {
+    return STATE_SYMBOL in (grant as object);
+}
+
+/**
+ * Check if a grant is a resource grant
+ */
+export function isResourceGrant(grant: Grant): boolean {
+    return RESOURCE_SYMBOL in (grant as object);
+}
+
+/**
+ * Get the value of a capability grant
+ */
+export function getCapValue(grant: Grant): string | undefined {
+    const obj = grant as Record<symbol, string>;
+    return obj[CAP_SYMBOL];
+}
+
+/**
+ * Get the value of a secret grant
+ */
+export function getSecValue(grant: Grant): string | undefined {
+    const obj = grant as Record<symbol, string>;
+    return obj[SEC_SYMBOL];
+}
+
+/**
+ * Get the value of a platform grant
+ */
+export function getPlatValue(grant: Grant): string | undefined {
+    const obj = grant as Record<symbol, string>;
+    return obj[PLAT_SYMBOL];
+}
+
+/**
+ * Get the value of a topology grant
+ */
+export function getTopoValue(grant: Grant): string | undefined {
+    const obj = grant as Record<symbol, string>;
+    return obj[TOPO_SYMBOL];
+}
+
+/**
+ * Get the value of a state grant
+ */
+export function getStateValue(grant: Grant): string | undefined {
+    const obj = grant as Record<symbol, string>;
+    return obj[STATE_SYMBOL];
+}
+
+/**
+ * Get the value of a resource grant
+ */
+export function getResourceValue(grant: Grant): string | undefined {
+    const obj = grant as Record<symbol, string>;
+    return obj[RESOURCE_SYMBOL];
+}
+
+// =============================================================================
+// High-Level Introspection
+// =============================================================================
+
+/**
+ * Extract all topology locations from a list of grants
+ * Returns the path through the infrastructure graph
+ * 
+ * @example
+ * getTopologyPath(ctx.grants)
+ * // ['jump-host', 'prod-web-1', 'docker:app']
+ */
+export function getTopologyPath(grants: readonly Grant[]): string[] {
+    return grants
+        .filter(isTopoGrant)
+        .map(g => getTopoValue(g))
+        .filter((v): v is string => v !== undefined);
+}
+
+/**
+ * Check if context is at a specific location
+ * 
+ * @example
+ * isAtLocation(ctx.grants, 'prod-web-1') // true
+ */
+export function isAtLocation(grants: readonly Grant[], location: string): boolean {
+    return getTopologyPath(grants).includes(location);
+}
+
+/**
+ * Get all capability values from grants
+ */
+export function getCapabilities(grants: readonly Grant[]): string[] {
+    return grants
+        .filter(isCapGrant)
+        .map(g => getCapValue(g))
+        .filter((v): v is string => v !== undefined);
+}
+
+/**
+ * Get all secret names from grants
+ */
+export function getSecrets(grants: readonly Grant[]): string[] {
+    return grants
+        .filter(isSecGrant)
+        .map(g => getSecValue(g))
+        .filter((v): v is string => v !== undefined);
+}
+
+/**
+ * Get all platform values from grants
+ */
+export function getPlatforms(grants: readonly Grant[]): string[] {
+    return grants
+        .filter(isPlatGrant)
+        .map(g => getPlatValue(g))
+        .filter((v): v is string => v !== undefined);
+}
+
+/**
+ * Get all resource values from grants
+ */
+export function getResources(grants: readonly Grant[]): string[] {
+    return grants
+        .filter(isResourceGrant)
+        .map(g => getResourceValue(g))
+        .filter((v): v is string => v !== undefined);
+}
+
+/**
+ * Get all state keys from grants
+ */
+export function getStateKeys(grants: readonly Grant[]): string[] {
+    return grants
+        .filter(isStateGrant)
+        .map(g => getStateValue(g))
+        .filter((v): v is string => v !== undefined);
+}
diff --git a/packages/grants/tests/introspection.test.ts b/packages/grants/tests/introspection.test.ts
new file mode 100644
index 0000000..770a775
--- /dev/null
+++ b/packages/grants/tests/introspection.test.ts
@@ -0,0 +1,188 @@
+import { describe, it, expect } from 'vitest';
+import {
+    capGrant,
+    secGrant,
+    platGrant,
+    topoGrant,
+    stateGrant,
+    resourceGrant,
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
+} from '../src/index.js';
+
+describe('Grant Introspection', () => {
+    describe('Type checkers', () => {
+        it('should identify capability grants', () => {
+            const cap = capGrant('execute');
+            expect(isCapGrant(cap)).toBe(true);
+            expect(isSecGrant(cap)).toBe(false);
+            expect(isTopoGrant(cap)).toBe(false);
+        });
+
+        it('should identify secret grants', () => {
+            const sec = secGrant('SSH_KEY');
+            expect(isSecGrant(sec)).toBe(true);
+            expect(isCapGrant(sec)).toBe(false);
+        });
+
+        it('should identify platform grants', () => {
+            const plat = platGrant('linux');
+            expect(isPlatGrant(plat)).toBe(true);
+            expect(isCapGrant(plat)).toBe(false);
+        });
+
+        it('should identify topology grants', () => {
+            const topo = topoGrant('prod-web-1');
+            expect(isTopoGrant(topo)).toBe(true);
+            expect(isPlatGrant(topo)).toBe(false);
+        });
+
+        it('should identify state grants', () => {
+            const state = stateGrant('git:path');
+            expect(isStateGrant(state)).toBe(true);
+            expect(isTopoGrant(state)).toBe(false);
+        });
+
+        it('should identify resource grants', () => {
+            const res = resourceGrant('ssh-connection');
+            expect(isResourceGrant(res)).toBe(true);
```

</details>

---

