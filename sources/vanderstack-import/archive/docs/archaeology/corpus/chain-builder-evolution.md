# Archaeology Review: chain-builder-evolution

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `chain-builder-evolution` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/chain-builder-evolution-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: chain-builder-evolution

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
5. **Focus on your domain**: Only analyze patterns relevant to `chain-builder-evolution`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `chain-builder-evolution`

```
2c1fc79 feat: add runtime topology tracking to FluentChainBuilder (Phase 3)
9180a9a docs: add anti-pattern warning about extending FluentChainBuilder
cf74834 refactor: extract NodeBuilder utilities to mixins
d48648b feat: add @mset/client-impl core with NodeBuilder and executors
```

---

## Commit Details

### Commit: `2c1fc79`

**Message**: feat: add runtime topology tracking to FluentChainBuilder (Phase 3)

```
Author: Shadow Runner
Date: Mon Jan 5 15:53:52 2026 -0700

feat: add runtime topology tracking to FluentChainBuilder (Phase 3)

- Add runtimeTopology property to FluentChainBuilder
- Update ssh() to track host + edge via runtimeAddHost()
- Update pct() to track child node via runtimeAddNode()
- Update docker() to track child node via runtimeAddNode()
- Add getRuntimeTopology() method to get current state
- Add inspectTopology() method for formatted debug output

Debugging is now straightforward:
const chain = mset().ssh('p1').ssh('p2').pct(100);
console.log(chain.inspectTopology());
// Topology State:
//   currentHost: p2:lxc:100
//   path: local → p1 → p2 → p2:lxc:100
//   hosts: 3 known
//   edges: 3 proven connections

All 61 tests pass.


 packages/client/client-fluent/src/chain-builder.ts | 66 ++++++++++++++++++++--
 1 file changed, 62 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index c7d5ad4..883061a 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -22,6 +22,13 @@ import type { Grant } from '@mset/grants';
 import { secGrant } from '@mset/grants';
 import { enrichError } from '@mset/middleware-errors';
 import { AgentDiagnosticError } from '@mset/agent-errors';
+import {
+    type RuntimeTopologyState,
+    createEmptyRuntimeTopology,
+    runtimeAddHost,
+    runtimeAddNode,
+    formatTopology,
+} from '@mset/topology';
 import {
     type ChainProviderFactory,
     type ChainExecutor,
@@ -874,6 +881,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     private readonly traceRecords: MsetTraceRecord[];
     /** Session state for persistent cwd/env */
     private readonly sessionState: SessionOptions;
+    /** Runtime topology state for debugging and validation */
+    private readonly runtimeTopology: RuntimeTopologyState;
 
     constructor(
         steps: ChainStep[] = [],
@@ -883,7 +892,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         traceRecords: MsetTraceRecord[] = [],
         context?: IContext<Grant>,
         secretProvider?: ISecretProvider | null,
-        sessionState?: SessionOptions
+        sessionState?: SessionOptions,
+        runtimeTopology?: RuntimeTopologyState
     ) {
         this.steps = steps;
         this.options = options;
@@ -894,6 +904,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         this.context = context ?? createContext() as IContext<Grant>;
         this.secretProvider = secretProvider ?? null;
         this.sessionState = sessionState ?? {};
+        // Initialize or reuse runtime topology tracking
+        this.runtimeTopology = runtimeTopology ?? createEmptyRuntimeTopology();
     }
 
     /**
@@ -1225,6 +1237,10 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             target: host,
             options: { host, user, keySecret: options?.keySecret, mode: stepMode },
         };
+
+        // Update runtime topology: add host with edge from current position
+        const updatedTopology = runtimeAddHost(this.runtimeTopology, host, 'linux');
+
         return new FluentChainBuilder(
             [...this.steps, step],
             this.options,
@@ -1232,7 +1248,9 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             stepMode,
             this.traceRecords,
             this.context,
-            this.secretProvider
+            this.secretProvider,
+            this.sessionState,
+            updatedTopology
         );
     }
 
@@ -1243,11 +1261,16 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         this.recordTrace('lxc', 'pct', [vmid, options]);
 
         const stepMode = this.resolveMode(options?.mode);
+        const nodeId = `${this.runtimeTopology.currentHost}:lxc:${vmid}`;
         const step: LxcStep = {
             type: 'lxc',
             target: `lxc-${vmid}`,
             options: { container: String(vmid), mode: stepMode },
         };
+
+        // Update runtime topology: add child node
+        const updatedTopology = runtimeAddNode(this.runtimeTopology, nodeId, 'linux');
+
         return new FluentChainBuilder(
             [...this.steps, step],
             this.options,
@@ -1255,7 +1278,9 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             stepMode,
             this.traceRecords,
             this.context,
-            this.secretProvider
+            this.secretProvider,
+            this.sessionState,
+            updatedTopology
         );
     }
 
@@ -1267,11 +1292,16 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
         const runtime = options?.runtime ?? 'docker';
         const stepMode = this.resolveMode(options?.mode);
+        const nodeId = `${this.runtimeTopology.currentHost}:docker:${container}`;
         const step: DockerStep = {
             type: 'docker',
             target: container,
             options: { container, runtime, mode: stepMode },
         };
+
+        // Update runtime topology: add child node
+        const updatedTopology = runtimeAddNode(this.runtimeTopology, nodeId, 'linux');
+
         return new FluentChainBuilder(
             [...this.steps, step],
             this.options,
@@ -1279,10 +1309,38 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             stepMode,
             this.traceRecords,
             this.context,
-            this.secretProvider
+            this.secretProvider,
+            this.sessionState,
+            updatedTopology
         );
     }
 
+    /**
+     * Get the current runtime topology state.
+     * 
+     * Useful for debugging and pre-flight validation.
+     * 
+     * @example
+     * ```typescript
+     * const chain = mset().ssh('p1').ssh('p2').pct(100);
+     * console.log(formatTopology(chain.getRuntimeTopology()));
+     * // Topology State:
+     * //   currentHost: p2:lxc:100
+     * //   path: local → p1 → p2 → p2:lxc:100
+     * ```
+     */
+    getRuntimeTopology(): RuntimeTopologyState {
+        return this.runtimeTopology;
+    }
+
+    /**
+     * Get formatted topology state as a string.
+     * Convenience method for debugging.
+     */
+    inspectTopology(): string {
+        return formatTopology(this.runtimeTopology);
+    }
+
     /**
      * Resolve all secrets needed by the chain from the vault.
      * 
```

