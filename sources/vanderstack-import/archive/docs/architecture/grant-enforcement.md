# Grant Enforcement Architecture

> **Type-Safe Grant Requirements from Chain to Method**

## Overview

The grant system provides compile-time enforcement of security requirements at three levels:
1. **Kernel** - `claim()` declares what's available
2. **Provider** - `requires()` declares provider-level requirements
3. **Method** - `Gated<G, Req, Method>` declares per-method requirements

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         Grant Enforcement Flow                          │
├───────────────────┬─────────────────────┬───────────────────────────────┤
│ Kernel            │ Provider            │ Method                        │
├───────────────────┼─────────────────────┼───────────────────────────────┤
│ .claim()          │ .requires()         │ Gated<G, SecGrant<X>, M>      │
│ Adds to __grantType│ Checked at use()    │ Visible only if Has<G,X>      │
│                   │                     │ Otherwise under .unsafe       │
└───────────────────┴─────────────────────┴───────────────────────────────┘
```

---

## Kernel-Level: claim()

```typescript
const kernel = await mset()
    .claim(platGrant('linux'))    // I'm on Linux
    .claim(secGrant('SSH_KEY'))   // I have SSH_KEY secret

await kernel.ssh('host');  
```

**Type Effect**: Adds to `__grantType` phantom type for compile-time checking.

---

## Provider-Level: requires()

```typescript
export const SshProvider = defineProvider('ssh')
    .requires(platGrant('linux'))    // Provider requires Linux
    .requires(secGrant('SSH_KEY'))   // Provider requires SSH_KEY
    .withReal((ctx) => ({ ... }))
    .build();
```

**Type Effect**: `use(SshProvider)` only compiles if kernel has required grants.

---

## Method-Level: Gated<G, Req, Method>

```typescript
interface SshAPI<G extends Grant> {
    // Always available (no extra requirement)
    ping: (host: string) => Promise<boolean>;
    
    // Requires SecGrant<'SSH_KEY'> beyond provider requirements
    connect: Gated<G, SecGrant<'SSH_KEY'>, () => Promise<Connection>>;
    
    // Requires StateGrant<'tailscale:ip'> to be set in pipeline
    tailscaleConnect: Gated<G, StateGrant<'tailscale:ip'>, () => Promise<Connection>>;
}
```

**Type Effect**: 
- If `Has<G, SecGrant<'SSH_KEY'>>` is `true` → method visible
- If `false` → method becomes `never`, available under `.unsafe`

---

## The .unsafe Escape Hatch

When method requirements are not met, methods appear under `.unsafe`:

```typescript
const kernel = await mset()
    .claim(platGrant('linux'))
    .use(SshProvider);

// Missing SecGrant<'SSH_KEY'>
kernel.ping('host');        // ✅ Always available
kernel.connect();           // ❌ Hidden (type is never)
kernel.unsafe.connect();    // ✅ Available with warning
```

**Runtime Behavior**: Logs warning when unsafe methods called:
```
[UNSAFE] Calling ssh.connect without required grants.
Consider claiming the appropriate grants.
```

---

## Type Helpers

| Type | Purpose |
|------|---------|
| `Has<G, R>` | Check if grant G satisfies requirement R |
| `Gated<G, R, M>` | Method M visible only if Has<G,R> |
| `SatisfiedAPI<API, G>` | Extract satisfied methods |
| `UnsatisfiedAPI<API, OrigAPI, G>` | Extract unsatisfied methods |
| `SplitAPI<API, OrigAPI, G>` | Combined split with .unsafe |
| `SecretKeysFor<G>` | Extract secret keys from grants |
| `StateKeysFor<G>` | Extract state keys from grants |

---

## Context Method Narrowing

`IContext<G>` methods are narrowed to declared grants:

```typescript
// Only keys declared via secGrant() are allowed
getSecret<K extends SecretKeysFor<G>>(key: K): Promise<string>;

// Example:
const ctx: IContext<SecGrant<'SSH_KEY'>>;
ctx.getSecret('SSH_KEY');   // ✅ Allowed
ctx.getSecret('OTHER');     // ❌ Compile error
```

---

## Key Commits

| Commit | Feature |
|--------|---------|
| e80413c | claim() on chains (legacy: assertGrant) |
| 6d41f1f | SecretKeysFor<G> narrowing |
| c9c7608 | SplitAPI type helpers |
| 6a0cac0 | GatedProviderFactory |
| 5097e32 | Runtime .unsafe proxy |
| e431a49 | Unified terminology: assertGrant → claim |

---

## Migration Guide

### From Unchecked to Type-Safe

```typescript
// Before: Any secret accessible
ctx.getSecret('ANYTHING');

// After: Only declared secrets
await kernel.claim(secGrant('SSH_KEY'));
ctx.getSecret('SSH_KEY');  // Only this works
```

### From Provider-Only to Method-Level

```typescript
// Before: All methods require all grants
.requires(secGrant('KEY1'), secGrant('KEY2'))
.withReal((ctx) => ({
    method1: ...,  // Needs both KEY1 and KEY2
    method2: ...,  // Needs both KEY1 and KEY2
}))

// After: Per-method requirements
.requires(platGrant('linux'))  // Provider-level
.withReal<MyAPI<Req>>((ctx) => ({
    method1: ...,  // Uses Gated<G, SecGrant<'KEY1'>, ...>
    method2: ...,  // Uses Gated<G, SecGrant<'KEY2'>, ...>
}))
```

