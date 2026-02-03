# Compressed Summary: Per-Method Grant Requirements

> **Deep session implementing ChainState migration via TDD cycle, then designing per-method grant requirements with SplitAPI pattern and .unsafe escape hatch namespace.**

---

## Session Metadata

| Field | Value |
|-------|-------|
| **Date** | 2026-01-08 06:57–17:21 UTC |
| **Conversation ID** | `27c5dd6d-bfbc-481b-a1ac-cbf29914e959` |
| **Purpose** | ChainState migration + compile-time grant enforcement + per-method grant gating |
| **Outcome** | Clean break migration complete, per-method grants with SplitAPI, .unsafe namespace |
| **Key Metric** | 9 legacy fields migrated to ChainState getters, full type-level grant enforcement |

---

## Key Verbatim User Ethos Statements

> *"I want to make sure we have thoroughly covered everything in phase one if there's anything outstanding please resolve it then proceed with phase 2."*

> *"My thought for unsafe is that it should work the same way as the chain's unsafe so I want to have both an `unsafe` and an `unsafeChain`, and the usage of either one is going to bypass the validation by satisfying the type system."*

> *"The requirement is met with a grant that is known to be unsafe and declared with the intention of fulfilling the requirement despite being unsafe — this is essentially the 'developer knows what they're doing' mechanism for our script writers and people who are just trying to get the job done at 2 AM and need the tool to get out of the way while they come up with a proof of concept to fix an urgent issue."*

> *"There won't be any mechanism by which the developer can circumvent the type system, they would get compilation errors, simply because methods or state or properties or etc. would not exist when they attempt to compile as a result of not having expressed the intention of needing the information."*

> *"I believe we have all of the foundational constructs in our repository already in order to support type level inference."*

---

## Historical Gherkin Archaeology

**Critical Discovery:** The planner located 35 historical feature files and the Tailscale container-to-container test:

```gherkin
# end-to-end-stack.feature
Scenario: Deploy multi-LXC application with Tailscale networking
    Given a node "proxmox-1"
    When I create ephemeral LXCs:
        | name       | role      |
        | web-lxc    | frontend  |
        | api-lxc    | backend   |
        | db-lxc     | database  |
    And I join all LXCs to the tailnet
    Then all LXCs should communicate via Tailscale
```

**Historical State-Tracking Mechanism Found:**

| Component | Purpose |
|-----------|---------|
| **`RunbookState<P>`** | Branded type tracking phase transitions |
| **`AuditedPipeline<Available>`** | Phantom type tracking what's been set |
| **`StateRegistry`** | Module augmentation for type-safe state keys |

**Key Finding:** The `@mset/pipeline` package already contains `AuditedPipeline` with phantom type tracking — the mechanism existed but wasn't wired into `FluentChainBuilder`.

---

## ChainState Migration via TDD Cycle

### Phase 1: Pipeline Integration ✅

**Changes Made:**
1. Added `pipeline?: AuditedPipeline<never>` field to `ChainState`
2. Added `getPipeline()` accessor method to `FluentChainBuilder`
3. Added `@mset/pipeline` as dependency

**TDD Cycle:**
- RED: Failing test for `getPipeline()` accessor → Commit `8d7b98a`
- GREEN: Implemented pipeline field and accessor → All 103 tests passing

### Phase 2: Navigation Auditing ✅

**Pattern:**
```typescript
ssh(host: string): TypedSshChainImpl<...> {
    const step = createSshStep(host, this.options);
    const pipeline = this.getPipeline();
    pipeline.set(`_internal:ssh:${host}`, { host, timestamp: Date.now() }, 'navigation');
    return this.withUpdatedState({
        steps: [...this.steps, step],
        pipeline
    });
}
```

3 navigation tests written (ssh → ssh, ssh → pct, ssh → docker sequences) → Commit `a8687e9`

### Phase 3: Field Migration ✅

**Field Usage Analysis:**

