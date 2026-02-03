# ChainCore Frozen Kernel Remediation Plan

> **Goal**: Eliminate the FluentChainBuilder God class while preserving 100% functionality and establishing a "frozen core" that makes it structurally difficult to recreate monolithic patterns.

## 🚧 Current Status (2026-01-08 Session Update)

> [!IMPORTANT]
> **Significant progress made.** Phase 1 complete, ExecProvider created, but ExecThenable gap identified.

### Session Progress (6 Commits)

| # | Commit | Description |
|---|--------|-------------|
| 1 | `fe6bb39` | Added `_core: ChainCore` field to FluentChainBuilder |
| 2 | `06ce8bb` | Delegated `getCoreState()`, `getHistory()`, `getRuntimeTopology()` to ChainCore |
| 3 | `008282e` | ChainCore `use()` upgraded to grant-aware (UseSingle/UseTwo/UseThree) |
| 4 | `6a8e218` | **use() unified** - FCB delegates to `_core._useArray()` |
| 5 | `fe2ff55` | **@mset/provider-exec created** - ExecProvider with exec/execScript |

### Architecture Decision: Exec via Provider

> [!TIP]
> **ChainCore stays frozen.** All exec functionality comes via providers.

```
ChainCore (frozen)
├── State management (topology, context, secrets)
├── use() for provider composition
└── NO exec methods

ExecProvider (default in profiles)
├── exec() → ExecThenable (chainable)
└── execScript() → base64-encoded scripts
```

### ⚠️ Gap Identified: ExecThenable Feature Parity

FluentChainBuilder's exec() has features not yet in ExecProvider:

| Feature | FCB Has | ExecProvider | Gap |
|---------|---------|--------------|-----|
| Chainable `.exec().exec()` | ✅ | ✅ | None |
| Returns rich `ChainExecResult` | ✅ | ❌ Simple | **Missing** |
| Secret resolution | ✅ | ❌ | **Missing** |
| Per-step mode handling | ✅ | ❌ | **Missing** |
| Multi-line auto-encoding | ✅ | ✅ | None |
| Timing metadata | ✅ | ❌ | **Missing** |

**Next Step**: Expand `ChainExecutor` interface to expose more state, or keep FCB's exec temporarily.

### Phase Status

| Phase | Status | Notes |
|-------|--------|-------|
| Phase 1: Delegation foundation | ✅ Complete | _core field, state accessors delegated |
| Phase 1.5: use() unified | ✅ Complete | FCB.use() delegates to ChainCore |
| Phase 2: ExecProvider | 🟡 Partial | Package created, but missing feature parity |
| Phase 3-6 | 🔲 Not started | Navigation, modes, clean break |

### Tests
- All **108 client-fluent tests pass** ✅

---

## Problem Statement

`FluentChainBuilder` is a 1,554-line God class that violates our "Pit of Success" philosophy. Previous migration attempts created `ChainCore` and `NavigationChain` but never integrated them, resulting in dead code.

### Why Previous Attempts Failed

1. **Top-down decomposition** — Tried to refactor existing code rather than building new foundation
2. **Parallel development** — ChainCore existed alongside FluentChainBuilder without clear relationship
3. **No deprecation pressure** — Old class continued working, no incentive to migrate

### The Strangler Fig Pattern

This remediation uses the *strangler fig* approach:

1. Build new system that wraps/delegates to old
2. Migrate consumers incrementally
3. Remove old system when empty

---

## Ethos: Guiding Principles

These principles are **non-negotiable** and must be preserved through the migration:

### 1. Frozen Core

> *"Make it feel wrong to recreate the God object."*

ChainCore is deliberately minimal. It contains only execution primitives. Everything else — navigation, secrets, session, diagnostics — is a provider.

The frozen core should be **~200 lines** and require **design review** to modify.

### 2. Zero Ceremony for Scripters

> *"Would a Python homelab admin feel comfortable with this?"*

```typescript
// This must always work with no imports beyond mset()
await mset().exec('echo hello world');

// With convention profile loaded, navigation "just works"
await mset().ssh('myhost').exec('uptime');
```

### 3. Provider-Based Everything

> *"The developer can do anything when they express the intent and have a provider."*

Without providers, the developer can only:
- Execute commands on local machine (trace mode)
- Use other providers via `.use()`

To do anything meaningful: **use a provider**.

### 4. Grant Accumulation & Auditing

> *"A regulator can review the full impact with our code and the audit report."*

