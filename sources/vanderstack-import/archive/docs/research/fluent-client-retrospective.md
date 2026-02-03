# Fluent Client Migration Retrospective

> **Purpose**: Establish foundational understanding by cataloging the failures and learnings from multiple migration attempts.
> **Scope**: Sessions from Gap Analysis (2026-01-06) through current (2026-01-08)

---

## Session Chronology

Based on conversation metadata and transcript review, the sessions occurred in this order:

| # | Session ID | Session | Created | Summary |
|---|------------|---------|---------|---------|
| 1 | `e3e9935a-c401-41af-b9ce-cbdbae6053c4` | **Orchestrate Gap Analysis Fleet** | 2026-01-06T16:38 | Distributed archaeology effort with 93 corpus documents, 90 semantic tags |
| 2 | `21262178-d801-43b4-87ac-ceb7c5497646` | **Enhancing Fluent API Features** | 2026-01-07T00:17 | Added `relay()`, `deploy()`, progress callbacks, retry logic, error factories |
| 3 | `c3d4f85c-8713-4d1c-b400-33c85e46f919` | **Refactor Core Architecture** | 2026-01-07T17:30 | Extracted `TransferProvider` and `DeploymentProvider`, unified error factory |
| 4 | `7c7f8c93-38ed-4775-8903-157e3a94b48e` | **Refactor FluentChainBuilder Strategy** | 2026-01-07T20:19 | Created ESLint plugin, scaffold CLI, profile system, topology gating, 15-step migration plan |
| 5 | `27c5dd6d-bfbc-481b-a1ac-cbf29914e959` | **Per-Method Grant Requirements** | 2026-01-08T06:57 | Implemented `Gated<G,R,M>` type helpers, `SplitAPI`, `.unsafe` proxy for per-method grants |
| 6 | `bdc7a1b1-0090-4b10-8787-174053e818c0` | **ExecProvider Migration Progress** | 2026-01-08T17:28 | Restored ChainCore/NavigationChain from git, created `@mset/provider-exec`, unified `use()`, marked FCB deprecated |
| 7 | `5c92cf94-f68a-411e-a468-efba33fb340a` | **ChainCore Migration Refactor** | 2026-01-08T23:20 | Summary session documenting migration state |
| 8 | `26c9f8a2-958a-4b07-8d89-b54980c379b1` | **Analyzing ExecProvider Deviations** | 2026-01-08T22:24 | Identified ExecProvider vs frozen kernel conflicts, analyzed semantic enforcement gaps |

### Session 4 Deep Dive: Refactor FluentChainBuilder Strategy (3532 lines)

This was the most substantive design session. Key topics covered:

1. **Documentation Improvement** — Created `discovery-framework.md` for evaluation criteria
2. **Architectural Evaluation** — Identified FluentChainBuilder as "God class" at 1,500+ lines
3. **ESLint Plugin** — Created `@mset/eslint-plugin` with rules for:
   - `prefer-diagnostic-error` — Warns when throwing plain Error instead of AgentDiagnosticError
   - `prefer-telemetry` — Warns when using console.log instead of @mset/telemetry
   - `no-direct-chain-core-import` — Blocks direct imports from chain-builder.ts
4. **Provider Scaffold CLI** — `pnpm mset:scaffold provider <Name>`
5. **Profile System Design** — Extensive discussion on profile layering:
   - Convention profile auto-discovery via `mset.config.ts`
   - Profile merging strategies (additive vs override)
   - Environment variable overrides (`MSET_MODE`)
6. **Topology Type Safety** — Created `EmptyTopology`, `PermissiveTopology`, `HasHosts<T>` utilities
7. **Unified mset()** — Merged `typedMset<T>()` into `mset<T?>()` with optional type parameter
8. **ChainState Architecture** — Defined immutable `ChainState` interface with `UnsafeScope`
9. **Core Modules** — Created `core/chain-state.ts`, `core/chain-core.ts`, `core/navigation.ts`

**Key User Ethos from Session 4:**
> "the fluentchainbuilder, or any other single god object is the focus of the developers intentions... I'm wondering how we can change the design of the system... that it seems to the developer that it would be more convoluted and challenging to try to extend the chain builder incorrectly than to use the pattern we design instead"

