# Compressed Summary: ExecProvider Migration Progress

> **Critical code quality audit revealing documentation vs reality discrepancies. Designed 50-step migration plan for God class decommissioning. Created ExecProvider package. Key finding: FluentChainBuilder built parallel to (not on top of) ChainCore architecture.**

---

## Session Metadata

| Field | Value |
|-------|-------|
| **Date** | 2026-01-08 17:28–23:07 UTC |
| **Conversation ID** | `bdc7a1b1-0090-4b10-8787-174053e818c0` |
| **Purpose** | Comprehensive code quality audit, ExecProvider design, migration planning |
| **Outcome** | 50-step migration plan, ExecProvider package created, semantic enforcement gaps identified |
| **Key Metric** | FluentChainBuilder: 1,554 lines (documented target: <500) |

---

## Key Verbatim User Ethos Statements

> *"The profile integration is critical, it is the 'primary' intended mechanism of using the client... the alias mechanism intended to allow the developer to create re-usable 'packages' or 'runbooks' of capabilities so they can quickly iterate through scenarios."*

> *"I want this to result in a clean break migration where by the end the old paradigm is completely removed so we don't have anything which may lead astray to create a new god class."*

> *"I want to make it 'feel wrong' to try to recreate the god object paradigm by establishing this as part of the 'frozen core'."*

> *"In my mind the dev starts with the min profile which is basically the trace executor on their local assumed linux platform with no topology and no secrets, they could exec echo hello world and the trace executor would handle, and in order for the dev to do anything meaningful they must use a provider."*

> *"The use function drives much of the type system safety."*

> *"This all creates the foundation required for full auditing for enterprise and regulated environments where the accumulation of a grant must be audited and the access of that grant must also be audited so that together with our code and the audit report a regulator can review the full impact."*

---

## Critical Documentation vs Reality Gap

| Documented State | Actual State |
|------------------|--------------|
| FluentChainBuilder migration "COMPLETE ✅" | Still **1,554 lines** (God class) |
| ChainCore as "frozen kernel" | ChainCore files exist but have 17+ type errors, **NOT used** |
| Profile integration working | Profile system exists but **not wired** to ChainCore |
| Target: <500 lines | 3× over target |

**Bottom Line:** FluentChainBuilder does **NOT** extend ChainCore. They are completely parallel implementations.

```
FluentChainBuilder (1,567 lines) ← Active, still used
    ↓ @deprecated but NOT delegating to:
ChainCore (411 lines) ← Restored, NOT used yet
    ↑
NavigationChain (273 lines) ← Restored, NOT used yet
```

---

## Semantic Enforcement Gap (Critical Finding)

The deleted `NavigationChain` had three critical safety mechanisms that FluentChainBuilder completely lacks:

### 1. `validateNavigation()` — Runtime Topology Enforcement

```typescript
// FROM DELETED navigation.ts
protected validateNavigation(operation: string, target: string): void {
    const { unsafeScope, profile } = this.state;
    if (unsafeScope === 'next' || unsafeScope === 'chain') return;
    
    const topologySchema = profile.topology;
    if (!topologySchema) {
        throw new Error(
            `Cannot use ${operation}('${target}') without topology.\n\n` +
            `Options:\n` +
            `  1. Use .unsafe().${operation}('${target}') for one-off access\n` +
            `  2. Create mset.config.ts to define your topology`
        );
    }
}
```

**FluentChainBuilder**: **DOES NOT** have this check. Anyone can call `.ssh('any-host')` without topology or unsafe.

### 2. `consumeUnsafeScope()` — Scope Reset After Navigation

```typescript
// FROM DELETED navigation.ts  
ssh(host: string, options?: SshOptions): NavigationChain {
    this.validateNavigation('ssh', host);
    // CRITICAL: Reset 'next' scope after ONE navigation
    newState = consumeUnsafeScope(newState);
    return new NavigationChain(newState);
}
```

**FluentChainBuilder**: **NEVER** calls `consumeUnsafeScope()`. The function exists in chain-state.ts but isn't used!

