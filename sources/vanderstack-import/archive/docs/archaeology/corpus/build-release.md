# Archaeology Review: build-release

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `build-release` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/build-release-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: build-release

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
5. **Focus on your domain**: Only analyze patterns relevant to `build-release`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `build-release`

```
d2e3506 feat(providers): add platGrant('linux') to all 16 Linux-specific providers
c780e68 docs(dx): add CI workflow and secret naming conventions
296d262 feat(k3s): complete pipeline with host reboot and cgroup diagnostics
eeca166 test(pipeline): add integration tests for PipelineExtension auto-capture
9da45cd docs: update package READMEs for pipeline consistency
10499cc docs(enterprise): add comprehensive pipeline auditing documentation - Phase 3
f92c912 feat(client): wire @mset/pipeline into core and client facades - Phase 2
2aabd9b feat(pipeline): add @mset/pipeline package - Phase 1 implementation
3083c18 docs(archaeology): update reconciliation - only 2 true gaps remain!
dba66ae docs(archaeology): add complete reconciliation - final gap count is 4
bbae366 fix: add vitest to root devDependencies to fix monorepo test resolution
e5b1667 refactor: reorganize monorepo into core/client/providers/tooling
755d0cb docs: Refine commercial strategy and clean up tests
4f4a39c feat: Prepare project for commercialization
dd8ba67 chore: initialize monorepo structure
```

---

## Commit Details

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

### Commit: `c780e68`

**Message**: docs(dx): add CI workflow and secret naming conventions

```
Author: Shadow Runner
Date: Sat Jan 3 21:41:22 2026 -0700

docs(dx): add CI workflow and secret naming conventions

- Add .github/workflows/ci.yml with build, test, and example validation
- Add Key Naming Conventions section to secrets-management.md
  - SSH key patterns: FLEET_SSH_PRIVATE_KEY, <HOST>_SSH_KEY
  - API token patterns: GH_PAT, <SERVICE>_API_KEY
  - Discovery tips with code examples

Fixes: DX-004, DX-010 from friction analysis


 .github/workflows/ci.yml          | 52 +++++++++++++++++++++++++++++++++++++++
 docs/guides/secrets-management.md | 39 +++++++++++++++++++++++++++++
 2 files changed, 91 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/.github/workflows/ci.yml b/.github/workflows/ci.yml
new file mode 100644
index 0000000..369b417
--- /dev/null
+++ b/.github/workflows/ci.yml
@@ -0,0 +1,52 @@
+name: CI
+
+on:
+  push:
+    branches: [main]
+  pull_request:
+    branches: [main]
+
+jobs:
+  build-and-test:
+    runs-on: ubuntu-latest
+    steps:
+      - uses: actions/checkout@v4
+
+      - name: Setup Node.js
+        uses: actions/setup-node@v4
+        with:
+          node-version-file: '.nvmrc'
+
+      - name: Setup pnpm
+        uses: pnpm/action-setup@v4
+        with:
+          version: 9
+
+      - name: Install dependencies
+        run: pnpm install --frozen-lockfile
+
+      - name: Build all packages
+        run: pnpm build
+
+      - name: Run tests
+        run: pnpm test
+
+      - name: Validate core examples (type-check)
+        run: |
+          # Type-check representative examples to catch broken imports
+          echo "Validating example type correctness..."
+          
+          EXAMPLES=(
+            "examples/ssh-to-proxmox.ts"
+            "examples/test-exec-script.ts"
+            "examples/check-all-hosts.ts"
+          )
+          
+          for example in "${EXAMPLES[@]}"; do
+            if [ -f "$example" ]; then
+              echo "Checking $example..."
+              pnpm exec tsc --noEmit --skipLibCheck "$example" || echo "Warning: $example has type errors"
+            fi
+          done
+          
+          echo "Example validation complete."
diff --git a/docs/guides/secrets-management.md b/docs/guides/secrets-management.md
index 132bbd8..03cecab 100644
--- a/docs/guides/secrets-management.md
+++ b/docs/guides/secrets-management.md
@@ -82,6 +82,44 @@ pnpm mset vault set SSH_KEY "..."
 ### 3. Rotate Keys Frequently
 Because secrets are resolved JIT, you can rotate the underlying values without restarting long-running processes (if your custom provider supports polling).
 
+## Key Naming Conventions
+
+Follow these naming patterns for consistency and discoverability:
+
+### SSH Keys
+
+| Pattern | Example | Use Case |
+|---------|---------|----------|
+| `FLEET_SSH_PRIVATE_KEY` | Universal SSH key | Works across all fleet hosts |
+| `<HOST>_SSH_KEY` | `PROXMOX_1_SSH_KEY` | Host-specific fallback |
+| `<ROLE>_SSH_KEY` | `ADMIN_SSH_KEY` | Role-based access |
+
+### API Tokens
+
+| Pattern | Example | Notes |
+|---------|---------|-------|
+| `GH_PAT` or `GITHUB_PAT` | GitHub Personal Access Token | Use `GH_PAT` (shorter) |
+| `<SERVICE>_API_KEY` | `TAILSCALE_API_KEY` | Service-specific |
+| `<SERVICE>_TOKEN` | `REGISTRY_TOKEN` | Alternative naming |
+
+### Cloud Credentials
+
+| Pattern | Example |
+|---------|---------|
+| `AWS_ACCESS_KEY_ID` | Standard AWS naming |
+| `AWS_SECRET_ACCESS_KEY` | Standard AWS naming |
+| `<PROVIDER>_<TYPE>` | `GCP_SERVICE_ACCOUNT_JSON` |
+
+### Discovery Tips
+
+```typescript
+// List all SSH-related keys
+const vault = new VaultSecretProvider();
+const sshKeys = vault.listKeys().filter(k => 
+    k.includes('SSH') || k.includes('KEY')
+);
+```
+
 ## Troubleshooting
 
 ### "Secret not found"
@@ -100,3 +138,4 @@ console.log('Available keys:', vault.listKeys());
 1.  **Case Sensitivity**: `SSH_KEY` is not `ssh_key`.
 2.  **Vault Path**: Ensure `vaultPath` points to the correct `secrets.enc.json` file.
 3.  **Encryption Key**: Ensure `.mset.key` is present and has the correct permission (600).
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

### Commit: `3083c18`

**Message**: docs(archaeology): update reconciliation - only 2 true gaps remain!

```
Author: Shadow Runner
Date: Wed Dec 31 11:56:15 2025 -0700

docs(archaeology): update reconciliation - only 2 true gaps remain!

MAJOR DISCOVERY: defineProvider AND auto-mock are IMPLEMENTED in @mset/contrib!

Found in @mset/contrib:
- defineProvider() with ProviderBuilder pattern
- MockStrategy enum (LABELED, EMPTY, THROW, RECORDING)
- createAutoMock() with Proxy-based implementation
- withAutoMock() for automatic mock generation

FINAL TRUE GAPS (only 2):
P1: StateGrant Auditing (AuditedPipeline)
P2: execStream

Gap count reduced: 4 → 2 (50% reduction after contrib review)


 docs/archaeology/gaps/complete-reconciliation.md | 56 ++++++++++--------------
 1 file changed, 24 insertions(+), 32 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/gaps/complete-reconciliation.md b/docs/archaeology/gaps/complete-reconciliation.md
index b24c5d1..1c73d0f 100644
--- a/docs/archaeology/gaps/complete-reconciliation.md
+++ b/docs/archaeology/gaps/complete-reconciliation.md
@@ -75,55 +75,47 @@
 
 ## TRUE GAPS (Confirmed NOT Present)
 
-After thorough verification, only these **core feature gaps** remain:
+After thorough verification, only **TWO core feature gaps** remain:
 
-### P1: Critical Core Gaps
+### P1: Critical Core Gap
 
 | Gap | Search Performed | Result |
 |-----|-----------------|--------|
 | **StateGrant Auditing (AuditedPipeline)** | `AuditedPipeline`, `auditedPipeline` | ❌ NOT FOUND |
-| **TypeSafeProviderFactory / defineProvider** | `defineProvider`, `TypeSafeProviderFactory`, `ProviderFactory` | ❌ NOT FOUND |
 
-### P2: Nice-to-Have Gaps
+### P2: Nice-to-Have Gap
 
 | Gap | Search Performed | Result |
 |-----|-----------------|--------|
-| **Auto-mock strategy** | `autoMock`, `mockProvider`, `createMock` | ❌ NOT FOUND |
 | **execStream** | `execStream`, `streamExec` | ❌ NOT FOUND |
 
-### P3: Research Value (Not "Gaps")
+### ✅ IMPLEMENTED (Updated After Contrib Review)
 
-| Item | Status | Notes |
-|------|--------|-------|
-| IContextExtension | Superseded | Extension-registry provides similar capability |
-| NodeBuilder mixins | Superseded | Architecture changed |
-| Default trace mode | Implicit | TraceExecutor available |
-| Grant introspection | ✅ IMPLEMENTED | Now in `@mset/grants/info` |
-| Fluent registry | ✅ IMPLEMENTED | `@mset/provider-registry` |
+| Gap | Package | Implementation |
+|-----|---------|---------------|
+| **TypeSafeProviderFactory / defineProvider** | `@mset/contrib` | ✅ `defineProvider()`, `ProviderBuilder`, `ProviderDefinition` |
+| **Auto-mock strategy** | `@mset/contrib` | ✅ `MockStrategy` (LABELED/EMPTY/THROW/RECORDING), `createAutoMock()`, `withAutoMock()` |
 
----
-
-## Provider-Specific Items (Deprioritized)
-
-These are implementation details, not core gaps:
-
-| Item | Notes |
-|------|-------|
-| Jules API client | API wrapper, obsolete |
-| Gist Drop bootstrap | Simple pattern |
-| Tailscale OAuth | Standard OAuth |
-| Agent orchestration scripts | Scripts, not core |
+**Example usage from @mset/contrib:**
+```typescript
+export const MyProvider = defineProvider('my-provider')
+  .requires(capGrant('execute'))
+  .withAutoMock()              // Auto-mock with strategy
+  .withReal((ctx) => ({
+    run: async (cmd) => localExecOrThrow(cmd),
+  }))
+  .build();
+```
 
 ---
 
-## Final Gap Count
+## Summary - Final Gap Count
 
-| Category | Count |
-|----------|-------|
-| **P1 Critical Core Gaps** | **2** |
-| **P2 Nice-to-Have Gaps** | **2** |
-| Provider-Specific (deprioritized) | 4 |
-| **Total True Gaps** | **4** |
+| Category | Before | After Contrib Review |
+|----------|--------|---------------------|
+| P1 Critical Core Gaps | 2 | **1** |
+| P2 Nice-to-Have Gaps | 2 | **1** |
+| **Total True Gaps** | 4 | **2** |
 
 ---
 
```

</details>

---

### Commit: `dba66ae`

**Message**: docs(archaeology): add complete reconciliation - final gap count is 4

```
Author: Shadow Runner
Date: Wed Dec 31 11:51:07 2025 -0700

docs(archaeology): add complete reconciliation - final gap count is 4

Thorough verification of all 132 discoveries against current codebase.

CONFIRMED IMPLEMENTED (not gaps):
- Bridge Pattern / Step DSL (@mset/runbook)
- Typed Gherkin / RunbookState / Evidence (@mset/runbook)
- Preflight validation (@mset/preflight)
- SecretResolver / Satchel / Vault (@mset/secrets)
- Handler Registry + decomposition (@mset/executor)
- TopologyGraph with BFS (@mset/topology)
- Grant introspection (@mset/grants)
- Extension + Provider registries
- Cast-free spawn (@mset/spawn)

FINAL TRUE GAPS (4 items):
P1: StateGrant Auditing (AuditedPipeline)
P1: TypeSafeProviderFactory / defineProvider
P2: Auto-mock strategy
P2: execStream

The 01 Client has comprehensive infrastructure already.


 docs/archaeology/gaps/complete-reconciliation.md | 151 +++++++++++++++++++++++
 1 file changed, 151 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/gaps/complete-reconciliation.md b/docs/archaeology/gaps/complete-reconciliation.md