### Session 6 Deep Dive: ExecProvider Migration Progress (2493 lines)

This session discovered critical gaps and made significant progress:

1. **ChainCore/NavigationChain Deleted Then Restored** — Files were deleted (719 lines), then restored from git when semantic enforcement was discovered
2. **Semantic Enforcement Discovery** — The deleted files had:
   - `validateNavigation()` — Runtime check for topology OR unsafeScope
   - `consumeUnsafeScope()` — Resets 'next' unsafe back to 'none' after navigation
   - `TypedNavigationChain` — Compile-time host validation via type constraints
3. **30 Type Errors Fixed** — API drift corrections (`timeout` → `timeoutMs`, hop structure, etc.)
4. **use() Unification** — FluentChainBuilder.use() now delegates to `_core._useArray()`
5. **ExecProvider Created** — `@mset/provider-exec` with ExecThenable pattern
6. **ExecThenable Gap Identified** — Missing: rich ChainExecResult, secret resolution, per-step mode handling, timing metadata

---

## Pattern of Failure: The Migration Attempts

### Attempt 1: Direct Extension (Session 4)
**Approach**: Make `FluentChainBuilder` extend `ChainCore`

**What Happened**:
- ChainCore had 17+ type errors accumulated from API drift
- Method signature conflicts (`then()`, `exec()`, `formatResult()`)
- Mode semantics mismatch (`currentMode` vs resolved `mode`)

**Outcome**: Reverted. ChainCore was declared "dead code" and deleted.

---

### Attempt 2: Field-by-Field Getter Migration (Session 5)
**Approach**: Replace legacy field declarations with getters reading from `_coreState`

**What Worked**:
- `secrets` → getter ✅
- `context` → getter ✅
- `sessionState` → getter ✅
- `runtimeTopology` → getter ✅

**What Failed**:
- `currentMode` → **Different semantics** (unresolved vs resolved mode)
- `traceRecords` → **Mutated by push()**, can't be readonly getter
- `options` → Too many usages, high risk
- `secretProvider` → Too many usages

**Outcome**: Partial success. ~4 fields migrated, ~5 blocked.

---

### Attempt 3: Build ChainCore from Ground Up (Session 6)
**Approach**: Create new "frozen kernel" ChainCore that FluentChainBuilder shims to

**Discovery**: The **deleted** ChainCore/NavigationChain had **critical semantic enforcement** that FluentChainBuilder violates:
- `validateNavigation()` — checks topology OR unsafeScope
- `consumeUnsafeScope()` — resets unsafe after each navigation
- `TypedNavigationChain` — compile-time host validation

**Outcome**: Files restored from git. ChainCore marked as needing remediation.

---

### Attempt 4: ExecProvider as Primary (Session 6-8)
**Approach**: Extract `exec()` to `ExecProvider`, make ChainCore exec-free

**Core Ethos** (User directive, verbatim):
> "I want to make it 'feel wrong' to try to recreate the god object paradigm by establishing this as part of the 'frozen core'. Navigation being a provider sounds like a great approach, in my mind the dev starts with the min profile which is basically the trace executor on their local assumed linux platform with no topology and no secrets... and in order for the dev to do anything meaningful they must use a provider."

**Commits Made (6 total during Session 6):**

| # | Commit | Description |
|---|--------|-------------|
| 1 | `fe6bb39` | Added `_core: ChainCore` field to FluentChainBuilder |
| 2 | `06ce8bb` | Delegated `getCoreState()`, `getHistory()`, `getRuntimeTopology()` |
| 3 | `008282e` | ChainCore `use()` upgraded to grant-aware (UseSingle/UseTwo/UseThree) |
| 4 | `6a8e218` | **use() unified** — FCB delegates to `_core._useArray()` |
| 5 | `fe2ff55` | **@mset/provider-exec created** — ExecProvider with exec/execScript |
| 6 | `05ab905` | Updated remediation doc with ExecThenable gap analysis |

**What Actually Happened**:
- ExecProvider created but became **thin wrapper** around ChainExecutor.exec()
- Architecture inverted — exec logic stayed in kernel (ChainCore still has exec())
- ChainExecutor interface only exposes 3 methods (exec/getContext/getHost)
- No access to: secrets, mode, topology, pipeline, unsafe scope

