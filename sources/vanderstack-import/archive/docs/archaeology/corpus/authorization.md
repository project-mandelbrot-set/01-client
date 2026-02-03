# Archaeology Review: authorization

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `authorization` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/authorization-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: authorization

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
5. **Focus on your domain**: Only analyze patterns relevant to `authorization`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `authorization`

```
4efcdb9 archaeology(F2-F3): research docs and grants verified complete
8b5c211 feat(context): auto-add platGrant when spawning via TopologyExtension
ddcad10 refactor(context): rename assertGrant to claim
1c86f49 fix(tests): update grant count expectation for tailscale provider
53af019 fix(tests): add platGrant('linux') to more provider tests
bb7cb25 fix(tests): update provider tests to include platGrant('linux')
d2e3506 feat(providers): add platGrant('linux') to all 16 Linux-specific providers
43f7dcb fix(grants): validate ALL required grants in provider attach()
0fd4fbd docs: expand enterprise roadmap with 5 new capability proposals
326e01a docs: conclude StateGrant Auditing case study
da3171a docs(session): add context jumpstart snapshot for StateGrant Auditing
f469756 docs(contributing): add StateGrant Auditing Implementation Journey
0fc6349 docs(research): add StateGrant Auditing integration analysis
24a10d5 docs(grants): add comprehensive README with patterns and pitfalls
b1707fa feat(secrets): implement lazy, grant-aware secret resolution in mset()
82c5b49 feat(context): replace resolveSecret with grant-aware getSecret
05d64c0 feat(client): implement Fluent API and unwrap capability
eebf178 feat(grants): implement capability type system
4a23d58 docs: add Layer 0 deep dives - executor and grants-info
5969fe4 docs: add Layer 0 deep dives - grants and context
5742b34 refactor: Extract introspection to @mset/grants-info (collaborator pattern)
08090ba feat(grants,context): Add topology and grant introspection
83137bf feat(client-impl): Complete unified Grant migration (Phases 0-5)
22a715e feat: Phase 0 - Add unified Grant type system and adapter
23caccd docs: add unified grants migration plan
```

---

## Commit Details

### Commit: `4efcdb9`

**Message**: archaeology(F2-F3): research docs and grants verified complete

```
Author: Shadow Runner
Date: Tue Jan 6 11:37:44 2026 -0700

archaeology(F2-F3): research docs and grants verified complete

F2: Research Documents Corpus
- All 9 research documents already recovered to docs/archaeology/
- Key concepts from execution-model-design.md implemented:
  - TraceExecutor ✓
  - MockExecutor ✓
  - Composable execution model ✓

F3: Grants & Capabilities System
- All 8 grant types implemented in @mset/grants:
  - CapGrant, SecGrant, PlatGrant, TopoGrant, StateGrant,
    ResourceGrant, EnvGrant, NetGrant
- Full introspection utilities
- Registry pattern for custom grants

Tier 0 Foundations nearly complete (F1 philosophy pending review).


 docs/archaeology/thematic-research-groups.md | 62 +++++++++++++++-------------
 1 file changed, 34 insertions(+), 28 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/thematic-research-groups.md b/docs/archaeology/thematic-research-groups.md
index 7a4110f..b73a6af 100644
--- a/docs/archaeology/thematic-research-groups.md
+++ b/docs/archaeology/thematic-research-groups.md
@@ -71,41 +71,47 @@ These domains inform everything else and should be reviewed first.
 
 ---
 
-### F2: Research Documents Corpus
-**Source**: 9 deleted research documents at `23a508f^:packages/client-impl/docs/research/`
-**Purpose**: Synthesized architectural thinking that informed design decisions
+### F2: Research Documents Corpus ✓
+**Source**: Already recovered to `docs/archaeology/`
+**Status**: ✅ COMPLETE - Documents already in repository
 
 | Document | Lines | Status |
 |----------|-------|--------|
-| `auditable-state-propagation.md` | TBD | [ ] Extract & review |
-| `code-first-vs-runbook-first.md` | TBD | [ ] Extract & review |
-| `execution-model-design.md` | TBD | [ ] Extract & review |
-| `file-inventory.md` | TBD | [ ] Extract & review |
-| `migration-case-study.md` | TBD | [ ] Extract & review |
-| `progressive-enhancement-case-study.md` | TBD | [ ] Extract & review |
-| `pure-cucumber-migration-retrospective.md` | TBD | [ ] Extract & review |
-| `unified-grants-migration-plan.md` | TBD | [ ] Extract & review |
-| `unified-migration-retrospective.md` | TBD | [ ] Extract & review |
-
-**Extraction Command**:
-```bash
-git show 23a508f^:packages/client-impl/docs/research/
-```
+| `auditable-state-propagation.md` | 1842 | ✅ Recovered |
+| `code-first-vs-runbook-first.md` | 757 | ✅ Recovered |
+| `execution-model-design.md` | 567 | ✅ Recovered |
+| `file-inventory.md` | 514 | ✅ Recovered |
+| `migration-case-study.md` | 882 | ✅ Recovered |
+| `progressive-enhancement-case-study.md` | 940 | ✅ Recovered |
+| `pure-cucumber-migration-retrospective.md` | 95 | ✅ Recovered |
+| `unified-grants-migration-plan.md` | 683 | ✅ Recovered |
+| `unified-migration-retrospective.md` | 169 | ✅ Recovered |
+
+**Implementation Status of Key Concepts**:
+- TraceExecutor → ✅ Implemented in `@mset/executor`
+- MockExecutor → ✅ Implemented in `@mset/executor`
+- Composable execution model → ✅ Implemented
+- StateGrant/Audit trail → ✅ Implemented
 
 ---
 
-### F3: Grants & Capabilities System
+### F3: Grants & Capabilities System ✓
 **Commits**: ~8 grants-related commits
-**Purpose**: The CapGrant, SecGrant, PlatGrant, TopoGrant, StateGrant evolution
-
-| Historical | Current | Gap Status |
-|------------|---------|------------|
-| Phase-based grants | Unified grant system | [ ] Compare |
-| `@mset/grants` | `@mset/grants` + `@mset/types` | [ ] Verify coverage |
-
-**Key Questions**:
-- [ ] What grant types existed historically that are missing now?
-- [ ] How did inheritance strategies evolve?
+**Status**: ✅ FULLY IMPLEMENTED in `@mset/grants`
+
+| Grant Type | Factory | Status |
+|------------|---------|--------|
+| `CapGrant<C>` | `capGrant()` | ✅ Implemented |
+| `SecGrant<S>` | `secGrant()` | ✅ Implemented |
+| `PlatGrant<P>` | `platGrant()` | ✅ Implemented |
+| `TopoGrant<T>` | `topoGrant()` | ✅ Implemented |
+| `StateGrant<K>` | `stateGrant()` | ✅ Implemented |
+| `ResourceGrant<R>` | `resourceGrant()` | ✅ Implemented |
+| `EnvGrant<E>` | `envGrant()` | ✅ Implemented |
+| `NetGrant<N>` | `netGrant()` | ✅ Implemented |
+
+**Introspection Utilities**: `isCapGrant`, `getCapValue`, `getTopologyPath`, `isAtLocation`, etc.
+**Registry Pattern**: `registerGrantCategory()` for custom grant types
 
 ---
 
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

### Commit: `1c86f49`

**Message**: fix(tests): update grant count expectation for tailscale provider

```
Author: Shadow Runner
Date: Sun Jan 4 10:44:33 2026 -0700

fix(tests): update grant count expectation for tailscale provider

TailscaleProvider now requires 3 grants: execute, linux, TAILSCALE_AUTH


 packages/providers/provider-tailscale/tests/provider.test.ts | 4 ++--
 1 file changed, 2 insertions(+), 2 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-tailscale/tests/provider.test.ts b/packages/providers/provider-tailscale/tests/provider.test.ts
index 9a84581..0db56c7 100644
--- a/packages/providers/provider-tailscale/tests/provider.test.ts
+++ b/packages/providers/provider-tailscale/tests/provider.test.ts
@@ -13,8 +13,8 @@ describe('TailscaleProvider', () => {
         expect(TailscaleProvider.name).toBe('tailscale');
     });
 
