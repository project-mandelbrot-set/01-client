# Archaeology Review: satchel-pattern

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `satchel-pattern` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/satchel-pattern-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: satchel-pattern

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
5. **Focus on your domain**: Only analyze patterns relevant to `satchel-pattern`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `satchel-pattern`

```
a5ebfe8 archaeology(A1.2): recover Secret Satchel Pattern & Living Graph Engine
49618fa docs(provider-satchel,provider-registry): add comprehensive guides
024486c feat: Add SatchelSecretProvider to bridge encrypted satchels to secret chain
c964fd4 feat(provider-satchel): Add @mset/provider-satchel for encrypted secrets
27c0ad6 feat: Phase 3 - Add unified providers for Tailscale and Satchel
```

---

## Commit Details

### Commit: `a5ebfe8`

**Message**: archaeology(A1.2): recover Secret Satchel Pattern & Living Graph Engine

```
Author: Shadow Runner
Date: Tue Jan 6 10:33:38 2026 -0700

archaeology(A1.2): recover Secret Satchel Pattern & Living Graph Engine

- Add Secret Satchel Pattern philosophy to secrets-management.md:
  - Declared early, resolved late
  - Scoped per-command for minimum exposure
  - Leave no trace
  - Provenance tracking
- Add Living Graph Engine philosophy to topology-routing.md
- Both include founding quotes with commit references
- Mark Group A1.2 complete in research checklist

Recovered from commits 545564f and 6917f4c


 docs/archaeology/research-groups-checklist.md |  9 +++++----
 docs/guides/secrets-management.md             | 13 +++++++++++++
 docs/guides/topology-routing.md               |  6 ++++++
 3 files changed, 24 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/research-groups-checklist.md b/docs/archaeology/research-groups-checklist.md
index c919baf..5604c83 100644
--- a/docs/archaeology/research-groups-checklist.md
+++ b/docs/archaeology/research-groups-checklist.md
@@ -60,8 +60,8 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
 ## Progress Tracking
 
 - **Started**: 2026-01-06
-- **Current Group**: A1.2
-- **Completed**: 1/127 groups (0.8%)
+- **Current Group**: A1.3
+- **Completed**: 2/127 groups (1.6%)
 
 ---
 
@@ -77,11 +77,12 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
   - **Notes**: View final states at `23a508f^` - these packages will be deleted
   - **Findings**: Recovered 2 lost Core Tenets: Chainability + Secret Encapsulation (phantom types). Integrated into `docs/philosophy/pit_of_success.md`.
 
-#### Group A1.2: Secrets & Topology Foundation
-- [ ] **Commits 4-5** (2 commits)
+#### Group A1.2: Secrets & Topology Foundation ✓
+- [x] **Commits 4-5** (2 commits)
   - `545564f` | feat: add secret management with Vault integration
   - `6917f4c` | feat: add topology graph for infrastructure discovery
   - **Notes**: Core concepts that persist through all paradigms
+  - **Findings**: Recovered Secret Satchel Pattern (4 principles) and Living Graph Engine philosophy. Integrated into `docs/guides/secrets-management.md` and `docs/guides/topology-routing.md`.
 
 #### Group A1.3: Testing & Providers Initial
 - [ ] **Commits 6-8** (3 commits)
diff --git a/docs/guides/secrets-management.md b/docs/guides/secrets-management.md
index 03cecab..fe28f89 100644
--- a/docs/guides/secrets-management.md
+++ b/docs/guides/secrets-management.md
@@ -2,6 +2,19 @@
 
 MSET 01 Client uses a **Just-In-Time (JIT)** secret resolution strategy. Secrets are not loaded into environment variables globally; they are resolved only when a specific operation needs them.
 
+## Philosophy
+
+> "Secrets flow where needed, leave no trace, and the system always knows where they came from."
+>
+> — *Founding principle, commit 545564f*
+
+The **Secret Satchel Pattern** embodies four principles:
+
+1. **Declared Early, Resolved Late** — Secrets are specified at chain construction but not fetched until execution time
+2. **Scoped Per-Command** — Minimum exposure; secrets only exist in memory for the duration they're needed
+3. **Leave No Trace** — No secrets in environment variables, no secrets in logs
+4. **Provenance Tracking** — The system records which vault/source provided each secret
+
 ## The 3 Layers of Resolution
 
 When code asks for a secret (e.g., `SSH_KEY`), the system checks sources in this order:
diff --git a/docs/guides/topology-routing.md b/docs/guides/topology-routing.md
index 72f0145..9622ef1 100644
--- a/docs/guides/topology-routing.md
+++ b/docs/guides/topology-routing.md
@@ -2,6 +2,12 @@
 
 MSET 01 Client treats your infrastructure as a **Graph**. Nodes are hosts/containers, and edges are connection methods (SSH, Docker, LXC).
 
+> "The graph knows how to reach any node—operators don't need to remember the path."
+>
+> — *Founding principle, commit 6917f4c*
+
+This is the **Living Graph Engine** philosophy: your infrastructure topology is a first-class citizen, not an afterthought.
+
 ## The Problem: Jump Hosts
 
 Connecting to a deep resource usually requires a chain of commands:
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

### Commit: `024486c`

**Message**: feat: Add SatchelSecretProvider to bridge encrypted satchels to secret chain

```
Author: MSET Agent
Date: Fri Dec 26 08:48:56 2025 -0700

feat: Add SatchelSecretProvider to bridge encrypted satchels to secret chain

Checkpoint: Core platform complete with encrypted secret integration

## @mset/secrets additions
- SatchelSecretProvider: bridges unlocked Satchel → SecretProviderChain
- ISatchelLike interface (avoids hard dependency on provider-satchel)
- 5 new tests (19 total)

