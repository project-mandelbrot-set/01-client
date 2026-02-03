# Grant System Analysis: To Migrate or Not?

**Date**: 2025-12-30
**Recommendation**: **Do Not Migrate** (the system is already extensible)

---

## 1. Current Architecture

The grant system uses a fundamentally different pattern than topology/audit:

```typescript
// Branded phantom types with generics
export type CapGrant<C extends string> = { readonly [__cap]: C };
export type SecGrant<S extends string> = { readonly [__sec]: S };
// etc...
```

**Key Insight**: The `<C extends string>` generic **already makes this open for extension**. Users can create `CapGrant<'anything'>` without modifying the core.

### How It's Used

```typescript
const ctx = createContext();                            // IContext<CapGrant<'trace'>>
const execCtx = await ctx.assertGrant(capGrant('execute'));  // IContext<CapGrant<'trace'> | CapGrant<'execute'>>
```

Type-state accumulates grants as the context evolves. This is **compile-time safety**.

---

## 2. Why Module Augmentation Would Hurt, Not Help

### What Module Augmentation Provides
- Extending a **closed union** (`type X = 'a' | 'b'`) to include new values
- Adding new keys to an **interface registry** (`interface XMap { a: A; b: B }`)

### What Grants Already Have
- **Open generics**: `CapGrant<C extends string>` already accepts any string
- **Runtime registry**: `registerGrantCategory()` already allows custom categories
- **Factory pattern**: `capGrant('x')` works for any `'x'`

### The Harm of Migration

| Aspect | Current | After Migration |
|--------|---------|-----------------|
| **Type Safety** | `CapGrant<'execute'>` is distinct from `CapGrant<'mock'>` | Would collapse to `keyof CapabilityGrants` (weaker) |
| **Autocomplete** | Limited to what TypeScript can infer | Limited to what's augmented (requires imports) |
| **Compile-Time** | Catches typos like `capGrant('exeucte')` at call site | Only catches if augmentation checked |
| **Generics** | `IContext<G extends Grant>` propagates through function signatures | Would require different pattern |

---

## 3. The `Grant` Union Type

The one "closed" aspect is:
```typescript
export type Grant =
    | CapGrant<string>
    | SecGrant<string>
    // ... (7 fixed categories)
```

### Is This a Problem?

**No, for these reasons:**

1. **The categories are semantic, not arbitrary**: You don't add new "kinds" of grants often. Capability, Secret, Platform, Topology, State, Resource, Environment—these cover the semantic space.

2. **The registry already handles extensions**:
   ```typescript
   registerGrantCategory({
       name: 'K8sGrant',
       brand: Symbol.for('__k8s'),
       defaultStrategy: 'inherit',
   });
   ```

3. **Changing this would break type inference**: The context system uses `G extends Grant` bounds. Migrating to augmentation would require rewriting `IContext`, `IProvider`, and every consumer.

---

## 4. What Would Need to Change for Migration

If we *did* migrate (not recommended):

| Package | Files | Complexity |
|---------|-------|------------|
| `@mset/grants` | `types.ts`, `factories.ts`, `registry.ts`, `helpers.ts`, `info/*.ts` | High |
| `@mset/context` | `impl.ts`, `types.ts`, `factory.ts` | Very High |
| All providers | Every provider using `Has<G, Req>` | High |
| All consumers | Every script using grants | Medium |

**Estimated LOC Changed**: 500-1000
**Risk**: Breaking type inference in complex generic chains

---

## 5. Alternative Improvements (Low Risk)

Instead of migration, consider these targeted improvements:

### A. Document the Extension Points
- Add examples showing `registerGrantCategory()` usage
- Document how to create custom grant types

### B. Add Type Helpers for Common Patterns
```typescript
// Helper for checking multiple grants at once
type HasCapabilities<G, C extends string[]> = 
    C extends [infer First, ...infer Rest] 
        ? Has<G, CapGrant<First>> extends true 
            ? HasCapabilities<G, Rest> 
            : false 
        : true;
```

### C. Audit Event Integration
When a grant is asserted, we already emit an audit event. This can be extended via `AuditEvents` augmentation:
```typescript
declare module '@mset/types' {
    interface AuditEvents {
        'grant:k8s-namespace': { namespace: string; action: 'granted' | 'denied' };
    }
}
```

---

## 6. Conclusion

| Criteria | Verdict |
|----------|---------|
| **Is the current system extensible?** | ✅ Yes (generics + registry) |
| **Would migration add value?** | ❌ No (would reduce type safety) |
| **Would migration add risk?** | ⚠️ High (complex generic chains) |
| **Recommendation** | **Keep current architecture** |

The grant system is **already the best design** for its use case. It should be left as-is and documented as a reference implementation of the "open generic" pattern (complementing the "open interface" pattern used elsewhere).
