# Archaeology Review: provider-gistdrop

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `provider-gistdrop` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/provider-gistdrop-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: provider-gistdrop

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
5. **Focus on your domain**: Only analyze patterns relevant to `provider-gistdrop`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `provider-gistdrop`

```
62701ea docs: Add GistDropProvider documentation and cross-references
d1cfddf feat(provider-gistdrop): Add Gist Drop Bootstrap Provider
9c4427c checkpoint: Jules API investigation & provider-first bootstrap
86f1eab feat: Implemented Gist Drop bootstrap pattern
d07d327 feat: Agent bootstrap and orchestration scripts
```

---

## Commit Details

### Commit: `62701ea`

**Message**: docs: Add GistDropProvider documentation and cross-references

```
Author: Shadow Runner
Date: Sat Jan 3 13:19:55 2026 -0700

docs: Add GistDropProvider documentation and cross-references

- Created comprehensive README for @mset/provider-gistdrop
- Added provider-gistdrop, provider-satchel, provider-gist to main README providers table
- Added See Also sections to provider-satchel, provider-gist with links to GistDropProvider
- Added Agent Bootstrap section to @mset/secrets README explaining Gist Drop pattern
- Added See Also section to @mset/secrets linking to case study
- Exported GistDropDeployOptions and GistDropDeployResult from provider-gistdrop


 README.md                                         |   3 +
 packages/core/secrets/README.md                   |  35 +++
 packages/providers/provider-gist/README.md        |  11 +
 packages/providers/provider-gistdrop/README.md    | 361 ++++++++++++++++++++++
 packages/providers/provider-gistdrop/src/index.ts |   9 +-
 packages/providers/provider-satchel/README.md     |  15 +
 6 files changed, 433 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/README.md b/README.md
index 0523f53..a17adb9 100644
--- a/README.md
+++ b/README.md
@@ -88,6 +88,9 @@ await conn.exec('uptime');
 | `@mset/provider-ansible` | Ansible playbooks |
 | `@mset/provider-tailscale` | Tailscale mesh operations |
 | `@mset/provider-proxmox` | Proxmox VE and LXC operations |
+| `@mset/provider-satchel` | Encrypted secret containers |
+| `@mset/provider-gistdrop` | **Gist Drop bootstrap** — one-liner agent onboarding |
+| `@mset/provider-gist` | GitHub Gist operations |
 
 ### 📋 Runbooks (Gherkin)
 
diff --git a/packages/core/secrets/README.md b/packages/core/secrets/README.md
index d592df2..306b99c 100644
--- a/packages/core/secrets/README.md
+++ b/packages/core/secrets/README.md
@@ -617,6 +617,41 @@ const vault = new VaultSecretProvider({ verbose: true });
 
 ---
 
+## Agent Bootstrap
+
+For new agent instances that need secrets but don't yet have vault access, use the **Gist Drop pattern**:
+
+```typescript
+import { GistDropProvider } from '@mset/provider-gistdrop';
+
+// Orchestrator: Create bootstrap package
+const result = await gistDrop.prepare({
+    secrets: ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'],
+});
+console.log(result.oneLiner);  // curl -sL ... | PASSPHRASE="..." bash
+
+// Target agent executes one-liner to receive secrets
+```
+
+The `@mset/provider-gistdrop` combines:
+- **Satchel encryption** — AES-256-GCM
+- **GitHub Gist delivery** — Secret, ephemeral
+- **One-liner bootstrap** — Single `curl | bash` command
+
+See: [`@mset/provider-gistdrop`](../../providers/provider-gistdrop/README.md)
+
+---
+
+## See Also
+
+| Resource | Description |
+|----------|-------------|
+| [`@mset/provider-gistdrop`](../../providers/provider-gistdrop/README.md) | Agent bootstrap via Gist Drop pattern |
+| [`@mset/provider-satchel`](../../providers/provider-satchel/README.md) | Encrypted secret containers |
+| [Secrets Bootstrap Case Study](../../contrib/contrib/docs/implementation-journey-secrets-bootstrap.md) | Complete 0→Production journey |
+
+---
+
 ## License
 
 MIT
diff --git a/packages/providers/provider-gist/README.md b/packages/providers/provider-gist/README.md
index fceeb03..89aa1f8 100644
--- a/packages/providers/provider-gist/README.md
+++ b/packages/providers/provider-gist/README.md
@@ -277,6 +277,17 @@ const parsed = JSON.parse(content);
 
 ---
 
+## See Also
+
+| Provider | Relationship |
+|----------|--------------|
+| [`@mset/provider-gistdrop`](../provider-gistdrop/README.md) | Agent bootstrap pattern using Gists + Satchels |
+| [`@mset/provider-satchel`](../provider-satchel/README.md) | Encrypted secret containers |
+
+> **Tip**: For agent bootstrap workflows, use `@mset/provider-gistdrop` which wraps both Satchel and Gist providers into a single workflow.
+
+---
+
 ## License
 
 MIT
diff --git a/packages/providers/provider-gistdrop/README.md b/packages/providers/provider-gistdrop/README.md
new file mode 100644
index 0000000..14a56cc
--- /dev/null
+++ b/packages/providers/provider-gistdrop/README.md
@@ -0,0 +1,361 @@
+# @mset/provider-gistdrop
+
+> **Gist Drop bootstrap pattern for secure agent onboarding**
+
+The GistDrop provider delivers **one-liner bootstrap commands** for securely onboarding new agents or instances. It combines `@mset/provider-satchel` encryption with GitHub Gist delivery for ephemeral, out-of-band secrets transfer.
+
+## Table of Contents
+
+- [Why This Provider?](#why-this-provider)
+- [Quick Start](#quick-start)
+- [The Gist Drop Pattern](#the-gist-drop-pattern)
+- [GistDropAPI Interface](#gistdropapi-interface)
+- [Operations](#operations)
+- [Customization](#customization)
+- [Security Model](#security-model)
+- [Patterns](#patterns)
+- [Related Providers](#related-providers)
+
+---
+
+## Why This Provider?
+
+| Problem | Solution |
+|---------|----------|
+| Agent needs secrets to get secrets | **Gist Drop** breaks circular dependency |
+| Manual secret injection is error-prone | **One-liner generation** for copy-paste |
+| Secrets in transit are vulnerable | **AES-256-GCM** encryption with scrypt |
+| Hard to automate agent bootstrap | **deploy()** method with SSH chain support |
+| Ephemeral secrets need cleanup | **cleanup()** deletes Gist after use |
+
+```typescript
+const result = await gistDrop.deploy({
+    secrets: ['GH_PAT', 'SSH_KEY'],
+    podName: 'my-agent',
+    namespace: 'agents',
+});
+// Bootstrap executed, secrets delivered!
+```
+
+---
+
+## Quick Start
+
+### Generate One-Liner
+
+```typescript
+import { GistDropProvider } from '@mset/provider-gistdrop';
+
+const gistDrop = GistDropProvider.createReal(ctx);
+
+const result = await gistDrop.prepare({
+    secrets: ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'],
+});
+
+console.log('Run in target:', result.oneLiner);
+console.log('Passphrase:', result.passphrase);
+// curl -sL 'https://gist.github.com/...' | PASSPHRASE="..." bash
+```
+
+### Full Automation
+
+```typescript
+const result = await gistDrop.deploy({
+    secrets: ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'],
+    podName: 'antigravity-xxx',
+    namespace: 'antigravity',
+    executor: async (cmd) => runHost(cmd), // SSH chain
+});
+
+if (result.success) {
+    await gistDrop.cleanup(result.gistId);
+    console.log('Bootstrap complete!');
+}
+```
+
+---
+
+## The Gist Drop Pattern
+
+```
+┌─────────────────────────────────────────────────────────────────┐
+│  ORCHESTRATOR (Has secrets)                                     │
+│                                                                  │
+│  1. Load secrets from vault                                     │
+│  2. Create encrypted satchel                                    │
+│  3. Upload to secret GitHub Gist                               │
+│  4. Generate one-liner with passphrase                         │
+└─────────────────────────────────────────────────────────────────┘
+                              ↓
+┌─────────────────────────────────────────────────────────────────┐
+│  TARGET (New agent/instance)                                    │
+│                                                                  │
+│  1. Receive passphrase (out-of-band)                           │
+│  2. Run one-liner: curl | bash                                  │
+│  3. Decrypt satchel, clone repo, install SSH key               │
+│  4. Agent is now bootstrapped                                  │
+└─────────────────────────────────────────────────────────────────┘
+                              ↓
+┌─────────────────────────────────────────────────────────────────┐
+│  CLEANUP                                                         │
+│                                                                  │
+│  1. Delete Gist (passphrase useless without it)                │
+│  2. Agent operates independently                                │
+└─────────────────────────────────────────────────────────────────┘
+```
+
+---
+
+## GistDropAPI Interface
+
+```typescript
+interface GistDropAPI {
+    /** Create satchel, upload to Gist, return one-liner */
+    prepare(options: GistDropPrepareOptions): Promise<GistDropResult>;
+
+    /** Full automation: prepare + execute in K8s pod */
+    deploy(options: GistDropDeployOptions): Promise<GistDropDeployResult>;
+
+    /** Delete the Gist after successful bootstrap */
+    cleanup(gistId: string): Promise<void>;
+
+    /** Generate bootstrap script content */
+    generateBootstrapScript(options: BootstrapOptions): string;
+}
+```
+
+---
+
+## Operations
+
+### prepare
+
+Create a satchel and upload to Gist:
+
+```typescript
+const result = await gistDrop.prepare({
+    secrets: ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'],
+    description: 'Agent bootstrap',
+    passphrasePlaceholder: true, // Use $PASSPHRASE placeholder
+});
+
+console.log(result.oneLiner);      // curl -sL ... | bash
+console.log(result.passphrase);    // Random 32-char
+console.log(result.gistId);        // For cleanup
+console.log(result.bootstrapUrl);  // Raw URL
+```
+
+### GistDropPrepareOptions
+
+```typescript
+interface GistDropPrepareOptions {
+    secrets: string[];              // Secret keys to include
+    passphrasePlaceholder?: boolean; // Use $PASSPHRASE placeholder
+    passphrase?: string;            // Custom passphrase
+    passphraseEnvVar?: string;      // Custom env var (default: PASSPHRASE)
+    description?: string;           // Gist description
+    clonePath?: string;             // Target path (default: /root/project-mset-01-client)
+    repo?: string;                  // GitHub repo to clone
+}
+```
+
+---
+
+### deploy
+
+Full automation with K8s pod execution:
+
+```typescript
+const result = await gistDrop.deploy({
+    secrets: ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'],
+    podName: 'antigravity-6c98cc479b-jh8ct',
+    namespace: 'antigravity',
+    executor: async (cmd) => {
+        // SSH chain example
+        return runHost(`pct exec 200 -- ${cmd}`);
+    },
+});
+
+if (result.success) {
+    console.log('Output:', result.output);
+    await gistDrop.cleanup(result.gistId);
+}
+```
+
+### GistDropDeployOptions
+
+```typescript
+interface GistDropDeployOptions extends GistDropPrepareOptions {
+    podName: string;        // K8s pod name
+    namespace?: string;     // K8s namespace (default: 'default')
+    executor?: (cmd: string) => Promise<ExecResult>; // SSH chain
+}
+```
+
+---
+
+### cleanup
+
+Delete the Gist after use:
+
+```typescript
+await gistDrop.cleanup(result.gistId);
+```
+
+---
+
+## Customization
+
+### Custom Passphrase Env Var
+
+```typescript
+const result = await gistDrop.prepare({
+    secrets: ['GH_PAT'],
+    passphraseEnvVar: 'BOOTSTRAP_KEY',
+});
+
+// Generated one-liner uses:
+// curl -sL ... | BOOTSTRAP_KEY="..." bash
+```
+
+### Custom Clone Path
+
+```typescript
+const result = await gistDrop.prepare({
+    secrets: ['GH_PAT'],
+    clonePath: '/opt/mset-client',
+    repo: 'myorg/my-client',
+});
+```
+
+---
+
+## Security Model
+
+| Layer | Protection |
+|-------|------------|
+| **1. Satchel Encryption** | AES-256-GCM — data encrypted even if Gist URL leaks |
+| **2. Secret Gist** | Not indexed, URL must be known |
+| **3. Passphrase Delivery** | Out-of-band (not in Gist) |
+| **4. Ephemeral** | Gist deleted after use |
+| **5. Minimal Scope** | Only bootstrap secrets, not full vault |
+
+### What If...?
+
+| Scenario | Protection |
+|----------|------------|
+| Gist URL leaks | Encrypted; useless without passphrase |
+| Passphrase leaks | Useless without Gist URL |
+| Both leak | Delete Gist immediately via cleanup() |
+| Someone watches network | TLS + encryption |
+
+---
+
+## Patterns
+
+### Pattern 1: Manual Bootstrap
+
+```typescript
+// Generate one-liner for manual execution
+const result = await gistDrop.prepare({
+    secrets: ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'],
+});
+
+console.log('Step 1: Set passphrase');
+console.log(`export PASSPHRASE="${result.passphrase}"`);
+
+console.log('Step 2: Run bootstrap');
+console.log(result.oneLiner);
+```
+
+### Pattern 2: Automated K8s Deployment
+
+```typescript
+// Full automation with SSH chain
+const result = await gistDrop.deploy({
+    secrets: ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'],
+    podName: 'my-agent',
+    namespace: 'agents',
+    executor: async (cmd) => {
+        return mset()
+            .vault()
+            .ssh('gateway', { keySecret: 'SSH_KEY' })
+            .exec(cmd);
+    },
+});
+
+if (result.success) {
+    await gistDrop.cleanup(result.gistId);
+}
+```
+
+### Pattern 3: CI/CD Pipeline
+
+```typescript
+// GitHub Actions / CI pipeline
+async function bootstrapAgent(podName: string) {
+    const gistDrop = GistDropProvider.createReal(ctx);
+    
+    const result = await gistDrop.deploy({
+        secrets: ['GH_PAT'],
+        podName,
+        namespace: process.env.K8S_NAMESPACE,
+    });
+    
+    if (!result.success) {
+        throw new Error(`Bootstrap failed: ${result.error}`);
+    }
+    
+    await gistDrop.cleanup(result.gistId);
+    return result.output;
+}
+```
+
+---
+
+## Related Providers
+
+| Provider | Relationship |
+|----------|--------------|
+| [`@mset/provider-satchel`](../provider-satchel/README.md) | Encryption layer (AES-256-GCM) |
+| [`@mset/provider-gist`](../provider-gist/README.md) | GitHub Gist operations |
+| [`@mset/provider-kubernetes`](../provider-kubernetes/README.md) | K8s exec integration |
+| [`@mset/secrets`](../../core/secrets/README.md) | Vault secret loading |
+
+---
+
+## API Reference
+
+| Export | Type | Description |
+|--------|------|-------------|
+| `GistDropProvider` | Provider | Main provider |
+| `GistDropAPI` | Type | API interface |
+| `GistDropPrepareOptions` | Type | Options for prepare |
+| `GistDropDeployOptions` | Type | Options for deploy |
+| `GistDropResult` | Type | Prepare result |
+| `GistDropDeployResult` | Type | Deploy result |
+
+### Required Grants
+
+| Grant | Purpose |
+|-------|---------|
+| `capGrant('execute')` | File and HTTP operations |
+
+### Dependencies
+
+- `@mset/provider-satchel` — Encryption
+- `@mset/secrets` — Vault loading
+- GitHub API — Gist operations
+
+---
+
+## Case Study
+
+For the complete implementation journey, see:
+[Secrets Bootstrap: 0→Production](../../contrib/contrib/docs/implementation-journey-secrets-bootstrap.md)
+
+---
+
+## License
+
+MIT
diff --git a/packages/providers/provider-gistdrop/src/index.ts b/packages/providers/provider-gistdrop/src/index.ts
index 045f20e..d2108b4 100644
--- a/packages/providers/provider-gistdrop/src/index.ts
+++ b/packages/providers/provider-gistdrop/src/index.ts
@@ -19,4 +19,11 @@
  * ```
  */
 