Every grant assertion, every grant read, every state mutation flows through `AuditedPipeline`. This creates a complete compliance trail.

The type system enforces this: methods are gated by `Gated<G, Req, Method>`, and `.unsafe` exists for explicit bypass only.

### 5. Profile Layering with Intelligent Defaults

```
mset()                    → minimal (default) + convention overlay
mset(profile)             → minimal + convention + profile (additive)
mset(profile1, profile2)  → minimal + convention + merge(profile1, profile2)
mset(profile, { merge })  → custom merge strategy for 100% control
```

**Single Profile (80% case)**: Additive merge. Profile providers concat with base.

**Multiple Profiles (80% case)**: Later profiles override earlier for scalars, concat for arrays.

**Custom Strategy**: Developer provides `(applying: Profile, stack: Profile[]) => MergeStrategy`.

### 6. Mode Elevation Per-Step

> *"Trace by default. Real execution requires explicit promotion."*

```typescript
mset()                           // trace mode
    .ssh('host1')                // traced
    .promoteToReal()             // switch to real
    .exec('dangerous-command')   // real execution
    .promoteToMock()             // switch to mock
    .exec('test-command');       // mocked
```

---

## Architecture: The Frozen Core

### ChainCore Kernel (~200 lines)

```typescript
/**
 * @frozen DO NOT ADD METHODS
 * 
 * ChainCore is the immutable kernel. All functionality beyond this
 * must be added via providers. This is intentional - we want to make
 * it "feel wrong" to add methods here.
 */
export class ChainCore<G extends Grant = never> implements PromiseLike<ChainExecResult> {
    protected readonly state: ChainState;

    // ==========================================================================
    // Execution (the only behavior in kernel)
    // ==========================================================================
    
    exec(command: string, options?: ExecOptions): Promise<ChainExecResult>;
    execScript(script: string, options?: ExecScriptOptions): Promise<ChainExecResult>;
    
    // ==========================================================================
    // Provider Composition
    // ==========================================================================
    
    use<P, R extends Grant>(provider: ChainProviderFactory<P, R>): ChainCore<G> & P;
    
    // ==========================================================================
    // Grant Management
    // ==========================================================================
    
    assertGrant<NewG extends Grant>(grant: NewG): ChainCore<G | NewG>;
    
    // ==========================================================================
    // Mode Elevation
    // ==========================================================================
    
    promoteToReal(): this;
    promoteToMock(): this;
    promoteTo(mode: ExecutionMode): this;
    
    // ==========================================================================
    // State Access (read-only inspection)
    // ==========================================================================
    
    getState(): ChainState;
    getPipeline(): AuditedPipeline<StateKey>;
    getRuntimeTopology(): RuntimeTopologyState;
    getHistory(): readonly MsetTraceRecord[];
    
    // ==========================================================================
    // Thenable (for await support)
    // ==========================================================================
    
    then<T1, T2>(onFulfilled?, onRejected?): Promise<T1 | T2>;
}
```

### What Lives OUTSIDE the Kernel

Everything else becomes a provider:

| Provider | Methods | Current Location |
|----------|---------|------------------|
| `NavigationProvider` | `ssh()`, `pct()`, `docker()` | chain-builder.ts |
| `VaultProvider` | `vault()`, `getSecret()`, `key()` | chain-builder.ts |
| `SessionProvider` | `session()` | chain-builder.ts |
| `UnsafeProvider` | `unsafe()`, `unsafeChain()` | provider-unsafe |
| `DiagnosticsProvider` | `logs()`, `diagnosticSnapshot()`, `hasCommands()` | chain-builder.ts |
| `FileProvider` | `writeFile()`, `readFile()`, `fileExists()` | chain-builder.ts |
| `WaitProvider` | `waitFor()` | chain-builder.ts |
| `ServiceProvider` | `service().status()`, etc. | chain-builder.ts |
| `RebootProvider` | `rebootAndWait()` | chain-builder.ts |

### Profile System

```typescript
// Profile definition
interface MsetProfile {
    name: string;
    mode: ExecutionMode;
    topology?: TopologySchema;
    providers: ChainProviderFactory[];
    
    // Grant requirements baked into profile
    grants?: Grant[];
}

// Built-in profiles
export const minimalProfile: MsetProfile = {
    name: 'minimal',
    mode: 'trace',
    providers: [], // Nothing! Pure kernel.
};

export const powerProfile: MsetProfile = {
    name: 'power',
    mode: 'trace', // Still trace by default
    providers: [
        NavigationProvider,
        VaultProvider,
        SessionProvider,
        DiagnosticsProvider,
        FileProvider,
        UnsafeProvider,
    ],
};
```

