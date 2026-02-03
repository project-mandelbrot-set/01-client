# Archaeology Review: pit-violation-fix

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `pit-violation-fix` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/pit-violation-fix-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: pit-violation-fix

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
5. **Focus on your domain**: Only analyze patterns relevant to `pit-violation-fix`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `pit-violation-fix`

```
4ee9875 docs: improve type safety pattern - eliminate runtime footgun
```

---

## Commit Details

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

