# Archaeology Review: test-infrastructure

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `test-infrastructure` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/test-infrastructure-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: test-infrastructure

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
5. **Focus on your domain**: Only analyze patterns relevant to `test-infrastructure`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `test-infrastructure`

```
a393c5a fix(runbook): use mock vault in trace mode
fd63a5a refactor: eliminate builder casts and finalize auto-mock pattern
d62c825 feat: add auto-mock strategy pattern for providers
4dbe23c docs: Update DRY_RUN.md with mset() mock mode and current patterns
52437de feat(executor): implement execution engine (real, mock, trace, dryrun)
4a0ccb0 feat: Phase 1 - Add TraceExecutor, MockerExecutor, and new capabilities
```

---

## Commit Details

### Commit: `a393c5a`

**Message**: fix(runbook): use mock vault in trace mode

```
Author: Shadow Runner
Date: Sat Jan 3 18:21:57 2026 -0700

fix(runbook): use mock vault in trace mode

- Trace mode now uses mock vault values instead of requiring actual secrets
- Allows running trace mode without secrets file for validation
- Commands logged with [MOCK:PROXMOX_HOST_X] placeholders


 packages/runbooks/zero-to-one/src/runner.ts | 12 +++++++++++-
 1 file changed, 11 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/runbooks/zero-to-one/src/runner.ts b/packages/runbooks/zero-to-one/src/runner.ts
index 64f9117..ed2d0ea 100644
--- a/packages/runbooks/zero-to-one/src/runner.ts
+++ b/packages/runbooks/zero-to-one/src/runner.ts
@@ -54,9 +54,19 @@ export interface ExecutionContext {
  */
 async function createContext(opts: ZeroToOneOptions): Promise<ExecutionContext> {
     const projectRoot = opts.projectRoot ?? process.cwd();
-    const vault = new VaultSecretProvider({ projectRoot });
     const commands: CommandEntry[] = [];
 
+    // In trace mode, use mock vault values
+    // In execute mode, use real vault
+    const vault = opts.mode === 'trace'
+        ? {
+            resolve: async (name: string) => ({
+                value: `[MOCK:${name}]`,
+                source: 'trace-mode',
+            }),
+        } as VaultSecretProvider
+        : new VaultSecretProvider({ projectRoot });
+
     const exec = async (hosts: string[], command: string) => {
         const entry: CommandEntry = {
             command,
```

</details>

---

### Commit: `fd63a5a`

**Message**: refactor: eliminate builder casts and finalize auto-mock pattern

```
Author: MSET Agent
Date: Mon Dec 29 16:26:17 2025 -0700

refactor: eliminate builder casts and finalize auto-mock pattern

- Refactor SpawnBuilder and ProviderBuilder to use immutable pattern (removing as unknown as casts)
- Refactor KubernetesProvider to use withAutoMock()
- Improve auto-mock stringification for objects
- Update tests to match new builder patterns


 packages/contrib/src/auto-mock.ts                | 29 ++++++--
 packages/contrib/src/define-provider.ts          | 80 ++++++++++------------
 packages/provider-docker-compose/src/provider.ts | 48 +++----------
 packages/provider-kubernetes/src/provider.ts     | 87 ++++++++----------------
 packages/spawn/src/builder.ts                    | 24 +++----
 test_signal.txt                                  |  1 +
 6 files changed, 108 insertions(+), 161 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/src/auto-mock.ts b/packages/contrib/src/auto-mock.ts
index 390db17..ef53cb6 100644
--- a/packages/contrib/src/auto-mock.ts
+++ b/packages/contrib/src/auto-mock.ts
@@ -87,9 +87,17 @@ export function createAutoMockFunction(
 
         switch (strategy) {
             case MockStrategy.LABELED:
-                const argsStr = args.map(a =>
-                    typeof a === 'string' ? `"${a}"` : String(a)
-                ).join(', ');
+                const argsStr = args.map(a => {
+                    if (typeof a === 'string') return `"${a}"`;
+                    if (typeof a === 'object' && a !== null) {
+                        try {
+                            return JSON.stringify(a);
+                        } catch {
+                            return String(a);
+                        }
+                    }
+                    return String(a);
+                }).join(', ');
                 return `[MOCK] ${methodName}(${argsStr})`;
 
             case MockStrategy.EMPTY:
@@ -100,9 +108,17 @@ export function createAutoMockFunction(
 
             case MockStrategy.RECORDING:
                 // Recording also returns labeled for visibility
-                const recArgsStr = args.map(a =>
-                    typeof a === 'string' ? `"${a}"` : String(a)
-                ).join(', ');
+                const recArgsStr = args.map(a => {
+                    if (typeof a === 'string') return `"${a}"`;
+                    if (typeof a === 'object' && a !== null) {
+                        try {
+                            return JSON.stringify(a);
+                        } catch {
+                            return String(a);
+                        }
+                    }
+                    return String(a);
+                }).join(', ');
                 return `[MOCK] ${methodName}(${recArgsStr})`;
 
             default:
@@ -111,6 +127,7 @@ export function createAutoMockFunction(
     };
 }
 
+
 /**
  * Create a Proxy-based auto-mock for an API type.
  * 
diff --git a/packages/contrib/src/define-provider.ts b/packages/contrib/src/define-provider.ts
index 5c94582..49357f0 100644
--- a/packages/contrib/src/define-provider.ts
+++ b/packages/contrib/src/define-provider.ts
@@ -36,68 +36,64 @@ export interface ProviderDefinition<API, Req extends Grant, Config = void> exten
  * Builder for creating providers with fluent API
  */
 export class ProviderBuilder<API, Req extends Grant = never, Config = void> {
-    private readonly providerName: string;
-    private requiredGrants: Grant[] = [];
-    private mockFactory?: MockFactory<API, Config>;
-    private realFactory?: RealFactory<API, Req, Config>;
-    private autoMockOptions?: AutoMockOptions<API>;
-
-    constructor(name: string) {
-        this.providerName = name;
-    }
+    constructor(
+        private readonly providerName: string,
+        private readonly requiredGrants: Grant[] = [],
+        private readonly mockFactory?: MockFactory<any, Config>,
+        private readonly realFactory?: RealFactory<any, any, Config>,
+        private readonly autoMockOptions?: AutoMockOptions<any>
+    ) { }
 
     /**
      * Specify required grants for this provider
      */
     requires<R extends Grant>(...grants: R[]): ProviderBuilder<API, Req | R, Config> {
-        this.requiredGrants.push(...grants);
-        return this as unknown as ProviderBuilder<API, Req | R, Config>;
+        return new ProviderBuilder<API, Req | R, Config>(
+            this.providerName,
+            [...this.requiredGrants, ...grants],
+            this.mockFactory,
+            this.realFactory,
+            this.autoMockOptions
+        );
     }
 
     /**
      * Define the mock implementation manually.
-     * 
-     * @example
-     * .withMock(() => ({
-     *     run: async (cmd) => `[MOCK] ${cmd}`,
-     * }))
      */
     withMock<A>(factory: MockFactory<A, Config>): ProviderBuilder<A, Req, Config> {
-        this.mockFactory = factory as unknown as MockFactory<API, Config>;
-        return this as unknown as ProviderBuilder<A, Req, Config>;
+        return new ProviderBuilder<A, Req, Config>(
+            this.providerName,
+            this.requiredGrants,
+            factory,
+            this.realFactory,
+            this.autoMockOptions
+        );
     }
 
     /**
      * Use auto-generated mock implementation.
-     * 
-     * When the provider is used in mock mode, method calls will be
-     * automatically handled based on the specified strategy.
-     * 
-     * @example
-     * // Default: returns [MOCK] methodName(args)
-     * .withAutoMock()
-     * 
-     * // With specific strategy
-     * .withAutoMock({ strategy: MockStrategy.RECORDING })
-     * 
-     * // With overrides for specific methods
-     * .withAutoMock({
-     *     overrides: {
-     *         version: async () => 'v1.0.0-mock',
-     *     }
-     * })
      */
     withAutoMock(options: AutoMockOptions<API> = {}): ProviderBuilder<API, Req, Config> {
-        this.autoMockOptions = options;
-        return this;
+        return new ProviderBuilder<API, Req, Config>(
+            this.providerName,
+            this.requiredGrants,
+            this.mockFactory,
+            this.realFactory,
+            options
+        );
     }
 
     /**
      * Define the real implementation
      */
     withReal<A>(factory: RealFactory<A, Req, Config>): ProviderBuilder<A, Req, Config> {
-        this.realFactory = factory as unknown as RealFactory<API, Req, Config>;
-        return this as unknown as ProviderBuilder<A, Req, Config>;
+        return new ProviderBuilder<A, Req, Config>(
+            this.providerName,
+            this.requiredGrants,
+            this.mockFactory,
+            factory,
+            this.autoMockOptions
+        );
     }
 
     /**
@@ -122,11 +118,9 @@ export class ProviderBuilder<API, Req extends Grant = never, Config = void> {
             _requiresMarker: undefined as unknown as Req,
 
             createMock(config: Config): API {
-                // Use explicit mock factory if provided
                 if (mockFactory) {
                     return mockFactory(config);
                 }
-                // Otherwise use auto-mock
                 return createAutoMock<API>(autoMockOptions);
             },
 
@@ -135,17 +129,14 @@ export class ProviderBuilder<API, Req extends Grant = never, Config = void> {
             },
 
             attach<G extends Grant>(ctx: IContext<G>): Has<G, Req> extends true ? API : never {
-                // At runtime, check if we have execute capability using public API
                 const hasExecute = ctx.hasCapability('execute');
 
                 if (hasExecute) {
                     return realFactory(ctx as unknown as IContext<Req>, undefined as Config) as Has<G, Req> extends true ? API : never;
                 } else {
-                    // Use explicit mock factory if provided
                     if (mockFactory) {
                         return mockFactory(undefined as Config) as Has<G, Req> extends true ? API : never;
                     }
-                    // Otherwise use auto-mock
                     return createAutoMock<API>(autoMockOptions) as Has<G, Req> extends true ? API : never;
                 }
             },
@@ -153,6 +144,7 @@ export class ProviderBuilder<API, Req extends Grant = never, Config = void> {
     }
 }
 
+
 /**
  * Entry point for defining providers
  * 
diff --git a/packages/provider-docker-compose/src/provider.ts b/packages/provider-docker-compose/src/provider.ts
index 4256f7b..6d582c2 100644
--- a/packages/provider-docker-compose/src/provider.ts
+++ b/packages/provider-docker-compose/src/provider.ts
@@ -122,44 +122,16 @@ db-1     | [2024-01-01 12:00:00] PostgreSQL started`;
 export const DockerComposeProvider = defineProvider('docker-compose')
     .requires(capGrant('execute'))
     .requires(platGrant('linux'))