**ExecThenable Feature Parity Gap (Identified):**

| Feature | FCB Has | ExecProvider | Gap |
|---------|---------|--------------|-----|
| Chainable `.exec().exec()` | ✅ | ✅ | None |
| Returns rich `ChainExecResult` | ✅ | ❌ Simple | **Missing** |
| Secret resolution | ✅ | ❌ | **Missing** |
| Per-step mode handling | ✅ | ❌ | **Missing** |
| Multi-line auto-encoding | ✅ | ✅ | None |
| Timing metadata | ✅ | ❌ | **Missing** |

**Outcome**: ExecProvider feature parity gaps identified. Architecture violates frozen kernel ethos (exec is in ChainCore, not provider).

---

## Root Causes Identified

### 1. **API Drift**
The ChainCore/NavigationChain files were not maintained alongside FluentChainBuilder evolution:
- `timeout` → `timeoutMs`
- `Date` → `number` for timestamps
- `ChainStep.type` → `ChainStep.method`
- Missing exports (`ChainStep`, `ISecretProvider`)

### 2. **Impoverished Provider Interface**
`ChainExecutor` gives providers only 3 methods:
```typescript
interface ChainExecutor {
  exec(cmd: string, opts?: ExecOptions): Promise<ChainExecResult>;
  getContext(): Promise<IContext>;
  getHost(): string;
}
```

Providers need but can't access:
- `secretProvider` / `getSecret()`
- `currentMode` / `resolveMode()`
- `runtimeTopology`
- `pipeline` (for auditing)
- `unsafeScope`
- `trace records`

### 3. **Semantic Enforcement Bypassed**
FluentChainBuilder's `ssh()`, `pct()`, `docker()` methods:
- Don't call `validateNavigation()`
- Don't call `consumeUnsafeScope()`
- Don't check topology grants
- Allow navigation regardless of profile configuration

### 4. **God Class Gravity**
Every enhancement gets added to FluentChainBuilder because:
- It's "where things work"
- Providers feel limited (impoverished interface)
- No friction to just add another method

---

## User Ethos Requirements (Preserved Verbatim)

### On Profile Layering
> "The profile integration is critical, it is the 'primary' intended mechanism of using the client. Its most meaningful usage the developer will need a dozen or more providers or other 'batteries' features and this is the alias mechanism intended to allow the developer to create re-usable 'packages' or 'runbooks' of capabilities."

### On Profile Merging Strategy
> "our intelligent default is minimal but limiting to just that is a bad dev experience so we also have a convention mechanism to apply the convention as our default. when the user passes one or more profiles as arguments we should have an intelligent default behavior which works for the 80% case when one is passed and an intelligent default for the 80% case where many are passed"

### On Frozen Kernel
> "I want to make it 'feel wrong' to try to recreate the god object paradigm... in order for the dev to do anything meaningful they must use a provider."

### On ChainCore as Kernel
> "yes i would like to have chain core as a kernel, i want to make it 'feel wrong' to try to recreate the god object paradigm by establishing this as part of the 'frozen core'"

### On ExecProvider
> "Is it possible that maybe even the EXEC functionality should come from a provider, but that that provider should be a default as part of the minimum provider profile. And that way the exec logic doesn't have to pollute the core."

### On Mode Elevation
> "We used to have an elevation mechanism for the mode to move between trace and mock per chain member, has that been preserved?"
→ Yes, `promoteToReal()`, `promoteToMock()`, `promoteTo()` exist but need to be refactored into the frozen kernel.

### On Clean Break
> "I want this to result in a clean break migration where by the end the old paradigm is completely removed so we don't have anything which may lead astray to create a new god class."

### On TDD Cycle (From User Rules)
> "Development shall follow this TDD cycle: red test(s) -> commit to git -> green -> commit to git -> rollback procedure red tests -> commit to git -> rollback green -> commit to git -> apply green state -> commit to git -> iterate"

### On Convention Loading
> "the developer will always need to import mset in order to call mset(), but i would prefer the developer always import mset from client-fluent, the client-fluent should use the default profile of minimal and also the default profile of convensionProfile and convensionProfile will abstract any requirements for discovery of the developers customization"

