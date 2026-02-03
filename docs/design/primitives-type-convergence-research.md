# Primitives Type Convergence Research

> **Purpose**: Exhaustive documentation of the design challenges, analysis, and rationale for the socket pattern approach to the amorphous blob primitives.

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [Philosophical Foundation](#philosophical-foundation)
3. [Problem Statement](#problem-statement)
4. [Original Implementation Analysis](#original-implementation-analysis)
5. [Type-Level Challenges](#type-level-challenges)
6. [Alternative Approaches Considered](#alternative-approaches-considered)
7. [The Socket Pattern Solution](#the-socket-pattern-solution)
8. [Proof of Concept Verification](#proof-of-concept-verification)
9. [Design Decisions & Rationale](#design-decisions--rationale)
10. [Migration Implications](#migration-implications)

---

## Executive Summary

The MSET 01 Client's primitives (`Attachable`, `Evolvable`, `Kernel`) aim to implement the "amorphous blob" concept from the project philosophy: a type-safe, infinitely extensible foundation that can take any shape while maintaining TypeScript guarantees.

**Core Problem**: The original implementation creates **path-dependent types**—starting with `Attachable` then adding `Evolvable` produces a different type than starting with `Evolvable` then adding `Attachable`, even though they should be semantically identical.

**Solution**: The **socket pattern**, where a single generic parameter `T` acts as an extensible accumulator, with `evolve()` as the foundational capability and `attach()` gained through evolution.

---

## Philosophical Foundation

From [philosophy-mset-origins.md](file:///mset/project-mset-01-client/docs/transcripts/philosophy-mset-origins.md):

### The Amorphous Blob

> "I think of MSET as this amorphous blob, and I think of the MSET 01 Client as the transformation of this amorphous blob into something that functions on the infrastructure domain."

The blob is:
- **Formless** initially (empty `{}`)
- **Adaptable** to any domain
- **Evolvable** into specific shapes
- **Type-safe** via TypeScript generics

### The Control Panel Metaphor

> "The control panel that the developer initially interacts through... is the Phoenix Client `mset()` function in TypeScript."

The `mset()` function is the entry point. Everything flows from there:
- `mset()` creates the blob
- Evolutions shape the blob
- Attachments add "buttons" to the control panel
- The resulting structure is the exoskeleton the operator wears

### Key Semantic Distinction

| Capability | Contract | Preservation |
|------------|----------|--------------|
| `attach()` | **Additive** — always `T & API` | Guaranteed |
| `evolve()` | **Transformative** — just `Out` | None (projection decides) |

This is fundamental:
- **Attach** accumulates safely—you never lose capabilities
- **Evolve** transforms freely—the projection has full control, including the option to preserve, extend, or completely replace

---

## Problem Statement

### Requirement

Any input (`{}`, `Evolvable<T>`, `Attachable<T>`, or both) should be upgradable to a unified "kernel" type. The resulting type must be:

1. **Path-independent** — same result regardless of which capability was added first
2. **Structurally identical** — types assignable to each other
3. **Inference-preserving** — TypeScript correctly infers the accumulated API
4. **Open for extension** — must not preclude future enhancements (e.g., namespaced attach)

### Visual Requirement

```
     {}  ─────────────────────► Kernel<{}>
      │                              ▲
      ▼                              │
Attachable<{}>  ───attach(evolve)───►│  ← All paths must converge
      │                              │    to the SAME type
      ▼                              │
Evolvable<{}>   ───evolve(attach)───►│
```

---

## Original Implementation Analysis

### File Structure

```
primitives/
├── attachable.ts        # Attachable<T> type and createAttachable
├── evolvable.ts         # Evolvable<T> type and createEvolvable
├── sealed-kernel.ts     # Kernel<T> = Evolvable<Attachable<T>>
├── projections/
│   └── attachability.ts # AttachabilityProjection
└── services/
    └── evolvability.ts  # EvolvabilityService
```

### Original Type Definitions

```typescript
// attachable.ts
type Attachable<T extends object> = T & {
    attach<API extends object>(
        service: Service<Attachable<T>, API>
    ): Attachable<T & API>;
    readonly [AttachBrand]: true;
};

// evolvable.ts
type Evolvable<T extends object> = T & {
    evolve<Out extends object>(
        projection: Projection<Evolvable<T>, Out>
    ): Out;
    readonly [EvolveBrand]: true;
};

// sealed-kernel.ts
type Kernel<T extends object> = Evolvable<Attachable<T>>;
```

### The Path-Dependent Type Problem

When composing these types, the nesting order creates different method signatures:

#### Path A: Attachable-first → Evolvable

```typescript
const a = createAttachable({});        // Attachable<{}>
const k = a.attach(EvolvabilityService);
// Result type: Evolvable<Attachable<{}>>
```

Expanded signature of `attach`:
```typescript
attach<API>(service: Service<Attachable<{}>, API>): Attachable<{} & API>
```

#### Path B: Evolvable-first → Attachable

```typescript
const e = createEvolvable({});              // Evolvable<{}>
const k = e.evolve(AttachabilityProjection);
// Result type: Attachable<Evolvable<{}>>
```

Expanded signature of `attach`:
```typescript
attach<API>(service: Service<Attachable<Evolvable<{}>>, API>): Attachable<Evolvable<{}> & API>
```

### The Divergence

| Aspect | Path A | Path B |
|--------|--------|--------|
| Result type | `Evolvable<Attachable<{}>>` | `Attachable<Evolvable<{}>>` |
| `attach` accepts | `Service<Attachable<{}>, ...>` | `Service<Attachable<Evolvable<{}>>, ...>` |
| `evolve` accepts | `Projection<Evolvable<Attachable<{}>>, ...>` | `Projection<Evolvable<{}>, ...>` |

**These signatures are incompatible.** A service written for Path A won't type-check against Path B.

---

## Type-Level Challenges

### Challenge 1: Nesting Order Matters

TypeScript treats `Evolvable<Attachable<T>>` and `Attachable<Evolvable<T>>` as distinct types because the method signatures carry the nesting information in their parameter types.

### Challenge 2: Method Signatures Reference Their Container

The `attach` method in `Attachable<T>` has signature:
```typescript
attach<API>(service: Service<Attachable<T>, API>): Attachable<T & API>
```

The `T` parameter includes whatever wrapper is around it. So in `Attachable<Evolvable<{}>>`, T = `Evolvable<{}>`—the nesting is baked into the method signature.

### Challenge 3: Self-Referential Type Requirement

For chaining to work, the return type of `attach` must preserve the capability to continue attaching. This requires self-referential typing:

```typescript
attach<API>(...): [type with attach method that returns type with attach method...]
```

### Challenge 4: Open-Closed Principle

Future enhancements may replace the `attach` method itself (e.g., with namespaced attach). The type system must not close off this possibility.

### Challenge 5: Socket Extension Without Narrowing

External libraries may define types we don't know about. The generic parameter must accept and preserve them without narrowing.

```typescript
interface ThirdPartyThing { doSomething(): Promise<void>; }

const blob = mset()
  .evolve(AttachCapability)
  .attach(ThirdPartyService);

// blob.thirdParty.doSomething() must be fully typed
```

---

## Alternative Approaches Considered

### Approach 1: Type-Level Unwrapping

**Idea**: Extract the "base type" from any nesting and re-wrap canonically.

```typescript
type UnwrapCapabilities<T> =
    T extends Evolvable<infer U> ? UnwrapCapabilities<U> :
    T extends Attachable<infer U> ? UnwrapCapabilities<U> :
    Omit<T, 'attach' | 'evolve' | typeof AttachBrand | typeof EvolveBrand>;

function asKernel<T>(input: T): Kernel<UnwrapCapabilities<T>>;
```

**Problem**: The method signatures inside the unwrapped types still carry their original nesting. Unwrapping at the outer level doesn't fix the inner method constraints.

### Approach 2: Intersection with Fixed Kernel Type

**Idea**: Define `Kernel` as a flat intersection and cast to it.

```typescript
type Kernel<T> = T & {
    attach<API>(service: Service<Kernel<T>, API>): Kernel<T & API>;
    evolve<Out>(projection: Projection<Kernel<T>, Out>): Out;
    [AttachBrand]: true;
    [EvolveBrand]: true;
};
```

**Problem**: This is the target shape, but we still need the primitives to compose correctly. And it doesn't solve how `Attachable<T>` alone upgrades to this shape.

### Approach 3: Higher-Kinded Types Simulation

**Idea**: Use defunctionalization to carry method signature variants as type parameters.

```typescript
type Blob<T, AttachVariant extends AttachKind = 'default'> = T & {
    attach: AttachSignature<AttachVariant, T>;
    // ...
};
```

**Problem**: Adds significant complexity. TypeScript's type system doesn't have true HKTs, so the simulation is verbose and may confuse tooling.

### Approach 4: The Socket Pattern (Selected)

**Idea**: Make `evolve()` the foundational capability. `attach()` is gained through evolution, not as a peer primitive.

This is the selected approach—detailed in the next section.

---

## The Socket Pattern Solution

### Core Insight

Instead of two peer primitives that must be composed, make `Blob<T>` with `evolve()` the sole foundation. The attach capability is **gained through evolution**.

```typescript
mset()                          // Blob<{}>
  .evolve(AttachCapability)     // Blob<{}> & WithAttach<{}>
  .attach(svc1)                 // Blob<{svc1API}> & WithAttach<{svc1API}>
  .attach(svc2)                 // Blob<{svc1API, svc2API}> & WithAttach<...>
  .evolve(ControlPanel)         // Whatever ControlPanel returns
```

### Type Definitions

```typescript
// The foundational blob with only evolve
type Blob<T extends object = {}> = T & {
    evolve<Out extends object>(projection: Projection<Blob<T>, Out>): Out;
    readonly [BlobBrand]: true;
};

// Self-referential attach capability
type WithAttach<T extends object> = {
    attach<API extends object>(
        service: Service<Blob<T> & WithAttach<T>, API>
    ): Blob<T & API> & WithAttach<T & API>;  // ← Socket extends here
    readonly [AttachBrand]: true;
};

// Convenient alias
type AttachableBlob<T extends object = {}> = Blob<T> & WithAttach<T>;
```

### Why This Solves the Problems

| Challenge | How Socket Pattern Solves It |
|-----------|------------------------------|
| Nesting order | No nesting—`Blob<T>` is flat, capabilities intersected |
| Method signatures | All methods reference `Blob<T>` or `WithAttach<T>`, not nested compositions |
| Self-referential | `WithAttach<T & API>` in return type enables infinite chaining |
| Open-closed | `evolve()` can return anything, including enhanced attach variants |
| Socket extension | Generic `T` accumulates without narrowing |

### The Socket Metaphor

The generic parameter `T` is like an electrical socket—an open slot that accepts any compatible plug:

1. **Empty socket**: `Blob<{}>`
2. **First plug**: `.attach(svc1)` → `Blob<{svc1API}>`
3. **Second plug**: `.attach(svc2)` → `Blob<{svc1API & svc2API}>`
4. **Continues indefinitely**

The socket is **always open for more plugs**. It never closes or restricts.

---

## Proof of Concept Verification

### Implementation

File: [poc-socket-blob.ts](file:///mset/project-mset-01-client/packages/client/client-phoenix-v2/src/primitives/poc-socket-blob.ts)

### Verification Code

```typescript
function verifyTypeFlow() {
    const blob = mset();                              // Blob<{}>
    const attachable = blob.evolve(AttachCapabilityProjection);  // AttachableBlob<{}>
    const withLogging = attachable.attach(LoggingService);       // AttachableBlob<{log, debug}>
    const withGrants = withLogging.attach(GrantService);         // AttachableBlob<{log, debug, grants, addGrant}>
    
    // All methods correctly typed and accessible
    withGrants.log('works');
    withGrants.addGrant('platform:linux');
    withGrants.grants.has('platform:linux');
}
```

### TypeScript Verification

```
$ npx tsc --noEmit src/primitives/poc-socket-blob.ts
(no errors)
```

**Result**: TypeScript correctly infers all accumulated types through the chain.

---

## Design Decisions & Rationale

### Decision 1: Evolve as the Sole Foundational Primitive

**Rationale**: Evolution is transformative and can produce anything—including attach capability. This makes evolve the "ur-capability" from which everything else emerges.

**Consequence**: The amorphous blob starts with only `evolve()`. All other capabilities are emergent.

### Decision 2: Attach Gained Through Evolution

**Rationale**: This eliminates the path-dependent composition problem entirely. There's no `Attachable<T>` to compose with `Evolvable<T>`—there's only `Blob<T>` which can evolve to gain `WithAttach<T>`.

**Consequence**: Single canonical path to the full-capability kernel.

### Decision 3: Self-Referential WithAttach Type

**Rationale**: For chaining to preserve the attach capability, the return type must include `WithAttach<T & API>`. This is a recursive type pattern.

**Consequence**: Infinite chaining with correct type accumulation.

### Decision 4: Projection Returns Unconstrained Out

**Rationale**: The projection is responsible for deciding what passes through. This enables:
- Transformative projections that completely reshape
- Pass-through projections that preserve and extend
- Bridge projections that add capabilities like attach

**Consequence**: Maximum flexibility while maintaining type safety.

### Decision 5: Brands as Runtime Symbols

**Rationale**: Using `Symbol()` for brands provides:
- Nominal distinction at type level
- Runtime type guards (`BlobBrand in obj`)
- No namespace collisions

**Consequence**: Type-safe narrowing without casts.

---

## Migration Implications

### Current Primitives to Deprecate

| Current | Replacement |
|---------|-------------|
| `Attachable<T>` standalone | Use `Blob<T>.evolve(AttachCapability)` |
| `Evolvable<T>` standalone | Use `Blob<T>` directly |
| `Kernel<T> = Evolvable<Attachable<T>>` | Use `AttachableBlob<T>` |
| `createAttachable()` | Use `mset().evolve(AttachCapability)` |
| `createEvolvable()` | Use `createBlob()` or `mset()` |

### Compatibility Layer (Optional)

To ease migration, we could provide wrapper functions that produce the new types:

```typescript
/** @deprecated Use mset().evolve(AttachCapability) */
function createKernel(): AttachableBlob<{}> {
    return mset().evolve(AttachCapabilityProjection);
}
```

### Files Affected

| File | Action |
|------|--------|
| `attachable.ts` | Deprecate or adapt to produce `WithAttach` |
| `evolvable.ts` | Deprecate in favor of `Blob<T>` |
| `sealed-kernel.ts` | Refactor to use socket pattern |
| `services/evolvability.ts` | May no longer be needed |
| `projections/attachability.ts` | Becomes `AttachCapabilityProjection` |

---

## Conclusion

The socket pattern resolves the fundamental type convergence problem by:

1. **Eliminating parallel primitives** that must be composed
2. **Making evolve the foundation** from which attach emerges
3. **Using self-referential types** to preserve capabilities through chaining
4. **Keeping the generic socket open** for unlimited extension

This approach aligns with the philosophy of the amorphous blob: a formless foundation that takes shape through evolution, while maintaining TypeScript's type safety guarantees.

---

## References

- [Philosophy of MSET Origins](file:///mset/project-mset-01-client/docs/transcripts/philosophy-mset-origins.md)
- [POC Implementation](file:///mset/project-mset-01-client/packages/client/client-phoenix-v2/src/primitives/poc-socket-blob.ts)
- [Current Primitives](file:///mset/project-mset-01-client/packages/client/client-phoenix-v2/src/primitives/index.ts)
