# Archaeology Review: phase-model

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `phase-model` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/phase-model-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: phase-model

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
5. **Focus on your domain**: Only analyze patterns relevant to `phase-model`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `phase-model`

```
4c218be feat(experiments): enhance RunbookState with evidence and phase validation
2d1ade9 feat: add ephemeral testing and deployment state machine
```

---

## Commit Details

### Commit: `4c218be`

**Message**: feat(experiments): enhance RunbookState with evidence and phase validation

```
Author: MSET Agent
Date: Mon Dec 22 16:10:41 2025 -0700

feat(experiments): enhance RunbookState with evidence and phase validation

- Add evidence property to RunbookState for When → Then data flow
- Add activateState() transition function
- Add phase validation in step DSL (runtime checks)
- Simplify types to avoid TypeScript inference explosions

This addresses Gap 1 and Gap 2 from the paradigm gap analysis:
- RunbookState now tracks phase with typed node accessor
- Evidence property enables When steps to pass data to Then steps


 .../experiments/src/steps/runbook-state.ts         | 103 +++++++++++++++++++--
 .../client-impl/experiments/src/steps/step-dsl.ts  |  62 +++++++++++--
 .../client-impl/experiments/src/steps/world.ts     |   7 ++
 3 files changed, 155 insertions(+), 17 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/experiments/src/steps/runbook-state.ts b/packages/client-impl/experiments/src/steps/runbook-state.ts
index eb8287a..cb51db8 100644
--- a/packages/client-impl/experiments/src/steps/runbook-state.ts
+++ b/packages/client-impl/experiments/src/steps/runbook-state.ts
@@ -1,24 +1,111 @@
+/**
+ * Runbook State Machine (Enhanced)
+ * 
+ * Tracks phase and node with optional evidence.
+ * Simplified to avoid TypeScript inference issues while
+ * maintaining type safety for provider attachment.
+ */
+
 import { INode } from '../contracts/node';
 import { Platform } from '../contracts/capabilities';
 
+// ============================================================
+// PHASE TYPES
+// ============================================================
+
+/**
+ * Runbook execution phases.
+ * 
+ * - 'pending': No node established yet
+ * - 'active': Node is connected and authorized
+ */
 export type RunbookPhase = 'pending' | 'active';
 
+// ============================================================
+// RUNBOOK STATE INTERFACE
+// ============================================================
+
 /**
- * RunbookState tracks the current phase and node.
+ * Runbook state with typed node.
  * 
- * IMPORTANT: We use `INode<'execute', string, Platform>` instead of `INode<any, any, any>`
- * because TypeScript's conditional type inference breaks down with `any`.
+ * The node is typed as INode<'execute', string, Platform> when active.
+ * This enables proper provider attachment via node.use().
  * 
- * - Capability is concrete (`'execute'`) to enable provider attachment
- * - Secret is `string` to allow any secret name
- * - Platform is `Platform` to allow narrowed types like `'linux'` from lxc()
+ * Evidence is a flexible object that When steps can populate
+ * and Then steps can verify.
  */
 export interface RunbookState<P extends RunbookPhase = 'pending'> {
+    /** Phantom brand for compile-time phase tracking */
     readonly _phase: P;
-    node: P extends 'pending' ? undefined : INode<'execute', string, Platform>;
+
+    /** 
+     * The node.
+     * - 'execute' capability enables provider attachment
+     * - 'string' for secrets allows any secret
+     * - 'Platform' allows narrowing via lxc/docker
+     */
+    readonly node: P extends 'pending' ? undefined : INode<'execute', string, Platform>;
+
+    /** 
+     * Evidence collected during verification.
+     * When steps populate this, Then steps verify it.
+     */
+    evidence?: Record<string, unknown>;
+
+    /** Last error encountered (optional) */
     lastError?: Error;
 }
 
+// ============================================================
+// STATE CREATION FUNCTIONS
+// ============================================================
+
+/**
+ * Create initial pending state.
+ */
 export function createPendingState(): RunbookState<'pending'> {
-    return { _phase: 'pending', node: undefined };
+    return {
+        _phase: 'pending',
+        node: undefined
+    };
+}
+
+/**
+ * Transition to active state with a node.
+ */
+export function activateState(
+    node: INode<'execute', string, Platform>
+): RunbookState<'active'> {
+    return {
+        _phase: 'active',
+        node
+    };
+}
+
+// ============================================================
+// TYPE GUARDS
+// ============================================================
+
+/**
+ * Check if state is in pending phase.
+ */
+export function isPending(state: RunbookState<RunbookPhase>): state is RunbookState<'pending'> {
+    return state._phase === 'pending';
+}
+
+/**
+ * Check if state is in active phase.
+ */
+export function isActive(state: RunbookState<RunbookPhase>): state is RunbookState<'active'> {
+    return state._phase === 'active';
+}
+
+/**
+ * Check if state has evidence.
+ */
+export function hasEvidence<K extends string>(
+    state: RunbookState<'active'>,
+    key: K
+): state is RunbookState<'active'> & { evidence: Record<K, unknown> } {
+    return state.evidence !== undefined && key in state.evidence;
 }
diff --git a/packages/client-impl/experiments/src/steps/step-dsl.ts b/packages/client-impl/experiments/src/steps/step-dsl.ts
index eb1bba2..37ee0de 100644
--- a/packages/client-impl/experiments/src/steps/step-dsl.ts
+++ b/packages/client-impl/experiments/src/steps/step-dsl.ts
@@ -1,57 +1,101 @@
+/**
+ * Step Definition DSL
+ * 
+ * Provides type-safe step definition helpers with phase validation.
+ */
+
 import { Given, When, Then } from '@cucumber/cucumber';
 import { RunbookState, RunbookPhase } from './runbook-state';
 
-// The World interface (what 'this' is in Cucumber steps)
+// ============================================================
+// WORLD INTERFACE
+// ============================================================
+
+/**
+ * The World interface (what 'this' is in Cucumber steps).
+ */
 export interface RunbookWorld {
     state: RunbookState<any>;
 }
 
-// Handler Types
+// ============================================================
+// HANDLER TYPES
+// ============================================================
+
+/**
+ * Given handler: Can transition phases and return new state.
+ */
 type GivenHandler<Pin extends RunbookPhase, Pout extends RunbookPhase> =
     (state: RunbookState<Pin>, ...args: any[]) => Promise<RunbookState<Pout>> | RunbookState<Pout>;
 
+/**
+ * Action handler: Operates on state, optionally returns modified state.
+ */
 type ActionHandler<P extends RunbookPhase> =
     (state: RunbookState<P>, ...args: any[]) => Promise<RunbookState<P> | void> | RunbookState<P> | void;
 
-// DSL Functions
+// ============================================================
+// DSL FUNCTIONS
+// ============================================================
 
+/**
+ * Define a Given step that can transition state.
+ */
 export function defineGiven<Pin extends RunbookPhase, Pout extends RunbookPhase>(
     pattern: string,
     requiredPhase: Pin,
     handler: GivenHandler<Pin, Pout>
 ) {
     const wrapper = async function (this: RunbookWorld, ...args: any[]) {
-        // In a real implementation, we would validate this.state._phase === requiredPhase
+        if (this.state._phase !== requiredPhase) {
+            throw new Error(
+                `Step "${pattern}" requires phase '${requiredPhase}' but current phase is '${this.state._phase}'`
+            );
+        }
         const newState = await handler(this.state as RunbookState<Pin>, ...args);
         this.state = newState;
     };
-    // Patch length to match handler arity (minus state arg)
     Object.defineProperty(wrapper, 'length', { value: Math.max(0, handler.length - 1) });
     Given(pattern, wrapper);
 }
 
+/**
+ * Define a When step that operates on active state.
+ */
 export function defineWhen<P extends RunbookPhase>(
     pattern: string,
     requiredPhase: P,
     handler: ActionHandler<P>
 ) {
     const wrapper = async function (this: RunbookWorld, ...args: any[]) {
-        // In a real implementation, we would validate this.state._phase === requiredPhase
-        const newState = await handler(this.state as RunbookState<P>, ...args);
-        if (newState) {
-            this.state = newState;
+        if (this.state._phase !== requiredPhase) {
+            throw new Error(
+                `Step "${pattern}" requires phase '${requiredPhase}' but current phase is '${this.state._phase}'`
+            );
+        }
+        const result = await handler(this.state as RunbookState<P>, ...args);
+        if (result) {
+            this.state = result;
         }
     };
     Object.defineProperty(wrapper, 'length', { value: Math.max(0, handler.length - 1) });
     When(pattern, wrapper);
 }
 
+/**
+ * Define a Then step that verifies state.
+ */
 export function defineThen<P extends RunbookPhase>(
     pattern: string,
     requiredPhase: P,
     handler: ActionHandler<P>
 ) {
     const wrapper = async function (this: RunbookWorld, ...args: any[]) {
+        if (this.state._phase !== requiredPhase) {
+            throw new Error(
+                `Step "${pattern}" requires phase '${requiredPhase}' but current phase is '${this.state._phase}'`
+            );
+        }
         await handler(this.state as RunbookState<P>, ...args);
     };
     Object.defineProperty(wrapper, 'length', { value: Math.max(0, handler.length - 1) });
diff --git a/packages/client-impl/experiments/src/steps/world.ts b/packages/client-impl/experiments/src/steps/world.ts
index 181e6e9..82174e7 100644
--- a/packages/client-impl/experiments/src/steps/world.ts
+++ b/packages/client-impl/experiments/src/steps/world.ts
@@ -1,7 +1,14 @@
+/**
+ * Cucumber World Configuration
+ */
+
 import { setWorldConstructor, World } from '@cucumber/cucumber';
 import { RunbookState, createPendingState } from './runbook-state';
 import { RunbookWorld } from './step-dsl';
 
+/**
+ * Custom Cucumber World with typed RunbookState.
+ */
 class CustomWorld extends World implements RunbookWorld {
     state: RunbookState<any>;
 
```