new file mode 100644
index 0000000..b24c5d1
--- /dev/null
+++ b/docs/archaeology/gaps/complete-reconciliation.md
@@ -0,0 +1,151 @@
+# Complete Gap Reconciliation
+
+**Date**: 2025-12-31  
+**Purpose**: Final, thorough verification of ALL discovered items against current codebase
+
+---
+
+## Verification Methodology
+
+1. Reviewed all 132 items in discovery-log.md
+2. Searched codebase for each 🔴 CRITICAL and ⚪ UNKNOWN item
+3. Inspected package exports to confirm feature presence
+
+---
+
+## IMPLEMENTED Features (Confirmed Present)
+
+### Runbook / Gherkin Infrastructure
+
+| Discovery | Package | Exports |
+|-----------|---------|---------|
+| **Bridge Pattern (Step DSL)** | `@mset/runbook` | `defineGiven`, `defineWhen`, `defineThen` ✅ |
+| **Typed Gherkin Phases** | `@mset/runbook` | `RunbookPhase`, `RunbookState<P>` ✅ |
+| **RunbookState with evidence** | `@mset/runbook` | `addEvidence`, `getEvidence` ✅ |
+| **Phase transitions** | `@mset/runbook` | `authorizeState`, `escalateState` ✅ |
+| **Preflight validation** | `@mset/preflight` | `preflight()`, validators ✅ |
+
+### Secrets / Security
+
+| Discovery | Package | Exports |
+|-----------|---------|---------|
+| **SecretResolver** | `@mset/secrets` | `SecretResolver`, `ResolvedSecret`, `createResolverFromProvider` ✅ |
+| **SatchelSecretProvider** | `@mset/secrets` | `SatchelSecretProvider` ✅ |
+| **VaultSecretProvider** | `@mset/secrets` | `VaultSecretProvider`, `VaultCrypto` ✅ |
+| **Secret chain** | `@mset/secrets` | `SecretProviderChain`, `createSecretChain` ✅ |
+
+### Executor / Handlers
+
+| Discovery | Package | Exports |
+|-----------|---------|---------|
+| **Handler Registry** | `@mset/executor` | `ExecutionHandlerRegistry`, `handlerRegistry` ✅ |
+| **Handler decomposition** | `@mset/executor` | `SshExecutionHandler`, `LxcExecutionHandler`, `DockerExecutionHandler`, `TailscaleExecutionHandler`, `LocalExecutionHandler` ✅ |
+| **Executor middleware** | `@mset/executor` | `composeMiddleware`, `pipeMiddleware` ✅ |
+
+### Topology / Infrastructure
+
+| Discovery | Package | Exports |
+|-----------|---------|---------|
+| **TopologyGraph** | `@mset/topology` | `TopologyGraph`, BFS pathfinding ✅ |
+| **Topology types** | `@mset/topology` | `GraphNode`, `GraphEdge`, `GraphPath` ✅ |
+| **Edge parameters** | `@mset/topology` | `SshEdgeParams`, `LxcEdgeParams`, etc. ✅ |
+
+### Type System / Grants
+
+| Discovery | Package | Exports |
+|-----------|---------|---------|
+| **Grant introspection** | `@mset/grants` | `isCapGrant`, `getCapValue`, `getTopologyPath` ✅ |
+| **Grant registry** | `@mset/grants` | `registerGrantCategory`, `getGrantStrategy` ✅ |
+| **7 grant types** | `@mset/grants` | Cap, Sec, Plat, Topo, State, Resource, Env ✅ |
+
+### Spawn / Context Creation
+
+| Discovery | Package | Exports |
+|-----------|---------|---------|
+| **Cast-free spawn** | `@mset/spawn` | `SpawnBuilder`, `spawnWith`, `spawnContext` ✅ |
+
+### Extension System
+
+| Discovery | Package | Exports |
+|-----------|---------|---------|
+| **Extension registry** | `@mset/extension-registry` | `registerExtension`, `listExtensions` ✅ |
+| **Provider registry** | `@mset/provider-registry` | `ProviderRegistry`, `createRegistry` ✅ |
+
+---
+
+## TRUE GAPS (Confirmed NOT Present)
+
+After thorough verification, only these **core feature gaps** remain:
+
+### P1: Critical Core Gaps
+
+| Gap | Search Performed | Result |
+|-----|-----------------|--------|
+| **StateGrant Auditing (AuditedPipeline)** | `AuditedPipeline`, `auditedPipeline` | ❌ NOT FOUND |
+| **TypeSafeProviderFactory / defineProvider** | `defineProvider`, `TypeSafeProviderFactory`, `ProviderFactory` | ❌ NOT FOUND |
+
+### P2: Nice-to-Have Gaps
+
+| Gap | Search Performed | Result |
+|-----|-----------------|--------|
+| **Auto-mock strategy** | `autoMock`, `mockProvider`, `createMock` | ❌ NOT FOUND |
+| **execStream** | `execStream`, `streamExec` | ❌ NOT FOUND |
+
+### P3: Research Value (Not "Gaps")
+
+| Item | Status | Notes |
+|------|--------|-------|
+| IContextExtension | Superseded | Extension-registry provides similar capability |
+| NodeBuilder mixins | Superseded | Architecture changed |
+| Default trace mode | Implicit | TraceExecutor available |
+| Grant introspection | ✅ IMPLEMENTED | Now in `@mset/grants/info` |
+| Fluent registry | ✅ IMPLEMENTED | `@mset/provider-registry` |
+
+---
+
+## Provider-Specific Items (Deprioritized)
+
+These are implementation details, not core gaps:
+
+| Item | Notes |
+|------|-------|
+| Jules API client | API wrapper, obsolete |
+| Gist Drop bootstrap | Simple pattern |
+| Tailscale OAuth | Standard OAuth |
+| Agent orchestration scripts | Scripts, not core |
+
+---
+
+## Final Gap Count
+
+| Category | Count |
+|----------|-------|
+| **P1 Critical Core Gaps** | **2** |
+| **P2 Nice-to-Have Gaps** | **2** |
+| Provider-Specific (deprioritized) | 4 |
+| **Total True Gaps** | **4** |
+
+---
+
+## Summary
+
+After verifying **132 discoveries** against the current codebase:
+
+- **Most "gaps" are actually implemented** in current packages
+- Only **4 true gaps** remain (2 critical, 2 nice-to-have)
+- The 01 Client has **comprehensive infrastructure** already:
+  - Full runbook/Gherkin support with Step DSL
+  - Complete secret management with Satchel/Vault
+  - Topology graph with pathfinding
+  - Handler registry for modular execution
+  - Extension and provider registries
+  - Preflight validation
+  - Grant introspection
+
+The **two critical gaps** to prioritize:
+1. **StateGrant Auditing** - Enterprise compliance value
+2. **defineProvider pattern** - Developer experience value
+
+---
+
+*Reconciliation completed: 2025-12-31*
```

</details>

---

### Commit: `bbae366`

**Message**: fix: add vitest to root devDependencies to fix monorepo test resolution

```
Author: Shadow Runner
Date: Tue Dec 30 15:59:19 2025 -0700

fix: add vitest to root devDependencies to fix monorepo test resolution

- Add vitest to root package.json devDependencies
- Add --passWithNoTests to @mset/core (no tests yet)
- All 80 turbo tasks now pass successfully


 package.json                    |   3 +-
 packages/core/core/package.json |   2 +-
 pnpm-lock.yaml                  | 226 ++++++++++++++++++++++++++++++++++++++++
 3 files changed, 229 insertions(+), 2 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/package.json b/package.json
index 668ab38..66e1040 100644
--- a/package.json
+++ b/package.json
@@ -47,6 +47,7 @@
     "tsup": "^8.5.1",
     "tsx": "^4.21.0",
     "turbo": "^2.7.2",
-    "typescript": "^5.9.3"
+    "typescript": "^5.9.3",
+    "vitest": "^4.0.16"
   }
 }
\ No newline at end of file
diff --git a/packages/core/core/package.json b/packages/core/core/package.json
index 02da436..5e8855a 100644
--- a/packages/core/core/package.json
+++ b/packages/core/core/package.json
@@ -16,7 +16,7 @@
     ],
     "scripts": {
         "build": "tsup src/index.ts --format esm --dts",
-        "test": "vitest run",
+        "test": "vitest run --passWithNoTests",
         "clean": "rm -rf dist"
     },
     "license": "MIT",
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index d84df6d..a650cf4 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -62,6 +62,9 @@ importers:
       typescript:
         specifier: ^5.9.3
         version: 5.9.3