### 3. `TypedNavigationChain` — Compile-Time Host Validation

```typescript
// FROM DELETED navigation.ts
export interface TypedNavigationChain<Schema, T> {
    ssh: HostIds<Schema> extends never
        ? never  // No hosts = no ssh method at compile time!
        : <H extends HostIds<Schema>>(host: H) => TypedNavigationChain<Schema, T>;
}
```

**FluentChainBuilder**: Has `ssh(host: string)` accepting any string. No compile-time enforcement.

---

## The `use()` Method Analysis

**ChainCore `use()` (simpler):**
```typescript
use<T extends object>(factory: ChainProviderFactory<T>): this & T;
```
Returns `this & T` — directly merges provider API

**FluentChainBuilder `use()` (grant-aware):**
```typescript
use<P1, R1 extends Grant>(p1: ChainProviderFactory<P1, R1>): UseSingle<this, P1, R1>;
```

Where `UseSingle<Chain, P1, R1>`:
- If `Has<ChainGrants<Chain>, R1>` is true → `Chain & P1`
- Otherwise → `GrantError<R1>` (compile-time error!)

**Key Insight:** FluentChainBuilder's `use()` adds **compile-time grant checking**. This is the heart of the type safety system.

**Resolution:** Upgraded ChainCore's `use()` to match FluentChainBuilder's grant-aware signatures.

---

## ExecProvider Design Decision

### Problem
ChainCore should be frozen/sealed, but `exec()` is essential for batteries-included experience.

### Solution: `@mset/provider-exec`

```
ChainCore (frozen)
├── State management (topology, context, secrets)
├── use() for provider composition
└── NO exec methods

ExecProvider (default in minimal profile)
├── exec() → ExecThenable
├── execScript() → ExecThenable
├── execStream() → AsyncGenerator
└── Secret resolution logic
```

### User Experience (unchanged)
```typescript
// Batteries included - ExecProvider auto-attached
await mset().ssh('host').exec('uptime');

// Explicit composition still works
await new ChainCore(state).use(ExecProvider).exec('uptime');
```

### Benefits

| Aspect | Benefit |
|--------|---------|
| ChainCore stays frozen | No new methods, sealed kernel |
| Full type safety | Provider types merge via `use()` |
| Batteries included | Profile auto-attaches ExecProvider |
| Customizable | Power profile can include more providers |
| Testable | Mock ExecProvider for testing |

---

## ExecThenable Feature Parity Gap

**FCB's ExecThenable (Original - Rich):**
```typescript
interface ChainExecResult {
    stdout: string;
    stderr: string;
    exitCode: number;
    chain: ChainStep[];        // Full topology path
    host: string;              // Target host
    command: string;           // Command executed
    timing: { startedAt, endedAt, durationMs };
    trace?: MsetTraceRecord[];
}
```

Additional original features:
- **Secret resolution** (`resolveChainSecrets`)
- **Per-step mode handling** (segments with different modes)
- **Multi-line auto-encoding** (Base64 through SSH hops)
- **Session wrapping** (cwd/env from session state)

**ExecProvider's ExecThenable (New - Simplified):**
```typescript
interface ExecResult {
    stdout: string;
    stderr: string;
    exitCode: number;
}
```

**Gap Identified:** ExecProvider doesn't yet have secret resolution, per-step mode handling, rich metadata, or multi-line auto-encoding.

---

## 50-Step Migration Plan Structure

| Phase | Steps | Focus |
|-------|-------|-------|
| Phase 1 | 1.1 – 1.7 | Foundation (ChainCore instance, delegation setup) |
| Phase 2 | 2.1 – 2.7 | State Promotion (promoteToReal/Mock, assertGrant, mode resolution) |
| Phase 3 | 3.1 – 3.15 | Navigation Extraction (ssh, pct, docker via NavigationChain) |
| Phase 4 | 4.1 – 4.10 | Provider Method Migration (vault, secrets, session, waitFor) |
| Phase 5 | 5.1 – 5.5 | Execution Layer (exec, execScript, execStream via providers) |
| Phase 6 | 6.1 – 6.6 | Clean Break (delete FCB, update exports, final verification) |

