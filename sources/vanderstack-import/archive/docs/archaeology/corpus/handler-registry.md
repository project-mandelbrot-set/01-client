# Archaeology Review: handler-registry

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `handler-registry` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/handler-registry-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: handler-registry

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
5. **Focus on your domain**: Only analyze patterns relevant to `handler-registry`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `handler-registry`

```
d905854 feat(providers): add StateRegistry augmentation for enterprise audit
49618fa docs(provider-satchel,provider-registry): add comprehensive guides
23cc90c fix(executor): convert dynamic imports to static for fail-fast handler registration
b50ab0f feat(unwrap): add registry-based handler system with smart defaults
c017ee6 feat(executor): implement handler registry, decompose God Executor
3ba93e7 feat(registry): implement dynamic provider registry
6500333 feat(client-fluent): add registry integration for provider lookup
cb86b2b feat: add @mset/provider-registry and @mset/client-fluent packages
```

---

## Commit Details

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

### Commit: `49618fa`

**Message**: docs(provider-satchel,provider-registry): add comprehensive guides

```
Author: Shadow Runner
Date: Tue Dec 30 23:51:10 2025 -0700

docs(provider-satchel,provider-registry): add comprehensive guides

Create exceptional READMEs for two packages:

## @mset/provider-satchel

Why This Provider:
- Git-safe encrypted secret containers
- AES-256-GCM with scrypt key derivation
- Single passphrase unlocks all secrets

SatchelAPI Interface:
- create: Create new satchel from secrets
- unlock: Decrypt from Buffer/base64
- load: Load and decrypt from file

ISatchel Interface:
- get(key): Retrieve secret
- has(key): Check existence
- keys(): List secret keys
- export(): Get encrypted Buffer
- save(path): Write to file

Encryption:
- AES-256-GCM cipher
- scrypt key derivation (32 bytes)
- IV (16 bytes) + AuthTag (16 bytes) + data

Patterns:
- Agent bootstrap
- Environment-based unlock
- Create and distribute
- Migration

## @mset/provider-registry

Why This Package:
- Centralized provider discovery
- Type-safe access with autocomplete
- Immutable, mergeable design

ProviderRegistry Class:
- add(name, provider, description?): Add provider
- get(name): Get provider (typed)
- has(name): Check existence
- list(): Get provider names
- listMeta(): Get all metadata
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-registry/README.md b/packages/providers/provider-registry/README.md
new file mode 100644
index 0000000..a13a8a9
--- /dev/null
+++ b/packages/providers/provider-registry/README.md
@@ -0,0 +1,364 @@
+# @mset/provider-registry
+
+> **Type-safe provider discovery and registry**
+
+The Provider Registry delivers an **immutable, type-safe registry** for provider discovery, IDE autocomplete, and tree-shaking optimization. It enables organizing providers into named registries for better discoverability.
+
+## Table of Contents
+
+- [Why This Package?](#why-this-package)
+- [Quick Start](#quick-start)
+- [Creating Registries](#creating-registries)
+- [Adding Providers](#adding-providers)
+- [Retrieving Providers](#retrieving-providers)
+- [Listing & Discovery](#listing--discovery)
+- [Merging Registries](#merging-registries)
+- [Type Safety](#type-safety)
+- [Patterns](#patterns)
+- [API Reference](#api-reference)
+
+---
+
+## Why This Package?
+
+Managing many providers can become unwieldy. The registry provides:
+
+| Feature | Benefit |
+|---------|---------|
+| **Centralized discovery** | Find all providers in one place |
+| **Type-safe access** | IDE autocomplete for provider names |
+| **Immutable design** | Thread-safe, predictable |
+| **Mergeable** | Combine registries |
+| **Tree-shaking** | Only import what you use |
+
+```typescript
+const registry = createRegistry('core')
+    .add('ssh', SshProvider, 'SSH connections')
+    .add('fs', FsProvider, 'File operations');
+
+// Type-safe access
+const ssh = registry.get('ssh');
+```
+
+---
+
+## Quick Start
+
+### Basic Registry
+
+```typescript
+import { createRegistry } from '@mset/provider-registry';
+import { SshProvider } from '@mset/provider-ssh';
+import { FsProvider } from '@mset/provider-fs';
+
+const registry = createRegistry('infrastructure')
+    .add('ssh', SshProvider, 'SSH connections')
+    .add('fs', FsProvider, 'File system operations');
+
+// Use providers
+const ssh = registry.get('ssh');
+const fs = registry.get('fs');
+```
+
+---
+
+## Creating Registries
+
+### createRegistry
+
+Create a new empty registry:
+
+```typescript
+import { createRegistry } from '@mset/provider-registry';
+
+const registry = createRegistry('my-app');
+console.log(registry.name);  // 'my-app'
+console.log(registry.size);  // 0
+```
+
+### Using the Class Directly
+
+```typescript
+import { ProviderRegistry } from '@mset/provider-registry';
+
+const registry = new ProviderRegistry('custom');
+```
+
+---
+
+## Adding Providers
+
+### add
+
+Add a provider (returns new immutable registry):
+
+```typescript
+const registry = createRegistry('core')
+    .add('ssh', SshProvider)
+    .add('fs', FsProvider, 'File operations')
+    .add('k8s', KubernetesProvider, 'Kubernetes orchestration');
+```
+
+### Signature
+
+```typescript
+add<N extends string, API, Req extends Grant>(
+    name: N,
+    provider: IProvider<API, Req>,
+    description?: string
+): ProviderRegistry<...>
+```
+
+### Immutability
+
+Each `add()` returns a **new registry**:
+
+```typescript
+const r1 = createRegistry('core');
+const r2 = r1.add('ssh', SshProvider);
+const r3 = r2.add('fs', FsProvider);
+
+console.log(r1.size);  // 0
+console.log(r2.size);  // 1
+console.log(r3.size);  // 2
+```
+
+---
+
+## Retrieving Providers
+
+### get
+
+Get a provider by name:
+
+```typescript
+const ssh = registry.get('ssh');
+// ssh is fully typed as IProvider<SshAPI, SshRequiredGrants>
+```
+
+### has
+
+Check if provider exists:
+
+```typescript
+if (registry.has('ssh')) {
+    const ssh = registry.get('ssh');
+}
+```
+
+---
+
+## Listing & Discovery
+
+### list
+
+Get all provider names:
+
+```typescript
+const names = registry.list();
+console.log(names);  // ['ssh', 'fs', 'k8s']
+```
+
+### listMeta
+
+Get metadata for all providers:
+
+```typescript
+const metadata = registry.listMeta();
+for (const meta of metadata) {
+    console.log(`${meta.name}: ${meta.description ?? 'No description'}`);
+}
+// ssh: SSH connections
+// fs: File operations
+// k8s: Kubernetes orchestration
+```
+
+### size
+
+Get provider count:
+
+```typescript
+console.log(`Registry has ${registry.size} providers`);
+```
+
+---
+
+## Merging Registries
+
+### merge
+
+Combine two registries:
+
+```typescript
+const coreRegistry = createRegistry('core')
+    .add('ssh', SshProvider)
+    .add('fs', FsProvider);
+
+const infraRegistry = createRegistry('infra')
+    .add('k8s', KubernetesProvider)
+    .add('terraform', TerraformProvider);
+
+const combined = coreRegistry.merge(infraRegistry);
+console.log(combined.list());
+// ['ssh', 'fs', 'k8s', 'terraform']
+```
+
+**Note**: The resulting registry retains the name of the first registry.
+
+---
+
+## Type Safety
+
+### Full TypeScript Support
+
+```typescript
+const registry = createRegistry('typed')
+    .add('ssh', SshProvider)
+    .add('fs', FsProvider);
+
+// ✅ Type-safe: autocomplete shows 'ssh' | 'fs'
+const ssh = registry.get('ssh');
+
+// ❌ TypeScript error: 'unknown' not in registry
+const unknown = registry.get('unknown');
+```
+
+### ProviderMeta Interface
+
+```typescript
+interface ProviderMeta<API = unknown, Req extends Grant = Grant> {
+    readonly name: string;
+    readonly description?: string;
+    readonly provider: IProvider<API, Req>;
+}
+```
+
+---
+
+## Patterns
+
+### Pattern 1: Module-Based Registries
+
+```typescript
+// core/registry.ts
+export const coreRegistry = createRegistry('core')
+    .add('ssh', SshProvider, 'SSH connections')
+    .add('fs', FsProvider, 'File operations');
+
+// enterprise/registry.ts
+export const enterpriseRegistry = createRegistry('enterprise')
+    .add('vault', VaultProvider, 'HashiCorp Vault')
+    .add('ldap', LdapProvider, 'LDAP authentication');
+
+// main.ts
+import { coreRegistry } from './core/registry';
+import { enterpriseRegistry } from './enterprise/registry';
+
+const fullRegistry = coreRegistry.merge(enterpriseRegistry);
+```
+
+### Pattern 2: Environment-Specific Registries
+
+```typescript
+const baseRegistry = createRegistry('base')
+    .add('fs', FsProvider)
+    .add('shell', ShellProvider);
+
+const devRegistry = baseRegistry
+    .add('mock-api', MockApiProvider);
+
+const prodRegistry = baseRegistry
+    .add('real-api', RealApiProvider);
+
+const registry = process.env.NODE_ENV === 'production'
+    ? prodRegistry
+    : devRegistry;
+```
+
+### Pattern 3: Dynamic Discovery
+
+```typescript
+function discoverProviders(registry: ProviderRegistry): void {
+    console.log(`Registry: ${registry.name}`);
+    console.log(`Providers: ${registry.size}`);
+    console.log('');
+    
+    for (const meta of registry.listMeta()) {
+        console.log(`  ${meta.name}`);
+        if (meta.description) {
+            console.log(`    ${meta.description}`);
+        }
+    }
+}
+```
+
+### Pattern 4: Provider Factory
+
+```typescript
+function withProviders<T extends Record<string, ProviderMeta>>(
+    ctx: Context,
+    registry: ProviderRegistry<T>,
+    callback: (providers: {
+        [K in keyof T]: T[K] extends ProviderMeta<infer API> ? API : never
+    }) => Promise<void>
+): Promise<void> {
+    const providers: any = {};
+    for (const name of registry.list()) {
+        const provider = registry.get(name as any);
+        providers[name] = provider.attach(ctx);
+    }
+    return callback(providers);
+}
+```
+
+### Pattern 5: Conditional Registration
+
+```typescript
+let registry = createRegistry('conditional')
+    .add('fs', FsProvider)
+    .add('shell', ShellProvider);
+
+if (process.env.ENABLE_SSH === 'true') {
+    registry = registry.add('ssh', SshProvider);
+}
+
+if (process.env.ENABLE_K8S === 'true') {
+    registry = registry.add('k8s', KubernetesProvider);
+}
+```
+
+---
+
+## API Reference
+
+### Exports
+
+| Export | Type | Description |
+|--------|------|-------------|
+| `ProviderRegistry` | Class | Main registry class |
+| `createRegistry` | Function | Factory to create registry |
+| `ProviderMeta` | Type | Provider metadata interface |
+
+### ProviderRegistry Methods
+
+| Method | Parameters | Returns | Description |
+|--------|------------|---------|-------------|
+| `add` | `name, provider, description?` | New registry | Add provider |
+| `get` | `name` | Provider | Get provider |
+| `has` | `name` | boolean | Check if exists |
+| `list` | - | string[] | List names |
+| `listMeta` | - | ProviderMeta[] | List metadata |
+| `merge` | `other` | New registry | Merge registries |
+
+### ProviderRegistry Properties
+
+| Property | Type | Description |
+|----------|------|-------------|
+| `name` | string | Registry name |
+| `size` | number | Provider count |
+
+---
+
+## License
+
+MIT
diff --git a/packages/providers/provider-satchel/README.md b/packages/providers/provider-satchel/README.md
new file mode 100644
index 0000000..b1a0d9c
--- /dev/null
+++ b/packages/providers/provider-satchel/README.md
@@ -0,0 +1,539 @@
+# @mset/provider-satchel
+
+> **Encrypted secret containers for secure secret management**
+
+The Satchel provider delivers **encrypted secret containers** using AES-256-GCM encryption with scrypt key derivation. Satchels can be safely committed to repositories - secrets are encrypted at rest.
+
+## Table of Contents
+
+- [Why This Provider?](#why-this-provider)
+- [Quick Start](#quick-start)
+- [The SatchelProvider](#the-satchelprovider)
+- [SatchelAPI Interface](#satchelapi-interface)
+- [Creating Satchels](#creating-satchels)
+- [Loading Satchels](#loading-satchels)
+- [Using Secrets](#using-secrets)
+- [Encryption Details](#encryption-details)
+- [Mock Implementation](#mock-implementation)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Why This Provider?
+
+Secrets management is critical, but storing secrets securely is challenging:
+
+| Challenge | Satchel Solution |
+|-----------|------------------|
+| **Git-safe secrets** | Encrypted at rest |
+| **Single passphrase** | scrypt key derivation |
+| **Multiple secrets** | Container holds many |
+| **Strong encryption** | AES-256-GCM |
+| **Portable** | Binary file format |
+
+```typescript
+const satchelApi = SatchelProvider.attach(ctx);
+
+// Create encrypted container
+const satchel = satchelApi.create({
+    passphrase: 'secure-passphrase',
+    secrets: {
+        SSH_KEY: '...',
+        API_TOKEN: '...',
+    },
+});
+
+// Save to repository
+await satchel.save('./secrets.enc');
+```
+
+---
+
+## Quick Start
+
+### Create and Save
+
+```typescript
+import { createContext, capGrant } from '@mset/client';
+import { SatchelProvider } from '@mset/provider-satchel';
+
+const ctx = createContext()
+    .assertGrant(capGrant('execute'));
+
+const satchelApi = SatchelProvider.attach(ctx);
+
+// Create a new satchel
+const satchel = satchelApi.create({
+    passphrase: 'my-secure-passphrase',
+    secrets: {
+        SSH_KEY: 'ssh-rsa AAAA...',
+        API_TOKEN: 'tok_abc123',
+        DB_PASSWORD: 'supersecret',
+    },
+});
+
+// Save encrypted to file
+await satchel.save('./agent-satchel.enc');
+```
+
+### Load and Use
+
+```typescript
+// Load and decrypt
+const satchel = await satchelApi.load({
+    path: './agent-satchel.enc',
+    passphrase: 'my-secure-passphrase',
+});
+
+// Access secrets
+const sshKey = satchel.get('SSH_KEY');
+const token = satchel.get('API_TOKEN');
+```
+
+---
+
+## The SatchelProvider
+
+The provider is built using the `defineProvider` pattern:
+
+```typescript
+export const SatchelProvider = defineProvider('satchel')
+    .requires(capGrant('execute'))
+    .withMock((): SatchelAPI => createMockAPI())
+    .withReal((): SatchelAPI => createRealAPI())
+    .build();
+```
+
+### Required Grants
+
+| Grant | Purpose |
+|-------|---------|
+| `capGrant('execute')` | Permission for file operations |
+
+---
+
+## SatchelAPI Interface
+
+The provider exposes three core methods:
+
+```typescript
+interface SatchelAPI {
+    /** Create a new satchel with secrets */
+    create(options: SatchelCreateOptions): ISatchel;
+    
```

</details>

---

### Commit: `23cc90c`

**Message**: fix(executor): convert dynamic imports to static for fail-fast handler registration

```
Author: Shadow Runner
Date: Tue Dec 30 17:45:28 2025 -0700

fix(executor): convert dynamic imports to static for fail-fast handler registration

Move handler registry and handlers imports from dynamic (inside execute loop)
to static (module top-level). This ensures:

1. Handlers are registered when the module loads, not during execution
2. Missing handler errors occur at import time, not at runtime
3. Better startup verification - if handlers fail to load, app fails early

Before: Code compiles, but throws 'No handler registered' during execution
After: Code fails at module load if handlers aren't available

Build: 42 packages | Tests: 82 passing


 packages/core/executor/src/real/executor.ts | 10 ++++++----
 1 file changed, 6 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/core/executor/src/real/executor.ts b/packages/core/executor/src/real/executor.ts
index 771499c..eb12d1f 100644
--- a/packages/core/executor/src/real/executor.ts
+++ b/packages/core/executor/src/real/executor.ts
@@ -11,6 +11,11 @@ import type { IExecutor, ExecutorResult, ExecutorOptions } from '../types.js';
 import { DEFAULT_SAFE_ENV_VARS } from '../types.js';
 import { sshKeyManager, type ChainStep, type ISshKeyManager } from '../ssh/index.js';
 
+// Static import for fail-fast handler registration
+// This ensures handlers are registered when RealExecutor is used, not during execution
+import { handlerRegistry } from '../handler-registry.js';
+import '../handlers/index.js'; // Side-effect import: registers all built-in handlers
+
 /**
  * RealExecutor actually runs commands with real side effects.
  */
@@ -35,10 +40,7 @@ export class RealExecutor implements IExecutor {
             if (options?.topologyPath && options.topologyPath.hops.length > 0) {
                 const chain: ChainStep[] = [];
                 for (const hop of options.topologyPath.hops) {
-                    // Dynamically import handler registry and handlers
-                    const { handlerRegistry } = await import('../handler-registry.js');
-                    await import('../handlers/index.js');
-
+                    // Handlers are already registered via static import above
                     const handler = handlerRegistry.get(hop.method);
                     if (!handler) {
                         throw new Error(
```

</details>

---

### Commit: `b50ab0f`

**Message**: feat(unwrap): add registry-based handler system with smart defaults

```
Author: Shadow Runner
Date: Tue Dec 30 17:35:52 2025 -0700

feat(unwrap): add registry-based handler system with smart defaults

- Add UnwrapHandler interface for extensible code generation
- Create handler registry with registerUnwrapHandler() API
- Implement smart default handler using formatArg() for auto-generation
- Register built-in handlers for vault, ssh, lxc, docker, exec
- Export UnwrapContext, UnwrapHandler, listUnwrapHandlers, clearUnwrapHandlers

This addresses the Open/Closed Principle violation: new providers can
register custom unwrap handlers without modifying client-fluent.

The smart default auto-generates from trace metadata:
  .methodName(arg1, arg2, ...)

Providers can opt-in for prettier/idiomatic output.

Build: 42 packages


 packages/client/client-fluent/src/index.ts  |   9 +-
 packages/client/client-fluent/src/unwrap.ts | 330 +++++++++++++++++++++-------
 2 files changed, 261 insertions(+), 78 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
index 19e8e00..97cd0c1 100644
--- a/packages/client/client-fluent/src/index.ts
+++ b/packages/client/client-fluent/src/index.ts
@@ -17,8 +17,13 @@
  * console.log(unwrap(result));
  */
 
-export { unwrap } from './unwrap.js';
-export type { UnwrapOptions } from './unwrap.js';
+export {
+    unwrap,
+    registerUnwrapHandler,
+    clearUnwrapHandlers,
+    listUnwrapHandlers
+} from './unwrap.js';
+export type { UnwrapOptions, UnwrapHandler, UnwrapContext } from './unwrap.js';
 
 // Chain builder - scripting-like DX
 export { mset } from './chain-builder.js';
diff --git a/packages/client/client-fluent/src/unwrap.ts b/packages/client/client-fluent/src/unwrap.ts
index f81506c..b9342ff 100644
--- a/packages/client/client-fluent/src/unwrap.ts
+++ b/packages/client/client-fluent/src/unwrap.ts
@@ -1,22 +1,236 @@
 /**
- * @mset/client-fluent - Unwrap Code Generator
+ * @mset/client-fluent - Unwrap: Generate explicit code from trace
  * 
- * Converts fluent API traces into explicit composition code.
- * This is the "Pit of Success" feature - users learn the underlying API
- * by seeing what their fluent code translates to.
+ * This module provides the unwrap() function which converts trace records
+ * into explicit TypeScript code, enabling a "teach by showing" experience.
+ * 
+ * Features:
+ * - Registry-based handler system for extensibility
+ * - Smart default handler that auto-generates from trace metadata
+ * - Provider opt-in override for prettier/idiomatic output
  */
 
 import type { MsetTraceRecord, ChainContext, ChainExecResult } from './chain-builder.js';
 
+// =============================================================================
+// Handler Interface and Registry
+// =============================================================================
+
+/**
+ * Handler for generating code from a trace record.
+ * 
+ * Providers can register custom handlers for prettier output.
+ * The default handler uses trace metadata directly.
+ */
+export interface UnwrapHandler {
+    /**
+     * Check if this handler can process the record.
+     * Return true to handle, false to pass to next handler.
+     */
+    canHandle(record: MsetTraceRecord): boolean;
+
+    /**
+     * Generate code for the record.
+     * Return the chain method call (e.g., ".ssh('host')").
+     * Return null to skip this record (e.g., for internal operations).
+     */
+    generate(record: MsetTraceRecord, context: UnwrapContext): string | null;
+}
+
 /**
- * Options for the unwrap() function.
+ * Context passed to handlers for additional information.
+ */
+export interface UnwrapContext {
+    /** All trace records for reference */
+    allRecords: readonly MsetTraceRecord[];
+    /** Current index in the trace */
+    currentIndex: number;
+    /** Lines accumulated so far (for adding comments, etc.) */
+    lines: string[];
+    /** Whether comments are enabled */
+    comments: boolean;
+}
+
+// Registry of custom handlers (keyed by provider name)
+const handlerRegistry = new Map<string, UnwrapHandler>();
+
+/**
+ * Register a custom unwrap handler for a provider.
+ * 
+ * @param providerName - The provider name to handle (matches record.providerName)
+ * @param handler - The handler implementation
+ * 
+ * @example
+ * registerUnwrapHandler('kubernetes', {
+ *     canHandle: (r) => r.providerName === 'kubernetes',
+ *     generate: (r) => `.k8s('${r.args[0]}')`,
+ * });
  */
+export function registerUnwrapHandler(providerName: string, handler: UnwrapHandler): void {
+    handlerRegistry.set(providerName, handler);
+}
+
+/**
+ * Clear all registered handlers (for testing).
+ */
+export function clearUnwrapHandlers(): void {
+    handlerRegistry.clear();
+}
+
+/**
+ * Get all registered handler names (for introspection).
+ */
+export function listUnwrapHandlers(): string[] {
+    return Array.from(handlerRegistry.keys());
+}
+
+// =============================================================================
+// Built-in Handlers (provide better output than default)
+// =============================================================================
+
+const vaultHandler: UnwrapHandler = {
+    canHandle: (r) => r.providerName === 'vault',
+    generate: (r, ctx) => {
+        if (r.method === 'load') {
+            const vaultPath = r.args[0] as string | undefined;
+            if (vaultPath && vaultPath !== 'secrets.enc.json') {
+                return `.vault('${escapeString(vaultPath)}')`;
+            }
+            return `.vault()`;
+        }
+        if (r.method === 'getSecret') {
+            const key = r.args[0] as string;
+            if (ctx.comments) {
+                ctx.lines.push('');
+                ctx.lines.push(`// Get secret: ${key}`);
+            }
+            // getSecret is async, so we output separately
+            ctx.lines.push(`const ${key.toLowerCase().replace(/_/g, '')} = await chain.getSecret('${key}');`);
+            return null; // Don't add to chain
+        }
+        return null;
+    },
+};
+
+const sshHandler: UnwrapHandler = {
+    canHandle: (r) => r.providerName === 'ssh',
+    generate: (r) => {
+        if (r.method === 'connect') {
+            const host = r.args[0] as string;
+            const sshOptions = r.args[1] as { keySecret?: string; user?: string } | undefined;
+            if (sshOptions?.keySecret || sshOptions?.user) {
+                const optParts: string[] = [];
+                if (sshOptions.keySecret) {
+                    optParts.push(`keySecret: '${sshOptions.keySecret}'`);
+                }
+                if (sshOptions.user && sshOptions.user !== 'root') {
+                    optParts.push(`user: '${sshOptions.user}'`);
+                }
+                return `.ssh('${escapeString(host)}', { ${optParts.join(', ')} })`;
+            }
+            return `.ssh('${escapeString(host)}')`;
+        }
+        return null;
+    },
+};
+
+const lxcHandler: UnwrapHandler = {
+    canHandle: (r) => r.providerName === 'lxc',
+    generate: (r) => {
+        if (r.method === 'pct') {
+            const vmid = r.args[0] as number;
+            return `.pct(${vmid})`;
+        }
+        return null;
+    },
+};
+
+const dockerHandler: UnwrapHandler = {
+    canHandle: (r) => r.providerName === 'docker',
+    generate: (r) => {
+        if (r.method === 'enter') {
+            const container = r.args[0] as string;
+            const dockerOptions = r.args[1] as { runtime?: string } | undefined;
+            if (dockerOptions?.runtime && dockerOptions.runtime !== 'docker') {
+                return `.docker('${escapeString(container)}', { runtime: '${dockerOptions.runtime}' })`;
+            }
+            return `.docker('${escapeString(container)}')`;
+        }
+        return null;
+    },
+};
+
+const execHandler: UnwrapHandler = {
+    canHandle: (r) => r.providerName === 'exec',
+    generate: (r) => {
+        if (r.method === 'run') {
+            const command = r.args[0] as string;
+            return `.exec('${escapeString(command)}')`;
+        }
+        return null;
+    },
+};
+
+// =============================================================================
+// Default Handler (uses trace metadata directly)
+// =============================================================================
+
+/**
+ * Default handler: auto-generates code from trace metadata.
+ * Used when no custom handler is registered.
+ */
+const defaultHandler: UnwrapHandler = {
+    canHandle: () => true,
+    generate: (r) => {
+        // Format: .methodName(arg1, arg2, ...)
+        const formattedArgs = r.args.map(formatArg).join(', ');
+        return `.${r.method}(${formattedArgs})`;
+    },
+};
+
+/**
+ * Format an argument for code generation.
+ */
+function formatArg(arg: unknown): string {
+    if (arg === undefined) return 'undefined';
+    if (arg === null) return 'null';
+    if (typeof arg === 'string') return `'${escapeString(arg)}'`;
+    if (typeof arg === 'number' || typeof arg === 'boolean') return String(arg);
+    if (Array.isArray(arg)) return `[${arg.map(formatArg).join(', ')}]`;
+    if (typeof arg === 'object') {
+        const pairs = Object.entries(arg as Record<string, unknown>)
+            .map(([k, v]) => `${k}: ${formatArg(v)}`);
+        return `{ ${pairs.join(', ')} }`;
+    }
+    return String(arg);
+}
+
+// =============================================================================
+// Built-in Handlers Registration
+// =============================================================================
+
+// Register built-in handlers (can be overridden by providers)
+const builtinHandlers: Array<[string, UnwrapHandler]> = [
+    ['vault', vaultHandler],
+    ['ssh', sshHandler],
+    ['lxc', lxcHandler],
+    ['docker', dockerHandler],
+    ['exec', execHandler],
+];
+
+// Initialize with built-in handlers
+builtinHandlers.forEach(([name, handler]) => handlerRegistry.set(name, handler));
+
+// =============================================================================
+// Unwrap Options
+// =============================================================================
+
 export interface UnwrapOptions {
-    /** Include comments explaining each step */
+    /** Include code comments (default: true) */
     comments?: boolean;
-    /** Variable name for the initial context */
+    /** Variable name for the result (default: 'result') */
     contextName?: string;
-    /** Whether to include imports */
+    /** Include import statements (default: true) */
     includeImports?: boolean;
 }
 
@@ -27,11 +241,17 @@ type UnwrapInput =
     | { trace?: readonly MsetTraceRecord[] }  // ChainContext or ChainExecResult
     | readonly MsetTraceRecord[];              // Direct trace array
 
+// =============================================================================
+// Main unwrap() Function
+// =============================================================================
+
 /**
  * Generate explicit composition code from trace records.
  * 
- * This function takes a ChainContext, ChainExecResult, or raw trace array
- * and generates the equivalent explicit composition code.
+ * Uses a registry-based handler system:
+ * - Built-in handlers for vault, ssh, lxc, docker, exec
+ * - Default handler auto-generates from trace metadata
+ * - Providers can register custom handlers via registerUnwrapHandler()
  * 
  * @param input - Result with trace enabled, or a trace array
  * @param options - Configuration for code generation
@@ -48,7 +268,7 @@ type UnwrapInput =
  * // import { mset } from '@mset/client-fluent';
  * // 
  * // const result = await mset()
- * //     .vault('secrets.enc.json')
+ * //     .vault()
  * //     .ssh('gateway', { keySecret: 'SSH_KEY' })
  * //     .exec('uptime');
  */
@@ -92,73 +312,27 @@ export function unwrap(input: UnwrapInput, options: UnwrapOptions = {}): string
     const chainParts: string[] = [];
     chainParts.push(`mset()`);
 
-    for (const record of trace) {
-        const { providerName, method, args } = record;
-
-        switch (providerName) {
-            case 'vault':
-                if (method === 'load') {
-                    const vaultPath = args[0] as string | undefined;
-                    if (vaultPath && vaultPath !== 'secrets.enc.json') {
-                        chainParts.push(`    .vault('${escapeString(vaultPath)}')`);
-                    } else {
-                        chainParts.push(`    .vault()`);
-                    }
-                } else if (method === 'getSecret') {
-                    const key = args[0] as string;
-                    if (comments) {
-                        lines.push('');
-                        lines.push(`// Get secret: ${key}`);
-                    }
-                    // getSecret is async, so we need separate line
-                    lines.push(`const ${key.toLowerCase().replace(/_/g, '')} = await chain.getSecret('${key}');`);
-                }
-                break;
-
-            case 'ssh':
-                if (method === 'connect') {
-                    const host = args[0] as string;
-                    const sshOptions = args[1] as { keySecret?: string; user?: string } | undefined;
-                    if (sshOptions?.keySecret || sshOptions?.user) {
-                        const optParts: string[] = [];
-                        if (sshOptions.keySecret) {
-                            optParts.push(`keySecret: '${sshOptions.keySecret}'`);
-                        }
-                        if (sshOptions.user && sshOptions.user !== 'root') {
-                            optParts.push(`user: '${sshOptions.user}'`);
-                        }
-                        chainParts.push(`    .ssh('${escapeString(host)}', { ${optParts.join(', ')} })`);
-                    } else {
-                        chainParts.push(`    .ssh('${escapeString(host)}')`);
-                    }
-                }
-                break;
+    // Create context for handlers
+    const ctx: UnwrapContext = {
+        allRecords: trace,
+        currentIndex: 0,
+        lines,
+        comments,
+    };
 
-            case 'lxc':
-                if (method === 'pct') {
-                    const vmid = args[0] as number;
-                    chainParts.push(`    .pct(${vmid})`);
-                }
-                break;
-
-            case 'docker':
-                if (method === 'enter') {
-                    const container = args[0] as string;
-                    const dockerOptions = args[1] as { runtime?: string } | undefined;
-                    if (dockerOptions?.runtime && dockerOptions.runtime !== 'docker') {
-                        chainParts.push(`    .docker('${escapeString(container)}', { runtime: '${dockerOptions.runtime}' })`);
-                    } else {
-                        chainParts.push(`    .docker('${escapeString(container)}')`);
-                    }
-                }
-                break;
+    // Process each record through the registry
+    for (let i = 0; i < trace.length; i++) {
+        const record = trace[i];
+        ctx.currentIndex = i;
 
-            case 'exec':
-                if (method === 'run') {
-                    const command = args[0] as string;
-                    chainParts.push(`    .exec('${escapeString(command)}')`);
-                }
-                break;
+        // Look up handler: custom > builtin > default
+        const handler = handlerRegistry.get(record.providerName) ?? defaultHandler;
+
+        if (handler.canHandle(record)) {
+            const result = handler.generate(record, ctx);
+            if (result !== null) {
+                chainParts.push(`    ${result}`);
+            }
         }
     }
 
@@ -169,6 +343,10 @@ export function unwrap(input: UnwrapInput, options: UnwrapOptions = {}): string
     return lines.join('\n');
 }
 
+// =============================================================================
+// Helpers
+// =============================================================================
+
 /**
  * Escape a string for use in code.
  */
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

### Commit: `3ba93e7`

**Message**: feat(registry): implement dynamic provider registry

```
Author: vanderstack
Date: Sat Dec 27 16:48:16 2025 -0700

feat(registry): implement dynamic provider registry


 packages/provider-registry/package.json           |  38 ++++++
 packages/provider-registry/src/index.ts           |   6 +
 packages/provider-registry/src/registry.ts        | 146 ++++++++++++++++++++++
 packages/provider-registry/tests/registry.test.ts | 127 +++++++++++++++++++
 packages/provider-registry/tsconfig.json          |  28 +++++
 5 files changed, 345 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/provider-registry/package.json b/packages/provider-registry/package.json
new file mode 100644
index 0000000..af8693c
--- /dev/null
+++ b/packages/provider-registry/package.json
@@ -0,0 +1,38 @@
+{
+    "name": "@mset/provider-registry",
+    "version": "0.1.0",
+    "description": "Opt-in provider registry for IDE discoverability and tree-shaking",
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
+        "registry",
+        "providers",
+        "discovery",
+        "tree-shaking"
+    ],
+    "license": "MIT",
+    "dependencies": {
+        "@mset/context": "workspace:*",
+        "@mset/grants": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/provider-registry/src/index.ts b/packages/provider-registry/src/index.ts
new file mode 100644
index 0000000..0e7f6f9
--- /dev/null
+++ b/packages/provider-registry/src/index.ts
@@ -0,0 +1,6 @@
+/**
+ * @mset/provider-registry - Public API
+ */
+
+export { ProviderRegistry, createRegistry } from './registry.js';
+export type { ProviderMeta } from './registry.js';
diff --git a/packages/provider-registry/src/registry.ts b/packages/provider-registry/src/registry.ts
new file mode 100644
index 0000000..fd3784f
--- /dev/null
+++ b/packages/provider-registry/src/registry.ts
@@ -0,0 +1,146 @@
+/**
+ * @mset/provider-registry - Provider Registry Implementation
+ * 
+ * An opt-in registry for provider discovery, IDE autocomplete,
+ * and improved tree-shaking in fluent APIs.
+ */
+
+import type { Grant } from '@mset/grants';
+import type { IProvider } from '@mset/context';
+
+/**
+ * Metadata about a registered provider
+ */
+export interface ProviderMeta<API = unknown, Req extends Grant = Grant> {
+    /** Unique name for the provider (e.g., 'ssh', 'shell', 'docker') */
+    readonly name: string;
+
+    /** Description for IDE hints and documentation */
+    readonly description?: string;
+
+    /** The provider instance or factory */
+    readonly provider: IProvider<API, Req>;
+}
+
+/**
+ * A registry of providers for discovery and type-safe access.
+ * 
+ * @example
+ * const registry = createRegistry('core')
+ *     .add('ssh', SshProvider, 'SSH connections')
+ *     .add('shell', ShellProvider, 'Shell commands');
+ * 
+ * // Type-safe access
+ * const sshProvider = registry.get('ssh');
+ */
+export class ProviderRegistry<
+    TProviders extends Record<string, ProviderMeta> = Record<string, never>
+> {
+    private readonly _name: string;
+    private readonly _providers: Map<string, ProviderMeta>;
+
+    constructor(name: string, providers?: Map<string, ProviderMeta>) {
+        this._name = name;
+        this._providers = providers ?? new Map();
+    }
+
+    /**
+     * Get the registry name
+     */
+    get name(): string {
+        return this._name;
+    }
+
+    /**
+     * Add a provider to the registry.
+     * Returns a new registry with the provider added (immutable).
+     * 
+     * @param name - Unique identifier for the provider
+     * @param provider - The provider instance
+     * @param description - Optional description for documentation
+     */
+    add<N extends string, API, Req extends Grant>(
+        name: N,
+        provider: IProvider<API, Req>,
+        description?: string
+    ): ProviderRegistry<TProviders & Record<N, ProviderMeta<API, Req>>> {
+        const newProviders = new Map(this._providers);
+        newProviders.set(name, { name, provider, description });
+        return new ProviderRegistry(this._name, newProviders) as ProviderRegistry<
+            TProviders & Record<N, ProviderMeta<API, Req>>
+        >;
+    }
+
+    /**
+     * Get a provider by name.
+     * Returns undefined if not found.
+     */
+    get<N extends keyof TProviders & string>(
+        name: N
+    ): TProviders[N] extends ProviderMeta<infer API, infer Req>
+        ? IProvider<API, Req>
+        : never {
+        const meta = this._providers.get(name);
+        return meta?.provider as TProviders[N] extends ProviderMeta<infer API, infer Req>
+            ? IProvider<API, Req>
+            : never;
+    }
+
+    /**
+     * Check if a provider is registered
+     */
+    has(name: string): boolean {
+        return this._providers.has(name);
+    }
+
+    /**
+     * Get all provider names in this registry
+     */
+    list(): string[] {
+        return Array.from(this._providers.keys());
+    }
+
+    /**
+     * Get metadata for all providers
+     */
+    listMeta(): ProviderMeta[] {
+        return Array.from(this._providers.values());
+    }
+
+    /**
+     * Get the number of providers in this registry
+     */
+    get size(): number {
+        return this._providers.size;
+    }
+
+    /**
+     * Merge another registry into this one.
+     * Returns a new registry with all providers from both.
+     */
+    merge<TOther extends Record<string, ProviderMeta>>(
+        other: ProviderRegistry<TOther>
+    ): ProviderRegistry<TProviders & TOther> {
+        const newProviders = new Map(this._providers);
+        for (const meta of other.listMeta()) {
+            newProviders.set(meta.name, meta);
+        }
+        return new ProviderRegistry(this._name, newProviders) as ProviderRegistry<
+            TProviders & TOther
+        >;
+    }
+}
+
+/**
+ * Create a new provider registry.
+ * 
+ * @param name - Name for this registry (e.g., 'core', 'enterprise', 'custom')
+ * 
+ * @example
+ * const registry = createRegistry('core')
+ *     .add('ssh', SshProvider)
+ *     .add('shell', ShellProvider);
+ */
+export function createRegistry(name: string): ProviderRegistry<Record<string, never>> {
+    return new ProviderRegistry(name);
+}
diff --git a/packages/provider-registry/tests/registry.test.ts b/packages/provider-registry/tests/registry.test.ts
new file mode 100644
index 0000000..68819bd
--- /dev/null
+++ b/packages/provider-registry/tests/registry.test.ts
@@ -0,0 +1,127 @@
+import { describe, it, expect } from 'vitest';
+import { createRegistry, ProviderRegistry } from '../src/index.js';
+import type { IProvider } from '@mset/context';
+import type { Grant } from '@mset/grants';
+
+// Mock provider for testing
+interface MockAPI {
+    mockName: string;
+}
+
+const mockProvider = (name: string): IProvider<MockAPI, Grant> => ({
+    _requiresMarker: {} as Grant,
+    attach: () => ({ mockName: name }) as never,
+});
+
+describe('ProviderRegistry', () => {
+    describe('createRegistry', () => {
+        it('should create an empty registry with a name', () => {
+            const registry = createRegistry('test');
+            expect(registry.name).toBe('test');
+            expect(registry.size).toBe(0);
+        });
+    });
+
+    describe('add', () => {
+        it('should add a provider to the registry', () => {
+            const registry = createRegistry('core')
+                .add('ssh', mockProvider('ssh'), 'SSH connections');
+
+            expect(registry.has('ssh')).toBe(true);
+            expect(registry.size).toBe(1);
+        });
+
+        it('should be immutable (return new registry)', () => {
+            const registry1 = createRegistry('core');
+            const registry2 = registry1.add('ssh', mockProvider('ssh'));
+
+            expect(registry1.size).toBe(0);
+            expect(registry2.size).toBe(1);
+        });
+
+        it('should chain multiple adds', () => {
+            const registry = createRegistry('core')
+                .add('ssh', mockProvider('ssh'))
+                .add('shell', mockProvider('shell'))
+                .add('docker', mockProvider('docker'));
+
+            expect(registry.size).toBe(3);
+            expect(registry.list()).toEqual(['ssh', 'shell', 'docker']);
+        });
+    });
+
+    describe('get', () => {
+        it('should return the provider by name', () => {
+            const sshProvider = mockProvider('ssh');
+            const registry = createRegistry('core').add('ssh', sshProvider);
+
+            const retrieved = registry.get('ssh');
+            expect(retrieved).toBe(sshProvider);
+        });
+
+        it('should return undefined for non-existent provider', () => {
+            const registry = createRegistry('core');
+            // get with unknown key will return undefined at runtime
+            const result = (registry as unknown as { get(k: string): unknown }).get('nonexistent');
+            expect(result).toBeUndefined();
+        });
+    });
+
+    describe('list', () => {
+        it('should return all provider names', () => {
+            const registry = createRegistry('core')
+                .add('ssh', mockProvider('ssh'))
+                .add('shell', mockProvider('shell'));
+
+            expect(registry.list()).toEqual(['ssh', 'shell']);
+        });
+    });
+
+    describe('listMeta', () => {
+        it('should return metadata for all providers', () => {
+            const registry = createRegistry('core')
+                .add('ssh', mockProvider('ssh'), 'SSH connections')
+                .add('shell', mockProvider('shell'), 'Shell commands');
+
+            const metas = registry.listMeta();
+            expect(metas).toHaveLength(2);
+            expect(metas[0].name).toBe('ssh');
+            expect(metas[0].description).toBe('SSH connections');
+            expect(metas[1].name).toBe('shell');
+            expect(metas[1].description).toBe('Shell commands');
+        });
+    });
+
+    describe('merge', () => {
+        it('should merge two registries', () => {
+            const coreRegistry = createRegistry('core')
+                .add('ssh', mockProvider('ssh'))
+                .add('shell', mockProvider('shell'));
+
+            const enterpriseRegistry = createRegistry('enterprise')
+                .add('vault', mockProvider('vault'));
+
+            const merged = coreRegistry.merge(enterpriseRegistry);
+
+            expect(merged.size).toBe(3);
+            expect(merged.has('ssh')).toBe(true);
+            expect(merged.has('shell')).toBe(true);
+            expect(merged.has('vault')).toBe(true);
+        });
+
+        it('should override providers with same name', () => {
+            const registry1 = createRegistry('r1')
+                .add('ssh', mockProvider('ssh-v1'));
+
+            const registry2 = createRegistry('r2')
+                .add('ssh', mockProvider('ssh-v2'));
+
+            const merged = registry1.merge(registry2);
+            const provider = merged.get('ssh');
+
+            // The second registry's provider should win
+            const api = (provider as IProvider<MockAPI, Grant>).attach({} as never);
+            expect(api.mockName).toBe('ssh-v2');
+        });
+    });
+});
diff --git a/packages/provider-registry/tsconfig.json b/packages/provider-registry/tsconfig.json
new file mode 100644
index 0000000..1dcf894
--- /dev/null
+++ b/packages/provider-registry/tsconfig.json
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
```

</details>

---

### Commit: `6500333`

**Message**: feat(client-fluent): add registry integration for provider lookup

```
Author: vanderstack
Date: Sat Dec 27 15:53:03 2025 -0700

feat(client-fluent): add registry integration for provider lookup

- Update FluentContext to support optional ProviderRegistry
- Implement lookup logic in ssh(), exec(), shell() methods
- Add unit tests for registry-based provider injection
- Maintains backward compatibility with default providers


 packages/client-fluent/src/fluent-context.ts | 15 ++++++++++++---
 packages/client-fluent/tests/fluent.test.ts  | 18 ++++++++++++++++++
 2 files changed, 30 insertions(+), 3 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-fluent/src/fluent-context.ts b/packages/client-fluent/src/fluent-context.ts
index b70dc4e..6d8e39d 100644
--- a/packages/client-fluent/src/fluent-context.ts
+++ b/packages/client-fluent/src/fluent-context.ts
@@ -12,6 +12,7 @@ import { SshProvider } from '@mset/provider-ssh';
 import type { SshConnection } from '@mset/provider-ssh';
 import { ShellProvider } from '@mset/provider-shell';
 import type { ShellAPI } from '@mset/provider-shell';
+import type { ProviderRegistry } from '@mset/provider-registry';
 
 /**
  * Trace record for unwrap() code generation.
@@ -31,6 +32,9 @@ export interface FluentTraceRecord {
 export interface FluentContextOptions {
     /** Enable trace recording for unwrap() */
     trace?: boolean;
+    /** Optional registry for provider lookup */
+    // eslint-disable-next-line @typescript-eslint/no-explicit-any
+    registry?: ProviderRegistry<any>;
 }
 
 /**
@@ -93,8 +97,9 @@ export class FluentContext {
      */
     async ssh(host: string): Promise<FluentSshConnection> {
         this._recordTrace('ssh', 'connect', [host]);
+        const provider = this._options.registry?.get('ssh') ?? SshProvider;
         // eslint-disable-next-line @typescript-eslint/no-explicit-any
-        const sshApi = this._ctx.use(SshProvider) as any;
+        const sshApi = this._ctx.use(provider) as any;
         const conn = await sshApi.connect(host);
         return new FluentSshConnection(conn, this._options, this._trace);
     }
@@ -104,7 +109,9 @@ export class FluentContext {
      */
     async exec(command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
         this._recordTrace('shell', 'exec', [command]);
-        const shell = this._ctx.use(ShellProvider) as ShellAPI;
+        const provider = this._options.registry?.get('shell') ?? ShellProvider;
+        // eslint-disable-next-line @typescript-eslint/no-explicit-any
+        const shell = this._ctx.use(provider) as ShellAPI;
         const result = await shell.exec(command);
         return { stdout: result.stdout, stderr: result.stderr ?? '', exitCode: result.exitCode };
     }
@@ -114,7 +121,9 @@ export class FluentContext {
      */
     shell(): ShellAPI {
         this._recordTrace('shell', 'use', []);
-        return this._ctx.use(ShellProvider) as ShellAPI;
+        const provider = this._options.registry?.get('shell') ?? ShellProvider;
+        // eslint-disable-next-line @typescript-eslint/no-explicit-any
+        return this._ctx.use(provider) as ShellAPI;
     }
 
     private _recordTrace(providerName: string, method: string, args: unknown[]): void {
diff --git a/packages/client-fluent/tests/fluent.test.ts b/packages/client-fluent/tests/fluent.test.ts
index 83c93a1..b665c07 100644
--- a/packages/client-fluent/tests/fluent.test.ts
+++ b/packages/client-fluent/tests/fluent.test.ts
@@ -1,5 +1,7 @@
 import { describe, it, expect } from 'vitest';
 import { createFluentContext, unwrap } from '../src/index.js';
+import { createRegistry } from '@mset/provider-registry';
+import { SshProvider } from '@mset/provider-ssh';
 
 describe('createFluentContext', () => {
     it('should create a fluent context', () => {
@@ -13,6 +15,12 @@ describe('createFluentContext', () => {
         expect(ctx).toBeDefined();
         expect(ctx.trace).toEqual([]);
     });
+
+    it('should accept a registry', () => {
+        const registry = createRegistry('test');
+        const ctx = createFluentContext({ registry });
+        expect(ctx).toBeDefined();
+    });
 });
 
 describe('FluentContext', () => {
@@ -31,6 +39,16 @@ describe('FluentContext', () => {
 
         expect(ctx.trace).toEqual([]);
     });
+
+    it('should use provider from registry if available', async () => {
+        const registry = createRegistry('test').add('ssh', SshProvider);
+        const ctx = createFluentContext({ registry });
+        // Can't easily spy on internal use() call, but we verify it runs without error
+        // implies it found a valid provider (either from registry or fallback)
+        await ctx.authorize();
+        const conn = await ctx.ssh('mock-host');
+        expect(conn).toBeDefined();
+    });
 });
 
 describe('unwrap', () => {
```

</details>

---

### Commit: `cb86b2b`

**Message**: feat: add @mset/provider-registry and @mset/client-fluent packages

```
Author: vanderstack
Date: Sat Dec 27 15:35:36 2025 -0700

feat: add @mset/provider-registry and @mset/client-fluent packages

- @mset/provider-registry: Opt-in registry for IDE discoverability and tree-shaking
  - createRegistry() factory for building typed registries
  - Immutable add/merge operations
  - 10 passing unit tests

- @mset/client-fluent: DX-focused fluent API facade
  - FluentContext with chainable ssh(), exec(), shell() methods
  - FluentSshConnection for remote operations
  - unwrap() code generator to convert fluent chains to explicit code
  - Trace recording for unwrap support
  - 8 passing unit tests


 packages/client-fluent/package.json               |  43 +++++
 packages/client-fluent/src/fluent-context.ts      | 225 ++++++++++++++++++++++
 packages/client-fluent/src/index.ts               |  32 +++
 packages/client-fluent/src/unwrap.ts              | 212 ++++++++++++++++++++
 packages/client-fluent/tests/fluent.test.ts       |  72 +++++++
 packages/client-fluent/tsconfig.json              |  28 +++
 packages/provider-registry/package.json           |  38 ++++
 packages/provider-registry/src/index.ts           |   6 +
 packages/provider-registry/src/registry.ts        | 146 ++++++++++++++
 packages/provider-registry/tests/registry.test.ts | 127 ++++++++++++
 packages/provider-registry/tsconfig.json          |  28 +++
 11 files changed, 957 insertions(+)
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
index 0000000..b70dc4e
--- /dev/null
+++ b/packages/client-fluent/src/fluent-context.ts
@@ -0,0 +1,225 @@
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
+import type { SshConnection } from '@mset/provider-ssh';
+import { ShellProvider } from '@mset/provider-shell';
+import type { ShellAPI } from '@mset/provider-shell';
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
+        // eslint-disable-next-line @typescript-eslint/no-explicit-any
+        const sshApi = this._ctx.use(SshProvider) as any;
+        const conn = await sshApi.connect(host);
+        return new FluentSshConnection(conn, this._options, this._trace);
+    }
+
+    /**
+     * Execute a shell command on the current context.
+     */
+    async exec(command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+        this._recordTrace('shell', 'exec', [command]);
+        const shell = this._ctx.use(ShellProvider) as ShellAPI;
+        const result = await shell.exec(command);
+        return { stdout: result.stdout, stderr: result.stderr ?? '', exitCode: result.exitCode };
+    }
+
+    /**
+     * Get the shell provider API for more complex operations.
+     */
+    shell(): ShellAPI {
+        this._recordTrace('shell', 'use', []);
+        return this._ctx.use(ShellProvider) as ShellAPI;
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
+    // eslint-disable-next-line @typescript-eslint/no-explicit-any
+    private readonly _conn: any;
+    private readonly _trace: FluentTraceRecord[];
+    private readonly _options: FluentContextOptions;
+
+    // eslint-disable-next-line @typescript-eslint/no-explicit-any
+    constructor(conn: any, options: FluentContextOptions = {}, trace: FluentTraceRecord[] = []) {
+        this._conn = conn;
+        this._options = options;
+        this._trace = options.trace ? trace : [];
+    }
+
+    /**
+     * Get the underlying connection.
+     */
+    // eslint-disable-next-line @typescript-eslint/no-explicit-any
+    get connection(): any {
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
+                if (comments) {
+                    lines.push('');
+                    lines.push('// Execute shell command');
+                }
```

</details>

---