### On Unsafe Provider and Grants
> "because we have an unsafe provider i believe promoteTo, and assertGrant can be captured as provider features and dont need to be part of the core, my gut tells me then could also be a provider feature, my main concern is surrounding use, the use function drives much of the type system safety"

## What We Know Works

| Component | Status |
|-----------|--------|
| **ChainState** | ✅ Correct immutable state container |
| **Grant System** | ✅ `Gated<G,R,M>`, `SplitAPI`, `.unsafe` proxy |
| **Profile System** | ✅ `configure()` with profile stacking |
| **consumeUnsafeScope()** | ✅ In ChainState, just not called |
| **Mode Elevation** | ✅ `promoteTo()` family exists |
| **Provider Extraction** | ✅ DiagnosticsProvider, SystemProvider, FsProvider, ExecProvider |
| **Scaffold CLI** | ✅ `pnpm mset:scaffold provider <Name>` |

---

## What Needs to Be Fixed

1. **ChainCore API Drift** — Fix the 17+ type errors (mostly naming/signature fixes)
2. **ChainExecutor Interface** — Expand to expose secrets, mode, topology, pipeline
3. **NavigationChain Wiring** — Wire `validateNavigation()` and `consumeUnsafeScope()` into FCB shim
4. **ExecProvider Feature Parity** — Move exec logic OUT of kernel, INTO ExecProvider:
   - Rich `ChainExecResult` returns
   - Secret resolution
   - Per-step mode handling
   - Timing metadata
   - Trace recording
5. **FluentChainBuilder Decomposition** — Remaining fields to migrate:
   - `currentMode` (needs semantic alignment)
   - `traceRecords` (needs mutable accessor)
   - `options` (17 usages)
   - `secretProvider` (15 usages)
   - `steps` (10 usages)

---

## Decisions Confirmed (2026-01-08)

| Question | Decision |
|----------|----------|
| Should ChainCore have exec at all? | **NO** — ExecProvider provides exec |
| Should kernel have navigation methods? | **NO** — NavigationProvider provides ssh/pct/docker |
| What interface do providers get? | **Full IContext** — not impoverished ChainExecutor |
| Convention loading: auto-discover or import? | **Import-from-config** — current design is clean and extensible |

### Kernel Surface (From Transcript Line 1664)

User's stated design:
> "because we have an unsafe provider i believe promoteTo, and assertGrant can be captured as provider features and dont need to be part of the core, my gut tells me then could also be a provider feature, my main concern is surrounding use"

**Kernel MUST have:**
- `use()` — provider composition (drives type system safety)
- `getState()` — state inspection (via ChainState)
- Profile binding — `mset(profile)` configuration

**Kernel MAY NOT need (can be providers):**
- `assertGrant()` — could be a GrantProvider feature
- `promoteTo()` / `promoteToReal()` / `promoteToMock()` — could be a ModeProvider feature
- `then()` — could be a ThenableProvider feature (user: "my gut tells me then could also be a provider feature")

**Open Design Question:**
How minimal can the kernel be while still enabling type-safe `use()` composition? The user's vision suggests exploring whether ONLY `use()` + `getState()` + profile binding is sufficient.

---

## Ready for Next Phase: Frozen Kernel Design

The retrospective is complete. We now have:

1. ✅ **Clear failure patterns** — Why 4 migration attempts failed
2. ✅ **Root causes identified** — API drift, impoverished interface, semantic bypass, god class gravity
3. ✅ **User ethos preserved** — Verbatim requirements from transcripts
4. ✅ **Stable foundation mapped** — IContext, grants, profiles already work
5. ✅ **Architecture confirmed** — Kernel owns IContext, providers provide all functionality
6. ✅ **Profile mechanism understood** — configure() + mset.config.ts convention

---

## Cross-Reference: The Existing Stable Foundation

> **Key insight**: The core packages (`@mset/core/*`) are already stable and follow the correct patterns. The fluent kernel should be built **ON TOP OF** this foundation, not parallel to it.

### What Already Exists in `@mset/core/context`

