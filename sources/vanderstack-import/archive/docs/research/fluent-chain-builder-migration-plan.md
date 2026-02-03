# FluentChainBuilder Migration Plan (SUPERSEDED)

## Document Status

> [!NOTE]
> **This document is superseded.** The frozen kernel remediation has been completed using the new plan.
>
> - ChainCore/NavigationChain restored with semantic enforcement
> - FluentChainBuilder marked `@deprecated`
> - All providers already extracted and exist
>
> See [ChainCore Frozen Kernel Remediation](./chaincore-frozen-kernel-remediation.md) for current status.

## What WAS Completed

### Grant System Implementation ✅

These type helpers are fully implemented and working:



| Commit | Feature |
|--------|---------|
| `e80413c` | `assertGrant()` on chains |
| `6d41f1f` | `SecretKeysFor<G>` type narrowing |
| `c9c7608` | Per-method `SplitAPI` type helpers |
| `6a0cac0` | `GatedProviderFactory` types |
| `5097e32` | Runtime `.unsafe` proxy |

### Key Outcomes

1. **Type-safe grants**: Providers can only access state they've declared
2. **Per-method requirements**: Using `Gated<G, Req, Method>`  
3. **Escape hatch**: `.unsafe` namespace for bypassing checks
4. **Compile-time enforcement**: Invalid access is a compile error

---

## Completed Migration (Steps 1-6)

| Step | Commit | Description |
|------|--------|-------------|
| 1 | `01a7f36` | Created shared `result-factory.ts` |
| 2 | `e50d091` | Created `state-adapter.ts` (FcbFields ↔ ChainState) |
| 3 | `d14b228` | Added `_coreState` field to FluentChainBuilder |
| 4 | `dc2163a` | Added `fromState()` + `withUpdatedState()` helpers |
| 5 | `09d0499` | Migrated 6 methods to use `withUpdatedState()` |
| 6 | `55f58ee` | Added `getCoreState()` accessor |

### Path A: ChainCore Delegation (Original Plan)

```
FluentChainBuilder extends ChainCore
         ↓
    ChainCore (exec, use, then)
         ↓
    ChainState (data)
```

**Pros:**
- Clear separation of concerns
- ChainCore is sealed (prevents method sprawl)
- Providers attach to ChainCore interface

**Cons:**
- ChainCore has type issues to fix first
- Adds inheritance complexity
- Two classes to maintain

### Path B: ChainState-Only (Alternative)

```
FluentChainBuilder uses ChainState
         ↓
    ChainState (data)
```

**Pros:**
- Simpler architecture (one class)
- No ChainCore type issues to fix
- Faster to implement

**Cons:**
- No sealed core to prevent method sprawl
- Providers need different attachment pattern
- Less separation of concerns

### Recommendation

> [!IMPORTANT]
> **Path B (ChainState-Only)** is recommended for the initial clean break.
> ChainCore can be introduced later as a voluntary abstraction for advanced users.

**Rationale:**
1. Fixes the immediate problem (God object → clean state)
2. Avoids blocked work on ChainCore type issues
3. Can evolve to ChainCore later without breaking changes

---

## Revised Phase Plan

### Phase 0: Type Remediation (NEW - Required for Path A only)

> Skip this phase if choosing Path B.

#### Step 0.1: Fix ChainStep Export
- **File:** `packages/client/client-fluent/src/types.ts`
- **Issue:** `ChainStep` not exported, ChainCore imports fail
- **Fix:** Add explicit export

#### Step 0.2: Fix ChainExecutor Interface
- **File:** `packages/client/client-fluent/src/use-providers.ts`
- **Issue:** `exec` signature mismatch, missing `getHost` method
- **Fix:** Update interface to match ChainCore methods

#### Step 0.3: Fix ExecutorOptions
- **File:** `packages/client/client-fluent/src/core/chain-core.ts`
- **Issue:** `timeout` vs `timeoutMs`, `Date` vs `number` types
- **Fix:** Align with @mset/executor types

#### Step 0.4: Fix Topology Path Building
- **File:** `packages/client/client-fluent/src/core/chain-core.ts`
- **Issue:** Missing `totalCost` property, incorrect `type` field
- **Fix:** Match @mset/executor topology types

#### Step 0.5: Add Missing Import
- **File:** `packages/client/client-fluent/src/core/chain-core.ts`
- **Issue:** `AgentDiagnosticError` removed during result-factory extraction
- **Fix:** Re-add import where needed

---

### Phase 1: Foundation ✅ COMPLETE

- [x] Step 1: Create shared `result-factory.ts`
- [x] Step 2: Create `state-adapter.ts`
- [x] Step 3: Add `_coreState` to FluentChainBuilder

---

### Phase 2: State Consolidation ✅ COMPLETE

- [x] Step 4: Add `fromState()` and `withUpdatedState()`
- [x] Step 5: Migrate 6 methods to `withUpdatedState()`
- [x] Step 6: Add `getCoreState()` accessor (full field removal deferred)