---

## Migration Progress

**Commits:**
| # | Commit | Description |
|---|--------|-------------|
| 1 | `fe6bb39` | Added `_core: ChainCore` field to FCB |
| 2 | `06ce8bb` | Delegated getCoreState/getHistory/getRuntimeTopology |
| 3 | `008282e` | ChainCore use() upgraded to grant-aware |
| 4 | `6a8e218` | use() unified - FCB delegates to `_core._useArray()` |
| 5 | `fe2ff55` | @mset/provider-exec created |
| 6 | `05ab905` | Documentation updated |

**Current Status:**
- ✅ `use()` fully unified between FCB and ChainCore
- ✅ ExecProvider created with ExecThenable pattern
- ⚠️ Gap identified: ExecProvider missing feature parity with FCB exec
- ✅ All 108 tests pass

---

## Repository Evolution Audit Findings

### Grant Type Helpers — ✅ Quality Work

| Type Helper | Status |
|-------------|--------|
| `Has<G, R>` | ✅ Complete |
| `Gated<G, R, Method>` | ✅ Complete |
| `SatisfiedAPI<API, G>` | ✅ Complete |
| `SplitAPI<API, G>` | ✅ Complete |
| `SecretKeysFor<G>` | ✅ Complete |

### Dead Code — ~700 Lines

| File | Lines | Status |
|------|-------|--------|
| `core/chain-core.ts` | 388 | Created but never integrated |
| `core/navigation.ts` | 273 | Created but never integrated |
| `core/chain-state.ts` | 207 | ✅ Actually used |

### Missing: Convention Loading (Phase 4)

```typescript
// convention/loader.ts - DOES NOT EXIST
export function loadConventionProfile(): MsetProfile | undefined {
    // Check MSET_CONFIG env var, then convention locations
}
```

The `mset.config.ts` convention is not implemented.

---

## "Frozen Kernel" Pattern

The ChainCore should contain ONLY primitives:
- `use()` — Provider composition with grant checking
- `getState()` — Immutable state access
- `getRuntimeTopology()` — Topology inspection
- `getHistory()` — Operation history

**Everything else becomes providers.**

---

## Profile Layering Order

1. **Minimal** (default) → Trace executor, local Linux, no topology, no secrets
2. **Convention** (auto-applied) → Improves DX without explicit configuration
3. **Parameter** (explicit) → User's specific profiles overlay the convention

---

## Provider-First Architecture

| Provider | Functionality |
|----------|---------------|
| `DiagnosticsProvider` | `logs()`, `snapshot()` |
| `SystemProvider` | `hasCommands()`, `rebootAndWait()`, `service()` |
| `FsProvider` | `writeFile`, `readFile`, `mkdir`, `rm` |
| `SshProvider` | `connect()` with context spawning |
| `ShellProvider` | Local `exec`, `execStream`, `which`, `cwd`, `env` |
| `ExecProvider` (new) | `exec()` with `ExecThenable`, `execScript()` |

---

## Semantic Gap Analysis Recommendation

> **The deleted files contained critical semantic enforcement that the FluentChainBuilder God class violates.**

**Recommendation:**
1. **NOT** try to build new kernel from FluentChainBuilder — it has bad patterns
2. **FIX** the deleted NavigationChain's type errors
3. **RESTORE** it as the proper implementation

The type errors in the deleted files represent API drift, not design problems. The design was correct.

---

## Files Viewed

**Core:**
- [chain-builder.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/chain-builder.ts)
- [chain-core.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/core/chain-core.ts)
- [navigation.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/core/navigation.ts)
- [use-providers.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/use-providers.ts)