| Field | Usage Count | Complexity | Commit |
|-------|-------------|------------|--------|
| `secrets` | 4 | Low | `3f0720b` |
| `context` | 5 | Low | `4816a2b` |
| `sessionState` | 6 | Low | `7302e93` |
| `runtimeTopology` | 9 | Low | `7302e93` |
| `steps` | 10 | Medium | `3cefcb9` |
| `options` | 17 | Medium | `3cefcb9` |
| `currentMode` | 4 | **Semantic mismatch** | `33d0fbc` |
| `traceRecords` | 6 | **Mutation issues** | `b26a9ea` |
| `secretProvider` | 15 | Medium | `eea0637` |

**Semantic Mismatch — `currentMode`:**

The `currentMode` field stores `'inherit'` as a valid value, but `_coreState.mode` stores the *resolved* mode. This broke 5 tests.

**Solution:** Added `unresolvedMode` to `ChainState`:
```typescript
interface ChainState {
    mode: ExecutionMode;           // Resolved mode (trace, mock, real)
    unresolvedMode: ExecutionMode; // Original mode including 'inherit'
}
```

**Mutation Issue — `traceRecords`:**

The field used `.push()` for mutation. Solution: JavaScript reference sharing — same array is passed and stored, so mutations work through reference.

### Phase 4+: Clean Break Migration ✅ (Commit `30050af`)

1. **Private constructor with `static create()`:**
```typescript
private constructor(state: ChainState) {
    this._coreState = state;
}

static create(options?: MsetOptions): FluentChainBuilder {
    const profile = options?.__profile ?? minimalProfile;
    const state = createInitialState(options ?? {}, profile, context);
    return new FluentChainBuilder(state);
}
```

2. **Deleted `state-adapter.ts`** — No longer needed
3. **Made `_coreState` non-optional**

**Result:** Clean break achieved. All 108 tests passing.

---

## Grant System Audit — The Gap

**Audit Findings:**

| Component | Status |
|-----------|--------|
| Grants declared | ✅ Tracked |
| Grant types exist | ✅ Present |
| **Compile-time enforcement** | ❌ **Not present** |
| Runtime verification | ⚠️ Partial |

**The Gap:**
```typescript
// Provider declares requirement
const SshProvider = defineProvider()
    .requires(secGrant('SSH_KEY'))
    .build();

// Consumer usage — NO compile error even without SSH_KEY grant!
mset().use(SshProvider).ssh('host');  // Should fail at compile time, but doesn't
```

**Key Finding:** Grants are **tracked but not enforced at compile-time** for provider usage.

---

## Type-Level Grant Enforcement Implementation

### Context Secret Narrowing (Commit `6d41f1f`)

**Type Helpers Added:**
```typescript
// Extract secret names from grants
type ExtractSecretKeys<G extends Grant> = G extends SecGrant<infer K> ? K : never;

// Secret key type for context — constrained to declared requirements
type SecretKeyFor<G extends Grant> = ExtractSecretKeys<G> extends never ? string : ExtractSecretKeys<G>;
```

**`IContext.getSecret()` Updated:**
```typescript
interface IContext<G extends Grant> {
    getSecret<K extends SecretKeyFor<G>>(key: K, options?: SecretOptions): Promise<string>;
}
```

**Result:**
```typescript
const SshProvider = defineProvider()
    .requires(secGrant('SSH_KEY'))
    .withReal((ctx: IContext<SecGrant<'SSH_KEY'>>) => ({
        connect: async () => {
            const key = await ctx.getSecret('SSH_KEY');  // ✅ Works
            const other = await ctx.getSecret('OTHER'); // ❌ Compile error!
        }
    }));
```

### Grant-Aware `use()` Method (Commit `e80413c`)

**Result:**
```typescript
// Now produces compile-time error if chain lacks required grants:
mset()
    .use(SshProvider)  // ❌ Type error: Chain missing secGrant<'SSH_KEY'>

mset()
    .assertGrant(secGrant('SSH_KEY'))
    .use(SshProvider)  // ✅ Works — grant asserted
```

---

## Per-Method Grant Requirements

### The User's Vision (Validated ✅)

> **Core concept:** If the chain can narrow what a *user* can access via `assertGrant()`, then the context should narrow what a *provider* can access based on its `requires()`.

**Two-Level Requirements:**

| Level | Purpose | Example |
|-------|---------|---------|
| **Provider** | Required for any method | `platGrant('linux')` |
| **Method** | Required for specific method | `secGrant('SSH_KEY')` |

