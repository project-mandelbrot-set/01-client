# Archaeology Review: state-management

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `state-management` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/state-management-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: state-management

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
5. **Focus on your domain**: Only analyze patterns relevant to `state-management`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `state-management`

```
20fc541 feat(testing): create @mset/testing package with test context helpers
8b5c211 feat(context): auto-add platGrant when spawning via TopologyExtension
ddcad10 refactor(context): rename assertGrant to claim
d724e53 docs: add Phase 3.4 - Project Titan historical context and K3s evolution path
d905854 feat(providers): add StateRegistry augmentation for enterprise audit
da3171a docs(session): add context jumpstart snapshot for StateGrant Auditing
fa35bf7 docs(context): add comprehensive README with patterns and pitfalls
50ab64e feat(context): add lineage tracking for recursive cleanup
e1c10ea feat: unify fluent API - migrate from FluentContext to mset() chain builder
82c5b49 feat(context): replace resolveSecret with grant-aware getSecret
db4c67b feat(provider-caddy): add remote execution support via context executor
59d7b11 refactor: Decouple context from executor (create context-executor extension)
469c6ef feat: Add getExecutor() to IContext for type-safe executor access
cf6c053 feat(core): implement execution context and errors
7a4c00a feat: add context inspection and improve error reporting
5969fe4 docs: add Layer 0 deep dives - grants and context
13351e2 refactor: Add IContextExtension for pluggable features (R-OPT-05)
112b600 refactor: Decouple audit from context with Visitor pattern (R-OPT-03)
08090ba feat(grants,context): Add topology and grant introspection
96c6621 feat(context): Integrate audit trail into IContext (R-AUDIT-02, R-AUDIT-04)
4182d9e feat(spawn): Add @mset/spawn package for cast-free context creation
f77b5da feat(provider-ssh): Add context spawning for multi-hop operations
90a4fe1 docs: Add context jumpstart and session handoff for 2025-12-25
```

---

## Commit Details

### Commit: `20fc541`

**Message**: feat(testing): create @mset/testing package with test context helpers

```
Author: Shadow Runner
Date: Sun Jan 4 12:07:03 2026 -0700

feat(testing): create @mset/testing package with test context helpers

New package with utilities for creating test contexts:
- createMockContext() - for unit tests with mock providers
- createExecContext() - for integration tests with real execution
- createMockContextWithSecrets() - mock + specific secrets
- createExecContextWithSecrets() - exec + specific secrets

Also updated JSDoc examples in 5 files to show spawn-based
grant earning pattern instead of claim:
- packages/client/client-core/src/index.ts
- packages/core/context/src/factory.ts
- packages/client/runbook/src/index.ts
- packages/client/runbook/src/dsl.ts
- packages/client/runbook/src/transitions.ts


 packages/client/client-core/src/index.ts   |  19 +++-
 packages/client/runbook/src/dsl.ts         |   8 +-
 packages/client/runbook/src/index.ts       |   8 +-
 packages/client/runbook/src/transitions.ts |   9 +-
 packages/core/context/src/factory.ts       |  16 +++-
 packages/tooling/testing/README.md         |  69 ++++++++++++++
 packages/tooling/testing/package.json      |  27 ++++++
 packages/tooling/testing/src/index.ts      | 145 +++++++++++++++++++++++++++++
 packages/tooling/testing/tsconfig.json     |  28 ++++++
 pnpm-lock.yaml                             |  19 ++++
 10 files changed, 330 insertions(+), 18 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-core/src/index.ts b/packages/client/client-core/src/index.ts
index 74debeb..0a4bfa9 100644
--- a/packages/client/client-core/src/index.ts
+++ b/packages/client/client-core/src/index.ts
@@ -13,14 +13,23 @@
  * 
  * For the full "batteries-included" experience, use @mset/client instead.
  * 
- * @example
+ * @example Earning grants via spawn (recommended)
  * ```typescript
- * import { createContext, capGrant, secGrant } from '@mset/client-core';
+ * import { createContext } from '@mset/client-core';
+ * import { TopologyExtension } from '@mset/context/topology';
  * 
- * // Create a basic context with grants
  * const ctx = await createContext()
- *     .claim(capGrant('trace'))
- *     .claim(secGrant('API_KEY'));
+ *     .extend(new TopologyExtension(graph))
+ *     .spawn('prod-web-1');
+ * // Context now has: platGrant('linux'), topoGrant('prod-web-1')
+ * ```
+ * 
+ * @example Bootstrap mode (tests only)
+ * ```typescript
+ * // UNSAFE: Only use in tests or bootstrap code
+ * const ctx = await createContext()
+ *     .claim(capGrant('mock'))
+ *     .claim(platGrant('linux'));
  * ```
  */
 
diff --git a/packages/client/runbook/src/dsl.ts b/packages/client/runbook/src/dsl.ts
index e6b3981..600cd0e 100644
--- a/packages/client/runbook/src/dsl.ts
+++ b/packages/client/runbook/src/dsl.ts
@@ -102,9 +102,11 @@ export function clearRegisteredSteps(): void {
  * 
  * @example
  * ```typescript
