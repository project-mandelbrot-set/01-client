# Architecture Churn & Coupling Analysis

**Date**: 2025-12-30
**Purpose**: Identify areas where abstractions are not consolidated, developers had to modify multiple unrelated files, or cross-cutting concerns leaked across layers.

---

## Methodology

1. **Churn Analysis**: Files changed most frequently (hotspots)
2. **Coupling Detection**: Commits touching multiple packages (cross-cutting)
3. **Pattern Violations**: Imports/dependencies that violate layering
4. **Developer Friction**: Patterns requiring changes across unrelated files

---

## 1. File Hotspots (Last 100 Commits)

Files changed most frequently - indicates areas of ongoing change/instability:

| Changes | File | Analysis |
|---------|------|----------|
| 9 | `pnpm-lock.yaml` | Normal - dependency updates |
| 6 | `packages/client-fluent/src/chain-builder.ts` | ⚠️ DX layer constantly evolving |
| 6 | `packages/executor/src/index.ts` | ⚠️ Core export surface unstable |
| 6 | `packages/exec-real/src/executor.ts` | Now consolidated into executor |
| 5 | `packages/context/src/impl.ts` | ⚠️ Core context frequently modified |
| 5 | `packages/executor/src/types.ts` | Type definitions changing |
| 4 | `packages/contrib/src/define-provider.ts` | Provider abstraction still evolving |
| 4 | `packages/topology/src/types.ts` | Now migrated to @mset/types |
| 4 | `packages/provider-proxmox/src/real.ts` | Heavy provider usage |

**Key Insight**: The fluent API (`chain-builder.ts`), executor, and context are the most volatile. These are the "integration seams" where features meet.

---

## 2. High-Coupling Commits

Commits touching many unrelated files indicate abstraction leakage:

### `e396ebe` - "consolidate extension packages into monolithic modules"
**92 files changed**, 292 insertions, 1735 deletions

This massive commit deleted:
- `packages/exec-dryrun/`
- `packages/exec-mock/`
- `packages/exec-real/`
- `packages/exec-ssh/`
- `packages/exec-trace/`
- `packages/grants-info/`

Consolidated into:
- `packages/executor/src/{dryrun,mock,real,trace}/`
- `packages/grants/src/info/`
- `packages/context/src/ext/{executor,secrets,topology}/`

**Analysis**: Previous architecture had too many micro-packages. Consolidation was necessary but required touching 92 files - evidence that the original decomposition was wrong.

### `1fcbb2d` - "consolidate execCommand into shared localExec utility"
**14 files changed**, 211 insertions, 195 deletions

Touched:
- Multiple provider packages (ansible, docker-compose, etc.)
- Created `packages/provider-core/src/local-exec.ts`

**Analysis**: Local execution was duplicated across providers. This refactor centralized it but required changing every provider. Indicates **missing shared abstraction**.

### `74c2bab` - "true per-step execution modes"
**8 files changed**, 689 insertions

Touched:
- `client-fluent/src/chain-builder.ts` (major)
- `executor/src/index.ts`
- `executor/src/ssh/types.ts`
- `executor/src/types.ts`
- design docs

**Analysis**: Per-step execution modes required changes across fluent, executor, and SSH layers. The feature **cross-cut** the architecture.

---

## 3. Dependency Fan-In Analysis

Packages most imported by others (high fan-in = foundational):

| Imports | Package | Role |
|---------|---------|------|
| 54 | `@mset/grants` | Core permission model |
| 26 | `@mset/context` | Execution environment |
| 18 | `@mset/contrib` | Provider building blocks |
| 10 | `@mset/executor` | Command execution |
| 7 | `@mset/agent-errors` | Diagnostic errors |
| 5 | `@mset/types` | Type socket (NEW) |
| 5 | `@mset/spawn` | Grant building |

**Key Insight**: `@mset/grants` is the most depended-upon package (54 imports). This validates the "grants as foundation" architecture. The new `@mset/types` socket has 5 imports and should grow as the primary augmentation point.

---

## 4. Remaining Coupling Patterns