</details>

---

### Commit: `9180a9a`

**Message**: docs: add anti-pattern warning about extending FluentChainBuilder

```
Author: Shadow Runner
Date: Sat Jan 3 16:11:42 2026 -0700

docs: add anti-pattern warning about extending FluentChainBuilder

- Add '⚠️ Critical: Do NOT Extend FluentChainBuilder' section to contrib README
- Include 3-Question Test for method placement decisions
- Add note to progressive-enhancement.md about .use() pattern
- Reference case-study-fluent-provider-composition.md

This prevents future confusion about where provider methods belong.


 docs/philosophy/progressive-enhancement.md |  7 ++++++
 packages/contrib/contrib/README.md         | 39 ++++++++++++++++++++++++++++++
 2 files changed, 46 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/philosophy/progressive-enhancement.md b/docs/philosophy/progressive-enhancement.md
index f124d87..2d1e628 100644
--- a/docs/philosophy/progressive-enhancement.md
+++ b/docs/philosophy/progressive-enhancement.md
@@ -64,6 +64,13 @@ await execCtx.use(ShellProvider).exec('ls');
 
 **Who uses this**: Developers who want compiler-checked operations, larger automation projects.
 
+> [!NOTE]
+> **Provider Access at Any Level**: To use provider operations (diagnostics, services, etc.), use `.use()`:
+> ```typescript
+> await mset().ssh('host').use(DiagnosticsProvider).logs({ lines: 50 });
+> ```
+> This pattern works at all levels. See [`@mset/contrib` README](../packages/contrib/contrib/README.md#-critical-do-not-extend-fluentchainbuilder) for why providers are composed via `.use()` rather than added directly to the chain.
+
 ### Level 3: Provider Composition
 
 Uses multiple providers together, spawns child contexts.
diff --git a/packages/contrib/contrib/README.md b/packages/contrib/contrib/README.md
index ae1a664..a06ed4c 100644
--- a/packages/contrib/contrib/README.md
+++ b/packages/contrib/contrib/README.md
@@ -61,6 +61,45 @@ import {
 
 ---
 
+## ⚠️ Critical: Do NOT Extend FluentChainBuilder
+
+> [!CAUTION]
+> **Never add methods directly to `FluentChainBuilder`**. This is an anti-pattern that doesn't scale.
+
+### Why?
+
+If every provider added methods to `FluentChainBuilder`, it would become a "god object" with hundreds of methods. We had this problem and fixed it via the **Clean Break Migration** (see [case-study-fluent-provider-composition.md](./docs/case-study-fluent-provider-composition.md)).
+
+### The Correct Pattern
+
+Providers are composed onto chains via `.use()`:
+
+```typescript
+// ❌ WRONG: Adding .myProvider() to FluentChainBuilder
+await mset().ssh('host').myProvider().doSomething();
+
+// ✅ CORRECT: Compose via .use()
+await mset().ssh('host').use(MyProvider).doSomething();
+```
+
+### What Goes Where
+
+| Type | Where | Examples |
+|------|-------|----------|
+| **Navigation methods** | FluentChainBuilder | `ssh()`, `pct()`, `docker()`, `vault()` |
+| **Core execution** | FluentChainBuilder | `exec()`, `execScript()`, `writeFile()`, `readFile()` |
+| **Provider operations** | Provider via `.use()` | `logs()`, `service()`, `deploy()`, `status()` |
+
+### The 3-Question Test
+
+Before adding a method to FluentChainBuilder, ask:
+
+1. **Is it about chain navigation?** (changing position: SSH, LXC, Docker) → FluentChainBuilder
+2. **Is it a core execution primitive?** (exec, file I/O) → FluentChainBuilder  
+3. **Is it an operational concern?** (diagnostics, services, deployments) → **Use a Provider**
+
+If in doubt, make it a provider. You can always promote later.
+
 ## Quick Start
 
 ### Minimal Provider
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

### Commit: `d48648b`

**Message**: feat: add @mset/client-impl core with NodeBuilder and executors

```
Author: MSET Agent
Date: Sat Dec 20 13:45:31 2025 -0700

