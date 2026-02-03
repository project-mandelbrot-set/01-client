# Archaeology Review: client-exports

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `client-exports` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/client-exports-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: client-exports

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
5. **Focus on your domain**: Only analyze patterns relevant to `client-exports`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `client-exports`

```
b6563b2 docs(contrib): move implementation journey to @mset/contrib package
b1707fa feat(secrets): implement lazy, grant-aware secret resolution in mset()
e1c10ea feat: unify fluent API - migrate from FluentContext to mset() chain builder
de1d64c feat: add @mset/contrib-core package for system architects
b965d2e docs: Enhance contributor documentation in @mset/contrib
46ac4da refactor(providers): migrate to @mset/contrib facade
4dbe23c docs: Update DRY_RUN.md with mset() mock mode and current patterns
da850b0 docs: Migrate getting-started.md to docs/guides/ with mset() API updates
a869975 docs: Update README with mset() fluent API and fix documentation links
2ca1beb feat(client-fluent): Implement mset() chain builder with Proxied Thenable
6410df9 test(client-fluent): Add failing tests for mset() chain builder
```

---

## Commit Details

### Commit: `b6563b2`

**Message**: docs(contrib): move implementation journey to @mset/contrib package

```
Author: Shadow Runner
Date: Wed Dec 31 13:14:47 2025 -0700

docs(contrib): move implementation journey to @mset/contrib package

Moved from docs/contributing/ to packages/contrib/contrib/docs/

This keeps the case study documentation co-located with the contrib
package it relates to, making it discoverable for provider authors.


 .../contrib/contrib/docs}/implementation-journey-stategrant-auditing.md   | 0
 1 file changed, 0 insertions(+), 0 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/contributing/implementation-journey-stategrant-auditing.md b/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
similarity index 100%
rename from docs/contributing/implementation-journey-stategrant-auditing.md
rename to packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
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

### Commit: `de1d64c`

**Message**: feat: add @mset/contrib-core package for system architects

```
Author: Shadow Runner
Date: Tue Dec 30 16:28:13 2025 -0700

feat: add @mset/contrib-core package for system architects

The two-tier facade architecture for frozen core:

@mset/contrib (existing) - For tool integrators (90%)
  - defineProvider, capGrant, secGrant
  - localExec, execCommand
  - handlerRegistry

@mset/contrib-core (new) - For system architects (10%)
  - Context spawning: spawnWith, SpawnBuilder
  - Full context types: IContext, IContextExtension
  - Secret backends: ISecretProvider, SecretProviderChain
  - Topology: TopologyGraph, createTopologyGraph
  - Grant introspection: getCapabilities, getSecrets
  - Executor registration: registerExecutor, IExecutor
  - Audit: AuditCollector, AuditEntry

ESLint updated to enforce facade usage for all core imports.

Build: 42 packages | Tests: 82 tasks passing


 docs/research/14-frozen-core-architecture.md  |  10 +-
 eslint.config.js                              |  28 +++-
 packages/providers/contrib-core/README.md     | 208 ++++++++++++++++++++++++++
 packages/providers/contrib-core/package.json  |  46 ++++++
 packages/providers/contrib-core/src/index.ts  | 150 +++++++++++++++++++
 packages/providers/contrib-core/tsconfig.json |  24 +++
 pnpm-lock.yaml                                |  34 +++++
 7 files changed, 490 insertions(+), 10 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/14-frozen-core-architecture.md b/docs/research/14-frozen-core-architecture.md
index 64caace..08c1d25 100644
--- a/docs/research/14-frozen-core-architecture.md
+++ b/docs/research/14-frozen-core-architecture.md
@@ -94,11 +94,13 @@ Both perspectives agree on the **goal** (frozen core, contrib facades). They dif
 
 ## Proposed Architecture: Two-Tier Facades
 
-Both perspectives converge on a tiered approach. The naming differs:
-- Agent A: `@mset/contrib` (standard) + `@mset/extension-kit` (advanced)
-- Agent B: `@mset/contrib` (standard) + `@mset/contrib-advanced` (advanced)
+**Final Decision**: Use `@mset/contrib` (standard) + `@mset/contrib-core` (advanced)
 
-The semantics are identical.
+The naming `contrib-core` was chosen because:
+1. **Parallel structure** — Both start with `contrib`, clearly a family
+2. **Intent signal** — "core" implies "you're touching deeper layers"
+3. **Warning embedded** — Developers seeing "core" in the name will intuit "be careful here"
+4. **Discoverability** — Searching for "contrib" finds both packages
 
 ### Tier 1: `@mset/contrib` (Standard Facade)
 