**Effect on Consumer:**
```typescript
// Consumer sees only methods they have grants for
mset()
    .assertGrant(platGrant('linux'))
    .use(SshProvider)
    .ping('host')  // ✅ Always visible (no extra requirements)
    .connect()     // ❌ Not visible - missing secGrant('SSH_KEY')
    .unsafe.connect()  // ✅ Escape hatch - shows requirements
```

### Type Helpers for API Splitting (Commit `c9c7608`)

```typescript
// Method with requirement metadata
type GatedMethod<R extends Grant, Method extends (...args: any[]) => any> = ...

// Extract requirement from gated method  
type ExtractRequirement<M> = M extends GatedMethod<infer R, any> ? R : never;

// API with only satisfied methods (unsatisfied become never)
type SatisfiedAPI<API, G extends Grant> = {
    [K in keyof API]: API[K] extends GatedMethod<infer R, infer M>
        ? Has<G, R> extends true ? M : never
        : API[K]
};

// API with unsatisfied methods wrapped for inspection
type UnsatisfiedAPI<API, OriginalAPI, G extends Grant> = {
    [K in keyof API as API[K] extends never ? K : never]:
        OriginalAPI[K] extends GatedMethod<infer R, infer M>
            ? UnsafeWrapper<R, M>
            : never;
};

// Combined split API
type SplitAPI<API, OriginalAPI, G extends Grant> = 
    SatisfiedAPI<API, G> & { unsafe: UnsatisfiedAPI<API, OriginalAPI, G> };
```

### Runtime `.unsafe` Proxy (Commit `5097e32`)

```typescript
function createSplitProxy<API, G extends Grant>(
    api: API,
    chainGrants: G
): SplitAPI<API, API, G> {
    const handler = {
        get(target: API, prop: string | symbol) {
            if (prop === 'unsafe') {
                // Return proxy for unsatisfied methods
                return new Proxy(target, unsafeHandler);
            }
            // Check if method is satisfied
            if (isMethodSatisfied(target, prop, chainGrants)) {
                return target[prop];
            }
            return undefined;  // Method not visible
        }
    };
    return new Proxy(api, handler) as SplitAPI<API, API, G>;
}
```

---

## Closed Loop: Publisher → Consumer → Type Safety

**The Complete Pattern:**

1. **Publisher** sets state (e.g., `pipeline.set('ssh:key', key, 'Vault')`)
2. **Consumer** declares requirement (e.g., `requires(secGrant('ssh:key'))`)
3. **Result:** Provider's context TYPE only includes what was both published AND required

```
Chain side (user):    assertGrant(X) → chain type includes X → use(Provider) works
Provider side (dev):  requires(X) → context type includes X → ctx.getSecret() works
```

---

## Technical Concepts Index

| Concept | Location | Purpose |
|---------|----------|---------|
| **`ChainState`** | `client-fluent/src/core/chain-state.ts` | Immutable state record |
| **`FluentChainBuilder.create()`** | `client-fluent/src/chain-builder.ts` | Static factory for clean instantiation |
| **`unresolvedMode`** | `ChainState` | Preserves 'inherit' vs resolved mode |
| **`AuditedPipeline<Available>`** | `pipeline/src/audited-pipeline.ts` | Phantom type for state tracking |
| **`setNavigation()`** | `AuditedPipeline` | Type-safe navigation recording |
| **`assertGrant()`** | `FluentChainBuilder` | Chain declares grants it provides |
| **`ExtractSecretKeys<G>`** | `grants/src/helpers.ts` | Extract secret names from grants |
| **`SecretKeyFor<G>`** | `grants/src/helpers.ts` | Narrow `getSecret()` to declared requirements |
| **`GatedMethod<R, M>`** | `grants/src/helpers.ts` | Method with requirement metadata |
| **`SatisfiedAPI<API, G>`** | `grants/src/helpers.ts` | Only methods with satisfied requirements |
| **`UnsatisfiedAPI<API, G>`** | `grants/src/helpers.ts` | Methods moved to `.unsafe` namespace |
| **`SplitAPI<API, G>`** | `grants/src/helpers.ts` | Combined satisfied + unsafe namespace |
| **`createSplitProxy()`** | `client-fluent/src/use-providers.ts` | Runtime proxy for API splitting |