## Complete Secret Resolution Flow
```typescript
import { Satchel } from '@mset/provider-satchel';
import { createSecretChain, SatchelSecretProvider, EnvSecretProvider } from '@mset/secrets';

// Load encrypted satchel
const satchel = await Satchel.unlock(encryptedData, 'passphrase');

// Create chain: satchel → env vars
const chain = createSecretChain([
    new SatchelSecretProvider(satchel),
    new EnvSecretProvider(),
]);

const secret = await chain.resolve('SSH_KEY');
```

Core platform is now feature-complete. Ready for providers.


 packages/secrets/src/index.ts             |  3 ++
 packages/secrets/src/providers/satchel.ts | 75 +++++++++++++++++++++++++++++++
 packages/secrets/tests/providers.test.ts  | 74 ++++++++++++++++++++++++++++++
 3 files changed, 152 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/secrets/src/index.ts b/packages/secrets/src/index.ts
index dbf34bd..1e338ac 100644
--- a/packages/secrets/src/index.ts
+++ b/packages/secrets/src/index.ts
@@ -19,3 +19,6 @@ export {
 // Providers
 export { EnvSecretProvider } from './providers/env.js';
 export { LiteralSecretProvider } from './providers/literal.js';
+export { SatchelSecretProvider } from './providers/satchel.js';
+export type { ISatchelLike } from './providers/satchel.js';
+
diff --git a/packages/secrets/src/providers/satchel.ts b/packages/secrets/src/providers/satchel.ts
new file mode 100644
index 0000000..21c2d0c
--- /dev/null
+++ b/packages/secrets/src/providers/satchel.ts
@@ -0,0 +1,75 @@
+/**
+ * SatchelSecretProvider - Bridge encrypted satchels to secret chain
+ * 
+ * Allows unlocked Satchel instances to be used in SecretProviderChain.
+ */
+
+import type { ISecretProvider, SecretResolution } from '../types.js';
+
+/**
+ * Interface for Satchel-like objects.
+ * This avoids a hard dependency on @mset/provider-satchel.
+ */
+export interface ISatchelLike {
+    get(key: string): string | undefined;
+    has(key: string): boolean;
+    keys(): string[];
+}
+
+/**
+ * A secret provider that wraps an unlocked Satchel.
+ * 
+ * @example
+ * import { Satchel, SatchelProvider } from '@mset/provider-satchel';
+ * import { createSecretChain, SatchelSecretProvider, EnvSecretProvider } from '@mset/secrets';
+ * 
+ * // Load and unlock satchel
+ * const satchel = await Satchel.unlock(encryptedData, 'passphrase');
+ * 
+ * // Create chain with satchel as highest priority
+ * const chain = createSecretChain([
+ *     new SatchelSecretProvider(satchel),
+ *     new EnvSecretProvider(),
+ * ]);
+ * 
+ * // Resolve secrets - tries satchel first, then env
+ * const secret = await chain.resolve('SSH_KEY');
+ */
+export class SatchelSecretProvider implements ISecretProvider {
+    readonly name = 'satchel';
+    private readonly satchel: ISatchelLike;
+
+    constructor(satchel: ISatchelLike) {
+        this.satchel = satchel;
+    }
+
+    async resolve(key: string): Promise<SecretResolution | null> {
+        const value = this.satchel.get(key);
+        if (value === undefined) {
+            return null;
+        }
+        return {
+            value,
+            source: 'satchel',
+        };
+    }
+
+    async exists(key: string): Promise<boolean> {
+        return this.satchel.has(key);
+    }
+
+    async resolveMany(keys: string[]): Promise<Map<string, SecretResolution | null>> {
+        const results = new Map<string, SecretResolution | null>();
+        for (const key of keys) {
+            results.set(key, await this.resolve(key));
+        }
+        return results;
+    }
+
+    /**
+     * Get all keys available in this satchel.
+     */
+    getKeys(): string[] {
+        return this.satchel.keys();
+    }
+}
diff --git a/packages/secrets/tests/providers.test.ts b/packages/secrets/tests/providers.test.ts
index c512b2f..2c43266 100644
--- a/packages/secrets/tests/providers.test.ts
+++ b/packages/secrets/tests/providers.test.ts
@@ -3,6 +3,7 @@ import {
     SecretProviderChain,
     EnvSecretProvider,
     LiteralSecretProvider,
+    SatchelSecretProvider,
     createSecretChain,
 } from '../src/index.js';
 
@@ -76,6 +77,78 @@ describe('LiteralSecretProvider', () => {
     });
 });
 
