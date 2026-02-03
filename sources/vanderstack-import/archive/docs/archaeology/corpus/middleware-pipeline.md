# Archaeology Review: middleware-pipeline

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `middleware-pipeline` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/middleware-pipeline-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: middleware-pipeline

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
5. **Focus on your domain**: Only analyze patterns relevant to `middleware-pipeline`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `middleware-pipeline`

```
d4b45b3 feat(client-fluent): add .use() infrastructure for provider composition
755ec68 feat(middleware-errors): add 9 new error patterns for better debugging
307929d feat(middleware-errors): add 8 new error patterns for common failures
296d262 feat(k3s): complete pipeline with host reboot and cgroup diagnostics
fe6b433 feat(middleware-errors): implement Educational Telemetry
f3f0e33 feat(middleware-errors): add error enrichment middleware with pattern-based suggestions
eeca166 test(pipeline): add integration tests for PipelineExtension auto-capture
9da45cd docs: update package READMEs for pipeline consistency
10499cc docs(enterprise): add comprehensive pipeline auditing documentation - Phase 3
f92c912 feat(client): wire @mset/pipeline into core and client facades - Phase 2
2aabd9b feat(pipeline): add @mset/pipeline package - Phase 1 implementation
f427a8b docs(provider-docker-compose): add comprehensive container orchestration guide
c017ee6 feat(executor): implement handler registry, decompose God Executor
789a380 feat: Add @mset/provider-docker-compose
6a3c3d9 feat(experiments): add Terraform provider + delete docker-compose from main
f67b5e1 feat(experiments): add missing DockerCompose build steps for 100% coverage
c8f39cf feat(experiments): add DockerCompose provider module + remove deprecated providers
```

---

## Commit Details

### Commit: `d4b45b3`

**Message**: feat(client-fluent): add .use() infrastructure for provider composition

```
Author: Shadow Runner
Date: Sat Jan 3 09:52:54 2026 -0700

feat(client-fluent): add .use() infrastructure for provider composition

Phase 1 of provider composition refactor:

New file: src/use-providers.ts (233 lines)
- ChainProviderFactory<API> interface for providers
- ChainExecutor interface for chain-to-provider bridge
- Compile-time conflict detection types
- createProviderProxy() with lazy provider attachment
- detectConflicts() runtime validation

FluentChainBuilder additions:
- getContext() - returns chain's IContext for provider attachment
- getHost() - returns current target host
- use<P>(...providers) - compose providers onto chain

Type challenges resolved:
- ExecThenable vs Promise: use PromiseLike<T>
- IContext generic: requires Grant constraint

Case study: contrib/docs/case-study-fluent-provider-composition.md

All 79 existing tests pass.


 packages/client/client-fluent/src/chain-builder.ts |  68 ++++++
 packages/client/client-fluent/src/index.ts         |   7 +
 packages/client/client-fluent/src/use-providers.ts | 232 +++++++++++++++++++
 .../docs/case-study-fluent-provider-composition.md | 256 +++++++++++++++++++++
 4 files changed, 563 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index b31f027..b635c93 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -22,6 +22,14 @@ import type { Grant } from '@mset/grants';
 import { secGrant } from '@mset/grants';
 import { enrichError } from '@mset/middleware-errors';
 import { AgentDiagnosticError } from '@mset/agent-errors';
+import {
+    type ChainProviderFactory,
+    type ChainExecutor,
+    type UseTwo,
+    type UseThree,
+    detectConflicts,
+    createProviderProxy
+} from './use-providers.js';
 
 /**
  * Base options for step methods with mode override
@@ -943,6 +951,66 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         return [...this.traceRecords];
     }
 
+    /**
+     * Get the chain's context for provider attachment.
+     * Part of ChainExecutor interface.
+     */
+    getContext(): IContext<Grant> {
+        return this.context;
+    }
+
+    /**
+     * Get the current host (last SSH target, or 'local').
+     * Part of ChainExecutor interface.
+     */
+    getHost(): string {
+        const sshSteps = this.steps.filter(s => s.type === 'ssh');
+        if (sshSteps.length > 0) {
+            return sshSteps[sshSteps.length - 1].target;
+        }
+        return 'local';
+    }
+
+    /**
+     * Compose providers onto this chain.
+     * 
+     * Provider methods become available directly on the returned chain.
+     * If multiple providers have conflicting method names, a TypeScript
+     * compile error will occur, requiring namespace usage.
+     * 
+     * @param providers - Provider factories to compose
+     * @returns Chain with provider methods merged
+     * 
+     * @example
+     * // Single provider
+     * await mset().ssh('host')
+     *     .use(DiagnosticsProvider)
+     *     .logs({ lines: 50 });
+     * 
+     * @example
+     * // Multiple providers
+     * await mset().ssh('host')
+     *     .use(DiagnosticsProvider, SystemProvider)
+     *     .logs({ lines: 50 })           // from DiagnosticsProvider
+     *     .service('k3s').restart();     // from SystemProvider
+     */
+    use<P1>(p1: ChainProviderFactory<P1>): this & P1;
+    use<P1, P2>(p1: ChainProviderFactory<P1>, p2: ChainProviderFactory<P2>): this & UseTwo<this, P1, P2>;
+    use<P1, P2, P3>(p1: ChainProviderFactory<P1>, p2: ChainProviderFactory<P2>, p3: ChainProviderFactory<P3>): this & UseThree<this, P1, P2, P3>;
+    use(...providers: ChainProviderFactory<any>[]): this {
+        // Runtime conflict detection
+        const conflicts = detectConflicts(providers);
+        if (conflicts.length > 0) {
+            throw new Error(
+                `Provider method conflicts detected:\n${conflicts.join('\n')}\n` +
+                `Use namespace option to resolve conflicts.`
+            );
+        }
+
+        // Use unknown as intermediate to satisfy TypeScript - the Proxy handles type safety
+        return createProviderProxy(this as unknown as ChainExecutor, providers) as unknown as this;
+    }
+
     /**
      * Make this object thenable - allows `await mset().ssh('x')`
      */
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index cbfcdc5..a54c370 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -59,3 +59,10 @@ export type {
     DockerChainBuilder,
 } from './chain-builder.js';
 
+// Provider composition for use()
+export type {
+    ChainProviderFactory,
+    ChainExecutor,
+    UseProviderOptions,
+} from './use-providers.js';
+export { createProviderProxy, detectConflicts } from './use-providers.js';
diff --git a/packages/client/client-fluent/src/use-providers.ts b/packages/client/client-fluent/src/use-providers.ts
new file mode 100644
index 0000000..0d37bc0
--- /dev/null
+++ b/packages/client/client-fluent/src/use-providers.ts
@@ -0,0 +1,232 @@
+/**
+ * @mset/client-fluent - Provider Composition Utilities
+ * 
+ * Enables type-safe provider composition on fluent chains:
+ * 
+ * @example
+ * // Methods merge onto chain
+ * await mset().ssh('host')
+ *     .use(DiagnosticsProvider, SystemProvider)
+ *     .logs({ lines: 50 })      // from DiagnosticsProvider
+ *     .service('k3s').restart() // from SystemProvider
+ * 
+ * @example
+ * // Conflict detection at compile time
+ * .use(ProviderA, ProviderB) // Error if both have same method
+ * 
+ * @example
+ * // Namespace escape hatch for conflicts
+ * .use({ provider: ProviderA, namespace: 'a' })
+ *     .a.conflictingMethod()
+ */
+
+import type { IContext } from '@mset/context';
+import type { Grant } from '@mset/grants';
+
+// =============================================================================
+// Provider Factory Types
+// =============================================================================
+
+/**
+ * A provider factory that can be attached to a chain context.
+ * This is what defineProvider().build() returns.
+ */
+export interface ChainProviderFactory<API> {
+    /** Provider name for debugging */
+    readonly name: string;
+
+    /** Get the API shape for type checking (methods available) */
+    getAPIShape(): API;
+
+    /** Attach provider to a context and return the API */
+    attach(ctx: IContext<Grant>): API;
+
+    /** Attach provider using a chain's execution capabilities */
+    attachToChain?(chain: ChainExecutor): API;
+}
+
+/**
+ * Minimal chain interface needed for provider execution.
+ * Uses PromiseLike to be compatible with thenables like ExecThenable.
+ */
+export interface ChainExecutor {
+    /** Execute a command through the chain's topology */
+    exec(command: string): PromiseLike<{ stdout: string; stderr: string; exitCode: number }>;
+
+    /** Get the chain's context */
+    getContext(): IContext<Grant>;
+
+    /** Get the current host */
+    getHost(): string;
+}
+
+// =============================================================================
+// Conflict Detection Types
+// =============================================================================
+
+/**
+ * Extract common keys between two types (for conflict detection)
+ */
+type CommonKeys<A, B> = Extract<keyof A, keyof B>;
+
+/**
+ * Detect if two provider APIs have conflicting method names
+ */
+type HasConflict<A, B> = CommonKeys<A, B> extends never ? false : true;
+
+/**
+ * Get the conflicting method names between two APIs
+ */
+type ConflictingMethods<A, B> = CommonKeys<A, B>;
+
+/**
+ * Type-level error for conflicts - produces a type that will cause errors
+ * when trying to access methods
+ */
+type ConflictError<Methods> = {
+    readonly __CONFLICT_ERROR__: `Method name conflict detected: ${Methods & string}. Use namespace option to resolve.`;
+};
+
+// =============================================================================
+// Provider Composition Result Types
+// =============================================================================
+
+/**
+ * Options for use() with namespace support
+ */
+export interface UseProviderOptions<NS extends string = never> {
+    /** Namespace prefix for this provider's methods */
+    namespace?: NS;
+}
+
+/**
+ * Namespaced provider result - methods under namespace key
+ */
+type NamespacedProvider<API, NS extends string> = {
+    readonly [K in NS]: API;
+};
+
+/**
+ * Merged result of using multiple providers without conflicts
+ */
+type MergedProviders<A, B> = HasConflict<A, B> extends true
+    ? ConflictError<ConflictingMethods<A, B>>
+    : A & B;
+
+// =============================================================================
+// use() Overloads
+// =============================================================================
+
+/**
+ * Single provider - always succeeds, merges onto chain
+ */
+export type UseSingle<Chain, P1> = Chain & P1;
+
+/**
+ * Two providers - fails at compile time if conflict
+ */
+export type UseTwo<Chain, P1, P2> = Chain & MergedProviders<P1, P2>;
+
+/**
+ * Three providers - fails at compile time if any conflict
+ */
+export type UseThree<Chain, P1, P2, P3> = Chain &
+    MergedProviders<MergedProviders<P1, P2>, P3>;
+
+/**
+ * Four providers - fails at compile time if any conflict
+ */
+export type UseFour<Chain, P1, P2, P3, P4> = Chain &
+    MergedProviders<MergedProviders<MergedProviders<P1, P2>, P3>, P4>;
+
+// =============================================================================
+// Proxy Implementation
+// =============================================================================
+
+/**
+ * Create a proxy that merges provider methods onto a chain.
+ * 
+ * @param chain - The fluent chain builder
+ * @param providers - Provider factories to merge
+ * @returns Proxy with chain + provider methods
+ */
+export function createProviderProxy<Chain extends ChainExecutor, APIs>(
+    chain: Chain,
+    providers: ChainProviderFactory<any>[]
+): Chain & APIs {
+    // Track attached providers (lazy initialization)
+    const attachedProviders = new Map<string, any>();
+
+    return new Proxy(chain as Chain & APIs, {
+        get(target, prop, receiver) {
+            // If it's a chain method or property, use it
+            if (prop in target) {
+                const value = (target as any)[prop];
+                if (typeof value === 'function') {
+                    return value.bind(target);
+                }
+                return value;
+            }
+
+            // Check if this is a symbol (like Symbol.toStringTag)
+            if (typeof prop === 'symbol') {
+                return undefined;
+            }
+
+            // Otherwise, find which provider has this method
+            for (const factory of providers) {
+                const api = factory.getAPIShape();
+                if (api && prop in api) {
+                    // Lazily attach provider if not already attached
+                    let attached = attachedProviders.get(factory.name);
+                    if (!attached) {
+                        attached = factory.attachToChain
+                            ? factory.attachToChain(chain)
+                            : factory.attach(chain.getContext());
+                        attachedProviders.set(factory.name, attached);
+                    }
+
+                    const method = attached[prop];
+                    if (typeof method === 'function') {
+                        return method.bind(attached);
+                    }
+                    return method;
+                }
+            }
+
+            return undefined;
+        }
+    });
+}
+
+// =============================================================================
+// Conflict Detection Utilities (Runtime)
+// =============================================================================
+
+/**
+ * Check for method conflicts between providers at runtime.
+ * Throws an error if conflicts are detected without namespacing.
+ */
+export function detectConflicts(providers: ChainProviderFactory<any>[]): string[] {
+    const methodMap = new Map<string, string[]>(); // method -> [provider names]
+
+    for (const factory of providers) {
+        const api = factory.getAPIShape();
+        if (!api) continue;
+
+        for (const key of Object.keys(api)) {
+            const existing = methodMap.get(key) || [];
+            existing.push(factory.name);
+            methodMap.set(key, existing);
+        }
+    }
+
+    const conflicts: string[] = [];
+    for (const [method, providerNames] of methodMap) {
+        if (providerNames.length > 1) {
+            conflicts.push(`Method '${method}' exists in: ${providerNames.join(', ')}`);
+        }
+    }
+
+    return conflicts;
+}
diff --git a/packages/contrib/contrib/docs/case-study-fluent-provider-composition.md b/packages/contrib/contrib/docs/case-study-fluent-provider-composition.md
new file mode 100644
index 0000000..167787c
--- /dev/null
+++ b/packages/contrib/contrib/docs/case-study-fluent-provider-composition.md
@@ -0,0 +1,256 @@
+# Case Study: Fluent API Provider Composition Enhancement
+
+> **Date**: 2026-01-03  
+> **Author**: Architecture Team  
+> **Status**: In Progress  
+> **Packages Affected**: `@mset/client-fluent`, future `provider-diagnostics`, `provider-system`
+
+---
+
+## Executive Summary
+
+This case study documents the enhancement of `FluentChainBuilder` from a god object (~2,000 lines) to a composable provider pattern. The goal is to enable scaling to dozens/hundreds of tools without bloating the core chain builder.
+
+---
+
+## Problem Statement
+
+### Original Architecture
+
+```typescript
+// Every new method adds to this class - grows forever
+class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, 
+    SshChainBuilder, LxcChainBuilder, DockerChainBuilder {
+    
+    // Connection methods (core)
+    ssh() { }
+    pct() { }
+    docker() { }
+    exec() { }
+    
+    // Provider-level methods (should be extracted)
+    logs() { }               // ← Diagnostics concern
+    diagnosticSnapshot() { } // ← Diagnostics concern
+    hasCommands() { }        // ← System concern
+    rebootAndWait() { }      // ← System concern
+    service() { }            // ← System concern
+    // ... hundreds more coming?
+}
+```
+
+### Metrics Before Refactor
+
+| Metric | Value | Assessment |
+|--------|-------|------------|
+| File Size | 1,974 lines | ❌ Too large |
+| Outline Items | 149 | ❌ Too many responsibilities |
+| Interfaces Implemented | 5 | ❌ Single class, all concerns |
+
+---
+
+## Design Decision: Composable `.use()` Pattern
+
+### Chosen Approach
+
+```typescript
+// Providers compose onto chain via use()
+await mset().ssh('host')
+    .use(DiagnosticsProvider, SystemProvider)
+    .logs({ lines: 50 })           // from DiagnosticsProvider
+    .service('k3s').restart();     // from SystemProvider
+```
+
+### Key Design Principles
+
+1. **Flat namespace by default** - Methods merge directly onto chain
+2. **Compile-time conflict detection** - TypeScript errors if methods collide
+3. **Namespace escape hatch** - For conflicts, use `{ namespace: 'ns' }`
+4. **Lazy provider attachment** - Providers instantiated on first method call
+
+---
+
+## Implementation Journey
+
+### Phase 1: Infrastructure (Completed)
+
+#### Created `use-providers.ts` (232 lines)
+
+**What Worked Well:**
+- TypeScript's `Extract<keyof A, keyof B>` cleanly detects overlapping keys
+- Proxy pattern enables lazy provider attachment
+- Type overloads (`UseSingle`, `UseTwo`, `UseThree`) provide clean DX
+
+**Challenges Encountered:**
+
+##### Challenge 1: `ExecThenable` vs `Promise` Type Mismatch
+
+```typescript
+// ChainExecutor interface originally had:
+exec(command: string): Promise<{ stdout, stderr, exitCode }>
+
+// But FluentChainBuilder.exec returns:
+ExecThenable  // A thenable, not a Promise
+```
+
+**Error**: `Type 'ExecThenable' is missing properties: catch, finally, [Symbol.toStringTag]`
+
+**Solution**: Changed to `PromiseLike` which is the minimal thenable contract:
+```typescript
+exec(command: string): PromiseLike<{ stdout: string; stderr: string; exitCode: number }>
+```
+
+**Lesson**: When designing interfaces for thenables, use `PromiseLike<T>` not `Promise<T>`.
+
+---
+
+##### Challenge 2: `IContext<G>` Generic Constraint
+
+```typescript
+// First attempt - missing type argument
+attach(ctx: IContext): API  // TS2314: requires 1 type argument
+
+// Second attempt - wrong constraint
+attach(ctx: IContext<unknown>): API  // TS2344: 'unknown' doesn't satisfy 'Grant'
+
+// Final working version
+import type { Grant } from '@mset/grants';
+attach(ctx: IContext<Grant>): API
+```
+
+**Lesson**: When working with generic types from other packages, always check their constraints. `IContext<G>` requires `G extends Grant`.
+
+---
+
+##### Challenge 3: Type Cast in `use()` Method
+
+```typescript
+// Original - type error
+return createProviderProxy(this, providers) as this;
+
+// Error: Type 'this' is not assignable to type 'ChainExecutor'
+
+// Solution - double cast through unknown
+return createProviderProxy(
+    this as unknown as ChainExecutor, 
+    providers
+) as unknown as this;
+```
+
+**Lesson**: When TypeScript can't verify structural compatibility between complex types, the `as unknown as T` pattern provides an escape hatch. The Proxy provides runtime type safety.
+
+---
+
+### Files Created/Modified
+
+| File | Action | Lines | Purpose |
+|------|--------|-------|---------|
+| `src/use-providers.ts` | NEW | 233 | Provider composition types + Proxy |
+| `src/chain-builder.ts` | MODIFIED | +70 | `use()`, `getContext()`, `getHost()` |
+| `src/index.ts` | MODIFIED | +8 | New exports |
+
+### New Types Exported
+
+```typescript
+// From use-providers.ts
+export interface ChainProviderFactory<API> {
```

</details>

---

### Commit: `755ec68`

**Message**: feat(middleware-errors): add 9 new error patterns for better debugging

```
Author: Shadow Runner
Date: Sat Jan 3 00:22:27 2026 -0700

feat(middleware-errors): add 9 new error patterns for better debugging

Expands error pattern recognition to cover more common failure scenarios:

Proxmox/LXC:
  - PCT_PERMISSION_DENIED: Container creation permission issues

Kubernetes/kubectl:
  - KUBECTL_NO_CONFIG: Missing or misconfigured KUBECONFIG
  - KUBECTL_CONNECTION_REFUSED: API server unreachable

Docker:
  - DOCKER_PERMISSION_DENIED: Socket permission issues
  - DOCKER_NOT_RUNNING: Daemon not started

Network:
  - NETWORK_UNREACHABLE: Routing problems
  - DNS_RESOLUTION_FAILED: Name resolution issues

General:
  - DISK_SPACE_LOW: Out of disk space

Each pattern includes actionable suggestions with specific commands.
Total patterns: 24 (was 15)

Example suggestion for KUBECTL_NO_CONFIG:
  - kubectl cannot find cluster configuration
  - K3s creates config at: /etc/rancher/k3s/k3s.yaml
  - Set KUBECONFIG: export KUBECONFIG=/etc/rancher/k3s/k3s.yaml


 packages/tooling/middleware-errors/src/enricher.ts | 101 ++++++++++++++++++++-
 1 file changed, 100 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/tooling/middleware-errors/src/enricher.ts b/packages/tooling/middleware-errors/src/enricher.ts
index e69980a..ac42687 100644
--- a/packages/tooling/middleware-errors/src/enricher.ts
+++ b/packages/tooling/middleware-errors/src/enricher.ts
@@ -24,17 +24,27 @@ export const ERROR_PATTERNS = {
     SSH_CONNECTION_TIMEOUT: 'SSH_CONNECTION_TIMEOUT',
     // Proxmox/LXC Patterns
     PCT_TEMPLATE_NOT_FOUND: 'PCT_TEMPLATE_NOT_FOUND',
+    PCT_PERMISSION_DENIED: 'PCT_PERMISSION_DENIED',
     LXC_START_FAILED: 'LXC_START_FAILED',
     // K3s/Kubernetes Patterns
     K3S_CGROUP_ERROR: 'K3S_CGROUP_ERROR',
     K3S_ACTIVATING: 'K3S_ACTIVATING',
+    KUBECTL_NO_CONFIG: 'KUBECTL_NO_CONFIG',
+    KUBECTL_CONNECTION_REFUSED: 'KUBECTL_CONNECTION_REFUSED',
+    // Docker Patterns
+    DOCKER_PERMISSION_DENIED: 'DOCKER_PERMISSION_DENIED',
+    DOCKER_NOT_RUNNING: 'DOCKER_NOT_RUNNING',
     // Topology/Grants Patterns
     TOPOLOGY_NO_PATH: 'TOPOLOGY_NO_PATH',
     SECRET_GRANT_MISSING: 'SECRET_GRANT_MISSING',
     SPAWN_NO_HANDLER: 'SPAWN_NO_HANDLER',
+    // Network Patterns
+    NETWORK_UNREACHABLE: 'NETWORK_UNREACHABLE',
+    DNS_RESOLUTION_FAILED: 'DNS_RESOLUTION_FAILED',
     // General Patterns
     COMMAND_NOT_FOUND: 'COMMAND_NOT_FOUND',
     FILE_NOT_FOUND: 'FILE_NOT_FOUND',
+    DISK_SPACE_LOW: 'DISK_SPACE_LOW',
 } as const;
 
 export type ErrorPatternName = typeof ERROR_PATTERNS[keyof typeof ERROR_PATTERNS];
@@ -248,10 +258,99 @@ const builtInPatterns: ErrorPattern[] = [
                 `File or directory not found: ${path}`,
                 `Check if path exists: ls -la ${path}`,
                 'Verify working directory is correct',
-                'For remote files, use writeFile() to create first (planned feature)',
+                'For remote files, use writeFile() to create first',
             ];
         },
     },
