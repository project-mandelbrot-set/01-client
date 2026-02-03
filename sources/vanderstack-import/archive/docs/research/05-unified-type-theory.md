# The Unified Type Theory: A "Grand Unified" Pattern for MSET

## Executive Summary
This document proposes a standard architectural pattern to resolve the "Sprawl" and "Coupling" issues identified in the MSET audit. It recommends a specific combination of **Interface Handlers**, **Runtime Registries**, and **Module Augmentation** to achieve true Open/Closed Principle compliance while maintaining strict TypeScript safety.

---

## 1. The Problem: The "Closed Union" Trap
Currently, MSET relies heavily on **Discriminated Unions** for its core types.

```typescript
// packages/topology/src/types.ts
export type NodeType = 'host' | 'lxc' | 'docker'; // <--- The Trap
```

### Why is this a trap?
1.  **Centralized Knowledge**: The `topology` package must know about *every possible* node type in the universe.
2.  **Coupling**: To add `k8s`, you must edit `topology`. To run `k8s`, you must edit `executor`.
3.  **Sprawl**: A single feature request ("Add K8s support") forces changes across 3-5 core packages.

---

## 2. Alternatives Considered (The Thought Experiments)

Before recommending the "Unified Type Theory", we evaluated several alternative approaches.

### Alternative A: The "Generic Everything" Approach
We could make every method generic, pushing the type definition to the call site.

```typescript
// The Definition
interface IContext {
    spawn<TConfig>(type: string, config: TConfig): Promise<void>;
}

// The Usage
import { K8sConfig } from '@mset/provider-k8s';
ctx.spawn<K8sConfig>('k8s', { image: 'nginx' });
```

*   **Pros**: Perfectly decoupled. Core knows nothing.
*   **Cons**: **Horrible Developer Experience (DX)**. The user must manually import types and pass generics for every single call. It breaks the "Fluent" promise of MSET. There is no autocomplete for the `type` string.

### Alternative B: The "Runtime Registry" (The `any` Approach)
We could rely entirely on runtime registration and give up on compile-time safety for plugins.

```typescript
// The Definition
const registry = new Map<string, any>();

// The Usage
ctx.spawn('k8s', { image: 'nginx' }); // Typescript treats config as 'any'
```

*   **Pros**: Easy to implement. Maximum flexibility.
*   **Cons**: **Unsafe**. MSET's core value proposition is "Type-Safe Infrastructure". This abandons that mission. Users will make typo errors that only explode in production.

### Alternative C: Code Generation
We could write a script that scans all packages and generates a `types.ts` file.

*   **Pros**: Strong types, decoupled source code.
*   **Cons**: **Tooling Fragility**. Requires a "build step" before the IDE works. If the codegen breaks, the whole project is red. It adds significant friction to the inner loop.

---

## 3. The Recommendation: "Unified Type Theory"

We recommend a hybrid approach that combines **Runtime Registries** (for logic) with **Module Augmentation** (for types). This is the "Sweet Spot" that offers:
1.  **Decoupling**: Core knows nothing about plugins.
2.  **Safety**: Full TypeScript validation and autocomplete.
3.  **DX**: No manual generics; it "just works" if the package is installed.

### The 3 Primitives

#### Primitive 1: The `IHandler<T>` (The Logic)
Every extensible feature is fundamentally about *handling* a specific data type.

```typescript
// @mset/core
export interface IHandler<TInput, TOutput> {
    readonly supportedType: string;
    handle(input: TInput): Promise<TOutput>;
}
```

#### Primitive 2: The `IRegistry<T>` (The Dispatch)
We replace switch statements with a dynamic map.

```typescript
// @mset/core
export class Registry<T extends IHandler<any, any>> {
    private handlers = new Map<string, T>();
    register(handler: T) { this.handlers.set(handler.supportedType, handler); }
    get(type: string) { return this.handlers.get(type); }
}
```

#### Primitive 3: The `AugmentedUnion` (The Type Glue)
This is the "Magic" that makes TypeScript click. We define an empty interface in Core, and Plugins fill it in.

