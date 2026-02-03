# Archaeology Review: deprecation

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `deprecation` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/deprecation-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: deprecation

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
5. **Focus on your domain**: Only analyze patterns relevant to `deprecation`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `deprecation`

```
c8f39cf feat(experiments): add DockerCompose provider module + remove deprecated providers
```

---

## Commit Details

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