```typescript
interface IContext<G extends Grant> {
  // ✅ Grant assertion (the "earn your way in" pattern)
  claim<R extends Grant>(grant: R): Promise<IContext<G | R>>;
  
  // ✅ Provider composition
  use<API, Req extends Grant>(provider: IProvider<API, Req>): Has<G, Req> extends true ? API : never;
  
  // ✅ Spawn with grant propagation
  spawn<New extends Grant>(options: SpawnOptions<New>): IContext<G | New>;
  spawn(nodeId: string): Promise<IContext<G | Grant>>;  // via TopologyExtension
  
  // ✅ Secret resolution (type-constrained to declared SecGrants)
  getSecret<K extends SecretKeysFor<G>>(key: K): Promise<string>;
  
  // ✅ Extension system for pluggable features
  extend(extension: IContextExtension): this;
  
  // ✅ Visitor pattern for audit/observability
  registerVisitor(visitor: Observer): this;
  
  // ✅ Introspection (topology, capabilities, secrets, platforms)
  readonly topology: readonly string[];
  readonly capabilities: readonly string[];
  readonly secrets: readonly string[];
}
```

### What Already Exists in `@mset/core/grants`

```typescript
// ✅ Type-level grant helpers (COMPLETE)
Has<G, Req>              // Does G satisfy Req?
Gated<G, Req, Method>    // Method visible only if Has<G, Req>
SplitAPI<API, G>         // Split API into satisfied + .unsafe
SecretKeysFor<G>         // Extract allowed secret keys from grants

// ✅ Grant factories (COMPLETE)
capGrant('execute'), secGrant('SSH_KEY'), platGrant('linux'), topoGrant('host'), netGrant('tailscale')
```

### What Already Exists in `@mset/contrib`

```typescript
// ✅ Provider builder pattern (COMPLETE)
defineProvider('name')
  .requires(capGrant('execute'), secGrant('SSH_KEY'))
  .withAutoMock()
  .withReal((ctx, config) => ({ /* API */ }))
  .build()
```

### What's Already Working in `client-fluent/src/core/`

| File | Purpose | Status |
|------|---------|--------|
| `chain-state.ts` | Immutable state container | ✅ SOLID |
| `chain-core.ts` | Core with exec + use | ⚠️ **Violates frozen kernel (exec is here)** |
| `navigation.ts` | NavigationChain with validateNavigation | ✅ Has correct semantics, not wired |
| `result-factory.ts` | Creates ChainExecResult | ✅ SOLID |

---

## The Path Forward: Build on IContext, Not Parallel

### Current Problem
```
                  ┌─────────────────────────────────────┐
                  │        FluentChainBuilder           │
                  │  (1500+ lines, duplicates IContext) │
                  │                                     │
                  │  - Own state management             │
                  │  - Own grant checking               │
                  │  - Own exec implementation          │
                  │  - Own provider wiring              │
                  │  - Own secret resolution            │
                  └─────────────────────────────────────┘
                             │ 
                             ▼ only uses for
                  ┌─────────────────────────────────────┐
                  │          IContext<Grant>            │
                  │  (stored in ChainState.context)     │
                  └─────────────────────────────────────┘
```

### Correct Architecture
```
                  ┌─────────────────────────────────────┐
                  │      Frozen Fluent Kernel           │
                  │  (State, Providers, Profile)        │
                  │                                     │
                  │  - mset(profile)                    │
                  │  - .use(Provider)                   │
                  │  - assertGrant()                    │
                  │  - getState() / then()              │
                  └───────────────┬─────────────────────┘
                                  │ OWNS
                                  ▼
                  ┌─────────────────────────────────────┐
                  │          IContext<Grant>            │
                  │  (from @mset/context)               │
                  │                                     │
                  │  ✅ All grant tracking              │
                  │  ✅ All secret resolution           │
                  │  ✅ All extension lifecycle         │
                  │  ✅ All visitor notification        │
                  │  ✅ All spawn semantics             │
                  └───────────────┬─────────────────────┘
                                  │
        ┌─────────────────────────┼─────────────────────────┐
        │                         │                         │
        ▼                         ▼                         ▼
┌───────────────┐       ┌───────────────┐       ┌───────────────┐
│ ExecProvider  │       │ NavigationProv│       │ TransferProv  │
│  (exec logic) │       │ (ssh/pct/dock)│       │ (relay/push)  │
│               │       │               │       │               │
│ ✅ From profile│       │ ✅ From profile│       │ ✅ Via .use()  │
└───────────────┘       └───────────────┘       └───────────────┘
```