diff --git a/eslint.config.js b/eslint.config.js
index 5e76bc5..9052531 100644
--- a/eslint.config.js
+++ b/eslint.config.js
@@ -25,7 +25,7 @@ export default [
         },
     },
     {
-        // Provider packages should use @mset/contrib facade, not direct imports
+        // Provider packages should use @mset/contrib or @mset/contrib-core, not direct core imports
         files: ['packages/providers/provider-*/src/**/*.ts'],
         ignores: ['packages/core/provider-core/**/*.ts'],
         rules: {
@@ -33,19 +33,35 @@ export default [
                 patterns: [
                     {
                         group: ['@mset/grants'],
-                        message: 'Import from @mset/contrib instead. See packages/contrib/README.md.'
+                        message: 'Import from @mset/contrib instead. See packages/providers/contrib/README.md.'
                     },
                     {
                         group: ['@mset/types'],
-                        message: 'Import from @mset/contrib instead. See packages/contrib/README.md.'
+                        message: 'Import from @mset/contrib instead. See packages/providers/contrib/README.md.'
                     },
                     {
                         group: ['@mset/executor'],
-                        message: 'Import from @mset/contrib instead. See packages/contrib/README.md.'
+                        message: 'Import from @mset/contrib or @mset/contrib-core instead.'
                     },
                     {
-                        group: ['@mset/context/*'],
-                        message: 'Import from @mset/contrib instead. Sub-path imports are deprecated.'
+                        group: ['@mset/context', '@mset/context/*'],
+                        message: 'Import from @mset/contrib-core instead. See packages/providers/contrib-core/README.md.'
+                    },
+                    {
+                        group: ['@mset/spawn'],
+                        message: 'Import spawnWith from @mset/contrib-core instead.'
+                    },
+                    {
+                        group: ['@mset/secrets'],
+                        message: 'Import from @mset/contrib-core instead.'
+                    },
+                    {
+                        group: ['@mset/topology'],
+                        message: 'Import from @mset/contrib-core instead.'
+                    },
+                    {
+                        group: ['@mset/audit'],
+                        message: 'Import from @mset/contrib-core instead.'
                     },
                 ],
             }],
diff --git a/packages/providers/contrib-core/README.md b/packages/providers/contrib-core/README.md
new file mode 100644
index 0000000..f014c59
--- /dev/null
+++ b/packages/providers/contrib-core/README.md
@@ -0,0 +1,208 @@
+# @mset/contrib-core
+
+**Core Extension Primitives for System Architects**
+
+> ⚠️ **This package is for advanced use cases.** If you're building a standard provider (wrapping a CLI tool like Terraform, Ansible, or Docker), use [`@mset/contrib`](../contrib/README.md) instead.
+
+## When to Use This Package
+
+Use `@mset/contrib-core` when you need to:
+
+| Capability | Use Case |
+|------------|----------|
+| **Context Spawning** | Building gateway providers (SSH jump hosts, Tailscale) |
+| **Extension Authoring** | Custom audit backends, telemetry, guards |
+| **Secret Backends** | Implementing Vault, AWS Secrets Manager, etc. |
+| **Topology Manipulation** | Dynamic graph algorithms, custom routing |
+| **Executor Registration** | Custom execution modes (WebSocket, K8s API) |
+
+## Installation
+
+```bash
+pnpm add @mset/contrib-core
+```
+
+## Quick Start
+
+### Building a Gateway Provider (SSH-style)
+
+```typescript
+import { defineProvider, capGrant } from '@mset/contrib';
+import { spawnWith, type IContext } from '@mset/contrib-core';
+
+export const MyGatewayProvider = defineProvider('my-gateway')
+    .requires(capGrant('execute'))
+    .withReal((ctx) => ({
+        async connect(target: string) {
+            // Create a child context for the remote environment
+            const childContext = spawnWith()
+                .cap('execute')
+                .topo(target)
+                .resource('gateway-connection')
+                .build();
+            
+            return {
+                context: childContext,
+                async exec(cmd: string) {
+                    // Execute on remote...
+                }
+            };
+        }
+    }))
+    .build();
+```
+
+### Implementing a Custom Secret Backend
+
+```typescript
+import type { ISecretProvider, SecretResolution } from '@mset/contrib-core';
+
+export class VaultSecretProvider implements ISecretProvider {
+    constructor(private vaultAddr: string) {}
+
+    async resolve(name: string): Promise<SecretResolution | undefined> {
+        const value = await this.fetchFromVault(name);
+        if (!value) return undefined;
+        
+        return {
+            value,
+            source: `vault:${this.vaultAddr}`,
+        };
+    }
+
+    private async fetchFromVault(name: string): Promise<string | undefined> {
+        // Vault API call...
+    }
+}
+```
+
+### Building a Custom Extension
+
+```typescript
+import type { IContextExtension, IContext } from '@mset/contrib-core';
+
+export const CostTrackingExtension: IContextExtension = {
+    name: 'cost-tracking',
+
+    beforeUse(providerName: string, ctx: IContext) {
+        console.log(`[Cost] Provider ${providerName} accessed`);
+    },
+
+    async onSecretResolve(key: string, ctx: IContext) {
+        // Track secret access for billing
+        await this.recordSecretAccess(key, ctx.id);
+        return undefined; // Let next handler resolve
+    },
+};
+```
+
+## API Reference
+
+### Context Spawning
+
+```typescript
+import { spawnWith, SpawnBuilder } from '@mset/contrib-core';
+
+// Fluent builder for creating child contexts
+const ctx = spawnWith()
+    .cap('execute')
+    .topo('remote-host')
+    .sec('SSH_KEY')
+    .build();
+```
+
+### Context Types
+
+```typescript
+import type { 
+    IContext,           // The execution environment
+    IContextExtension,  // Extension lifecycle hooks
+    Observer,    // Visitor pattern for events
+    SpawnOptions,       // Options for ctx.spawn()
+} from '@mset/contrib-core';
+```
+
+### Secret Backend Types
+
+```typescript
+import type { 
+    ISecretProvider,    // Interface to implement
+    SecretResolution,   // Return type with value + source
+} from '@mset/contrib-core';
+
+import { 
+    ChainedSecretProvider,  // Chains multiple providers
+    EnvSecretProvider,      // Reads from process.env
+} from '@mset/contrib-core';
+```
+
+### Topology
+
+```typescript
+import { 
+    createTopologyGraph,  // Factory
+    parseTopologyPath,    // Parse string paths
+} from '@mset/contrib-core';
+
+import type { 
+    TopologyGraph,  // The graph structure
+    TopologyNode,   // Nodes in the graph
+    TopologyEdge,   // Edges connecting nodes
+    TopologyPath,   // A path through the graph
+} from '@mset/contrib-core';
+```
+
+### Grant Introspection
+
+```typescript
+import { 
+    getCapabilities,   // Get cap grants from context
+    getSecrets,        // Get sec grants
+    getTopologyPath,   // Get topo grants as path
+    isAtLocation,      // Check if at a topology location
+    getPlatforms,      // Get platform grants
+    getResources,      // Get resource grants
+} from '@mset/contrib-core';
+```
+
+### Executor Registration
+
+```typescript
+import { 
+    registerExecutor,        // Add custom executor
+    getRegisteredExecutors,  // List all executors
+} from '@mset/contrib-core';
+
+import type { 
+    IExecutor,       // Executor interface
+    ExecutorResult,  // Return type
+    ExecutorOptions, // Options for execute()
+} from '@mset/contrib-core';
+```
+
+## Relationship to @mset/contrib
+
+```
+┌─────────────────────────────────────────────────────────────────┐
+│                    Provider Authors                              │
+├─────────────────────────────────────────────────────────────────┤
+│  @mset/contrib              │  @mset/contrib-core              │
+│  (90% of providers)         │  (10% of providers)              │
+│                             │                                   │
+│  • defineProvider           │  • spawnWith                      │
+│  • capGrant, secGrant       │  • IContext, IContextExtension    │
+│  • localExec                │  • ISecretProvider                │
+│  • execCommand              │  • TopologyGraph                  │
+│  • handlerRegistry          │  • registerExecutor               │
+├─────────────────────────────────────────────────────────────────┤
+│                     CORE (Frozen Kernel)                         │
+│  @mset/grants  @mset/context  @mset/executor  @mset/topology    │
+└─────────────────────────────────────────────────────────────────┘
+```
+
+## Contributing
+
+When extending this package, ensure that:
+1. Exports are **interfaces** or **factories**, not implementations
+2. No mutable global state is exposed
+3. All exports are documented with JSDoc
diff --git a/packages/providers/contrib-core/package.json b/packages/providers/contrib-core/package.json
new file mode 100644
index 0000000..66b00a6
--- /dev/null
+++ b/packages/providers/contrib-core/package.json
@@ -0,0 +1,46 @@
+{
+    "name": "@mset/contrib-core",
+    "version": "0.1.0",
+    "description": "Core extension primitives for system architects - context spawning, extensions, topology, secrets",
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
+        "test": "vitest run --passWithNoTests",
+        "clean": "rm -rf dist"
+    },
+    "keywords": [
+        "mset",
+        "contrib",
+        "core",
+        "extension",
+        "spawn",
+        "context",
+        "topology"
+    ],
+    "license": "MIT",
+    "dependencies": {
+        "@mset/context": "workspace:*",
+        "@mset/executor": "workspace:*",
+        "@mset/grants": "workspace:*",
+        "@mset/secrets": "workspace:*",
+        "@mset/spawn": "workspace:*",
+        "@mset/topology": "workspace:*",
+        "@mset/audit": "workspace:*"
+    },
+    "devDependencies": {
+        "tsup": "^8.3.5",
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/providers/contrib-core/src/index.ts b/packages/providers/contrib-core/src/index.ts
new file mode 100644
index 0000000..3bb2ae2
--- /dev/null
+++ b/packages/providers/contrib-core/src/index.ts
@@ -0,0 +1,150 @@
+/**
+ * @mset/contrib-core - Core Extension Primitives
+ *
+ * This package is for SYSTEM ARCHITECTS who need to extend the MSET kernel.
+ * 
+ * If you're building a standard provider (wrapping a CLI tool), use @mset/contrib instead.
+ * This package is for when you need to:
+ * - Create contexts that spawn child contexts (like SSH jump hosts)
+ * - Implement custom extensions (audit, telemetry, guards)
+ * - Build custom secret backends (Vault, AWS Secrets Manager)
+ * - Manipulate the topology graph directly
+ * - Register custom executors
+ *
+ * @example
+ * import {
+ *     // Context spawning (for gateway providers)
+ *     spawnWith,
+ *     SpawnBuilder,
+ *
+ *     // Full context types
+ *     type IContext,
+ *     type IContextExtension,
+ *     type Observer,
+ *
+ *     // Secret backend authoring
+ *     type ISecretProvider,
+ *
+ *     // Topology manipulation
+ *     createTopologyGraph,
+ *     TopologyGraph,
+ *
+ *     // Grant introspection
+ *     getCapabilities,
+ *     getSecrets,
+ *
+ *     // Executor registration
+ *     registerExecutor,
+ * } from '@mset/contrib-core';
+ */
+
+// =============================================================================
+// Context Spawning (for gateway providers like SSH, Tailscale)
+// =============================================================================
+
+export { spawnWith, SpawnBuilder } from '@mset/spawn';
+
+// =============================================================================
+// Full Context Types (for advanced context manipulation)
+// =============================================================================
+
+export type {
+    IContext,
+    IContextExtension,
+    Observer,
+    IProvider,
+    SpawnOptions,
+    GrantStrategy,
+} from '@mset/context';
+
+export { createContext } from '@mset/context';
+
+// =============================================================================
+// Secret Backend Authoring
+// =============================================================================
+
+export type {
+    ISecretProvider,
+    ISecretProviderChain,
+    SecretResolution,
+    SecretResolver,
+    ResolvedSecret,
+} from '@mset/secrets';
+
+export {
+    SecretProviderChain,
+    createSecretChain,
+    EnvSecretProvider,
+    VaultSecretProvider,
+    SatchelSecretProvider,
+    createResolverFromProvider,
+    createResolverFromMap,
+    chainResolvers,
+} from '@mset/secrets';
+
+// =============================================================================
+// Topology Graph Manipulation
+// =============================================================================
+
+export {
+    TopologyGraph,
+    createTopologyGraph,
+    getTopologyGraph,
+    resetTopologyGraph,
+} from '@mset/topology';
+
+export type {
+    NodeType,
+    ConnectionMethod,
+    GraphNode,
+    GraphEdge,
+    GraphPath,
+    TopologyConfig,
+    EdgeParams,
+    SshEdgeParams,
+    LxcEdgeParams,
+    DockerEdgeParams,
+} from '@mset/topology';
+
+// =============================================================================
+// Grant Introspection (for policy engines, guards)
+// =============================================================================
+
+export {
+    getTopologyPath,
+    isAtLocation,
+    getCapabilities,
+    getSecrets,
+    getPlatforms,
+    getResources,
+} from '@mset/grants/info';
+
+// =============================================================================
+// Executor Registration (for custom execution modes)
+// =============================================================================
+
+export {
+    registerExecutor,
+    getRegisteredExecutors,
+} from '@mset/executor';
+
+export type {
+    IExecutor,
+    ExecutorResult,
+    ExecutorOptions,
+} from '@mset/executor';
+
+// =============================================================================
+// Audit Types (for custom audit backends)
+// =============================================================================
+
+export type {
+    AuditEntry,
+    AuditAction,
+    AuditTrail,
+    EvidenceEventType,
+    EvidenceEntry,
+} from '@mset/audit';
+
+export { AuditCollector, globalAudit, AuditVisitor, createAuditVisitor } from '@mset/audit';
+
diff --git a/packages/providers/contrib-core/tsconfig.json b/packages/providers/contrib-core/tsconfig.json
```

</details>

---

### Commit: `b965d2e`

**Message**: docs: Enhance contributor documentation in @mset/contrib

```
Author: google-labs-jules[bot]
Date: Tue Dec 30 22:41:05 2025 +0000

docs: Enhance contributor documentation in @mset/contrib

Added comprehensive documentation for provider authors:
- `DESIGN_PHILOSOPHY.md`: Explains the architectural decisions.
- `PROVIDER_PATTERNS.md`: Guides on best practices and usage.
- `ANTI_PATTERNS.md`: Warnings about common mistakes and security risks.

Updated README.md to link to these new resources.


 packages/providers/contrib/README.md               |   6 ++
 packages/providers/contrib/docs/ANTI_PATTERNS.md   | 101 +++++++++++++++++++
 .../providers/contrib/docs/DESIGN_PHILOSOPHY.md    |  45 +++++++++
 .../providers/contrib/docs/PROVIDER_PATTERNS.md    | 108 +++++++++++++++++++++
 4 files changed, 260 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/contrib/README.md b/packages/providers/contrib/README.md
index 85e12e4..eb5a40e 100644
--- a/packages/providers/contrib/README.md
+++ b/packages/providers/contrib/README.md
@@ -2,6 +2,12 @@
 
 **The ONE import you need to build MSET providers.**
 
+## Documentation
+
+- [**Design Philosophy**](./docs/DESIGN_PHILOSOPHY.md): Understand the architecture and "Why" behind `contrib`.
+- [**Provider Patterns**](./docs/PROVIDER_PATTERNS.md): Best practices, code examples, and how-to guides.
+- [**Anti-Patterns**](./docs/ANTI_PATTERNS.md): What NOT to do, and security pitfalls to avoid.
+
 ---
 
 ## Package Hierarchy
diff --git a/packages/providers/contrib/docs/ANTI_PATTERNS.md b/packages/providers/contrib/docs/ANTI_PATTERNS.md
new file mode 100644
index 0000000..512eb96
--- /dev/null
+++ b/packages/providers/contrib/docs/ANTI_PATTERNS.md
@@ -0,0 +1,101 @@
+# Anti-Patterns & Common Pitfalls
+
+While `@mset/contrib` makes provider development easier, there are several common mistakes that can compromise the stability or security of the MSET ecosystem.
+
+## 1. Importing from Core Packages
+
+**The Anti-Pattern:**
+Importing directly from `@mset/core`, `@mset/executor`, or `@mset/grants` in your provider code.
+
+```typescript
+// ❌ BAD
+import { assertGrant } from '@mset/core';
+import { execute } from '@mset/executor';
+```
+
+**Why it's bad:**
+- It couples your provider to internal implementation details that may change.
+- It bypasses the safety facades provided by `@mset/contrib`.
+- It makes your provider harder to review for security compliance.
+
+**The Fix:**
+Always import from `@mset/contrib`. If something is missing, open an issue to have it exposed in the facade.
+
+```typescript
+// ✅ GOOD
+import { capGrant, localExec } from '@mset/contrib';
+```
+
+## 2. Shell Injection via `shell: true`
+
+**The Anti-Pattern:**
+Using `shell: true` or manually constructing command strings when using `localExec` (or underlying node spawn).
+
+```typescript
+// ❌ BAD
+const cmd = `docker run ${imageName}`; // Vulnerable if imageName contains "; rm -rf /"
+```
+
+**Why it's bad:**
+- It opens the agent up to trivial remote code execution attacks if inputs are not perfectly sanitized.
+- It behaves differently across OS platforms (bash vs cmd.exe).
+
+**The Fix:**
+Always use the array form of arguments.
+
+```typescript
+// ✅ GOOD
+localExec('docker', { args: ['run', imageName] });
+```
+
+## 3. Side Effects at Import Time
+
+**The Anti-Pattern:**
+Executing logic or checking environment variables at the top level of your module.
+
+```typescript
+// ❌ BAD
+const apiKey = process.env.MY_API_KEY; // Don't read env vars globally
+if (!apiKey) throw new Error("Missing config");
+```
+
+**Why it's bad:**
+- It breaks the "Opt-In" architecture; simply importing the provider shouldn't crash the application if config is missing.
+- It makes testing difficult.
+
+**The Fix:**
+Move checks into the `.withReal()` factory or the implementation methods. Use `envGrant` to declare requirements properly.
+
+## 4. "The Mock that calls Real"
+
+**The Anti-Pattern:**
+Implementing `withMock` by calling the real implementation or performing actual I/O.
+
+```typescript
+// ❌ BAD
+.withMock(() => ({
+    check: async () => {
+        // Checking a real file existence in a mock is bad!
+        return fs.existsSync('/tmp/file');
+    }
+}))
+```
+
+**Why it's bad:**
+- Mocks are used for dry-runs, planning, and safe tracing. They must be side-effect free and work without external dependencies.
+- It violates the guarantee that Trace Mode is safe.
+
+**The Fix:**
+Mocks should return constant data or data derived purely from inputs.
+
+## 5. Ignoring Grants
+
+**The Anti-Pattern:**
+Requesting a grant in `.requires()` but not actually using the authorized context to perform the action, or performing actions that were not requested.
+
+**Why it's bad:**
+- It lies to the agent and the user about what permissions are needed.
+- It breaks the security audit trail.
+
+**The Fix:**
+Ensure your `requires` list matches your actual code behavior.
diff --git a/packages/providers/contrib/docs/DESIGN_PHILOSOPHY.md b/packages/providers/contrib/docs/DESIGN_PHILOSOPHY.md
new file mode 100644
index 0000000..ad8365f
--- /dev/null
+++ b/packages/providers/contrib/docs/DESIGN_PHILOSOPHY.md
@@ -0,0 +1,45 @@
+# Design Philosophy
+
+The `@mset/contrib` package serves as the canonical entry point for developing providers within the MSET ecosystem. Its design is driven by several core principles that ensure safety, consistency, and ease of development.
+
+## The "Facade" Pattern
+
+MSET's internal architecture is highly modular, consisting of numerous packages like `@mset/core`, `@mset/grants`, `@mset/executor`, and `@mset/types`. While this modularity is excellent for maintainability and separation of concerns, it presents a steep learning curve for external contributors.
+
+`@mset/contrib` acts as a unified **facade**. It re-exports carefully selected subsets of functionality from the core packages, providing a single, coherent surface area for provider development.
+
+### Why this matters
+- **Stability:** We can refactor internal core packages without breaking external providers, as long as the `@mset/contrib` facade remains consistent.
+- **Discoverability:** Contributors don't need to hunt through 20+ packages to find the right tool; if it's needed for a provider, it's in `@mset/contrib`.
+- **Safety:** We explicitly exclude dangerous internal APIs from `@mset/contrib`, guiding contributors toward safe, approved patterns.
+
+## Intent-Based Execution
+
+A central tenet of MSET is **Intent-Based Execution**. We believe that code should be explicit about its requirements and intentions. This is embodied in the `defineProvider` API.
+
+When you define a provider, you must explicitly state its requirements (Grants) upfront using `.requires()`.
+
+```typescript
+// Explicit declaration of intent
+.requires(capGrant('execute'), secGrant('API_KEY'))
+```
+
+This design forces a "shift left" in security thinking. Instead of discovering missing permissions at runtime deep in a call stack, the agent knows *before* loading the provider exactly what it needs.
+
+## The "Trace by Default" Ethos
+
+MSET operates on a "Trace by Default" philosophy. The system assumes that any operation might be a dry-run or a simulation unless explicitly authorized for real execution.
+
+`@mset/contrib` enforces this by requiring providers to supply both `mock` and `real` implementations. The `defineProvider` builder pattern makes this structure mandatory, ensuring that every provider is testable and safe by default.
+
+## Phantom Types for Security
+
+We utilize **Phantom Types** (via `@mset/grants`) to enforce security boundaries at compile time. A `Grant` object carries type information that TypeScript uses to validate that a provider has been given the necessary permissions.
+
+`@mset/contrib` exposes factories like `capGrant` and `secGrant` to create these typed tokens, allowing contributors to participate in this security model without needing to understand the underlying complex type algebra.
+
+## Batteries Included, But Swappable
+
+While `@mset/contrib` provides the standard tools ("batteries included"), it is designed to be non-dogmatic about *how* a provider achieves its goals, provided it adheres to the interface.
+
+For example, `localExec` is provided as a safe wrapper for `child_process`, but if a provider needs a specialized connection library (e.g., a database driver), it is free to use it within the `real` implementation block, as long as it respects the `Grant` system.
diff --git a/packages/providers/contrib/docs/PROVIDER_PATTERNS.md b/packages/providers/contrib/docs/PROVIDER_PATTERNS.md
new file mode 100644
index 0000000..7653f7f
--- /dev/null
+++ b/packages/providers/contrib/docs/PROVIDER_PATTERNS.md
@@ -0,0 +1,108 @@
+# Provider Patterns & Best Practices
+
+This guide outlines the standard patterns for building robust, secure, and idiomatic MSET providers using `@mset/contrib`.
+
+## The `defineProvider` Builder Pattern
+
+The `defineProvider` function is the heart of provider development. It enforces a structure that ensures your provider is discoverable, type-safe, and compatible with the MSET runtime.
+
+### Basic Structure
+
+```typescript
+import { defineProvider, capGrant } from '@mset/contrib';
+
+export const MyProvider = defineProvider('my-provider')
+    .requires(capGrant('network')) // 1. Declare Requirements
+    .withMock(() => ({             // 2. Define Mock Implementation
+        ping: async () => 'pong-mock',
+    }))
+    .withReal(async (ctx) => ({    // 3. Define Real Implementation
+        ping: async () => {
+            // ... real network logic ...
+            return 'pong-real';
+        },
+    }))
+    .build();                      // 4. Build
+```
+
+### Pattern: The "API Type" Export
+
+Always export the inferred type of your provider's API. This allows consumers to type-check their usage without importing the runtime code.
+
+```typescript
+// in your provider.ts
+const provider = defineProvider('foo')...build();
+
+// in your index.ts
+export { provider as FooProvider };
+export type FooAPI = typeof provider.API; // Export the API type
+```
+
+## Mock Implementation Strategy
+
+Mocks are not just for testing; they are a first-class citizen in MSET. Agents use mocks to "imagine" outcomes before executing them.
+
+### Do's and Don'ts for Mocks
+
+*   **DO** return realistic data structures. If the real API returns a complex object, the mock should return a similar object with dummy data.
+*   **DO** respect the inputs where possible. If a function takes an ID, the mock response should ideally reflect that ID.
+*   **DON'T** perform any side effects. Mocks must be pure and safe to run 1000 times a second.
+*   **DON'T** throw errors unless you are specifically testing error handling paths.
+
+## Handling Secrets
+
+Never hardcode secrets. Use the `secGrant` to declare the need for a secret, and access it via the context in the `real` implementation.
+
+```typescript
+// Declaration
+.requires(secGrant('AWS_ACCESS_KEY'))
+
+// Implementation
+.withReal(async (ctx) => {
+    const key = await ctx.getSecret('AWS_ACCESS_KEY'); // Safe retrieval
+    // ...
+})
+```
+
+## Using `localExec` Safely
+
+When your provider wraps a CLI tool, use `localExec` from `@mset/contrib`. It handles logging, error mapping, and stream management for you.
+
+### Argument Injection Prevention
+
+Always pass arguments as an array. Never construct a shell string manually.
+
+```typescript
+// ✅ Good
+await localExec('git', { args: ['commit', '-m', message] });
+
+// ❌ BAD - VULNERABLE
+await localExec('git', { args: [`commit -m "${message}"`] }); // Don't do this!
+```
+
+## Module Augmentation for Types
+
+If your provider introduces new concepts to the global MSET type system (like new Audit Events or Node Types), use TypeScript's module augmentation feature.
+
+Place this at the top of your `index.ts`:
+
+```typescript
+declare module '@mset/types' {
+    export interface AuditEvents {
+        'my-provider:action': { resourceId: string };
+    }
+}
+```
+
+This makes your events discoverable across the entire codebase once your package is installed.
+
+## Testing with `authorizeMock`
+
+Use `authorizeMock` in your unit tests to easily get a context with full permissions for testing your logic, without needing to setup a complex real environment.
+
+```typescript
+import { authorizeMock, capGrant } from '@mset/contrib';
+
+const context = authorizeMock([capGrant('execute')]);
+const result = await MyProvider.use(context).run();
+```
```

</details>

---

### Commit: `46ac4da`

**Message**: refactor(providers): migrate to @mset/contrib facade

```
Author: Shadow Runner
Date: Tue Dec 30 11:53:26 2025 -0700

refactor(providers): migrate to @mset/contrib facade

BREAKING: Providers now import from @mset/contrib instead of:
- @mset/grants
- @mset/types
- @mset/executor

This is a clean-break migration. Provider authors now only need
to know about @mset/contrib for all their needs.

Files migrated: 16+ provider.ts files
Index files updated: provider-ssh, provider-proxmox


 packages/provider-ansible/src/provider.ts        | 2 +-
 packages/provider-apt/src/provider.ts            | 2 +-
 packages/provider-caddy/src/provider.ts          | 2 +-
 packages/provider-claude/src/provider.ts         | 2 +-
 packages/provider-docker-compose/src/provider.ts | 2 +-
 packages/provider-fs/src/provider.ts             | 2 +-
 packages/provider-gist/src/provider.ts           | 2 +-
 packages/provider-interactive/src/provider.ts    | 2 +-
 packages/provider-json/src/provider.ts           | 2 +-
 packages/provider-kubernetes/src/provider.ts     | 2 +-
 packages/provider-proxmox/src/index.ts           | 7 ++++---
 packages/provider-proxmox/src/provider.ts        | 2 +-
 packages/provider-satchel/src/provider.ts        | 2 +-
 packages/provider-shell/src/provider.ts          | 2 +-
 packages/provider-ssh/src/index.ts               | 7 ++++---
 packages/provider-ssh/src/provider.ts            | 2 +-
 packages/provider-tailscale/src/provider.ts      | 2 +-
 packages/provider-terraform/src/provider.ts      | 2 +-
 18 files changed, 24 insertions(+), 22 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/provider-ansible/src/provider.ts b/packages/provider-ansible/src/provider.ts
index 672de02..b78c627 100644
--- a/packages/provider-ansible/src/provider.ts
+++ b/packages/provider-ansible/src/provider.ts
@@ -6,7 +6,7 @@
  */
 
 import { defineProvider } from '@mset/contrib';
-import { capGrant } from '@mset/grants';
+import { capGrant } from '@mset/contrib';
 import { localExec, type LocalExecResult } from '@mset/provider-core';
 import type { AnsibleAPI, PlaybookOptions, PlaybookResult, AdHocOptions, AdHocResult } from './types.js';
 import { createMockPlaybookResult, createMockAdHocResult, mockAnsibleVersion } from './mock-data.js';
diff --git a/packages/provider-apt/src/provider.ts b/packages/provider-apt/src/provider.ts
index 2553449..646e178 100644
--- a/packages/provider-apt/src/provider.ts
+++ b/packages/provider-apt/src/provider.ts
@@ -6,7 +6,7 @@
 
 import { spawn } from 'child_process';
 import { defineProvider } from '@mset/contrib';
-import { capGrant } from '@mset/grants';
+import { capGrant } from '@mset/contrib';
 
 /**
  * Result of an APT operation
diff --git a/packages/provider-caddy/src/provider.ts b/packages/provider-caddy/src/provider.ts
index 1decf94..90d668b 100644
--- a/packages/provider-caddy/src/provider.ts
+++ b/packages/provider-caddy/src/provider.ts
@@ -7,7 +7,7 @@
 
 import { spawn } from 'child_process';
 import { defineProvider } from '@mset/contrib';
-import { capGrant } from '@mset/grants';
+import { capGrant } from '@mset/contrib';
 import { getExecutor, executeCommand } from '@mset/context/executor';
 
 /**
diff --git a/packages/provider-claude/src/provider.ts b/packages/provider-claude/src/provider.ts
index 70b7c7b..7524d00 100644
--- a/packages/provider-claude/src/provider.ts
+++ b/packages/provider-claude/src/provider.ts
@@ -8,7 +8,7 @@
 import * as path from 'path';
 import * as os from 'os';
 import { defineProvider } from '@mset/contrib';
-import { capGrant } from '@mset/grants';
+import { capGrant } from '@mset/contrib';
 import { FsProvider } from '@mset/provider-fs';
 import { JsonProvider } from '@mset/provider-json';
 import type {
diff --git a/packages/provider-docker-compose/src/provider.ts b/packages/provider-docker-compose/src/provider.ts
index 6d582c2..f011a03 100644
--- a/packages/provider-docker-compose/src/provider.ts
+++ b/packages/provider-docker-compose/src/provider.ts
@@ -3,7 +3,7 @@
  */
 
 import { defineProvider } from '@mset/contrib';
-import { capGrant, platGrant } from '@mset/grants';
+import { capGrant, platGrant } from '@mset/contrib';
 import { localExecOrThrow } from '@mset/provider-core';
 import type {
     DockerComposeAPI,
diff --git a/packages/provider-fs/src/provider.ts b/packages/provider-fs/src/provider.ts
index 5e6c2d0..70be639 100644
--- a/packages/provider-fs/src/provider.ts
+++ b/packages/provider-fs/src/provider.ts
@@ -9,7 +9,7 @@ import * as fs from 'fs/promises';
 import * as path from 'path';
 import * as os from 'os';
 import { defineProvider } from '@mset/contrib';
-import { capGrant } from '@mset/grants';
+import { capGrant } from '@mset/contrib';
 import { getExecutor, executeCommand } from '@mset/context/executor';
 import type { FsAPI, FsReadOptions, FsWriteOptions, FsMkdirOptions, FsRmOptions, FsStat } from './types.js';
 import {
diff --git a/packages/provider-gist/src/provider.ts b/packages/provider-gist/src/provider.ts
index ab8ed62..9da669c 100644
--- a/packages/provider-gist/src/provider.ts
+++ b/packages/provider-gist/src/provider.ts
@@ -6,7 +6,7 @@
  */
 
 import { defineProvider } from '@mset/contrib';
-import { capGrant, secGrant } from '@mset/grants';
+import { capGrant, secGrant } from '@mset/contrib';
 
 /**
  * A file within a Gist
diff --git a/packages/provider-interactive/src/provider.ts b/packages/provider-interactive/src/provider.ts
index 89862d6..0e8cf99 100644
--- a/packages/provider-interactive/src/provider.ts
+++ b/packages/provider-interactive/src/provider.ts
@@ -7,7 +7,7 @@
 
 import { spawn, ChildProcess } from 'child_process';
 import { defineProvider } from '@mset/contrib';
-import { capGrant } from '@mset/grants';
+import { capGrant } from '@mset/contrib';
 
 /**
  * Chunk from an interactive session
diff --git a/packages/provider-json/src/provider.ts b/packages/provider-json/src/provider.ts
index 3e42b45..9b3d367 100644
--- a/packages/provider-json/src/provider.ts
+++ b/packages/provider-json/src/provider.ts
@@ -5,7 +5,7 @@
  */
 
 import { defineProvider } from '@mset/contrib';
-import { capGrant } from '@mset/grants';
+import { capGrant } from '@mset/contrib';
 import { FsProvider } from '@mset/provider-fs';
 import type { JsonAPI, JsonReadOptions, JsonWriteOptions } from './types.js';
 
diff --git a/packages/provider-kubernetes/src/provider.ts b/packages/provider-kubernetes/src/provider.ts
index 32c16d6..bbf1eec 100644
--- a/packages/provider-kubernetes/src/provider.ts
+++ b/packages/provider-kubernetes/src/provider.ts
@@ -3,7 +3,7 @@
  */
 
 import { defineProvider } from '@mset/contrib';
-import { capGrant, platGrant } from '@mset/grants';
+import { capGrant, platGrant } from '@mset/contrib';
 import { localExecOrThrow } from '@mset/provider-core';
 import type {
     KubernetesAPI,
diff --git a/packages/provider-proxmox/src/index.ts b/packages/provider-proxmox/src/index.ts
index bcabcbe..c26a337 100644
--- a/packages/provider-proxmox/src/index.ts
+++ b/packages/provider-proxmox/src/index.ts
@@ -23,11 +23,12 @@ declare module '@mset/types' {
     }
 }
 
-// Re-export core types from @mset/types for convenience
-export type { ConnectionMethod, ConnectionParams, NodeType } from '@mset/types';
+// Re-export core types from @mset/contrib for convenience
+export type { ConnectionMethod, ConnectionParams, NodeType, handlerRegistry } from '@mset/contrib';
 
 // Register LXC handler with executor on import
-import { handlerRegistry, LxcExecutionHandler } from '@mset/executor';
+import { handlerRegistry } from '@mset/contrib';
+import { LxcExecutionHandler } from '@mset/executor';
 handlerRegistry.register(new LxcExecutionHandler());
 
 // Main provider
diff --git a/packages/provider-proxmox/src/provider.ts b/packages/provider-proxmox/src/provider.ts
index 9f2042a..609d267 100644
--- a/packages/provider-proxmox/src/provider.ts
+++ b/packages/provider-proxmox/src/provider.ts
@@ -10,7 +10,7 @@
  */
 
 import { defineProvider } from '@mset/contrib';
-import { capGrant, secGrant } from '@mset/grants';
+import { capGrant, secGrant } from '@mset/contrib';
 import type { ProxmoxAPI, ProxmoxConfig } from './types.js';
 import { createMockProxmoxAPI } from './mock.js';
 import { createRealProxmoxAPI } from './real.js';
diff --git a/packages/provider-satchel/src/provider.ts b/packages/provider-satchel/src/provider.ts
index 660c81b..8f5d9c9 100644
--- a/packages/provider-satchel/src/provider.ts
+++ b/packages/provider-satchel/src/provider.ts
@@ -7,7 +7,7 @@
 
 import { readFile } from 'fs/promises';
 import { defineProvider } from '@mset/contrib';
-import { capGrant } from '@mset/grants';
+import { capGrant } from '@mset/contrib';
 import type { SatchelAPI, SatchelCreateOptions, SatchelUnlockOptions, SatchelLoadOptions, ISatchel } from './types.js';
 import { Satchel } from './satchel.js';
 
diff --git a/packages/provider-shell/src/provider.ts b/packages/provider-shell/src/provider.ts
index 1e2491e..61d8722 100644
--- a/packages/provider-shell/src/provider.ts
+++ b/packages/provider-shell/src/provider.ts
@@ -6,7 +6,7 @@
 
 import { spawn } from 'child_process';
 import { defineProvider } from '@mset/contrib';
-import { capGrant } from '@mset/grants';
+import { capGrant } from '@mset/contrib';
 import type { ShellAPI, ShellExecOptions, ShellExecResult } from './types.js';
 import { getMockResponse } from './mock-data.js';
 
diff --git a/packages/provider-ssh/src/index.ts b/packages/provider-ssh/src/index.ts
index 5ef47b6..62ebc91 100644
--- a/packages/provider-ssh/src/index.ts
+++ b/packages/provider-ssh/src/index.ts
@@ -16,11 +16,12 @@ declare module '@mset/types' {
     }
 }
 
-// Re-export core types from @mset/types for convenience
-export type { ConnectionMethod, ConnectionParams } from '@mset/types';
+// Re-export core types from @mset/contrib for convenience
+export type { ConnectionMethod, ConnectionParams } from '@mset/contrib';
 
 // Register SSH handler with executor on import
-import { handlerRegistry, SshExecutionHandler } from '@mset/executor';
+import { handlerRegistry } from '@mset/contrib';
+import { SshExecutionHandler } from '@mset/executor';
 handlerRegistry.register(new SshExecutionHandler());
 
 export { SshProvider } from './provider.js';
diff --git a/packages/provider-ssh/src/provider.ts b/packages/provider-ssh/src/provider.ts
index c4ed961..ab12407 100644
--- a/packages/provider-ssh/src/provider.ts
+++ b/packages/provider-ssh/src/provider.ts
@@ -18,7 +18,7 @@
 
 import { spawn } from 'child_process';
 import { defineProvider } from '@mset/contrib';
-import { capGrant, secGrant } from '@mset/grants';
+import { capGrant, secGrant } from '@mset/contrib';
 import { spawnWith } from '@mset/spawn';
 import type { SshAPI, SshConnection, SshConnectOptions, SshExecOptions, SshExecResult, SshRemoteGrants } from './types.js';
 import { MockSshConnection, getMockSshResult } from './mock-data.js';
diff --git a/packages/provider-tailscale/src/provider.ts b/packages/provider-tailscale/src/provider.ts
index cdf20c0..97734c8 100644
--- a/packages/provider-tailscale/src/provider.ts
+++ b/packages/provider-tailscale/src/provider.ts
@@ -6,7 +6,7 @@
  */
 
 import { defineProvider } from '@mset/contrib';
-import { capGrant, secGrant } from '@mset/grants';
+import { capGrant, secGrant } from '@mset/contrib';
 import { localExec } from '@mset/provider-core';
 import type { TailscaleAPI, TailscaleStatus, TailscalePeer, TailscaleSshResult, TailscaleSshOptions, TailscaleUpOptions, TailscaleOperationResult } from './types.js';
 import { createMockStatus, createMockSshResult, createMockPingResult, mockPeers } from './mock-data.js';
diff --git a/packages/provider-terraform/src/provider.ts b/packages/provider-terraform/src/provider.ts
index accacab..c122e2a 100644
--- a/packages/provider-terraform/src/provider.ts
+++ b/packages/provider-terraform/src/provider.ts
@@ -3,7 +3,7 @@
  */
 
 import { defineProvider } from '@mset/contrib';
-import { capGrant, platGrant } from '@mset/grants';
+import { capGrant, platGrant } from '@mset/contrib';
 import { localExecOrThrow } from '@mset/provider-core';
 import type {
     TerraformAPI,
```

</details>

---

### Commit: `4dbe23c`

**Message**: docs: Update DRY_RUN.md with mset() mock mode and current patterns

```
Author: Shadow Runner
Date: Mon Dec 29 00:07:35 2025 -0700

docs: Update DRY_RUN.md with mset() mock mode and current patterns

- Added mset({ mock: true }) as recommended approach
- Replaced deprecated ctx.audit references with opt-in AuditVisitor
- Updated best practices to reflect current architecture


 docs/guides/DRY_RUN.md | 52 +++++++++++++++++++++++++++++++++-----------------
 1 file changed, 35 insertions(+), 17 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/guides/DRY_RUN.md b/docs/guides/DRY_RUN.md
index 55ec30c..a1c6bcd 100644
--- a/docs/guides/DRY_RUN.md
+++ b/docs/guides/DRY_RUN.md
@@ -6,17 +6,24 @@ This document outlines the strategy for running code safely without side effects
 
 The 01 Client uses a **Trace by Default** philosophy. You don't need a special "Dry Run" mode because the default mode *is* a dry run.
 
-### The Old Way (Deprecated)
-Previously, we used a `DRY_RUN=1` environment variable and `DryRunExecutor` classes.
-```bash
-DRY_RUN=1 pnpm test
+### The Fluent API Way (Recommended)
+
+```typescript
+import { mset } from '@mset/client-fluent';
+
+// Mock mode for testing - no real execution
+await mset({ mock: true })
+  .ssh('prod-gateway')
+  .exec('rm -rf /');
+// Returns: { stdout: '[MOCK] Executed: rm -rf /', exitCode: 0 }
 ```
 
-### The New Way (Trace by Default)
-Now, every `Context` starts in Trace mode.
+### The Explicit API Way
 
 ```typescript
-// Default context = Trace Mode
+import { createContext } from '@mset/client';
+
+// Default context = Trace Mode (no execution)
 const ctx = createContext();
 
 // This logs the command but DOES NOT execute it
@@ -24,11 +31,21 @@ await ctx.use(ShellProvider).exec('rm -rf /');
 // Output: [TRACE] exec: rm -rf /
 ```
 
-## How it Works
+## How It Works
 
-1.  **Trace Executor**: The default executor in `Context` is `TraceExecutor`. It records operations to `ctx.audit` but performs no side effects.
-2.  **Mock Providers**: Providers like `TailscaleProvider` have a `withMock()` implementation. By default, they use this mock implementation unless you explicitly configure them otherwise.
-3.  **Audit Trail**: You can inspect `ctx.audit.entries` to verify what *would* have happened.
+1. **Mock Mode**: In `mset({ mock: true })`, commands are simulated without side effects
+2. **Trace Executor**: The default executor records operations but performs no side effects
+3. **Opt-In Audit**: Use `AuditVisitor` if you need to capture operation history:
+
+```typescript
+import { AuditVisitor } from '@mset/audit';
+
+const audit = new AuditVisitor();
+const ctx = createContext().registerVisitor(audit);
+
+// Later, inspect what would have happened
+console.log(audit.entries);
+```
 
 ## Running Tests
 
@@ -39,12 +56,13 @@ pnpm test
 ```
 
 Tests should generally use:
-1.  **Trace Mode** for verifying command generation logic.
-2.  **Mock Providers** for verifying data parsing and logic flow.
-3.  **Real Mode** (only in specific E2E suites) for verifying actual infrastructure interaction.
+1. **Mock Mode** (`mset({ mock: true })`) for verifying command chains
+2. **Trace Mode** for verifying command generation logic
+3. **Real Mode** (only in specific E2E suites) for verifying actual infrastructure
 
 ## Best Practices
 
--   **Trust the Default**: Don't try to force "Real" execution unless you absolutely need it.
--   **Inspect the Audit**: Use `ctx.audit` to verify behavior.
--   **Use Mock Data**: Providers export helper functions to generate mock data for tests.
+- **Use Mock Mode**: For scripts and chain testing, use `mset({ mock: true })`
+- **Trust the Default**: Don't force "Real" execution unless you absolutely need it
+- **Opt-In Audit**: Register `AuditVisitor` only when you need to verify behavior
+- **Use Mock Data**: Providers export helper functions to generate mock data for tests
```

</details>

---

### Commit: `da850b0`

**Message**: docs: Migrate getting-started.md to docs/guides/ with mset() API updates

```
Author: Shadow Runner
Date: Sun Dec 28 17:39:58 2025 -0700

docs: Migrate getting-started.md to docs/guides/ with mset() API updates

- Created docs/guides/getting-started.md with updated content
- Replaced old createFluentContext examples with new mset() API
- Added chain methods reference table
- Added multi-hop with vault secrets example
- Updated README to point to new location


 README.md                      |   2 +-
 docs/guides/getting-started.md | 137 +++++++++++++++++++++++++++++++++++++++++
 2 files changed, 138 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/README.md b/README.md
index 9e724ff..4211b17 100644
--- a/README.md
+++ b/README.md
@@ -117,7 +117,7 @@ await conn.exec('uptime');
 
 ## Documentation
 
-- [**Getting Started**](archive/docs/getting-started.md) — Start here!
+- [**Getting Started**](docs/guides/getting-started.md) — Start here!
 - [**Runbooks**](archive/docs/runbooks.md) — Gherkin executable workflows
 - [**Opt-In Architecture**](archive/docs/opt-in-architecture-walkthrough.md) — Deep dive into the design
 - [**Philosophy**](archive/docs/philosophy/pit_of_success.md) — "Pit of Success" design principles
diff --git a/docs/guides/getting-started.md b/docs/guides/getting-started.md
new file mode 100644
index 0000000..af3a70c
--- /dev/null
+++ b/docs/guides/getting-started.md
@@ -0,0 +1,137 @@
+# Getting Started with Project-MSET 01 Client
+
+The **01 Client** is a type-safe, opt-in infrastructure automation framework. It allows you to compose powerful workflows using a minimal core and pluggable extensions.
+
+## Core Concepts
+
+### 1. Context (`IContext`)
+The `Context` is your execution environment. It holds:
+-   **Grants:** What you are allowed to do (Capabilities, Secrets, Topology)
+-   **Extensions:** Pluggable behavior (ProdGuard, Secrets, Topology)
+
+### 2. Grants (`Grant`)
+Grants are phantom types that track permissions at compile time:
+-   `CapGrant<C>`: Capabilities (e.g., `'execute'`, `'trace'`)
+-   `SecGrant<S>`: Secrets (e.g., `'SSH_KEY'`)
+-   `TopoGrant<T>`: Topology location (e.g., `'prod-db'`)
+
+### 3. Providers (`IProvider`)
+Providers are stateless adapters that expose functionality via `.use()`.
+
+---
+
+## Quick Start: The `mset()` Fluent API
+
+The recommended way to start is with **`mset()`**. It provides scripting-like DX with true async chaining.
+
+### 1. Install
+
+```bash
+pnpm add @mset/client-fluent
+```
+
+### 2. Simple Execution
+
+```typescript
+import { mset } from '@mset/client-fluent';
+
+// Local command
+await mset().exec('echo hello');
+
+// Mock mode for testing
+await mset({ mock: true })
+  .ssh('gateway')
+  .exec('uptime');
+```
+
+### 3. Multi-Hop with Vault Secrets
+
+```typescript
+// Full multi-hop execution with vault secrets
+await mset()
+  .vault()  // Load secrets from secrets.enc.json
+  .ssh('server-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' })
+  .pct(100)  // Enter LXC container
+  .docker('caddy')  // Enter Docker container
+  .exec('cat /etc/caddy/Caddyfile');
+```
+
+### 4. Chain Methods
+
+| Method | Description |
+|--------|-------------|
+| `.vault(path?)` | Load secrets from vault file |
+| `.ssh(host, options?)` | SSH to remote host |
+| `.pct(vmid)` | Enter LXC container via `pct exec` |
+| `.docker(name, runtime?)` | Enter Docker container |
+| `.exec(command)` | Execute command at current position |
+
+---
+
+## The Explicit API (Full Control)
+
+For complex production systems, use the core **Explicit Composition** pattern.
+
+### 1. Create a Context
+
+```typescript
+import { createContext } from '@mset/client';
+import { capGrant } from '@mset/grants';
+
+// Start with a fresh context
+const ctx = createContext();
+
+// Assert execution capability
+const execCtx = await ctx.assertGrant(capGrant('execute'));
+```
+
+### 2. Use Providers
+
+```typescript
+import { SshProvider } from '@mset/provider-ssh';
+
+// Connect to remote host
+const ssh = execCtx.use(SshProvider);
+const conn = await ssh.connect('prod-gateway');
+await conn.exec('uptime');
+```
+
+### 3. Multi-Hop Pattern
+
+```typescript
+// SSH connection returns a context you can chain
+const gateway = await ssh.connect('gateway');
+const db = await gateway.context.use(SshProvider).connect('prod-db');
+await db.exec('psql -c "SELECT 1"');
+```
+
+---
+
+## Advanced Workflows
+
+### Container Orchestration
+
+```typescript
+import { DockerComposeProvider } from '@mset/provider-docker-compose';
+
+const compose = ctx.use(DockerComposeProvider);
+await compose.up('/app/stack');
+const logs = await compose.logs('/app/stack', 'web');
+```
+
+### Secret Resolution
+
+```typescript
+// Requires SecretsExtension
+const apiKey = await ctx.resolveSecret('API_KEY');
+```
+
+---
+
+## Best Practices
+
+1. **Start with `mset()`** — Use the fluent API for quick scripts
+2. **Mock for Testing** — Use `mset({ mock: true })` to test without real execution
+3. **Use Vault** — Keep secrets encrypted with `.vault()`
+4. **Trace Mode** — Enable `{ trace: true }` for debugging
+5. **Type Safety** — Rely on TypeScript to enforce grant requirements
```

</details>

---

### Commit: `a869975`

**Message**: docs: Update README with mset() fluent API and fix documentation links

```
Author: Shadow Runner
Date: Sun Dec 28 17:33:59 2025 -0700

docs: Update README with mset() fluent API and fix documentation links

Major updates:
- Replace old quick start with mset() fluent API example
- Add explicit API section for full control use case
- Fix documentation links to point to archive/docs/
- Add @mset/client-fluent to Core packages
- Add @mset/provider-proxmox to Providers
- Add Examples section with links to runnable scripts
- Remove outdated package references (@mset/policy)
- Add link to new docs/architecture/package-reference.md


 README.md | 58 ++++++++++++++++++++++++++++++++++++++++++++++++----------
 1 file changed, 48 insertions(+), 10 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/README.md b/README.md
index e1533f4..9e724ff 100644
--- a/README.md
+++ b/README.md
@@ -21,6 +21,30 @@ pnpm install
 pnpm build
 ```
 
+### Fluent API (Recommended for Scripting)
+
+```typescript
+import { mset } from '@mset/client-fluent';
+
+// Multi-hop execution with vault secrets
+await mset()
+  .vault()  // Load secrets from secrets.enc.json
+  .ssh('server-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' })
+  .pct(100)  // Enter LXC container
+  .docker('caddy')  // Enter Docker container
+  .exec('cat /etc/caddy/Caddyfile');
+
+// Simple local execution
+await mset().exec('echo hello');
+
+// Mock mode for testing
+await mset({ mock: true })
+  .ssh('gateway')
+  .exec('uptime');
+```
+
+### Explicit API (Full Control)
+
 ```typescript
 import { createContext } from '@mset/context';
 import { capGrant, secGrant } from '@mset/grants';
@@ -35,7 +59,8 @@ const sshCtx = await execCtx.assertGrant(secGrant('SSH_KEY'));
 
 // 3. Use providers
 const ssh = sshCtx.use(SshProvider);
-await ssh.connect('prod-gateway').exec('uptime');
+const conn = await ssh.connect('prod-gateway');
+await conn.exec('uptime');
 ```
 
 ---
@@ -46,6 +71,7 @@ await ssh.connect('prod-gateway').exec('uptime');
 
 | Package | Purpose |
 |---------|---------|
+| `@mset/client-fluent` | **Fluent API** - scripting-like DX with `mset()` |
 | `@mset/context` | The execution context - capability tracking |
 | `@mset/grants` | Type-safe grant declarations |
 | `@mset/contrib` | Provider builder utilities |
@@ -61,7 +87,7 @@ await ssh.connect('prod-gateway').exec('uptime');
 | `@mset/provider-terraform` | Terraform plans |
 | `@mset/provider-ansible` | Ansible playbooks |
 | `@mset/provider-tailscale` | Tailscale mesh operations |
-| `@mset/provider-claude` | Claude Code config management |
+| `@mset/provider-proxmox` | Proxmox VE and LXC operations |
 
 ### 📋 Runbooks (Gherkin)
 
@@ -74,9 +100,8 @@ await ssh.connect('prod-gateway').exec('uptime');
 
 | Package | Purpose |
 |---------|---------|
-| `@mset/secrets` | Secret resolution chain |
+| `@mset/secrets` | Secret resolution chain with vault support |
 | `@mset/topology` | Host graph and routing |
-| `@mset/policy` | RBAC and constraints |
 | `@mset/prod-guard` | Production safety rails |
 
 ### ⚡ Execution Modes
@@ -92,12 +117,25 @@ await ssh.connect('prod-gateway').exec('uptime');
 
 ## Documentation
 
-- [**Getting Started**](docs/getting-started.md) — Start here!
-- [**Runbooks**](docs/runbooks.md) — Gherkin executable workflows
-- [**Opt-In Architecture**](docs/opt-in-architecture-walkthrough.md) — Deep dive into the design
-- [**Requirements**](docs/requirements.md) — The formal specification
-- [**Philosophy**](docs/philosophy/pit_of_success.md) — "Pit of Success" design principles
-- [**Contributing Gherkin**](docs/CONTRIBUTING-GHERKIN.md) — How to add step definitions
+- [**Getting Started**](archive/docs/getting-started.md) — Start here!
+- [**Runbooks**](archive/docs/runbooks.md) — Gherkin executable workflows
+- [**Opt-In Architecture**](archive/docs/opt-in-architecture-walkthrough.md) — Deep dive into the design
+- [**Philosophy**](archive/docs/philosophy/pit_of_success.md) — "Pit of Success" design principles
+- [**Package Reference**](docs/architecture/package-reference.md) — Package exports quick reference
+
+---
+
+## Examples
+
+See the [`examples/`](examples/) directory for runnable scripts:
+
+- [`ssh-to-proxmox.ts`](examples/ssh-to-proxmox.ts) — SSH with vault secrets
+- [`lxc-probe.ts`](examples/lxc-probe.ts) — Multi-hop: SSH → LXC → Docker
+
+```bash
+# Run an example
+pnpm tsx examples/ssh-to-proxmox.ts
+```
 
 ---
 
```

</details>

---

### Commit: `2ca1beb`

**Message**: feat(client-fluent): Implement mset() chain builder with Proxied Thenable

```
Author: Shadow Runner
Date: Sun Dec 28 16:20:44 2025 -0700

feat(client-fluent): Implement mset() chain builder with Proxied Thenable

TDD Green Phase - implements the chain builder for scripting-like DX.

New features:
- mset() entry point returns chainable thenable
- ssh(host) for SSH connection step
- pct(vmid) for LXC container entry
- docker(container) for Docker container entry
- exec(command) for command execution

Design:
- FluentChainBuilder implements Proxied Thenable pattern
- Each method returns new builder with accumulated ChainSteps
- Mock mode for testing without real execution
- Chain and result types fully typed

Dependencies:
- Added @mset/exec-ssh for ChainStep types


 packages/client-fluent/package.json         |   3 +-
 packages/client-fluent/src/chain-builder.ts | 235 ++++++++++++++++++++++++++++
 packages/client-fluent/src/index.ts         |  12 ++
 3 files changed, 249 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-fluent/package.json b/packages/client-fluent/package.json
index 51fc549..fb0acfc 100644
--- a/packages/client-fluent/package.json
+++ b/packages/client-fluent/package.json
@@ -34,7 +34,8 @@
         "@mset/grants": "workspace:*",
         "@mset/provider-registry": "workspace:*",
         "@mset/provider-ssh": "workspace:*",
-        "@mset/provider-shell": "workspace:*"
+        "@mset/provider-shell": "workspace:*",
+        "@mset/exec-ssh": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/client-fluent/src/chain-builder.ts b/packages/client-fluent/src/chain-builder.ts
new file mode 100644
index 0000000..4424c87
--- /dev/null
+++ b/packages/client-fluent/src/chain-builder.ts
@@ -0,0 +1,235 @@
+/**
+ * @mset/client-fluent - Chain Builder
+ * 
+ * Provides scripting-like DX with true async chaining using the Proxied Thenable pattern.
+ * Each method returns an object that is both a Promise AND has chainable methods.
+ * 
+ * @example
+ * await mset()
+ *   .ssh('server-1')
+ *   .pct(100)
+ *   .docker('caddy')
+ *   .exec('cat /etc/caddy/Caddyfile');
+ */
+
+import type { ChainStep, SshStep, LxcStep, DockerStep } from '@mset/exec-ssh';
+
+/**
+ * Options for mset() entry point
+ */
+export interface MsetOptions {
+    /** Enable mock mode for testing */
+    mock?: boolean;
+    /** Enable trace recording */
+    trace?: boolean;
+}
+
+/**
+ * Result of executing a command through the chain
+ */
+export interface ChainExecResult {
+    /** Standard output */
+    stdout: string;
+    /** Standard error */
+    stderr: string;
+    /** Exit code */
+    exitCode: number;
+    /** The chain of steps that were executed (for debugging) */
+    chain: ChainStep[];
+    /** Host where command ran */
+    host: string;
+}
+
+/**
+ * Result when awaiting a chain without exec()
+ */
+export interface ChainContext {
+    /** The chain of steps built so far */
+    chain: ChainStep[];
+    /** Whether in mock mode */
+    mock: boolean;
+}
+
+/**
+ * Base interface for all chain builders - they are Thenables
+ */
+interface ChainThenable<T> extends PromiseLike<T> {
+    /** Execute a command at the current chain position */
+    exec(command: string): ChainThenable<ChainExecResult>;
+}
+
+/**
+ * Chain builder after SSH connection
+ */
+export interface SshChainBuilder extends ChainThenable<ChainContext> {
+    /** Enter an LXC container via pct exec */
+    pct(vmid: number): LxcChainBuilder;
+    /** Enter a Docker container */
+    docker(container: string, runtime?: 'docker' | 'podman'): DockerChainBuilder;
+    /** Execute a command on the SSH host */
+    exec(command: string): ChainThenable<ChainExecResult>;
+}
+
+/**
+ * Chain builder after LXC entry
+ */
+export interface LxcChainBuilder extends ChainThenable<ChainContext> {
+    /** Enter a Docker container within the LXC */
+    docker(container: string, runtime?: 'docker' | 'podman'): DockerChainBuilder;
+    /** Execute a command inside the LXC */
+    exec(command: string): ChainThenable<ChainExecResult>;
+}
+
+/**
+ * Chain builder after Docker entry
+ */
+export interface DockerChainBuilder extends ChainThenable<ChainContext> {
+    /** Execute a command inside the container */
+    exec(command: string): ChainThenable<ChainExecResult>;
+}
+
+/**
+ * Root chain builder from mset()
+ */
+export interface RootChainBuilder extends ChainThenable<ChainContext> {
+    /** Connect to a remote host via SSH */
+    ssh(host: string, user?: string): SshChainBuilder;
+    /** Execute a command locally */
+    exec(command: string): ChainThenable<ChainExecResult>;
+}
+
+/**
+ * Internal implementation of the chain builder
+ */
+class FluentChainBuilder implements RootChainBuilder, SshChainBuilder, LxcChainBuilder, DockerChainBuilder {
+    private readonly steps: ChainStep[];
+    private readonly options: MsetOptions;
+
+    constructor(steps: ChainStep[] = [], options: MsetOptions = {}) {
+        this.steps = steps;
+        this.options = options;
+    }
+
+    /**
+     * Make this object thenable - allows `await mset().ssh('x')`
+     */
+    then<TResult1 = ChainContext, TResult2 = never>(
+        onfulfilled?: ((value: ChainContext) => TResult1 | PromiseLike<TResult1>) | null,
+        onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
+    ): Promise<TResult1 | TResult2> {
+        const context: ChainContext = {
+            chain: [...this.steps],
+            mock: this.options.mock ?? false,
+        };
+        return Promise.resolve(context).then(onfulfilled, onrejected);
+    }
+
+    /**
+     * Connect to a remote host via SSH
+     */
+    ssh(host: string, user: string = 'root'): SshChainBuilder {
+        const step: SshStep = {
+            type: 'ssh',
+            target: host,
+            options: { host, user },
+        };
+        return new FluentChainBuilder([...this.steps, step], this.options);
+    }
+
+    /**
+     * Enter an LXC container via pct exec
+     */
+    pct(vmid: number): LxcChainBuilder {
+        const step: LxcStep = {
+            type: 'lxc',
+            target: `lxc-${vmid}`,
+            options: { container: String(vmid) },
+        };
+        return new FluentChainBuilder([...this.steps, step], this.options);
+    }
+
+    /**
+     * Enter a Docker container
+     */
+    docker(container: string, runtime: 'docker' | 'podman' = 'docker'): DockerChainBuilder {
+        const step: DockerStep = {
+            type: 'docker',
+            target: container,
+            options: { container, runtime },
+        };
+        return new FluentChainBuilder([...this.steps, step], this.options);
+    }
+
+    /**
+     * Execute a command at the current chain position
+     */
+    exec(command: string): ChainThenable<ChainExecResult> {
+        const chain = [...this.steps];
+        const options = this.options;
+
+        // Return a thenable that executes the command
+        const execPromise = (async (): Promise<ChainExecResult> => {
+            if (options.mock) {
+                // Mock mode - return simulated result
+                return {
+                    stdout: `[MOCK] Executed: ${command}`,
+                    stderr: '',
+                    exitCode: 0,
+                    chain,
+                    host: chain.length > 0 ? chain[chain.length - 1].target : 'local',
+                };
+            }
+
+            // Real execution would go here
+            // For now, we'll throw an error if not in mock mode
+            // Real implementation will use SshKeyManager and RealExecutor
+            throw new Error(
+                'Real execution not yet implemented. Use mset({ mock: true }) for testing.'
+            );
+        })();
+
+        // Return a thenable wrapper
+        return {
+            then: <TResult1 = ChainExecResult, TResult2 = never>(
+                onfulfilled?: ((value: ChainExecResult) => TResult1 | PromiseLike<TResult1>) | null,
+                onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
+            ): Promise<TResult1 | TResult2> => {
+                return execPromise.then(onfulfilled, onrejected);
+            },
+            exec: (cmd: string): ChainThenable<ChainExecResult> => {
+                // Can't chain exec after exec - return same promise
+                return this.exec(cmd);
+            },
+        };
+    }
+}
+
+/**
+ * Create a new fluent chain builder.
+ * 
+ * This is the primary entry point for the scripting-like API.
+ * 
+ * @param options - Configuration options
+ * @returns A chain builder ready for use
+ * 
+ * @example
+ * // Basic local execution
+ * await mset().exec('echo hello');
+ * 
+ * @example
+ * // SSH to a host
+ * await mset({ mock: true })
+ *   .ssh('gateway')
+ *   .exec('uptime');
+ * 
+ * @example
+ * // Multi-hop execution
+ * await mset({ mock: true })
+ *   .ssh('server-1')
+ *   .pct(100)
+ *   .docker('caddy')
+ *   .exec('cat /etc/caddy/Caddyfile');
+ */
+export function mset(options: MsetOptions = {}): RootChainBuilder {
+    return new FluentChainBuilder([], options);
+}
diff --git a/packages/client-fluent/src/index.ts b/packages/client-fluent/src/index.ts
index 4b2ece9..392913c 100644
--- a/packages/client-fluent/src/index.ts
+++ b/packages/client-fluent/src/index.ts
@@ -30,3 +30,15 @@ export type {
 
 export { unwrap } from './unwrap.js';
 export type { UnwrapOptions } from './unwrap.js';
+
+// Chain builder - scripting-like DX
+export { mset } from './chain-builder.js';
+export type {
+    MsetOptions,
+    ChainExecResult,
+    ChainContext,
+    RootChainBuilder,
+    SshChainBuilder,
+    LxcChainBuilder,
+    DockerChainBuilder,
+} from './chain-builder.js';
```

</details>

---

### Commit: `6410df9`

**Message**: test(client-fluent): Add failing tests for mset() chain builder

```
Author: Shadow Runner
Date: Sun Dec 28 16:19:05 2025 -0700

test(client-fluent): Add failing tests for mset() chain builder

TDD Red Phase - these tests will fail until implementation.

Tests cover:
- mset() entry point creation
- Thenable behavior (await works)
- Local exec without hops
- SSH chaining with .ssh()
- LXC chaining with .pct()
- Docker chaining with .docker()
- Full multi-hop chain building

Part of fluent API enhancement for scripting-like DX.


 docs/architecture/package-reference.md             | 121 +++++++++++++++++++
 docs/planning/fluent-enhancement-plan.md           | 131 +++++++++++++++++++++
 packages/client-fluent/tests/chain-builder.test.ts | 116 ++++++++++++++++++
 3 files changed, 368 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/architecture/package-reference.md b/docs/architecture/package-reference.md
new file mode 100644
index 0000000..162b983
--- /dev/null
+++ b/docs/architecture/package-reference.md
@@ -0,0 +1,121 @@
+# Package Architecture Reference
+
+> Quick reference for MSET package exports and capabilities.
+
+## Layer Overview
+
+```
+Layer 0: Primitives     → @mset/grants, @mset/context, @mset/executor
+Layer 1: Execution      → @mset/exec-{ssh,real,mock,trace}
+Layer 2: Infrastructure → @mset/topology, @mset/secrets, @mset/spawn
+Layer 3: Providers      → @mset/provider-{ssh,shell,docker-compose,...}
+Layer 4: Experience     → @mset/client, @mset/client-fluent
+```
+
+## Key Exports by Package
+
+### @mset/grants
+```typescript
+// Types: Grant, CapGrant, SecGrant, PlatGrant, TopoGrant, StateGrant, ResourceGrant, EnvGrant
+// Factories: capGrant(), secGrant(), platGrant(), topoGrant(), stateGrant(), resourceGrant()
+// Helpers: Has<G, R>, Gated<G, R>
+```
+
+### @mset/context
+```typescript
+// Types: IContext, IProvider, IContextExtension, Observer, SpawnOptions
+// Factory: createContext()
+// Branded types: NodeId, ContextId, SecretName, ContainerId
+```
+
+### @mset/executor
+```typescript
+// Types: IExecutor, ExecutorResult, ExecutorOptions
+// Registry: registerExecutor(), selectExecutor()
+// Middleware: composeMiddleware(), pipeMiddleware()
+```
+
+### @mset/exec-ssh
+```typescript
+// Types: ChainStep = SshStep | LxcStep | DockerStep
+// SshKeyManager: withKeys(), withKeysResolver(), buildChainCommand()
+```
+
+### @mset/exec-real
+```typescript
+// RealExecutor: Handles topologyPath with ssh/lxc/docker/tailscale/local methods
+// Middleware: withTopology(), withProdCommands()
+```
+
+### @mset/secrets
+```typescript
+// Providers: VaultSecretProvider, EnvSecretProvider, LiteralSecretProvider
+// Chain: SecretProviderChain, createSecretChain()
+// Resolver: SecretResolver, createResolverFromProvider()
+```
+
+### @mset/spawn
+```typescript
+// Builder: spawnWith().cap('x').topo('y').resource('z').build()
+// Factory: spawnContext(grant1, grant2, ...)
+```
+
+### @mset/topology
+```typescript
+// Types: GraphNode, GraphEdge, GraphPath, EdgeParams
+// Graph: TopologyGraph, createTopologyGraph(), getTopologyGraph()
+```
+
+### @mset/client (Batteries Included)
+```typescript
+// Auto-registers: topology, secrets, prod-guard extensions
+// Re-exports: All core types, all executors, audit, contrib
+```
+
+### @mset/client-fluent
+```typescript
+// FluentContext: createFluentContext(), ssh(), exec(), authorize()
+// Unwrap: unwrap() generates explicit code from trace
+```
+
+## Chain Step Types
+
+```typescript
+interface SshStep {
+    type: 'ssh';
+    target: string;
+    options?: { host, user?, port?, keySecret?, keyPath? };
+}
+
+interface LxcStep {
+    type: 'lxc';
+    target: string;
+    options?: { container: string };
+}
+
+interface DockerStep {
+    type: 'docker';
+    target: string;
+    options?: { container: string; runtime?: 'docker' | 'podman' };
+}
+
+type ChainStep = SshStep | LxcStep | DockerStep;
+```
+
+## Provider Pattern
+
+```typescript
+// Define a provider with defineProvider()
+const MyProvider = defineProvider('my-tool')
+    .requires(capGrant('execute'))
+    .withMock(() => ({ /* mock API */ }))
+    .withReal((ctx) => ({ /* real API */ }))
+    .build();
+
+// Use with context
+const api = ctx.use(MyProvider);
+```
+
+---
+
+*Generated: 2025-12-28*
diff --git a/docs/planning/fluent-enhancement-plan.md b/docs/planning/fluent-enhancement-plan.md
new file mode 100644
index 0000000..60fd439
--- /dev/null
+++ b/docs/planning/fluent-enhancement-plan.md
@@ -0,0 +1,131 @@
+# Implementation Plan: Fluent API Enhancement
+
+## Goal
+
+Enhance `@mset/client-fluent` to provide scripting-like DX with true async chaining:
+
+```typescript
+// Target API
+import { mset } from '@mset/client-fluent';
+
+await mset()
+  .vault('./secrets.enc.json')
+  .ssh('server-1.homelab.example')
+  .pct(100)
+  .docker('portainer-caddy')
+  .exec('cat /etc/caddy/Caddyfile');
+```
+
+---
+
+## Design: Proxied Thenables
+
+The key insight is that each method returns an object that is both:
+1. A `Promise` (implements `.then()`)
+2. Has chainable methods that return new Proxied Thenables
+
+### Implementation Pattern
+
+```typescript
+class FluentChain<T> implements PromiseLike<T> {
+    private promise: Promise<T>;
+    
+    constructor(promise: Promise<T>) {
+        this.promise = promise;
+    }
+    
+    // Make it thenable
+    then<R>(onfulfilled?: (value: T) => R): Promise<R> {
+        return this.promise.then(onfulfilled);
+    }
+    
+    // Chainable methods return new FluentChain
+    ssh(host: string): FluentChain<SshResult> {
+        return new FluentChain(
+            this.promise.then(ctx => ctx.ssh(host))
+        );
+    }
+}
+```
+
+---
+
+## Proposed Changes
+
+### [MODIFY] [fluent-context.ts](file:///config/Antigravity/project-mset-01-client/packages/client-fluent/src/fluent-context.ts)
+
+1. Add `FluentChainBuilder` class with Proxied Thenable pattern
+2. Add `vault()` method for auto-loading secrets
+3. Add `pct()` method for LXC container entry
+4. Add `docker()` method for Docker container entry
+5. Add `mset()` factory function as primary entry point
+
+### [NEW] chain-builder.ts
+
+New file for the chainable async builder:
+- `FluentChainBuilder` class
+- Chain state management
+- Secret resolver integration
+
+### [MODIFY] [index.ts](file:///config/Antigravity/project-mset-01-client/packages/client-fluent/src/index.ts)
+
+Export new `mset()` entry point
+
+---
+
+## Step-by-Step Implementation
+
+### Phase 1: Core Chain Builder
+
+1. Create `FluentChainBuilder` with Promise wrapping
+2. Implement `.then()` for thenable behavior
+3. Implement `.ssh()` returning new builder
+4. Add tests for basic chaining
+
+### Phase 2: LXC and Docker
+
+1. Add `.pct(vmid)` for `pct exec {vmid} --`
+2. Add `.docker(container)` for `docker exec`
+3. Wire up `ChainStep` building
+4. Test multi-hop chains
+
+### Phase 3: Vault Integration
+
+1. Add `.vault(path)` to load secrets
+2. Integrate `VaultSecretProvider`
+3. Auto-resolve keySecret in SSH steps
+4. Test end-to-end with real vault
+
+### Phase 4: Polish
+
+1. Add `.trace()` for operation logging
+2. Add `.dryRun()` for safe testing
+3. Update README quick start
+4. Add examples
+
+---
+
+## Verification
+
+### Unit Tests
+- Chain builder creates correct ChainStep arrays
+- Each method returns thenable
+- Await resolves to expected result
+
+### Integration Tests
+- Real SSH to test host
+- Multi-hop through LXC
+- Vault decryption and key injection
+
+---
+
+## Dependencies
+
+Required packages (already exist):
+- `@mset/exec-ssh` - ChainStep types, SshKeyManager
+- `@mset/secrets` - VaultSecretProvider
+- `@mset/exec-real` - RealExecutor for actual execution
+
+---
+
+*Created: 2025-12-28*
diff --git a/packages/client-fluent/tests/chain-builder.test.ts b/packages/client-fluent/tests/chain-builder.test.ts
new file mode 100644
index 0000000..e7bee54
--- /dev/null
+++ b/packages/client-fluent/tests/chain-builder.test.ts
@@ -0,0 +1,116 @@
+import { describe, it, expect } from 'vitest';
+
+/**
+ * Tests for the new mset() chain builder entry point.
+ * 
+ * Goal: Scripting-like DX with true async chaining.
+ * 
+ * @example
+ * await mset()
+ *   .ssh('server-1')
+ *   .pct(100)
+ *   .exec('hostname');
+ */
+
+// This import will fail until we implement the feature
+import { mset } from '../src/index.js';
+
+describe('mset() chain builder', () => {
+    describe('entry point', () => {
+        it('should create a chain builder', () => {
+            const chain = mset();
+            expect(chain).toBeDefined();
+        });
+
+        it('should be thenable (await works)', async () => {
+            // mset() should return something we can await
+            const result = await mset();
+            expect(result).toBeDefined();
+        });
+    });
+
+    describe('exec on local', () => {
+        it('should execute a command locally when no hops specified', async () => {
+            const result = await mset()
+                .exec('echo hello');
+
+            expect(result).toBeDefined();
+            expect(result.stdout).toBeDefined();
+        });
+    });
+
+    describe('ssh chaining', () => {
+        it('should return a thenable after ssh()', () => {
+            const chain = mset().ssh('test-host');
+
+            // Chain should have .then() method
+            expect(typeof chain.then).toBe('function');
+        });
+
+        it('should allow exec after ssh', async () => {
+            // In mock mode, this should work
+            const chain = mset({ mock: true })
+                .ssh('test-host')
+                .exec('hostname');
+
+            const result = await chain;
+            expect(result).toBeDefined();
+        });
+    });
+
+    describe('pct chaining (LXC)', () => {
+        it('should allow pct after ssh', () => {
+            const chain = mset({ mock: true })
+                .ssh('proxmox-host')
+                .pct(100);
+
+            expect(typeof chain.then).toBe('function');
+        });
+
+        it('should allow exec after pct', async () => {
+            const result = await mset({ mock: true })
+                .ssh('proxmox-host')
+                .pct(100)
+                .exec('hostname');
+
+            expect(result).toBeDefined();
+        });
+    });
+
+    describe('docker chaining', () => {
+        it('should allow docker after pct', () => {
+            const chain = mset({ mock: true })
+                .ssh('proxmox-host')
+                .pct(100)
+                .docker('my-container');
+
+            expect(typeof chain.then).toBe('function');
+        });
+
+        it('should allow exec after docker', async () => {
+            const result = await mset({ mock: true })
+                .ssh('proxmox-host')
+                .pct(100)
+                .docker('my-container')
+                .exec('hostname');
+
+            expect(result).toBeDefined();
+        });
+    });
+
+    describe('full chain', () => {
+        it('should build correct ChainStep array for multi-hop', async () => {
+            const result = await mset({ mock: true, trace: true })
+                .ssh('server-1')
+                .pct(100)
+                .docker('caddy')
+                .exec('cat /etc/caddy/Caddyfile');
+
+            expect(result).toBeDefined();
+            expect(result.chain).toHaveLength(3); // ssh + pct + docker
+            expect(result.chain[0].type).toBe('ssh');
+            expect(result.chain[1].type).toBe('lxc');
+            expect(result.chain[2].type).toBe('docker');
+        });
+    });
+});
```

</details>

---

