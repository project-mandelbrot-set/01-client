# Archaeology Review: context-spawning

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `context-spawning` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/context-spawning-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: context-spawning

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
5. **Focus on your domain**: Only analyze patterns relevant to `context-spawning`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `context-spawning`

```
4182d9e feat(spawn): Add @mset/spawn package for cast-free context creation
```

---

## Commit Details

### Commit: `4182d9e`

**Message**: feat(spawn): Add @mset/spawn package for cast-free context creation

```
Author: MSET Agent
Date: Thu Dec 25 12:22:20 2025 -0700

feat(spawn): Add @mset/spawn package for cast-free context creation

- SpawnBuilder with fluent API: .cap().topo().resource().build()
- spawnContext() factory function with const type inference
- 17 tests for spawn package

Migrate provider-ssh to use spawnWith():
- Eliminate all type casts from provider.ts and mock-data.ts
- Zero 'as unknown as' or 'as any' in provider code

Total: 103 tests passing across 13 packages


 packages/provider-ssh/package.json     |   1 +
 packages/provider-ssh/src/mock-data.ts |  21 ++---
 packages/provider-ssh/src/provider.ts  |  20 ++---
 packages/spawn/package.json            |  31 +++++++
 packages/spawn/src/builder.ts          | 122 ++++++++++++++++++++++++++
 packages/spawn/src/factory.ts          |  48 +++++++++++
 packages/spawn/src/index.ts            |  30 +++++++
 packages/spawn/tests/spawn.test.ts     | 153 +++++++++++++++++++++++++++++++++
 packages/spawn/tsconfig.json           |  24 ++++++
 packages/spawn/vitest.config.ts        |   7 ++
 pnpm-lock.yaml                         |  19 ++++
 11 files changed, 452 insertions(+), 24 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/provider-ssh/package.json b/packages/provider-ssh/package.json
index b12b13f..ddb4ae8 100644
--- a/packages/provider-ssh/package.json
+++ b/packages/provider-ssh/package.json
@@ -24,6 +24,7 @@
         "@mset/grants": "workspace:*",
         "@mset/context": "workspace:*",
         "@mset/contrib": "workspace:*",
+        "@mset/spawn": "workspace:*",
         "@mset/provider-shell": "workspace:*"
     },
     "devDependencies": {
diff --git a/packages/provider-ssh/src/mock-data.ts b/packages/provider-ssh/src/mock-data.ts
index 7f4def3..2325ddb 100644
--- a/packages/provider-ssh/src/mock-data.ts
+++ b/packages/provider-ssh/src/mock-data.ts
@@ -4,11 +4,8 @@
  * Mock SSH connections for testing and dry-run modes.
  */
 
-import type { IContext } from '@mset/context';
-import type { Grant } from '@mset/grants';
+import { spawnWith } from '@mset/spawn';
 import type { SshConnection, SshExecOptions, SshExecResult, SshRemoteGrants } from './types.js';
-import { createContext } from '@mset/context';
-import { capGrant, topoGrant, resourceGrant } from '@mset/grants';
 
 /**
  * Generate a mock SSH execution result
@@ -32,20 +29,18 @@ export function getMockSshResult(
  */
 export class MockSshConnection<Host extends string> implements SshConnection<SshRemoteGrants<Host>> {
     readonly host: Host;
-    readonly context: IContext<SshRemoteGrants<Host>>;
+    readonly context;
     private closed = false;
 
     constructor(host: Host) {
         this.host = host;
         // Create a child context with topology and resource grants
-        this.context = createContext()
-            .spawn({
-                add: [
-                    capGrant('execute'),
-                    topoGrant(host),
-                    resourceGrant('ssh-connection'),
-                ],
-            }) as unknown as IContext<SshRemoteGrants<Host>>;
+        // Using spawnWith() for cast-free context creation
+        this.context = spawnWith()
+            .cap('execute')
+            .topo(host)
+            .resource('ssh-connection')
+            .build();
     }
 
     async exec(command: string, options?: SshExecOptions): Promise<SshExecResult> {
diff --git a/packages/provider-ssh/src/provider.ts b/packages/provider-ssh/src/provider.ts
index e6b8e8d..c4ed961 100644
--- a/packages/provider-ssh/src/provider.ts
+++ b/packages/provider-ssh/src/provider.ts
@@ -18,10 +18,8 @@
 
 import { spawn } from 'child_process';
 import { defineProvider } from '@mset/contrib';
-import { capGrant, secGrant, topoGrant, resourceGrant } from '@mset/grants';
-import type { IContext } from '@mset/context';
-import type { Grant } from '@mset/grants';
-import { ContextImpl } from '@mset/context';
+import { capGrant, secGrant } from '@mset/grants';
+import { spawnWith } from '@mset/spawn';
 import type { SshAPI, SshConnection, SshConnectOptions, SshExecOptions, SshExecResult, SshRemoteGrants } from './types.js';
 import { MockSshConnection, getMockSshResult } from './mock-data.js';
 
@@ -30,7 +28,7 @@ import { MockSshConnection, getMockSshResult } from './mock-data.js';
  */
 class RealSshConnection<Host extends string> implements SshConnection<SshRemoteGrants<Host>> {
     readonly host: Host;
-    readonly context: IContext<SshRemoteGrants<Host>>;
+    readonly context;
     private readonly user: string;
     private readonly port: number;
     private readonly keyPath?: string;
@@ -43,12 +41,12 @@ class RealSshConnection<Host extends string> implements SshConnection<SshRemoteG
         this.keyPath = options?.keyPath;
 
         // Create a fresh context with topology and resource grants
-        // This context represents "we are now on this remote host"
-        this.context = new ContextImpl([
-            capGrant('execute'),
-            topoGrant(host),
-            resourceGrant('ssh-connection'),
-        ]) as unknown as IContext<SshRemoteGrants<Host>>;
+        // Using spawnWith() for cast-free context creation
+        this.context = spawnWith()
+            .cap('execute')
+            .topo(host)
+            .resource('ssh-connection')
+            .build();
     }
 
     async exec(command: string, options?: SshExecOptions): Promise<SshExecResult> {
diff --git a/packages/spawn/package.json b/packages/spawn/package.json
new file mode 100644
index 0000000..bb809eb
--- /dev/null
+++ b/packages/spawn/package.json
@@ -0,0 +1,31 @@
+{
+    "name": "@mset/spawn",
+    "version": "0.1.0",
+    "description": "Ergonomic spawn helpers for cast-free context creation",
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
+        "@mset/context": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/spawn/src/builder.ts b/packages/spawn/src/builder.ts
new file mode 100644
index 0000000..b9c9e87
--- /dev/null
+++ b/packages/spawn/src/builder.ts
@@ -0,0 +1,122 @@
+/**
+ * SpawnBuilder - Fluent builder for cast-free context creation
+ * 
+ * This builder accumulates grant types, allowing TypeScript to
+ * infer the exact grant union without requiring type casts.
+ * 
+ * @example
+ * const ctx = spawnWith()
+ *     .cap('execute')
+ *     .topo('prod-server')
+ *     .resource('ssh-connection')
+ *     .build();
+ * // Type: IContext<CapGrant<'execute'> | TopoGrant<'prod-server'> | ResourceGrant<'ssh-connection'>>
+ */
+
+import type { Grant, CapGrant, SecGrant, PlatGrant, TopoGrant, StateGrant, ResourceGrant } from '@mset/grants';
+import { capGrant, secGrant, platGrant, topoGrant, stateGrant, resourceGrant } from '@mset/grants';
+import type { IContext } from '@mset/context';
+import { ContextImpl } from '@mset/context';
+
+/**
+ * Fluent builder for creating contexts with specific grants.
+ * 
+ * Each method adds a grant and returns a new builder type
+ * with the accumulated grants. The final `build()` returns
+ * an IContext with the exact grant union inferred.
+ * 
+ * @template G The union of grants accumulated so far
+ */
+export class SpawnBuilder<G extends Grant = never> {
+    private readonly _grants: Grant[] = [];
+
+    /**
+     * Add a capability grant
+     * @example .cap('execute'), .cap('mock'), .cap('trace')
+     */
+    cap<C extends string>(capability: C): SpawnBuilder<G | CapGrant<C>> {
+        this._grants.push(capGrant(capability));
+        // CAST: Required for fluent builder type accumulation
+        // Safe because we're adding the grant that matches the type parameter
+        return this as unknown as SpawnBuilder<G | CapGrant<C>>;
+    }
+
+    /**
+     * Add a secret grant
+     * @example .sec('SSH_KEY'), .sec('TAILSCALE_AUTH')
+     */
+    sec<S extends string>(secret: S): SpawnBuilder<G | SecGrant<S>> {
+        this._grants.push(secGrant(secret));
+        return this as unknown as SpawnBuilder<G | SecGrant<S>>;
+    }
+
+    /**
+     * Add a platform grant
+     * @example .plat('linux'), .plat('windows'), .plat('linux:debian')
+     */
+    plat<P extends string>(platform: P): SpawnBuilder<G | PlatGrant<P>> {
+        this._grants.push(platGrant(platform));
+        return this as unknown as SpawnBuilder<G | PlatGrant<P>>;
+    }
+
+    /**
+     * Add a topology grant (location in infrastructure)
+     * @example .topo('prod-web-1'), .topo('docker:app')
+     */
+    topo<T extends string>(topology: T): SpawnBuilder<G | TopoGrant<T>> {
+        this._grants.push(topoGrant(topology));
+        return this as unknown as SpawnBuilder<G | TopoGrant<T>>;
+    }
+
+    /**
+     * Add a state grant (captured evidence/data)
+     * @example .state('tailscale:status'), .state('git:clone-path')
+     */
+    state<K extends string>(key: K): SpawnBuilder<G | StateGrant<K>> {
+        this._grants.push(stateGrant(key));
+        return this as unknown as SpawnBuilder<G | StateGrant<K>>;
+    }
+
+    /**
+     * Add a resource grant (held resources requiring cleanup)
+     * @example .resource('ssh-connection'), .resource('db-pool')
+     */
+    resource<R extends string>(res: R): SpawnBuilder<G | ResourceGrant<R>> {
+        this._grants.push(resourceGrant(res));
+        return this as unknown as SpawnBuilder<G | ResourceGrant<R>>;
+    }
+
+    /**
+     * Build the final context with all accumulated grants.
+     * 
+     * @returns IContext with the exact union of all added grants
+     */
+    build(): IContext<G> {
+        // CAST: Required at the boundary between runtime and type system
+        // Safe because we've accumulated exactly the grants that G represents
+        return new ContextImpl(this._grants) as unknown as IContext<G>;
+    }
+
+    /**
+     * Get the grants that have been accumulated (for inspection)
+     */
+    get grants(): readonly Grant[] {
+        return this._grants;
+    }
+}
+
+/**
+ * Create a new spawn builder.
+ * 
+ * This is the primary entry point for cast-free context creation.
+ * 
+ * @example
+ * const ctx = spawnWith()
+ *     .cap('execute')
+ *     .topo(hostname)
+ *     .resource('ssh-connection')
+ *     .build();
+ */
+export function spawnWith(): SpawnBuilder<never> {
+    return new SpawnBuilder();
+}
diff --git a/packages/spawn/src/factory.ts b/packages/spawn/src/factory.ts
new file mode 100644
index 0000000..66bd44d
--- /dev/null
+++ b/packages/spawn/src/factory.ts
@@ -0,0 +1,48 @@
+/**
+ * Factory function for spawning contexts with inferred types
+ * 
+ * Alternative to SpawnBuilder for simple cases.
+ * Uses TypeScript's const type parameter inference.
+ * 
+ * @example
+ * const ctx = spawnContext(
+ *     capGrant('execute'),
+ *     topoGrant('prod-server'),
+ * );
+ */
+
+import type { Grant } from '@mset/grants';
+import type { IContext } from '@mset/context';
+import { ContextImpl } from '@mset/context';
+
+/**
+ * Utility type: extracts the union type from a tuple of grants
+ */
+type UnionOfTuple<T extends readonly Grant[]> = T[number];
+
+/**
+ * Create a context with the specified grants.
+ * 
+ * Uses TypeScript 5.0+ const type parameter inference
+ * to preserve literal types from the arguments.
+ * 
+ * @example
+ * import { capGrant, topoGrant, resourceGrant } from '@mset/grants';
+ * 
+ * const ctx = spawnContext(
+ *     capGrant('execute'),
+ *     topoGrant('prod-web-1'),
+ *     resourceGrant('ssh-connection'),
+ * );
+ * // Type: IContext<CapGrant<'execute'> | TopoGrant<'prod-web-1'> | ResourceGrant<'ssh-connection'>>
+ * 
+ * @param grants The grants to include in the context
+ * @returns A new context with the specified grants
+ */
+export function spawnContext<const T extends readonly Grant[]>(
+    ...grants: T
+): IContext<UnionOfTuple<T>> {
+    // CAST: Required at the boundary between runtime and type system
+    // Safe because the const type parameter preserves literal types
+    return new ContextImpl([...grants]) as unknown as IContext<UnionOfTuple<T>>;
+}
diff --git a/packages/spawn/src/index.ts b/packages/spawn/src/index.ts
new file mode 100644
index 0000000..02156d0
--- /dev/null
+++ b/packages/spawn/src/index.ts
@@ -0,0 +1,30 @@
+/**
+ * @mset/spawn - Ergonomic spawn helpers for cast-free context creation
+ * 
+ * This package provides contributor-friendly APIs for creating contexts
+ * without requiring type casts. All casts are abstracted away in the
+ * builder and factory implementations.
+ * 
+ * @example
+ * // Builder API (recommended - most discoverable)
+ * import { spawnWith } from '@mset/spawn';
+ * 
+ * const ctx = spawnWith()
+ *     .cap('execute')
+ *     .topo('prod-server')
+ *     .resource('ssh-connection')
+ *     .build();
+ * 
+ * @example
+ * // Factory API (simpler - for quick spawns)
+ * import { spawnContext } from '@mset/spawn';
+ * import { capGrant, topoGrant } from '@mset/grants';
+ * 
+ * const ctx = spawnContext(capGrant('execute'), topoGrant('prod'));
+ */
+
+// Builder API
+export { SpawnBuilder, spawnWith } from './builder.js';
+
+// Factory API
+export { spawnContext } from './factory.js';
diff --git a/packages/spawn/tests/spawn.test.ts b/packages/spawn/tests/spawn.test.ts
new file mode 100644
index 0000000..3049e68
--- /dev/null
+++ b/packages/spawn/tests/spawn.test.ts
@@ -0,0 +1,153 @@
+import { describe, it, expect } from 'vitest';
+import { SpawnBuilder, spawnWith, spawnContext } from '../src/index.js';
+import { capGrant, topoGrant, resourceGrant, secGrant, platGrant } from '@mset/grants';
+
+describe('SpawnBuilder', () => {
+    describe('Basic API', () => {
+        it('should create an empty builder', () => {
+            const builder = spawnWith();
+            expect(builder).toBeInstanceOf(SpawnBuilder);
+            expect(builder.grants).toHaveLength(0);
+        });
+
+        it('should accumulate grants', () => {
+            const builder = spawnWith()
+                .cap('execute')
+                .topo('prod-server');
+
+            expect(builder.grants).toHaveLength(2);
+        });
+    });
+
+    describe('Grant methods', () => {
+        it('should add capability grants', () => {
+            const builder = spawnWith().cap('execute');
+            expect(builder.grants).toHaveLength(1);
+        });
+
+        it('should add secret grants', () => {
+            const builder = spawnWith().sec('SSH_KEY');
+            expect(builder.grants).toHaveLength(1);
+        });
+
+        it('should add platform grants', () => {
+            const builder = spawnWith().plat('linux');
+            expect(builder.grants).toHaveLength(1);
+        });
+
+        it('should add topology grants', () => {
+            const builder = spawnWith().topo('prod-web-1');
+            expect(builder.grants).toHaveLength(1);
+        });
+
+        it('should add state grants', () => {
+            const builder = spawnWith().state('tailscale:status');
+            expect(builder.grants).toHaveLength(1);
+        });
+
+        it('should add resource grants', () => {
+            const builder = spawnWith().resource('ssh-connection');
+            expect(builder.grants).toHaveLength(1);
+        });
+    });
+
+    describe('build()', () => {
+        it('should create a context with accumulated grants', () => {
+            const ctx = spawnWith()
+                .cap('execute')
+                .topo('prod-server')
+                .resource('ssh-connection')
+                .build();
+
+            expect(ctx).toBeDefined();
+            expect(ctx.grants).toHaveLength(3);
+        });
+
+        it('should create a context that can use providers', () => {
+            const ctx = spawnWith()
+                .cap('execute')
+                .build();
+
+            // Context should have the grants array accessible
+            expect(ctx.grants.length).toBeGreaterThan(0);
+        });
+    });
+
+    describe('Fluent chaining', () => {
+        it('should support full chain for SSH-like spawn', () => {
+            const hostname = 'prod-web-1';
+
+            const ctx = spawnWith()
+                .cap('execute')
+                .topo(hostname)
+                .resource('ssh-connection')
+                .build();
+
+            expect(ctx.grants).toHaveLength(3);
+        });
+
+        it('should support complex multi-grant chains', () => {
+            const ctx = spawnWith()
+                .cap('execute')
+                .sec('SSH_KEY')
+                .plat('linux')
+                .topo('jumpbox')
+                .state('connected-at')
+                .resource('ssh-connection')
+                .build();
+
+            expect(ctx.grants).toHaveLength(6);
+        });
+    });
+});
+
+describe('spawnContext', () => {
+    it('should create a context from grant arguments', () => {
+        const ctx = spawnContext(
+            capGrant('execute'),
+            topoGrant('prod-server'),
+        );
+
+        expect(ctx).toBeDefined();
+        expect(ctx.grants).toHaveLength(2);
+    });
+
+    it('should handle multiple grants', () => {
+        const ctx = spawnContext(
+            capGrant('execute'),
+            topoGrant('prod-web-1'),
+            resourceGrant('ssh-connection'),
+        );
+
+        expect(ctx.grants).toHaveLength(3);
+    });
+
+    it('should work with a single grant', () => {
+        const ctx = spawnContext(capGrant('trace'));
+        expect(ctx.grants).toHaveLength(1);
+    });
+});
+
+describe('Type inference (compile-time verification)', () => {
+    // These tests verify that types are correctly inferred
+    // They will fail to compile if type inference is broken
+
+    it('should infer builder types correctly', () => {
+        const builder = spawnWith()
```

</details>

---

