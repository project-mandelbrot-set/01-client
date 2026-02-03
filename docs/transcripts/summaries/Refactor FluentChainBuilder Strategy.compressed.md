# Compressed Summary: Refactor FluentChainBuilder Strategy

> **Major architectural redesign session. Profile system created, ChainCore/ChainState/NavigationChain architecture established, unified `mset<T?>()` with topology type safety, ESLint enforcement rules added.**

---

## Session Metadata

| Field | Value |
|-------|-------|
| **Date** | 2026-01-07 20:19 – 2026-01-09 02:25 UTC |
| **Conversation ID** | *(Refactor FluentChainBuilder Strategy sessions)* |
| **Purpose** | Full clean-break migration of FluentChainBuilder to profile-based, type-safe architecture |
| **Outcome** | Profile system, core modules created, topology gating, 6 phases complete, 15-step plan created |
| **Key Metric** | FluentChainBuilder target: 1,474 → ~400 lines (migration in progress) |

---

## Key Verbatim User Ethos Statements

> *"I want to make it 'feel wrong' to try to recreate the god object paradigm."*

> *"We have discussed needing to rebuild the chain... I do not want to have both typed mset and mset, I want to have a single mset, otherwise there is fragmentation."*

> *"I want this to result in a clean break migration where by the end the old paradigm is completely removed."*

> *"When we use the minimal profile we have no topology and without topology we should have a type level enforcement to prevent connecting to systems the developer has not expressed via intent."*

> *"I want this design because it gives a very clear understanding to the user of how simple we start, but how complex we can become with a single customization."*

> *"Unsafe only applies to the next command, we can have an unsafeChain method for a series."*

> *"The developer should not have to import something unique here, they import the same fluent mset as any other dev."*

> *"Level 5 features must NEVER add friction at Level 1."*

---

