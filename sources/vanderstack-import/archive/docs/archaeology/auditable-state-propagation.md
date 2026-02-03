# Auditable State Propagation: Type-Safe Information Flow in Project-MSET 01

> [!IMPORTANT]  
> **This is the original design document (archaeology).** The design has been implemented in `@mset/pipeline`.
> - For actual implementation: See [`@mset/pipeline`](file:///config/Antigravity/project-mset-01-client/packages/core/pipeline)
> - For usage guide: See [Provider Integration](file:///config/Antigravity/project-mset-01-client/docs/enterprise/pipeline/provider-integration.md)
> - The implementation follows the "Hybrid Architecture (Approach E)" described below.

> A comprehensive analysis of type-safe state management patterns for orchestration systems requiring regulatory compliance and audit trails.

> **Extended**: Includes unified type theory analysis - consolidating Platform, Capabilities, Secrets, and State into a single elegant abstraction.

---

## Executive Summary

Project-MSET 01 provides infrastructure orchestration through a fluent TypeScript API with compile-time safety. Currently, the type system uses **four separate generic parameters**:

```typescript
INode<C extends Capability, S extends string, P extends Platform>
IProvider<API, RequiredCaps, RequiredSecrets, RequiredPlatform>
```

This document explores a **unified type theory** that consolidates these into a single, elegant abstraction while maintaining full compile-time safety. The goal is a "grand unified theory" of node context - similar to how physicists seek to unify quantum mechanics and relativity.

1. **Trace information flow** - Know where each value came from and where it went
2. **Capture transformations** - Record before/after state at each step
3. **Enforce type safety** - Prevent developers from accessing uninitialized state
4. **Preserve ergonomics** - Make the right thing easy, the wrong thing hard

This document analyzes five approaches, compares their tradeoffs, and proposes a hybrid architecture that meets all requirements while maintaining developer experience.

---

## Table of Contents

1. [Problem Statement](#1-problem-statement)
2. [Current Architecture Analysis](#2-current-architecture-analysis)
3. [Approach Comparison Matrix](#3-approach-comparison-matrix)
4. [Detailed Analysis of Each Approach](#4-detailed-analysis-of-each-approach)
5. [Proposed Hybrid Architecture](#5-proposed-hybrid-architecture)
6. [Implementation Considerations](#6-implementation-considerations)
7. [Recommendations](#7-recommendations)

---

## 1. Problem Statement

### The Audit Trail Requirement

In regulated environments, auditors need to answer:
- **What** values were used at each step?
- **Where** did each value originate?
- **When** was each transformation applied?
- **Who/What** performed the transformation?

### Example Scenario

```
Step A: Connect to Tailscale API
Step B: Retrieve production-node-3 IP address → "100.64.1.15"
Step C: SSH to that IP using credential from vault
Step D: Execute deployment using SSH connection
```

An auditor must trace:
- The IP `100.64.1.15` came from Tailscale API (Step B)
- The SSH credential came from vault (implicit in Step C)
- The deployment was executed on that specific node (Step D)

### The Type Safety Requirement

The TypeScript compiler should prevent:
```typescript
// ❌ Accessing state that hasn't been set yet
const ip = state.get('production-node-3-ip');  // Before Step B completes

// ❌ Using wrong key
const ip = state.get('production-node-3-IP');  // Typo in key name

// ❌ Passing wrong type
sshConnect(ip as number);  // ip is string, not number
```

---

## 2. Current Architecture Analysis

### What Works Well

**Node Type Parameters** track capabilities, secrets, and platform:
```typescript
interface INode<
    C extends Capability,      // 'execute' | 'dry-run' | 'mutate'
    S extends string,          // Secret keys available
    P extends Platform         // 'linux' | 'proxmox' | etc.
> { ... }
```

**Secret Registration** is type-safe:
```typescript
// Adding a secret updates the type parameter
node.withSecret(asSecretKey('DB_PASSWORD'))
  // Returns: INode<C, S | 'DB_PASSWORD', P>

// Accessing requires the key to be registered
node.getSecret(asSecretKey('DB_PASSWORD'))  // ✅ Compiles
node.getSecret(asSecretKey('UNKNOWN'))       // ❌ Type error
```

**Provider Requirements** are enforced at compile time:
```typescript
// Provider declares requirements
type JulesProvider = IProvider<JulesClient, 'execute', 'JULES_API_KEY', 'linux'>;

// Node must satisfy all requirements
node.use(JulesProvider)
  // Only compiles if:
  // - node has 'execute' capability
  // - node has 'JULES_API_KEY' secret
  // - node is on 'linux' platform
```

### What's Missing

**State Between Steps** is untyped:
```typescript
interface RunbookState<P extends Phase> {
    node: INode<...>;
    evidence?: Record<string, unknown>;  // ← Completely untyped
}

// Steps use unsafe casts:
const tailscaleIp = state.evidence?.['tailscale-ip'] as string;  // No guarantee
```

**No Transformation Tracking**:
- We don't capture "before" state
- We don't record which step produced which value
- We can't trace back through the chain

---

## 3. Approach Comparison Matrix

| Approach | Type Safety | Auditability | Ergonomics | Runtime Cost | Gherkin Fit |
|----------|-------------|--------------|------------|--------------|-------------|
| **A: Evidence Registry** | ★★★☆☆ | ★★☆☆☆ | ★★★★★ | None | ★★★★★ |
| **B: Phantom State Types** | ★★★★★ | ★★☆☆☆ | ★★★☆☆ | None | ★★☆☆☆ |
| **C: Monad Pipeline** | ★★★★★ | ★★★★★ | ★★☆☆☆ | Low | ★☆☆☆☆ |
| **D: Event Sourcing** | ★★☆☆☆ | ★★★★★ | ★★★★☆ | Medium | ★★★★★ |
| **E: Hybrid (Proposed)** | ★★★★★ | ★★★★★ | ★★★★☆ | Low | ★★★★☆ |

---

## 4. Detailed Analysis of Each Approach

### Approach A: Evidence Registry

**Concept**: Define a central interface mapping keys to their types.

```typescript
interface EvidenceRegistry {
    'tailscale-ip': string;
    'ssh-connection': SshSession;
    'deployment-result': DeploymentOutput;
    'vault-secret': string;
}

function getEvidence<K extends keyof EvidenceRegistry>(
    state: RunbookState,
    key: K
): EvidenceRegistry[K] | undefined {
    return state.evidence?.[key] as EvidenceRegistry[K];
}
```

**Pros**:
- Simple to implement
- Works with existing Gherkin infrastructure
- Familiar Record pattern

**Cons**:
- Global registry becomes a dumping ground
- No tracking of *when* a value was set or *by whom*
- Runtime access still returns `undefined` if not set

**Verdict**: Good starting point but insufficient for full auditability.

---

### Approach B: Phantom State Types

**Concept**: Encode available state in type parameters, similar to how we track secrets.

```typescript
interface PipelineState<
    C extends Capability,
    S extends string,          // Secrets
    E extends string,          // Evidence keys
    P extends Platform
> {
    node: INode<C, S, P>;
    evidence: TypedEvidence<E>;
}

// Step that produces 'tailscale-ip'
function connectTailscale(
    state: PipelineState<'execute', S, E, P>
): PipelineState<'execute', S, E | 'tailscale-ip', P> {
    // ...
}

// Step that requires 'tailscale-ip'
function sshToNode(
    state: PipelineState<'execute', S, E & 'tailscale-ip', P>
): PipelineState<...> {
    const ip = state.getEvidence('tailscale-ip');  // Type-safe!
}
```

**Pros**:
- Full compile-time safety
- Impossible to access unset evidence
- Chain of transformations is visible in types

**Cons**:
- Type parameters become unwieldy (`PipelineState<'execute', 'DB_PASS' | 'API_KEY', 'tailscale-ip' | 'ssh-session' | ..., 'linux'>`)
- Gherkin can't express these constraints
- Step composition requires careful type threading

**Verdict**: Theoretically ideal but impractical for complex pipelines.

---

### Approach C: Monad Pipeline

**Concept**: Use a Result/Either monad that carries context through the chain.

```typescript
type AuditedResult<T, Trace extends string[] = []> = {
    value: T;
    trace: Trace;
    timestamp: Date;
    source: string;
};

const pipeline = Pipeline.create()
    .step('connect-tailscale', async (ctx) => {
        const ip = await tailscale.getDeviceIp('prod-3');
        return ctx.record('tailscale-ip', ip);
    })
    .step('ssh-connect', async (ctx) => {
        const ip = ctx.require('tailscale-ip');  // Type-safe!
        return ctx.record('ssh-session', await ssh.connect(ip));
    });
```

**Pros**:
- Full type safety through pipeline composition
- Each step explicitly declares inputs/outputs
- Natural audit trail

**Cons**:
- Requires rewriting all step logic as pipeline stages
- Doesn't map cleanly to Gherkin's Given/When/Then
- Complex error handling

**Verdict**: Elegant for code-first, but fights against Gherkin paradigm.

---

### Approach D: Event Sourcing

**Concept**: Every state change is an immutable event. State is projection of events.

```typescript
type StateEvent =
    | { type: 'VALUE_SET'; key: string; value: unknown; source: string; timestamp: Date }
    | { type: 'VALUE_READ'; key: string; consumer: string; timestamp: Date }
    | { type: 'TRANSFORMATION'; input: string[]; output: string; transformer: string };

class AuditedState {
    private events: StateEvent[] = [];
    
    set<K extends keyof Registry>(key: K, value: Registry[K], source: string): void {
        this.events.push({ type: 'VALUE_SET', key, value, source, timestamp: new Date() });
    }
    
    get<K extends keyof Registry>(key: K, consumer: string): Registry[K] {
        this.events.push({ type: 'VALUE_READ', key, consumer, timestamp: new Date() });
        // Return the value from projection
    }
    
    getAuditTrail(): StateEvent[] {
        return this.events;
    }
}
```

**Pros**:
- Complete audit trail with timestamps
- Can replay/analyze any historical state
- Decoupled from step implementation

**Cons**:
- Type safety is limited to registry keys, not phantom types
- Runtime overhead for event recording
- Doesn't prevent accessing unset values at compile time

**Verdict**: Excellent for auditability, needs type system augmentation.

---

### Approach E: Hybrid Architecture (Proposed)

**Concept**: Combine Phantom State Types for compile-time safety with Event Sourcing for runtime auditability.

```typescript
// Registry defines the universe of possible keys
interface StateRegistry {
    'tailscale-ip': string;
    'ssh-session': SshSession;
    'deployment-result': DeploymentOutput;
}

// Audited state tracks events AND enforces types
class AuditedPipeline<Available extends keyof StateRegistry = never> {
    private events: StateEvent[] = [];
    private values: Map<string, unknown> = new Map();
    
    // Setting a value returns a pipeline with the key added to Available
    set<K extends keyof StateRegistry>(
        key: K,
        value: StateRegistry[K],
        source: string
    ): AuditedPipeline<Available | K> {
        this.events.push({ type: 'VALUE_SET', key, value, source, timestamp: new Date() });
        this.values.set(key, value);
        return this as unknown as AuditedPipeline<Available | K>;
    }
    
    // Getting a value requires the key to be in Available
    get<K extends Available & keyof StateRegistry>(
        key: K,
        consumer: string
    ): StateRegistry[K] {
        this.events.push({ type: 'VALUE_READ', key, consumer, timestamp: new Date() });
        return this.values.get(key) as StateRegistry[K];
    }
    
    // Audit trail export
    exportTrace(): AuditTrace {
        return {
            events: this.events,
            summary: this.buildDependencyGraph()
        };
    }
}
```

**Usage in Steps**:
```typescript
// Step A: Sets 'tailscale-ip'
async function connectTailscale<A extends keyof StateRegistry>(
    pipeline: AuditedPipeline<A>
): Promise<AuditedPipeline<A | 'tailscale-ip'>> {
    const ip = await tailscale.getDeviceIp('prod-3');
    return pipeline.set('tailscale-ip', ip, 'TailscaleProvider.getDeviceIp');
}

// Step B: Requires 'tailscale-ip', sets 'ssh-session'
async function sshConnect<A extends 'tailscale-ip'>(  // Must have tailscale-ip
    pipeline: AuditedPipeline<A>
): Promise<AuditedPipeline<A | 'ssh-session'>> {
    const ip = pipeline.get('tailscale-ip', 'sshConnect');  // Guaranteed to exist!
    const session = await ssh.connect(ip);
    return pipeline.set('ssh-session', session, 'SshProvider.connect');
}
```

**Pros**:
- **Compile-time safety**: Can't access keys that haven't been set
- **Full auditability**: Every get/set is logged with source and timestamp
- **Developer ergonomics**: Fluent API, autocomplete for available keys
- **Gherkin compatible**: Can wrap this in step definitions

**Cons**:
- Type parameters still grow (mitigated by aliasing)
- Some ceremony in step signatures

---

## 5. Proposed Hybrid Architecture

### Core Components

```
┌─────────────────────────────────────────────────────────────────┐
│                        StateRegistry                             │
│  (Central interface defining all possible keys and their types) │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                     AuditedPipeline<Available>                   │
│  - Phantom type tracks which keys are available                  │
│  - Event log records all access                                  │
│  - set() expands Available, get() requires key in Available      │
└─────────────────────────────────────────────────────────────────┘
                                │
                   ┌────────────┴────────────┐
                   ▼                         ▼
           ┌──────────────┐          ┌──────────────┐
           │  TypeScript  │          │   Gherkin    │
           │   API Layer  │          │  Step Layer  │
           │              │          │              │
           │ Direct usage │          │ Wraps API in │
           │ with full    │          │ step defs    │
           │ type safety  │          │ with runtime │
           │              │          │ validation   │
           └──────────────┘          └──────────────┘
```

### StateRegistry Design

```typescript
// Organize by domain for maintainability
interface StateRegistry extends
    TailscaleStateKeys,
    SshStateKeys,
    DeploymentStateKeys,
    VaultStateKeys {}

interface TailscaleStateKeys {
    'tailscale:device-ip': string;
    'tailscale:auth-key': TailscaleAuthKey;
    'tailscale:device-id': string;
}

interface SshStateKeys {
    'ssh:session': SshSession;
    'ssh:host-fingerprint': string;
    'ssh:command-output': string;
}
```

### Integration with Existing Node System

```typescript
// Combine node capabilities with pipeline state
interface OrchestratedContext<
    C extends Capability,
    S extends string,
    P extends Platform,
    A extends keyof StateRegistry
> {
    node: INode<C, S, P>;
    pipeline: AuditedPipeline<A>;
}

// Provider can require both node capabilities AND pipeline state
interface IContextualProvider<
    T,
    RequiredCapability extends Capability,
    RequiredSecrets extends string,
    RequiredPlatform extends Platform,
    RequiredState extends keyof StateRegistry
> {
    create(context: OrchestratedContext<
        RequiredCapability,
        RequiredSecrets,
        RequiredPlatform,
        RequiredState
    >): T;
}
```

---

## 6. Implementation Considerations

### Gherkin Integration

Steps will wrap the typed API with runtime validation:

```typescript
defineWhen('I connect to Tailscale device {string}', 'active', async (state, deviceName) => {
    // Runtime: check preconditions
    assertPhase(state, 'active');
    
    // Typed: use pipeline API
    const newPipeline = await connectTailscale(state.pipeline, deviceName);
    
    return { ...state, pipeline: newPipeline };
});
```

### Audit Trail Export

```typescript
// After pipeline execution
const trace = pipeline.exportTrace();

// Produces:
{
    events: [
        { type: 'VALUE_SET', key: 'tailscale:device-ip', value: '100.64.1.15', 
          source: 'TailscaleProvider.getDevice', timestamp: '2024-12-23T19:30:00Z' },
        { type: 'VALUE_READ', key: 'tailscale:device-ip', 
          consumer: 'SshProvider.connect', timestamp: '2024-12-23T19:30:01Z' },
        { type: 'VALUE_SET', key: 'ssh:session', value: '[SshSession]', 
          source: 'SshProvider.connect', timestamp: '2024-12-23T19:30:02Z' }
    ],
    dependencyGraph: {
        'ssh:session': ['tailscale:device-ip']
    }
}
```

### Backward Compatibility

The existing `RunbookState.evidence` can coexist during migration:
1. New steps use `state.pipeline.set()` / `state.pipeline.get()`
2. Legacy steps continue using `state.evidence`
3. Gradual migration over time

---

## 7. Recommendations

### Immediate Actions

1. **Define `StateRegistry`** - Start with keys from existing `evidence` usage
2. **Implement `AuditedPipeline`** - Core class with phantom type tracking
3. **Create migration helper** - Utility to bridge old evidence to new pipeline

### Short-Term (1-2 Sprints)

4. **Update core steps** - Foundation steps use new pipeline API
5. **Add audit export** - JSON/JSONL format for compliance tooling
6. **Document patterns** - How to write new steps using the pipeline

### Medium-Term (1-2 Months)

7. **Provider context** - Integrate pipeline with `IProvider` requirements
8. **Pre-flight validation** - Analyze step chain before execution
9. **Gherkin code generation** - Generate step defs from provider capabilities

### Success Criteria

- [ ] No `as any` casts in step implementations
- [ ] Audit trail exportable for every pipeline execution
- [ ] Compile error when accessing unavailable state keys
- [ ] Dependency graph shows how each value was derived

---

# Part II: The Unified Type Theory

## 8. The Problem of Fragmented Generics

Currently, our type system uses **four separate generic parameters**:

```typescript
interface INode<
    C extends Capability,      // 'execute' | 'dry-run' | 'mutate'
    S extends string,          // Secret keys: 'DB_PASSWORD' | 'API_KEY'
    P extends Platform         // 'linux' | 'proxmox' | 'windows'
> { ... }

interface IProvider<
    API,                       // The interface exposed
    RequiredCaps,              // Capabilities needed
    RequiredSecrets,           // Secrets needed
    RequiredPlatform           // Platform needed
> { ... }
```

And with state tracking, we'd add a **fifth**:

```typescript
interface INode<C, S, P, A extends keyof StateRegistry> { ... }
```

This fragmentation creates several problems:

1. **Cognitive overhead** - Developers must understand 4-5 type parameters
2. **Verbose signatures** - `INode<'execute' | 'dry-run', 'DB_PASS' | 'API_KEY' | 'SSH_KEY', 'linux', 'tailscale:ip' | 'ssh:session'>`
3. **Rigid structure** - Adding a new dimension requires modifying core interfaces
4. **No extensibility** - Contributors can't add custom requirements

---

## 9. Approaches to Unification

### Approach U1: Branded Union Types

**Concept**: Encode all grants as branded string literal types in a single union.

```typescript
// All grants are prefixed string literals
type NodeGrant = 
    | `capability:${Capability}`
    | `secret:${string}`
    | `platform:${Platform}`
    | `state:${string}`;

// Single type parameter contains everything
interface INode<G extends NodeGrant = never> {
    // Methods that expand grants
    withSecret<K extends string>(key: K): INode<G | `secret:${K}`>;
    authorize(): Promise<INode<G | 'capability:execute'>>;
    
    // Methods that require grants
    exec: HasGrant<G, 'capability:execute'> extends true
        ? (cmd: string) => Promise<string>
        : undefined;
    
    getSecret<K extends string>(key: K): HasGrant<G, `secret:${K}`> extends true
        ? string
        : undefined;
}

// Type-level grant checking
type HasGrant<G extends NodeGrant, Required extends NodeGrant> = 
    Required extends G ? true : false;
```

**Pros**:
- Single type parameter!
- Infinitely extensible (any `prefix:value` pattern works)
- Self-documenting (the grant string is readable)

**Cons**:
- Deeply nested conditional types for checking
- TypeScript literal type limits (~10,000 characters)
- Non-intuitive error messages

**Verdict**: Elegant but hits practical TypeScript limits at scale.

---

### Approach U2: Spec Object Type

**Concept**: Use a single object type that describes all context dimensions.

```typescript
// The unified context specification
interface NodeSpec {
    capabilities: Capability;
    secrets: string;
    platform: Platform;
    state: string;
}

// Default spec (nothing granted)
type EmptySpec = {
    capabilities: never;
    secrets: never;
    platform: 'unknown';
    state: never;
};

// Single parameter is the spec
interface INode<Spec extends Partial<NodeSpec> = EmptySpec> {
    // Expanding capabilities
    authorize(): Promise<INode<Spec & { capabilities: Spec['capabilities'] | 'execute' }>>;
    
    // Checking requirements
    use<T, R extends Partial<NodeSpec>>(
        provider: IProvider<T, R>
    ): Satisfies<Spec, R> extends true ? T : never;
}

// Satisfaction checking
type Satisfies<Have extends Partial<NodeSpec>, Need extends Partial<NodeSpec>> =
    (Need['capabilities'] extends Have['capabilities'] ? true : false) &
    (Need['secrets'] extends Have['secrets'] ? true : false) &
    (Need['platform'] extends Have['platform'] ? true : false) &
    (Need['state'] extends Have['state'] ? true : false);
```

**Pros**:
- Organized by dimension
- Easier to extend (add new property to `NodeSpec`)
- More readable type errors

**Cons**:
- Still requires understanding the spec structure
- Intersection types (`&`) can become complex
- Less familiar pattern for TypeScript developers

**Verdict**: Good middle ground, but still complex.

---

### Approach U3: The Grants Pattern (Recommended)

**Concept**: A single set-like type parameter that contains all "grants" the node has been given.

```typescript
// Grants are branded symbols for type safety
declare const CAPABILITY_BRAND: unique symbol;
declare const SECRET_BRAND: unique symbol;
declare const PLATFORM_BRAND: unique symbol;
declare const STATE_BRAND: unique symbol;

type CapabilityGrant<C extends Capability> = C & { [CAPABILITY_BRAND]: true };
type SecretGrant<S extends string> = S & { [SECRET_BRAND]: true };
type PlatformGrant<P extends Platform> = P & { [PLATFORM_BRAND]: true };
type StateGrant<K extends string> = K & { [STATE_BRAND]: true };

// Any grant
type AnyGrant = 
    | CapabilityGrant<Capability>
    | SecretGrant<string>
    | PlatformGrant<Platform>
    | StateGrant<string>;

// The unified node interface
interface INode<Grants extends AnyGrant = never> {
    // === GRANT EXPANSION ===
    
    authorize(): Promise<INode<Grants | CapabilityGrant<'execute'>>>;
    withSecret<K extends string>(key: K): INode<Grants | SecretGrant<K>>;
    ssh<P extends Platform>(host: string): INode<Grants | PlatformGrant<P>>;
    recordState<K extends string>(key: K, value: unknown): INode<Grants | StateGrant<K>>;
    
    // === GRANT CHECKING ===
    
    exec: Extract<Grants, CapabilityGrant<'execute'>> extends never
        ? undefined
        : (cmd: string) => Promise<string>;
    
    getSecret<K extends string>(key: K): Extract<Grants, SecretGrant<K>> extends never
        ? undefined
        : string;
    
    getState<K extends string>(key: K): Extract<Grants, StateGrant<K>> extends never
        ? undefined
        : unknown;
    
    // === PROVIDER ATTACHMENT ===
    
    use<T, Required extends AnyGrant>(
        provider: IProvider<T, Required>
    ): AllGrantsPresent<Grants, Required> extends true ? T : never;
}

// Check if all required grants are present
type AllGrantsPresent<Have extends AnyGrant, Need extends AnyGrant> =
    Need extends Have ? true : false;
```

**Provider Definition**:
```typescript
// Provider declares requirements as a union of grants
const TailscaleApiProvider: IProvider<
    TailscaleClient,
    | CapabilityGrant<'execute'>
    | SecretGrant<'TAILSCALE_API_KEY'>
    | PlatformGrant<'linux'>
> = { ... };

// Usage - compile error if grants not present
const ts = node
    .authorize()                            // Adds CapabilityGrant<'execute'>
    .withSecret('TAILSCALE_API_KEY')        // Adds SecretGrant<'TAILSCALE_API_KEY'>
    .ssh<'linux'>('server')                 // Adds PlatformGrant<'linux'>
    .use(TailscaleApiProvider);             // ✅ All grants present!
```

**Pros**:
- **Single type parameter** - Just `Grants`
- **Fully extensible** - Contributors can define new grant types
- **Type-safe** - Compile-time checking of all requirements
- **Uniform API** - Same pattern for capabilities, secrets, platform, state

**Cons**:
- Branded types are a TypeScript pattern, not native
- Requires helper types for extraction
- Initial learning curve

---

## 10. The Grand Unified Context

Taking Approach U3 further, we can define a **complete context system**:

```typescript
// ================================================================
// GRANT DEFINITIONS
// ================================================================

// Core grant brands
declare const __capability: unique symbol;
declare const __secret: unique symbol;
declare const __platform: unique symbol;
declare const __state: unique symbol;
declare const __config: unique symbol;

// Grant types
export type CapGrant<C extends string> = { readonly [__capability]: C };
export type SecGrant<S extends string> = { readonly [__secret]: S };
export type PlatGrant<P extends string> = { readonly [__platform]: P };
export type StateGrant<K extends string> = { readonly [__state]: K };
export type ConfigGrant<T> = { readonly [__config]: T };

// Union of all grants
export type Grant = 
    | CapGrant<string>
    | SecGrant<string>
    | PlatGrant<string>
    | StateGrant<string>
    | ConfigGrant<unknown>;

// ================================================================
// GRANT HELPERS
// ================================================================

// Extract specific grant types
type ExtractCap<G extends Grant, C extends string> = 
    G extends CapGrant<C> ? G : never;

type ExtractSec<G extends Grant, S extends string> = 
    G extends SecGrant<S> ? G : never;

type ExtractPlat<G extends Grant, P extends string> = 
    G extends PlatGrant<P> ? G : never;

type ExtractState<G extends Grant, K extends string> = 
    G extends StateGrant<K> ? G : never;

// Check if grant is present
type HasCap<G extends Grant, C extends string> = 
    ExtractCap<G, C> extends never ? false : true;

type HasSec<G extends Grant, S extends string> = 
    ExtractSec<G, S> extends never ? false : true;

type HasPlat<G extends Grant, P extends string> = 
    ExtractPlat<G, P> extends never ? false : true;

type HasState<G extends Grant, K extends string> = 
    ExtractState<G, K> extends never ? false : true;

// ================================================================
// THE UNIFIED NODE
// ================================================================

interface IUnifiedNode<G extends Grant = never> {
    // --- Grant Expansion ---
    authorize(): Promise<IUnifiedNode<G | CapGrant<'execute'>>>;
    authorizeDryRun(): Promise<IUnifiedNode<G | CapGrant<'dry-run'>>>;
    withSecret<K extends string>(key: K): IUnifiedNode<G | SecGrant<K>>;
    onPlatform<P extends Platform>(platform: P): IUnifiedNode<G | PlatGrant<P>>;
    
    // --- State Management (Audited) ---
    setState<K extends string, V>(
        key: K, 
        value: V, 
        source: string
    ): IUnifiedNode<G | StateGrant<K>>;
    
    getState<K extends string>(
        key: K,
        consumer: string
    ): HasState<G, K> extends true ? unknown : undefined;
    
    // --- Execution (Gated) ---
    exec: HasCap<G, 'execute'> extends true
        ? (cmd: string) => Promise<string>
        : undefined;
    
    // --- Secret Access (Gated) ---
    getSecret<K extends string>(
        key: K
    ): HasSec<G, K> extends true
        ? (HasCap<G, 'execute'> extends true ? string : undefined)
        : undefined;
    
    // --- Provider Attachment ---
    use<T, R extends Grant>(
        provider: IUnifiedProvider<T, R>
    ): R extends G ? T : never;
}

// ================================================================
// THE UNIFIED PROVIDER
// ================================================================

interface IUnifiedProvider<API, Required extends Grant> {
    readonly name: string;
    readonly requires: Required;
    create(node: IUnifiedNode<Required>): API;
}

// Factory for creating providers
function defineProvider<API, R extends Grant>(
    config: {
        name: string;
        requires: R[];
        create: (node: IUnifiedNode<R>) => API;
    }
): IUnifiedProvider<API, R> {
    return {
        name: config.name,
        requires: config.requires[0],  // Union type
        create: config.create
    };
}
```

---

## 11. Practical Example: Unified Provider Definition

```typescript
// Define secret keys as branded types
const TAILSCALE_API_KEY = 'TAILSCALE_API_KEY' as const;
type TailscaleSecrets = SecGrant<typeof TAILSCALE_API_KEY>;

// Define the provider
export const TailscaleApiProvider = defineProvider({
    name: 'tailscale-api',
    requires: [
        { [__capability]: 'execute' } as CapGrant<'execute'>,
        { [__secret]: TAILSCALE_API_KEY } as SecGrant<typeof TAILSCALE_API_KEY>,
        { [__platform]: 'linux' } as PlatGrant<'linux'>
    ],
    create: (node) => {
        // node is fully typed with all required grants
        const apiKey = node.getSecret(TAILSCALE_API_KEY)!;  // Guaranteed to exist
        return new TailscaleClient({ apiKey });
    }
});

// Usage
async function main() {
    const node = await createNode()
        .authorize()                           // + CapGrant<'execute'>
        .withSecret(TAILSCALE_API_KEY)         // + SecGrant<'TAILSCALE_API_KEY'>
        .onPlatform('linux');                  // + PlatGrant<'linux'>
    
    // ✅ All grants present - compiles!
    const tailscale = node.use(TailscaleApiProvider);
    
    // Use with state tracking
    const devices = await tailscale.listDevices();
    const nodeWithState = node.setState(
        'tailscale:devices', 
        devices, 
        'TailscaleApiProvider.listDevices'
    );
    // nodeWithState now has StateGrant<'tailscale:devices'>
}
```

---

## 12. Benefits of the Unified Approach

| Dimension | Current (4 params) | Unified (1 param) |
|-----------|-------------------|-------------------|
| **Type Parameters** | `<C, S, P, A>` | `<G>` |
| **Extensibility** | Modify core interfaces | Define new grant types |
| **Contributor Experience** | Learn 4 type systems | Learn 1 pattern |
| **Provider Requirements** | 4 separate checks | Single `R extends G` |
| **Error Messages** | "Missing capability 'execute'" | "Grant `CapGrant<'execute'>` not in `G`" |
| **State Tracking** | Requires 5th param | Just another grant type |
| **Custom Requirements** | Not possible | Define `ConfigGrant<MySchema>` |

---

## 13. Migration Strategy

### Phase 1: Define Grant Types (Non-Breaking)
- Create `grants.ts` with all grant type definitions
- Create helper types (`HasCap`, `HasSec`, etc.)

### Phase 2: Create Unified Interface (Parallel)
- Define `IUnifiedNode<G>` alongside existing `INode<C, S, P>`
- Create adapter: `toUnified(node: INode<C, S, P>): IUnifiedNode<...>`

### Phase 3: Migrate Providers (Gradual)
- Convert providers to use `IUnifiedProvider<API, R>`
- Both interfaces work during transition

### Phase 4: Deprecate Old Interface
- Mark `INode<C, S, P>` as deprecated
- Remove after migration period

---

# Part III: Recommendations and Next Steps

## 14. Final Recommendation

Implement the **Grants Pattern** (Approach U3) with these priorities:

1. **Define the grant type system** - Core abstractions in `grants.ts`
2. **Implement `IUnifiedNode`** - Single interface with one type parameter
3. **Add state auditing** - `StateGrant` with event logging
4. **Create provider factory** - `defineProvider()` for contributors
5. **Build migration tools** - Adapters for gradual transition

## 15. Success Criteria

- [ ] Single `<G extends Grant>` parameter replaces `<C, S, P, A>`
- [ ] Contributors can define custom grant types
- [ ] All provider requirements expressible as grant unions
- [ ] State access is audited with source/consumer tracking
- [ ] Type errors clearly indicate missing grants
- [ ] Zero `as any` casts in provider implementations

---

## Appendix: Complete Type Definitions

```typescript
// grants.ts - The Grand Unified Type System

// ================================================================
// GRANT BRANDS (unique symbols for type discrimination)
// ================================================================

declare const __cap: unique symbol;
declare const __sec: unique symbol;
declare const __plat: unique symbol;
declare const __state: unique symbol;

// ================================================================
// GRANT TYPES
// ================================================================

export type CapGrant<C extends string> = C & { readonly [__cap]: true };
export type SecGrant<S extends string> = S & { readonly [__sec]: true };
export type PlatGrant<P extends string> = P & { readonly [__plat]: true };
export type StateGrant<K extends string> = K & { readonly [__state]: true };

export type Grant = CapGrant<string> | SecGrant<string> | PlatGrant<string> | StateGrant<string>;

// ================================================================
// HELPER TYPES
// ================================================================

export type Has<G extends Grant, R extends Grant> = R extends G ? true : false;
export type Lacks<G extends Grant, R extends Grant> = R extends G ? false : true;

// ================================================================
// CONDITIONAL METHOD TYPE
// ================================================================

export type Gated<G extends Grant, R extends Grant, Method> = 
    Has<G, R> extends true ? Method : undefined;

// ================================================================
// UNIFIED NODE INTERFACE
// ================================================================

export interface INode<G extends Grant = never> {
    // Expansion
    authorize(): Promise<INode<G | CapGrant<'execute'>>>;
    withSecret<K extends string>(key: K): INode<G | SecGrant<K>>;
    onPlatform<P extends string>(p: P): INode<G | PlatGrant<P>>;
    setState<K extends string>(key: K, value: unknown, source: string): INode<G | StateGrant<K>>;
    
    // Gated Operations
    exec: Gated<G, CapGrant<'execute'>, (cmd: string) => Promise<string>>;
    getSecret<K extends string>(key: K): Gated<G, SecGrant<K>, string>;
    getState<K extends string>(key: K): Gated<G, StateGrant<K>, unknown>;
    
    // Provider Attachment
    use<T, R extends Grant>(provider: IProvider<T, R>): Has<G, R> extends true ? T : never;
}

// ================================================================
// UNIFIED PROVIDER INTERFACE
// ================================================================

export interface IProvider<API, Required extends Grant = never> {
    name: string;
    create(node: INode<Required>): API;
}
```

---

# Part IV: Real-World Development Scenario

This section walks through a **non-trivial, real-world development effort** demonstrating how the unified type system supports complex multi-platform orchestration with:

- Cross-platform navigation (Windows → Linux via Tailnet jump box)
- Building a new provider for an unsupported cloud service
- Dry-run testing during development
- Secrets from vault + configuration from cloud
- Inline scripts with full audit trails
- State verification with mocking for test suites

---

## 16. Scenario Overview

### The Business Requirement

> "Deploy a data pipeline by cloning a private GitHub repository to a production Linux server, running the setup script, and verifying the service is healthy."

### The Complexity

1. **Developer's workstation is Windows** - Must jump through Tailnet to reach internal infrastructure
2. **Target server is on private network** - Accessible only via SSH through a jump box
3. **GitHub credentials are in Vault** - Need to retrieve them securely
4. **Pipeline configuration is in a cloud service** (Azure App Configuration) - **No existing provider!**
5. **Setup script is inline** - Source should be audited
6. **Health check verification** - Must be mockable for tests

### The Development Journey

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐     ┌────────────────┐
│   Windows    │────▶│   Jump Box   │────▶│ Target Linux │────▶│  Deploy & Run  │
│  Workstation │     │  (Tailnet)   │     │   Server     │     │  Data Pipeline │
└──────────────┘     └──────────────┘     └──────────────┘     └────────────────┘
       │                    │                    │                      │
       │   Secrets from     │   Config from      │  Clone repo &        │
       │   Vault            │   Azure (new!)     │  Run script          │
       └────────────────────┴────────────────────┴──────────────────────┘
```

---

## 17. Phase 1: Initial Development with Existing Providers

The developer starts by scaffolding the navigation using existing providers.

### Step 1: Windows → Jump Box Navigation

```typescript
// pipeline-deploy.ts
import { createNode } from '@mset/client-impl';
import { TailscaleProvider } from '@mset/client-impl/providers/tailscale';
import { SatchelProvider } from '@mset/client-impl/providers/satchel';

async function deployPipeline() {
    // Start on Windows workstation
    const windows = await createNode()
        .onPlatform('windows')
        .authorize();
    
    // The node now has these grants:
    // - CapGrant<'execute'>
    // - PlatGrant<'windows'>
    
    // Connect to Tailnet to find the jump box
    const tailscale = windows.use(TailscaleProvider());
    const jumpBoxIp = await tailscale.getDeviceIp('jump-box-prod');
    
    // Record state for audit trail
    const withJumpBoxInfo = windows.setState(
        'tailscale:jump-box-ip',
        jumpBoxIp,
        'TailscaleProvider.getDeviceIp'
    );
    // Now has: StateGrant<'tailscale:jump-box-ip'>
    
    // SSH to jump box (platform changes to linux)
    const jumpBox = await withJumpBoxInfo
        .ssh<'linux'>(jumpBoxIp)
        .authorize();
    // Now has:
    // - CapGrant<'execute'>
    // - PlatGrant<'linux'>
    // - StateGrant<'tailscale:jump-box-ip'>
    
    console.log('Connected to jump box:', jumpBoxIp);
}
```

### Step 2: Jump Box → Target Server

```typescript
    // From jump box, SSH to the target server
    const targetIp = '10.0.1.50';  // Internal IP only reachable from jump box
    
    const target = await jumpBox
        .setState('target:ip', targetIp, 'hardcoded:pipeline-deploy.ts:42')
        .ssh<'linux'>(targetIp)
        .authorize();
    
    // Target now has:
    // - CapGrant<'execute'>
    // - PlatGrant<'linux'>
    // - StateGrant<'tailscale:jump-box-ip'>
    // - StateGrant<'target:ip'>
```

### Step 3: Load Secrets from Vault

```typescript
    // Add vault secrets to the node
    const GITHUB_TOKEN = 'GITHUB_TOKEN' as const;
    const GITHUB_USERNAME = 'GITHUB_USERNAME' as const;
    
    const withSecrets = target
        .withSecret(GITHUB_TOKEN)
        .withSecret(GITHUB_USERNAME);
    
    // Now has: SecGrant<'GITHUB_TOKEN'> | SecGrant<'GITHUB_USERNAME'>
    
    // Load satchel to make secrets available at runtime
    const satchel = withSecrets.use(SatchelProvider());
    await satchel.load('https://gist.githubusercontent.com/..../vault.enc.json');
    await satchel.unlock(process.env.SATCHEL_PASSPHRASE!);
    
    // Record that secrets are now available
    const withLoadedSecrets = withSecrets.setState(
        'secrets:loaded',
        ['GITHUB_TOKEN', 'GITHUB_USERNAME'],
        'SatchelProvider.unlock'
    );
```

---

## 18. Phase 2: Building a New Provider (Azure App Configuration)

The developer needs configuration from Azure App Configuration, but **no provider exists**. They must build one.

### Step 1: Define the Provider Interface

```typescript
// src/providers/azure-app-config/types.ts

export interface IAzureAppConfig {
    /** Get a configuration value by key */
    getValue(key: string): Promise<string>;
    
    /** Get all configuration values matching a prefix */
    getByPrefix(prefix: string): Promise<Record<string, string>>;
    
    /** List all configuration keys */
    listKeys(): Promise<string[]>;
}

export const AZURE_TENANT_ID = 'AZURE_TENANT_ID' as const;
export const AZURE_CLIENT_ID = 'AZURE_CLIENT_ID' as const;
export const AZURE_CLIENT_SECRET = 'AZURE_CLIENT_SECRET' as const;
export const AZURE_APP_CONFIG_ENDPOINT = 'AZURE_APP_CONFIG_ENDPOINT' as const;

export type AzureSecrets = 
    | typeof AZURE_TENANT_ID
    | typeof AZURE_CLIENT_ID
    | typeof AZURE_CLIENT_SECRET
    | typeof AZURE_APP_CONFIG_ENDPOINT;
```

### Step 2: Implement the Real Implementation

```typescript
// src/providers/azure-app-config/impl-real.ts

import { IAzureAppConfig, AzureSecrets } from './types';
import { AuthorizedNode } from '../../factory/provider-factory';

export class AzureAppConfigRealImpl implements IAzureAppConfig {
    private endpoint: string;
    private accessToken: string | null = null;
    
    constructor(private node: AuthorizedNode) {
        this.endpoint = node.getSecret('AZURE_APP_CONFIG_ENDPOINT');
    }
    
    private async getAccessToken(): Promise<string> {
        if (this.accessToken) return this.accessToken;
        
        const tenantId = this.node.getSecret('AZURE_TENANT_ID');
        const clientId = this.node.getSecret('AZURE_CLIENT_ID');
        const clientSecret = this.node.getSecret('AZURE_CLIENT_SECRET');
        
        const response = await fetch(
            `https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/token`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams({
                    client_id: clientId,
                    client_secret: clientSecret,
                    scope: 'https://azconfig.io/.default',
                    grant_type: 'client_credentials'
                })
            }
        );
        
        const data = await response.json();
        this.accessToken = data.access_token;
        return this.accessToken;
    }
    
    async getValue(key: string): Promise<string> {
        const token = await this.getAccessToken();
        const response = await fetch(
            `${this.endpoint}/kv/${encodeURIComponent(key)}?api-version=1.0`,
            { headers: { Authorization: `Bearer ${token}` } }
        );
        const data = await response.json();
        return data.value;
    }
    
    async getByPrefix(prefix: string): Promise<Record<string, string>> {
        const token = await this.getAccessToken();
        const response = await fetch(
            `${this.endpoint}/kv?key=${prefix}*&api-version=1.0`,
            { headers: { Authorization: `Bearer ${token}` } }
        );
        const data = await response.json();
        return Object.fromEntries(
            data.items.map((item: any) => [item.key, item.value])
        );
    }
    
    async listKeys(): Promise<string[]> {
        const token = await this.getAccessToken();
        const response = await fetch(
            `${this.endpoint}/kv?api-version=1.0`,
            { headers: { Authorization: `Bearer ${token}` } }
        );
        const data = await response.json();
        return data.items.map((item: any) => item.key);
    }
}
```

### Step 3: Implement the Mock Implementation

```typescript
// src/providers/azure-app-config/impl-mock.ts

import { IAzureAppConfig } from './types';
import { AzureAppConfigMockStrategy, defaultMockStrategy } from './mock-strategy';

export class AzureAppConfigMockImpl implements IAzureAppConfig {
    constructor(private strategy: AzureAppConfigMockStrategy = defaultMockStrategy) {}
    
    async getValue(key: string): Promise<string> {
        return this.strategy.getValue
            ? await this.strategy.getValue(key)
            : defaultMockStrategy.getValue!(key);
    }
    
    async getByPrefix(prefix: string): Promise<Record<string, string>> {
        return this.strategy.getByPrefix
            ? await this.strategy.getByPrefix(prefix)
            : defaultMockStrategy.getByPrefix!(prefix);
    }
    
    async listKeys(): Promise<string[]> {
        return this.strategy.listKeys
            ? await this.strategy.listKeys()
            : defaultMockStrategy.listKeys!();
    }
}
```

### Step 4: Define Mock Strategy

```typescript
// src/providers/azure-app-config/mock-strategy.ts

export interface AzureAppConfigMockStrategy {
    getValue?: (key: string) => Promise<string>;
    getByPrefix?: (prefix: string) => Promise<Record<string, string>>;
    listKeys?: () => Promise<string[]>;
}

export const defaultMockStrategy: Required<AzureAppConfigMockStrategy> = {
    getValue: async (key) => `mock-value-for-${key}`,
    getByPrefix: async (prefix) => ({
        [`${prefix}key1`]: 'mock-value-1',
        [`${prefix}key2`]: 'mock-value-2'
    }),
    listKeys: async () => ['pipeline/github-repo', 'pipeline/github-user', 'pipeline/branch']
};
```

### Step 5: Create the Provider Factory

```typescript
// src/providers/azure-app-config/provider.ts

import { defineConfigurableProvider } from '../../factory/provider-factory';
import { IAzureAppConfig, AZURE_TENANT_ID, AZURE_CLIENT_ID, 
         AZURE_CLIENT_SECRET, AZURE_APP_CONFIG_ENDPOINT } from './types';
import { AzureAppConfigRealImpl } from './impl-real';
import { AzureAppConfigMockImpl } from './impl-mock';
import { AzureAppConfigMockStrategy } from './mock-strategy';

export interface AzureAppConfigProviderConfig {
    mockStrategy?: AzureAppConfigMockStrategy;
}

export const AzureAppConfigProvider = defineConfigurableProvider<
    IAzureAppConfig,
    AzureAppConfigProviderConfig,
    'dry-run',
    typeof AZURE_TENANT_ID | typeof AZURE_CLIENT_ID | 
    typeof AZURE_CLIENT_SECRET | typeof AZURE_APP_CONFIG_ENDPOINT
>({
    name: 'azure-app-config',
    defaults: { mockStrategy: undefined },
    requires: {
        capabilities: ['dry-run'],
        secrets: [AZURE_TENANT_ID, AZURE_CLIENT_ID, 
                  AZURE_CLIENT_SECRET, AZURE_APP_CONFIG_ENDPOINT]
    },
    create: (node, config) => {
        // Real if 'execute' capability, Mock if 'dry-run' only
        if (node.hasCapability('execute')) {
            return new AzureAppConfigRealImpl(node);
        }
        if (node.hasCapability('dry-run')) {
            return new AzureAppConfigMockImpl(config.mockStrategy);
        }
        throw new Error('AzureAppConfigProvider requires execute or dry-run capability');
    }
});
```

---

## 19. Phase 3: Dry-Run Testing the New Provider

Before using the provider in production, the developer tests it in dry-run mode.

### Test File

```typescript
// __tests__/providers/azure-app-config.test.ts

import { createNode } from '@mset/client-impl';
import { AzureAppConfigProvider } from '../../src/providers/azure-app-config';

describe('AzureAppConfigProvider', () => {
    it('should work in dry-run mode with mock responses', async () => {
        // Create a dry-run node (no real execution)
        const node = await createNode()
            .onPlatform('linux')
            .withSecret('AZURE_TENANT_ID')
            .withSecret('AZURE_CLIENT_ID')
            .withSecret('AZURE_CLIENT_SECRET')
            .withSecret('AZURE_APP_CONFIG_ENDPOINT')
            .authorizeDryRun();  // ← Dry-run mode!
        
        // Attach provider - will get MockImpl
        const config = node.use(AzureAppConfigProvider());
        
        // Mock returns predictable values
        const repoName = await config.getValue('pipeline/github-repo');
        expect(repoName).toBe('mock-value-for-pipeline/github-repo');
    });
    
    it('should use custom mock strategy for specific test scenarios', async () => {
        const node = await createNode()
            .onPlatform('linux')
            .withSecret('AZURE_TENANT_ID')
            .withSecret('AZURE_CLIENT_ID')
            .withSecret('AZURE_CLIENT_SECRET')
            .withSecret('AZURE_APP_CONFIG_ENDPOINT')
            .authorizeDryRun();
        
        // Custom mock strategy for this test
        const config = node.use(AzureAppConfigProvider({
            mockStrategy: {
                getValue: async (key) => {
                    if (key === 'pipeline/github-repo') return 'acme/data-pipeline';
                    if (key === 'pipeline/github-user') return 'deploy-bot';
                    throw new Error(`Unknown key: ${key}`);
                }
            }
        }));
        
        expect(await config.getValue('pipeline/github-repo')).toBe('acme/data-pipeline');
        expect(await config.getValue('pipeline/github-user')).toBe('deploy-bot');
    });
    
    it('should fail to attach if secrets are missing', async () => {
        const node = await createNode()
            .onPlatform('linux')
            .withSecret('AZURE_TENANT_ID')  // Missing other secrets!
            .authorizeDryRun();
        
        // This should not compile! TypeScript prevents it.
        // @ts-expect-error: Missing required secrets
        const config = node.use(AzureAppConfigProvider());
    });
});
```

---

## 20. Phase 4: Using the New Provider in Production

Now the developer integrates the new provider into the pipeline.

```typescript
// Back in pipeline-deploy.ts

import { AzureAppConfigProvider } from './providers/azure-app-config';

async function deployPipeline() {
    // ... (previous navigation code) ...
    
    // Add Azure secrets
    const withAllSecrets = withLoadedSecrets
        .withSecret('AZURE_TENANT_ID')
        .withSecret('AZURE_CLIENT_ID')
        .withSecret('AZURE_CLIENT_SECRET')
        .withSecret('AZURE_APP_CONFIG_ENDPOINT');
    
    // Use the new provider!
    const azureConfig = withAllSecrets.use(AzureAppConfigProvider());
    
    // Get pipeline configuration
    const githubRepo = await azureConfig.getValue('pipeline/github-repo');
    const githubUser = await azureConfig.getValue('pipeline/github-user');
    const branch = await azureConfig.getValue('pipeline/branch') || 'main';
    
    // Record configuration in state for audit trail
    const withConfig = withAllSecrets
        .setState('config:github-repo', githubRepo, 'AzureAppConfigProvider.getValue')
        .setState('config:github-user', githubUser, 'AzureAppConfigProvider.getValue')
        .setState('config:branch', branch, 'AzureAppConfigProvider.getValue');
    
    console.log(`Will clone ${githubUser}/${githubRepo}@${branch}`);
```

---

## 21. Phase 5: Clone and Execute with Inline Script

### Cloning the Repository

```typescript
    // Get GitHub credentials from satchel
    const token = satchel.get('GITHUB_TOKEN');
    const username = satchel.get('GITHUB_USERNAME');
    
    // Clone the repository
    const cloneUrl = `https://${username}:${token}@github.com/${githubUser}/${githubRepo}.git`;
    
    // Execute clone (using the authorized target node)
    await target.exec!(`git clone --branch ${branch} ${cloneUrl} /opt/pipeline`);
    
    // Record clone action
    const afterClone = withConfig.setState(
        'git:clone-path',
        '/opt/pipeline',
        'exec:git-clone'
    );
```

### Inline Script Execution with Audit Trail

```typescript
    // The setup script is defined INLINE in the client code
    // This means it's audited in git history!
    const setupScript = `
#!/bin/bash
set -euo pipefail

cd /opt/pipeline
echo "Installing dependencies..."
pip install -r requirements.txt

echo "Running database migrations..."
python manage.py migrate

echo "Starting the service..."
systemctl enable pipeline-worker
systemctl start pipeline-worker

echo "Setup complete!"
`.trim();

    // Execute the script
    // The source is traced to THIS file and line!
    const scriptResult = await target.exec!(`cat << 'SCRIPT_EOF' | bash
${setupScript}
SCRIPT_EOF`);

    // Record script execution with SOURCE TRACING
    const afterScript = afterClone.setState(
        'script:setup-result',
        scriptResult,
        'inline-script:pipeline-deploy.ts:L245-L260'  // ← Source traced!
    );
    
    console.log('Setup script output:', scriptResult);
```

---

## 22. Phase 6: Verification with State Checking

### Verify Service is Running

```typescript
    // Check if the service is running
    const serviceStatus = await target.exec!('systemctl is-active pipeline-worker');
    
    const afterVerification = afterScript.setState(
        'verify:service-status',
        serviceStatus.trim(),
        'exec:systemctl-is-active'
    );
    
    if (serviceStatus.trim() !== 'active') {
        throw new Error(`Service verification failed: status is ${serviceStatus}`);
    }
    
    // Check if the health endpoint responds
    const healthCheck = await target.exec!('curl -sf http://localhost:8080/health || echo "FAILED"');
    
    const afterHealthCheck = afterVerification.setState(
        'verify:health-check',
        healthCheck,
        'exec:curl-health'
    );
    
    if (healthCheck.includes('FAILED')) {
        throw new Error('Health check failed!');
    }
    
    console.log('Deployment successful! Health check passed.');
```

### Export Audit Trail

```typescript
    // Export complete audit trail
    const auditTrail = afterHealthCheck.exportAuditTrail();
    
    console.log('=== AUDIT TRAIL ===');
    console.log(JSON.stringify(auditTrail, null, 2));
}

// Run the deployment
deployPipeline().catch(console.error);
```

### The Audit Trail Output

```json
{
    "events": [
        {
            "type": "VALUE_SET",
            "key": "tailscale:jump-box-ip",
            "value": "100.64.1.5",
            "source": "TailscaleProvider.getDeviceIp",
            "timestamp": "2024-12-23T20:30:00Z"
        },
        {
            "type": "VALUE_SET",
            "key": "target:ip",
            "value": "10.0.1.50",
            "source": "hardcoded:pipeline-deploy.ts:42",
            "timestamp": "2024-12-23T20:30:01Z"
        },
        {
            "type": "VALUE_SET",
            "key": "secrets:loaded",
            "value": ["GITHUB_TOKEN", "GITHUB_USERNAME"],
            "source": "SatchelProvider.unlock",
            "timestamp": "2024-12-23T20:30:02Z"
        },
        {
            "type": "VALUE_SET",
            "key": "config:github-repo",
            "value": "acme/data-pipeline",
            "source": "AzureAppConfigProvider.getValue",
            "timestamp": "2024-12-23T20:30:03Z"
        },
        {
            "type": "VALUE_SET",
            "key": "git:clone-path",
            "value": "/opt/pipeline",
            "source": "exec:git-clone",
            "timestamp": "2024-12-23T20:30:10Z"
        },
        {
            "type": "VALUE_SET",
            "key": "script:setup-result",
            "value": "Setup complete!",
            "source": "inline-script:pipeline-deploy.ts:L245-L260",
            "timestamp": "2024-12-23T20:31:45Z"
        },
        {
            "type": "VALUE_SET",
            "key": "verify:service-status",
            "value": "active",
            "source": "exec:systemctl-is-active",
            "timestamp": "2024-12-23T20:31:46Z"
        },
        {
            "type": "VALUE_SET",
            "key": "verify:health-check",
            "value": "{\"status\":\"healthy\"}",
            "source": "exec:curl-health",
            "timestamp": "2024-12-23T20:31:47Z"
        }
    ],
    "dependencyGraph": {
        "config:github-repo": ["secrets:loaded"],
        "git:clone-path": ["config:github-repo", "target:ip"],
        "script:setup-result": ["git:clone-path"],
        "verify:service-status": ["script:setup-result"],
        "verify:health-check": ["verify:service-status"]
    }
}
```

---

## 23. Phase 7: Mocking the Entire Flow for Tests

For the test suite, the developer wants to mock the entire deployment flow without hitting any real infrastructure.

### Complete Test with All Mocks

```typescript
// __tests__/e2e/pipeline-deploy.test.ts

import { createNode } from '@mset/client-impl';
import { TailscaleProvider } from '@mset/client-impl/providers/tailscale';
import { SatchelProvider } from '@mset/client-impl/providers/satchel';
import { AzureAppConfigProvider } from '../../src/providers/azure-app-config';

describe('Pipeline Deployment E2E', () => {
    it('should complete the full deployment flow in mock mode', async () => {
        // All nodes start in dry-run mode
        const windows = await createNode()
            .onPlatform('windows')
            .authorizeDryRun();
        
        // Tailscale mock returns test IP
        const tailscale = windows.use(TailscaleProvider({
            mockStrategy: {
                getDeviceIp: async () => '192.168.1.1'
            }
        }));
        
        const jumpBoxIp = await tailscale.getDeviceIp('jump-box-prod');
        expect(jumpBoxIp).toBe('192.168.1.1');
        
        // Navigation still works in dry-run
        const jumpBox = await windows
            .setState('tailscale:jump-box-ip', jumpBoxIp, 'test')
            .ssh<'linux'>(jumpBoxIp)
            .authorizeDryRun();
        
        const target = await jumpBox
            .ssh<'linux'>('10.0.1.50')
            .withSecret('GITHUB_TOKEN')
            .withSecret('GITHUB_USERNAME')
            .withSecret('AZURE_TENANT_ID')
            .withSecret('AZURE_CLIENT_ID')
            .withSecret('AZURE_CLIENT_SECRET')
            .withSecret('AZURE_APP_CONFIG_ENDPOINT')
            .authorizeDryRun();
        
        // Azure config mock
        const azureConfig = target.use(AzureAppConfigProvider({
            mockStrategy: {
                getValue: async (key) => {
                    const config: Record<string, string> = {
                        'pipeline/github-repo': 'test-org/test-repo',
                        'pipeline/github-user': 'test-user',
                        'pipeline/branch': 'develop'
                    };
                    return config[key] ?? '';
                }
            }
        }));
        
        expect(await azureConfig.getValue('pipeline/github-repo')).toBe('test-org/test-repo');
        
        // Exec in dry-run mode logs but doesn't execute
        // (exec is available because we have dry-run capability)
        const cloneResult = await target.exec!('git clone ...');
        expect(cloneResult).toContain('[DRY-RUN]');
        
        // Verification in dry-run
        const serviceStatus = await target.exec!('systemctl is-active pipeline-worker');
        expect(serviceStatus).toContain('[DRY-RUN]');
        
        // Audit trail is still captured!
        const trail = target.exportAuditTrail();
        expect(trail.events).toHaveLength(expect.any(Number));
    });
    
    it('should fail compilation if required secrets are missing', async () => {
        const node = await createNode()
            .onPlatform('linux')
            // Missing AZURE_CLIENT_SECRET!
            .withSecret('AZURE_TENANT_ID')
            .withSecret('AZURE_CLIENT_ID')
            .withSecret('AZURE_APP_CONFIG_ENDPOINT')
            .authorizeDryRun();
        
        // @ts-expect-error: Should not compile - missing AZURE_CLIENT_SECRET
        const config = node.use(AzureAppConfigProvider());
    });
});
```

---

## 24. Summary: The Development Story

| Phase | Activity | Type Safety Guarantee |
|-------|----------|----------------------|
| 1 | Navigate Windows → Jump Box → Target | Platform grants track each hop |
| 2 | Build new Azure App Config provider | Interface + impl-real + impl-mock |
| 3 | Dry-run test the new provider | `authorizeDryRun()` returns MockImpl |
| 4 | Use provider to get configuration | Secrets grants enforce access |
| 5 | Clone repo with vault credentials | Secret grants required for `getSecret` |
| 6 | Execute inline script | Source traced in audit trail |
| 7 | Verify service health | State grants track verification |
| 8 | Mock entire flow in tests | Strategy pattern for all providers |

### Key Benefits Demonstrated

1. **Zero compilation if requirements aren't met** - Missing secrets = type error
2. **Full audit trail** - Every state change recorded with source
3. **Inline scripts are traceable** - Source line numbers in audit
4. **Trivial mocking** - Same API, different implementation via strategy
5. **Progressive authorization** - Start dry-run, escalate to execute
6. **Platform-aware** - Windows → Linux transitions tracked
7. **New providers are easy** - Follow the pattern, get type safety for free

---

*Document Version: 3.0*  
*Last Updated: 2024-12-23*  
*Author: Project-MSET 01 Research*