### What the Frozen Kernel Should Contain

**MUST have:**
1. `ChainState` — immutable state container (already done)
2. `use()` — provider composition (delegates to IContext.use)
3. `assertGrant()` — grant earning (delegates to IContext)
4. `getState()` — state inspection
5. `then()` — thenable interface for await
6. Profile binding — `mset(profile)` configuration

**MUST NOT have:**
- ❌ `exec()` — comes from ExecProvider
- ❌ `ssh()/pct()/docker()` — comes from NavigationProvider
- ❌ `relay()/push()/pull()` — comes from TransferProvider
- ❌ `logs()/service()` — comes from DiagnosticsProvider

### The Profile Layering Mechanism (Already Implemented)

From transcript (ExecProvider Migration Progress):
> "our intelligent default is minimal but limiting to just that is a bad dev experience so we also have a convention mechanism to apply the convention as our default"

```
mset()                    → minimal (default) + convention overlay
mset(profile)             → minimal + convention + profile (additive)
mset(profile1, profile2)  → minimal + convention + merge(profile1, profile2)
```

**What Already Exists in `profiles.ts`:**

```typescript
// configure() - the profile factory that handles layering
export function configure<Schema, Providers>(options: ConfigureOptions) {
    // 1. Resolve base profile (default: minimal)
    const base = options.extends ?? minimalProfile;
    
    // 2. Check for MSET_MODE env var override
    const envMode = process.env?.MSET_MODE;
    
    // 3. Merge with additive strategy
    const resolved = {
        mode: envMode ?? options.mode ?? base.mode,
        providers: options.providers ?? [],
        topology: options.topology,
        // ... vault, telemetry, keyConventions ...
    };
    
    return { profile, config, providers };
}

// Built-in profiles
profile.minimal    // 0 providers, you wire it all
profile.debug      // diagnostic providers
profile.power      // batteries-included scripting
profile.enterprise // full audit + prod protection
profile.test       // mock mode for CI
```

**Convention Loading (via `mset.config.ts`):**

```typescript
// mset.config.ts - Project root convention file
import { configure, profile } from '@mset/client-fluent';
import { TransferProvider } from '@mset/provider-transfer';
import type { HomeTopology } from './types/topology';

// configure() extends a base profile, adds topology + providers
export const mset = configure({
    extends: profile.power,
    topology: {} as HomeTopology,
    providers: [TransferProvider, DeploymentProvider],
});

// Usage - in any script file
import { mset } from '../mset.config';

await mset()
    .use(...mset.providers)  // Wire the providers from config
    .ssh('proxmox-1')        // ✓ Validated against HomeTopology  
    .relay(...)              // ✓ Available from TransferProvider
    .exec('...');
```

**Key Insight: Convention + Minimal = Zero Ceremony**

The convention file IS the mechanism by which the developer escapes the "minimal means nothing" problem without ceremony:

1. Developer creates `mset.config.ts` once (scaffold suggested on first `.unsafe()` use)
2. Developer imports `mset` from their config, not from `@mset/client-fluent`
3. Config binds: topology (compile-time host checking) + providers (available methods)
4. Result: `mset().ssh('host').relay(...)` "just works" with full type safety

### Relationship to ChainExecutor Interface

The impoverished `ChainExecutor` problem is solved by:

1. **Providers get the full `IContext`**, not a limited subset
2. **ChainExecutor is removed** — providers call `ctx.use()` to compose
3. **State access via `getState()`** — returns immutable ChainState snapshot

```typescript
// OLD (impoverished):
interface ChainExecutor {
  exec(cmd: string): Promise<Result>;  // ❌ Only 3 methods
  getContext(): IContext;
  getHost(): string;
}

// NEW (rich via IContext):
// Providers receive full IContext<G> with:
// - ctx.getSecret('key')           ✅ Secret resolution
// - ctx.topology                   ✅ Current location
// - ctx.capabilities               ✅ Available capabilities
// - ctx.getExtension('pipeline')   ✅ Audit pipeline
// - ctx.use(OtherProvider)         ✅ Provider composition
```

---

*This document will be updated as the retrospective continues and decisions are made.*