**In Core (`@mset/types`):**
```typescript
// The "Socket"
export interface MsetCapabilities {
    // Empty by default, or contains core types
}

// The "Plug"
export type CapabilityType = keyof MsetCapabilities;
```

**In Plugin (`@mset/provider-k8s`):**
```typescript
// The "Injection"
declare module '@mset/types' {
    interface MsetCapabilities {
        'k8s': K8sConfig; // <--- Adds 'k8s' to CapabilityType globally!
    }
}
```

---

## 4. Applying the Theory (Concrete Examples)

### Case Study 1: Topology
**Current**: `NodeType` is a hardcoded union.
**Proposed**:
1.  Core defines `interface NodeTypes {}`.
2.  `@mset/provider-lxc` augments `NodeTypes` with `{ 'lxc': LxcConfig }`.
3.  `ctx.spawn(type: keyof NodeTypes)` automatically accepts `'lxc'`.

### Case Study 2: Executors
**Current**: `RealExecutor` has a giant switch statement.
**Proposed**:
1.  `RealExecutor` becomes a `Registry<IExecutorHandler>`.
2.  `@mset/provider-lxc` registers `LxcExecutorHandler`.
3.  When `ctx.exec()` runs, it looks up the handler for the current node type.

### Case Study 3: Audit
**Current**: `AuditAction` is a hardcoded union.
**Proposed**:
1.  Core defines `interface AuditEvents {}`.
2.  `@mset/provider-k8s` augments it with `{ 'k8s:pod-crash': PodCrashData }`.
3.  `audit.log('k8s:pod-crash', data)` is type-checked.

---

## 5. Trade-offs and Risks

### Risk: The "Global Namespace" Pollution
Module augmentation is global. If two plugins define the same key `'ssh'`, they will conflict.
*   **Mitigation**: Use namespaced keys (e.g., `'aws:ec2'`, `'gcp:compute'`) or strict governance on core keys.

### Risk: "Phantom" Types
If you import the type definitions but forget to register the runtime handler, the compiler will be happy, but the code will crash at runtime.
*   **Mitigation**: Use a "Loader" pattern where importing the package automatically registers the handler (side-effect imports), OR strict runtime checks that throw helpful errors: *"Handler for 'k8s' not found. Did you forget to `use(K8sProvider)`?"*

## 6. Conclusion
The **Unified Type Theory** (Handlers + Registry + Augmentation) is the only architecture that satisfies all constraints:
1.  **Open/Closed Principle**: Add features without touching core.
2.  **Type Safety**: Full compile-time validation.
3.  **Developer Experience**: "It just works" autocomplete.

This is not an experiment; it is a proven pattern in the TypeScript ecosystem (used by Express, Fastify, Vue, etc.) and is already partially successful in `@mset/secrets`. We should adopt it universally.

## 7. Case Study: The Success of `@mset/secrets`

The user asked for a concrete example of this "fluidity" in action. We don't need to look far—`@mset/secrets` already implements 2 out of the 3 primitives (Handler + Registry) perfectly.

### The Handler (`ISecretProvider`)
The unit of logic is simple and decoupled. It knows nothing about the rest of the system.

```typescript
// packages/secrets/src/types.ts
export interface ISecretProvider {
    readonly name: string;
    resolve(key: string): Promise<SecretResolution | null>;
}
```

### The Registry (`SecretProviderChain`)
The dispatch mechanism allows runtime composition. You can stack providers infinitely.

```typescript
// packages/secrets/src/chain.ts
export class SecretProviderChain {
    private providers: ISecretProvider[] = [];

    addProvider(provider: ISecretProvider) {
        this.providers.push(provider);
    }

    async resolve(key: string) {
        for (const provider of this.providers) {
            const result = await provider.resolve(key);
            if (result) return result;
        }
        return null;
    }
}
```

### The Fluidity in Action
Because of this design, a user can add a custom "Satchel" provider without forking the core.