### Convention Loading

```typescript
// mset.config.ts (convention location)
import { defineProfile, powerProfile } from '@mset/client-fluent';
import { MyCustomProvider } from './providers';

export default defineProfile({
    extends: powerProfile,
    topology: {
        hosts: {
            'proxmox-1': { networks: ['tailnet'] },
            'proxmox-2': { networks: ['tailnet'] },
        },
    },
    providers: [
        ...powerProfile.providers,
        MyCustomProvider,
    ],
});
```

---

## Lessons Learned: Semantic Gap Analysis (2026-01-08)

> [!CAUTION]
> The deleted `NavigationChain` contained **critical semantic enforcement** that
> `FluentChainBuilder` completely bypasses. We must restore these, not build from scratch.

### What The Deleted Files Had (That FluentChainBuilder Lacks)

| Mechanism | Purpose | FluentChainBuilder |
|-----------|---------|-------------------|
| `validateNavigation()` | Runtime: block ssh/pct/docker without topology OR unsafeScope | ❌ Not present |
| `consumeUnsafeScope()` | After 'next' navigation, reset to 'none' | ❌ Never called |
| `TypedNavigationChain` | Compile-time: `ssh()` returns `never` if no hosts in schema | ❌ Uses `ssh(host: string)` |

### The Infrastructure Exists — FluentChainBuilder Just Ignores It

```typescript
// ChainState has these fields:
readonly unsafeScope: UnsafeScope;  // 'none' | 'next' | 'chain'
readonly profile: MsetProfile;      // has .topology

// And this function exists:
export function consumeUnsafeScope(state: ChainState): ChainState;

// But FluentChainBuilder NEVER USES THEM!
```

### Why The First 'Extension' Attempt Failed

1. **API Drift**: Executor interfaces changed (`timeout` → `timeoutMs`, etc.)
2. **Type Incompatibility**: ChainCore returns `Promise<ChainExecResult>`, FluentChainBuilder returns `ExecThenable`
3. **Missing Exports**: ChainCore imports types not exported from `types.ts`
4. **Stale hop structure**: ChainCore's `buildHopsFromChain()` uses wrong format

### Revised Conclusion

**The deleted files had correct DESIGN but stale IMPLEMENTATION.**

- `ChainCore` design: ✅ Correct (frozen kernel)
- `NavigationChain` design: ✅ Correct (topology/unsafe gating)
- `TypedNavigationChain` design: ✅ Correct (compile-time host validation)
- Type errors: ❌ API drift (fixable)

**We must restore and fix these files, NOT build from FluentChainBuilder's broken patterns.**

---

## Revised Phase 1: Restore and Fix Deleted Files

**Goal**: Restore deleted ChainCore/NavigationChain, fix type errors, verify semantics.

| Step | Action | Verification |
|------|--------|--------------|
| 1.1 | Restore `chain-core.ts` from git (`HEAD^`) | File restored |
| 1.2 | Restore `navigation.ts` from git (`HEAD^`) | File restored |
| 1.3 | Fix API drift errors (timeout → timeoutMs, etc.) | TypeScript builds |
| 1.4 | Export missing types from `types.ts` | TypeScript builds |
| 1.5 | Fix hop structure to match current executor API | TypeScript builds |
| 1.6 | Mark FluentChainBuilder `@deprecated` | Comment added |
| 1.7 | Create shim: `FluentChainBuilder extends ChainCore` | All tests pass |
| 1.8 | Verify `validateNavigation()` is called on ssh/pct/docker | Tests pass |

**Success Criteria**:
- ChainCore compiles without errors
- NavigationChain compiles without errors  
- All 108 existing tests pass
- FluentChainBuilder is deprecated and extends ChainCore
- Semantic enforcement restored: `validateNavigation()`, `consumeUnsafeScope()`

### Phase 2: Extract Default Providers

**Goal**: Move functionality from FluentChainBuilder to providers.