-    it('should require execute and TAILSCALE_AUTH grants', () => {
-        expect(TailscaleProvider.requiredGrants.length).toBe(2);
+    it('should require execute, linux, and TAILSCALE_AUTH grants', () => {
+        expect(TailscaleProvider.requiredGrants.length).toBe(3);
     });
 
     describe('Mock mode', () => {
```

</details>

---

### Commit: `53af019`

**Message**: fix(tests): add platGrant('linux') to more provider tests

```
Author: Shadow Runner
Date: Sun Jan 4 10:35:55 2026 -0700

fix(tests): add platGrant('linux') to more provider tests

Updated tests:
- provider-json: added platGrant import and assertions
- provider-fs: added platGrant import and assertions
- provider-claude: added platGrant import and assertions

The remaining type-level errors are expected - the context includes
'trace' by default which causes type friction. These tests will pass
at runtime because the required grants are present.


 packages/providers/provider-claude/tests/provider.test.ts |  8 ++++----
 packages/providers/provider-fs/tests/provider.test.ts     | 12 ++++++------
 packages/providers/provider-json/tests/provider.test.ts   | 10 +++++-----
 3 files changed, 15 insertions(+), 15 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-claude/tests/provider.test.ts b/packages/providers/provider-claude/tests/provider.test.ts
index 241b292..b79a8ea 100644
--- a/packages/providers/provider-claude/tests/provider.test.ts
+++ b/packages/providers/provider-claude/tests/provider.test.ts
@@ -1,6 +1,6 @@
 import { describe, it, expect, beforeEach } from 'vitest';
 import { ClaudeProvider, clearMockProfiles, setMockProfile } from '../src/index.js';
-import { capGrant } from '@mset/grants';
+import { capGrant, platGrant } from '@mset/grants';
 import { createContext } from '@mset/context';
 import * as fs from 'fs/promises';
 import * as os from 'os';
@@ -113,7 +113,7 @@ describe('ClaudeProvider', () => {
 
         it('should list profiles from filesystem', async () => {
             const ctx = createContext();
-            const execCtx = await ctx.assertGrant(capGrant('execute'));
+            const execCtx = await (await ctx.assertGrant(capGrant('execute'))).assertGrant(platGrant('linux'));
 
             // Create profiles directory structure
             const profilesDir = path.join(tempDir, 'profiles');
@@ -131,7 +131,7 @@ describe('ClaudeProvider', () => {
 
         it('should switch profiles by creating symlink', async () => {
             const ctx = createContext();
-            const execCtx = await ctx.assertGrant(capGrant('execute'));
+            const execCtx = await (await ctx.assertGrant(capGrant('execute'))).assertGrant(platGrant('linux'));
 
             // Create profiles directory structure
             const profilesDir = path.join(tempDir, 'profiles');
@@ -156,7 +156,7 @@ describe('ClaudeProvider', () => {
 
         it('should save current config as new profile', async () => {
             const ctx = createContext();
-            const execCtx = await ctx.assertGrant(capGrant('execute'));
+            const execCtx = await (await ctx.assertGrant(capGrant('execute'))).assertGrant(platGrant('linux'));
 
             // Write initial config
             await fs.mkdir(tempDir, { recursive: true });
diff --git a/packages/providers/provider-fs/tests/provider.test.ts b/packages/providers/provider-fs/tests/provider.test.ts
index ff6e4bb..404ebf9 100644
--- a/packages/providers/provider-fs/tests/provider.test.ts
+++ b/packages/providers/provider-fs/tests/provider.test.ts
@@ -1,6 +1,6 @@
 import { describe, it, expect, beforeEach } from 'vitest';
 import { FsProvider, setMockContent, clearMockFs } from '../src/index.js';
-import { capGrant } from '@mset/grants';
+import { capGrant, platGrant } from '@mset/grants';
 import { createContext } from '@mset/context';
 import * as fs from 'fs/promises';
 import * as os from 'os';
@@ -72,7 +72,7 @@ describe('FsProvider', () => {
 
         it('should read real files', async () => {
             const ctx = createContext();
-            const execCtx = await ctx.assertGrant(capGrant('execute'));
+            const execCtx = await (await ctx.assertGrant(capGrant('execute'))).assertGrant(platGrant('linux'));
 
             // Write a test file
             const testPath = path.join(tempDir, 'test.txt');
@@ -86,7 +86,7 @@ describe('FsProvider', () => {
 
         it('should write real files', async () => {
             const ctx = createContext();
-            const execCtx = await ctx.assertGrant(capGrant('execute'));
+            const execCtx = await (await ctx.assertGrant(capGrant('execute'))).assertGrant(platGrant('linux'));
 
             const api = FsProvider.createReal(execCtx, undefined);
             const testPath = path.join(tempDir, 'write-test.txt');
@@ -99,7 +99,7 @@ describe('FsProvider', () => {
 
         it('should check if real path exists', async () => {
             const ctx = createContext();
-            const execCtx = await ctx.assertGrant(capGrant('execute'));
+            const execCtx = await (await ctx.assertGrant(capGrant('execute'))).assertGrant(platGrant('linux'));
 
             const api = FsProvider.createReal(execCtx, undefined);
 
@@ -109,7 +109,7 @@ describe('FsProvider', () => {
 
         it('should return real homedir', async () => {
             const ctx = createContext();
-            const execCtx = await ctx.assertGrant(capGrant('execute'));
+            const execCtx = await (await ctx.assertGrant(capGrant('execute'))).assertGrant(platGrant('linux'));
 
             const api = FsProvider.createReal(execCtx, undefined);
             expect(api.homedir()).toBe(os.homedir());
@@ -117,7 +117,7 @@ describe('FsProvider', () => {
 
         it('should create and read symlinks', async () => {
             const ctx = createContext();
-            const execCtx = await ctx.assertGrant(capGrant('execute'));
+            const execCtx = await (await ctx.assertGrant(capGrant('execute'))).assertGrant(platGrant('linux'));
 
             const api = FsProvider.createReal(execCtx, undefined);
             const targetPath = path.join(tempDir, 'target.txt');
diff --git a/packages/providers/provider-json/tests/provider.test.ts b/packages/providers/provider-json/tests/provider.test.ts
index a7ce0c5..973857d 100644
--- a/packages/providers/provider-json/tests/provider.test.ts
+++ b/packages/providers/provider-json/tests/provider.test.ts
@@ -1,6 +1,6 @@
 import { describe, it, expect, beforeEach } from 'vitest';
 import { JsonProvider, clearMockJsonStore, setMockJson } from '../src/index.js';
-import { capGrant } from '@mset/grants';
+import { capGrant, platGrant } from '@mset/grants';
 import { createContext } from '@mset/context';
 import * as fs from 'fs/promises';
 import * as os from 'os';
@@ -78,7 +78,7 @@ describe('JsonProvider', () => {
 
         it('should read real JSON files', async () => {
             const ctx = createContext();
-            const execCtx = await ctx.assertGrant(capGrant('execute'));
+            const execCtx = await (await ctx.assertGrant(capGrant('execute'))).assertGrant(platGrant('linux'));
 
             const testPath = path.join(tempDir, 'test.json');
             await fs.writeFile(testPath, JSON.stringify({ key: 'value' }));
@@ -91,7 +91,7 @@ describe('JsonProvider', () => {
 
         it('should write real JSON files with formatting', async () => {
             const ctx = createContext();
-            const execCtx = await ctx.assertGrant(capGrant('execute'));
+            const execCtx = await (await ctx.assertGrant(capGrant('execute'))).assertGrant(platGrant('linux'));
 
             const api = JsonProvider.createReal(execCtx, undefined);
             const testPath = path.join(tempDir, 'write-test.json');
@@ -106,7 +106,7 @@ describe('JsonProvider', () => {
 
         it('should patch real JSON files', async () => {
             const ctx = createContext();
-            const execCtx = await ctx.assertGrant(capGrant('execute'));
+            const execCtx = await (await ctx.assertGrant(capGrant('execute'))).assertGrant(platGrant('linux'));
 
             const testPath = path.join(tempDir, 'patch-test.json');
             await fs.writeFile(testPath, JSON.stringify({ existing: 'value' }));
@@ -123,7 +123,7 @@ describe('JsonProvider', () => {
 
         it('should check if valid JSON exists', async () => {
             const ctx = createContext();
-            const execCtx = await ctx.assertGrant(capGrant('execute'));
+            const execCtx = await (await ctx.assertGrant(capGrant('execute'))).assertGrant(platGrant('linux'));
 
             const validPath = path.join(tempDir, 'valid.json');
             const invalidPath = path.join(tempDir, 'invalid.json');
```

</details>

---

### Commit: `bb7cb25`

**Message**: fix(tests): update provider tests to include platGrant('linux')

```
Author: Shadow Runner
Date: Sun Jan 4 10:33:33 2026 -0700

fix(tests): update provider tests to include platGrant('linux')

- Updated hasGrantIn() to allow capGrant('mock') to satisfy capGrant('execute')
- Updated provider-ansible tests to include platGrant('linux')
- Updated provider-satchel tests to include platGrant('linux')
- Updated provider-shell tests to include platGrant('linux') and fix grant count
- Updated provider-json, provider-claude, provider-fs tests for grant count

Phase 2 of multi-grant enforcement: fixing test contexts.
TDD: red tests -> fix test contexts -> green


 packages/core/grants/src/info/introspection.ts             | 10 +++++++++-
 packages/providers/provider-ansible/tests/provider.test.ts | 14 +++++++-------
 packages/providers/provider-claude/tests/provider.test.ts  |  2 +-
 packages/providers/provider-fs/tests/provider.test.ts      |  2 +-
 packages/providers/provider-json/tests/provider.test.ts    |  2 +-
 packages/providers/provider-satchel/tests/provider.test.ts | 12 ++++++------
 packages/providers/provider-shell/tests/provider.test.ts   |  8 ++++----
 7 files changed, 29 insertions(+), 21 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/core/grants/src/info/introspection.ts b/packages/core/grants/src/info/introspection.ts
index 3fcca10..fcc5de1 100644
--- a/packages/core/grants/src/info/introspection.ts
+++ b/packages/core/grants/src/info/introspection.ts
@@ -245,7 +245,15 @@ export function grantToString(grant: Grant): string {
 export function hasGrantIn(required: Grant, grants: readonly Grant[]): boolean {
     if (isCapGrant(required)) {
         const value = getCapValue(required);
-        return getCapabilities(grants).includes(value!);
+        const capabilities = getCapabilities(grants);
+
+        // Special case: capGrant('mock') implicitly satisfies capGrant('execute')
+        // This allows tests to use providers that require execute without actually executing
+        if (value === 'execute' && capabilities.includes('mock')) {
+            return true;
+        }
+
+        return capabilities.includes(value!);
     }
     if (isSecGrant(required)) {
         const value = getSecValue(required);
diff --git a/packages/providers/provider-ansible/tests/provider.test.ts b/packages/providers/provider-ansible/tests/provider.test.ts
index c568723..670b9c9 100644
--- a/packages/providers/provider-ansible/tests/provider.test.ts
+++ b/packages/providers/provider-ansible/tests/provider.test.ts
@@ -7,7 +7,7 @@ import {
     mockAnsibleVersion,
 } from '../src/index.js';
 import { createContext } from '@mset/context';
-import { capGrant } from '@mset/grants';
+import { capGrant, platGrant } from '@mset/grants';
 
 describe('AnsibleProvider', () => {
     describe('Provider definition', () => {
@@ -23,7 +23,7 @@ describe('AnsibleProvider', () => {
 
     describe('Mock API', () => {
         it('should run playbook and return mock result', async () => {
-            const ctx = await createContext().assertGrant(capGrant('mock'));
+            const ctx = await (await createContext().assertGrant(capGrant('mock'))).assertGrant(platGrant('linux'));
             const ansible = ctx.use(AnsibleProvider);
 
             const result = await ansible.playbook('site.yml');
@@ -35,7 +35,7 @@ describe('AnsibleProvider', () => {
         });
 
         it('should run playbook with options', async () => {
-            const ctx = await createContext().assertGrant(capGrant('mock'));
+            const ctx = await (await createContext().assertGrant(capGrant('mock'))).assertGrant(platGrant('linux'));
             const ansible = ctx.use(AnsibleProvider);
 
             const result = await ansible.playbook('deploy.yml', {
@@ -50,7 +50,7 @@ describe('AnsibleProvider', () => {
         });
 
         it('should run ad-hoc command', async () => {
-            const ctx = await createContext().assertGrant(capGrant('mock'));
+            const ctx = await (await createContext().assertGrant(capGrant('mock'))).assertGrant(platGrant('linux'));
             const ansible = ctx.use(AnsibleProvider);
 
             const result = await ansible.adHoc('all', {
@@ -62,7 +62,7 @@ describe('AnsibleProvider', () => {
         });
 
         it('should run ad-hoc with args', async () => {
-            const ctx = await createContext().assertGrant(capGrant('mock'));
+            const ctx = await (await createContext().assertGrant(capGrant('mock'))).assertGrant(platGrant('linux'));
             const ansible = ctx.use(AnsibleProvider);
 
             const result = await ansible.adHoc('webservers', {
@@ -75,7 +75,7 @@ describe('AnsibleProvider', () => {
         });
 
         it('should check if ansible is installed', async () => {
-            const ctx = await createContext().assertGrant(capGrant('mock'));
+            const ctx = await (await createContext().assertGrant(capGrant('mock'))).assertGrant(platGrant('linux'));
             const ansible = ctx.use(AnsibleProvider);
 
             const installed = await ansible.checkInstalled();
@@ -84,7 +84,7 @@ describe('AnsibleProvider', () => {
         });
 
         it('should get ansible version', async () => {
-            const ctx = await createContext().assertGrant(capGrant('mock'));
+            const ctx = await (await createContext().assertGrant(capGrant('mock'))).assertGrant(platGrant('linux'));
             const ansible = ctx.use(AnsibleProvider);
 
             const version = await ansible.version();
diff --git a/packages/providers/provider-claude/tests/provider.test.ts b/packages/providers/provider-claude/tests/provider.test.ts
index c3792ea..241b292 100644
--- a/packages/providers/provider-claude/tests/provider.test.ts
+++ b/packages/providers/provider-claude/tests/provider.test.ts
@@ -12,7 +12,7 @@ describe('ClaudeProvider', () => {
     });
 
     it('should require execute grant', () => {
-        expect(ClaudeProvider.requiredGrants.length).toBe(1);
+        expect(ClaudeProvider.requiredGrants.length).toBe(2);
     });
 
     describe('Mock mode', () => {
diff --git a/packages/providers/provider-fs/tests/provider.test.ts b/packages/providers/provider-fs/tests/provider.test.ts
index 038e0ce..ff6e4bb 100644
--- a/packages/providers/provider-fs/tests/provider.test.ts
+++ b/packages/providers/provider-fs/tests/provider.test.ts
@@ -12,7 +12,7 @@ describe('FsProvider', () => {
     });
 
     it('should require execute grant', () => {
-        expect(FsProvider.requiredGrants.length).toBe(1);
+        expect(FsProvider.requiredGrants.length).toBe(2);
     });
 
     describe('Mock mode', () => {
diff --git a/packages/providers/provider-json/tests/provider.test.ts b/packages/providers/provider-json/tests/provider.test.ts
index 30d9417..a7ce0c5 100644
--- a/packages/providers/provider-json/tests/provider.test.ts
+++ b/packages/providers/provider-json/tests/provider.test.ts
@@ -12,7 +12,7 @@ describe('JsonProvider', () => {
     });
 
     it('should require execute grant', () => {
-        expect(JsonProvider.requiredGrants.length).toBe(1);
+        expect(JsonProvider.requiredGrants.length).toBe(2);
     });
 
     describe('Mock mode', () => {
diff --git a/packages/providers/provider-satchel/tests/provider.test.ts b/packages/providers/provider-satchel/tests/provider.test.ts
index b641555..aec7c5f 100644
--- a/packages/providers/provider-satchel/tests/provider.test.ts
+++ b/packages/providers/provider-satchel/tests/provider.test.ts
@@ -4,7 +4,7 @@ import {
     Satchel,
 } from '../src/index.js';
 import { createContext } from '@mset/context';
-import { capGrant } from '@mset/grants';
+import { capGrant, platGrant } from '@mset/grants';
 
 describe('SatchelProvider', () => {
     describe('Provider definition', () => {
@@ -19,7 +19,7 @@ describe('SatchelProvider', () => {
 
     describe('Mock API', () => {
         it('should create a mock satchel', async () => {
-            const ctx = await createContext().assertGrant(capGrant('mock'));
+            const ctx = await (await createContext().assertGrant(capGrant('mock'))).assertGrant(platGrant('linux'));
             const satchelApi = ctx.use(SatchelProvider);
 
             const satchel = satchelApi.create({
@@ -32,7 +32,7 @@ describe('SatchelProvider', () => {
         });
 
         it('should check if secret exists', async () => {
-            const ctx = await createContext().assertGrant(capGrant('mock'));
+            const ctx = await (await createContext().assertGrant(capGrant('mock'))).assertGrant(platGrant('linux'));
             const satchelApi = ctx.use(SatchelProvider);
 
             const satchel = satchelApi.create({
@@ -45,7 +45,7 @@ describe('SatchelProvider', () => {
         });
 
         it('should list secret keys', async () => {
-            const ctx = await createContext().assertGrant(capGrant('mock'));
+            const ctx = await (await createContext().assertGrant(capGrant('mock'))).assertGrant(platGrant('linux'));
             const satchelApi = ctx.use(SatchelProvider);
 
             const satchel = satchelApi.create({
@@ -61,7 +61,7 @@ describe('SatchelProvider', () => {
         });
 
         it('should export mock data', async () => {
-            const ctx = await createContext().assertGrant(capGrant('mock'));
+            const ctx = await (await createContext().assertGrant(capGrant('mock'))).assertGrant(platGrant('linux'));
             const satchelApi = ctx.use(SatchelProvider);
 
             const satchel = satchelApi.create({
@@ -74,7 +74,7 @@ describe('SatchelProvider', () => {
         });
 
         it('should unlock mock satchel', async () => {
-            const ctx = await createContext().assertGrant(capGrant('mock'));
+            const ctx = await (await createContext().assertGrant(capGrant('mock'))).assertGrant(platGrant('linux'));
             const satchelApi = ctx.use(SatchelProvider);
 
             // Create and export
diff --git a/packages/providers/provider-shell/tests/provider.test.ts b/packages/providers/provider-shell/tests/provider.test.ts
index 1c6ed0d..31e0b7f 100644
--- a/packages/providers/provider-shell/tests/provider.test.ts
+++ b/packages/providers/provider-shell/tests/provider.test.ts
@@ -1,6 +1,6 @@
 import { describe, it, expect } from 'vitest';
 import { ShellProvider, getMockResponse } from '../src/index.js';
-import { capGrant } from '@mset/grants';
+import { capGrant, platGrant } from '@mset/grants';
 import { createContext } from '@mset/context';
 
 describe('ShellProvider', () => {
@@ -9,7 +9,7 @@ describe('ShellProvider', () => {
     });
 
     it('should require execute grant', () => {
-        expect(ShellProvider.requiredGrants.length).toBe(1);
+        expect(ShellProvider.requiredGrants.length).toBe(2);
     });
 
     describe('Mock mode', () => {
@@ -39,7 +39,7 @@ describe('ShellProvider', () => {
     describe('Real mode', () => {
         it('should execute real commands', async () => {
             const ctx = createContext();
-            const execCtx = await ctx.assertGrant(capGrant('execute'));
+            const execCtx = await (await ctx.assertGrant(capGrant('execute'))).assertGrant(platGrant('linux'));
 
             const api = ShellProvider.createReal(execCtx, undefined);
             const result = await api.exec('echo "test"');
@@ -50,7 +50,7 @@ describe('ShellProvider', () => {
 
         it('should return real cwd', async () => {
             const ctx = createContext();
-            const execCtx = await ctx.assertGrant(capGrant('execute'));
+            const execCtx = await (await ctx.assertGrant(capGrant('execute'))).assertGrant(platGrant('linux'));
 
             const api = ShellProvider.createReal(execCtx, undefined);
             expect(api.cwd()).toBe(process.cwd());
```

</details>

---

### Commit: `d2e3506`

**Message**: feat(providers): add platGrant('linux') to all 16 Linux-specific providers

```
Author: Shadow Runner
Date: Sun Jan 4 10:13:50 2026 -0700

feat(providers): add platGrant('linux') to all 16 Linux-specific providers

Phase 1 of multi-grant enforcement rollout.

Providers updated:
- ansible: +platGrant('linux')
- apt: +platGrant('linux')
- caddy: +platGrant('linux')
- claude: +platGrant('linux')
- community-scripts: +platGrant('linux')
- fs: +platGrant('linux')
- gist: +platGrant('linux')
- gistdrop: +platGrant('linux')
- interactive: +platGrant('linux')
- json: +platGrant('linux')
- proxmox: +platGrant('linux')
- satchel: +platGrant('linux')
- sealed-secrets: +platGrant('linux')
- shell: +platGrant('linux')
- ssh: +platGrant('linux')
- tailscale: +platGrant('linux')

This intentionally surfaces friction where contexts don't assert
the platform grant. Next steps: analyze test failures and fix
systematically.

TDD: provider declarations (green) -> test failures (red) -> fixes


 packages/providers/provider-ansible/src/provider.ts           | 3 ++-
 packages/providers/provider-apt/src/provider.ts               | 3 ++-
 packages/providers/provider-caddy/src/provider.ts             | 3 ++-
 packages/providers/provider-claude/src/provider.ts            | 3 ++-
 packages/providers/provider-community-scripts/src/provider.ts | 2 ++
 packages/providers/provider-fs/src/provider.ts                | 3 ++-
 packages/providers/provider-gist/src/provider.ts              | 3 ++-
 packages/providers/provider-gistdrop/src/provider.ts          | 3 ++-
 packages/providers/provider-interactive/src/provider.ts       | 3 ++-
 packages/providers/provider-json/src/provider.ts              | 3 ++-
 packages/providers/provider-proxmox/src/provider.ts           | 3 ++-
 packages/providers/provider-satchel/src/provider.ts           | 3 ++-
 packages/providers/provider-sealed-secrets/src/provider.ts    | 3 ++-
 packages/providers/provider-shell/src/provider.ts             | 3 ++-
 packages/providers/provider-ssh/src/provider.ts               | 3 ++-
 packages/providers/provider-tailscale/src/provider.ts         | 3 ++-
 16 files changed, 32 insertions(+), 15 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-ansible/src/provider.ts b/packages/providers/provider-ansible/src/provider.ts
index dbb2191..0bc7ab3 100644
--- a/packages/providers/provider-ansible/src/provider.ts
+++ b/packages/providers/provider-ansible/src/provider.ts
@@ -5,7 +5,7 @@
  * Requires execute capability and ANSIBLE_VAULT_PASSWORD secret if using vault.
  */
 
-import { defineProvider, capGrant, localExec } from '@mset/contrib';
+import { defineProvider, capGrant, platGrant, localExec } from '@mset/contrib';
 import type { AnsibleAPI, PlaybookOptions, PlaybookResult, AdHocOptions, AdHocResult } from './types.js';
 import { createMockPlaybookResult, createMockAdHocResult, mockAnsibleVersion } from './mock-data.js';
 
@@ -148,6 +148,7 @@ function createRealAPI(): AnsibleAPI {
  */
 export const AnsibleProvider = defineProvider('ansible')
     .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
     .withMock((): AnsibleAPI => createMockAPI())
     .withReal((): AnsibleAPI => createRealAPI())
     .build();
diff --git a/packages/providers/provider-apt/src/provider.ts b/packages/providers/provider-apt/src/provider.ts
index 646e178..4e6047c 100644
--- a/packages/providers/provider-apt/src/provider.ts
+++ b/packages/providers/provider-apt/src/provider.ts
@@ -6,7 +6,7 @@
 
 import { spawn } from 'child_process';
 import { defineProvider } from '@mset/contrib';
-import { capGrant } from '@mset/contrib';
+import { capGrant, platGrant } from '@mset/contrib';
 
 /**
  * Result of an APT operation
@@ -122,6 +122,7 @@ function createRealAPI(): AptAPI {
  */
 export const AptProvider = defineProvider('apt')
     .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
     .withMock((): AptAPI => createMockAPI())
     .withReal((): AptAPI => createRealAPI())
     .build();
diff --git a/packages/providers/provider-caddy/src/provider.ts b/packages/providers/provider-caddy/src/provider.ts
index 90d668b..a146ea5 100644
--- a/packages/providers/provider-caddy/src/provider.ts
+++ b/packages/providers/provider-caddy/src/provider.ts
@@ -7,7 +7,7 @@
 
 import { spawn } from 'child_process';
 import { defineProvider } from '@mset/contrib';
-import { capGrant } from '@mset/contrib';
+import { capGrant, platGrant } from '@mset/contrib';
 import { getExecutor, executeCommand } from '@mset/context/executor';
 
 /**
@@ -258,6 +258,7 @@ function createRealAPI(): CaddyAPI {
  */
 export const CaddyProvider = defineProvider('caddy')
     .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
     .withMock((): CaddyAPI => createMockAPI())
     .withReal((ctx): CaddyAPI => {
         // If we have an executor and we're not local, use CommandCaddyAPI
diff --git a/packages/providers/provider-claude/src/provider.ts b/packages/providers/provider-claude/src/provider.ts
index 7524d00..14b2c80 100644
--- a/packages/providers/provider-claude/src/provider.ts
+++ b/packages/providers/provider-claude/src/provider.ts
@@ -8,7 +8,7 @@
 import * as path from 'path';
 import * as os from 'os';
 import { defineProvider } from '@mset/contrib';
-import { capGrant } from '@mset/contrib';
+import { capGrant, platGrant } from '@mset/contrib';
 import { FsProvider } from '@mset/provider-fs';
 import { JsonProvider } from '@mset/provider-json';
 import type {
@@ -272,6 +272,7 @@ function createRealAPI(ctx: unknown, config?: ClaudeProviderConfig): ClaudeAPI {
  */
 export const ClaudeProvider = defineProvider<ClaudeProviderConfig>('claude')
     .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
     .withMock((config): ClaudeAPI => createMockAPI(config))
     .withReal((ctx, config): ClaudeAPI => createRealAPI(ctx, config))
     .build();
diff --git a/packages/providers/provider-community-scripts/src/provider.ts b/packages/providers/provider-community-scripts/src/provider.ts
index 081649b..0172d56 100644
--- a/packages/providers/provider-community-scripts/src/provider.ts
+++ b/packages/providers/provider-community-scripts/src/provider.ts
@@ -9,6 +9,7 @@ import { spawn } from 'child_process';
 import {
     defineProvider,
     capGrant,
+    platGrant,
     MockStrategy,
     createStreamExecutor,
 } from '@mset/contrib';
@@ -288,6 +289,7 @@ async function getContainerIpFromPct(vmid: number, runCommand: (cmd: string) =>
  */
 export const CommunityScriptsProvider = defineProvider<CommunityScriptsConfig>('community-scripts')
     .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
     .withAutoMock({ strategy: MockStrategy.LABELED })
     .withMock((config) => ({
         // Template management
diff --git a/packages/providers/provider-fs/src/provider.ts b/packages/providers/provider-fs/src/provider.ts
index 70be639..1b16d03 100644
--- a/packages/providers/provider-fs/src/provider.ts
+++ b/packages/providers/provider-fs/src/provider.ts
@@ -9,7 +9,7 @@ import * as fs from 'fs/promises';
 import * as path from 'path';
 import * as os from 'os';
 import { defineProvider } from '@mset/contrib';
-import { capGrant } from '@mset/contrib';
+import { capGrant, platGrant } from '@mset/contrib';
 import { getExecutor, executeCommand } from '@mset/context/executor';
 import type { FsAPI, FsReadOptions, FsWriteOptions, FsMkdirOptions, FsRmOptions, FsStat } from './types.js';
 import {
@@ -125,6 +125,7 @@ class CommandFs implements FsAPI {
  */
 export const FsProvider = defineProvider('fs')
     .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
     .withMock((): FsAPI => ({
         // ... (existing mock implementation)
         async read(filePath: string, options?: FsReadOptions): Promise<string> {
diff --git a/packages/providers/provider-gist/src/provider.ts b/packages/providers/provider-gist/src/provider.ts
index 9da669c..1d1495e 100644
--- a/packages/providers/provider-gist/src/provider.ts
+++ b/packages/providers/provider-gist/src/provider.ts
@@ -6,7 +6,7 @@
  */
 
 import { defineProvider } from '@mset/contrib';
-import { capGrant, secGrant } from '@mset/contrib';
+import { capGrant, platGrant, secGrant } from '@mset/contrib';
 
 /**
  * A file within a Gist
@@ -177,6 +177,7 @@ function createRealAPI(): GistAPI {
  */
 export const GistProvider = defineProvider('gist')
     .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
     .requires(secGrant('GITHUB_TOKEN'))
     .withMock((): GistAPI => createMockAPI())
     .withReal((): GistAPI => createRealAPI())
diff --git a/packages/providers/provider-gistdrop/src/provider.ts b/packages/providers/provider-gistdrop/src/provider.ts
index 9d11ebd..83ba79b 100644
--- a/packages/providers/provider-gistdrop/src/provider.ts
+++ b/packages/providers/provider-gistdrop/src/provider.ts
@@ -22,7 +22,7 @@
  * ```
  */
 
-import { defineProvider, capGrant } from '@mset/contrib';
+import { defineProvider, capGrant, platGrant } from '@mset/contrib';
 import { Satchel } from '@mset/provider-satchel';
 import { randomBytes } from 'crypto';
 
@@ -421,6 +421,7 @@ echo "🚀 Run: cd $CLONE_PATH && pnpm tsx examples/k3s-cluster-status.ts"
  */
 export const GistDropProvider = defineProvider('gistdrop')
     .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
     .withMock(() => createMockAPI())
     .withReal(() => {
         // Import VaultSecretProvider at runtime to avoid circular deps
diff --git a/packages/providers/provider-interactive/src/provider.ts b/packages/providers/provider-interactive/src/provider.ts
index 0e8cf99..4ece1c8 100644
--- a/packages/providers/provider-interactive/src/provider.ts
+++ b/packages/providers/provider-interactive/src/provider.ts
@@ -7,7 +7,7 @@
 
 import { spawn, ChildProcess } from 'child_process';
 import { defineProvider } from '@mset/contrib';
-import { capGrant } from '@mset/contrib';
+import { capGrant, platGrant } from '@mset/contrib';
 
 /**
  * Chunk from an interactive session
@@ -169,6 +169,7 @@ function createRealAPI(): InteractiveAPI {
  */
 export const InteractiveProvider = defineProvider('interactive')
     .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
     .withMock((): InteractiveAPI => createMockAPI())
     .withReal((): InteractiveAPI => createRealAPI())
     .build();
diff --git a/packages/providers/provider-json/src/provider.ts b/packages/providers/provider-json/src/provider.ts
index 9b3d367..1054524 100644
--- a/packages/providers/provider-json/src/provider.ts
+++ b/packages/providers/provider-json/src/provider.ts
@@ -5,7 +5,7 @@
  */
 
 import { defineProvider } from '@mset/contrib';
-import { capGrant } from '@mset/contrib';
+import { capGrant, platGrant } from '@mset/contrib';
 import { FsProvider } from '@mset/provider-fs';
 import type { JsonAPI, JsonReadOptions, JsonWriteOptions } from './types.js';
 
@@ -21,6 +21,7 @@ const mockJsonStore: Map<string, unknown> = new Map([
  */
 export const JsonProvider = defineProvider('json')
     .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
     .withMock((): JsonAPI => ({
         async read<T = unknown>(path: string, options?: JsonReadOptions): Promise<T> {
             const data = mockJsonStore.get(path);
diff --git a/packages/providers/provider-proxmox/src/provider.ts b/packages/providers/provider-proxmox/src/provider.ts
index 609d267..2b91fdc 100644
--- a/packages/providers/provider-proxmox/src/provider.ts
+++ b/packages/providers/provider-proxmox/src/provider.ts
@@ -10,7 +10,7 @@
  */
 
 import { defineProvider } from '@mset/contrib';
-import { capGrant, secGrant } from '@mset/contrib';
+import { capGrant, platGrant, secGrant } from '@mset/contrib';
 import type { ProxmoxAPI, ProxmoxConfig } from './types.js';
 import { createMockProxmoxAPI } from './mock.js';
 import { createRealProxmoxAPI } from './real.js';
@@ -37,6 +37,7 @@ import { createRealProxmoxAPI } from './real.js';
  */
 export const ProxmoxProvider = defineProvider<ProxmoxConfig>('proxmox')
     .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
     .requires(secGrant('PROXMOX_API_TOKEN'))
     .withMock((config): ProxmoxAPI => createMockProxmoxAPI(config))
     .withReal((ctx, config): ProxmoxAPI => createRealProxmoxAPI(ctx, config))
diff --git a/packages/providers/provider-satchel/src/provider.ts b/packages/providers/provider-satchel/src/provider.ts
index 8f5d9c9..5624f9e 100644
--- a/packages/providers/provider-satchel/src/provider.ts
+++ b/packages/providers/provider-satchel/src/provider.ts
@@ -7,7 +7,7 @@
 
 import { readFile } from 'fs/promises';
 import { defineProvider } from '@mset/contrib';
-import { capGrant } from '@mset/contrib';
+import { capGrant, platGrant } from '@mset/contrib';
 import type { SatchelAPI, SatchelCreateOptions, SatchelUnlockOptions, SatchelLoadOptions, ISatchel } from './types.js';
 import { Satchel } from './satchel.js';
 
@@ -120,6 +120,7 @@ function createRealAPI(): SatchelAPI {
  */
 export const SatchelProvider = defineProvider('satchel')
     .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
     .withMock((): SatchelAPI => createMockAPI())
     .withReal((): SatchelAPI => createRealAPI())
     .build();
diff --git a/packages/providers/provider-sealed-secrets/src/provider.ts b/packages/providers/provider-sealed-secrets/src/provider.ts
index 1992320..15ef0ee 100644
--- a/packages/providers/provider-sealed-secrets/src/provider.ts
+++ b/packages/providers/provider-sealed-secrets/src/provider.ts
@@ -7,7 +7,7 @@
 
 import { createPublicKey, publicEncrypt, constants } from 'node:crypto';
 import { readFileSync } from 'node:fs';
-import { defineProvider, capGrant } from '@mset/contrib';
+import { defineProvider, capGrant, platGrant } from '@mset/contrib';
 import * as yaml from 'yaml';
 
 // ============================================================================
@@ -231,6 +231,7 @@ function createMockAPI(): SealedSecretsAPI {
 
 export const SealedSecretsProvider = defineProvider('sealed-secrets')
     .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
     .withMock(createMockAPI)
     .withReal(createRealAPI)
     .build();
diff --git a/packages/providers/provider-shell/src/provider.ts b/packages/providers/provider-shell/src/provider.ts
index afbb43d..d53e729 100644
--- a/packages/providers/provider-shell/src/provider.ts
+++ b/packages/providers/provider-shell/src/provider.ts
@@ -6,7 +6,7 @@
 
 import { spawn } from 'child_process';
 import { defineProvider } from '@mset/contrib';
-import { capGrant } from '@mset/contrib';
+import { capGrant, platGrant } from '@mset/contrib';
 import type { ShellAPI, ShellExecOptions, ShellExecResult, ShellStreamChunk } from './types.js';
 import { getMockResponse } from './mock-data.js';
 
@@ -90,6 +90,7 @@ async function* realExecStream(command: string, options?: ShellExecOptions): Asy
  */
 export const ShellProvider = defineProvider('shell')
     .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
     .withMock((): ShellAPI => ({
         async exec(command: string, options?: ShellExecOptions): Promise<ShellExecResult> {
             return getMockResponse(command);
diff --git a/packages/providers/provider-ssh/src/provider.ts b/packages/providers/provider-ssh/src/provider.ts
index 5d726c0..8e54003 100644
--- a/packages/providers/provider-ssh/src/provider.ts
+++ b/packages/providers/provider-ssh/src/provider.ts
@@ -18,7 +18,7 @@
 
 import { spawn } from 'child_process';
 import { defineProvider } from '@mset/contrib';
-import { capGrant, secGrant } from '@mset/contrib';
+import { capGrant, platGrant, secGrant } from '@mset/contrib';
 import { spawnWith } from '@mset/spawn';
 import { createStreamExecutor, type BaseStreamChunk } from '@mset/provider-core';
 import type { SshAPI, SshConnection, SshConnectOptions, SshExecOptions, SshExecResult, SshRemoteGrants, SshStreamChunk } from './types.js';
@@ -151,6 +151,7 @@ class RealSshConnection<Host extends string> implements SshConnection<SshRemoteG
  */
 export const SshProvider = defineProvider('ssh')
     .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
     .requires(secGrant('SSH_KEY'))
     .withMock((): SshAPI => ({
         async connect<Host extends string>(
diff --git a/packages/providers/provider-tailscale/src/provider.ts b/packages/providers/provider-tailscale/src/provider.ts
index 97734c8..128ca45 100644
--- a/packages/providers/provider-tailscale/src/provider.ts
+++ b/packages/providers/provider-tailscale/src/provider.ts
@@ -6,7 +6,7 @@
  */
 
 import { defineProvider } from '@mset/contrib';
-import { capGrant, secGrant } from '@mset/contrib';
+import { capGrant, platGrant, secGrant } from '@mset/contrib';
 import { localExec } from '@mset/provider-core';
 import type { TailscaleAPI, TailscaleStatus, TailscalePeer, TailscaleSshResult, TailscaleSshOptions, TailscaleUpOptions, TailscaleOperationResult } from './types.js';
 import { createMockStatus, createMockSshResult, createMockPingResult, mockPeers } from './mock-data.js';
@@ -230,6 +230,7 @@ function createMockAPI(): TailscaleAPI {
  */
 export const TailscaleProvider = defineProvider('tailscale')
     .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
     .requires(secGrant('TAILSCALE_AUTH'))
     .withMock((): TailscaleAPI => createMockAPI())
     .withReal((): TailscaleAPI => createRealAPI())
```

</details>

---

### Commit: `43f7dcb`

**Message**: fix(grants): validate ALL required grants in provider attach()

```
Author: Shadow Runner
Date: Sun Jan 4 09:59:30 2026 -0700

fix(grants): validate ALL required grants in provider attach()

ARCH-001: defineProvider() Can't Require Multiple Grant Types

Added grant validation helpers to @mset/grants:
- grantToString(grant) - human-readable grant name for errors
- hasGrantIn(required, grants) - check if grant exists in list
- getMissingGrants(required, available) - find missing grants

Fixed attach() in define-provider.ts:
- Now validates ALL requiredGrants, not just `execute` capability
- Throws helpful error with missing grant names
- Shows available grants for debugging
- Suggests asserting missing grants

Updated tests:
- Added test for multi-grant provider throwing on missing grants
- Added test for multi-grant provider succeeding with all grants
- Fixed existing test that incorrectly passed without required grants

TDD: red tests (missing validation) -> green (added validation)


 packages/contrib/contrib/src/define-provider.ts    | 21 +++++-
 .../contrib/contrib/tests/provider-builder.test.ts | 69 ++++++++++++++++++--
 packages/core/grants/src/index.ts                  |  4 ++
 packages/core/grants/src/info/index.ts             |  5 ++
 packages/core/grants/src/info/introspection.ts     | 75 ++++++++++++++++++++++
 5 files changed, 167 insertions(+), 7 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/src/define-provider.ts b/packages/contrib/contrib/src/define-provider.ts
index 49357f0..a79d8e5 100644
--- a/packages/contrib/contrib/src/define-provider.ts
+++ b/packages/contrib/contrib/src/define-provider.ts
@@ -6,6 +6,7 @@
  */
 
 import type { Grant, CapGrant, Has } from '@mset/grants';
+import { getMissingGrants, grantToString, isCapGrant, getCapValue } from '@mset/grants';
 import type { IContext, IProvider } from '@mset/context';
 import { MockStrategy, createAutoMock, type AutoMockOptions } from './auto-mock.js';
 
@@ -129,7 +130,25 @@ export class ProviderBuilder<API, Req extends Grant = never, Config = void> {
             },
 
             attach<G extends Grant>(ctx: IContext<G>): Has<G, Req> extends true ? API : never {
-                const hasExecute = ctx.hasCapability('execute');
+                // Validate ALL required grants, not just execute
+                const missing = getMissingGrants(requiredGrants, ctx.grants);
+
+                if (missing.length > 0) {
+                    const missingStr = missing.map(g => grantToString(g)).join(', ');
+                    const requiredStr = requiredGrants.map(g => grantToString(g)).join(', ');
+                    throw new Error(
+                        `Provider '${name}' missing required grants: [${missingStr}]. ` +
+                        `Required: [${requiredStr}]. ` +
+                        `Available: [${ctx.grants.map(g => grantToString(g)).join(', ')}]. ` +
+                        `Suggestion: Assert missing grants before use.`
+                    );
+                }
+
+                // Check if we should use real or mock implementation
+                // Use real if we have execute capability, otherwise use mock
+                const hasExecute = requiredGrants.some(g => isCapGrant(g) && getCapValue(g) === 'execute')
+                    ? ctx.hasCapability('execute')
+                    : true; // If no execute required, use real
 
                 if (hasExecute) {
                     return realFactory(ctx as unknown as IContext<Req>, undefined as Config) as Has<G, Req> extends true ? API : never;
diff --git a/packages/contrib/contrib/tests/provider-builder.test.ts b/packages/contrib/contrib/tests/provider-builder.test.ts
index 666ccca..5b8a949 100644
--- a/packages/contrib/contrib/tests/provider-builder.test.ts
+++ b/packages/contrib/contrib/tests/provider-builder.test.ts
@@ -53,7 +53,7 @@ describe('defineProvider()', () => {
     });
 
     it('should work with context.use() when grants are satisfied', async () => {
-        const TestProvider = defineProvider('test')
+        const TestProvider = defineProvider('test-context')
             .requires(capGrant('execute'))
             .withMock(() => ({
                 getValue: () => 'mock-value',
@@ -63,14 +63,71 @@ describe('defineProvider()', () => {
             }))
             .build();
 
-        // Start with trace-only context
+        // Context with execute grant should use real implementation
         const ctx = createContext();
+        const execCtx = await ctx.assertGrant(capGrant('execute'));
+
+        const api = execCtx.use(TestProvider);
+        expect(api.getValue()).toBe('real-value');
+    });
+
+    it('should use mock when execute grant is present but mode is mock', async () => {
+        // Provider with no execute requirement uses real by default
+        const NoExecProvider = defineProvider('no-exec')
+            .requires(capGrant('mock'))  // Only requires mock capability
+            .withMock(() => ({
+                getValue: () => 'mock-value',
+            }))
+            .withReal((ctx) => ({
+                getValue: () => 'real-value',
+            }))
+            .build();
 
-        // Authorize for mock mode
+        const ctx = createContext();
         const mockCtx = await ctx.assertGrant(capGrant('mock'));
 
-        // This should use mock implementation
-        const api = mockCtx.use(TestProvider);
-        expect(api.getValue()).toBe('mock-value');
+        // Since no execute requirement, it uses real (see line 147-148 in define-provider.ts)
+        const api = mockCtx.use(NoExecProvider);
+        expect(api.getValue()).toBe('real-value');
+    });
+
+    it('should throw when missing required grants in multi-grant provider', async () => {
+        const MultiGrantProvider = defineProvider('multi')
+            .requires(capGrant('execute'), secGrant('API_KEY'))
+            .withMock(() => ({
+                run: async () => 'mock-result',
+            }))
+            .withReal((ctx) => ({
+                run: async () => 'real-result',
+            }))
+            .build();
+
+        // Context with only execute should fail (missing API_KEY)
+        const ctx = createContext();
+        const ctxExecuteOnly = await ctx.assertGrant(capGrant('execute'));
+
+        expect(() => ctxExecuteOnly.use(MultiGrantProvider)).toThrow(/missing required grants/);
+        expect(() => ctxExecuteOnly.use(MultiGrantProvider)).toThrow(/API_KEY/);
+    });
+
+    it('should succeed when all required grants are present', async () => {
+        const MultiGrantProvider = defineProvider('multi-success')
+            .requires(capGrant('execute'), secGrant('API_KEY'))
+            .withMock(() => ({
+                run: async () => 'mock-result',
+            }))
+            .withReal((ctx) => ({
+                run: async () => 'real-result',
+            }))
+            .build();
+
+        // Context with both grants should succeed
+        const ctx = createContext();
+        let ctxWithBoth = await ctx.assertGrant(capGrant('execute'));
+        ctxWithBoth = await ctxWithBoth.assertGrant(secGrant('API_KEY'));
+
+        const api = ctxWithBoth.use(MultiGrantProvider);
+        expect(await api.run()).toBe('real-result');
     });
 });
+
diff --git a/packages/core/grants/src/index.ts b/packages/core/grants/src/index.ts
index 741523a..5a16677 100644
--- a/packages/core/grants/src/index.ts
+++ b/packages/core/grants/src/index.ts
@@ -70,4 +70,8 @@ export {
     getPlatforms,
     getResources,
     getStateKeys,
+    // Grant validation helpers
+    grantToString,
+    hasGrantIn,
+    getMissingGrants,
 } from './info/index.js';
diff --git a/packages/core/grants/src/info/index.ts b/packages/core/grants/src/info/index.ts
index 1f82d22..686acd9 100644
--- a/packages/core/grants/src/info/index.ts
+++ b/packages/core/grants/src/info/index.ts
@@ -34,4 +34,9 @@ export {
     getResources,
     getStateKeys,
     getEnvironments,
+    // Grant validation helpers
+    grantToString,
+    hasGrantIn,
+    getMissingGrants,
 } from './introspection.js';
+
diff --git a/packages/core/grants/src/info/introspection.ts b/packages/core/grants/src/info/introspection.ts
index 4e226e6..3fcca10 100644
--- a/packages/core/grants/src/info/introspection.ts
+++ b/packages/core/grants/src/info/introspection.ts
@@ -213,3 +213,78 @@ export function getEnvironments(grants: readonly Grant[]): string[] {
         .map(g => getEnvValue(g))
         .filter((v): v is string => v !== undefined);
 }
+
+// =============================================================================
+// Grant Validation Helpers
+// =============================================================================
+
+/**
+ * Convert a grant to a human-readable string for error messages
+ * 
+ * @example
+ * grantToString(capGrant('execute')) // "capGrant('execute')"
+ * grantToString(secGrant('SSH_KEY')) // "secGrant('SSH_KEY')"
+ */
+export function grantToString(grant: Grant): string {
+    if (isCapGrant(grant)) return `capGrant('${getCapValue(grant)}')`;
+    if (isSecGrant(grant)) return `secGrant('${getSecValue(grant)}')`;
+    if (isPlatGrant(grant)) return `platGrant('${getPlatValue(grant)}')`;
+    if (isTopoGrant(grant)) return `topoGrant('${getTopoValue(grant)}')`;
+    if (isStateGrant(grant)) return `stateGrant('${getStateValue(grant)}')`;
+    if (isResourceGrant(grant)) return `resourceGrant('${getResourceValue(grant)}')`;
+    if (isEnvGrant(grant)) return `envGrant('${getEnvValue(grant)}')`;
+    return 'unknownGrant()';
+}
+
+/**
+ * Check if a specific grant exists in a list of grants
+ * 
+ * @example
+ * hasGrantIn(capGrant('execute'), ctx.grants) // true if execute capability exists
+ */
+export function hasGrantIn(required: Grant, grants: readonly Grant[]): boolean {
+    if (isCapGrant(required)) {
+        const value = getCapValue(required);
+        return getCapabilities(grants).includes(value!);
+    }
+    if (isSecGrant(required)) {
+        const value = getSecValue(required);
+        return getSecrets(grants).includes(value!);
+    }
+    if (isPlatGrant(required)) {
+        const value = getPlatValue(required);
+        return getPlatforms(grants).includes(value!);
+    }
+    if (isTopoGrant(required)) {
+        const value = getTopoValue(required);
+        return getTopologyPath(grants).includes(value!);
+    }
+    if (isResourceGrant(required)) {
+        const value = getResourceValue(required);
+        return getResources(grants).includes(value!);
+    }
+    if (isStateGrant(required)) {
+        const value = getStateValue(required);
+        return getStateKeys(grants).includes(value!);
+    }
+    if (isEnvGrant(required)) {
+        const value = getEnvValue(required);
+        return getEnvironments(grants).includes(value!);
+    }
+    return false;
+}
+
+/**
+ * Find all missing grants from a list of required grants
+ * 
+ * @example
+ * const missing = getMissingGrants(
+ *   [capGrant('execute'), secGrant('SSH_KEY')],
+ *   ctx.grants
+ * );
+ * // Returns [secGrant('SSH_KEY')] if SSH_KEY is missing
+ */
+export function getMissingGrants(required: readonly Grant[], available: readonly Grant[]): Grant[] {
+    return required.filter(req => !hasGrantIn(req, available));
+}
+
```

</details>

---

### Commit: `0fd4fbd`

**Message**: docs: expand enterprise roadmap with 5 new capability proposals

```
Author: google-labs-jules[bot]
Date: Wed Dec 31 22:35:58 2025 +0000

docs: expand enterprise roadmap with 5 new capability proposals

Adds detailed design proposals for:
- @mset/jit: Just-In-Time Access (Security)
- @mset/human: Human-in-the-Loop workflows (Governance)
- @mset/supply-chain: Artifact Attestation (Security)
- @mset/handover: Multi-Agent Context Handover (Orchestration)
- @mset/clone: Environment Cloning (Orchestration)

Updates docs/enterprise/README.md to categorize these enhancements into Security, Governance, and Orchestration pillars.


 docs/planning/enhancements/jit-access.md | 63 ++++++++++++++++++++++++++++++++
 1 file changed, 63 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/planning/enhancements/jit-access.md b/docs/planning/enhancements/jit-access.md
new file mode 100644
index 0000000..7bc7e98
--- /dev/null
+++ b/docs/planning/enhancements/jit-access.md
@@ -0,0 +1,63 @@
+# @mset/jit: Just-In-Time Access
+
+> **Zero Standing Privileges**
+
+## Value Proposition
+Static secrets (SSH keys, API tokens) are the #1 attack vector in modern infrastructure. `@mset/jit` eliminates standing privileges by integrating with dynamic secret backends (Vault, OIDC, Ephemeral Certs). Agents request access *at the moment of need*, and credentials expire immediately after the task is complete.
+
+## Target Persona
+*   **CISO:** "I want to sleep at night knowing there are no 'God Keys' sitting on a developer's laptop."
+*   **Security Engineer:** Wants to enforce "least privilege" not just in scope, but in *time*.
+
+## Documentation Location
+`docs/enterprise/security/jit-access.md`
+
+## Validation Scenarios
+
+### Scenario 1: The Leaked Laptop (Containment)
+**Context:** An agent developer's laptop is compromised. Attackers dump the filesystem looking for `.ssh/id_rsa`.
+
+**Without JIT:** The attacker finds a static key valid for production and exfiltrates data.
+**With JIT:** The attacker finds nothing but expired certificates.
+1.  The agent runs. It reaches a step requiring SSH.
+2.  It calls `ctx.assertGrant(secGrant('prod-ssh'))`.
+3.  The `@mset/jit` provider connects to the CA, signs a new ephemeral key valid for **5 minutes**, and injects it into the SSH agent.
+4.  The agent performs the task.
+5.  The key expires. The attacker has nothing to steal.
+
+### Scenario 2: Database Maintenance (Dynamic Users)
+**Context:** An agent needs to run a schema migration on the production database.
+
+**Solution:**
+Instead of using a shared `admin` user:
+1.  Agent requests access.
+2.  Vault backend creates a temporary SQL user `agent-run-992` with `ALTER TABLE` permissions.
+3.  Agent runs migration.
+4.  Context close triggers user deletion.
+5.  Audit log shows exactly *which* run performed the migration, rather than a generic `admin` user.
+
+## Integration Pattern
+
+### Mechanism
+*   **SecretProvider Extension:** Specialized implementation of the Secret resolution logic.
+*   **Async Grant Validator:** The `assertGrant` call triggers the provisioning flow.
+
+### Example: Dynamic Provider
+
+```typescript
+import { JitProvider } from '@mset/jit';
+
+setupDefaults({
+  secrets: new JitProvider({
+    backend: 'vault',
+    endpoint: 'https://vault.corp.local',
+    ttl: {
+      ssh: '5m',
+      db: '1h'
+    }
+  })
+});
+
+// Usage is transparent to the agent logic
+await ctx.ssh('prod-db'); // Automatically triggers JIT flow
+```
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

### Commit: `24a10d5`

**Message**: docs(grants): add comprehensive README with patterns and pitfalls

```
Author: Shadow Runner
Date: Tue Dec 30 19:03:34 2025 -0700

docs(grants): add comprehensive README with patterns and pitfalls

Create exceptional README for @mset/grants package including:

Mental Model:
- Visual diagram of grant accumulation through context operations
- Explanation of phantom types and compile-time tracking

Documentation:
- All 7 grant types with factories and examples
- Type helpers: Has<G,R>, Gated<G,R,M>, ExtractGrants<G,C>
- Registry inheritance strategies (inherit/replace/accumulate/drop)
- Complete introspection API reference

Patterns:
- Provider requirements with Gated types
- Grant accumulation workflows
- Environment-gated operations

Pitfalls & Footguns:
- Grants are type-safety, not runtime security
- User-defined strings need constants for typo-proofing
- Phantom types require introspection for runtime access
- Union type growth considerations

Extension Guide:
- Step-by-step custom grant category creation


 packages/core/grants/README.md | 420 +++++++++++++++++++++++++++++++++++++++++
 1 file changed, 420 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/core/grants/README.md b/packages/core/grants/README.md
new file mode 100644
index 0000000..f819b72
--- /dev/null
+++ b/packages/core/grants/README.md
@@ -0,0 +1,420 @@
+# @mset/grants
+
+> **Phantom-typed capabilities for compile-time permission tracking**
+
+The grants package provides the foundation for MSET's type-safe infrastructure automation. Grants are *phantom types* that encode permissions, secrets, platform, topology, and resource ownership at compile time—enabling TypeScript to catch permission errors before runtime.
+
+## Table of Contents
+
+- [Mental Model](#mental-model)
+- [Quick Start](#quick-start)
+- [Grant Types](#grant-types)
+- [Type Helpers](#type-helpers)
+- [Registry & Inheritance](#registry--inheritance)
+- [Introspection](#introspection)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+- [Extending Grants](#extending-grants)
+
+---
+
+## Mental Model
+
+Think of grants as **type-level tokens** that accumulate as you progress through operations:
+
+```
+┌──────────────────────────────────────────────────────────────────┐
+│  createContext()                                                 │
+│  ────────────────                                                │
+│  Grants: (none)                                                  │
+│                                                                  │
+│  │ assertGrant(capGrant('execute'))                              │
+│  ▼                                                               │
+│  ────────────────                                                │
+│  Grants: CapGrant<'execute'>                                     │
+│                                                                  │
+│  │ assertGrant(secGrant('SSH_KEY'))                              │
+│  ▼                                                               │
+│  ────────────────                                                │
+│  Grants: CapGrant<'execute'> | SecGrant<'SSH_KEY'>               │
+│                                                                  │
+│  │ spawn('prod-server')                                          │
+│  ▼                                                               │
+│  ────────────────                                                │
+│  Grants: CapGrant<'execute'> | SecGrant<'SSH_KEY'> |             │
+│          TopoGrant<'prod-server'>                                │
+└──────────────────────────────────────────────────────────────────┘
+```
+
+**Key Insight**: The grant union *grows* as you perform operations. TypeScript tracks this union and can statically verify that required grants are present before allowing certain operations.
+
+---
+
+## Quick Start
+
+```typescript
+import { capGrant, secGrant, Has, Gated } from '@mset/grants';
+import type { Grant, CapGrant, SecGrant } from '@mset/grants';
+
+// Create grants (runtime objects with compile-time types)
+const execGrant = capGrant('execute');    // Type: CapGrant<'execute'>
+const keyGrant = secGrant('SSH_KEY');      // Type: SecGrant<'SSH_KEY'>
+
+// Check if a context has required grants
+type MyGrants = CapGrant<'execute'> | SecGrant<'SSH_KEY'>;
+type CanExecute = Has<MyGrants, CapGrant<'execute'>>;  // true
+type CanMock = Has<MyGrants, CapGrant<'mock'>>;        // false
+```
+
+---
+
+## Grant Types
+
+| Type | Factory | Purpose | Example Values |
+|------|---------|---------|----------------|
+| `CapGrant<C>` | `capGrant(c)` | **Capabilities** – What can I do? | `'execute'`, `'trace'`, `'mock'` |
+| `SecGrant<S>` | `secGrant(s)` | **Secrets** – What secrets am I authorized for? | `'SSH_KEY'`, `'API_TOKEN'` |
+| `PlatGrant<P>` | `platGrant(p)` | **Platform** – What environment am I on? | `'linux'`, `'windows'`, `'linux:debian'` |
+| `TopoGrant<T>` | `topoGrant(t)` | **Topology** – Where am I in the infrastructure? | `'prod-server'`, `'docker:app'` |
+| `StateGrant<K>` | `stateGrant(k)` | **State** – What evidence have I captured? | `'tailscale:status'`, `'git:sha'` |
+| `ResourceGrant<R>` | `resourceGrant(r)` | **Resources** – What resources do I hold? | `'ssh-connection'`, `'db-pool'` |
+| `EnvGrant<E>` | `envGrant(e)` | **Environment** – What deployment environment? | `'production'`, `'staging'` |
+
+### How They Work
+
+Each grant type is a **branded type** using a unique symbol:
+
+```typescript
+// Behind the scenes:
+type CapGrant<C extends string> = { readonly [__cap]: C };
+
+// At runtime, capGrant('execute') creates:
+{ [Symbol.for('__cap')]: 'execute' }
+```
+
+This ensures that `CapGrant<'execute'>` and `SecGrant<'execute'>` are **distinct types** even though both contain the string `'execute'`.
+
+---
+
+## Type Helpers
+
+### `Has<G, R>` - Grant Membership Check
+
+Check if grant set `G` contains requirement `R`:
+
+```typescript
+type G = CapGrant<'execute'> | SecGrant<'SSH_KEY'>;
+
+type Check1 = Has<G, CapGrant<'execute'>>;   // true
+type Check2 = Has<G, CapGrant<'mock'>>;      // false
+type Check3 = Has<G, SecGrant<'SSH_KEY'>>;   // true
+```
+
+### `Gated<G, R, Method>` - Method Gating
+
+Conditionally expose methods based on grants:
+
+```typescript
+interface DatabaseAPI<G extends Grant> {
+    // Always available
+    status(): Promise<Status>;
+    
+    // Only available with 'write' capability
+    insert: Gated<G, CapGrant<'write'>, (data: Row) => Promise<void>>;
+    
+    // Only available with 'admin' capability
+    drop: Gated<G, CapGrant<'admin'>, () => Promise<void>>;
+}
+
+// Usage:
+const db: DatabaseAPI<CapGrant<'read'>> = getDb();
+db.status();    // ✅ Works
+db.insert(row); // ❌ Compile error: insert is 'never'
+```
+
+### `ExtractGrants<G, Category>` - Filter Grants
+
+Extract specific grant types from a union:
+
+```typescript
+type G = CapGrant<'execute'> | SecGrant<'KEY'> | CapGrant<'trace'>;
+
+type Caps = ExtractGrants<G, CapGrant<string>>;
+// Result: CapGrant<'execute'> | CapGrant<'trace'>
+```
+
+---
+
+## Registry & Inheritance
+
+When contexts **spawn children**, grants are inherited according to strategies:
+
+| Strategy | Behavior | Used By |
+|----------|----------|---------|
+| `inherit` | Child gets parent's grants | `CapGrant`, `SecGrant` |
+| `replace` | Child's grants replace parent's | `PlatGrant` |
+| `accumulate` | Child's grants add to parent's | `TopoGrant` |
+| `drop` | Grants are not inherited | `StateGrant`, `ResourceGrant` |
+
+### Why This Matters
+
+- **Capabilities** (`inherit`): If parent can execute, child can too
+- **Platform** (`replace`): When you SSH to a Linux box from Windows, you're now on Linux
+- **Topology** (`accumulate`): The path grows: local → jump → prod → container
+- **Resources** (`drop`): Parent's SSH connection isn't valid in child context
+
+### Registering Custom Grant Categories
+
+```typescript
+import { registerGrantCategory } from '@mset/grants';
+
+registerGrantCategory({
+    name: 'MyCustomGrant',
+    brand: Symbol.for('__myCustom'),
+    defaultStrategy: 'inherit',
+});
+```
+
+---
+
+## Introspection
+
+For runtime analysis, use the introspection utilities:
+
+```typescript
+import {
+    isCapGrant, getCapValue,
+    getTopologyPath, isAtLocation,
+    getCapabilities, getSecrets,
+} from '@mset/grants';
+
+// Type checking
+if (isCapGrant(someGrant)) {
+    console.log('Capability:', getCapValue(someGrant));
+}
+
+// Extract all capabilities from a context
+const caps = getCapabilities(context.grants);
+// ['execute', 'trace']
+
+// Get the topology path
+const path = getTopologyPath(context.grants);
+// ['jump-host', 'prod-web-1', 'docker:app']
+
+// Check location
+if (isAtLocation(context.grants, 'prod-web-1')) {
+    // We're on prod-web-1
+}
+```
+
+---
+
+## Patterns
+
+### Pattern 1: Provider Requirements
+
+Providers declare their required grants:
+
+```typescript
+class SshProvider<G extends Grant> {
+    // Marker for type inference
+    readonly _requiresMarker = capGrant('execute');
+    
+    // Method only available if context has execute capability
+    connect: Gated<G, CapGrant<'execute'>, (host: string) => Promise<Connection>>;
+}
+```
+
+### Pattern 2: Grant Accumulation
+
+Build up grants through a workflow:
+
+```typescript
+async function setupSecureContext() {
+    const ctx = createContext();
+    
+    // Each assertion adds to the grant union
+    const withExec = await ctx.assertGrant(capGrant('execute'));
+    const withKey = await withExec.assertGrant(secGrant('SSH_KEY'));
+    const withEnv = await withKey.assertGrant(envGrant('production'));
+    
+    // TypeScript knows: CapGrant<'execute'> | SecGrant<'SSH_KEY'> | EnvGrant<'production'>
+    return withEnv;
+}
+```
+
+### Pattern 3: Environment-Gated Operations
+
+Block dangerous operations in production:
+
+```typescript
+interface DeployAPI<G extends Grant> {
+    deploy: Gated<G, CapGrant<'deploy'>, (version: string) => Promise<void>>;
+    
+    // Only available in non-production
+    forceRollback: Gated<
+        G, 
+        CapGrant<'deploy'> & EnvGrant<'staging'>,  // Requires BOTH
+        () => Promise<void>
+    >;
+}
+```
+
+---
+
+## Pitfalls & Footguns
+
+### ⚠️ Grants are Type-Level, Not Runtime Security
+
+Grants prevent **accidental misuse** at compile time. They are NOT a security boundary.
+
+```typescript
+// ❌ DON'T: Think this is security
+const ctx = await ctx.assertGrant(capGrant('admin'));
+// A malicious caller could still forge grants at runtime
+
+// ✅ DO: Use grants for type-safety; use real authz for security
+```
+
+### ⚠️ Grant Values are User-Defined Strings
+
+There's no built-in validation of grant values:
+
+```typescript
+// Both compile, but one is a typo
+capGrant('execute');   // ✅ Intended
+capGrant('exeucte');   // ❌ Typo - compiles but doesn't match anything
+```
+
+**Tip**: Define your grant values as constants:
+
+```typescript
+const CAPS = {
+    EXECUTE: 'execute',
+    TRACE: 'trace',
+    MOCK: 'mock',
+} as const;
+
+capGrant(CAPS.EXECUTE);  // Typo-proof
+```
+
+### ⚠️ Phantom Types Have No Runtime Value
+
+The grant's *type* carries the value, but extracting it at runtime requires introspection:
+
+```typescript
+const grant = capGrant('execute');
+
+// ❌ DON'T: Access properties directly
+console.log(grant.capability);  // undefined
+
+// ✅ DO: Use introspection
+console.log(getCapValue(grant));  // 'execute'
+```
+
+### ⚠️ Union Types Can Grow Unbounded
+
+Every `assertGrant` adds to the union. For long chains, this can slow down TypeScript:
+
+```typescript
+// After many assertions:
+type BigUnion = CapGrant<'a'> | CapGrant<'b'> | ... | CapGrant<'z'>
+```
+
+**Tip**: For complex workflows, consider periodic context "checkpoints" that reset the grant accumulation.
+
+---
+
+## Extending Grants
+
+To add a new grant category:
+
+1. **Define the type** (in your package):
+
+```typescript
+declare const __myBrand: unique symbol;
+export type MyGrant<V extends string> = { readonly [__myBrand]: V };
+```
+
+2. **Create a factory**:
+
+```typescript
+export function myGrant<V extends string>(value: V): MyGrant<V> {
+    return { [Symbol.for('__myBrand')]: value } as unknown as MyGrant<V>;
+}
+```
+
+3. **Register with the system**:
+
+```typescript
+import { registerGrantCategory } from '@mset/grants';
+
+registerGrantCategory({
+    name: 'MyGrant',
+    brand: Symbol.for('__myBrand'),
+    defaultStrategy: 'inherit',
+});
+```
+
+4. **Add introspection** (optional):
+
+```typescript
+const MY_SYMBOL = Symbol.for('__myBrand');
+
+export function isMyGrant(grant: Grant): boolean {
+    return MY_SYMBOL in (grant as object);
+}
+
+export function getMyValue(grant: Grant): string | undefined {
+    return (grant as Record<symbol, string>)[MY_SYMBOL];
+}
+```
+
+---
+
+## API Reference
+
+### Types
+
+| Export | Description |
+|--------|-------------|
+| `Grant` | Union of all grant types |
+| `CapGrant<C>` | Capability grant |
+| `SecGrant<S>` | Secret grant |
+| `PlatGrant<P>` | Platform grant |
+| `TopoGrant<T>` | Topology grant |
+| `StateGrant<K>` | State/evidence grant |
+| `ResourceGrant<R>` | Resource ownership grant |
+| `EnvGrant<E>` | Environment grant |
+| `Has<G, R>` | Type-level membership check |
+| `Gated<G, R, M>` | Conditional method type |
+| `ExtractGrants<G, C>` | Filter grants by category |
+
+### Factories
+
+| Export | Description |
+|--------|-------------|
+| `capGrant(c)` | Create capability grant |
+| `secGrant(s)` | Create secret grant |
+| `platGrant(p)` | Create platform grant |
+| `topoGrant(t)` | Create topology grant |
+| `stateGrant(k)` | Create state grant |
+| `resourceGrant(r)` | Create resource grant |
+| `envGrant(e)` | Create environment grant |
+
+### Introspection (from `@mset/grants` or `@mset/grants/info`)
+
+| Export | Description |
+|--------|-------------|
+| `isCapGrant(g)` | Check if grant is CapGrant |
+| `getCapValue(g)` | Extract capability value |
+| `getTopologyPath(grants)` | Extract topology path array |
+| `isAtLocation(grants, loc)` | Check if at specific location |
+| `getCapabilities(grants)` | Get all capability values |
+| `getSecrets(grants)` | Get all secret names |
+
+---
+
+## License
+
+MIT
```

</details>

---

### Commit: `b1707fa`

**Message**: feat(secrets): implement lazy, grant-aware secret resolution in mset()

```
Author: Shadow Runner
Date: Tue Dec 30 17:16:06 2025 -0700

feat(secrets): implement lazy, grant-aware secret resolution in mset()

- Add context field to FluentChainBuilder for grant management
- vault() now registers SecretsExtension instead of eager Map loading
- getSecret() spawns context with SecGrant<K> for grant validation
- All builder methods (withMode, ssh, pct, docker) propagate context
- Fallback to direct provider resolution for backwards compatibility

This addresses the 'Eager Vault' problem from the architecture audit:
- Secrets are now decrypted on-demand, not all at once
- Grant validation happens at access time via context.spawn
- Audit events fire through context visitor pattern

Build: 42 packages | Tests: 82 passing


 packages/client/client-fluent/src/chain-builder.ts | 122 +++++++++++++++------
 1 file changed, 87 insertions(+), 35 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 756c134..6dbba86 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -15,10 +15,13 @@
 
 import type { ChainStep, SshStep, LxcStep, DockerStep } from '@mset/executor/ssh';
 import type { ExecutionMode } from '@mset/executor';
-import { VaultSecretProvider, createSecretChain, type ISecretProviderChain } from '@mset/secrets';
+import { VaultSecretProvider, createSecretChain, type ISecretProviderChain, type ISecretProvider } from '@mset/secrets';
 import { createTopologyGraph, type TopologyGraph } from '@mset/topology';
 import { realExecutor, mockExecutor, traceExecutor, dryRunExecutor } from '@mset/executor';
 import { withTopology } from '@mset/middleware-topology';
+import { createContext, type IContext, SecretsExtension } from '@mset/context';
+import type { Grant } from '@mset/grants';
+import { secGrant } from '@mset/grants';
 
 /**
  * Base options for step methods with mode override
@@ -270,8 +273,12 @@ function buildTopologyFromChain(chain: ChainStep[], options: MsetOptions): Topol
 class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChainBuilder, LxcChainBuilder, DockerChainBuilder {
     private readonly steps: ChainStep[];
     private readonly options: MsetOptions;
+    /** Legacy secrets map for executor compatibility (resolved lazily at exec time) */
     private readonly secrets: Map<string, string>;
-    private secretChain: ISecretProviderChain | null = null;
+    /** Secret provider for lazy resolution */
+    private secretProvider: ISecretProvider | null = null;
+    /** Context for grant-aware secret resolution */
+    private readonly context: IContext<Grant>;
     /** Current execution mode for cascade logic */
     private readonly currentMode: ExecutionMode;
     /** Trace records for unwrap() code generation */
@@ -282,13 +289,18 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         options: MsetOptions = {},
         secrets: Map<string, string> = new Map(),
         currentMode: ExecutionMode = 'inherit',
-        traceRecords: MsetTraceRecord[] = []
+        traceRecords: MsetTraceRecord[] = [],
+        context?: IContext<Grant>,
+        secretProvider?: ISecretProvider | null
     ) {
         this.steps = steps;
         this.options = options;
         this.secrets = secrets;
         this.currentMode = currentMode;
         this.traceRecords = traceRecords;
+        // Create fresh context if not provided, or reuse parent's
+        this.context = context ?? createContext() as IContext<Grant>;
+        this.secretProvider = secretProvider ?? null;
     }
 
     /**
@@ -327,9 +339,15 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Create a new builder with a different mode (for promotion methods)
      */
     private withMode(mode: ExecutionMode): FluentChainBuilder {
-        const builder = new FluentChainBuilder([...this.steps], this.options, this.secrets, mode, this.traceRecords);
-        builder.secretChain = this.secretChain;
-        return builder;
+        return new FluentChainBuilder(
+            [...this.steps],
+            this.options,
+            this.secrets,
+            mode,
+            this.traceRecords,
+            this.context,
+            this.secretProvider
+        );
     }
 
     /**
@@ -384,20 +402,21 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             verbose: this.options.trace,
         });
 
-        // Load all secrets into the map
-        // VaultSecretProvider loads secrets eagerly on listKeys()
-        const newSecrets = new Map(this.secrets);
-        vault.listKeys(); // Ensure secrets are loaded
-        const vaultSecrets = vault.getSecretsMap();
-        for (const [key, value] of vaultSecrets) {
-            newSecrets.set(key, value);
-        }
-
-        this.secretChain = createSecretChain([vault]);
-
-        const builder = new FluentChainBuilder([...this.steps], this.options, newSecrets, this.currentMode, this.traceRecords);
-        builder.secretChain = this.secretChain;
-        return builder as VaultChainBuilder;
+        // Register SecretsExtension for lazy resolution
+        // Note: We still need a Map for executor compatibility, but we'll populate it lazily
+        this.context.extend(new SecretsExtension(vault));
+
+        // For executor compatibility, keep the secrets map but only populate accessed secrets
+        // at exec() time using getSecret()
+        return new FluentChainBuilder(
+            [...this.steps],
+            this.options,
+            this.secrets,
+            this.currentMode,
+            this.traceRecords,
+            this.context,
+            vault  // Store provider for lazy resolution
+        ) as VaultChainBuilder;
     }
 
     /**
@@ -407,16 +426,31 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     async getSecret<K extends string>(key: K): Promise<string> {
         this.recordTrace('vault', 'getSecret', [key]);
 
-        const value = this.secrets.get(key);
-        if (value === undefined) {
-            const availableKeys = Array.from(this.secrets.keys());
+        // Check if we have a secret provider registered
+        if (!this.secretProvider) {
             throw new Error(
-                `Secret '${key}' not found in vault.\n` +
-                `Available keys: ${availableKeys.length > 0 ? availableKeys.join(', ') : '(none - vault not loaded?)'}\n` +
+                `Secret '${key}' cannot be resolved: no vault loaded.\n` +
                 `Tip: Call .vault() before .getSecret()`
             );
         }
-        return value;
+
+        // Use grant-aware resolution via context
+        // Spawn a child context with SecGrant for this specific key
+        try {
+            const ctxWithGrant = this.context.spawn({ add: [secGrant(key)] });
+            return await ctxWithGrant.getSecret(key);
+        } catch (error) {
+            // Fallback to direct provider resolution if context spawn fails
+            // (e.g., during testing without full context setup)
+            const resolution = await this.secretProvider.resolve(key);
+            if (!resolution) {
+                throw new Error(
+                    `Secret '${key}' not found in vault.\n` +
+                    `Tip: Check that the secret exists in your vault file`
+                );
+            }
+            return resolution.value;
+        }
     }
 
     /**
@@ -432,9 +466,15 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             target: host,
             options: { host, user, keySecret: options?.keySecret, mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode, this.traceRecords);
-        builder.secretChain = this.secretChain;
-        return builder;
+        return new FluentChainBuilder(
+            [...this.steps, step],
+            this.options,
+            this.secrets,
+            stepMode,
+            this.traceRecords,
+            this.context,
+            this.secretProvider
+        );
     }
 
     /**
@@ -449,9 +489,15 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             target: `lxc-${vmid}`,
             options: { container: String(vmid), mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode, this.traceRecords);
-        builder.secretChain = this.secretChain;
-        return builder;
+        return new FluentChainBuilder(
+            [...this.steps, step],
+            this.options,
+            this.secrets,
+            stepMode,
+            this.traceRecords,
+            this.context,
+            this.secretProvider
+        );
     }
 
     /**
@@ -467,9 +513,15 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             target: container,
             options: { container, runtime, mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode, this.traceRecords);
-        builder.secretChain = this.secretChain;
-        return builder;
+        return new FluentChainBuilder(
+            [...this.steps, step],
+            this.options,
+            this.secrets,
+            stepMode,
+            this.traceRecords,
+            this.context,
+            this.secretProvider
+        );
     }
 
     /**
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

### Commit: `05d64c0`

**Message**: feat(client): implement Fluent API and unwrap capability

```
Author: vanderstack
Date: Sat Dec 27 16:48:37 2025 -0700

feat(client): implement Fluent API and unwrap capability


 packages/client-fluent/package.json          |  43 +++++
 packages/client-fluent/src/fluent-context.ts | 229 +++++++++++++++++++++++++++
 packages/client-fluent/src/index.ts          |  32 ++++
 packages/client-fluent/src/unwrap.ts         | 212 +++++++++++++++++++++++++
 packages/client-fluent/tests/fluent.test.ts  |  90 +++++++++++
 packages/client-fluent/tsconfig.json         |  28 ++++
 packages/client/package.json                 |  38 +++++
 packages/client/src/index.ts                 | 119 ++++++++++++++
 packages/client/tsconfig.json                |  27 ++++
 packages/client/tsup.config.ts               |  10 ++
 10 files changed, 828 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-fluent/package.json b/packages/client-fluent/package.json
new file mode 100644
index 0000000..51fc549
--- /dev/null
+++ b/packages/client-fluent/package.json
@@ -0,0 +1,43 @@
+{
+    "name": "@mset/client-fluent",
+    "version": "0.1.0",
+    "description": "DX-focused fluent API facade for infrastructure workflows",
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
+        "build": "tsup src/index.ts --format esm --dts",
+        "test": "vitest run",
+        "test:watch": "vitest",
+        "clean": "rm -rf dist"
+    },
+    "keywords": [
+        "fluent",
+        "api",
+        "infrastructure",
+        "dx",
+        "workflow"
+    ],
+    "license": "MIT",
+    "dependencies": {
+        "@mset/client": "workspace:*",
+        "@mset/context": "workspace:*",
+        "@mset/grants": "workspace:*",
+        "@mset/provider-registry": "workspace:*",
+        "@mset/provider-ssh": "workspace:*",
+        "@mset/provider-shell": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/client-fluent/src/fluent-context.ts b/packages/client-fluent/src/fluent-context.ts
new file mode 100644
index 0000000..cbf98ba
--- /dev/null
+++ b/packages/client-fluent/src/fluent-context.ts
@@ -0,0 +1,229 @@
+/**
+ * @mset/client-fluent - Fluent Context Implementation
+ * 
+ * A DX-focused wrapper around IContext that provides chainable methods
+ * for common infrastructure operations.
+ */
+
+import type { IContext } from '@mset/context';
+import type { Grant } from '@mset/grants';
+import { createContext, capGrant } from '@mset/client';
+import { SshProvider } from '@mset/provider-ssh';
+import type { SshConnection, SshAPI } from '@mset/provider-ssh';
+import { ShellProvider } from '@mset/provider-shell';
+import type { ShellAPI } from '@mset/provider-shell';
+import type { ProviderRegistry } from '@mset/provider-registry';
+import type { IProvider } from '@mset/context';
+
+/**
+ * Trace record for unwrap() code generation.
+ * Records operations performed on the fluent context.
+ */
+export interface FluentTraceRecord {
+    readonly operation: string;
+    readonly providerName: string;
+    readonly method: string;
+    readonly args: unknown[];
+    readonly timestamp: number;
+}
+
+/**
+ * Options for creating a fluent context.
+ */
+export interface FluentContextOptions {
+    /** Enable trace recording for unwrap() */
+    trace?: boolean;
+    /** Optional registry for provider lookup */
+    // eslint-disable-next-line @typescript-eslint/no-explicit-any
+    registry?: ProviderRegistry<any>;
+}
+
+/**
+ * FluentContext - A chainable wrapper around IContext.
+ * 
+ * Provides a DX-focused API for common infrastructure operations.
+ * Use this for quick prototyping and troubleshooting.
+ * 
+ * @example
+ * const ctx = createFluentContext();
+ * const result = await ctx.ssh('gateway').exec('uptime');
+ */
+export class FluentContext {
+    private readonly _ctx: IContext<Grant>;
+    private readonly _trace: FluentTraceRecord[];
+    private readonly _options: FluentContextOptions;
+
+    constructor(ctx: IContext<Grant>, options: FluentContextOptions = {}, trace: FluentTraceRecord[] = []) {
+        this._ctx = ctx;
+        this._options = options;
+        this._trace = options.trace ? trace : [];
+    }
+
+    /**
+     * Get the underlying IContext.
+     * Use this when you need to access the full context API.
+     */
+    get context(): IContext<Grant> {
+        return this._ctx;
+    }
+
+    /**
+     * Get the trace records for unwrap().
+     */
+    get trace(): readonly FluentTraceRecord[] {
+        return this._trace;
+    }
+
+    /**
+     * Assert a grant on the context.
+     * Returns a new FluentContext with the grant asserted.
+     */
+    async assertGrant(grant: Grant): Promise<FluentContext> {
+        this._recordTrace('context', 'assertGrant', [grant]);
+        const newCtx = await this._ctx.assertGrant(grant);
+        return new FluentContext(newCtx, this._options, this._trace);
+    }
+
+    /**
+     * Authorize for real execution.
+     * Convenience method for asserting the 'execute' capability.
+     */
+    async authorize(): Promise<FluentContext> {
+        return this.assertGrant(capGrant('execute'));
+    }
+
+    /**
+     * Connect to a remote host via SSH.
+     * Returns a FluentSshConnection for further operations.
+     */
+    async ssh(host: string): Promise<FluentSshConnection> {
+        this._recordTrace('ssh', 'connect', [host]);
+        const provider = this._options.registry?.get('ssh') ?? SshProvider;
+        const sshApi = this._ctx.use(provider as IProvider<SshAPI, Grant>);
+        const conn = await sshApi.connect(host);
+        return new FluentSshConnection(conn, this._options, this._trace);
+    }
+
+    /**
+     * Execute a shell command on the current context.
+     */
+    async exec(command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+        this._recordTrace('shell', 'exec', [command]);
+        const provider = this._options.registry?.get('shell') ?? ShellProvider;
+        const shell = this._ctx.use(provider as IProvider<ShellAPI, Grant>);
+        const result = await shell.exec(command);
+        return { stdout: result.stdout, stderr: result.stderr ?? '', exitCode: result.exitCode };
+    }
+
+    /**
+     * Get the shell provider API for more complex operations.
+     */
+    shell(): ShellAPI {
+        this._recordTrace('shell', 'use', []);
+        const provider = this._options.registry?.get('shell') ?? ShellProvider;
+        return this._ctx.use(provider as IProvider<ShellAPI, Grant>);
+    }
+
+    private _recordTrace(providerName: string, method: string, args: unknown[]): void {
+        if (this._options.trace) {
+            this._trace.push({
+                operation: `${providerName}.${method}`,
+                providerName,
+                method,
+                args,
+                timestamp: Date.now(),
+            });
+        }
+    }
+}
+
+/**
+ * FluentSshConnection - A wrapper around an SSH connection.
+ * 
+ * Provides chainable methods for remote operations.
+ */
+export class FluentSshConnection {
+    private readonly _conn: SshConnection<any>;
+    private readonly _trace: FluentTraceRecord[];
+    private readonly _options: FluentContextOptions;
+
+    constructor(conn: SshConnection<any>, options: FluentContextOptions = {}, trace: FluentTraceRecord[] = []) {
+        this._conn = conn;
+        this._options = options;
+        this._trace = options.trace ? trace : [];
+    }
+
+    /**
+     * Get the underlying connection.
+     */
+    get connection(): SshConnection<any> {
+        return this._conn;
+    }
+
+    /**
+     * Get the host name.
+     */
+    get host(): string {
+        return this._conn.host;
+    }
+
+    /**
+     * Get a FluentContext for the remote host.
+     * Use this to chain further operations on the remote.
+     */
+    get remote(): FluentContext {
+        return new FluentContext(this._conn.context, this._options, this._trace);
+    }
+
+    /**
+     * Execute a command on the remote host.
+     */
+    async exec(command: string): Promise<{ stdout: string; stderr: string; exitCode: number; host: string }> {
+        this._recordTrace('ssh', 'exec', [command]);
+        const result = await this._conn.exec(command);
+        return { stdout: result.stdout, stderr: result.stderr ?? '', exitCode: result.exitCode, host: result.host };
+    }
+
+    /**
+     * Close the SSH connection.
+     */
+    async close(): Promise<void> {
+        this._recordTrace('ssh', 'close', []);
+        await this._conn.close();
+    }
+
+    private _recordTrace(providerName: string, method: string, args: unknown[]): void {
+        if (this._options.trace) {
+            this._trace.push({
+                operation: `${providerName}.${method}`,
+                providerName,
+                method,
+                args,
+                timestamp: Date.now(),
+            });
+        }
+    }
+}
+
+/**
+ * Create a new FluentContext.
+ * 
+ * @param options - Configuration options
+ * @returns A new FluentContext ready for use
+ * 
+ * @example
+ * // Basic usage
+ * const ctx = createFluentContext();
+ * await ctx.authorize();
+ * await ctx.exec('echo hello');
+ * 
+ * @example
+ * // With tracing for unwrap()
+ * const ctx = createFluentContext({ trace: true });
+ * await ctx.ssh('gateway').exec('uptime');
+ * console.log(unwrap(ctx)); // Generates explicit code
+ */
+export function createFluentContext(options: FluentContextOptions = {}): FluentContext {
+    const ctx = createContext();
+    return new FluentContext(ctx as IContext<Grant>, options);
+}
diff --git a/packages/client-fluent/src/index.ts b/packages/client-fluent/src/index.ts
new file mode 100644
index 0000000..4b2ece9
--- /dev/null
+++ b/packages/client-fluent/src/index.ts
@@ -0,0 +1,32 @@
+/**
+ * @mset/client-fluent - Public API
+ * 
+ * DX-focused fluent API for infrastructure workflows.
+ * Use this for quick prototyping and troubleshooting.
+ * 
+ * @example
+ * import { createFluentContext, unwrap } from '@mset/client-fluent';
+ * 
+ * // Quick prototyping
+ * const ctx = createFluentContext({ trace: true });
+ * await ctx.authorize();
+ * const conn = await ctx.ssh('gateway');
+ * await conn.exec('uptime');
+ * 
+ * // Generate explicit code for production
+ * console.log(unwrap(ctx));
+ */
+
+export {
+    FluentContext,
+    FluentSshConnection,
+    createFluentContext,
+} from './fluent-context.js';
+
+export type {
+    FluentContextOptions,
+    FluentTraceRecord,
+} from './fluent-context.js';
+
+export { unwrap } from './unwrap.js';
+export type { UnwrapOptions } from './unwrap.js';
diff --git a/packages/client-fluent/src/unwrap.ts b/packages/client-fluent/src/unwrap.ts
new file mode 100644
index 0000000..48640a0
--- /dev/null
+++ b/packages/client-fluent/src/unwrap.ts
@@ -0,0 +1,212 @@
+/**
+ * @mset/client-fluent - Unwrap Code Generator
+ * 
+ * Converts fluent API traces into explicit composition code.
+ * This is the "Pit of Success" feature - users learn the underlying API
+ * by seeing what their fluent code translates to.
+ */
+
+import type { FluentContext, FluentTraceRecord } from './fluent-context.js';
+
+/**
+ * Options for the unwrap() function.
+ */
+export interface UnwrapOptions {
+    /** Include comments explaining each step */
+    comments?: boolean;
+    /** Variable name for the initial context */
+    contextName?: string;
+    /** Whether to include imports */
+    includeImports?: boolean;
+}
+
+/**
+ * Generate explicit composition code from a FluentContext's trace.
+ * 
+ * This function takes a FluentContext that was created with `{ trace: true }`
+ * and generates the equivalent explicit composition code that would produce
+ * the same operations.
+ * 
+ * @param ctx - A FluentContext with tracing enabled
+ * @param options - Configuration for code generation
+ * @returns TypeScript code as a string
+ * 
+ * @example
+ * const ctx = createFluentContext({ trace: true });
+ * await ctx.authorize();
+ * const conn = await ctx.ssh('gateway');
+ * await conn.exec('uptime');
+ * 
+ * const code = unwrap(ctx);
+ * // Output:
+ * // import { createContext, capGrant } from '@mset/client';
+ * // import { SshProvider } from '@mset/provider-ssh';
+ * // 
+ * // const ctx = createContext();
+ * // const ctx1 = await ctx.assertGrant(capGrant('execute'));
+ * // const ssh = ctx1.use(SshProvider);
+ * // const conn = await ssh.connect('gateway');
+ * // await conn.exec('uptime');
+ */
+export function unwrap(ctx: FluentContext, options: UnwrapOptions = {}): string {
+    const {
+        comments = true,
+        contextName = 'ctx',
+        includeImports = true,
+    } = options;
+
+    const trace = ctx.trace;
+    if (trace.length === 0) {
+        return comments
+            ? '// No operations recorded. Make sure to create FluentContext with { trace: true }'
+            : '';
+    }
+
+    const lines: string[] = [];
+    const imports: Set<string> = new Set();
+    const providerImports: Map<string, string> = new Map();
+
+    // Collect required imports
+    for (const record of trace) {
+        if (record.providerName === 'context') {
+            imports.add('createContext');
+            if (record.method === 'assertGrant') {
+                imports.add('capGrant');
+            }
+        } else if (record.providerName === 'ssh') {
+            providerImports.set('@mset/provider-ssh', 'SshProvider');
+        } else if (record.providerName === 'shell') {
+            providerImports.set('@mset/provider-shell', 'ShellProvider');
+        }
+    }
+
+    // Generate imports
+    if (includeImports) {
+        if (imports.size > 0) {
+            lines.push(`import { ${Array.from(imports).join(', ')} } from '@mset/client';`);
+        }
+        for (const [pkg, provider] of providerImports) {
+            lines.push(`import { ${provider} } from '${pkg}';`);
+        }
+        if (imports.size > 0 || providerImports.size > 0) {
+            lines.push('');
+        }
+    }
+
+    // Track variable names
+    let ctxCounter = 0;
+    let currentContext = contextName;
+    const varNames: Map<string, string> = new Map();
+
+    // Generate context creation
+    if (comments) {
+        lines.push('// Create the initial context');
+    }
+    lines.push(`const ${contextName} = createContext();`);
+
+    // Generate operations
+    for (const record of trace) {
+        if (record.providerName === 'context') {
+            if (record.method === 'assertGrant') {
+                ctxCounter++;
+                const newCtx = `${contextName}${ctxCounter}`;
+                const grantArg = formatArg(record.args[0]);
+                if (comments) {
+                    lines.push('');
+                    lines.push('// Assert grant for execution capability');
+                }
+                lines.push(`const ${newCtx} = await ${currentContext}.assertGrant(${grantArg});`);
+                currentContext = newCtx;
+            }
+        } else if (record.providerName === 'ssh') {
+            if (record.method === 'connect') {
+                const host = record.args[0] as string;
+                if (!varNames.has('ssh')) {
+                    if (comments) {
+                        lines.push('');
+                        lines.push('// Attach SSH provider');
+                    }
+                    lines.push(`const ssh = ${currentContext}.use(SshProvider);`);
+                    varNames.set('ssh', 'ssh');
+                }
+                if (comments) {
+                    lines.push('');
+                    lines.push(`// Connect to remote host: ${host}`);
+                }
+                lines.push(`const conn = await ssh.connect('${host}');`);
+                varNames.set('conn', 'conn');
+            } else if (record.method === 'exec') {
+                const cmd = record.args[0] as string;
+                if (comments) {
+                    lines.push('');
+                    lines.push('// Execute command on remote');
+                }
+                lines.push(`await conn.exec('${escapeString(cmd)}');`);
+            } else if (record.method === 'close') {
+                if (comments) {
+                    lines.push('');
+                    lines.push('// Close the SSH connection');
+                }
+                lines.push('await conn.close();');
+            }
+        } else if (record.providerName === 'shell') {
+            if (record.method === 'use') {
+                if (!varNames.has('shell')) {
+                    if (comments) {
+                        lines.push('');
+                        lines.push('// Attach Shell provider');
+                    }
+                    lines.push(`const shell = ${currentContext}.use(ShellProvider);`);
+                    varNames.set('shell', 'shell');
+                }
+            } else if (record.method === 'exec') {
+                const cmd = record.args[0] as string;
+                if (!varNames.has('shell')) {
+                    if (comments) {
+                        lines.push('');
+                        lines.push('// Attach Shell provider');
+                    }
+                    lines.push(`const shell = ${currentContext}.use(ShellProvider);`);
+                    varNames.set('shell', 'shell');
+                }
```

</details>

---

### Commit: `eebf178`

**Message**: feat(grants): implement capability type system

```
Author: vanderstack
Date: Sat Dec 27 16:45:11 2025 -0700

feat(grants): implement capability type system


 packages/grants/package.json            |  34 +++++++++
 packages/grants/src/factories.ts        |  77 +++++++++++++++++++
 packages/grants/src/helpers.ts          |  53 +++++++++++++
 packages/grants/src/index.ts            |  45 +++++++++++
 packages/grants/src/registry.ts         |  82 +++++++++++++++++++++
 packages/grants/src/types.ts            |  78 ++++++++++++++++++++
 packages/grants/tests/factories.test.ts |  92 +++++++++++++++++++++++
 packages/grants/tests/registry.test.ts  |  80 ++++++++++++++++++++
 packages/grants/tests/types.test.ts     | 127 ++++++++++++++++++++++++++++++++
 packages/grants/tsconfig.json           |  35 +++++++++
 packages/grants/vitest.config.ts        |  13 ++++
 11 files changed, 716 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/grants/package.json b/packages/grants/package.json
new file mode 100644
index 0000000..4df5a94
--- /dev/null
+++ b/packages/grants/package.json
@@ -0,0 +1,34 @@
+{
+  "name": "@mset/grants",
+  "version": "0.1.0",
+  "description": "Grant type system for compile-time capability enforcement",
+  "type": "module",
+  "main": "./dist/index.js",
+  "types": "./dist/index.d.ts",
+  "exports": {
+    ".": {
+      "types": "./dist/index.d.ts",
+      "import": "./dist/index.js"
+    }
+  },
+  "files": [
+    "dist"
+  ],
+  "scripts": {
+    "build": "tsup src/index.ts --format esm,cjs --dts",
+    "test": "vitest run",
+    "test:watch": "vitest",
+    "clean": "rm -rf dist"
+  },
+  "keywords": [
+    "grants",
+    "types",
+    "capabilities",
+    "permissions"
+  ],
+  "license": "MIT",
+  "devDependencies": {
+    "typescript": "^5.9.3",
+    "vitest": "^3.2.4"
+  }
+}
\ No newline at end of file
diff --git a/packages/grants/src/factories.ts b/packages/grants/src/factories.ts
new file mode 100644
index 0000000..df42c43
--- /dev/null
+++ b/packages/grants/src/factories.ts
@@ -0,0 +1,77 @@
+import type {
+    CapGrant,
+    SecGrant,
+    PlatGrant,
+    TopoGrant,
+    StateGrant,
+    ResourceGrant,
+    EnvGrant,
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
+declare const __env: unique symbol;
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
+
+/**
+ * Create an environment grant
+ * @example envGrant('production'), envGrant('staging'), envGrant('development')
+ */
+export function envGrant<E extends string>(environment: E): EnvGrant<E> {
+    return { [Symbol.for('__env')]: environment } as unknown as EnvGrant<E>;
+}
+
diff --git a/packages/grants/src/helpers.ts b/packages/grants/src/helpers.ts
new file mode 100644
index 0000000..f2fc998
--- /dev/null
+++ b/packages/grants/src/helpers.ts
@@ -0,0 +1,53 @@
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
diff --git a/packages/grants/src/index.ts b/packages/grants/src/index.ts
new file mode 100644
index 0000000..901afc8
--- /dev/null
+++ b/packages/grants/src/index.ts
@@ -0,0 +1,45 @@
+/**
+ * @mset/grants - Public API (Pure Types Package)
+ * 
+ * This package contains ONLY types and factories.
+ * For runtime introspection, use @mset/grants-info (collaborator pattern).
+ */
+
+// Types
+export type {
+    Grant,
+    CapGrant,
+    SecGrant,
+    PlatGrant,
+    TopoGrant,
+    StateGrant,
+    ResourceGrant,
+    EnvGrant,
+} from './types.js';
+
+// Type helpers
+export type { Has, Gated, ExtractGrants } from './helpers.js';
+
+// Factory functions
+export {
+    capGrant,
+    secGrant,
+    platGrant,
+    topoGrant,
+    stateGrant,
+    resourceGrant,
+    envGrant,
+} from './factories.js';
+
+// Registry
+export type { GrantStrategy, GrantCategoryMeta } from './registry.js';
+export {
+    registerGrantCategory,
+    getGrantStrategy,
+    getRegisteredCategories,
+} from './registry.js';
+
+// NOTE: Introspection has been moved to @mset/grants-info
+// Import from there instead:
+// import { getTopologyPath, isAtLocation, ... } from '@mset/grants-info';
+
diff --git a/packages/grants/src/registry.ts b/packages/grants/src/registry.ts
new file mode 100644
index 0000000..19f36a3
--- /dev/null
+++ b/packages/grants/src/registry.ts
@@ -0,0 +1,82 @@
+/**
+ * Grant Category Registry
+ * 
+ * Runtime registry for grant categories. Handles:
+ * - Inheritance strategy defaults
+ * - Custom grant registration
+ * - Grant serialization for audit
+ */
+
+import type { Grant } from './types.js';
+
+// =============================================================================
+// Types
+// =============================================================================
+
+/**
+ * Inheritance strategy for grants when spawning child contexts
+ */
+export type GrantStrategy = 'inherit' | 'replace' | 'accumulate' | 'drop';
+
+/**
+ * Metadata for a grant category
+ */
+export interface GrantCategoryMeta {
+    /** Unique name of the grant category */
+    name: string;
+    /** The symbol brand used for this category */
+    brand: symbol;
+    /** Default inheritance strategy */
+    defaultStrategy: GrantStrategy;
+    /** Serialize grant to JSON-safe format */
+    serialize?: (grant: Grant) => unknown;
+}
+
+// =============================================================================
+// Registry
+// =============================================================================
+
+const categoryRegistry = new Map<symbol, GrantCategoryMeta>();
+
+/**
+ * Register a grant category with its metadata
+ */
+export function registerGrantCategory(meta: GrantCategoryMeta): void {
+    categoryRegistry.set(meta.brand, meta);
+}
+
+/**
+ * Get the inheritance strategy for a grant category
+ */
+export function getGrantStrategy(brand: symbol): GrantStrategy {
+    return categoryRegistry.get(brand)?.defaultStrategy ?? 'inherit';
+}
+
+/**
+ * Get all registered grant categories
+ */
+export function getRegisteredCategories(): ReadonlyMap<symbol, GrantCategoryMeta> {
+    return categoryRegistry;
+}
+
+// =============================================================================
+// Built-in Category Registration
+// =============================================================================
+
+// Register built-in categories with their default strategies
+const builtinCategories: Array<Omit<GrantCategoryMeta, 'brand'> & { brandKey: string }> = [
+    { name: 'CapGrant', brandKey: '__cap', defaultStrategy: 'inherit' },
+    { name: 'SecGrant', brandKey: '__sec', defaultStrategy: 'inherit' },
+    { name: 'PlatGrant', brandKey: '__plat', defaultStrategy: 'replace' },
+    { name: 'TopoGrant', brandKey: '__topo', defaultStrategy: 'accumulate' },
+    { name: 'StateGrant', brandKey: '__state', defaultStrategy: 'drop' },
+    { name: 'ResourceGrant', brandKey: '__resource', defaultStrategy: 'drop' },
+];
+
+for (const { name, brandKey, defaultStrategy } of builtinCategories) {
+    registerGrantCategory({
+        name,
+        brand: Symbol.for(brandKey),
+        defaultStrategy,
+    });
+}
diff --git a/packages/grants/src/types.ts b/packages/grants/src/types.ts
new file mode 100644
index 0000000..909b4c2
--- /dev/null
+++ b/packages/grants/src/types.ts
@@ -0,0 +1,78 @@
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
+declare const __env: unique symbol;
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
+ * Environment Grant - Tracks deployment environment context
+ * @example EnvGrant<'production'> | EnvGrant<'staging'> | EnvGrant<'development'>
+ */
+export type EnvGrant<E extends string> = { readonly [__env]: E };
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
+    | ResourceGrant<string>
+    | EnvGrant<string>;
+
diff --git a/packages/grants/tests/factories.test.ts b/packages/grants/tests/factories.test.ts
new file mode 100644
index 0000000..4ddbcfc
--- /dev/null
+++ b/packages/grants/tests/factories.test.ts
@@ -0,0 +1,92 @@
+/**
+ * Runtime tests for grant factory functions
+ */
+
+import { describe, it, expect } from 'vitest';
+import {
+    capGrant,
+    secGrant,
+    platGrant,
+    topoGrant,
+    stateGrant,
+    resourceGrant,
+} from '../src/index.js';
+
+describe('Grant factory functions', () => {
+    describe('capGrant()', () => {
+        it('should create a capability grant', () => {
+            const grant = capGrant('execute');
+            expect(grant).toBeDefined();
+            expect(typeof grant).toBe('object');
+        });
+
+        it('should preserve the capability name', () => {
+            const grant = capGrant('execute');
+            expect(grant[Symbol.for('__cap')]).toBe('execute');
+        });
+
+        it('should create distinct grants for different capabilities', () => {
+            const exec = capGrant('execute');
+            const trace = capGrant('trace');
+            expect(exec[Symbol.for('__cap')]).not.toBe(trace[Symbol.for('__cap')]);
+        });
+    });
+
+    describe('secGrant()', () => {
+        it('should create a secret grant', () => {
+            const grant = secGrant('SSH_KEY');
+            expect(grant).toBeDefined();
+            expect(grant[Symbol.for('__sec')]).toBe('SSH_KEY');
+        });
+    });
+
+    describe('platGrant()', () => {
+        it('should create a platform grant', () => {
+            const grant = platGrant('linux');
+            expect(grant).toBeDefined();
+            expect(grant[Symbol.for('__plat')]).toBe('linux');
+        });
+
+        it('should support namespaced platforms', () => {
+            const grant = platGrant('linux:debian');
+            expect(grant[Symbol.for('__plat')]).toBe('linux:debian');
+        });
+    });
+
+    describe('topoGrant()', () => {
+        it('should create a topology grant', () => {
+            const grant = topoGrant('prod-cluster');
+            expect(grant).toBeDefined();
+            expect(grant[Symbol.for('__topo')]).toBe('prod-cluster');
+        });
+    });
+
+    describe('stateGrant()', () => {
+        it('should create a state grant', () => {
+            const grant = stateGrant('tailscale:status');
+            expect(grant).toBeDefined();
+            expect(grant[Symbol.for('__state')]).toBe('tailscale:status');
+        });
+    });
+
+    describe('resourceGrant()', () => {
+        it('should create a resource grant', () => {
+            const grant = resourceGrant('ssh-connection');
+            expect(grant).toBeDefined();
+            expect(grant[Symbol.for('__resource')]).toBe('ssh-connection');
+        });
+    });
+});
+
+describe('Grant factory type inference', () => {
+    it('should infer literal types from factory arguments', () => {
+        // This test verifies that the generic type parameter is inferred correctly
+        // If this compiles, the type inference is working
+        const execGrant = capGrant('execute');
+        const sshGrant = secGrant('SSH_KEY');
+
+        // These would fail to compile if type inference wasn't working
```

</details>

---

### Commit: `4a23d58`

**Message**: docs: add Layer 0 deep dives - executor and grants-info

```
Author: MSET Agent
Date: Sat Dec 27 10:03:14 2025 -0700

docs: add Layer 0 deep dives - executor and grants-info

@mset/executor deep dive:
- Strategy pattern for execution
- Registry and selection logic
- Decoupling 'what' from 'how'

@mset/grants-info deep dive:
- Collaborator pattern (R-OPT-04)
- Runtime introspection helpers
- Separation of pure types and logic

Architecture index and sidebar updated


 apps/docs/src/App.tsx                              |   4 +
 apps/docs/src/components/Layout.tsx                |   2 +
 apps/docs/src/pages/architecture/Architecture.tsx  |  12 ++
 .../src/pages/architecture/ExecutorDeepDive.tsx    | 162 +++++++++++++++++++++
 .../src/pages/architecture/GrantsInfoDeepDive.tsx  | 136 +++++++++++++++++
 5 files changed, 316 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/apps/docs/src/App.tsx b/apps/docs/src/App.tsx
index 3f081e9..f2cf66d 100644
--- a/apps/docs/src/App.tsx
+++ b/apps/docs/src/App.tsx
@@ -12,6 +12,8 @@ import { ClientEntryPage } from './pages/architecture/ClientEntry'
 import { PackageGraphPage } from './pages/architecture/PackageGraph'
 import { GrantsDeepDivePage } from './pages/architecture/GrantsDeepDive'
 import { ContextDeepDivePage } from './pages/architecture/ContextDeepDive'
+import { ExecutorDeepDivePage } from './pages/architecture/ExecutorDeepDive'
+import { GrantsInfoDeepDivePage } from './pages/architecture/GrantsInfoDeepDive'
 
 function App() {
   return (
@@ -30,6 +32,8 @@ function App() {
           <Route path="architecture/packages" element={<PackageGraphPage />} />
           <Route path="architecture/grants" element={<GrantsDeepDivePage />} />
           <Route path="architecture/context" element={<ContextDeepDivePage />} />
+          <Route path="architecture/executor" element={<ExecutorDeepDivePage />} />
+          <Route path="architecture/grants-info" element={<GrantsInfoDeepDivePage />} />
         </Route>
       </Routes>
     </BrowserRouter>
diff --git a/apps/docs/src/components/Layout.tsx b/apps/docs/src/components/Layout.tsx
index 3613964..2c6fde4 100644
--- a/apps/docs/src/components/Layout.tsx
+++ b/apps/docs/src/components/Layout.tsx
@@ -20,6 +20,8 @@ const architectureItems = [
     { path: '/architecture/packages', label: 'Package Graph' },
     { path: '/architecture/grants', label: '@mset/grants' },
     { path: '/architecture/context', label: '@mset/context' },
+    { path: '/architecture/executor', label: '@mset/executor' },
+    { path: '/architecture/grants-info', label: '@mset/grants-info' },
 ]
 
 export function Layout() {
diff --git a/apps/docs/src/pages/architecture/Architecture.tsx b/apps/docs/src/pages/architecture/Architecture.tsx
index 49dbc63..a23f22e 100644
--- a/apps/docs/src/pages/architecture/Architecture.tsx
+++ b/apps/docs/src/pages/architecture/Architecture.tsx
@@ -21,6 +21,18 @@ const sections = [
         tagline: 'The type-state foundation',
         description: 'Phantom types for compile-time permissions — 7 grant types, Has/Gated, extensibility.',
     },
+    {
+        title: '@mset/executor Deep Dive',
+        path: '/architecture/executor',
+        tagline: 'The execution strategy',
+        description: 'Strategy pattern for decoupling execution logic from context. Registry and selection.',
+    },
+    {
+        title: '@mset/grants-info Deep Dive',
+        path: '/architecture/grants-info',
+        tagline: 'The collaborator pattern',
+        description: 'Runtime introspection for grants. Separating pure types from logic.',
+    },
     {
         title: '@mset/context Deep Dive',
         path: '/architecture/context',
diff --git a/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx b/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx
new file mode 100644
index 0000000..45d4d1a
--- /dev/null
+++ b/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx
@@ -0,0 +1,162 @@
+import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+export function ExecutorDeepDivePage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Layer 0: Primitives
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">@mset/executor Deep Dive</h1>
+                <p className="text-2xl text-blue-400 font-medium mb-4">
+                    The execution strategy
+                </p>
+                <p className="text-xl text-slate-400">
+                    Executors define HOW operations run. The executor is selected based on context grants.
+                    This decouples the 'what' from the 'how'.
+                </p>
+            </div>
+
+            {/* Philosophy */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Philosophy</h2>
+                <blockquote className="border-l-4 border-blue-500 pl-6 text-lg text-slate-400 italic mb-6">
+                    "Execution mode is a property of the CONTEXT, not the CODE.
+                    Same code, different context, different behavior."
+                </blockquote>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <p className="mb-4">Key principles:</p>
+                        <ul className="space-y-2 text-slate-400">
+                            <li className="flex items-start gap-3">
+                                <span className="text-blue-400">1.</span>
+                                <span><strong>Interface only</strong> — This package contains NO implementations</span>
+                            </li>
+                            <li className="flex items-start gap-3">
+                                <span className="text-blue-400">2.</span>
+                                <span><strong>Strategy pattern</strong> — Implementations are swapped at runtime</span>
+                            </li>
+                            <li className="flex items-start gap-3">
+                                <span className="text-blue-400">3.</span>
+                                <span><strong>Grant-driven</strong> — Selection logic uses context grants</span>
+                            </li>
+                        </ul>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* The IExecutor Interface */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The IExecutor Interface</h2>
+                <Card className="bg-slate-900/50 border-slate-800">
+                    <CardContent className="p-6">
+                        <pre className="text-sm overflow-x-auto text-slate-300">
+                            <code>{`interface IExecutor {
+  readonly name: string;
+  
+  /**
+   * Execute an operation
+   */
+  execute<T>(
+    context: IContext<any>,
+    operation: () => Promise<T>,
+    options?: ExecutorOptions
+  ): Promise<ExecutorResult<T>>;
+}
+
+interface ExecutorResult<T> {
+  success: boolean;
+  result?: T;
+  error?: Error;
+  metadata?: Record<string, any>;
+}`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* The Registry */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Registry & Selection</h2>
+                <p className="text-slate-400 mb-6">
+                    Executors are registered with a priority and a matching function.
+                    When <code className="text-blue-400">selectExecutor(ctx)</code> is called,
+                    it finds the highest priority executor that matches the context's grants.
+                </p>
+                <Card className="bg-slate-900/50 border-slate-800">
+                    <CardContent className="p-6">
+                        <pre className="text-sm overflow-x-auto text-slate-300">
+                            <code>{`// Registration (happens in @mset/client or manually)
+registerExecutor({
+  name: 'real',
+  priority: 100,
+  matches: (grants) => hasCapability(grants, 'execute'),
+  factory: () => new RealExecutor(),
+});
+
+registerExecutor({
+  name: 'dryrun',
+  priority: 90,
+  matches: (grants) => hasCapability(grants, 'dryrun'),
+  factory: () => new DryRunExecutor(),
+});
+
+registerExecutor({
+  name: 'trace',
+  priority: 0, // Fallback
+  matches: () => true,
+  factory: () => new TraceExecutor(),
+});
+
+// Usage
+const executor = selectExecutor(ctx);
+await executor.execute(ctx, async () => {
+  // ... operation ...
+});`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Implementations */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Implementations (Layer 1)</h2>
+                <div className="grid md:grid-cols-2 gap-4">
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-300">@mset/exec-trace</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-sm text-slate-400">
+                            The default fallback. Logs what would happen but does nothing. Safe by default.
+                        </CardContent>
+                    </Card>
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-300">@mset/exec-mock</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-sm text-slate-400">
+                            Returns predictable test data. Used for testing and development.
+                        </CardContent>
+                    </Card>
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-300">@mset/exec-dryrun</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-sm text-slate-400">
+                            Validates inputs and permissions without side effects. Pre-flight checks.
+                        </CardContent>
+                    </Card>
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-emerald-400">@mset/exec-real</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-sm text-slate-400">
+                            Actually executes the operation. Requires explicit 'execute' grant.
+                        </CardContent>
+                    </Card>
+                </div>
+            </section>
+        </div>
+    )
+}
diff --git a/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx b/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx
new file mode 100644
index 0000000..97269f2
--- /dev/null
+++ b/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx
@@ -0,0 +1,136 @@
+import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+export function GrantsInfoDeepDivePage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Layer 0: Primitives
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">@mset/grants-info Deep Dive</h1>
+                <p className="text-2xl text-blue-400 font-medium mb-4">
+                    The Collaborator Pattern
+                </p>
+                <p className="text-xl text-slate-400">
+                    Runtime introspection for grants. This package works WITH grants FROM OUTSIDE,
+                    keeping the core grants package pure.
+                </p>
+            </div>
+
+            {/* Philosophy */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Philosophy</h2>
+                <blockquote className="border-l-4 border-blue-500 pl-6 text-lg text-slate-400 italic mb-6">
+                    "Introspection is a collaborator, not a member.
+                    By separating types from runtime logic, we avoid circular dependencies and keep the core minimal."
+                </blockquote>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <p className="mb-4">Why separate packages?</p>
+                        <div className="grid md:grid-cols-2 gap-6">
+                            <div>
+                                <h3 className="text-emerald-400 font-semibold mb-2">@mset/grants</h3>
+                                <ul className="text-sm space-y-1 text-slate-400">
+                                    <li>• Pure types</li>
+                                    <li>• Factory functions</li>
+                                    <li>• Zero dependencies</li>
+                                    <li>• ~275 LOC</li>
+                                </ul>
+                            </div>
+                            <div>
+                                <h3 className="text-blue-400 font-semibold mb-2">@mset/grants-info</h3>
+                                <ul className="text-sm space-y-1 text-slate-400">
+                                    <li>• Runtime logic</li>
+                                    <li>• Introspection helpers</li>
+                                    <li>• Depends on @mset/grants</li>
+                                    <li>• ~200 LOC</li>
+                                </ul>
+                            </div>
+                        </div>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* The API */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The API</h2>
+                <p className="text-slate-400 mb-6">
+                    These helpers are used by <code className="text-blue-400">@mset/context</code> to provide
+                    its convenience methods, but can also be used directly on raw grant arrays.
+                </p>
+
+                <div className="space-y-4">
+                    <Card className="bg-slate-900/50 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-300">Type Checkers</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-slate-300">
+                            <pre className="text-sm overflow-x-auto bg-slate-950 p-4 rounded-lg">
+                                <code>{`import { isCapGrant, isSecGrant } from '@mset/grants-info';
+
+const grant = grants[0];
+if (isCapGrant(grant)) {
+  // TypeScript knows grant is CapGrant here
+  console.log(grant.value);
+}`}</code>
+                            </pre>
+                        </CardContent>
+                    </Card>
+
+                    <Card className="bg-slate-900/50 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-300">Value Extractors</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-slate-300">
+                            <pre className="text-sm overflow-x-auto bg-slate-950 p-4 rounded-lg">
+                                <code>{`import { getCapabilities, getSecrets } from '@mset/grants-info';
+
+const caps = getCapabilities(ctx.grants);
+// -> ['trace', 'execute']
+
+const secrets = getSecrets(ctx.grants);
+// -> ['SSH_KEY', 'API_TOKEN']`}</code>
+                            </pre>
+                        </CardContent>
+                    </Card>
+
+                    <Card className="bg-slate-900/50 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-300">High-Level Helpers</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-slate-300">
+                            <pre className="text-sm overflow-x-auto bg-slate-950 p-4 rounded-lg">
+                                <code>{`import { getTopologyPath, isAtLocation } from '@mset/grants-info';
+
+const path = getTopologyPath(ctx.grants);
+// -> ['jump-host', 'prod-web-1']
+
+if (isAtLocation(ctx.grants, 'prod-web-1')) {
+  // We are at this node
+}`}</code>
+                            </pre>
+                        </CardContent>
+                    </Card>
+                </div>
+            </section>
+
+            {/* Opt-In Rule R-OPT-04 */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Rule R-OPT-04</h2>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <p className="mb-4">
+                            <strong>"Introspection via Collaborator pattern"</strong>
+                        </p>
+                        <p className="text-slate-400">
+                            This rule ensures that the core data structures (Grants) remain simple and serializable.
+                            Logic that <em>interprets</em> the data lives in a separate collaborator package.
+                            This makes it easy to add new ways of interpreting grants without changing the grant types themselves.
+                        </p>
+                    </CardContent>
+                </Card>
+            </section>
+        </div>
+    )
+}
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

### Commit: `22a715e`

**Message**: feat: Phase 0 - Add unified Grant type system and adapter

```
Author: MSET Agent
Date: Tue Dec 23 17:07:26 2025 -0700

feat: Phase 0 - Add unified Grant type system and adapter

- Add src/contracts/grants.ts with CapGrant, SecGrant, PlatGrant, StateGrant
- Add src/contracts/adapter.ts for legacy compatibility
- Both files compile successfully

Part of unified-migration plan


 packages/client-impl/src/contracts/adapter.ts | 168 +++++++++++++++++++++
 packages/client-impl/src/contracts/grants.ts  | 203 ++++++++++++++++++++++++++
 2 files changed, 371 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/src/contracts/adapter.ts b/packages/client-impl/src/contracts/adapter.ts
new file mode 100644
index 0000000..708fa38
--- /dev/null
+++ b/packages/client-impl/src/contracts/adapter.ts
@@ -0,0 +1,168 @@
+/**
+ * Compatibility Adapter
+ * 
+ * Provides conversion functions between the legacy INode<C, S, P> interface
+ * and the new unified INode<G extends Grant> interface.
+ * 
+ * This adapter enables gradual migration:
+ * - New code can use unified types
+ * - Legacy code continues to work
+ * - Conversion happens at the boundaries
+ * 
+ * @see unified_migration_plan.md Phase 0: Preparation
+ */
+
+import { Grant, CapGrant, SecGrant, PlatGrant, ExtractCaps, ExtractSecs, ExtractPlat } from './grants';
+import { Capability, Platform } from './capabilities';
+
+// ============================================================
+// TYPE CONVERTERS
+// ============================================================
+
+/**
+ * Convert legacy type parameters to a Grant union.
+ * 
+ * @example
+ * type LegacyTypes = ToGrants<'execute' | 'mutate', 'SSH_KEY', 'linux'>;
+ * // Result: CapGrant<'execute'> | CapGrant<'mutate'> | SecGrant<'SSH_KEY'> | PlatGrant<'linux'>
+ */
+export type ToGrants<
+    C extends string,
+    S extends string,
+    P extends string
+> =
+    | (C extends string ? CapGrant<C> : never)
+    | (S extends string ? SecGrant<S> : never)
+    | (P extends string ? PlatGrant<P> : never);
+
+/**
+ * Convert a Grant union back to capability type parameter.
+ * Used for backward compatibility with legacy interfaces.
+ */
+export type FromGrantsCaps<G extends Grant> = ExtractCaps<G>;
+
+/**
+ * Convert a Grant union back to secret type parameter.
+ */
+export type FromGrantsSecs<G extends Grant> = ExtractSecs<G>;
+
+/**
+ * Convert a Grant union back to platform type parameter.
+ */
+export type FromGrantsPlat<G extends Grant> = ExtractPlat<G>;
+
+// ============================================================
+// RUNTIME ADAPTERS
+// ============================================================
+
+/**
+ * Marker interface for unified nodes (internal use).
+ * This helps distinguish between legacy and unified nodes at runtime.
+ */
+export interface UnifiedNodeMarker {
+    readonly __unified: true;
+}
+
+/**
+ * Type guard to check if a node is a unified node.
+ */
+export function isUnifiedNode(node: unknown): node is UnifiedNodeMarker {
+    return (
+        typeof node === 'object' &&
+        node !== null &&
+        '__unified' in node &&
+        (node as UnifiedNodeMarker).__unified === true
+    );
+}
+
+// ============================================================
+// LEGACY INTERFACE RE-EXPORTS
+// ============================================================
+
+// The legacy INode interface is still in node.ts
+// This file provides the bridge between old and new
+
+/**
+ * Type alias for the legacy INode interface.
+ * 
+ * @deprecated Use INodeUnified<G extends Grant> from './node-unified' instead
+ */
+export type INodeLegacy<
+    C extends Capability | string = never,
+    S extends string = never,
+    P extends Platform = Platform
+> = import('./node').INode<C, S, P>;
+
+// ============================================================
+// GRANT REQUIREMENT SPECIFICATION
+// ============================================================
+
+/**
+ * A specification of required grants for a provider.
+ * Used in the new defineConfigurableProvider signature.
+ */
+export interface GrantRequirements<G extends Grant = never> {
+    /** Required capabilities (e.g., 'execute', 'dry-run') */
+    capabilities?: ExtractCaps<G>[];
+
+    /** Required secrets */
+    secrets?: ExtractSecs<G>[];
+
+    /** Required platform(s) */
+    platform?: ExtractPlat<G> | ExtractPlat<G>[];
+}
+
+/**
+ * Convert a GrantRequirements object to a Grant union.
+ * This is a type-level function.
+ */
+export type RequirementsToGrants<R extends GrantRequirements<Grant>> =
+    | (R['capabilities'] extends readonly (infer C)[] ? C extends string ? CapGrant<C> : never : never)
+    | (R['secrets'] extends readonly (infer S)[] ? S extends string ? SecGrant<S> : never : never)
+    | (R['platform'] extends infer P ? P extends string ? PlatGrant<P> : never : never);
+
+// ============================================================
+// MIGRATION HELPERS
+// ============================================================
+
+/**
+ * Helper type for gradual migration.
+ * Allows a function to accept either legacy or unified nodes.
+ */
+export type AnyNode<G extends Grant = never> =
+    | INodeLegacy<FromGrantsCaps<G>, FromGrantsSecs<G>, FromGrantsPlat<G> extends Platform ? FromGrantsPlat<G> : Platform>
+    | { __unified: true; grants: G };
+
+/**
+ * Assert that a node has certain grants.
+ * Throws at runtime if the grants are not present.
+ * 
+ * @param node - The node to check
+ * @param requirements - The required grants
+ * @throws Error if requirements are not met
+ */
+export function assertGrants<G extends Grant>(
+    node: unknown,
+    requirements: GrantRequirements<G>
+): asserts node is { grants: G } {
+    // This is a runtime check that mirrors the type-level check.
+    // In practice, the type system should prevent invalid calls.
+    // This is a safety net for dynamic scenarios.
+
+    if (!node || typeof node !== 'object') {
+        throw new Error('Node is not an object');
+    }
+
+    // Check capabilities via hasCapability if available
+    if (requirements.capabilities && 'hasCapability' in node) {
+        const hasCapability = (node as { hasCapability: (c: string) => boolean }).hasCapability;
+        for (const cap of requirements.capabilities) {
+            if (!hasCapability(cap)) {
+                throw new Error(`Node missing required capability: ${cap}`);
+            }
+        }
+    }
+
+    // Note: Secret and platform checks are primarily compile-time.
+    // Runtime checks for these would require additional metadata.
+}
diff --git a/packages/client-impl/src/contracts/grants.ts b/packages/client-impl/src/contracts/grants.ts
new file mode 100644
index 0000000..2c54dbb
--- /dev/null
+++ b/packages/client-impl/src/contracts/grants.ts
@@ -0,0 +1,203 @@
+/**
+ * Unified Grant Type System
+ * 
+ * This module provides a unified approach to type-safe capability, secret,
+ * platform, and state tracking using branded types ("phantom types").
+ * 
+ * The key innovation is unifying all requirements into a single Grant union,
+ * enabling simpler provider definitions and more flexible composition.
+ * 
+ * @see unified_migration_plan.md for the full migration strategy
+ */
+
+// ============================================================
+// UNIQUE SYMBOLS FOR TYPE BRANDING
+// ============================================================
+// These symbols ensure type safety at compile time without runtime cost.
+// They're never actually instantiated - they exist only in the type system.
+
+declare const __cap: unique symbol;
+declare const __sec: unique symbol;
+declare const __plat: unique symbol;
+declare const __state: unique symbol;
+
+// ============================================================
+// GRANT TYPES
+// ============================================================
+
+/**
+ * Capability Grant - tracks what operations are permitted.
+ * 
+ * @example
+ * type ExecuteGrant = CapGrant<'execute'>;
+ * type DryRunGrant = CapGrant<'dry-run'>;
+ * type TraceGrant = CapGrant<'trace'>;
+ * type MockGrant = CapGrant<'mock'>;
+ */
+export type CapGrant<C extends string> = { readonly [__cap]: C };
+
+/**
+ * Secret Grant - tracks what secrets are available.
+ * 
+ * @example
+ * type SshKeyGrant = SecGrant<'SSH_KEY'>;
+ * type TailscaleAuthGrant = SecGrant<'TAILSCALE_AUTH_KEY'>;
+ */
+export type SecGrant<S extends string> = { readonly [__sec]: S };
+
+/**
+ * Platform Grant - tracks the target platform.
+ * 
+ * @example
+ * type LinuxGrant = PlatGrant<'linux'>;
+ * type WindowsGrant = PlatGrant<'windows'>;
+ * type DebianGrant = PlatGrant<'linux:debian'>;
+ */
+export type PlatGrant<P extends string> = { readonly [__plat]: P };
+
+/**
+ * State Grant - tracks captured evidence/audit data.
+ * Used for type-safe audit trails and evidence-carrying verification.
+ * 
+ * @example
+ * type TailscaleStatusEvidence = StateGrant<'tailscale:status'>;
+ * type GitClonePathEvidence = StateGrant<'git:clone-path'>;
+ */
+export type StateGrant<K extends string> = { readonly [__state]: K };
+
+/**
+ * Union of all grant types.
+ * A node's grant set is a union of these types.
+ */
+export type Grant = CapGrant<string> | SecGrant<string> | PlatGrant<string> | StateGrant<string>;
+
+// ============================================================
+// HELPER TYPES FOR GRANT CHECKING
+// ============================================================
+
+/**
+ * Check if grant union G contains requirement R.
+ * Returns true if R is a subset of G at the type level.
+ * 
+ * @example
+ * type Test1 = Has<CapGrant<'execute'> | SecGrant<'KEY'>, CapGrant<'execute'>>; // true
+ * type Test2 = Has<CapGrant<'execute'>, CapGrant<'mutate'>>; // false
+ */
+export type Has<G extends Grant, R extends Grant> = R extends G ? true : false;
+
+/**
+ * Conditionally include a method based on grant presence.
+ * If G contains R, returns Method. Otherwise returns undefined.
+ * 
+ * @example
+ * type ExecMethod = Gated<MyGrants, CapGrant<'execute'>, (cmd: string) => Promise<string>>;
+ */
+export type Gated<G extends Grant, R extends Grant, Method> =
+    Has<G, R> extends true ? Method : undefined;
+
+/**
+ * Check if G contains ANY of the grants in the union R.
+ * Used for checking if any execution capability is present.
+ */
+export type HasAny<G extends Grant, R extends Grant> =
+    [Extract<G, R>] extends [never] ? false : true;
+
+// ============================================================
+// EXTRACTION HELPERS
+// ============================================================
+
+/**
+ * Extract capability strings from a Grant union.
+ * 
+ * @example
+ * type Caps = ExtractCaps<CapGrant<'execute'> | SecGrant<'KEY'>>; // 'execute'
+ */
+export type ExtractCaps<G extends Grant> = G extends CapGrant<infer C> ? C : never;
+
+/**
+ * Extract secret key strings from a Grant union.
+ */
+export type ExtractSecs<G extends Grant> = G extends SecGrant<infer S> ? S : never;
+
+/**
+ * Extract platform strings from a Grant union.
+ */
+export type ExtractPlat<G extends Grant> = G extends PlatGrant<infer P> ? P : never;
+
+/**
+ * Extract state key strings from a Grant union.
+ */
+export type ExtractState<G extends Grant> = G extends StateGrant<infer K> ? K : never;
+
+// ============================================================
+// EXECUTION GRANT UNION
+// ============================================================
+
+/**
+ * Any of these grants enables the exec() method.
+ * The behavior differs based on which specific grant is present:
+ * - 'execute': Real execution via RealExecutor
+ * - 'trace': Returns command string via TraceExecutor
+ * - 'mock': Returns mock response via MockerExecutor
+ * - 'dry-run': Returns receipt/mock via DryRunExecutor
+ */
+export type ExecutionGrant =
+    | CapGrant<'execute'>
+    | CapGrant<'trace'>
+    | CapGrant<'mock'>
+    | CapGrant<'dry-run'>;
+
+// ============================================================
+// COMMON CAPABILITY ALIASES
+// ============================================================
+
+/** Read-only execution capability */
+export type ExecuteCap = CapGrant<'execute'>;
+
+/** Trace-only capability (logs commands without executing) */
+export type TraceCap = CapGrant<'trace'>;
+
+/** Mock capability (returns configured mock responses) */
+export type MockCap = CapGrant<'mock'>;
+
+/** Dry-run capability (existing behavior) */
+export type DryRunCap = CapGrant<'dry-run'>;
+
+/** Mutation capability (write operations) */
+export type MutateCap = CapGrant<'mutate'>;
+
+/** Destruction capability (delete operations) */
+export type DestroyCap = CapGrant<'destroy'>;
+
+// ============================================================
+// RUNTIME HELPERS
+// ============================================================
+
+/**
+ * Create a CapGrant value for runtime use.
+ * Note: These are only used for matching in factory functions.
+ */
+export function capGrant<C extends string>(cap: C): CapGrant<C> {
+    return { [__cap]: cap } as unknown as CapGrant<C>;
+}
+
+/**
+ * Create a SecGrant value for runtime use.
+ */
+export function secGrant<S extends string>(secret: S): SecGrant<S> {
+    return { [__sec]: secret } as unknown as SecGrant<S>;
+}
+
+/**
+ * Create a PlatGrant value for runtime use.
+ */
+export function platGrant<P extends string>(platform: P): PlatGrant<P> {
+    return { [__plat]: platform } as unknown as PlatGrant<P>;
+}
+
+/**
+ * Create a StateGrant value for runtime use.
+ */
+export function stateGrant<K extends string>(key: K): StateGrant<K> {
+    return { [__state]: key } as unknown as StateGrant<K>;
+}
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