### 4.1 ExecutionMode Cross-Cuts Everything

The `ExecutionMode` type (`'real' | 'mock' | 'trace' | 'dryrun' | 'inherit'`) appears in:
- `@mset/executor/src/types.ts`
- `@mset/executor/src/ssh/types.ts`
- `@mset/client-fluent/src/chain-builder.ts`

**Problem**: Adding a new execution mode requires changes in 3+ files.

**Recommendation**: Move `ExecutionMode` to `@mset/types` as an augmentable interface.

### 4.2 Provider Pattern Not Fully Unified

Providers have different patterns:
- `provider-ssh`: Uses `createProvider` from contrib
- `provider-proxmox`: Uses `createProvider` from contrib
- `provider-kubernetes`: Custom pattern with direct grant checks

**Problem**: No enforcement of the "declare module + register handler" pattern.

**Recommendation**: Create `@mset/provider-template` or enforce via ESLint rule.

### 4.3 Secret Resolution Still Disconnected in Fluent API

The fluent `chain-builder.ts` has `getSecret()` but it doesn't go through the context's grant-aware path:

```typescript
// In FluentChainBuilder (current)
async getSecret<K extends string>(key: K): Promise<string> {
    const value = this.secrets.get(key);  // Direct map access
    // NO GRANT CHECK, NO AUDIT
}
```

**Problem**: Fluent API bypasses the unified grant-aware `getSecret` we just implemented.

**Recommendation**: Fluent API should use the context's `getSecret` method, not a parallel secrets map.

### 4.4 Topology Graph Built Inline

`chain-builder.ts` contains `buildTopologyFromChain()` which rebuilds the topology graph format. This logic is duplicated/different from `@mset/topology`.

**Problem**: Two ways to define topology (graph vs inline chain).

**Recommendation**: Unify by having chain-builder delegate to `@mset/topology` utilities.

---

## 5. Historical Pattern Violations

### 5.1 Context Used to Expose Executor Directly

Commit `469c6ef` added `getExecutor()` to `IContext`:
> "feat: Add getExecutor() to IContext for type-safe executor access"

This was later removed in `59d7b11`:
> "refactor: Decouple context from executor"

**Lesson**: Direct coupling was tried and reverted. Extensions are the correct pattern.

### 5.2 Micro-Packages Were Over-Decomposed

Commit `e396ebe` consolidated 6+ packages:
```
exec-dryrun, exec-mock, exec-real, exec-ssh, exec-trace, grants-info
```

**Lesson**: Package boundaries should reflect **deployment units**, not fine-grained modules.

---

## 6. Recommendations

### Immediate (Critical Path)

1. **Migrate `ExecutionMode` to @mset/types**
   - Move type definition to socket
   - Allow plugins to add custom modes

2. **Fix Fluent API getSecret**
   - Must use context's grant-aware path
   - Ensure audit events fire

### Medium-term

3. **Standardize Provider Pattern**
   - All providers should use module augmentation
   - Create template/scaffolding

4. **Unify Topology Building**
   - Chain-builder should use `@mset/topology` utilities
   - Remove inline graph construction

### Long-term

5. **Reduce Context Hotspot**
   - `context/impl.ts` has 5 changes in 100 commits
   - Consider extracting stable parts to separate file

6. **Document Architecture Invariants**
   - "No cross-layer imports"
   - "All extensions via augmentation"
   - "Grants are the foundation"

---

## 7. Summary

| Finding | Severity | Action |
|---------|----------|--------|
| Fluent getSecret bypasses grants | High | Fix immediately |
| ExecutionMode cross-cuts layers | Medium | Migrate to @mset/types |
| Provider patterns inconsistent | Medium | Create template |
| Topology built inline in fluent | Low | Unify later |
| Context impl is hotspot | Low | Monitor |

**Overall Assessment**: The recent refactoring (handler registry, type socket, grant-aware secrets) addressed major issues. The remaining gaps are:
1. Fluent API still not fully integrated with unified model
2. ExecutionMode needs to move to type socket
3. Provider pattern should be standardized