| Step | Provider | Methods Extracted |
|------|----------|-------------------|
| 2.1 | `NavigationProvider` | `ssh()`, `pct()`, `docker()`, topology updates |
| 2.2 | `VaultProvider` | `vault()`, `getSecret()`, secret resolution |
| 2.3 | `SessionProvider` | `session()`, `wrapCommandWithSession()` |
| 2.4 | `DiagnosticsProvider` | `logs()`, `diagnosticSnapshot()`, `hasCommands()` |
| 2.5 | `FileProvider` | `writeFile()`, `readFile()`, `appendFile()`, `fileExists()` |
| 2.6 | `WaitProvider` | `waitFor()` |
| 2.7 | `ServiceProvider` | `service().*` |
| 2.8 | `RebootProvider` | `rebootAndWait()` |
| 2.9 | `StreamProvider` | `execStream()` |

**Per-Provider Process** (TDD):
1. Create provider package with failing test (red)
2. Implement provider (green)
3. Add to default profile
4. Commit
5. Delete method from FluentChainBuilder
6. Verify no regressions
7. Commit

### Phase 3: Profile System & Convention Loading

**Goal**: Implement full profile layering.

| Step | Action |
|------|--------|
| 3.1 | Implement `loadConventionProfile()` |
| 3.2 | Implement profile merge strategies |
| 3.3 | Update `mset()` signature for multi-profile |
| 3.4 | Create `defineProfile()` helper |
| 3.5 | Add `pnpm mset:scaffold profile` command |

### Phase 4: Deprecation & Clean Break

**Goal**: Remove all legacy code.

| Step | Action |
|------|--------|
| 4.1 | Mark FluentChainBuilder as `@deprecated` |
| 4.2 | Update all examples to new pattern |
| 4.3 | Run full test suite |
| 4.4 | Delete FluentChainBuilder class |
| 4.5 | Delete dead `core/chain-core.ts` (old) |
| 4.6 | Delete dead `core/navigation.ts` |
| 4.7 | Update documentation |

### Phase 5: Audit Documentation

**Goal**: Ensure all documentation reflects reality.

| Document | Action |
|----------|--------|
| `architecture-audit.md` | Update to reflect completed state |
| `fluent-chain-builder-migration-plan.md` | Mark truly complete or archive |
| `README.md` | Verify examples work |
| `ONBOARDING.md` | Update learning path |
| `core-concepts.md` | Reflect frozen kernel design |

---

## Verification Strategy

### Automated Tests

```bash
# All existing tests must pass at every phase
pnpm test

# Specific package tests
pnpm --filter @mset/client-fluent test
pnpm --filter @mset/grants test
```

### Type-Level Tests

The grant system already has type-level tests in `topology-gating.test.ts`. Additional tests needed:

```typescript
// Verify provider methods are gated correctly
// @ts-expect-error - ssh not available on minimal profile
mset().ssh('host');

// Works with NavigationProvider
mset().use(NavigationProvider).ssh('host');

// Works with power profile (NavigationProvider included)
mset(powerProfile).ssh('host');
```

### Manual Verification Checklist

- [ ] `mset().exec('echo hello')` works (minimal profile)
- [ ] `mset().ssh('host').exec('uptime')` fails without provider
- [ ] `mset(powerProfile).ssh('host').exec('uptime')` works
- [ ] Convention loading from `mset.config.ts` works
- [ ] Mode elevation preserved: `promoteToReal()`, `promoteToMock()`
- [ ] Grant gating: unsatisfied methods hidden, accessible via `.unsafe`
- [ ] Audit pipeline records all grant assertions and reads

---

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Breaking existing tests | Extend ChainCore instead of replacing |
| Type inference breaks | Careful generics, extensive type tests |
| Performance regression | Proxy overhead is negligible for infra ops |
| Feature parity gaps | Extract providers one at a time with tests |

---

## Success Metrics

| Metric | Target | Current |
|--------|--------|---------|
| ChainCore size | ≤ 250 lines | N/A (new) |
| FluentChainBuilder size | 0 (deleted) | 1,554 |
| Dead code in core/ | 0 | ~661 lines |
| Test pass rate | 100% | 100% |
| Documentation accuracy | All claims verified | Multiple inaccuracies |

---

## Timeline Estimate

| Phase | Effort | Dependencies |
|-------|--------|--------------|
| Phase 1 (Kernel) | 4-6 hours | None |
| Phase 2 (Providers) | 8-12 hours | Phase 1 |
| Phase 3 (Profiles) | 4-6 hours | Phase 2 |
| Phase 4 (Cleanup) | 2-3 hours | Phase 3 |
| Phase 5 (Docs) | 2-3 hours | Phase 4 |
| **Total** | **20-30 hours** | |