feat: add @mset/client-impl core with NodeBuilder and executors

Core implementation of the Project-MSET 01 client:

Builder Pattern:
- NodeBuilderImpl: Type-state builder with capability tracking
- HybridFactory: Creates connected clients
- PolicyService: Enforces authorization policies

Executor Chain:
- ProductionGuardExecutor: Blocks dangerous commands on prod
- TopologyExecutor: Routes commands through graph
- LoggingExecutor: Audit trail for all operations
- RealExecutor: Actual command execution via SSH
- DryRunExecutor: Simulation mode for testing

Philosophy: Type-state security ensures you can't execute
commands until properly authorized.


 packages/client-impl/package.json                  |  33 ++
 packages/client-impl/src/builder/hybrid-factory.ts |  45 ++
 packages/client-impl/src/builder/index.ts          |  15 +
 packages/client-impl/src/builder/node-builder.ts   | 457 +++++++++++++++++++++
 packages/client-impl/src/builder/policy-service.ts | 110 +++++
 packages/client-impl/src/builder/remediation.ts    | 273 ++++++++++++
 packages/client-impl/src/errors.ts                 | 145 +++++++
 .../client-impl/src/execution/dry-run-executor.ts  |  75 ++++
 packages/client-impl/src/execution/index.ts        |   5 +
 .../client-impl/src/execution/logging-executor.ts  | 147 +++++++
 .../src/execution/production-guard-executor.ts     | 121 ++++++
 .../client-impl/src/execution/real-executor.ts     | 198 +++++++++
 .../client-impl/src/execution/ssh-key-manager.ts   |  68 +++
 .../client-impl/src/execution/topology-executor.ts |  91 ++++
 packages/client-impl/src/index.ts                  |  66 +++
 packages/client-impl/tsconfig.json                 |  17 +
 16 files changed, 1866 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/package.json b/packages/client-impl/package.json