-    .withMock((): DockerComposeAPI => ({
-        async up(workDir: string, options?: DockerComposeUpOptions): Promise<string> {
-            const cmd = buildUpCommand(workDir, options);
-            return `[MOCK] ${cmd}\nCreating network "app_default" with the default driver\nCreating app-web-1 ... done\nCreating app-db-1  ... done`;
-        },
-
-        async down(workDir: string, options?: DockerComposeDownOptions): Promise<string> {
-            const cmd = buildDownCommand(workDir, options);
-            return `[MOCK] ${cmd}\nStopping app-web-1 ... done\nStopping app-db-1  ... done\nRemoving app-web-1 ... done\nRemoving app-db-1  ... done`;
-        },
-
-        async logs(workDir: string, service?: string, options?: DockerComposeLogsOptions): Promise<string> {
-            return MOCK_LOGS_OUTPUT;
-        },
-
-        async build(workDir: string, service?: string, options?: DockerComposeBuildOptions): Promise<string> {
-            const cmd = buildBuildCommand(workDir, service, options);
-            return `[MOCK] ${cmd}\nBuilding web\nStep 1/3 : FROM nginx:alpine\n ---> Using cache\nSuccessfully built abc123`;
-        },
-
-        async ps(workDir: string): Promise<string> {
-            return MOCK_PS_OUTPUT;
-        },
-
-        async restart(workDir: string, service?: string): Promise<string> {
-            const svc = service ? ` ${service}` : '';
-            return `[MOCK] docker compose -f ${workDir}/docker-compose.yml restart${svc}\nRestarting app-web-1 ... done`;
-        },
-
-        async pull(workDir: string, service?: string): Promise<string> {
-            const svc = service ? ` ${service}` : '';
-            return `[MOCK] docker compose -f ${workDir}/docker-compose.yml pull${svc}\nPulling web ... done`;
-        },
-
-        async exec(workDir: string, service: string, command: string): Promise<string> {
-            return `[MOCK] docker compose -f ${workDir}/docker-compose.yml exec ${service} ${command}\nmock-output`;
-        },
-    }))
+    .withAutoMock({
+        overrides: {
+            up: async (workDir: string, options?: DockerComposeUpOptions) => `[MOCK] ${buildUpCommand(workDir, options)}\nCreating app-web-1 ... done`,
+            down: async (workDir: string, options?: DockerComposeDownOptions) => `[MOCK] ${buildDownCommand(workDir, options)}\nStopping app-web-1 ... done`,
+            build: async (workDir: string, service?: string, options?: DockerComposeBuildOptions) => `[MOCK] ${buildBuildCommand(workDir, service, options)}\nSuccessfully built abc123`,
+            pull: async (workDir: string, service?: string) => `[MOCK] pull("${workDir}"${service ? `, "${service}"` : ''})\ndone`,
+            ps: async () => MOCK_PS_OUTPUT,
+            logs: async () => MOCK_LOGS_OUTPUT,
+        }
+    })
     .withReal((ctx): DockerComposeAPI => ({
         async up(workDir: string, options?: DockerComposeUpOptions): Promise<string> {
             const cmd = buildUpCommand(workDir, options);
diff --git a/packages/provider-kubernetes/src/provider.ts b/packages/provider-kubernetes/src/provider.ts
index acdd1d5..32c16d6 100644
--- a/packages/provider-kubernetes/src/provider.ts
+++ b/packages/provider-kubernetes/src/provider.ts
@@ -106,64 +106,37 @@ const MOCK_LOGS = `[2024-01-01T12:00:00Z] Starting application...
 export const KubernetesProvider = defineProvider('kubernetes')
     .requires(capGrant('execute'))
     .requires(platGrant('linux'))
-    .withMock((): KubernetesAPI => ({
-        async kubectl(args: string): Promise<string> {
-            return `[MOCK] kubectl ${args}`;
-        },
-
-        async apply(path: string, options?: K8sApplyOptions): Promise<string> {
-            const cmd = buildApplyCommand(path, options);
-            return `[MOCK] ${cmd}\ndeployment.apps/nginx configured\nservice/nginx created`;
-        },
-
-        async delete(resource: string, name: string, options?: K8sDeleteOptions): Promise<string> {
-            const cmd = buildDeleteCommand(resource, name, options);
-            return `[MOCK] ${cmd}\n${resource} "${name}" deleted`;
-        },
-
-        async get(resource: string, options?: K8sGetOptions): Promise<string> {
-            if (resource === 'pods') return MOCK_PODS;
-            if (resource === 'deployments') return MOCK_DEPLOYMENTS;
-            return `[MOCK] kubectl get ${resource}\nNo resources found`;
-        },
-
-        async describe(resource: string, name: string, options?: { namespace?: string }): Promise<string> {
-            const ns = options?.namespace ? ` -n ${options.namespace}` : '';
-            return `[MOCK] kubectl describe ${resource} ${name}${ns}\nName: ${name}\nNamespace: default\nStatus: Running`;
-        },
-
-        async logs(podName: string, options?: K8sLogsOptions): Promise<string> {
-            return MOCK_LOGS;
-        },
-
-        async exec(podName: string, command: string, options?: K8sExecOptions): Promise<string> {
-            const container = options?.container ? ` -c ${options.container}` : '';
-            return `[MOCK] kubectl exec ${podName}${container} -- ${command}\nmock-output`;
-        },
-
-        async scale(resource: string, name: string, replicas: number, options?: { namespace?: string }): Promise<string> {
-            const ns = options?.namespace ? ` -n ${options.namespace}` : '';
-            return `[MOCK] kubectl scale ${resource}/${name} --replicas=${replicas}${ns}\n${resource}.apps/${name} scaled`;
-        },
-
-        async clusterInfo(): Promise<string> {
-            return MOCK_CLUSTER_INFO;
-        },
-
-        async currentContext(): Promise<string> {
-            return 'mock-context';
-        },
-
-        async getContexts(): Promise<string> {
-            return `CURRENT   NAME           CLUSTER        AUTHINFO
+    .withAutoMock({
+        overrides: {
+            kubectl: async (args: string) => `[MOCK] kubectl ${args}`,
+            apply: async (path: string, options?: K8sApplyOptions) => `[MOCK] ${buildApplyCommand(path, options)}\ndeployment.apps/nginx configured\nservice/nginx created`,
+            delete: async (resource: string, name: string, options?: K8sDeleteOptions) => `[MOCK] ${buildDeleteCommand(resource, name, options)}\n${resource} "${name}" deleted`,
+            get: async (resource: string, options?: K8sGetOptions) => {
+                if (resource === 'pods') return MOCK_PODS;
+                if (resource === 'deployments') return MOCK_DEPLOYMENTS;
+                return `[MOCK] kubectl get ${resource}\nNo resources found`;
+            },
+            describe: async (resource: string, name: string, options?: { namespace?: string }) => {
+                const ns = options?.namespace ? ` -n ${options.namespace}` : '';
+                return `[MOCK] kubectl describe ${resource} ${name}${ns}\nName: ${name}\nNamespace: default\nStatus: Running`;
+            },
+            logs: async () => MOCK_LOGS,
+            exec: async (podName: string, command: string, options?: K8sExecOptions) => {
+                const container = options?.container ? ` -c ${options.container}` : '';
+                return `[MOCK] kubectl exec ${podName}${container} -- ${command}\nmock-output`;
+            },
+            scale: async (resource: string, name: string, replicas: number, options?: { namespace?: string }) => {
+                const ns = options?.namespace ? ` -n ${options.namespace}` : '';
+                return `[MOCK] kubectl scale ${resource}/${name} --replicas=${replicas}${ns}\n${resource}.apps/${name} scaled`;
+            },
+            clusterInfo: async () => MOCK_CLUSTER_INFO,
+            currentContext: async () => 'mock-context',
+            getContexts: async () => `CURRENT   NAME           CLUSTER        AUTHINFO
 *         mock-context   mock-cluster   mock-user
-          prod-context   prod-cluster   prod-user`;
-        },
-
-        async useContext(context: string): Promise<string> {
-            return `Switched to context "${context}".`;
-        },
-    }))
+          prod-context   prod-cluster   prod-user`,
+            useContext: async (context: string) => `Switched to context "${context}".`,
+        }
+    })
     .withReal((ctx): KubernetesAPI => ({
         async kubectl(args: string): Promise<string> {
             return localExecOrThrow(`kubectl ${args}`);
diff --git a/packages/spawn/src/builder.ts b/packages/spawn/src/builder.ts
index b9c9e87..151a347 100644
--- a/packages/spawn/src/builder.ts
+++ b/packages/spawn/src/builder.ts
@@ -28,17 +28,14 @@ import { ContextImpl } from '@mset/context';
  * @template G The union of grants accumulated so far
  */
 export class SpawnBuilder<G extends Grant = never> {
-    private readonly _grants: Grant[] = [];
+    constructor(private readonly _grants: Grant[] = []) { }
 
     /**
      * Add a capability grant
      * @example .cap('execute'), .cap('mock'), .cap('trace')
      */
     cap<C extends string>(capability: C): SpawnBuilder<G | CapGrant<C>> {
-        this._grants.push(capGrant(capability));
-        // CAST: Required for fluent builder type accumulation
-        // Safe because we're adding the grant that matches the type parameter
-        return this as unknown as SpawnBuilder<G | CapGrant<C>>;
+        return new SpawnBuilder<G | CapGrant<C>>([...this._grants, capGrant(capability)]);
     }
 
     /**
@@ -46,8 +43,7 @@ export class SpawnBuilder<G extends Grant = never> {
      * @example .sec('SSH_KEY'), .sec('TAILSCALE_AUTH')
      */
     sec<S extends string>(secret: S): SpawnBuilder<G | SecGrant<S>> {
-        this._grants.push(secGrant(secret));
-        return this as unknown as SpawnBuilder<G | SecGrant<S>>;
+        return new SpawnBuilder<G | SecGrant<S>>([...this._grants, secGrant(secret)]);
     }
 
     /**
@@ -55,8 +51,7 @@ export class SpawnBuilder<G extends Grant = never> {
      * @example .plat('linux'), .plat('windows'), .plat('linux:debian')
      */
     plat<P extends string>(platform: P): SpawnBuilder<G | PlatGrant<P>> {
-        this._grants.push(platGrant(platform));
-        return this as unknown as SpawnBuilder<G | PlatGrant<P>>;
+        return new SpawnBuilder<G | PlatGrant<P>>([...this._grants, platGrant(platform)]);
     }
 
     /**
@@ -64,8 +59,7 @@ export class SpawnBuilder<G extends Grant = never> {
      * @example .topo('prod-web-1'), .topo('docker:app')
      */
     topo<T extends string>(topology: T): SpawnBuilder<G | TopoGrant<T>> {
-        this._grants.push(topoGrant(topology));
-        return this as unknown as SpawnBuilder<G | TopoGrant<T>>;
+        return new SpawnBuilder<G | TopoGrant<T>>([...this._grants, topoGrant(topology)]);
     }
 
     /**
@@ -73,8 +67,7 @@ export class SpawnBuilder<G extends Grant = never> {
      * @example .state('tailscale:status'), .state('git:clone-path')
      */
     state<K extends string>(key: K): SpawnBuilder<G | StateGrant<K>> {
-        this._grants.push(stateGrant(key));
-        return this as unknown as SpawnBuilder<G | StateGrant<K>>;
+        return new SpawnBuilder<G | StateGrant<K>>([...this._grants, stateGrant(key)]);
     }
 
     /**
@@ -82,8 +75,7 @@ export class SpawnBuilder<G extends Grant = never> {
      * @example .resource('ssh-connection'), .resource('db-pool')
      */
     resource<R extends string>(res: R): SpawnBuilder<G | ResourceGrant<R>> {
-        this._grants.push(resourceGrant(res));
-        return this as unknown as SpawnBuilder<G | ResourceGrant<R>>;
+        return new SpawnBuilder<G | ResourceGrant<R>>([...this._grants, resourceGrant(res)]);
     }
 
     /**
@@ -92,7 +84,6 @@ export class SpawnBuilder<G extends Grant = never> {
      * @returns IContext with the exact union of all added grants
      */
     build(): IContext<G> {
-        // CAST: Required at the boundary between runtime and type system
         // Safe because we've accumulated exactly the grants that G represents
         return new ContextImpl(this._grants) as unknown as IContext<G>;
     }
@@ -105,6 +96,7 @@ export class SpawnBuilder<G extends Grant = never> {
     }
 }
 
+
 /**
  * Create a new spawn builder.
  * 
diff --git a/test_signal.txt b/test_signal.txt
new file mode 100644
index 0000000..9daeafb
--- /dev/null
+++ b/test_signal.txt
@@ -0,0 +1 @@
+test
```

</details>

---

### Commit: `d62c825`

**Message**: feat: add auto-mock strategy pattern for providers

```
Author: MSET Agent
Date: Mon Dec 29 15:35:56 2025 -0700

feat: add auto-mock strategy pattern for providers

- Add MockStrategy enum (LABELED, EMPTY, THROW, RECORDING)
- Add withAutoMock() to ProviderBuilder
- Make withMock optional when withAutoMock is used
- Add proxy-based auto-mock generation
- Add comprehensive tests for all strategies
- Export MockStrategy and AutoMockOptions from contrib

This reduces boilerplate for simple providers:
  .withAutoMock()
  .withReal(() => realImplementation)
Instead of duplicating mock implementations.


 packages/contrib/src/auto-mock.ts               | 153 ++++++++++++++++++++++++
 packages/contrib/src/define-provider.ts         |  77 ++++++++++--
 packages/contrib/src/index.ts                   |   2 +
 packages/contrib/tests/auto-mock.test.ts        | 142 ++++++++++++++++++++++
 packages/contrib/tests/provider-builder.test.ts |   2 +-
 5 files changed, 364 insertions(+), 12 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/src/auto-mock.ts b/packages/contrib/src/auto-mock.ts
new file mode 100644
index 0000000..390db17
--- /dev/null
+++ b/packages/contrib/src/auto-mock.ts
@@ -0,0 +1,153 @@
+/**
+ * MockStrategy - Strategies for auto-generating mock implementations
+ * 
+ * Used with withAutoMock() to control how mock methods behave.
+ */
+
+/**
+ * Mock generation strategies
+ */
+export enum MockStrategy {
+    /**
+     * Return labeled mock values with [MOCK] prefix.
+     * 
+     * - String returns: `[MOCK] methodName(arg1, arg2)`
+     * - Object returns: `{ _mock: true, method: 'methodName' }`
+     * - Void returns: `undefined`
+     * 
+     * This is the default strategy - great for dev/testing visibility.
+     */
+    LABELED = 'labeled',
+
+    /**
+     * Return type-appropriate empty/default values.
+     * 
+     * - String returns: `''`
+     * - Object returns: `{}`
+     * - Array returns: `[]`
+     * - Number returns: `0`
+     * - Boolean returns: `false`
+     * 
+     * Useful when mocks should be invisible to downstream code.
+     */
+    EMPTY = 'empty',
+
+    /**
+     * Throw "Not implemented in mock mode" for every method.
+     * 
+     * Useful when you want tests to fail fast if they hit unmocked paths.
+     */
+    THROW = 'throw',
+
+    /**
+     * Record all calls for later assertion.
+     * 
+     * Each method returns a labeled value AND records the call.
+     * Access via provider._mockCalls.
+     */
+    RECORDING = 'recording',
+}
+
+/**
+ * Options for withAutoMock
+ */
+export interface AutoMockOptions<API> {
+    /**
+     * Strategy for generating mock return values.
+     * @default MockStrategy.LABELED
+     */
+    strategy?: MockStrategy;
+
+    /**
+     * Override specific methods with custom implementations.
+     * Methods not specified will use the strategy.
+     */
+    overrides?: Partial<API>;
+
+    /**
+     * Default return value for methods when strategy is EMPTY.
+     * @default ''
+     */
+    defaultReturn?: unknown;
+}
+
+/**
+ * Create a mock function based on strategy
+ */
+export function createAutoMockFunction(
+    methodName: string,
+    strategy: MockStrategy,
+    recorder?: { calls: Array<{ method: string; args: unknown[] }> }
+): (...args: unknown[]) => Promise<unknown> {
+    return async (...args: unknown[]) => {
+        // Record if using recording strategy
+        if (recorder) {
+            recorder.calls.push({ method: methodName, args });
+        }
+
+        switch (strategy) {
+            case MockStrategy.LABELED:
+                const argsStr = args.map(a =>
+                    typeof a === 'string' ? `"${a}"` : String(a)
+                ).join(', ');
+                return `[MOCK] ${methodName}(${argsStr})`;
+
+            case MockStrategy.EMPTY:
+                return '';
+
+            case MockStrategy.THROW:
+                throw new Error(`[MOCK] ${methodName} not implemented in mock mode`);
+
+            case MockStrategy.RECORDING:
+                // Recording also returns labeled for visibility
+                const recArgsStr = args.map(a =>
+                    typeof a === 'string' ? `"${a}"` : String(a)
+                ).join(', ');
+                return `[MOCK] ${methodName}(${recArgsStr})`;
+
+            default:
+                return `[MOCK] ${methodName}`;
+        }
+    };
+}
+
+/**
+ * Create a Proxy-based auto-mock for an API type.
+ * 
+ * This uses a Proxy to intercept all method calls and generate
+ * appropriate mock responses based on the strategy.
+ */
+export function createAutoMock<API>(
+    options: AutoMockOptions<API> = {}
+): API {
+    const strategy = options.strategy ?? MockStrategy.LABELED;
+    const overrides = options.overrides ?? {};
+    const recorder = strategy === MockStrategy.RECORDING
+        ? { calls: [] as Array<{ method: string; args: unknown[] }> }
+        : undefined;
+
+    // Create proxy with empty object target
+    // The Proxy intercepts all property access so the target doesn't matter
+    const target = {} as Record<string, unknown>;
+
+    const proxy = new Proxy(target, {
+        get(_target, prop: string) {
+            // Return recorder if asking for _mockCalls
+            if (prop === '_mockCalls' && recorder) {
+                return recorder.calls;
+            }
+
+            // Use override if provided
+            if (prop in overrides) {
+                return (overrides as Record<string, unknown>)[prop];
+            }
+
+            // Return auto-generated mock function
+            return createAutoMockFunction(prop, strategy, recorder);
+        },
+    });
+
+    // Cast through unknown to satisfy TypeScript
+    return proxy as unknown as API;
+}
+
diff --git a/packages/contrib/src/define-provider.ts b/packages/contrib/src/define-provider.ts
index 7abd7b6..5c94582 100644
--- a/packages/contrib/src/define-provider.ts
+++ b/packages/contrib/src/define-provider.ts
@@ -7,6 +7,7 @@
 
 import type { Grant, CapGrant, Has } from '@mset/grants';
 import type { IContext, IProvider } from '@mset/context';
+import { MockStrategy, createAutoMock, type AutoMockOptions } from './auto-mock.js';
 
 /**
  * Mock factory creates the provider API for mock/dry-run modes
@@ -39,6 +40,7 @@ export class ProviderBuilder<API, Req extends Grant = never, Config = void> {
     private requiredGrants: Grant[] = [];
     private mockFactory?: MockFactory<API, Config>;
     private realFactory?: RealFactory<API, Req, Config>;
+    private autoMockOptions?: AutoMockOptions<API>;
 
     constructor(name: string) {
         this.providerName = name;
@@ -53,13 +55,43 @@ export class ProviderBuilder<API, Req extends Grant = never, Config = void> {
     }
 
     /**
-     * Define the mock implementation
+     * Define the mock implementation manually.
+     * 
+     * @example
+     * .withMock(() => ({
+     *     run: async (cmd) => `[MOCK] ${cmd}`,
+     * }))
      */
     withMock<A>(factory: MockFactory<A, Config>): ProviderBuilder<A, Req, Config> {
         this.mockFactory = factory as unknown as MockFactory<API, Config>;
         return this as unknown as ProviderBuilder<A, Req, Config>;
     }
 
+    /**
+     * Use auto-generated mock implementation.
+     * 
+     * When the provider is used in mock mode, method calls will be
+     * automatically handled based on the specified strategy.
+     * 
+     * @example
+     * // Default: returns [MOCK] methodName(args)
+     * .withAutoMock()
+     * 
+     * // With specific strategy
+     * .withAutoMock({ strategy: MockStrategy.RECORDING })
+     * 
+     * // With overrides for specific methods
+     * .withAutoMock({
+     *     overrides: {
+     *         version: async () => 'v1.0.0-mock',
+     *     }
+     * })
+     */
+    withAutoMock(options: AutoMockOptions<API> = {}): ProviderBuilder<API, Req, Config> {
+        this.autoMockOptions = options;
+        return this;
+    }
+
     /**
      * Define the real implementation
      */
@@ -72,11 +104,14 @@ export class ProviderBuilder<API, Req extends Grant = never, Config = void> {
      * Build the final provider
      */
     build(): ProviderDefinition<API, Req, Config> {
-        if (!this.mockFactory || !this.realFactory) {
-            throw new Error(`Provider ${this.providerName}: must define both withMock and withReal`);
+        const hasMock = this.mockFactory !== undefined || this.autoMockOptions !== undefined;
+
+        if (!hasMock || !this.realFactory) {
+            throw new Error(`Provider ${this.providerName}: must define withReal and either withMock or withAutoMock`);
         }
 
         const mockFactory = this.mockFactory;
+        const autoMockOptions = this.autoMockOptions;
         const realFactory = this.realFactory;
         const requiredGrants = this.requiredGrants as Req[];
         const name = this.providerName;
@@ -87,7 +122,12 @@ export class ProviderBuilder<API, Req extends Grant = never, Config = void> {
             _requiresMarker: undefined as unknown as Req,
 
             createMock(config: Config): API {
-                return mockFactory(config);
+                // Use explicit mock factory if provided
+                if (mockFactory) {
+                    return mockFactory(config);
+                }
+                // Otherwise use auto-mock
+                return createAutoMock<API>(autoMockOptions);
             },
 
             createReal(ctx: IContext<Req>, config: Config): API {
@@ -101,7 +141,12 @@ export class ProviderBuilder<API, Req extends Grant = never, Config = void> {
                 if (hasExecute) {
                     return realFactory(ctx as unknown as IContext<Req>, undefined as Config) as Has<G, Req> extends true ? API : never;
                 } else {
-                    return mockFactory(undefined as Config) as Has<G, Req> extends true ? API : never;
+                    // Use explicit mock factory if provided
+                    if (mockFactory) {
+                        return mockFactory(undefined as Config) as Has<G, Req> extends true ? API : never;
+                    }
+                    // Otherwise use auto-mock
+                    return createAutoMock<API>(autoMockOptions) as Has<G, Req> extends true ? API : never;
                 }
             },
         };
@@ -112,16 +157,26 @@ export class ProviderBuilder<API, Req extends Grant = never, Config = void> {
  * Entry point for defining providers
  * 
  * @example
+ * // With explicit mock
  * export const MyProvider = defineProvider('my-provider')
- *   .requires(capGrant('execute'), secGrant('API_KEY'))
- *   .withMock((config) => ({
- *     doSomething: async () => 'mock result',
- *   }))
- *   .withReal((ctx, config) => ({
- *     doSomething: async () => 'real result',
+ *   .requires(capGrant('execute'))
+ *   .withMock(() => ({ doSomething: async () => 'mock result' }))
+ *   .withReal((ctx) => ({ doSomething: async () => 'real result' }))
+ *   .build();
+ * 
+ * // With auto-mock (simplest form)
+ * export const SimpleProvider = defineProvider('simple')
+ *   .requires(capGrant('execute'))
+ *   .withAutoMock()
+ *   .withReal((ctx) => ({
+ *     run: async (cmd: string) => localExecOrThrow(cmd),
  *   }))
  *   .build();
  */
 export function defineProvider<Config = void>(name: string): ProviderBuilder<unknown, never, Config> {
     return new ProviderBuilder(name);
 }
+
+// Re-export MockStrategy for convenience
+export { MockStrategy, type AutoMockOptions } from './auto-mock.js';
+
diff --git a/packages/contrib/src/index.ts b/packages/contrib/src/index.ts
index 8382a16..744c2ce 100644
--- a/packages/contrib/src/index.ts
+++ b/packages/contrib/src/index.ts
@@ -6,12 +6,14 @@
 export {
     defineProvider,
     ProviderBuilder,
+    MockStrategy,
 } from './define-provider.js';
 
 export type {
     ProviderDefinition,
     MockFactory,
     RealFactory,
+    AutoMockOptions,
 } from './define-provider.js';
 
 // Authorization helpers
diff --git a/packages/contrib/tests/auto-mock.test.ts b/packages/contrib/tests/auto-mock.test.ts
new file mode 100644
index 0000000..8f16a36
--- /dev/null
+++ b/packages/contrib/tests/auto-mock.test.ts
@@ -0,0 +1,142 @@
+/**
+ * Auto-mock tests
+ */
+
+import { describe, it, expect } from 'vitest';
+import {
+    defineProvider,
+    MockStrategy,
+    type AutoMockOptions,
+} from '../src/index.js';
+import { capGrant } from '@mset/grants';
+
+describe('Auto-Mock', () => {
+    describe('withAutoMock()', () => {
+        it('should allow provider without explicit withMock', () => {
+            const SimpleProvider = defineProvider('simple')
+                .requires(capGrant('execute'))
+                .withAutoMock()
+                .withReal(() => ({
+                    run: async (cmd: string) => `executed: ${cmd}`,
+                }))
+                .build();
+
+            expect(SimpleProvider.name).toBe('simple');
+        });
+
+        it('should return labeled mock responses by default', async () => {
+            const Provider = defineProvider('labeled')
+                .requires(capGrant('execute'))
+                .withAutoMock()
+                .withReal(() => ({
+                    run: async (cmd: string) => `real: ${cmd}`,
+                }))
+                .build();
+
+            const mock = Provider.createMock(undefined);
+            const result = await mock.run('hello');
+
+            expect(result).toContain('[MOCK]');
+            expect(result).toContain('run');
+            expect(result).toContain('hello');
+        });
+
+        it('should support EMPTY strategy', async () => {
+            const Provider = defineProvider('empty')
+                .requires(capGrant('execute'))
+                .withAutoMock({ strategy: MockStrategy.EMPTY })
+                .withReal(() => ({
+                    run: async (cmd: string) => `real: ${cmd}`,
+                }))
+                .build();
+
+            const mock = Provider.createMock(undefined);
+            const result = await mock.run('hello');
+
+            expect(result).toBe('');
+        });
+
+        it('should support THROW strategy', async () => {
+            const Provider = defineProvider('throw')
+                .requires(capGrant('execute'))
+                .withAutoMock({ strategy: MockStrategy.THROW })
+                .withReal(() => ({
+                    run: async (cmd: string) => `real: ${cmd}`,
+                }))
+                .build();
+
+            const mock = Provider.createMock(undefined);
+
+            await expect(mock.run('hello')).rejects.toThrow(/not implemented in mock mode/);
+        });
+
+        it('should support RECORDING strategy', async () => {
+            const Provider = defineProvider('recording')
+                .requires(capGrant('execute'))
+                .withAutoMock({ strategy: MockStrategy.RECORDING })
+                .withReal(() => ({
+                    run: async (cmd: string) => `real: ${cmd}`,
+                    version: async () => 'v1.0.0',
+                }))
+                .build();
+
+            const mock = Provider.createMock(undefined);
+
+            await mock.run('first');
+            await mock.version();
+            await mock.run('second');
+
+            // Access recorded calls
+            const calls = (mock as unknown as { _mockCalls: Array<{ method: string; args: unknown[] }> })._mockCalls;
+
+            expect(calls).toHaveLength(3);
+            expect(calls[0]).toEqual({ method: 'run', args: ['first'] });
+            expect(calls[1]).toEqual({ method: 'version', args: [] });
+            expect(calls[2]).toEqual({ method: 'run', args: ['second'] });
+        });
+
+        it('should support overrides', async () => {
+            const Provider = defineProvider('overrides')
+                .requires(capGrant('execute'))
+                .withAutoMock({
+                    overrides: {
+                        version: async () => 'v1.0.0-mock',
+                    },
+                })
+                .withReal(() => ({
+                    run: async (cmd: string) => `real: ${cmd}`,
+                    version: async () => 'v1.0.0',
+                }))
+                .build();
+
+            const mock = Provider.createMock(undefined);
+
+            // Overridden method returns custom value
+            const version = await mock.version();
+            expect(version).toBe('v1.0.0-mock');
+
+            // Non-overridden method uses strategy
+            const run = await mock.run('hello');
+            expect(run).toContain('[MOCK]');
+        });
+    });
+
+    describe('backward compatibility', () => {
+        it('should still support explicit withMock', async () => {
+            const Provider = defineProvider('explicit')
+                .requires(capGrant('execute'))
+                .withMock(() => ({
+                    run: async (cmd: string) => `explicit-mock: ${cmd}`,
+                }))
+                .withReal(() => ({
+                    run: async (cmd: string) => `real: ${cmd}`,
+                }))
+                .build();
+
+            const mock = Provider.createMock(undefined);
+            const result = await mock.run('hello');
+
+            expect(result).toBe('explicit-mock: hello');
+        });
+    });
+});
diff --git a/packages/contrib/tests/provider-builder.test.ts b/packages/contrib/tests/provider-builder.test.ts
index 07afad7..666ccca 100644
--- a/packages/contrib/tests/provider-builder.test.ts
+++ b/packages/contrib/tests/provider-builder.test.ts
@@ -24,7 +24,7 @@ describe('defineProvider()', () => {
                 .requires(capGrant('execute'))
                 .withMock(() => ({ doThing: async () => 'mock' }))
                 .build();
-        }).toThrow('must define both');
+        }).toThrow('must define withReal');
     });
 
     it('should track required grants', () => {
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

### Commit: `52437de`

**Message**: feat(executor): implement execution engine (real, mock, trace, dryrun)

```
Author: vanderstack
Date: Sat Dec 27 16:45:54 2025 -0700

feat(executor): implement execution engine (real, mock, trace, dryrun)


 packages/exec-dryrun/package.json         | 32 ++++++++++++
 packages/exec-dryrun/src/executor.ts      | 48 +++++++++++++++++
 packages/exec-dryrun/src/index.ts         |  1 +
 packages/exec-dryrun/tests/dryrun.test.ts | 38 ++++++++++++++
 packages/exec-dryrun/tsconfig.json        | 28 ++++++++++
 packages/exec-dryrun/vitest.config.ts     |  2 +
 packages/exec-mock/package.json           | 31 +++++++++++
 packages/exec-mock/src/executor.ts        | 80 ++++++++++++++++++++++++++++
 packages/exec-mock/src/index.ts           |  6 +++
 packages/exec-mock/tests/mock.test.ts     | 66 +++++++++++++++++++++++
 packages/exec-mock/tsconfig.json          | 28 ++++++++++
 packages/exec-mock/vitest.config.ts       |  2 +
 packages/exec-real/package.json           | 31 +++++++++++
 packages/exec-real/src/executor.ts        | 74 ++++++++++++++++++++++++++
 packages/exec-real/src/index.ts           |  1 +
 packages/exec-real/tests/real.test.ts     | 39 ++++++++++++++
 packages/exec-real/tsconfig.json          | 28 ++++++++++
 packages/exec-real/vitest.config.ts       |  2 +
 packages/exec-trace/package.json          | 31 +++++++++++
 packages/exec-trace/src/executor.ts       | 43 +++++++++++++++
 packages/exec-trace/src/index.ts          |  8 +++
 packages/exec-trace/tests/trace.test.ts   | 48 +++++++++++++++++
 packages/exec-trace/tsconfig.json         | 28 ++++++++++
 packages/exec-trace/vitest.config.ts      |  9 ++++
 packages/executor/package.json            | 36 +++++++++++++
 packages/executor/src/index.ts            | 21 ++++++++
 packages/executor/src/registry.ts         | 73 ++++++++++++++++++++++++++
 packages/executor/src/types.ts            | 67 ++++++++++++++++++++++++
 packages/executor/tests/registry.test.ts  | 87 +++++++++++++++++++++++++++++++
 packages/executor/tsconfig.json           | 35 +++++++++++++
 packages/executor/vitest.config.ts        |  9 ++++
 31 files changed, 1032 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/exec-dryrun/package.json b/packages/exec-dryrun/package.json
new file mode 100644
index 0000000..724f2df
--- /dev/null
+++ b/packages/exec-dryrun/package.json
@@ -0,0 +1,32 @@
+{
+    "name": "@mset/exec-dryrun",
+    "version": "0.1.0",
+    "description": "Dry-run executor - combines trace logging with mock data",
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
+        "build": "tsup src/index.ts --format esm,cjs --dts",
+        "test": "vitest run",
+        "clean": "rm -rf dist"
+    },
+    "license": "MIT",
+    "dependencies": {
+        "@mset/grants": "workspace:*",
+        "@mset/executor": "workspace:*",
+        "@mset/exec-mock": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/exec-dryrun/src/executor.ts b/packages/exec-dryrun/src/executor.ts
new file mode 100644
index 0000000..248d0a0
--- /dev/null
+++ b/packages/exec-dryrun/src/executor.ts
@@ -0,0 +1,48 @@
+/**
+ * DryRunExecutor - Combines trace logging with mock data
+ * 
+ * This is the sweet spot for development and testing:
+ * - Logs what WOULD happen (trace)
+ * - Returns plausible mock data (mock)
+ * - Zero side effects
+ */
+
+import { capGrant } from '@mset/grants';
+import type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
+import { MockExecutor } from '@mset/exec-mock';
+
+/**
+ * DryRunExecutor combines trace logging with mock data return.
+ * It's the ideal mode for safe development and testing.
+ */
+export class DryRunExecutor implements IExecutor {
+    readonly requiredGrant = capGrant('dry-run');
+    readonly priority = 75; // Higher than mock, lower than execute
+
+    private readonly logger: (msg: string) => void;
+    private readonly mockExecutor: MockExecutor;
+
+    constructor(logger: (msg: string) => void = console.log) {
+        this.logger = logger;
+        this.mockExecutor = new MockExecutor();
+    }
+
+    async execute(command: string, options?: ExecutorOptions): Promise<ExecutorResult> {
+        // First, log the trace (like TraceExecutor)
+        const logMessage = `[DRY-RUN] would execute: ${command}${options?.cwd ? ` (in ${options.cwd})` : ''}`;
+        this.logger(logMessage);
+
+        // Then, get mock data (like MockExecutor)
+        const mockResult = await this.mockExecutor.execute(command, options);
+
+        // Return combined result
+        return {
+            traced: true,
+            command,
+            output: mockResult.output,
+            mode: 'dry-run',
+        };
+    }
+}
+
+export const dryRunExecutor = new DryRunExecutor();
diff --git a/packages/exec-dryrun/src/index.ts b/packages/exec-dryrun/src/index.ts
new file mode 100644
index 0000000..1dcb753
--- /dev/null
+++ b/packages/exec-dryrun/src/index.ts
@@ -0,0 +1 @@
+export { DryRunExecutor, dryRunExecutor } from './executor.js';
diff --git a/packages/exec-dryrun/tests/dryrun.test.ts b/packages/exec-dryrun/tests/dryrun.test.ts
new file mode 100644
index 0000000..3f79cf3
--- /dev/null
+++ b/packages/exec-dryrun/tests/dryrun.test.ts
@@ -0,0 +1,38 @@
+import { describe, it, expect, vi } from 'vitest';
+import { DryRunExecutor } from '../src/index.js';
+
+describe('DryRunExecutor', () => {
+    it('should both log AND return mock data', async () => {
+        const logs: string[] = [];
+        const executor = new DryRunExecutor((msg) => logs.push(msg));
+
+        const result = await executor.execute('rm -rf /');
+
+        // Should log (trace behavior)
+        expect(logs.length).toBe(1);
+        expect(logs[0]).toContain('[DRY-RUN]');
+        expect(logs[0]).toContain('rm -rf /');
+
+        // Should return mock data
+        expect(result.traced).toBe(true);
+        expect(result.mode).toBe('dry-run');
+        expect(result.output).toBeDefined();
+    });
+
+    it('should have priority 75', () => {
+        const executor = new DryRunExecutor();
+        expect(executor.priority).toBe(75);
+    });
+
+    it('should require dry-run grant', () => {
+        const executor = new DryRunExecutor();
+        expect(executor.requiredGrant[Symbol.for('__cap') as keyof typeof executor.requiredGrant]).toBe('dry-run');
+    });
+
+    it('should use mockData option if provided', async () => {
+        const executor = new DryRunExecutor(() => { });
+        const result = await executor.execute('ls', { mockData: 'custom mock' });
+
+        expect(result.output).toBe('custom mock');
+    });
+});
diff --git a/packages/exec-dryrun/tsconfig.json b/packages/exec-dryrun/tsconfig.json
new file mode 100644
index 0000000..fa67d78
--- /dev/null
+++ b/packages/exec-dryrun/tsconfig.json
@@ -0,0 +1,28 @@
+{
+  "compilerOptions": {
+    "target": "ES2022",
+    "module": "ESNext",
+    "moduleResolution": "bundler",
+    "lib": [
+      "ES2022"
+    ],
+    "strict": true,
+    "declaration": true,
+    "declarationMap": true,
+    "sourceMap": true,
+    "outDir": "./dist",
+    "rootDir": "./src",
+    "skipLibCheck": true,
+    "esModuleInterop": true,
+    "incremental": true,
+    "tsBuildInfoFile": "./.tsbuildinfo"
+  },
+  "include": [
+    "src/**/*"
+  ],
+  "exclude": [
+    "node_modules",
+    "dist",
+    "tests"
+  ]
+}
diff --git a/packages/exec-dryrun/vitest.config.ts b/packages/exec-dryrun/vitest.config.ts
new file mode 100644
index 0000000..3705558
--- /dev/null
+++ b/packages/exec-dryrun/vitest.config.ts
@@ -0,0 +1,2 @@
+import { defineConfig } from 'vitest/config';
+export default defineConfig({ test: { globals: true, environment: 'node', include: ['tests/**/*.test.ts'] } });
diff --git a/packages/exec-mock/package.json b/packages/exec-mock/package.json
new file mode 100644
index 0000000..4a1e438
--- /dev/null
+++ b/packages/exec-mock/package.json
@@ -0,0 +1,31 @@
+{
+    "name": "@mset/exec-mock",
+    "version": "0.1.0",
+    "description": "Mock executor - returns configured mock data without execution",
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
+        "build": "tsup src/index.ts --format esm,cjs --dts",
+        "test": "vitest run",
+        "clean": "rm -rf dist"
+    },
+    "license": "MIT",
+    "dependencies": {
+        "@mset/grants": "workspace:*",
+        "@mset/executor": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/exec-mock/src/executor.ts b/packages/exec-mock/src/executor.ts
new file mode 100644
index 0000000..2b93ba9
--- /dev/null
+++ b/packages/exec-mock/src/executor.ts
@@ -0,0 +1,80 @@
+/**
+ * MockExecutor - Returns mock data without execution
+ * 
+ * Used for testing and development without real side effects.
+ * Unlike TraceExecutor, it returns plausible mock data.
+ */
+
+import { capGrant } from '@mset/grants';
+import type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
+
+/**
+ * Configuration for mock data
+ */
+export interface MockConfig {
+    /** Default output when no specific mock is configured */
+    defaultOutput?: string;
+    /** Map of command patterns to mock outputs */
+    mockOutputs?: Map<string | RegExp, string>;
+}
+
+const globalMockConfig: MockConfig = {
+    defaultOutput: '[mock output]',
+    mockOutputs: new Map(),
+};
+
+/**
+ * Configure global mock behavior
+ */
+export function configureMock(config: Partial<MockConfig>): void {
+    if (config.defaultOutput !== undefined) {
+        globalMockConfig.defaultOutput = config.defaultOutput;
+    }
+    if (config.mockOutputs) {
+        for (const [pattern, output] of config.mockOutputs) {
+            globalMockConfig.mockOutputs!.set(pattern, output);
+        }
+    }
+}
+
+/**
+ * MockExecutor returns configured mock data without executing commands.
+ */
+export class MockExecutor implements IExecutor {
+    readonly requiredGrant = capGrant('mock');
+    readonly priority = 50; // Higher than trace, lower than execute
+
+    async execute(command: string, options?: ExecutorOptions): Promise<ExecutorResult> {
+        // Check for command-specific mock first
+        if (options?.mockData) {
+            return {
+                traced: false,
+                command,
+                output: options.mockData,
+                mode: 'mock',
+            };
+        }
+
+        // Check global mock config
+        let output = globalMockConfig.defaultOutput ?? '[mock]';
+
+        for (const [pattern, mockOutput] of globalMockConfig.mockOutputs ?? []) {
+            if (typeof pattern === 'string' && command.includes(pattern)) {
+                output = mockOutput;
+                break;
+            } else if (pattern instanceof RegExp && pattern.test(command)) {
+                output = mockOutput;
+                break;
+            }
+        }
+
+        return {
+            traced: false,
+            command,
+            output,
+            mode: 'mock',
+        };
+    }
+}
+
+export const mockExecutor = new MockExecutor();
diff --git a/packages/exec-mock/src/index.ts b/packages/exec-mock/src/index.ts
new file mode 100644
index 0000000..5295d78
--- /dev/null
+++ b/packages/exec-mock/src/index.ts
@@ -0,0 +1,6 @@
+/**
+ * @mset/exec-mock - Public API
+ */
+
+export { MockExecutor, mockExecutor, configureMock } from './executor.js';
+export type { MockConfig } from './executor.js';
diff --git a/packages/exec-mock/tests/mock.test.ts b/packages/exec-mock/tests/mock.test.ts
new file mode 100644
index 0000000..ca41c2e
--- /dev/null
+++ b/packages/exec-mock/tests/mock.test.ts
@@ -0,0 +1,66 @@
+/**
+ * Tests for MockExecutor
+ */
+
+import { describe, it, expect, beforeEach } from 'vitest';
+import { MockExecutor, configureMock } from '../src/index.js';
+
+describe('MockExecutor', () => {
+    it('should return mock data without logging', async () => {
+        const executor = new MockExecutor();
+        const result = await executor.execute('dangerous-command');
+
+        expect(result.traced).toBe(false);
+        expect(result.mode).toBe('mock');
+        expect(result.output).toBeDefined();
+    });
+
+    it('should use provided mockData option', async () => {
+        const executor = new MockExecutor();
+        const result = await executor.execute('ls -la', { mockData: 'file1.txt\nfile2.txt' });
+
+        expect(result.output).toBe('file1.txt\nfile2.txt');
+    });
+
+    it('should have priority 50', () => {
+        const executor = new MockExecutor();
+        expect(executor.priority).toBe(50);
+    });
+
+    it('should require mock grant', () => {
+        const executor = new MockExecutor();
+        expect(executor.requiredGrant[Symbol.for('__cap') as keyof typeof executor.requiredGrant]).toBe('mock');
+    });
+});
+
+describe('configureMock()', () => {
+    beforeEach(() => {
+        configureMock({ defaultOutput: '[mock output]', mockOutputs: new Map() });
+    });
+
+    it('should set default output', async () => {
+        configureMock({ defaultOutput: 'custom default' });
+
+        const executor = new MockExecutor();
+        const result = await executor.execute('anything');
+
+        expect(result.output).toBe('custom default');
+    });
+
+    it('should match command patterns', async () => {
+        configureMock({
+            mockOutputs: new Map([
+                ['docker ps', 'CONTAINER ID   IMAGE   STATUS'],
+                [/git (log|status)/, 'On branch main'],
+            ]),
+        });
+
+        const executor = new MockExecutor();
+
+        const dockerResult = await executor.execute('docker ps -a');
+        expect(dockerResult.output).toBe('CONTAINER ID   IMAGE   STATUS');
+
+        const gitResult = await executor.execute('git status');
+        expect(gitResult.output).toBe('On branch main');
+    });
+});
diff --git a/packages/exec-mock/tsconfig.json b/packages/exec-mock/tsconfig.json
new file mode 100644
index 0000000..fa67d78
--- /dev/null
+++ b/packages/exec-mock/tsconfig.json
@@ -0,0 +1,28 @@
+{
+  "compilerOptions": {
+    "target": "ES2022",
+    "module": "ESNext",
+    "moduleResolution": "bundler",
+    "lib": [
+      "ES2022"
+    ],
+    "strict": true,
+    "declaration": true,
+    "declarationMap": true,
+    "sourceMap": true,
+    "outDir": "./dist",
+    "rootDir": "./src",
+    "skipLibCheck": true,
+    "esModuleInterop": true,
+    "incremental": true,
+    "tsBuildInfoFile": "./.tsbuildinfo"
+  },
+  "include": [
+    "src/**/*"
+  ],
+  "exclude": [
+    "node_modules",
+    "dist",
+    "tests"
+  ]
+}
diff --git a/packages/exec-mock/vitest.config.ts b/packages/exec-mock/vitest.config.ts
new file mode 100644
index 0000000..3705558
--- /dev/null
+++ b/packages/exec-mock/vitest.config.ts
@@ -0,0 +1,2 @@
+import { defineConfig } from 'vitest/config';
+export default defineConfig({ test: { globals: true, environment: 'node', include: ['tests/**/*.test.ts'] } });
diff --git a/packages/exec-real/package.json b/packages/exec-real/package.json
new file mode 100644
index 0000000..e175052
--- /dev/null
+++ b/packages/exec-real/package.json
@@ -0,0 +1,31 @@
+{
+    "name": "@mset/exec-real",
+    "version": "0.1.0",
+    "description": "Real executor - actual command execution with side effects",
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
+        "build": "tsup src/index.ts --format esm,cjs --dts",
+        "test": "vitest run",
+        "clean": "rm -rf dist"
+    },
+    "license": "MIT",
+    "dependencies": {
+        "@mset/grants": "workspace:*",
+        "@mset/executor": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/exec-real/src/executor.ts b/packages/exec-real/src/executor.ts
new file mode 100644
index 0000000..5dc903a
--- /dev/null
+++ b/packages/exec-real/src/executor.ts
@@ -0,0 +1,74 @@
+/**
+ * RealExecutor - Actual command execution
+ * 
+ * WARNING: This executor has REAL SIDE EFFECTS.
+ * Only contexts with CapGrant<'execute'> should use this.
+ */
+
+import { spawn } from 'child_process';
+import { capGrant } from '@mset/grants';
+import type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
+
+/**
+ * RealExecutor actually runs commands with real side effects.
+ */
+export class RealExecutor implements IExecutor {
+    readonly requiredGrant = capGrant('execute');
+    readonly priority = 100; // Highest priority
+
+    async execute(command: string, options?: ExecutorOptions): Promise<ExecutorResult> {
+        const startTime = Date.now();
```

</details>

---

### Commit: `4a0ccb0`

**Message**: feat: Phase 1 - Add TraceExecutor, MockerExecutor, and new capabilities

```
Author: MSET Agent
Date: Tue Dec 23 17:11:24 2025 -0700

feat: Phase 1 - Add TraceExecutor, MockerExecutor, and new capabilities

- Add src/execution/trace-executor.ts - logs commands without executing
- Add src/execution/mocker-executor.ts - pattern-matching mock responses
- Add 'trace' and 'mock' capabilities to Capability type

Part of unified-migration plan


 packages/client-impl/src/contracts/capabilities.ts |  11 +-
 .../client-impl/src/execution/mocker-executor.ts   | 348 +++++++++++++++++++++
 .../client-impl/src/execution/trace-executor.ts    | 236 ++++++++++++++
 3 files changed, 594 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/src/contracts/capabilities.ts b/packages/client-impl/src/contracts/capabilities.ts
index 3af0930..b6aff0a 100644
--- a/packages/client-impl/src/contracts/capabilities.ts
+++ b/packages/client-impl/src/contracts/capabilities.ts
@@ -4,7 +4,16 @@
  * These types encode the authorization state of a node at compile time.
  */
 
-export type Capability = 'dry-run' | 'execute' | 'mutate' | 'destroy';
+/**
+ * Core capabilities for execution modes:
+ * - 'dry-run': Simulated execution with receipts/mocks
+ * - 'execute': Real execution
+ * - 'trace': Log commands without executing (returns command string)
+ * - 'mock': Pattern-matching mock responses
+ * - 'mutate': Permission for write operations
+ * - 'destroy': Permission for destructive operations
+ */
+export type Capability = 'dry-run' | 'execute' | 'trace' | 'mock' | 'mutate' | 'destroy';
 
 // Utility to detect 'any' type
 export type IsAny<T> = 0 extends (1 & T) ? true : false;
diff --git a/packages/client-impl/src/execution/mocker-executor.ts b/packages/client-impl/src/execution/mocker-executor.ts
new file mode 100644
index 0000000..fc31304
--- /dev/null
+++ b/packages/client-impl/src/execution/mocker-executor.ts
@@ -0,0 +1,348 @@
+/**
+ * Mocker Executor
+ * 
+ * An executor that matches commands against user-defined rules
+ * and returns mock responses.
+ * 
+ * Use case: Testing, development, selective mocking.
+ * 
+ * @example
+ * ```typescript
+ * const node = await createNode().authorizeMock([
+ *     mockPattern('tailscale', /tailscale status/, '{"status": "Running"}'),
+ *     mockCommand('whoami', 'testuser'),
+ * ]);
+ * 
+ * const status = await node.exec!('tailscale status');
+ * // Returns: '{"status": "Running"}'
+ * ```
+ * 
+ * @see unified_migration_plan.md Phase 1: Core Type System
+ */
+
+import { IExecutor, ExecOptions, ChainStep, SecretValue } from '@mset/client-api';
+
+// ============================================================
+// MOCK RULE INTERFACE
+// ============================================================
+
+/**
+ * A rule that determines how to mock a command.
+ */
+export interface MockRule {
+    /** Unique name for debugging/logging */
+    name: string;
+
+    /**
+     * Test if this rule matches the command.
+     * 
+     * @param command - The command string
+     * @param chain - The chain steps leading to this command
+     * @returns true if this rule should handle the command
+     */
+    matches(command: string, chain: ChainStep[]): boolean;
+
+    /**
+     * Generate the mock response.
+     * 
+     * @param command - The matched command
+     * @param chain - The chain steps
+     * @returns The mock response (sync or async)
+     */
+    respond(command: string, chain: ChainStep[]): string | Promise<string>;
+}
+
+/**
+ * Fallback behavior when no rule matches.
+ */
+export type MockFallback = 'trace' | 'empty' | 'error';
+
+/**
+ * Configuration for the MockerExecutor.
+ */
+export interface MockerExecutorConfig {
+    /** Rules to match against, in priority order */
+    rules: MockRule[];
+
+    /** What to do when no rule matches (default: 'trace') */
+    fallback?: MockFallback;
+
+    /** Whether to log matches to console (default: true) */
+    logToConsole?: boolean;
+}
+
+// ============================================================
+// MOCKER EXECUTOR
+// ============================================================
+
+/**
+ * An executor that matches commands against rules and returns mock responses.
+ * 
+ * This enables flexible testing and development:
+ * - Mock specific commands while tracing others
+ * - Mock by pattern (regex)
+ * - Mock by host in the chain
+ * - Mock by provider hints
+ */
+export class MockerExecutor implements IExecutor {
+    private rules: MockRule[];
+    private fallback: MockFallback;
+    private logToConsole: boolean;
+
+    constructor(config: MockerExecutorConfig) {
+        this.rules = [...config.rules];
+        this.fallback = config.fallback ?? 'trace';
+        this.logToConsole = config.logToConsole ?? true;
+    }
+
+    /**
+     * Execute a command using mock rules.
+     */
+    async exec(
+        command: string,
+        chain: ChainStep[],
+        _secrets: Map<string, SecretValue>,
+        _options?: ExecOptions
+    ): Promise<string> {
+        // Try each rule in order
+        for (const rule of this.rules) {
+            if (rule.matches(command, chain)) {
+                if (this.logToConsole) {
+                    console.log(`[MOCK:${rule.name}] ${command}`);
+                }
+                return rule.respond(command, chain);
+            }
+        }
+
+        // No match: apply fallback
+        return this.applyFallback(command, chain);
+    }
+
+    /**
+     * Mock a streaming command.
+     */
+    async execStream(
+        command: string,
+        chain: ChainStep[],
+        secrets: Map<string, SecretValue>,
+        options?: ExecOptions & {
+            onStdout?: (data: string) => void;
+            onStderr?: (data: string) => void;
+        }
+    ): Promise<void> {
+        const result = await this.exec(command, chain, secrets, options);
+
+        if (options?.onStdout) {
+            options.onStdout(result + '\n');
+        }
+    }
+
+    /**
+     * Mock a command with exit code.
+     */
+    async execWithCode(
+        command: string,
+        chain: ChainStep[],
+        secrets: Map<string, SecretValue>,
+        options?: ExecOptions
+    ): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+        const result = await this.exec(command, chain, secrets, options);
+        return {
+            stdout: result,
+            stderr: '',
+            exitCode: 0,
+        };
+    }
+
+    // ============================================================
+    // RULE MANAGEMENT
+    // ============================================================
+
+    /**
+     * Add a rule at runtime.
+     */
+    addRule(rule: MockRule): void {
+        this.rules.push(rule);
+    }
+
+    /**
+     * Add a rule at the beginning (highest priority).
+     */
+    prependRule(rule: MockRule): void {
+        this.rules.unshift(rule);
+    }
+
+    /**
+     * Remove a rule by name.
+     */
+    removeRule(name: string): boolean {
+        const index = this.rules.findIndex(r => r.name === name);
+        if (index >= 0) {
+            this.rules.splice(index, 1);
+            return true;
+        }
+        return false;
+    }
+
+    /**
+     * Get all registered rules.
+     */
+    getRules(): readonly MockRule[] {
+        return [...this.rules];
+    }
+
+    /**
+     * Clear all rules.
+     */
+    clearRules(): void {
+        this.rules = [];
+    }
+
+    // ============================================================
+    // FALLBACK HANDLING
+    // ============================================================
+
+    private applyFallback(command: string, chain: ChainStep[]): string {
+        switch (this.fallback) {
+            case 'trace':
+                if (this.logToConsole) {
+                    console.log(`[MOCK:TRACE] ${command} (no rule matched)`);
+                }
+                return this.buildFullCommand(command, chain);
+
+            case 'empty':
+                if (this.logToConsole) {
+                    console.log(`[MOCK:EMPTY] ${command} (no rule matched)`);
+                }
+                return '';
+
+            case 'error':
+                throw new Error(`No mock rule matched command: ${command}`);
+        }
+    }
+
+    private buildFullCommand(command: string, chain: ChainStep[]): string {
+        let result = command;
+        for (let i = chain.length - 1; i >= 0; i--) {
+            const step = chain[i];
+            result = `${step.type} ${step.target} "${result.replace(/"/g, '\\"')}"`;
+        }
+        return result;
+    }
+}
+
+// ============================================================
+// HELPER FACTORIES
+// ============================================================
+
+/**
+ * Create a rule that matches commands by regex pattern.
+ * 
+ * @example
+ * mockPattern('tailscale-status', /tailscale\s+status/, '{"status": "Running"}')
+ */
+export function mockPattern(
+    name: string,
+    pattern: RegExp,
+    response: string | (() => string | Promise<string>)
+): MockRule {
+    return {
+        name,
+        matches: (cmd) => pattern.test(cmd),
+        respond: () => typeof response === 'function' ? response() : response,
+    };
+}
+
+/**
+ * Create a rule that matches exact command strings.
+ * 
+ * @example
+ * mockCommand('whoami', 'testuser')
+ */
+export function mockCommand(command: string, response: string): MockRule {
+    return {
+        name: `exact:${command.slice(0, 30)}`,
+        matches: (cmd) => cmd === command,
+        respond: () => response,
+    };
+}
+
+/**
+ * Create a rule that matches commands containing a substring.
+ * 
+ * @example
+ * mockContains('tailscale', '{"status": "ok"}')
+ */
+export function mockContains(substring: string, response: string): MockRule {
+    return {
+        name: `contains:${substring}`,
+        matches: (cmd) => cmd.includes(substring),
+        respond: () => response,
+    };
+}
+
+/**
+ * Create a rule that matches commands on a specific host.
+ * 
+ * @example
+ * mockHost('prod-server', '{"mocked": true}')
+ */
+export function mockHost(host: string, response: string): MockRule {
+    return {
+        name: `host:${host}`,
+        matches: (_, chain) => chain.some(s => s.type === 'ssh' && s.target === host),
+        respond: () => response,
+    };
+}
+
+/**
+ * Create a rule that matches commands in a specific container.
+ * 
+ * @example
+ * mockContainer('nginx', 'mocked response')
+ */
+export function mockContainer(containerName: string, response: string): MockRule {
+    return {
+        name: `container:${containerName}`,
+        matches: (_, chain) => chain.some(
+            s => (s.type === 'docker' || s.type === 'lxc') && s.target === containerName
+        ),
+        respond: () => response,
+    };
+}
+
+/**
+ * Create a rule that matches any command and calls a handler.
+ * Useful as a catch-all or for dynamic responses.
+ * 
+ * @example
+ * mockAny('catch-all', (cmd) => `Mocked: ${cmd}`)
+ */
+export function mockAny(
+    name: string,
+    handler: (command: string, chain: ChainStep[]) => string | Promise<string>
+): MockRule {
+    return {
+        name,
+        matches: () => true,
+        respond: handler,
+    };
+}
+
+/**
+ * Create a rule that matches JSON-returning commands.
+ * 
+ * @example
+ * mockJson('k8s-pods', /kubectl get pods/, { items: [] })
+ */
+export function mockJson(
+    name: string,
+    pattern: RegExp,
+    response: unknown
+): MockRule {
+    return {
+        name,
+        matches: (cmd) => pattern.test(cmd),
+        respond: () => JSON.stringify(response),
+    };
+}
diff --git a/packages/client-impl/src/execution/trace-executor.ts b/packages/client-impl/src/execution/trace-executor.ts
new file mode 100644
index 0000000..1e4f6ed
--- /dev/null
+++ b/packages/client-impl/src/execution/trace-executor.ts
@@ -0,0 +1,236 @@
+/**
+ * Trace Executor
+ * 
+ * An executor that logs commands without executing them.
+ * Returns the command string that would have been executed.
+ * 
+ * Use case: Debugging, prototyping, understanding command flow.
+ * 
+ * @example
+ * ```typescript
+ * const node = await createNode().authorizeTrace();
+ * const cmd = await node.exec!('systemctl restart nginx');
+ * // Returns: 'ssh server "systemctl restart nginx"'
+ * // Console: [TRACE] ssh server "systemctl restart nginx"
+ * ```
+ * 
+ * @see unified_migration_plan.md Phase 1: Core Type System
+ */
+
+import { IExecutor, ExecOptions, ChainStep, SecretValue } from '@mset/client-api';
+
+/**
+ * Entry in the trace log.
+ */
+export interface TraceEntry {
+    /** The original command (innermost) */
+    command: string;
+
+    /** The fully-composed command including all wrappers */
+    fullCommand: string;
+
+    /** Human-readable description of the chain */
+    chain: string[];
+
+    /** When the command was traced */
+    timestamp: Date;
+
+    /** Options passed to exec (if any) */
+    options?: ExecOptions;
+}
+
+/**
+ * Configuration for the TraceExecutor.
+ */
+export interface TraceExecutorConfig {
+    /** Whether to log to console (default: true) */
+    logToConsole?: boolean;
+
+    /** Custom log function (if provided, replaces console.log) */
+    logger?: (message: string) => void;
+
+    /** Prefix for log messages (default: '[TRACE]') */
+    prefix?: string;
+}
+
+/**
+ * An executor that traces commands without executing them.
+ * 
+ * This is the safest execution mode - no side effects can occur.
+ * Useful for:
+ * - Debugging command composition
+ * - Prototyping workflows
+ * - Understanding what would be executed
+ * - Training new team members
+ */
+export class TraceExecutor implements IExecutor {
+    private trace: TraceEntry[] = [];
+    private config: Required<TraceExecutorConfig>;
+
+    constructor(config: TraceExecutorConfig = {}) {
+        this.config = {
+            logToConsole: config.logToConsole ?? true,
+            logger: config.logger ?? console.log,
+            prefix: config.prefix ?? '[TRACE]',
+        };
+    }
+
+    /**
+     * Trace a command execution.
+     * Does NOT execute the command - returns the command string.
+     */
+    async exec(
+        command: string,
+        chain: ChainStep[],
+        _secrets: Map<string, SecretValue>,
+        options?: ExecOptions
+    ): Promise<string> {
+        const fullCommand = this.buildFullCommand(command, chain);
+
+        const entry: TraceEntry = {
+            command,
+            fullCommand,
+            chain: chain.map(s => `${s.type}(${s.target})`),
+            timestamp: new Date(),
+            options,
+        };
+
+        this.trace.push(entry);
+
+        if (this.config.logToConsole) {
+            this.config.logger(`${this.config.prefix} ${fullCommand}`);
+        }
+
+        return fullCommand;
+    }
+
+    /**
+     * Trace a streaming command.
+     * Does NOT execute - just logs and returns immediately.
+     */
+    async execStream(
+        command: string,
+        chain: ChainStep[],
+        _secrets: Map<string, SecretValue>,
+        options?: ExecOptions & {
+            onStdout?: (data: string) => void;
+            onStderr?: (data: string) => void;
+        }
```

</details>

---