---

### Phase 3: Internal State Migration (Path B)

Convert FluentChainBuilder to read from `_coreState` instead of legacy fields.

#### Step 7: Create State Getters

Add private getters that read from `_coreState`:

```typescript
private get _steps(): readonly ChainStep[] {
    return this._coreState!.steps;
}

private get _options(): MsetOptions {
    return this._coreState!.options as MsetOptions;
}

// ... etc for all 8 fields
```

#### Step 8: Replace Field Reads (Part 1)

Replace `this.steps` → `this._steps` for:
- `recordTrace()` method
- `resolveMode()` method
- `getContext()` method
- `unwrap()` method

#### Step 9: Replace Field Reads (Part 2)

Replace remaining field reads:
- `exec()` and `execScript()` methods
- Navigation methods (already migrated for writes)
- File operation methods

---

### Phase 4: Remove Legacy Fields

#### Step 10: Remove Field Declarations

Remove the 8 legacy field declarations:
```diff
- private readonly steps: ChainStep[];
- private readonly options: MsetOptions;
- private readonly secrets: Map<string, string>;
// ... etc
```

Keep only:
```typescript
private readonly _coreState: ChainState;
```

#### Step 11: Simplify Constructor

Change constructor to build `_coreState` directly:

```typescript
constructor(state: ChainState) {
    this._coreState = state;
}
```

Add static factory for backward compatibility:
```typescript
static create(options: MsetOptions = {}): FluentChainBuilder {
    const state = createInitialState(options, minimalProfile, createContext());
    return new FluentChainBuilder(state);
}
```

#### Step 12: Update Entry Points

Update `mset()` and profile factories to use new constructor pattern.

---

### Phase 5: Provider Extraction

#### Step 13: Extract FileProvider

Move `readFile`, `writeFile`, `appendFile`, `fileExists` to `FileProvider`.

#### Step 14: Extract VaultProvider  

Move `vault`, `getSecret`, `key` to `VaultProvider`.

#### Step 15: Wire Default Providers

Update `minimalProfile` and `powerProfile` to include extracted providers.

---

### Phase 6: Final Cleanup

#### Step 16: Remove Dead Code

- Remove unused imports
- Remove migration-phase comments
- Remove `stateToFcbFields` (no longer needed)

#### Step 17: Update Documentation

- Update architecture-audit.md
- Create migration guide for provider authors
- Update JSDoc comments

#### Step 18: Verification

- Full test suite
- Type coverage check
- Build size comparison

---

## Effort Estimates

### Path A (ChainCore Delegation)

| Phase | Steps | Estimated Hours |
|-------|-------|-----------------|
| Phase 0 (Type Remediation) | 0.1-0.5 | 3-4 |
| Phase 3 (Execution Delegation) | 7-9 | 2-3 |
| Phase 4 (Legacy Removal) | 10-12 | 2-3 |
| Phase 5 (Providers) | 13-15 | 2-3 |
| Phase 6 (Cleanup) | 16-18 | 1-2 |
| **Total** | **18 steps** | **10-15 hours** |

### Path B (ChainState-Only)

| Phase | Steps | Estimated Hours |
|-------|-------|-----------------|
| Phase 3 (State Migration) | 7-9 | 2-3 |
| Phase 4 (Legacy Removal) | 10-12 | 2-3 |
| Phase 5 (Providers) | 13-15 | 2-3 |
| Phase 6 (Cleanup) | 16-18 | 1-2 |
| **Total** | **12 steps** | **7-11 hours** |

---

## Success Criteria

| Metric | Target |
|--------|--------|
| FluentChainBuilder lines | < 500 |
| Legacy fields | 0 (only `_coreState`) |
| Tests passing | 99+ |
| Build size | < 45 KB |
| `new FluentChainBuilder` calls | 2 (fromState, mset entry) |

---

## Next Steps

1. **Choose path**: A (ChainCore) or B (ChainState-only)
2. **If Path A**: Complete Phase 0 type remediation first
3. **If Path B**: Proceed directly to Phase 3 Step 7
4. **Commit after each step** for atomic rollback capability

---

## Appendix: ChainCore Type Issues

```
chain-core.ts(46): Module '"../types.js"' declares 'ChainStep' locally, but it is not exported.
chain-core.ts(131): Type '(cmd, opts) => Promise<ChainExecResult>' not assignable
chain-core.ts(132): Parameter 'cmd' implicitly has 'any' type
chain-core.ts(172): 'timeout' does not exist in type 'ExecutorOptions'
chain-core.ts(184): Type 'Date' is not assignable to type 'number'
chain-core.ts(196): Cannot find name 'AgentDiagnosticError'
chain-core.ts(202): ReadonlyMap missing Map properties
chain-core.ts(309-325): 'type' does not exist in topology path
chain-core.ts(332): Property 'totalCost' missing
```

These issues must be resolved before ChainCore can be used for delegation.
