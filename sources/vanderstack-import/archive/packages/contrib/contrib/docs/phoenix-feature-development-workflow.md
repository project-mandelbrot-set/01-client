# Phoenix Client: Feature Development Workflow

> **Purpose:** Guide for implementing features in Phoenix Client (`@mset/client-phoenix`) while maintaining the layered architecture and type-level safety patterns.

---

## Architecture Layers

```
┌─────────────────────────────────────────────────────────────────┐
│  CLIENT LAYER (@mset/client-phoenix)                            │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ SessionKernel<G>          Holds context, provides use()     ││
│  │ ContextFeatureProvider    Attaches API to kernel            ││
│  │ IChainContext<G>          Client's view of context          ││
│  └─────────────────────────────────────────────────────────────┘│
│                         │ getCoreContext() / wrapContext()      │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ CORE LAYER (@mset/context, @mset/provider-core)             ││
│  │ Session<G>               Full context with extensions      ││
│  │ CoreClaimAPI              Grant claiming implementation     ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

---

## Key Concept 1: Compile-Time Type Safety

> [!IMPORTANT]
> **The type system is the PRIMARY enforcement mechanism.** Runtime checks are technical debt.
> A system is "sound" when well-typed programs never have type errors at runtime.

### Type-Safe Grant Checking Helpers

From [`@mset/grants/helpers.ts`](file:///mset/project-mset-01-client/packages/core/grants/src/helpers.ts):

```typescript
// PRIMITIVE - Works for any grant type
export type Has<G extends Grant, R extends Grant> = R extends G ? true : false;

// CONVENIENCE PASSTHROUGHS - All compose from Has<G, R>
export type HasCapability<G extends Grant, C extends string> = Has<G, CapGrant<C>>;
export type HasSecret<G extends Grant, K extends string> = Has<G, SecGrant<K>>;
export type HasState<G extends Grant, K extends string> = Has<G, StateGrant<K>>;
export type HasTopology<G extends Grant, T extends string> = Has<G, TopoGrant<T>>;
export type HasPlatform<G extends Grant, P extends string> = Has<G, PlatGrant<P>>;
export type HasResource<G extends Grant, R extends string> = Has<G, ResourceGrant<R>>;
export type HasEnv<G extends Grant, E extends string> = Has<G, EnvGrant<E>>;
export type HasNetwork<G extends Grant, N extends string> = Has<G, NetGrant<N>>;

// SPECIALIZED - Built on HasCapability
export type HasMode<G extends Grant, M extends string> = HasCapability<G, `mode:${M}`>;

// METHOD GATING - Returns 'never' when requirement not met
export type Gated<G extends Grant, R extends Grant, Method> = Has<G, R> extends true ? Method : never;
```

**Usage:**
```typescript
import type { Has, HasCapability, HasMode, Gated } from '@mset/grants';

// Direct use of primitive - works for ANY grant
type G = CapGrant<'execute'> | SecGrant<'SSH_KEY'> | TopoGrant<'prod'>;
type Check1 = Has<G, CapGrant<'execute'>>;   // true
type Check2 = Has<G, SecGrant<'SSH_KEY'>>;   // true
type Check3 = Has<G, TopoGrant<'prod'>>;     // true
type Check4 = Has<G, EnvGrant<'staging'>>;   // false

// Convenience helpers (same result, cleaner syntax)
type Check5 = HasCapability<G, 'execute'>;   // true
type Check6 = HasMode<G, 'trace'>;           // false (no CapGrant<'mode:trace'>)
```

### The Correct Pattern: Gated<> Methods

TopologyProvider demonstrates the **truly compile-time safe pattern**:

```typescript
// CLIENT LAYER - TopologyProvider
export type SshResult<G extends Grant, H extends string, Schema> = 
    Gated<
        G,
        SecretRequirement<Schema, H>,  // Computed from schema
        Promise<TopologyKernel<G | TopoGrant<H>, Schema>>
    >;

// When requirement not met: return type is `never`
// TypeScript PREVENTS calling it - COMPILE ERROR, not runtime error
```

---

## Technical Debt: Runtime Checking Patterns

> [!WARNING]
> The following patterns are **technical debt**. They compile but can fail at runtime.

### ❌ Where Casts Exist (Technical Debt)

| Location | Pattern | Problem |
|----------|---------|---------|
| `@mset/grants/info/introspection.ts` | `grant as Record<symbol, string>` | Internal, acceptable for now |
| `guard/index.ts` | `kernel as unknown as SessionKernel<G & CapGrant<C>>` | Runtime check + cast is NOT sound |
| `claim/index.ts` | `(newKernel as any).getContext` | Prototype manipulation |

### ❌ Why Runtime-Check-Then-Cast is NOT Sound

```typescript
// ❌ NOT SOUND - Can fail at RUNTIME with a TYPE error
requireCapability<C extends string>(capability: C): SessionKernel<G & CapGrant<C>> {
    if (!ctx.hasCapability(capability)) {
        throw new Error(`...`);  // Runtime type failure!
    }
    return kernel as unknown as SessionKernel<G & CapGrant<C>>;
}
```

**Problems:**
1. Developer can call `requireCapability('mode:real')` when `G` has no `CapGrant<'mode:real'>`
2. Code compiles successfully
3. At runtime: throws - a TYPE ERROR at runtime

### ✅ The Correct Approach: Gated<> Prevents the Call

```typescript
// ✅ SOUND - TypeScript PREVENTS calling when requirement not met
interface MyAPI<G extends Grant> {
    dangerousOp: Gated<G, CapGrant<'mode:real'>, () => Promise<void>>;
}