---

## Appendix: Grant Flow Diagram

```
┌────────────────────────────────────────────────────────────────────────────┐
│                           Developer Intent                                  │
└────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────────┐
│  mset(profile?)                                                             │
│  ├── Load minimal profile (default)                                        │
│  ├── Load convention profile (mset.config.ts)                              │
│  └── Merge parameter profile(s)                                            │
└────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────────┐
│  ChainCore<G>                                                               │
│  ├── exec(), execScript() — Execution primitives                           │
│  ├── use(Provider) — Compose capabilities                                  │
│  ├── assertGrant(grant) — Accumulate G                                     │
│  └── promoteTo(mode) — Elevate execution mode                              │
└────────────────────────────────────────────────────────────────────────────┘
                                    │
                    ┌───────────────┼───────────────┐
                    ▼               ▼               ▼
            ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
            │NavigationPrv│ │  VaultPrv   │ │DiagnosticPrv│
            │  ssh()      │ │  vault()    │ │  logs()     │
            │  pct()      │ │  getSecret()│ │  snapshot() │
            │  docker()   │ │             │ │             │
            └─────────────┘ └─────────────┘ └─────────────┘
                    │               │               │
                    └───────────────┼───────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────────┐
│  Grant Gating (Type-Level)                                                  │
│  ├── Satisfied methods: visible at top level                              │
│  ├── Unsatisfied methods: hidden, available via .unsafe                   │
│  └── All access flows through AuditedPipeline                             │
└────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────────┐
│  Audit Trail (Enterprise)                                                   │
│  ├── VALUE_SET: grant asserted, secret resolved, state changed            │
│  ├── VALUE_READ: grant checked, secret accessed, state read               │
│  └── Exportable for compliance (SOC2, HIPAA, etc.)                        │
└────────────────────────────────────────────────────────────────────────────┘
```

---

## Complete Migration Plan: FluentChainBuilder → ChainCore

> **Goal**: Delete FluentChainBuilder entirely by delegating all methods to ChainCore/NavigationChain.

### Current vs Target State

```
CURRENT:
FluentChainBuilder (1,567 lines) ← Active, still used
    ↓ NOT delegating to:
ChainCore (411 lines) ← Exists, NOT integrated

TARGET:
mset() → NavigationChain (with providers)
    ↑ extends
ChainCore (frozen kernel)
FluentChainBuilder ← DELETED
```

### Phase 1: Delegation Foundation (8 steps)

| Step | Change | Verification |
|------|--------|--------------|
| 1.1 | Add `private core: ChainCore` field | Build passes |
| 1.2 | Initialize `core` in constructor from state | Build passes |
| 1.3 | Delegate `getContext()` → `core.getContext()` | Tests pass |
| 1.4 | Delegate `getHost()` → `core.getHost()` | Tests pass |
| 1.5 | Delegate `getHistory()` → `core.getHistory()` | Tests pass |
| 1.6 | Delegate `getRuntimeTopology()` → `core.getRuntimeTopology()` | Tests pass |
| 1.7 | Delegate `getCoreState()` → `core.getState()` | Tests pass |
| 1.8 | **Commit**: "refactor: delegate state accessors to ChainCore" | All 108 tests |

### Phase 2: Mode & Grant Methods (8 steps)

| Step | Method | Change |
|------|--------|--------|
| 2.1 | `promoteToReal()` | Delegate → `core.promoteToReal()` |
| 2.2 | `promoteToMock()` | Delegate → `core.promoteToMock()` |
| 2.3 | `promoteTo(mode)` | Delegate → `core.promoteTo(mode)` |
| 2.4 | `assertGrant(grant)` | Delegate → `core.assertGrant(grant)` |
| 2.5 | `resolveMode()` | Keep (private helper) |
| 2.6 | `withMode()` | Keep (private helper) |
| 2.7 | Remove duplicated implementations | Tests pass |
| 2.8 | **Commit**: "refactor: delegate mode/grant to ChainCore" | All 108 tests |

### Phase 3: Navigation (10 steps) ⚠️ CRITICAL

> This phase introduces semantic enforcement (validateNavigation, consumeUnsafeScope).