---

## Commits Summary

| Commit | Description |
|--------|-------------|
| `8d7b98a` | Phase 1: Pipeline field RED test |
| `a8687e9` | Phase 2: Navigation auditing |
| `3f0720b` | Field migration: `secrets` |
| `4816a2b` | Field migration: `context` |
| `7302e93` | Field migration: `sessionState`, `runtimeTopology` |
| `3cefcb9` | Field migration: `steps`, `options` |
| `c357d86` | Added `unresolvedMode` to ChainState |
| `33d0fbc` | Field migration: `currentMode` |
| `b26a9ea` | Field migration: `traceRecords` |
| `eea0637` | Field migration: `secretProvider` (complete) |
| `30050af` | Clean break: private constructor, delete state-adapter |
| `0223922` | Profile handling bug fix |
| `22f9bb1` | Type-safe `setNavigation()` method |
| `99636da` | Removed discriminated union casts |
| `e80413c` | Grant-aware `use()` method |
| `6d41f1f` | `IContext.getSecret()` type narrowing |
| `c9c7608` | Phase 1: Per-method grant type helpers |
| `6a0cac0` | Phase 2: `SplitAPI` return from `use()` |
| `5097e32` | Phase 3: Runtime `.unsafe` proxy |
| `dacdf45` | Documentation updates |

---

## Files Viewed

**Core:**
- [chain-builder.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/chain-builder.ts)
- [chain-state.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/core/chain-state.ts)
- [use-providers.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/use-providers.ts)