</details>

---

### Commit: `2d1ade9`

**Message**: feat: add ephemeral testing and deployment state machine

```
Author: MSET Agent
Date: Sat Dec 20 13:46:30 2025 -0700

feat: add ephemeral testing and deployment state machine

Ephemeral Testing:
- EphemeralLxcFactory: Spin up/destroy containers for tests
- OrphanDetector: Find and clean forgotten test resources
- Automatic cleanup on success or failure

Deployment State Machine:
- Defined steps with execute, rollback, and verify
- Automatic rollback on failure
- Checkpoint tracking and event emission
- Resume capability for manual intervention

Philosophy: Test on real infrastructure that appears
when needed and vanishes when done.


 packages/client-impl/src/deploy/state-machine.ts   | 244 +++++++++++++++++++++
 .../src/testing/ephemeral-docker-factory.ts        | 147 +++++++++++++
 .../client-impl/src/testing/ephemeral-factory.ts   | 195 ++++++++++++++++
 .../client-impl/src/testing/ephemeral-interface.ts |  48 ++++
 .../client-impl/src/testing/orphan-detector.ts     | 120 ++++++++++
 packages/client-impl/src/testing/runner.ts         |  42 ++++
 packages/client-impl/src/testing/test-runner.ts    | 150 +++++++++++++
 7 files changed, 946 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/src/deploy/state-machine.ts b/packages/client-impl/src/deploy/state-machine.ts
new file mode 100644
index 0000000..8155077
--- /dev/null
+++ b/packages/client-impl/src/deploy/state-machine.ts
@@ -0,0 +1,244 @@
+/**
+ * Deployment State Machine
+ * 
+ * Provides structured deployment with checkpointing, rollback, and progress tracking.
+ */
+
+import { EventEmitter } from 'events';
+import { INodeBuilderRaw } from '@mset/client-api';
+import { TimeoutError } from '../errors';
+
+export type DeploymentState =
+    | 'idle'
+    | 'preflight'
+    | 'deploying'
+    | 'verifying'
+    | 'rolling-back'
+    | 'complete'
+    | 'failed';
+
+export interface DeploymentStep {
+    name: string;
+    execute: (node: INodeBuilderRaw<'execute'>, context: DeploymentContext) => Promise<void>;
+    rollback?: (node: INodeBuilderRaw<'execute'>, context: DeploymentContext) => Promise<void>;
+    verify?: (node: INodeBuilderRaw<'execute'>, context: DeploymentContext) => Promise<boolean>;
+}
+
+export interface DeploymentContext {
+    /** Arbitrary data passed between steps */
+    data: Record<string, unknown>;
+    /** Previous checkpoints for rollback */
+    checkpoints: string[];
+    /** Current step index */
+    currentStep: number;
+    /** Start time */
+    startTime: number;
+}
+
+export interface DeploymentOptions {
+    /** Whether to auto-rollback on failure (default: true) */
+    autoRollback?: boolean;
+    /** Timeout per step in ms (default: 300000 = 5 min) */
+    stepTimeoutMs?: number;
+    /** Whether to pause between steps for inspection */
+    pauseBetweenSteps?: boolean;
+}
+
+export interface DeploymentResult {
+    success: boolean;
+    state: DeploymentState;
+    error?: Error;
+    durationMs: number;
+    stepsCompleted: number;
+    rollbackPerformed: boolean;
+}
+
+/**
+ * State machine for managing complex deployments.
+ * 
+ * @example
+ * ```typescript
+ * const sm = new DeploymentStateMachine(node, [
+ *   { name: 'upload-config', execute: async (n, ctx) => { ... } },
+ *   { name: 'restart-service', execute: async (n, ctx) => { ... } },
+ *   { name: 'health-check', execute: async (n, ctx) => { ... } }
+ * ]);
+ * 
+ * sm.on('step-complete', (step) => console.log(`✅ ${step}`));
+ * const result = await sm.run();
+ * ```
+ */
+export class DeploymentStateMachine extends EventEmitter {
+    private state: DeploymentState = 'idle';
+    private context: DeploymentContext;
+
+    constructor(
+        private node: INodeBuilderRaw<'execute'>,
+        private steps: DeploymentStep[],
+        private options: DeploymentOptions = {}
+    ) {
+        super();
+        this.context = {
+            data: {},
+            checkpoints: [],
+            currentStep: 0,
+            startTime: 0
+        };
+    }
+
+    /**
+     * Get current state.
+     */
+    public getState(): DeploymentState {
+        return this.state;
+    }
+
+    /**
+     * Get deployment context.
+     */
+    public getContext(): DeploymentContext {
+        return { ...this.context };
+    }
+
+    /**
+     * Run the deployment.
+     */
+    public async run(): Promise<DeploymentResult> {
+        const startTime = Date.now();
+        this.context.startTime = startTime;
+        let rollbackPerformed = false;
+
+        try {
+            // Preflight
+            this.setState('preflight');
+            this.emit('preflight-start');
+            // (Preflight checks could be added here)
+            this.emit('preflight-complete');
+
+            // Execute steps
+            this.setState('deploying');
+            for (let i = 0; i < this.steps.length; i++) {
+                this.context.currentStep = i;
+                const step = this.steps[i];
+                if (!step) continue;
+
+                this.emit('step-start', step.name, i);
+
+                try {
+                    await this.executeWithTimeout(
+                        step.execute(this.node, this.context),
+                        step.name
+                    );
+                    this.context.checkpoints.push(step.name);
+                    this.emit('step-complete', step.name, i);
+                } catch (error) {
+                    this.emit('step-failed', step.name, i, error);
+                    throw error;
+                }
+
+                // Optional pause between steps
+                if (this.options.pauseBetweenSteps && i < this.steps.length - 1) {
+                    this.emit('paused', step.name);
+                    // In a real implementation, we'd wait for user input here
+                }
+            }
+
+            // Verification
+            this.setState('verifying');
+            this.emit('verify-start');
+            for (const step of this.steps) {
+                if (step.verify) {
+                    const ok = await step.verify(this.node, this.context);
+                    if (!ok) {
+                        throw new Error(`Verification failed for step: ${step.name}`);
+                    }
+                }
+            }
+            this.emit('verify-complete');
+
+            // Success
+            this.setState('complete');
+            this.emit('complete');
+
+            return {
+                success: true,
+                state: this.state,
+                durationMs: Date.now() - startTime,
+                stepsCompleted: this.steps.length,
+                rollbackPerformed
+            };
+
+        } catch (error) {
+            this.emit('error', error);
+
+            // Rollback if enabled
+            if (this.options.autoRollback !== false) {
+                rollbackPerformed = await this.rollback();
+            }
+
+            this.setState('failed');
+
+            return {
+                success: false,
+                state: this.state,
+                error: error as Error,
+                durationMs: Date.now() - startTime,
+                stepsCompleted: this.context.currentStep,
+                rollbackPerformed
+            };
+        }
+    }
+
+    /**
+     * Perform rollback of completed steps.
+     */
+    public async rollback(): Promise<boolean> {
+        this.setState('rolling-back');
+        this.emit('rollback-start');
+
+        // Rollback in reverse order
+        const completedSteps = this.context.checkpoints.slice().reverse();
+
+        for (const stepName of completedSteps) {
+            const step = this.steps.find(s => s.name === stepName);
+            if (step?.rollback) {
+                try {
+                    this.emit('rollback-step', stepName);
+                    await step.rollback(this.node, this.context);
+                } catch (rollbackError) {
+                    this.emit('rollback-failed', stepName, rollbackError);
+                    // Continue with other rollbacks even if one fails
+                }
+            }
+        }
+
+        this.emit('rollback-complete');
+        return true;
+    }
+
+    /**
+     * Resume from a checkpoint (for manual recovery).
+     */
+    public async resume(fromStep: number): Promise<DeploymentResult> {
+        this.context.currentStep = fromStep;
+        this.context.checkpoints = this.steps.slice(0, fromStep).map(s => s.name);
+        return this.run();
+    }
+
+    private setState(state: DeploymentState): void {
+        const previous = this.state;
+        this.state = state;
+        this.emit('state-change', state, previous);
+    }
+
+    private async executeWithTimeout<T>(promise: Promise<T>, stepName: string): Promise<T> {
+        const timeout = this.options.stepTimeoutMs || 300000;
+
+        return Promise.race([
+            promise,
+            new Promise<T>((_, reject) =>
+                setTimeout(() => reject(new TimeoutError(`step:${stepName}`, timeout)), timeout)
+            )
+        ]);
+    }
+}
diff --git a/packages/client-impl/src/testing/ephemeral-docker-factory.ts b/packages/client-impl/src/testing/ephemeral-docker-factory.ts
new file mode 100644
index 0000000..0da3b58
--- /dev/null
+++ b/packages/client-impl/src/testing/ephemeral-docker-factory.ts
@@ -0,0 +1,147 @@
+/**
+ * Ephemeral Docker Factory
+ * 
+ * Creates ephemeral Docker containers for testing.
+ */
+
+import { INodeBuilderRaw } from '@mset/client-api';
+import { EphemeralFactory, EphemeralNode, EphemeralOptions } from './ephemeral-interface';
+
+export interface DockerEphemeralOptions extends EphemeralOptions {
+    /** Docker image to use */
+    image: string;
+    /** Environment variables */
+    env?: Record<string, string>;
+    /** Ports to expose (host:container) */
+    ports?: string[];
+    /** Volumes to mount (host:container) */
+    volumes?: string[];
+    /** Command to run */
+    command?: string[];
+    /** Whether to run in detached mode (default: true) */
+    detach?: boolean;
+}
+
+export interface DockerEphemeralNode extends EphemeralNode {
+    type: 'docker';
+    /** Container name */
+    containerName: string;
+    /** Stop the container without removing */
+    stop(): Promise<void>;
+    /** Get container logs */
+    logs(options?: { tail?: number }): Promise<string>;
+}
+
+/**
+ * Factory for ephemeral Docker containers.
+ * 
+ * @example
+ * ```typescript
+ * const factory = new EphemeralDockerFactory(node);
+ * const { node: container, id } = await factory.create({
+ *   image: 'nginx:alpine',
+ *   name: 'test-nginx',
+ *   ports: ['8080:80']
+ * });
+ * 
+ * await container.exec('curl localhost');
+ * await factory.destroy(id);
+ * ```
+ */
+export class EphemeralDockerFactory implements EphemeralFactory<DockerEphemeralNode, DockerEphemeralOptions> {
+    private createdContainers: Set<string> = new Set();
+
+    constructor(private hostNode: INodeBuilderRaw<'execute'>) { }
+
+    public async create(options: DockerEphemeralOptions): Promise<DockerEphemeralNode> {
+        const containerName = options.name || `ephemeral-${Date.now()}-${Math.random().toString(36).substring(7)}`;
+
+        // Build docker run command
+        const args: string[] = ['docker', 'run'];
+
+        if (options.detach !== false) {
+            args.push('-d');
+        }
+
+        args.push('--name', containerName);
+
+        if (options.resources?.cpus) {
+            args.push('--cpus', String(options.resources.cpus));
+        }
+
+        if (options.resources?.memoryMb) {
+            args.push('--memory', `${options.resources.memoryMb}m`);
+        }
+
+        if (options.env) {
+            for (const [key, value] of Object.entries(options.env)) {
+                args.push('-e', `${key}=${value}`);
+            }
+        }
+
+        if (options.ports) {
+            for (const port of options.ports) {
+                args.push('-p', port);
+            }
+        }
+
+        if (options.volumes) {
+            for (const vol of options.volumes) {
+                args.push('-v', vol);
+            }
+        }
+
+        args.push(options.image);
+
+        if (options.command) {
+            args.push(...options.command);
+        }
+
+        console.log(`[EphemeralDockerFactory] Creating container: ${containerName}`);
+        await this.hostNode.exec(args.join(' '));
+        this.createdContainers.add(containerName);
+
+        // Create the ephemeral node
+        const containerNode = this.hostNode.docker(containerName);
+
+        const ephemeralNode: DockerEphemeralNode = {
+            node: containerNode,
+            id: containerName,
+            type: 'docker',
+            containerName,
+            destroy: async () => {
+                await this.destroy(containerName);
+            },
+            stop: async () => {
+                await this.hostNode.exec(`docker stop ${containerName}`);
+            },
+            logs: async (logOptions = {}) => {
+                const tail = logOptions.tail ? `--tail ${logOptions.tail}` : '';
+                return this.hostNode.exec(`docker logs ${tail} ${containerName}`);
+            }
+        };
+
+        return ephemeralNode;
+    }
+
+    public async destroy(id: string | number): Promise<void> {
+        const containerName = String(id);
+        console.log(`[EphemeralDockerFactory] Destroying container: ${containerName}`);
+
+        try {
+            await this.hostNode.exec(`docker rm -f ${containerName}`, { force: true });
+            this.createdContainers.delete(containerName);
+        } catch (e: unknown) {
+            const msg = e instanceof Error ? e.message : String(e);
+            console.warn(`⚠️ Failed to destroy container ${containerName}: ${msg}`);
+        }
+    }
+
+    public async destroyAll(): Promise<void> {
+        console.log(`[EphemeralDockerFactory] Destroying all containers: ${Array.from(this.createdContainers).join(', ')}`);
+
+        for (const containerName of this.createdContainers) {
+            await this.destroy(containerName);
+        }
+    }
+}
diff --git a/packages/client-impl/src/testing/ephemeral-factory.ts b/packages/client-impl/src/testing/ephemeral-factory.ts
new file mode 100644
index 0000000..f43c9aa
--- /dev/null
+++ b/packages/client-impl/src/testing/ephemeral-factory.ts
@@ -0,0 +1,195 @@
+import { INodeBuilderRaw } from '@mset/client-api';
+import { TimeoutError } from '../errors';
+
+
+export interface EphemeralLxcOptions {
+    id?: number; // Optional specific ID, otherwise random 9000-9999
+    template?: string; // Template to clone from or create from
+    hostname?: string;
+    cores?: number;
+    memory?: number;
+    net0?: string; // Network config e.g. "name=eth0,bridge=vmbr0,ip=dhcp"
+    snapshotOnFailure?: boolean; // If true, snapshot on destroy if marked as failed
+}
+
+export class EphemeralLxcFactory {
+    private dryRun: boolean = false;
+    private snapshotOnFailure: boolean = false;
+
+    constructor(private client: INodeBuilderRaw<'execute'>, options: { dryRun?: boolean; snapshotOnFailure?: boolean } = {}) {
+        this.dryRun = options.dryRun || false;
+        this.snapshotOnFailure = options.snapshotOnFailure || false;
+        // Attempt to detect dryRun from client if it's a ProxmoxClient
+        if ('getOptions' in client && typeof (client as any).getOptions === 'function') { // eslint-disable-line @typescript-eslint/no-explicit-any
+            this.dryRun = (client as any).getOptions().dryRun || this.dryRun; // eslint-disable-line @typescript-eslint/no-explicit-any
+        }
+    }
+
+    /**
+     * Creates an ephemeral LXC container.
+     */
+    public async create(options: EphemeralLxcOptions = {}): Promise<{ node: INodeBuilderRaw<'execute'>; id: number }> {
+        let id = options.id;
+        let attempts = 0;
+        const maxAttempts = 5;
+
+        while (attempts < maxAttempts) {
+            if (!id) {
+                id = Math.floor(Math.random() * (9999 - 9000 + 1) + 9000);
+            }
+
+            try {
+                // Check if ID exists
+                await this.client.exec(`pct status ${id}`, { failOnError: true });
+                // If success, it exists. If we didn't specify ID, try another.
+                if (!options.id) {
+                    console.log(`⚠️ LXC ${id} already exists, retrying...`);
+                    id = undefined; // Reset to generate new
+                    attempts++;
+                    continue;
+                } else {
+                    throw new Error(`LXC ${id} already exists.`);
+                }
+            } catch {
+                // If it fails, it means ID does NOT exist (good!)
+                // But we need to be careful about other errors.
+                // Usually `pct status` returns exit code 1 if not found.
+                // We can proceed.
+                break;
+            }
+        }
+
+        if (!id) throw new Error('Failed to generate unique LXC ID after multiple attempts');
+
+        const hostname = options.hostname || `test-lxc-${id}`;
+        const cores = options.cores || 1;
+        const memory = options.memory || 512;
+        const net0 = options.net0 || 'name=eth0,bridge=vmbr0,ip=dhcp';
+
+        this.log(`Creating Ephemeral LXC ${id} (${hostname})`);
+
+        if (this.dryRun) {
+            console.log(`[DRY RUN] Created LXC ${id}`);
+            return { node: this.client.lxc(id), id };
+        }
+
+        if (options.template) {
+            if (!isNaN(Number(options.template))) {
+                // Clone existing ID
+                const cmd = `pct clone ${options.template} ${id} --hostname ${hostname} --full 1`;
+                await this.client.exec(cmd);
+            } else {
+                // Create from template file
+                // e.g. local:vztmpl/alpine...
+                // Enable nesting and keyctl for Docker support
+                const cmd = `pct create ${id} ${options.template} --hostname ${hostname} --cores ${cores} --memory ${memory} --net0 ${net0} --storage local-lvm --unprivileged 1 --features nesting=1,keyctl=1`;
+                await this.client.exec(cmd);
+                // Start immediately?
+                await this.client.exec(`pct start ${id}`);
+
+                // Return early as we already configured it
+                await new Promise(r => setTimeout(r, 5000));
```

</details>

---