**Research:**
- [chaincore-frozen-kernel-remediation.md](file:///config/Antigravity/project-mset-01-client/docs/research/chaincore-frozen-kernel-remediation.md)
- [fluent-chain-builder-migration-plan.md](file:///config/Antigravity/project-mset-01-client/docs/research/fluent-chain-builder-migration-plan.md)

---

## Key Decisions for Fluent Client Recreation

1. **Exec via Provider** — ChainCore stays frozen, ExecProvider in minimal profile
2. **Grant-aware `use()`** — Both ChainCore and providers need compile-time grant checking
3. **Profile Auto-Wiring** — Minimal profile auto-includes ExecProvider, NavigationProvider
4. **Semantic Enforcement** — `validateNavigation()` and `consumeUnsafeScope()` are critical
5. **Typed Navigation** — `ssh()` unavailable at compile time if no hosts in schema
6. **50-Step Migration** — Systematic God class decommissioning across 6 phases
7. **Convention Loading** — `mset.config.ts` pattern not yet implemented

---

## Resolved Brain Artifacts (Condensed)

### repository-evolution-audit.md

**Executive Summary:**
> The post-gap-analysis work contains **significant architectural promises that were never fulfilled**. While the grant system type helpers are well-implemented, the core FluentChainBuilder migration was abandoned mid-way, leaving dead code and documentation that describes future state rather than current reality.

**Audit Summary:**

| Area | Status | Critical |
|------|--------|----------|
| Grant Type Helpers | ✅ Implemented | No |
| ChainState Migration | ⚠️ Partial | Yes |
| ChainCore Delegation | ❌ Dead Code | Yes |
| UnsafeProvider Integration | ⚠️ Incomplete | Yes |
| Documentation Accuracy | ❌ Misleading | Yes |

**Finding 1: FluentChainBuilder Migration Not Complete**

Documentation claims:
```
# FluentChainBuilder Migration Plan (COMPLETE ✅)
```

And sets success criteria:
| Metric | Target |
|--------|--------|
| FluentChainBuilder lines | < 500 |
| Legacy fields | 0 (only `_coreState`) |

Actual state:
| Metric | Actual | Target |
|--------|--------|--------|
| chain-builder.ts | **1,554 lines** | < 500 |
| Legacy field pattern | Getters to `_coreState` | Direct usage |

The class now reads from `_coreState` via getters, but all methods remain in the monolithic file. 65+ methods including ssh, pct, docker, exec, writeFile, readFile, logs, etc.

**Finding 2: Dead Code in core/ Directory**

| File | Lines | Purpose | Used? |
|------|-------|---------|-------|
| chain-core.ts | 388 | Sealed execution core | ❌ Never imported |
| navigation.ts | 273 | Topology-gated navigation | ❌ Never imported |
| chain-state.ts | 207 | State record | ✅ Used |

```bash
# ChainCore imports: NONE
grep -r "import.*ChainCore" packages/client/client-fluent/src/
# Result: No results found
```

**Finding 3: architecture-audit.md Describes Future State**

| Phase | Description | Status |
|-------|-------------|--------|
| Phase 1 | ChainState + Core Split | ⚠️ Files created, never used |
| Phase 2 | UnsafeProvider + Scoping | ⚠️ Provider exists, not auto-wired |
| Phase 3 | Topology Gating | ⚠️ Types exist, runtime incomplete |
| Phase 4 | Convention Loading | ❌ Not implemented |
| Phase 5 | Batteries Profiles | ⚠️ Profiles exist, incomplete |
| Phase 6 | Legacy Cleanup | ❌ Not started |

**Finding 4: Grant System Well-Implemented ✅**

| Type Helper | Lines | Status |
|-------------|-------|--------|
| `Has<G, R>` | 19 | ✅ |
| `Gated<G, R, Method>` | 38-39 | ✅ |
| `SatisfiedAPI<API, G>` | 288-290 | ✅ |
| `UnsatisfiedAPI<API, G>` | 314-319 | ✅ |
| `SplitAPI<API, G>` | 368-371 | ✅ |

Commits implementing this:
- `e80413c` — `assertGrant()` on chains
- `6d41f1f` — `SecretKeysFor<G>` narrowing
- `c9c7608` — Per-method grant type helpers
- `6a0cac0` — `GatedProviderFactory`
- `5097e32` — Runtime `.unsafe` proxy

**This is quality work that fulfills its documented promises.**

**Finding 5: UnsafeProvider Comments Reference Non-Existent Auto-Wiring**

provider-unsafe/src/index.ts states:
```typescript
/**
 * Note: In the redesigned chain, UnsafeProvider is auto-wired
 * into the minimal profile, making .use() unnecessary:
 */
```

FluentChainBuilder does **not** expose `.unsafe()` or `.unsafeChain()` methods without explicit `.use(UnsafeProvider)`.

**Remediation Recommendations:**

Priority 1: Documentation Accuracy
- Remove 'COMPLETE ✅' from fluent-chain-builder-migration-plan.md
- Add "Future State" disclaimer to architecture-audit.md
- Remove auto-wiring comment from provider-unsafe

Priority 2: Dead Code Resolution
- **Option A:** Complete the Migration — Make FluentChainBuilder extend ChainCore
- **Option B:** Remove Dead Code — Delete chain-core.ts, navigation.ts

### implementation_plan.md — ExecProvider Architecture

**Problem:**
ChainCore should be frozen/sealed, but exec() is essential for batteries-included experience. FCB's ExecThenable pattern adds complexity that doesn't belong in core.

**Proposed Architecture:**
```
ChainCore (frozen)
├── State management (topology, context, secrets)
├── use() for provider composition
└── NO exec methods

ExecProvider (default in minimal profile)
├── exec() → ExecThenable
├── execScript() → ExecThenable
├── execStream() → AsyncGenerator
├── writeFile(), readFile(), waitFor()
└── Secret resolution logic
```

**mset() Factory (in profiles.ts):**
```typescript
export function mset(options?: MsetOptions) {
    const profile = options?.profile ?? minimal;
    
    // ChainCore starts empty
    const chain = new ChainCore(createInitialState(options));
    
    // Minimal profile auto-includes ExecProvider
    return chain.use(ExecProvider, NavigationProvider, ...profile.providers);
}
```

**ExecProvider Definition:**
```typescript
interface IExecProvider {
    exec(command: string, options?: ExecOptions): ExecThenable;
    execScript(script: string, options?: ExecScriptOptions): ExecThenable;
    execStream(command: string): AsyncGenerator<ChainStreamChunk>;
}

const ExecProvider = defineProvider<IExecProvider>('ExecProvider')
    .withMethods((chain) => ({
        exec: (cmd, opts) => createExecThenable(chain, cmd, opts),
        execScript: (script, opts) => ...,
        execStream: (cmd) => ...,
    }))
    .build();
```

**Minimal Profile:**
```typescript
export const minimal = configure({
    defaultProviders: [ExecProvider, NavigationProvider],
    mode: 'trace',
});
```

**Implementation Steps:**
1. Create `packages/providers/provider-exec/` package
2. Move ExecThenable, exec logic from FCB to ExecProvider
3. Update profiles to auto-include ExecProvider
4. Update mset() factory to use profile providers
5. Delete exec methods from ChainCore
6. Delete exec methods from FCB (now via provider)

### semantic-gap-analysis.md

**Critical Finding:** FluentChainBuilder bypasses all the semantic safety rails that were designed in the deleted files.

**What ChainState HAS But FluentChainBuilder IGNORES:**

| ChainState Field | Intended Use | FluentChainBuilder Usage |
|------------------|--------------|-------------------------|
| `unsafeScope: UnsafeScope` | Track 'none'/'next'/'chain' for navigation gating | Never read or consumed |
| `profile.topology` | Validate hosts before navigation | Never checked |

The infrastructure exists — FluentChainBuilder just doesn't use it.

**Recommendation:**
1. **NOT** try to build new kernel from FluentChainBuilder — it has bad patterns
2. **FIX** the deleted NavigationChain's type errors
3. **RESTORE** it as the proper implementation

The type errors in the deleted files represent API drift, not design problems. The design was correct.

---

## ChainCore Type Error Categories

10 categories of type errors needing fixes in restored ChainCore/NavigationChain:

1. `ChainStep` not exported from types.ts
2. `ISecretProvider` wrong import source
3. `runtimeAddHost/Node` missing re-exports
4. `AgentDiagnosticError` not imported
5. `timeout` → `timeoutMs` API drift
6. `Date` vs `number` timestamp mismatch
7. ChainExecutor missing `getHost`
8. Hop structure using `type` instead of `method`
9. SshOptions missing `port`/`keyPath`
10. LxcOptions/DockerOptions missing `user`

---

## Mode Elevation Pattern (Confirmed Preserved)

- `promoteToReal()` — Escalate to real execution
- `promoteToMock()` — Execute in mock mode for testing
- `promoteTo(mode)` — Generic promotion

---

## Commit Quality Assessment

| Commit Range | Quality | Notes |
|--------------|---------|-------|
| Grant system (e80413c..5097e32) | ✅ High | Well-designed, complete |
| Field migration (3f0720b..30050af) | ✅ Good | Atomic, TDD-style |
| Core creation (712be5a) | ⚠️ Incomplete | Created but not integrated |
| Phase marking (dacdf45) | ❌ Premature | Marked complete before done |

---

## File Size Analysis

| File | Current LOC | Architectural Target |
|------|-------------|---------------------|
| chain-builder.ts | 1,554 | < 500 |
| core/chain-core.ts | 388 | Delegate to |
| core/navigation.ts | 273 | Delegate to |
| core/chain-state.ts | 207 | ✅ Used |

**Total dead code**: ~661 lines in chain-core.ts + navigation.ts

---

## Questions for Future Sessions

1. **NavigationProvider too?** — Should ssh/pct/docker be providers affecting state?
2. **ExecThenable parity?** — How to add secret resolution, per-step modes to ExecProvider?
3. **Convention Loading?** — Implement `mset.config.ts` discovery mechanism?
4. **Dead Code Resolution?** — Complete migration or delete ChainCore/NavigationChain?

---

## Core Philosophy Reviewed

**Development Philosophy: "Pit of Success"**

| Principle | Description |
|-----------|-------------|
| **Opt-In Complexity** | Start simple, add features as needed. The core is tiny. |
| **Type-State Security** | Can't call `.exec()` until you prove you have grants at compile time |
| **Trace by Default** | Operations traced, not executed, by default. Run in trace mode first. |
| **Lazy Secrets (Satchel)** | Secrets are JIT-resolved, contextually scoped, and auditable |
| **Escape Hatches (Aji)** | Always drop to raw execution; nothing is hidden |
| **Chainability** | Multi-hop operations compose fluently: `mset().ssh('jump').ssh('target').exec('cmd')` |
| **Glass Box Orchestration** | The tool is a teacher. When things fail, users understand why. |
| **The Python Developer Test** | Would a Python homelab admin feel comfortable? If not, rethink. |
| **Progressive Enhancement** | 5 levels from scripting (L1) to enterprise audit (L5). L5 never adds friction to L1. |
| **Leverage, Don't Replace** | Orchestrate SSH, Terraform, Ansible, Docker — not reinvent them. |

---

## Session Transcript Highlights

**User Statement 1:** "proceed with option B"

**Response:** Added `AgentDiagnosticError` to ChainCore's `use()` method to match FCB's error format. Then delegated FCB's `use()` to `_core._useArray()`. Committed as `6a8e218`.

---

**User Statement 2:** "can the batteries included experience provided by ExecThenable be captured in a provider..."

**Response:** Created architecture proposal: ExecProvider as default provider in minimal profile. ChainCore stays frozen (state + use() only). Created implementation_plan.md artifact with full proposal.

---

**User Statement 3:** Artifact approval (LGTM)

**Response:** Proceeded with ExecProvider implementation:
- Created `@mset/provider-exec` package
- `package.json`, `tsconfig.json`, `src/index.ts`, `src/provider.ts`
- ExecProvider with `exec()` and `execScript()` returning `ExecThenable`
- Fixed type errors (ExecScriptOptions not exported)
- Committed as `fe2ff55`

---

**User Statement 4:** "is execThenable what had been in place before or how did you reconcile the differences?"

**Response:** Explained the gap:
- **FCB's ExecThenable**: Returns rich `ChainExecResult` with chain, host, timing, trace metadata. Has secret resolution, per-step mode handling.
- **ExecProvider's ExecThenable**: Returns simple `{stdout, stderr, exitCode}`. Delegates to `ChainExecutor.exec()`.
- **Gap**: Secret resolution, per-step modes, timing metadata not yet in ExecProvider.

---

**User Statement 5:** "i'm concerned the document we had been using has not been updated"

**Response:** Updated chaincore-frozen-kernel-remediation.md with:
- Session progress (6 commits table)
- Architecture decision (exec via provider)
- ExecThenable gap analysis table
- Phase status updates
- Committed as `05ab905`

---

## Walkthrough Summary

### Session Commits (7 total)

| # | Commit | Description |
|---|--------|-------------|
| 1 | `fe6bb39` | Added `_core: ChainCore` field |
| 2 | `06ce8bb` | Delegated state accessors |
| 3 | `008282e` | ChainCore use() grant-aware |
| 4 | `6a8e218` | use() unified via _useArray |
| 5 | `fe2ff55` | @mset/provider-exec created |
| 6 | `05ab905` | Documentation updated |

### Architecture Achieved

```
ChainCore (frozen)
├── State management
├── use() → composition
└── NO exec methods

ExecProvider (new, default in profiles)
├── exec() → ExecThenable (chainable)
└── execScript() → base64-encoded scripts

Existing Providers (unchanged)
├── FsProvider → file operations
├── ShellProvider → local shell
└── Others...
```

### Key Outcomes

1. **use() fully unified** between FCB and ChainCore
2. **ExecProvider created** with ExecThenable pattern
3. **Gap identified**: ExecProvider missing feature parity with FCB exec
4. **Architecture decided**: Exec via provider, ChainCore stays frozen
5. **All 108 tests pass**

### Remaining Work

1. Integrate ExecProvider into profiles (auto-include)
2. Strip exec from FluentChainBuilder
3. Delete FluentChainBuilder

---

## Profile Layering Semantics

**Single Profile (80% case):**
```typescript
mset(profiles.power)  // Overlays power on minimal
```

**Multiple Profiles (80% case):**
```typescript
mset(profiles.devops, profiles.audit)  // Merge in order
```

**Custom Merge Function:**
```typescript
mset({
    profiles: [profiles.power, profiles.audit],
    merge: (applying, accumulated) => {
        // Custom merge strategy
        return customMerge(applying, accumulated);
    }
})
```

---

## UnsafeProvider Design Clarification

**From user (captured in ethos):**
> "Because we have an unsafe provider I believe promoteTo, and assertGrant can be captured as provider features and don't need to be part of the core."

**Current Status:**
- UnsafeProvider exists with `unsafe()` and `unsafeChain()` methods
- `promoteTo`, `assertGrant` could be provider features (not core)
- NavigationChain's `consumeUnsafeScope()` pattern should be restored

---

## Next Steps After This Session

1. **Integrate ExecProvider into profiles** (auto-include in minimal)
2. **Strip exec from FluentChainBuilder** (use via provider)
3. **Add missing ExecThenable features**:
   - Secret resolution (`resolveChainSecrets`)
   - Per-step mode handling
   - Rich `ChainExecResult` metadata
   - Multi-line auto-encoding
   - Session wrapping
4. **Consider NavigationProvider** for ssh/pct/docker
5. **Delete FluentChainBuilder** (final clean break)

---

*Original summary: 1,170 lines | Compressed: ~770 lines | Full fluent-client-relevant fidelity preserved*