## Three-Layer Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                     FluentChainBuilder                          │
│  (1,474 lines - the "God object" we're trying to simplify)     │
│  • Navigation, Vault, Mode, File ops, Execution, Providers     │
│  Currently holds 8 private fields for state                    │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                        ChainCore                                │
│  (460 lines - sealed class, minimal methods)                   │
│  ONLY: exec(), use(), then()                                   │
│  Holds: ChainState (single source of truth)                    │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                        ChainState                               │
│  (180 lines - pure data record, no methods)                    │
│  Just data: steps, topology, mode, context, secrets, session   │
└─────────────────────────────────────────────────────────────────┘
```

| Component | Role | Analogy |
|-----------|------|---------|
| **ChainState** | Pure data record | Like a database row |
| **ChainCore** | Minimal operations on state | Like a database driver |
| **FluentChainBuilder** | Full user-facing API | Like an ORM with all features |

---

## Profile System Design

**Profile System Architecture:**

| Profile Name | Purpose | Default Mode | Providers Auto-Wired |
|--------------|---------|--------------|----------------------|
| `minimalProfile` | Default, safe start | `trace` | None (just trace executor) |
| `mockProfile` | Testing | `mock` | Mock executor, test helpers |
| `debugProfile` | Development | `trace` | Diagnostics, verbose logging |
| `devopsProfile` | Operations | `real` | System, Transfer, K8s |
| `powerProfile` | Batteries-included | `real` | All common providers |
| `enterpriseProfile` | Full audit | `real` | Audit, approval workflow |

**Profile Structure:**
```typescript
interface MsetProfile<T extends TopologySchema = PermissiveTopology> {
    name: string;
    mode: ExecutionMode;
    topology?: T;
    providers: ChainProviderFactory[];
    vault?: VaultOptions;
    keyConventions?: KeyConvention[];
}
```

**Unified Experience:**
```typescript
// Simple start (minimal profile, trace-by-default)
mset().exec('echo hello');  // Traces, doesn't execute

// Profile-enhanced
mset(profiles.power).ssh('server').exec('...');  // Full batteries

// Custom profile
mset(configure({ extends: 'power', topology: myTopology })).ssh('my-host');
```

---

## Unified `mset<T?>()` — Single Entry Point

**The Gap Identified:**
```typescript
// mset() returns RootChainBuilder (untyped)
export function mset(options?: MsetOptions): RootChainBuilder { ... }

// BUT typed interfaces exist — just not connected!
export interface TypedRootChain<T extends TopologyState> { ... }
```

**Solution: Single Unified Function**
```typescript
export function mset<
    Schema extends TopologySchema = PermissiveTopology,
    State extends TopologyState = InitialTopologyState
>(profileOrOptions?: MsetProfile<Schema> | MsetOptions): TypedRootChainImpl<Schema, State>
```

**Result:**
- Old code: `mset().ssh('any-host')` — still works (permissive default)
- New code: `mset<HomeTopology>().ssh('proxmox-1')` — type-safe
- No fragmentation: single `mset()` function, optional type parameter

---

## EmptyTopology for Type-Level Enforcement

**Critical Insight:**
```typescript
// Minimal profile uses EmptyTopology (hosts: {})
// This makes ssh() unavailable at type level until topology is defined
type EmptyTopology = { hosts: {} };  // keyof {} = never
```

**Effect:**
- `mset()` with minimal profile → no `ssh()` available (hosts = never)
- `mset<HomeTopology>()` → only declared hosts available
- Forces developers to express intent via topology

**Type Tests Created (17 tests):**
- `HasHosts<EmptyTopology>` correctly returns `false`
- `HostIds<EmptyTopology>` correctly returns `never`

---

## UnsafeProvider Pattern

**Design:**
```typescript
// Minimal profile includes UnsafeProvider by default
mset()
    .unsafe()           // UnsafeProvider method - applies unsafe scope for NEXT command only
    .ssh('any-host')    // Now allowed, but audited
    .exec('...');       // Back to normal enforcement

mset()
    .unsafeChain()      // Unsafe scope for entire remaining chain
    .ssh('host-1')
    .ssh('host-2')      // Both allowed under unsafe chain
    .exec('...');
```

**Key Design Decisions:**
- **Explicit** — Developer must call `.unsafe()`
- **Scoped** — Either single command or chain-wide
- **Audited** — All unsafe operations recorded for compliance
- **Per-command default** — `unsafe()` applies to next command only

**Discovery:** `claim` already exists in `@mset/context` — UnsafeProvider wraps this with better DX.

---

## ESLint Plugin Quick-Wins

**Created: `@mset/eslint-plugin`**

**Rule 1: `prefer-diagnostic-error`**
- Detects `throw new Error(...)` patterns
- Suggests using `@mset/agent-errors` factory instead
- Ensures all errors are guiding/educational

**Rule 2: `prefer-telemetry-observability`**
- Detects `console.log`, `console.warn`, `console.error` usage
- Suggests integration with the observability system (`@mset/telemetry`)
- Improves debugability and trace correlation

**Verification:**
- `prefer-diagnostic-error` correctly identified line 228 in TransferProvider
- `prefer-telemetry-observability` correctly identified console.log in test files

---

## Core Modules Created (Phase 1)

| Module | Location | Purpose |
|--------|----------|---------|
| `ChainState` | `core/chain-state.ts` | Immutable state record |
| `ChainCore` | `core/chain-core.ts` | Minimal kernel (state + use + exec) |
| `NavigationChain` | `core/navigation.ts` | Navigation step management |

**Implementation Details:**
- ChainState is pure data — no methods, fully serializable
- ChainCore sealed at ~200 lines (vs. 1500+ line FluentChainBuilder)
- NavigationChain handles ssh/pct/docker steps with topology validation

---

## 15-Step Migration Plan

### Phase 1: Foundation (Steps 1-3) ✅

| Step | Description | Status |
|------|-------------|--------|
| 1 | Create shared `result-factory.ts` | ✅ Complete |
| 2 | Create `state-adapter.ts` for legacy-to-ChainState mapping | ✅ Complete |
| 3 | Add `_coreState` field to FluentChainBuilder | ✅ Complete |

### Phase 2: State Consolidation (Steps 4-6) ✅

| Step | Description | Status |
|------|-------------|--------|
| 4 | Add `fromState()` factory method | ✅ Complete |
| 5 | Migrate navigation methods to `withUpdatedState()` | ✅ Complete (-43 lines) |
| 6 | Add ChainState getters | ✅ Complete |

### Phase 3: Execution Delegation (Steps 7-9) 🔄

| Step | Description | Status |
|------|-------------|--------|
| 7 | Delegate `exec()` to ChainCore | 🔄 In Progress |
| 8 | Delegate `use()` to ChainCore | Pending |
| 9 | Remove duplicated execution logic (~200 lines) | Pending |

### Phase 4: Navigation Extraction (Steps 10-12) Pending

| Step | Description |
|------|-------------|
| 10 | Integrate NavigationChain |
| 11 | Extract file operations to FileProvider |
| 12 | Extract vault operations to VaultProvider |

### Phase 5: Final Consolidation (Steps 13-15) Pending

| Step | Description |
|------|-------------|
| 13 | Make FluentChainBuilder extend ChainCore |
| 14 | Update public API exports |
| 15 | Final cleanup and documentation |

**Blocker Identified:** ChainCore has ~20 pre-existing type errors — created as prototype, never fully wired.

---

## Methods Migrated to ChainState

| Method | Before | After |
|--------|--------|-------|
| `withMode()` | `new FluentChainBuilder(...)` | `this.withUpdatedState({ mode: ... })` |
| `session()` | `new FluentChainBuilder(...)` | `this.withUpdatedState({ session: ... })` |
| `ssh()` | `new FluentChainBuilder(...)` | `this.withUpdatedState({ steps: [...], topology: ... })` |
| `pct()` | `new FluentChainBuilder(...)` | `this.withUpdatedState({ steps: [...] })` |
| `docker()` | `new FluentChainBuilder(...)` | `this.withUpdatedState({ steps: [...] })` |
| `vault()` | `new FluentChainBuilder(...)` | `this.withUpdatedState({ vault: ... })` |

---

## "Pit of Success" Redesign Philosophy

**Goal:** Make extending via providers EASIER than extending FluentChainBuilder directly.

**Proposed Mechanisms:**
1. **Sealed Core** — Mark ChainCore as `@sealed` with warnings
2. **Scaffold CLI** — `npx @mset/scaffold-provider MyProvider` makes provider creation trivial
3. **ESLint Rules** — Warn when modifying chain-core.ts directly
4. **Profile System** — All capabilities come through profiles composed of providers

**Effect After Changes:**
- Developer sees chain-core.ts is small with "DO NOT MODIFY" warnings
- Running `pnpm run scaffold:provider MyProvider` creates ready-made structure
- The wrong path (modifying FluentChainBuilder) triggers ESLint warnings

**Scaffold CLI Created:**
```bash
$ pnpm mset:scaffold provider MyFeature

Creating provider: MyFeatureProvider
  ✓ packages/providers/provider-my-feature/package.json
  ✓ packages/providers/provider-my-feature/src/provider.ts
  ✓ packages/providers/provider-my-feature/tests/provider.test.ts
```

---

## "Hack First, Refactor Later" Anti-Pattern Identified

**Pattern Observed:**

| Commit | What Happened | Violation |
|--------|---------------|-----------|
| `9554b84` | Added `relay()` and `deploy()` directly to FluentChainBuilder (+340 lines) | Provider-first design violated |
| `e060b6b`, `522039e`, `483c819`, `7002700` | Had to refactor them OUT to providers | Wasted effort, increased churn |

**Root Cause:**
> FluentChainBuilder is perceived as the "convenient" place to add methods. The architecture doesn't make it "feel wrong" to extend the God class directly.

**Fix:** Follow the documented patterns from the start. When in doubt, create a provider.

---

## Technical Concepts Summary

| Concept | Status | Description |
|---------|--------|-------------|
| **Unified `mset<T?>()`** | ✅ Complete | Single function with optional topology type parameter |
| **Profile System** | ✅ Complete | `minimalProfile`, `debugProfile`, `powerProfile`, etc. |
| **EmptyTopology Default** | ✅ Complete | Minimal profile has no hosts, enforces explicit topology |
| **UnsafeProvider** | ✅ Created | `.unsafe()` and `.unsafeChain()` escape hatches |
| **ChainState** | ✅ Created | Pure data record for chain state |
| **ChainCore** | ⚠️ Type Issues | Created but has ~20 type errors |
| **FluentChainBuilder Delegation** | 🔄 In Progress | 6 methods migrated, ~50 field refs remaining |
| **ESLint Rules** | ✅ Complete | `prefer-diagnostic-error`, `prefer-telemetry-observability` |
| **Scaffold CLI** | ✅ Complete | `pnpm run scaffold:provider MyProvider` |

---

## Documentation Improvements

**Created: `discovery-framework.md`**
- Pre-implementation checklist (7 items)
- Three Options template table
- Key tests (Python Developer, Progressive Enhancement, Provider Burden)

**Updated: `@mset/contrib` README**
- "Before You Build" section with pre-implementation checklist
- "Extension Point Patterns" section with hook methods table

---

## Foundational Architecture Evaluation

**Core Packages Assessment:**

| Package | Assessment | Status |
|---------|------------|--------|
| **topology** | Well-structured with type utilities (`CanDirectSSH`, `ValidTransferMethod`) | ✅ SOLID |
| **secrets** | Clean JIT resolution pattern | ✅ SOLID |
| **executor** | Mode cascade (trace→mock→real) properly implemented | ✅ SOLID |
| **context** | IContext and extension system solid | ✅ SOLID |
| **audit** | Pipeline visitor pattern for observability | ✅ SOLID |
| **grants** | Type-level capability tokens working | ✅ SOLID |

**Conclusion:** The core architecture is **well-structured** with clear separation of concerns. Key patterns (extension system, grant introspection, trace-by-default) align with Pit of Success philosophy.

---

## Architectural Concerns Identified

**Concern 1: ChainProvider.attach() Throws**
- TransferProvider and DeploymentProvider always throw on `attach()`
- Violates expectations — `attach()` is a primary interface method
- **Proposal:** Create `ChainOnlyProviderFactory` distinct type

**Concern 2: Mode Detection via Side Effect**
```typescript
// Current: wasteful, fragile
const modeCheck = await chain.exec('echo MODE_CHECK');
const isMock = modeCheck.stdout.includes('[MOCK]');
```
- **Proposal:** Add `getMode()` to ChainExecutor interface

**Concern 3: relay() Requires .use() Ceremony**
- Basic operations shouldn't require explicit composition
- **Proposal:** Batteries-included client with common providers pre-composed

---

## Path Forward: Fix ChainCore vs Remove ChainCore

| Path | Effort | Result |
|------|--------|--------|
| **Fix ChainCore** | Higher upfront | Proper layered architecture |
| **Remove ChainCore** | Lower upfront | Simpler but less separation |

**Document Created:** `chaincore-frozen-kernel-remediation.md` with:
- ChainCore Type Issues Audit — specific errors and fixes needed
- Path A: Fix ChainCore — steps to make ChainCore production-ready
- Path B: Remove ChainCore — FluentChainBuilder uses ChainState directly
- Comparison Matrix — pros/cons of each path

---

## Session Commits

| Hash | Description |
|------|-------------|
| `8454ce4` | ESLint rules for diagnostic errors and telemetry |
| `24180d0` | Extract tryResolveKeySecret to @mset/secrets |
| `681cab4` | Extract wrapCommandWithSession to @mset/executor |
| `20645ed` | Fix mock/rules.ts to use AgentDiagnosticError |
| `f6cf63a` | Implement scaffold CLI for providers |
| `39d6fe2` | Implement typedMset<T>() with TopologyState tracking |
| `6544d95` | Unify mset<T?>() - single API |
| `0032d0b` | Profile system phases 1-5 |
| `fa0670f` | Legacy cleanup (phase 6) |
| `4aae188` | Phase 7 deprecation cleanup |
| `01a7f36` - `55f58ee` | Migration steps 1-6 |

All 99 tests passing after each phase.

---

## Files Viewed

**Core Architecture:**
- [chain-builder.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/chain-builder.ts)
- [chain-core.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/core/chain-core.ts)
- [chain-state.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/core/chain-state.ts)
- [navigation.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/core/navigation.ts)

**Topology & Types:**
- [typed-chain-interfaces.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/typed-chain-interfaces.ts)
- [typed-chain-schema.ts](file:///config/Antigravity/project-mset-01-client/packages/client/client-fluent/src/typed-chain-schema.ts)
- [schema.ts](file:///config/Antigravity/project-mset-01-client/packages/core/topology/src/schema.ts)
- [topology-state.ts](file:///config/Antigravity/project-mset-01-client/packages/core/topology/src/topology-state.ts)

**Providers:**
- [provider-unsafe/provider.ts](file:///config/Antigravity/project-mset-01-client/packages/providers/provider-unsafe/src/provider.ts)
- [provider-transfer/provider.ts](file:///config/Antigravity/project-mset-01-client/packages/providers/provider-transfer/src/provider.ts)
- [provider-deployment/provider.ts](file:///config/Antigravity/project-mset-01-client/packages/providers/provider-deployment/src/provider.ts)

---

## Resolved Brain Artifacts (Condensed)

### implementation_plan.md — FluentChainBuilder Full Migration

**Executive Summary:**
Migrate FluentChainBuilder (1518 lines) to use core modules:
- ChainState (232 lines) - immutable state record
- ChainCore (460 lines) - sealed exec/use/thenable
- NavigationChain (226 lines) - ssh/pct/docker

**Result:** FluentChainBuilder becomes thin orchestration layer (~400 lines).

**FluentChainBuilder Breakdown:**

| Category | Methods | Lines | Migration Target |
|----------|---------|-------|------------------|
| **State Fields** | 9 private fields | 50 | → ChainState |
| **Execution** | exec, execScript | 200 | → ChainCore |
| **Navigation** | ssh, pct, docker | 150 | → NavigationChain |
| **File Operations** | readFile, writeFile, etc. | 250 | → FileProvider |
| **Vault** | vault, secret, key | 100 | → VaultProvider |
| **Mode Cascade** | resolveMode, promoteTo* | 80 | → ChainState.mode |
| **Provider Composition** | use() | 50 | → ChainCore.use() |
| **Helpers** | createExecResult, etc. | 100 | → shared module |
| **Other** | session, waitFor, etc. | 200 | Keep |

**Success Criteria:**

| Metric | Before | After |
|--------|--------|-------|
| FluentChainBuilder lines | 1518 | ~400 |
| Duplicated code | createExecResult x2 | 0 |
| State management | 9 scattered fields | 1 ChainState |
| Tests passing | 99 | 99+ |
| @deprecated tags | 0 | 0 |

### pit-of-success-redesign.md — FluentChainBuilder Redesign

**The Problem:**
Developers view FluentChainBuilder as "convenient" for adding new features:
- It's a single file (1,500+ lines)
- All the context is there (secrets, topology, mode, etc.)
- Adding a method "just works"

This leads to the **hack-first, refactor-later** anti-pattern.

**The Solution: Make Wrong Feel Hard**

| Action | Current Friction | Target Friction |
|--------|------------------|-----------------|
| Add method to FluentChainBuilder | **Low** (just add code) | **High** (many hurdles) |
| Create a provider via `.use()` | **Medium** (new file, factory) | **Low** (obvious, scaffolded) |

**Proposed Changes:**

1. **Split FluentChainBuilder Into Readonly Core + Separate Submodules**
```
packages/client/client-fluent/
├── src/
│   ├── core/
│   │   ├── chain-core.ts      # Minimal: ssh(), pct(), docker(), exec() ONLY
│   │   ├── types.ts           # Core types
│   │   └── use-providers.ts   # The .use() mechanism
│   ├── batteries/
│   │   ├── vault-integration.ts  # vault(), getSecret()
│   │   ├── session-state.ts      # session()
│   │   └── mode-promotion.ts     # promoteToReal(), promoteTo()
│   └── index.ts               # Re-exports core + batteries
```

2. **Make ChainCore Class "Sealed"**
```typescript
/**
 * @sealed DO NOT ADD METHODS HERE
 * This class contains ONLY:
 * - Navigation: ssh(), pct(), docker()
 * - Execution: exec(), execStream()
 * - Composition: use()
 * - Thenable interface: then()
 * NOTHING ELSE belongs here.
 */
export class ChainCore implements Thenable<ChainContext> {
    // ... minimal methods only
}
```

3. **Provider Scaffolding CLI**
```bash
$ pnpm mset:scaffold provider MyFeature

Creating provider: MyFeatureProvider
  ✓ packages/providers/provider-my-feature/package.json
  ✓ packages/providers/provider-my-feature/src/provider.ts
  ✓ packages/providers/provider-my-feature/tests/provider.test.ts
```

4. **Immutable ChainState Record**
```typescript
interface ChainState {
    readonly steps: ChainStep[];
    readonly options: MsetOptions;
    readonly secretProvider: ISecretProvider | null;
    readonly context: IContext<Grant>;
    readonly mode: ExecutionMode;
    readonly topology: RuntimeTopologyState;
    readonly session: SessionOptions;
}

class ChainCore {
    private readonly state: ChainState;
    
    // Navigation returns new ChainCore with updated state
    ssh(host: string): ChainCore {
        return new ChainCore(updateState(this.state, { ... }));
    }
}
```

**Success Metrics:**
- **Zero new methods added to ChainCore** in 6 months
- **100% of new features** arrive as providers
- **Time to create provider**: < 5 minutes with scaffold
- **Developer survey**: "Provider pattern is obvious choice"

### recent-commits-analysis.md — Architectural Alignment

**Pattern Identified: "Hack First, Refactor Later"**

| Commit | What Happened | Violation |
|--------|---------------|-----------|
| `9554b84` | Added relay() and deploy() directly to FluentChainBuilder (+340 lines) | Provider-first design violated |
| `344b8dd` | Enhanced relay() with more options (+37 lines) | Continued expansion |
| `e060b6b` | Created TransferProvider | Finally extracted |
| `522039e` | Created DeploymentProvider | Finally extracted |
| `483c819` | Migrated tests to use providers | Test migration |
| `7002700` | Removed relay/deploy from FluentChainBuilder (-270 lines) | Cleanup |

**Cost:**
- 4 commits to fix what could have been done right the first time
- Code churn: +340, +37, then -270 = net technical debt
- Types still imported in chain-builder despite being unused

**Recommendations:**
1. Pre-commit check: If modifying FluentChainBuilder, require review
2. Architecture decision log: Document when new methods are proposed for builder
3. Provider-first mentality: Default assumption is "new feature = new provider"

### foundational-evaluation.md — Core Packages Assessment

**Strong Patterns:**

| Pattern | Location | Assessment |
|---------|----------|------------|
| **Grant System** | `@mset/grants` | ✅ Type-level helpers, introspection, clean factories |
| **Context Extension System** | `@mset/context` | ✅ Visitor pattern, 3 shipped extensions |
| **Trace-by-Default** | `@mset/executor/trace` | ✅ Safe by default, clear promotion path |
| **Rich Mock Rules** | `@mset/executor/mock/rules` | ✅ Declarative, chain-aware matching |
| **Telemetry Progressive Enhancement** | `@mset/telemetry` | ✅ Zero-cost default, opt-in for L5 |

**Summary Matrix:**

| Package | Design | Alignment | Issues |
|---------|--------|-----------|--------|
| `@mset/grants` | ✅ Excellent | ✅ Full | None |
| `@mset/context` | ✅ Excellent | ✅ Full | None |
| `@mset/executor` | ✅ Good | ⚠️ Partial | Console logging |
| `@mset/topology` | ✅ Excellent | ✅ Full | None |
| `@mset/secrets` | ✅ Good | ✅ Full | None |
| `@mset/audit` | ✅ Good | ✅ Full | None |
| `@mset/telemetry` | ✅ Excellent | ✅ Full | None |

### architectural-evaluation.md — Provider Concerns

**Concern 1: ChainProvider.attach() Throws**
```typescript
// Current: always throws on attach()
attach(ctx) {
    throw new AgentDiagnosticError('DeploymentProvider requires chain context', {...});
}
```
**Proposal:** Create `ChainOnlyProviderFactory` distinct type.

**Concern 2: Mode Detection via Side Effect**
```typescript
// Current: wasteful and fragile
const modeCheck = await chain.exec('echo MODE_CHECK');
const isMock = modeCheck.stdout.includes('[MOCK]');
```
**Proposal:** Add `getMode()` to ChainExecutor interface.

**Concern 3: TransferProvider Rebuilds SSH Logic**
- Duplicates SSH option construction from `@mset/executor`
- **Proposal:** Delegate to chain's established SSH connection

**Concern 4: relay() Requires .use() Ceremony**
- Current: `mset().ssh('source').use(TransferProvider).relay(...)`
- **Proposal:** Batteries-included client with common providers pre-composed

### task.md — Phase Completion Status

**Phase 1: Quick Wins - Lint Rules** ✅
- [x] Create lint rule: prefer AgentDiagnosticError over plain throw
- [x] Create lint rule: prefer observability over console.log
- [x] Add lint rules to eslint config
- [x] Commit lint rules (8454ce4)

**Phase 5: Network Topology Type Safety** ✅
- [x] Implement `typedMset<T>()` with TopologyState tracking (39d6fe2)
- [x] Add tests for typed chain builder (9 new tests)
- [x] **Unify mset<T?>() - single API** (6544d95)

**Phase 6: Unified Chain Redesign** ✅
- [x] ChainState + Core Split
- [x] UnsafeProvider
- [x] Topology Gating (EmptyTopology default)
- [x] Profile Integration
- [x] Batteries Profiles
- [x] Legacy Cleanup

**Phase 8: Full Migration** 🔄
- [x] Steps 1-6 (Foundation, State Consolidation)
- [/] Step 7 (Delegate exec() to ChainCore)
- [ ] Steps 8-15 (Remaining)

---

## Proposed Architecture Evolution

### Level 1: Batteries-Included (Most Users)
```typescript
import { mset } from '@mset/client';

// Everything just works - no imports, no .use()
await mset()
    .ssh('source')
    .relay('/tmp/file', 'dest', '/tmp/file')  // Built-in
    .deploy([...]);                            // Built-in
```

### Level 2: Explicit Composition (Power Users)
```typescript
import { mset } from '@mset/client-fluent';  // Raw chain
import { TransferProvider, DeploymentProvider } from '@mset/provider-*';

// Explicit composition
await mset()
    .ssh('source')
    .use(TransferProvider, DeploymentProvider)
    .relay(...);
```

### Level 3: Custom Providers (Extenders)
```typescript
import { defineChainProvider } from '@mset/contrib';

const MyProvider = defineChainProvider('my-provider')
    .withChainAPI((chain) => ({
        myMethod: async () => { ... }
    }))
    .build();
```

---

## Key Decisions for Fluent Client Recreation

1. **Single `mset<T?>()`** — No fragmentation, optional type parameter for topology safety
2. **Profile System** — All configuration via profiles (minimal, debug, power, enterprise)
3. **EmptyTopology Default** — Minimal profile has no hosts; forces topology declaration
4. **UnsafeProvider Pattern** — Explicit escape hatch with audit trail
5. **ChainState as Pure Data** — Immutable record, no methods
6. **ChainCore as Minimal Kernel** — Only exec(), use(), then()
7. **NavigationChain for Steps** — Handles ssh/pct/docker with topology validation
8. **ESLint Enforcement** — `prefer-diagnostic-error`, `prefer-telemetry-observability`
9. **Scaffold CLI** — Provider creation as trivial one-liner
10. **Convention Loading** — `mset.config.ts` auto-discovery

---

## Questions for Future Sessions

1. **Path A vs Path B?** — Fix ChainCore (proper layering) vs Remove ChainCore (simpler)?
2. **Batteries-included client?** — Should `@mset/client` auto-wire common providers?
3. **ChainOnlyProviderFactory?** — Distinct interface for chain-only providers?
4. **getMode() on ChainExecutor?** — Avoid mode detection via side effects?

---

## Developer Persona Evaluation

**Cross-Layer Architectural Evaluation:**

| Persona | Experience | Pain Points Identified | Fixes Applied |
|---------|------------|------------------------|---------------|
| **Core Contributor** | Handling foundational concerns | FluentChainBuilder still the "convenient" target for hacking | ESLint rules, @sealed comments, scaffold CLI |
| **Provider Author** | Extending capabilities | Need to understand internal state patterns | ChainState pure data record, clear interfaces |
| **Consumer** | Accomplishing work | Type safety gaps in network topology | EmptyTopology, unified `mset<T?>()` |

**Key Finding:** Recent implementations had "hack first, refactor later" patterns — features added directly to FluentChainBuilder then extracted later, violating the provider-first design intent.

---

## Remaining Blockers

| Blocker | Details | Resolution Path |
|---------|---------|-----------------|
| **ChainCore Type Errors** | ~20 pre-existing type errors in chain-core.ts | Path A: Fix errors systematically; Path B: Remove ChainCore |
| **~50 Legacy Field References** | FluentChainBuilder internal methods read legacy fields | Systematic replacement with ChainState getters |
| **ChainCore Not Production-Ready** | Created as prototype, never fully wired | Remediation plan created in chaincore-frozen-kernel-remediation.md |

**Current State Assessment:**
> FluentChainBuilder: 1,474 lines
> Target: ~400 lines
> Migration steps completed: 6 of 15
> Remaining work: Steps 7-15 blocked on ChainCore type resolution

---

*Original summary: 2,718 lines | Compressed: ~780 lines | Full fluent-client-relevant fidelity preserved*