-export { GistDropProvider, type GistDropAPI, type GistDropPrepareOptions, type GistDropResult } from './provider.js';
+export {
+    GistDropProvider,
+    type GistDropAPI,
+    type GistDropPrepareOptions,
+    type GistDropDeployOptions,
+    type GistDropResult,
+    type GistDropDeployResult,
+} from './provider.js';
diff --git a/packages/providers/provider-satchel/README.md b/packages/providers/provider-satchel/README.md
index b1a0d9c..98554f4 100644
--- a/packages/providers/provider-satchel/README.md
+++ b/packages/providers/provider-satchel/README.md
@@ -534,6 +534,21 @@ satchel.get('YOUR_SECRET');  // undefined (not from file)
 
 ---
 
+## See Also
+
+| Provider | Relationship |
+|----------|--------------|
+| [`@mset/provider-gistdrop`](../provider-gistdrop/README.md) | Uses satchels for agent bootstrap via Gist |
+| [`@mset/secrets`](../../core/secrets/README.md) | Vault-based secret resolution |
+| [`@mset/provider-gist`](../provider-gist/README.md) | GitHub Gist operations |
+
+### Case Study
+
+For a complete example of using Satchels in agent bootstrap, see:
+[Secrets Bootstrap: 0→Production](../../contrib/contrib/docs/implementation-journey-secrets-bootstrap.md)
+
+---
+
 ## License
 
 MIT
```

</details>

---

### Commit: `d1cfddf`

**Message**: feat(provider-gistdrop): Add Gist Drop Bootstrap Provider

```
Author: Shadow Runner
Date: Sat Jan 3 13:09:53 2026 -0700

feat(provider-gistdrop): Add Gist Drop Bootstrap Provider

Phase 1 of Secrets Bootstrap case study:

**New Provider: @mset/provider-gistdrop**
- prepare(): Creates encrypted satchel, uploads to GitHub Gist
- deploy(): Full automation with K8s exec + SSH chain support
- cleanup(): Deletes Gist after successful bootstrap
- Customizable passphraseEnvVar (default: PASSPHRASE)

**Scripts & Examples**
- scripts/gist-drop-prepare.ts: Standalone orchestrator
- scripts/gist-drop-receive.ts: Bootstrap receiver (runs in pod)
- examples/gistdrop-full-automation.ts: End-to-end case study demo
- examples/generate-bootstrap-oneliner.ts: One-liner generator
- examples/inject-bootstrap.ts: SSH chain test

**Case Study Documentation**
- packages/contrib/contrib/docs/implementation-journey-secrets-bootstrap.md
- Documents DX friction: package imports, vault loading, key naming
- Includes GistDropProvider usage examples

**Security Model**
- AES-256-GCM encryption with scrypt key derivation
- Secret GitHub Gist (not indexed)
- Out-of-band passphrase delivery
- Ephemeral: Gist deleted after use


 examples/generate-bootstrap-oneliner.ts            | 215 ++++++++++
 examples/gistdrop-full-automation.ts               | 110 ++++++
 examples/inject-bootstrap.ts                       |  87 +++++
 examples/test-bootstrap-delivery.ts                |  92 +++++
 .../implementation-journey-secrets-bootstrap.md    | 409 +++++++++++++++++++
 packages/providers/provider-gistdrop/package.json  |  32 ++
 packages/providers/provider-gistdrop/src/index.ts  |  22 ++
 .../providers/provider-gistdrop/src/provider.ts    | 435 +++++++++++++++++++++
 packages/providers/provider-gistdrop/tsconfig.json |  12 +
 pnpm-lock.yaml                                     | 155 ++++++--
 scripts/bootstrap.sh                               | 117 ++++++
 scripts/gist-drop-prepare.ts                       | 169 ++++++++
 scripts/gist-drop-receive.ts                       | 171 ++++++++
 13 files changed, 1983 insertions(+), 43 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/generate-bootstrap-oneliner.ts b/examples/generate-bootstrap-oneliner.ts