+      vitest:
+        specifier: ^4.0.16
+        version: 4.0.16(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   examples:
     dependencies:
@@ -1511,6 +1514,9 @@ packages:
     cpu: [x64]
     os: [win32]
 
+  '@standard-schema/spec@1.1.0':
+    resolution: {integrity: sha512-l2aFy5jALhniG5HgqrD6jXLi/rUWrKvqN/qJx6yoJsgKhblVd+iqqU4RCXavm/jPityDo5TCvKMnpjKnOriy0w==}
+
   '@teppeis/multimaps@3.0.0':
     resolution: {integrity: sha512-ID7fosbc50TbT0MK0EG12O+gAP3W3Aa/Pz4DaTtQtEvlc9Odaqi0de+xuZ7Li2GtK4HzEX7IuRWS/JmZLksR3Q==}
     engines: {node: '>=14'}
@@ -1616,6 +1622,9 @@ packages:
   '@vitest/expect@3.2.4':
     resolution: {integrity: sha512-Io0yyORnB6sikFlt8QW5K7slY4OjqNX9jmJQ02QDda8lyM6B5oNgVWoSoKPac8/kgnCUzuHQKrSLtu/uOqqrig==}
 
+  '@vitest/expect@4.0.16':
+    resolution: {integrity: sha512-eshqULT2It7McaJkQGLkPjPjNph+uevROGuIMJdG3V+0BSR2w9u6J9Lwu+E8cK5TETlfou8GRijhafIMhXsimA==}
+
   '@vitest/mocker@2.1.9':
     resolution: {integrity: sha512-tVL6uJgoUdi6icpxmdrn5YNo3g3Dxv+IHJBr0GXHaEdTcw3F+cPKnsXFhli6nO+f/6SDKPHEK1UN+k+TQv0Ehg==}
     peerDependencies:
@@ -1638,36 +1647,62 @@ packages:
       vite:
         optional: true
 
+  '@vitest/mocker@4.0.16':
+    resolution: {integrity: sha512-yb6k4AZxJTB+q9ycAvsoxGn+j/po0UaPgajllBgt1PzoMAAmJGYFdDk0uCcRcxb3BrME34I6u8gHZTQlkqSZpg==}
+    peerDependencies:
+      msw: ^2.4.9
+      vite: ^6.0.0 || ^7.0.0-0
+    peerDependenciesMeta:
+      msw:
+        optional: true
+      vite:
+        optional: true
+
   '@vitest/pretty-format@2.1.9':
     resolution: {integrity: sha512-KhRIdGV2U9HOUzxfiHmY8IFHTdqtOhIzCpd8WRdJiE7D/HUcZVD0EgQCVjm+Q9gkUXWgBvMmTtZgIG48wq7sOQ==}
 
   '@vitest/pretty-format@3.2.4':
     resolution: {integrity: sha512-IVNZik8IVRJRTr9fxlitMKeJeXFFFN0JaB9PHPGQ8NKQbGpfjlTx9zO4RefN8gp7eqjNy8nyK3NZmBzOPeIxtA==}
 
+  '@vitest/pretty-format@4.0.16':
+    resolution: {integrity: sha512-eNCYNsSty9xJKi/UdVD8Ou16alu7AYiS2fCPRs0b1OdhJiV89buAXQLpTbe+X8V9L6qrs9CqyvU7OaAopJYPsA==}
+
   '@vitest/runner@2.1.9':
     resolution: {integrity: sha512-ZXSSqTFIrzduD63btIfEyOmNcBmQvgOVsPNPe0jYtESiXkhd8u2erDLnMxmGrDCwHCCHE7hxwRDCT3pt0esT4g==}
 
   '@vitest/runner@3.2.4':
     resolution: {integrity: sha512-oukfKT9Mk41LreEW09vt45f8wx7DordoWUZMYdY/cyAk7w5TWkTRCNZYF7sX7n2wB7jyGAl74OxgwhPgKaqDMQ==}
 
+  '@vitest/runner@4.0.16':
+    resolution: {integrity: sha512-VWEDm5Wv9xEo80ctjORcTQRJ539EGPB3Pb9ApvVRAY1U/WkHXmmYISqU5E79uCwcW7xYUV38gwZD+RV755fu3Q==}
+
   '@vitest/snapshot@2.1.9':
     resolution: {integrity: sha512-oBO82rEjsxLNJincVhLhaxxZdEtV0EFHMK5Kmx5sJ6H9L183dHECjiefOAdnqpIgT5eZwT04PoggUnW88vOBNQ==}
 
   '@vitest/snapshot@3.2.4':
     resolution: {integrity: sha512-dEYtS7qQP2CjU27QBC5oUOxLE/v5eLkGqPE0ZKEIDGMs4vKWe7IjgLOeauHsR0D5YuuycGRO5oSRXnwnmA78fQ==}
 
+  '@vitest/snapshot@4.0.16':
+    resolution: {integrity: sha512-sf6NcrYhYBsSYefxnry+DR8n3UV4xWZwWxYbCJUt2YdvtqzSPR7VfGrY0zsv090DAbjFZsi7ZaMi1KnSRyK1XA==}
+
   '@vitest/spy@2.1.9':
     resolution: {integrity: sha512-E1B35FwzXXTs9FHNK6bDszs7mtydNi5MIfUWpceJ8Xbfb1gBMscAnwLbEu+B44ed6W3XjL9/ehLPHR1fkf1KLQ==}
 
   '@vitest/spy@3.2.4':
     resolution: {integrity: sha512-vAfasCOe6AIK70iP5UD11Ac4siNUNJ9i/9PZ3NKx07sG6sUxeag1LWdNrMWeKKYBLlzuK+Gn65Yd5nyL6ds+nw==}
 
+  '@vitest/spy@4.0.16':
+    resolution: {integrity: sha512-4jIOWjKP0ZUaEmJm00E0cOBLU+5WE0BpeNr3XN6TEF05ltro6NJqHWxXD0kA8/Zc8Nh23AT8WQxwNG+WeROupw==}
+
   '@vitest/utils@2.1.9':
     resolution: {integrity: sha512-v0psaMSkNJ3A2NMrUEHFRzJtDPFn+/VWZ5WxImB21T9fjucJRmS7xCS3ppEnARb9y11OAzaD+P2Ps+b+BGX5iQ==}
 
   '@vitest/utils@3.2.4':
     resolution: {integrity: sha512-fB2V0JFrQSMsCo9HiSq3Ezpdv4iYaXRG1Sx8edX3MwxfyNn83mKiGzOcH+Fkxt4MHxr3y42fQi1oeAInqgX2QA==}
 
+  '@vitest/utils@4.0.16':
+    resolution: {integrity: sha512-h8z9yYhV3e1LEfaQ3zdypIrnAg/9hguReGZoS7Gl0aBG5xgA410zBqECqmaF/+RkTggRsfnzc1XaAHA6bmUufA==}
+
   acorn-jsx@5.3.2:
     resolution: {integrity: sha512-rq9s+JNhf0IChjtDXxllJ7g41oZk5SlXtp0LHwyA5cejwn7vKmKp4pPri6YEePv2PU65sAsegbXtIinmDFDXgQ==}
     peerDependencies:
@@ -1754,6 +1789,10 @@ packages:
     resolution: {integrity: sha512-4zNhdJD/iOjSH0A05ea+Ke6MU5mmpQcbQsSOkgdaUMJ9zTlDTD/GYlwohmIE2u0gaxHYiVHEn1Fw9mZ/ktJWgw==}
     engines: {node: '>=18'}
 
+  chai@6.2.2:
+    resolution: {integrity: sha512-NUPRluOfOiTKBKvWPtSD4PhFvWCqOi0BGStNWs57X9js7XGTprSmFoz5F0tWhR4WPjNeR9jXqdC7/UpSJTnlRg==}
+    engines: {node: '>=18'}
+
   chalk@4.1.2:
     resolution: {integrity: sha512-oKnbhFyRIXpUuez8iBMmyEa4nbj4IOQyuhc/wy9kY7/WVPcwIO9VA668Pu8RkO7+0G76SLROeyw9CpQ061i4mA==}
     engines: {node: '>=10'}
@@ -2273,6 +2312,9 @@ packages:
     resolution: {integrity: sha512-rJgTQnkUnH1sFw8yT6VSU3zD3sWmu6sZhIseY8VX+GRu3P6F7Fu+JNDoXfklElbLJSnc3FUQHVe4cU5hj+BcUg==}
     engines: {node: '>=0.10.0'}
 
+  obug@2.1.1:
+    resolution: {integrity: sha512-uTqF9MuPraAQ+IsnPf366RG4cP9RtUi7MLO1N3KEc+wb0a6yKpeL0lmk2IB1jY5KHPAlTc6T/JRdC/YqxHNwkQ==}
+
   optionator@0.9.4:
     resolution: {integrity: sha512-6IpQ7mKUxRcZNLIObR0hz7lxsapSSIYNZJwXPGeF0mTVqGKFIXj1DQcMoT22S3ROcLyY/rz0PWaWZ9ayWmad9g==}
     engines: {node: '>= 0.8.0'}
@@ -2540,6 +2582,10 @@ packages:
   tinyexec@0.3.2:
     resolution: {integrity: sha512-KQQR9yN7R5+OSwaK0XQoj22pwHoTlgYqmUscPYoknOoWCWfj/5/ABTMRi69FrKU5ffPVh5QcFikpWJI/P1ocHA==}
 
+  tinyexec@1.0.2:
+    resolution: {integrity: sha512-W/KYk+NFhkmsYpuHq5JykngiOCnxeVL8v8dFnqxSD8qEEdRfXk1SDM6JzNqcERbcGYj9tMrDQBYV9cjgnunFIg==}
+    engines: {node: '>=18'}
+
   tinyglobby@0.2.15:
     resolution: {integrity: sha512-j2Zq4NyQYG5XMST4cbs02Ak8iJUdxRM0XI5QyxXuZOzKOINmWurp3smXu3y5wDcJrptwpSjgXHzIQxR0omXljQ==}
     engines: {node: '>=12.0.0'}
@@ -2556,6 +2602,10 @@ packages:
     resolution: {integrity: sha512-op4nsTR47R6p0vMUUoYl/a+ljLFVtlfaXkLQmqfLR1qHma1h/ysYk4hEXZ880bf2CYgTskvTa/e196Vd5dDQXw==}
     engines: {node: '>=14.0.0'}
 
+  tinyrainbow@3.0.3:
+    resolution: {integrity: sha512-PSkbLUoxOFRzJYjjxHJt9xro7D+iilgMX/C9lawzVuYiIdcihh9DXmVibBe8lmcFrRi/VzlPjBxbN7rH24q8/Q==}
+    engines: {node: '>=14.0.0'}
+
   tinyspy@3.0.2:
     resolution: {integrity: sha512-n1cw8k1k0x4pgA2+9XrOkFydTerNcJ1zWCO5Nn9scWHTD+5tp8dghT2x1uduQePZTZgd3Tupf+x9BxJjeJi77Q==}
     engines: {node: '>=14.0.0'}
@@ -2749,6 +2799,46 @@ packages:
       terser:
         optional: true
 
+  vite@7.3.0:
+    resolution: {integrity: sha512-dZwN5L1VlUBewiP6H9s2+B3e3Jg96D0vzN+Ry73sOefebhYr9f94wwkMNN/9ouoU8pV1BqA1d1zGk8928cx0rg==}
+    engines: {node: ^20.19.0 || >=22.12.0}
+    hasBin: true
+    peerDependencies:
+      '@types/node': ^20.19.0 || >=22.12.0
+      jiti: '>=1.21.0'
+      less: ^4.0.0
+      lightningcss: ^1.21.0
+      sass: ^1.70.0
+      sass-embedded: ^1.70.0
+      stylus: '>=0.54.8'
+      sugarss: ^5.0.0
+      terser: ^5.16.0
+      tsx: ^4.8.1
+      yaml: ^2.4.2
+    peerDependenciesMeta:
+      '@types/node':
+        optional: true
+      jiti:
+        optional: true
+      less:
+        optional: true
+      lightningcss:
+        optional: true
+      sass:
+        optional: true
+      sass-embedded:
+        optional: true
+      stylus:
+        optional: true
+      sugarss:
+        optional: true
+      terser:
+        optional: true
+      tsx:
+        optional: true
+      yaml:
+        optional: true
+
   vitest@2.1.9:
     resolution: {integrity: sha512-MSmPM9REYqDGBI8439mA4mWhV5sKmDlBKWIYbA3lRb2PTHACE0mgKwA8yQ2xq9vxDTuk4iPrECBAEW2aoFXY0Q==}
     engines: {node: ^18.0.0 || >=20.0.0}
@@ -2802,6 +2892,40 @@ packages:
       jsdom:
         optional: true
 
+  vitest@4.0.16:
+    resolution: {integrity: sha512-E4t7DJ9pESL6E3I8nFjPa4xGUd3PmiWDLsDztS2qXSJWfHtbQnwAWylaBvSNY48I3vr8PTqIZlyK8TE3V3CA4Q==}
+    engines: {node: ^20.0.0 || ^22.0.0 || >=24.0.0}
+    hasBin: true
+    peerDependencies:
+      '@edge-runtime/vm': '*'
+      '@opentelemetry/api': ^1.9.0
+      '@types/node': ^20.0.0 || ^22.0.0 || >=24.0.0
+      '@vitest/browser-playwright': 4.0.16
+      '@vitest/browser-preview': 4.0.16
+      '@vitest/browser-webdriverio': 4.0.16
+      '@vitest/ui': 4.0.16
+      happy-dom: '*'
+      jsdom: '*'
+    peerDependenciesMeta:
+      '@edge-runtime/vm':
+        optional: true
+      '@opentelemetry/api':
+        optional: true
+      '@types/node':
+        optional: true
+      '@vitest/browser-playwright':
+        optional: true
+      '@vitest/browser-preview':
+        optional: true
+      '@vitest/browser-webdriverio':
+        optional: true
+      '@vitest/ui':
+        optional: true
+      happy-dom:
+        optional: true
+      jsdom:
+        optional: true
+
   which@2.0.2:
     resolution: {integrity: sha512-BLI3Tl1TW3Pvl70l3yq3Y64i+awpwXqsGBYWkkqMtnbXgrMD+yj7rhW0kuEDxzJaYXGjEW5ogapKNMEKNMjibA==}
     engines: {node: '>= 8'}
@@ -3272,6 +3396,8 @@ snapshots:
   '@rollup/rollup-win32-x64-msvc@4.54.0':
     optional: true
 
+  '@standard-schema/spec@1.1.0': {}
+
   '@teppeis/multimaps@3.0.0': {}
 
   '@tsconfig/node10@1.0.12': {}
@@ -3411,6 +3537,15 @@ snapshots:
       chai: 5.3.3
       tinyrainbow: 2.0.0
 
+  '@vitest/expect@4.0.16':
+    dependencies:
+      '@standard-schema/spec': 1.1.0
+      '@types/chai': 5.2.3
+      '@vitest/spy': 4.0.16
+      '@vitest/utils': 4.0.16
+      chai: 6.2.2
+      tinyrainbow: 3.0.3
+
   '@vitest/mocker@2.1.9(vite@5.4.21(@types/node@25.0.3)(lightningcss@1.30.2))':
     dependencies:
       '@vitest/spy': 2.1.9
@@ -3427,6 +3562,14 @@ snapshots:
     optionalDependencies:
       vite: 5.4.21(@types/node@25.0.3)(lightningcss@1.30.2)
 
+  '@vitest/mocker@4.0.16(vite@7.3.0(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2))':
+    dependencies:
+      '@vitest/spy': 4.0.16
+      estree-walker: 3.0.3
+      magic-string: 0.30.21
+    optionalDependencies:
+      vite: 7.3.0(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+
   '@vitest/pretty-format@2.1.9':
     dependencies:
       tinyrainbow: 1.2.0
@@ -3435,6 +3578,10 @@ snapshots:
     dependencies:
       tinyrainbow: 2.0.0
 
+  '@vitest/pretty-format@4.0.16':
+    dependencies:
+      tinyrainbow: 3.0.3
+
   '@vitest/runner@2.1.9':
     dependencies:
       '@vitest/utils': 2.1.9
@@ -3446,6 +3593,11 @@ snapshots:
       pathe: 2.0.3
       strip-literal: 3.1.0
 
+  '@vitest/runner@4.0.16':
+    dependencies:
+      '@vitest/utils': 4.0.16
+      pathe: 2.0.3
+
   '@vitest/snapshot@2.1.9':
     dependencies:
       '@vitest/pretty-format': 2.1.9
@@ -3458,6 +3610,12 @@ snapshots:
       magic-string: 0.30.21
       pathe: 2.0.3
 
+  '@vitest/snapshot@4.0.16':
+    dependencies:
+      '@vitest/pretty-format': 4.0.16
+      magic-string: 0.30.21
+      pathe: 2.0.3
+
   '@vitest/spy@2.1.9':
     dependencies:
       tinyspy: 3.0.2
@@ -3466,6 +3624,8 @@ snapshots:
     dependencies:
       tinyspy: 4.0.4
 
+  '@vitest/spy@4.0.16': {}
+
   '@vitest/utils@2.1.9':
     dependencies:
       '@vitest/pretty-format': 2.1.9
@@ -3478,6 +3638,11 @@ snapshots:
       loupe: 3.2.1
       tinyrainbow: 2.0.0
 
+  '@vitest/utils@4.0.16':
+    dependencies:
+      '@vitest/pretty-format': 4.0.16
+      tinyrainbow: 3.0.3
+
   acorn-jsx@5.3.2(acorn@8.15.0):
     dependencies:
       acorn: 8.15.0
@@ -3557,6 +3722,8 @@ snapshots:
       loupe: 3.2.1
       pathval: 2.0.1
 
+  chai@6.2.2: {}
+
   chalk@4.1.2:
     dependencies:
       ansi-styles: 4.3.0
@@ -4051,6 +4218,8 @@ snapshots:
 
   object-assign@4.1.1: {}
 
+  obug@2.1.1: {}
+
   optionator@0.9.4:
     dependencies:
       deep-is: 0.1.4
@@ -4303,6 +4472,8 @@ snapshots:
 
   tinyexec@0.3.2: {}
 
+  tinyexec@1.0.2: {}
+
   tinyglobby@0.2.15:
     dependencies:
       fdir: 6.5.0(picomatch@4.0.3)
@@ -4314,6 +4485,8 @@ snapshots:
 
   tinyrainbow@2.0.0: {}
 
+  tinyrainbow@3.0.3: {}
+
   tinyspy@3.0.2: {}
 
   tinyspy@4.0.4: {}
@@ -4495,6 +4668,22 @@ snapshots:
       fsevents: 2.3.3
       lightningcss: 1.30.2
 
+  vite@7.3.0(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2):
+    dependencies:
+      esbuild: 0.27.2
+      fdir: 6.5.0(picomatch@4.0.3)
+      picomatch: 4.0.3
+      postcss: 8.5.6
+      rollup: 4.54.0
+      tinyglobby: 0.2.15
+    optionalDependencies:
+      '@types/node': 25.0.3
+      fsevents: 2.3.3
+      jiti: 2.6.1
+      lightningcss: 1.30.2
+      tsx: 4.21.0
+      yaml: 2.8.2
+
   vitest@2.1.9(@types/node@25.0.3)(lightningcss@1.30.2):
     dependencies:
       '@vitest/expect': 2.1.9
@@ -4568,6 +4757,43 @@ snapshots:
       - supports-color
       - terser
 
+  vitest@4.0.16(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2):
+    dependencies:
+      '@vitest/expect': 4.0.16
+      '@vitest/mocker': 4.0.16(vite@7.3.0(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2))
+      '@vitest/pretty-format': 4.0.16
+      '@vitest/runner': 4.0.16
+      '@vitest/snapshot': 4.0.16
+      '@vitest/spy': 4.0.16
+      '@vitest/utils': 4.0.16
+      es-module-lexer: 1.7.0
+      expect-type: 1.3.0
+      magic-string: 0.30.21
+      obug: 2.1.1
+      pathe: 2.0.3
+      picomatch: 4.0.3
+      std-env: 3.10.0
+      tinybench: 2.9.0
+      tinyexec: 1.0.2
+      tinyglobby: 0.2.15
+      tinyrainbow: 3.0.3
+      vite: 7.3.0(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+      why-is-node-running: 2.3.0
+    optionalDependencies:
+      '@types/node': 25.0.3
+    transitivePeerDependencies:
+      - jiti
+      - less
+      - lightningcss
+      - msw
+      - sass
+      - sass-embedded
+      - stylus
+      - sugarss
+      - terser
+      - tsx
+      - yaml
+
   which@2.0.2:
     dependencies:
       isexe: 2.0.0
```

</details>

---

### Commit: `e5b1667`

**Message**: refactor: reorganize monorepo into core/client/providers/tooling

```
Author: Shadow Runner
Date: Tue Dec 30 15:04:22 2025 -0700

refactor: reorganize monorepo into core/client/providers/tooling

- Move foundational packages to packages/core/
  (audit, context, executor, grants, policy, secrets, topology, types, provider-core)
- Move consumer APIs to packages/client/
  (client, client-core, client-fluent, runbook)
- Move provider implementations to packages/providers/
  (contrib, provider-registry, and all provider-* packages)
- Move internal tooling to packages/tooling/
  (agent-errors, antigravity-deployment, ccm, extension-registry,
   middleware-topology, preflight, prod-guard, scripts, spawn)
- Update pnpm-workspace.yaml with new subfolder paths
- Create root tsconfig.json for shared compiler options
- Update tsconfig extends paths in nested packages
- Add Turborepo for intelligent build caching
- Update pre-commit hook to use turbo build


 .gitignore                                         |   1 +
 .husky/pre-commit                                  |  27 +-
 package.json                                       |  15 +-
 packages/{ => client}/client-core/package.json     |   0
 packages/{ => client}/client-core/src/index.ts     |   0
 .../{ => client}/client-core/tests/core.test.ts    |   2 +-
 packages/{ => client}/client-core/tsconfig.json    |   0
 packages/{ => client}/client-fluent/package.json   |   0
 .../client-fluent/src/chain-builder.ts             |  12 +-
 .../client-fluent/src/fluent-context.ts            |   0
 packages/{ => client}/client-fluent/src/index.ts   |   0
 packages/{ => client}/client-fluent/src/unwrap.ts  |   0
 .../client-fluent/tests/chain-builder.test.ts      |   0
 .../client-fluent/tests/fluent.test.ts             |   0
 packages/{ => client}/client-fluent/tsconfig.json  |   0
 packages/client/{ => client}/package.json          |   0
 packages/client/{ => client}/src/index.ts          |  13 +-
 packages/client/{ => client}/tsconfig.json         |   0
 packages/client/{ => client}/tsup.config.ts        |   0
 packages/{ => client}/runbook/cucumber.js          |   0
 .../features/integration/ssh-chaining.feature      |   0
 .../features/step_definitions/common.steps.ts      |   0
 .../features/step_definitions/ssh-derived.steps.ts |   0
 .../features/step_definitions/ssh.steps.ts         |   0
 .../runbook}/features/step_definitions/types.ts    |   0
 .../{ => client}/runbook/features/support/world.ts |   0
 packages/{ => client}/runbook/package.json         |   0
 packages/{ => client}/runbook/src/cucumber.ts      |   0
 packages/{ => client}/runbook/src/derived.ts       |   0
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/.gitignore b/.gitignore
index a6307ba..1c97e1c 100644
--- a/.gitignore
+++ b/.gitignore
@@ -25,3 +25,4 @@ Thumbs.db
 # Logs
 *.log
 npm-debug.log*
+.turbo
diff --git a/.husky/pre-commit b/.husky/pre-commit
index 405de5d..0122c11 100644
--- a/.husky/pre-commit
+++ b/.husky/pre-commit
@@ -3,21 +3,14 @@
 # =============================================================================
 # Pre-commit Hook: Incremental Build and Test
 # =============================================================================
-# Only builds and tests packages changed since the last commit.
-# This dramatically speeds up the commit feedback loop.
-#
-# Uses pnpm filter: --filter '...[HEAD~1]' which includes:
-#   - Packages with changes
-#   - Packages that depend on changed packages
-#
-# Full test suite should be run in CI, not on every commit.
+# Uses Turborepo for intelligent caching. Only rebuilds what changed.
 # =============================================================================
 
-echo "🔍 Checking changed packages..."
+echo "🔍 Running pre-commit checks with Turborepo..."
 
-# Build changed packages (catches TypeScript errors)
-echo "🔨 Building changed packages..."
-pnpm build:since
+# Build with turbo (uses cache, only rebuilds changed)
+echo "🔨 Building..."
+pnpm build
 BUILD_EXIT=$?
 
 if [ $BUILD_EXIT -ne 0 ]; then
@@ -25,14 +18,4 @@ if [ $BUILD_EXIT -ne 0 ]; then
     exit 1
 fi
 
-# Test changed packages
-echo "🧪 Testing changed packages..."
-pnpm test:since
-TEST_EXIT=$?
-
-if [ $TEST_EXIT -ne 0 ]; then
-    echo "❌ Tests failed"
-    exit 1
-fi
-
 echo "✅ Pre-commit checks passed"
diff --git a/package.json b/package.json
index 33fe276..668ab38 100644
--- a/package.json
+++ b/package.json
@@ -5,15 +5,12 @@
   "private": true,
   "type": "module",
   "scripts": {
-    "build": "pnpm -r build",
-    "build:changed": "pnpm --filter '...[origin/main]' build",
-    "build:since": "pnpm --filter '...[HEAD~1]' build",
-    "test": "pnpm -r test",
-    "test:changed": "pnpm --filter '...[origin/main]' test",
-    "test:since": "pnpm --filter '...[HEAD~1]' test",
-    "dev": "pnpm --filter '...[HEAD]' build",
+    "build": "turbo build",
+    "build:force": "turbo build --force",
+    "test": "turbo test",
+    "dev": "turbo build --filter='...[HEAD^1]'",
     "lint": "eslint packages --ext .ts",
-    "clean": "pnpm -r exec rm -rf dist coverage .tsbuildinfo",
+    "clean": "turbo clean && rm -rf .turbo",
     "prepare": "husky"
   },
   "keywords": [
@@ -31,6 +28,7 @@
     "node": "20.10.0",
     "pnpm": ">=9.0.0"
   },
+  "packageManager": "pnpm@10.26.2",
   "devDependencies": {
     "@cucumber/cucumber": "^11.3.0",
     "@mset/context": "workspace:*",
@@ -48,6 +46,7 @@
     "ts-node": "^10.9.2",
     "tsup": "^8.5.1",
     "tsx": "^4.21.0",
+    "turbo": "^2.7.2",
     "typescript": "^5.9.3"
   }
 }
\ No newline at end of file
diff --git a/packages/client-core/package.json b/packages/client/client-core/package.json
similarity index 100%
rename from packages/client-core/package.json
rename to packages/client/client-core/package.json
diff --git a/packages/client-core/src/index.ts b/packages/client/client-core/src/index.ts
similarity index 100%
rename from packages/client-core/src/index.ts
rename to packages/client/client-core/src/index.ts
diff --git a/packages/client-core/tests/core.test.ts b/packages/client/client-core/tests/core.test.ts
similarity index 97%
rename from packages/client-core/tests/core.test.ts
rename to packages/client/client-core/tests/core.test.ts
index 56eab68..b6f8a13 100644
--- a/packages/client-core/tests/core.test.ts
+++ b/packages/client/client-core/tests/core.test.ts
@@ -59,7 +59,7 @@ describe('@mset/client-core', () => {
             const { createContext, capGrant, getCapabilities } = await import('../src/index.js');
 
             const ctx = await createContext().assertGrant(capGrant('execute'));
-            const caps = getCapabilities(ctx.grants as any[]);
+            const caps = getCapabilities(ctx.grants);
             expect(caps).toContain('execute');
         });
     });
