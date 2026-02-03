# MSET Extensibility Patterns: A Comparative Analysis

**Date**: 2025-12-30
**Purpose**: Clarify when each pattern is appropriate and whether we've introduced unnecessary complexity.

---

## The Three Patterns in MSET

| Pattern | Package | Mechanism | Extends At |
|---------|---------|-----------|------------|
| **Provider Chain** | `@mset/secrets` | Interface + Chain of Responsibility | Runtime |
| **Branded Generics** | `@mset/grants` | Phantom types with `<T extends string>` | Compile-time |
| **Type Socket** | `@mset/types` + executor | Module augmentation + Handler registry | Both |

---

## Pattern 1: Provider Chain (Secrets)

```typescript
interface ISecretProvider {
    resolve(key: string): Promise<SecretResolution | null>;
}

class SecretProviderChain {
    addProvider(provider: ISecretProvider): void;
    resolve(key: string): Promise<SecretResolution | null>;
}
```

### What It Solves
- **Runtime extensibility**: Add new secret backends without rebuilding
- **Ordering**: Providers checked in priority order (env → vault → fallback)
- **No type constraints on keys**: Any string is a valid secret key

### The Trade-off
- ❌ **No compile-time key validation**: `secrets.resolve('TYPO_KEY')` won't catch errors
- ✅ **Maximum flexibility**: Works with any secret source
- ✅ **Simple mental model**: "First provider that has it wins"

### When to Use
**Runtime-polymorphic data with no fixed schema.** Secrets are user-defined strings that vary per environment. TypeScript can't know at compile time which keys exist.

---

## Pattern 2: Branded Generics (Grants)

```typescript
type CapGrant<C extends string> = { readonly [__cap]: C };

function capGrant<C extends string>(capability: C): CapGrant<C>;

// Usage: Types accumulate and propagate
const ctx: IContext<CapGrant<'trace'>>;
const execCtx: IContext<CapGrant<'trace'> | CapGrant<'execute'>>;
```

### What It Solves
- **Compile-time permission tracking**: The type carries what grants have been asserted
- **Type-state accumulation**: Each `assertGrant()` adds to the union
- **Structural uniqueness**: `CapGrant<'execute'>` ≠ `SecGrant<'execute'>` (different brands)

### The Trade-off
- ✅ **Maximum type safety**: Compiler catches missing grants
- ✅ **Open for extension**: `CapGrant<'anything'>` works without modification
- ❌ **No IDE autocomplete for values**: You won't get suggestions for `'execute'`
- ❌ **Complex type inference**: Generic chains can get unwieldy

### When to Use
**Compile-time capability tracking where the values are semantically user-defined.** Grant values like `'execute'` or `'my-custom-permission'` should be allowed without modifying core.

---

## Pattern 3: Type Socket + Handler Registry (Executor, Topology, Audit)

```typescript
// Socket (in @mset/types)
export interface ConnectionMethods {
    ssh: { host: string; user?: string };
    lxc: { container: string };
}

// Derived type
export type ConnectionMethod = keyof ConnectionMethods;

// Plugin augmentation
declare module '@mset/types' {
    interface ConnectionMethods {
        'k8s-exec': { namespace: string; pod: string };
    }
}

// Handler Registry (runtime)
handlerRegistry.register(new SshExecutionHandler());
```

### What It Solves
- **Compile-time enumeration with IDE support**: `ConnectionMethod` autocompletes
- **Associated data per key**: `ConnectionMethods['ssh']` gives you param types
- **Both compile-time and runtime extension**: Augmentation + registration

### The Trade-off
- ✅ **IDE autocomplete for all registered types**
- ✅ **Compile-time validation of method names**
- ❌ **Requires explicit augmentation**: Plugins must `declare module`
- ❌ **Two-step extension**: Augment types AND register handlers

### When to Use
**Fixed taxonomy with associated data structures.** Node types, connection methods, and audit events are a finite set with specific semantics and parameters.

---

## Why Three Patterns? Each Solves a Different Problem.

| Need | Pattern | Why |
|------|---------|-----|
| "I need to resolve `'ANYTHING'` at runtime" | Provider Chain | Keys are user-defined, unknown at compile time |
| "I need to track permissions that accumulate" | Branded Generics | Type-state must flow through function signatures |
| "I need to enumerate valid options with params" | Type Socket | Finite set with associated data needing IDE support |

### The Secret System vs Grant System Difference

```
Secrets: resolve("ANY_STRING") → value or null
         No type constraint on keys. Runtime lookup.

Grants:  capGrant('x') → CapGrant<'x'>
         Types flow through the system. Compile-time tracking.
```

The secrets system **abstracts away** what secrets exist—you ask for them by name and get a value or null. The compiler doesn't care.

The grants system **encodes** what permissions exist in the type—the compiler uses this to gate method access.

---

## Are We Introducing Unnecessary Complexity?

**No, each pattern addresses a distinct need:**

| Domain | Was Closed? | Now Open? | Pattern Used |
|--------|-------------|-----------|--------------|
| Node Types | `'ssh' \| 'lxc'` (closed) | `keyof NodeTypes` (open) | Type Socket ✅ |
| Connection Methods | Hardcoded in executor | Handler registry | Type Socket ✅ |
| Grant Values | `CapGrant<string>` | Already open | Branded Generics (no change) |
| Secret Keys | Any string | Already open | Provider Chain (no change) |

**The refactoring unified WHERE things were closed (topology, executor, audit) without touching what was already open (grants, secrets).**

---

## Could This Have Been One Pattern?

Theoretically, yes. But at a cost:

| Unified Pattern | Would Lose |
|-----------------|------------|
| All Provider Chain | Type safety for enumerable types |
| All Type Socket | Type-state accumulation (grants) |
| All Branded Generics | IDE autocomplete for registered types |

The "right" pattern depends on the domain semantics:
- **Secrets**: Dynamic, user-defined, environment-varying → Provider Chain
- **Grants**: Accumulating, type-state tracking → Branded Generics  
- **Topology/Executor**: Finite taxonomy with associated data → Type Socket

---

## Summary

We haven't introduced divergent patterns—we've **aligned the right pattern to each domain**:

| Before Refactor | After Refactor |
|-----------------|----------------|
| Topology: Closed union (bad) | Topology: Type Socket (good) |
| Executor: God object (bad) | Executor: Handler registry (good) |
| Grants: Branded generics (already good) | Unchanged |
| Secrets: Provider chain (already good) | Unchanged |

The result is a **consistent philosophy**:
- Closed taxonomies → Type Socket
- Type-state tracking → Branded Generics
- Runtime-polymorphic resolution → Provider Chain