new file mode 100644
index 0000000..ef22f76
--- /dev/null
+++ b/examples/generate-bootstrap-oneliner.ts
@@ -0,0 +1,215 @@
+#!/usr/bin/env npx tsx
+/**
+ * Generate Bootstrap One-Liner
+ * 
+ * Uses GistDropProvider to create a satchel and bootstrap script,
+ * then outputs the one-liner command.
+ * 
+ * Usage: pnpm tsx examples/generate-bootstrap-oneliner.ts
+ */
+
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+import { Satchel } from '../packages/providers/provider-satchel/dist/satchel.js';
+import { randomBytes } from 'crypto';
+
+const BOOTSTRAP_SECRETS = ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'];
+const REPO = 'vanderstack/project-mset-01-client';
+const CLONE_PATH = '/root/project-mset-01-client';
+
+async function main() {
+    console.log('🔐 Generate Bootstrap One-Liner\n');
+    console.log('═'.repeat(60));
+
+    // Load vault
+    const vault = new VaultSecretProvider({ verbose: false });
+
+    const ghPat = (await vault.resolve('GH_PAT'))?.value;
+    if (!ghPat) {
+        console.error('❌ GH_PAT not found in vault');
+        process.exit(1);
+    }
+
+    // Collect secrets
+    const secretsMap: Record<string, string> = {};
+    for (const key of BOOTSTRAP_SECRETS) {
+        const res = await vault.resolve(key);
+        if (res?.value) secretsMap[key] = res.value;
+    }
+
+    // Generate passphrase
+    const passphrase = randomBytes(24).toString('base64');
+
+    // Create satchel
+    const satchel = await Satchel.create(passphrase, secretsMap);
+    const encryptedB64 = satchel.export().toString('base64');
+
+    // Generate bootstrap script
+    const bootstrapScript = generateBootstrapScript();
+
+    // Create gist
+    console.log('\n📤 Creating Gist...');
+    const response = await fetch('https://api.github.com/gists', {
+        method: 'POST',
+        headers: {
+            'Authorization': `Bearer ${ghPat}`,
+            'Accept': 'application/vnd.github+json',
+            'X-GitHub-Api-Version': '2022-11-28',
+            'Content-Type': 'application/json',
+        },
+        body: JSON.stringify({
+            description: `[MSET] Agent Bootstrap - ${new Date().toISOString()}`,
+            public: false,
+            files: {
+                'satchel.enc': { content: encryptedB64 },
+                'bootstrap.sh': { content: bootstrapScript },
+            },
+        }),
+    });
+
+    if (!response.ok) {
+        console.error(`❌ Failed to create gist: ${response.status}`);
+        process.exit(1);
+    }
+
+    const gist = await response.json() as {
+        id: string;
+        html_url: string;
+        files: Record<string, { raw_url: string }>;
+    };
+
+    const bootstrapUrl = gist.files['bootstrap.sh']?.raw_url;
+    const satchelUrl = gist.files['satchel.enc']?.raw_url;
+
+    // Update bootstrap script with satchel URL
+    await fetch(`https://api.github.com/gists/${gist.id}`, {
+        method: 'PATCH',
+        headers: {
+            'Authorization': `Bearer ${ghPat}`,
+            'Accept': 'application/vnd.github+json',
+            'X-GitHub-Api-Version': '2022-11-28',
+            'Content-Type': 'application/json',
+        },
+        body: JSON.stringify({
+            files: {
+                'bootstrap.sh': { content: generateBootstrapScript(satchelUrl) },
+            },
+        }),
+    });
+
+    // Get updated URL
+    const updatedGist = await fetch(`https://api.github.com/gists/${gist.id}`, {
+        headers: { 'Authorization': `Bearer ${ghPat}`, 'Accept': 'application/vnd.github+json' },
+    }).then(r => r.json()) as typeof gist;
+
+    const finalUrl = updatedGist.files['bootstrap.sh']?.raw_url;
+
+    console.log(`   ✅ Gist: ${gist.id}`);
+
+    // Output the one-liner
+    console.log('\n' + '═'.repeat(60));
+    console.log('✅ ONE-LINER READY');
+    console.log('═'.repeat(60));
+
+    console.log('\n📋 STEP 1: Set the passphrase (do this FIRST in the target):');
+    console.log(`\nexport PASSPHRASE="${passphrase}"\n`);
+
+    console.log('\n📋 STEP 2: Run the bootstrap (all-in-one):');
+    console.log(`\ncurl -sL '${finalUrl}' | bash\n`);
+
+    console.log('\n📋 COMBINED (if passphrase already set as $PASSPHRASE):');
+    console.log(`\ncurl -sL '${finalUrl}' | bash\n`);
+
+    console.log('\n🧹 CLEANUP (after successful bootstrap):');
+    console.log(`curl -X DELETE -H "Authorization: Bearer \\$GH_PAT" https://api.github.com/gists/${gist.id}`);
+
+    console.log('\n📖 View Gist:', gist.html_url);
+}
+
+function generateBootstrapScript(satchelUrl = 'SATCHEL_URL_PLACEHOLDER'): string {
+    return `#!/bin/bash
+# MSET 01 Client Bootstrap
+# Generated by generate-bootstrap-oneliner.ts
+# Requires: PASSPHRASE environment variable
+
+set -e
+
+SATCHEL_URL="${satchelUrl}"
+CLONE_PATH="${CLONE_PATH}"
+REPO="${REPO}"
+
+echo "🔓 MSET 01 Client Bootstrap"
+echo "════════════════════════════════════════════════════════════"
+
+if [ -z "$PASSPHRASE" ]; then
+    echo "❌ Error: PASSPHRASE not set. Run: export PASSPHRASE=\\"your-passphrase\\""
+    exit 1
+fi
+
+echo ""
+echo "📥 Downloading and decrypting satchel..."
+
+SECRETS=$(curl -sL "$SATCHEL_URL" | node -e '
+const crypto = require("crypto");
+let data = "";
+process.stdin.on("data", chunk => data += chunk);
+process.stdin.on("end", () => {
+    const buffer = Buffer.from(data.trim(), "base64");
+    const key = crypto.scryptSync(process.env.PASSPHRASE, "mset-agent-satchel", 32);
+    const iv = buffer.subarray(0, 16);
+    const authTag = buffer.subarray(16, 32);
+    const encrypted = buffer.subarray(32);
+    const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
+    decipher.setAuthTag(authTag);
+    const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
+    const secrets = JSON.parse(decrypted.toString());
+    for (const [k, v] of Object.entries(secrets)) {
+        console.log(\`export \${k}="\${String(v).replace(/"/g, "\\\\\\"")}"\\n\`);
+    }
+});
+')
+
+if [ -z "$SECRETS" ]; then
+    echo "❌ Failed to decrypt. Check passphrase."
+    exit 1
+fi
+
+eval "$SECRETS"
+echo "   ✅ Satchel decrypted"
+
+echo ""
+echo "📦 Cloning repository..."
+if [ -d "$CLONE_PATH/.git" ]; then
+    cd "$CLONE_PATH" && git pull
+else
+    git clone "https://\${GH_PAT}@github.com/$REPO.git" "$CLONE_PATH"
+fi
+echo "   ✅ Repo ready"
+
+if [ -n "$FLEET_SSH_PRIVATE_KEY" ]; then
+    echo ""
+    echo "🔑 Installing SSH key..."
+    mkdir -p ~/.ssh
+    echo "$FLEET_SSH_PRIVATE_KEY" > ~/.ssh/id_ed25519
+    chmod 600 ~/.ssh/id_ed25519
+    echo "   ✅ SSH key installed"
+fi
+
+echo ""
+echo "📦 Installing dependencies..."
+cd "$CLONE_PATH"
+if command -v pnpm &> /dev/null; then
+    pnpm install 2>/dev/null
+elif command -v npm &> /dev/null; then
+    npm install
+fi
+echo "   ✅ Done"
+
+echo ""
+echo "════════════════════════════════════════════════════════════"
+echo "✅ BOOTSTRAP COMPLETE"
+echo "════════════════════════════════════════════════════════════"
+echo "📍 01 Client: $CLONE_PATH"
+`;
+}
+
+main().catch(console.error);
diff --git a/examples/gistdrop-full-automation.ts b/examples/gistdrop-full-automation.ts
new file mode 100644
index 0000000..bd79287
--- /dev/null
+++ b/examples/gistdrop-full-automation.ts
@@ -0,0 +1,110 @@
+#!/usr/bin/env npx tsx
+/**
+ * Full Automation: Gist Drop Bootstrap to K3s Antigravity Pod
+ * 
+ * This demonstrates the complete Gist Drop pattern for the case study:
+ * 1. Creates encrypted satchel with GH_PAT and SSH key
+ * 2. Uploads to secret GitHub Gist  
+ * 3. Executes bootstrap in K3s pod via SSH chain
+ * 4. Cleans up the gist afterward
+ * 
+ * Usage: pnpm tsx examples/gistdrop-full-automation.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('🚀 Gist Drop Full Automation\n');
+    console.log('═'.repeat(60));
+    console.log('Case Study: Secrets Bootstrap to K3s Antigravity Pod');
+    console.log('═'.repeat(60));
+
+    // Load vault for configuration
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jb || !th) {
+        console.error('❌ Missing PROXMOX_HOST_1 or PROXMOX_HOST_2');
+        process.exit(1);
+    }
+
+    console.log(`\n📡 SSH Chain: local → ${jb} → ${th} → CT200 → K3s Pod`);
+
+    // Create SSH chain executor
+    const runHost = async (cmd: string) => {
+        return mset({ projectRoot })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    // Step 1: Get pod name
+    console.log('\n🔍 Step 1: Finding Antigravity pod...');
+    const podResult = await runHost('pct exec 200 -- /usr/local/bin/k3s kubectl get pods -n antigravity -o name');
+    if (!podResult.stdout?.trim()) {
+        console.error('❌ No pods found');
+        process.exit(1);
+    }
+    const podName = podResult.stdout.trim().split('\n')[0].replace('pod/', '');
+    console.log(`   ✅ Found: ${podName}`);
+
+    // Step 2: Import and use GistDropProvider
+    console.log('\n📦 Step 2: Loading GistDropProvider...');
+    const { GistDropProvider } = await import('../packages/providers/provider-gistdrop/dist/index.js');
+
+    // Create a simple context-less API
+    const gistDrop = GistDropProvider.createReal({} as any);
+
+    // Step 3: Deploy!
+    console.log('\n🚀 Step 3: Deploying via Gist Drop...');
+
+    const result = await gistDrop.deploy({
+        secrets: ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'],
+        podName,
+        namespace: 'antigravity',
+        description: '[MSET Case Study] Full Automation Demo',
+        executor: async (k8sCmd: string) => {
+            // Run via SSH chain: pct exec 200 -- <k8s command>
+            const fullCmd = `pct exec 200 -- ${k8sCmd}`;
+            console.log(`   Executing: ${fullCmd.substring(0, 80)}...`);
+            const res = await runHost(fullCmd);
+            return {
+                stdout: res.stdout ?? '',
+                stderr: res.stderr,
+                exitCode: res.exitCode,
+            };
+        },
+    });
+
+    // Step 4: Report results
+    console.log('\n' + '═'.repeat(60));
+    if (result.success) {
+        console.log('✅ BOOTSTRAP SUCCESSFUL!');
+        console.log('═'.repeat(60));
+        console.log('\n📝 Output:');
+        console.log(result.output);
+
+        // Cleanup gist
+        console.log('\n🧹 Cleaning up gist...');
+        await gistDrop.cleanup(result.gistId);
+        console.log(`   ✅ Deleted gist: ${result.gistId}`);
+    } else {
+        console.log('❌ BOOTSTRAP FAILED');
+        console.log('═'.repeat(60));
+        console.log('\n📝 Error:', result.error);
+        console.log('\n📝 Output:', result.output);
+        console.log('\n⚠️  Gist NOT deleted for debugging:', result.gistUrl);
+    }
+
+    console.log('\n📖 Case Study Complete!');
+}
+
+main().catch(console.error);
diff --git a/examples/inject-bootstrap.ts b/examples/inject-bootstrap.ts
new file mode 100644
index 0000000..3ae5832
--- /dev/null
+++ b/examples/inject-bootstrap.ts
@@ -0,0 +1,87 @@
+#!/usr/bin/env npx tsx
+/**
+ * Inject Boot Credentials into K3s Antigravity Pod
+ * 
+ * Uses proven SSH chain pattern: vault() -> ssh(PROXMOX_HOST_1) -> ssh(PROXMOX_HOST_2) -> pct exec 200
+ */
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const GIST_URL = process.env.GIST_URL;
+const PASSPHRASE = process.env.PASSPHRASE;
+
+async function main() {
+    console.log('🚀 Bootstrap Delivery to K3s Antigravity\n');
+    console.log('═'.repeat(60));
+
+    if (!GIST_URL || !PASSPHRASE) {
+        console.error('Usage: GIST_URL="..." PASSPHRASE="..." pnpm tsx examples/inject-bootstrap.ts');
+        process.exit(1);
+    }
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jb = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const th = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!jb || !th) {
+        console.error('❌ Missing PROXMOX_HOST_1 or PROXMOX_HOST_2 in vault');
+        process.exit(1);
+    }
+
+    console.log(`\n📡 SSH chain: local → ${jb} → ${th} → CT200`);
+
+    const runHost = async (cmd: string) => {
+        return mset({ projectRoot })
+            .vault()
+            .ssh(jb!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(th!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec(cmd);
+    };
+
+    // Step 1: Get pod name
+    console.log('\n1️⃣  Getting Antigravity pod...');
+    const podResult = await runHost('pct exec 200 -- /usr/local/bin/k3s kubectl get pods -n antigravity -o name');
+    console.log('   Raw output:', JSON.stringify(podResult.stdout));
+
+    if (!podResult.stdout?.trim()) {
+        console.error('   ❌ No pods found or empty response');
+        console.error('   stderr:', podResult.stderr);
+        process.exit(1);
+    }
+
+    const podName = podResult.stdout.trim().split('\n')[0];
+    console.log(`   ✅ Pod: ${podName}`);
+
+    // Step 2: Test satchel download
+    console.log('\n2️⃣  Testing satchel download...');
+    const curlCmd = `pct exec 200 -- /usr/local/bin/k3s kubectl exec -n antigravity ${podName} -- curl -sL '${GIST_URL}' | head -c 50`;
+    const curlResult = await runHost(curlCmd);
+    console.log(`   ✅ Downloaded: ${curlResult.stdout?.substring(0, 50)}...`);
+
+    // Step 3: Show manual injection commands
+    console.log('\n' + '═'.repeat(60));
+    console.log('✅ CONNECTION VERIFIED');
+    console.log('═'.repeat(60));
+    console.log(`
+To complete bootstrap manually:
+
+1. SSH into the chain:
+   ssh ${jb} -t 'ssh ${th} -t "pct enter 200"'
+
+2. Get into the pod:
+   k3s kubectl exec -it -n antigravity ${podName} -- bash
+
+3. Download and decrypt satchel:
+   curl -sL '${GIST_URL}' | base64 -d > /tmp/satchel.enc
+   # Use passphrase: ${PASSPHRASE}
+
+4. Or inject programmatically (future enhancement)
+`);
+}
+
+main().catch(console.error);
diff --git a/examples/test-bootstrap-delivery.ts b/examples/test-bootstrap-delivery.ts
new file mode 100644
index 0000000..4c1ece9
--- /dev/null
+++ b/examples/test-bootstrap-delivery.ts
@@ -0,0 +1,92 @@
+#!/usr/bin/env npx tsx
+/**
+ * Test Gist Drop Bootstrap Delivery
+ * 
+ * This script injects the bootstrap credentials into the K3s Antigravity pod.
+ */
+
+import { execSync } from 'child_process';
+import { readFileSync, writeFileSync } from 'fs';
+import { VaultSecretProvider } from '../packages/core/secrets/dist/providers/vault.js';
+
+const GIST_URL = process.env.GIST_URL;
+const PASSPHRASE = process.env.PASSPHRASE;
+
+async function main() {
+    console.log('🚀 Testing Gist Drop Bootstrap Delivery\n');
+    console.log('═'.repeat(60));
+
+    if (!GIST_URL || !PASSPHRASE) {
+        console.error('Usage: GIST_URL="..." PASSPHRASE="..." pnpm tsx examples/test-bootstrap-delivery.ts');
+        process.exit(1);
+    }
+
+    // Load SSH key from vault
+    const vault = new VaultSecretProvider({ verbose: false });
+    const sshKeyRes = await vault.resolve('FLEET_SSH_PRIVATE_KEY');
+    if (!sshKeyRes?.value) {
+        console.error('❌ FLEET_SSH_PRIVATE_KEY not found in vault');
+        process.exit(1);
+    }
+
+    // Write key to temp file
+    const keyPath = '/tmp/ssh_key_bootstrap';
+    writeFileSync(keyPath, sshKeyRes.value, { mode: 0o600 });
+
+    console.log('\n1️⃣  Getting Antigravity pod name...');
+
+    // Get pod via SSH chain
+    const sshCmd = `ssh -i ${keyPath} -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null root@proxmox-2 "pct exec 200 -- /usr/local/bin/k3s kubectl get pods -n antigravity -o name"`;
+
+    let podName: string;
+    try {
+        const result = execSync(sshCmd, { encoding: 'utf-8' });
+        podName = result.trim().split('\n')[0];  // e.g., "pod/antigravity-xxx"
+        console.log(`   ✅ Found pod: ${podName}`);
+    } catch (error) {
+        console.error(`   ❌ Failed to get pod: ${error}`);
+        process.exit(1);
+    }
+
+    console.log('\n2️⃣  Testing pod connectivity...');
+
+    const testCmd = `ssh -i ${keyPath} -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null root@proxmox-2 "pct exec 200 -- /usr/local/bin/k3s kubectl exec -n antigravity ${podName} -- echo 'Hello from K3s pod'"`;
+
+    try {
+        const result = execSync(testCmd, { encoding: 'utf-8' });
+        console.log(`   ✅ ${result.trim()}`);
+    } catch (error) {
+        console.error(`   ❌ Pod exec failed: ${error}`);
+        process.exit(1);
+    }
+
+    console.log('\n3️⃣  Injecting bootstrap credentials...');
+
```

</details>

---

### Commit: `9c4427c`

**Message**: checkpoint: Jules API investigation & provider-first bootstrap

```
Author: MSET Agent
Date: Mon Dec 22 09:54:42 2025 -0700

checkpoint: Jules API investigation & provider-first bootstrap

Session 2025-12-22:
- JulesClient ergonomic improvements (findBestSource, waitForAgentResponse)
- GistClient: Added readGist method
- AgentSatchel: Added exportToEnv, toRecord methods
- Created SatchelProvider for bootstrap workflows
- Extended ProxmoxProvider with verifyConnection
- Created agent-bootstrap.feature and bootstrap.steps.ts
- Deleted superseded one-off scripts
- Added session audit and retrospective docs


 docs/design/agent-observability-scenarios.md       | 118 ++++++
 docs/product_vision.md                             |  11 +
 ...retrospective_2025_12_22_jules_investigation.md |  62 ++++
 ...session_audit_2025_12_22_jules_investigation.md |  64 ++++
 packages/client-impl/bootstrap_dry_run.txt         |   8 +
 packages/client-impl/scripts/agent-bootstrap.ts    |  24 +-
 packages/client-impl/scripts/probe-activities.ts   |  60 +++
 packages/client-impl/scripts/probe-jules.ts        |  95 +++++
 packages/client-impl/scripts/verify-inspector.ts   |  70 ++++
 packages/client-impl/src/agent/gist-client.ts      |  52 +++
 packages/client-impl/src/agent/jules-client.ts     | 142 +++++++-
 packages/client-impl/src/agent/jules-inspector.ts  | 182 ++++++++++
 packages/client-impl/src/agent/satchel.ts          |  23 ++
 packages/client-impl/src/providers/index.ts        |   1 +
 .../client-impl/src/providers/proxmox-provider.ts  |  30 ++
 .../client-impl/src/providers/satchel-provider.ts  | 144 ++++++++
 .../tests/features/agent-bootstrap.feature         |  86 +++++
 .../tests/features/agent-orchestration.feature     |  87 ++++-
 .../features/real-agent-observability.feature      |  20 +
 .../tests/features/universal-glue.feature          |  46 +++
 .../step-definitions/agent-orchestration.steps.ts  | 402 +++++++++++++++++++--
 .../tests/step-definitions/bootstrap.steps.ts      | 269 ++++++++++++++
 .../real-agent-observability.steps.ts              | 126 +++++++
 .../tests/step-definitions/universal-glue.steps.ts | 170 +++++++++
 .../client-impl/tests/step-library/STEP_CATALOG.md |  87 +++++
 packages/client-impl/tests/step-library/index.ts   |   4 +
 .../client-impl/tests/step-library/jules-steps.ts  | 323 +++++++++++++++--
 packages/client-impl/tests/step-library/presets.ts |  26 ++
 28 files changed, 2649 insertions(+), 83 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/design/agent-observability-scenarios.md b/docs/design/agent-observability-scenarios.md
new file mode 100644
index 0000000..e470387
--- /dev/null
+++ b/docs/design/agent-observability-scenarios.md
@@ -0,0 +1,118 @@
+# Agent Observability Scenarios
+
+This document outlines 12 realistic "read-based" workflows for triaging and auditing AI agent sessions. These scenarios are designed to be "batteries included" functionality for the `JulesClient`.
+
+## Data Structure Analysis
+
+Based on API probing, the `JulesActivity` structure is polymorphic:
+
+```typescript
+interface JulesActivity {
+  name: string;
+  createTime: string;
+  originator: 'agent' | 'user' | 'system';
+  // Polymorphic content fields:
+  agentMessaged?: { agentMessage: string };
+  userMessaged?: { userMessage: string };
+  planCreated?: { plan: string };
+  toolCalled?: { tool: string, args: any };
+  // ... others likely exist
+}
+```
+
+## Scenarios
+
+### 1. Triage Failed Sessions
+**Goal**: Quickly identify why a session failed.
+**Workflow**:
+1.  List all sessions with `state: 'FAILED'`.
+2.  For each, fetch the last 5 activities.
+3.  Extract the final error message or the last agent message before failure.
+**Use Case**: Daily health check of automated pipelines.
+
+### 2. Audit Plan Rejections
+**Goal**: Understand why users are rejecting agent plans.
+**Workflow**:
+1.  List sessions where a `planCreated` activity is immediately followed by a `userMessaged` activity (instead of `planApproved`).
+2.  Extract the user's feedback message.
+**Use Case**: Improving prompt engineering or agent instructions.
+
+### 3. Session Duration Analysis
+**Goal**: Identify slow or stuck sessions.
+**Workflow**:
+1.  List all `COMPLETED` sessions.
+2.  Calculate duration (`updateTime` - `createTime`).
+3.  Flag sessions exceeding a threshold (e.g., > 30 mins).
+**Use Case**: Performance monitoring and cost control.
+
+### 4. Code Change Audit
+**Goal**: Review all code modifications made by agents across the organization.
+**Workflow**:
+1.  Scan all sessions for `codeChanged` or `pullRequestCreated` activities.
+2.  Aggregate diffs or PR links.
+3.  Group by repository.
+**Use Case**: Security and quality compliance reviews.
+
+### 5. Prompt Effectiveness Tracking
+**Goal**: Correlate initial prompts with success rates.
+**Workflow**:
+1.  Extract `prompt` from all sessions.
+2.  Correlate with `state` (`COMPLETED` vs `FAILED`).
+3.  Cluster similar prompts to find patterns of failure.
+**Use Case**: Optimizing standard operating procedures (SOPs).
+
+### 6. "Apology" Detector (Agent Behavior)
+**Goal**: Detect when the agent is struggling or hallucinating.
+**Workflow**:
+1.  Scan `agentMessaged` content for keywords like "I apologize", "I made a mistake", "Correction".
+2.  Calculate "apology rate" per session.
+**Use Case**: Identifying complex tasks that confuse the model.
+
+### 7. Tool Usage Statistics
+**Goal**: See which tools are most/least used.
+**Workflow**:
+1.  Count occurrences of `toolCalled` activities.
+2.  Group by tool name.
+**Use Case**: Deprecating unused tools or optimizing popular ones.
+
+### 8. Stalled Session Cleanup
+**Goal**: Find "zombie" sessions that are `ACTIVE` but abandoned.
+**Workflow**:
+1.  List `ACTIVE` sessions.
+2.  Check `updateTime`.
+3.  Flag if no activity for > 24 hours.
+**Use Case**: Resource cleanup and noise reduction.
+
+### 9. High-Interaction Sessions (Human-in-the-Loop)
+**Goal**: Identify tasks requiring heavy human guidance.
+**Workflow**:
+1.  Count `userMessaged` activities per session.
+2.  Sort by count descending.
+**Use Case**: Identifying candidates for better automation or clearer prompts.
+
+### 10. Multi-Session Regression Check
+**Goal**: Compare two sessions for the same task to see if behavior changed.
+**Workflow**:
+1.  Select two sessions with similar prompts.
+2.  Compare the sequence of tool calls and plan steps.
+3.  Highlight deviations.
+**Use Case**: Testing new model versions or system prompts.
+
+### 11. Sensitive Data Scan
+**Goal**: Ensure no secrets were leaked in chat.
+**Workflow**:
+1.  Scan all `agentMessaged` and `userMessaged` content.
+2.  Regex match for potential secrets (API keys, passwords).
+**Use Case**: Security compliance.
+
+### 12. Cost/Token Estimation
+**Goal**: Estimate resource consumption.
+**Workflow**:
+1.  Count total activities per session.
+2.  Estimate token count based on message length.
+3.  Aggregate by user or repository.
+**Use Case**: Budgeting and quota management.
+
+## Implementation Plan
+
+We will implement a `JulesInspector` class that wraps `JulesClient` and provides these high-level analysis methods.
diff --git a/docs/product_vision.md b/docs/product_vision.md
index f106169..22b8cd1 100644
--- a/docs/product_vision.md
+++ b/docs/product_vision.md
@@ -71,6 +71,17 @@ Just as DefinitelyTyped allows the community to type the untyped web, Project-MS
 - **Community Providers**: Users implement providers for their specific needs and share them.
 - **Compiler-Checked Compatibility**: If a provider requires `linux:alpine`, the compiler prevents it from running on `linux:debian`.
 
+### 6. Universal Glue (The Mod Builder)
+
+**Embeddable orchestration that runs *within* your existing tools.**
+
+Project-MSET 01 isn't just a standalone CLI—it's designed to be embedded:
+- **Run inside Ansible playbooks**: Python can invoke Node, and the client can be compiled to run anywhere.
+- **Supplement, don't supplant**: Enhance your existing playbooks with introspection and context they couldn't have otherwise.
+- **Universal mod builder**: Like modding platforms that enhance games without replacing them, we enhance your IaC tools without replacing them.
+
+The "white glove experience": if we can introspect and build a remediation plan, we will. Your existing tools execute; we provide the intelligence about *what actually needs to happen*.
+
 
 ## Use Cases
 
diff --git a/docs/retrospective_2025_12_22_jules_investigation.md b/docs/retrospective_2025_12_22_jules_investigation.md
new file mode 100644
index 0000000..f11a913
--- /dev/null
+++ b/docs/retrospective_2025_12_22_jules_investigation.md
@@ -0,0 +1,62 @@
+# Retrospective - 2025-12-22 (Jules API & Provider Architecture)
+
+## What Went Well ✅
+
+### 1. Successful API Reverse Engineering
+- Identified correct Jules API structure through iterative testing
+- Created working `createSession` implementation
+- Verified 3 successful session creations
+
+### 2. Provider-First Approach Adopted
+- User feedback led to better architecture
+- Converted one-off scripts to reusable providers
+- Applied Boy Scout principle throughout
+
+### 3. Clean Incremental Progress
+- Each phase built on the previous
+- Maintained working state throughout
+- Good use of dry-run for safe testing
+
+## What Could Be Improved 🔄
+
+### 1. Initial API Investigation
+- Could have searched for documentation first
+- Spent time on trial-and-error when docs might have helped
+
+### 2. Test Runner Configuration
+- `bootstrap.steps.ts` uses wrong pattern (`@cucumber/cucumber` vs `jest-cucumber`)
+- Should have checked existing tests first
+
+### 3. Script Cleanup Timing
+- Created scripts, then deleted them
+- Could have gone directly to provider pattern
+
+## Action Items for Next Session 📋
+
+1. **Fix `bootstrap.steps.ts`**: Convert to `jest-cucumber` pattern
+2. **Run bootstrap tests**: Verify all scenarios pass
+3. **Real API test**: Consider live Gist + Proxmox test with safeguards
+4. **Document providers**: Add JSDoc to new provider methods
+
+## Technical Insights 💡
+
+### Jules API Structure
+```typescript
+POST /v1alpha/sessions
+{
+  prompt: "...",
+  sourceContext: {
+    source: "sources/github/owner/repo",
+    githubRepoContext: { startingBranch: "master" }
+  }
+}
+```
+
+### Provider Pattern Benefits
+- Composable: Chain providers together
+- Testable: Mock via `dryRun` flag
+- Reusable: No duplication across scripts
+- Typed: Full TypeScript support
+
+## Session Rating: ⭐⭐⭐⭐ (4/5)
+Good progress on API investigation and architecture improvements. Minor deduction for test configuration oversight.
diff --git a/docs/session_audit_2025_12_22_jules_investigation.md b/docs/session_audit_2025_12_22_jules_investigation.md
new file mode 100644
index 0000000..a375d20
--- /dev/null
+++ b/docs/session_audit_2025_12_22_jules_investigation.md
@@ -0,0 +1,64 @@
+# Session Audit - 2025-12-22 (Jules API Investigation & Provider Refactoring)
+
+## Session Overview
+- **Date**: 2025-12-22
+- **Duration**: ~2 hours
+- **Primary Objective**: Investigate Jules API and implement provider-first bootstrap architecture
+
+## Work Completed
+
+### Phase 1: Jules API Investigation & Hello World
+1. **Problem**: 404/400 errors during session creation
+2. **Resolution**: Reverse-engineered correct API structure:
+   - Endpoint: `POST /v1alpha/sessions`
+   - Payload: `sourceContext` with `source` + `githubRepoContext`
+3. **Verification**: 3 sessions successfully created and observed
+
+### Phase 2: JulesClient Ergonomic Improvements
+- Added `findBestSource()` - Auto-discover valid sources
+- Added `waitForAgentResponse()` - Built-in polling
+- Updated `JulesSession` interface with `sourceContext`
+- Cleaned up experimental scripts
+
+### Phase 3: Provider-First Bootstrap Architecture
+- **Extended `GistClient`**: Added `readGist(urlOrId, filename?)`
+- **Extended `AgentSatchel`**: Added `toRecord()`, `exportToEnv()`
+- **Created `SatchelProvider`**: Clean provider interface for bootstrap
+- **Extended `ProxmoxProvider`**: Added `verifyConnection(host, token)`
+- **Created Gherkin tests**: `agent-bootstrap.feature` + `bootstrap.steps.ts`
+- **Deleted**: Superseded scripts (`upload-satchel.ts`, `verify-homelab-access.ts`)
+
+## Files Modified/Created
+
+### Modified
+- `src/agent/jules-client.ts` - Ergonomic improvements
+- `src/agent/gist-client.ts` - Added `readGist`
+- `src/agent/satchel.ts` - Added `exportToEnv`, `toRecord`
+- `src/providers/proxmox-provider.ts` - Added `verifyConnection`
+- `src/providers/index.ts` - Exported `SatchelProvider`
+- `scripts/agent-bootstrap.ts` - Uses satchel's `exportToEnv`
+
+### Created
+- `src/providers/satchel-provider.ts`
+- `tests/features/agent-bootstrap.feature`
+- `tests/step-definitions/bootstrap.steps.ts`
+
+### Deleted
+- `scripts/hello-world-agent.ts`
+- `scripts/find-active-sources.ts`
+- `scripts/inspect-recent-sessions.ts`
+- `scripts/upload-satchel.ts`
+- `scripts/verify-homelab-access.ts`
+- `scripts/verify-jules-ergonomics.ts`
+- Various `*.txt` output files
+
+## Key Learnings
+1. Jules API is alpha-quality and requires `githubRepoContext` alongside `source`
+2. Session creation returns immediately; agent processing is async
+3. Provider pattern is superior to one-off scripts for maintainability
+4. Boy Scout principle improves codebase incrementally
+
+## Remaining Work
+- Finalize `bootstrap.steps.ts` to use `jest-cucumber` pattern
+- Run and verify all bootstrap tests
+- Real Gist integration test (when ready)
diff --git a/packages/client-impl/bootstrap_dry_run.txt b/packages/client-impl/bootstrap_dry_run.txt
new file mode 100644
index 0000000..ccb26e6
--- /dev/null
+++ b/packages/client-impl/bootstrap_dry_run.txt
@@ -0,0 +1,8 @@
+
+═══════════════════════════════════════════════════════
+           AGENT BOOTSTRAP - Project MSET 01           
+═══════════════════════════════════════════════════════
+
+[2025-12-22T16:25:40.332Z] ℹ️  Running in DRY RUN mode - no actual changes will be made
+[2025-12-22T16:25:40.333Z] ❌ Satchel not found at /config/Antigravity/project-mset-01-client/packages/client-impl/agent-satchel.enc
+[2025-12-22T16:25:40.334Z] ❌ Provide SATCHEL_URL env var to download it, or ensure file exists.
diff --git a/packages/client-impl/scripts/agent-bootstrap.ts b/packages/client-impl/scripts/agent-bootstrap.ts
index 7c0bb76..1768b74 100644
--- a/packages/client-impl/scripts/agent-bootstrap.ts
+++ b/packages/client-impl/scripts/agent-bootstrap.ts
@@ -73,7 +73,23 @@ async function downloadSatchel(url: string, dest: string): Promise<void> {
 
     try {
         execSync(`curl -fsSL "${url}" -o "${dest}"`, { stdio: 'inherit' });
-        logSuccess('Satchel downloaded');
+
+        // Verify file is not empty and looks like JSON
+        const content = fs.readFileSync(dest, 'utf8');
+        if (!content || content.trim().length === 0) {
+            throw new Error('Downloaded file is empty');
+        }
+        try {
+            JSON.parse(content);
+        } catch {
+            // Check if it looks like HTML (common mistake with Gist URLs)
+            if (content.includes('<!DOCTYPE html>') || content.includes('<html')) {
+                throw new Error('Downloaded file appears to be HTML. Make sure to use the "Raw" Gist URL.');
+            }
+            throw new Error('Downloaded file is not valid JSON');
+        }
+
+        logSuccess('Satchel downloaded and verified');
     } catch (error: any) {
         throw new Error(`Failed to download satchel: ${error.message}`);
     }
@@ -240,6 +256,12 @@ async function main(): Promise<void> {
     try {
         satchel = await AgentSatchel.unlock(satchelPath, SATCHEL_PASSPHRASE);
         logSuccess(`Satchel unlocked (${satchel.keys().length} secrets available)`);
+
+        // Export secrets to .env for subsequent scripts (using provider method)
+        log('Exporting secrets to .env...');
+        await satchel.exportToEnv('.env');
+        logSuccess('.env file created with unlocked secrets');
+
     } catch (err: any) {
         logError(`Failed to unlock satchel: ${err.message}`);
         process.exit(1);
diff --git a/packages/client-impl/scripts/probe-activities.ts b/packages/client-impl/scripts/probe-activities.ts
new file mode 100644
index 0000000..cbd065b
--- /dev/null
+++ b/packages/client-impl/scripts/probe-activities.ts
@@ -0,0 +1,60 @@
+#!/usr/bin/env npx ts-node
+/**
+ * Probe Jules Activities
+ * 
+ * Fetches activities for a specific session to understand the data structure
+ * for designing observability scenarios.
+ */
+
+import { JulesClient } from '../src/agent/jules-client';
+import { VaultManager } from '../src/secrets/vault-manager';
+import { asSecret } from '../src/types/secret';
+import * as path from 'path';
+
+async function main() {
+    console.log('🔍 Probing Jules Activities...\n');
+
+    // 1. Setup Client
+    const vault = VaultManager.getInstance({
+        projectRoot: path.resolve(__dirname, '../../..')
+    });
+
+    let apiKey = vault.getSecret('JULES_API_KEY');
+    if (!apiKey) {
+        const envKey = process.env.JULES_API_KEY;
+        if (!envKey) throw new Error('JULES_API_KEY not found');
+        apiKey = asSecret(envKey);
+    }
+
+    const client = new JulesClient({
+        apiKey: apiKey,
+        dryRun: false,
+        verbose: true
+    });
+
+    // 2. Get Activities for a known session
+    const sessionName = 'sessions/7922011033612249679';
+
+    console.log(`Fetching activities for ${sessionName}...`);
+
+    try {
+        const activities = await client.listActivities(sessionName);
+        console.log(`\nFound ${activities.length} activities.`);
+
+        if (activities.length > 0) {
+            console.log('--- RAW SAMPLE ---');
+            // Log the first activity in full detail
+            console.log(JSON.stringify(activities[0], null, 2));
+
+            // Also log keys of the first activity to see what's available
+            console.log('\nKeys:', Object.keys(activities[0]));
+        } else {
+            console.log('No activities found.');
+        }
+
+    } catch (error: any) {
+        console.error('Error:', error.message);
+    }
+}
+
+main().catch(console.error);
diff --git a/packages/client-impl/scripts/probe-jules.ts b/packages/client-impl/scripts/probe-jules.ts
new file mode 100644
index 0000000..3e6efe8
--- /dev/null
+++ b/packages/client-impl/scripts/probe-jules.ts
@@ -0,0 +1,95 @@
+#!/usr/bin/env npx ts-node
+/**
+ * Probe Jules API
+ * 
+ * This script connects to the real Jules API using credentials from the vault
+ * and lists available sources and sessions. This data is used to configure
+ * real integration tests.
+ * 
+ * Usage:
+ *   npx ts-node scripts/probe-jules.ts
+ */
+
+import { JulesClient } from '../src/agent/jules-client';
+import { VaultManager } from '../src/secrets/vault-manager';
+import { asSecret } from '../src/types/secret';
+import * as path from 'path';
+
+async function main() {
+    console.log('🔍 Probing Jules API for sample data...\n');
+
+    // 1. Get API Key from Vault
+    console.log('1. Resolving credentials...');
+    const vault = VaultManager.getInstance({
+        projectRoot: path.resolve(__dirname, '../../..')
+    });
+
+    let apiKey = vault.getSecret('JULES_API_KEY');
+
+    if (!apiKey) {
+        console.warn('⚠️  JULES_API_KEY not found in vault.');
+        console.log('   Available keys:', vault.listSecrets().map(s => s.key).join(', '));
+
+        // Fallback to env
+        const envKey = process.env.JULES_API_KEY;
+        if (!envKey) {
+            console.error('❌ JULES_API_KEY not found in vault or environment.');
+            process.exit(1);
+        }
+        apiKey = asSecret(envKey);
+        console.log('   Using JULES_API_KEY from environment.');
+    } else {
+        console.log('   ✅ Resolved JULES_API_KEY from vault.');
+    }
+
+    // 2. Initialize Client
+    const client = new JulesClient({
+        apiKey: apiKey!,
+        dryRun: false, // REAL API CALLS
+        verbose: true
+    });
+
+    // 3. List Sources
+    console.log('\n2. Listing Sources...');
+    try {
+        const sources = await client.listSources();
+        console.log(`   Found ${sources.length} sources:`);
+        sources.forEach(s => {
+            console.log(`   - ${s.displayName || s.name} (ID: ${s.id})`);
+        });
+
+        if (sources.length > 0) {
+            // 4. List Sessions for the first source
+            const firstSource = sources[0];
+            const sourceId = firstSource.name.replace('sources/', '');
+
+            console.log(`\n3. Listing Sessions for ${firstSource.displayName}...`);
+            const sessions = await client.listSessions(sourceId);
+            console.log(`   Found ${sessions.length} sessions:`);
+            sessions.slice(0, 5).forEach(s => {
+                console.log(`   - ${s.name} [${s.state}]`);
+                if (s.title) console.log(`     Title: ${s.title}`);
+            });
+
+            if (sessions.length > 5) {
+                console.log(`     ... and ${sessions.length - 5} more`);
+            }
+        }
+
+        // 5. List All Sessions (Global)
+        console.log('\n4. Listing All Sessions (Global)...');
+        const allSessions = await client.listAllSessions({ pageSize: 5 });
+        console.log(`   Found ${allSessions.sessions.length} recent sessions (global):`);
+        allSessions.sessions.forEach(s => {
+            console.log(`   - ${s.name} [${s.state}]`);
+        });
+
+    } catch (error: any) {
+        console.error('\n❌ API Error:', error.message);
```

</details>

---

### Commit: `86f1eab`

**Message**: feat: Implemented Gist Drop bootstrap pattern

```
Author: MSET Agent
Date: Sun Dec 21 17:27:43 2025 -0700

feat: Implemented Gist Drop bootstrap pattern

- Added GistClient for managing secret gists
- Updated AgentOrchestrator to upload satchel to Gist
- Updated agent-bootstrap.ts to download satchel from URL
- Updated Gherkin tests with 2 new scenarios (20 total)
- Verified all tests pass in dry-run mode


 docs/research/agent-orchestration-vision.md        |  35 +++++--
 packages/client-impl/scripts/agent-bootstrap.ts    |  50 ++++++++--
 packages/client-impl/src/agent/gist-client.ts      | 107 +++++++++++++++++++++
 packages/client-impl/src/agent/orchestrator.ts     |  58 +++++++++--
 .../tests/features/agent-orchestration.feature     |  35 +++++--
 .../step-definitions/agent-orchestration.steps.ts  | 102 +++++++++++++++++---
 6 files changed, 344 insertions(+), 43 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/agent-orchestration-vision.md b/docs/research/agent-orchestration-vision.md
index 80fa3d3..1695ba1 100644
--- a/docs/research/agent-orchestration-vision.md
+++ b/docs/research/agent-orchestration-vision.md
@@ -241,6 +241,27 @@ Feature: AI Agent Orchestration
 
 ## Security Model
 
+### 2. The "Gist Drop" Bootstrap Pattern
+
+To solve the "Chicken and Egg" problem of agent bootstrapping (agent needs secrets to clone repo, but secrets are in the repo), we utilize **Secret GitHub Gists** as a neutral, ephemeral drop zone.
+
+1.  **Orchestrator**:
+    *   Generates ephemeral secrets (Tailscale key, GitHub PAT).
+    *   Creates encrypted `satchel.enc`.
+    *   Uploads `satchel.enc` to a **Secret Gist**.
+    *   Dispatches task to Jules with `GIST_URL` and `SATCHEL_PASSPHRASE`.
+2.  **Agent (Jules)**:
+    *   Downloads satchel from `GIST_URL`.
+    *   Unlocks satchel using `SATCHEL_PASSPHRASE`.
+    *   Uses decrypted GitHub PAT to clone the private repository.
+    *   Uses decrypted Tailscale key to join the private network.
+3.  **Cleanup**:
+    *   Orchestrator deletes the Gist immediately after bootstrap (or on timeout).
+
+This pattern requires **zero pre-provisioning** of the agent. It leverages the public internet for delivery, relying on AES-256 encryption and the obscurity of Secret Gist URLs for security.
+
+### 3. The "Satchel" (Encrypted Context)
+
 ### Defense in Depth
 
 | Layer | Protection |
@@ -284,14 +305,14 @@ Feature: AI Agent Orchestration
 - [ ] CLI tool: `pnpm satchel:create --passphrase --secrets`
 - [ ] Gherkin tests for satchel encryption/decryption
 
-### Phase 2: Agent Bootstrap (Week 2)
-
-- [ ] Create `agent:bootstrap` npm script
-- [ ] Tailscale join logic with ephemeral keys
-- [ ] Connectivity verification to internal hosts
-- [ ] E2E test: ephemeral LXC → bootstrap → verify
+### Phase 2: The "Gist Drop" & Tailscale Integration
+- [ ] **Gist Client**: Implement `GistClient` to create/delete secret gists.
+- [ ] **Orchestrator Update**: Update `AgentOrchestrator` to use Gist Drop pattern.
+- [ ] **Bootstrap Script**: Update `agent-bootstrap.ts` to download from URL.
+- [ ] **Tailscale Client**: Implement ephemeral key generation (Completed).
+- [ ] **E2E Test**: Verify full flow with Gist + Tailscale + Jules.
 
-### Phase 3: Jules API Integration (Week 3)
+### Phase 3: Safety Systems (Guardrails)
 
 - [ ] Research Jules API capabilities and limitations
 - [ ] Implement `JulesClient` wrapper
diff --git a/packages/client-impl/scripts/agent-bootstrap.ts b/packages/client-impl/scripts/agent-bootstrap.ts
index b14a41c..7c0bb76 100644
--- a/packages/client-impl/scripts/agent-bootstrap.ts
+++ b/packages/client-impl/scripts/agent-bootstrap.ts
@@ -3,21 +3,23 @@
  * Agent Bootstrap Script
  * 
  * This script is run by AI agents (like Jules) to:
- * 1. Unlock the passphrase-protected satchel
- * 2. Extract the Tailscale auth key
- * 3. Join the tailnet
- * 4. Verify connectivity
+ * 1. Download the satchel from Gist (if SATCHEL_URL provided)
+ * 2. Unlock the passphrase-protected satchel
+ * 3. Extract the Tailscale auth key
+ * 4. Join the tailnet
+ * 5. Verify connectivity
  * 
  * Usage:
- *   SATCHEL_PASSPHRASE="your-passphrase" npx ts-node scripts/agent-bootstrap.ts
+ *   SATCHEL_PASSPHRASE="your-passphrase" SATCHEL_URL="https://gist..." npx ts-node scripts/agent-bootstrap.ts
  * 
  * Required environment variables:
  *   SATCHEL_PASSPHRASE - Passphrase to unlock the agent satchel
  * 
  * Optional environment variables:
+ *   SATCHEL_URL - URL to download the satchel from (e.g. Secret Gist raw URL)
  *   SATCHEL_PATH - Path to satchel file (default: ./agent-satchel.enc)
  *   TAILSCALE_HOSTNAME - Hostname for this agent (default: auto-generated)
- *   DRY_RUN - Set to "1" to skip actual Tailscale operations
+ *   DRY_RUN - Set to "1" to skip actual Tailscale/Network operations
  */
 
 import * as path from 'path';
@@ -28,6 +30,7 @@ import { AgentSatchel } from '../src/agent/satchel';
 // ==================== Configuration ====================
 
 const SATCHEL_PATH = process.env.SATCHEL_PATH || './agent-satchel.enc';
+const SATCHEL_URL = process.env.SATCHEL_URL;
 const SATCHEL_PASSPHRASE = process.env.SATCHEL_PASSPHRASE;
 const TAILSCALE_HOSTNAME = process.env.TAILSCALE_HOSTNAME || `agent-${Date.now()}`;
 const DRY_RUN = process.env.DRY_RUN === '1';
@@ -49,7 +52,32 @@ function logSuccess(message: string): void {
     console.log(`[${timestamp}] ✅ ${message}`);
 }
 
-// ==================== Tailscale Operations ====================
+// ==================== Operations ====================
+
+async function downloadSatchel(url: string, dest: string): Promise<void> {
+    log(`Downloading satchel from ${url}...`);
+
+    if (DRY_RUN) {
+        log('[DRY RUN] Would download satchel');
+        // If file doesn't exist, create a dummy one for testing flow
+        if (!fs.existsSync(dest)) {
+            log('[DRY RUN] Creating dummy satchel for testing');
+            const dummy = AgentSatchel.create({
+                passphrase: SATCHEL_PASSPHRASE || 'test',
+                secrets: { TAILSCALE_AUTHKEY: 'tskey-mock' }
+            });
+            await dummy.save(dest);
+        }
+        return;
+    }
+
+    try {
+        execSync(`curl -fsSL "${url}" -o "${dest}"`, { stdio: 'inherit' });
+        logSuccess('Satchel downloaded');
+    } catch (error: any) {
+        throw new Error(`Failed to download satchel: ${error.message}`);
+    }
+}
 
 async function installTailscale(): Promise<void> {
     log('Checking if Tailscale is installed...');
@@ -192,10 +220,16 @@ async function main(): Promise<void> {
         process.exit(1);
     }
 
-    // Step 2: Locate satchel
+    // Step 2: Locate or Download satchel
     const satchelPath = path.resolve(SATCHEL_PATH);
+
+    if (SATCHEL_URL) {
+        await downloadSatchel(SATCHEL_URL, satchelPath);
+    }
+
     if (!fs.existsSync(satchelPath)) {
         logError(`Satchel not found at ${satchelPath}`);
+        logError('Provide SATCHEL_URL env var to download it, or ensure file exists.');
         process.exit(1);
     }
     log(`Satchel found: ${satchelPath}`);
diff --git a/packages/client-impl/src/agent/gist-client.ts b/packages/client-impl/src/agent/gist-client.ts
new file mode 100644
index 0000000..7277879
--- /dev/null
+++ b/packages/client-impl/src/agent/gist-client.ts
@@ -0,0 +1,107 @@
+/**
+ * Gist Client
+ * 
+ * Handles creation and deletion of GitHub Gists.
+ * Used for the "Gist Drop" agent bootstrap pattern.
+ */
+
+export interface GistClientOptions {
+    githubToken: string;
+    dryRun?: boolean;
+    verbose?: boolean;
+}
+
+export interface GistFile {
+    content: string;
+}
+
+export interface CreateGistRequest {
+    files: Record<string, GistFile>;
+    description?: string;
+    public?: boolean; // Should be false for secret gists
+}
+
+export interface Gist {
+    id: string;
+    html_url: string;
+    files: Record<string, { raw_url: string }>;
+}
+
+export class GistClient {
+    private token: string;
+    private dryRun: boolean;
+    private verbose: boolean;
+
+    constructor(options: GistClientOptions) {
+        this.token = options.githubToken;
+        this.dryRun = options.dryRun ?? false;
+        this.verbose = options.verbose ?? false;
+    }
+
+    private log(message: string): void {
+        if (this.verbose) {
+            console.log(`[GistClient] ${message}`);
+        }
+    }
+
+    /**
+     * Create a new Gist.
+     */
+    async createGist(request: CreateGistRequest): Promise<Gist> {
+        this.log(`Creating ${request.public ? 'public' : 'secret'} gist...`);
+
+        if (this.dryRun) {
+            this.log('[DRY RUN] Would create gist');
+            return {
+                id: 'mock-gist-id',
+                html_url: 'https://gist.github.com/mock-gist-id',
+                files: Object.keys(request.files).reduce((acc, filename) => ({
+                    ...acc,
+                    [filename]: { raw_url: `https://gist.githubusercontent.com/mock/${filename}` }
+                }), {})
+            };
+        }
+
+        const response = await fetch('https://api.github.com/gists', {
+            method: 'POST',
+            headers: {
+                'Authorization': `token ${this.token}`,
+                'Accept': 'application/vnd.github.v3+json',
+                'Content-Type': 'application/json'
+            },
+            body: JSON.stringify(request)
+        });
+
+        if (!response.ok) {
+            const error = await response.text();
+            throw new Error(`Failed to create gist: ${response.status} ${error}`);
+        }
+
+        return response.json() as Promise<Gist>;
+    }
+
+    /**
+     * Delete a Gist.
+     */
+    async deleteGist(id: string): Promise<void> {
+        this.log(`Deleting gist ${id}...`);
+
+        if (this.dryRun) {
+            this.log('[DRY RUN] Would delete gist');
+            return;
+        }
+
+        const response = await fetch(`https://api.github.com/gists/${id}`, {
+            method: 'DELETE',
+            headers: {
+                'Authorization': `token ${this.token}`,
+                'Accept': 'application/vnd.github.v3+json'
+            }
+        });
+
+        if (!response.ok && response.status !== 404) {
+            const error = await response.text();
+            throw new Error(`Failed to delete gist: ${response.status} ${error}`);
+        }
+    }
+}
diff --git a/packages/client-impl/src/agent/orchestrator.ts b/packages/client-impl/src/agent/orchestrator.ts
index 6f16e73..ab193c2 100644
--- a/packages/client-impl/src/agent/orchestrator.ts
+++ b/packages/client-impl/src/agent/orchestrator.ts
@@ -2,19 +2,22 @@
  * Agent Orchestrator
  * 
  * High-level API for orchestrating AI agents.
- * Coordinates satchel creation, Jules API, and Tailscale.
+ * Coordinates satchel creation, Jules API, Tailscale, and Gist Drop.
  */
 
 import * as crypto from 'crypto';
+import * as fs from 'fs/promises';
 import { AgentSatchel } from './satchel';
 import { JulesClient, JulesSession, JulesActivity } from './jules-client';
 import { TailscaleClient, TailscaleAuthKey } from './tailscale-client';
+import { GistClient } from './gist-client';
 
 // ==================== Types ====================
 
 export interface AgentOrchestrationConfig {
     julesApiKey: string;
     tailscaleApiKey: string;
+    githubToken: string;
     repository: string;
     dryRun?: boolean;
     verbose?: boolean;
@@ -27,6 +30,8 @@ export interface AgentTask {
     satchelPath: string;
     passphrase: string;
     tailscaleKey: TailscaleAuthKey;
+    gistId?: string;
+    gistUrl?: string;
     session?: JulesSession;
     status: 'preparing' | 'dispatched' | 'running' | 'completed' | 'failed' | 'cleaned_up';
 }
@@ -43,6 +48,7 @@ export interface AgentTaskResult {
 export class AgentOrchestrator {
     private jules: JulesClient;
     private tailscale: TailscaleClient;
+    private gist: GistClient;
     private repository: string;
     private dryRun: boolean;
     private verbose: boolean;
@@ -63,6 +69,12 @@ export class AgentOrchestrator {
             dryRun: this.dryRun,
             verbose: this.verbose
         });
+
+        this.gist = new GistClient({
+            githubToken: config.githubToken,
+            dryRun: this.dryRun,
+            verbose: this.verbose
+        });
     }
 
     private log(message: string): void {
@@ -90,7 +102,8 @@ export class AgentOrchestrator {
      * 
      * 1. Generate ephemeral Tailscale key
      * 2. Create satchel with passphrase
-     * 3. Return task object (not yet dispatched)
+     * 3. Upload satchel to Secret Gist
+     * 4. Return task object (not yet dispatched)
      */
     async prepareTask(
         description: string,
@@ -129,6 +142,20 @@ export class AgentOrchestrator {
         const satchelPath = `/tmp/agent-satchel-${taskId}.enc`;
         await satchel.save(satchelPath);
 
+        // Upload to Gist
+        this.log('Uploading satchel to Secret Gist...');
+        const satchelContent = await fs.readFile(satchelPath, 'utf8');
+        const gist = await this.gist.createGist({
+            files: {
+                'agent-satchel.enc': { content: satchelContent }
+            },
+            description: `Agent Satchel for ${taskId}`,
+            public: false // Secret Gist
+        });
+
+        const gistUrl = gist.files['agent-satchel.enc'].raw_url;
+        this.log(`Satchel uploaded to ${gistUrl}`);
+
         const task: AgentTask = {
             id: taskId,
             description,
@@ -136,6 +163,8 @@ export class AgentOrchestrator {
             satchelPath,
             passphrase,
             tailscaleKey,
+            gistId: gist.id,
+            gistUrl,
             status: 'preparing'
         };
 
@@ -147,7 +176,7 @@ export class AgentOrchestrator {
      * Dispatch a prepared task to Jules.
      * 
      * 1. Create Jules session
-     * 2. Provide satchel passphrase via environment
+     * 2. Provide satchel URL and passphrase via environment
      * 3. Return updated task with session info
      */
     async dispatchTask(task: AgentTask): Promise<AgentTask> {
@@ -166,7 +195,9 @@ export class AgentOrchestrator {
 ## Task: ${task.description}
 
 ### Bootstrap Instructions
-1. Set environment variable: SATCHEL_PASSPHRASE="${task.passphrase}"
+1. Set environment variables:
+   - SATCHEL_URL="${task.gistUrl}"
+   - SATCHEL_PASSPHRASE="${task.passphrase}"
 2. Run: npm run agent:bootstrap
 3. Verify Tailscale connectivity
 
@@ -224,21 +255,30 @@ Report results and any errors encountered.
      * Clean up after a task.
      * 
      * 1. Remove satchel file
-     * 2. Revoke Tailscale key (if still valid)
-     * 3. Delete agent branch
+     * 2. Delete Gist
+     * 3. Revoke Tailscale key
      */
     async cleanupTask(task: AgentTask): Promise<void> {
         this.log(`Cleaning up task ${task.id}...`);
 
-        // Remove satchel file
+        // Remove local satchel file
         try {
-            const fs = await import('fs/promises');
             await fs.unlink(task.satchelPath);
-            this.log('Removed satchel file');
+            this.log('Removed local satchel file');
         } catch {
             // File may already be gone
         }
 
+        // Delete Gist
+        if (task.gistId) {
+            try {
+                await this.gist.deleteGist(task.gistId);
+                this.log('Deleted Secret Gist');
+            } catch (e: any) {
+                this.log(`Failed to delete Gist: ${e.message}`);
+            }
+        }
+
         // Revoke Tailscale key
         try {
             await this.tailscale.revokeAuthKey(task.tailscaleKey.id);
diff --git a/packages/client-impl/tests/features/agent-orchestration.feature b/packages/client-impl/tests/features/agent-orchestration.feature
index 80f3313..6ac977e 100644
--- a/packages/client-impl/tests/features/agent-orchestration.feature
+++ b/packages/client-impl/tests/features/agent-orchestration.feature
@@ -101,35 +101,56 @@ Feature: Agent Orchestration
     Then I should receive activity history
     And activities should include agent and user actions
 
-  # ==================== Phase 4: Orchestrator ====================
+  # ==================== Phase 4: Gist Drop ====================
+
+  @agent @gist @mocked
+  Scenario: Gist client creates secret gist
+    Given a GistClient in dry-run mode
+    When I create a secret gist with content "test-content"
+    Then I should receive a gist object
+    And the gist should be secret
+    And the gist should have a raw URL
+
+  @agent @gist @mocked
+  Scenario: Gist client deletes gist
+    Given a GistClient in dry-run mode
+    And an existing gist ID "test-gist-id"
+    When I delete the gist
+    Then the deletion should be successful
+
+  # ==================== Phase 5: Orchestrator ====================
 
   @agent @orchestrator @mocked
-  Scenario: Orchestrator prepares agent task
+  Scenario: Orchestrator prepares agent task with Gist Drop
     Given an AgentOrchestrator in dry-run mode
     When I prepare a task with description "Run tests"
     Then I should receive a task object
     And the task should have a unique ID
     And the task should have a generated passphrase
     And the task should have an ephemeral Tailscale key
+    And the task should have a Gist URL
+    And the satchel should be uploaded to Gist
 
   @agent @orchestrator @mocked
-  Scenario: Orchestrator dispatches task to Jules
+  Scenario: Orchestrator dispatches task to Jules with Gist URL
     Given an AgentOrchestrator in dry-run mode
-    And a prepared task
+    And a prepared task with Gist URL
     When I dispatch the task
     Then the task should have status "dispatched"
     And the task should have a Jules session
+    And the prompt should include the Gist URL
 
   @agent @orchestrator @mocked
-  Scenario: Orchestrator cleans up after task
+  Scenario: Orchestrator cleans up Gist after task
     Given an AgentOrchestrator in dry-run mode
-    And a completed task
+    And a completed task with Gist ID
     When I cleanup the task
     Then the satchel file should be removed
+    And the Gist should be deleted
     And the Tailscale key should be revoked
     And the task should have status "cleaned_up"
 
-  # ==================== Phase 5: Real API Integration ====================
+  # ==================== Phase 6: Real API Integration ====================
 
   @agent @jules @real
   Scenario: Connect to Jules API with real credentials
diff --git a/packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts b/packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts
index 81bc539..cac2a39 100644
--- a/packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts
+++ b/packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts
@@ -1,7 +1,7 @@
 /**
  * Agent Orchestration Step Definitions
  * 
- * Tests for passphrase satchel, Tailscale integration, and Jules API.
+ * Tests for passphrase satchel, Tailscale integration, Jules API, and Gist Drop.
  */
 
 import { loadFeature, defineFeature } from 'jest-cucumber';
@@ -9,6 +9,7 @@ import { AgentSatchel } from '../../src/agent/satchel';
 import { JulesClient, JulesSession, JulesActivity } from '../../src/agent/jules-client';
 import { TailscaleClient, TailscaleAuthKey, TailscaleDevice } from '../../src/agent/tailscale-client';
 import { AgentOrchestrator, AgentTask, AgentTaskResult } from '../../src/agent/orchestrator';
```

</details>

---

### Commit: `d07d327`

**Message**: feat: Agent bootstrap and orchestration scripts

```
Author: MSET Agent
Date: Sun Dec 21 16:45:51 2025 -0700

feat: Agent bootstrap and orchestration scripts

Complete agent orchestration module:
- agent-bootstrap.ts: Unlocks satchel, installs Tailscale, joins tailnet
- create-satchel.ts: Creates encrypted satchel from vault secrets
- orchestrator.ts: High-level AgentOrchestrator class
  - prepareTask(): Generate ephemeral key, create satchel
  - dispatchTask(): Send to Jules with bootstrap instructions
  - monitorTask(): Wait for completion
  - cleanupTask(): Revoke keys, delete files
  - runTask(): Full E2E flow

Added npm scripts:
- agent:bootstrap
- satchel:create
- secret:add

Agent orchestration tests: 5/5 passing


 packages/client-impl/package.json               |   5 +-
 packages/client-impl/scripts/agent-bootstrap.ts | 248 ++++++++++++++++++++
 packages/client-impl/scripts/create-satchel.ts  | 143 ++++++++++++
 packages/client-impl/src/agent/index.ts         |   6 +
 packages/client-impl/src/agent/orchestrator.ts  | 294 ++++++++++++++++++++++++
 5 files changed, 695 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/package.json b/packages/client-impl/package.json
index 5777227..41abd47 100644
--- a/packages/client-impl/package.json
+++ b/packages/client-impl/package.json
@@ -7,7 +7,10 @@
     "scripts": {
         "build": "tsc",
         "lint": "eslint src/**/*.ts",
-        "test": "jest"
+        "test": "jest",
+        "agent:bootstrap": "npx ts-node scripts/agent-bootstrap.ts",
+        "satchel:create": "npx ts-node scripts/create-satchel.ts",
+        "secret:add": "npx ts-node scripts/add-secret.ts"
     },
     "keywords": [
         "proxmox",
diff --git a/packages/client-impl/scripts/agent-bootstrap.ts b/packages/client-impl/scripts/agent-bootstrap.ts
new file mode 100644
index 0000000..b14a41c
--- /dev/null
+++ b/packages/client-impl/scripts/agent-bootstrap.ts
@@ -0,0 +1,248 @@
+#!/usr/bin/env npx ts-node
+/**
+ * Agent Bootstrap Script
+ * 
+ * This script is run by AI agents (like Jules) to:
+ * 1. Unlock the passphrase-protected satchel
+ * 2. Extract the Tailscale auth key
+ * 3. Join the tailnet
+ * 4. Verify connectivity
+ * 
+ * Usage:
+ *   SATCHEL_PASSPHRASE="your-passphrase" npx ts-node scripts/agent-bootstrap.ts
+ * 
+ * Required environment variables:
+ *   SATCHEL_PASSPHRASE - Passphrase to unlock the agent satchel
+ * 
+ * Optional environment variables:
+ *   SATCHEL_PATH - Path to satchel file (default: ./agent-satchel.enc)
+ *   TAILSCALE_HOSTNAME - Hostname for this agent (default: auto-generated)
+ *   DRY_RUN - Set to "1" to skip actual Tailscale operations
+ */
+
+import * as path from 'path';
+import * as fs from 'fs';
+import { execSync, exec } from 'child_process';
+import { AgentSatchel } from '../src/agent/satchel';
+
+// ==================== Configuration ====================
+
+const SATCHEL_PATH = process.env.SATCHEL_PATH || './agent-satchel.enc';
+const SATCHEL_PASSPHRASE = process.env.SATCHEL_PASSPHRASE;
+const TAILSCALE_HOSTNAME = process.env.TAILSCALE_HOSTNAME || `agent-${Date.now()}`;
+const DRY_RUN = process.env.DRY_RUN === '1';
+
+// ==================== Logging ====================
+
+function log(message: string): void {
+    const timestamp = new Date().toISOString();
+    console.log(`[${timestamp}] ${message}`);
+}
+
+function logError(message: string): void {
+    const timestamp = new Date().toISOString();
+    console.error(`[${timestamp}] ❌ ${message}`);
+}
+
+function logSuccess(message: string): void {
+    const timestamp = new Date().toISOString();
+    console.log(`[${timestamp}] ✅ ${message}`);
+}
+
+// ==================== Tailscale Operations ====================
+
+async function installTailscale(): Promise<void> {
+    log('Checking if Tailscale is installed...');
+
+    try {
+        execSync('which tailscale', { stdio: 'pipe' });
+        log('Tailscale is already installed');
+        return;
+    } catch {
+        log('Tailscale not found, installing...');
+    }
+
+    if (DRY_RUN) {
+        log('[DRY RUN] Would install Tailscale');
+        return;
+    }
+
+    // Detect OS and install appropriately
+    const os = detectOS();
+
+    if (os === 'alpine') {
+        execSync('apk add --no-cache tailscale', { stdio: 'inherit' });
+    } else if (os === 'debian' || os === 'ubuntu') {
+        execSync('curl -fsSL https://tailscale.com/install.sh | sh', { stdio: 'inherit' });
+    } else {
+        throw new Error(`Unsupported OS for Tailscale installation: ${os}`);
+    }
+
+    logSuccess('Tailscale installed');
+}
+
+function detectOS(): string {
+    try {
+        const osRelease = fs.readFileSync('/etc/os-release', 'utf8');
+        if (osRelease.includes('Alpine')) return 'alpine';
+        if (osRelease.includes('Debian')) return 'debian';
+        if (osRelease.includes('Ubuntu')) return 'ubuntu';
+        return 'unknown';
+    } catch {
+        return 'unknown';
+    }
+}
+
+async function startTailscaled(): Promise<void> {
+    log('Starting tailscaled daemon...');
+
+    if (DRY_RUN) {
+        log('[DRY RUN] Would start tailscaled');
+        return;
+    }
+
+    try {
+        // Check if already running
+        execSync('pgrep tailscaled', { stdio: 'pipe' });
+        log('tailscaled is already running');
+        return;
+    } catch {
+        // Not running, start it
+    }
+
+    // Start in userspace networking mode (for containers)
+    exec('tailscaled --tun=userspace-networking --socket=/tmp/tailscaled.sock &', (err) => {
+        if (err) {
+            logError(`Failed to start tailscaled: ${err.message}`);
+        }
+    });
+
+    // Wait for socket to appear
+    for (let i = 0; i < 10; i++) {
+        await sleep(1000);
+        if (fs.existsSync('/tmp/tailscaled.sock')) {
+            logSuccess('tailscaled started');
+            return;
+        }
+    }
+
+    throw new Error('tailscaled failed to start');
+}
+
+async function joinTailnet(authKey: string): Promise<void> {
+    log(`Joining tailnet as ${TAILSCALE_HOSTNAME}...`);
+
+    if (DRY_RUN) {
+        log('[DRY RUN] Would join tailnet');
+        return;
+    }
+
+    const command = [
+        'tailscale up',
+        `--authkey=${authKey}`,
+        `--hostname=${TAILSCALE_HOSTNAME}`,
+        '--accept-routes',
+        '--socket=/tmp/tailscaled.sock'
+    ].join(' ');
+
+    execSync(command, { stdio: 'inherit' });
+    logSuccess(`Joined tailnet as ${TAILSCALE_HOSTNAME}`);
+}
+
+async function verifyConnectivity(): Promise<void> {
+    log('Verifying tailnet connectivity...');
+
+    if (DRY_RUN) {
+        log('[DRY RUN] Would verify connectivity');
+        return;
+    }
+
+    // Get Tailscale IP
+    const status = execSync('tailscale status --json --socket=/tmp/tailscaled.sock', { encoding: 'utf8' });
+    const statusJson = JSON.parse(status);
+
+    log(`Tailscale IP: ${statusJson.Self?.TailscaleIPs?.[0] || 'unknown'}`);
+    log(`Hostname: ${statusJson.Self?.HostName || 'unknown'}`);
+
+    logSuccess('Connectivity verified');
+}
+
+// ==================== Utilities ====================
+
+function sleep(ms: number): Promise<void> {
+    return new Promise(resolve => setTimeout(resolve, ms));
+}
+
+// ==================== Main ====================
+
+async function main(): Promise<void> {
+    console.log('');
+    console.log('═══════════════════════════════════════════════════════');
+    console.log('           AGENT BOOTSTRAP - Project MSET 01           ');
+    console.log('═══════════════════════════════════════════════════════');
+    console.log('');
+
+    if (DRY_RUN) {
+        log('ℹ️  Running in DRY RUN mode - no actual changes will be made');
+    }
+
+    // Step 1: Validate environment
+    if (!SATCHEL_PASSPHRASE) {
+        logError('SATCHEL_PASSPHRASE environment variable is required');
+        process.exit(1);
+    }
+
+    // Step 2: Locate satchel
+    const satchelPath = path.resolve(SATCHEL_PATH);
+    if (!fs.existsSync(satchelPath)) {
+        logError(`Satchel not found at ${satchelPath}`);
+        process.exit(1);
+    }
+    log(`Satchel found: ${satchelPath}`);
+
+    // Step 3: Unlock satchel
+    log('Unlocking agent satchel...');
+    let satchel: AgentSatchel;
+    try {
+        satchel = await AgentSatchel.unlock(satchelPath, SATCHEL_PASSPHRASE);
+        logSuccess(`Satchel unlocked (${satchel.keys().length} secrets available)`);
+    } catch (err: any) {
+        logError(`Failed to unlock satchel: ${err.message}`);
+        process.exit(1);
+    }
+
+    // Step 4: Extract Tailscale auth key
+    const tailscaleKey = satchel.get('TAILSCALE_AUTHKEY');
+    if (!tailscaleKey) {
+        logError('TAILSCALE_AUTHKEY not found in satchel');
+        process.exit(1);
+    }
+    log('Tailscale auth key extracted from satchel');
+
+    // Step 5: Install Tailscale if needed
+    await installTailscale();
+
+    // Step 6: Start tailscaled
+    await startTailscaled();
+
+    // Step 7: Join tailnet
+    await joinTailnet(tailscaleKey);
+
+    // Step 8: Verify connectivity
+    await verifyConnectivity();
+
+    // Done!
+    console.log('');
+    console.log('═══════════════════════════════════════════════════════');
+    logSuccess('AGENT BOOTSTRAP COMPLETE');
+    console.log('═══════════════════════════════════════════════════════');
+    console.log('');
+
+    // Report available secrets (without values)
+    log(`Available secrets: ${satchel.keys().join(', ')}`);
+}
+
+main().catch((err) => {
+    logError(`Bootstrap failed: ${err.message}`);
+    process.exit(1);
+});
diff --git a/packages/client-impl/scripts/create-satchel.ts b/packages/client-impl/scripts/create-satchel.ts
new file mode 100644
index 0000000..818623d
--- /dev/null
+++ b/packages/client-impl/scripts/create-satchel.ts
@@ -0,0 +1,143 @@
+#!/usr/bin/env npx ts-node
+/**
+ * Create Agent Satchel
+ * 
+ * Creates an encrypted satchel for agent use.
+ * 
+ * Usage:
+ *   npx ts-node scripts/create-satchel.ts --passphrase "secret" --secrets TAILSCALE_AUTHKEY
+ *   
+ * Options:
+ *   --passphrase  The passphrase to encrypt the satchel
+ *   --secrets     Comma-separated list of secret keys to include from vault
+ *   --output      Output path (default: ./agent-satchel.enc)
+ *   --tags        Comma-separated tags for the satchel
+ */
+
+import * as path from 'path';
+import * as fs from 'fs';
+import { AgentSatchel } from '../src/agent/satchel';
+import { VaultManager } from '../src/secrets/vault-manager';
+
+// ==================== Argument Parsing ====================
+
+function parseArgs(): {
+    passphrase: string;
+    secrets: string[];
+    output: string;
+    tags: string[];
+} {
+    const args = process.argv.slice(2);
+    let passphrase = '';
+    let secrets: string[] = [];
+    let output = './agent-satchel.enc';
+    let tags: string[] = [];
+
+    for (let i = 0; i < args.length; i++) {
+        switch (args[i]) {
+            case '--passphrase':
+            case '-p':
+                passphrase = args[++i];
+                break;
+            case '--secrets':
+            case '-s':
+                secrets = args[++i].split(',').map(s => s.trim());
+                break;
+            case '--output':
+            case '-o':
+                output = args[++i];
+                break;
+            case '--tags':
+            case '-t':
+                tags = args[++i].split(',').map(s => s.trim());
+                break;
+        }
+    }
+
+    return { passphrase, secrets, output, tags };
+}
+
+// ==================== Main ====================
+
+async function main(): Promise<void> {
+    console.log('');
+    console.log('═══════════════════════════════════════════════════════');
+    console.log('           CREATE AGENT SATCHEL                         ');
+    console.log('═══════════════════════════════════════════════════════');
+    console.log('');
+
+    const options = parseArgs();
+
+    // Validate
+    if (!options.passphrase) {
+        console.error('❌ --passphrase is required');
+        console.log('');
+        console.log('Usage:');
+        console.log('  npx ts-node scripts/create-satchel.ts --passphrase "secret" --secrets TAILSCALE_AUTHKEY');
+        process.exit(1);
+    }
+
+    if (options.secrets.length === 0) {
+        console.error('❌ --secrets is required');
+        process.exit(1);
+    }
+
+    // Initialize vault
+    const projectRoot = path.resolve(__dirname, '../../..');
+    let vault: VaultManager;
+    try {
+        VaultManager.reset();
+        vault = VaultManager.getInstance({
+            vaultPath: path.join(projectRoot, 'secrets.enc.json'),
+            keyPath: path.join(projectRoot, '.mset.key'),
+            verbose: false
+        });
+    } catch (err: any) {
+        console.error(`❌ Failed to initialize vault: ${err.message}`);
+        process.exit(1);
+    }
+
+    // Extract secrets from vault
+    console.log(`📦 Extracting ${options.secrets.length} secret(s) from vault...`);
+    const extractedSecrets: Record<string, string> = {};
+
+    for (const key of options.secrets) {
+        const value = vault.getSecret(key);
+        if (!value) {
+            console.error(`❌ Secret "${key}" not found in vault`);
+            process.exit(1);
+        }
+        extractedSecrets[key] = value;
+        console.log(`   ✓ ${key}`);
+    }
+
+    // Create satchel
+    console.log('');
+    console.log('🔐 Creating encrypted satchel...');
+    const satchel = AgentSatchel.create({
+        passphrase: options.passphrase,
+        secrets: extractedSecrets,
+        tags: options.tags.length > 0 ? options.tags : ['agent']
+    });
+
+    // Save satchel
+    const outputPath = path.resolve(options.output);
+    await satchel.save(outputPath);
+
+    console.log('');
+    console.log('═══════════════════════════════════════════════════════');
+    console.log('✅ SATCHEL CREATED SUCCESSFULLY');
+    console.log('═══════════════════════════════════════════════════════');
+    console.log('');
+    console.log(`   📁 Path: ${outputPath}`);
+    console.log(`   🔑 Secrets: ${options.secrets.join(', ')}`);
+    console.log(`   🏷️  Tags: ${options.tags.length > 0 ? options.tags.join(', ') : 'agent'}`);
+    console.log('');
+    console.log('⚠️  Remember: Share the passphrase securely out-of-band!');
+    console.log('');
+}
+
+main().catch((err) => {
+    console.error(`❌ Failed: ${err.message}`);
+    process.exit(1);
+});
diff --git a/packages/client-impl/src/agent/index.ts b/packages/client-impl/src/agent/index.ts
index 6b9aa09..25f5378 100644
--- a/packages/client-impl/src/agent/index.ts
+++ b/packages/client-impl/src/agent/index.ts
@@ -19,3 +19,9 @@ export {
     TailscaleAuthKey,
     TailscaleDevice
 } from './tailscale-client';
+export {
+    AgentOrchestrator,
+    AgentOrchestrationConfig,
+    AgentTask,
+    AgentTaskResult
+} from './orchestrator';
diff --git a/packages/client-impl/src/agent/orchestrator.ts b/packages/client-impl/src/agent/orchestrator.ts
new file mode 100644
index 0000000..6f16e73
--- /dev/null
+++ b/packages/client-impl/src/agent/orchestrator.ts
@@ -0,0 +1,294 @@
+/**
+ * Agent Orchestrator
+ * 
+ * High-level API for orchestrating AI agents.
+ * Coordinates satchel creation, Jules API, and Tailscale.
+ */
+
+import * as crypto from 'crypto';
+import { AgentSatchel } from './satchel';
+import { JulesClient, JulesSession, JulesActivity } from './jules-client';
+import { TailscaleClient, TailscaleAuthKey } from './tailscale-client';
+
+// ==================== Types ====================
+
+export interface AgentOrchestrationConfig {
+    julesApiKey: string;
+    tailscaleApiKey: string;
+    repository: string;
+    dryRun?: boolean;
+    verbose?: boolean;
+}
+
+export interface AgentTask {
+    id: string;
+    description: string;
+    branch: string;
+    satchelPath: string;
+    passphrase: string;
+    tailscaleKey: TailscaleAuthKey;
+    session?: JulesSession;
+    status: 'preparing' | 'dispatched' | 'running' | 'completed' | 'failed' | 'cleaned_up';
+}
+
+export interface AgentTaskResult {
+    success: boolean;
+    task: AgentTask;
+    activities: JulesActivity[];
+    error?: string;
+}
+
+// ==================== Orchestrator ====================
+
+export class AgentOrchestrator {
+    private jules: JulesClient;
+    private tailscale: TailscaleClient;
+    private repository: string;
+    private dryRun: boolean;
+    private verbose: boolean;
+
+    constructor(config: AgentOrchestrationConfig) {
+        this.repository = config.repository;
+        this.dryRun = config.dryRun ?? false;
+        this.verbose = config.verbose ?? false;
+
+        this.jules = new JulesClient({
+            apiKey: config.julesApiKey,
+            dryRun: this.dryRun,
+            verbose: this.verbose
+        });
+
+        this.tailscale = new TailscaleClient({
```

</details>

---