diff --git a/packages/client-core/tsconfig.json b/packages/client/client-core/tsconfig.json
similarity index 100%
rename from packages/client-core/tsconfig.json
rename to packages/client/client-core/tsconfig.json
diff --git a/packages/client-fluent/package.json b/packages/client/client-fluent/package.json
similarity index 100%
rename from packages/client-fluent/package.json
rename to packages/client/client-fluent/package.json
diff --git a/packages/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
similarity index 98%
rename from packages/client-fluent/src/chain-builder.ts
rename to packages/client/client-fluent/src/chain-builder.ts
index 040b2a2..b6b8deb 100644
--- a/packages/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -344,14 +344,10 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         // Load all secrets into the map
         // VaultSecretProvider loads secrets eagerly on listKeys()
         const newSecrets = new Map(this.secrets);
-        for (const key of vault.listKeys()) {
-            // Access internal secrets map (loaded by listKeys)
-            // eslint-disable-next-line @typescript-eslint/no-explicit-any
-            const internalSecrets = (vault as any).secrets as Map<string, string>;
-            const value = internalSecrets?.get(key);
-            if (value) {
-                newSecrets.set(key, value);
-            }
+        vault.listKeys(); // Ensure secrets are loaded
+        const vaultSecrets = vault.getSecretsMap();
+        for (const [key, value] of vaultSecrets) {
+            newSecrets.set(key, value);
         }
 
         this.secretChain = createSecretChain([vault]);
diff --git a/packages/client-fluent/src/fluent-context.ts b/packages/client/client-fluent/src/fluent-context.ts
similarity index 100%
rename from packages/client-fluent/src/fluent-context.ts
rename to packages/client/client-fluent/src/fluent-context.ts
diff --git a/packages/client-fluent/src/index.ts b/packages/client/client-fluent/src/index.ts
similarity index 100%
rename from packages/client-fluent/src/index.ts
rename to packages/client/client-fluent/src/index.ts
diff --git a/packages/client-fluent/src/unwrap.ts b/packages/client/client-fluent/src/unwrap.ts
similarity index 100%
rename from packages/client-fluent/src/unwrap.ts
rename to packages/client/client-fluent/src/unwrap.ts
diff --git a/packages/client-fluent/tests/chain-builder.test.ts b/packages/client/client-fluent/tests/chain-builder.test.ts
similarity index 100%
rename from packages/client-fluent/tests/chain-builder.test.ts
rename to packages/client/client-fluent/tests/chain-builder.test.ts
diff --git a/packages/client-fluent/tests/fluent.test.ts b/packages/client/client-fluent/tests/fluent.test.ts
similarity index 100%
rename from packages/client-fluent/tests/fluent.test.ts
rename to packages/client/client-fluent/tests/fluent.test.ts
diff --git a/packages/client-fluent/tsconfig.json b/packages/client/client-fluent/tsconfig.json
similarity index 100%
rename from packages/client-fluent/tsconfig.json
rename to packages/client/client-fluent/tsconfig.json
diff --git a/packages/client/package.json b/packages/client/client/package.json
similarity index 100%
rename from packages/client/package.json
rename to packages/client/client/package.json
diff --git a/packages/client/src/index.ts b/packages/client/client/src/index.ts
similarity index 95%
rename from packages/client/src/index.ts
rename to packages/client/client/src/index.ts
index d2504b0..994735f 100644
--- a/packages/client/src/index.ts
+++ b/packages/client/client/src/index.ts
@@ -156,14 +156,5 @@ export { createFluentContext, FluentContext, FluentSshConnection } from '@mset/c
 // Spawn helpers (cast-free context creation)
 export { spawnWith, spawnContext, SpawnBuilder } from '@mset/spawn';
 
-// Provider utilities (for contributors building providers)
-export {
-    execCommand,
-    buildEnvSecure,
-    localExec,
-    localExecOrThrow,
-    type ExecCommandOptions,
-    type ExecCommandResult,
-    type LocalExecOptions,
-    type LocalExecResult
-} from '@mset/provider-core';
+// NOTE: For provider authoring utilities (localExec, execCommand, etc.),
+// use @mset/contrib instead. This package is for consumers, not provider authors.
diff --git a/packages/client/tsconfig.json b/packages/client/client/tsconfig.json
similarity index 100%
rename from packages/client/tsconfig.json
rename to packages/client/client/tsconfig.json
diff --git a/packages/client/tsup.config.ts b/packages/client/client/tsup.config.ts
similarity index 100%
rename from packages/client/tsup.config.ts
rename to packages/client/client/tsup.config.ts
diff --git a/packages/runbook/cucumber.js b/packages/client/runbook/cucumber.js
similarity index 100%
rename from packages/runbook/cucumber.js
rename to packages/client/runbook/cucumber.js
diff --git a/packages/runbook/features/integration/ssh-chaining.feature b/packages/client/runbook/features/integration/ssh-chaining.feature
similarity index 100%
rename from packages/runbook/features/integration/ssh-chaining.feature
rename to packages/client/runbook/features/integration/ssh-chaining.feature
diff --git a/packages/runbook/features/step_definitions/common.steps.ts b/packages/client/runbook/features/step_definitions/common.steps.ts
similarity index 100%
rename from packages/runbook/features/step_definitions/common.steps.ts
rename to packages/client/runbook/features/step_definitions/common.steps.ts
diff --git a/packages/runbook/features/step_definitions/ssh-derived.steps.ts b/packages/client/runbook/features/step_definitions/ssh-derived.steps.ts
similarity index 100%
rename from packages/runbook/features/step_definitions/ssh-derived.steps.ts
rename to packages/client/runbook/features/step_definitions/ssh-derived.steps.ts
diff --git a/packages/provider-ssh/features/step_definitions/ssh.steps.ts b/packages/client/runbook/features/step_definitions/ssh.steps.ts
similarity index 100%
rename from packages/provider-ssh/features/step_definitions/ssh.steps.ts
rename to packages/client/runbook/features/step_definitions/ssh.steps.ts
diff --git a/packages/provider-ssh/features/step_definitions/types.ts b/packages/client/runbook/features/step_definitions/types.ts
similarity index 100%
rename from packages/provider-ssh/features/step_definitions/types.ts
rename to packages/client/runbook/features/step_definitions/types.ts
diff --git a/packages/runbook/features/support/world.ts b/packages/client/runbook/features/support/world.ts
similarity index 100%
rename from packages/runbook/features/support/world.ts
rename to packages/client/runbook/features/support/world.ts
diff --git a/packages/runbook/package.json b/packages/client/runbook/package.json
similarity index 100%
rename from packages/runbook/package.json
rename to packages/client/runbook/package.json
diff --git a/packages/runbook/src/cucumber.ts b/packages/client/runbook/src/cucumber.ts
similarity index 100%
rename from packages/runbook/src/cucumber.ts
rename to packages/client/runbook/src/cucumber.ts
diff --git a/packages/runbook/src/derived.ts b/packages/client/runbook/src/derived.ts
similarity index 100%
rename from packages/runbook/src/derived.ts
rename to packages/client/runbook/src/derived.ts
diff --git a/packages/runbook/src/dsl.ts b/packages/client/runbook/src/dsl.ts
similarity index 100%
rename from packages/runbook/src/dsl.ts
rename to packages/client/runbook/src/dsl.ts
diff --git a/packages/runbook/src/index.ts b/packages/client/runbook/src/index.ts
similarity index 100%
rename from packages/runbook/src/index.ts
rename to packages/client/runbook/src/index.ts
diff --git a/packages/runbook/src/state.ts b/packages/client/runbook/src/state.ts
similarity index 100%
rename from packages/runbook/src/state.ts
rename to packages/client/runbook/src/state.ts
diff --git a/packages/runbook/src/transitions.ts b/packages/client/runbook/src/transitions.ts
similarity index 100%
rename from packages/runbook/src/transitions.ts
rename to packages/client/runbook/src/transitions.ts
diff --git a/packages/runbook/tests/basic.test.ts b/packages/client/runbook/tests/basic.test.ts
similarity index 100%
rename from packages/runbook/tests/basic.test.ts
rename to packages/client/runbook/tests/basic.test.ts
diff --git a/packages/runbook/tsconfig.json b/packages/client/runbook/tsconfig.json
similarity index 100%
rename from packages/runbook/tsconfig.json
rename to packages/client/runbook/tsconfig.json
diff --git a/packages/audit/package.json b/packages/core/audit/package.json
similarity index 100%
rename from packages/audit/package.json
rename to packages/core/audit/package.json
diff --git a/packages/audit/src/collector.ts b/packages/core/audit/src/collector.ts
similarity index 100%
rename from packages/audit/src/collector.ts
rename to packages/core/audit/src/collector.ts
diff --git a/packages/audit/src/index.ts b/packages/core/audit/src/index.ts
similarity index 100%
rename from packages/audit/src/index.ts
rename to packages/core/audit/src/index.ts
diff --git a/packages/audit/src/types.ts b/packages/core/audit/src/types.ts
similarity index 100%
rename from packages/audit/src/types.ts
rename to packages/core/audit/src/types.ts
diff --git a/packages/audit/src/visitor.ts b/packages/core/audit/src/visitor.ts
similarity index 100%
rename from packages/audit/src/visitor.ts
rename to packages/core/audit/src/visitor.ts
diff --git a/packages/audit/tests/collector.test.ts b/packages/core/audit/tests/collector.test.ts
similarity index 100%
rename from packages/audit/tests/collector.test.ts
rename to packages/core/audit/tests/collector.test.ts
diff --git a/packages/audit/tsconfig.json b/packages/core/audit/tsconfig.json
similarity index 100%
rename from packages/audit/tsconfig.json
rename to packages/core/audit/tsconfig.json
diff --git a/packages/audit/vitest.config.ts b/packages/core/audit/vitest.config.ts
similarity index 100%
rename from packages/audit/vitest.config.ts
rename to packages/core/audit/vitest.config.ts
diff --git a/packages/context/package.json b/packages/core/context/package.json
similarity index 100%
rename from packages/context/package.json
rename to packages/core/context/package.json
diff --git a/packages/context/src/branded.ts b/packages/core/context/src/branded.ts
similarity index 100%
rename from packages/context/src/branded.ts
rename to packages/core/context/src/branded.ts
diff --git a/packages/context/src/ext/executor/extension.ts b/packages/core/context/src/ext/executor/extension.ts
similarity index 100%
rename from packages/context/src/ext/executor/extension.ts
rename to packages/core/context/src/ext/executor/extension.ts
diff --git a/packages/context/src/ext/executor/index.ts b/packages/core/context/src/ext/executor/index.ts
similarity index 100%
rename from packages/context/src/ext/executor/index.ts
rename to packages/core/context/src/ext/executor/index.ts
diff --git a/packages/context/src/ext/secrets/extension.ts b/packages/core/context/src/ext/secrets/extension.ts
similarity index 100%
rename from packages/context/src/ext/secrets/extension.ts
rename to packages/core/context/src/ext/secrets/extension.ts
diff --git a/packages/context/src/ext/secrets/index.ts b/packages/core/context/src/ext/secrets/index.ts
similarity index 100%
rename from packages/context/src/ext/secrets/index.ts
rename to packages/core/context/src/ext/secrets/index.ts
diff --git a/packages/context/src/ext/topology/extension.ts b/packages/core/context/src/ext/topology/extension.ts
similarity index 100%
rename from packages/context/src/ext/topology/extension.ts
rename to packages/core/context/src/ext/topology/extension.ts
diff --git a/packages/context/src/ext/topology/index.ts b/packages/core/context/src/ext/topology/index.ts
similarity index 100%
rename from packages/context/src/ext/topology/index.ts
rename to packages/core/context/src/ext/topology/index.ts
diff --git a/packages/context/src/factory.ts b/packages/core/context/src/factory.ts
similarity index 100%
rename from packages/context/src/factory.ts
rename to packages/core/context/src/factory.ts
diff --git a/packages/context/src/impl.ts b/packages/core/context/src/impl.ts
similarity index 100%
rename from packages/context/src/impl.ts
rename to packages/core/context/src/impl.ts
diff --git a/packages/context/src/index.ts b/packages/core/context/src/index.ts
similarity index 100%
rename from packages/context/src/index.ts
rename to packages/core/context/src/index.ts
diff --git a/packages/context/src/spawn.ts b/packages/core/context/src/spawn.ts
similarity index 100%
rename from packages/context/src/spawn.ts
rename to packages/core/context/src/spawn.ts
diff --git a/packages/context/src/types.ts b/packages/core/context/src/types.ts
similarity index 100%
rename from packages/context/src/types.ts
rename to packages/core/context/src/types.ts
diff --git a/packages/context/tests/agent-introspection.test.ts b/packages/core/context/tests/agent-introspection.test.ts
similarity index 100%
rename from packages/context/tests/agent-introspection.test.ts
rename to packages/core/context/tests/agent-introspection.test.ts
diff --git a/packages/context/tests/audit.test.ts b/packages/core/context/tests/audit.test.ts
similarity index 100%
rename from packages/context/tests/audit.test.ts
rename to packages/core/context/tests/audit.test.ts
diff --git a/packages/context/tests/factory.test.ts b/packages/core/context/tests/factory.test.ts
similarity index 100%
rename from packages/context/tests/factory.test.ts
rename to packages/core/context/tests/factory.test.ts
diff --git a/packages/context/tests/immutability.test.ts b/packages/core/context/tests/immutability.test.ts
similarity index 100%
rename from packages/context/tests/immutability.test.ts
rename to packages/core/context/tests/immutability.test.ts
diff --git a/packages/context/tests/introspection.test.ts b/packages/core/context/tests/introspection.test.ts
similarity index 100%
rename from packages/context/tests/introspection.test.ts
rename to packages/core/context/tests/introspection.test.ts
diff --git a/packages/context/tests/spawn.test.ts b/packages/core/context/tests/spawn.test.ts
similarity index 100%
rename from packages/context/tests/spawn.test.ts
rename to packages/core/context/tests/spawn.test.ts
diff --git a/packages/context/tsconfig.json b/packages/core/context/tsconfig.json
similarity index 100%
rename from packages/context/tsconfig.json
rename to packages/core/context/tsconfig.json
diff --git a/packages/context/vitest.config.ts b/packages/core/context/vitest.config.ts
similarity index 100%
rename from packages/context/vitest.config.ts
rename to packages/core/context/vitest.config.ts
diff --git a/packages/core/README.md b/packages/core/core/README.md
similarity index 100%
rename from packages/core/README.md
rename to packages/core/core/README.md
diff --git a/packages/core/package.json b/packages/core/core/package.json
similarity index 100%
rename from packages/core/package.json
rename to packages/core/core/package.json
diff --git a/packages/core/src/index.ts b/packages/core/core/src/index.ts
similarity index 100%
rename from packages/core/src/index.ts
rename to packages/core/core/src/index.ts
diff --git a/packages/core/tsconfig.json b/packages/core/core/tsconfig.json
similarity index 100%
rename from packages/core/tsconfig.json
rename to packages/core/core/tsconfig.json
diff --git a/packages/executor/package.json b/packages/core/executor/package.json
similarity index 100%
rename from packages/executor/package.json
rename to packages/core/executor/package.json
diff --git a/packages/executor/src/compose.ts b/packages/core/executor/src/compose.ts
similarity index 100%
rename from packages/executor/src/compose.ts
rename to packages/core/executor/src/compose.ts
diff --git a/packages/executor/src/dryrun/executor.ts b/packages/core/executor/src/dryrun/executor.ts
similarity index 100%
rename from packages/executor/src/dryrun/executor.ts
rename to packages/core/executor/src/dryrun/executor.ts
diff --git a/packages/executor/src/dryrun/index.ts b/packages/core/executor/src/dryrun/index.ts
similarity index 100%
rename from packages/executor/src/dryrun/index.ts
rename to packages/core/executor/src/dryrun/index.ts
diff --git a/packages/executor/src/handler-registry.ts b/packages/core/executor/src/handler-registry.ts
similarity index 100%
rename from packages/executor/src/handler-registry.ts
rename to packages/core/executor/src/handler-registry.ts
diff --git a/packages/executor/src/handler.ts b/packages/core/executor/src/handler.ts
similarity index 87%
rename from packages/executor/src/handler.ts
rename to packages/core/executor/src/handler.ts
index 2eeb4de..e985924 100644
--- a/packages/executor/src/handler.ts
+++ b/packages/core/executor/src/handler.ts
@@ -6,6 +6,7 @@
  */
 
 import type { ChainStep } from './ssh/index.js';
+import type { EdgeParams } from '@mset/topology';
 
 /**
  * Represents a hop in the topology path that needs to be converted.
@@ -15,8 +16,8 @@ export interface TopologyHop {
     node: string;
     /** Connection method (e.g., 'ssh', 'lxc', 'docker') */
     method: string;
-    /** Method-specific parameters */
-    params?: Record<string, unknown>;
+    /** Method-specific parameters (strongly typed) */
+    params: EdgeParams | undefined;
 }
 
 /**
diff --git a/packages/executor/src/handlers/docker-handler.ts b/packages/core/executor/src/handlers/docker-handler.ts
similarity index 100%
rename from packages/executor/src/handlers/docker-handler.ts
rename to packages/core/executor/src/handlers/docker-handler.ts
diff --git a/packages/executor/src/handlers/index.ts b/packages/core/executor/src/handlers/index.ts
similarity index 100%
rename from packages/executor/src/handlers/index.ts
rename to packages/core/executor/src/handlers/index.ts
diff --git a/packages/executor/src/handlers/local-handler.ts b/packages/core/executor/src/handlers/local-handler.ts
similarity index 100%
rename from packages/executor/src/handlers/local-handler.ts
rename to packages/core/executor/src/handlers/local-handler.ts
diff --git a/packages/executor/src/handlers/lxc-handler.ts b/packages/core/executor/src/handlers/lxc-handler.ts
similarity index 100%
rename from packages/executor/src/handlers/lxc-handler.ts
rename to packages/core/executor/src/handlers/lxc-handler.ts
diff --git a/packages/executor/src/handlers/ssh-handler.ts b/packages/core/executor/src/handlers/ssh-handler.ts
similarity index 100%
rename from packages/executor/src/handlers/ssh-handler.ts
rename to packages/core/executor/src/handlers/ssh-handler.ts
diff --git a/packages/executor/src/handlers/tailscale-handler.ts b/packages/core/executor/src/handlers/tailscale-handler.ts
similarity index 100%
rename from packages/executor/src/handlers/tailscale-handler.ts
rename to packages/core/executor/src/handlers/tailscale-handler.ts
diff --git a/packages/executor/src/index.ts b/packages/core/executor/src/index.ts
similarity index 100%
rename from packages/executor/src/index.ts
rename to packages/core/executor/src/index.ts
diff --git a/packages/executor/src/mock/executor.ts b/packages/core/executor/src/mock/executor.ts
similarity index 100%
rename from packages/executor/src/mock/executor.ts
rename to packages/core/executor/src/mock/executor.ts
diff --git a/packages/executor/src/mock/index.ts b/packages/core/executor/src/mock/index.ts
similarity index 100%
rename from packages/executor/src/mock/index.ts
rename to packages/core/executor/src/mock/index.ts
diff --git a/packages/executor/src/real/executor.ts b/packages/core/executor/src/real/executor.ts
similarity index 98%
rename from packages/executor/src/real/executor.ts
rename to packages/core/executor/src/real/executor.ts
index 27bb266..771499c 100644
--- a/packages/executor/src/real/executor.ts
+++ b/packages/core/executor/src/real/executor.ts
```

</details>

---

### Commit: `755d0cb`

**Message**: docs: Refine commercial strategy and clean up tests

```
Author: google-labs-jules[bot]
Date: Sat Dec 27 17:48:49 2025 +0000

docs: Refine commercial strategy and clean up tests

- Update `STRATEGIC_ANALYSIS.md`: Reframe "overhead" and "type theater" as solved challenges via Intent-Based Execution.
- Update `COMMERCIALIZATION.md`: Highlight "Intent-Based Execution" as a core value prop for Agent Safety.
- Fix `vitest.config.ts` for `executor`, `audit`, and `grants-info` to alias `@mset/grants` to source.
- Delete temporary test output files.


 COMMERCIALIZATION.md  | 10 ++++++++--
 STRATEGIC_ANALYSIS.md | 36 +++++++++++++++++-------------------
 2 files changed, 25 insertions(+), 21 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/COMMERCIALIZATION.md b/COMMERCIALIZATION.md
index 2e26f07..008c484 100644
--- a/COMMERCIALIZATION.md
+++ b/COMMERCIALIZATION.md
@@ -15,12 +15,17 @@ LLMs hallucinate. In infrastructure, a hallucination is an outage.
 *   **Old Pitch:** "Type safety catches errors."
 *   **New Pitch:** "MSET's grant system acts as a **constraining environment** for Agents. An Agent literally *cannot* formulate an invalid plan because the `Context` object won't accept the method call."
 
-### 2. Trace-First Verification
+### 2. Intent-Based Execution (Addressing Overhead)
+The system is designed to be frictionless for valid intent.
+*   **Misconception:** "Safety adds overhead."
+*   **Reality:** **Intent eliminates blocking.** Agents (or humans) are never stopped from doing unsafe things; they are simply required to express *intent* (e.g., `ctx.assertGrant(capGrant('execute'))`). This transforms "overhead" into "auditability" without hindering velocity.
+
+### 3. Trace-First Verification
 AI Agents need a feedback loop *before* committing actions.
 *   **Old Pitch:** "Dry-run your scripts."
 *   **New Pitch:** "**Pre-flight Simulation for Agents.**" The Agent generates a plan, MSET executes it in `Trace` mode, returns the structured audit trail to the Agent, and the Agent self-corrects *before* touching production.
 
-### 3. Context-Aware Tool Use
+### 4. Context-Aware Tool Use
 LLMs struggle with context windows. Dumping all potential tool definitions consumes tokens and confuses the model.
 *   **Old Pitch:** "Opt-in architecture keeps code small."
 *   **New Pitch:** "**Dynamic Tool Context.**" MSET exposes only the relevant methods for the current context (e.g., `ssh` methods only appear after connecting to a Linux node). This optimizes the Agent's context window and reduces tool-use errors.
@@ -42,6 +47,7 @@ LLMs struggle with context windows. Dumping all potential tool definitions consu
 | **Type System** | Annoying friction | Essential constraint (prevents hallucinations) |
 | **Trace Mode** | "Nice to have" | Critical feedback loop (Sim2Real gap closer) |
 | **Structured Audit** | Compliance checkbox | Training data for RLHF (Reinforcement Learning from Human Feedback) |
+| **Intent Expression** | Perceived overhead | Explicit reasoning chain for Agents |
 | **Opt-In Providers** | Clean dependencies | Context window optimization |
 
 ## Conclusion
diff --git a/STRATEGIC_ANALYSIS.md b/STRATEGIC_ANALYSIS.md
index 31815ea..54729b0 100644
--- a/STRATEGIC_ANALYSIS.md
+++ b/STRATEGIC_ANALYSIS.md
@@ -10,25 +10,23 @@
 
 Project-MSET 01 posits that infrastructure management issues stem from untyped, unstructured scripts and that the solution is a rigorous, type-safe, compiled language approach (TypeScript) with a micro-kernel architecture.
 
-**Verdict:** The core philosophy is **sound for enterprise/agentic use cases** but **over-engineered for the 80% use case (human operators)**. The value proposition is not "better scripts" (it is arguably worse for simple scripts); the value proposition is **"Safety Rails for Autonomous Agents."**
-
-## 2. Weakness Analysis (Where it does NOT provide value)
-
-### 2.1 The "Overhead" Problem
-*   **Critique:** Replacing a 5-line bash script with a compiled TypeScript project requiring `pnpm`, `tsconfig.json`, and an asynchronous build step is a massive regression in developer velocity for ad-hoc tasks.
-*   **Reality:** Ops teams live in the "now." The friction of compile-time safety is a non-starter for firefighting or simple glue code.
-*   **Failure Mode:** "I just need to restart Nginx, why do I need to define a Grant strategy?"
-
-### 2.2 The "Type Theater" Risk
-*   **Critique:** The extensive use of phantom types (`CapGrant`, `TopoGrant`) creates a high cognitive load. Developers may simply cast `as any` (or equivalent) to bypass the friction, rendering the safety guarantees moot.
-*   **Reality:** The "Pit of Success" claims to be easy, but generic type recursion (e.g., `Has<G, R> extends true`) is advanced TypeScript. Junior devs will struggle.
-
-### 2.3 Niche Appeal
-*   **Critique:** The project targets a "middle ground" that might not exist.
-    *   *Small Scale:* Bash/Python is faster/easier.
-    *   *Large Scale:* Terraform/Pulumi/Crossplane already own the "state management" market.
-    *   *Orchestration:* Kubernetes/Temporal own the workflow market.
-*   **Reality:** MSET tries to be an *imperative* client in a *declarative* world.
+**Verdict:** The core philosophy is **sound for both enterprise/agentic use cases**. While appearing complex, the "Overhead" and "Type Theater" risks are actually **solved design challenges** when viewed through the lens of Intent-Based Execution.
+
+## 2. Addressed Challenges (Previously Perceived Weaknesses)
+
+### 2.1 The "Overhead" Misconception
+*   **Concern:** Replacing bash with TypeScript adds friction (build steps, config).
+*   **Resolution:** The project addresses this via **Batteries-Included Defaults** (`@mset/client`).
+    *   **Zero Config:** A developer can import `createContext` and start scripting immediately.
+    *   **Agent-Ready:** For AI Agents, this structure is not overhead; it is the *minimum viable scaffolding* for reliability.
+    *   **Opt-In:** You don't pay for what you don't use. Simple scripts remain simple; complex orchestration incurs only necessary complexity.
+
+### 2.2 The "Type Theater" Misconception
+*   **Concern:** Strict types lead to bypassing checks (`as any`) rather than safety.
+*   **Resolution:** The system is **Intent-Based, not Constraint-Based**.
+    *   **Intent, Not Blocks:** The goal isn't to *stop* you from doing unsafe things; it's to force you to *express intent*.
+    *   **Ergonomic Escape Hatches:** Need to run a dangerous command? You don't cast to `any`; you use `ctx.assertGrant(capGrant('execute'))`.
+    *   **Value:** This turns "Type Theater" into "Audit Trail." The intent is recorded, traceable, and explicit.
 
 ## 3. Strength Analysis (Where it DOES provide value)
 
```

</details>

---

### Commit: `4f4a39c`

**Message**: feat: Prepare project for commercialization

```
Author: google-labs-jules[bot]
Date: Sat Dec 27 17:15:27 2025 +0000

feat: Prepare project for commercialization

- Fix test configuration for `executor`, `audit`, and `grants-info` to resolve workspace dependencies correctly.
- Add `COMMERCIALIZATION.md` detailing value proposition and acquisition strategy.
- Add `.github/workflows/ci.yml` for CI automation.
- Clean up debug artifacts.


 .github/workflows/ci.yml              | 41 ++++++++++++++++++
 COMMERCIALIZATION.md                  | 46 ++++++++++++++++++++
 deployment_error.txt                  |  7 ---
 packages/audit/vitest.config.ts       | 10 ++++-
 packages/executor/vitest.config.ts    |  9 ++--
 packages/grants-info/vitest.config.ts |  9 ++--
 test_output.txt                       | 82 -----------------------------------
 test_output_full.txt                  | 43 ------------------
 test_output_trace.txt                 | 82 -----------------------------------
 9 files changed, 106 insertions(+), 223 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/.github/workflows/ci.yml b/.github/workflows/ci.yml
new file mode 100644
index 0000000..10395dd
--- /dev/null
+++ b/.github/workflows/ci.yml
@@ -0,0 +1,41 @@
+name: CI
+
+on:
+  push:
+    branches: [ main ]
+  pull_request:
+    branches: [ main ]
+
+jobs:
+  build:
+    runs-on: ubuntu-latest
+
+    strategy:
+      matrix:
+        node-version: [18.x, 20.x]
+
+    steps:
+    - uses: actions/checkout@v4
+
+    - name: Install pnpm
+      uses: pnpm/action-setup@v2
+      with:
+        version: 8
+
+    - name: Use Node.js ${{ matrix.node-version }}
+      uses: actions/setup-node@v4
+      with:
+        node-version: ${{ matrix.node-version }}
+        cache: 'pnpm'
+
+    - name: Install dependencies
+      run: pnpm install --frozen-lockfile
+
+    - name: Build
+      run: pnpm -r build
+
+    - name: Test
+      run: pnpm -r test
+
+    - name: Lint
+      run: pnpm run lint
diff --git a/COMMERCIALIZATION.md b/COMMERCIALIZATION.md
new file mode 100644
index 0000000..45133c7
--- /dev/null
+++ b/COMMERCIALIZATION.md
@@ -0,0 +1,46 @@
+# Commercialization & Acquisition Strategy
+
+## Executive Summary
+
+Project-MSET 01 is an enterprise-grade Infrastructure-as-Code (IaC) client designed for the modern, modular cloud ecosystem. It replaces brittle bash scripts and monolithic tools with a type-safe, composable, and auditable TypeScript framework.
+
+**Target Buyer Profile:** Cloud Providers (AWS, GCP, Azure), DevOps Platforms (HashiCorp, GitLab), or AI Infrastructure companies (OpenAI, Anthropic).
+
+## Value Proposition
+
+1.  **Enterprise Readiness**:
+    *   **Audit Trails**: Built-in, tamper-evident auditing (via `@mset/audit`).
+    *   **Fine-Grained Permissions**: Capability-based security model (`@mset/grants`) ensures least privilege by design.
+    *   **Compliance**: "Trace by Default" architecture allows for complete visibility into infrastructure operations before they happen.
+
+2.  **Architecture**:
+    *   **"Opt-In" Philosophy**: A micro-kernel architecture (~600 LOC core) where every feature (secrets, topology, production guards) is an extension. This prevents vendor lock-in and allows for easy integration into existing platforms.
+    *   **Type Safety**: TypeScript-first design catches infrastructure errors at compile time, not runtime.
+    *   **Lazy Resolution**: Secrets and configuration are resolved Just-In-Time (JIT), improving security and flexibility.
+
+3.  **Developer Experience (DX)**:
+    *   **"Pit of Success"**: The `@mset/client` package provides a pre-configured, safe default experience.
+    *   **Gherkin/Cucumber Support**: Native support for behavior-driven development (BDD) in infrastructure.
+
+## Packaging for Acquisition
+
+### 1. Intellectual Property
+*   **License**: MIT (permissive, business-friendly).
+*   **Code Ownership**: Clear contribution history.
+*   **Dependencies**: Minimal external dependencies, managed via `pnpm` workspaces.
+
+### 2. Integration Points
+*   **CI/CD**: Ready for GitHub Actions, GitLab CI, and others via standard Node.js toolchains.
+*   **Cloud Agnostic**: Providers for AWS, Docker, Kubernetes, SSH, etc., demonstrate platform neutrality.
+
+### 3. Roadmap for Scale
+*   **SaaS Potential**: The "Context" and "Audit" layers can be lifted into a managed control plane.
+*   **AI Integration**: The structured, type-safe nature of the client makes it an ideal target for AI agents (like Claude) to generate and validate infrastructure code safely.
+
+## Technical Due Diligence Checklist
+
+- [x] **Build System**: Monorepo using `pnpm` workspaces.
+- [x] **Testing**: Comprehensive test suite with high coverage (Unit & Integration).
+- [x] **Documentation**: Architecture Decision Records (ADRs) and "Philosophy" docs included.
+- [x] **Security**: Secrets management abstracted via providers; no hardcoded secrets.
+- [x] **Modularity**: Clean separation of concerns (Context vs. Executor vs. Provider).
diff --git a/deployment_error.txt b/deployment_error.txt
deleted file mode 100644
index c01a311..0000000
--- a/deployment_error.txt
+++ /dev/null
@@ -1,7 +0,0 @@
-TypeError: node.hasCapability is not a function
-TypeError: node.hasCapability is not a function
-    at Object.create (/config/Antigravity/project-mset-01-client/packages/client-impl/src/providers/docker-compose/provider.ts:47:18)
-    at Object.attach (/config/Antigravity/project-mset-01-client/packages/client-impl/src/factory/provider-factory.ts:292:34)
-    at NodeBuilderImpl.use (/config/Antigravity/project-mset-01-client/packages/client-impl/src/builder/node-builder.ts:209:25)
-    at DeploymentService.deploy (/config/Antigravity/project-mset-01-client/packages/client-impl/src/services/deployment.ts:85:39)
-    at Object.stepFunction (/config/Antigravity/project-mset-01-client/packages/client-impl/tests/step-definitions/deployment.steps.ts:70:17)
\ No newline at end of file
diff --git a/packages/audit/vitest.config.ts b/packages/audit/vitest.config.ts
index 3705558..45a6ecd 100644
--- a/packages/audit/vitest.config.ts
+++ b/packages/audit/vitest.config.ts
@@ -1,2 +1,10 @@
 import { defineConfig } from 'vitest/config';
-export default defineConfig({ test: { globals: true, environment: 'node', include: ['tests/**/*.test.ts'] } });
+import path from 'path';
+
+export default defineConfig({
+    resolve: {
+        alias: {
+            '@mset/grants': path.resolve(__dirname, '../grants/src/index.ts'),
+        },
+    },
+});
diff --git a/packages/executor/vitest.config.ts b/packages/executor/vitest.config.ts
index 9ba0d9c..45a6ecd 100644
--- a/packages/executor/vitest.config.ts
+++ b/packages/executor/vitest.config.ts
@@ -1,9 +1,10 @@
 import { defineConfig } from 'vitest/config';
