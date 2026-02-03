# Archaeology Review: provider-satchel

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `provider-satchel` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/provider-satchel-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: provider-satchel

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
5. **Focus on your domain**: Only analyze patterns relevant to `provider-satchel`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `provider-satchel`

```
49618fa docs(provider-satchel,provider-registry): add comprehensive guides
c964fd4 feat(provider-satchel): Add @mset/provider-satchel for encrypted secrets
```

---

## Commit Details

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

