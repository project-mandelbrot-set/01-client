# Gap Analysis: Design Docs vs. Current Implementation

**Date**: 2025-12-31  
**Purpose**: Compare archaeological research documents against current `main` branch implementation to identify discrepancies and recovery candidates.

---

## Executive Summary

| Feature Area | Design Doc Status | Implementation Status | Gap? |
|--------------|------------------|----------------------|------|
| **Grant Type System** | Unified CapGrant, SecGrant, PlatGrant, StateGrant | ✅ Implemented + TopoGrant, ResourceGrant, EnvGrant (more than design) | No |
| **TraceExecutor** | Proposed as safe default | ✅ Implemented (`packages/core/executor/src/trace/`) | No |
| **MockExecutor** | Pattern-matching mock responses | ✅ Implemented (`packages/core/executor/src/mock/`) | No |
| **Per-Hop Execution Modes** | Proposed but deferred to "Option A" (separate scripts) | ⚠️ Not directly implemented | Partial |
| **Default Trace Mode** | Proposed: `createNode()` starts in trace mode | ❓ Needs verification | Check |
| **StateGrant Auditing** | Full event sourcing with AuditedPipeline | ❌ Type only, no runtime auditing | **YES** |
| **Lazy Secret Resolution** | JIT, grant-aware, audited | ✅ Implemented (`secretResolver` in ExecutorOptions, `getSecret` grant-aware) | No |

---

## Detailed Findings

### 1. Grant Type System ✅ MATCHES

**Design**: `auditable-state-propagation.md` proposes CapGrant, SecGrant, PlatGrant, StateGrant, ConfigGrant

**Current**: `packages/core/grants/src/types.ts` implements:
- CapGrant ✅
- SecGrant ✅
- PlatGrant ✅
- TopoGrant ✅ (additional)
- StateGrant ✅
- ResourceGrant ✅ (additional)
- EnvGrant ✅ (additional)

**Assessment**: Current implementation has **MORE** grant types than designed, indicating feature expansion beyond original vision.

---

### 2. Execution Model ✅ MOSTLY MATCHES

**Design**: `execution-model-design.md` proposes:
- TraceExecutor - "safe default"
- MockerExecutor - pattern-matching
- Per-hop execution modes
- Default trace mode

**Current**:
- `TraceExecutor` ✅ exists (`packages/core/executor/src/trace/executor.ts`)
- `MockExecutor` ✅ exists (`packages/core/executor/src/mock/executor.ts`)
- `DryRunExecutor` ✅ exists
- `RealExecutor` ✅ exists
- Per-hop modes: ❌ Not implemented (design doc recommended "Option A: separate scripts")

**Assessment**: Core executors implemented. Per-hop modes intentionally deferred per design doc.

---

### 3. StateGrant Auditing ❌ NOT IMPLEMENTED

**Design**: `auditable-state-propagation.md` proposes `AuditedPipeline<Available>` class that:
- Tracks events for all get/set operations
- Returns expanded type on `.set()` calls
- Enforces grant check on `.get()` calls
- Exports audit trail with dependency graph

**Current**: 
- StateGrant TYPE exists in `@mset/grants` ✅
- `getState()` / `setState()` methods on context: ❌ **NOT FOUND** in `packages/core/context/src/`
- Event sourcing for state changes: ❌ Not implemented
- Dependency graph generation: ❌ Not implemented
- AuditedPipeline class: ❌ Not implemented

**Assessment**: StateGrant exists as a type for the grant system, but the **runtime auditing infrastructure** described in the design doc was never implemented. This is a significant gap.

**Value Proposition**: The design proposed using StateGrant for:
1. Compile-time enforcement of state dependencies between pipeline steps
2. Full audit trail with source tracking ("this value came from Tailscale API")
3. Dependency graph for compliance reporting

**Recovery Recommendation**: 
- Consider implementing `AuditedPipeline<Available>` as described in `auditable-state-propagation.md`
- Or document why this was explicitly excluded from scope

---

### 4. Lazy Secret Resolution ✅ MATCHES

**Design**: `auditable-state-propagation.md` proposed JIT, grant-aware secret resolution

**Current**: 
- `secretResolver` interface in `ExecutorOptions` with `{ value, source }` return
- Grant-aware `getSecret` in context (from research doc `10-secrets-grants-disconnect.md`)
- Commit `b1707fa` confirmed: "feat(secrets): implement lazy, grant-aware secret resolution in mset()"

**Assessment**: Fully implemented and recently fixed.

---

### 5. Bridge Pattern ⚠️ NEEDS VERIFICATION

**Design**: `code-first-vs-runbook-first.md` proposes every operation available as:
- Typed core function (code-first)
- Step wrapper (runbook-first)

**Current**: Fluent API (`mset()`) provides code-first. Runbook/Gherkin integration needs verification.

---

## Recommendations

### High Priority (Feature Gaps)

1. **Verify StateGrant Auditing**
   - Check if `AuditedPipeline` pattern is implemented
   - Verify dependency graph generation for audit trails

2. **Verify Default Trace Mode**
   - Check if `createContext()` defaults to trace mode
   - Design doc proposed this as "Pit of Success" default

### Medium Priority (Documentation Gaps)

3. **Document Per-Hop Execution Decision**
   - Design doc chose "Option A: separate scripts" over native per-hop modes
   - Document this decision for future contributors

4. **Cross-reference Runbook/Gherkin Integration**
   - Verify Bridge Pattern is documented for contributors

### Low Priority (Nice-to-Have)

5. **MockRule Factories**
   - Design proposes `mockPattern()`, `mockCommand()`, `mockHost()` helpers
   - Check if these factory functions exist or need creation

---

## Files to Examine for Recovery

| Feature | Location in main-backup | Check in main |
|---------|------------------------|---------------|
| AuditedPipeline | `23a508fa^:packages/client-impl/...` | `packages/core/context/` |
| StateGrant usage | `#StateGrant` grep results | `packages/core/grants/` |
| Mock rule factories | Design doc only | `packages/core/executor/src/mock/` |

---

## Conclusion

The archaeological research documents reveal that **most core features have been implemented** on the current `main` branch. Key gaps are:

1. **Potential**: StateGrant auditing may be incomplete (needs verification)
2. **By Design**: Per-hop execution modes intentionally deferred
3. **Documentation**: Architecture decisions need public documentation for launch

The Grant type system is actually **richer** than originally designed, with TopoGrant, ResourceGrant, and EnvGrant as extensions.
