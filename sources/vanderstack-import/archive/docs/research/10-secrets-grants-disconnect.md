# The Disconnect: Secrets, Grants, and the Original Vision

**Date**: 2025-12-30
**Purpose**: Analyze the gap between the original architectural vision and current implementation.

---

## The Original Vision (as I understand it now)

```
┌─────────────────────────────────────────────────────────────────────┐
│  ALL requirements expressed as Grants                              │
│  → Secrets:   SecGrant<'SSH_KEY'>                                  │
│  → Topology:  TopoGrant<'prod-cluster'>                            │
│  → Capabilities: CapGrant<'execute'>                               │
│                                                                    │
│  Audit can track ALL requirements uniformly through the grant      │
│  system because requirements == grants.                            │
└─────────────────────────────────────────────────────────────────────┘
```

**The principle**: If you're going to use information, you must first **express the intention** via a grant. This enables:
1. **Compile-time validation**: Types catch missing requirements
2. **Unified audit**: All requirements flow through one system
3. **Uniform pattern**: Developer learns one way to express requirements

---

## What Actually Exists

### SecGrant: Declaration Only

```typescript
// provider-ssh/provider.ts
export const SshProvider = createProvider('SshProvider')
    .requires(secGrant('SSH_KEY'))  // ✅ Declares requirement
    .attach(ctx => { ... });
```

This creates a **compile-time gate**: you can't use `SshProvider` unless your context has `SecGrant<'SSH_KEY'>`.

### But Resolution Bypasses Grants

```typescript
// context/src/impl.ts
async resolveSecret(key: string): Promise<string | undefined> {
    for (const ext of this._extensions) {
        const result = await ext.onSecretResolve?.(key, this);  // ❌ No grant check!
        if (result !== undefined) return result;
    }
    return undefined;
}

// context/src/ext/secrets/extension.ts
async onSecretResolve(key: string, ctx: IContext<Grant>): Promise<string | null> {
    const resolution = await this.provider.resolve(key);  // ❌ Just resolves, no audit
    return resolution?.value ?? null;
}
```

**The Disconnect**:
1. `SecGrant` gates **provider attachment** at compile time
2. `resolveSecret()` resolves **any key** at runtime—no grant required

---

## Concrete Example of the Problem

```typescript
const ctx = createContext()
    .extend(new SecretsExtension(chain));

// ❌ No SecGrant required, but secret is accessed!
const apiKey = await ctx.resolveSecret('API_KEY');

// ❌ Audit sees nothing—the secret was resolved "off the books"
```

vs. the intended flow:

```typescript
const ctx = createContext();

// ✅ Express intention: I need this secret
const ctxWithSecret = await ctx.assertGrant(secGrant('API_KEY'));

// ✅ Now I can use it, and audit tracked the assertion
// (but how does resolution happen?)
```

---

## The Missing Piece

**The grant system tracks requirements, but doesn't actually provide the values.**

There's no built-in mechanism for:
```typescript
// Pseudocode: what SHOULD exist
const value = ctx.useSecret<SecGrant<'API_KEY'>>();
// Where:
// 1. Compile-time: fails if SecGrant<'API_KEY'> not in G
// 2. Runtime: resolves secret AND emits audit event
```

Instead, we have two parallel systems:
- **Grants**: Compile-time tracking, but provides no values
- **Secrets**: Runtime resolution, but no compile-time validation

---

## Why This Happened (Likely)

The grants system was designed for **capability tracking** (`execute`, `mock`, `trace`). These are binary permissions—you either have the capability or you don't.

Secrets are **data**—you need the actual value at runtime. The grants system wasn't designed to carry values, only presence.

The `@mset/secrets` package was likely added to handle the **runtime resolution** problem, but wasn't fully integrated with grants to maintain the unified model.

---

## The Unified Vision: How It Should Work

```typescript
// 1. Provider declares secret requirement
const SshProvider = createProvider('SshProvider')
    .requires(secGrant('SSH_KEY'))
    .attach(ctx => new SshApi(ctx));

// 2. Context extension is grant-aware
class SecretsExtension implements IContextExtension {
    async resolveSecret<K extends string>(
        key: K, 
        ctx: IContext<Grant>
    ): Promise<Has<typeof ctx, SecGrant<K>> extends true ? string : never> {
        // Only resolves if SecGrant<K> is in the context
        // Emits audit event: 'secret:resolved'
        return this.provider.resolve(key);
    }
}

// 3. Usage enforces the grant was asserted
const ctx = createContext();
const ctxWithSsh = await ctx.assertGrant(secGrant('SSH_KEY'));  // Tracked!
const sshApi = ctxWithSsh.use(SshProvider);  // ✅ Has SecGrant<'SSH_KEY'>
// SshApi internally uses ctx.resolveSecret('SSH_KEY')  // ✅ Allowed, audited
```

---

## Recommendations

### Option A: Enforce SecGrant Check in resolveSecret

```typescript
// Modify ContextImpl.resolveSecret to check grants first
async resolveSecret(key: string): Promise<string | undefined> {
    if (!this.secrets.includes(key)) {
        throw new Error(`SecGrant<'${key}'> not in context. Call assertGrant(secGrant('${key}')) first.`);
    }
    // Emit audit event
    this.notifyVisitors('onSecretResolve', this.id, key);
    // Then resolve
    for (const ext of this._extensions) {
        const result = await ext.onSecretResolve?.(key, this);
        if (result !== undefined) return result;
    }
    return undefined;
}
```

### Option B: Create Type-Safe resolveSecret

```typescript
// Type-level enforcement
interface IContext<G extends Grant> {
    resolveSecret<K extends string>(
        key: Has<G, SecGrant<K>> extends true ? K : never
    ): Promise<string>;
}
```

This makes `ctx.resolveSecret('KEY')` fail at compile time if `SecGrant<'KEY'>` isn't in `G`.

### Option C: Unified Grant-Value Bridge

Create a new pattern that unifies grant tracking with value resolution:

```typescript
// New helper: assert grant AND get value in one step
const [ctxWithSecret, sshKey] = await ctx.resolveWithGrant('SSH_KEY');
// ctxWithSecret has SecGrant<'SSH_KEY'> added
// sshKey is the resolved value
// Audit saw both the assertion and the resolution
```

---

## Comparison to Python

Python: Magic strings, implicit resolution, no tracking
```python
ssh_key = os.environ.get('SSH_KEY')  # Who knows where this came from?
```

MSET as intended:
```typescript
const ctx = await ctx.assertGrant(secGrant('SSH_KEY'));  // Tracked
const sshKey = await ctx.resolveSecret('SSH_KEY');       // Audited
```

MSET currently:
```typescript
const sshKey = await ctx.resolveSecret('SSH_KEY');  // Not tracked, not audited
```

**The current implementation loses the core value proposition.**

---

## Conclusion

The **original vision was correct**: Grants should be the unified mechanism for expressing all requirements, enabling uniform auditing and type safety.

The implementation diverged because:
1. Grants were built for capabilities (boolean presence), not data (values)
2. Secrets needed runtime resolution, which was added as a separate system
3. The bridge (`resolveSecret`) wasn't grant-aware

**The fix is to make `resolveSecret` check grants and emit audit events**, restoring the unified model.