+    // === PCT/Proxmox Patterns ===
+    {
+        name: 'PCT_PERMISSION_DENIED',
+        match: /pct.*permission denied|unable to create CT|only root can/i,
+        suggest: () => [
+            'Permission denied for PCT operation',
+            'Ensure running as root on Proxmox host',
+            'Check if user is member of the pve group',
+            'Verify storage permissions allow CT creation',
+        ],
+    },
+    // === Kubectl Patterns ===
+    {
+        name: 'KUBECTL_NO_CONFIG',
+        match: /KUBECONFIG.*not found|The connection to the server localhost:8080 was refused|no configuration has been provided/i,
+        suggest: () => [
+            'kubectl cannot find cluster configuration',
+            'K3s creates config at: /etc/rancher/k3s/k3s.yaml',
+            'Set KUBECONFIG: export KUBECONFIG=/etc/rancher/k3s/k3s.yaml',
+            'Or use: kubectl --kubeconfig=/etc/rancher/k3s/k3s.yaml',
+            'For K3s agent nodes, kubectl is typically run from the server node',
+        ],
+    },
+    {
+        name: 'KUBECTL_CONNECTION_REFUSED',
+        match: /connection to the server .* was refused|Unable to connect to the server/i,
+        suggest: () => [
+            'kubectl cannot connect to Kubernetes API',
+            'Check if K3s/K8s is running: systemctl status k3s',
+            'Verify KUBECONFIG points to correct server',
+            'From agent nodes, ensure server is reachable on port 6443',
+        ],
+    },
+    // === Docker Patterns ===
+    {
+        name: 'DOCKER_PERMISSION_DENIED',
+        match: /docker.*permission denied|cannot connect to the Docker daemon|dial unix.*docker\.sock.*permission/i,
+        suggest: () => [
+            'Docker permission denied',
+            'Add user to docker group: sudo usermod -aG docker $USER',
+            'For LXC containers, ensure socket mount: lxc.mount.entry = /var/run/docker.sock',
+            'Or run as root: sudo docker ...',
+        ],
+    },
+    {
+        name: 'DOCKER_NOT_RUNNING',
+        match: /docker daemon is not running|Cannot connect to the Docker daemon|Is the docker daemon running/i,
+        suggest: () => [
+            'Docker daemon is not running',
+            'Start docker: systemctl start docker',
+            'Enable on boot: systemctl enable docker',
+            'Check logs: journalctl -u docker -n 50',
+        ],
+    },
+    // === Network Patterns ===
+    {
+        name: 'NETWORK_UNREACHABLE',
+        match: /Network is unreachable|No route to host|ENETUNREACH/i,
+        suggest: (_, ctx) => [
+            `Network unreachable to ${ctx.target || 'host'}`,
+            'Check IP configuration: ip addr',
+            'Check routing table: ip route',
+            'Verify gateway is correct: ip route | grep default',
+            'In LXC, verify network mode: cat /etc/pve/lxc/<VMID>.conf | grep net',
+        ],
+    },
+    {
+        name: 'DNS_RESOLUTION_FAILED',
+        match: /Could not resolve host|Name or service not known|Temporary failure in name resolution/i,
+        suggest: () => [
+            'DNS resolution failed',
+            'Check /etc/resolv.conf has valid nameservers',
+            'Test DNS: dig example.com or nslookup example.com',
+            'Common fixes: echo "nameserver 8.8.8.8" >> /etc/resolv.conf',
+            'For LXC, verify nameserver setting in container config',
+        ],
+    },
+    // === Disk Space Patterns ===
+    {
+        name: 'DISK_SPACE_LOW',
+        match: /No space left on device|Disk quota exceeded|ENOSPC/i,
+        suggest: () => [
+            'Disk space exhausted',
+            'Check usage: df -h',
+            'Find large files: du -sh /* 2>/dev/null | sort -rh | head -10',
+            'Clean package cache: apt clean or apk cache clean',
+            'Remove old logs: journalctl --vacuum-time=3d',
+        ],
+    },
 ];
 
 /**
```

</details>

---

### Commit: `307929d`

**Message**: feat(middleware-errors): add 8 new error patterns for common failures

```
Author: Shadow Runner
Date: Fri Jan 2 19:05:23 2026 -0700

feat(middleware-errors): add 8 new error patterns for common failures

Added new error patterns based on K3s homelab journey learnings:

SSH Connection Patterns:
- SSH_HOST_KEY_FAILED: Host key verification failure with ssh-keygen -R suggestion
- SSH_CONNECTION_REFUSED: Connection refused with sshd/firewall checks
- SSH_CONNECTION_TIMEOUT: Timeout with network connectivity suggestions

Proxmox/LXC Patterns:
- PCT_TEMPLATE_NOT_FOUND: Template not found (exit 255) with pveam suggestions
- LXC_START_FAILED: Container start failure with pct config/dmesg guidance

K3s/Kubernetes Patterns:
- K3S_CGROUP_ERROR: Comprehensive cgroup v2 guidance with full LXC config,
  mount --make-rshared, and KubeletInUserNamespace flag
- K3S_ACTIVATING: Service stuck activating with mount fix

General Patterns:
- COMMAND_NOT_FOUND: Command not found with apt/apk/yum suggestions
- FILE_NOT_FOUND: File/directory not found with path extraction

Added 9 new test cases covering all patterns. All 20 tests pass.

This is a zero-risk improvement that provides better agent guidance without API changes.


 packages/tooling/middleware-errors/src/enricher.ts | 124 ++++++++++++++++++
 .../middleware-errors/tests/middleware.test.ts     | 140 +++++++++++++++++++++
 2 files changed, 264 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/tooling/middleware-errors/src/enricher.ts b/packages/tooling/middleware-errors/src/enricher.ts
index ca1af37..30ac230 100644
--- a/packages/tooling/middleware-errors/src/enricher.ts
+++ b/packages/tooling/middleware-errors/src/enricher.ts
@@ -94,6 +94,130 @@ const builtInPatterns: ErrorPattern[] = [
             'Verify the topology graph includes the requested node',
         ],
     },
+    // === SSH Connection Patterns ===
+    {
+        name: 'SSH_HOST_KEY_FAILED',
+        match: /Host key verification failed|REMOTE HOST IDENTIFICATION HAS CHANGED/i,
+        suggest: (error, ctx) => [
+            'The remote host key has changed or is not trusted',
+            `Remove old key: ssh-keygen -R ${ctx.target || '<host>'}`,
+            'Or connect once manually to accept the new key',
+            'For automation, use: -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null',
+        ],
+    },
+    {
+        name: 'SSH_CONNECTION_REFUSED',
+        match: /Connection refused|connect to host .* port .*: Connection refused/i,
+        suggest: (error, ctx) => [
+            `SSH connection refused to ${ctx.target || 'host'}`,
+            'Check if SSH service is running: systemctl status sshd',
+            'Verify firewall allows port 22: iptables -L -n | grep 22',
+            'Confirm host is reachable: ping <host>',
+        ],
+    },
+    {
+        name: 'SSH_CONNECTION_TIMEOUT',
+        match: /Connection timed out|Operation timed out|ssh_exchange_identification/i,
+        suggest: (error, ctx) => [
+            `SSH connection timed out to ${ctx.target || 'host'}`,
+            'Check network connectivity: ping <host>',
+            'Verify no firewall blocking the connection',
+            'Check if SSH is listening: nc -zv <host> 22',
+            'May indicate network instability or high host load',
+        ],
+    },
+    // === Proxmox/LXC Patterns ===
+    {
+        name: 'PCT_TEMPLATE_NOT_FOUND',
+        match: /exit code 255|storage .* does not exist|unable to open file|no such file or directory.*vztmpl/i,
+        suggest: (error) => {
+            const templateMatch = error.message.match(/vztmpl\/([^\s'"]+)/);
+            const template = templateMatch?.[1] || 'template';
+            return [
+                `Template '${template}' not found in storage`,
+                'List available templates: pveam list local',
+                'Download template: pveam download local <template-name>',
+                'Common templates: ubuntu-22.04-standard_22.04-1_amd64.tar.zst, alpine-3.21-default_20241217_amd64.tar.xz',
+                'Use templates.ensure() to auto-download if missing',
+            ];
+        },
+    },
+    {
+        name: 'LXC_START_FAILED',
+        match: /container .* start failed|CT \d+ start failed|lxc-start:/i,
+        suggest: () => [
+            'LXC container failed to start',
+            'Check container config: pct config <vmid>',
+            'Review host dmesg: dmesg | tail -50',
+            'Check Proxmox journal: journalctl -e | grep lxc',
+            'Common issues: invalid mount entries, missing features, kernel compatibility',
+        ],
+    },
+    // === K3s/Kubernetes Patterns ===
+    {
+        name: 'K3S_CGROUP_ERROR',
+        match: /cgroup.*no such file|cpu\.weight.*no such file|cgroup\.subtree_control|failed to find.*cgroup/i,
+        suggest: () => [
+            '🔴 K3s cgroup error detected - common in LXC containers',
+            '',
+            '📋 Required LXC config:',
+            '  lxc.apparmor.profile: unconfined',
+            '  lxc.cgroup.devices.allow: a',
+            '  lxc.cap.drop:',
+            '  lxc.mount.auto: "proc:rw sys:rw"',
+            '',
+            '📋 Required container commands:',
+            '  ln -s /dev/console /dev/kmsg',
+            '  mount --make-rshared /',
+            '',
+            '📋 K3s install flags:',
+            '  --kubelet-arg="feature-gates=KubeletInUserNamespace=true"',
+            '',
+            '📚 Reference: triangletodd gist + rwgb/terraform-lxc-k3-cluster',
+        ],
+    },
+    {
+        name: 'K3S_ACTIVATING',
+        match: /k3s.*activating|k3s-agent.*activating/i,
+        suggest: () => [
+            'K3s service stuck in "activating" state',
+            'Most common fix: mount --make-rshared /',
+            'This must be run AFTER container start, BEFORE k3s starts',
+            'For persistence, add to /etc/rc.local or a systemd unit',
+            'Then restart: systemctl restart k3s (or k3s-agent)',
+        ],
+    },
+    // === General Patterns ===
+    {
+        name: 'COMMAND_NOT_FOUND',
+        match: /command not found|bash:.*not found|sh:.*not found/i,
+        suggest: (error) => {
+            const cmdMatch = error.message.match(/(?:bash|sh):\s*(\w+):\s*(?:command )?not found/i);
+            const cmd = cmdMatch?.[1] || 'command';
+            return [
+                `Command '${cmd}' not found on remote host`,
+                `Install package containing '${cmd}':`,
+                `  apt: apt-get install -y ${cmd}`,
+                `  apk: apk add --no-cache ${cmd}`,
+                `  yum: yum install -y ${cmd}`,
+                'Use ensureCommands() to auto-detect and install (planned feature)',
+            ];
+        },
+    },
+    {
+        name: 'FILE_NOT_FOUND',
+        match: /No such file or directory|ENOENT/i,
+        suggest: (error) => {
+            const pathMatch = error.message.match(/['"]([^'"]+)['"]/);
+            const path = pathMatch?.[1] || '<path>';
+            return [
+                `File or directory not found: ${path}`,
+                `Check if path exists: ls -la ${path}`,
+                'Verify working directory is correct',
+                'For remote files, use writeFile() to create first (planned feature)',
+            ];
+        },
+    },
 ];
 
 /**
diff --git a/packages/tooling/middleware-errors/tests/middleware.test.ts b/packages/tooling/middleware-errors/tests/middleware.test.ts
index f74d41f..741b88c 100644
--- a/packages/tooling/middleware-errors/tests/middleware.test.ts
+++ b/packages/tooling/middleware-errors/tests/middleware.test.ts
@@ -185,4 +185,144 @@ describe('withErrorEnrichment', () => {
             }
         });
     });
+
+    // === New pattern tests from case study gap analysis ===
+
+    describe('SSH connection patterns', () => {
+        it('should provide suggestions for host key verification failure', async () => {
+            const inner = createFailingExecutor('Host key verification failed.');
+            const executor = withErrorEnrichment(inner, {});
+
+            try {
+                await executor.execute('cmd');
+                expect.fail('Should have thrown');
+            } catch (error) {
+                const diag = error as AgentDiagnosticError;
+                const suggestions = diag.diagnostics.suggestions.join(' ');
+                expect(suggestions).toContain('ssh-keygen -R');
+            }
+        });
+
+        it('should provide suggestions for connection refused', async () => {
+            const inner = createFailingExecutor('ssh: connect to host 192.168.1.1 port 22: Connection refused');
+            const executor = withErrorEnrichment(inner, {});
+
+            try {
+                await executor.execute('cmd');
+                expect.fail('Should have thrown');
+            } catch (error) {
+                const diag = error as AgentDiagnosticError;
+                const suggestions = diag.diagnostics.suggestions.join(' ');
+                expect(suggestions).toContain('sshd');
+            }
+        });
+
+        it('should provide suggestions for connection timeout', async () => {
+            const inner = createFailingExecutor('ssh: Connection timed out');
+            const executor = withErrorEnrichment(inner, {});
+
+            try {
+                await executor.execute('cmd');
+                expect.fail('Should have thrown');
+            } catch (error) {
+                const diag = error as AgentDiagnosticError;
+                const suggestions = diag.diagnostics.suggestions.join(' ');
+                expect(suggestions).toContain('network');
+            }
+        });
+    });
+
+    describe('Proxmox/LXC patterns', () => {
+        it('should provide suggestions for template not found (exit 255)', async () => {
+            const inner = createFailingExecutor('pct create failed with exit code 255: local:vztmpl/alpine-3.22.tar.xz');
+            const executor = withErrorEnrichment(inner, {});
+
+            try {
+                await executor.execute('cmd');
+                expect.fail('Should have thrown');
+            } catch (error) {
+                const diag = error as AgentDiagnosticError;
+                const suggestions = diag.diagnostics.suggestions.join(' ');
+                expect(suggestions).toContain('pveam list');
+            }
+        });
+
+        it('should provide suggestions for LXC start failure', async () => {
+            const inner = createFailingExecutor('CT 200 start failed');
+            const executor = withErrorEnrichment(inner, {});
+
+            try {
+                await executor.execute('cmd');
+                expect.fail('Should have thrown');
+            } catch (error) {
+                const diag = error as AgentDiagnosticError;
+                const suggestions = diag.diagnostics.suggestions.join(' ');
+                expect(suggestions).toContain('pct config');
+            }
+        });
+    });
+
+    describe('K3s/Kubernetes patterns', () => {
+        it('should provide comprehensive K3s cgroup error guidance', async () => {
+            const inner = createFailingExecutor('failed to find cpu cgroup (v2)');
+            const executor = withErrorEnrichment(inner, {});
+
+            try {
+                await executor.execute('cmd');
+                expect.fail('Should have thrown');
+            } catch (error) {
+                const diag = error as AgentDiagnosticError;
+                const suggestions = diag.diagnostics.suggestions.join(' ');
+                expect(suggestions).toContain('lxc.apparmor.profile');
+                expect(suggestions).toContain('mount --make-rshared');
+                expect(suggestions).toContain('KubeletInUserNamespace');
+            }
+        });
+
+        it('should provide suggestions for K3s activating state', async () => {
+            const inner = createFailingExecutor('k3s.service is activating');
+            const executor = withErrorEnrichment(inner, {});
+
+            try {
+                await executor.execute('cmd');
+                expect.fail('Should have thrown');
+            } catch (error) {
+                const diag = error as AgentDiagnosticError;
+                const suggestions = diag.diagnostics.suggestions.join(' ');
+                expect(suggestions).toContain('mount --make-rshared');
+            }
+        });
+    });
+
+    describe('General patterns', () => {
+        it('should provide suggestions for command not found', async () => {
+            const inner = createFailingExecutor('bash: jq: command not found');
+            const executor = withErrorEnrichment(inner, {});
+
+            try {
+                await executor.execute('cmd');
+                expect.fail('Should have thrown');
+            } catch (error) {
+                const diag = error as AgentDiagnosticError;
+                const suggestions = diag.diagnostics.suggestions.join(' ');
+                expect(suggestions).toContain('apt');
+                expect(suggestions).toContain('apk');
+            }
+        });
+
+        it('should provide suggestions for file not found', async () => {
+            const inner = createFailingExecutor("ENOENT: no such file or directory '/tmp/missing.yaml'");
+            const executor = withErrorEnrichment(inner, {});
+
+            try {
+                await executor.execute('cmd');
+                expect.fail('Should have thrown');
+            } catch (error) {
+                const diag = error as AgentDiagnosticError;
+                const suggestions = diag.diagnostics.suggestions.join(' ');
+                expect(suggestions).toContain('/tmp/missing.yaml');
+            }
+        });
+    });
 });
+
```

</details>

---

### Commit: `296d262`

**Message**: feat(k3s): complete pipeline with host reboot and cgroup diagnostics

```
Author: Shadow Runner
Date: Thu Jan 1 16:15:17 2026 -0700

feat(k3s): complete pipeline with host reboot and cgroup diagnostics

Scripts added:
- k3s-complete-pipeline.ts: Full pave→reboot→deploy automation
- k3s-cgroup-mixed.ts: Try cgroup:mixed:force mount option
- k3s-diagnose-cgroup.ts: Post-reboot cgroup diagnostics
- k3s-fix-symlinks.ts: Attempt to create cgroup symlinks
- k3s-try-v128.ts: Try older K3s version

Findings:
- Host reboot with systemd.unified_cgroup_hierarchy=0 WORKS
- Host now shows tmpfs cgroup (v1 hybrid mode)
- BUT: Proxmox LXC still mounts cgroup v2 namespace into container
- K3s fails: 'failed to find cpu cgroup (v2)'

Container shows cgroup.controllers, cpu.stat (v2 style)
instead of cpu/, memory/, blkio/ directories (v1 style)

Next steps:
- Configure Proxmox to use cgroup v1 namespace for containers
- Or use VM instead of LXC


 examples/k3s-cgroup-mixed.ts      | 171 ++++++++++++++++++++
 examples/k3s-complete-pipeline.ts | 325 ++++++++++++++++++++++++++++++++++++++
 examples/k3s-diagnose-cgroup.ts   |  80 ++++++++++
 examples/k3s-fix-symlinks.ts      |  79 +++++++++
 examples/k3s-try-v128.ts          |  85 ++++++++++
 5 files changed, 740 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-cgroup-mixed.ts b/examples/k3s-cgroup-mixed.ts
new file mode 100644
index 0000000..54c74cf
--- /dev/null
+++ b/examples/k3s-cgroup-mixed.ts
@@ -0,0 +1,171 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Final Deploy: After cgroup v1 host, use proper LXC cgroup mount
+ * 
+ * The host now has cgroup v1/hybrid, but LXC was still mounting cgroup v2.
+ * We need to use: lxc.mount.auto: cgroup:mixed:force
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import { TEMPLATE_INFO } from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const K3S_CONFIG = {
+    vmid: 200,
+    hostname: 'k3s-server-1',
+    cores: 2,
+    memory: 2048,
+    disk: 8,
+    storage: 'local-lvm',
+};
+
+// Updated LXC config with cgroup:mixed:force for v1 cgroups
+const K3S_LXC_CONFIG = [
+    'lxc.apparmor.profile: unconfined',
+    'lxc.cap.drop:',
+    // Use mixed cgroup mode to get v1 controllers
+    'lxc.mount.auto: proc:rw sys:rw cgroup:mixed:force',
+];
+
+const K3S_FLAGS = [
+    '--disable=traefik',
+    '--write-kubeconfig-mode=644',
+].join(' ');
+
+async function runOnProxmox(jumpBox: string, targetHost: string, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    return mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(command);
+}
+
+async function runInContainer(jumpBox: string, targetHost: string, vmid: number, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    const escaped = command.replace(/"/g, '\\"');
+    return runOnProxmox(jumpBox, targetHost, `pct exec ${vmid} -- sh -c "${escaped}"`);
+}
+
+async function main() {
+    console.log('╔═══════════════════════════════════════════════════════════════╗');
+    console.log('║   K3s Final Deploy: cgroup v1 LXC Mount Configuration         ║');
+    console.log('╚═══════════════════════════════════════════════════════════════╝\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jumpBox || !targetHost) {
+        console.error('❌ Missing secrets');
+        process.exit(1);
+    }
+
+    // Verify host is cgroup v1
+    console.log('🔍 Verifying host cgroup version...');
+    const hostCgroup = await runOnProxmox(jumpBox, targetHost, 'stat -fc %T /sys/fs/cgroup');
+    console.log(`   Host cgroup: ${hostCgroup.stdout?.trim()}`);
+
+    if (hostCgroup.stdout?.includes('cgroup2fs')) {
+        console.log('\n❌ Host is still cgroup v2. Run k3s-complete-pipeline.ts first.');
+        process.exit(1);
+    }
+    console.log('   ✅ Host is cgroup v1 (hybrid mode)');
+
+    // Destroy existing
+    console.log('\n🗑️  Destroying existing container...');
+    const exists = await runOnProxmox(jumpBox, targetHost, `pct status ${K3S_CONFIG.vmid} 2>&1 || echo "NOT_EXISTS"`);
+    if (!exists.stdout?.includes('NOT_EXISTS')) {
+        await runOnProxmox(jumpBox, targetHost, `pct stop ${K3S_CONFIG.vmid} --force 2>/dev/null || true`);
+        await new Promise(r => setTimeout(r, 3000));
+        await runOnProxmox(jumpBox, targetHost, `pct destroy ${K3S_CONFIG.vmid} --force`);
+    }
+    console.log('   ✅ Done');
+
+    // Create container
+    console.log('\n🏗️  Creating container...');
+    const templatePath = `${TEMPLATE_INFO.alpine.storage}:vztmpl/${TEMPLATE_INFO.alpine.filename}`;
+    const createCmd = [
+        `pct create ${K3S_CONFIG.vmid} ${templatePath}`,
+        `--hostname ${K3S_CONFIG.hostname}`,
+        `--cores ${K3S_CONFIG.cores}`,
+        `--memory ${K3S_CONFIG.memory}`,
+        `--rootfs ${K3S_CONFIG.storage}:${K3S_CONFIG.disk}`,
+        '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+        '--unprivileged 0',
+        '--features nesting=1,fuse=1,mknod=1',
+        '--onboot 1',
+    ].join(' ');
+
+    await runOnProxmox(jumpBox, targetHost, createCmd);
+    console.log('   ✅ Created');
+
+    // Apply LXC config with cgroup:mixed
+    console.log('\n🔧 Applying LXC config with cgroup:mixed:force...');
+    const configPath = `/etc/pve/lxc/${K3S_CONFIG.vmid}.conf`;
+    for (const line of K3S_LXC_CONFIG) {
+        console.log(`   Adding: ${line}`);
+        await runOnProxmox(jumpBox, targetHost, `echo '${line}' >> ${configPath}`);
+    }
+
+    // Show config
+    console.log('\n📄 Final config:');
+    const config = await runOnProxmox(jumpBox, targetHost, `cat ${configPath}`);
+    console.log(config.stdout);
+
+    // Start container
+    console.log('🚀 Starting container...');
+    await runOnProxmox(jumpBox, targetHost, `pct start ${K3S_CONFIG.vmid}`);
+    console.log('   ⏳ Waiting 10s...');
+    await new Promise(r => setTimeout(r, 10000));
+
+    const ipResult = await runOnProxmox(jumpBox, targetHost,
+        `pct exec ${K3S_CONFIG.vmid} -- ip -4 addr show eth0 | grep -oP '(?<=inet\\s)\\d+(\\.\\d+){3}'`);
+    console.log(`   🌐 IP: ${ipResult.stdout?.trim()}`);
+
+    // Check container cgroup structure
+    console.log('\n🔍 Checking container cgroup structure...');
+    const ctCgroup = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ls -la /sys/fs/cgroup/ | head -20');
+    console.log(ctCgroup.stdout);
+
+    const ctCpuCgroup = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ls -la /sys/fs/cgroup/cpu 2>/dev/null || echo "NO cpu cgroup"');
+    console.log(`   cpu cgroup: ${ctCpuCgroup.stdout?.includes('NO') ? '❌ NOT FOUND' : '✅ FOUND'}`);
+
+    // Install prerequisites
+    console.log('\n📦 Installing prerequisites...');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'apk update && apk add --no-cache curl bash openrc');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ln -sf /dev/console /dev/kmsg');
+    console.log('   ✅ Done');
+
+    // Install K3s
+    console.log('\n🚀 Installing K3s...');
+    const installCmd = `curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC='server ${K3S_FLAGS}' sh -`;
+    const installResult = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, installCmd);
+    console.log(`   Exit code: ${installResult.exitCode}`);
+
+    // Wait and verify
+    console.log('\n⏳ Waiting 60s for K3s to start...');
+    await new Promise(r => setTimeout(r, 60000));
+
+    const nodes = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s kubectl get nodes 2>&1');
+    console.log(nodes.stdout?.trim());
+
+    if (nodes.stdout?.includes('Ready')) {
+        console.log('\n🎉🎉🎉 K3S IS RUNNING! 🎉🎉🎉');
+
+        const pods = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s kubectl get pods -A');
+        console.log('\n📊 Pods:');
+        console.log(pods.stdout?.trim());
+    } else {
+        console.log('\n📜 K3s logs:');
+        const logs = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'tail -30 /var/log/k3s.log 2>&1');
+        console.log(logs.stdout?.trim());
+    }
+
+    console.log('\n═══ Complete ═══');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-complete-pipeline.ts b/examples/k3s-complete-pipeline.ts
new file mode 100644
index 0000000..3cdd59a
--- /dev/null
+++ b/examples/k3s-complete-pipeline.ts
@@ -0,0 +1,325 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Complete Pipeline: Pave → Reboot → Deploy
+ * 
+ * End-to-end agent-complete deployment that:
+ * 1. Checks cgroup version on Proxmox host
+ * 2. Applies cgroup v1 kernel parameter if needed
+ * 3. Reboots the host and waits for it to come back
+ * 4. Deploys K3s using nuke-and-pave approach
+ * 
+ * Usage:
+ *   DEPLOY=true pnpm tsx examples/k3s-complete-pipeline.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import { TEMPLATE_INFO } from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const DEPLOY = process.env.DEPLOY === 'true';
+const CGROUP_V1_PARAM = 'systemd.unified_cgroup_hierarchy=0';
+
+const K3S_CONFIG = {
+    vmid: 200,
+    hostname: 'k3s-server-1',
+    cores: 2,
+    memory: 2048,
+    disk: 8,
+    storage: 'local-lvm',
+};
+
+const K3S_LXC_CONFIG = [
+    'lxc.apparmor.profile: unconfined',
+    'lxc.cap.drop:',
+    'lxc.mount.auto: proc:rw sys:rw cgroup:rw:force',
+    'lxc.cgroup2.devices.allow: a',
+];
+
+const K3S_FLAGS = [
+    '--disable=traefik',
+    '--write-kubeconfig-mode=644',
+].join(' ');
+
+async function runOnProxmox(jumpBox: string, targetHost: string, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    return mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(command);
+}
+
+async function runInContainer(jumpBox: string, targetHost: string, vmid: number, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    const escaped = command.replace(/"/g, '\\"');
+    return runOnProxmox(jumpBox, targetHost, `pct exec ${vmid} -- sh -c "${escaped}"`);
+}
+
+async function waitForHost(jumpBox: string, targetHost: string, maxWaitSeconds: number = 300): Promise<boolean> {
+    const startTime = Date.now();
+    const checkInterval = 10000; // 10 seconds
+
+    console.log(`   Waiting up to ${maxWaitSeconds}s for host to come back online...`);
+
+    while ((Date.now() - startTime) < maxWaitSeconds * 1000) {
+        try {
+            const result = await mset({ projectRoot })
+                .vault()
+                .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY', connectTimeout: 10 })
+                .exec('echo "ONLINE"');
+
+            if (result.stdout?.includes('ONLINE')) {
+                const elapsed = Math.round((Date.now() - startTime) / 1000);
+                console.log(`   ✅ Host online after ${elapsed}s`);
+                return true;
+            }
+        } catch (e) {
+            // Host not ready yet, continue waiting
+            const elapsed = Math.round((Date.now() - startTime) / 1000);
+            process.stdout.write(`\r   ⏳ Waiting... ${elapsed}s elapsed    `);
+        }
+        await new Promise(r => setTimeout(r, checkInterval));
+    }
+
+    console.log('\n   ❌ Host did not come back online within timeout');
+    return false;
+}
+
+async function rebootHost(jumpBox: string, targetHost: string): Promise<void> {
+    console.log('   Initiating reboot...');
+    try {
+        // Use nohup to ensure reboot happens even if SSH connection drops
+        await mset({ projectRoot })
+            .vault()
+            .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('nohup sh -c "sleep 2 && reboot" &>/dev/null &');
+    } catch (e) {
+        // Expected - connection will drop during reboot
+    }
+
+    // Wait a bit for reboot to initiate
+    console.log('   Waiting 30s for reboot to begin...');
+    await new Promise(r => setTimeout(r, 30000));
+}
+
+async function main() {
+    console.log('╔═══════════════════════════════════════════════════════════════╗');
+    console.log('║      K3s Complete Pipeline: Pave → Reboot → Deploy            ║');
+    console.log('╚═══════════════════════════════════════════════════════════════╝\n');
+    console.log(`Mode: ${DEPLOY ? '🔴 DEPLOY' : '🟡 DRY RUN'}`);
+    console.log('---\n');
+
+    if (!DEPLOY) {
+        console.log('Run with DEPLOY=true to execute the full pipeline.\n');
+        console.log('This will:');
+        console.log('  1. Modify GRUB on proxmox-2 to enable cgroup v1');
+        console.log('  2. REBOOT proxmox-2');
+        console.log('  3. Wait for it to come back online');
+        console.log('  4. Deploy K3s in an LXC container');
+        return;
+    }
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jumpBox || !targetHost) {
+        console.error('❌ Missing Proxmox host secrets');
+        process.exit(1);
+    }
+
+    console.log(`Jump box: ${jumpBox}`);
+    console.log(`Target:   ${targetHost}`);
+    console.log('---\n');
+
+    // =========================================================================
+    // PHASE 1: CHECK AND PAVE HOST
+    // =========================================================================
+    console.log('═══════════════════════════════════════════════════════════════');
+    console.log('PHASE 1: HOST PAVING');
+    console.log('═══════════════════════════════════════════════════════════════\n');
+
+    // Check cgroup version
+    console.log('🔍 Checking cgroup version...');
+    const cgroupType = await runOnProxmox(jumpBox, targetHost, 'stat -fc %T /sys/fs/cgroup');
+    const isCgroupV2 = cgroupType.stdout?.trim() === 'cgroup2fs';
+    console.log(`   Type: ${cgroupType.stdout?.trim()}`);
+    console.log(`   Is cgroup v2: ${isCgroupV2 ? '❌ YES' : '✅ NO'}`);
+
+    let needsReboot = false;
+
+    if (isCgroupV2) {
+        // Check if param already in GRUB
+        const grubCheck = await runOnProxmox(jumpBox, targetHost,
+            `grep -q "${CGROUP_V1_PARAM}" /etc/default/grub && echo "SET" || echo "NOT_SET"`);
+
+        if (grubCheck.stdout?.includes('NOT_SET')) {
+            console.log('\n🔧 Applying cgroup v1 kernel parameter...');
+
+            // Backup
+            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
+            await runOnProxmox(jumpBox, targetHost, `cp /etc/default/grub /etc/default/grub.backup.${timestamp}`);
+            console.log(`   Backed up GRUB config`);
+
+            // Add param
+            const sedCmd = `sed -i 's/^GRUB_CMDLINE_LINUX_DEFAULT="\\(.*\\)"/GRUB_CMDLINE_LINUX_DEFAULT="\\1 ${CGROUP_V1_PARAM}"/' /etc/default/grub`;
+            await runOnProxmox(jumpBox, targetHost, sedCmd);
+
+            // Update GRUB
+            await runOnProxmox(jumpBox, targetHost, 'update-grub 2>&1');
+            console.log('   ✅ GRUB updated');
+
+            needsReboot = true;
+        } else {
+            console.log('\n   Param already in GRUB - checking if reboot needed...');
+            const cmdline = await runOnProxmox(jumpBox, targetHost, 'cat /proc/cmdline');
+            if (!cmdline.stdout?.includes(CGROUP_V1_PARAM)) {
+                needsReboot = true;
+                console.log('   ⚠️  Reboot pending (param not active in kernel)');
+            } else {
+                console.log('   ⚠️  Param in kernel but still showing cgroup v2 - unusual');
+            }
+        }
+    }
+
+    // =========================================================================
+    // PHASE 2: REBOOT IF NEEDED
+    // =========================================================================
+    if (needsReboot) {
+        console.log('\n═══════════════════════════════════════════════════════════════');
+        console.log('PHASE 2: HOST REBOOT');
+        console.log('═══════════════════════════════════════════════════════════════\n');
+
+        console.log('🔄 Rebooting host to apply cgroup v1...');
+        await rebootHost(jumpBox, targetHost);
+
+        const online = await waitForHost(jumpBox, targetHost, 300);
+        if (!online) {
+            console.log('\n❌ Host did not come back online. Please check manually.');
+            process.exit(1);
+        }
+
+        // Verify cgroup is now v1
+        console.log('\n🔍 Verifying cgroup version after reboot...');
+        const newCgroupType = await runOnProxmox(jumpBox, targetHost, 'stat -fc %T /sys/fs/cgroup');
+        console.log(`   Type: ${newCgroupType.stdout?.trim()}`);
+
+        if (newCgroupType.stdout?.trim() === 'cgroup2fs') {
+            console.log('   ❌ Still cgroup v2 - fix did not apply');
+            process.exit(1);
+        }
+        console.log('   ✅ Now using cgroup v1!');
+    } else if (!isCgroupV2) {
+        console.log('\n✅ Host already has cgroup v1 - skipping reboot');
+    }
+
+    // =========================================================================
+    // PHASE 3: DEPLOY K3S
+    // =========================================================================
+    console.log('\n═══════════════════════════════════════════════════════════════');
+    console.log('PHASE 3: K3S DEPLOYMENT');
+    console.log('═══════════════════════════════════════════════════════════════\n');
+
+    // Destroy existing container
+    console.log('🗑️  Cleaning up existing container...');
+    const exists = await runOnProxmox(jumpBox, targetHost, `pct status ${K3S_CONFIG.vmid} 2>&1 || echo "NOT_EXISTS"`);
+    if (!exists.stdout?.includes('NOT_EXISTS')) {
+        await runOnProxmox(jumpBox, targetHost, `pct stop ${K3S_CONFIG.vmid} --force 2>/dev/null || true`);
+        await new Promise(r => setTimeout(r, 3000));
+        await runOnProxmox(jumpBox, targetHost, `pct destroy ${K3S_CONFIG.vmid} --force`);
+        console.log('   ✅ Destroyed');
+    } else {
+        console.log('   ✅ No existing container');
+    }
+
+    // Create container
+    console.log('\n🏗️  Creating K3s container...');
+    const templatePath = `${TEMPLATE_INFO.alpine.storage}:vztmpl/${TEMPLATE_INFO.alpine.filename}`;
+    const createCmd = [
+        `pct create ${K3S_CONFIG.vmid} ${templatePath}`,
+        `--hostname ${K3S_CONFIG.hostname}`,
+        `--cores ${K3S_CONFIG.cores}`,
+        `--memory ${K3S_CONFIG.memory}`,
+        `--rootfs ${K3S_CONFIG.storage}:${K3S_CONFIG.disk}`,
+        '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+        '--unprivileged 0',
+        '--features nesting=1,fuse=1,mknod=1',
+        '--onboot 1',
+    ].join(' ');
+
+    await runOnProxmox(jumpBox, targetHost, createCmd);
+    console.log('   ✅ Created');
+
+    // Apply LXC config
+    console.log('\n🔧 Applying LXC configuration...');
+    const configPath = `/etc/pve/lxc/${K3S_CONFIG.vmid}.conf`;
+    for (const line of K3S_LXC_CONFIG) {
+        await runOnProxmox(jumpBox, targetHost, `echo '${line}' >> ${configPath}`);
+    }
+    console.log('   ✅ Applied');
+
+    // Start container
+    console.log('\n🚀 Starting container...');
+    await runOnProxmox(jumpBox, targetHost, `pct start ${K3S_CONFIG.vmid}`);
+    await new Promise(r => setTimeout(r, 10000));
+
+    const ipResult = await runOnProxmox(jumpBox, targetHost,
+        `pct exec ${K3S_CONFIG.vmid} -- ip -4 addr show eth0 | grep -oP '(?<=inet\\s)\\d+(\\.\\d+){3}'`);
+    console.log(`   🌐 IP: ${ipResult.stdout?.trim()}`);
+
+    // Install prerequisites
+    console.log('\n📦 Installing prerequisites...');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'apk update && apk add --no-cache curl bash openrc');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ln -sf /dev/console /dev/kmsg');
+    console.log('   ✅ Done');
+
+    // Install K3s
+    console.log('\n🚀 Installing K3s...');
+    const installCmd = `curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC='server ${K3S_FLAGS}' sh -`;
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, installCmd);
+    console.log('   ✅ Installation initiated');
+
+    // =========================================================================
+    // PHASE 4: VERIFY
+    // =========================================================================
+    console.log('\n═══════════════════════════════════════════════════════════════');
+    console.log('PHASE 4: VERIFICATION');
+    console.log('═══════════════════════════════════════════════════════════════\n');
+
+    console.log('⏳ Waiting 60s for K3s to start...');
+    await new Promise(r => setTimeout(r, 60000));
+
+    const nodes = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s kubectl get nodes 2>&1');
+    console.log(nodes.stdout?.trim());
+
+    if (nodes.stdout?.includes('Ready')) {
+        console.log('\n╔═══════════════════════════════════════════════════════════════╗');
+        console.log('║           🎉 K3S CLUSTER IS RUNNING! 🎉                        ║');
+        console.log('╚═══════════════════════════════════════════════════════════════╝\n');
+
+        const version = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s --version');
+        console.log(`📦 ${version.stdout?.trim()}`);
+
+        console.log('\n📊 System pods:');
+        const pods = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s kubectl get pods -A');
+        console.log(pods.stdout?.trim());
+
+        console.log('\n📋 Kubeconfig:');
+        console.log(`   pct exec ${K3S_CONFIG.vmid} -- cat /etc/rancher/k3s/k3s.yaml`);
+    } else {
+        console.log('\n⚠️  K3s not ready yet. Logs:');
+        const logs = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'tail -30 /var/log/k3s.log 2>&1');
+        console.log(logs.stdout?.trim());
```

</details>

---

### Commit: `fe6b433`

**Message**: feat(middleware-errors): implement Educational Telemetry

```
Author: Shadow Runner
Date: Wed Dec 31 18:29:02 2025 -0700

feat(middleware-errors): implement Educational Telemetry

- NEW @mset/middleware-errors package with withErrorEnrichment middleware
- Automatic AgentDiagnosticError enrichment at executor boundary
- Built-in patterns: SSH key not found, auth failures, topology routing
- Zero burden on providers - errors enriched centrally
- Integrated into @mset/client exports
- Integrated into @mset/client-fluent chain-builder
- Case study document in contrib/docs

Part of Educational Telemetry feature (Option D: Error Boundary Middleware)
Addresses first-contact friction for agents and new developers


 .../15-agent-onboarding-friction-analysis.md       | 380 +++++++++
 examples/package.json                              |   1 +
 examples/verify-proxmox-2-lxc.ts                   | 134 ++++
 packages/client/client-fluent/package.json         |   2 +
 packages/client/client-fluent/src/chain-builder.ts |  27 +-
 packages/client/client/package.json                |   1 +
 packages/client/client/src/index.ts                |   2 +
 ...implementation-journey-educational-telemetry.md | 865 +++++++++++++++++++++
 packages/tooling/middleware-errors/src/index.ts    |   2 +-
 pnpm-lock.yaml                                     |  31 +
 10 files changed, 1441 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/15-agent-onboarding-friction-analysis.md b/docs/research/15-agent-onboarding-friction-analysis.md
new file mode 100644
index 0000000..9067fda
--- /dev/null
+++ b/docs/research/15-agent-onboarding-friction-analysis.md
@@ -0,0 +1,380 @@
+# Agent Onboarding Friction Analysis: A First-Contact Experience Report
+
+> **Document Type**: Research / Post-Mortem Analysis  
+> **Date**: 2025-12-31  
+> **Context**: AI agent attempting to use 01 client for multi-hop SSH to Proxmox infrastructure  
+> **Outcome**: Success after significant friction; multiple pain points identified
+
+---
+
+## Executive Summary
+
+This document captures the raw experience of an AI agent being "dropped in" to the 01 client ecosystem with minimal context, tasked with a seemingly simple goal: **verify what LXC containers are running on Proxmox-2 via Proxmox-1 as a jump box**.
+
+The task was ultimately successful, but the journey exposed significant friction points that would frustrate both AI agents and human developers—especially those coming from Python/Bash backgrounds who expect minimal ceremony for infrastructure tasks.
+
+**Key Finding**: The 01 client has excellent architectural foundations but suffers from a "last mile" problem where the gap between documentation promises and working code is too wide for newcomers.
+
+---
+
+## The Task
+
+```
+Goal: List LXC containers on Proxmox-2 using Proxmox-1 as a jump box
+Expected time: 5-10 minutes for an experienced user
+Actual time: ~20 minutes with extensive research
+```
+
+**What should have been simple:**
+```typescript
+// Dream state: this is all it should take
+await mset().vault().ssh('server-1').ssh('server-2').exec('pct list');
+```
+
+---
+
+## Friction Points Encountered
+
+### 1. 🔴 Secret Key Discovery: "Which key do I use?"
+
+**The Problem:**
+The vault contained 22 secrets with multiple key-related entries:
+- `PROXMOX_KEY_PROXMOX_1`
+- `PROXMOX_KEY_PROXMOX_2`
+- `PROXMOX_KEY_PATH_PROXMOX_1`
+- `PROXMOX_KEY_PATH_PROXMOX_2`
+- `FLEET_SSH_PRIVATE_KEY`
+- `FLEET_SSH_PUBLIC_KEY`
+
+The examples and documentation consistently referenced `PROXMOX_KEY_PROXMOX_1`, but **the actual working key was `FLEET_SSH_PRIVATE_KEY`**.
+
+**Impact:**
+- Multiple failed attempts with misleading error messages
+- No way to discover correct key without trial-and-error or user intervention
+- Documentation/examples were stale relative to actual vault state
+
+**Recommendation:**
+```typescript
+// Agent-friendly: vault should expose key metadata
+const vault = await mset().vault();
+vault.describe('FLEET_SSH_PRIVATE_KEY');
+// => { type: 'ssh-private-key', hosts: ['proxmox-*'], lastUsed: '2025-12-30' }
+
+// Or: automatic key discovery for a host
+vault.keyFor('server-2'); // => 'FLEET_SSH_PRIVATE_KEY'
+```
+
+---
+
+### 2. 🔴 Fluent API Secrets Not Passed to Executor
+
+**The Problem:**
+The fluent API pattern from README:
+```typescript
+await mset().vault().ssh('host', { keySecret: 'KEY' }).exec('command');
+```
+
+Failed with: `SSH Key Secret 'PROXMOX_KEY_PROXMOX_1' not found in resolved secrets.`
+
+The vault was loading secrets correctly (22 secrets found), but they weren't being passed to the underlying executor. The `secrets` Map in `FluentChainBuilder` remained empty.
+
+**Root Cause:**
+The `FluentChainBuilder` class stores a `secretProvider` but never populates the `secrets: Map<string, string>` that the executor expects. This is a code path mismatch between lazy secret resolution and eager executor requirements.
+
+**Impact:**
+- The "recommended" API from the README doesn't work for the primary use case
+- Users must fall back to the verbose explicit API pattern
+- Broken trust in documentation
+
+**Recommendation:**
+1. Fix the fluent API to resolve secrets before execution
+2. Or: make the executor accept a `SecretResolver` interface instead of a `Map`
+
+---
+
+### 3. 🟠 Module Resolution Chaos
+
+**The Problem:**
+
+Running scripts from different directories produced different module resolution failures:
+
+```bash
+# From project root - fails
+pnpm tsx scripts/verify.ts
+# Error: Cannot find package '@mset/secrets'
+
+# From examples/ - works (sometimes)
+cd examples && pnpm tsx verify.ts
+```
+
+The examples directory has explicit workspace dependencies, but scripts/ does not. This is a monorepo structure issue that creates inconsistent developer experience.
+
+**Impact:**
+- Scripts can't be placed in the natural location (`scripts/`)
+- Must understand pnpm workspace linking to troubleshoot
+- Examples are tightly coupled to their directory location
+
+**Recommendation:**
+- Add a root-level barrel export or create a `@mset/cli` entry point
+- Or: document clearly where runnable scripts must live
+- Consider a single unified package for scripting use cases
+
+---
+
+### 4. 🟠 Stale Examples
+
+**The Problem:**
+
+The example file `ssh-to-proxmox.ts` referenced an import that no longer exists:
+```typescript
+import { withTopology } from '@mset/executor/real'; // Doesn't exist!
+```
+
+The correct import is:
+```typescript
+import { withTopology } from '@mset/middleware-topology';
+```
+
+**Impact:**
+- Examples are the first thing developers try; broken examples destroy confidence
+- Must reverse-engineer working code from package source
+
+**Recommendation:**
+- Automated example validation in CI
+- Examples should be integration tests that run on every build
+
+---
+
+### 5. 🟠 Multi-Hop SSH Key Semantics Unclear
+
+**The Problem:**
+
+For multi-hop SSH, the documentation implied:
+- First hop uses vault key
+- Second hop uses "inter-host key" on jump box
+
+The reality:
+- The 01 client uses SSH ProxyCommand, meaning **all hops authenticate from the local machine**
+- The same key must be specified for each hop (if not using agent forwarding)
+
+The test script `test-proxmox-3-4.ts` had comments suggesting otherwise:
+```typescript
+.ssh(proxmox3Host, { user: 'root' }); // "No key needed, inter-host key exists"
+```
+
+This is misleading—it only works if the key is NOT needed because the secrets map is broken (mock mode?) or if there's SSH agent forwarding configured.
+
+**Impact:**
+- Mental model mismatch between documentation and reality
+- Debugging SSH issues without understanding the actual mechanism
+
+**Recommendation:**
+- Document clearly: "Multi-hop uses ProxyCommand; same key needed for all hops"
+- Consider supporting SSH agent forwarding as an alternative
+- Add a `--verbose` mode that shows the exact SSH command being constructed
+
+---
+
+### 6. 🟡 Error Messages Lack Actionable Guidance
+
+**The Problem:**
+
+When SSH authentication failed:
+```
+root@server-2.homelab.example: Permission denied (publickey,password).
+```
+
+This is the raw SSH error. The 01 client could add:
+- Which key was attempted
+- What keys are available in the vault
+- Suggestions for troubleshooting
+
+**Recommendation:**
+```typescript
+// Better error:
+`SSH authentication failed to server-2.homelab.example
+  Key used: PROXMOX_KEY_PROXMOX_1 (RSA SHA256:BBAZ48...)
+  
+  Troubleshooting:
+  - Verify key is authorized on target host
+  - Available keys in vault: FLEET_SSH_PRIVATE_KEY, PROXMOX_KEY_PROXMOX_2
+  - Run: mset vault test-key FLEET_SSH_PRIVATE_KEY proxmox-2`
+```
+
+---
+
+### 7. 🟡 No "Just Works" Discovery Mode
+
+**The Problem:**
+
+An agent (or developer) approaching this system must:
+1. Read extensive documentation
+2. Understand the vault structure
+3. Know the correct secret names
+4. Understand topology graph construction
+5. Know which imports come from which packages
+
+There's no discovery mode that can introspect and suggest.
+
+**Recommendation:**
+
+```typescript
+// Discovery mode for agents
+const discovery = await mset().discover();
+
+console.log(discovery.hosts);
+// ['server-1.homelab.example', 'server-2.homelab.example', ...]
+
+console.log(discovery.suggestPath('server-2'));
+// { path: ['local', 'server-1', 'server-2'], 
+//   key: 'FLEET_SSH_PRIVATE_KEY', 
+//   confidence: 0.95 }
+
+// Auto-configure and execute
+await mset().auto('server-2').exec('pct list');
+```
+
+---
+
+## Comparison: Python Scripter Experience
+
+A Python developer would expect:
+
+```python
+# fabric / paramiko style
+from fabric import Connection
+
+jump = Connection('root@proxmox-1', connect_kwargs={'key_filename': '~/.ssh/id_rsa'})
+with jump.forward_remote():
+    result = Connection('root@proxmox-2').run('pct list')
+    print(result.stdout)
+```
+
+Or even simpler with Ansible:
+
+```yaml
+- hosts: proxmox-2
+  tasks:
+    - command: pct list
+```
+
+**What Python scripters value:**
+1. Minimal imports
+2. Obvious parameter names
+3. Secrets from environment or standard locations
+4. Working examples they can copy-paste
+5. Errors that tell them what to fix
+
+---
+
+## Recommendations for White-Glove Agent Experience
+
+### Tier 1: Critical Fixes (Do First)
+
+| Issue | Fix | Effort |
+|-------|-----|--------|
+| Fluent API secrets not passed | Wire `secretProvider` to executor | Medium |
+| Stale examples | Add example tests to CI | Low |
+| Import path confusion | Unified `@mset/client` with all re-exports | Medium |
+
+### Tier 2: Agent-Friendly Enhancements
+
+| Feature | Description | Effort |
+|---------|-------------|--------|
+| `vault.describe(key)` | Return metadata about a secret's intended use | Low |
+| `vault.keyFor(host)` | Auto-discover which key to use for a host | Medium |
+| `mset().discover()` | Introspection mode for agents | High |
+| Enhanced error messages | Include vault state, suggestions | Medium |
+
+### Tier 3: Zero-Config Experience
+
+| Feature | Description | Effort |
+|---------|-------------|--------|
+| `mset --auto proxmox-2 'pct list'` | CLI that auto-discovers path | High |
+| Topology from SSH config | Parse `~/.ssh/config` for hosts | Medium |
+| Key probing | Try available keys automatically | Medium |
+| Agent instruction file | `.mset/agent-hints.json` with common tasks | Low |
+
+---
+
+## Agent-Specific Recommendations
+
+### 1. Structured Vault Metadata
+
+```json
+{
+  "secrets": {
+    "FLEET_SSH_PRIVATE_KEY": {
+      "type": "ssh-private-key",
+      "description": "Unified SSH key for all Proxmox hosts",
+      "authorized_hosts": ["proxmox-*"],
+      "preferred": true
+    },
+    "PROXMOX_KEY_PROXMOX_1": {
+      "type": "ssh-private-key", 
+      "description": "Legacy key for proxmox-1 only",
+      "deprecated": true,
+      "use_instead": "FLEET_SSH_PRIVATE_KEY"
+    }
+  }
+}
+```
+
+### 2. Agent-Readable Topology Manifest
+
+```yaml
+# .mset/topology.yaml
+hosts:
+  proxmox-1:
+    address: server-1.homelab.example
+    role: jump-box
+    key: FLEET_SSH_PRIVATE_KEY
+    
+  proxmox-2:
+    address: server-2.homelab.example
+    via: proxmox-1
+    key: FLEET_SSH_PRIVATE_KEY
+    capabilities: [pct, docker]
+```
+
+### 3. Pre-Flight Check Command
+
+```bash
+mset preflight proxmox-2
+# Output:
+# ✅ Host resolvable: server-2.homelab.example -> 192.168.1.42
+# ✅ Jump box reachable: proxmox-1 (12ms latency)
+# ✅ SSH key found: FLEET_SSH_PRIVATE_KEY
+# ✅ Key authorized on proxmox-1
+# ⚠️  Key NOT verified on proxmox-2 (requires jump)
+# 
+# Suggested command:
+#   mset().vault().ssh('server-1', {keySecret: 'FLEET_SSH_PRIVATE_KEY'})
+#         .ssh('server-2', {keySecret: 'FLEET_SSH_PRIVATE_KEY'})
+#         .exec('pct list')
+```
+
+---
+
+## Conclusion
+
+The 01 client has sophisticated type-safe infrastructure, but the **first five minutes** of a new user's (or agent's) experience is frustrating. The system optimizes for correctness and safety at the cost of discoverability and immediacy.
+
+For home lab enthusiasts and Python scripters, the standard is:
+> "If I can SSH to it manually, your tool should work with zero additional configuration."
+
+The path forward is not to abandon type safety, but to **layer discovery and automation on top** so that users fall into the pit of success without needing to understand grants, topology graphs, or secret providers.
+
+**The 01 client should feel like having an experienced infrastructure engineer on call—one who already knows your environment and just asks "what do you want to do?"**
+
+---
+
+## Appendix: Session Artifacts
+
+The working script that emerged from this session: [`examples/verify-proxmox-2-lxc.ts`](../../examples/verify-proxmox-2-lxc.ts)
+
+Key learnings:
+1. Use `FLEET_SSH_PRIVATE_KEY` for all Proxmox hosts
+2. Use the explicit API with `TopologyGraph` when fluent fails
+3. Run from `examples/` directory to get proper module resolution
+4. Specify `keySecret` on ALL hops, not just the first one
diff --git a/examples/package.json b/examples/package.json
index 5423d7a..d39993e 100644
--- a/examples/package.json
+++ b/examples/package.json
@@ -13,6 +13,7 @@
     "dependencies": {
         "@mset/client": "workspace:*",
         "@mset/executor": "workspace:*",
+        "@mset/middleware-topology": "workspace:*",
         "@mset/secrets": "workspace:*",
         "@mset/topology": "workspace:*",
         "dotenv": "^16.0.0"
diff --git a/examples/verify-proxmox-2-lxc.ts b/examples/verify-proxmox-2-lxc.ts
new file mode 100644
index 0000000..a98fb8f
--- /dev/null
+++ b/examples/verify-proxmox-2-lxc.ts
@@ -0,0 +1,134 @@
+/**
+ * Verify LXC containers running on Proxmox-2 via Proxmox-1 jump box
+ * Using the FLEET_SSH_PRIVATE_KEY which appears to be the unified key
+ * 
+ * Run with: cd examples && pnpm tsx verify-proxmox-2-lxc.ts
+ */
+
+import 'dotenv/config';
+import * as path from 'path';
+import { fileURLToPath } from 'url';
+import { createSecretChain, VaultSecretProvider } from '@mset/secrets';
+import { realExecutor, withProdCommands } from '@mset/executor/real';
+import { withTopology } from '@mset/middleware-topology';
+import { createTopologyGraph } from '@mset/topology';
+
+const __filename = fileURLToPath(import.meta.url);
+const __dirname = path.dirname(__filename);
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('=== Verifying LXC Containers on Proxmox-2 via Jump Box ===\n');
+
+    // Initialize Vault
+    console.log('🔐 Initializing Vault...');
+    const vault = new VaultSecretProvider({ projectRoot, verbose: false });
+    const secrets = createSecretChain([vault]);
+
+    // Resolve secrets for hosts
+    console.log('📋 Resolving secrets...');
+    const proxmox1Host = await secrets.resolve('PROXMOX_HOST_1');
+    const proxmox2Host = await secrets.resolve('PROXMOX_HOST_2');
+
+    // Try the FLEET key - this appears to be the unified SSH key
+    const fleetKey = await secrets.resolve('FLEET_SSH_PRIVATE_KEY');
+    // Also try the specific proxmox-2 key
+    const proxmox2Key = await secrets.resolve('PROXMOX_KEY_PROXMOX_2');
+
+    if (!proxmox1Host || !proxmox2Host) {
+        console.error('❌ Missing required host secrets');
+        process.exit(1);
+    }
+
+    console.log(`   ✅ Jump Box (Proxmox-1): ${proxmox1Host.value}`);
+    console.log(`   ✅ Target (Proxmox-2): ${proxmox2Host.value}`);
+    console.log(`   FLEET_SSH_PRIVATE_KEY: ${fleetKey ? '✅ found' : '❌ missing'}`);
+    console.log(`   PROXMOX_KEY_PROXMOX_2: ${proxmox2Key ? '✅ found' : '❌ missing'}`);
+
+    // Build topology graph: local -> proxmox-1 -> proxmox-2
+    console.log('\n🌐 Building Topology Graph...');
+    const graph = createTopologyGraph();
+
+    graph.addNode({ id: 'local', type: 'local', name: 'Antigravity' });
+    graph.addNode({ id: 'server-1', type: 'host', name: 'Proxmox Jump Box' });
+    graph.addNode({ id: 'server-2', type: 'host', name: 'Proxmox-2 Target' });
+
+    // Edge: local -> proxmox-1 (use FLEET key)
+    graph.addEdge({
+        from: 'local',
+        to: 'server-1',
+        method: 'ssh',
+        params: {
+            host: proxmox1Host.value,
+            user: 'root',
+            keySecret: 'FLEET_SSH_PRIVATE_KEY'  // Using FLEET key instead
+        }
+    });
+
+    // Edge: proxmox-1 -> proxmox-2 (use FLEET key or specific key)  
+    graph.addEdge({
+        from: 'server-1',
+        to: 'server-2',
+        method: 'ssh',
+        params: {
+            host: proxmox2Host.value,
+            user: 'root',
+            keySecret: 'FLEET_SSH_PRIVATE_KEY'  // Using FLEET key
+        }
+    });
+
+    console.log(`   local -> proxmox-1 -> proxmox-2`);
+
+    // Initialize executor with topology
+    console.log('\n⚙️ Initializing Executor Stack...');
+    const executor = withProdCommands(withTopology(realExecutor, { graph, verbose: true }), { verbose: true });
+
+    // Resolve all secrets into a Map for the executor
+    const allSecrets = new Map<string, string>();
+    for (const key of vault.listKeys()) {
+        const res = await secrets.resolve(key);
+        if (res) allSecrets.set(key, res.value);
+    }
+    console.log(`   Loaded ${allSecrets.size} secrets`);
+
+    // Execute pct list on proxmox-2
+    console.log('\n🚀 Executing: pct list');
+    const result = await executor.execute('pct list', {
```

</details>

---

### Commit: `f3f0e33`

**Message**: feat(middleware-errors): add error enrichment middleware with pattern-based suggestions

```
Author: Shadow Runner
Date: Wed Dec 31 18:22:20 2025 -0700

feat(middleware-errors): add error enrichment middleware with pattern-based suggestions

- Implements withErrorEnrichment middleware for executor stack
- Converts plain errors to AgentDiagnosticError automatically
- Built-in patterns: SSH key not found, auth failures, topology routing
- Zero burden on providers - errors enriched at boundary
- 11 tests passing


 packages/tooling/middleware-errors/package.json    |  38 +++++
 packages/tooling/middleware-errors/src/enricher.ts | 151 +++++++++++++++++
 packages/tooling/middleware-errors/src/index.ts    |  10 ++
 .../tooling/middleware-errors/src/middleware.ts    |  78 +++++++++
 packages/tooling/middleware-errors/src/types.ts    |  51 ++++++
 .../middleware-errors/tests/middleware.test.ts     | 188 +++++++++++++++++++++
 packages/tooling/middleware-errors/tsconfig.json   |  22 +++
 7 files changed, 538 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/tooling/middleware-errors/package.json b/packages/tooling/middleware-errors/package.json
new file mode 100644
index 0000000..d5c0c7e
--- /dev/null
+++ b/packages/tooling/middleware-errors/package.json
@@ -0,0 +1,38 @@
+{
+    "name": "@mset/middleware-errors",
+    "version": "0.1.0",
+    "description": "Error enrichment middleware - automatic AgentDiagnosticError enhancement for all executor errors",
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
+        "clean": "rm -rf dist"
+    },
+    "keywords": [
+        "middleware",
+        "errors",
+        "diagnostics",
+        "agent"
+    ],
+    "license": "MIT",
+    "dependencies": {
+        "@mset/executor": "workspace:*",
+        "@mset/agent-errors": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4",
+        "tsup": "^8.3.5"
+    }
+}
\ No newline at end of file
diff --git a/packages/tooling/middleware-errors/src/enricher.ts b/packages/tooling/middleware-errors/src/enricher.ts
new file mode 100644
index 0000000..ca1af37
--- /dev/null
+++ b/packages/tooling/middleware-errors/src/enricher.ts
@@ -0,0 +1,151 @@
+/**
+ * Error enrichment logic - converts plain errors to AgentDiagnosticError
+ */
+
+import { AgentDiagnosticError } from '@mset/agent-errors';
+import type { ErrorContext, ErrorPattern } from './types.js';
+
+/**
+ * Built-in error patterns for common failure scenarios
+ */
+const builtInPatterns: ErrorPattern[] = [
+    {
+        name: 'SSH_KEY_NOT_FOUND',
+        match: /SSH Key Secret '([^']+)' not found/i,
+        suggest: (error, ctx) => {
+            const suggestions: string[] = [];
+            const match = error.message.match(/SSH Key Secret '([^']+)'/);
+            const requestedKey = match?.[1];
+
+            // Check secrets map size
+            const secretsSize = ctx.secretsMap?.size ?? 0;
+            if (secretsSize === 0) {
+                suggestions.push('Secrets map is empty - ensure vault secrets are loaded before execution');
+                suggestions.push('If using fluent API, call .vault() before .ssh()');
+            }
+
+            // List available SSH keys from vault
+            if (ctx.vault) {
+                const allKeys = ctx.vault.listKeys();
+                const sshKeys = allKeys.filter(k =>
+                    k.toLowerCase().includes('key') ||
+                    k.toLowerCase().includes('ssh') ||
+                    k.toLowerCase().includes('private')
+                );
+
+                if (sshKeys.length > 0) {
+                    suggestions.push(`Available SSH keys: ${sshKeys.join(', ')}`);
+                }
+
+                // Recommend FLEET key if available
+                if (allKeys.includes('FLEET_SSH_PRIVATE_KEY')) {
+                    suggestions.push(`Recommended: 'FLEET_SSH_PRIVATE_KEY' works across all fleet hosts`);
+                }
+
+                // Fuzzy match suggestion
+                if (requestedKey) {
+                    const suffix = requestedKey.split('_').pop()?.toLowerCase();
+                    const similar = allKeys.find(k => k.toLowerCase().includes(suffix || ''));
+                    if (similar && similar !== requestedKey) {
+                        suggestions.push(`Did you mean: '${similar}'?`);
+                    }
+                }
+            }
+
+            return suggestions;
+        },
+    },
+    {
+        name: 'SSH_AUTH_FAILED',
+        match: /Permission denied \(publickey/i,
+        suggest: () => [
+            'SSH key was presented but rejected by host',
+            'Verify the key is authorized on target host (check ~/.ssh/authorized_keys)',
+            'Check key fingerprint: ssh-keygen -l -f /path/to/key',
+            'Ensure key permissions are 600: chmod 600 /path/to/key',
+        ],
+    },
+    {
+        name: 'TOPOLOGY_NO_PATH',
+        match: /No path found|no route to/i,
+        suggest: (_, ctx) => [
+            `Topology graph doesn't contain a route to target '${ctx.target || 'unknown'}'`,
+            'Check graph.addNode() and graph.addEdge() calls',
+            'Verify node IDs match exactly (case-sensitive)',
+        ],
+    },
+    {
+        name: 'SECRET_GRANT_MISSING',
+        match: /SecGrant.*not in context/i,
+        suggest: (error) => {
+            const match = error.message.match(/SecGrant<'([^']+)'>/);
+            const secretName = match?.[1] || 'SECRET';
+            return [
+                `Call assertGrant(secGrant('${secretName}')) before using this secret`,
+                `Check that the provider requires this secret with .requires(secGrant('${secretName}'))`,
+            ];
+        },
+    },
+    {
+        name: 'SPAWN_NO_HANDLER',
+        match: /No extension handled spawn/i,
+        suggest: () => [
+            'Ensure a TopologyExtension is registered with ctx.extend()',
+            'Verify the topology graph includes the requested node',
+        ],
+    },
+];
+
+/**
+ * Enrich an error with contextual diagnostics
+ */
+export function enrichError(
+    error: Error,
+    context: ErrorContext,
+    customPatterns: ErrorPattern[] = []
+): AgentDiagnosticError {
+    const suggestions: string[] = [];
+    const contextData: Record<string, unknown> = {};
+
+    // Add basic context
+    if (context.target) {
+        contextData.target = context.target;
+    }
+    if (context.secretsMap) {
+        contextData.secretsMapSize = context.secretsMap.size;
+    }
+    if (context.vault) {
+        contextData.availableKeys = context.vault.listKeys();
+    }
+
+    // Try all patterns (custom first, then built-in)
+    const allPatterns = [...customPatterns, ...builtInPatterns];
+
+    for (const pattern of allPatterns) {
+        if (pattern.match.test(error.message)) {
+            const patternSuggestions = pattern.suggest(error, context);
+            suggestions.push(...patternSuggestions);
+            break; // Use first matching pattern
+        }
+    }
+
+    // If no pattern matched, add generic suggestions
+    if (suggestions.length === 0) {
+        suggestions.push('Check the error message for details');
+        if (context.vault) {
+            suggestions.push(`Vault contains ${context.vault.listKeys().length} keys`);
+        }
+    }
+
+    // Truncate command for display
+    const commandPreview = context.command.length > 50
+        ? context.command.slice(0, 50) + '...'
+        : context.command;
+
+    return new AgentDiagnosticError(error.message, {
+        operation: `Execute: ${commandPreview}`,
+        attempted: context.target ? [context.target] : [],
+        suggestions,
+        context: contextData,
+    });
+}
diff --git a/packages/tooling/middleware-errors/src/index.ts b/packages/tooling/middleware-errors/src/index.ts
new file mode 100644
index 0000000..eb40051
--- /dev/null
+++ b/packages/tooling/middleware-errors/src/index.ts
@@ -0,0 +1,10 @@
+/**
+ * @mset/middleware-errors - Public API
+ * 
+ * Error enrichment middleware that converts plain errors into AgentDiagnosticError
+ * with contextual suggestions based on error patterns and system state.
+ */
+
+export { withErrorEnrichment } from './middleware.js';
+export type { ErrorEnrichmentOptions, VaultLike, ErrorPattern } from './types.js';
+export { enrichError } from './enricher.js';
diff --git a/packages/tooling/middleware-errors/src/middleware.ts b/packages/tooling/middleware-errors/src/middleware.ts
new file mode 100644
index 0000000..8f61ef5
--- /dev/null
+++ b/packages/tooling/middleware-errors/src/middleware.ts
@@ -0,0 +1,78 @@
+/**
+ * @mset/middleware-errors - Error enrichment middleware
+ * 
+ * Wraps an executor to automatically enrich errors with AgentDiagnosticError,
+ * providing contextual suggestions based on error patterns and system state.
+ * 
+ * This is the "Error Boundary" pattern - catch all errors at the middleware
+ * level and enhance them before they reach user code.
+ */
+
+import type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
+import { AgentDiagnosticError } from '@mset/agent-errors';
+import type { ErrorEnrichmentOptions } from './types.js';
+import { enrichError } from './enricher.js';
+
+/**
+ * Creates an error enrichment middleware that wraps an executor.
+ * 
+ * All errors thrown by the inner executor are caught and converted to
+ * AgentDiagnosticError with contextual suggestions based on:
+ * - Error message pattern matching
+ * - Available vault keys
+ * - Secrets map state
+ * - Target topology information
+ * 
+ * @example
+ * ```typescript
+ * const executor = withErrorEnrichment(
+ *     withTopology(realExecutor, { graph }),
+ *     { vault }
+ * );
+ * 
+ * // Now any error includes helpful suggestions:
+ * // "SSH Key Secret 'WRONG' not found"
+ * // 💡 Suggestions:
+ * //   - Available SSH keys: FLEET_SSH_PRIVATE_KEY
+ * //   - Recommended: 'FLEET_SSH_PRIVATE_KEY' works across all fleet hosts
+ * ```
+ */
+export function withErrorEnrichment(
+    delegate: IExecutor,
+    options: ErrorEnrichmentOptions = {}
+): IExecutor {
+    return {
+        requiredGrant: delegate.requiredGrant,
+        priority: delegate.priority,
+
+        async execute(command: string, execOptions?: ExecutorOptions): Promise<ExecutorResult> {
+            try {
+                return await delegate.execute(command, execOptions);
+            } catch (error) {
+                // If already an AgentDiagnosticError, pass through
+                if (error instanceof AgentDiagnosticError) {
+                    throw error;
+                }
+
+                // Enrich the error with context
+                const enriched = enrichError(
+                    error as Error,
+                    {
+                        command,
+                        target: execOptions?.target,
+                        secretsMap: execOptions?.secrets as Map<string, string> | undefined,
+                        vault: options.vault,
+                        options: execOptions as Record<string, unknown>,
+                    },
+                    options.patterns
+                );
+
+                if (options.verbose) {
+                    console.log('[ErrorEnrichment] Enriched error:', enriched.diagnostics);
+                }
+
+                throw enriched;
+            }
+        },
+    };
+}
diff --git a/packages/tooling/middleware-errors/src/types.ts b/packages/tooling/middleware-errors/src/types.ts
new file mode 100644
index 0000000..6553b37
--- /dev/null
+++ b/packages/tooling/middleware-errors/src/types.ts
@@ -0,0 +1,51 @@
+/**
+ * Type definitions for error enrichment middleware
+ */
+
+/**
+ * Interface for vault-like objects that can list keys.
+ * We don't import VaultSecretProvider directly to avoid circular deps.
+ */
+export interface VaultLike {
+    listKeys(): string[];
+}
+
+/**
+ * Options for the withErrorEnrichment middleware
+ */
+export interface ErrorEnrichmentOptions {
+    /** Vault provider for suggesting available keys */
+    vault?: VaultLike;
+    /** Enable verbose logging of error enrichment */
+    verbose?: boolean;
+    /** Custom error patterns to match */
+    patterns?: ErrorPattern[];
+}
+
+/**
+ * Custom error pattern for extensibility
+ */
+export interface ErrorPattern {
+    /** Name of this pattern for debugging */
+    name: string;
+    /** Regex to match error messages */
+    match: RegExp;
+    /** Generate suggestions based on the error and context */
+    suggest: (error: Error, context: ErrorContext) => string[];
+}
+
+/**
+ * Context available during error enrichment
+ */
+export interface ErrorContext {
+    /** The command that was executed */
+    command: string;
+    /** Target host/node */
+    target?: string;
+    /** Secrets map if available */
+    secretsMap?: Map<string, string>;
+    /** Vault if available */
+    vault?: VaultLike;
+    /** Original executor options */
+    options?: Record<string, unknown>;
+}
diff --git a/packages/tooling/middleware-errors/tests/middleware.test.ts b/packages/tooling/middleware-errors/tests/middleware.test.ts
new file mode 100644
index 0000000..f74d41f
--- /dev/null
+++ b/packages/tooling/middleware-errors/tests/middleware.test.ts
@@ -0,0 +1,188 @@
+/**
+ * Tests for withErrorEnrichment middleware
+ * 
+ * TDD Red Phase: These tests define the expected behavior
+ */
+
+import { describe, it, expect, vi } from 'vitest';
+import { withErrorEnrichment } from '../src/index.js';
+import type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
+import { AgentDiagnosticError } from '@mset/agent-errors';
+
+// Mock executor that always fails
+function createFailingExecutor(errorMessage: string): IExecutor {
+    return {
+        requiredGrant: undefined,
+        priority: 0,
+        execute: vi.fn().mockRejectedValue(new Error(errorMessage)),
+    };
+}
+
+// Mock executor that succeeds
+function createSuccessExecutor(): IExecutor {
+    return {
+        requiredGrant: undefined,
+        priority: 0,
+        execute: vi.fn().mockResolvedValue({ output: 'success', exitCode: 0 }),
+    };
+}
+
+// Mock vault interface
+interface MockVault {
+    listKeys(): string[];
+}
+
+describe('withErrorEnrichment', () => {
+    describe('success passthrough', () => {
+        it('should pass through successful execution unchanged', async () => {
+            const inner = createSuccessExecutor();
+            const executor = withErrorEnrichment(inner, {});
+
+            const result = await executor.execute('echo hello');
+
+            expect(result.output).toBe('success');
+            expect(inner.execute).toHaveBeenCalledWith('echo hello', undefined);
+        });
+
+        it('should preserve executor metadata', () => {
+            const inner = createSuccessExecutor();
+            const executor = withErrorEnrichment(inner, {});
+
+            expect(executor.requiredGrant).toBe(inner.requiredGrant);
+            expect(executor.priority).toBe(inner.priority);
+        });
+    });
+
+    describe('error enrichment', () => {
+        it('should convert plain Error to AgentDiagnosticError', async () => {
+            const inner = createFailingExecutor('Something went wrong');
+            const executor = withErrorEnrichment(inner, {});
+
+            await expect(executor.execute('cmd')).rejects.toBeInstanceOf(AgentDiagnosticError);
+        });
+
+        it('should preserve original error message', async () => {
+            const inner = createFailingExecutor('Original error message');
+            const executor = withErrorEnrichment(inner, {});
+
+            try {
+                await executor.execute('cmd');
+                expect.fail('Should have thrown');
+            } catch (error) {
+                expect((error as Error).message).toContain('Original error message');
+            }
+        });
+
+        it('should include operation in diagnostics', async () => {
+            const inner = createFailingExecutor('fail');
+            const executor = withErrorEnrichment(inner, {});
+
+            try {
+                await executor.execute('apt upgrade');
+                expect.fail('Should have thrown');
+            } catch (error) {
+                const diag = error as AgentDiagnosticError;
+                expect(diag.diagnostics.operation).toContain('apt upgrade');
+            }
+        });
+    });
+
+    describe('SSH key not found pattern', () => {
+        it('should suggest available keys when key not found', async () => {
+            const inner = createFailingExecutor("SSH Key Secret 'WRONG_KEY' not found in resolved secrets.");
+            const mockVault: MockVault = {
+                listKeys: () => ['FLEET_SSH_PRIVATE_KEY', 'PROXMOX_KEY_PROXMOX_1', 'OTHER_SECRET'],
+            };
+            const executor = withErrorEnrichment(inner, { vault: mockVault });
+
+            try {
+                await executor.execute('cmd', { secrets: new Map() });
+                expect.fail('Should have thrown');
+            } catch (error) {
+                const diag = error as AgentDiagnosticError;
+                const suggestions = diag.diagnostics.suggestions.join(' ');
+                expect(suggestions).toContain('FLEET_SSH_PRIVATE_KEY');
+            }
+        });
+
+        it('should recommend FLEET key when available', async () => {
+            const inner = createFailingExecutor("SSH Key Secret 'PROXMOX_KEY' not found");
+            const mockVault: MockVault = {
+                listKeys: () => ['FLEET_SSH_PRIVATE_KEY', 'OTHER'],
+            };
+            const executor = withErrorEnrichment(inner, { vault: mockVault });
+
+            try {
+                await executor.execute('cmd');
+                expect.fail('Should have thrown');
+            } catch (error) {
+                const diag = error as AgentDiagnosticError;
+                const suggestions = diag.diagnostics.suggestions.join(' ');
+                expect(suggestions).toContain('FLEET_SSH_PRIVATE_KEY');
+            }
+        });
+
+        it('should note when secrets map is empty', async () => {
+            const inner = createFailingExecutor("SSH Key Secret 'KEY' not found in resolved secrets.");
+            const executor = withErrorEnrichment(inner, {});
+
+            try {
+                await executor.execute('cmd', { secrets: new Map() });
+                expect.fail('Should have thrown');
+            } catch (error) {
+                const diag = error as AgentDiagnosticError;
+                const suggestions = diag.diagnostics.suggestions.join(' ');
+                expect(suggestions).toContain('empty');
```

</details>

---

### Commit: `eeca166`

**Message**: test(pipeline): add integration tests for PipelineExtension auto-capture

```
Author: Shadow Runner
Date: Wed Dec 31 14:26:33 2025 -0700

test(pipeline): add integration tests for PipelineExtension auto-capture

Phase 6 of StateGrant Auditing implementation:
- Add 10 integration tests for Observer hooks
- Test auto-capture of grant assertions, spawns, secrets
- Test explicit state API with dependency tracking
- Document copy-on-spawn semantics (child inherits + diverges)
- Update implementation journey with Phase 6 learnings

All 84 test tasks pass (21 tests in @mset/pipeline).


 .../implementation-journey-stategrant-auditing.md  |  44 +++++
 .../pipeline/tests/extension-integration.test.ts   | 194 +++++++++++++++++++++
 2 files changed, 238 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md b/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
index c0e076e..c6f91c2 100644
--- a/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
+++ b/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
@@ -907,6 +907,50 @@ By explicitly marking archaeology docs as historical and linking to canonical so
 
 ---
 
+## Phase 6: Integration Tests for Auto-Capture (2025-12-31)
+
+Phase 6 added integration tests verifying that `PipelineExtension` correctly captures events via `Observer` hooks when integrated with a real context.
+
+### Test Coverage Added
+
+| Test Suite | Tests | Description |
+|------------|-------|-------------|
+| auto-capture via Observer | 3 | Grant assertions, spawn events, multiple grants |
+| explicit state API with context | 2 | Manual state setting, dependency tracking |
+| child context inheritance | 2 | State inheritance, copy-on-spawn semantics |
+| audit trace export | 2 | Structure validation, timestamp inclusion |
+| zero-burden pattern | 1 | Automatic capture without provider changes |
+
+### Key Discovery: Copy-on-Spawn Semantics
+
+During testing, we discovered that child pipelines **diverge** from parent pipelines on spawn:
+
+```typescript
+// Parent sets state
+pipeline.set('tailscale:device-ip', '100.64.0.1', 'Parent');
+
+// Child inherits state but has separate event log
+const childExtension = extension.createChildExtension();
+childExtension.getPipeline().set('ssh:session', {...}, 'Child');
+
+// Parent: 1 event, Child: 2 events (inherited + own)
+```
+
+This is the **correct design** for audit trails — each context branch maintains its own history while inheriting the initial state snapshot.
+
+### Files Changed
+
+- `packages/core/pipeline/tests/extension-integration.test.ts` — 10 new integration tests
+
+### Verification
+
+```bash
+pnpm test  # 84 tasks successful (21 tests in @mset/pipeline)
+```
+
+---
+
 *This implementation journey was completed 2025-12-31.*
 *Phase 4 (StateRegistry augmentation) added 2025-12-31.*
 *Phase 5 (Clean break audit) added 2025-12-31.*
+*Phase 6 (Integration tests) added 2025-12-31.*
diff --git a/packages/core/pipeline/tests/extension-integration.test.ts b/packages/core/pipeline/tests/extension-integration.test.ts
new file mode 100644
index 0000000..d76dddb
--- /dev/null
+++ b/packages/core/pipeline/tests/extension-integration.test.ts
@@ -0,0 +1,194 @@
+/**
+ * PipelineExtension Integration Tests
+ * 
+ * These tests verify that PipelineExtension correctly captures events
+ * when integrated with a real context via Observer hooks.
+ */
+
+import { describe, it, expect, beforeEach } from 'vitest';
+import { createContext } from '@mset/context';
+import { capGrant, secGrant } from '@mset/grants';
+import { PipelineExtension, createPipelineExtension } from '../src/extension.js';
+
+describe('PipelineExtension Integration', () => {
+    let extension: PipelineExtension;
+
+    beforeEach(() => {
+        extension = createPipelineExtension();
+    });
+
+    describe('auto-capture via Observer', () => {
+        it('should capture grant assertions', async () => {
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            await ctx.assertGrant(capGrant('execute'));
+
+            const trace = extension.exportTrace();
+            const grantEvents = trace.events.filter(e =>
+                e.type === 'VALUE_SET' &&
+                (e as any).key.startsWith('_internal:grant:')
+            );
+
+            expect(grantEvents.length).toBe(1);
+            expect((grantEvents[0] as any).source).toBe('assertGrant');
+        });
+
+        it('should capture spawn events', () => {
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            const child = ctx.spawn({ add: [secGrant('TEST_KEY')] });
+
+            const trace = extension.exportTrace();
+            const spawnEvents = trace.events.filter(e =>
+                e.type === 'VALUE_SET' &&
+                (e as any).key.startsWith('_internal:spawn:')
+            );
+
+            expect(spawnEvents.length).toBe(1);
+            expect((spawnEvents[0] as any).value.childId).toBe(child.id);
+        });
+
+        it('should capture multiple grant assertions', async () => {
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            await ctx.assertGrant(capGrant('execute'));
+            await ctx.assertGrant(secGrant('API_KEY'));
+
+            const trace = extension.exportTrace();
+            const grantEvents = trace.events.filter(e =>
+                e.type === 'VALUE_SET' &&
+                (e as any).key.startsWith('_internal:grant:')
+            );
+
+            expect(grantEvents.length).toBe(2);
+        });
+    });
+
+    describe('explicit state API with context', () => {
+        it('should allow explicit state setting via getPipeline', async () => {
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            // Simulate provider setting state
+            const pipeline = extension.getPipeline();
+            pipeline.set('tailscale:device-ip' as any, '100.64.0.1' as any, 'TailscaleProvider');
+
+            const trace = extension.exportTrace();
+            const stateEvents = trace.events.filter(e =>
+                e.type === 'VALUE_SET' &&
+                (e as any).key === 'tailscale:device-ip'
+            );
+
+            expect(stateEvents.length).toBe(1);
+            expect((stateEvents[0] as any).value).toBe('100.64.0.1');
+            expect((stateEvents[0] as any).source).toBe('TailscaleProvider');
+        });
+
+        it('should track dependencies between providers', () => {
+            const pipeline = extension.getPipeline();
+
+            // Provider A sets a value
+            const p1 = pipeline.set('tailscale:device-ip' as any, '100.64.0.1' as any, 'TailscaleProvider');
+
+            // Provider B reads and sets another value
+            p1.get('tailscale:device-ip' as any, 'SshProvider');
+            p1.set('ssh:connected-host' as any, 'prod-web-1' as any, 'SshProvider');
+
+            const trace = extension.exportTrace();
+
+            // SshProvider depends on TailscaleProvider
+            expect(trace.dependencies['SshProvider']).toContain('TailscaleProvider');
+        });
+    });
+
+    describe('child context inheritance', () => {
+        it('should create child extension with inherited state', () => {
+            const pipeline = extension.getPipeline();
+            pipeline.set('tailscale:device-ip' as any, '100.64.0.1' as any, 'Parent');
+
+            const childExtension = extension.createChildExtension();
+            const childPipeline = childExtension.getPipeline();
+
+            expect(childPipeline.has('tailscale:device-ip' as any)).toBe(true);
+        });
+
+        it('child and parent maintain separate event logs after spawn', () => {
+            // Design: pipelines diverge on spawn - child copies parent state
+            // but subsequent events go to separate logs. This is correct for
+            // audit trails (each context branch has its own history).
+            const pipeline = extension.getPipeline();
+            pipeline.set('tailscale:device-ip' as any, '100.64.0.1' as any, 'Parent');
+
+            const childExtension = extension.createChildExtension();
+            const childPipeline = childExtension.getPipeline();
+            childPipeline.set('ssh:session' as any, { connected: true } as any, 'Child');
+
+            // Parent has 1 event (its own set)
+            const parentTrace = extension.exportTrace();
+            expect(parentTrace.events.length).toBe(1);
+
+            // Child has 2 events (inherited + its own set)
+            const childTrace = childExtension.exportTrace();
+            expect(childTrace.events.length).toBe(2);
+        });
+    });
+
+    describe('audit trace export', () => {
+        it('should produce valid AuditTrace structure', async () => {
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            await ctx.assertGrant(capGrant('execute'));
+            ctx.spawn({ add: [secGrant('KEY')] });
+
+            const trace = extension.exportTrace();
+
+            // Structure checks
+            expect(trace).toHaveProperty('events');
+            expect(trace).toHaveProperty('dependencies');
+            expect(trace).toHaveProperty('summary');
+            expect(Array.isArray(trace.events)).toBe(true);
+            expect(typeof trace.dependencies).toBe('object');
+            expect(trace.summary).toHaveProperty('totalEvents');
+            expect(trace.summary).toHaveProperty('uniqueKeys');
+        });
+
+        it('should include timestamps on all events', async () => {
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            await ctx.assertGrant(capGrant('execute'));
+
+            const trace = extension.exportTrace();
+            expect(trace.events.length).toBeGreaterThan(0);
+
+            for (const event of trace.events) {
+                expect(event.timestamp).toBeInstanceOf(Date);
+            }
+        });
+    });
+
+    describe('zero-burden pattern', () => {
+        it('should capture events without explicit provider changes', async () => {
+            // This test verifies the "zero burden" pattern - providers don't need
+            // to change their code to get baseline audit capture
+            const ctx = createContext();
+            ctx.registerVisitor(extension);
+
+            // Standard context operations
+            await ctx.assertGrant(capGrant('execute'));
+            await ctx.assertGrant(secGrant('API_KEY'));
+            const child = ctx.spawn({ add: [] });
+
+            const trace = extension.exportTrace();
+
+            // All operations should be captured automatically
+            expect(trace.events.length).toBeGreaterThanOrEqual(3);
+            expect(trace.summary.producers).toContain('assertGrant');
+            expect(trace.summary.producers).toContain('spawn');
+        });
+    });
+});
```

</details>

---

### Commit: `9da45cd`

**Message**: docs: update package READMEs for pipeline consistency

```
Author: Shadow Runner
Date: Wed Dec 31 13:04:24 2025 -0700

docs: update package READMEs for pipeline consistency

Updated 5 core package READMEs to reference @mset/pipeline:

@mset/core/README.md:
- Added pipeline exports to Quick Start example
- Added Enterprise Features section with pipeline usage

@mset/audit/README.md:
- Added note about complementary @mset/pipeline system
- Runtime logging vs compile-time state tracking

@mset/context/README.md:
- Added PipelineExtension to Built-in Extensions section
- Shows auto-capture via Observer hooks

@mset/contrib/README.md:
- Added Enterprise Integration section with ToC entry
- Provider guidance for optional state auditing
- When to integrate decision table
- Link to full provider integration guide

@mset/client/README.md:
- Added pipeline to setupDefaults() table
- Added pipeline exports to Layer 2 imports
- Added Pipeline Auditing subsection in Audit section
- Link to enterprise documentation


 packages/client/client/README.md   | 22 ++++++++++++++
 packages/contrib/contrib/README.md | 59 ++++++++++++++++++++++++++++++++++++++
 packages/core/audit/README.md      |  6 ++++
 packages/core/context/README.md    | 22 ++++++++++++++
 packages/core/core/README.md       | 38 ++++++++++++++++++++++++
 5 files changed, 147 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client/README.md b/packages/client/client/README.md
index 57bd014..ef9cfc7 100644
--- a/packages/client/client/README.md
+++ b/packages/client/client/README.md
@@ -103,6 +103,7 @@ setupDefaults();
 | **topology** | Resolves spawn requests via topology graph lookup |
 | **secrets** | Resolves secrets via configured providers |
 | **prod-guard** | Blocks dangerous operations in production |
+| **pipeline** | Compile-time state tracking for enterprise audit |
 
 **When to use:**
 - Application start (main entry point)
@@ -181,6 +182,10 @@ import {
     type AuditEntry, type AuditAction, type AuditTrail,
     AuditCollector, globalAudit, AuditVisitor, createAuditVisitor,
     
+    // Pipeline (enterprise audit - compile-time state tracking)
+    type StateKey, type StateValue, type StateEvent, type AuditTrace,
+    AuditedPipeline, createPipeline, PipelineExtension, createPipelineExtension,
+    
     // Provider building (from @mset/contrib)
     type ProviderDefinition, type MockFactory, type RealFactory,
     defineProvider, ProviderBuilder,
@@ -510,6 +515,23 @@ const json = audit.export(entries);
 // -> JSON string for SIEM integration
 ```
 
+### Pipeline Auditing (Enterprise)
+
+For compile-time state dependency tracking and compliance:
+
+```typescript
+import { createContext, PipelineExtension } from '@mset/client';
+
+const ctx = createContext()
+    .extend(new PipelineExtension());
+
+// All operations captured automatically via visitor hooks
+// Export audit trace for compliance
+const trace = ctx.getExtension<PipelineExtension>('pipeline')?.exportTrace();
+```
+
+> **Full Documentation**: See [Enterprise Pipeline Guide](../../../docs/enterprise/pipeline/README.md) for SOC2/HIPAA mappings and dependency graphs.
+
 ---
 
 ## Error Handling
diff --git a/packages/contrib/contrib/README.md b/packages/contrib/contrib/README.md
index 6e1e5e5..ae1a664 100644
--- a/packages/contrib/contrib/README.md
+++ b/packages/contrib/contrib/README.md
@@ -16,6 +16,7 @@ The contrib package is your **single import** for building MSET providers. It co
 - [Building a Complete Provider](#building-a-complete-provider)
 - [Testing Your Provider](#testing-your-provider)
 - [Publishing Guidelines](#publishing-guidelines)
+- [Enterprise Integration](#enterprise-integration)
 - [Patterns](#patterns)
 - [Pitfalls & Footguns](#pitfalls--footguns)
 
@@ -692,6 +693,64 @@ export const NomadProvider = defineProvider('nomad')
 
 ---
 
+## Enterprise Integration
+
+For enterprise deployments with compliance and audit requirements, providers can optionally participate in state auditing.
+
+### Pipeline Auditing (Optional)
+
+If your provider produces state that other providers consume (IPs, tokens, session IDs), you can capture this for audit trails:
+
+```typescript
+import { defineProvider, type PipelineExtension } from '@mset/contrib';
+
+export const MyProvider = defineProvider('my')
+    .requires(capGrant('execute'))
+    .withAutoMock()
+    .withReal((ctx) => {
+        // Get pipeline extension (optional - may not be present)
+        const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+        
+        return {
+            connect: async (): Promise<string> => {
+                const ip = await resolveIp();
+                
+                // Capture for enterprise audit (no-op if extension not present)
+                pipeline?.set('my:resolved-ip', ip, 'MyProvider');
+                
+                return ip;
+            },
+        };
+    })
+    .build();
+```
+
+### StateRegistry Declaration
+
+Declare your state keys for type safety:
+
+```typescript
+declare module '@mset/types' {
+    interface StateRegistry {
+        'my:resolved-ip': string;
+        'my:session-token': string;
+    }
+}
+```
+
+### When to Integrate
+
+| Scenario | Integrate? |
+|----------|------------|
+| Provider produces values other providers consume | ✅ Yes |
+| Provider has compliance requirements | ✅ Yes |
+| Provider is a simple utility | ❌ No |
+| Provider only consumes, doesn't produce | ❌ No |
+
+> **Full Guide**: See [Provider Integration Guide](../../../docs/enterprise/pipeline/provider-integration.md) for patterns, testing, and best practices.
+
+---
+
 ## Patterns
 
 ### Pattern 1: Provider with Configuration
diff --git a/packages/core/audit/README.md b/packages/core/audit/README.md
index 2d43306..4652d74 100644
--- a/packages/core/audit/README.md
+++ b/packages/core/audit/README.md
@@ -32,6 +32,12 @@ For enterprise adoption, audit is not optional—it's **mandatory**:
 | **Access Control Proof** | Record every grant assertion and secret access |
 | **Debugging** | Trace context lineage and operation flow |
 
+> **Related**: For compile-time state dependency tracking with phantom types, see also [@mset/pipeline](../pipeline/README.md). The two systems complement each other:
+> - **@mset/audit**: Runtime event logging (what happened)
+> - **@mset/pipeline**: Compile-time state flow (what's possible)
+>
+> See the [Enterprise Pipeline Documentation](../../../docs/enterprise/pipeline/README.md) for compliance mappings and integration patterns.
+
 ---
 
 ## Mental Model
diff --git a/packages/core/context/README.md b/packages/core/context/README.md
index 13e5a7e..a6eb3f5 100644
--- a/packages/core/context/README.md
+++ b/packages/core/context/README.md
@@ -343,6 +343,28 @@ const prod = await ctx.spawn('prod');
 // prod.topology = ['jump', 'prod']
 ```
 
+### PipelineExtension (Enterprise)
+
+Provides compile-time state dependency tracking with audit trails:
+
+```typescript
+import { PipelineExtension } from '@mset/pipeline';
+
+const ctx = createContext()
+    .extend(new PipelineExtension());
+
+// Auto-capture events via Observer hooks
+// - Provider attachments (onUse)
+// - Secret resolutions (onSecretResolve)
+// - Grant assertions (onAssertGrant)
+
+// Export audit trace
+const ext = ctx.getExtension<PipelineExtension>('pipeline');
+const trace = ext?.exportTrace();
+```
+
+See [@mset/pipeline](../pipeline/README.md) and [Enterprise Documentation](../../../docs/enterprise/pipeline/README.md) for details.
+
 ---
 
 ## Branded Types
diff --git a/packages/core/core/README.md b/packages/core/core/README.md
index 57a6c09..d1cf3d9 100644
--- a/packages/core/core/README.md
+++ b/packages/core/core/README.md
@@ -42,6 +42,12 @@ import {
     type AuditEvents,
     type NodeTypes,
 
+    // Pipeline (enterprise audit)
+    AuditedPipeline,
+    PipelineExtension,
+    type StateKey,
+    type AuditTrace,
+
     // Errors
     AgentDiagnosticError,
 } from '@mset/core';
@@ -87,6 +93,38 @@ export class MyAuditVisitor implements Observer {
 
 ---
 
+## Enterprise Features
+
+### Pipeline Auditing
+
+For enterprise deployments requiring compliance and audit trails:
+
+```typescript
+import { 
+    AuditedPipeline, 
+    createPipeline,
+    PipelineExtension,
+    type AuditTrace 
+} from '@mset/core';
+
+// Compile-time state tracking
+const pipeline = createPipeline()
+    .set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider');
+
+// Type-safe get (compile error if key not set)
+const ip = pipeline.get('tailscale:device-ip', 'SshProvider');
+
+// Export for compliance
+const trace: AuditTrace = pipeline.exportTrace();
+```
+
+See [Enterprise Pipeline Documentation](../../../docs/enterprise/pipeline/README.md) for:
+- SOC 2, HIPAA, PCI-DSS compliance mappings
+- Dependency graph generation
+- Provider integration guide
+
+---
+
 ## Package Hierarchy
 
 ```
```

</details>

---

### Commit: `10499cc`

**Message**: docs(enterprise): add comprehensive pipeline auditing documentation - Phase 3

```
Author: Shadow Runner
Date: Wed Dec 31 12:58:25 2025 -0700

docs(enterprise): add comprehensive pipeline auditing documentation - Phase 3

Enterprise documentation for @mset/pipeline:

docs/enterprise/README.md
- Enterprise features index

docs/enterprise/pipeline/README.md (500+ lines)
- Executive summary
- Core concepts (phantom types, StateRegistry)
- Automatic vs explicit capture
- Audit trail export
- Dependency graph generation
- Best practices & troubleshooting

docs/enterprise/pipeline/compliance-mapping.md (300+ lines)
- SOC 2 Type II mapping
- HIPAA Security Rule mapping
- ISO 27001 mapping
- PCI DSS mapping
- FedRAMP mapping
- GDPR Article 30/33 mapping
- Compliance report template

docs/enterprise/pipeline/example-audited-deployment.md
- Full runbook with Tailscale→SSH→PCT→Deploy
- Expected output with dependency graph
- StateRegistry declarations

docs/enterprise/pipeline/provider-integration.md
- When to integrate (decision guide)
- Step-by-step integration
- Patterns (lazy access, factory, consumption)
- Testing with mock pipelines
- Checklist for publishing


 docs/enterprise/README.md                          |  56 +++
 docs/enterprise/pipeline/README.md                 | 512 +++++++++++++++++++++
 docs/enterprise/pipeline/compliance-mapping.md     | 299 ++++++++++++
 .../pipeline/example-audited-deployment.md         | 304 ++++++++++++
 docs/enterprise/pipeline/provider-integration.md   | 349 ++++++++++++++
 5 files changed, 1520 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/enterprise/README.md b/docs/enterprise/README.md
new file mode 100644
index 0000000..5569762
--- /dev/null
+++ b/docs/enterprise/README.md
@@ -0,0 +1,56 @@
+# Enterprise Features
+
+> **Governance, compliance, and audit capabilities for regulated environments**
+
+MSET 01 Client provides enterprise-grade features for organizations with compliance, audit, and governance requirements.
+
+---
+
+## Pipeline Auditing
+
+**Compile-time state dependency tracking with audit trails**
+
+Track data flow through your infrastructure operations with:
+
+- **Compile-time safety**: TypeScript prevents accessing unset values
+- **Automatic capture**: Zero-code event logging via context hooks
+- **Dependency graphs**: Know exactly which component produced which value
+- **Compliance export**: JSON format for SOC2, HIPAA, PCI-DSS, and more
+
+### Documentation
+
+| Document | Description |
+|----------|-------------|
+| [Enterprise Guide](pipeline/README.md) | Complete guide to pipeline auditing |
+| [Compliance Mapping](pipeline/compliance-mapping.md) | SOC2, HIPAA, ISO 27001, PCI-DSS, FedRAMP, GDPR |
+| [Example Runbook](pipeline/example-audited-deployment.md) | Full deployment with audit trail |
+| [Provider Integration](pipeline/provider-integration.md) | How providers can participate |
+
+### Quick Start
+
+```typescript
+import { setupDefaults, createContext, PipelineExtension } from '@mset/client';
+
+// Enable auto-wiring
+setupDefaults();
+
+// All operations captured automatically
+const ctx = createContext();
+const ssh = SshProvider.attach(ctx);       // Captured
+await ctx.getSecret('SSH_KEY');            // Captured
+
+// Export audit trail
+const trace = ctx.getExtension<PipelineExtension>('pipeline')?.exportTrace();
+```
+
+---
+
+## Coming Soon
+
+- **Policy Engine**: Declarative authorization policies
+- **Secrets Governance**: Key rotation and access policies
+- **Topology Guardrails**: Environment-aware restrictions
+
+---
+
+*Last updated: 2025-12-31*
diff --git a/docs/enterprise/pipeline/README.md b/docs/enterprise/pipeline/README.md
new file mode 100644
index 0000000..333ae01
--- /dev/null
+++ b/docs/enterprise/pipeline/README.md
@@ -0,0 +1,512 @@
+# Pipeline Auditing: Enterprise Guide
+
+> **Compile-time state dependency tracking for compliance and developer safety**
+
+This guide covers the State Auditing Pipeline feature for enterprise deployments requiring audit trails, dependency tracking, and compliance reporting.
+
+---
+
+## Table of Contents
+
+- [Executive Summary](#executive-summary)
+- [Quick Start](#quick-start)
+- [Core Concepts](#core-concepts)
+- [Automatic vs Explicit Capture](#automatic-vs-explicit-capture)
+- [Audit Trail Export](#audit-trail-export)
+- [Dependency Graph Generation](#dependency-graph-generation)
+- [Compliance Integration](#compliance-integration)
+- [Provider Integration (Opt-In)](#provider-integration-opt-in)
+- [Best Practices](#best-practices)
+- [Troubleshooting](#troubleshooting)
+
+---
+
+## Executive Summary
+
+### What is the Audited Pipeline?
+
+The `AuditedPipeline<A>` is a TypeScript class that provides:
+
+1. **Compile-time safety**: Cannot access values that haven't been set
+2. **Automatic audit trail**: All state changes logged with timestamps
+3. **Dependency graphs**: Know exactly which component produced which value
+4. **Compliance export**: JSON format for SOC2, HIPAA, and other standards
+
+### Why Enterprise Needs This
+
+| Requirement | How Pipeline Addresses It |
+|-------------|---------------------------|
+| **Audit Trail** | Every `set()` and `get()` logged with timestamps |
+| **Data Lineage** | Dependency graph shows producer→consumer |
+| **Evidence** | Auto-capture via context visitor hooks |
+| **Compliance Export** | `exportTrace()` returns structured JSON |
+| **Type Safety** | Compile-time guarantees prevent bugs |
+
+---
+
+## Quick Start
+
+### Zero-Configuration Auto-Capture
+
+```typescript
+import { setupDefaults, createContext } from '@mset/client';
+import { SshProvider } from '@mset/provider-ssh';
+
+// Enable auto-wiring (pipeline registered automatically)
+setupDefaults();
+
+const ctx = createContext();
+
+// All operations captured automatically:
+const ssh = SshProvider.attach(ctx);        // Captured: provider usage
+await ctx.getSecret('SSH_KEY');             // Captured: secret resolution
+await ctx.assertGrant(capGrant('execute')); // Captured: grant assertion
+
+// Export audit trail at any time
+const ext = ctx.getExtension<PipelineExtension>('pipeline');
+const trace = ext?.exportTrace();
+console.log(JSON.stringify(trace, null, 2));
+```
+
+### Explicit State Tracking
+
+```typescript
+import { createPipeline } from '@mset/client';
+
+// Create a pipeline for explicit state
+const pipeline = createPipeline()
+    .set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider')
+    .set('ssh:host-fingerprint', 'SHA256:abc...', 'SshProvider');
+
+// Type-safe get (compile error if key not set)
+const ip = pipeline.get('tailscale:device-ip', 'DeploymentStep');
+
+// Export trace
+const trace = pipeline.exportTrace();
+```
+
+---
+
+## Core Concepts
+
+### Phantom Type Tracking
+
+The `AuditedPipeline<Available>` uses TypeScript's type system to track which keys have been set:
+
+```typescript
+// Empty pipeline - A is `never`
+const p1 = createPipeline();  // AuditedPipeline<never>
+
+// After set - A expands to include 'tailscale:device-ip'
+const p2 = p1.set('tailscale:device-ip', '100.64.0.1', 'Provider');
+// Type is: AuditedPipeline<'tailscale:device-ip'>
+
+// Type-safe get - only works because key is in A
+const ip = p2.get('tailscale:device-ip', 'Consumer');  // ✅ Works
+
+// Compile error - key not in A
+const session = p1.get('ssh:session', 'Consumer');  // ❌ Type error!
+```
+
+### StateRegistry Module Augmentation
+
+Providers declare their state keys via TypeScript module augmentation:
+
+```typescript
+// In your provider or global types
+declare module '@mset/types' {
+    interface StateRegistry {
+        'tailscale:device-ip': string;
+        'tailscale:auth-key': string;
+        'ssh:session': { host: string; port: number };
+        'deployment:result': { success: boolean; logs: string[] };
+    }
+}
+```
+
+This enables:
+- Type-safe `set()` with correct value types
+- Type-safe `get()` with proper return types
+- IDE autocomplete for all registered keys
+
+### Event Types
+
+Every pipeline operation creates an event:
+
+| Event Type | When | Data |
+|------------|------|------|
+| `VALUE_SET` | `pipeline.set()` called | key, value, source, timestamp |
+| `VALUE_READ` | `pipeline.get()` called | key, consumer, timestamp |
+| `TRANSFORMATION` | Complex transforms | inputs, output, transformer |
+
+---
+
+## Automatic vs Explicit Capture
+
+### Automatic Capture (Zero Burden)
+
+When using `PipelineExtension` as a context extension, events are captured automatically via `Observer` hooks:
+
+| Context Operation | Captured As |
+|-------------------|-------------|
+| `ctx.assertGrant(grant)` | `_internal:grant:...` |
+| `SshProvider.attach(ctx)` | `_internal:provider:ssh` |
+| `ctx.getSecret('KEY')` | `_internal:secret:KEY` |
+| `ctx.spawn(...)` | `_internal:spawn:childId` |
+| `ctx.close()` | `_internal:close:contextId` |
+
+**This requires zero changes to existing code.**
+
+### Explicit Capture (Opt-In Enhancement)
+
+For custom state that providers produce, use explicit `set()`/`get()`:
+
+```typescript
+// Provider implementation
+export const TailscaleProvider = defineProvider('tailscale')
+    .requires(capGrant('execute'))
+    .withAutoMock()
+    .withReal((ctx) => ({
+        getDeviceIp: async () => {
+            const ip = await fetchTailscaleIp();
+            
+            // Opt-in: capture for audit
+            const ext = ctx.getExtension<PipelineExtension>('pipeline');
+            ext?.getPipeline().set('tailscale:device-ip', ip, 'TailscaleProvider');
+            
+            return ip;
+        },
+    }))
+    .build();
+```
+
+---
+
+## Audit Trail Export
+
+### Export Format
+
+```typescript
+const trace = pipeline.exportTrace();
+```
+
+Returns:
+
+```typescript
+interface AuditTrace {
+    events: StateEvent[];
+    dependencies: Record<string, string[]>;
+    summary: {
+        totalEvents: number;
+        uniqueKeys: number;
+        producers: string[];
+        consumers: string[];
+    };
+}
+```
+
+### Example Output
+
+```json
+{
+    "events": [
+        {
+            "type": "VALUE_SET",
+            "key": "tailscale:device-ip",
+            "value": "100.64.0.1",
+            "source": "TailscaleProvider",
+            "timestamp": "2025-12-31T12:00:00.000Z"
+        },
+        {
+            "type": "VALUE_READ",
+            "key": "tailscale:device-ip",
+            "consumer": "SshProvider",
+            "timestamp": "2025-12-31T12:00:01.000Z"
+        }
+    ],
+    "dependencies": {
+        "SshProvider": ["TailscaleProvider"]
+    },
+    "summary": {
+        "totalEvents": 2,
+        "uniqueKeys": 1,
+        "producers": ["TailscaleProvider"],
+        "consumers": ["SshProvider"]
+    }
+}
+```
+
+### JSON Serialization
+
+For persistence or logging:
+
+```typescript
+const json = JSON.stringify(pipeline.toJSON(), null, 2);
+```
+
+---
+
+## Dependency Graph Generation
+
+The pipeline automatically builds a dependency graph from read/write patterns:
+
+```typescript
+const pipeline = createPipeline()
+    .set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider')
+    .set('tailscale:auth-key', 'tskey-xxx', 'ConfigLoader');
+
+// SshProvider reads device-ip
+pipeline.get('tailscale:device-ip', 'SshProvider');
+
+// DeploymentStep reads both
+pipeline.get('tailscale:device-ip', 'DeploymentStep');
+pipeline.get('tailscale:auth-key', 'DeploymentStep');
+
+const trace = pipeline.exportTrace();
+
+console.log(trace.dependencies);
+// {
+//   "SshProvider": ["TailscaleProvider"],
+//   "DeploymentStep": ["TailscaleProvider", "ConfigLoader"]
+// }
+```
+
+### Visualization
+
+Export dependencies for visualization tools:
+
+```typescript
+// Generate Mermaid diagram
+function toMermaid(deps: Record<string, string[]>): string {
+    const lines = ['graph LR'];
+    for (const [consumer, producers] of Object.entries(deps)) {
+        for (const producer of producers) {
+            lines.push(`    ${producer} --> ${consumer}`);
+        }
+    }
+    return lines.join('\n');
+}
+
+console.log(toMermaid(trace.dependencies));
+// graph LR
+//     TailscaleProvider --> SshProvider
+//     TailscaleProvider --> DeploymentStep
+//     ConfigLoader --> DeploymentStep
+```
+
+---
+
+## Compliance Integration
+
+### SOC2 Mapping
+
+| SOC2 Requirement | Pipeline Feature |
+|------------------|------------------|
+| CC6.1 - Logical Access | Grant assertions captured |
+| CC7.1 - System Operations | All operations timestamped |
+| CC7.2 - Change Management | State changes with sources |
+| CC8.1 - Infrastructure | Dependency graph for data flow |
+
+### HIPAA Mapping
+
+| HIPAA Requirement | Pipeline Feature |
+|-------------------|------------------|
+| §164.312(b) - Audit Controls | Complete event log |
+| §164.312(c) - Integrity Controls | Immutable event recording |
+| §164.312(d) - Authentication | Source tracking on every set |
+
+### Export for Compliance Tools
+
+```typescript
+// Export for SIEM integration
+const auditLog = pipeline.exportTrace().events.map(event => ({
+    timestamp: event.timestamp.toISOString(),
+    action: event.type,
+    details: event,
+    component: 'mset-pipeline',
+}));
+
+// Send to compliance system
+await complianceClient.ingest(auditLog);
+```
+
+---
+
+## Provider Integration (Opt-In)
+
+### When to Use Explicit State
+
+Use explicit `set()`/`get()` when your provider:
+
+1. **Produces values** other providers consume (e.g., IP addresses, tokens)
+2. **Needs audit trail** for its specific operations
+3. **Has compliance requirements** for its domain
+
+### Step-by-Step Integration
+
+#### 1. Declare StateRegistry Keys
+
+```typescript
+// src/types.ts
+declare module '@mset/types' {
+    interface StateRegistry {
+        'myservice:auth-token': string;
+        'myservice:connection-id': string;
+    }
+}
+```
+
+#### 2. Set Values in Provider
+
+```typescript
+// src/provider.ts
+import { defineProvider, PipelineExtension } from '@mset/contrib';
+
+export const MyServiceProvider = defineProvider('myservice')
+    .requires(capGrant('execute'), secGrant('API_KEY'))
+    .withAutoMock()
+    .withReal((ctx) => {
+        // Get pipeline extension (may not be present)
+        const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+        
+        return {
+            connect: async () => {
+                const token = await authenticate();
+                
+                // Capture for audit (if extension present)
+                pipeline?.set('myservice:auth-token', token, 'MyServiceProvider');
+                
+                return token;
+            },
+        };
+    })
+    .build();
+```
+
+#### 3. Consume Values in Other Providers
+
+```typescript
+// Another provider that depends on myservice
+const downstream = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+const token = downstream?.get('myservice:auth-token', 'DownstreamProvider');
+```
+
+---
+
+## Best Practices
+
+### 1. Use Consistent Key Naming
+
+```typescript
+// ✅ Good: namespaced, descriptive
+'tailscale:device-ip'
+'ssh:host-fingerprint'
+'deployment:result'
+
+// ❌ Bad: ambiguous, no namespace
+'ip'
+'result'
+'key'
+```
+
+### 2. Always Specify Source/Consumer
+
+```typescript
+// ✅ Good: traceable
+pipeline.set('value', data, 'MyProviderName');
+pipeline.get('value', 'ConsumerStepName');
+
+// ❌ Bad: anonymous
+pipeline.set('value', data, 'unknown');
+pipeline.get('value', '');
+```
+
+### 3. Export Traces at Boundaries
+
+```typescript
+// Export at the end of each runbook/operation
+try {
+    await runDeployment(ctx);
+} finally {
+    const trace = ctx.getExtension<PipelineExtension>('pipeline')?.exportTrace();
+    await auditLogger.log(trace);
```

</details>

---

### Commit: `f92c912`

**Message**: feat(client): wire @mset/pipeline into core and client facades - Phase 2

```
Author: Shadow Runner
Date: Wed Dec 31 12:50:25 2025 -0700

feat(client): wire @mset/pipeline into core and client facades - Phase 2

@mset/core:
- Added Pipeline System section to exports
- Re-exports: StateKey, AuditedPipeline, PipelineExtension, etc.
- Added @mset/pipeline dependency

@mset/client:
- Added pipeline to setupDefaults() for auto-wiring
- Added Layer 2 exports for enterprise users
- Added @mset/pipeline dependency

Auto-wiring now available:
setupDefaults() registers pipeline extension automatically


 packages/client/client/package.json |  3 ++-
 packages/client/client/src/index.ts | 11 +++++++++++
 packages/core/core/package.json     |  3 ++-
 packages/core/core/src/index.ts     | 22 ++++++++++++++++++++++
 4 files changed, 37 insertions(+), 2 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client/package.json b/packages/client/client/package.json
index 98b8471..9a286cc 100644
--- a/packages/client/client/package.json
+++ b/packages/client/client/package.json
@@ -30,7 +30,8 @@
         "@mset/extension-registry": "workspace:*",
         "@mset/client-fluent": "workspace:*",
         "@mset/spawn": "workspace:*",
-        "@mset/provider-core": "workspace:*"
+        "@mset/provider-core": "workspace:*",
+        "@mset/pipeline": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3"
diff --git a/packages/client/client/src/index.ts b/packages/client/client/src/index.ts
index d26dbc4..2ed0dec 100644
--- a/packages/client/client/src/index.ts
+++ b/packages/client/client/src/index.ts
@@ -63,6 +63,13 @@ export function setupDefaults(): void {
         package: '@mset/prod-guard',
         handles: ['beforeUse'],
     });
+
+    registerExtension({
+        name: 'pipeline',
+        description: 'Compile-time state dependency tracking for enterprise audit',
+        package: '@mset/pipeline',
+        handles: ['audit'],
+    });
 }
 
 
@@ -128,6 +135,10 @@ export { AuditCollector, globalAudit, AuditVisitor, createAuditVisitor } from '@
 export type { ProviderDefinition, MockFactory, RealFactory } from '@mset/contrib';
 export { defineProvider, ProviderBuilder, authorize, authorizeMock, authorizeDryRun } from '@mset/contrib';
 
+// Pipeline (enterprise audit - compile-time state tracking)
+export type { StateKey, StateValue, StateEvent, AuditTrace } from '@mset/pipeline';
+export { AuditedPipeline, createPipeline, PipelineExtension, createPipelineExtension } from '@mset/pipeline';
+
 // ============================================================================
 // Layer 3: Agent-First Ergonomics
 // ============================================================================
diff --git a/packages/core/core/package.json b/packages/core/core/package.json
index 5e8855a..cf6dab9 100644
--- a/packages/core/core/package.json
+++ b/packages/core/core/package.json
@@ -26,7 +26,8 @@
         "@mset/executor": "workspace:*",
         "@mset/types": "workspace:*",
         "@mset/audit": "workspace:*",
-        "@mset/agent-errors": "workspace:*"
+        "@mset/agent-errors": "workspace:*",
+        "@mset/pipeline": "workspace:*"
     },
     "devDependencies": {
         "tsup": "^8.3.5",
diff --git a/packages/core/core/src/index.ts b/packages/core/core/src/index.ts
index 2135844..d4ba52e 100644
--- a/packages/core/core/src/index.ts
+++ b/packages/core/core/src/index.ts
@@ -149,3 +149,25 @@ export {
     AgentDiagnosticError,
     type AgentDiagnostics,
 } from '@mset/agent-errors';
+
+// =============================================================================
+// Pipeline System (from @mset/pipeline)
+// Compile-time state dependency tracking for enterprise audit.
+// =============================================================================
+
+export type {
+    StateKey,
+    StateValue,
+    StateEvent,
+    ValueSetEvent,
+    ValueReadEvent,
+    TransformationEvent,
+    AuditTrace,
+} from '@mset/pipeline';
+
+export {
+    AuditedPipeline,
+    createPipeline,
+    PipelineExtension,
+    createPipelineExtension,
+} from '@mset/pipeline';
```

</details>

---

### Commit: `2aabd9b`

**Message**: feat(pipeline): add @mset/pipeline package - Phase 1 implementation

```
Author: Shadow Runner
Date: Wed Dec 31 12:46:15 2025 -0700

feat(pipeline): add @mset/pipeline package - Phase 1 implementation

AuditedPipeline<A> with phantom type tracking for compile-time safety:
- set() expands Available type parameter
- get() requires key in Available (compile error otherwise)
- Automatic dependency graph generation
- JSON export for compliance

PipelineExtension with auto-capture:
- Implements Observer for automatic event capture
- Zero burden on providers for baseline audit
- Opt-in explicit API for custom state

Files:
- src/state-registry.ts: Module augmentation for StateRegistry
- src/state-events.ts: VALUE_SET/VALUE_READ/TRANSFORMATION events
- src/audited-pipeline.ts: Core class with phantom types
- src/extension.ts: Auto-wiring extension
- tests/audited-pipeline.test.ts: 12 test cases


 packages/core/pipeline/README.md                   |  76 ++++++++
 packages/core/pipeline/package.json                |  35 ++++
 packages/core/pipeline/src/audited-pipeline.ts     | 200 +++++++++++++++++++++
 packages/core/pipeline/src/extension.ts            | 174 ++++++++++++++++++
 packages/core/pipeline/src/index.ts                |  54 ++++++
 packages/core/pipeline/src/state-events.ts         |  62 +++++++
 packages/core/pipeline/src/state-registry.ts       |  40 +++++
 .../core/pipeline/tests/audited-pipeline.test.ts   | 131 ++++++++++++++
 packages/core/pipeline/tsconfig.json               |  15 ++
 packages/core/pipeline/tsup.config.ts              |   9 +
 10 files changed, 796 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/core/pipeline/README.md b/packages/core/pipeline/README.md
new file mode 100644
index 0000000..4f60d90
--- /dev/null
+++ b/packages/core/pipeline/README.md
@@ -0,0 +1,76 @@
+# @mset/pipeline
+
+> Compile-time state dependency tracking with audit trails
+
+This package provides the `AuditedPipeline<A>` class for tracking state dependencies at compile time, enabling enterprise audit requirements and developer safety.
+
+## Quick Start
+
+```typescript
+import { createPipeline and PipelineExtension } from '@mset/pipeline';
+
+// Create a pipeline
+const pipeline = createPipeline()
+    .set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider');
+
+// Type-safe get (compile error if key not set)
+const ip = pipeline.get('tailscale:device-ip', 'SshProvider');
+
+// Export audit trace
+const trace = pipeline.exportTrace();
+console.log(trace.dependencies);
+// { SshProvider: ['TailscaleProvider'] }
+```
+
+## Zero-Burden Auto-Capture
+
+When used as a context extension, events are captured automatically:
+
+```typescript
+import { createContext } from '@mset/context';
+import { PipelineExtension } from '@mset/pipeline';
+
+const ctx = createContext()
+    .extend(new PipelineExtension());
+
+// All these are captured automatically:
+const ssh = SshProvider.attach(ctx);      // Provider usage captured
+await ctx.getSecret('SSH_KEY');           // Secret resolution captured
+await ctx.assertGrant(capGrant('execute')); // Grant assertion captured
+```
+
+## Opt-In Custom State
+
+Providers can explicitly track custom state:
+
+```typescript
+// 1. Declare state keys
+declare module '@mset/types' {
+    interface StateRegistry {
+        'tailscale:device-ip': string;
+    }
+}
+
+// 2. Set state in provider
+const ext = ctx.getExtension<PipelineExtension>('pipeline');
+ext?.getPipeline().set('tailscale:device-ip', ip, 'TailscaleProvider');
+```
+
+## API Reference
+
+| Export | Purpose |
+|--------|---------|
+| `AuditedPipeline<A>` | Core class with phantom type tracking |
+| `createPipeline()` | Factory for empty pipeline |
+| `PipelineExtension` | Context extension with auto-capture |
+| `createPipelineExtension()` | Factory for extension |
+| `StateKey` | Union of all registered state keys |
+| `StateValue<K>` | Value type for a specific key |
+| `AuditTrace` | Export format for compliance |
+
+## Enterprise Value
+
+- **Compile-time safety**: Can't read unset values
+- **Dependency graphs**: Auto-generated from read/write
+- **Audit trails**: JSON export for compliance
+- **SOC2/HIPAA**: Evidence capture for regulated environments
diff --git a/packages/core/pipeline/package.json b/packages/core/pipeline/package.json
new file mode 100644
index 0000000..d131665
--- /dev/null
+++ b/packages/core/pipeline/package.json
@@ -0,0 +1,35 @@
+{
+    "name": "@mset/pipeline",
+    "version": "0.1.0",
+    "description": "Compile-time state dependency tracking with audit trails",
+    "type": "module",
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "exports": {
+        ".": "./dist/index.js"
+    },
+    "scripts": {
+        "build": "tsup",
+        "test": "vitest run",
+        "test:watch": "vitest"
+    },
+    "dependencies": {
+        "@mset/types": "workspace:*",
+        "@mset/grants": "workspace:*",
+        "@mset/context": "workspace:*",
+        "@mset/audit": "workspace:*"
+    },
+    "devDependencies": {
+        "tsup": "^8.0.0",
+        "typescript": "^5.3.0",
+        "vitest": "^1.0.0"
+    },
+    "keywords": [
+        "mset",
+        "audit",
+        "pipeline",
+        "state-tracking",
+        "enterprise"
+    ],
+    "license": "MIT"
+}
\ No newline at end of file
diff --git a/packages/core/pipeline/src/audited-pipeline.ts b/packages/core/pipeline/src/audited-pipeline.ts
new file mode 100644
index 0000000..9f50625
--- /dev/null
+++ b/packages/core/pipeline/src/audited-pipeline.ts
@@ -0,0 +1,200 @@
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
diff --git a/packages/core/pipeline/src/extension.ts b/packages/core/pipeline/src/extension.ts
new file mode 100644
index 0000000..7cf72cb
--- /dev/null
+++ b/packages/core/pipeline/src/extension.ts
@@ -0,0 +1,174 @@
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
+     * Capture context closure.
+     */
+    onClose(contextId: string): void {
+        this.pipeline.set(
+            `_internal:close:${contextId}` as any,
+            { timestamp: new Date() } as any,
+            'close'
+        );
+    }
+
+    /**
+     * Capture secret resolution.
+     */
+    onSecretResolve(contextId: string, key: string): void {
+        this.contextId = contextId;
+        this.pipeline.set(
+            `_internal:secret:${key}` as any,
+            { resolved: true, timestamp: new Date() } as any,
+            'SecretsExtension'
+        );
+    }
+
+    // =========================================================================
+    // Explicit State API (Opt-In)
+    // =========================================================================
+
+    /**
+     * Get the pipeline for explicit state operations.
+     * 
+     * @example
+     * const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+     * pipeline?.set('tailscale:device-ip', ip, 'TailscaleProvider');
+     */
+    getPipeline<A extends StateKey = never>(): AuditedPipeline<A> {
+        return this.pipeline as AuditedPipeline<A>;
+    }
+
+    /**
+     * Export the audit trace.
+     */
+    exportTrace(): AuditTrace {
+        return this.pipeline.exportTrace();
+    }
+
+    /**
+     * Create an extension for a child context.
+     * Inherits the pipeline state.
+     */
+    createChildExtension(): PipelineExtension {
```

</details>

---

### Commit: `f427a8b`

**Message**: docs(provider-docker-compose): add comprehensive container orchestration guide

```
Author: Shadow Runner
Date: Tue Dec 30 21:06:20 2025 -0700

docs(provider-docker-compose): add comprehensive container orchestration guide

Create exceptional README for @mset/provider-docker-compose:

Why This Provider:
- Type-safe Docker Compose operations
- Consistent interface for mock and real execution
- Platform-aware with platGrant('linux')

DockerComposeAPI Interface:
- up: Start containers with build/recreate options
- down: Stop with volume/image cleanup
- restart: Service restart
- ps: List containers
- logs: View with tail/timestamps
- exec: Run commands in containers
- build: Build images with cache options
- pull: Pull images

Options Types:
- DockerComposeUpOptions (forceRecreate, build, env, services)
- DockerComposeDownOptions (removeOrphans, volumes, rmi)
- DockerComposeLogsOptions (tail, follow, timestamps)
- DockerComposeBuildOptions (noCache, pull)

Mock Implementation:
- Realistic ps output with multiple services
- Sample logs output
- Command echo in mock mode

Module Augmentation:
- docker-compose:up, docker-compose:down, docker-compose:exec

Patterns:
- Blue-green deployment
- Development workflow
- Database migration
- Service health check
- Rolling restart
- Remote compose with SSH

Pitfalls:
- workDir requirements
- String return values
- exec requires running container
- Platform grant required
- No TTY for exec
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-docker-compose/README.md b/packages/providers/provider-docker-compose/README.md
new file mode 100644
index 0000000..a9e5b0d
--- /dev/null
+++ b/packages/providers/provider-docker-compose/README.md
@@ -0,0 +1,700 @@
+# @mset/provider-docker-compose
+
+> **Container orchestration with Docker Compose**
+
+The Docker Compose provider delivers a **complete interface** for managing multi-container applications. It wraps all common `docker compose` commands with type-safe options and consistent error handling.
+
+## Table of Contents
+
+- [Why This Provider?](#why-this-provider)
+- [Quick Start](#quick-start)
+- [The DockerComposeProvider](#the-dockercomposeprovider)
+- [DockerComposeAPI Interface](#dockercomposeapi-interface)
+- [Stack Lifecycle](#stack-lifecycle)
+- [Container Operations](#container-operations)
+- [Image Operations](#image-operations)
+- [Execution](#execution)
+- [Mock Implementation](#mock-implementation)
+- [Module Augmentation](#module-augmentation)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Why This Provider?
+
+Docker Compose is the standard for multi-container development and deployment. This provider gives you:
+
+| Feature | Benefit |
+|---------|---------|
+| **Type-safe options** | IDE autocomplete for all flags |
+| **Consistent interface** | Same API for mock and real execution |
+| **Error handling** | Throws on non-zero exit codes |
+| **Platform-aware** | Requires `platGrant('linux')` |
+| **Audit integration** | Automatic event logging |
+
+```typescript
+const compose = DockerComposeProvider.attach(ctx);
+
+// Start your stack
+await compose.up('/app/stack', { build: true });
+
+// Check status
+console.log(await compose.ps('/app/stack'));
+
+// Clean up
+await compose.down('/app/stack', { volumes: true });
+```
+
+---
+
+## Quick Start
+
+### Basic Usage
+
+```typescript
+import { createContext, capGrant, platGrant } from '@mset/client';
+import { DockerComposeProvider } from '@mset/provider-docker-compose';
+
+const ctx = createContext()
+    .assertGrant(capGrant('execute'))
+    .assertGrant(platGrant('linux'));
+
+const compose = DockerComposeProvider.attach(ctx);
+
+// Deploy a stack
+await compose.up('/home/deploy/myapp');
+
+// View logs
+const logs = await compose.logs('/home/deploy/myapp', 'web');
+console.log(logs);
+```
+
+### With SSH (Remote Deployment)
+
+```typescript
+import { mset } from '@mset/client';
+
+// Deploy to remote server
+const result = await mset()
+    .vault()
+    .ssh('docker-host', { keySecret: 'DEPLOY_KEY' })
+    .exec('cd /app && docker compose up -d --build');
+```
+
+---
+
+## The DockerComposeProvider
+
+The provider is built using the `defineProvider` pattern:
+
+```typescript
+export const DockerComposeProvider = defineProvider('docker-compose')
+    .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
+    .withAutoMock({ overrides: { ... } })
+    .withReal((ctx): DockerComposeAPI => ({ ... }))
+    .build();
+```
+
+### Required Grants
+
+| Grant | Purpose |
+|-------|---------|
+| `capGrant('execute')` | Permission to run commands |
+| `platGrant('linux')` | Requires Linux platform |
+
+---
+
+## DockerComposeAPI Interface
+
+The provider exposes a comprehensive API:
+
+```typescript
+interface DockerComposeAPI {
+    // Stack Lifecycle
+    up(workDir: string, options?: DockerComposeUpOptions): Promise<string>;
+    down(workDir: string, options?: DockerComposeDownOptions): Promise<string>;
+    restart(workDir: string, service?: string): Promise<string>;
+    
+    // Container Operations
+    ps(workDir: string): Promise<string>;
+    logs(workDir: string, service?: string, options?: DockerComposeLogsOptions): Promise<string>;
+    exec(workDir: string, service: string, command: string): Promise<string>;
+    
+    // Image Operations
+    build(workDir: string, service?: string, options?: DockerComposeBuildOptions): Promise<string>;
+    pull(workDir: string, service?: string): Promise<string>;
+}
+```
+
+**Important**: All methods require a `workDir` containing `docker-compose.yml`.
+
+---
+
+## Stack Lifecycle
+
+### up
+
+Start containers with `docker compose up -d`:
+
+```typescript
+// Start all services
+await compose.up('/app/stack');
+
+// With build
+await compose.up('/app/stack', { build: true });
+
+// Force recreate
+await compose.up('/app/stack', { forceRecreate: true });
+
+// Start specific services only
+await compose.up('/app/stack', { services: ['web', 'db'] });
+
+// With environment variables
+await compose.up('/app/stack', {
+    env: { NODE_ENV: 'production' },
+});
+```
+
+### DockerComposeUpOptions
+
+```typescript
+interface DockerComposeUpOptions {
+    forceRecreate?: boolean;          // --force-recreate
+    build?: boolean;                   // --build
+    env?: Record<string, string>;      // Environment variables
+    services?: string[];               // Specific services
+}
+```
+
+---
+
+### down
+
+Stop and remove containers with `docker compose down`:
+
+```typescript
+// Stop all services
+await compose.down('/app/stack');
+
+// Remove volumes too
+await compose.down('/app/stack', { volumes: true });
+
+// Remove images
+await compose.down('/app/stack', { rmi: 'local' });
+
+// Full cleanup
+await compose.down('/app/stack', {
+    volumes: true,
+    removeOrphans: true,
+    rmi: 'all',
+});
+```
+
+### DockerComposeDownOptions
+
+```typescript
+interface DockerComposeDownOptions {
+    removeOrphans?: boolean;           // --remove-orphans
+    volumes?: boolean;                 // --volumes
+    rmi?: 'local' | 'all';            // --rmi local|all
+}
+```
+
+---
+
+### restart
+
+Restart containers:
+
+```typescript
+// Restart all services
+await compose.restart('/app/stack');
+
+// Restart specific service
+await compose.restart('/app/stack', 'web');
+```
+
+---
+
+## Container Operations
+
+### ps
+
+List containers:
+
+```typescript
+const status = await compose.ps('/app/stack');
+console.log(status);
+// NAME                COMMAND             SERVICE    STATUS    PORTS
+// app-web-1           "nginx -g ..."      web        Up        0.0.0.0:80->80/tcp
+// app-db-1            "postgres ..."      db         Up        5432/tcp
+```
+
+---
+
+### logs
+
+View container logs:
+
+```typescript
+// All services
+const logs = await compose.logs('/app/stack');
+
+// Specific service
+const webLogs = await compose.logs('/app/stack', 'web');
+
+// With options
+const logs = await compose.logs('/app/stack', 'web', {
+    tail: 100,           // Last 100 lines
+    timestamps: true,    // Show timestamps
+});
+```
+
+### DockerComposeLogsOptions
+
+```typescript
+interface DockerComposeLogsOptions {
+    tail?: number;         // --tail N
+    follow?: boolean;      // --follow (not recommended for non-interactive)
+    timestamps?: boolean;  // --timestamps
+}
+```
+
+---
+
+### exec
+
+Execute command in a running container:
+
+```typescript
+// Run a command
+const result = await compose.exec('/app/stack', 'web', 'nginx -t');
+
+// Database migration
+await compose.exec('/app/stack', 'app', 'npm run migrate');
+
+// Shell command
+const output = await compose.exec('/app/stack', 'db', 'psql -U postgres -c "SELECT 1"');
+```
+
+**Note**: Uses `-T` flag (no TTY) for non-interactive execution.
+
+---
+
+## Image Operations
+
+### build
+
+Build images:
+
+```typescript
+// Build all services
+await compose.build('/app/stack');
+
+// Build specific service
+await compose.build('/app/stack', 'web');
+
+// Build without cache
+await compose.build('/app/stack', 'web', { noCache: true });
+
+// Always pull base images
+await compose.build('/app/stack', undefined, { pull: true });
+```
+
+### DockerComposeBuildOptions
+
+```typescript
+interface DockerComposeBuildOptions {
+    noCache?: boolean;     // --no-cache
+    pull?: boolean;        // --pull
+}
+```
+
+---
+
+### pull
+
+Pull images:
+
+```typescript
+// Pull all images
+await compose.pull('/app/stack');
+
+// Pull specific service
+await compose.pull('/app/stack', 'web');
+```
+
+---
+
+## Mock Implementation
+
+The provider uses `withAutoMock` with realistic overrides:
+
+### Mock PS Output
+
+```
+NAME                COMMAND             SERVICE    STATUS    PORTS
+app-web-1           "nginx -g ..."      web        Up        0.0.0.0:80->80/tcp
+app-db-1            "postgres ..."      db         Up        5432/tcp
+app-redis-1         "redis-server"      redis      Up        6379/tcp
+```
+
+### Mock Logs Output
+
+```
+web-1    | [2024-01-01 12:00:00] Server started on port 80
+web-1    | [2024-01-01 12:00:01] Ready to accept connections
+db-1     | [2024-01-01 12:00:00] PostgreSQL started
+```
+
+### Testing Pattern
+
+```typescript
+import { describe, it, expect } from 'vitest';
+import { DockerComposeProvider } from '@mset/provider-docker-compose';
+
+describe('DockerComposeProvider', () => {
+    it('returns mock ps output', async () => {
+        const compose = DockerComposeProvider.createMock();
+        
+        const output = await compose.ps('/app/stack');
+        
+        expect(output).toContain('web');
+        expect(output).toContain('Up');
+    });
+    
+    it('mocks up command', async () => {
+        const compose = DockerComposeProvider.createMock();
+        
+        const output = await compose.up('/app/stack', { build: true });
+        
+        expect(output).toContain('[MOCK]');
+        expect(output).toContain('--build');
+    });
+});
+```
+
+---
+
+## Module Augmentation
+
+The provider extends `@mset/types` with Docker Compose audit events:
+
+```typescript
+declare module '@mset/types' {
+    interface AuditEvents {
+        'docker-compose:up': { workDir: string; services?: string[] };
+        'docker-compose:down': { workDir: string; volumes?: boolean };
+        'docker-compose:exec': { workDir: string; service: string; command: string };
+    }
+}
+```
+
+### Using in Audit
+
+```typescript
+import { AuditCollector } from '@mset/client';
+import '@mset/provider-docker-compose';  // Load augmentation
+
+const audit = new AuditCollector();
+
+// Events are automatically tracked
+audit.record('docker-compose:up', ctx.id, {
+    workDir: '/app/stack',
+    services: ['web', 'db'],
+});
+```
+
+---
+
+## Patterns
+
+### Pattern 1: Blue-Green Deployment
+
+```typescript
+async function blueGreenDeploy(compose: DockerComposeAPI, appDir: string) {
+    const blueDir = `${appDir}/blue`;
+    const greenDir = `${appDir}/green`;
+    
+    // Determine active environment
+    const blueStatus = await compose.ps(blueDir);
+    const isBlueActive = blueStatus.includes('Up');
+    
+    const inactiveDir = isBlueActive ? greenDir : blueDir;
+    const activeDir = isBlueActive ? blueDir : greenDir;
+    
+    // Deploy to inactive
+    console.log('Building new version...');
+    await compose.build(inactiveDir, undefined, { pull: true });
+    await compose.up(inactiveDir);
+    
+    // Verify health
+    console.log('Verifying health...');
+    await compose.exec(inactiveDir, 'web', 'curl -f http://localhost/health');
+    
+    // Switch (update load balancer)
+    console.log('Switching traffic...');
+    // ... load balancer update here
+    
+    // Stop old
+    console.log('Stopping old version...');
+    await compose.down(activeDir);
+}
+```
+
+### Pattern 2: Development Workflow
+
+```typescript
+async function devUp(compose: DockerComposeAPI, projectDir: string) {
+    console.log('Starting development environment...');
+    
+    // Start with build
+    await compose.up(projectDir, {
+        build: true,
+        forceRecreate: true,
+    });
+    
+    // Show status
+    console.log('\nServices:');
+    console.log(await compose.ps(projectDir));
+    
+    // Show logs
+    console.log('\nRecent logs:');
+    console.log(await compose.logs(projectDir, undefined, { tail: 20 }));
+}
+
+async function devDown(compose: DockerComposeAPI, projectDir: string) {
+    console.log('Cleaning up development environment...');
+    
+    await compose.down(projectDir, {
+        volumes: true,
+        removeOrphans: true,
+    });
+    
+    console.log('Done!');
+}
+```
+
+### Pattern 3: Database Migration
+
+```typescript
+async function runMigrations(
+    compose: DockerComposeAPI,
+    workDir: string
+): Promise<void> {
+    console.log('Running database migrations...');
+    
+    // Ensure db is running
+    await compose.up(workDir, { services: ['db'] });
+    
+    // Wait for db to be ready
+    let ready = false;
+    for (let i = 0; i < 30; i++) {
```

</details>

---

### Commit: `c017ee6`

**Message**: feat(executor): implement handler registry, decompose God Executor

```
Author: Shadow Runner
Date: Tue Dec 30 10:01:25 2025 -0700

feat(executor): implement handler registry, decompose God Executor

- Add IExecutionHandler interface for pluggable execution handlers
- Add ExecutionHandlerRegistry for runtime handler registration
- Extract SSH, LXC, Docker, Tailscale, Local handlers
- Auto-register built-in handlers via handlers/index.ts
- Delete hardcoded connection method logic from RealExecutor
- Export handler types and registry from main index


 packages/executor/src/handler-registry.ts          | 54 +++++++++++++++++++
 packages/executor/src/handler.ts                   | 36 +++++++++++++
 packages/executor/src/handlers/docker-handler.ts   | 35 ++++++++++++
 packages/executor/src/handlers/index.ts            | 26 +++++++++
 packages/executor/src/handlers/local-handler.ts    | 24 +++++++++
 packages/executor/src/handlers/lxc-handler.ts      | 35 ++++++++++++
 packages/executor/src/handlers/ssh-handler.ts      | 37 +++++++++++++
 .../executor/src/handlers/tailscale-handler.ts     | 30 +++++++++++
 packages/executor/src/index.ts                     |  5 ++
 packages/executor/src/real/executor.ts             | 63 ++++++++++------------
 10 files changed, 310 insertions(+), 35 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/executor/src/handler-registry.ts b/packages/executor/src/handler-registry.ts
new file mode 100644
index 0000000..89206cb
--- /dev/null
+++ b/packages/executor/src/handler-registry.ts
@@ -0,0 +1,54 @@
+/**
+ * Execution Handler Registry
+ *
+ * A registry for execution handlers. The RealExecutor delegates hop conversion
+ * to registered handlers instead of using hardcoded if/else blocks.
+ */
+
+import type { IExecutionHandler } from './handler.js';
+
+/**
+ * Registry for execution handlers.
+ * Providers register their handlers here; the executor delegates to them.
+ */
+export class ExecutionHandlerRegistry {
+    private handlers = new Map<string, IExecutionHandler>();
+
+    /**
+     * Register a handler for a specific connection method.
+     * @param handler - The handler to register
+     */
+    register(handler: IExecutionHandler): void {
+        this.handlers.set(handler.method, handler);
+    }
+
+    /**
+     * Get a handler for a specific connection method.
+     * @param method - The connection method
+     * @returns The handler if registered, undefined otherwise
+     */
+    get(method: string): IExecutionHandler | undefined {
+        return this.handlers.get(method);
+    }
+
+    /**
+     * Check if a handler is registered for a method.
+     * @param method - The connection method
+     */
+    has(method: string): boolean {
+        return this.handlers.has(method);
+    }
+
+    /**
+     * Get all registered method names.
+     */
+    supportedMethods(): string[] {
+        return Array.from(this.handlers.keys());
+    }
+}
+
+/**
+ * Global handler registry singleton.
+ * Handlers self-register via side-effect imports.
+ */
+export const handlerRegistry = new ExecutionHandlerRegistry();
diff --git a/packages/executor/src/handler.ts b/packages/executor/src/handler.ts
new file mode 100644
index 0000000..2eeb4de
--- /dev/null
+++ b/packages/executor/src/handler.ts
@@ -0,0 +1,36 @@
+/**
+ * Execution Handler Interface
+ *
+ * An execution handler converts topology hops into executable ChainSteps.
+ * Providers implement this interface and register with the ExecutionHandlerRegistry.
+ */
+
+import type { ChainStep } from './ssh/index.js';
+
+/**
+ * Represents a hop in the topology path that needs to be converted.
+ */
+export interface TopologyHop {
+    /** Target node identifier */
+    node: string;
+    /** Connection method (e.g., 'ssh', 'lxc', 'docker') */
+    method: string;
+    /** Method-specific parameters */
+    params?: Record<string, unknown>;
+}
+
+/**
+ * Interface for execution handlers.
+ * Each handler is responsible for converting hops of a specific method type.
+ */
+export interface IExecutionHandler {
+    /** The connection method this handler supports */
+    readonly method: string;
+
+    /**
+     * Convert a topology hop into an executable ChainStep.
+     * @param hop - The hop to convert
+     * @returns The ChainStep if this handler can process the hop, undefined otherwise
+     */
+    convertHop(hop: TopologyHop): ChainStep | undefined;
+}
diff --git a/packages/executor/src/handlers/docker-handler.ts b/packages/executor/src/handlers/docker-handler.ts
new file mode 100644
index 0000000..c853344
--- /dev/null
+++ b/packages/executor/src/handlers/docker-handler.ts
@@ -0,0 +1,35 @@
+/**
+ * Docker Execution Handler
+ *
+ * Handles conversion of Docker topology hops into executable ChainSteps.
+ */
+
+import type { IExecutionHandler, TopologyHop } from '../handler.js';
+import type { ChainStep } from '../ssh/index.js';
+
+/**
+ * Handler for Docker connection method.
+ */
+export class DockerExecutionHandler implements IExecutionHandler {
+    readonly method = 'docker';
+
+    convertHop(hop: TopologyHop): ChainStep | undefined {
+        if (hop.method !== 'docker') {
+            return undefined;
+        }
+
+        const params = hop.params;
+        if (!params || !('container' in params)) {
+            return undefined;
+        }
+
+        const dockerParams = params as { container: string; runtime?: 'docker' | 'podman' };
+        const dockerOptions: { container: string; runtime?: 'docker' | 'podman' } = {
+            container: dockerParams.container,
+        };
+
+        if (dockerParams.runtime !== undefined) dockerOptions.runtime = dockerParams.runtime;
+
+        return { type: 'docker', target: hop.node, options: dockerOptions } as ChainStep;
+    }
+}
diff --git a/packages/executor/src/handlers/index.ts b/packages/executor/src/handlers/index.ts
new file mode 100644
index 0000000..f6c6ffb
--- /dev/null
+++ b/packages/executor/src/handlers/index.ts
@@ -0,0 +1,26 @@
+/**
+ * Handlers barrel export
+ *
+ * All execution handlers are exported from here.
+ * Importing this module also registers all built-in handlers.
+ */
+
+export { SshExecutionHandler } from './ssh-handler.js';
+export { LxcExecutionHandler } from './lxc-handler.js';
+export { DockerExecutionHandler } from './docker-handler.js';
+export { TailscaleExecutionHandler } from './tailscale-handler.js';
+export { LocalExecutionHandler } from './local-handler.js';
+
+// Auto-register all built-in handlers
+import { handlerRegistry } from '../handler-registry.js';
+import { SshExecutionHandler } from './ssh-handler.js';
+import { LxcExecutionHandler } from './lxc-handler.js';
+import { DockerExecutionHandler } from './docker-handler.js';
+import { TailscaleExecutionHandler } from './tailscale-handler.js';
+import { LocalExecutionHandler } from './local-handler.js';
+
+handlerRegistry.register(new SshExecutionHandler());
+handlerRegistry.register(new LxcExecutionHandler());
+handlerRegistry.register(new DockerExecutionHandler());
+handlerRegistry.register(new TailscaleExecutionHandler());
+handlerRegistry.register(new LocalExecutionHandler());
diff --git a/packages/executor/src/handlers/local-handler.ts b/packages/executor/src/handlers/local-handler.ts
new file mode 100644
index 0000000..fa3463f
--- /dev/null
+++ b/packages/executor/src/handlers/local-handler.ts
@@ -0,0 +1,24 @@
+/**
+ * Local Execution Handler
+ *
+ * Handles conversion of local topology hops into executable ChainSteps.
+ * Local connections are converted to SSH connections to localhost.
+ */
+
+import type { IExecutionHandler, TopologyHop } from '../handler.js';
+import type { ChainStep } from '../ssh/index.js';
+
+/**
+ * Handler for local connection method.
+ */
+export class LocalExecutionHandler implements IExecutionHandler {
+    readonly method = 'local';
+
+    convertHop(hop: TopologyHop): ChainStep | undefined {
+        if (hop.method !== 'local') {
+            return undefined;
+        }
+
+        return { type: 'ssh', target: hop.node, options: { host: 'localhost' } } as ChainStep;
+    }
+}
diff --git a/packages/executor/src/handlers/lxc-handler.ts b/packages/executor/src/handlers/lxc-handler.ts
new file mode 100644
index 0000000..e80fa5c
--- /dev/null
+++ b/packages/executor/src/handlers/lxc-handler.ts
@@ -0,0 +1,35 @@
+/**
+ * LXC Execution Handler
+ *
+ * Handles conversion of LXC topology hops into executable ChainSteps.
+ */
+
+import type { IExecutionHandler, TopologyHop } from '../handler.js';
+import type { ChainStep } from '../ssh/index.js';
+
+/**
+ * Handler for LXC connection method.
+ */
+export class LxcExecutionHandler implements IExecutionHandler {
+    readonly method = 'lxc';
+
+    convertHop(hop: TopologyHop): ChainStep | undefined {
+        if (hop.method !== 'lxc') {
+            return undefined;
+        }
+
+        const params = hop.params;
+        if (!params || !('container' in params)) {
+            return undefined;
+        }
+
+        const lxcParams = params as { container: string; runtime?: 'lxc' | 'proxmox' };
+        const lxcOptions: { container: string; runtime?: 'lxc' | 'proxmox' } = {
+            container: lxcParams.container,
+        };
+
+        if (lxcParams.runtime !== undefined) lxcOptions.runtime = lxcParams.runtime;
+
+        return { type: 'lxc', target: hop.node, options: lxcOptions } as ChainStep;
+    }
+}
diff --git a/packages/executor/src/handlers/ssh-handler.ts b/packages/executor/src/handlers/ssh-handler.ts
new file mode 100644
index 0000000..1e17abf
--- /dev/null
+++ b/packages/executor/src/handlers/ssh-handler.ts
@@ -0,0 +1,37 @@
+/**
+ * SSH Execution Handler
+ *
+ * Handles conversion of SSH topology hops into executable ChainSteps.
+ */
+
+import type { IExecutionHandler, TopologyHop } from '../handler.js';
+import type { ChainStep } from '../ssh/index.js';
+
+/**
+ * Handler for SSH connection method.
+ */
+export class SshExecutionHandler implements IExecutionHandler {
+    readonly method = 'ssh';
+
+    convertHop(hop: TopologyHop): ChainStep | undefined {
+        if (hop.method !== 'ssh') {
+            return undefined;
+        }
+
+        const params = hop.params;
+        if (!params || !('host' in params)) {
+            return undefined;
+        }
+
+        const sshParams = params as { host: string; user?: string; port?: number; keySecret?: string };
+        const sshOptions: { host: string; user?: string; port?: number; keySecret?: string } = {
+            host: sshParams.host,
+        };
+
+        if (sshParams.user !== undefined) sshOptions.user = sshParams.user;
+        if (sshParams.port !== undefined) sshOptions.port = sshParams.port;
+        if (sshParams.keySecret !== undefined) sshOptions.keySecret = sshParams.keySecret;
+
+        return { type: 'ssh', target: hop.node, options: sshOptions } as ChainStep;
+    }
+}
diff --git a/packages/executor/src/handlers/tailscale-handler.ts b/packages/executor/src/handlers/tailscale-handler.ts
new file mode 100644
index 0000000..2e9c057
--- /dev/null
+++ b/packages/executor/src/handlers/tailscale-handler.ts
@@ -0,0 +1,30 @@
+/**
+ * Tailscale Execution Handler
+ *
+ * Handles conversion of Tailscale topology hops into executable ChainSteps.
+ * Tailscale connections are converted to SSH connections using the Tailscale hostname.
+ */
+
+import type { IExecutionHandler, TopologyHop } from '../handler.js';
+import type { ChainStep } from '../ssh/index.js';
+
+/**
+ * Handler for Tailscale connection method.
+ */
+export class TailscaleExecutionHandler implements IExecutionHandler {
+    readonly method = 'tailscale';
+
+    convertHop(hop: TopologyHop): ChainStep | undefined {
+        if (hop.method !== 'tailscale') {
+            return undefined;
+        }
+
+        const params = hop.params;
+        if (!params || !('hostname' in params)) {
+            return undefined;
+        }
+
+        const tsParams = params as { hostname: string };
+        return { type: 'ssh', target: hop.node, options: { host: tsParams.hostname } } as ChainStep;
+    }
+}
diff --git a/packages/executor/src/index.ts b/packages/executor/src/index.ts
index 560878c..0745b8a 100644
--- a/packages/executor/src/index.ts
+++ b/packages/executor/src/index.ts
@@ -21,6 +21,11 @@ export { registerExecutor, selectExecutor, getRegisteredExecutors } from './regi
 export { composeMiddleware, pipeMiddleware } from './compose.js';
 export type { ExecutorMiddleware } from './compose.js';
 
+// Handler registry (for extensible execution)
+export type { IExecutionHandler, TopologyHop } from './handler.js';
+export { ExecutionHandlerRegistry, handlerRegistry } from './handler-registry.js';
+export { SshExecutionHandler, LxcExecutionHandler, DockerExecutionHandler, TailscaleExecutionHandler, LocalExecutionHandler } from './handlers/index.js';
+
 // ============================================================================
 // Convenience re-exports (everything you commonly need in one import)
 // ============================================================================
diff --git a/packages/executor/src/real/executor.ts b/packages/executor/src/real/executor.ts
index 5ea5795..27bb266 100644
--- a/packages/executor/src/real/executor.ts
+++ b/packages/executor/src/real/executor.ts
@@ -33,42 +33,35 @@ export class RealExecutor implements IExecutor {
 
             // Handle remote execution via topology path
             if (options?.topologyPath && options.topologyPath.hops.length > 0) {
-                const chain: ChainStep[] = options.topologyPath.hops.map(hop => {
-                    const method = hop.method;
-                    const params = hop.params;
-
-                    // Type-safe conversion from EdgeParams to ChainStep
-                    if (method === 'ssh' && params && 'host' in params) {
-                        const sshParams = params as { host: string; user?: string; port?: number; keySecret?: string };
-                        const sshOptions: { host: string; user?: string; port?: number; keySecret?: string } = {
-                            host: sshParams.host,
-                        };
-                        if (sshParams.user !== undefined) sshOptions.user = sshParams.user;
-                        if (sshParams.port !== undefined) sshOptions.port = sshParams.port;
-                        if (sshParams.keySecret !== undefined) sshOptions.keySecret = sshParams.keySecret;
-                        return { type: 'ssh', target: hop.node, options: sshOptions } as ChainStep;
-                    } else if (method === 'lxc' && params && 'container' in params) {
-                        const lxcParams = params as { container: string; runtime?: 'lxc' | 'proxmox' };
-                        const lxcOptions: { container: string; runtime?: 'lxc' | 'proxmox' } = {
-                            container: lxcParams.container,
-                        };
-                        if (lxcParams.runtime !== undefined) lxcOptions.runtime = lxcParams.runtime;
-                        return { type: 'lxc', target: hop.node, options: lxcOptions } as ChainStep;
-                    } else if (method === 'docker' && params && 'container' in params) {
-                        const dockerParams = params as { container: string; runtime?: 'docker' | 'podman' };
-                        const dockerOptions: { container: string; runtime?: 'docker' | 'podman' } = {
-                            container: dockerParams.container,
-                        };
-                        if (dockerParams.runtime !== undefined) dockerOptions.runtime = dockerParams.runtime;
-                        return { type: 'docker', target: hop.node, options: dockerOptions } as ChainStep;
-                    } else if (method === 'tailscale' && params && 'hostname' in params) {
-                        const tsParams = params as { hostname: string };
-                        return { type: 'ssh', target: hop.node, options: { host: tsParams.hostname } } as ChainStep;
-                    } else if (method === 'local') {
-                        return { type: 'ssh', target: hop.node, options: { host: 'localhost' } } as ChainStep;
+                const chain: ChainStep[] = [];
+                for (const hop of options.topologyPath.hops) {
+                    // Dynamically import handler registry and handlers
+                    const { handlerRegistry } = await import('../handler-registry.js');
+                    await import('../handlers/index.js');
+
+                    const handler = handlerRegistry.get(hop.method);
+                    if (!handler) {
+                        throw new Error(
+                            `No handler registered for connection method: ${hop.method}. ` +
+                            `Registered methods: ${handlerRegistry.supportedMethods().join(', ')}`
+                        );
                     }
-                    throw new Error(`Unsupported connection method: ${method}. Supported: ssh, lxc, docker, tailscale, local`);
-                });
+
+                    const step = handler.convertHop({
+                        node: hop.node,
+                        method: hop.method,
+                        params: hop.params as unknown as Record<string, unknown>,
+                    });
+
+                    if (!step) {
+                        throw new Error(
+                            `Handler for '${hop.method}' could not convert hop params. ` +
+                            `Check that required parameters are provided.`
+                        );
+                    }
+
+                    chain.push(step);
+                }
 
                 // Inject keys and build nested command
                 // Prefer secretResolver if available, fall back to secrets Map
```

</details>

---

### Commit: `789a380`

**Message**: feat: Add @mset/provider-docker-compose

```
Author: MSET Agent
Date: Fri Dec 26 09:20:08 2025 -0700

feat: Add @mset/provider-docker-compose

Container orchestration with Docker Compose (13 tests)

## DockerComposeProvider API
- up(workDir, options?) - Start containers
- down(workDir, options?) - Stop and remove containers
- logs(workDir, service?, options?) - View container logs
- build(workDir, service?, options?) - Build images
- ps(workDir) - List containers
- restart(workDir, service?) - Restart containers/services
- pull(workDir, service?) - Pull images
- exec(workDir, service, command) - Execute in container

## Options support
- DockerComposeUpOptions: forceRecreate, build, services[]
- DockerComposeDownOptions: removeOrphans, volumes, rmi
- DockerComposeLogsOptions: tail, follow, timestamps
- DockerComposeBuildOptions: noCache, pull

Uses defineProvider pattern with mock and real implementations.
Requires: execute + linux platform.

Total: 21 packages, 240+ tests


 packages/provider-docker-compose/package.json      |  32 +++
 packages/provider-docker-compose/src/index.ts      |  23 ++
 packages/provider-docker-compose/src/provider.ts   | 235 +++++++++++++++++++++
 packages/provider-docker-compose/src/types.ts      | 120 +++++++++++
 .../provider-docker-compose/tests/provider.test.ts | 143 +++++++++++++
 packages/provider-docker-compose/tsconfig.json     |  26 +++
 packages/provider-docker-compose/vitest.config.ts  |   9 +
 pnpm-lock.yaml                                     |  19 ++
 8 files changed, 607 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/provider-docker-compose/package.json b/packages/provider-docker-compose/package.json
new file mode 100644
index 0000000..30c65b4
--- /dev/null
+++ b/packages/provider-docker-compose/package.json
@@ -0,0 +1,32 @@
+{
+    "name": "@mset/provider-docker-compose",
+    "version": "0.1.0",
+    "description": "Docker Compose provider - container orchestration",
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
+        "@mset/contrib": "workspace:*"
+    },
+    "devDependencies": {
+        "@mset/context": "workspace:*",
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/provider-docker-compose/src/index.ts b/packages/provider-docker-compose/src/index.ts
new file mode 100644
index 0000000..0c749de
--- /dev/null
+++ b/packages/provider-docker-compose/src/index.ts
@@ -0,0 +1,23 @@
+/**
+ * @mset/provider-docker-compose
+ * 
+ * Container orchestration with Docker Compose.
+ * 
+ * @example
+ * import { DockerComposeProvider } from '@mset/provider-docker-compose';
+ * 
+ * const compose = ctx.use(DockerComposeProvider);
+ * await compose.up('/app/stack', { build: true });
+ * await compose.ps('/app/stack');
+ * await compose.down('/app/stack');
+ */
+
+export { DockerComposeProvider } from './provider.js';
+
+export type {
+    DockerComposeAPI,
+    DockerComposeUpOptions,
+    DockerComposeDownOptions,
+    DockerComposeLogsOptions,
+    DockerComposeBuildOptions,
+} from './types.js';
diff --git a/packages/provider-docker-compose/src/provider.ts b/packages/provider-docker-compose/src/provider.ts
new file mode 100644
index 0000000..1044fc5
--- /dev/null
+++ b/packages/provider-docker-compose/src/provider.ts
@@ -0,0 +1,235 @@
+/**
+ * DockerComposeProvider - Container orchestration with docker compose
+ */
+
+import { spawn } from 'child_process';
+import { defineProvider } from '@mset/contrib';
+import { capGrant, platGrant } from '@mset/grants';
+import type {
+    DockerComposeAPI,
+    DockerComposeUpOptions,
+    DockerComposeDownOptions,
+    DockerComposeLogsOptions,
+    DockerComposeBuildOptions,
+} from './types.js';
+
+// =============================================================================
+// Command Execution Helper
+// =============================================================================
+
+/**
+ * Execute a shell command and return stdout
+ */
+function execCommand(command: string, cwd?: string): Promise<string> {
+    return new Promise((resolve, reject) => {
+        const child = spawn(command, {
+            shell: true,
+            cwd,
+        });
+
+        let stdout = '';
+        let stderr = '';
+
+        child.stdout.on('data', (data) => { stdout += data.toString(); });
+        child.stderr.on('data', (data) => { stderr += data.toString(); });
+
+        child.on('close', (code) => {
+            if (code === 0) {
+                resolve(stdout.trim());
+            } else {
+                reject(new Error(`Command failed (exit ${code}): ${stderr || stdout}`));
+            }
+        });
+
+        child.on('error', (err) => {
+            reject(err);
+        });
+    });
+}
+
+// =============================================================================
+// Command Builders
+// =============================================================================
+
+function buildUpCommand(workDir: string, options?: DockerComposeUpOptions): string {
+    let cmd = `docker compose -f ${workDir}/docker-compose.yml up -d`;
+
+    if (options?.forceRecreate) {
+        cmd += ' --force-recreate';
+    }
+    if (options?.build) {
+        cmd += ' --build';
+    }
+    if (options?.services && options.services.length > 0) {
+        cmd += ' ' + options.services.join(' ');
+    }
+
+    return cmd;
+}
+
+function buildDownCommand(workDir: string, options?: DockerComposeDownOptions): string {
+    let cmd = `docker compose -f ${workDir}/docker-compose.yml down`;
+
+    if (options?.removeOrphans) {
+        cmd += ' --remove-orphans';
+    }
+    if (options?.volumes) {
+        cmd += ' --volumes';
+    }
+    if (options?.rmi) {
+        cmd += ` --rmi ${options.rmi}`;
+    }
+
+    return cmd;
+}
+
+function buildLogsCommand(workDir: string, service?: string, options?: DockerComposeLogsOptions): string {
+    let cmd = `docker compose -f ${workDir}/docker-compose.yml logs`;
+
+    if (options?.tail !== undefined) {
+        cmd += ` --tail ${options.tail}`;
+    }
+    if (options?.timestamps) {
+        cmd += ' --timestamps';
+    }
+    if (service) {
+        cmd += ` ${service}`;
+    }
+
+    return cmd;
+}
+
+function buildBuildCommand(workDir: string, service?: string, options?: DockerComposeBuildOptions): string {
+    let cmd = `docker compose -f ${workDir}/docker-compose.yml build`;
+
+    if (options?.noCache) {
+        cmd += ' --no-cache';
+    }
+    if (options?.pull) {
+        cmd += ' --pull';
+    }
+    if (service) {
+        cmd += ` ${service}`;
+    }
+
+    return cmd;
+}
+
+// =============================================================================
+// Mock Data
+// =============================================================================
+
+const MOCK_PS_OUTPUT = `NAME                COMMAND             SERVICE    STATUS    PORTS
+app-web-1           "nginx -g ..."      web        Up        0.0.0.0:80->80/tcp
+app-db-1            "postgres ..."      db         Up        5432/tcp
+app-redis-1         "redis-server"      redis      Up        6379/tcp`;
+
+const MOCK_LOGS_OUTPUT = `web-1    | [2024-01-01 12:00:00] Server started on port 80
+web-1    | [2024-01-01 12:00:01] Ready to accept connections
+db-1     | [2024-01-01 12:00:00] PostgreSQL started`;
+
+// =============================================================================
+// Provider Definition
+// =============================================================================
+
+/**
+ * DockerComposeProvider - Container orchestration
+ * 
+ * @example
+ * ```typescript
+ * const compose = ctx.use(DockerComposeProvider);
+ * 
+ * // Start stack
+ * await compose.up('/app/stack', { build: true });
+ * 
+ * // Check status
+ * console.log(await compose.ps('/app/stack'));
+ * 
+ * // View logs
+ * console.log(await compose.logs('/app/stack', 'web'));
+ * 
+ * // Stop stack
+ * await compose.down('/app/stack', { volumes: true });
+ * ```
+ */
+export const DockerComposeProvider = defineProvider('docker-compose')
+    .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
+    .withMock((): DockerComposeAPI => ({
+        async up(workDir: string, options?: DockerComposeUpOptions): Promise<string> {
+            const cmd = buildUpCommand(workDir, options);
+            return `[MOCK] ${cmd}\nCreating network "app_default" with the default driver\nCreating app-web-1 ... done\nCreating app-db-1  ... done`;
+        },
+
+        async down(workDir: string, options?: DockerComposeDownOptions): Promise<string> {
+            const cmd = buildDownCommand(workDir, options);
+            return `[MOCK] ${cmd}\nStopping app-web-1 ... done\nStopping app-db-1  ... done\nRemoving app-web-1 ... done\nRemoving app-db-1  ... done`;
+        },
+
+        async logs(workDir: string, service?: string, options?: DockerComposeLogsOptions): Promise<string> {
+            return MOCK_LOGS_OUTPUT;
+        },
+
+        async build(workDir: string, service?: string, options?: DockerComposeBuildOptions): Promise<string> {
+            const cmd = buildBuildCommand(workDir, service, options);
+            return `[MOCK] ${cmd}\nBuilding web\nStep 1/3 : FROM nginx:alpine\n ---> Using cache\nSuccessfully built abc123`;
+        },
+
+        async ps(workDir: string): Promise<string> {
+            return MOCK_PS_OUTPUT;
+        },
+
+        async restart(workDir: string, service?: string): Promise<string> {
+            const svc = service ? ` ${service}` : '';
+            return `[MOCK] docker compose -f ${workDir}/docker-compose.yml restart${svc}\nRestarting app-web-1 ... done`;
+        },
+
+        async pull(workDir: string, service?: string): Promise<string> {
+            const svc = service ? ` ${service}` : '';
+            return `[MOCK] docker compose -f ${workDir}/docker-compose.yml pull${svc}\nPulling web ... done`;
+        },
+
+        async exec(workDir: string, service: string, command: string): Promise<string> {
+            return `[MOCK] docker compose -f ${workDir}/docker-compose.yml exec ${service} ${command}\nmock-output`;
+        },
+    }))
+    .withReal((ctx): DockerComposeAPI => ({
+        async up(workDir: string, options?: DockerComposeUpOptions): Promise<string> {
+            const cmd = buildUpCommand(workDir, options);
+            return execCommand(cmd);
+        },
+
+        async down(workDir: string, options?: DockerComposeDownOptions): Promise<string> {
+            const cmd = buildDownCommand(workDir, options);
+            return execCommand(cmd);
+        },
+
+        async logs(workDir: string, service?: string, options?: DockerComposeLogsOptions): Promise<string> {
+            const cmd = buildLogsCommand(workDir, service, options);
+            return execCommand(cmd);
+        },
+
+        async build(workDir: string, service?: string, options?: DockerComposeBuildOptions): Promise<string> {
+            const cmd = buildBuildCommand(workDir, service, options);
+            return execCommand(cmd);
+        },
+
+        async ps(workDir: string): Promise<string> {
+            return execCommand(`docker compose -f ${workDir}/docker-compose.yml ps`);
+        },
+
+        async restart(workDir: string, service?: string): Promise<string> {
+            const svc = service ? ` ${service}` : '';
+            return execCommand(`docker compose -f ${workDir}/docker-compose.yml restart${svc}`);
+        },
+
+        async pull(workDir: string, service?: string): Promise<string> {
+            const svc = service ? ` ${service}` : '';
+            return execCommand(`docker compose -f ${workDir}/docker-compose.yml pull${svc}`);
+        },
+
+        async exec(workDir: string, service: string, command: string): Promise<string> {
+            return execCommand(`docker compose -f ${workDir}/docker-compose.yml exec -T ${service} ${command}`);
+        },
+    }))
+    .build();
diff --git a/packages/provider-docker-compose/src/types.ts b/packages/provider-docker-compose/src/types.ts
new file mode 100644
index 0000000..bd1997b
--- /dev/null
+++ b/packages/provider-docker-compose/src/types.ts
@@ -0,0 +1,120 @@
+/**
+ * Docker Compose Provider Types
+ */
+
+// =============================================================================
+// Options
+// =============================================================================
+
+/**
+ * Options for `docker compose up`
+ */
+export interface DockerComposeUpOptions {
+    /** Force recreate containers */
+    forceRecreate?: boolean;
+    /** Build images before starting */
+    build?: boolean;
+    /** Environment variables to pass */
+    env?: Record<string, string>;
+    /** Specific services to start (default: all) */
+    services?: string[];
+}
+
+/**
+ * Options for `docker compose down`
+ */
+export interface DockerComposeDownOptions {
+    /** Remove orphan containers */
+    removeOrphans?: boolean;
+    /** Remove volumes */
+    volumes?: boolean;
+    /** Remove images ('local' or 'all') */
+    rmi?: 'local' | 'all';
+}
+
+/**
+ * Options for `docker compose logs`
+ */
+export interface DockerComposeLogsOptions {
+    /** Number of lines to show from end */
+    tail?: number;
+    /** Follow log output */
+    follow?: boolean;
+    /** Show timestamps */
+    timestamps?: boolean;
+}
+
+/**
+ * Options for `docker compose build`
+ */
+export interface DockerComposeBuildOptions {
+    /** Build without cache */
+    noCache?: boolean;
+    /** Always pull images */
+    pull?: boolean;
+}
+
+// =============================================================================
+// API Interface
+// =============================================================================
+
+/**
+ * Docker Compose operations interface.
+ * 
+ * All methods require a workDir containing docker-compose.yml.
+ */
+export interface DockerComposeAPI {
+    /**
+     * Start containers with `docker compose up -d`
+     * @param workDir - Directory containing docker-compose.yml
+     */
+    up(workDir: string, options?: DockerComposeUpOptions): Promise<string>;
+
+    /**
+     * Stop and remove containers with `docker compose down`
+     * @param workDir - Directory containing docker-compose.yml
+     */
+    down(workDir: string, options?: DockerComposeDownOptions): Promise<string>;
+
+    /**
+     * Show container logs with `docker compose logs`
+     * @param workDir - Directory containing docker-compose.yml
+     * @param service - Optional specific service
+     */
+    logs(workDir: string, service?: string, options?: DockerComposeLogsOptions): Promise<string>;
+
+    /**
+     * Build images with `docker compose build`
+     * @param workDir - Directory containing docker-compose.yml
+     * @param service - Optional specific service
+     */
+    build(workDir: string, service?: string, options?: DockerComposeBuildOptions): Promise<string>;
+
+    /**
+     * List containers with `docker compose ps`
+     * @param workDir - Directory containing docker-compose.yml
+     */
+    ps(workDir: string): Promise<string>;
+
+    /**
+     * Restart containers with `docker compose restart`
+     * @param workDir - Directory containing docker-compose.yml
+     * @param service - Optional specific service
+     */
+    restart(workDir: string, service?: string): Promise<string>;
+
+    /**
+     * Pull images with `docker compose pull`
+     * @param workDir - Directory containing docker-compose.yml
+     * @param service - Optional specific service
+     */
+    pull(workDir: string, service?: string): Promise<string>;
+
+    /**
+     * Execute command in container with `docker compose exec`
+     * @param workDir - Directory containing docker-compose.yml
+     * @param service - Service name
+     * @param command - Command to execute
+     */
+    exec(workDir: string, service: string, command: string): Promise<string>;
+}
diff --git a/packages/provider-docker-compose/tests/provider.test.ts b/packages/provider-docker-compose/tests/provider.test.ts
new file mode 100644
index 0000000..33f299c
--- /dev/null
+++ b/packages/provider-docker-compose/tests/provider.test.ts
@@ -0,0 +1,143 @@
+import { describe, it, expect } from 'vitest';
+import { createContext } from '@mset/context';
+import { capGrant, platGrant } from '@mset/grants';
+import { DockerComposeProvider } from '../src/index.js';
+
+describe('DockerComposeProvider', () => {
+    describe('mock mode', () => {
+        it('should have name "docker-compose"', () => {
+            expect(DockerComposeProvider.name).toBe('docker-compose');
+        });
+
+        it('should require execute and linux grants', () => {
+            expect(DockerComposeProvider.requiredGrants.length).toBe(2);
+        });
+
+        it('up() should return mock output with command', async () => {
+            const compose = DockerComposeProvider.createMock(undefined);
+
+            const result = await compose.up('/app/stack');
+
+            expect(result).toContain('[MOCK]');
+            expect(result).toContain('docker compose');
+            expect(result).toContain('/app/stack/docker-compose.yml');
+            expect(result).toContain('up -d');
+        });
+
+        it('up() should include options in command', async () => {
+            const compose = DockerComposeProvider.createMock(undefined);
+
+            const result = await compose.up('/app/stack', {
+                forceRecreate: true,
+                build: true,
+                services: ['web', 'db'],
+            });
+
+            expect(result).toContain('--force-recreate');
+            expect(result).toContain('--build');
+            expect(result).toContain('web db');
+        });
+
+        it('down() should return mock output', async () => {
+            const compose = DockerComposeProvider.createMock(undefined);
+
+            const result = await compose.down('/app/stack');
+
+            expect(result).toContain('[MOCK]');
+            expect(result).toContain('down');
+            expect(result).toContain('Stopping');
+        });
+
+        it('down() should include volume/orphans options', async () => {
+            const compose = DockerComposeProvider.createMock(undefined);
+
+            const result = await compose.down('/app/stack', {
+                volumes: true,
+                removeOrphans: true,
+                rmi: 'local',
+            });
+
```

</details>

---

### Commit: `6a3c3d9`

**Message**: feat(experiments): add Terraform provider + delete docker-compose from main

```
Author: MSET Agent
Date: Mon Dec 22 17:23:33 2025 -0700

feat(experiments): add Terraform provider + delete docker-compose from main

- Delete deprecated docker-compose.ts from main
- Create providers/terraform/ with modular structure
- Add types.ts with ITerraform interface (8 methods)
- Add provider.ts using defineProvider() pattern
- Add steps/mutating/infra.steps.ts (11 steps)
- Add terraform.feature with 7 scenarios
- Remove terraform.ts from main
- Update exports in main providers/index.ts


 .../experiments/src/providers/terraform/index.ts   |   4 +
 .../src/providers/terraform/provider.ts            |  67 ++++++++++
 .../src/providers/terraform/steps/index.ts         |   5 +
 .../terraform/steps/mutating/infra.steps.ts        | 104 +++++++++++++++
 .../experiments/src/providers/terraform/types.ts   |  61 +++++++++
 .../test/features/providers/terraform.feature      |  53 ++++++++
 .../client-impl/src/providers/docker-compose.ts    | 140 ---------------------
 packages/client-impl/src/providers/index.ts        |   3 +-
 packages/client-impl/src/providers/terraform.ts    |  46 -------
 9 files changed, 296 insertions(+), 187 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/experiments/src/providers/terraform/index.ts b/packages/client-impl/experiments/src/providers/terraform/index.ts
new file mode 100644
index 0000000..6433df0
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/terraform/index.ts
@@ -0,0 +1,4 @@
+/**
+ * Terraform Provider - Public Exports
+ */
+export { TerraformProvider, ITerraform } from './provider';
diff --git a/packages/client-impl/experiments/src/providers/terraform/provider.ts b/packages/client-impl/experiments/src/providers/terraform/provider.ts
new file mode 100644
index 0000000..6909bf6
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/terraform/provider.ts
@@ -0,0 +1,67 @@
+/**
+ * Terraform Provider
+ * 
+ * Provides Terraform CLI operations with type safety.
+ */
+
+import { defineProvider } from '../../factory/provider-factory';
+import { ITerraform } from './types';
+
+/**
+ * Terraform provider for infrastructure as code.
+ * 
+ * Requirements:
+ * - Capabilities: execute
+ * - Platform: linux
+ * 
+ * @example
+ * ```typescript
+ * const tf = linuxNode.use(TerraformProvider);
+ * await tf.init('/infra/env/prod');
+ * await tf.plan('/infra/env/prod');
+ * await tf.apply('/infra/env/prod');
+ * ```
+ */
+export const TerraformProvider = defineProvider<ITerraform, 'execute', never, 'linux'>({
+    name: 'terraform',
+    requires: {
+        capabilities: ['execute'],
+        platform: 'linux'
+    },
+    create: (node) => ({
+        init: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} init`);
+        },
+
+        plan: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} plan`);
+        },
+
+        apply: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} apply -auto-approve`);
+        },
+
+        destroy: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} destroy -auto-approve`);
+        },
+
+        output: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} output -json`);
+        },
+
+        version: async () => {
+            return node.exec('terraform version');
+        },
+
+        validate: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} validate`);
+        },
+
+        fmt: async (dir: string) => {
+            return node.exec(`terraform -chdir=${dir} fmt`);
+        }
+    })
+});
+
+// Re-export types
+export type { ITerraform } from './types';
diff --git a/packages/client-impl/experiments/src/providers/terraform/steps/index.ts b/packages/client-impl/experiments/src/providers/terraform/steps/index.ts
new file mode 100644
index 0000000..6f0e55e
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/terraform/steps/index.ts
@@ -0,0 +1,5 @@
+/**
+ * Terraform Provider - Step Registration
+ */
+
+import './mutating/infra.steps';
diff --git a/packages/client-impl/experiments/src/providers/terraform/steps/mutating/infra.steps.ts b/packages/client-impl/experiments/src/providers/terraform/steps/mutating/infra.steps.ts
new file mode 100644
index 0000000..95b4374
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/terraform/steps/mutating/infra.steps.ts
@@ -0,0 +1,104 @@
+/**
+ * Terraform Provider - Mutating Steps
+ * 
+ * Steps for Terraform infrastructure management.
+ * Capability: 'execute'
+ * Platform: 'linux'
+ */
+
+import { defineWhen, defineThen } from '../../../../steps/step-dsl';
+import { TerraformProvider } from '../..';
+
+// ============================================================
+// INITIALIZATION
+// ============================================================
+
+defineWhen('I initialize Terraform in {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    const output = await tf.init(dir);
+    console.log(`[Terraform] Initialized: ${dir}`);
+    return { ...state, evidence: { ...state.evidence, tfOutput: output } };
+});
+
+defineWhen('I validate Terraform in {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    const output = await tf.validate(dir);
+    console.log(`[Terraform] Validated: ${dir}`);
+    return { ...state, evidence: { ...state.evidence, tfOutput: output } };
+});
+
+defineWhen('I format Terraform in {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    await tf.fmt(dir);
+    console.log(`[Terraform] Formatted: ${dir}`);
+});
+
+// ============================================================
+// PLANNING & APPLYING
+// ============================================================
+
+defineWhen('I plan Terraform in {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    const output = await tf.plan(dir);
+    console.log(`[Terraform] Planned: ${dir}`);
+    return { ...state, evidence: { ...state.evidence, tfPlan: output } };
+});
+
+defineWhen('I apply Terraform in {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    const output = await tf.apply(dir);
+    console.log(`[Terraform] Applied: ${dir}`);
+    return { ...state, evidence: { ...state.evidence, tfOutput: output } };
+});
+
+defineWhen('I destroy Terraform resources in {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    await tf.destroy(dir);
+    console.log(`[Terraform] Destroyed: ${dir}`);
+});
+
+// ============================================================
+// OUTPUTS
+// ============================================================
+
+defineWhen('I get Terraform outputs from {string}', 'active', async (state, dir: string) => {
+    const tf = state.node.use(TerraformProvider);
+    const output = await tf.output(dir);
+    console.log(`[Terraform] Got outputs`);
+    return { ...state, evidence: { ...state.evidence, tfOutputs: JSON.parse(output) } };
+});
+
+defineWhen('I check Terraform version', 'active', async (state) => {
+    const tf = state.node.use(TerraformProvider);
+    const version = await tf.version();
+    console.log(`[Terraform] Version: ${version.split('\n')[0]}`);
+    return { ...state, evidence: { ...state.evidence, tfVersion: version } };
+});
+
+// ============================================================
+// VERIFICATION
+// ============================================================
+
+defineThen('I can attach the terraform provider', 'active', async (state) => {
+    state.node.use(TerraformProvider);
+    console.log('[Terraform] Provider attached');
+});
+
+defineThen('Terraform should be installed', 'active', async (state) => {
+    const version = state.evidence?.tfVersion as string | undefined;
+    if (!version || !version.includes('Terraform')) {
+        throw new Error('Terraform is not installed or version not checked');
+    }
+    console.log('[Terraform] Is installed');
+});
+
+defineThen('the plan should show {string}', 'active', async (state, expected: string) => {
+    const plan = state.evidence?.tfPlan as string | undefined;
+    if (!plan) {
+        throw new Error('No plan in evidence. Run "I plan Terraform" first.');
+    }
+    if (!plan.includes(expected)) {
+        throw new Error(`Expected "${expected}" in plan`);
+    }
+    console.log(`[Terraform] Plan contains "${expected}"`);
+});
diff --git a/packages/client-impl/experiments/src/providers/terraform/types.ts b/packages/client-impl/experiments/src/providers/terraform/types.ts
new file mode 100644
index 0000000..fb731bf
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/terraform/types.ts
@@ -0,0 +1,61 @@
+/**
+ * Terraform Provider Types
+ */
+
+// ============================================================
+// API INTERFACE
+// ============================================================
+
+/**
+ * Terraform CLI operations interface.
+ */
+export interface ITerraform {
+    /**
+     * Initialize a Terraform working directory.
+     * @param dir - Directory containing .tf files
+     */
+    init(dir: string): Promise<string>;
+
+    /**
+     * Generate an execution plan.
+     * @param dir - Directory containing .tf files
+     */
+    plan(dir: string): Promise<string>;
+
+    /**
+     * Apply changes to reach desired state.
+     * Auto-approves for automation.
+     * @param dir - Directory containing .tf files
+     */
+    apply(dir: string): Promise<string>;
+
+    /**
+     * Destroy all managed infrastructure.
+     * Auto-approves for automation.
+     * @param dir - Directory containing .tf files
+     */
+    destroy(dir: string): Promise<string>;
+
+    /**
+     * Show output values as JSON.
+     * @param dir - Directory containing .tf files
+     */
+    output(dir: string): Promise<string>;
+
+    /**
+     * Show Terraform version.
+     */
+    version(): Promise<string>;
+
+    /**
+     * Validate configuration files.
+     * @param dir - Directory containing .tf files
+     */
+    validate(dir: string): Promise<string>;
+
+    /**
+     * Format configuration files.
+     * @param dir - Directory containing .tf files
+     */
+    fmt(dir: string): Promise<string>;
+}
diff --git a/packages/client-impl/experiments/test/features/providers/terraform.feature b/packages/client-impl/experiments/test/features/providers/terraform.feature
new file mode 100644
index 0000000..60b7dea
--- /dev/null
+++ b/packages/client-impl/experiments/test/features/providers/terraform.feature
@@ -0,0 +1,53 @@
+@terraform
+Feature: Terraform Provider
+  As a DevOps engineer
+  I want to manage infrastructure as code
+  So that I can provision and modify resources consistently
+
+  Background:
+    Given I have a fresh node
+    When I connect to "infra-host" via SSH
+    And I authorize with execute capability
+
+  # ============================================================
+  # PROVIDER ATTACHMENT
+  # ============================================================
+
+  Scenario: Attach Terraform provider
+    Then I can attach the terraform provider
+
+  # ============================================================
+  # INITIALIZATION
+  # ============================================================
+
+  Scenario: Check Terraform version
+    When I check Terraform version
+    Then Terraform should be installed
+
+  Scenario: Initialize and validate
+    When I initialize Terraform in "/infra/env/dev"
+    And I validate Terraform in "/infra/env/dev"
+
+  # ============================================================
+  # PLAN & APPLY
+  # ============================================================
+
+  Scenario: Plan infrastructure changes
+    When I initialize Terraform in "/infra/env/dev"
+    And I plan Terraform in "/infra/env/dev"
+    Then the plan should show "to add"
+
+  Scenario: Apply infrastructure
+    When I initialize Terraform in "/infra/env/dev"
+    And I apply Terraform in "/infra/env/dev"
+
+  Scenario: Get outputs after apply
+    When I apply Terraform in "/infra/env/dev"
+    And I get Terraform outputs from "/infra/env/dev"
+
+  # ============================================================
+  # CLEANUP
+  # ============================================================
+
+  Scenario: Destroy infrastructure
+    When I destroy Terraform resources in "/infra/env/dev"
diff --git a/packages/client-impl/src/providers/docker-compose.ts b/packages/client-impl/src/providers/docker-compose.ts
deleted file mode 100644
index bbe7a98..0000000
--- a/packages/client-impl/src/providers/docker-compose.ts
+++ /dev/null
@@ -1,140 +0,0 @@
-/**
- * DockerComposeProvider - Typed Provider for Docker Compose Operations
- * 
- * Ports the high-level orchestration logic from project-mset-alpha's DeployStackCommand.
- */
-
-import {
-    INodeBuilderRaw,
-    ITypedProvider,
-    Capability,
-    ExecOptions,
-    HasCapability
-} from '@mset/client-api';
-
-export interface IDockerComposeOperations {
-    /**
-     * Run `docker compose up -d`
-     */
-    up(workDir: string, options?: { forceRecreate?: boolean, build?: boolean, env?: Record<string, string> }): Promise<string>;
-
-    /**
-     * Run `docker compose down`
-     */
-    down(workDir: string, options?: { removeOrphans?: boolean }): Promise<string>;
-
-    /**
-     * Run `docker compose logs`
-     */
-    logs(workDir: string, service?: string, options?: { tail?: number, follow?: boolean }): Promise<string>;
-
-    /**
-     * Run `docker compose build`
-     */
-    build(workDir: string, service?: string, options?: { noCache?: boolean }): Promise<string>;
-
-    /**
-     * Wait for a specific log pattern in a container/service logs.
-     * Useful for health checks.
-     */
-    waitForLog(workDir: string, service: string, pattern: string, timeoutSeconds?: number): Promise<void>;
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
-export class DockerComposeProvider implements ITypedProvider<IDockerComposeOperations, 'execute'> {
-    readonly name = 'docker-compose';
-    readonly requiredCapabilities: ('execute')[] = ['execute'];
-    readonly requiredSecrets: [] = [];
-
-    attachTyped<C extends Capability>(node: INodeBuilderRaw<C>): HasCapability<C, 'execute'> extends true ? IDockerComposeOperations : never {
-        const authorized = node as unknown as INodeBuilderRaw<'execute'>;
-
-        const operations: IDockerComposeOperations = {
-            up: async (workDir, options = {}) => {
-                const flags = [
-                    '-d',
-                    options.forceRecreate ? '--force-recreate' : '',
-                    options.build ? '--build' : ''
-                ].filter(Boolean).join(' ');
-
-                const cmd = `sh -c 'cd ${workDir} && docker compose up ${flags}'`;
-                return authorized.exec(cmd, { env: options.env });
-            },
-
-            down: async (workDir, options = {}) => {
-                const flags = [
-                    options.removeOrphans ? '--remove-orphans' : ''
-                ].filter(Boolean).join(' ');
-
-                const cmd = `sh -c 'cd ${workDir} && docker compose down ${flags}'`;
-                return authorized.exec(cmd);
-            },
-
-            logs: async (workDir, service = '', options = {}) => {
-                const flags = [
-                    options.tail ? `--tail ${options.tail}` : '',
-                    options.follow ? '-f' : ''
-                ].filter(Boolean).join(' ');
-
-                const cmd = `sh -c 'cd ${workDir} && docker compose logs ${flags} ${service}'`;
-                return authorized.exec(cmd);
-            },
-
-            build: async (workDir, service = '', options = {}) => {
-                const flags = [
-                    options.noCache ? '--no-cache' : ''
-                ].filter(Boolean).join(' ');
-
-                const cmd = `sh -c 'cd ${workDir} && docker compose build ${flags} ${service}'`;
-                return authorized.exec(cmd);
-            },
-
-            waitForLog: async (workDir, service, pattern, timeoutSeconds = 30) => {
-                return new Promise((resolve, reject) => {
-                    let found = false;
-                    const timeout = setTimeout(() => {
-                        if (!found) {
-                            reject(new Error(`Timeout waiting for log pattern "${pattern}" in service "${service}"`));
-                        }
-                    }, timeoutSeconds * 1000);
-
-                    // Stream logs
-                    const cmd = `sh -c 'cd ${workDir} && docker compose logs -f --tail 100 ${service}'`;
-
-                    authorized.execStream(cmd, {
-                        onStdout: (line) => {
-                            if (found) return;
-                            if (line.includes(pattern)) {
-                                found = true;
-                                clearTimeout(timeout);
-                                resolve();
-                            }
-                        },
-                        onStderr: () => { } // Ignore stderr
-                    }).catch(err => {
-                        if (!found) {
-                            // If stream fails (e.g. container dies), we might want to reject
-                            // But for now let's just log or ignore?
-                            // If we reject here, we might race with the timeout.
-                            // Let's rely on timeout.
-                        }
-                    });
-                });
-            }
-        };
-
-        return asConditionalReturn<IDockerComposeOperations, C>(operations);
-    }
-}
-
-export function DockerCompose(): DockerComposeProvider {
-    return new DockerComposeProvider();
-}
diff --git a/packages/client-impl/src/providers/index.ts b/packages/client-impl/src/providers/index.ts
index a104ac1..46942b1 100644
--- a/packages/client-impl/src/providers/index.ts
+++ b/packages/client-impl/src/providers/index.ts
@@ -1,6 +1,5 @@
 // Active Providers
 export * from './proxmox-provider';
-export * from './docker-compose';
 export * from './terraform';
 export * from './satchel-provider';
 
@@ -8,5 +7,7 @@ export * from './satchel-provider';
 // - ansible -> @experiments/providers/ansible
 // - tailscale -> @experiments/providers/tailscale
 // - kubernetes -> @experiments/providers/kubernetes
+// - docker-compose -> @experiments/providers/docker-compose
+
 
 
diff --git a/packages/client-impl/src/providers/terraform.ts b/packages/client-impl/src/providers/terraform.ts
deleted file mode 100644
index 7a6ce0d..0000000
--- a/packages/client-impl/src/providers/terraform.ts
+++ /dev/null
```

</details>

---

### Commit: `f67b5e1`

**Message**: feat(experiments): add missing DockerCompose build steps for 100% coverage

```
Author: MSET Agent
Date: Mon Dec 22 17:15:47 2025 -0700

feat(experiments): add missing DockerCompose build steps for 100% coverage

- Add 'I build images in {string}' step
- Add 'I build service {string} in {string}' step
- Add 'I build service {string} in {string} with no cache' step
- All 4 providers now have 100% step coverage


 .../docker-compose/steps/mutating/stack.steps.ts       | 18 ++++++++++++++++++
 1 file changed, 18 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/experiments/src/providers/docker-compose/steps/mutating/stack.steps.ts b/packages/client-impl/experiments/src/providers/docker-compose/steps/mutating/stack.steps.ts
index b9ed79c..926489f 100644
--- a/packages/client-impl/experiments/src/providers/docker-compose/steps/mutating/stack.steps.ts
+++ b/packages/client-impl/experiments/src/providers/docker-compose/steps/mutating/stack.steps.ts
@@ -39,6 +39,24 @@ defineWhen('I restart service {string} in {string}', 'active', async (state, ser
     console.log(`[DockerCompose] Service restarted: ${service}`);
 });
 
+defineWhen('I build images in {string}', 'active', async (state, workDir: string) => {
+    const compose = state.node.use(DockerComposeProvider);
+    await compose.build(workDir);
+    console.log(`[DockerCompose] Images built: ${workDir}`);
+});
+
+defineWhen('I build service {string} in {string}', 'active', async (state, service: string, workDir: string) => {
+    const compose = state.node.use(DockerComposeProvider);
+    await compose.build(workDir, service);
+    console.log(`[DockerCompose] Service ${service} built in ${workDir}`);
+});
+
+defineWhen('I build service {string} in {string} with no cache', 'active', async (state, service: string, workDir: string) => {
+    const compose = state.node.use(DockerComposeProvider);
+    await compose.build(workDir, service, { noCache: true });
+    console.log(`[DockerCompose] Service ${service} built (no cache)`);
+});
+
 // ============================================================
 // INSPECTION
 // ============================================================
```

</details>

---

### Commit: `c8f39cf`

**Message**: feat(experiments): add DockerCompose provider module + remove deprecated providers

```
Author: MSET Agent
Date: Mon Dec 22 16:59:25 2025 -0700

feat(experiments): add DockerCompose provider module + remove deprecated providers

- Remove deprecated ansible.ts and tailscale-provider.ts from main
- Update providers/index.ts exports
- Add providers/docker-compose/ with modular structure
- DockerCompose: up, down, logs, build, ps, restart methods
- Add docker-compose.feature with 6 scenarios


 .../src/providers/docker-compose/index.ts          | 11 +++
 .../src/providers/docker-compose/provider.ts       | 90 ++++++++++++++++++++
 .../src/providers/docker-compose/steps/index.ts    |  5 ++
 .../docker-compose/steps/mutating/stack.steps.ts   | 78 +++++++++++++++++
 .../src/providers/docker-compose/types.ts          | 81 ++++++++++++++++++
 .../test/features/providers/docker-compose.feature | 46 ++++++++++
 packages/client-impl/src/providers/ansible.ts      | 31 -------
 packages/client-impl/src/providers/index.ts        |  8 +-
 .../src/providers/tailscale-provider.ts            | 99 ----------------------
 9 files changed, 315 insertions(+), 134 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/experiments/src/providers/docker-compose/index.ts b/packages/client-impl/experiments/src/providers/docker-compose/index.ts
new file mode 100644
index 0000000..8f47010
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/docker-compose/index.ts
@@ -0,0 +1,11 @@
+/**
+ * Docker Compose Provider - Public Exports
+ */
+export {
+    DockerComposeProvider,
+    IDockerCompose,
+    DockerComposeUpOptions,
+    DockerComposeDownOptions,
+    DockerComposeLogsOptions,
+    DockerComposeBuildOptions
+} from './provider';
diff --git a/packages/client-impl/experiments/src/providers/docker-compose/provider.ts b/packages/client-impl/experiments/src/providers/docker-compose/provider.ts
new file mode 100644
index 0000000..8b020c8
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/docker-compose/provider.ts
@@ -0,0 +1,90 @@
+/**
+ * Docker Compose Provider
+ * 
+ * Orchestrates Docker Compose stacks with type safety.
+ */
+
+import { defineProvider } from '../../factory/provider-factory';
+import {
+    IDockerCompose,
+    DockerComposeUpOptions,
+    DockerComposeDownOptions,
+    DockerComposeLogsOptions,
+    DockerComposeBuildOptions
+} from './types';
+
+/**
+ * Docker Compose provider for managing multi-container applications.
+ * 
+ * Requirements:
+ * - Capabilities: execute
+ * - Platform: linux
+ * 
+ * @example
+ * ```typescript
+ * const compose = linuxNode.use(DockerComposeProvider);
+ * await compose.up('/app/stack');
+ * await compose.logs('/app/stack', 'api');
+ * await compose.down('/app/stack');
+ * ```
+ */
+export const DockerComposeProvider = defineProvider<IDockerCompose, 'execute', never, 'linux'>({
+    name: 'docker-compose',
+    requires: {
+        capabilities: ['execute'],
+        platform: 'linux'
+    },
+    create: (node) => ({
+        up: async (workDir: string, options: DockerComposeUpOptions = {}) => {
+            const flags = [
+                '-d',
+                options.forceRecreate ? '--force-recreate' : '',
+                options.build ? '--build' : ''
+            ].filter(Boolean).join(' ');
+
+            return node.exec(`sh -c 'cd ${workDir} && docker compose up ${flags}'`);
+        },
+
+        down: async (workDir: string, options: DockerComposeDownOptions = {}) => {
+            const flags = [
+                options.removeOrphans ? '--remove-orphans' : '',
+                options.volumes ? '-v' : ''
+            ].filter(Boolean).join(' ');
+
+            return node.exec(`sh -c 'cd ${workDir} && docker compose down ${flags}'`);
+        },
+
+        logs: async (workDir: string, service = '', options: DockerComposeLogsOptions = {}) => {
+            const flags = [
+                options.tail ? `--tail ${options.tail}` : ''
+            ].filter(Boolean).join(' ');
+
+            return node.exec(`sh -c 'cd ${workDir} && docker compose logs ${flags} ${service}'`);
+        },
+
+        build: async (workDir: string, service = '', options: DockerComposeBuildOptions = {}) => {
+            const flags = [
+                options.noCache ? '--no-cache' : ''
+            ].filter(Boolean).join(' ');
+
+            return node.exec(`sh -c 'cd ${workDir} && docker compose build ${flags} ${service}'`);
+        },
+
+        ps: async (workDir: string) => {
+            return node.exec(`sh -c 'cd ${workDir} && docker compose ps'`);
+        },
+
+        restart: async (workDir: string, service = '') => {
+            return node.exec(`sh -c 'cd ${workDir} && docker compose restart ${service}'`);
+        }
+    })
+});
+
+// Re-export types
+export type {
+    IDockerCompose,
+    DockerComposeUpOptions,
+    DockerComposeDownOptions,
+    DockerComposeLogsOptions,
+    DockerComposeBuildOptions
+} from './types';
diff --git a/packages/client-impl/experiments/src/providers/docker-compose/steps/index.ts b/packages/client-impl/experiments/src/providers/docker-compose/steps/index.ts
new file mode 100644
index 0000000..c43d1e4
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/docker-compose/steps/index.ts
@@ -0,0 +1,5 @@
+/**
+ * Docker Compose Provider - Step Registration
+ */
+
+import './mutating/stack.steps';
diff --git a/packages/client-impl/experiments/src/providers/docker-compose/steps/mutating/stack.steps.ts b/packages/client-impl/experiments/src/providers/docker-compose/steps/mutating/stack.steps.ts
new file mode 100644
index 0000000..b9ed79c
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/docker-compose/steps/mutating/stack.steps.ts
@@ -0,0 +1,78 @@
+/**
+ * Docker Compose Provider - Mutating Steps
+ * 
+ * Steps for managing Docker Compose stacks.
+ * Capability: 'execute'
+ * Platform: 'linux'
+ */
+
+import { defineWhen, defineThen } from '../../../../steps/step-dsl';
+import { DockerComposeProvider } from '../..';
+
+// ============================================================
+// STACK LIFECYCLE
+// ============================================================
+
+defineWhen('I deploy stack in {string}', 'active', async (state, workDir: string) => {
+    const compose = state.node.use(DockerComposeProvider);
+    const output = await compose.up(workDir);
+    console.log(`[DockerCompose] Stack deployed: ${workDir}`);
+    return { ...state, evidence: { ...state.evidence, composeOutput: output } };
+});
+
+defineWhen('I deploy stack in {string} with build', 'active', async (state, workDir: string) => {
+    const compose = state.node.use(DockerComposeProvider);
+    const output = await compose.up(workDir, { build: true });
+    console.log(`[DockerCompose] Stack deployed with build: ${workDir}`);
+    return { ...state, evidence: { ...state.evidence, composeOutput: output } };
+});
+
+defineWhen('I tear down stack in {string}', 'active', async (state, workDir: string) => {
+    const compose = state.node.use(DockerComposeProvider);
+    await compose.down(workDir);
+    console.log(`[DockerCompose] Stack torn down: ${workDir}`);
+});
+
+defineWhen('I restart service {string} in {string}', 'active', async (state, service: string, workDir: string) => {
+    const compose = state.node.use(DockerComposeProvider);
+    await compose.restart(workDir, service);
+    console.log(`[DockerCompose] Service restarted: ${service}`);
+});
+
+// ============================================================
+// INSPECTION
+// ============================================================
+
+defineWhen('I check stack status in {string}', 'active', async (state, workDir: string) => {
+    const compose = state.node.use(DockerComposeProvider);
+    const output = await compose.ps(workDir);
+    console.log(`[DockerCompose] Stack status checked`);
+    return { ...state, evidence: { ...state.evidence, stackStatus: output } };
+});
+
+defineWhen('I get logs from {string} in {string}', 'active', async (state, service: string, workDir: string) => {
+    const compose = state.node.use(DockerComposeProvider);
+    const output = await compose.logs(workDir, service, { tail: 100 });
+    console.log(`[DockerCompose] Got logs for ${service}`);
+    return { ...state, evidence: { ...state.evidence, serviceLogs: output } };
+});
+
+// ============================================================
+// VERIFICATION
+// ============================================================
+
+defineThen('the stack should be running', 'active', async (state) => {
+    const status = state.evidence?.stackStatus as string | undefined;
+    if (!status) {
+        throw new Error('No stack status in evidence. Run "I check stack status" first.');
+    }
+    if (!status.includes('running')) {
+        throw new Error('Stack is not running');
+    }
+    console.log('[DockerCompose] Stack is running');
+});
+
+defineThen('I can attach the docker-compose provider', 'active', async (state) => {
+    state.node.use(DockerComposeProvider);
+    console.log('[DockerCompose] Provider attached');
+});
diff --git a/packages/client-impl/experiments/src/providers/docker-compose/types.ts b/packages/client-impl/experiments/src/providers/docker-compose/types.ts
new file mode 100644
index 0000000..fee24bc
--- /dev/null
+++ b/packages/client-impl/experiments/src/providers/docker-compose/types.ts
@@ -0,0 +1,81 @@
+/**
+ * Docker Compose Provider Types
+ */
+
+// ============================================================
+// OPTIONS
+// ============================================================
+
+export interface DockerComposeUpOptions {
+    /** Force recreate containers */
+    forceRecreate?: boolean;
+    /** Build images before starting */
+    build?: boolean;
+    /** Environment variables */
+    env?: Record<string, string>;
+}
+
+export interface DockerComposeDownOptions {
+    /** Remove orphan containers */
+    removeOrphans?: boolean;
+    /** Remove volumes */
+    volumes?: boolean;
+}
+
+export interface DockerComposeLogsOptions {
+    /** Number of lines to show from end of logs */
+    tail?: number;
+}
+
+export interface DockerComposeBuildOptions {
+    /** Build without cache */
+    noCache?: boolean;
+}
+
+// ============================================================
+// API INTERFACE
+// ============================================================
+
+/**
+ * Docker Compose operations interface.
+ */
+export interface IDockerCompose {
+    /**
+     * Run `docker compose up -d`
+     * @param workDir - Directory containing docker-compose.yml
+     */
+    up(workDir: string, options?: DockerComposeUpOptions): Promise<string>;
+
+    /**
+     * Run `docker compose down`
+     * @param workDir - Directory containing docker-compose.yml
+     */
+    down(workDir: string, options?: DockerComposeDownOptions): Promise<string>;
+
+    /**
+     * Run `docker compose logs`
+     * @param workDir - Directory containing docker-compose.yml
+     * @param service - Optional service name
+     */
+    logs(workDir: string, service?: string, options?: DockerComposeLogsOptions): Promise<string>;
+
+    /**
+     * Run `docker compose build`
+     * @param workDir - Directory containing docker-compose.yml
+     * @param service - Optional service name
+     */
+    build(workDir: string, service?: string, options?: DockerComposeBuildOptions): Promise<string>;
+
+    /**
+     * Run `docker compose ps`
+     * @param workDir - Directory containing docker-compose.yml
+     */
+    ps(workDir: string): Promise<string>;
+
+    /**
+     * Run `docker compose restart`
+     * @param workDir - Directory containing docker-compose.yml
+     * @param service - Optional service name
+     */
+    restart(workDir: string, service?: string): Promise<string>;
+}
diff --git a/packages/client-impl/experiments/test/features/providers/docker-compose.feature b/packages/client-impl/experiments/test/features/providers/docker-compose.feature
new file mode 100644
index 0000000..afdde10
--- /dev/null
+++ b/packages/client-impl/experiments/test/features/providers/docker-compose.feature
@@ -0,0 +1,46 @@
+@docker-compose
+Feature: Docker Compose Provider
+  As a DevOps engineer
+  I want to manage Docker Compose stacks
+  So that I can deploy multi-container applications
+
+  Background:
+    Given I have a fresh node
+    When I connect to "docker-host" via SSH
+    And I authorize with execute capability
+
+  # ============================================================
+  # PROVIDER ATTACHMENT
+  # ============================================================
+
+  Scenario: Attach Docker Compose provider
+    Then I can attach the docker-compose provider
+
+  # ============================================================
+  # STACK LIFECYCLE
+  # ============================================================
+
+  Scenario: Deploy a stack
+    When I deploy stack in "/app/my-stack"
+    And I check stack status in "/app/my-stack"
+    Then the stack should be running
+
+  Scenario: Deploy a stack with build
+    When I deploy stack in "/app/my-stack" with build
+    Then the stack should be running
+
+  Scenario: Tear down a stack
+    When I deploy stack in "/app/my-stack"
+    And I tear down stack in "/app/my-stack"
+
+  # ============================================================
+  # SERVICE MANAGEMENT
+  # ============================================================
+
+  Scenario: Restart a service
+    When I deploy stack in "/app/my-stack"
+    And I restart service "api" in "/app/my-stack"
+
+  Scenario: Get service logs
+    When I deploy stack in "/app/my-stack"
+    And I get logs from "api" in "/app/my-stack"
diff --git a/packages/client-impl/src/providers/ansible.ts b/packages/client-impl/src/providers/ansible.ts
deleted file mode 100644
index 0a2db3b..0000000
--- a/packages/client-impl/src/providers/ansible.ts
+++ /dev/null
@@ -1,31 +0,0 @@
-import { ITypedProvider, INodeBuilderRaw, Capability, ProviderSecretRequirement, ExecOptions, HasCapability } from '@mset/client-api';
-
-export interface AnsibleClient {
-    playbook(playbookPath: string, inventoryPath: string, options?: ExecOptions): Promise<string>;
-    syntaxCheck(playbookPath: string, inventoryPath: string): Promise<string>;
-    ping(inventoryPath: string): Promise<string>;
-}
-
-export class AnsibleProvider implements ITypedProvider<AnsibleClient, 'execute'> {
-    public readonly name = 'ansible';
-    public readonly requiredSecrets: ProviderSecretRequirement[] = [];
-    public readonly requiredCapabilities: ('execute')[] = ['execute'];
-
-    public attachTyped<C extends Capability>(node: INodeBuilderRaw<C>): HasCapability<C, 'execute'> extends true ? AnsibleClient : never {
-        const executor = node as unknown as INodeBuilderRaw<'execute'>;
-
-        const client: AnsibleClient = {
-            async playbook(playbookPath: string, inventoryPath: string, options?: ExecOptions): Promise<string> {
-                return executor.exec(`ansible-playbook -i ${inventoryPath} ${playbookPath}`, options);
-            },
-            async syntaxCheck(playbookPath: string, inventoryPath: string): Promise<string> {
-                return executor.exec(`ansible-playbook -i ${inventoryPath} ${playbookPath} --syntax-check`);
-            },
-            async ping(inventoryPath: string): Promise<string> {
-                return executor.exec(`ansible all -i ${inventoryPath} -m ping`);
-            }
-        };
-
-        return client as (HasCapability<C, 'execute'> extends true ? AnsibleClient : never);
-    }
-}
diff --git a/packages/client-impl/src/providers/index.ts b/packages/client-impl/src/providers/index.ts
index 09b16d0..0a4ed91 100644
--- a/packages/client-impl/src/providers/index.ts
+++ b/packages/client-impl/src/providers/index.ts
@@ -1,11 +1,11 @@
 // Active Providers
 export * from './proxmox-provider';
-export * from './tailscale-provider';
 export * from './docker-compose';
 export * from './terraform';
-export * from './ansible';
 export * from './kubernetes';
 export * from './satchel-provider';
 
-// Experimental providers are in ./experimental/ and not exported by default
-// To use them, import directly: import { AnsibleProvider } from '@mset/client-impl/providers/experimental/ansible';
+// Migrated to experiments (type-safe implementations):
+// - ansible -> @experiments/providers/ansible
+// - tailscale -> @experiments/providers/tailscale
+
diff --git a/packages/client-impl/src/providers/tailscale-provider.ts b/packages/client-impl/src/providers/tailscale-provider.ts
deleted file mode 100644
index 6094221..0000000
--- a/packages/client-impl/src/providers/tailscale-provider.ts
+++ /dev/null
@@ -1,99 +0,0 @@
-/**
- * TailscaleProvider - Tailscale operations
- */
-
-import {
-    INodeBuilderRaw,
-    ITypedProvider,
-    Capability,
-    ProviderSecretRequirement,
-    ITailscaleOperations,
-    TailscaleStatus,
-    HasCapability
-} from '@mset/client-api';
-
-
-
-/**
- * Helper to cast operations to the conditional return type.
- * This is safe because requiredCapabilities is checked before attachTyped is called.
- */
-function asConditionalReturn<T, C extends Capability>(
-    ops: T
-): HasCapability<C, 'execute'> extends true ? T : never {
-    return ops as HasCapability<C, 'execute'> extends true ? T : never;
-}
-
-export class TailscaleProvider implements ITypedProvider<ITailscaleOperations, 'execute', 'linux'> {
-    readonly name = 'tailscale';
-    readonly requiredSecrets: ProviderSecretRequirement[] = [];
-    readonly requiredCapabilities: ('execute')[] = ['execute'];
-
-    constructor(private config: { socketPath?: string } = {}) { }
-
-    attachTyped<C extends Capability>(node: INodeBuilderRaw<C, any, any, 'linux'>): HasCapability<C, 'execute'> extends true ? ITailscaleOperations : never {
-        // Safe cast: requiredCapabilities ensures 'execute' is present
-        const authorized = node as unknown as INodeBuilderRaw<'execute', any, any, 'linux'>;
-
-        const socketArg = this.config.socketPath ? `--socket=${this.config.socketPath}` : '';
-
-        const operations: ITailscaleOperations = {
-            status: async () => {
-                const json = await authorized.exec(`tailscale ${socketArg} status --json`);
-                const status = JSON.parse(json);
-                return {
-                    ipv4: status.TailscaleIPs?.[0] || '',
-                    hostname: status.Self?.HostName || '',
-                    backendState: status.BackendState
-                };
-            },
-
-            install: async (options?: { userspace?: boolean }) => {
-                if (options?.userspace) {
-                    await authorized.exec('curl -fsSL https://tailscale.com/install.sh | sh');
-                } else {
-                    await authorized.exec('curl -fsSL https://tailscale.com/install.sh | sh');
-                }
-            },
-
-            up: async (options: { authKey: string; hostname?: string; tags?: string[] }) => {
-                const tags = options.tags ? `--advertise-tags=${options.tags.join(',')}` : '';
-                const hostname = options.hostname ? `--hostname=${options.hostname}` : '';
-                await authorized.exec(`tailscale ${socketArg} up --authkey=${options.authKey} ${tags} ${hostname} --accept-routes`);
-            },
-
-            waitForHealthy: async (timeoutMs = 30000) => {
-                const startTime = Date.now();
-                while (Date.now() - startTime < timeoutMs) {
-                    try {
-                        const json = await authorized.exec(`tailscale ${socketArg} status --json`);
-                        const status = JSON.parse(json);
-                        if (status.BackendState === 'Running') {
-                            return {
-                                ipv4: status.TailscaleIPs?.[0] || '',
-                                hostname: status.Self?.HostName || '',
-                                backendState: status.BackendState
-                            };
-                        }
-                    } catch {
-                        // Ignore
-                    }
-                    await new Promise(r => setTimeout(r, 1000));
-                }
-                throw new Error('Tailscale failed to become healthy');
-            },
-
-            ping: async (ip: string) => {
-                try {
-                    await authorized.exec(`tailscale ${socketArg} ping -c 1 ${ip}`);
-                    return { reachable: true };
-                } catch {
```

</details>

---