**Grants & Types:**
- [helpers.ts](file:///config/Antigravity/project-mset-01-client/packages/core/grants/src/helpers.ts)
- [types.ts](file:///config/Antigravity/project-mset-01-client/packages/core/context/src/types.ts)

**Pipeline:**
- [audited-pipeline.ts](file:///config/Antigravity/project-mset-01-client/packages/core/pipeline/src/audited-pipeline.ts)
- [state-registry.ts](file:///config/Antigravity/project-mset-01-client/packages/core/pipeline/src/state-registry.ts)

---

## Resolved Brain Artifacts (Condensed)

### historical-gherkin-research.md

**Key Findings:**

| Question | Answer |
|----------|--------|
| Was there a robust Gherkin system before grants? | ✅ **VERIFIED**: 35 feature files, 50+ step definitions |
| Was there state tracking for auditing? | ✅ **VERIFIED**: `RunbookState<P>` with phase tracking |
| Is the Tailscale container-to-container test real? | ✅ **VERIFIED**: `end-to-end-stack.feature` |
| Can it help with FluentChainBuilder migration? | ⚠️ **LIMITED**: Patterns inform design, code cannot be reused |

**What PRESERVED vs LOST:**

| Status | Component | Notes |
|--------|-----------|-------|
| ✅ PRESERVED | Phase Model | `pending`, `authorized`, `escalated` (expanded) |
| ✅ IMPROVED | State Tracking | `evidence: Record<>` (untyped) → `AuditedPipeline<Available>` (phantom typed) |
| ✅ IMPLEMENTED | Event Sourcing | `VALUE_SET`, `VALUE_READ` events |
| ❌ LOST | 35 feature files | ~15K lines removed |
| ❌ LOST | Modular provider steps | ~100 step defs removed |

**Gap Analysis Warnings:**
> The gap analysis documents in `docs/archaeology/gaps/` were created by agents **without full context**. Several claims are inaccurate (e.g., "StateRegistry MISSING" — it EXISTS in `@mset/types`).

### implementation_plan.md

**Documentation Updates Completed:**

| Document | Updates Made |
|----------|--------------|
| **`contrib/README.md`** | Added per-method grant examples, `GatedMethod` usage |
| **`architecture-audit.md`** | Updated with grant-aware `use()` and `SplitAPI` patterns |
| **`FEATURE_INVENTORY.md`** | Added per-method grant requirements as new feature |

**Legacy Patterns to Deprecate:**

| Legacy | New Pattern |
|--------|-------------|
| Manual grant checks in providers | Use `GatedMethod<R, M>` |
| Unchecked `ctx.getSecret()` | Type-narrowed `SecretKeyFor<G>` |
| Provider-level only grants | Per-method `GatedMethod` requirements |

---

## Key Decisions for Fluent Client Recreation

1. **TDD Cycle Adherence** — RED → Commit → GREEN → Commit → Iterate
2. **ChainState as Single Source of Truth** — All 9 legacy fields become getters
3. **`unresolvedMode` Field** — Preserve 'inherit' semantics during migration
4. **Private Constructor with `static create()`** — Clean instantiation pattern
5. **Pipeline Field Integration** — Navigation events recorded to AuditedPipeline
6. **Type-Narrowed Secrets** — `IContext.getSecret<K extends SecretKeyFor<G>>()`
7. **Grant-Aware `use()`** — Compile-time error if chain lacks required grants
8. **Per-Method Grants** — `GatedMethod<R, M>` type for method-level requirements
9. **SplitAPI Pattern** — Satisfied methods at top-level, unsatisfied under `.unsafe`
10. **Runtime .unsafe Proxy** — Escape hatch for developers who know what they're doing

---

## Assessment: Foundation Complete

> **"The foundation is complete. The grant integration is procedural wiring, not a design gap."**

The lift is small: add `requires<G>()` enforcement to the chain's `use()` method so it returns a type error when grants aren't satisfied.

**What Already Works ✅:**

| Pattern | Evidence |
|---------|----------|
| Provider type extension via `.use()` | TypeScript merges provider API onto chain |
| Topology type gating | Host names constrained at compile time |
| StateRegistry phantom types | Can only `get()` keys that have been `set()` |
| `requires<G>()` on providers | Provider builder accepts grant requirements |

---

## Historical Gherkin Research Deep Dive

### What ACTUALLY Existed (Verified from Git)

**Commit Range:** Before `23a508f` (~Dec 25, 2025)

**Feature Files (35 total in `packages/client-impl/runbooks/features/`):**

| Feature | Scenarios | Key Tests |
|---------|-----------|-----------|
| `agent-orchestration.feature` | ~55 | Full agent lifecycle |
| `end-to-end-stack.feature` | 10 | **Multi-LXC Tailscale networking** |
| `providers/tailscale-api.feature` | ~15 | Auth key mgmt, device mgmt, ACL policy |
| `providers/satchel.feature` | ~8 | Secret containers |
| `ephemeral-lxc.feature` | 9 | LXC lifecycle |

**Modular Provider Steps:**
```
tailscale/steps/mutating/connection.steps.ts   # install(), up(), waitForHealthy()
tailscale/steps/read-only/status.steps.ts      # status(), getDevices()
proxmox-shell/steps/mutating/lxc.steps.ts
kubernetes/steps/mutating/cluster.steps.ts
satchel/steps/mutating/secrets.steps.ts
... (12+ more)
```

### Historical RunbookState (Before Grants)

```typescript
// From: packages/client-impl/src/steps/runbook-state.ts
export type RunbookPhase = 'pending' | 'active';  // Later became 'authorized' | 'escalated'

export interface RunbookState<P extends RunbookPhase = 'pending'> {
    readonly _phase: P;                                         // Phantom brand
    readonly node: P extends 'pending' ? undefined : INode<...>;
    evidence?: Record<string, unknown>;                         // UNTYPED
}
```

### Step DSL Pattern (Before Grants)

```typescript
// From: packages/client-impl/src/steps/step-dsl.ts
defineWhen('I wait for Tailscale to be healthy', 'active', async (state) => {
    const tailscale = state.node.use(adapt(TailscaleUnifiedProvider()));
    const status = await tailscale.waitForHealthy();
    return { ...state, evidence: { tailscaleStatus: status } };  // Evidence capture
});
```

### Pattern Evolution

| Pattern | Historical | Current Equivalent |
|---------|------------|-------------------|
| Phase Tracking | `RunbookState<P>._phase` | `RunbookState<P>._phase` ✅ Preserved |
| Evidence | `evidence: Record<string, unknown>` | `AuditedPipeline<Available>` ✅ **TYPED** |
| Step validation | Runtime phase check | Compile-time grant check ✅ **IMPROVED** |

### Recommendations from Research

**Do NOT Attempt Direct Code Recovery:**
- Historical code pre-dates unified grant system
- Uses `INode<C,S,P>` instead of `IContext<Grant>`
- Has untyped evidence (`Record<string, unknown>`)
- Would require near-complete rewrite

**DO Leverage These Design Patterns:**
- Immutable state with phantom brands → ChainState already does this ✅
- Phase transitions as type narrowing → Consider for `unsafeScope`
- Provider-scoped step definitions → Future: modular provider steps

---

## Aggressive Refactor Failure & Recovery

### Initial Attempt (Failed)

The planner attempted aggressive refactoring of `FluentChainBuilder` to use `ChainState` directly:
- Replace all 9 legacy fields with getters reading from `_coreState`
- Simplify constructor to take `ChainState` directly

**Failure Analysis:**
1. The `exec()` method has complex executor selection logic (~150 lines) that was simplified incorrectly
2. Mode cascade (`dryRunExecutor` vs `mockExecutor` vs `realExecutor`) was broken
3. Error: "executor is not a function" — executors are objects with `.execute()` method

**Key Learning:**
> *The refactoring was too aggressive for a single pass. The `exec()` method's sophisticated segmentation logic should NOT have been simplified.*

**Resolution:** Restored original file (all 108 tests passing) and proposed 30-step incremental approach.

---

## Field Migration Deep Dive

### `currentMode` Semantic Mismatch

**Problem:** The `currentMode` field stores `'inherit'` as a valid value, but `_coreState.mode` stores the *resolved* mode.

**Breaking Test Example:**
```typescript
it('should propagate inherit mode', () => {
    const chain = mset({ mode: 'inherit' });
    expect(chain.currentMode).toBe('inherit');  // ❌ Failed — got 'trace'
});
```

**Root Cause:**
```typescript
// fcbFieldsToState resolves 'inherit' → profile.mode (e.g., 'trace')
// But currentMode field kept 'inherit' for later resolution in resolveMode()
```

**Solution — Added `unresolvedMode`:**
```typescript
interface ChainState {
    mode: ExecutionMode;           // Resolved mode (trace, mock, real)
    unresolvedMode: ExecutionMode; // Original mode including 'inherit'
}

withMode(mode: ExecutionMode): this {
    return this.withUpdatedState({ mode, unresolvedMode: mode });
}
```

### `traceRecords` Mutation Issue

**Problem:** The field used `.push()` for mutation:
```typescript
this.traceRecords.push(newRecord);  // Mutation!
```

**Solution — Reference Sharing:**
```typescript
get traceRecords(): MsetTraceRecord[] {
    return this._coreState!.trace as MsetTraceRecord[];
}
```

Since the same array is passed to `fcbFieldsToState` and stored in `_coreState.trace`, mutations work through reference sharing.

### `secretProvider` Resolution Order

**Problem:** `secretProvider` needed to be resolved BEFORE building `ChainState`:
```typescript
// In create():
const state = createInitialState(options, minimalProfile, context);  // secretProvider not passed!
```

**Solution — Restructured Constructor:**
```typescript
static create(options?: MsetOptions): FluentChainBuilder {
    let secretProvider: ISecretProvider | null = null;
    if (options?.vault !== false) {
        secretProvider = FluentChainBuilder.tryAutoLoadVault(options);
    }
    const state = createInitialState(options, profile, context, secretProvider);
    return new FluentChainBuilder(state);
}
```

---

## Profile Handling Bug Fix

**Bug Discovered:**
```typescript
// In mset():
(options as MsetOptionsWithProfile).__profile = profile;
const chain = FluentChainBuilder.create(options);  // ← profile ignored!

// In create():
const state = createInitialState(options, minimalProfile, context);  // Always minimalProfile!
```

**The profile passed to `mset()` was being ignored by `create()`!**

**Fix (Commit `0223922`):**
```typescript
static create(options?: MsetOptions): FluentChainBuilder {
    const profile = (options as MsetOptionsWithProfile)?.__profile ?? minimalProfile;
    const state = createInitialState(options ?? {}, profile, context);
    return new FluentChainBuilder(state);
}
```

---

## Type Cast Cleanup

**Before — Discriminated Union Casts:**
```typescript
case 'ssh':
    const sshStep = step as SshStep;  // Unnecessary cast!
```

**After — Let TypeScript Narrow:**
```typescript
case 'ssh':
    step.options?.host  // TypeScript knows step is SshStep here
```

**Before — Pipeline Navigation Casts:**
```typescript
pipeline.set(`_internal:ssh:${host}`, data, 'navigation') as any;
```

**After — Added `setNavigation()` Method:**
```typescript
setNavigation(
    type: 'ssh' | 'pct' | 'docker',
    target: string,
    data: NavigationData,
    source: string
): this
```

---

## Complete Grant Enforcement Flow

### Chain → Provider → Method Flow

```
┌─────────────────────────────────────────────────────────────────┐
│  mset().assertGrant(secGrant('SSH_KEY'))                       │
│  Chain now has grant type: SecGrant<'SSH_KEY'>                 │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│  .use(SshProvider)                                              │
│  Provider requires: SecGrant<'SSH_KEY'>                        │
│  Check: Has<ChainGrants, ProviderReq> = true → ✅ Allowed      │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│  .connect()                                                     │
│  Method requires: secGrant('SSH_KEY') (satisfied)              │
│  → Method visible at top level                                 │
├─────────────────────────────────────────────────────────────────┤
│  .tailscaleConnect()                                           │
│  Method requires: stateGrant('tailscale:ip') (NOT satisfied)   │
│  → Method moved to .unsafe namespace                           │
└─────────────────────────────────────────────────────────────────┘
```

### Provider Implementation Pattern

```typescript
const SshProvider = defineProvider('ssh')
    .requires(platGrant('linux'))  // Provider-level
    .withReal((ctx) => ({
        // Always available (no extra requirements)
        ping: async (host) => { ... },
        
        // Requires secGrant('SSH_KEY') 
        connect: gated(secGrant('SSH_KEY'), async () => { ... }),
        
        // Requires stateGrant('tailscale:ip')
        tailscaleConnect: gated(stateGrant('tailscale:ip'), async () => { ... }),
    }))
    .build();
```

---

## Key Decisions for Fluent Client Recreation

1. **TDD Cycle Adherence** — RED → Commit → GREEN → Commit → Iterate
2. **ChainState as Single Source of Truth** — All 9 legacy fields become getters
3. **`unresolvedMode` Field** — Preserve 'inherit' semantics during migration
4. **Private Constructor with `static create()`** — Clean instantiation pattern
5. **Pipeline Field Integration** — Navigation events recorded to AuditedPipeline
6. **Type-Narrowed Secrets** — `IContext.getSecret<K extends SecretKeyFor<G>>()`
7. **Grant-Aware `use()`** — Compile-time error if chain lacks required grants
8. **Per-Method Grants** — `GatedMethod<R, M>` type for method-level requirements
9. **SplitAPI Pattern** — Satisfied methods at top-level, unsatisfied under `.unsafe`
10. **Runtime .unsafe Proxy** — Escape hatch for developers who know what they're doing
11. **Reference Sharing for Mutation** — Array references preserved for `.push()` compatibility
12. **`setNavigation()` for Type Safety** — Eliminates `as any` casts on pipeline

---

## Questions for Future Sessions

1. **Should `setNavigation()` be documented in contributor guide?** — Pattern eliminates casts
2. **Is `unresolvedMode` the right abstraction?** — Alternative: lazy mode resolution
3. **Should providers declare per-method grants in schema?** — Enable tooling validation
4. **How do we handle grant composition?** — `secGrant('A') | secGrant('B')` patterns

---

## Gap Analysis Warning

> [!WARNING]
> The gap analysis documents in `docs/archaeology/gaps/` were created by agents **without full context**. Several claims are inaccurate:

| Claim in Gap Docs | Actual Status (Verified) |
|-------------------|--------------------------|
| "StateRegistry MISSING" | ✅ EXISTS in `@mset/types` |
| "AuditedPipeline MISSING" | ✅ EXISTS in `@mset/pipeline` |
| "FluentContext deleted" | ✅ CORRECT — replaced by `FluentChainBuilder` |
| "98% of Gherkin lost" | ✅ CORRECT — 35 → 2 feature files |

---

*Original summary: 1,318 lines | Compressed: ~765 lines | Full fluent-client-relevant fidelity preserved*