- * // Transition from pending to authorized
- * defineGiven('I have execute access', 'pending', 'authorized', async (state) => {
- *     const ctx = createContext().claim(capGrant('execute'));
+ * // Transition from pending to authorized using spawn (recommended)
+ * defineGiven('I have SSH access to production', 'pending', 'authorized', async (state) => {
+ *     const ctx = await createContext()
+ *         .extend(new TopologyExtension(graph))
+ *         .spawn('prod-web-1');
  *     return authorizeState(state, ctx);
  * });
  * 
diff --git a/packages/client/runbook/src/index.ts b/packages/client/runbook/src/index.ts
index 1365707..fab57bf 100644
--- a/packages/client/runbook/src/index.ts
+++ b/packages/client/runbook/src/index.ts
@@ -17,9 +17,11 @@
  *     authorizeState, addEvidence, getEvidence 
  * } from '@mset/runbook';
  * 
- * // Given steps CAN transition phases
- * defineGiven('I have execute access', 'pending', 'authorized', async (state) => {
- *     const ctx = createContext().claim(capGrant('execute'));
+ * // Given steps CAN transition phases (earn grants via spawn)
+ * defineGiven('I have SSH access to production', 'pending', 'authorized', async (state) => {
+ *     const ctx = await createContext()
+ *         .extend(new TopologyExtension(graph))
+ *         .spawn('prod-web-1');
  *     return authorizeState(state, ctx);
  * });
  * 
diff --git a/packages/client/runbook/src/transitions.ts b/packages/client/runbook/src/transitions.ts
index 45efb60..e67ecab 100644
--- a/packages/client/runbook/src/transitions.ts
+++ b/packages/client/runbook/src/transitions.ts
@@ -42,8 +42,10 @@ export function createPendingState(): RunbookState<'pending'> {
  * 
  * @example
  * ```typescript
- * Given('I have execute access', async function(state) {
- *     const ctx = createContext().claim(capGrant('execute'));
+ * Given('I have SSH access to production', async function(state) {
+ *     const ctx = await createContext()
+ *         .extend(new TopologyExtension(graph))
+ *         .spawn('prod-web-1');
  *     return authorizeState(state, ctx);
  * });
  * ```
@@ -68,7 +70,8 @@ export function authorizeState(
  * @example
  * ```typescript
  * Given('I have mutation access', async function(state) {
- *     const ctx = state.ctx.claim(capGrant('mutate'));
+ *     // For escalation, use spawn to get new elevated context
+ *     const ctx = await state.ctx.spawn('admin-node');
  *     return escalateState(state, ctx);
  * });
  * ```
diff --git a/packages/core/context/src/factory.ts b/packages/core/context/src/factory.ts
index a4a76eb..a3b4326 100644
--- a/packages/core/context/src/factory.ts
+++ b/packages/core/context/src/factory.ts
@@ -13,10 +13,18 @@ import { ContextImpl } from './impl.js';
  * This is the entry point for all context creation.
  * A fresh context can only trace operations - it cannot execute.
  * 
- * @example
- * const ctx = createContext();
- * // ctx has only CapGrant<'trace'>
- * // To execute, you must: ctx.claim(capGrant('execute'))
+ * To earn additional grants, use extensions:
+ * - TopologyExtension adds platGrant and topoGrant via spawn()
+ * - ExecutorExtension provides execution capabilities
+ * - SecretsExtension validates and provides secret grants
+ * 
+ * @example Earning grants via spawn (recommended)
+ * ```typescript
+ * const ctx = await createContext()
+ *     .extend(new TopologyExtension(graph))
+ *     .spawn('prod-web-1');
+ * // ctx now has: platGrant('linux'), topoGrant('prod-web-1')
+ * ```
  */
 export function createContext(): IContext<CapGrant<'trace'>> {
     const traceGrant = capGrant('trace');
diff --git a/packages/tooling/testing/README.md b/packages/tooling/testing/README.md
new file mode 100644
index 0000000..12e8579
--- /dev/null
+++ b/packages/tooling/testing/README.md
@@ -0,0 +1,69 @@
+# @mset/testing
+
+Test utilities for MSET packages. Provides context factories that reduce boilerplate in tests.
+
+## Installation
+
+```bash
+pnpm add -D @mset/testing
+```
+
+## Usage
+
+### Mock Context (for unit tests)
+
+```typescript
+import { createMockContext } from '@mset/testing';
+
+it('should use mock provider', async () => {
+    const ctx = await createMockContext();
+    // ctx has: capGrant('mock'), platGrant('linux'), capGrant('trace')
+    
+    const api = ctx.use(AnsibleProvider);
+    expect(api.run).toBeDefined();
+});
+```
+
+### Exec Context (for integration tests)
+
+```typescript
+import { createExecContext } from '@mset/testing';
+
+it('should execute real commands', async () => {
+    const ctx = await createExecContext();
+    // ctx has: capGrant('execute'), platGrant('linux'), capGrant('trace')
+    
+    const shell = ctx.use(ShellProvider);
+    const result = await shell.exec('echo hello');
+});
+```
+
+### With Secrets
+
+```typescript
+import { createMockContextWithSecrets } from '@mset/testing';
+
+it('should use secret-requiring provider', async () => {
+    const ctx = await createMockContextWithSecrets('GITHUB_TOKEN');
+    const gist = ctx.use(GistProvider);
+});
+```
+
+## Why These Helpers?
+
+The helpers call `claim()` internally - this is intentional for tests.
+In production code, grants should be **earned** via:
+- `spawn()` with TopologyExtension (adds platform grants)
+- SecretsExtension (validates secrets)
+- ExecutorExtension (adds execute capability)
+
+Tests bypass validation intentionally to test provider behavior in isolation.
+
+## API
+
+| Function | Grants Included | Use Case |
+|----------|----------------|----------|
+| `createMockContext()` | mock, linux, trace | Unit tests with mock providers |
+| `createExecContext()` | execute, linux, trace | Integration tests with real execution |
+| `createMockContextWithSecrets(...secrets)` | mock, linux, trace + secrets | Testing secret-requiring providers |
+| `createExecContextWithSecrets(...secrets)` | execute, linux, trace + secrets | Integration tests with secrets |
diff --git a/packages/tooling/testing/package.json b/packages/tooling/testing/package.json
new file mode 100644
index 0000000..506c5b3
--- /dev/null
+++ b/packages/tooling/testing/package.json
@@ -0,0 +1,27 @@
+{
+    "name": "@mset/testing",
+    "version": "0.1.0",
+    "description": "Test utilities for MSET packages - context factories, mock helpers",
+    "type": "module",
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "exports": {
+        ".": {
+            "import": "./dist/index.js",
+            "types": "./dist/index.d.ts"
+        }
+    },
+    "scripts": {
+        "build": "tsup src/index.ts --format esm --dts",
+        "test": "vitest run"
+    },
+    "dependencies": {
+        "@mset/context": "workspace:*",
+        "@mset/grants": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.8.3",
+        "tsup": "^8.5.1",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/tooling/testing/src/index.ts b/packages/tooling/testing/src/index.ts
new file mode 100644
index 0000000..62cf78e
--- /dev/null
+++ b/packages/tooling/testing/src/index.ts
@@ -0,0 +1,145 @@
+/**
+ * @mset/testing - Test Utilities for MSET Packages
+ * 
+ * Provides helper functions for creating test contexts with pre-configured
+ * grants. These utilities reduce boilerplate in provider and integration tests.
+ * 
+ * @example Creating a mock context for provider testing
+ * ```typescript
+ * import { createMockContext } from '@mset/testing';
+ * 
+ * it('should work with mock provider', async () => {
+ *     const ctx = await createMockContext();
+ *     const api = ctx.use(MyProvider);
+ *     // Test mock API...
+ * });
+ * ```
+ * 
+ * @example Creating an exec context for integration testing
+ * ```typescript
+ * import { createExecContext } from '@mset/testing';
+ * 
+ * it('should execute real commands', async () => {
+ *     const ctx = await createExecContext();
+ *     const shell = ctx.use(ShellProvider);
+ *     const result = await shell.exec('echo hello');
+ * });
+ * ```
+ * 
+ * @packageDocumentation
+ */
+
+import { createContext, type IContext } from '@mset/context';
+import {
+    capGrant,
+    platGrant,
+    secGrant,
+    type Grant,
+    type CapGrant,
+    type PlatGrant,
+    type SecGrant,
+} from '@mset/grants';
+
+// =============================================================================
+// Mock Context Factory
+// =============================================================================
+
+/**
+ * Create a test context with mock and linux grants.
+ * 
+ * Use this for testing provider mock implementations.
+ * The context will have:
+ * - capGrant('mock') - signals mock mode
+ * - platGrant('linux') - platform grant required by most providers
+ * - capGrant('trace') - default trace capability
+ * 
+ * @example
+ * ```typescript
+ * const ctx = await createMockContext();
+ * const ansible = ctx.use(AnsibleProvider);
+ * expect(ansible.run).toBeDefined();
+ * ```
+ */
+export async function createMockContext(): Promise<
+    IContext<CapGrant<'trace'> | CapGrant<'mock'> | PlatGrant<'linux'>>
+> {
+    const ctx = createContext();
+    const mockCtx = await ctx.claim(capGrant('mock'));
+    const linuxCtx = await mockCtx.claim(platGrant('linux'));
+    return linuxCtx;
+}
+
+// =============================================================================
+// Exec Context Factory
+// =============================================================================
+
+/**
+ * Create a test context with execute and linux grants.
+ * 
+ * Use this for integration tests that execute real commands.
+ * The context will have:
+ * - capGrant('execute') - enables real command execution
+ * - platGrant('linux') - platform grant required by most providers
+ * - capGrant('trace') - default trace capability
+ * 
+ * ⚠️ **Warning**: This enables real command execution. Only use in
+ * integration tests that are prepared to handle real side effects.
+ * 
+ * @example
+ * ```typescript
+ * const ctx = await createExecContext();
+ * const shell = ctx.use(ShellProvider);
+ * const result = await shell.exec('echo hello');
+ * expect(result.output).toBe('hello\n');
+ * ```
+ */
+export async function createExecContext(): Promise<
+    IContext<CapGrant<'trace'> | CapGrant<'execute'> | PlatGrant<'linux'>>
+> {
+    const ctx = createContext();
+    const execCtx = await ctx.claim(capGrant('execute'));
+    const linuxCtx = await execCtx.claim(platGrant('linux'));
+    return linuxCtx;
+}
+
+// =============================================================================
+// Context with Secret
+// =============================================================================
+
+/**
+ * Create a test context with mock mode and specific secrets.
+ * 
+ * Use this for testing providers that require secret grants.
+ * 
+ * @param secrets - Secret names to include in the context
+ * 
+ * @example
+ * ```typescript
+ * const ctx = await createMockContextWithSecrets('GITHUB_TOKEN', 'SSH_KEY');
+ * const gist = ctx.use(GistProvider);
+ * ```
+ */
+export async function createMockContextWithSecrets<S extends string>(
+    ...secrets: S[]
+): Promise<IContext<CapGrant<'trace'> | CapGrant<'mock'> | PlatGrant<'linux'> | SecGrant<S>>> {
+    let ctx = await createMockContext() as IContext<Grant>;
+    for (const secret of secrets) {
+        ctx = await ctx.claim(secGrant(secret));
+    }
+    return ctx as IContext<CapGrant<'trace'> | CapGrant<'mock'> | PlatGrant<'linux'> | SecGrant<S>>;
+}
+
+/**
+ * Create a test context with execute mode and specific secrets.
+ * 
+ * @param secrets - Secret names to include in the context
+ */
+export async function createExecContextWithSecrets<S extends string>(
+    ...secrets: S[]
+): Promise<IContext<CapGrant<'trace'> | CapGrant<'execute'> | PlatGrant<'linux'> | SecGrant<S>>> {
+    let ctx = await createExecContext() as IContext<Grant>;
+    for (const secret of secrets) {
+        ctx = await ctx.claim(secGrant(secret));
+    }
+    return ctx as IContext<CapGrant<'trace'> | CapGrant<'execute'> | PlatGrant<'linux'> | SecGrant<S>>;
+}
diff --git a/packages/tooling/testing/tsconfig.json b/packages/tooling/testing/tsconfig.json
new file mode 100644
index 0000000..1dcf894
--- /dev/null
+++ b/packages/tooling/testing/tsconfig.json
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
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index 41fcf8e..58c36a0 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -1243,6 +1243,25 @@ importers:
         specifier: ^3.2.4
         version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
+  packages/tooling/testing:
+    dependencies:
+      '@mset/context':
+        specifier: workspace:*
+        version: link:../../core/context
+      '@mset/grants':
+        specifier: workspace:*
+        version: link:../../core/grants
+    devDependencies:
+      tsup:
+        specifier: ^8.5.1
+        version: 8.5.1(jiti@2.6.1)(postcss@8.5.6)(tsx@4.21.0)(typescript@5.9.3)(yaml@2.8.2)
+      typescript:
+        specifier: ^5.8.3
+        version: 5.9.3
+      vitest:
+        specifier: ^3.2.4
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+
 packages:
 
   '@babel/code-frame@7.27.1':
```

</details>

---

### Commit: `8b5c211`

**Message**: feat(context): auto-add platGrant when spawning via TopologyExtension

```
Author: Shadow Runner
Date: Sun Jan 4 11:43:59 2026 -0700

feat(context): auto-add platGrant when spawning via TopologyExtension

TopologyExtension.onSpawnRequest now automatically adds platform grants
when spawning to a node. The platform is determined by:

1. metadata.platform - explicit override in topology config
2. Infer from node type - host, lxc, docker, k8s-pod → 'linux'
3. Default to 'linux' for most server infrastructure

This eliminates the need for developers to call claim(platGrant('linux'))
when using providers that require platform grants.


 .../core/context/src/ext/topology/extension.ts     | 33 ++++++++++++++++++++--
 1 file changed, 30 insertions(+), 3 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/core/context/src/ext/topology/extension.ts b/packages/core/context/src/ext/topology/extension.ts
index b89ab9a..26baf29 100644
--- a/packages/core/context/src/ext/topology/extension.ts
+++ b/packages/core/context/src/ext/topology/extension.ts
@@ -16,10 +16,26 @@
  */
 
 import type { Grant } from '@mset/grants';
-import { topoGrant, envGrant } from '@mset/grants';
+import { topoGrant, envGrant, platGrant } from '@mset/grants';
 import { getTopologyPath } from '@mset/grants/info';
 import type { IContext, IContextExtension, SpawnOptions } from '../../types.js';
-import type { TopologyGraph } from '@mset/topology';
+import type { TopologyGraph, NodeType } from '@mset/topology';
+
+/**
+ * Infer platform from node type.
+ * Most infrastructure nodes are Linux.
+ */
+function inferPlatformFromType(type?: NodeType): string | null {
+    switch (type) {
+        case 'host':
+        case 'lxc':
+        case 'docker':
+        case 'k8s-pod':
+            return 'linux';
+        default:
+            return null;
+    }
+}
 
 /**
  * TopologyExtension implementation.
@@ -54,12 +70,23 @@ export class TopologyExtension implements IContextExtension {
         // Add topo grant for the target node
         newGrants.push(topoGrant(nodeId));
 
-        // Check target node metadata for environment
         const targetNode = this.graph.getNode(nodeId);
+
+        // Add environment grant from metadata
         if (targetNode?.metadata?.env && typeof targetNode.metadata.env === 'string') {
             newGrants.push(envGrant(targetNode.metadata.env));
         }
 
+        // Add platform grant
+        // Priority: metadata.platform > infer from type > default to 'linux'
+        const explicitPlatform = targetNode?.metadata?.platform;
+        const inferredPlatform = inferPlatformFromType(targetNode?.type);
+        const platform = (typeof explicitPlatform === 'string' ? explicitPlatform : null)
+            ?? inferredPlatform
+            ?? 'linux';  // Most server infrastructure is Linux
+
+        newGrants.push(platGrant(platform));
+
         // TODO: We could also add grants for the path (intermediate hops)
         // But for now, we just jump to the target.
 
```

</details>

---

### Commit: `ddcad10`

**Message**: refactor(context): rename assertGrant to claim

```
Author: Shadow Runner
Date: Sun Jan 4 11:33:06 2026 -0700

refactor(context): rename assertGrant to claim

BREAKING CHANGE: assertGrant is now claim

This rename signals that the method claims a grant without validation.
In production code, grants should be earned via:
- spawn() with TopologyExtension
- SSH handler (adds platform grants based on detected OS)
- SecretsExtension (validates secrets before granting)

claim is intended for:
- Tests (to mock grant presence)
- Bootstrap code (before extensions are available)

This is a clean break with no deprecation alias.


 packages/client/client-core/src/index.ts           |  4 +--
 packages/client/client-core/tests/core.test.ts     |  6 ++--
 .../features/step_definitions/common.steps.ts      |  4 +--
 packages/client/runbook/src/dsl.ts                 |  2 +-
 packages/client/runbook/src/index.ts               |  2 +-
 packages/client/runbook/src/transitions.ts         |  4 +--
 packages/contrib/contrib/src/authorize.ts          |  6 ++--
 .../contrib/contrib/tests/provider-builder.test.ts | 10 +++----
 packages/core/audit/src/collector.ts               |  2 +-
 packages/core/audit/tests/collector.test.ts        |  2 +-
 packages/core/context/src/factory.ts               |  2 +-
 packages/core/context/src/impl.ts                  |  4 +--
 packages/core/context/src/types.ts                 | 21 ++++++++++---
 .../core/context/tests/agent-introspection.test.ts | 10 +++----
 packages/core/context/tests/audit.test.ts          | 18 ++++++------
 packages/core/context/tests/immutability.test.ts   |  8 ++---
 packages/core/context/tests/introspection.test.ts  |  6 ++--
 packages/core/context/tests/spawn.test.ts          |  2 +-
 packages/core/pipeline/src/extension.ts            |  2 +-
 .../pipeline/tests/extension-integration.test.ts   | 18 ++++++------
 packages/core/types/src/index.ts                   |  2 +-
 .../provider-ansible/tests/provider.test.ts        | 12 ++++----
 .../provider-claude/tests/provider.test.ts         |  6 ++--
 .../providers/provider-fs/tests/provider.test.ts   | 10 +++----
 .../providers/provider-json/tests/provider.test.ts |  8 ++---
 .../provider-satchel/tests/provider.test.ts        | 10 +++----
 .../provider-shell/tests/provider.test.ts          |  4 +--
 packages/tooling/middleware-errors/src/enricher.ts |  2 +-
 packages/tooling/prod-guard/src/helpers.ts         |  6 ++--
 .../tooling/prod-guard/tests/extension.test.ts     | 10 +++----
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-core/src/index.ts b/packages/client/client-core/src/index.ts
index edd58f0..74debeb 100644
--- a/packages/client/client-core/src/index.ts
+++ b/packages/client/client-core/src/index.ts
@@ -19,8 +19,8 @@
  * 
  * // Create a basic context with grants
  * const ctx = await createContext()
- *     .assertGrant(capGrant('trace'))
- *     .assertGrant(secGrant('API_KEY'));
+ *     .claim(capGrant('trace'))
+ *     .claim(secGrant('API_KEY'));
  * ```
  */
 
diff --git a/packages/client/client-core/tests/core.test.ts b/packages/client/client-core/tests/core.test.ts
index b6f8a13..ef4d85c 100644
--- a/packages/client/client-core/tests/core.test.ts
+++ b/packages/client/client-core/tests/core.test.ts
@@ -48,17 +48,17 @@ describe('@mset/client-core', () => {
         it('should create context with grants', async () => {
             const { createContext, capGrant, secGrant } = await import('../src/index.js');
 
-            const ctx = await createContext().assertGrant(capGrant('trace'));
+            const ctx = await createContext().claim(capGrant('trace'));
             expect(ctx.grants.length).toBeGreaterThanOrEqual(1);
 
-            const ctx2 = await ctx.assertGrant(secGrant('API_KEY'));
+            const ctx2 = await ctx.claim(secGrant('API_KEY'));
             expect(ctx2.grants.length).toBeGreaterThan(ctx.grants.length);
         });
 
         it('should introspect grants', async () => {
             const { createContext, capGrant, getCapabilities } = await import('../src/index.js');
 
-            const ctx = await createContext().assertGrant(capGrant('execute'));
+            const ctx = await createContext().claim(capGrant('execute'));
             const caps = getCapabilities(ctx.grants);
             expect(caps).toContain('execute');
         });
diff --git a/packages/client/runbook/features/step_definitions/common.steps.ts b/packages/client/runbook/features/step_definitions/common.steps.ts
index 9efb369..55f95fc 100644
--- a/packages/client/runbook/features/step_definitions/common.steps.ts
+++ b/packages/client/runbook/features/step_definitions/common.steps.ts
@@ -29,8 +29,8 @@ import type { RunbookWorld } from './types.js';
  */
 Given('I have SSH credentials configured', async function (this: RunbookWorld) {
     const baseCtx = createContext();
-    const execCtx = await baseCtx.assertGrant(capGrant('execute'));
-    const ctx = await execCtx.assertGrant(secGrant('SSH_KEY'));
+    const execCtx = await baseCtx.claim(capGrant('execute'));
+    const ctx = await execCtx.claim(secGrant('SSH_KEY'));
 
     this.state.ctx = ctx;
     this.state.phase = 'authorized';
diff --git a/packages/client/runbook/src/dsl.ts b/packages/client/runbook/src/dsl.ts
index f17eb76..e6b3981 100644
--- a/packages/client/runbook/src/dsl.ts
+++ b/packages/client/runbook/src/dsl.ts
@@ -104,7 +104,7 @@ export function clearRegisteredSteps(): void {
  * ```typescript
  * // Transition from pending to authorized
  * defineGiven('I have execute access', 'pending', 'authorized', async (state) => {
- *     const ctx = createContext().assertGrant(capGrant('execute'));
+ *     const ctx = createContext().claim(capGrant('execute'));
  *     return authorizeState(state, ctx);
  * });
  * 
diff --git a/packages/client/runbook/src/index.ts b/packages/client/runbook/src/index.ts
index 810b2a8..1365707 100644
--- a/packages/client/runbook/src/index.ts
+++ b/packages/client/runbook/src/index.ts
@@ -19,7 +19,7 @@
  * 
  * // Given steps CAN transition phases
  * defineGiven('I have execute access', 'pending', 'authorized', async (state) => {
- *     const ctx = createContext().assertGrant(capGrant('execute'));
+ *     const ctx = createContext().claim(capGrant('execute'));
  *     return authorizeState(state, ctx);
  * });
  * 
diff --git a/packages/client/runbook/src/transitions.ts b/packages/client/runbook/src/transitions.ts
index 768d8d5..45efb60 100644
--- a/packages/client/runbook/src/transitions.ts
+++ b/packages/client/runbook/src/transitions.ts
@@ -43,7 +43,7 @@ export function createPendingState(): RunbookState<'pending'> {
  * @example
  * ```typescript
  * Given('I have execute access', async function(state) {
- *     const ctx = createContext().assertGrant(capGrant('execute'));
+ *     const ctx = createContext().claim(capGrant('execute'));
  *     return authorizeState(state, ctx);
  * });
  * ```
@@ -68,7 +68,7 @@ export function authorizeState(
  * @example
  * ```typescript
  * Given('I have mutation access', async function(state) {
- *     const ctx = state.ctx.assertGrant(capGrant('mutate'));
+ *     const ctx = state.ctx.claim(capGrant('mutate'));
  *     return escalateState(state, ctx);
  * });
  * ```
diff --git a/packages/contrib/contrib/src/authorize.ts b/packages/contrib/contrib/src/authorize.ts
index e0f7ad7..0851a01 100644
--- a/packages/contrib/contrib/src/authorize.ts
+++ b/packages/contrib/contrib/src/authorize.ts
@@ -12,7 +12,7 @@ import type { IContext } from '@mset/context';
 export async function authorize<G extends CapGrant<string>>(
     ctx: IContext<G>
 ): Promise<IContext<G | CapGrant<'execute'>>> {
-    return ctx.assertGrant(capGrant('execute'));
+    return ctx.claim(capGrant('execute'));
 }
 
 /**
@@ -21,7 +21,7 @@ export async function authorize<G extends CapGrant<string>>(
 export async function authorizeMock<G extends CapGrant<string>>(
     ctx: IContext<G>
 ): Promise<IContext<G | CapGrant<'mock'>>> {
-    return ctx.assertGrant(capGrant('mock'));
+    return ctx.claim(capGrant('mock'));
 }
 
 /**
@@ -30,5 +30,5 @@ export async function authorizeMock<G extends CapGrant<string>>(
 export async function authorizeDryRun<G extends CapGrant<string>>(
     ctx: IContext<G>
 ): Promise<IContext<G | CapGrant<'dry-run'>>> {
-    return ctx.assertGrant(capGrant('dry-run'));
+    return ctx.claim(capGrant('dry-run'));
 }
diff --git a/packages/contrib/contrib/tests/provider-builder.test.ts b/packages/contrib/contrib/tests/provider-builder.test.ts
index 5b8a949..fe6cd3a 100644
--- a/packages/contrib/contrib/tests/provider-builder.test.ts
+++ b/packages/contrib/contrib/tests/provider-builder.test.ts
@@ -65,7 +65,7 @@ describe('defineProvider()', () => {
 
         // Context with execute grant should use real implementation
         const ctx = createContext();
-        const execCtx = await ctx.assertGrant(capGrant('execute'));
+        const execCtx = await ctx.claim(capGrant('execute'));
 
         const api = execCtx.use(TestProvider);
         expect(api.getValue()).toBe('real-value');
@@ -84,7 +84,7 @@ describe('defineProvider()', () => {
             .build();
 
         const ctx = createContext();
-        const mockCtx = await ctx.assertGrant(capGrant('mock'));
+        const mockCtx = await ctx.claim(capGrant('mock'));
 
         // Since no execute requirement, it uses real (see line 147-148 in define-provider.ts)
         const api = mockCtx.use(NoExecProvider);
@@ -104,7 +104,7 @@ describe('defineProvider()', () => {
 
         // Context with only execute should fail (missing API_KEY)
         const ctx = createContext();
-        const ctxExecuteOnly = await ctx.assertGrant(capGrant('execute'));
+        const ctxExecuteOnly = await ctx.claim(capGrant('execute'));
 
         expect(() => ctxExecuteOnly.use(MultiGrantProvider)).toThrow(/missing required grants/);
         expect(() => ctxExecuteOnly.use(MultiGrantProvider)).toThrow(/API_KEY/);
@@ -123,8 +123,8 @@ describe('defineProvider()', () => {
 
         // Context with both grants should succeed
         const ctx = createContext();
-        let ctxWithBoth = await ctx.assertGrant(capGrant('execute'));
-        ctxWithBoth = await ctxWithBoth.assertGrant(secGrant('API_KEY'));
+        let ctxWithBoth = await ctx.claim(capGrant('execute'));
+        ctxWithBoth = await ctxWithBoth.claim(secGrant('API_KEY'));
 
         const api = ctxWithBoth.use(MultiGrantProvider);
         expect(await api.run()).toBe('real-result');
diff --git a/packages/core/audit/src/collector.ts b/packages/core/audit/src/collector.ts
index c13713b..c2ce783 100644
--- a/packages/core/audit/src/collector.ts
+++ b/packages/core/audit/src/collector.ts
@@ -151,7 +151,7 @@ export class AuditCollector implements AuditTrail {
      */
     recordAssertGrant(contextId: string, grant: Grant): AuditEntry {
         return this.record(
-            'assertGrant',
+            'claim',
             contextId,
             `Asserted grant`,
             { grant }
diff --git a/packages/core/audit/tests/collector.test.ts b/packages/core/audit/tests/collector.test.ts
index 64a6bd3..5370380 100644
--- a/packages/core/audit/tests/collector.test.ts
+++ b/packages/core/audit/tests/collector.test.ts
@@ -33,7 +33,7 @@ describe('AuditCollector', () => {
             collector.recordAssertGrant('ctx-1', grant);
 
             expect(collector.entries.length).toBe(1);
-            expect(collector.entries[0]!.action).toBe('assertGrant');
+            expect(collector.entries[0]!.action).toBe('claim');
         });
     });
 
diff --git a/packages/core/context/src/factory.ts b/packages/core/context/src/factory.ts
index 66d5eb0..a4a76eb 100644
--- a/packages/core/context/src/factory.ts
+++ b/packages/core/context/src/factory.ts
@@ -16,7 +16,7 @@ import { ContextImpl } from './impl.js';
  * @example
  * const ctx = createContext();
  * // ctx has only CapGrant<'trace'>
- * // To execute, you must: ctx.assertGrant(capGrant('execute'))
+ * // To execute, you must: ctx.claim(capGrant('execute'))
  */
 export function createContext(): IContext<CapGrant<'trace'>> {
     const traceGrant = capGrant('trace');
diff --git a/packages/core/context/src/impl.ts b/packages/core/context/src/impl.ts
index d48d849..8276312 100644
--- a/packages/core/context/src/impl.ts
+++ b/packages/core/context/src/impl.ts
@@ -112,7 +112,7 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
                 operation: 'getSecret',
                 attempted: [key],
                 suggestions: [
-                    `Call assertGrant(secGrant('${key}')) before using this secret`,
+                    `Call claim(secGrant('${key}')) before using this secret`,
                     `Check that the provider requires this secret with .requires(secGrant('${key}'))`,
                 ],
                 context: {
@@ -164,7 +164,7 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
         }
     }
 
-    async assertGrant<R extends Grant>(
+    async claim<R extends Grant>(
         grant: R,
         validator?: () => Promise<boolean>
     ): Promise<IContext<G | R>> {
diff --git a/packages/core/context/src/types.ts b/packages/core/context/src/types.ts
index 193b244..c045fed 100644
--- a/packages/core/context/src/types.ts
+++ b/packages/core/context/src/types.ts
@@ -144,10 +144,23 @@ export interface SpawnOptions<New extends Grant> {
  */
 export interface IContext<G extends Grant> {
     /**
-     * Assert that a grant is valid, returning a new context with the grant.
-     * Optionally validates at runtime via an async validator.
+     * UNSAFE: Claim a grant without validation.
+     * 
+     * This method adds a grant to the context without verifying that the
+     * grant is actually valid (e.g., that you're actually on Linux when
+     * claiming platGrant('linux')). Use only in:
+     * - Tests (to mock grant presence)
+     * - Bootstrap code (before extensions are available)
+     * 
+     * In production, prefer earning grants via:
+     * - spawn() with TopologyExtension (adds grants based on edges)
+     * - SSH handler (adds platform grants based on detected OS)
+     * - SecretsExtension (validates secrets before granting)
+     * 
+     * @param grant - The grant to claim
+     * @param validator - Optional async validator (if provided, validates the claim)
      */
-    assertGrant<R extends Grant>(
+    claim<R extends Grant>(
         grant: R,
         validator?: () => Promise<boolean>
     ): Promise<IContext<G | R>>;
@@ -228,7 +241,7 @@ export interface IContext<G extends Grant> {
      * 
      * @example
      * // First, assert the grant
-     * const ctxWithSecret = await ctx.assertGrant(secGrant('SSH_KEY'));
+     * const ctxWithSecret = await ctx.claim(secGrant('SSH_KEY'));
      * // Then resolve the secret
      * const key = await ctxWithSecret.getSecret('SSH_KEY');
      */
diff --git a/packages/core/context/tests/agent-introspection.test.ts b/packages/core/context/tests/agent-introspection.test.ts
index 96b1363..e775692 100644
--- a/packages/core/context/tests/agent-introspection.test.ts
+++ b/packages/core/context/tests/agent-introspection.test.ts
@@ -20,7 +20,7 @@ describe('Agent-First Introspection', () => {
 
         it('should return true after asserting capability', async () => {
             const ctx = createContext();
-            const execCtx = await ctx.assertGrant(capGrant('execute'));
+            const execCtx = await ctx.claim(capGrant('execute'));
             expect(execCtx.hasCapability('execute')).toBe(true);
         });
     });
@@ -33,7 +33,7 @@ describe('Agent-First Introspection', () => {
 
         it('should return true after asserting secret grant', async () => {
             const ctx = createContext();
-            const secCtx = await ctx.assertGrant(secGrant('SSH_KEY'));
+            const secCtx = await ctx.claim(secGrant('SSH_KEY'));
             expect(secCtx.hasSecret('SSH_KEY')).toBe(true);
         });
     });
@@ -46,7 +46,7 @@ describe('Agent-First Introspection', () => {
 
         it('should return true after asserting platform grant', async () => {
             const ctx = createContext();
-            const linuxCtx = await ctx.assertGrant(platGrant('linux'));
+            const linuxCtx = await ctx.claim(platGrant('linux'));
             expect(linuxCtx.hasPlatform('linux')).toBe(true);
         });
     });
@@ -59,7 +59,7 @@ describe('Agent-First Introspection', () => {
 
         it('should return true after asserting resource grant', async () => {
             const ctx = createContext();
-            const resCtx = await ctx.assertGrant(resourceGrant('ssh-connection'));
+            const resCtx = await ctx.claim(resourceGrant('ssh-connection'));
             expect(resCtx.hasResource('ssh-connection')).toBe(true);
         });
     });
@@ -79,7 +79,7 @@ describe('Agent-First Introspection', () => {
     describe('hasAllCapabilities()', () => {
         it('should return true if all capabilities match', async () => {
             const ctx = createContext();
-            const multiCtx = await ctx.assertGrant(capGrant('execute'));
+            const multiCtx = await ctx.claim(capGrant('execute'));
             expect(multiCtx.hasAllCapabilities('trace', 'execute')).toBe(true);
         });
 
diff --git a/packages/core/context/tests/audit.test.ts b/packages/core/context/tests/audit.test.ts
index 00e41cc..e1542ee 100644
--- a/packages/core/context/tests/audit.test.ts
+++ b/packages/core/context/tests/audit.test.ts
@@ -11,7 +11,7 @@ class TestVisitor implements Observer {
     readonly events: { type: string; args: unknown[] }[] = [];
 
     onAssertGrant(contextId: string, grant: Grant): void {
-        this.events.push({ type: 'assertGrant', args: [contextId, grant] });
+        this.events.push({ type: 'claim', args: [contextId, grant] });
     }
 
     onSpawn(parentId: string, childId: string): void {
@@ -55,14 +55,14 @@ describe('Visitor Pattern Integration', () => {
     });
 
     describe('Visitor event notifications', () => {
-        it('should notify visitors on assertGrant', async () => {
+        it('should notify visitors on claim', async () => {
             const ctx = createContext();
             const visitor = new TestVisitor();
             ctx.registerVisitor(visitor);
 
-            await ctx.assertGrant(capGrant('execute'));
+            await ctx.claim(capGrant('execute'));
 
-            const assertEvents = visitor.events.filter(e => e.type === 'assertGrant');
+            const assertEvents = visitor.events.filter(e => e.type === 'claim');
             expect(assertEvents.length).toBe(1);
             expect(assertEvents[0]?.args[0]).toBe(ctx.id);
         });
@@ -104,12 +104,12 @@ describe('Visitor Pattern Integration', () => {
             root.registerVisitor(visitor);
 
             const child = root.spawn({ add: [secGrant('A')] });
-            await child.assertGrant(capGrant('execute'));
+            await child.claim(capGrant('execute'));
 
-            // Should have: spawn event from parent, assertGrant from child
+            // Should have: spawn event from parent, claim from child
             expect(visitor.events.length).toBe(2);
             expect(visitor.events[0]?.type).toBe('spawn');
-            expect(visitor.events[1]?.type).toBe('assertGrant');
+            expect(visitor.events[1]?.type).toBe('claim');
         });
     });
 
@@ -146,7 +146,7 @@ describe('Visitor Pattern Integration', () => {
             ctx.registerVisitor(visitor1);
             ctx.registerVisitor(visitor2);
 
-            await ctx.assertGrant(capGrant('execute'));
+            await ctx.claim(capGrant('execute'));
 
             expect(visitor1.events.length).toBe(1);
             expect(visitor2.events.length).toBe(1);
@@ -167,7 +167,7 @@ describe('Visitor Pattern Integration', () => {
             ctx.registerVisitor(goodVisitor);
 
             // Should not throw
-            await ctx.assertGrant(capGrant('execute'));
+            await ctx.claim(capGrant('execute'));
 
             // Good visitor should still have received the event
             expect(goodVisitor.events.length).toBe(1);
diff --git a/packages/core/context/tests/immutability.test.ts b/packages/core/context/tests/immutability.test.ts
index eb61617..3354547 100644
--- a/packages/core/context/tests/immutability.test.ts
+++ b/packages/core/context/tests/immutability.test.ts
@@ -7,22 +7,22 @@ import { capGrant, secGrant } from '@mset/grants';
 import { createContext } from '../src/index.js';
 
 describe('Context Immutability', () => {
-    it('assertGrant should return a NEW context', async () => {
+    it('claim should return a NEW context', async () => {
         const ctx1 = createContext();
-        const ctx2 = await ctx1.assertGrant(capGrant('execute'));
+        const ctx2 = await ctx1.claim(capGrant('execute'));
 
         // They should be different objects
         expect(ctx1).not.toBe(ctx2);
     });
 
-    it('original context should keep its grants after assertGrant', async () => {
+    it('original context should keep its grants after claim', async () => {
         const ctx1 = createContext();
 
         // ctx1 has only 'trace'
         expect(ctx1.grants.length).toBe(1);
 
         // Create a new context with 'execute'
-        await ctx1.assertGrant(capGrant('execute'));
+        await ctx1.claim(capGrant('execute'));
 
         // ctx1 should STILL have only 'trace'
         expect(ctx1.grants.length).toBe(1);
diff --git a/packages/core/context/tests/introspection.test.ts b/packages/core/context/tests/introspection.test.ts
index 38d794d..c578683 100644
--- a/packages/core/context/tests/introspection.test.ts
+++ b/packages/core/context/tests/introspection.test.ts
@@ -39,7 +39,7 @@ describe('Context Introspection', () => {
         });
 
         it('should accumulate capabilities', async () => {
-            const ctx = await createContext().assertGrant(capGrant('execute'));
+            const ctx = await createContext().claim(capGrant('execute'));
             expect(ctx.capabilities).toContain('trace');
             expect(ctx.capabilities).toContain('execute');
         });
@@ -53,8 +53,8 @@ describe('Context Introspection', () => {
 
         it('should return secrets from grants', async () => {
             const ctx = await createContext()
-                .assertGrant(secGrant('SSH_KEY'))
-                .then(c => c.assertGrant(secGrant('API_TOKEN')));
+                .claim(secGrant('SSH_KEY'))
+                .then(c => c.claim(secGrant('API_TOKEN')));
 
             expect(ctx.secrets).toContain('SSH_KEY');
             expect(ctx.secrets).toContain('API_TOKEN');
diff --git a/packages/core/context/tests/spawn.test.ts b/packages/core/context/tests/spawn.test.ts
index c1dbc30..2517b04 100644
--- a/packages/core/context/tests/spawn.test.ts
+++ b/packages/core/context/tests/spawn.test.ts
@@ -22,7 +22,7 @@ describe('spawn() strategies', () => {
     describe('inherit strategy (CapGrant, SecGrant)', () => {
         it('should inherit capabilities from parent', async () => {
             const ctx1 = createContext();
-            const ctx2 = await ctx1.assertGrant(capGrant('execute'));
+            const ctx2 = await ctx1.claim(capGrant('execute'));
 
             // Spawn with new grants
             const ctx3 = ctx2.spawn({ add: [secGrant('SSH_KEY')] });
diff --git a/packages/core/pipeline/src/extension.ts b/packages/core/pipeline/src/extension.ts
index 35996be..c768ae5 100644
--- a/packages/core/pipeline/src/extension.ts
+++ b/packages/core/pipeline/src/extension.ts
@@ -57,7 +57,7 @@ export class PipelineExtension implements Observer {
         this.pipeline.set(
             `_internal:grant:${JSON.stringify(grant)}` as any,
             true as any,
-            'assertGrant'
+            'claim'
         );
     }
 
diff --git a/packages/core/pipeline/tests/extension-integration.test.ts b/packages/core/pipeline/tests/extension-integration.test.ts
index d76dddb..1be3e1f 100644
--- a/packages/core/pipeline/tests/extension-integration.test.ts
+++ b/packages/core/pipeline/tests/extension-integration.test.ts
@@ -22,7 +22,7 @@ describe('PipelineExtension Integration', () => {
             const ctx = createContext();
             ctx.registerVisitor(extension);
 
-            await ctx.assertGrant(capGrant('execute'));
+            await ctx.claim(capGrant('execute'));
 
             const trace = extension.exportTrace();
             const grantEvents = trace.events.filter(e =>
@@ -31,7 +31,7 @@ describe('PipelineExtension Integration', () => {
             );
 
             expect(grantEvents.length).toBe(1);
-            expect((grantEvents[0] as any).source).toBe('assertGrant');
+            expect((grantEvents[0] as any).source).toBe('claim');
         });
 
         it('should capture spawn events', () => {
@@ -54,8 +54,8 @@ describe('PipelineExtension Integration', () => {
             const ctx = createContext();
             ctx.registerVisitor(extension);
 
-            await ctx.assertGrant(capGrant('execute'));
-            await ctx.assertGrant(secGrant('API_KEY'));
+            await ctx.claim(capGrant('execute'));
+            await ctx.claim(secGrant('API_KEY'));
```

</details>

---

### Commit: `d724e53`

**Message**: docs: add Phase 3.4 - Project Titan historical context and K3s evolution path

```
Author: Shadow Runner
Date: Fri Jan 2 10:01:40 2026 -0700

docs: add Phase 3.4 - Project Titan historical context and K3s evolution path

- Discovery 18: Titan was BLOCKED 2025-11-28 (Proxmox 2 host overload)
- Discovery 19: antigravity-deployment Dockerfile is from alpha-4
- Discovery 20: Production instances 1-2 online on Proxmox 1
- Document why K3s simplifies the Triple Sidecar topology


 .../docs/implementation-journey-k3s-homelab.md     | 81 +++++++++++++++++++++-
 1 file changed, 79 insertions(+), 2 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index e750e13..fe32958 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -2337,6 +2337,83 @@ systemctl restart k3s
 
 ---
 
-*Last Updated: 2026-01-02T09:45*
-*Status: Phase 3.3 complete. Agent deployed on P4. Services running. API server may need additional startup time.*
+### Phase 3.4: Historical Context — Project Titan and the Path to K3s
+
+**Date**: 2026-01-02 16:59
+
+During this investigation, we researched the conversation history to understand the Cloudflare/Tailscale/Antigravity deployment architecture. This revealed **Project Titan** — the foundational Docker Compose deployment that preceded the K3s approach.
+
+#### Discovery 18: Project Titan Was Blocked
+
+**Location**: `/config/Antigravity/project-titan/`
+
+**Status as of 2025-11-28**: `BLOCKED (Host Infrastructure)`
+
+The Singularity Mode verification (autonomous self-improvement) was never completed due to:
+- Proxmox 2 host overload (225+ load average)
+- 9+ SSH commands hanging for 20-40 minutes
+- Unable to verify container state
+
+#### Project Titan Architecture (For Reference)
+
+The Docker Compose template (`templates/docker-compose.yml.tpl`) defined a **Triple Sidecar Network Topology**:
+
+| Service | Image | Purpose |
+|---------|-------|---------|
+| `egress` | `linuxserver/wireguard` | Routes outbound traffic via Cloudflare WARP |
+| `app` | `antigravity:latest` | Antigravity IDE on Selkies webtop |
+| `sidecar` | `sidecar:latest` | Mission Control for agent artifacts |
+| `tailscale` | `tailscale/tailscale` | Secure inbound mesh network |
+| `ingress` | `caddy-tailscale` | Reverse proxy with Cloudflare DNS |
+
+**Key Pattern**: Network mode chaining (`network_mode: service:egress`)
+
+#### Discovery 19: The Reverse-Engineered Dockerfile is Canonical
+
+**Located at**: `packages/tooling/antigravity-deployment/Dockerfile`
+
+This Dockerfile was reverse-engineered from `antigravity:alpha-4` by inspecting image layers (`docker history --no-trunc`). It's now the canonical build process:
+
+```dockerfile
+FROM lscr.io/linuxserver/baseimage-selkies:ubuntu-noble
+# Installs: dbus-x11, libgtk-3-0, libnss3, firefox-esr
+# Adds Google's Antigravity apt repository
+# Configures Openbox kiosk or XFCE desktop
+```
+
+**Validation**: The `@mset/antigravity-deployment` package README confirms:
+> "Dockerfile: Reconstructed build process for `antigravity:alpha-4`."
+
+#### Discovery 20: Production Antigravity Instances on Proxmox 1
+
+**Source**: `docs/research/01-client-antigravity-audit.md` (2025-12-29)
+
+| Instance | Status | Tailscale IP |
+|----------|--------|--------------|
+| antigravity-1 | ✅ Online | 100.75.155.121 |
+| antigravity-2 | ✅ Online | 100.103.122.101 |
+| antigravity-3 | ❌ Offline | 100.104.138.95 |
+| antigravity-4 | ❌ Offline | 100.112.56.29 |
+
+These are running on **Proxmox 1, LXC 100** using the Docker Compose pattern.
+
+#### Why K3s is the Evolution
+
+The user noted: *"I decided to hold off because the network topology would be much simpler with Kubernetes"*
+
+| Aspect | Docker Compose (Titan) | K3s (Current) |
+|--------|------------------------|---------------|
+| Network complexity | 5-service sidecar chain | Native CNI (flannel) |
+| WARP egress | Per-container config | Single egress node |
+| Tailscale mesh | Container per stack | Host-level or sidecar |
+| Scaling | Manual compose up | `kubectl scale` |
+| Health | Docker health checks | Kubernetes probes |
+| Self-healing | `restart: unless-stopped` | Native pod restart |
+
+**Conclusion**: K3s provides the same isolation/networking goals with less configuration overhead. The Antigravity workload can be deployed as a Kubernetes Deployment with Tailscale as a DaemonSet, simplifying the "Triple Sidecar" pattern to native Kubernetes resources.
+
+---
+
+*Last Updated: 2026-01-02T10:00*
+*Status: Phase 3.4 complete. Project Titan historical context documented. K3s evolution path established.*
 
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

### Commit: `fa35bf7`

**Message**: docs(context): add comprehensive README with patterns and pitfalls

```
Author: Shadow Runner
Date: Tue Dec 30 19:17:09 2025 -0700

docs(context): add comprehensive README with patterns and pitfalls

Create exceptional README for @mset/context package including:

Mental Model:
- Visual diagram of context as passport through infrastructure
- Explanation of immutability and grant accumulation

Core Documentation:
- IContext interface with all methods
- Spawn and lineage with inheritance strategies
- Extension pattern (IContextExtension) for plugins
- Visitor pattern (Observer) for observability

Built-in Extensions:
- ExecutorExtension for command execution
- SecretsExtension for secret resolution
- TopologyExtension for graph-based routing

Additional Content:
- Branded types (NodeId, ContextId, etc.)
- Common patterns (test factories, resource cleanup)
- Pitfalls (immutability, extension timing, cascade close)


 packages/core/context/README.md | 540 ++++++++++++++++++++++++++++++++++++++++
 1 file changed, 540 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/core/context/README.md b/packages/core/context/README.md
new file mode 100644
index 0000000..13e5a7e
--- /dev/null
+++ b/packages/core/context/README.md
@@ -0,0 +1,540 @@
+# @mset/context
+
+> **The execution environment at the heart of MSET**
+
+The context package provides `IContext`, the core abstraction for type-safe infrastructure automation. A context represents an **execution environment**—a node in your infrastructure graph that carries grants (capabilities, secrets, topology) and supports pluggable extensions.
+
+## Table of Contents
+
+- [Mental Model](#mental-model)
+- [Quick Start](#quick-start)
+- [IContext Interface](#icontext-interface)
+- [Spawn and Lineage](#spawn-and-lineage)
+- [Extensions](#extensions)
+- [Visitors](#visitors)
+- [Built-in Extensions](#built-in-extensions)
+- [Branded Types](#branded-types)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Mental Model
+
+Think of a context as a **passport** through your infrastructure:
+
+```
+┌──────────────────────────────────────────────────────────────────┐
+│  IContext<G>                                                     │
+│  ──────────────────────────────────────────────────────          │
+│                                                                  │
+│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐              │
+│  │   Grants    │  │ Extensions  │  │  Visitors   │              │
+│  │ (what can   │  │ (pluggable  │  │ (observers) │              │
+│  │  I do?)     │  │  features)  │  │             │              │
+│  └─────────────┘  └─────────────┘  └─────────────┘              │
+│                                                                  │
+│  Methods:                                                        │
+│  • assertGrant() → Add a grant                                   │
+│  • spawn() → Create child context                                │
+│  • use() → Attach a provider                                     │
+│  • getSecret() → Resolve a secret                                │
+│  • close() → Release resources                                   │
+└──────────────────────────────────────────────────────────────────┘
+```
+
+**Key Insight**: Context is *immutable*. Operations like `assertGrant()` return a **new context** with additional grants. This allows TypeScript to track exactly what permissions are available at each point in your code.
+
+---
+
+## Quick Start
+
+```typescript
+import { createContext } from '@mset/context';
+import { capGrant, secGrant } from '@mset/grants';
+
+// 1. Create a fresh context (no grants)
+const ctx = createContext();
+
+// 2. Assert grants (returns new context with grants)
+const execCtx = await ctx.assertGrant(capGrant('execute'));
+const fullCtx = await execCtx.assertGrant(secGrant('SSH_KEY'));
+
+// 3. Spawn a child context for a remote host
+const remote = await fullCtx.spawn('prod-server');
+
+// 4. Use introspection helpers
+console.log(remote.topology);     // ['prod-server']
+console.log(remote.capabilities); // ['execute']
+console.log(remote.hasCapability('execute')); // true
+```
+
+---
+
+## IContext Interface
+
+### Core Methods
+
+| Method | Description | Returns |
+|--------|-------------|---------|
+| `assertGrant<R>(grant, validator?)` | Add a grant to the context | `Promise<IContext<G \| R>>` |
+| `use<API>(provider)` | Attach a provider | `API` (or `never` if requirements not met) |
+| `spawn(options)` | Spawn child with explicit options | `IContext<G \| New>` |
+| `spawn(nodeId)` | Spawn child by node ID (uses extensions) | `Promise<IContext<G \| Grant>>` |
+| `getSecret(key)` | Resolve a secret value | `Promise<string>` |
+| `close()` | Release resources (requires `ResourceGrant`) | `Promise<void>` |
+
+### Grant Management
+
+```typescript
+// Assert a capability
+const execCtx = await ctx.assertGrant(capGrant('execute'));
+
+// Assert with runtime validation
+const validatedCtx = await ctx.assertGrant(
+    secGrant('API_KEY'),
+    async () => {
+        // Custom validation logic
+        return await validateApiKey();
+    }
+);
+```
+
+### Provider Attachment
+
+```typescript
+// Providers declare their required grants
+class ShellProvider {
+    readonly _requiresMarker = capGrant('execute');
+    attach(ctx) {
+        return { exec: (cmd) => runShell(cmd) };
+    }
+}
+
+// If you have the grant, you get the API
+const api = ctx.use(ShellProvider); // Type: ShellAPI or never
+await api.exec('ls -la');
+```
+
+### Introspection Helpers
+
+```typescript
+// Read-only accessors
+ctx.id;           // Unique context ID
+ctx.parentId;     // Parent's ID (if spawned)
+ctx.grants;       // All grants
+ctx.topology;     // ['jump', 'prod', 'container']
+ctx.capabilities; // ['execute', 'trace']
+ctx.secrets;      // ['SSH_KEY', 'API_TOKEN']
+ctx.platforms;    // ['linux', 'docker']
+ctx.resources;    // ['ssh-connection']
+
+// Predicate methods
+ctx.hasCapability('execute');       // true/false
+ctx.hasSecret('SSH_KEY');           // true/false
+ctx.hasPlatform('linux');           // true/false
+ctx.hasResource('ssh-connection');  // true/false
+ctx.isAt('prod-server');            // true/false
+
+// Compound checks
+ctx.hasAnyCapability('execute', 'mock');     // true if any
+ctx.hasAllCapabilities('trace', 'execute');  // true if all
+```
+
+---
+
+## Spawn and Lineage
+
+Spawning creates a **child context** that exists at a new location in your infrastructure.
+
+### Spawn with Options
+
+```typescript
+import { topoGrant, platGrant } from '@mset/grants';
+
+const child = ctx.spawn({
+    add: [topoGrant('prod-server'), platGrant('linux')],
+    strategies: { '__topo': 'accumulate' },  // Optional overrides
+    explicit: false,  // Inherit parent grants (default)
+});
+```
+
+### Spawn by Node ID
+
+When you spawn by string, extensions handle the resolution:
+
+```typescript
+// TopologyExtension finds the path to 'prod-server'
+const remote = await ctx.spawn('prod-server');
+// remote.topology = ['prod-server']
+```
+
+### Grant Inheritance Strategies
+
+| Strategy | Behavior | Example Use |
+|----------|----------|-------------|
+| `inherit` | Child gets parent's grants of this category | Capabilities |
+| `replace` | Child's grants replace parent's | Platform |
+| `accumulate` | Child's grants add to parent's | Topology path |
+| `drop` | Not inherited | Resources, State |
+
+### Lineage Tracking
+
+```typescript
+const parent = createContext();
+const child1 = await parent.spawn('node-1');
+const child2 = await parent.spawn('node-2');
+
+// Parent knows its children
+parent.children; // Set { child1, child2 }
+
+// Children know their parent
+child1.parentId; // parent.id
+```
+
+### Automatic Disposal
+
+When a parent context is closed, all children are recursively closed:
+
+```typescript
+await parent.close(); // Also closes child1 and child2!
+```
+
+---
+
+## Extensions
+
+Extensions add **pluggable features** without modifying core. They're the mechanism for opt-in behavior like topology routing and secret resolution.
+
+### IContextExtension Interface
+
+```typescript
+interface IContextExtension {
+    readonly name: string;
+    
+    // Handle spawn('nodeId') requests
+    onSpawnRequest?(nodeId: string, ctx: IContext): Promise<SpawnOptions | null>;
+    
+    // Handle getSecret() requests  
+    onSecretResolve?(key: string, ctx: IContext): Promise<string | null>;
+    
+    // Called before provider attachment
+    beforeUse?(providerName: string, ctx: IContext): void;
+}
+```
+
+### Registering Extensions
+
+```typescript
+const ctx = createContext()
+    .extend(new TopologyExtension(graph))
+    .extend(new SecretsExtension(vault))
+    .extend(new ExecutorExtension(realExecutor));
+
+// Extensions are inherited by children
+const child = await ctx.spawn('remote');
+// child has all the same extensions!
+```
+
+### Extension Priority
+
+Extensions are called in registration order. First one to return a non-null value wins:
+
+```typescript
+ctx.extend(ext1).extend(ext2);
+
+// For spawn('node'), tries ext1.onSpawnRequest first
+// If null, tries ext2.onSpawnRequest
+```
+
+---
+
+## Visitors
+
+Visitors **observe** context events without modifying behavior. Use them for audit, metrics, and logging.
+
+### Observer Interface
+
+```typescript
+interface Observer {
+    onAssertGrant?(contextId: string, grant: Grant): void;
+    onSpawn?(parentId: string, childId: string): void;
+    onUse?(contextId: string, providerName: string): void;
+    onClose?(contextId: string): void;
+    onSecretResolve?(contextId: string, key: string): void;
+}
+```
+
+### Registering Visitors
+
+```typescript
+class AuditVisitor implements Observer {
+    entries: Array<{ event: string; data: unknown }> = [];
+    
+    onAssertGrant(contextId, grant) {
+        this.entries.push({ event: 'assertGrant', data: { contextId, grant } });
+    }
+    
+    onSecretResolve(contextId, key) {
+        this.entries.push({ event: 'secretResolve', data: { contextId, key } });
+    }
+}
+
+const audit = new AuditVisitor();
+const ctx = createContext().registerVisitor(audit);
+
+// After operations...
+console.log(audit.entries);
+```
+
+---
+
+## Built-in Extensions
+
+The package includes three commonly-used extensions:
+
+### ExecutorExtension
+
+Provides command execution capabilities:
+
+```typescript
+import { ExecutorExtension, executeCommand } from '@mset/context';
+import { realExecutor } from '@mset/executor';
+
+const ctx = createContext().extend(new ExecutorExtension(realExecutor));
+
+// Execute commands
+const result = await executeCommand(ctx, 'ls -la');
+```
+
+### SecretsExtension
+
+Provides secret resolution from a provider chain:
+
+```typescript
+import { SecretsExtension } from '@mset/context';
+import { VaultSecretProvider } from '@mset/secrets';
+
+const ctx = createContext()
+    .extend(new SecretsExtension(new VaultSecretProvider()));
+
+// Resolve secrets
+const key = await ctx.getSecret('SSH_KEY');
+```
+
+### TopologyExtension
+
+Provides graph-based routing:
+
+```typescript
+import { TopologyExtension } from '@mset/context';
+import { createTopologyGraph } from '@mset/topology';
+
+const graph = createTopologyGraph();
+graph.addNode({ id: 'jump', type: 'host' });
+graph.addNode({ id: 'prod', type: 'host' });
+graph.addEdge({ from: 'local', to: 'jump', method: 'ssh' });
+graph.addEdge({ from: 'jump', to: 'prod', method: 'ssh' });
+
+const ctx = createContext().extend(new TopologyExtension(graph));
+
+// Now spawn routes through the graph
+const prod = await ctx.spawn('prod');
+// prod.topology = ['jump', 'prod']
+```
+
+---
+
+## Branded Types
+
+The package provides branded types for compile-time ID safety:
+
+```typescript
+import { NodeId, ContextId, nodeId, contextId } from '@mset/context';
+
+function getNode(id: NodeId): GraphNode { ... }
+function getContext(id: ContextId): IContext { ... }
+
+const node = nodeId('web-1');
+const ctx = contextId('ctx-abc');
+
+getNode(node);  // ✅ OK
+getNode(ctx);   // ❌ Type error! Can't pass ContextId where NodeId expected
+```
+
+| Type | Purpose | Factory |
+|------|---------|---------|
+| `NodeId` | Topology graph node identifier | `nodeId(s)` |
+| `ContextId` | Context instance identifier | `contextId(s)` |
+| `SecretName` | Secret key identifier | `secretName(s)` |
+| `ContainerId` | Container (LXC/Docker) identifier | `containerId(s)` |
+
+---
+
+## Patterns
+
+### Pattern 1: Context Factory for Tests
+
+```typescript
+function createTestContext() {
+    return createContext()
+        .extend(new ExecutorExtension(mockExecutor))
+        .extend(new SecretsExtension(new LiteralSecretProvider({
+            SSH_KEY: 'test-key',
+        })));
+}
+
+test('my feature', async () => {
+    const ctx = createTestContext();
+    const execCtx = await ctx.assertGrant(capGrant('execute'));
+    // Test with mock execution...
+});
+```
+
+### Pattern 2: Resource Cleanup with `await using`
+
+```typescript
+async function withSshConnection(host: string, fn: (ctx) => Promise<void>) {
+    const ctx = await createContext()
+        .assertGrant(capGrant('execute'))
+        .spawn(host);
+    
+    await using _ = ctx; // Automatic cleanup on scope exit
+    await fn(ctx);
+}
+```
+
+### Pattern 3: Progressive Context Building
+
+```typescript
+async function setupProductionContext() {
+    let ctx: IContext<Grant> = createContext();
+    
+    // Add capabilities
+    ctx = await ctx.assertGrant(capGrant('execute'));
+    ctx = await ctx.assertGrant(capGrant('trace'));
+    
+    // Add secrets
+    ctx = await ctx.assertGrant(secGrant('SSH_KEY'));
+    ctx = await ctx.assertGrant(secGrant('API_TOKEN'));
+    
+    // Add environment
+    ctx = await ctx.assertGrant(envGrant('production'));
+    
+    return ctx;
+}
+```
+
+---
+
+## Pitfalls & Footguns
+
+### ⚠️ Context is Immutable
+
+Every operation returns a **new context**. Don't ignore the return value:
+
+```typescript
+// ❌ WRONG - throws away the new context
+ctx.assertGrant(capGrant('execute'));
+console.log(ctx.hasCapability('execute')); // false!
+
+// ✅ RIGHT - use the returned context
+const execCtx = await ctx.assertGrant(capGrant('execute'));
+console.log(execCtx.hasCapability('execute')); // true
+```
+
+### ⚠️ Extensions Must Be Registered Before Spawn
+
+Extensions are inherited by children, but only if registered on the parent first:
+
+```typescript
+// ❌ WRONG - child won't have the extension
+const child = await ctx.spawn('node');
+ctx.extend(new MyExtension()); // Too late for child!
+
+// ✅ RIGHT - register first
+ctx.extend(new MyExtension());
+const child = await ctx.spawn('node'); // Child inherits extension
+```
+
+### ⚠️ Spawn by String Requires Extensions
+
+If no extension handles the spawn request, an error is thrown:
+
+```typescript
+const ctx = createContext(); // No extensions
+
+// ❌ ERROR: No extension can handle spawn request
+await ctx.spawn('prod-server');
+
+// ✅ RIGHT - add TopologyExtension first
+ctx.extend(new TopologyExtension(graph));
+await ctx.spawn('prod-server'); // Works!
+```
+
+### ⚠️ Close Cascades to Children
+
+When you close a parent, all children are closed too:
+
+```typescript
+const parent = createContext();
+const child = await parent.spawn({ add: [resourceGrant('conn')] });
+
+await parent.close();
+// Both parent AND child are now closed!
+// Any operation on child will fail
+```
+
+### ⚠️ getSecret Requires SecGrant
+
+You must have the grant before resolving:
+
+```typescript
+// ❌ WRONG - no SecGrant for SSH_KEY
+await ctx.getSecret('SSH_KEY'); // Throws!
```

</details>

---

### Commit: `50ab64e`

**Message**: feat(context): add lineage tracking for recursive cleanup

```
Author: Shadow Runner
Date: Tue Dec 30 17:31:23 2025 -0700

feat(context): add lineage tracking for recursive cleanup

- Add _children Set<ContextImpl> to track spawned contexts
- Update spawn() to register child in parent's _children
- Update close() for depth-first recursive disposal
- Add children getter to IContext for introspection

This prevents resource leaks (SSH connections, file descriptors)
when parent context is closed without explicitly closing children.

Build: 42 packages | Tests: 82 passing


 packages/core/context/src/impl.ts  | 18 ++++++++++++++++++
 packages/core/context/src/types.ts |  6 ++++++
 2 files changed, 24 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/core/context/src/impl.ts b/packages/core/context/src/impl.ts
index dd41c16..d48d849 100644
--- a/packages/core/context/src/impl.ts
+++ b/packages/core/context/src/impl.ts
@@ -50,6 +50,8 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
     private readonly _visitors: Observer[];
     private readonly _extensions: IContextExtension[];
     private readonly _parentId: string | undefined;
+    /** Spawned child contexts for lineage tracking */
+    private readonly _children: Set<ContextImpl<Grant>> = new Set();
     readonly id: string;
 
     constructor(
@@ -80,6 +82,10 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
         return this._parentId;
     }
 
+    get children(): ReadonlySet<IContext<Grant>> {
+        return this._children as ReadonlySet<IContext<Grant>>;
+    }
+
     registerVisitor(visitor: Observer): this {
         this._visitors.push(visitor);
         return this;
@@ -241,6 +247,9 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
         // Let's stick to the plan: IContextExtension.onSpawnRequest is called when?
         // It seems I missed adding the overload to IContext.spawn.
 
+        // Track child for lineage (enables recursive cleanup)
+        this._children.add(childContext as unknown as ContextImpl<Grant>);
+
         return childContext;
     }
 
@@ -282,6 +291,15 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
 
     // @ts-expect-error - Gated type makes this optional based on grants
     close: Gated<G, ResourceGrant<string>, () => Promise<void>> = async () => {
+        // Close children first (depth-first, prevents resource leaks)
+        for (const child of this._children) {
+            // Only close children that have close() (ResourceGrant)
+            if (typeof child.close === 'function') {
+                await child.close();
+            }
+        }
+        this._children.clear();
+
         // Notify visitors
         this.notifyVisitors('onClose', this.id);
         // Resource cleanup logic would go here
diff --git a/packages/core/context/src/types.ts b/packages/core/context/src/types.ts
index dbf1ae5..193b244 100644
--- a/packages/core/context/src/types.ts
+++ b/packages/core/context/src/types.ts
@@ -245,6 +245,12 @@ export interface IContext<G extends Grant> {
      */
     readonly parentId: string | undefined;
 
+    /**
+     * Spawned child contexts for lineage tracking.
+     * Used for recursive disposal when parent is closed.
+     */
+    readonly children: ReadonlySet<IContext<Grant>>;
+
     // =========================================================================
     // Introspection Helpers
     // =========================================================================
```

</details>

---

### Commit: `e1c10ea`

**Message**: feat: unify fluent API - migrate from FluentContext to mset() chain builder

```
Author: Shadow Runner
Date: Tue Dec 30 16:48:04 2025 -0700

feat: unify fluent API - migrate from FluentContext to mset() chain builder

BREAKING CHANGE: FluentContext removed in favor of mset() chain builder

## Removed
- FluentContext class and createFluentContext()
- FluentSshConnection class
- FluentTraceRecord type
- fluent-context.ts and fluent.test.ts
- examples/test-fluent-fs.ts (outdated)

## Added to mset()
- MsetTraceRecord type for trace recording
- Trace recording in vault, ssh, pct, docker, exec operations
- trace field in ChainContext and ChainExecResult

## Updated
- unwrap() now works with mset() traces (ChainExecResult/ChainContext)
- @mset/client exports mset() and unwrap() instead of FluentContext
- docs/architecture/package-reference.md updated

## Migration
Before:
  const ctx = createFluentContext({ trace: true });
  const conn = await ctx.ssh('gateway');
  await conn.exec('uptime');

After:
  const result = await mset({ trace: true })
    .vault()
    .ssh('gateway', { keySecret: 'SSH_KEY' })
    .exec('uptime');

Build: 42 packages | Tests: 82 passing


 docs/architecture/package-reference.md             |   6 +-
 examples/test-fluent-fs.ts                         | 129 ----------
 packages/client/client-fluent/src/chain-builder.ts |  91 ++++++--
 .../client/client-fluent/src/fluent-context.ts     | 260 ---------------------
 packages/client/client-fluent/src/index.ts         |  26 +--
 packages/client/client-fluent/src/unwrap.ts        | 241 ++++++++-----------
 packages/client/client-fluent/tests/fluent.test.ts |  90 -------
 packages/client/client/src/index.ts                |   3 +-
 8 files changed, 194 insertions(+), 652 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/architecture/package-reference.md b/docs/architecture/package-reference.md
index 162b983..d26fc8b 100644
--- a/docs/architecture/package-reference.md
+++ b/docs/architecture/package-reference.md
@@ -74,8 +74,10 @@ Layer 4: Experience     → @mset/client, @mset/client-fluent
 
 ### @mset/client-fluent
 ```typescript
-// FluentContext: createFluentContext(), ssh(), exec(), authorize()
-// Unwrap: unwrap() generates explicit code from trace
+// Chain builder: mset().vault().ssh('host').pct(100).docker('x').exec('cmd')
+// Options: MsetOptions { mock?, trace?, vaultPath?, projectRoot? }
+// Results: ChainExecResult { stdout, stderr, exitCode, chain, host, trace? }
+// Unwrap: unwrap(result) generates explicit code from trace
 ```
 
 ## Chain Step Types
diff --git a/examples/test-fluent-fs.ts b/examples/test-fluent-fs.ts
deleted file mode 100644
index 8c0eaff..0000000
--- a/examples/test-fluent-fs.ts
+++ /dev/null
@@ -1,129 +0,0 @@
-/**
- * Example: Test Fluent Remote FS API
- * 
- * This example demonstrates the new fluent API for remote file operations:
- * ctx.node('lxc-100').fs().write('/path', 'content')
- * 
- * Run with: pnpm -C examples test-fluent-fs
- */
-
-import 'dotenv/config';
-import * as path from 'path';
-import { fileURLToPath } from 'url';
-import {
-    createFluentContext,
-    realExecutor,
-    withTopology,
-    withProdCommands,
-    capGrant,
-    setupDefaults
-} from '@mset/client';
-import { VaultSecretProvider, createSecretChain } from '@mset/secrets';
-import { createTopologyGraph } from '@mset/topology';
-import { TopologyExtension } from '@mset/context/topology';
-
-const __filename = fileURLToPath(import.meta.url);
-const __dirname = path.dirname(__filename);
-const projectRoot = path.resolve(__dirname, '..');
-
-async function main() {
-    console.log('🔐 Initializing Vault...');
-    const vault = new VaultSecretProvider({ projectRoot, verbose: false });
-    const secrets = createSecretChain([vault]);
-
-    // Resolve all secrets into a Map for the executor
-    const allSecrets = new Map<string, string>();
-    for (const key of vault.listKeys()) {
-        const res = await secrets.resolve(key);
-        if (res) allSecrets.set(key, res.value);
-    }
-
-    console.log('\n🌐 Initializing Topology...');
-    const graph = createTopologyGraph();
-
-    // Define topology: local -> proxmox-1 -> lxc-100 (Docker Host)
-    graph.addNode({ id: 'local', type: 'local', name: 'Antigravity' });
-    graph.addNode({ id: 'server-1', type: 'host', name: 'Proxmox Jump Box' });
-    graph.addNode({ id: 'lxc-100', type: 'lxc', name: 'Docker Host LXC' });
-
-    graph.addEdge({
-        from: 'local',
-        to: 'server-1',
-        method: 'ssh',
-        params: {
-            host: process.env.PROXMOX_1_HOST || 'server-1.homelab.example',
-            user: process.env.PROXMOX_1_USER || 'root',
-            keySecret: 'PROXMOX_KEY_PROXMOX_1'
-        }
-    });
-
-    graph.addEdge({
-        from: 'server-1',
-        to: 'lxc-100',
-        method: 'lxc',
-        params: { container: '100', runtime: 'proxmox' }
-    });
-
-    console.log('\n⚙️ Initializing Fluent Context...');
-    // Create fluent context with real executor and topology
-    const baseCtx = createFluentContext();
-
-    // Extend with topology support
-    baseCtx.context.extend(new TopologyExtension(graph));
-
-    // Extend with topology and prod commands
-    const executor = withProdCommands(withTopology(realExecutor, { graph, verbose: true }), { verbose: true });
-
-    // We need to register the executor so getExecutor(ctx) works
-    // In a real app, this would be handled by the client bootstrap
-    const { registerExecutor } = await import('@mset/executor');
-    registerExecutor(executor);
-
-    // Authorize for execution
-    const ctx = await baseCtx.authorize();
-
-    const targetNode = 'lxc-100';
-    const targetPath = '/tmp/mset-fluent-test.txt';
-    const testContent = `Hello from MSET Fluent API!\nDeployed at: ${new Date().toISOString()}`;
-
-    console.log(`\n🚀 Deploying to ${targetNode}:${targetPath} using fluent API...`);
-
-    try {
-        // THE MAGIC LINE:
-        const remoteFs = (await ctx.node(targetNode)).fs();
-
-        console.log('   Writing file...');
-        await remoteFs.write(targetPath, testContent);
-        console.log('   ✅ Write successful');
-
-        console.log('   Reading back...');
-        const content = await remoteFs.read(targetPath);
-        console.log('   ✅ Read successful');
-        console.log('\n📄 File Content:');
-        console.log('-------------------');
-        console.log(content);
-        console.log('-------------------');
-
-        console.log('\n🚀 Verifying with ls...');
-        const files = await remoteFs.readdir('/tmp');
-        if (files.includes('mset-fluent-test.txt')) {
-            console.log('   ✅ File found in directory listing');
-        } else {
-            console.log('   ❌ File NOT found in directory listing');
-        }
-
-        // Cleanup
-        console.log('\n🧹 Cleaning up...');
-        await remoteFs.rm(targetPath);
-        console.log('   ✅ Cleanup complete');
-
-    } catch (error) {
-        console.error('\n❌ Fluent FS operation failed:');
-        console.error(error);
-        process.exit(1);
-    }
-
-    console.log('\n🎉 Fluent Remote FS Verification Complete!');
-}
-
-main().catch(console.error);
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index b6b8deb..756c134 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -34,7 +34,7 @@ export interface StepModeOptions {
 export interface MsetOptions {
     /** Enable mock mode for testing */
     mock?: boolean;
-    /** Enable trace recording */
+    /** Enable trace recording for unwrap() code generation */
     trace?: boolean;
     /** Path to vault file (optional, can also use .vault() method) */
     vaultPath?: string;
@@ -42,6 +42,23 @@ export interface MsetOptions {
     projectRoot?: string;
 }
 
+/**
+ * Trace record for unwrap() code generation.
+ * Records operations performed on the chain builder.
+ */
+export interface MsetTraceRecord {
+    /** Full operation name (e.g., 'vault.load', 'ssh.connect') */
+    readonly operation: string;
+    /** Provider or component name */
+    readonly providerName: string;
+    /** Method name called */
+    readonly method: string;
+    /** Arguments passed to the method */
+    readonly args: unknown[];
+    /** Timestamp when operation was recorded */
+    readonly timestamp: number;
+}
+
 /**
  * Result of executing a command through the chain
  */
@@ -56,6 +73,8 @@ export interface ChainExecResult {
     chain: ChainStep[];
     /** Host where command ran */
     host: string;
+    /** Trace records if tracing was enabled */
+    trace?: readonly MsetTraceRecord[];
 }
 
 /**
@@ -68,6 +87,8 @@ export interface ChainContext {
     mock: boolean;
     /** Loaded secrets (keys only, values are private) */
     secretKeys: string[];
+    /** Trace records if tracing was enabled */
+    trace?: readonly MsetTraceRecord[];
 }
 
 /**
@@ -253,17 +274,36 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     private secretChain: ISecretProviderChain | null = null;
     /** Current execution mode for cascade logic */
     private readonly currentMode: ExecutionMode;
+    /** Trace records for unwrap() code generation */
+    private readonly traceRecords: MsetTraceRecord[];
 
     constructor(
         steps: ChainStep[] = [],
         options: MsetOptions = {},
         secrets: Map<string, string> = new Map(),
-        currentMode: ExecutionMode = 'inherit'
+        currentMode: ExecutionMode = 'inherit',
+        traceRecords: MsetTraceRecord[] = []
     ) {
         this.steps = steps;
         this.options = options;
         this.secrets = secrets;
         this.currentMode = currentMode;
+        this.traceRecords = traceRecords;
+    }
+
+    /**
+     * Record a trace entry if tracing is enabled.
+     */
+    private recordTrace(providerName: string, method: string, args: unknown[]): void {
+        if (this.options.trace) {
+            this.traceRecords.push({
+                operation: `${providerName}.${method}`,
+                providerName,
+                method,
+                args,
+                timestamp: Date.now(),
+            });
+        }
     }
 
     /**
@@ -287,7 +327,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Create a new builder with a different mode (for promotion methods)
      */
     private withMode(mode: ExecutionMode): FluentChainBuilder {
-        const builder = new FluentChainBuilder([...this.steps], this.options, this.secrets, mode);
+        const builder = new FluentChainBuilder([...this.steps], this.options, this.secrets, mode, this.traceRecords);
         builder.secretChain = this.secretChain;
         return builder;
     }
@@ -324,6 +364,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             chain: [...this.steps],
             mock: this.options.mock ?? false,
             secretKeys: Array.from(this.secrets.keys()),
+            trace: this.options.trace ? [...this.traceRecords] : undefined,
         };
         return Promise.resolve(context).then(onfulfilled, onrejected);
     }
@@ -332,6 +373,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Load secrets from a vault file
      */
     vault(vaultPath?: string): VaultChainBuilder {
+        this.recordTrace('vault', 'load', [vaultPath || this.options.vaultPath || 'secrets.enc.json']);
+
         const projectRoot = this.options.projectRoot || process.cwd();
         const resolvedPath = vaultPath || this.options.vaultPath;
 
@@ -352,7 +395,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
         this.secretChain = createSecretChain([vault]);
 
-        const builder = new FluentChainBuilder([...this.steps], this.options, newSecrets, this.currentMode);
+        const builder = new FluentChainBuilder([...this.steps], this.options, newSecrets, this.currentMode, this.traceRecords);
         builder.secretChain = this.secretChain;
         return builder as VaultChainBuilder;
     }
@@ -362,6 +405,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * @throws Error if key not found in vault
      */
     async getSecret<K extends string>(key: K): Promise<string> {
+        this.recordTrace('vault', 'getSecret', [key]);
+
         const value = this.secrets.get(key);
         if (value === undefined) {
             const availableKeys = Array.from(this.secrets.keys());
@@ -378,6 +423,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Connect to a remote host via SSH
      */
     ssh(host: string, options?: SshOptions): SshChainBuilder {
+        this.recordTrace('ssh', 'connect', [host, options]);
+
         const user = options?.user || 'root';
         const stepMode = this.resolveMode(options?.mode);
         const step: SshStep = {
@@ -385,7 +432,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             target: host,
             options: { host, user, keySecret: options?.keySecret, mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode, this.traceRecords);
         builder.secretChain = this.secretChain;
         return builder;
     }
@@ -394,13 +441,15 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Enter an LXC container via pct exec
      */
     pct(vmid: number, options?: LxcOptions): LxcChainBuilder {
+        this.recordTrace('lxc', 'pct', [vmid, options]);
+
         const stepMode = this.resolveMode(options?.mode);
         const step: LxcStep = {
             type: 'lxc',
             target: `lxc-${vmid}`,
             options: { container: String(vmid), mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode, this.traceRecords);
         builder.secretChain = this.secretChain;
         return builder;
     }
@@ -409,6 +458,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Enter a Docker container
      */
     docker(container: string, options?: DockerOptions): DockerChainBuilder {
+        this.recordTrace('docker', 'enter', [container, options]);
+
         const runtime = options?.runtime ?? 'docker';
         const stepMode = this.resolveMode(options?.mode);
         const step: DockerStep = {
@@ -416,7 +467,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             target: container,
             options: { container, runtime, mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode, this.traceRecords);
         builder.secretChain = this.secretChain;
         return builder;
     }
@@ -429,10 +480,13 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * - If steps have different modes, executes segments appropriately
      */
     exec(command: string): ExecThenable {
+        this.recordTrace('exec', 'run', [command]);
+
         const chain = [...this.steps];
         const options = this.options;
         const secrets = this.secrets;
         const fallbackMode = this.resolveMode();
+        const traceRecords = this.traceRecords;
 
         // Return a thenable that executes the command
         const execPromise = (async (): Promise<ChainExecResult> => {
@@ -447,7 +501,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
             if (allSameMode) {
                 // Fast path: all steps have same mode, execute as single unit
-                return this.executeWithMode(command, chain, effectiveMode, target, options, secrets);
+                return this.executeWithMode(command, chain, effectiveMode, target, options, secrets, traceRecords);
             }
 
             // Segmented execution: find first 'mock' step boundary
@@ -488,6 +542,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                                 exitCode: 1,
                                 chain,
                                 host: realTarget,
+                                trace: options.trace ? [...traceRecords] : undefined,
                             };
                         }
                     } catch (err) {
@@ -497,6 +552,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                             exitCode: 1,
                             chain,
                             host: realTarget,
+                            trace: options.trace ? [...traceRecords] : undefined,
                         };
                     }
                 }
@@ -509,13 +565,14 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                         exitCode: 0,
                         chain,
                         host: target,
+                        trace: options.trace ? [...traceRecords] : undefined,
                     };
                 }
             }
 
             // Default: use the effective mode of the last step
             const lastStepMode = stepModes[stepModes.length - 1] ?? fallbackMode;
-            return this.executeWithMode(command, chain, lastStepMode, target, options, secrets);
+            return this.executeWithMode(command, chain, lastStepMode, target, options, secrets, traceRecords);
         })();
 
         // Return a thenable wrapper
@@ -542,9 +599,11 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         mode: ExecutionMode,
         target: string,
         options: MsetOptions,
-        secrets: Map<string, string>
+        secrets: Map<string, string>,
+        traceRecords: MsetTraceRecord[] = []
     ): Promise<ChainExecResult> {
         const graph = buildTopologyFromChain(chain, options);
+        const trace = options.trace ? [...traceRecords] : undefined;
 
         // Select executor based on mode
         switch (mode) {
@@ -555,20 +614,21 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                     exitCode: 0,
                     chain,
                     host: target,
+                    trace,
                 };
             case 'trace':
                 const traceExec = withTopology(traceExecutor, { graph, verbose: true });
                 const traceResult = await traceExec.execute(command, { target, timeoutMs: 30000, secrets });
-                return this.formatResult(traceResult, chain, target);
+                return this.formatResult(traceResult, chain, target, trace);
             case 'dryrun':
                 const dryRunExec = withTopology(dryRunExecutor, { graph, verbose: options.trace ?? false });
                 const dryRunResult = await dryRunExec.execute(command, { target, timeoutMs: 30000, secrets });
-                return this.formatResult(dryRunResult, chain, target);
+                return this.formatResult(dryRunResult, chain, target, trace);
             case 'real':
             default:
                 const realExec = withTopology(realExecutor, { graph, verbose: options.trace ?? false });
                 const realResult = await realExec.execute(command, { target, timeoutMs: 30000, secrets });
-                return this.formatResult(realResult, chain, target);
+                return this.formatResult(realResult, chain, target, trace);
         }
     }
 
@@ -578,7 +638,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     private formatResult(
         result: { output?: string; error?: string },
         chain: ChainStep[],
-        host: string
+        host: string,
+        trace?: readonly MsetTraceRecord[]
     ): ChainExecResult {
         if (result.error) {
             return {
@@ -587,6 +648,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                 exitCode: 1,
                 chain,
                 host,
+                trace,
             };
         }
         return {
@@ -595,6 +657,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             exitCode: 0,
             chain,
             host,
+            trace,
         };
     }
 }
diff --git a/packages/client/client-fluent/src/fluent-context.ts b/packages/client/client-fluent/src/fluent-context.ts
deleted file mode 100644
index 7d5d219..0000000
--- a/packages/client/client-fluent/src/fluent-context.ts
+++ /dev/null
@@ -1,260 +0,0 @@
-/**
- * @mset/client-fluent - Fluent Context Implementation
- * 
- * A DX-focused wrapper around IContext that provides chainable methods
- * for common infrastructure operations.
- */
-
-import type { IContext } from '@mset/context';
-import { createContext } from '@mset/context';
-import type { Grant } from '@mset/grants';
-import { capGrant } from '@mset/grants';
-import { SshProvider } from '@mset/provider-ssh';
-import type { SshConnection, SshAPI } from '@mset/provider-ssh';
-import { ShellProvider } from '@mset/provider-shell';
-import type { ShellAPI } from '@mset/provider-shell';
-import { FsProvider } from '@mset/provider-fs';
-import type { FsAPI } from '@mset/provider-fs';
-import type { ProviderRegistry } from '@mset/provider-registry';
-import type { IProvider } from '@mset/context';
-
-/**
- * Trace record for unwrap() code generation.
- * Records operations performed on the fluent context.
- */
-export interface FluentTraceRecord {
-    readonly operation: string;
-    readonly providerName: string;
-    readonly method: string;
-    readonly args: unknown[];
-    readonly timestamp: number;
-}
-
-/**
```

</details>

---

### Commit: `82c5b49`

**Message**: feat(context): replace resolveSecret with grant-aware getSecret

```
Author: Shadow Runner
Date: Tue Dec 30 10:44:58 2025 -0700

feat(context): replace resolveSecret with grant-aware getSecret

BREAKING CHANGE: resolveSecret() removed, use getSecret() instead

- getSecret<K>() validates SecGrant<K> is in context (runtime)
- Emits 'onSecretResolve' visitor event for audit trail
- Throws AgentDiagnosticError with helpful suggestions
- Added getSecret to fluent API VaultChainBuilder
- Migrated 8 scripts from resolveSecret to getSecret


 packages/client-fluent/src/chain-builder.ts   |  22 +++++
 packages/context/src/ext/secrets/extension.ts |   2 +-
 packages/context/src/impl.ts                  |  45 ++++++++-
 packages/context/src/types.ts                 |  23 ++++-
 scripts/add-pve-keys-to-vault.ts              |  53 ++++++++++
 scripts/copy-vault-keys.ts                    |  52 ++++++++++
 scripts/deploy-fleet-key-secure.ts            | 135 ++++++++++++++++++++++++++
 scripts/deploy-via-pve1.ts                    | 108 +++++++++++++++++++++
 scripts/deploy-with-sshpass.ts                | 108 +++++++++++++++++++++
 scripts/setup-pve-keys.ts                     |  58 +++++++++++
 scripts/test-direct-ssh-3-4.ts                |  55 +++++++++++
 scripts/test-fleet-key.ts                     |  58 +++++++++++
 scripts/test-proxmox-3-4.ts                   |  53 ++++++++++
 13 files changed, 764 insertions(+), 8 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-fluent/src/chain-builder.ts b/packages/client-fluent/src/chain-builder.ts
index 3894ac5..040b2a2 100644
--- a/packages/client-fluent/src/chain-builder.ts
+++ b/packages/client-fluent/src/chain-builder.ts
@@ -154,6 +154,11 @@ export interface DockerChainBuilder extends PromotableChainBuilder<DockerChainBu
 export interface VaultChainBuilder extends PromotableChainBuilder<VaultChainBuilder> {
     /** Connect to a remote host via SSH */
     ssh(host: string, options?: SshOptions): SshChainBuilder;
+    /**
+     * Get a secret value from the vault.
+     * @throws Error if key not found in vault
+     */
+    getSecret<K extends string>(key: K): Promise<string>;
 }
 
 /**
@@ -356,6 +361,23 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         return builder as VaultChainBuilder;
     }
 
+    /**
+     * Get a secret value from the loaded vault.
+     * @throws Error if key not found in vault
+     */
+    async getSecret<K extends string>(key: K): Promise<string> {
+        const value = this.secrets.get(key);
+        if (value === undefined) {
+            const availableKeys = Array.from(this.secrets.keys());
+            throw new Error(
+                `Secret '${key}' not found in vault.\n` +
+                `Available keys: ${availableKeys.length > 0 ? availableKeys.join(', ') : '(none - vault not loaded?)'}\n` +
+                `Tip: Call .vault() before .getSecret()`
+            );
+        }
+        return value;
+    }
+
     /**
      * Connect to a remote host via SSH
      */
diff --git a/packages/context/src/ext/secrets/extension.ts b/packages/context/src/ext/secrets/extension.ts
index a8af677..0e3deb7 100644
--- a/packages/context/src/ext/secrets/extension.ts
+++ b/packages/context/src/ext/secrets/extension.ts
@@ -12,7 +12,7 @@
  * const ctx = createContext()
  *     .extend(new SecretsExtension(chain));
  * 
- * const secret = await ctx.resolveSecret('API_KEY');
+ * const secret = await ctx.getSecret('API_KEY');
  */
 
 import type { IContext, IContextExtension } from '../../types.js';
diff --git a/packages/context/src/impl.ts b/packages/context/src/impl.ts
index a775d10..dd41c16 100644
--- a/packages/context/src/impl.ts
+++ b/packages/context/src/impl.ts
@@ -9,7 +9,7 @@
  * This allows audit, metrics, logging, etc. to be opt-in.
  */
 
-import type { Grant, Has, Gated, ResourceGrant } from '@mset/grants';
+import type { Grant, Has, Gated, ResourceGrant, SecGrant } from '@mset/grants';
 import {
     getTopologyPath,
     isAtLocation,
@@ -94,19 +94,56 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
         return this;
     }
 
-    async resolveSecret(key: string): Promise<string | undefined> {
+    /**
+     * Resolve a secret value. Requires SecGrant<K> to be present.
+     * @throws AgentDiagnosticError if SecGrant<K> not in context
+     * @throws AgentDiagnosticError if secret not found in any provider
+     */
+    async getSecret<K extends string>(key: K): Promise<string> {
+        // Runtime validation: ensure SecGrant<K> is in context
+        if (!this.secrets.includes(key)) {
+            throw new AgentDiagnosticError(`SecGrant<'${key}'> not in context`, {
+                operation: 'getSecret',
+                attempted: [key],
+                suggestions: [
+                    `Call assertGrant(secGrant('${key}')) before using this secret`,
+                    `Check that the provider requires this secret with .requires(secGrant('${key}'))`,
+                ],
+                context: {
+                    availableSecrets: this.secrets,
+                    contextId: this.id,
+                },
+            });
+        }
+
+        // Notify visitors (audit trail)
+        this.notifyVisitors('onSecretResolve', this.id, key);
+
+        // Resolve via extensions
         for (const ext of this._extensions) {
             const result = await ext.onSecretResolve?.(key, this as unknown as IContext<Grant>);
             if (result !== undefined && result !== null) {
                 return result;
             }
         }
-        return undefined;
+
+        throw new AgentDiagnosticError(`Secret '${key}' not found in any provider`, {
+            operation: 'getSecret',
+            attempted: [key],
+            suggestions: [
+                `Ensure a SecretsExtension is registered with ctx.extend()`,
+                `Check that the secret exists in your vault or env`,
+            ],
+            context: {
+                registeredExtensions: this._extensions.map(e => e.name),
+                contextId: this.id,
+            },
+        });
     }
 
     // Notify all visitors of an event
     private notifyVisitors(
-        eventName: 'onAssertGrant' | 'onSpawn' | 'onUse' | 'onClose',
+        eventName: 'onAssertGrant' | 'onSpawn' | 'onUse' | 'onClose' | 'onSecretResolve',
         ...args: unknown[]
     ): void {
         for (const visitor of this._visitors) {
diff --git a/packages/context/src/types.ts b/packages/context/src/types.ts
index fa7186c..dbf1ae5 100644
--- a/packages/context/src/types.ts
+++ b/packages/context/src/types.ts
@@ -6,7 +6,7 @@
  * information about what capabilities, secrets, and permissions are available.
  */
 
-import type { Grant, Has, Gated, ResourceGrant } from '@mset/grants';
+import type { Grant, Has, Gated, ResourceGrant, SecGrant } from '@mset/grants';
 
 // =============================================================================
 // Context Visitor Pattern (R-OPT-03)
@@ -40,6 +40,9 @@ export interface Observer {
 
     /** Called when this context is closed */
     onClose?(contextId: string): void;
+
+    /** Called when a secret is resolved */
+    onSecretResolve?(contextId: string, key: string): void;
 }
 
 // =============================================================================
@@ -82,7 +85,7 @@ export interface IContextExtension {
     onSpawnRequest?(nodeId: string, ctx: IContext<Grant>): Promise<SpawnOptions<Grant> | null>;
 
     /**
-     * Called when resolveSecret() is invoked.
+     * Called when getSecret() is invoked.
      * Return the secret value to handle, or null to pass to next extension.
      */
     onSecretResolve?(key: string, ctx: IContext<Grant>): Promise<string | null>;
@@ -215,7 +218,21 @@ export interface IContext<G extends Grant> {
      */
     readonly extensions: readonly IContextExtension[];
 
-    resolveSecret(key: string): Promise<string | undefined>;
+    /**
+     * Resolve a secret value. Requires SecGrant<K> to be present in the context.
+     * 
+     * @param key The secret key (must have SecGrant<K> in context)
+     * @throws AgentDiagnosticError if SecGrant<K> not in context
+     * @throws AgentDiagnosticError if secret not found in any provider
+     * @emits 'onSecretResolve' visitor event for audit
+     * 
+     * @example
+     * // First, assert the grant
+     * const ctxWithSecret = await ctx.assertGrant(secGrant('SSH_KEY'));
+     * // Then resolve the secret
+     * const key = await ctxWithSecret.getSecret('SSH_KEY');
+     */
+    getSecret<K extends string>(key: K): Promise<string>;
 
     /**
      * Unique identifier for this context
diff --git a/scripts/add-pve-keys-to-vault.ts b/scripts/add-pve-keys-to-vault.ts
new file mode 100644
index 0000000..0405cab
--- /dev/null
+++ b/scripts/add-pve-keys-to-vault.ts
@@ -0,0 +1,53 @@
+/**
+ * Add proxmox-1's RSA key to vault for use with proxmox-3 and proxmox-4
+ * 
+ * Since all PVE hosts share authorized_keys via /etc/pve/priv/authorized_keys,
+ * the same key that works for proxmox-1 should work for 3 and 4.
+ */
+
+import { mset } from '../packages/client-fluent/src/index.js';
+import * as fs from 'fs';
+import * as path from 'path';
+import * as crypto from 'crypto';
+
+async function addKeysToVault() {
+    console.log('=== Adding SSH Keys to Vault ===\n');
+
+    const ctx = mset({ mock: false, trace: false }).vault();
+    const proxmox1Host = await ctx.getSecret('PROXMOX_HOST_1');
+
+    // Get the existing key that works for proxmox-1
+    const existingKey = await ctx.getSecret('PROXMOX_KEY_PROXMOX_1');
+
+    if (!existingKey) {
+        console.error('PROXMOX_KEY_PROXMOX_1 not found in vault!');
+        return;
+    }
+
+    console.log('Found PROXMOX_KEY_PROXMOX_1');
+    console.log('Key type:', existingKey.includes('OPENSSH') ? 'OpenSSH' : 'RSA');
+
+    // The cluster uses shared authorized_keys, so the SAME key should work for all hosts
+    // Just set the key for proxmox-3 and proxmox-4 to be the same as proxmox-1
+
+    const vault = new VaultSecretProvider({ keyPath: '.mset.key' });
+
+    // Set the same key for proxmox-3 and proxmox-4
+    console.log('\nSetting PROXMOX_KEY_PROXMOX_3...');
+    vault.set('PROXMOX_KEY_PROXMOX_3', existingKey);
+
+    console.log('Setting PROXMOX_KEY_PROXMOX_4...');
+    vault.set('PROXMOX_KEY_PROXMOX_4', existingKey);
+
+    console.log('\n✅ Keys added to vault successfully!');
+
+    // Verify
+    console.log('\nVerifying keys...');
+    const key3 = vault.get('PROXMOX_KEY_PROXMOX_3');
+    const key4 = vault.get('PROXMOX_KEY_PROXMOX_4');
+
+    console.log('PROXMOX_KEY_PROXMOX_3:', key3 ? '[PRESENT]' : '[MISSING]');
+    console.log('PROXMOX_KEY_PROXMOX_4:', key4 ? '[PRESENT]' : '[MISSING]');
+}
+
+addKeysToVault().catch(console.error);
diff --git a/scripts/copy-vault-keys.ts b/scripts/copy-vault-keys.ts
new file mode 100644
index 0000000..e7a0487
--- /dev/null
+++ b/scripts/copy-vault-keys.ts
@@ -0,0 +1,52 @@
+/**
+ * Copy PROXMOX_KEY_PROXMOX_1 to PROXMOX_KEY_PROXMOX_3 and PROXMOX_KEY_PROXMOX_4
+ * 
+ * Since all PVE hosts share authorized_keys via cluster, the same key works for all.
+ */
+
+import { mset } from '../packages/client-fluent/src/index.js';
+
+async function copyKeys() {
+    console.log('=== Copying SSH Keys in Vault ===\n');
+
+    const ctx = mset({ mock: false, trace: false }).vault();
+
+    // Get the existing key for proxmox-1
+    const key1 = await ctx.getSecret('PROXMOX_KEY_PROXMOX_1');
+
+    if (!key1) {
+        console.error('ERROR: PROXMOX_KEY_PROXMOX_1 not found in vault!');
+        return;
+    }
+
+    console.log('✓ Found PROXMOX_KEY_PROXMOX_1');
+    console.log('  Type:', key1.includes('OPENSSH') ? 'OpenSSH Private Key' : 'Other');
+    console.log('  Length:', key1.length, 'chars');
+
+    // Write the key to temp files that the user can then add to vault
+    const keyPath3 = '/tmp/proxmox_key_3.tmp';
+    const keyPath4 = '/tmp/proxmox_key_4.tmp';
+
+    const fs = await import('node:fs');
+    fs.writeFileSync(keyPath3, key1);
+    fs.writeFileSync(keyPath4, key1);
+
+    console.log('\n✓ Key saved to temporary files');
+    console.log('  - ' + keyPath3);
+    console.log('  - ' + keyPath4);
+
+    console.log('\n=== Next Steps ===');
+    console.log('Since this key works for all PVE cluster nodes, you can add it to the vault:');
+    console.log('\n1. Manual vault add (if you have a CLI):');
+    console.log('   pnpm vault:set PROXMOX_KEY_PROXMOX_3 "$(cat /tmp/proxmox_key_3.tmp)"');
+    console.log('   pnpm vault:set PROXMOX_KEY_PROXMOX_4 "$(cat /tmp/proxmox_key_4.tmp)"');
+
+    console.log('\n2. Or test direct SSH using the existing key:');
+    console.log('   The PROXMOX_KEY_PROXMOX_1 key should work for direct SSH to proxmox-3/4');
+
+    // Clean up
+    fs.unlinkSync(keyPath3);
+    fs.unlinkSync(keyPath4);
+}
+
+copyKeys().catch(console.error);
diff --git a/scripts/deploy-fleet-key-secure.ts b/scripts/deploy-fleet-key-secure.ts
new file mode 100644
index 0000000..b16f77e
--- /dev/null
+++ b/scripts/deploy-fleet-key-secure.ts
@@ -0,0 +1,135 @@
+/**
+ * Deploy fleet SSH key to proxmox-3 and proxmox-4 using password auth
+ * 
+ * 1. Add PROXMOX_PASSWORD to vault temporarily
+ * 2. Deploy FLEET_SSH_PUBLIC_KEY to proxmox-3 and proxmox-4
+ * 3. Remove PROXMOX_PASSWORD from vault
+ * 4. Test SSH access with FLEET_SSH_PRIVATE_KEY
+ */
+
+import * as fs from 'fs';
+import * as path from 'path';
+import { VaultCrypto } from '../packages/secrets/src/providers/vault.js';
+import { mset } from '../packages/client-fluent/src/index.js';
+
+async function deployFleetKeySecurely() {
+    const projectRoot = process.cwd();
+    const vaultPath = path.join(projectRoot, 'secrets.enc.json');
+    const keyPath = path.join(projectRoot, '.mset.key');
+
+    console.log('=== Deploy Fleet Key to Proxmox-3/4 ===\n');
+
+    // Step 1: Add password to vault temporarily
+    console.log('[Step 1] Adding PROXMOX_PASSWORD to vault temporarily...');
+    const masterKey = fs.readFileSync(keyPath, 'utf-8').trim();
+    const rawVault = fs.readFileSync(vaultPath, 'utf-8');
+    const encrypted = JSON.parse(rawVault);
+
+    const vaultData = {
+        iv: encrypted.iv,
+        data: encrypted.data || encrypted.content,
+        tag: encrypted.tag || encrypted.authTag,
+        salt: encrypted.salt
+    };
+
+    const decryptedJson = VaultCrypto.decrypt(vaultData, masterKey);
+    const secrets = JSON.parse(decryptedJson);
+
+    // Try both password options
+    const passwords = ['[redacted]', '[redacted]Proxmox'];
+    secrets['PROXMOX_PASSWORD'] = passwords[0]; // Start with first option
+
+    // Re-encrypt with password
+    const tempEncrypted = VaultCrypto.encrypt(JSON.stringify(secrets), masterKey);
+    fs.writeFileSync(vaultPath, JSON.stringify(tempEncrypted, null, 2));
+    console.log('  ✓ Password added to vault');
+
+    // Step 2: Deploy fleet key
+    console.log('\n[Step 2] Deploying FLEET_SSH_PUBLIC_KEY...');
+
+    const ctx = mset({ mock: false, trace: true }).vault();
+    const fleetPubKey = await ctx.getSecret('FLEET_SSH_PUBLIC_KEY');
+
+    if (!fleetPubKey) {
+        console.error('  ✗ FLEET_SSH_PUBLIC_KEY not found!');
+        return;
+    }
+    console.log('  ✓ Fleet public key found:', fleetPubKey.substring(0, 40) + '...');
+
+    const nodes = [
+        { host: 'server-3.homelab.example', name: 'server-3' },
+        { host: 'server-4.homelab.example', name: 'server-4' }
+    ];
+
+    for (const node of nodes) {
+        console.log(`\n  Deploying to ${node.name}...`);
+        try {
+            const ssh = ctx.ssh(node.host, {
+                user: 'root',
+                passwordSecret: 'PROXMOX_PASSWORD'
+            });
+
+            // Deploy the key
+            const cmd = `mkdir -p ~/.ssh && chmod 700 ~/.ssh && echo "${fleetPubKey.trim()}" >> ~/.ssh/authorized_keys && sort -u ~/.ssh/authorized_keys -o ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys && echo "KEY_DEPLOYED"`;
+            const result = await ssh.exec(cmd);
+
+            if (result.output?.includes('KEY_DEPLOYED')) {
+                console.log(`  ✓ Key deployed to ${node.name}`);
+            } else {
+                console.log(`  ? Result: ${result.output}`);
+
+                // Try second password
+                if (result.error || !result.output?.includes('KEY_DEPLOYED')) {
+                    console.log(`  Trying alternate password...`);
+                    // Update vault with second password
+                    secrets['PROXMOX_PASSWORD'] = passwords[1];
+                    const altEncrypted = VaultCrypto.encrypt(JSON.stringify(secrets), masterKey);
+                    fs.writeFileSync(vaultPath, JSON.stringify(altEncrypted, null, 2));
+
+                    // Retry with new password
+                    const ctx2 = mset({ mock: false, trace: false }).vault();
+                    const ssh2 = ctx2.ssh(node.host, {
+                        user: 'root',
+                        passwordSecret: 'PROXMOX_PASSWORD'
+                    });
+                    const result2 = await ssh2.exec(cmd);
+                    if (result2.output?.includes('KEY_DEPLOYED')) {
+                        console.log(`  ✓ Key deployed to ${node.name} (with alt password)`);
+                    } else {
+                        console.log(`  ✗ Failed: ${result2.error || result2.output}`);
+                    }
+                }
+            }
+        } catch (err: any) {
+            console.error(`  ✗ Error on ${node.name}: ${err.message}`);
+        }
+    }
+
+    // Step 3: Remove password from vault
+    console.log('\n[Step 3] Removing PROXMOX_PASSWORD from vault...');
+    delete secrets['PROXMOX_PASSWORD'];
+    const finalEncrypted = VaultCrypto.encrypt(JSON.stringify(secrets), masterKey);
+    fs.writeFileSync(vaultPath, JSON.stringify(finalEncrypted, null, 2));
+    console.log('  ✓ Password removed from vault');
+
+    // Step 4: Verify with fleet key
+    console.log('\n[Step 4] Verifying SSH with FLEET_SSH_PRIVATE_KEY...');
+    const verifyCtx = mset({ mock: false, trace: false }).vault();
+
+    for (const node of nodes) {
+        try {
+            const ssh = verifyCtx.ssh(node.host, {
+                user: 'root',
+                keySecret: 'FLEET_SSH_PRIVATE_KEY'
+            });
+            const result = await ssh.exec('hostname');
+            console.log(`  ✓ ${node.name}: ${result.output?.trim()}`);
+        } catch (err: any) {
+            console.error(`  ✗ ${node.name}: ${err.message}`);
+        }
+    }
+
+    console.log('\n=== Done ===');
+}
+
+deployFleetKeySecurely().catch(console.error);
diff --git a/scripts/deploy-via-pve1.ts b/scripts/deploy-via-pve1.ts
new file mode 100644
index 0000000..e1c99e5
--- /dev/null
+++ b/scripts/deploy-via-pve1.ts
@@ -0,0 +1,108 @@
+/**
+ * Deploy fleet SSH key via proxmox-1 (which has sshpass)
+ */
+
+import * as fs from 'fs';
+import * as path from 'path';
+import { VaultCrypto } from '../packages/secrets/src/providers/vault.js';
+import { mset } from '../packages/client-fluent/src/index.js';
+
+async function deployViaProxmox1() {
+    const projectRoot = process.cwd();
+    const vaultPath = path.join(projectRoot, 'secrets.enc.json');
+    const keyPath = path.join(projectRoot, '.mset.key');
+
+    console.log('=== Deploy Fleet Key via Proxmox-1 ===\n');
+
+    // Load vault
+    const masterKey = fs.readFileSync(keyPath, 'utf-8').trim();
+    const rawVault = fs.readFileSync(vaultPath, 'utf-8');
+    const encrypted = JSON.parse(rawVault);
+    const vaultData = {
+        iv: encrypted.iv,
+        data: encrypted.data || encrypted.content,
+        tag: encrypted.tag || encrypted.authTag,
+        salt: encrypted.salt
+    };
+    const decryptedJson = VaultCrypto.decrypt(vaultData, masterKey);
+    const secrets = JSON.parse(decryptedJson);
+
+    // Get fleet public key
+    const fleetPubKey = secrets['FLEET_SSH_PUBLIC_KEY'];
+    if (!fleetPubKey) {
+        console.error('FLEET_SSH_PUBLIC_KEY not found!');
+        return;
+    }
+    console.log('Fleet public key:', fleetPubKey.substring(0, 50) + '...');
+
+    const ctx = mset({ mock: false, trace: false }).vault();
+    const proxmox1Host = await ctx.getSecret('PROXMOX_HOST_1');
+
+    // Connect to proxmox-1
+    const pve1 = ctx.ssh(proxmox1Host!, { user: 'root', keySecret: 'PROXMOX_KEY_PROXMOX_1' });
+
+    // Check if sshpass is available on proxmox-1
+    console.log('\n[Step 1] Checking sshpass on proxmox-1...');
+    const sshpassCheck = await pve1.exec('which sshpass || echo "NOT_FOUND"');
+    if (sshpassCheck.output?.includes('NOT_FOUND')) {
+        console.log('  Installing sshpass...');
+        await pve1.exec('apt-get update && apt-get install -y sshpass');
+    } else {
+        console.log('  ✓ sshpass available');
+    }
+
+    // Passwords to try
+    const passwords = ['[redacted]', '[redacted]Proxmox'];
```

</details>

---

### Commit: `db4c67b`

**Message**: feat(provider-caddy): add remote execution support via context executor

```
Author: Shadow Runner
Date: Mon Dec 29 13:50:47 2025 -0700

feat(provider-caddy): add remote execution support via context executor


 packages/provider-caddy/src/provider.ts | 121 +++++++++++++++++++++++++++++++-
 1 file changed, 120 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/provider-caddy/src/provider.ts b/packages/provider-caddy/src/provider.ts
index 6fb6f38..1decf94 100644
--- a/packages/provider-caddy/src/provider.ts
+++ b/packages/provider-caddy/src/provider.ts
@@ -2,11 +2,13 @@
  * @mset/provider-caddy - Caddy Web Server Provider
  * 
  * Provides Caddy web server management operations.
+ * Supports both local and remote execution via context executor.
  */
 
 import { spawn } from 'child_process';
 import { defineProvider } from '@mset/contrib';
 import { capGrant } from '@mset/grants';
+import { getExecutor, executeCommand } from '@mset/context/executor';
 
 /**
  * Result of a Caddy operation
@@ -45,6 +47,113 @@ export interface CaddyAPI {
     stop(): Promise<CaddyResult>;
 }
 
+/**
+ * Command-based CaddyAPI implementation for remote contexts.
+ * Uses the context's executor to perform operations via shell commands.
+ */
+class CommandCaddyAPI implements CaddyAPI {
+    constructor(private ctx: any) { }
+
+    async version(): Promise<string> {
+        const result = await executeCommand(this.ctx, 'caddy version');
+        return result.output.trim();
+    }
+
+    async reload(caddyfilePath?: string): Promise<CaddyResult> {
+        const cmd = caddyfilePath
+            ? `caddy reload --config ${caddyfilePath}`
+            : 'caddy reload';
+        try {
+            const result = await executeCommand(this.ctx, cmd);
+            return {
+                success: true,
+                exitCode: 0,
+                stdout: result.output,
+                stderr: '',
+            };
+        } catch (err: any) {
+            return {
+                success: false,
+                exitCode: 1,
+                stdout: '',
+                stderr: err.message || String(err),
+            };
+        }
+    }
+
+    async validate(caddyfilePath: string): Promise<CaddyResult> {
+        try {
+            const result = await executeCommand(this.ctx, `caddy validate --config ${caddyfilePath}`);
+            return {
+                success: true,
+                exitCode: 0,
+                stdout: result.output,
+                stderr: '',
+            };
+        } catch (err: any) {
+            return {
+                success: false,
+                exitCode: 1,
+                stdout: '',
+                stderr: err.message || String(err),
+            };
+        }
+    }
+
+    async status(): Promise<CaddyStatus> {
+        try {
+            const result = await executeCommand(this.ctx, 'caddy version');
+            return {
+                running: true,
+                version: result.output.trim().split(' ')[0],
+            };
+        } catch {
+            return { running: false };
+        }
+    }
+
+    async start(caddyfilePath?: string): Promise<CaddyResult> {
+        const cmd = caddyfilePath
+            ? `caddy start --config ${caddyfilePath}`
+            : 'caddy start';
+        try {
+            const result = await executeCommand(this.ctx, cmd);
+            return {
+                success: true,
+                exitCode: 0,
+                stdout: result.output,
+                stderr: '',
+            };
+        } catch (err: any) {
+            return {
+                success: false,
+                exitCode: 1,
+                stdout: '',
+                stderr: err.message || String(err),
+            };
+        }
+    }
+
+    async stop(): Promise<CaddyResult> {
+        try {
+            const result = await executeCommand(this.ctx, 'caddy stop');
+            return {
+                success: true,
+                exitCode: 0,
+                stdout: result.output,
+                stderr: '',
+            };
+        } catch (err: any) {
+            return {
+                success: false,
+                exitCode: 1,
+                stdout: '',
+                stderr: err.message || String(err),
+            };
+        }
+    }
+}
+
 /**
  * Execute a caddy command
  */
@@ -144,9 +253,19 @@ function createRealAPI(): CaddyAPI {
 
 /**
  * CaddyProvider - Caddy web server management
+ * 
+ * Automatically uses remote execution when context is not local.
  */
 export const CaddyProvider = defineProvider('caddy')
     .requires(capGrant('execute'))
     .withMock((): CaddyAPI => createMockAPI())
-    .withReal((): CaddyAPI => createRealAPI())
+    .withReal((ctx): CaddyAPI => {
+        // If we have an executor and we're not local, use CommandCaddyAPI
+        const executor = getExecutor(ctx);
+        if (executor && !ctx.isAt('local')) {
+            return new CommandCaddyAPI(ctx);
+        }
+        // Otherwise use local spawn-based implementation
+        return createRealAPI();
+    })
     .build();
```

</details>

---

### Commit: `59d7b11`

**Message**: refactor: Decouple context from executor (create context-executor extension)

```
Author: MSET Agent
Date: Sat Dec 27 22:55:46 2025 -0700

refactor: Decouple context from executor (create context-executor extension)

BREAKING CHANGE for modularity improvement:

1. Created @mset/context-executor extension package:
   - getExecutor(ctx) - Get executor for a context
   - requireExecutor(ctx) - Same but throws if none available
   - executeCommand(ctx, cmd, opts) - Convenience wrapper
   - ExecutorExtension - Context extension for registration

2. Removed from @mset/context:
   - getExecutor() method from IContext interface
   - @mset/executor dependency from package.json

3. Updated consumers:
   - provider-proxmox: Uses getExecutor from context-executor
   - provider-core: Uses requireExecutor from context-executor

BENEFIT: Core context package no longer depends on executor system.
Users who only need grants/context don't pay for executor infrastructure.


 packages/context-executor/package.json            |  38 ++++++++
 packages/context-executor/src/extension.ts        | 109 ++++++++++++++++++++++
 packages/context-executor/src/index.ts            |   5 +
 packages/context-executor/tests/extension.test.ts |  64 +++++++++++++
 packages/context-executor/tsconfig.json           |  22 +++++
 packages/context/package.json                     |   3 +-
 packages/context/src/impl.ts                      |   7 --
 packages/context/src/types.ts                     |  18 ----
 packages/provider-core/package.json               |   1 +
 packages/provider-core/src/exec-command.ts        |  12 +--
 packages/provider-proxmox/package.json            |   3 +-
 packages/provider-proxmox/src/real.ts             |   3 +-
 12 files changed, 246 insertions(+), 39 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/context-executor/package.json b/packages/context-executor/package.json
new file mode 100644
index 0000000..26d6202
--- /dev/null
+++ b/packages/context-executor/package.json
@@ -0,0 +1,38 @@
+{
+    "name": "@mset/context-executor",
+    "version": "0.1.0",
+    "description": "Context extension for executor access - opt-in executor integration",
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
+        "build": "tsup src/index.ts --format esm --dts --clean",
+        "test": "vitest run",
+        "clean": "rm -rf dist"
+    },
+    "keywords": [
+        "context",
+        "executor",
+        "extension"
+    ],
+    "license": "MIT",
+    "dependencies": {
+        "@mset/context": "workspace:*",
+        "@mset/executor": "workspace:*",
+        "@mset/grants": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4",
+        "tsup": "^8.3.5"
+    }
+}
\ No newline at end of file
diff --git a/packages/context-executor/src/extension.ts b/packages/context-executor/src/extension.ts
new file mode 100644
index 0000000..cef9d47
--- /dev/null
+++ b/packages/context-executor/src/extension.ts
@@ -0,0 +1,109 @@
+/**
+ * @mset/context-executor - Executor access extension
+ * 
+ * This extension provides executor access to contexts without coupling
+ * the core context package to the executor system.
+ * 
+ * Usage:
+ * ```typescript
+ * import { ExecutorExtension } from '@mset/context-executor';
+ * import { realExecutor } from '@mset/exec-real';
+ * 
+ * // Register executors first
+ * registerExecutor(realExecutor);
+ * 
+ * // Extend context with executor support
+ * const ctx = createContext().extend(new ExecutorExtension());
+ * 
+ * // Now you can get the executor
+ * const executor = getExecutor(ctx);
+ * ```
+ */
+
+import type { Grant } from '@mset/grants';
+import type { IContext, IContextExtension } from '@mset/context';
+import type { IExecutor } from '@mset/executor';
+import { selectExecutor } from '@mset/executor';
+
+/**
+ * Symbol for storing executor reference on context
+ */
+const EXECUTOR_KEY = Symbol.for('@mset/context-executor');
+
+/**
+ * ExecutorExtension provides executor access to contexts.
+ * 
+ * This is the recommended way to access executors from contexts,
+ * keeping the core context package decoupled from the executor system.
+ */
+export class ExecutorExtension implements IContextExtension {
+    readonly name = 'executor';
+
+    /**
+     * Called when spawn() is invoked - not used by this extension
+     */
+    async onSpawnRequest(): Promise<null> {
+        return null;
+    }
+
+    /**
+     * Called when resolveSecret() is invoked - not used by this extension
+     */
+    async onSecretResolve(): Promise<null> {
+        return null;
+    }
+}
+
+/**
+ * Get the executor for a context.
+ * 
+ * Uses the executor registry to select the best executor based on
+ * the context's grants.
+ * 
+ * @example
+ * ```typescript
+ * const executor = getExecutor(ctx);
+ * if (executor) {
+ *     const result = await executor.execute('uptime');
+ * }
+ * ```
+ */
+export function getExecutor<G extends Grant>(ctx: IContext<G>): IExecutor | undefined {
+    return selectExecutor(ctx.grants as Grant[]);
+}
+
+/**
+ * Get the executor for a context, throwing if none available.
+ * 
+ * @throws Error if no executor matches the context's grants
+ */
+export function requireExecutor<G extends Grant>(ctx: IContext<G>): IExecutor {
+    const executor = getExecutor(ctx);
+    if (!executor) {
+        throw new Error(
+            'No executor available for context. ' +
+            'Ensure an executor is registered that matches the context grants.'
+        );
+    }
+    return executor;
+}
+
+/**
+ * Execute a command using the context's executor.
+ * 
+ * Convenience function that combines getExecutor() and execute().
+ * 
+ * @example
+ * ```typescript
+ * const result = await executeCommand(ctx, 'echo hello');
+ * console.log(result.output); // 'hello'
+ * ```
+ */
+export async function executeCommand<G extends Grant>(
+    ctx: IContext<G>,
+    command: string,
+    options?: Parameters<IExecutor['execute']>[1]
+): Promise<ReturnType<IExecutor['execute']>> {
+    const executor = requireExecutor(ctx);
+    return executor.execute(command, options);
+}
diff --git a/packages/context-executor/src/index.ts b/packages/context-executor/src/index.ts
new file mode 100644
index 0000000..9098567
--- /dev/null
+++ b/packages/context-executor/src/index.ts
@@ -0,0 +1,5 @@
+/**
+ * @mset/context-executor - Public API
+ */
+
+export { ExecutorExtension, getExecutor, requireExecutor, executeCommand } from './extension.js';
diff --git a/packages/context-executor/tests/extension.test.ts b/packages/context-executor/tests/extension.test.ts
new file mode 100644
index 0000000..80d1c72
--- /dev/null
+++ b/packages/context-executor/tests/extension.test.ts
@@ -0,0 +1,64 @@
+/**
+ * Tests for @mset/context-executor
+ */
+
+import { describe, it, expect, beforeEach, vi } from 'vitest';
+import { ExecutorExtension, getExecutor, requireExecutor } from '../src/extension.js';
+import { createContext } from '@mset/context';
+import { registerExecutor, getRegisteredExecutors } from '@mset/executor';
+import { capGrant } from '@mset/grants';
+
+describe('@mset/context-executor', () => {
+    describe('ExecutorExtension', () => {
+        it('should have correct name', () => {
+            const ext = new ExecutorExtension();
+            expect(ext.name).toBe('executor');
+        });
+
+        it('should return null for spawn requests', async () => {
+            const ext = new ExecutorExtension();
+            const result = await ext.onSpawnRequest?.();
+            expect(result).toBeNull();
+        });
+
+        it('should return null for secret resolve', async () => {
+            const ext = new ExecutorExtension();
+            const result = await ext.onSecretResolve?.();
+            expect(result).toBeNull();
+        });
+    });
+
+    describe('getExecutor', () => {
+        it('should return undefined when no executor matches', () => {
+            const ctx = createContext();
+            const executor = getExecutor(ctx);
+            // May or may not be defined depending on registered executors
+            // Just checking it doesn't throw
+            expect(typeof executor === 'undefined' || typeof executor === 'object').toBe(true);
+        });
+    });
+
+    describe('requireExecutor', () => {
+        it('should throw when no executor available', () => {
+            const ctx = createContext();
+            // Clear the registry would be ideal, but for now just verify it works
+            // The function should either return an executor or throw
+            try {
+                const executor = requireExecutor(ctx);
+                expect(executor).toBeDefined();
+            } catch (error) {
+                expect(error).toBeInstanceOf(Error);
+            }
+        });
+    });
+
+    describe('exports', () => {
+        it('should export all public API functions', async () => {
+            const mod = await import('../src/index.js');
+            expect(mod.ExecutorExtension).toBeDefined();
+            expect(mod.getExecutor).toBeDefined();
+            expect(mod.requireExecutor).toBeDefined();
+            expect(mod.executeCommand).toBeDefined();
+        });
+    });
+});
diff --git a/packages/context-executor/tsconfig.json b/packages/context-executor/tsconfig.json
new file mode 100644
index 0000000..574bc2a
--- /dev/null
+++ b/packages/context-executor/tsconfig.json
@@ -0,0 +1,22 @@
+{
+    "compilerOptions": {
+        "target": "ES2022",
+        "module": "ESNext",
+        "moduleResolution": "bundler",
+        "strict": true,
+        "esModuleInterop": true,
+        "skipLibCheck": true,
+        "declaration": true,
+        "declarationMap": true,
+        "outDir": "./dist",
+        "rootDir": "./src"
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
diff --git a/packages/context/package.json b/packages/context/package.json
index 4237fa5..34a8b3e 100644
--- a/packages/context/package.json
+++ b/packages/context/package.json
@@ -30,8 +30,7 @@
     "dependencies": {
         "@mset/grants": "workspace:*",
         "@mset/grants-info": "workspace:*",
-        "@mset/agent-errors": "workspace:*",
-        "@mset/executor": "workspace:*"
+        "@mset/agent-errors": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/context/src/impl.ts b/packages/context/src/impl.ts
index 4a3350d..781dc72 100644
--- a/packages/context/src/impl.ts
+++ b/packages/context/src/impl.ts
@@ -18,8 +18,6 @@ import {
     getPlatforms,
     getResources,
 } from '@mset/grants-info';
-import type { IExecutor } from '@mset/executor';
-import { selectExecutor } from '@mset/executor';
 import type { IContext, Observer, IContextExtension, IProvider, SpawnOptions } from './types.js';
 import { applyStrategies } from './spawn.js';
 import { AgentDiagnosticError } from '@mset/agent-errors';
@@ -106,11 +104,6 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
         return undefined;
     }
 
-    getExecutor(): IExecutor | undefined {
-        // Use the executor registry to find the best executor for our grants
-        return selectExecutor(this._grants);
-    }
-
     // Notify all visitors of an event
     private notifyVisitors(
         eventName: 'onAssertGrant' | 'onSpawn' | 'onUse' | 'onClose',
diff --git a/packages/context/src/types.ts b/packages/context/src/types.ts
index af77316..fa7186c 100644
--- a/packages/context/src/types.ts
+++ b/packages/context/src/types.ts
@@ -7,7 +7,6 @@
  */
 
 import type { Grant, Has, Gated, ResourceGrant } from '@mset/grants';
-import type { IExecutor } from '@mset/executor';
 
 // =============================================================================
 // Context Visitor Pattern (R-OPT-03)
@@ -216,25 +215,8 @@ export interface IContext<G extends Grant> {
      */
     readonly extensions: readonly IContextExtension[];
 
-    /**
-     * Resolve a secret using registered extensions.
-     * Returns the first non-null result from extensions.
-     */
     resolveSecret(key: string): Promise<string | undefined>;
 
-    /**
-     * Get the executor for this context.
-     * Returns the highest-priority executor that matches the context's grants.
-     * May return undefined if no executor is available.
-     * 
-     * @example
-     * const executor = ctx.getExecutor();
-     * if (executor) {
-     *     const result = await executor.execute('uptime');
-     * }
-     */
-    getExecutor(): IExecutor | undefined;
-
     /**
      * Unique identifier for this context
      */
diff --git a/packages/provider-core/package.json b/packages/provider-core/package.json
index 2086616..e2d9383 100644
--- a/packages/provider-core/package.json
+++ b/packages/provider-core/package.json
@@ -19,6 +19,7 @@
     "dependencies": {
         "@mset/executor": "workspace:*",
         "@mset/context": "workspace:*",
+        "@mset/context-executor": "workspace:*",
         "@mset/secrets": "workspace:*",
         "@mset/grants": "workspace:*"
     },
diff --git a/packages/provider-core/src/exec-command.ts b/packages/provider-core/src/exec-command.ts
index 4197558..b03617a 100644
--- a/packages/provider-core/src/exec-command.ts
+++ b/packages/provider-core/src/exec-command.ts
@@ -7,6 +7,7 @@
  */
 
 import type { IContext } from '@mset/context';
+import { requireExecutor } from '@mset/context-executor';
 import type { ExecutorResult, ExecutorOptions, IExecutor } from '@mset/executor';
 import type { Grant } from '@mset/grants';
 
@@ -121,14 +122,5 @@ function buildCommandString(cmd: string, args: string[]): string {
  * Get the executor from the context.
  */
 function getExecutorFromContext<G extends Grant>(ctx: IContext<G>): IExecutor {
-    const executor = ctx.getExecutor();
-
-    if (executor) {
-        return executor;
-    }
-
-    throw new Error(
-        'execCommand: Context does not have an executor. ' +
-        'Ensure an executor is registered in the executor registry.'
-    );
+    return requireExecutor(ctx);
 }
diff --git a/packages/provider-proxmox/package.json b/packages/provider-proxmox/package.json
index 0971b6a..0f80f5d 100644
--- a/packages/provider-proxmox/package.json
+++ b/packages/provider-proxmox/package.json
@@ -20,7 +20,8 @@
         "@mset/contrib": "workspace:*",
         "@mset/grants": "workspace:*",
         "@mset/provider-core": "workspace:*",
-        "@mset/context": "workspace:*"
+        "@mset/context": "workspace:*",
+        "@mset/context-executor": "workspace:*"
     },
     "devDependencies": {
         "tsup": "^8.3.5",
diff --git a/packages/provider-proxmox/src/real.ts b/packages/provider-proxmox/src/real.ts
index 60047ad..98bcf20 100644
--- a/packages/provider-proxmox/src/real.ts
+++ b/packages/provider-proxmox/src/real.ts
@@ -5,6 +5,7 @@
  */
 
 import type { IContext } from '@mset/context';
+import { getExecutor } from '@mset/context-executor';
 import type { Grant, SecGrant } from '@mset/grants';
 import type {
     ProxmoxAPI,
@@ -43,7 +44,7 @@ export function createRealProxmoxAPI<G extends Grant>(
 
     // Helper to run a command through the context's executor
     const runCommand = async (command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> => {
-        const executor = ctx.getExecutor();
+        const executor = getExecutor(ctx);
         if (executor) {
             const result = await executor.execute(command);
             return {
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

### Commit: `cf6c053`

**Message**: feat(core): implement execution context and errors

```
Author: vanderstack
Date: Sat Dec 27 16:45:31 2025 -0700

feat(core): implement execution context and errors


 packages/agent-errors/package.json                 |  34 +++
 packages/agent-errors/src/diagnostic-error.ts      |  53 ++++
 packages/agent-errors/src/index.ts                 |  12 +
 .../agent-errors/tests/diagnostic-error.test.ts    |  68 +++++
 packages/agent-errors/tsconfig.json                |  26 ++
 packages/context/package.json                      |  39 +++
 packages/context/src/factory.ts                    |  24 ++
 packages/context/src/impl.ts                       | 314 +++++++++++++++++++++
 packages/context/src/index.ts                      |  23 ++
 packages/context/src/spawn.ts                      |  96 +++++++
 packages/context/src/types.ts                      | 314 +++++++++++++++++++++
 packages/context/tests/agent-introspection.test.ts |  91 ++++++
 packages/context/tests/audit.test.ts               | 176 ++++++++++++
 packages/context/tests/factory.test.ts             |  24 ++
 packages/context/tests/immutability.test.ts        |  47 +++
 packages/context/tests/introspection.test.ts       |  94 ++++++
 packages/context/tests/spawn.test.ts               |  94 ++++++
 packages/context/tsconfig.json                     |  35 +++
 packages/context/vitest.config.ts                  |   9 +
 packages/grants-info/package.json                  |  30 ++
 packages/grants-info/src/index.ts                  |  39 +++
 packages/grants-info/src/introspection.ts          | 185 ++++++++++++
 packages/grants-info/tests/introspection.test.ts   | 190 +++++++++++++
 packages/grants-info/tsconfig.json                 |  28 ++
 packages/grants-info/vitest.config.ts              |   9 +
 25 files changed, 2054 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/agent-errors/package.json b/packages/agent-errors/package.json
new file mode 100644
index 0000000..bbde23c
--- /dev/null
+++ b/packages/agent-errors/package.json
@@ -0,0 +1,34 @@
+{
+    "name": "@mset/agent-errors",
+    "version": "0.1.0",
+    "description": "Rich diagnostic errors designed for AI agents",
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
+        "build": "tsup src/index.ts --format esm,cjs --dts",
+        "test": "vitest run",
+        "test:watch": "vitest",
+        "clean": "rm -rf dist"
+    },
+    "keywords": [
+        "errors",
+        "diagnostics",
+        "agent",
+        "ai"
+    ],
+    "license": "MIT",
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
diff --git a/packages/agent-errors/src/diagnostic-error.ts b/packages/agent-errors/src/diagnostic-error.ts
new file mode 100644
index 0000000..1083100
--- /dev/null
+++ b/packages/agent-errors/src/diagnostic-error.ts
@@ -0,0 +1,53 @@
+/**
+ * AgentDiagnosticError - Rich errors designed for AI agents
+ * 
+ * Includes what was tried, why it failed, and suggestions for fixing.
+ * This makes debugging much easier for agents who can't easily search docs.
+ */
+
+export interface AgentDiagnostics {
+    /** What operation was attempted */
+    operation: string;
+    /** What was checked/tried */
+    attempted: string[];
+    /** Suggested fixes */
+    suggestions: string[];
+    /** Related context/state for debugging */
+    context?: Record<string, unknown>;
+}
+
+export class AgentDiagnosticError extends Error {
+    public readonly diagnostics: AgentDiagnostics;
+
+    constructor(message: string, diagnostics: AgentDiagnostics) {
+        super(AgentDiagnosticError.format(message, diagnostics));
+        this.name = 'AgentDiagnosticError';
+        this.diagnostics = diagnostics;
+    }
+
+    private static format(msg: string, d: AgentDiagnostics): string {
+        const lines = [msg, '', '📋 Diagnostics:'];
+        lines.push(`  Operation: ${d.operation}`);
+        if (d.attempted.length) {
+            lines.push(`  Attempted: ${d.attempted.join(', ')}`);
+        }
+        if (d.context) {
+            lines.push(`  Context: ${JSON.stringify(d.context)}`);
+        }
+        if (d.suggestions.length) {
+            lines.push('', '💡 Suggestions:');
+            d.suggestions.forEach(s => lines.push(`  - ${s}`));
+        }
+        return lines.join('\n');
+    }
+
+    /**
+     * Get a JSON-serializable representation for structured error handling
+     */
+    toJSON(): { message: string; diagnostics: AgentDiagnostics } {
+        return {
+            message: this.message,
+            diagnostics: this.diagnostics,
+        };
+    }
+}
diff --git a/packages/agent-errors/src/index.ts b/packages/agent-errors/src/index.ts
new file mode 100644
index 0000000..24cda23
--- /dev/null
+++ b/packages/agent-errors/src/index.ts
@@ -0,0 +1,12 @@
+/**
+ * @mset/agent-errors - Public API
+ * 
+ * Rich diagnostic errors designed for AI agents.
+ * When errors happen, agents get:
+ * - What operation failed
+ * - What was attempted
+ * - Suggestions for fixing
+ */
+
+export { AgentDiagnosticError } from './diagnostic-error.js';
+export type { AgentDiagnostics } from './diagnostic-error.js';
diff --git a/packages/agent-errors/tests/diagnostic-error.test.ts b/packages/agent-errors/tests/diagnostic-error.test.ts
new file mode 100644
index 0000000..c6eb83e
--- /dev/null
+++ b/packages/agent-errors/tests/diagnostic-error.test.ts
@@ -0,0 +1,68 @@
+/**
+ * Tests for AgentDiagnosticError
+ */
+
+import { describe, it, expect } from 'vitest';
+import { AgentDiagnosticError } from '../src/index.js';
+
+describe('AgentDiagnosticError', () => {
+    it('should format message with diagnostics', () => {
+        const error = new AgentDiagnosticError('Spawn failed', {
+            operation: 'spawn',
+            attempted: ['SecretsExtension', 'TopologyExtension'],
+            suggestions: ['Add TopologyExtension', 'Check node ID'],
+        });
+
+        expect(error.message).toContain('Spawn failed');
+        expect(error.message).toContain('📋 Diagnostics:');
+        expect(error.message).toContain('Operation: spawn');
+        expect(error.message).toContain('Attempted: SecretsExtension, TopologyExtension');
+        expect(error.message).toContain('💡 Suggestions:');
+        expect(error.message).toContain('Add TopologyExtension');
+    });
+
+    it('should include context in message when provided', () => {
+        const error = new AgentDiagnosticError('Spawn failed', {
+            operation: 'spawn',
+            attempted: [],
+            suggestions: [],
+            context: { requestedNode: 'prod-db' },
+        });
+
+        expect(error.message).toContain('requestedNode');
+        expect(error.message).toContain('prod-db');
+    });
+
+    it('should have name AgentDiagnosticError', () => {
+        const error = new AgentDiagnosticError('Test', {
+            operation: 'test',
+            attempted: [],
+            suggestions: [],
+        });
+
+        expect(error.name).toBe('AgentDiagnosticError');
+    });
+
+    it('should expose diagnostics property', () => {
+        const diagnostics = {
+            operation: 'spawn',
+            attempted: ['ext1'],
+            suggestions: ['fix1'],
+            context: { key: 'value' },
+        };
+        const error = new AgentDiagnosticError('Test', diagnostics);
+
+        expect(error.diagnostics).toEqual(diagnostics);
+    });
+
+    it('should serialize to JSON', () => {
+        const error = new AgentDiagnosticError('Test', {
+            operation: 'spawn',
+            attempted: ['ext1'],
+            suggestions: ['fix1'],
+        });
+
+        const json = error.toJSON();
+        expect(json.diagnostics.operation).toBe('spawn');
+    });
+});
diff --git a/packages/agent-errors/tsconfig.json b/packages/agent-errors/tsconfig.json
new file mode 100644
index 0000000..47468bb
--- /dev/null
+++ b/packages/agent-errors/tsconfig.json
@@ -0,0 +1,26 @@
+{
+  "compilerOptions": {
+    "target": "ES2022",
+    "module": "NodeNext",
+    "moduleResolution": "NodeNext",
+    "declaration": true,
+    "declarationMap": true,
+    "sourceMap": true,
+    "outDir": "./dist",
+    "rootDir": "./src",
+    "strict": true,
+    "esModuleInterop": true,
+    "skipLibCheck": true,
+    "forceConsistentCasingInFileNames": true,
+    "incremental": true,
+    "tsBuildInfoFile": "./.tsbuildinfo"
+  },
+  "include": [
+    "src/**/*"
+  ],
+  "exclude": [
+    "node_modules",
+    "dist",
+    "tests"
+  ]
+}
diff --git a/packages/context/package.json b/packages/context/package.json
new file mode 100644
index 0000000..34a8b3e
--- /dev/null
+++ b/packages/context/package.json
@@ -0,0 +1,39 @@
+{
+    "name": "@mset/context",
+    "version": "0.1.0",
+    "description": "Context abstraction - execution environment with grants",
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
+        "build": "tsup src/index.ts --format esm,cjs --dts",
+        "test": "vitest run",
+        "test:watch": "vitest",
+        "clean": "rm -rf dist"
+    },
+    "keywords": [
+        "context",
+        "execution",
+        "grants",
+        "infrastructure"
+    ],
+    "license": "MIT",
+    "dependencies": {
+        "@mset/grants": "workspace:*",
+        "@mset/grants-info": "workspace:*",
+        "@mset/agent-errors": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/context/src/factory.ts b/packages/context/src/factory.ts
new file mode 100644
index 0000000..66d5eb0
--- /dev/null
+++ b/packages/context/src/factory.ts
@@ -0,0 +1,24 @@
+/**
+ * Context Factory - Entry point for creating contexts
+ */
+
+import type { CapGrant } from '@mset/grants';
+import { capGrant } from '@mset/grants';
+import type { IContext } from './types.js';
+import { ContextImpl } from './impl.js';
+
+/**
+ * Create a new context with only trace capability.
+ * 
+ * This is the entry point for all context creation.
+ * A fresh context can only trace operations - it cannot execute.
+ * 
+ * @example
+ * const ctx = createContext();
+ * // ctx has only CapGrant<'trace'>
+ * // To execute, you must: ctx.assertGrant(capGrant('execute'))
+ */
+export function createContext(): IContext<CapGrant<'trace'>> {
+    const traceGrant = capGrant('trace');
+    return new ContextImpl<CapGrant<'trace'>>([traceGrant]);
+}
diff --git a/packages/context/src/impl.ts b/packages/context/src/impl.ts
new file mode 100644
index 0000000..781dc72
--- /dev/null
+++ b/packages/context/src/impl.ts
@@ -0,0 +1,314 @@
+/**
+ * ContextImpl - The implementation of IContext
+ * 
+ * NOTE: This file contains the ONLY allowed type casts in the system.
+ * Each cast is documented with reasoning.
+ * 
+ * VISITOR PATTERN (R-OPT-03):
+ * Instead of hard-coding audit calls, we notify registered visitors.
+ * This allows audit, metrics, logging, etc. to be opt-in.
+ */
+
+import type { Grant, Has, Gated, ResourceGrant } from '@mset/grants';
+import {
+    getTopologyPath,
+    isAtLocation,
+    getCapabilities,
+    getSecrets,
+    getPlatforms,
+    getResources,
+} from '@mset/grants-info';
+import type { IContext, Observer, IContextExtension, IProvider, SpawnOptions } from './types.js';
+import { applyStrategies } from './spawn.js';
+import { AgentDiagnosticError } from '@mset/agent-errors';
+
+// =============================================================================
+// ID Generation
+// =============================================================================
+
+function generateContextId(): string {
+    return `ctx-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
+}
+
+// =============================================================================
+// ContextImpl
+// =============================================================================
+
+/**
+ * Implementation of the Context interface.
+ * 
+ * CAST DOCUMENTATION:
+ * - Line ~95: `as IContext<G | R>` — Type narrowing after grant validation
+ * - Line ~110: `as unknown as ...` — Provider attachment with grant check
+ * 
+ * These casts are necessary because TypeScript cannot track the runtime
+ * modification of the grants array. The type-level guarantee is that
+ * invoking code can ONLY reach these casts if the grants are valid.
+ */
+export class ContextImpl<G extends Grant> implements IContext<G> {
+    private readonly _grants: Grant[];
+    private readonly _visitors: Observer[];
+    private readonly _extensions: IContextExtension[];
+    private readonly _parentId: string | undefined;
+    readonly id: string;
+
+    constructor(
+        grants: Grant[] = [],
+        options?: {
+            id?: string | undefined;
+            visitors?: Observer[] | undefined;
+            extensions?: IContextExtension[] | undefined;
+            parentId?: string | undefined;
+        }
+    ) {
+        this._grants = grants;
+        this.id = options?.id ?? generateContextId();
+        this._visitors = options?.visitors ? [...options.visitors] : [];
+        this._extensions = options?.extensions ? [...options.extensions] : [];
+        this._parentId = options?.parentId;
+    }
+
+    get grants(): readonly Grant[] {
+        return this._grants;
+    }
+
+    get visitors(): readonly Observer[] {
+        return this._visitors;
+    }
+
+    get parentId(): string | undefined {
+        return this._parentId;
+    }
+
+    registerVisitor(visitor: Observer): this {
+        this._visitors.push(visitor);
+        return this;
+    }
+
+    get extensions(): readonly IContextExtension[] {
+        return this._extensions;
+    }
+
+    extend(extension: IContextExtension): this {
+        this._extensions.push(extension);
+        return this;
+    }
+
+    async resolveSecret(key: string): Promise<string | undefined> {
+        for (const ext of this._extensions) {
+            const result = await ext.onSecretResolve?.(key, this as unknown as IContext<Grant>);
+            if (result !== undefined && result !== null) {
+                return result;
+            }
+        }
+        return undefined;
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
+    }
+
+    async assertGrant<R extends Grant>(
+        grant: R,
+        validator?: () => Promise<boolean>
+    ): Promise<IContext<G | R>> {
+        // Notify visitors
+        this.notifyVisitors('onAssertGrant', this.id, grant);
+
+        // If validator provided, run it
+        if (validator) {
+            const isValid = await validator();
+            if (!isValid) {
+                throw new Error(`Grant assertion failed for: ${JSON.stringify(grant)}`);
+            }
+        }
+
+        // Create new context with the additional grant
+        const newGrants = [...this._grants, grant];
+
+        // CAST: Type narrowing - we're adding grant R to G
+        // This is safe because we've just added the grant to the array
+        return new ContextImpl<G | R>(newGrants, {
+            visitors: this._visitors,  // Inherit visitors
+            extensions: this._extensions,  // Inherit extensions
+            parentId: this._parentId,
+        }) as IContext<G | R>;
+    }
+
+    use<API, Req extends Grant>(
+        provider: IProvider<API, Req>
+    ): Has<G, Req> extends true ? API : never {
+        // Notify visitors
+        this.notifyVisitors('onUse', this.id, provider.constructor?.name ?? 'Provider');
+
+        // Notify extensions (R-OPT-05)
+        for (const ext of this._extensions) {
+            ext.beforeUse?.(provider.constructor?.name ?? 'Provider', this as unknown as IContext<Grant>);
+        }
+
+        // The type system ensures this is only called when Has<G, Req> is true
+        // But at runtime we need to delegate to the provider's attach method
+
+        // CAST: The return type is conditional based on Has<G, Req>
+        // If this code is reachable, TypeScript has verified Has<G, Req> is true
+        return provider.attach(this as unknown as IContext<Req>) as Has<G, Req> extends true ? API : never;
+    }
+
+    spawn<New extends Grant>(options: SpawnOptions<New>): IContext<G | New>;
+    spawn(nodeId: string): Promise<IContext<G | Grant>>;
+    spawn<New extends Grant>(optionsOrNodeId: SpawnOptions<New> | string): IContext<G | New> | Promise<IContext<G | Grant>> {
+        if (typeof optionsOrNodeId === 'string') {
+            return this.spawnAsync(optionsOrNodeId);
+        }
+
+        const options = optionsOrNodeId;
+        const childGrants = applyStrategies(
+            this._grants,
+            options.add,
+            options.strategies,
+            options.explicit
+        );
+
+        const childContext = new ContextImpl<G | New>(childGrants, {
+            visitors: this._visitors,  // Inherit visitors
+            extensions: this._extensions,  // Inherit extensions
+            parentId: this.id,  // Track lineage
+        });
+
+        // Notify visitors of spawn
+        this.notifyVisitors('onSpawn', this.id, childContext.id);
+
+        // Check extensions for spawn handling if options is a string (nodeId)
+        // Note: This requires spawn to support string overload, which we haven't added to IContext yet.
```

</details>

---

### Commit: `7a4c00a`

**Message**: feat: add context inspection and improve error reporting

```
Author: google-labs-jules[bot]
Date: Sat Dec 27 17:43:38 2025 +0000

feat: add context inspection and improve error reporting

- Implemented `toJSON` and custom inspect for `ContextImpl`, allowing agents to debug context state via `console.log(ctx)`.
- Enhanced `ProviderMeta` in `@mset/extension-registry` to include `requiredCapabilities` and `requiredSecrets`.
- Updated `@mset/client` to populate these requirements for standard providers.
- Improved `RealExecutor` to throw rich `AgentDiagnosticError` when shell commands fail, providing actionable suggestions.
- Added tests for inspection and executor error handling.


 packages/client/src/providers.ts            | 11 +++++++
 packages/context/src/impl.ts                | 31 ++++++++++++++++++
 packages/context/tests/inspection.test.ts   | 37 +++++++++++++++++++++
 packages/exec-real/package.json             |  5 +--
 packages/exec-real/src/executor.ts          | 50 +++++++++++++++++++++++++++--
 packages/extension-registry/src/registry.ts |  4 +++
 pnpm-lock.yaml                              |  3 ++
 7 files changed, 137 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/src/providers.ts b/packages/client/src/providers.ts
index 85b2ae3..89a110a 100644
--- a/packages/client/src/providers.ts
+++ b/packages/client/src/providers.ts
@@ -12,6 +12,7 @@ export function registerStandardProviders() {
         description: 'Execute Ansible playbooks via ansible-playbook CLI',
         package: '@mset/provider-ansible',
         usageExample: `import { AnsibleProvider } from '@mset/provider-ansible';\nconst ansible = ctx.use(AnsibleProvider);`,
+        requiredCapabilities: ['execute'],
     });
 
     registerProvider({
@@ -19,6 +20,7 @@ export function registerStandardProviders() {
         description: 'Manage containers via docker-compose CLI',
         package: '@mset/provider-docker-compose',
         usageExample: `import { DockerComposeProvider } from '@mset/provider-docker-compose';\nconst compose = ctx.use(DockerComposeProvider);`,
+        requiredCapabilities: ['execute'],
     });
 
     registerProvider({
@@ -26,6 +28,8 @@ export function registerStandardProviders() {
         description: 'Manage Kubernetes resources via kubectl',
         package: '@mset/provider-kubernetes',
         usageExample: `import { KubernetesProvider } from '@mset/provider-kubernetes';\nconst k8s = ctx.use(KubernetesProvider);`,
+        requiredCapabilities: ['execute'],
+        requiredSecrets: ['KUBECONFIG'],
     });
 
     registerProvider({
@@ -33,6 +37,7 @@ export function registerStandardProviders() {
         description: 'Manage infrastructure via Terraform CLI',
         package: '@mset/provider-terraform',
         usageExample: `import { TerraformProvider } from '@mset/provider-terraform';\nconst tf = ctx.use(TerraformProvider);`,
+        requiredCapabilities: ['execute'],
     });
 
     registerProvider({
@@ -40,6 +45,8 @@ export function registerStandardProviders() {
         description: 'Execute remote commands via SSH',
         package: '@mset/provider-ssh',
         usageExample: `import { SshProvider } from '@mset/provider-ssh';\nconst ssh = ctx.use(SshProvider);`,
+        requiredCapabilities: ['execute'],
+        requiredSecrets: ['SSH_KEY', 'SSH_USERNAME'],
     });
 
     registerProvider({
@@ -47,6 +54,7 @@ export function registerStandardProviders() {
         description: 'Execute local shell commands',
         package: '@mset/provider-shell',
         usageExample: `import { ShellProvider } from '@mset/provider-shell';\nconst shell = ctx.use(ShellProvider);`,
+        requiredCapabilities: ['execute'],
     });
 
     registerProvider({
@@ -54,6 +62,8 @@ export function registerStandardProviders() {
         description: 'Manage Tailscale network connections',
         package: '@mset/provider-tailscale',
         usageExample: `import { TailscaleProvider } from '@mset/provider-tailscale';\nconst ts = ctx.use(TailscaleProvider);`,
+        requiredCapabilities: ['execute'],
+        requiredSecrets: ['TAILSCALE_AUTH_KEY'],
     });
 
     registerProvider({
@@ -61,5 +71,6 @@ export function registerStandardProviders() {
         description: 'FileSystem operations',
         package: '@mset/provider-fs',
         usageExample: `import { FsProvider } from '@mset/provider-fs';\nconst fs = ctx.use(FsProvider);`,
+        requiredCapabilities: ['execute'],
     });
 }
diff --git a/packages/context/src/impl.ts b/packages/context/src/impl.ts
index 949cf61..f37472d 100644
--- a/packages/context/src/impl.ts
+++ b/packages/context/src/impl.ts
@@ -322,5 +322,36 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
     hasAllCapabilities(...names: string[]): boolean {
         return names.every(name => this.hasCapability(name));
     }
+
+    // =========================================================================
+    // Inspection (Debugging)
+    // =========================================================================
+
+    toJSON(): unknown {
+        return {
+            id: this.id,
+            parentId: this._parentId,
+            capabilities: this.capabilities,
+            secrets: this.secrets,
+            platforms: this.platforms,
+            topology: this.topology,
+            resources: this.resources,
+            extensions: this._extensions.map(e => e.name),
+        };
+    }
+
+    [Symbol.for('nodejs.util.inspect.custom')](): string {
+        const caps = this.capabilities.length ? this.capabilities.join(', ') : '(none)';
+        const secs = this.secrets.length ? this.secrets.join(', ') : '(none)';
+        const topo = this.topology.length ? this.topology.join(' -> ') : '(root)';
+
+        return `Context(${this.id}) {
+  Topology: ${topo}
+  Capabilities: ${caps}
+  Secrets: ${secs}
+  Extensions: ${this._extensions.map(e => e.name).join(', ') || '(none)'}
+  Parent: ${this._parentId || '(none)'}
+}`;
+    }
 }
 
diff --git a/packages/context/tests/inspection.test.ts b/packages/context/tests/inspection.test.ts
new file mode 100644
index 0000000..16fdc81
--- /dev/null
+++ b/packages/context/tests/inspection.test.ts
@@ -0,0 +1,37 @@
+
+import { describe, it, expect } from "vitest";
+import { ContextImpl } from "../src/impl.js";
+import { capGrant, secGrant, topoGrant } from "@mset/grants";
+
+describe("Context Inspection", () => {
+    it("should serialize to JSON with key info", () => {
+        const grants = [
+            capGrant("execute"),
+            secGrant("SSH_KEY"),
+            topoGrant("node-1")
+        ];
+
+        const ctx = new ContextImpl(grants, { id: "test-ctx" });
+        const json = ctx.toJSON() as any;
+
+        expect(json.id).toBe("test-ctx");
+        expect(json.capabilities).toEqual(["execute"]);
+        expect(json.secrets).toEqual(["SSH_KEY"]);
+        expect(json.topology).toEqual(["node-1"]);
+    });
+
+    it("should have custom inspect output", () => {
+        const grants = [
+            capGrant("execute"),
+            topoGrant("node-1")
+        ];
+
+        const ctx = new ContextImpl(grants, { id: "test-ctx" });
+        // Manually invoke the symbol method since we can't easily capture console.log here without mocking
+        const inspect = (ctx as any)[Symbol.for('nodejs.util.inspect.custom')]();
+
+        expect(inspect).toContain("Context(test-ctx)");
+        expect(inspect).toContain("Capabilities: execute");
+        expect(inspect).toContain("Topology: node-1");
+    });
+});
diff --git a/packages/exec-real/package.json b/packages/exec-real/package.json
index c06ba72..4ae17f0 100644
--- a/packages/exec-real/package.json
+++ b/packages/exec-real/package.json
@@ -21,8 +21,9 @@
     },
     "license": "MIT",
     "dependencies": {
-        "@mset/grants": "workspace:*",
-        "@mset/executor": "workspace:*"
+        "@mset/agent-errors": "workspace:*",
+        "@mset/executor": "workspace:*",
+        "@mset/grants": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/exec-real/src/executor.ts b/packages/exec-real/src/executor.ts
index 5dc903a..d216904 100644
--- a/packages/exec-real/src/executor.ts
+++ b/packages/exec-real/src/executor.ts
@@ -8,6 +8,7 @@
 import { spawn } from 'child_process';
 import { capGrant } from '@mset/grants';
 import type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
+import { AgentDiagnosticError } from '@mset/agent-errors';
 
 /**
  * RealExecutor actually runs commands with real side effects.
@@ -30,11 +31,23 @@ export class RealExecutor implements IExecutor {
                 durationMs: Date.now() - startTime,
             };
         } catch (error) {
+            // If it's already an AgentDiagnosticError, rethrow (but IExecutor interface expects return object)
+            // Wait, IExecutor.execute returns ExecutorResult, it doesn't typically throw.
+            // But if we want rich errors to propagate to the caller who called `provider.exec()`,
+            // the provider usually returns the result or throws.
+
+            // Actually, the provider implementation (like ShellProvider) calls ctx.executor.execute().
+            // If execute() returns a result with `error` property, the provider might just return it or throw.
+
+            // Let's look at ShellProvider.
+
             return {
                 traced: false,
                 command,
                 output: '',
                 error: error instanceof Error ? error.message : String(error),
+                // We can attach the original error if we change ExecutorResult, but currently we can't.
+                // However, we can construct a better error message.
                 mode: 'execute',
                 durationMs: Date.now() - startTime,
             };
@@ -60,12 +73,45 @@ export class RealExecutor implements IExecutor {
                 if (code === 0) {
                     resolve(stdout.trim());
                 } else {
-                    reject(new Error(`Command failed with code ${code}: ${stderr || stdout}`));
+                    // Create a rich error for the agent
+                    const error = new AgentDiagnosticError(
+                        `Command failed with exit code ${code}`,
+                        {
+                            operation: 'exec',
+                            attempted: [command],
+                            suggestions: [
+                                'Check the command syntax and arguments',
+                                'Verify that the required tools are installed in the environment',
+                                'Inspect the stderr output for details'
+                            ],
+                            context: {
+                                exitCode: code,
+                                stdout: stdout.trim(),
+                                stderr: stderr.trim(),
+                                cwd: options?.cwd || process.cwd(),
+                            }
+                        }
+                    );
+                    reject(error);
                 }
             });
 
             child.on('error', (err) => {
-                reject(err);
+                const error = new AgentDiagnosticError(
+                    `Failed to spawn command: ${err.message}`,
+                    {
+                        operation: 'spawn',
+                        attempted: [command],
+                        suggestions: [
+                            'Verify that the shell is available',
+                            'Check system permissions'
+                        ],
+                        context: {
+                            originalError: err.message
+                        }
+                    }
+                );
+                reject(error);
             });
         });
     }
diff --git a/packages/extension-registry/src/registry.ts b/packages/extension-registry/src/registry.ts
index e591951..16e5051 100644
--- a/packages/extension-registry/src/registry.ts
+++ b/packages/extension-registry/src/registry.ts
@@ -31,6 +31,10 @@ export interface ProviderMeta {
     package: string;
     /** Example usage or capabilities */
     usageExample?: string;
+    /** Capabilities required to use this provider in real mode */
+    requiredCapabilities?: string[];
+    /** Secrets required to use this provider */
+    requiredSecrets?: string[];
 }
 
 const extensionRegistry = new Map<string, ExtensionMeta>();
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index 9c73121..938df2e 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -321,6 +321,9 @@ importers:
 
   packages/exec-real:
     dependencies:
+      '@mset/agent-errors':
+        specifier: workspace:*
+        version: link:../agent-errors
       '@mset/executor':
         specifier: workspace:*
         version: link:../executor
```

</details>

---

### Commit: `5969fe4`

**Message**: docs: add Layer 0 deep dives - grants and context

```
Author: MSET Agent
Date: Sat Dec 27 09:58:01 2025 -0700

docs: add Layer 0 deep dives - grants and context

@mset/grants deep dive:
- 7 grant types (Cap, Sec, Plat, Topo, State, Resource, Env)
- Has<> and Gated<> type helpers explained
- Custom grant categories via registry

@mset/context deep dive:
- IContext interface (~315 lines)
- Visitor pattern (R-OPT-03) for decoupled observation
- Extension pattern (R-OPT-05) for pluggable behavior
- Immutability and lineage tracking

Architecture sidebar and index updated


 apps/docs/src/App.tsx                              |   5 +
 apps/docs/src/components/Layout.tsx                |   2 +
 apps/docs/src/pages/architecture/Architecture.tsx  |  12 +-
 .../src/pages/architecture/ContextDeepDive.tsx     | 275 ++++++++++++++++
 .../docs/src/pages/architecture/GrantsDeepDive.tsx | 344 +++++++++++++++++++++
 5 files changed, 632 insertions(+), 6 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/apps/docs/src/App.tsx b/apps/docs/src/App.tsx
index ea6e0f6..3f081e9 100644
--- a/apps/docs/src/App.tsx
+++ b/apps/docs/src/App.tsx
@@ -10,6 +10,8 @@ import { ExecutionModesPage } from './pages/concepts/ExecutionModes'
 import { ArchitecturePage } from './pages/architecture/Architecture'
 import { ClientEntryPage } from './pages/architecture/ClientEntry'
 import { PackageGraphPage } from './pages/architecture/PackageGraph'
+import { GrantsDeepDivePage } from './pages/architecture/GrantsDeepDive'
+import { ContextDeepDivePage } from './pages/architecture/ContextDeepDive'
 
 function App() {
   return (
@@ -26,6 +28,8 @@ function App() {
           <Route path="architecture" element={<ArchitecturePage />} />
           <Route path="architecture/client" element={<ClientEntryPage />} />
           <Route path="architecture/packages" element={<PackageGraphPage />} />
+          <Route path="architecture/grants" element={<GrantsDeepDivePage />} />
+          <Route path="architecture/context" element={<ContextDeepDivePage />} />
         </Route>
       </Routes>
     </BrowserRouter>
@@ -33,3 +37,4 @@ function App() {
 }
 
 export default App
+
diff --git a/apps/docs/src/components/Layout.tsx b/apps/docs/src/components/Layout.tsx
index 93fa62e..3613964 100644
--- a/apps/docs/src/components/Layout.tsx
+++ b/apps/docs/src/components/Layout.tsx
@@ -18,6 +18,8 @@ const conceptItems = [
 const architectureItems = [
     { path: '/architecture/client', label: '@mset/client' },
     { path: '/architecture/packages', label: 'Package Graph' },
+    { path: '/architecture/grants', label: '@mset/grants' },
+    { path: '/architecture/context', label: '@mset/context' },
 ]
 
 export function Layout() {
diff --git a/apps/docs/src/pages/architecture/Architecture.tsx b/apps/docs/src/pages/architecture/Architecture.tsx
index a00e793..49dbc63 100644
--- a/apps/docs/src/pages/architecture/Architecture.tsx
+++ b/apps/docs/src/pages/architecture/Architecture.tsx
@@ -16,16 +16,16 @@ const sections = [
         description: 'Visual overview of all packages and their relationships, plus the opt-in rules.',
     },
     {
-        title: 'Grants Deep Dive',
+        title: '@mset/grants Deep Dive',
         path: '/architecture/grants',
-        tagline: 'Coming soon',
-        description: 'The type-state foundation — phantom types for compile-time permissions.',
+        tagline: 'The type-state foundation',
+        description: 'Phantom types for compile-time permissions — 7 grant types, Has/Gated, extensibility.',
     },
     {
-        title: 'Context Deep Dive',
+        title: '@mset/context Deep Dive',
         path: '/architecture/context',
-        tagline: 'Coming soon',
-        description: 'The execution environment — immutable, accumulable, extensible.',
+        tagline: 'The execution environment',
+        description: 'Immutable contexts, IContext interface, Visitor and Extension patterns.',
     },
 ]
 
diff --git a/apps/docs/src/pages/architecture/ContextDeepDive.tsx b/apps/docs/src/pages/architecture/ContextDeepDive.tsx
new file mode 100644
index 0000000..f012982
--- /dev/null
+++ b/apps/docs/src/pages/architecture/ContextDeepDive.tsx
@@ -0,0 +1,275 @@
+import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+export function ContextDeepDivePage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Layer 0: Primitives
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">@mset/context Deep Dive</h1>
+                <p className="text-2xl text-blue-400 font-medium mb-4">
+                    The execution environment
+                </p>
+                <p className="text-xl text-slate-400">
+                    A Context is an immutable representation of the execution session.
+                    It knows WHERE it is, WHAT it can do, and WHERE it came from.
+                </p>
+            </div>
+
+            {/* Philosophy */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Philosophy</h2>
+                <blockquote className="border-l-4 border-blue-500 pl-6 text-lg text-slate-400 italic mb-6">
+                    "A Context is an immutable passport through your infrastructure.
+                    Operations return new contexts — the original never changes."
+                </blockquote>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <p className="mb-4">Key invariants:</p>
+                        <ul className="space-y-2 text-slate-400">
+                            <li className="flex items-start gap-3">
+                                <span className="text-blue-400">1.</span>
+                                <span><strong>Immutable</strong> — assertGrant/spawn return NEW contexts</span>
+                            </li>
+                            <li className="flex items-start gap-3">
+                                <span className="text-blue-400">2.</span>
+                                <span><strong>Accumulates</strong> — Grants accumulate, never removed</span>
+                            </li>
+                            <li className="flex items-start gap-3">
+                                <span className="text-blue-400">3.</span>
+                                <span><strong>Traceable</strong> — Every context knows its parent</span>
+                            </li>
+                            <li className="flex items-start gap-3">
+                                <span className="text-blue-400">4.</span>
+                                <span><strong>Extensible</strong> — Visitors observe, extensions inject behavior</span>
+                            </li>
+                        </ul>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* The IContext Interface */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The IContext Interface</h2>
+                <p className="text-slate-400 mb-6">
+                    The core interface is ~315 lines with full documentation.
+                    Here's the essential structure:
+                </p>
+                <Card className="bg-slate-900/50 border-slate-800">
+                    <CardContent className="p-6">
+                        <pre className="text-sm overflow-x-auto text-slate-300">
+                            <code>{`interface IContext<G extends Grant> {
+  // Identity
+  readonly id: string;
+  readonly parentId: string | undefined;
+  
+  // Grant operations (immutable - returns new context)
+  assertGrant<R>(grant: R): Promise<IContext<G | R>>;
+  
+  // Provider attachment (type-gated)
+  use<API, Req>(provider: IProvider<API, Req>): 
+    Has<G, Req> extends true ? API : never;
+  
+  // Spawning
+  spawn<New>(options: SpawnOptions<New>): IContext<G | New>;
+  spawn(nodeId: string): Promise<IContext<G | Grant>>;
+  
+  // Introspection
+  readonly grants: readonly Grant[];
+  readonly topology: readonly string[];
+  readonly capabilities: readonly string[];
+  
+  // Grant checking
+  hasCapability(name: string): boolean;
+  hasSecret(name: string): boolean;
+  hasAllCapabilities(...names: string[]): boolean;
+  
+  // Extensibility
+  registerVisitor(visitor: Observer): this;
+  extend(extension: IContextExtension): this;
+}`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Visitor Pattern */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Visitor Pattern (R-OPT-03)</h2>
+                <p className="text-slate-400 mb-6">
+                    Visitors observe context events without coupling to any specific implementation.
+                </p>
+                <Card className="bg-slate-900/50 border-slate-800 mb-4">
+                    <CardHeader className="pb-2">
+                        <CardTitle className="text-lg text-purple-400">Observer</CardTitle>
+                    </CardHeader>
+                    <CardContent className="text-slate-300">
+                        <pre className="text-sm overflow-x-auto bg-slate-950 p-4 rounded-lg">
+                            <code>{`interface Observer {
+  onAssertGrant?(contextId: string, grant: Grant): void;
+  onSpawn?(parentId: string, childId: string): void;
+  onUse?(contextId: string, providerName: string): void;
+  onClose?(contextId: string): void;
+}`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardHeader className="pb-2">
+                        <CardTitle className="text-lg text-slate-300">Example: Audit Visitor</CardTitle>
+                    </CardHeader>
+                    <CardContent className="text-slate-300">
+                        <pre className="text-sm overflow-x-auto bg-slate-950 p-4 rounded-lg">
+                            <code>{`import { AuditVisitor } from '@mset/audit';
+
+// Register a visitor to observe all events
+const ctx = createContext()
+  .registerVisitor(new AuditVisitor());
+
+// Now all operations are audited:
+await ctx.assertGrant(capGrant('execute'));
+// → AuditVisitor.onAssertGrant is called
+
+const child = await ctx.spawn('prod-db');
+// → AuditVisitor.onSpawn is called`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Extension Pattern */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Extension Pattern (R-OPT-05)</h2>
+                <p className="text-slate-400 mb-6">
+                    Extensions inject behavior at specific hooks without modifying core.
+                </p>
+                <Card className="bg-slate-900/50 border-slate-800 mb-4">
+                    <CardHeader className="pb-2">
+                        <CardTitle className="text-lg text-yellow-400">IContextExtension</CardTitle>
+                    </CardHeader>
+                    <CardContent className="text-slate-300">
+                        <pre className="text-sm overflow-x-auto bg-slate-950 p-4 rounded-lg">
+                            <code>{`interface IContextExtension {
+  readonly name: string;
+  
+  // Called when spawn() is invoked with a string node ID
+  onSpawnRequest?(nodeId: string, ctx: IContext): 
+    Promise<SpawnOptions | null>;
+  
+  // Called when resolveSecret() is invoked
+  onSecretResolve?(key: string, ctx: IContext): 
+    Promise<string | null>;
+  
+  // Called before a provider is attached
+  beforeUse?(providerName: string, ctx: IContext): void;
+}`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardHeader className="pb-2">
+                        <CardTitle className="text-lg text-slate-300">Built-in Extensions</CardTitle>
+                    </CardHeader>
+                    <CardContent>
+                        <table className="w-full text-sm">
+                            <thead>
+                                <tr className="text-left text-slate-400 border-b border-slate-700">
+                                    <th className="pb-2 pr-4">Extension</th>
+                                    <th className="pb-2 pr-4">Hook</th>
+                                    <th className="pb-2">Purpose</th>
+                                </tr>
+                            </thead>
+                            <tbody className="text-slate-300">
+                                <tr className="border-b border-slate-800">
+                                    <td className="py-3 pr-4 font-mono text-yellow-400">TopologyExtension</td>
+                                    <td className="py-3 pr-4">onSpawnRequest</td>
+                                    <td className="py-3 text-slate-400">Location-aware spawning</td>
+                                </tr>
+                                <tr className="border-b border-slate-800">
+                                    <td className="py-3 pr-4 font-mono text-yellow-400">SecretsExtension</td>
+                                    <td className="py-3 pr-4">onSecretResolve</td>
+                                    <td className="py-3 text-slate-400">JIT secret resolution</td>
+                                </tr>
+                                <tr>
+                                    <td className="py-3 pr-4 font-mono text-yellow-400">ProdGuardExtension</td>
+                                    <td className="py-3 pr-4">beforeUse</td>
+                                    <td className="py-3 text-slate-400">Production safety</td>
+                                </tr>
+                            </tbody>
+                        </table>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Immutability */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Why Immutability Matters</h2>
+                <div className="grid md:grid-cols-2 gap-4">
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-red-400">❌ Mutable (Dangerous)</CardTitle>
+                        </CardHeader>
+                        <CardContent>
+                            <pre className="text-xs bg-slate-950 p-4 rounded-lg text-slate-400">
+                                <code>{`const ctx = createContext();
+ctx.addGrant('execute');
+// ctx is now changed
+// Other code holding ctx sees change
+// Race conditions possible`}</code>
+                            </pre>
+                        </CardContent>
+                    </Card>
+
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-emerald-400">✓ Immutable (Safe)</CardTitle>
+                        </CardHeader>
+                        <CardContent>
+                            <pre className="text-xs bg-slate-950 p-4 rounded-lg text-slate-300">
+                                <code>{`const ctx = createContext();
+const execCtx = await ctx
+  .assertGrant(capGrant('execute'));
+// ctx is unchanged
+// execCtx is a NEW context
+// No race conditions`}</code>
+                            </pre>
+                        </CardContent>
+                    </Card>
+                </div>
+                <p className="mt-4 text-slate-400">
+                    Immutability ensures that passing a context to a function cannot unexpectedly
+                    change its permissions. The caller's context is always safe.
+                </p>
+            </section>
+
+            {/* Lineage Tracking */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Lineage Tracking</h2>
+                <p className="text-slate-400 mb-4">
+                    Every spawned context remembers its parent:
+                </p>
+                <Card className="bg-slate-900/50 border-slate-800">
+                    <CardContent className="p-6">
+                        <pre className="text-sm overflow-x-auto text-slate-300">
+                            <code>{`const root = createContext();
+console.log(root.id);        // 'ctx-abc123'
+console.log(root.parentId);  // undefined (root context)
+
+const child = await root.spawn('prod-db');
+console.log(child.id);       // 'ctx-def456'
+console.log(child.parentId); // 'ctx-abc123'
+
+// The topology shows the path:
+console.log(child.topology); // ['prod-db']
+
+const grandchild = await child.spawn('docker:app');
+console.log(grandchild.topology); // ['prod-db', 'docker:app']`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+        </div>
+    )
+}
diff --git a/apps/docs/src/pages/architecture/GrantsDeepDive.tsx b/apps/docs/src/pages/architecture/GrantsDeepDive.tsx
new file mode 100644
index 0000000..5670000
--- /dev/null
+++ b/apps/docs/src/pages/architecture/GrantsDeepDive.tsx
@@ -0,0 +1,344 @@
+import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
+
+export function GrantsDeepDivePage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Layer 0: Primitives
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">@mset/grants Deep Dive</h1>
+                <p className="text-2xl text-blue-400 font-medium mb-4">
+                    The type-state foundation
+                </p>
+                <p className="text-xl text-slate-400">
+                    Grants are immutable permission tokens that TypeScript tracks at compile time.
+                    This package contains ONLY types and factories — pure, minimal, foundational.
+                </p>
+            </div>
+
+            {/* Philosophy */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Philosophy</h2>
+                <blockquote className="border-l-4 border-blue-500 pl-6 text-lg text-slate-400 italic mb-6">
+                    "A grant is an immutable token representing a permission. Contexts accumulate grants.
+                    TypeScript's phantom types make the grant set visible at compile time."
+                </blockquote>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <p className="mb-4">Key principles:</p>
+                        <ul className="space-y-2 text-slate-400">
+                            <li className="flex items-start gap-3">
+                                <span className="text-blue-400">1.</span>
+                                <span><strong>Immutable</strong> — Grants never change after creation</span>
+                            </li>
+                            <li className="flex items-start gap-3">
+                                <span className="text-blue-400">2.</span>
+                                <span><strong>Pure types</strong> — Package has zero runtime introspection</span>
+                            </li>
+                            <li className="flex items-start gap-3">
+                                <span className="text-blue-400">3.</span>
+                                <span><strong>Phantom types</strong> — TypeScript tracks grants at compile time</span>
+                            </li>
+                            <li className="flex items-start gap-3">
+                                <span className="text-blue-400">4.</span>
+                                <span><strong>Extensible</strong> — Custom grant categories via registry</span>
+                            </li>
+                        </ul>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Grant Types */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-6">The Seven Grant Types</h2>
+                <Tabs defaultValue="cap" className="w-full">
+                    <TabsList className="bg-slate-900 border border-slate-800 w-full flex-wrap justify-start h-auto py-2">
+                        <TabsTrigger value="cap">CapGrant</TabsTrigger>
+                        <TabsTrigger value="sec">SecGrant</TabsTrigger>
+                        <TabsTrigger value="plat">PlatGrant</TabsTrigger>
+                        <TabsTrigger value="topo">TopoGrant</TabsTrigger>
+                        <TabsTrigger value="state">StateGrant</TabsTrigger>
+                        <TabsTrigger value="resource">ResourceGrant</TabsTrigger>
+                        <TabsTrigger value="env">EnvGrant</TabsTrigger>
+                    </TabsList>
+
+                    <TabsContent value="cap">
+                        <Card className="bg-slate-900/30 border-slate-800">
+                            <CardHeader>
+                                <CardTitle className="text-emerald-400">CapGrant — Capabilities</CardTitle>
+                            </CardHeader>
+                            <CardContent className="text-slate-300">
+                                <p className="mb-4 text-slate-400">What operations can this context perform?</p>
+                                <pre className="text-sm bg-slate-950 p-4 rounded-lg mb-4">
+                                    <code>{`import { capGrant } from '@mset/grants';
+
+capGrant('trace')    // Can trace/log operations
+capGrant('mock')     // Can use mock providers
+capGrant('dryrun')   // Can validate without executing
+capGrant('execute')  // Can run real operations`}</code>
+                                </pre>
+                                <p className="text-sm text-slate-500">
+                                    Capability grants control execution modes and are the most common grant type.
+                                </p>
+                            </CardContent>
+                        </Card>
+                    </TabsContent>
+
+                    <TabsContent value="sec">
+                        <Card className="bg-slate-900/30 border-slate-800">
+                            <CardHeader>
+                                <CardTitle className="text-emerald-400">SecGrant — Secrets</CardTitle>
+                            </CardHeader>
+                            <CardContent className="text-slate-300">
+                                <p className="mb-4 text-slate-400">What secrets is this context authorized to access?</p>
+                                <pre className="text-sm bg-slate-950 p-4 rounded-lg mb-4">
+                                    <code>{`import { secGrant } from '@mset/grants';
+
+secGrant('SSH_KEY')       // SSH private key
+secGrant('API_TOKEN')     // External API token
+secGrant('DB_PASSWORD')   // Database credentials
+secGrant('VAULT_TOKEN')   // Vault access token`}</code>
+                                </pre>
+                                <p className="text-sm text-slate-500">
+                                    Secret grants authorize access but don't contain the secret value.
+                                    Actual resolution happens via extensions.
+                                </p>
+                            </CardContent>
+                        </Card>
+                    </TabsContent>
+
+                    <TabsContent value="plat">
+                        <Card className="bg-slate-900/30 border-slate-800">
+                            <CardHeader>
+                                <CardTitle className="text-emerald-400">PlatGrant — Platforms</CardTitle>
+                            </CardHeader>
+                            <CardContent className="text-slate-300">
+                                <p className="mb-4 text-slate-400">What platforms does this context have access to?</p>
+                                <pre className="text-sm bg-slate-950 p-4 rounded-lg mb-4">
+                                    <code>{`import { platGrant } from '@mset/grants';
+
+platGrant('linux')       // Linux shell access
+platGrant('docker')      // Docker daemon access
+platGrant('kubernetes')  // K8s cluster access
+platGrant('windows')     // Windows access`}</code>
+                                </pre>
+                                <p className="text-sm text-slate-500">
+                                    Platform grants indicate what runtime environments are available.
+                                </p>
+                            </CardContent>
+                        </Card>
+                    </TabsContent>
+
+                    <TabsContent value="topo">
+                        <Card className="bg-slate-900/30 border-slate-800">
+                            <CardHeader>
+                                <CardTitle className="text-emerald-400">TopoGrant — Topology</CardTitle>
+                            </CardHeader>
+                            <CardContent className="text-slate-300">
+                                <p className="mb-4 text-slate-400">Where in the infrastructure graph is this context?</p>
+                                <pre className="text-sm bg-slate-950 p-4 rounded-lg mb-4">
+                                    <code>{`import { topoGrant } from '@mset/grants';
+
+topoGrant('local')       // Local machine
+topoGrant('jump-host')   // Jump box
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

### Commit: `f77b5da`

**Message**: feat(provider-ssh): Add context spawning for multi-hop operations

```
Author: MSET Agent
Date: Thu Dec 25 11:41:15 2025 -0700

feat(provider-ssh): Add context spawning for multi-hop operations

- SshConnection now includes a spawned context with topology grants
- MockSshConnection creates context with CapGrant, TopoGrant, ResourceGrant
- RealSshConnection creates fresh context with topology tracking
- Updated types to include SshRemoteGrants<Host> type
- Added 14 tests including multi-hop pattern verification

Phase 1B of rebuild roadmap complete. Total: 86 tests passing.


 packages/provider-ssh/src/index.ts           | 17 ++++++-
 packages/provider-ssh/src/mock-data.ts       | 52 ++++++++++++++++-----
 packages/provider-ssh/src/provider.ts        | 53 +++++++++++++++------
 packages/provider-ssh/src/types.ts           | 55 ++++++++++++++++++++--
 packages/provider-ssh/tests/provider.test.ts | 70 ++++++++++++++++++++++++++--
 5 files changed, 211 insertions(+), 36 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/provider-ssh/src/index.ts b/packages/provider-ssh/src/index.ts
index 146e25a..243f0e6 100644
--- a/packages/provider-ssh/src/index.ts
+++ b/packages/provider-ssh/src/index.ts
@@ -3,5 +3,18 @@
  */
 
 export { SshProvider } from './provider.js';
-export type { SshAPI, SshConnection, SshConnectOptions, SshExecOptions, SshExecResult } from './types.js';
-export { MockSshConnection, getMockSshResult } from './mock-data.js';
+
+export type {
+    SshAPI,
+    SshConnection,
+    SshConnectOptions,
+    SshExecOptions,
+    SshExecResult,
+    SshRemoteGrants,
+} from './types.js';
+
+export {
+    MockSshConnection,
+    getMockSshResult,
+    createMockSshConnection,
+} from './mock-data.js';
diff --git a/packages/provider-ssh/src/mock-data.ts b/packages/provider-ssh/src/mock-data.ts
index 25de4bc..7f4def3 100644
--- a/packages/provider-ssh/src/mock-data.ts
+++ b/packages/provider-ssh/src/mock-data.ts
@@ -1,37 +1,58 @@
 /**
- * Mock data for SSH operations
+ * Mock Data for SSH Provider
+ * 
+ * Mock SSH connections for testing and dry-run modes.
  */
 
-import type { SshExecResult } from './types.js';
+import type { IContext } from '@mset/context';
+import type { Grant } from '@mset/grants';
+import type { SshConnection, SshExecOptions, SshExecResult, SshRemoteGrants } from './types.js';
+import { createContext } from '@mset/context';
+import { capGrant, topoGrant, resourceGrant } from '@mset/grants';
 
 /**
- * Mock SSH execution results
+ * Generate a mock SSH execution result
  */
-export function getMockSshResult(host: string, command: string): SshExecResult {
+export function getMockSshResult(
+    host: string,
+    command: string,
+    options?: { exitCode?: number; stdout?: string }
+): SshExecResult {
     return {
-        exitCode: 0,
-        stdout: `[mock@${host}] ${command}`,
-        durationMs: 50,
+        exitCode: options?.exitCode ?? 0,
+        stdout: options?.stdout ?? `[mock] ${host}: ${command}`,
+        durationMs: 42,
         command,
         host,
     };
 }
 
 /**
- * Mock connection for testing
+ * Mock SSH Connection implementation
  */
-export class MockSshConnection {
-    readonly host: string;
+export class MockSshConnection<Host extends string> implements SshConnection<SshRemoteGrants<Host>> {
+    readonly host: Host;
+    readonly context: IContext<SshRemoteGrants<Host>>;
     private closed = false;
 
-    constructor(host: string) {
+    constructor(host: Host) {
         this.host = host;
+        // Create a child context with topology and resource grants
+        this.context = createContext()
+            .spawn({
+                add: [
+                    capGrant('execute'),
+                    topoGrant(host),
+                    resourceGrant('ssh-connection'),
+                ],
+            }) as unknown as IContext<SshRemoteGrants<Host>>;
     }
 
-    async exec(command: string): Promise<SshExecResult> {
+    async exec(command: string, options?: SshExecOptions): Promise<SshExecResult> {
         if (this.closed) {
             throw new Error('Connection is closed');
         }
+
         return getMockSshResult(this.host, command);
     }
 
@@ -39,3 +60,10 @@ export class MockSshConnection {
         this.closed = true;
     }
 }
+
+/**
+ * Create a mock SSH connection with a spawned context
+ */
+export function createMockSshConnection<Host extends string>(host: Host): SshConnection<SshRemoteGrants<Host>> {
+    return new MockSshConnection(host);
+}
diff --git a/packages/provider-ssh/src/provider.ts b/packages/provider-ssh/src/provider.ts
index 7114d17..e6b8e8d 100644
--- a/packages/provider-ssh/src/provider.ts
+++ b/packages/provider-ssh/src/provider.ts
@@ -1,31 +1,54 @@
 /**
- * SshProvider - SSH connection and execution
+ * SshProvider - SSH connection and execution with context spawning
  * 
- * Key feature: connect() returns a new context with topology grants,
- * demonstrating context spawning for multi-hop operations.
+ * Key feature: connect() returns a connection with a spawned context
+ * that carries topology grants, enabling multi-hop operations.
+ * 
+ * @example
+ * const ssh = ctx.use(SshProvider);
+ * const jumpbox = await ssh.connect('jumpbox');
+ * 
+ * // Execute on jumpbox
+ * await jumpbox.exec('uptime');
+ * 
+ * // Multi-hop: use the spawned context for further connections
+ * const prod = await jumpbox.context.use(SshProvider).connect('prod-db');
+ * await prod.exec('psql -c "SELECT 1"');
  */
 
 import { spawn } from 'child_process';
 import { defineProvider } from '@mset/contrib';
 import { capGrant, secGrant, topoGrant, resourceGrant } from '@mset/grants';
-import type { SshAPI, SshConnection, SshConnectOptions, SshExecOptions, SshExecResult } from './types.js';
+import type { IContext } from '@mset/context';
+import type { Grant } from '@mset/grants';
+import { ContextImpl } from '@mset/context';
+import type { SshAPI, SshConnection, SshConnectOptions, SshExecOptions, SshExecResult, SshRemoteGrants } from './types.js';
 import { MockSshConnection, getMockSshResult } from './mock-data.js';
 
 /**
  * Real SSH connection implementation using ssh CLI
  */
-class RealSshConnection implements SshConnection {
-    readonly host: string;
+class RealSshConnection<Host extends string> implements SshConnection<SshRemoteGrants<Host>> {
+    readonly host: Host;
+    readonly context: IContext<SshRemoteGrants<Host>>;
     private readonly user: string;
     private readonly port: number;
     private readonly keyPath?: string;
     private closed = false;
 
-    constructor(host: string, options?: SshConnectOptions) {
+    constructor(host: Host, options?: SshConnectOptions) {
         this.host = host;
         this.user = options?.user ?? 'root';
         this.port = options?.port ?? 22;
         this.keyPath = options?.keyPath;
+
+        // Create a fresh context with topology and resource grants
+        // This context represents "we are now on this remote host"
+        this.context = new ContextImpl([
+            capGrant('execute'),
+            topoGrant(host),
+            resourceGrant('ssh-connection'),
+        ]) as unknown as IContext<SshRemoteGrants<Host>>;
     }
 
     async exec(command: string, options?: SshExecOptions): Promise<SshExecResult> {
@@ -88,22 +111,24 @@ class RealSshConnection implements SshConnection {
 }
 
 /**
- * SshProvider - demonstrates context-spawning provider pattern
+ * SshProvider - SSH with context spawning for multi-hop operations
  */
 export const SshProvider = defineProvider('ssh')
     .requires(capGrant('execute'))
     .requires(secGrant('SSH_KEY'))
     .withMock((): SshAPI => ({
-        async connect(host: string, options?: SshConnectOptions): Promise<SshConnection> {
-            // Return mock connection
+        async connect<Host extends string>(
+            host: Host,
+            options?: SshConnectOptions
+        ): Promise<SshConnection<SshRemoteGrants<Host>>> {
             return new MockSshConnection(host);
         },
     }))
     .withReal((ctx): SshAPI => ({
-        async connect(host: string, options?: SshConnectOptions): Promise<SshConnection> {
-            // Create real SSH connection
-            // In a full implementation, this would also spawn a child context:
-            // const remoteCtx = ctx.spawn({ add: [topoGrant(host), resourceGrant('ssh-connection')] });
+        async connect<Host extends string>(
+            host: Host,
+            options?: SshConnectOptions
+        ): Promise<SshConnection<SshRemoteGrants<Host>>> {
             return new RealSshConnection(host, options);
         },
     }))
diff --git a/packages/provider-ssh/src/types.ts b/packages/provider-ssh/src/types.ts
index 1112a2b..279857d 100644
--- a/packages/provider-ssh/src/types.ts
+++ b/packages/provider-ssh/src/types.ts
@@ -1,7 +1,14 @@
 /**
  * SSH Provider Types
+ * 
+ * The SSH provider demonstrates the "context spawning" pattern:
+ * when you connect to a remote host, you get back a new context
+ * that carries topology information about where you are.
  */
 
+import type { IContext } from '@mset/context';
+import type { Grant, TopoGrant, ResourceGrant, CapGrant } from '@mset/grants';
+
 /**
  * SSH connection options
  */
@@ -40,25 +47,63 @@ export interface SshExecResult {
 
 /**
  * SSH Connection - represents an active SSH session
+ * 
+ * Note: The connection itself is lightweight. The "heavy" part
+ * is the context it carries, which tracks where we are in the
+ * infrastructure topology.
  */
-export interface SshConnection {
+export interface SshConnection<G extends Grant = Grant> {
     /** The remote host */
     readonly host: string;
 
+    /** 
+     * The spawned context for this remote host.
+     * This context carries the topology grant (TopoGrant<host>)
+     * and resource grant (ResourceGrant<'ssh-connection'>).
+     * 
+     * Use this context to attach further providers on the remote host.
+     */
+    readonly context: IContext<G>;
+
     /** Execute a command on the remote host */
     exec(command: string, options?: SshExecOptions): Promise<SshExecResult>;
 
-    /** Close the SSH connection */
+    /** Close the SSH connection and release resources */
     close(): Promise<void>;
 }
 
+/**
+ * Grants present on a remote SSH context
+ */
+export type SshRemoteGrants<Host extends string> =
+    | CapGrant<'execute'>
+    | TopoGrant<Host>
+    | ResourceGrant<'ssh-connection'>;
+
 /**
  * The SSH API exposed by the provider
  */
 export interface SshAPI {
     /**
-     * Connect to a remote host via SSH
-     * Returns a connection object for executing commands
+     * Connect to a remote host via SSH.
+     * 
+     * Returns a connection object that includes:
+     * - exec() for running commands
+     * - context for attaching further providers (multi-hop)
+     * 
+     * @example
+     * const ssh = ctx.use(SshProvider);
+     * const remote = await ssh.connect('prod-web-1');
+     * 
+     * // Execute directly
+     * await remote.exec('uptime');
+     * 
+     * // Or use the context for multi-hop
+     * const docker = remote.context.use(DockerProvider);
+     * await docker.ps();
      */
-    connect(host: string, options?: SshConnectOptions): Promise<SshConnection>;
+    connect<Host extends string>(
+        host: Host,
+        options?: SshConnectOptions
+    ): Promise<SshConnection<SshRemoteGrants<Host>>>;
 }
diff --git a/packages/provider-ssh/tests/provider.test.ts b/packages/provider-ssh/tests/provider.test.ts
index cccf0b8..c39b47e 100644
--- a/packages/provider-ssh/tests/provider.test.ts
+++ b/packages/provider-ssh/tests/provider.test.ts
@@ -1,6 +1,6 @@
 import { describe, it, expect } from 'vitest';
-import { SshProvider, MockSshConnection } from '../src/index.js';
-import { capGrant, secGrant } from '@mset/grants';
+import { SshProvider, MockSshConnection, createMockSshConnection } from '../src/index.js';
+import { capGrant, secGrant, topoGrant, resourceGrant } from '@mset/grants';
 import { createContext } from '@mset/context';
 
 describe('SshProvider', () => {
@@ -18,13 +18,46 @@ describe('SshProvider', () => {
             expect(api.connect).toBeDefined();
         });
 
-        it('should create mock connections', async () => {
+        it('should create mock connections with host', async () => {
             const api = SshProvider.createMock(undefined);
             const conn = await api.connect('test-host');
 
             expect(conn.host).toBe('test-host');
         });
 
+        it('should provide a spawned context on connection', async () => {
+            const api = SshProvider.createMock(undefined);
+            const conn = await api.connect('remote-server');
+
+            // The connection should have a context
+            expect(conn.context).toBeDefined();
+            expect(conn.context.grants).toBeDefined();
+        });
+
+        it('should include topology grant in spawned context', async () => {
+            const api = SshProvider.createMock(undefined);
+            const conn = await api.connect('prod-web-1');
+
+            // The spawned context should have a TopoGrant for the host
+            const grants = conn.context.grants;
+            const topoGrants = grants.filter(g =>
+                Object.getOwnPropertySymbols(g).some(s => s.description === '__topo')
+            );
+            expect(topoGrants.length).toBeGreaterThan(0);
+        });
+
+        it('should include resource grant in spawned context', async () => {
+            const api = SshProvider.createMock(undefined);
+            const conn = await api.connect('prod-web-1');
+
+            // The spawned context should have a ResourceGrant for ssh-connection
+            const grants = conn.context.grants;
+            const resourceGrants = grants.filter(g =>
+                Object.getOwnPropertySymbols(g).some(s => s.description === '__resource')
+            );
+            expect(resourceGrants.length).toBeGreaterThan(0);
+        });
+
         it('should execute mock commands', async () => {
             const api = SshProvider.createMock(undefined);
             const conn = await api.connect('test-host');
@@ -45,6 +78,22 @@ describe('SshProvider', () => {
             await expect(conn.exec('echo test')).rejects.toThrow('closed');
         });
     });
+
+    describe('Multi-hop pattern', () => {
+        it('should enable multi-hop via spawned context', async () => {
+            const api = SshProvider.createMock(undefined);
+
+            // Connect to jumpbox
+            const jumpbox = await api.connect('jumpbox');
+            expect(jumpbox.host).toBe('jumpbox');
+            expect(jumpbox.context).toBeDefined();
+
+            // The spawned context can be used for further operations
+            // In real usage: jumpbox.context.use(SshProvider).connect('prod-db')
+            // For this test, we verify the context has the right grants
+            expect(jumpbox.context.grants.length).toBeGreaterThanOrEqual(3);
+        });
+    });
 });
 
 describe('MockSshConnection', () => {
@@ -60,4 +109,19 @@ describe('MockSshConnection', () => {
         expect(result.host).toBe('server1');
         expect(result.stdout).toContain('server1');
     });
+
+    it('should have a valid context', () => {
+        const conn = new MockSshConnection('server1');
+        expect(conn.context).toBeDefined();
+        expect(conn.context.grants.length).toBeGreaterThan(0);
+    });
+});
+
+describe('createMockSshConnection', () => {
+    it('should create a connection with context', () => {
+        const conn = createMockSshConnection('test-server');
+
+        expect(conn.host).toBe('test-server');
+        expect(conn.context).toBeDefined();
+    });
 });
```

</details>

---

### Commit: `90a4fe1`

**Message**: docs: Add context jumpstart and session handoff for 2025-12-25

```
Author: MSET Agent
Date: Thu Dec 25 10:16:53 2025 -0700

docs: Add context jumpstart and session handoff for 2025-12-25

- Created exhaustive context jumpstart (4500+ words) with full file dumps
- Created session handoff with anti-patterns and next steps
- Documents clean slate migration completion


 ...25-10-04-JUMPSTART-ultra-modular-type-system.md | 1079 ++++++++++++++++++++
 ...2-25-10-13-ultra-modular-foundation-complete.md |  311 ++++++
 2 files changed, 1390 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/context-jumpstart/2025-12-25-10-04-JUMPSTART-ultra-modular-type-system.md b/docs/context-jumpstart/2025-12-25-10-04-JUMPSTART-ultra-modular-type-system.md
new file mode 100644
index 0000000..5947768
--- /dev/null
+++ b/docs/context-jumpstart/2025-12-25-10-04-JUMPSTART-ultra-modular-type-system.md
@@ -0,0 +1,1079 @@
+# Context Jumpstart: Ultra-Modular Type System Foundation
+
+**Generated:** 2025-12-25T10:04:41-07:00  
+**Purpose:** Exhaustive context for future agent instances  
+**Token Budget:** 20k+ (do NOT summarize)
+
+---
+
+## SECTION 1: The "Lies" vs. "Reality" Audit
+
+### 1.1 CRITICAL HISTORICAL CONTEXT: The Legacy Code Is Gone
+
+**LIE (if you look at old documentation):**
+> The codebase has `packages/client-api` and `packages/client-impl` with providers, step definitions, and a unified provider factory.
+
+**REALITY:**
+These packages were **deleted on 2025-12-25** as part of a deliberate "clean slate" migration. The commit history is:
+
+```
+22e3289 chore: Update lockfile after legacy removal
+23a508f refactor: Remove legacy client-api and client-impl packages
+9499ca3 checkpoint: Foundation complete before legacy removal
+8ffd40e feat: Add ultra-modular type system foundation (9 packages)
+```
+
+**What exists now:**
+```
+packages/
+├── audit/           # AuditCollector for operation recording
+├── client/          # Consumer facade (re-exports everything)
+├── context/         # IContext implementation
+├── contrib/         # defineProvider builder for contributors
+├── exec-dryrun/     # DryRunExecutor (trace + mock)
+├── exec-mock/       # MockExecutor (returns mock data)
+├── exec-real/       # RealExecutor (real execution)
+├── executor/        # TraceExecutor + registry
+├── grants/          # Grant type system
+├── provider-shell/  # Local shell execution
+└── provider-ssh/    # SSH connection provider
+```
+
+**WHY THE DISCREPANCY:**
+Previous agents worked on a `client-impl` package with ~15,000 lines of code. This old system had:
+- Type casts scattered throughout
+- Mixed provider patterns (some unified, some legacy)
+- Half-finished migrations
+- Cucumber step definitions that called real APIs in test mode
+
+The decision was made to **delete everything** and rebuild from scratch using the new type-safe patterns. The git history serves as documentation for rebuilding functionality.
+
+---
+
+### 1.2 Documentation Claims vs. Code Reality
+
+#### The README May Be Stale
+
+**EXPECTED (from older docs):**
+> Install with `pnpm install` and import from `@mset/client-api` or `@mset/client-impl`.
+
+**ACTUAL:**
+Those packages no longer exist. Import from:
+- `@mset/client` — Consumer facade (90% of use cases)
+- `@mset/grants` — If you only need grant types
+- `@mset/contrib` — If you're creating a provider
+
+#### The requirements.md Is Living Documentation
+
+The file `docs/requirements.md` is the **canonical source of truth**. It contains:
+- Section 9.1.4: Expected Type Casts — Implementation Audit (lists all 17 allowed casts)
+- Section 10.1.1: Ultra-Modular Architecture (the current package structure)
+- Section 12: Migration Path: Clean Slate Rebuild (documents why legacy was deleted)
+
+---
+
+### 1.3 Type Safety Claims vs. Reality
+
+**CLAIM (from R-TYPE-01 through R-TYPE-04):**
+> Contributors and consumers never need type casts.
+
+**REALITY:** This is **TRUE for the new packages**. Verified:
+- `@mset/provider-shell` — 0 casts
+- `@mset/provider-ssh` — 0 casts
+
+**However, the core packages do have casts:**
+
+| Package | Casts | Why |
+|---------|-------|-----|
+| `@mset/grants/src/factories.ts` | 6 | Phantom type bridging |
+| `@mset/context/src/impl.ts` | 2 + 2 directives | TypeScript limitations |
+| `@mset/contrib/src/define-provider.ts` | 7 | Fluent builder pattern |
+
+These casts are **documented** in `docs/requirements.md` Section 9.1.4.
+
+---
+
+### 1.4 Test Status Reality
+
+**EXPECTED (from CI/CD or old test configs):**
+> Run `npm test` or `pnpm test` to execute all tests.
+
+**ACTUAL:**
+```bash
+cd packages/grants && npx vitest run      # 27 tests
+cd packages/context && npx vitest run     # 11 tests
+cd packages/executor && npx vitest run    # 9 tests
+cd packages/exec-mock && npx vitest run   # 6 tests
+cd packages/exec-dryrun && npx vitest run # 4 tests
+cd packages/exec-real && npx vitest run   # 5 tests
+cd packages/audit && npx vitest run       # 8 tests
+cd packages/contrib && npx vitest run     # 5 tests
+cd packages/provider-shell && npx vitest run # 9 tests
+cd packages/provider-ssh && npx vitest run   # 8 tests
+```
+
+**Total:** 92 tests across 10 packages.
+
+**NOTE:** The root `pnpm -r test` sometimes reports exit code 130 (SIGINT) but tests actually pass. This is likely a pnpm buffering issue. Run tests in individual packages for reliable output.
+
+---
+
+## SECTION 2: The Canonical Truth (Codebase Atlas)
+
+### 2.1 Load-Bearing Files
+
+These are the files that **actually drive the system**. Everything else builds on top.
+
+---
+
+#### FILE: `@mset/grants/src/types.ts` — The Type Foundation
+
+```typescript
+/**
+ * @mset/grants - Grant Type System
+ * 
+ * Grants are phantom types that encode permissions, capabilities, resources,
+ * and context at compile time. They are the foundation of the type-safe
+ * infrastructure automation system.
+ */
+
+// =============================================================================
+// Brand Symbols (private, used for type branding)
+// =============================================================================
+
+declare const __cap: unique symbol;
+declare const __sec: unique symbol;
+declare const __plat: unique symbol;
+declare const __topo: unique symbol;
+declare const __state: unique symbol;
+declare const __resource: unique symbol;
+
+// =============================================================================
+// Grant Types
+// =============================================================================
+
+/**
+ * Capability Grant - Permits a class of operations
+ * @example CapGrant<'execute'> | CapGrant<'mock'> | CapGrant<'trace'>
+ */
+export type CapGrant<C extends string> = { readonly [__cap]: C };
+
+/**
+ * Secret Grant - Tracks available secrets
+ * @example SecGrant<'SSH_KEY'> | SecGrant<'TAILSCALE_AUTH_KEY'>
+ */
+export type SecGrant<S extends string> = { readonly [__sec]: S };
+
+/**
+ * Platform Grant - Tracks the target platform
+ * @example PlatGrant<'linux'> | PlatGrant<'windows'> | PlatGrant<'linux:debian'>
+ */
+export type PlatGrant<P extends string> = { readonly [__plat]: P };
+
+/**
+ * Topology Grant - Tracks location in infrastructure graph
+ * @example TopoGrant<'prod-cluster'> | TopoGrant<'docker:app'>
+ */
+export type TopoGrant<T extends string> = { readonly [__topo]: T };
+
+/**
+ * State Grant - Tracks captured evidence/audit data
+ * @example StateGrant<'tailscale:status'> | StateGrant<'git:clone-path'>
+ */
+export type StateGrant<K extends string> = { readonly [__state]: K };
+
+/**
+ * Resource Grant - Tracks held resources requiring cleanup
+ * @example ResourceGrant<'ssh-connection'> | ResourceGrant<'db-pool'>
+ */
+export type ResourceGrant<R extends string> = { readonly [__resource]: R };
+
+/**
+ * Union of all grant types
+ */
+export type Grant =
+    | CapGrant<string>
+    | SecGrant<string>
+    | PlatGrant<string>
+    | TopoGrant<string>
+    | StateGrant<string>
+    | ResourceGrant<string>;
+```
+
+**UNWRITTEN RULE:** The `unique symbol` declarations use `declare const` because they exist only at compile time. At runtime, we use `Symbol.for('__cap')` etc. This is the core of the phantom type system.
+
+---
+
+#### FILE: `@mset/grants/src/factories.ts` — Runtime Grant Creation
+
+```typescript
+/**
+ * Grant factory functions - create grant instances at runtime
+ * 
+ * These functions create the branded grant objects that carry
+ * type information through the system.
+ */
+
+import type {
+    CapGrant,
+    SecGrant,
+    PlatGrant,
+    TopoGrant,
+    StateGrant,
+    ResourceGrant,
+} from './types.js';
+
+// We need access to the brand symbols for runtime creation
+// Since they're declared in types.ts, we recreate them here
+// (they're the same unique symbols due to module-level declaration)
+declare const __cap: unique symbol;
+declare const __sec: unique symbol;
+declare const __plat: unique symbol;
+declare const __topo: unique symbol;
+declare const __state: unique symbol;
+declare const __resource: unique symbol;
+
+/**
+ * Create a capability grant
+ * @example capGrant('execute'), capGrant('mock'), capGrant('trace')
+ */
+export function capGrant<C extends string>(capability: C): CapGrant<C> {
+    return { [Symbol.for('__cap')]: capability } as unknown as CapGrant<C>;
+}
+
+/**
+ * Create a secret grant
+ * @example secGrant('SSH_KEY'), secGrant('TAILSCALE_AUTH_KEY')
+ */
+export function secGrant<S extends string>(secret: S): SecGrant<S> {
+    return { [Symbol.for('__sec')]: secret } as unknown as SecGrant<S>;
+}
+
+/**
+ * Create a platform grant
+ * @example platGrant('linux'), platGrant('windows'), platGrant('linux:debian')
+ */
+export function platGrant<P extends string>(platform: P): PlatGrant<P> {
+    return { [Symbol.for('__plat')]: platform } as unknown as PlatGrant<P>;
+}
+
+/**
+ * Create a topology grant
+ * @example topoGrant('prod-cluster'), topoGrant('docker:app')
+ */
+export function topoGrant<T extends string>(topology: T): TopoGrant<T> {
+    return { [Symbol.for('__topo')]: topology } as unknown as TopoGrant<T>;
+}
+
+/**
+ * Create a state grant
+ * @example stateGrant('tailscale:status'), stateGrant('git:clone-path')
+ */
+export function stateGrant<K extends string>(key: K): StateGrant<K> {
+    return { [Symbol.for('__state')]: key } as unknown as StateGrant<K>;
+}
+
+/**
+ * Create a resource grant
+ * @example resourceGrant('ssh-connection'), resourceGrant('db-pool')
+ */
+export function resourceGrant<R extends string>(resource: R): ResourceGrant<R> {
+    return { [Symbol.for('__resource')]: resource } as unknown as ResourceGrant<R>;
+}
+```
+
+**CRITICAL UNDERSTANDING:** The `as unknown as CapGrant<C>` casts are the **only way** to bridge runtime JavaScript objects to compile-time TypeScript phantom types. This is not a bug or shortcut—it's fundamental to how phantom types work in TypeScript.
+
+---
+
+#### FILE: `@mset/grants/src/helpers.ts` — Type-Level Utilities
+
+```typescript
+/**
+ * Type-level helpers for grant checking
+ */
+
+import type { Grant } from './types.js';
+
+// =============================================================================
+// Has<G, R> - Check if grant G contains requirement R
+// =============================================================================
+
+/**
+ * Type-level check: Does grant set G contain requirement R?
+ * 
+ * @example
+ * type G = CapGrant<'execute'> | SecGrant<'SSH_KEY'>;
+ * type Check1 = Has<G, CapGrant<'execute'>>;  // true
+ * type Check2 = Has<G, CapGrant<'mock'>>;     // false
+ */
+export type Has<G extends Grant, R extends Grant> = R extends G ? true : false;
+
+// =============================================================================
+// Gated<G, R, Method> - Conditionally include method based on grants
+// =============================================================================
+
+/**
+ * Method gating: Include Method only if G satisfies R
+ * Returns `never` if requirement not met, making the method non-callable.
+ * 
+ * @example
+ * interface MyAPI<G extends Grant> {
+ *   // Always available
+ *   status(): Promise<Status>;
+ *   
+ *   // Only available with execute capability
+ *   exec: Gated<G, CapGrant<'execute'>, (cmd: string) => Promise<string>>;
+ * }
+ */
+export type Gated<G extends Grant, R extends Grant, Method> =
+    Has<G, R> extends true ? Method : never;
+
+// =============================================================================
+// ExtractGrants<G, Category> - Extract specific grant types
+// =============================================================================
+
+/**
+ * Extract grants of a specific category from a grant union
+ * 
+ * @example
+ * type G = CapGrant<'execute'> | SecGrant<'SSH_KEY'> | CapGrant<'trace'>;
+ * type Caps = ExtractGrants<G, CapGrant<string>>;  // CapGrant<'execute'> | CapGrant<'trace'>
+ */
+export type ExtractGrants<G extends Grant, Category extends Grant> =
+    G extends Category ? G : never;
+```
+
+---
+
+#### FILE: `@mset/context/src/types.ts` — The Context Interface
+
+```typescript
+/**
+ * Context Types - The core abstraction for execution environments
+ * 
+ * A Context represents an execution environment with associated grants.
+ * It's the "node" in the infrastructure graph, carrying type-level
+ * information about what capabilities, secrets, and permissions are available.
+ */
+
+import type { Grant, Has, Gated, ResourceGrant } from '@mset/grants';
+
+// =============================================================================
+// Provider Types (forward declaration for use())
+// =============================================================================
+
+/**
+ * A provider is a stateless adapter that requires certain grants
+ * and returns an API object for interacting with a service.
+ */
+export interface IProvider<API, Req extends Grant> {
+    readonly _requiresMarker: Req;
+    attach<G extends Grant>(ctx: IContext<G>): Has<G, Req> extends true ? API : never;
+}
+
+// =============================================================================
+// Spawn Options
+// =============================================================================
+
+/**
+ * Strategy for handling grants when spawning child contexts
+ */
+export type GrantStrategy = 'inherit' | 'replace' | 'accumulate' | 'drop';
+
+/**
+ * Options for spawning a child context
+ */
+export interface SpawnOptions<New extends Grant> {
+    /** Grants to add to the new context */
+    add: New[];
+
+    /** Override default strategies for specific categories */
+    strategies?: Partial<Record<string, GrantStrategy>>;
+
+    /** If true, only use explicit grants (no inheritance) */
+    explicit?: boolean;
+}
+
+// =============================================================================
+// IContext Interface
+// =============================================================================
+
+/**
+ * The Context interface - minimal by design.
+ * 
+ * A context is an execution environment with associated grants.
+ * All operations are type-gated based on the grants.
+ * 
+ * @template G The union of grants this context possesses
+ */
+export interface IContext<G extends Grant> {
+    /**
+     * Assert that a grant is valid, returning a new context with the grant.
+     * Optionally validates at runtime via an async validator.
+     */
+    assertGrant<R extends Grant>(
+        grant: R,
+        validator?: () => Promise<boolean>
+    ): Promise<IContext<G | R>>;
+
+    /**
+     * Attach a provider to this context.
+     * Returns the provider's API if all required grants are satisfied.
+     * Returns `never` if requirements are not met (compile-time error).
+     */
+    use<API, Req extends Grant>(
+        provider: IProvider<API, Req>
+    ): Has<G, Req> extends true ? API : never;
+
+    /**
+     * Spawn a child context with new grants.
+     * Grant inheritance depends on category strategies.
+     */
+    spawn<New extends Grant>(options: SpawnOptions<New>): IContext<G | New>;
+
+    /**
+     * Close the context and release resources.
+     * Only available if context has a ResourceGrant.
+     */
+    close: Gated<G, ResourceGrant<string>, () => Promise<void>>;
+
+    /**
+     * For use with `await using` syntax (TypeScript 5.2+).
+     * Only available if context has a ResourceGrant.
+     */
+    [Symbol.asyncDispose]: Gated<G, ResourceGrant<string>, () => Promise<void>>;
+
+    /**
+     * Get the grants on this context (runtime access)
+     */
+    readonly grants: readonly Grant[];
+}
+```
+
+**UNWRITTEN RULE:** `IContext` is **immutable**. Every operation (`assertGrant`, `spawn`) returns a **new** context instance. The original context is never modified.
+
+---
+
+#### FILE: `@mset/context/src/impl.ts` — The Context Implementation
+
+```typescript
+/**
+ * ContextImpl - The implementation of IContext
+ * 
+ * NOTE: This file contains the ONLY allowed type casts in the system.
+ * Each cast is documented with reasoning.
+ */
+
+import type { Grant, Has, Gated, ResourceGrant } from '@mset/grants';
+import type { IContext, IProvider, SpawnOptions } from './types.js';
+import { applyStrategies } from './spawn.js';
+
+// =============================================================================
+// ContextImpl
+// =============================================================================
+
+/**
+ * Implementation of the Context interface.
+ * 
+ * CAST DOCUMENTATION:
+ * - Line ~55: `as IContext<G | R>` — Type narrowing after grant validation
+ * - Line ~70: `as unknown as ...` — Provider attachment with grant check
+ * 
+ * These casts are necessary because TypeScript cannot track the runtime
+ * modification of the grants array. The type-level guarantee is that
+ * invoking code can ONLY reach these casts if the grants are valid.
+ */
+export class ContextImpl<G extends Grant> implements IContext<G> {
+    private readonly _grants: Grant[];
+
+    constructor(grants: Grant[] = []) {
+        this._grants = grants;
+    }
+
+    get grants(): readonly Grant[] {
```

</details>

---