new file mode 100644
index 0000000..3edd3f2
--- /dev/null
+++ b/packages/client-impl/package.json
@@ -0,0 +1,33 @@
+{
+    "name": "@mset/client-impl",
+    "version": "0.1.0",
+    "description": "Implementation of the Proxmox Client",
+    "main": "dist/index.js",
+    "types": "dist/index.d.ts",
+    "scripts": {
+        "build": "tsc",
+        "lint": "eslint src/**/*.ts",
+        "test": "jest"
+    },
+    "keywords": [
+        "proxmox",
+        "client",
+        "implementation"
+    ],
+    "author": "",
+    "license": "ISC",
+    "dependencies": {
+        "@mset/client-api": "workspace:*",
+        "node-ssh": "^13.1.0",
+        "ssh2": "^1.15.0"
+    },
+    "devDependencies": {
+        "@jest/globals": "^30.2.0",
+        "@types/jest": "^29.5.14",
+        "@types/node": "^25.0.2",
+        "@types/ssh2": "^1.15.0",
+        "jest": "^29.7.0",
+        "ts-jest": "^29.2.5",
+        "typescript": "^5.9.3"
+    }
+}
\ No newline at end of file
diff --git a/packages/client-impl/src/builder/hybrid-factory.ts b/packages/client-impl/src/builder/hybrid-factory.ts
new file mode 100644
index 0000000..dc7aa26
--- /dev/null
+++ b/packages/client-impl/src/builder/hybrid-factory.ts
@@ -0,0 +1,45 @@
+import { createNodeBuilder } from './node-builder';
+import { INodeBuilderRaw, ProxmoxClientOptions, SshOptions, asHostname } from '@mset/client-api';
+import { RealExecutor } from '../execution/real-executor';
+import { TopologyExecutor } from '../execution/topology-executor';
+import { ProductionGuardExecutor } from '../execution/production-guard-executor';
+
+/**
+ * Create a NodeBuilder backed by RealExecutor with TopologyExecutor and ProductionGuard.
+ * 
+ * Executor chain: ProductionGuard -> Topology -> RealExecutor
+ * 
+ * This is the primary entry point for builder creation.
+ */
+export function createHybridBuilder(host: string, options: Partial<ProxmoxClientOptions> = {}): INodeBuilderRaw<never> {
+    // 1. Create the executor chain: ProductionGuard -> Topology -> RealExecutor
+    const realExecutor = new RealExecutor();
+    const topologyExecutor = new TopologyExecutor(realExecutor);
+    const executor = new ProductionGuardExecutor(topologyExecutor);
+
+    let builder = createNodeBuilder({ executor });
+
+    // 2. Add initial SSH connection
+    const sshOptions: SshOptions = {
+        user: 'root',
+        port: 22,
+        keySecret: options.sshKeySecret
+    };
+    builder = builder.ssh(asHostname(host), sshOptions);
+
+    // 3. Add secret requirement if keySecret is present
+    if (options.sshKeySecret) {
+        builder = builder.withSecret(options.sshKeySecret);
+    }
+
+    // 4. Apply Dry Run Checkpoint if requested
+    if (options.dryRun) {
+        console.log('[HybridBuilder] Enabling Dry Run Checkpoint (Mock Strategy)');
+        builder = builder.checkpoint('dry-run', {
+            strategy: 'mock',
+            fallback: '[DRY RUN]'
+        });
+    }
+
+    return builder;
+}
diff --git a/packages/client-impl/src/builder/index.ts b/packages/client-impl/src/builder/index.ts
new file mode 100644
index 0000000..6ae6b94
--- /dev/null
+++ b/packages/client-impl/src/builder/index.ts
@@ -0,0 +1,15 @@
+/**
+ * Builder module exports.
+ */
+
+export * from '../topology/graph';
+export * from '../topology/loader';
+export * from '../topology/events';
+export * from './remediation';
+export * from '../secrets/chain';
+export * from './policy-service';
+export * from './node-builder';
+
+
+
+
diff --git a/packages/client-impl/src/builder/node-builder.ts b/packages/client-impl/src/builder/node-builder.ts
new file mode 100644
index 0000000..a9b86dd
--- /dev/null
+++ b/packages/client-impl/src/builder/node-builder.ts
@@ -0,0 +1,457 @@
+/**
+ * NodeBuilderImpl - Type-State Secure Implementation
+ * 
+ * Implements INodeBuilderRaw with capability-based security.
+ * 
+ * @typeParam C - Capability set (tracked at type level)
+ * @typeParam S - Secret key set (tracked at type level)
+ */
+
+import {
+    INodeBuilderRaw,
+    Capability,
+    ExecOptions,
+    SshOptions,
+    ConditionalMethod,
+    Hostname,
+    asHostname,
+    // IProvider,
+    IExecutor,
+    DryRunConfig,
+    SecretKey,
+    ITypedProvider,
+    ChainStep,
+    unwrap
+} from '@mset/client-api';
+import { RealExecutor } from '../execution/real-executor';
+import { DryRunExecutor } from '../execution/dry-run-executor';
+import { getTopologyGraph } from '../topology/graph';
+import { getDefaultPolicyService } from './policy-service';
+import { getDefaultSecretProvider } from '../secrets/chain';
+import { FileTransfer } from '../utils/file-transfer';
+import { TopologyNavigator } from '../topology/navigator';
+
+import * as fs from 'fs';
+import * as path from 'path';
+
+
+
+/**
+ * Configuration for NodeBuilderImpl.
+ */
+export interface NodeBuilderImplConfig {
+    /** Parent node (for nested builders) */
+    parent?: INodeBuilderRaw<Capability, string>;
+
+    /** Execution strategy (Real vs Dry Run) */
+    executor?: IExecutor;
+}
+
+/**
+ * Implementation of the type-safe NodeBuilder.
+ * 
+ * @typeParam C - Capability phantom type
+ * @typeParam S - Secret key phantom type
+ */
+export class NodeBuilderImpl<
+    C extends Capability | string = never,
+    S extends string = never
+> implements INodeBuilderRaw<C, S> {
+    private chain: ChainStep[] = [];
+    private secrets: Array<{ key: string; optional?: boolean }> = [];
+    private resolvedSecrets: Map<string, string> = new Map();
+    private capabilities: Set<Capability> = new Set();
+    private config: NodeBuilderImplConfig;
+
+    constructor(config: NodeBuilderImplConfig = {}) {
+        this.config = {
+            ...config,
+            executor: config.executor || new RealExecutor()
+        };
+    }
+
+    // ============================================================
+    // NAVIGATION
+    // ============================================================
+
+    ssh(host: Hostname, options?: SshOptions): INodeBuilderRaw<C, S> {
+        const next = this.clone<C, S>();
+        next.chain.push({ type: 'ssh', target: host, options });
+        return next;
+    }
+
+    lxc(id: number | string): INodeBuilderRaw<C, S> {
+        const idStr = String(id);
+        this.validateTarget(idStr, 'lxc');
+
+        const next = this.clone<C, S>();
+        next.chain.push({ type: 'lxc', target: idStr });
+        return next;
+    }
+
+    docker(container: string): INodeBuilderRaw<C, S> {
+        this.validateTarget(container, 'docker');
+
+        const next = this.clone<C, S>();
+        next.chain.push({ type: 'docker', target: container });
+        return next;
+    }
+
+    private validateTarget(target: string, type: string): void {
+        // 1. Sanity Check (No shell injection)
+        if (!/^[a-zA-Z0-9-_.]+$/.test(target)) {
+            throw new Error(`Invalid ${type} target '${target}': Must contain only alphanumeric characters, dashes, underscores, or dots.`);
+        }
+
+        // 2. Topology Check (Warn/Throw if unknown)
+        // We only check if we are NOT in a dry-run or test environment where topology might be empty.
+        // For now, we'll just log a warning if it's missing to avoid breaking existing scripts that don't use topology.
+        // In strict mode, this should throw.
+        const graph = getTopologyGraph();
+        // We can't easily check existence without knowing the full path context (which node we are on).
+        // But we can check if *any* node with this ID exists in the graph as a heuristic.
+        // const exists = graph.getNode(target);
+        // if (!exists) {
+        //     console.warn(`[NodeBuilder] Warning: Target '${target}' not found in Topology.`);
+        // }
+    }
+
+    connectTo(destination: string): INodeBuilderRaw<C, S> {
+        return TopologyNavigator.navigate(this as unknown as INodeBuilderRaw<C, S>, destination);
+    }
+
+    // ============================================================
+    // REQUIREMENT ACCUMULATION
+    // ============================================================
+
+    /**
+     * Declare a required secret.
+     * Supports both branded SecretKey (type-safe) and plain strings (legacy).
+     */
+    withSecret<K extends string>(
+        key: SecretKey<K> | string,
+        options?: { optional?: boolean }
+    ): INodeBuilderRaw<C, S | K> {
+        const next = this.clone<C, S | K>();
+        // Extract the actual string from branded or plain type
+        const keyString = key as string;
+        next.secrets.push({ key: keyString, optional: options?.optional });
+        return next;
+    }
+
+    withSecrets(keys: string[]): INodeBuilderRaw<C, S> {
+        const next = this.clone<C, S>();
+        for (const key of keys) {
+            next.secrets.push({ key });
+        }
+        return next;
+    }
+
+    // ============================================================
+    // GATES
+    // ============================================================
+
+    async authorize(): Promise<INodeBuilderRaw<C | 'execute', S>> {
+        // Check policy
+        const policyService = getDefaultPolicyService();
+        const decision = await policyService.checkPolicy([
+            { type: 'permission', action: 'execute', resource: '*' }
+        ]);
+
+        if (!decision.allowed) {
+            throw new Error(`Authorization denied: ${decision.reason}`);
+        }
+
+        // Resolve secrets (Lazy Resolution - happens here, not at construction)
+        const secretProvider = getDefaultSecretProvider();
+        const resolved = new Map<string, string>();
+        for (const secret of this.secrets) {
+            const resolution = await secretProvider.resolve(secret.key);
+            if (resolution === null && !secret.optional) {
+                throw new Error(`Required secret '${secret.key}' not found`);
+            }
+            if (resolution) {
+                resolved.set(secret.key, resolution.value);
+            }
+        }
+
+        // Return elevated node
+        const elevated = this.clone<C | 'execute', S>();
+        elevated.capabilities.add('execute');
+        elevated.resolvedSecrets = resolved;
+        return elevated;
+    }
+
+    private async _elevate(): Promise<INodeBuilderRaw<C | 'mutate', S>> {
+        if (!this.capabilities.has('execute')) {
+            throw new Error('Cannot elevate without execute capability');
+        }
+        const elevated = this.clone<C | 'mutate', S>();
+        elevated.capabilities.add('mutate');
+        return elevated;
+    }
+
+    elevate: ConditionalMethod<C, 'execute', () => Promise<INodeBuilderRaw<C | 'mutate', S>>> =
+        (() => this._elevate()) as unknown as ConditionalMethod<C, 'execute', () => Promise<INodeBuilderRaw<C | 'mutate', S>>>;
+
+    private async _escalate(): Promise<INodeBuilderRaw<C | 'destroy', S>> {
+        if (!this.capabilities.has('mutate')) {
+            throw new Error('Cannot escalate without mutate capability');
+        }
+        const elevated = this.clone<C | 'destroy', S>();
+        elevated.capabilities.add('destroy');
+        return elevated;
+    }
+
+    escalate: ConditionalMethod<C, 'mutate', () => Promise<INodeBuilderRaw<C | 'destroy', S>>> =
+        (() => this._escalate()) as unknown as ConditionalMethod<C, 'mutate', () => Promise<INodeBuilderRaw<C | 'destroy', S>>>;
+
+    // ============================================================
+    // SECRET ACCESS
+    // ============================================================
+
+    /**
+     * Get a resolved secret value.
+     * Type-safe: only secrets declared via withSecret() are accessible.
+     */
+    getSecret<K extends S>(key: SecretKey<K>): ConditionalMethod<C, 'execute', string> {
+        if (!this.capabilities.has('execute')) {
+            throw new Error('Cannot access secrets without execute capability. Call .authorize() first.');
+        }
+        const k = key as unknown as string;
+        const val = this.resolvedSecrets.get(k);
+        if (!val) {
+            throw new Error(`Secret '${k}' not found in resolved secrets.`);
+        }
+        return val as ConditionalMethod<C, 'execute', string>;
+    }
+
+    extractSecret<K extends string>(
+        key: SecretKey<K> | string,
+        extractor: import('@mset/client-api').SecretExtractor
+    ): ConditionalMethod<C, 'execute', Promise<INodeBuilderRaw<C, S | K>>> {
+        if (!this.capabilities.has('execute')) {
+            throw new Error('Cannot extract secrets without execute capability. Call .authorize() first.');
+        }
+
+        const keyString = key as string;
+
+        const promise = (async () => {
+            // 1. Execute the extractor command
+            // We use the current executor context (chain, secrets)
+            const result = await this.config.executor!.exec(extractor.command, this.chain, this.resolvedSecrets);
+            const stdout = unwrap(result);
+
+            // 2. Parse the value
+            const value = extractor.parse(stdout);
+
+            // 3. Add to SecretService (Global Dynamic Source)
+            const secretProvider = getDefaultSecretProvider();
+            secretProvider.addSecret(keyString, value, `Extracted from ${this.explain()}`);
+
+            // 4. Return new builder with updated context
+            const next = this.clone<C, S | K>();
+            next.resolvedSecrets.set(keyString, value);
+
+            return next;
+        })();
+
+        return promise as unknown as ConditionalMethod<C, 'execute', Promise<INodeBuilderRaw<C, S | K>>>;
+    }
+
+    // ============================================================
+    // GATED OPERATIONS
+    // ============================================================
+
+    private async _exec(command: string, options?: ExecOptions): Promise<string> {
+        if (!this.capabilities.has('execute')) {
+            throw new Error('Cannot exec without execute capability. Call .authorize() first.');
+        }
+
+        // Educational Guidance: Check for patterns that have better typed alternatives
+        this.checkEducationalPatterns(command);
+
+        // Delegate to the configured executor
+        const result = await this.config.executor!.exec(command, this.chain, this.resolvedSecrets, options);
+
+        // If result is a receipt, we must return it (and the caller must handle it)
+        // But the signature says Promise<string>.
+        // This is where the "Receipt Strategy" changes the return type.
+        // For now, we cast to string to satisfy the interface, but at runtime it might be an object.
+        // The consumer using checkpoint('dry-run') will get a different interface type.
+        return result as unknown as string;
+    }
+
+    exec: ConditionalMethod<C, 'execute', (command: string, options?: ExecOptions) => Promise<string>> =
+        ((command: string, options?: ExecOptions) => this._exec(command, options)) as unknown as ConditionalMethod<C, 'execute', (command: string, options?: ExecOptions) => Promise<string>>;
+
+    private async _execJson<T = unknown>(command: string, options?: ExecOptions): Promise<T> {
+        const result = await this._exec(command, options);
+        return JSON.parse(result || '{}') as T;
+    }
+
+    execJson: ConditionalMethod<C, 'execute', <T = unknown>(command: string, options?: ExecOptions) => Promise<T>> =
+        (<T = unknown>(command: string, options?: ExecOptions) => this._execJson<T>(command, options)) as unknown as ConditionalMethod<C, 'execute', <T = unknown>(command: string, options?: ExecOptions) => Promise<T>>;
+
+    private async _execStream(command: string, options?: ExecOptions & { onStdout?: (data: string) => void; onStderr?: (data: string) => void; stdin?: unknown; pty?: boolean }): Promise<void> {
+        if (!this.capabilities.has('execute')) {
+            throw new Error('Cannot execStream without execute capability. Call .authorize() first.');
+        }
+        await this.config.executor!.execStream(command, this.chain, this.resolvedSecrets, options);
+    }
+
+    execStream: ConditionalMethod<C, 'execute', (command: string, options?: ExecOptions & { onStdout?: (data: string) => void; onStderr?: (data: string) => void; stdin?: unknown; pty?: boolean }) => Promise<void>> =
+        ((command: string, options?: ExecOptions & { onStdout?: (data: string) => void; onStderr?: (data: string) => void; stdin?: unknown; pty?: boolean }) => this._execStream(command, options)) as unknown as ConditionalMethod<C, 'execute', (command: string, options?: ExecOptions & { onStdout?: (data: string) => void; onStderr?: (data: string) => void; stdin?: unknown; pty?: boolean }) => Promise<void>>;
+
+    private async _execWithCode(command: string, options?: ExecOptions): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+        if (!this.capabilities.has('execute')) {
+            throw new Error('Cannot execWithCode without execute capability. Call .authorize() first.');
+        }
+        // Execute with safe mode to avoid throwing on non-zero exit
+        const safeOptions = { ...options, safe: true };
+        return await this.config.executor!.execWithCode(command, this.chain, this.resolvedSecrets, safeOptions);
+    }
+
+    execWithCode: ConditionalMethod<C, 'execute', (command: string, options?: ExecOptions) => Promise<{ stdout: string; stderr: string; exitCode: number }>> =
+        ((command: string, options?: ExecOptions) => this._execWithCode(command, options)) as unknown as ConditionalMethod<C, 'execute', (command: string, options?: ExecOptions) => Promise<{ stdout: string; stderr: string; exitCode: number }>>;
+
+    private async _streamTo(remotePath: string, content: string | Buffer, options?: ExecOptions): Promise<void> {
+        if (!this.capabilities.has('mutate')) {
+            throw new Error('Cannot streamTo without mutate capability');
+        }
+        await FileTransfer.streamTo((c, o) => this._exec(c, o), remotePath, content, options);
+    }
+
+    streamTo: ConditionalMethod<C, 'mutate', (remotePath: string, content: string | Buffer, options?: ExecOptions) => Promise<void>> =
+        ((remotePath: string, content: string | Buffer, options?: ExecOptions) => this._streamTo(remotePath, content, options)) as unknown as ConditionalMethod<C, 'mutate', (remotePath: string, content: string | Buffer, options?: ExecOptions) => Promise<void>>;
+
+    private async _uploadFile(localPath: string, remotePath: string, options?: ExecOptions): Promise<void> {
+        if (!this.capabilities.has('mutate')) {
+            throw new Error('Cannot uploadFile without mutate capability. Call .elevate() first.');
+        }
+        await FileTransfer.uploadFile((c, o) => this._exec(c, o), localPath, remotePath, options);
+    }
+
+    uploadFile: ConditionalMethod<C, 'mutate', (localPath: string, remotePath: string, options?: ExecOptions) => Promise<void>> =
+        ((localPath: string, remotePath: string, options?: ExecOptions) => this._uploadFile(localPath, remotePath, options)) as unknown as ConditionalMethod<C, 'mutate', (localPath: string, remotePath: string, options?: ExecOptions) => Promise<void>>;
+
+    private async _uploadDirectory(localPath: string, remotePath: string, options?: ExecOptions): Promise<void> {
+        if (!this.capabilities.has('mutate')) {
+            throw new Error('Cannot uploadDirectory without mutate capability. Call .elevate() first.');
+        }
+        await FileTransfer.uploadDirectory((c, o) => this._exec(c, o), localPath, remotePath, options);
+    }
+
+    uploadDirectory: ConditionalMethod<C, 'mutate', (localPath: string, remotePath: string, options?: ExecOptions) => Promise<void>> =
+        ((localPath: string, remotePath: string, options?: ExecOptions) => this._uploadDirectory(localPath, remotePath, options)) as unknown as ConditionalMethod<C, 'mutate', (localPath: string, remotePath: string, options?: ExecOptions) => Promise<void>>;
+
+    private async _downloadFile(remotePath: string, localPath: string, options?: ExecOptions): Promise<void> {
+        if (!this.capabilities.has('execute')) {
+            throw new Error('Cannot downloadFile without execute capability');
+        }
+        await FileTransfer.downloadFile((c, o) => this._exec(c, o), remotePath, localPath, options);
+    }
+
+    downloadFile: ConditionalMethod<C, 'execute', (remotePath: string, localPath: string, options?: ExecOptions) => Promise<void>> =
+        ((remotePath: string, localPath: string, options?: ExecOptions) => this._downloadFile(remotePath, localPath, options)) as unknown as ConditionalMethod<C, 'execute', (remotePath: string, localPath: string, options?: ExecOptions) => Promise<void>>;
+
+    // ============================================================
+    // PROVIDERS
+    // ============================================================
+
+    // use<T>(provider: IProvider<T>): T {
+    //     // Most providers require execution capability
+    //     if (!this.capabilities.has('execute')) {
+    //         throw new Error(`Cannot use provider '${provider.name}' without 'execute' capability. Call .authorize() first.`);
+    //     }
+
+    //     // Bridge to legacy ComputeNode
+    //     // We cast to INodeBuilderRaw<Capability, string> because we've verified the capability above.
+    //     const legacyNode = toLegacy(this as unknown as INodeBuilderRaw<Capability, string>);
+
+    //     return provider.attach(legacyNode);
+    // }
+
+    useTyped<T, R extends Capability>(provider: ITypedProvider<T, R>): T {
+        for (const req of provider.requiredCapabilities) {
+            if (!this.capabilities.has(req)) {
+                throw new Error(`Cannot use provider '${provider.name}' without '${req}' capability.`);
+            }
+        }
+        return provider.attachTyped(this as unknown as INodeBuilderRaw<R, any>); // eslint-disable-line @typescript-eslint/no-explicit-any
+    }
```

</details>

---

