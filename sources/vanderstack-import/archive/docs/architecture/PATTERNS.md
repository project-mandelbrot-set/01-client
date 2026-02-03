# Type Patterns Reference

> **Purpose**: Explain the phantom types, conditional types, and type-level patterns used in the MSET codebase.

---

## Core Patterns

### `Has<G, R>` — Type-Level Grant Check

Checks if grant set `G` contains requirement `R` at compile time.

```typescript
import type { Has, CapGrant, SecGrant } from '@mset/grants';

type G = CapGrant<'execute'> | SecGrant<'SSH_KEY'>;

type Check1 = Has<G, CapGrant<'execute'>>;  // ✅ true
type Check2 = Has<G, CapGrant<'mock'>>;     // ❌ false
```

**How it works**: Uses TypeScript's distributive conditional types:
```typescript
export type Has<G extends Grant, R extends Grant> = R extends G ? true : false;
```

---

### `Gated<G, R, Method>` — Conditional Method Visibility

Makes a method available only when grants are satisfied. Becomes `never` otherwise.

```typescript
import type { Gated, CapGrant } from '@mset/grants';

interface ExecAPI<G extends Grant> {
    // Always available
    status(): Promise<Status>;
    
    // Only available with 'execute' capability
    run: Gated<G, CapGrant<'execute'>, (cmd: string) => Promise<Result>>;
}
```

**Without grants**: `api.run` is `never` — calling it is a compile error.  
**With grants**: `api.run` is `(cmd: string) => Promise<Result>`.

---

### `SplitAPI<API, OriginalAPI, G>` — Safe/Unsafe Namespace

Splits an API into satisfied methods at top level and unsatisfied under `.unsafe`.

```typescript
type Result = SplitAPI<MyAPI<G>, MyAPI<never>, G>;
// {
//   ping(): void;           // ✅ Satisfied - at top level
//   unsafe: {
//     connect(): void;      // ⚠️ Unsatisfied - under .unsafe
//   }
// }
```

**Pattern**: Methods you can call safely are at the top; methods that bypass validation are under `.unsafe`.

---

## Extraction Patterns

### `ExtractGrants<G, Category>`

Filter grants by category:
```typescript
type G = CapGrant<'execute'> | SecGrant<'SSH_KEY'> | CapGrant<'trace'>;
type Caps = ExtractGrants<G, CapGrant<string>>;  
// CapGrant<'execute'> | CapGrant<'trace'>
```

### `ExtractSecretKeys<G>`

Extract secret key strings:
```typescript
type G = SecGrant<'SSH_KEY'> | SecGrant<'API_TOKEN'> | CapGrant<'execute'>;
type Secrets = ExtractSecretKeys<G>;  // 'SSH_KEY' | 'API_TOKEN'
```

### `ExtractCapabilities<G>`

Extract capability strings:
```typescript
type G = CapGrant<'execute'> | CapGrant<'trace'>;
type Caps = ExtractCapabilities<G>;  // 'execute' | 'trace'
```

---

## Phantom Type Patterns

### What is a Phantom Type?

A phantom type carries information at the type level without existing at runtime.

```typescript
// The value is just 'never' at runtime, but G carries type information
interface ContextKernel<G extends Grant = never> {
    readonly __grants: G;  // Phantom — never assigned, only for type extraction
}
```

### Common Phantom Markers

| Pattern | Purpose |
|---------|---------|
| `readonly __grants: G` | Track grants on Context/Kernel |
| `readonly __unsafe: true` | Mark a grant as bypassed via `.unsafe` |
| `readonly __requires?: R` | Attach requirement info to wrapped methods |

---

## Method Wrapping Patterns

### `GatedMethod<R, Method>`

A method that declares its grant requirement (used in SplitAPI):

```typescript
interface GatedMethod<R extends Grant, Method> {
    readonly __requires?: R;  // Phantom: what's needed
    readonly __method?: Method;  // Phantom: the actual signature
}
```

### `UnsafeWrapper<Req, Method>`

Wrapper for methods in `.unsafe` namespace:

```typescript
interface UnsafeWrapper<Req extends Grant, Method> {
    readonly __requires?: Req;  // For IDE inspection
    (...args: MethodArgs): MethodReturn;
}
```

---

## Decision Guide

| Situation | Pattern to Use |
|-----------|---------------|
| Check if grants exist at compile time | `Has<G, R>` |
| Hide method when grants missing | `Gated<G, R, Method>` |
| Split API into safe/unsafe | `SplitAPI<>` |
| Extract specific grant types | `ExtractGrants<>`, `ExtractSecretKeys<>`, etc. |
| Track grants on an object | Phantom `readonly __grants: G` |

---

## File Locations

| Pattern | Defined In |
|---------|-----------|
| `Has`, `Gated`, `SplitAPI` | `@mset/grants/src/helpers.ts` |
| Grant types (`Grant`, `CapGrant`, etc.) | `@mset/grants/src/types.ts` |
| `Provider` type | `@mset/context/src/types.ts` |

---

## Anti-Patterns

### ❌ Using `as any` to bypass grant checks

```typescript
// BAD: Loses type safety entirely
const api = ctx.use(provider) as any;
api.run('command');
```

### ✅ Use `.unsafe` namespace instead

```typescript
// GOOD: Type system knows this bypassed validation
api.unsafe.run('command');
```

### ❌ Manual grant checking at runtime

```typescript
// BAD: Duplicates what type system does
if (ctx.hasCapability('execute')) {
    api.run('command');
}
```

### ✅ Use `Gated<>` pattern

```typescript
// GOOD: Compile-time enforcement
interface API<G extends Grant> {
    run: Gated<G, CapGrant<'execute'>, () => void>;
}
```