| Step | Change | Impact |
|------|--------|--------|
| 3.1 | Add `private nav: NavigationChain` field | Build |
| 3.2 | Initialize `nav` in constructor | Build |
| 3.3 | Delegate `ssh()` → `nav.ssh()` | **Adds validateNavigation!** |
| 3.4 | Delegate `pct()` → `nav.pct()` | **Adds validateNavigation!** |
| 3.5 | Delegate `docker()` → `nav.docker()` | **Adds validateNavigation!** |
| 3.6 | Delegate `session()` → `nav.session()` | Tests pass |
| 3.7 | Delegate `vault()` → `nav.vault()` | Tests pass |
| 3.8 | Verify `consumeUnsafeScope()` is called | Manual check |
| 3.9 | **Commit**: "feat: delegate navigation to NavigationChain" | Tests pass |
| 3.10 | Update tests expecting no validation | Fix any failures |

### Phase 4: Execution (10 steps)

| Step | Method | Change |
|------|--------|--------|
| 4.1 | `exec()` | Delegate → `core.exec()` |
| 4.2 | `execScript()` | Delegate → `core.execScript()` |
| 4.3 | `execStream()` | Delegate → `core.execStream()` |
| 4.4 | `executeWithMode()` | Keep initially (complex) |
| 4.5 | `formatResult()` | Keep initially (complex) |
| 4.6 | `wrapCommandWithSession()` | Move to ChainCore |
| 4.7 | `resolveChainSecrets()` | Move to ChainCore |
| 4.8 | `buildHopsFromChain()` | Remove from FCB (exists in both) |
| 4.9 | **Commit**: "refactor: delegate execution to ChainCore" | Tests pass |
| 4.10 | Run full test suite | 108 tests pass |

### Phase 5: Provider System (6 steps)

| Step | Method | Change |
|------|--------|--------|
| 5.1 | `use()` | Delegate → `core.use()` |
| 5.2 | `then()` | Delegate → `core.then()` |
| 5.3 | `getSecret()` | Move to provider or core |
| 5.4 | `tryResolveKeySecret()` | Move to core |
| 5.5 | `recordTrace()` | Move to core |
| 5.6 | **Commit**: "refactor: delegate providers to ChainCore" | Tests pass |

### Phase 6: Clean Break (5 steps)

| Step | Action | Verification |
|------|--------|--------------|
| 6.1 | Create `mset()` factory using NavigationChain directly | New entry point works |
| 6.2 | Update all imports in tests to use new factory | Tests use new path |
| 6.3 | Verify all 108+ tests pass with new implementation | Full test run |
| 6.4 | **Delete FluentChainBuilder class** | Build passes |
| 6.5 | **Final Commit**: "feat!: delete FluentChainBuilder" | 🎉 |

### Method Inventory Summary

**Must Delegate (27 methods):**
- State Access: getContext, getHost, getHistory, getRuntimeTopology, getCoreState
- Mode/Grant: promoteToReal, promoteToMock, promoteTo, assertGrant
- Navigation: ssh, pct, docker, session, vault
- Execution: exec, execScript, execStream, writeFile, readFile, waitFor
- Provider: use, then, getSecret

**Private/Internal (keep until Phase 6):**
- Factory: constructor, create, fromState
- Helpers: withUpdatedState, withMode, resolveMode, recordTrace
- Complex: executeWithMode, formatResult, resolveChainSecrets

### TDD Cycle Per Step

1. **Red**: Identify test that will verify delegation
2. **Commit**: "test: red - [step]"
3. **Green**: Implement delegation
4. **Commit**: "refactor: green - [step]"
5. **Verify**: All 108 tests pass
6. **Commit**: "test: verify - [step]"

### Estimated Effort

| Phase | Time | Steps |
|-------|------|-------|
| Phase 1 | 1-2 hours | 8 |
| Phase 2 | 1 hour | 8 |
| Phase 3 | 2-3 hours | 10 (critical) |
| Phase 4 | 2-3 hours | 10 |
| Phase 5 | 1-2 hours | 6 |
| Phase 6 | 1 hour | 5 |
| **Total** | **8-12 hours** | **47 steps** |

---

## See Also

- [Repository Evolution Audit](../../.gemini/antigravity/brain/bdc7a1b1-0090-4b10-8787-174053e818c0/repository-evolution-audit.md) — Findings that led to this plan
- [Pit of Success Philosophy](../philosophy/pit_of_success.md) — Guiding principles
- [Grant Enforcement Architecture](../architecture/grant-enforcement.md) — Type system details
- [Progressive Enhancement](../philosophy/progressive-enhancement.md) — Complexity layering