// When G doesn't include CapGrant<'mode:real'>:
// - dangerousOp has type `never`
// - Cannot be called
// - COMPILE ERROR, not runtime error
```

---

## Key Concept 2: Mode Handling (Trace → Plan → Execute)

| Mode | Grant | Role |
|------|-------|------|
| `trace` | `CapGrant<'mode:trace'>` | **Build the plan** - capture without executing |
| `mock` | `CapGrant<'mode:mock'>` | **Test the plan** - simulate responses |
| `real` | `CapGrant<'mode:real'>` | **Execute the plan** - actual operations |

### Type-Safe Mode Checking

```typescript
import type { HasMode } from '@mset/grants';

type G = CapGrant<'mode:trace'> | CapGrant<'execute'>;
type IsTrace = HasMode<G, 'trace'>;  // true
type IsReal = HasMode<G, 'real'>;    // false
```

### LazyProvider: Trace Mode in Action

From [`LazyProvider`](file:///mset/project-mset-01-client/packages/client/client-phoenix/src/providers/lazy/index.ts):

```typescript
// Build operations in trace mode - nothing executes
const plan = kernel.plan(
    kernel.lazyClaim(capGrant('deploy')),
    kernel.lazyExec('npm install'),
    kernel.lazyExec('npm run build'),
);

// Inspect before committing
console.log(plan.describe());

// Validate: check for .unsafe usage
const validation = plan.validateNotUnsafe();

// Export for approval workflows
const ast = plan.toAST();  // JSON-serializable

// Execute when ready
const results = await plan.execute();
```

---

## Key Concept 3: Grant Accumulation

```typescript
// kernel.claim() returns new kernel with grants added
const withSecret = await kernel.claim([secGrant('SSH_KEY')]);
// Type: SessionKernel<G | SecGrant<'SSH_KEY'>>
```

---

## Implementation Template

```typescript
// CLIENT LAYER
import type { Grant, CapGrant, Gated, HasCapability } from '@mset/grants';
import type { SessionKernel, ContextFeatureProvider } from '../../core/upgrade-providers.js';

export interface MyAPI<G extends Grant> {
    alwaysVisible(): Promise<string>;
    
    // Compile-time gated - returns `never` if requirement not met
    gatedMethod: Gated<G, CapGrant<'required'>, () => Promise<void>>;
}

export const MyProvider: ContextFeatureProvider<Grant, MyAPI<Grant>> = {
    name: 'MyProvider',

    getAPIShape(): MyAPI<Grant> {
        return {
            alwaysVisible: async () => '',
            gatedMethod: async () => { throw new Error('Not attached'); },
        };
    },

    attach(kernel: SessionKernel<Grant>): MyAPI<Grant> {
        return {
            async alwaysVisible() {
                return 'ok';
            },
            async gatedMethod() {
                // Method only callable when Gated<> allows it
                // No runtime check needed - TypeScript enforces it
            },
        };
    },
};
```

---

## Reference Implementations

| Pattern | Provider | File |
|---------|----------|------|
| **Compile-time gating** | `TopologyProvider` | [`topology-provider.ts`](file:///mset/project-mset-01-client/packages/client/client-phoenix/src/providers/topology-provider.ts) |
| **Trace → Plan → Execute** | `LazyProvider` | [`lazy/index.ts`](file:///mset/project-mset-01-client/packages/client/client-phoenix/src/providers/lazy/index.ts) |
| **Grant accumulation** | `ClaimProvider` | [`claim/index.ts`](file:///mset/project-mset-01-client/packages/client/client-phoenix/src/providers/claim/index.ts) |

---

## Checklist

- [ ] Uses `Gated<G, Requirement, Method>` for method-level gating
- [ ] Uses `HasCapability<G, C>` or `HasMode<G, M>` for type-level checks
- [ ] No runtime-check-then-cast patterns (technical debt)
- [ ] Uses `kernel.claim()` for grant accumulation

---

## Anti-Patterns

| ❌ Technical Debt | ✅ Correct |
|-------------------|-----------|
| `if (!hasCapability(str)) throw` then cast | Use `Gated<G, R, M>` - method is `never` |
| `kernel as unknown as NewType` | Use proper type flow through `claim()`, `fork()` |
| `hasCapability(string)` runtime check | Use `HasCapability<G, C>` compile-time check |
| Runtime type validation | Compile-time type enforcement |