+describe('SatchelSecretProvider', () => {
+    // Mock satchel-like object
+    const mockSatchel = {
+        secrets: new Map([
+            ['SSH_KEY', 'encrypted-ssh-key'],
+            ['API_TOKEN', 'encrypted-api-token'],
+        ]),
+        get(key: string) {
+            return this.secrets.get(key);
+        },
+        has(key: string) {
+            return this.secrets.has(key);
+        },
+        keys() {
+            return Array.from(this.secrets.keys());
+        },
+    };
+
+    it('should resolve secrets from satchel', async () => {
+        const provider = new SatchelSecretProvider(mockSatchel);
+
+        const result = await provider.resolve('SSH_KEY');
+
+        expect(result).not.toBeNull();
+        expect(result?.value).toBe('encrypted-ssh-key');
+        expect(result?.source).toBe('satchel');
+    });
+
+    it('should return null for missing secrets', async () => {
+        const provider = new SatchelSecretProvider(mockSatchel);
+
+        const result = await provider.resolve('MISSING_KEY');
+
+        expect(result).toBeNull();
+    });
+
+    it('should check existence correctly', async () => {
+        const provider = new SatchelSecretProvider(mockSatchel);
+
+        expect(await provider.exists('API_TOKEN')).toBe(true);
+        expect(await provider.exists('NONEXISTENT')).toBe(false);
+    });
+
+    it('should list available keys', () => {
+        const provider = new SatchelSecretProvider(mockSatchel);
+
+        const keys = provider.getKeys();
+
+        expect(keys).toContain('SSH_KEY');
+        expect(keys).toContain('API_TOKEN');
+        expect(keys).toHaveLength(2);
+    });
+
+    it('should work in a chain with other providers', async () => {
+        const chain = createSecretChain([
+            new SatchelSecretProvider(mockSatchel),
+            new EnvSecretProvider(),
+            new LiteralSecretProvider({ FALLBACK: 'default' }),
+        ]);
+
+        // From satchel
+        const sshKey = await chain.resolve('SSH_KEY');
+        expect(sshKey?.value).toBe('encrypted-ssh-key');
+        expect(sshKey?.source).toBe('satchel');
+
+        // Fallback to literal
+        const fallback = await chain.resolve('FALLBACK');
+        expect(fallback?.value).toBe('default');
+        expect(fallback?.source).toBe('literal');
+    });
+});
+
 describe('SecretProviderChain', () => {
     it('should try providers in order', async () => {
         const first = new LiteralSecretProvider({ KEY_A: 'from-first' });
@@ -151,3 +224,4 @@ describe('createSecretChain()', () => {
         expect((await chain.resolve('KEY'))?.value).toBe('value');
     });
 });
+
```

</details>

---

### Commit: `c964fd4`

**Message**: feat(provider-satchel): Add @mset/provider-satchel for encrypted secrets

```
Author: MSET Agent
Date: Thu Dec 25 13:13:24 2025 -0700

feat(provider-satchel): Add @mset/provider-satchel for encrypted secrets

- Satchel class with AES-256-GCM encryption
- Scrypt key derivation from passphrase
- Create, export, save, load, unlock operations
- Safe to commit encrypted satchels to repos
- 15 tests for encryption and provider API

Total: 156 tests passing across 16 packages


 packages/provider-satchel/package.json           |  32 ++++
 packages/provider-satchel/src/index.ts           |  40 +++++
 packages/provider-satchel/src/provider.ts        | 125 +++++++++++++++
 packages/provider-satchel/src/satchel.ts         | 146 ++++++++++++++++++
 packages/provider-satchel/src/types.ts           |  93 ++++++++++++
 packages/provider-satchel/tests/provider.test.ts | 185 +++++++++++++++++++++++
 packages/provider-satchel/tsconfig.json          |  24 +++
 packages/provider-satchel/vitest.config.ts       |   7 +
 pnpm-lock.yaml                                   |  19 +++
 9 files changed, 671 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/provider-satchel/package.json b/packages/provider-satchel/package.json
new file mode 100644
index 0000000..0911f9f
--- /dev/null
+++ b/packages/provider-satchel/package.json
@@ -0,0 +1,32 @@
+{
+    "name": "@mset/provider-satchel",
+    "version": "0.1.0",
+    "description": "Satchel provider - encrypted secret containers for secure secret management",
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
+        "@mset/context": "workspace:*",
+        "@mset/contrib": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/provider-satchel/src/index.ts b/packages/provider-satchel/src/index.ts
new file mode 100644
index 0000000..de280db
--- /dev/null
+++ b/packages/provider-satchel/src/index.ts
@@ -0,0 +1,40 @@
+/**
+ * @mset/provider-satchel
+ * 
+ * Encrypted secret containers for secure secret management.
+ * Satchels can be safely committed to repositories - secrets are encrypted at rest.
+ * 
+ * @example
+ * import { SatchelProvider } from '@mset/provider-satchel';
+ * 
+ * const satchelApi = ctx.use(SatchelProvider);
+ * 
+ * // Create encrypted satchel
+ * const satchel = satchelApi.create({
+ *     passphrase: 'secure-passphrase',
+ *     secrets: { SSH_KEY: 'my-key', API_TOKEN: 'token' },
+ * });
+ * await satchel.save('./agent-satchel.enc');
+ * 
+ * // Load and unlock
+ * const loaded = await satchelApi.load({
+ *     path: './agent-satchel.enc',
+ *     passphrase: 'secure-passphrase',
+ * });
+ * const sshKey = loaded.get('SSH_KEY');
+ */
+
+// Provider
+export { SatchelProvider } from './provider.js';
+
+// Core Satchel class
+export { Satchel } from './satchel.js';
+
+// Types
+export type {
+    SatchelAPI,
+    SatchelCreateOptions,
+    SatchelUnlockOptions,
+    SatchelLoadOptions,
+    ISatchel,
+} from './types.js';
diff --git a/packages/provider-satchel/src/provider.ts b/packages/provider-satchel/src/provider.ts
new file mode 100644
index 0000000..660c81b
--- /dev/null
+++ b/packages/provider-satchel/src/provider.ts
@@ -0,0 +1,125 @@
+/**
+ * Satchel Provider
+ * 
+ * Provider for encrypted secret containers (Satchels).
+ * Uses AES-256-GCM encryption with scrypt key derivation.
+ */
+
+import { readFile } from 'fs/promises';
+import { defineProvider } from '@mset/contrib';
+import { capGrant } from '@mset/grants';
+import type { SatchelAPI, SatchelCreateOptions, SatchelUnlockOptions, SatchelLoadOptions, ISatchel } from './types.js';
+import { Satchel } from './satchel.js';
+
+/**
+ * Mock Satchel implementation for testing
+ */
+class MockSatchel implements ISatchel {
+    private readonly secrets: Map<string, string>;
+
+    constructor(secrets: Record<string, string>) {
+        this.secrets = new Map(Object.entries(secrets));
+    }
+
+    get(key: string): string | undefined {
+        return this.secrets.get(key);
+    }
+
+    has(key: string): boolean {
+        return this.secrets.has(key);
+    }
+
+    keys(): string[] {
+        return Array.from(this.secrets.keys());
+    }
+
+    export(): Buffer {
+        // Return mock encrypted data
+        return Buffer.from('[mock-encrypted]' + JSON.stringify(Object.fromEntries(this.secrets)));
+    }
+
+    async save(path: string): Promise<void> {
+        // Mock save - no-op
+    }
+}
+
+/**
+ * Create mock Satchel API
+ */
+function createMockAPI(): SatchelAPI {
+    return {
+        create(options: SatchelCreateOptions): ISatchel {
+            return new MockSatchel(options.secrets);
+        },
+
+        unlock(options: SatchelUnlockOptions): ISatchel {
+            // For mock, extract secrets from mock format
+            const dataStr = typeof options.data === 'string'
+                ? options.data
+                : options.data.toString();
+
+            if (dataStr.startsWith('[mock-encrypted]')) {
+                const json = dataStr.replace('[mock-encrypted]', '');
+                return new MockSatchel(JSON.parse(json));
+            }
+            // If real encrypted data, return empty mock
+            return new MockSatchel({});
+        },
+
+        async load(options: SatchelLoadOptions): Promise<ISatchel> {
+            // Return mock satchel
+            return new MockSatchel({ MOCK_SECRET: 'mock-value' });
+        },
+    };
+}
+
+/**
+ * Create real Satchel API
+ */
+function createRealAPI(): SatchelAPI {
+    return {
+        create(options: SatchelCreateOptions): ISatchel {
+            return Satchel.createSync(options.passphrase, options.secrets);
+        },
+
+        unlock(options: SatchelUnlockOptions): ISatchel {
+            return Satchel.unlockSync(options.data, options.passphrase);
+        },
+
+        async load(options: SatchelLoadOptions): Promise<ISatchel> {
+            const data = await readFile(options.path);
+            return Satchel.unlock(data, options.passphrase);
+        },
+    };
+}
+
+/**
+ * SatchelProvider - Encrypted secret container management
+ * 
+ * @example
+ * const satchelApi = ctx.use(SatchelProvider);
+ * 
+ * // Create a new satchel
+ * const satchel = satchelApi.create({
+ *     passphrase: 'my-secure-passphrase',
+ *     secrets: {
+ *         SSH_KEY: '...',
+ *         API_TOKEN: '...',
+ *     },
+ * });
+ * 
+ * // Save to file (encrypted)
+ * await satchel.save('./agent-satchel.enc');
+ * 
+ * // Later: load and unlock
+ * const loaded = await satchelApi.load({
+ *     path: './agent-satchel.enc',
+ *     passphrase: 'my-secure-passphrase',
+ * });
+ * const sshKey = loaded.get('SSH_KEY');
+ */
+export const SatchelProvider = defineProvider('satchel')
+    .requires(capGrant('execute'))
+    .withMock((): SatchelAPI => createMockAPI())
+    .withReal((): SatchelAPI => createRealAPI())
+    .build();
diff --git a/packages/provider-satchel/src/satchel.ts b/packages/provider-satchel/src/satchel.ts
new file mode 100644
index 0000000..9a33c2b
--- /dev/null
+++ b/packages/provider-satchel/src/satchel.ts
@@ -0,0 +1,146 @@
+/**
+ * Satchel Implementation
+ * 
+ * Encrypted secret container using AES-256-GCM with scrypt key derivation.
+ * Safe to commit to repositories - secrets are encrypted at rest.
+ */
+
+import { scrypt, randomBytes, createCipheriv, createDecipheriv } from 'crypto';
+import { writeFile } from 'fs/promises';
+import type { ISatchel } from './types.js';
+
+// Constants
+const SALT = 'mset-agent-satchel';
+const KEY_LENGTH = 32;
+const IV_LENGTH = 16;
+const AUTH_TAG_LENGTH = 16;
+const ALGORITHM = 'aes-256-gcm';
+
+/**
+ * Derive encryption key from passphrase using scrypt
+ */
+function deriveKey(passphrase: string): Promise<Buffer> {
+    return new Promise((resolve, reject) => {
+        scrypt(passphrase, SALT, KEY_LENGTH, (err, key) => {
+            if (err) reject(err);
+            else resolve(key);
+        });
+    });
+}
+
+/**
+ * Derive encryption key synchronously (for mock/simple cases)
+ */
+function deriveKeySync(passphrase: string): Buffer {
+    // Simple sync derivation for mock - in real use, async is preferred
+    const crypto = require('crypto');
+    return crypto.scryptSync(passphrase, SALT, KEY_LENGTH);
+}
+
+/**
+ * Encrypt data using AES-256-GCM
+ */
+function encrypt(data: string, key: Buffer): Buffer {
+    const iv = randomBytes(IV_LENGTH);
+    const cipher = createCipheriv(ALGORITHM, key, iv);
+    const encrypted = Buffer.concat([
+        cipher.update(data, 'utf8'),
+        cipher.final()
+    ]);
+    const authTag = cipher.getAuthTag();
+
+    // Format: [IV (16 bytes)][AuthTag (16 bytes)][Encrypted data]
+    return Buffer.concat([iv, authTag, encrypted]);
+}
+
+/**
+ * Decrypt data using AES-256-GCM
+ */
+function decrypt(data: Buffer, key: Buffer): string {
+    const iv = data.subarray(0, IV_LENGTH);
+    const authTag = data.subarray(IV_LENGTH, IV_LENGTH + AUTH_TAG_LENGTH);
+    const encrypted = data.subarray(IV_LENGTH + AUTH_TAG_LENGTH);
+
+    const decipher = createDecipheriv(ALGORITHM, key, iv);
+    decipher.setAuthTag(authTag);
+
+    const decrypted = Buffer.concat([
+        decipher.update(encrypted),
+        decipher.final()
+    ]);
+
+    return decrypted.toString('utf8');
+}
+
+/**
+ * Satchel implementation - an unlocked secret container
+ */
+export class Satchel implements ISatchel {
+    private readonly secrets: Map<string, string>;
+    private readonly key: Buffer;
+
+    constructor(secrets: Record<string, string>, key: Buffer) {
+        this.secrets = new Map(Object.entries(secrets));
+        this.key = key;
+    }
+
+    get(key: string): string | undefined {
+        return this.secrets.get(key);
+    }
+
+    has(key: string): boolean {
+        return this.secrets.has(key);
+    }
+
+    keys(): string[] {
+        return Array.from(this.secrets.keys());
+    }
+
+    export(): Buffer {
+        const data = JSON.stringify(Object.fromEntries(this.secrets));
+        return encrypt(data, this.key);
+    }
+
+    async save(path: string): Promise<void> {
+        const encrypted = this.export();
+        await writeFile(path, encrypted);
+    }
+
+    /**
+     * Create a new satchel
+     */
+    static async create(passphrase: string, secrets: Record<string, string>): Promise<Satchel> {
+        const key = await deriveKey(passphrase);
+        return new Satchel(secrets, key);
+    }
+
+    /**
+     * Create a new satchel synchronously (for testing)
+     */
+    static createSync(passphrase: string, secrets: Record<string, string>): Satchel {
+        const key = deriveKeySync(passphrase);
+        return new Satchel(secrets, key);
+    }
+
+    /**
+     * Unlock a satchel from encrypted data
+     */
+    static async unlock(data: Buffer | string, passphrase: string): Promise<Satchel> {
+        const key = await deriveKey(passphrase);
+        const buffer = typeof data === 'string' ? Buffer.from(data, 'base64') : data;
+        const decrypted = decrypt(buffer, key);
+        const secrets = JSON.parse(decrypted);
+        return new Satchel(secrets, key);
+    }
+
+    /**
+     * Unlock a satchel synchronously (for testing)
+     */
+    static unlockSync(data: Buffer | string, passphrase: string): Satchel {
+        const key = deriveKeySync(passphrase);
+        const buffer = typeof data === 'string' ? Buffer.from(data, 'base64') : data;
+        const decrypted = decrypt(buffer, key);
+        const secrets = JSON.parse(decrypted);
+        return new Satchel(secrets, key);
+    }
+}
diff --git a/packages/provider-satchel/src/types.ts b/packages/provider-satchel/src/types.ts
new file mode 100644
index 0000000..9c85ce7
--- /dev/null
+++ b/packages/provider-satchel/src/types.ts
@@ -0,0 +1,93 @@
+/**
+ * Satchel Provider Types
+ * 
+ * Types for the encrypted secret container (Satchel) pattern.
+ */
+
+/**
+ * Options for creating a new satchel
+ */
+export interface SatchelCreateOptions {
+    /** Passphrase used to derive encryption key */
+    passphrase: string;
+    /** Secrets to store in the satchel */
+    secrets: Record<string, string>;
+}
+
+/**
+ * Options for unlocking an existing satchel
+ */
+export interface SatchelUnlockOptions {
+    /** Encrypted satchel data (base64 or Buffer) */
+    data: string | Buffer;
+    /** Passphrase to decrypt */
+    passphrase: string;
+}
+
+/**
+ * Options for loading satchel from file
+ */
+export interface SatchelLoadOptions {
+    /** Path to the encrypted satchel file */
+    path: string;
+    /** Passphrase to decrypt */
+    passphrase: string;
+}
+
+/**
+ * Satchel instance - unlocked secret container
+ */
+export interface ISatchel {
+    /**
+     * Get a secret by key
+     * @param key Secret key
+     * @returns Secret value or undefined if not found
+     */
+    get(key: string): string | undefined;
+
+    /**
+     * Check if a secret exists
+     * @param key Secret key
+     */
+    has(key: string): boolean;
+
+    /**
+     * Get all secret keys (not values)
+     */
+    keys(): string[];
+
+    /**
+     * Encrypt and export the satchel to a Buffer
+     * Uses the original passphrase
+     */
+    export(): Buffer;
+
+    /**
+     * Save the satchel to a file
+     * @param path File path to write
+     */
+    save(path: string): Promise<void>;
+}
+
+/**
+ * Satchel API provided by the provider
+ */
+export interface SatchelAPI {
+    /**
+     * Create a new satchel with secrets
+     * @param options Creation options
+     */
+    create(options: SatchelCreateOptions): ISatchel;
+
+    /**
+     * Unlock a satchel from encrypted data
+     * @param options Unlock options
+     */
+    unlock(options: SatchelUnlockOptions): ISatchel;
+
+    /**
+     * Load and unlock a satchel from a file
+     * @param options Load options
+     */
+    load(options: SatchelLoadOptions): Promise<ISatchel>;
+}
diff --git a/packages/provider-satchel/tests/provider.test.ts b/packages/provider-satchel/tests/provider.test.ts
new file mode 100644
index 0000000..b641555
--- /dev/null
+++ b/packages/provider-satchel/tests/provider.test.ts
@@ -0,0 +1,185 @@
+import { describe, it, expect } from 'vitest';
+import {
+    SatchelProvider,
+    Satchel,
+} from '../src/index.js';
+import { createContext } from '@mset/context';
+import { capGrant } from '@mset/grants';
+
+describe('SatchelProvider', () => {
+    describe('Provider definition', () => {
+        it('should have the correct name', () => {
+            expect(SatchelProvider.name).toBe('satchel');
+        });
+
+        it('should have attach method', () => {
+            expect(SatchelProvider.attach).toBeDefined();
+        });
+    });
+
+    describe('Mock API', () => {
+        it('should create a mock satchel', async () => {
+            const ctx = await createContext().assertGrant(capGrant('mock'));
+            const satchelApi = ctx.use(SatchelProvider);
+
+            const satchel = satchelApi.create({
+                passphrase: 'test-pass',
+                secrets: { API_KEY: 'test-key', SSH_KEY: 'test-ssh' },
```

</details>

---

### Commit: `27c0ad6`

**Message**: feat: Phase 3 - Add unified providers for Tailscale and Satchel

```
Author: MSET Agent
Date: Tue Dec 23 17:22:38 2025 -0700

feat: Phase 3 - Add unified providers for Tailscale and Satchel

- Add tailscale/provider-unified.ts with Grant-based pattern
- Add satchel/provider-unified.ts with StateGrant evidence tracking
- Add docs/unified-provider-migration.md migration guide

Part of unified-migration plan


 .../client-impl/docs/unified-provider-migration.md | 158 ++++++++++++
 .../src/providers/satchel/provider-unified.ts      | 269 +++++++++++++++++++++
 .../src/providers/tailscale/provider-unified.ts    | 237 ++++++++++++++++++
 3 files changed, 664 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/docs/unified-provider-migration.md b/packages/client-impl/docs/unified-provider-migration.md
new file mode 100644
index 0000000..9d991a0
--- /dev/null
+++ b/packages/client-impl/docs/unified-provider-migration.md
@@ -0,0 +1,158 @@
+# Unified Provider Migration Guide
+
+This document explains how to migrate existing providers to the unified Grant-based pattern.
+
+## Overview
+
+The new unified provider pattern uses a single `Grant` union to express all requirements:
+
+```typescript
+// OLD: Separate type parameters
+export const MyProvider = defineConfigurableProvider<
+    IMyAPI,
+    MyConfig,
+    'execute',              // Capability
+    'MY_SECRET',            // Secret
+    'linux'                 // Platform
+>({ ... });
+
+// NEW: Single Grant union
+type MyRequirements = 
+    | CapGrant<'execute'>
+    | SecGrant<'MY_SECRET'>
+    | PlatGrant<'linux'>;
+
+export const MyProvider = defineUnifiedConfigurableProvider<
+    IMyAPI,
+    MyConfig,
+    MyRequirements
+>({ ... });
+```
+
+## Step-by-Step Migration
+
+### 1. Define Requirements Type
+
+Create a type alias that unions all required grants:
+
+```typescript
+import { CapGrant, SecGrant, PlatGrant } from '../../contracts/grants';
+
+export type MyProviderRequirements =
+    | CapGrant<'execute'>     // or 'dry-run', 'trace', 'mock'
+    | SecGrant<'MY_SECRET'>   // if secrets are needed
+    | PlatGrant<'linux'>;     // if platform-specific
+```
+
+### 2. Update Provider Definition
+
+Change from `defineConfigurableProvider` to `defineUnifiedConfigurableProvider`:
+
+```typescript
+import { defineUnifiedConfigurableProvider } from '../../factory/unified-provider-factory';
+
+export const MyUnifiedProvider = defineUnifiedConfigurableProvider<
+    IMyAPI,
+    MyConfig,
+    MyProviderRequirements
+>({
+    name: 'my-provider-unified',
+    defaults: { /* ... */ },
+    requires: {
+        capabilities: ['execute'],
+        secrets: ['MY_SECRET'],
+        platform: 'linux'
+    },
+    create: (node, config) => {
+        // node is UnifiedAuthorizedNode<MyProviderRequirements>
+        // All methods are guaranteed available - no `!` assertions needed
+        return createMyImpl(node, config);
+    }
+});
+```
+
+### 3. Add Evidence Tracking (Optional)
+
+For audit trails, capture evidence using `setState`:
+
+```typescript
+create: (node, config) => ({
+    async myOperation(): Promise<Result> {
+        const result = await node.exec('my-command');
+        
+        // Capture evidence for audit trail
+        node.setState('my-provider:operation-result', {
+            result,
+            timestamp: new Date().toISOString()
+        }, 'MyProvider.myOperation');
+        
+        return result;
+    }
+})
+```
+
+### 4. Support Multiple Execution Modes
+
+Check capabilities to provide different implementations:
+
+```typescript
+create: (node, config) => {
+    if (node.hasCapability('execute')) {
+        return createRealImpl(node, config);
+    }
+    if (node.hasCapability('trace')) {
+        return createTraceImpl(node, config);
+    }
+    if (node.hasCapability('mock')) {
+        return createMockImpl(config.mockStrategy);
+    }
+    if (node.hasCapability('dry-run')) {
+        return createDryRunImpl(config);
+    }
+    throw new Error('MyProvider requires an execution capability');
+}
+```
+
+## Example: Minimal Provider
+
+```typescript
+import { CapGrant } from '../../contracts/grants';
+import { defineUnifiedProvider } from '../../factory/unified-provider-factory';
+
+interface IEcho {
+    echo(message: string): Promise<string>;
+}
+
+type EchoRequirements = CapGrant<'dry-run'>;
+
+export const EchoProvider = defineUnifiedProvider<IEcho, EchoRequirements>({
+    name: 'echo',
+    requires: { capabilities: ['dry-run'] },
+    create: (node) => ({
+        async echo(message: string): Promise<string> {
+            return node.exec(`echo "${message}"`);
+        }
+    })
+});
+```
+
+## Comparison
+
+| Aspect | Legacy | Unified |
+|--------|--------|---------|
+| Type Parameters | 4 (API, Config, Caps, Secrets, Platform) | 3 (API, Config, Grants) |
+| Requirement Spec | Separate arrays | Single object |
+| Evidence | Manual | Built-in `setState` |
+| Execution Modes | execute/dry-run | execute/trace/mock/dry-run |
+
+## Files Changed
+
+- `src/factory/unified-provider-factory.ts` - New factory
+- `src/contracts/grants.ts` - Grant types
+- `src/providers/*/provider-unified.ts` - New unified providers
+
+## See Also
+
+- `unified_migration_plan.md` - Full migration plan
+- `src/providers/tailscale/provider-unified.ts` - Example migration
+- `src/providers/satchel/provider-unified.ts` - Example with evidence tracking
diff --git a/packages/client-impl/src/providers/satchel/provider-unified.ts b/packages/client-impl/src/providers/satchel/provider-unified.ts
new file mode 100644
index 0000000..96284b4
--- /dev/null
+++ b/packages/client-impl/src/providers/satchel/provider-unified.ts
@@ -0,0 +1,269 @@
+/**
+ * Satchel Unified Provider
+ * 
+ * This file demonstrates the unified Grant-based provider pattern
+ * for the Satchel secret management provider.
+ * 
+ * @see unified_migration_plan.md Phase 3: Provider Migration
+ */
+
+import { CapGrant, PlatGrant, StateGrant } from '../../contracts/grants';
+import { defineUnifiedConfigurableProvider, UnifiedAuthorizedNode } from '../../factory/unified-provider-factory';
+import { ISatchel, SatchelProviderConfig } from './types';
+import { SatchelMockStrategy, defaultMockStrategy } from './mock-strategy';
+
+// ============================================================
+// GRANT REQUIREMENTS
+// ============================================================
+
+/**
+ * Satchel is unique - it requires minimal capabilities since
+ * it's primarily a client-side secret management utility.
+ * 
+ * The StateGrant demonstrates how we can track audit evidence.
+ */
+export type SatchelRequirements =
+    | CapGrant<'dry-run'>
+    | PlatGrant<'linux' | 'unknown'>;
+
+/**
+ * Evidence that can be captured by Satchel operations.
+ */
+export type SatchelEvidence =
+    | StateGrant<'satchel:loaded'>
+    | StateGrant<'satchel:unlocked'>
+    | StateGrant<'satchel:access-log'>;
+
+// ============================================================
+// CONFIGURATION
+// ============================================================
+
+export interface SatchelUnifiedConfig extends SatchelProviderConfig {
+    /** Mock strategy for dry-run/mock/trace modes */
+    mockStrategy?: SatchelMockStrategy;
+    /** Enable audit logging of secret access */
+    auditLog?: boolean;
+}
+
+// ============================================================
+// IMPLEMENTATION
+// ============================================================
+
+/**
+ * Create the Satchel implementation.
+ * 
+ * Satchel is unique because it doesn't require 'execute' capability -
+ * it manages secrets client-side. The capability check is for
+ * determining whether to use real network calls or mocks.
+ */
+function createSatchelImpl(
+    node: UnifiedAuthorizedNode<SatchelRequirements>,
+    config: SatchelUnifiedConfig
+): ISatchel {
+    const hasExecute = node.hasCapability('execute');
+    const hasDryRun = node.hasCapability('dry-run');
+
+    // If we have real execution, use real implementation
+    if (hasExecute) {
+        return createRealImpl(node, config);
+    }
+
+    // Otherwise, return mock implementation
+    return createMockImpl(config.mockStrategy);
+}
+
+/**
+ * Real implementation using actual network calls.
+ */
+function createRealImpl(
+    node: UnifiedAuthorizedNode<SatchelRequirements>,
+    config: SatchelUnifiedConfig
+): ISatchel {
+    let loadedContent: string | null = null;
+    let secrets: Record<string, string> = {};
+    let isUnlocked = false;
+    const accessLog: Array<{ key: string; timestamp: Date }> = [];
+
+    return {
+        async load(urlOrPath: string): Promise<void> {
+            if (urlOrPath.startsWith('http')) {
+                // Load from URL (Gist)
+                const headers: Record<string, string> = {};
+                if (config.githubToken) {
+                    headers['Authorization'] = `token ${config.githubToken}`;
+                }
+
+                const response = await fetch(urlOrPath, { headers });
+                if (!response.ok) {
+                    throw new Error(`Failed to load satchel: ${response.status}`);
+                }
+                loadedContent = await response.text();
+            } else {
+                // Load from file - use node exec to read
+                loadedContent = await node.exec(`cat ${urlOrPath}`);
+            }
+
+            // Capture evidence
+            node.setState('satchel:loaded', {
+                source: urlOrPath,
+                timestamp: new Date().toISOString()
+            }, 'SatchelProvider.load');
+        },
+
+        async unlock(passphrase: string): Promise<void> {
+            if (!loadedContent) {
+                throw new Error('No satchel loaded. Call load() first.');
+            }
+
+            // Decrypt content (simplified - real impl uses crypto)
+            try {
+                // In a real implementation, this would use AES decryption
+                const decrypted = Buffer.from(loadedContent, 'base64').toString();
+                secrets = JSON.parse(decrypted);
+                isUnlocked = true;
+
+                // Capture evidence (without revealing secrets)
+                node.setState('satchel:unlocked', {
+                    keyCount: Object.keys(secrets).length,
+                    timestamp: new Date().toISOString()
+                }, 'SatchelProvider.unlock');
+            } catch (error) {
+                throw new Error('Failed to unlock satchel: invalid passphrase or corrupted data');
+            }
+        },
+
+        get(key: string): string | undefined {
+            if (!isUnlocked) {
+                throw new Error('Satchel not unlocked. Call unlock() first.');
+            }
+
+            // Log access if audit is enabled
+            if (config.auditLog) {
+                accessLog.push({ key, timestamp: new Date() });
+            }
+
+            return secrets[key];
+        },
+
+        toRecord(): Record<string, string> {
+            if (!isUnlocked) {
+                throw new Error('Satchel not unlocked. Call unlock() first.');
+            }
+            return { ...secrets };
+        },
+
+        async exportToEnv(envPath = '.env'): Promise<void> {
+            if (!isUnlocked) {
+                throw new Error('Satchel not unlocked. Call unlock() first.');
+            }
+
+            const envContent = Object.entries(secrets)
+                .map(([key, value]) => `${key}=${value}`)
+                .join('\n');
+
+            await node.exec(`echo '${envContent}' > ${envPath}`);
+        },
+
+        has(key: string): boolean {
+            return isUnlocked && key in secrets;
+        },
+
+        keys(): string[] {
+            if (!isUnlocked) {
+                return [];
+            }
+            return Object.keys(secrets);
+        }
+    };
+}
+
+/**
+ * Mock implementation for testing.
+ */
+function createMockImpl(strategy?: SatchelMockStrategy): ISatchel {
+    const mock = strategy ?? defaultMockStrategy;
+    let isLoaded = false;
+    let isUnlocked = false;
+
+    return {
+        async load(_urlOrPath: string): Promise<void> {
+            isLoaded = true;
+        },
+
+        async unlock(_passphrase: string): Promise<void> {
+            if (!isLoaded) {
+                throw new Error('No satchel loaded. Call load() first.');
+            }
+            isUnlocked = true;
+        },
+
+        get(key: string): string | undefined {
+            if (!isUnlocked) {
+                throw new Error('Satchel not unlocked. Call unlock() first.');
+            }
+            return mock.mockSecrets[key];
+        },
+
+        toRecord(): Record<string, string> {
+            if (!isUnlocked) {
+                throw new Error('Satchel not unlocked. Call unlock() first.');
+            }
+            return { ...mock.mockSecrets };
+        },
+
+        async exportToEnv(_envPath?: string): Promise<void> {
+            // Mock - do nothing
+        },
+
+        has(key: string): boolean {
+            return isUnlocked && key in mock.mockSecrets;
+        },
+
+        keys(): string[] {
+            if (!isUnlocked) {
+                return [];
+            }
+            return Object.keys(mock.mockSecrets);
+        }
+    };
+}
+
+// ============================================================
+// PROVIDER DEFINITION
+// ============================================================
+
+/**
+ * Satchel provider using unified Grant system.
+ * 
+ * Satchel is unique because:
+ * - It requires NO secrets (it IS the secret provider)
+ * - It manages client-side state (loaded satchel content)
+ * - It captures StateGrant evidence for audit trails
+ * 
+ * **Usage:**
+ * ```typescript
+ * const satchel = node.use(SatchelUnifiedProvider({ githubToken: 'ghp_...', auditLog: true }));
+ * await satchel.load('https://gist.github.com/...');
+ * await satchel.unlock(process.env.SATCHEL_PASSPHRASE!);
+ * const dbPassword = satchel.get('DB_PASSWORD');
+ * ```
+ */
+export const SatchelUnifiedProvider = defineUnifiedConfigurableProvider<
+    ISatchel,
+    SatchelUnifiedConfig,
+    SatchelRequirements
+>({
+    name: 'satchel-unified',
+    defaults: { verbose: false, mockStrategy: undefined, auditLog: false },
+    requires: {
+        capabilities: ['dry-run'],
+        platform: 'linux'
+    },
+    create: createSatchelImpl
+});
+
+// ============================================================
+// TYPE EXPORTS
+// ============================================================
+
+export type { SatchelUnifiedConfig };
diff --git a/packages/client-impl/src/providers/tailscale/provider-unified.ts b/packages/client-impl/src/providers/tailscale/provider-unified.ts
new file mode 100644
index 0000000..62e5115
--- /dev/null
+++ b/packages/client-impl/src/providers/tailscale/provider-unified.ts
@@ -0,0 +1,237 @@
+/**
+ * Tailscale Unified Provider
+ * 
+ * This file demonstrates the unified Grant-based provider pattern.
+ * It exists alongside the legacy provider for gradual migration.
+ * 
+ * @see unified_migration_plan.md Phase 3: Provider Migration
+ */
+
+import { CapGrant, SecGrant, PlatGrant } from '../../contracts/grants';
+import { defineUnifiedConfigurableProvider, UnifiedAuthorizedNode } from '../../factory/unified-provider-factory';
+import {
+    ITailscale,
+    TAILSCALE_AUTH_KEY,
+    TailscaleStatus,
+    TailscaleUpOptions,
+    TailscaleInstallOptions,
+    TailscalePingResult
+} from './types';
+import { TailscaleMockStrategy, defaultMockStrategy } from './mock-strategy';
+
+// ============================================================
+// GRANT REQUIREMENTS
+// ============================================================
+
+/**
+ * All requirements for TailscaleProvider as a single Grant union.
+ * 
+ * This replaces the separate Caps/Secrets/Platform type parameters
+ * with a single, unified type.
+ */
+export type TailscaleRequirements =
+    | CapGrant<'dry-run'>
+    | SecGrant<typeof TAILSCALE_AUTH_KEY>
+    | PlatGrant<'linux' | 'unknown'>;
+
+// ============================================================
+// CONFIGURATION
+// ============================================================
+
+export interface TailscaleUnifiedConfig {
+    /** Custom socket path for tailscale CLI */
+    socketPath?: string;
+    /** Mock strategy for dry-run/mock/trace modes */
+    mockStrategy?: TailscaleMockStrategy;
+}
+
+// ============================================================
+// IMPLEMENTATION
+// ============================================================
+
+/**
+ * Create the Tailscale implementation based on node capabilities.
+ */
+function createTailscaleImpl(
```

</details>

---

