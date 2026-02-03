# Type Cast Remediation Plan

> **Purpose:** Inventory of `as unknown as` casts with remediation recommendations.
> 
> **Principle:** Compile-time safety is PRIMARY. Runtime-check-then-cast is NOT sound.

---

## Summary

| Category | Count | Priority | Action |
|----------|-------|----------|--------|
| Grant Factories | 9 | None | Unavoidable - type branding |
| GuardProvider | 2 | **High** | Deprecate pattern, use `Gated<>` |
| Namespace Providers | ~10 | Low | Complex, defer |
| Context Internals | ~15 | Medium | Incremental improvement |
| Tests | ~8 | None | Acceptable |
| Other Providers | ~23 | Medium | Individual analysis |

---

## Unavoidable Casts (No Remediation Needed)

### Grant Factories (`@mset/grants/factories.ts`)

These casts create branded phantom types. This is the bridge between runtime and type system.

```typescript
// These are unavoidable - they CREATE the branded types
export function capGrant<C extends string>(capability: C): CapGrant<C> {
    return { [Symbol.for('__cap')]: capability } as unknown as CapGrant<C>;
}
```

**9 casts** - one per grant type factory.

---

## High Priority: GuardProvider

### Current Pattern (NOT Sound)

```typescript
// guard/index.ts L112, L124
requireCapability<C extends string>(capability: C): SessionKernel<G & CapGrant<C>> {
    if (!ctx.hasCapability(capability)) throw ...;
    return this as unknown as SessionKernel<G & CapGrant<C>>;
}
```

**Problem:** This can fail at runtime with a type error. Developer calls:
```typescript
kernel.requireCapability('mode:real');  // Compiles fine
// Runtime: throws if mode:real not present
```

### Recommendation: Deprecate and Migrate

1. **Mark `GuardProvider` as `@deprecated`** in JSDoc
2. **New code should use `Gated<>` pattern:**

```typescript
// INSTEAD OF:
const k = kernel.requireCapability('mode:real');
k.exec('uptime');

// USE:
interface MyAPI<G extends Grant> {
    exec: Gated<G, CapGrant<'mode:real'>, (cmd: string) => Promise<Result>>;
}
// Now exec() simply cannot be called without mode:real - COMPILE ERROR
```

3. **For existing code:** `GuardProvider` remains as defense-in-depth for migration period.

---

## Medium Priority: Context Internals

### `@mset/context/impl.ts`

| Line | Cast | Purpose | Remediation |
|------|------|---------|-------------|
| 135 | `this as unknown as Session<Grant>` | Extension callback | Interface refinement |
| 204 | `this as unknown as Session<Grant>` | beforeUse callback | Interface refinement |
| 231 | `ext as unknown as { clone? }` | Optional clone method | Protocol type |
| 248 | `childContext as unknown as ContextImpl<Grant>` | Children tracking | Widen children type |
| 257 | `this as unknown as Session<Grant>` | Extension callback | Interface refinement |
| 283 | `this.fork() as unknown as Session<G | Grant>` | Async fork | Return type widening |

**Remediation Pattern:** Define narrower callback interfaces that don't require full `Session<G>`.

---

## Medium Priority: Provider Implementations

### Claim Provider (`claim/index.ts`)

Uses prototype inheritance with `Object.create(this)` which requires casts.

**Remediation:** Consider immutable kernel factory pattern instead of prototype manipulation.

### Safe/Unsafe Providers

Type transformations for exposure registries.

**Remediation:** Define proper intersection types for registry access.

---

## Low Priority: Namespace Providers

These perform complex generic type transformations for provider composition.

| File | Casts | Difficulty |
|------|-------|------------|
| `flattening-provider.ts` | 3 | High |
| `auto-namespace-provider.ts` | 3 | High |
| `strategy-namespace-provider.ts` | 3 | High |

**Remediation:** Would require architectural redesign of namespace composition. Defer.

---

## Acceptable: Tests

Test files use casts to create mock objects. This is standard practice and acceptable.

---

## Action Items

### Immediate (This Sprint)
- [ ] Add `@deprecated` to GuardProvider with migration guidance
- [ ] Update workflow document with deprecation notice
- [ ] Add lint rule to warn on `requireCapability` usage

### Near-Term (Next Sprint)
- [ ] Audit providers for runtime-check-then-cast patterns
- [ ] Create migration guide: GuardProvider → Gated<>

### Long-Term (Backlog)
- [ ] Refine Context callback interfaces
- [ ] Consider immutable kernel factory pattern
- [ ] Namespace provider type improvements