```typescript
// User Code (No changes to @mset/core needed!)
import { createSecretChain, EnvSecretProvider } from '@mset/secrets';
import { SatchelSecretProvider } from '@mset/provider-satchel';

const chain = createSecretChain()
    .addProvider(new EnvSecretProvider())      // Standard
    .addProvider(new SatchelSecretProvider()); // Plugin!

// The core system just sees "ISecretProvider"
await chain.resolve('API_KEY'); 
```

### What's Missing?
`@mset/secrets` is great, but it lacks the **Type Safety** piece (Primitive 3). It relies on string keys (`'API_KEY'`). 

If we apply the **Unified Type Theory** to it, we would add:

```typescript
// @mset/secrets (Core)
export interface SecretKeys {} // Empty interface

// @mset/my-app (User)
declare module '@mset/secrets' {
    interface SecretKeys {
        'API_KEY': string;
    }
}

// Result: Type-safe resolution!
chain.resolve('API_KEY'); // OK
chain.resolve('TYPO_KEY'); // Compile Error!
```

This demonstrates that we are not inventing something new, but **completing the pattern** that already exists in our best-designed package.

## 8. The Enterprise Experience: "Amazon Corp" Case Study

The user asked: *What if Amazon needs to deeply extend the library internally, isolated from breaking changes, but still get the 'pit of success'?*

Under the Unified Type Theory, Amazon creates a private package: `@amazon/mset-aws`.

### Step 1: The Definition (The "Socket")
Amazon defines their internal types. They don't need to fork MSET. They just import the types.

```typescript
// packages/mset-aws/src/types.ts
export interface Ec2Config {
    instanceType: 't3.micro' | 'c5.large';
    ami: string;
    vpcId: string;
}

export interface S3Grant {
    bucket: string;
    permission: 'read' | 'write';
}
```

### Step 2: The Augmentation (The "Plug")
They inject these types into the global MSET namespace.

```typescript
// packages/mset-aws/src/index.ts
import '@mset/types'; // Ensure base types exist

declare module '@mset/types' {
    // 1. Add EC2 to Topology
    interface NodeTypes {
        'aws:ec2': Ec2Config;
    }

    // 2. Add S3 to Grants
    interface GrantTypes {
        'aws:s3': S3Grant;
    }
}
```

### Step 3: The Handler (The "Logic")
They implement the logic using the standard `IExecutorHandler`.

```typescript
// packages/mset-aws/src/executor.ts
import { IExecutorHandler } from '@mset/executor';

export class Ec2Executor implements IExecutorHandler<Ec2Config> {
    readonly supportedType = 'aws:ec2';

    async execute(step: ChainStep<Ec2Config>) {
        // Amazon's internal logic here
        // Completely isolated from MSET core updates
        await awsSdk.ssm.sendCommand({ ... });
    }
}
```

### Step 4: The Consumer Experience (The "Pit of Success")
This is where the magic happens. An Amazon developer installs the package:

`npm install @mset/client @amazon/mset-aws`

And then...

```typescript
import { mset } from '@mset/client';
import '@amazon/mset-aws'; // Side-effect import registers types & handlers

// 1. Autocomplete works instantly!
mset()
    .node('web-server', {
        type: 'aws:ec2', // <--- IntelliSense suggests this!
        // <--- IntelliSense enforces { instanceType, ami } here!
        instanceType: 't3.micro' 
    })
    .grant({
        type: 'aws:s3', // <--- Custom grants work too!
        bucket: 'my-logs',
        permission: 'write'
    })
    .exec('uptime'); // <--- Uses the custom Ec2Executor automatically
```

### Why this is "Pit of Success":
1.  **Zero Config**: The developer didn't have to configure a registry or pass generics.
2.  **Type Safety**: If they type `instanceType: 't3.nano'`, TypeScript yells at them (because Amazon defined the union).
3.  **Isolation**: MSET Core can release v2.0, v3.0. As long as the `IExecutorHandler` interface is stable, Amazon's code never breaks. They are **decoupled**.