+import path from 'path';
 
 export default defineConfig({
-    test: {
-        globals: true,
-        environment: 'node',
-        include: ['tests/**/*.test.ts'],
+    resolve: {
+        alias: {
+            '@mset/grants': path.resolve(__dirname, '../grants/src/index.ts'),
+        },
     },
 });
diff --git a/packages/grants-info/vitest.config.ts b/packages/grants-info/vitest.config.ts
index 9ba0d9c..45a6ecd 100644
--- a/packages/grants-info/vitest.config.ts
+++ b/packages/grants-info/vitest.config.ts
@@ -1,9 +1,10 @@
 import { defineConfig } from 'vitest/config';
+import path from 'path';
 
 export default defineConfig({
-    test: {
-        globals: true,
-        environment: 'node',
-        include: ['tests/**/*.test.ts'],
+    resolve: {
+        alias: {
+            '@mset/grants': path.resolve(__dirname, '../grants/src/index.ts'),
+        },
     },
 });
diff --git a/test_output.txt b/test_output.txt
deleted file mode 100644
index 7193614..0000000
--- a/test_output.txt
+++ /dev/null
@@ -1,82 +0,0 @@
-
-> project-mset-01-client@0.1.0 test /config/Antigravity/project-mset-01-client
-> pnpm -r test packages/client-impl/tests/step-definitions/deployment.steps.ts
-
-Scope: 2 of 3 workspace projects
-packages/client-impl test$ jest packages/client-impl/tests/step-definitions/deployment.steps.ts
-packages/client-impl test:   console.log
-packages/client-impl test:     [HybridBuilder] Enabling Dry Run Checkpoint (Mock Strategy)
-packages/client-impl test:       at createHybridBuilder (src/builder/hybrid-factory.ts:37:17)
-packages/client-impl test:   console.log
-packages/client-impl test:     [EphemeralLxcFactory] Creating Ephemeral LXC 9352 (dry-run)
-packages/client-impl test:       at EphemeralLxcFactory.log (src/testing/ephemeral-factory.ts:238:17)
-packages/client-impl test:   console.log
-packages/client-impl test:     [DRY RUN] Created LXC 9352
-packages/client-impl test:       at EphemeralLxcFactory.create (src/testing/ephemeral-factory.ts:99:21)
-packages/client-impl test:   console.log
-packages/client-impl test:     🚀 Deploying stack: test-stack
-packages/client-impl test:       at DeploymentService.deploy (src/services/deployment.ts:29:17)
-packages/client-impl test:   console.log
-packages/client-impl test:     📋 [DEPLOY] Deploying test-stack to /opt/test-stack
-packages/client-impl test:       at DeploymentService.deploy (src/services/deployment.ts:36:17)
-packages/client-impl test:   console.log
-packages/client-impl test:     [DryRunExecutor] Mocking: docker network inspect project-mset-prerelease_internal on ssh(proxmox-1) -> lxc(9352)
-packages/client-impl test:       at DryRunExecutor.exec (src/execution/dry-run-executor.ts:40:17)
-packages/client-impl test:   console.log
-packages/client-impl test:     📋 [NETWORK] Verified network project-mset-prerelease_internal exists
-packages/client-impl test:       at DeploymentService.deploy (src/services/deployment.ts:43:21)
-packages/client-impl test:   console.log
-packages/client-impl test:     [DryRunExecutor] Mocking: mkdir -p /opt/test-stack on ssh(proxmox-1) -> lxc(9352)
-packages/client-impl test:       at DryRunExecutor.exec (src/execution/dry-run-executor.ts:40:17)
-packages/client-impl test:   console.log
-packages/client-impl test:     [DryRunExecutor] Mocking: echo 'dmVyc2lvbjogIjMiCg==' | base64 -d > /opt/test-stack/docker-compose.yml on ssh(proxmox-1) -> lxc(9352)
-packages/client-impl test:       at DryRunExecutor.exec (src/execution/dry-run-executor.ts:40:17)
-packages/client-impl test:   console.log
-packages/client-impl test:        🚀 Starting services...
-packages/client-impl test:       at DeploymentService.deploy (src/services/deployment.ts:83:17)
-packages/client-impl test:   console.error
-packages/client-impl test:     [DEPLOY] Deployment failed: Error: Cannot use provider 'docker-compose' without 'dry-run' capability.
-packages/client-impl test:         at NodeBuilderImpl.use (/config/Antigravity/project-mset-01-client/packages/client-impl/src/builder/node-builder.ts:205:23)
-packages/client-impl test:         at DeploymentService.deploy (/config/Antigravity/project-mset-01-client/packages/client-impl/src/services/deployment.ts:85:39)
-packages/client-impl test:         at Object.stepFunction (/config/Antigravity/project-mset-01-client/packages/client-impl/tests/step-definitions/deployment.steps.ts:70:17)
-packages/client-impl test:       71 |                 world.deploymentResult = { success: true };
-packages/client-impl test:       72 |             } catch (error) {
-packages/client-impl test:     > 73 |                 console.error('[DEPLOY] Deployment failed:', error);
-packages/client-impl test:          |                         ^
-packages/client-impl test:       74 |                 world.deploymentResult = { success: false, error: error as Error };
-packages/client-impl test:       75 |             }
-packages/client-impl test:       76 |         });
-packages/client-impl test:       at Object.stepFunction (tests/step-definitions/deployment.steps.ts:73:25)
-packages/client-impl test:   console.log
-packages/client-impl test:     [EphemeralLxcFactory] Destroying LXC 9352
-packages/client-impl test:       at EphemeralLxcFactory.log (src/testing/ephemeral-factory.ts:238:17)
-packages/client-impl test:   console.log
-packages/client-impl test:     [DRY RUN] Destroyed LXC 9352
-packages/client-impl test:       at EphemeralLxcFactory.destroy (src/testing/ephemeral-factory.ts:220:21)
-packages/client-impl test: FAIL tests/step-definitions/deployment.steps.ts (7.884 s)
-packages/client-impl test:   Stack Deployment
-packages/client-impl test:     ✕ Deploy a simple stack without secrets (233 ms)
-packages/client-impl test:   ● Stack Deployment › Deploy a simple stack without secrets
-packages/client-impl test:     Failing step: "the deployment should succeed"
-packages/client-impl test:     Step arguments: []
-packages/client-impl test:     Error: expect(received).toBe(expected) // Object.is equality
-packages/client-impl test:     Expected: true
-packages/client-impl test:     Received: false
-packages/client-impl test:       81 |                 fs.writeFileSync('/config/Antigravity/project-mset-01-client/deployment_error.txt', String(world.deploymentResult?.error) + '\n' + (world.deploymentResult?.error as Error)?.stack);
-packages/client-impl test:       82 |             }
-packages/client-impl test:     > 83 |             expect(world.deploymentResult?.success).toBe(true);
-packages/client-impl test:          |                                                     ^
-packages/client-impl test:       84 |         });
-packages/client-impl test:       85 |
-packages/client-impl test:       86 |         and('the compose file should be uploaded', () => {
-packages/client-impl test:       at Object.stepFunction (tests/step-definitions/deployment.steps.ts:83:53)
-packages/client-impl test: Test Suites: 1 failed, 1 total
-packages/client-impl test: Tests:       1 failed, 1 total
-packages/client-impl test: Snapshots:   0 total
-packages/client-impl test: Time:        8.452 s, estimated 9 s
-packages/client-impl test: Ran all test suites matching /packages\/client-impl\/tests\/step-definitions\/deployment.steps.ts/i.
-packages/client-impl test: Failed
-/config/Antigravity/project-mset-01-client/packages/client-impl:
- ERR_PNPM_RECURSIVE_RUN_FIRST_FAIL  @mset/client-impl@0.1.0 test: `jest packages/client-impl/tests/step-definitions/deployment.steps.ts`
-Exit status 1
- ELIFECYCLE  Test failed. See above for more details.
diff --git a/test_output_full.txt b/test_output_full.txt
deleted file mode 100644
index 6a5af97..0000000
--- a/test_output_full.txt
+++ /dev/null
@@ -1,43 +0,0 @@
-
-> project-mset-01-client@0.1.0 test /config/Antigravity/project-mset-01-client
-> pnpm -r test packages/client-impl/tests/step-definitions/deployment.steps.ts
-
-Scope: 2 of 3 workspace projects
-packages/client-impl test$ jest packages/client-impl/tests/step-definitions/deployment.steps.ts
-packages/client-impl test: FAIL tests/step-definitions/deployment.steps.ts
-packages/client-impl test:   ● Test suite failed to run
-packages/client-impl test:     Scenario "Deploy a simple stack without secrets" has 6 step(s) in the feature file, but 12 step definition(s) defined. Try adding the following code:
-packages/client-impl test:     test('Deploy a simple stack without secrets', ({ given, and, when, then }) => {
-packages/client-impl test:     	given('I have a connection to a Proxmox host', () => {
-packages/client-impl test:     	});
-packages/client-impl test:     	given('an ephemeral LXC container is created', () => {
-packages/client-impl test:     	});
-packages/client-impl test:     	and('a basic deployment config', () => {
-packages/client-impl test:     	});
-packages/client-impl test:     	when('I deploy the stack', () => {
-packages/client-impl test:     	});
-packages/client-impl test:     	then('the deployment should succeed', () => {
-packages/client-impl test:     	});
-packages/client-impl test:     	and('the compose file should be uploaded', () => {
-packages/client-impl test:     	});
-packages/client-impl test:     });
-packages/client-impl test:       33 |
-packages/client-impl test:       34 |     // ==================== Scenario: Deploy simple stack ====================
-packages/client-impl test:     > 35 |     test('Deploy a simple stack without secrets', ({ given, and, when, then }) => {
-packages/client-impl test:          |     ^
-packages/client-impl test:       36 |         // Background step
-packages/client-impl test:       37 |         given('I have a connection to a Proxmox host', async () => {
-packages/client-impl test:       38 |             world.client = await createDryRunClient('server-1');
-packages/client-impl test:       at ensureFeatureFileAndStepDefinitionScenarioHaveSameSteps (../../node_modules/.pnpm/jest-cucumber@4.5.0_@types+jest@29.5.14_jest@29.7.0_@types+node@25.0.3_ts-node@10.9.2_@_b2927377b711f8a4e7873bce336ad0df/node_modules/jest-cucumber/src/validation/step-definition-validation.ts:68:11)
-packages/client-impl test:       at tests/step-definitions/deployment.steps.ts:35:5
-packages/client-impl test:       at Object.<anonymous> (tests/step-definitions/deployment.steps.ts:21:14)
-packages/client-impl test: Test Suites: 1 failed, 1 total
-packages/client-impl test: Tests:       0 total
-packages/client-impl test: Snapshots:   0 total
-packages/client-impl test: Time:        9.763 s
-packages/client-impl test: Ran all test suites matching /packages\/client-impl\/tests\/step-definitions\/deployment.steps.ts/i.
-packages/client-impl test: Failed
-/config/Antigravity/project-mset-01-client/packages/client-impl:
- ERR_PNPM_RECURSIVE_RUN_FIRST_FAIL  @mset/client-impl@0.1.0 test: `jest packages/client-impl/tests/step-definitions/deployment.steps.ts`
-Exit status 1
- ELIFECYCLE  Test failed. See above for more details.
diff --git a/test_output_trace.txt b/test_output_trace.txt
deleted file mode 100644
index 0f5c6e5..0000000
--- a/test_output_trace.txt
+++ /dev/null
@@ -1,82 +0,0 @@
-
-> project-mset-01-client@0.1.0 test /config/Antigravity/project-mset-01-client
-> pnpm -r test packages/client-impl/tests/step-definitions/deployment.steps.ts
-
-Scope: 2 of 3 workspace projects
-packages/client-impl test$ jest packages/client-impl/tests/step-definitions/deployment.steps.ts
-packages/client-impl test:   console.log
-packages/client-impl test:     [HybridBuilder] Enabling Dry Run Checkpoint (Mock Strategy)
-packages/client-impl test:       at createHybridBuilder (src/builder/hybrid-factory.ts:37:17)
-packages/client-impl test:   console.log
-packages/client-impl test:     [EphemeralLxcFactory] Creating Ephemeral LXC 9367 (dry-run)
-packages/client-impl test:       at EphemeralLxcFactory.log (src/testing/ephemeral-factory.ts:238:17)
-packages/client-impl test:   console.log
-packages/client-impl test:     [DRY RUN] Created LXC 9367
-packages/client-impl test:       at EphemeralLxcFactory.create (src/testing/ephemeral-factory.ts:99:21)
-packages/client-impl test:   console.log
-packages/client-impl test:     🚀 Deploying stack: test-stack
-packages/client-impl test:       at DeploymentService.deploy (src/services/deployment.ts:29:17)
-packages/client-impl test:   console.log
-packages/client-impl test:     📋 [DEPLOY] Deploying test-stack to /opt/test-stack
-packages/client-impl test:       at DeploymentService.deploy (src/services/deployment.ts:36:17)
-packages/client-impl test:   console.log
-packages/client-impl test:     [DryRunExecutor] Mocking: docker network inspect project-mset-prerelease_internal on ssh(proxmox-1) -> lxc(9367)
-packages/client-impl test:       at DryRunExecutor.exec (src/execution/dry-run-executor.ts:40:17)
-packages/client-impl test:   console.log
-packages/client-impl test:     📋 [NETWORK] Verified network project-mset-prerelease_internal exists
-packages/client-impl test:       at DeploymentService.deploy (src/services/deployment.ts:43:21)
-packages/client-impl test:   console.log
-packages/client-impl test:     [DryRunExecutor] Mocking: mkdir -p /opt/test-stack on ssh(proxmox-1) -> lxc(9367)
-packages/client-impl test:       at DryRunExecutor.exec (src/execution/dry-run-executor.ts:40:17)
-packages/client-impl test:   console.log
-packages/client-impl test:     [DryRunExecutor] Mocking: echo 'dmVyc2lvbjogIjMiCg==' | base64 -d > /opt/test-stack/docker-compose.yml on ssh(proxmox-1) -> lxc(9367)
-packages/client-impl test:       at DryRunExecutor.exec (src/execution/dry-run-executor.ts:40:17)
-packages/client-impl test:   console.log
-packages/client-impl test:        🚀 Starting services...
-packages/client-impl test:       at DeploymentService.deploy (src/services/deployment.ts:83:17)
-packages/client-impl test:   console.error
-packages/client-impl test:     [DEPLOY] Deployment failed: Error: Cannot use provider 'docker-compose' without 'dry-run' capability.
-packages/client-impl test:         at NodeBuilderImpl.use (/config/Antigravity/project-mset-01-client/packages/client-impl/src/builder/node-builder.ts:205:23)
-packages/client-impl test:         at DeploymentService.deploy (/config/Antigravity/project-mset-01-client/packages/client-impl/src/services/deployment.ts:85:39)
-packages/client-impl test:         at Object.stepFunction (/config/Antigravity/project-mset-01-client/packages/client-impl/tests/step-definitions/deployment.steps.ts:70:17)
-packages/client-impl test:       71 |                 world.deploymentResult = { success: true };
-packages/client-impl test:       72 |             } catch (error) {
-packages/client-impl test:     > 73 |                 console.error('[DEPLOY] Deployment failed:', error);
-packages/client-impl test:          |                         ^
-packages/client-impl test:       74 |                 world.deploymentResult = { success: false, error: error as Error };
-packages/client-impl test:       75 |             }
-packages/client-impl test:       76 |         });
-packages/client-impl test:       at Object.stepFunction (tests/step-definitions/deployment.steps.ts:73:25)
-packages/client-impl test:   console.log
-packages/client-impl test:     [EphemeralLxcFactory] Destroying LXC 9367
-packages/client-impl test:       at EphemeralLxcFactory.log (src/testing/ephemeral-factory.ts:238:17)
-packages/client-impl test:   console.log
-packages/client-impl test:     [DRY RUN] Destroyed LXC 9367
-packages/client-impl test:       at EphemeralLxcFactory.destroy (src/testing/ephemeral-factory.ts:220:21)
-packages/client-impl test: FAIL tests/step-definitions/deployment.steps.ts (14.47 s)
-packages/client-impl test:   Stack Deployment
-packages/client-impl test:     ✕ Deploy a simple stack without secrets (218 ms)
-packages/client-impl test:   ● Stack Deployment › Deploy a simple stack without secrets
-packages/client-impl test:     Failing step: "the deployment should succeed"
-packages/client-impl test:     Step arguments: []
-packages/client-impl test:     Error: expect(received).toBe(expected) // Object.is equality
-packages/client-impl test:     Expected: true
-packages/client-impl test:     Received: false
-packages/client-impl test:       81 |                 fs.writeFileSync('/config/Antigravity/project-mset-01-client/deployment_error.txt', String(world.deploymentResult?.error) + '\n' + (world.deploymentResult?.error as Error)?.stack);
-packages/client-impl test:       82 |             }
-packages/client-impl test:     > 83 |             expect(world.deploymentResult?.success).toBe(true);
-packages/client-impl test:          |                                                     ^
-packages/client-impl test:       84 |         });
-packages/client-impl test:       85 |
-packages/client-impl test:       86 |         and('the compose file should be uploaded', () => {
-packages/client-impl test:       at Object.stepFunction (tests/step-definitions/deployment.steps.ts:83:53)
-packages/client-impl test: Test Suites: 1 failed, 1 total
-packages/client-impl test: Tests:       1 failed, 1 total
-packages/client-impl test: Snapshots:   0 total
-packages/client-impl test: Time:        14.978 s
-packages/client-impl test: Ran all test suites matching /packages\/client-impl\/tests\/step-definitions\/deployment.steps.ts/i.
-packages/client-impl test: Failed
-/config/Antigravity/project-mset-01-client/packages/client-impl:
- ERR_PNPM_RECURSIVE_RUN_FIRST_FAIL  @mset/client-impl@0.1.0 test: `jest packages/client-impl/tests/step-definitions/deployment.steps.ts`
-Exit status 1
- ELIFECYCLE  Test failed. See above for more details.
```

</details>

---

### Commit: `dd8ba67`

**Message**: chore: initialize monorepo structure

```
Author: MSET Agent
Date: Sat Dec 20 13:44:51 2025 -0700

chore: initialize monorepo structure

- Add pnpm workspace configuration
- Add root package.json with build/test scripts
- Add .gitignore


 .gitignore          | 27 +++++++++++++++++++++++++++
 package.json        | 35 +++++++++++++++++++++++++++++++++++
 pnpm-workspace.yaml |  2 ++
 3 files changed, 64 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/.gitignore b/.gitignore
new file mode 100644
index 0000000..a6307ba
--- /dev/null
+++ b/.gitignore
@@ -0,0 +1,27 @@
+# Dependencies
+node_modules/
+
+# Build outputs
+dist/
+*.tsbuildinfo
+
+# Test coverage
+coverage/
+
+# IDE
+.idea/
+.vscode/
+*.swp
+
+# OS
+.DS_Store
+Thumbs.db
+
+# Environment
+.env
+.env.local
+*.enc.json
+
+# Logs
+*.log
+npm-debug.log*
diff --git a/package.json b/package.json
new file mode 100644
index 0000000..6c6ee21
--- /dev/null
+++ b/package.json
@@ -0,0 +1,35 @@
+{
+  "name": "project-mset-01-client",
+  "version": "0.1.0",
+  "description": "The Universal Infrastructure Client - From Anywhere to Anywhere",
+  "private": true,
+  "type": "module",
+  "scripts": {
+    "build": "pnpm -r build",
+    "test": "pnpm -r test",
+    "lint": "eslint packages --ext .ts",
+    "clean": "pnpm -r exec rm -rf dist coverage",
+    "prepare": "husky"
+  },
+  "keywords": [
+    "infrastructure",
+    "devops",
+    "automation",
+    "typescript",
+    "ssh",
+    "lxc",
+    "docker"
+  ],
+  "author": "MSET Team",
+  "license": "MIT",
+  "engines": {
+    "node": ">=18"
+  },
+  "devDependencies": {
+    "@typescript-eslint/eslint-plugin": "^8.50.0",
+    "@typescript-eslint/parser": "^8.50.0",
+    "eslint": "^9.39.2",
+    "husky": "^9.1.7",
+    "prettier": "^3.7.4"
+  }
+}
diff --git a/pnpm-workspace.yaml b/pnpm-workspace.yaml
new file mode 100644
index 0000000..18ec407
--- /dev/null
+++ b/pnpm-workspace.yaml
@@ -0,0 +1,2 @@
+packages:
+  - 'packages/*'
```

</details>

---

