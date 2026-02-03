# Client Layer Terminology Remediation Plan

*Date: 2026-01-21*
*Based on: [2026-01-21-client-layer-terminology-analysis.md](./2026-01-21-client-layer-terminology-analysis.md)*

## Status: ✅ Phase 1-4 Complete

Phases 1-4 have been executed. Services have been renamed, domain properties added, and the `providers/` directory renamed to `services/`.

> [!IMPORTANT]
> **Clean break approach**: No backward-compatible aliases. All references must be updated completely. Verify with `pnpm build` and `pnpm test` after each phase.

---

## Phase 1: Core Interface Renames ✅

### 1.1 Base Interface Changes

| File | Change | Status |
|------|--------|--------|
| `src/core/upgrade-providers.ts` | Added `DomainService<D, API>` interface | ✅ |
| `src/core/upgrade-providers.ts` | Added `CoreService`, `MsetService`, `InfraService` type aliases | ✅ |
| `src/core/sealed-kernel.ts` | `Plugin<K, API>` → keep (base interface) | - |
| `src/core/sealed-kernel.ts` | `ChainProjection<In, Out>` → keep | - |

### 1.2 Type Aliases Added ✅

```typescript
// In src/core/upgrade-providers.ts
type Domain = 'core' | 'mset' | 'mset:infra' | string;
type CoreService<API> = DomainService<'core', API>;
type MsetService<API> = DomainService<'mset', API>;
type InfraService<API> = DomainService<'mset:infra', API>;
```

---

## Phase 2: Directory Rename ✅

- [x] `src/providers/` → `src/services/`

All 27 files moved. Import paths updated in:
- `kernel/index.ts` (24 import statements)
- `profiles/index.ts` (7 import statements)
- `index.ts` (3 import statements)

---

## Phase 3: Export Constant Renames ✅

### 3.1 Core Services (domain: `'core'`) ✅

| File | Current Export | New Export | Status |
|------|----------------|------------|--------|
| `claim/index.ts` | `ClaimProvider` | `ClaimService` | ✅ |
| `mode/index.ts` | `ModeProvider` | `ModeService` | ✅ |
| `context/index.ts` | `ContextProvider` | `ContextService` | ✅ |
| `guard/index.ts` | `GuardProvider` | `GuardService` | ✅ |
| `lazy/index.ts` | `LazyProvider` | `LazyService` | ✅ |
| `explain/index.ts` | `ExplainProvider` | `ExplainService` | ✅ |
| `profile/index.ts` | `ProfileProvider` | `ProfileService` | ✅ |
| `secret/index.ts` | `SecretProvider` | `SecretService` | ✅ |

### 3.2 Non-SessionPlugin Types (not renamed)

| File | Export | Reason |
|------|--------|--------|
| `audit-provider.ts` | `AuditProvider` | ChainProjection pattern, not SessionPlugin |
| `safe-provider.ts` | `SafeProvider` | ChainProjection pattern |
| `unsafe-provider.ts` | `UnsafeProvider` | ChainProjection pattern |
| `feature-api-registry-provider.ts` | `FeatureAPIRegistryProvider` | ChainProjection pattern |
| `strategy/index.ts` | StrategyProvider | Not SessionPlugin |
| `diagnostic/index.ts` | DiagnosticProvider | Not SessionPlugin |
| `plan/index.ts` | PlanProvider | Not SessionPlugin |
| `thenable/index.ts` | ThenableProvider | Not SessionPlugin |
| `namespace/*.ts` | Various | Not SessionPlugin |

### 3.3 Infrastructure Services (domain: `'mset:infra'`) ✅

| File | Current Export | New Export | Status |
|------|----------------|------------|--------|
| `exec/index.ts` | `ExecProvider` | `ExecService` | ✅ |
| `navigation/index.ts` | `NavigationProvider` | `NavigationService` | ✅ |

---

## Phase 4: Add Domain Property

Each service must add a `domain` property:

```typescript
// Example: ClaimService
export const ClaimService: CoreService<ClaimAPI<Grant>> = {
    domain: 'core',  // NEW
    name: 'ClaimService',
    attach(kernel) { ... },
};

// Example: ExecService
export const ExecService: InfraService<ExecAPI> = {
    domain: 'mset:infra',  // NEW
    name: 'ExecService',
    attach(kernel) { ... },
};
```

### 4.1 Domain Assignments

| Service | Domain |
|---------|--------|
| ClaimService | `'core'` |
| ModeService | `'core'` |
| ContextService | `'core'` |
| GuardService | `'core'` |
| LazyService | `'core'` |
| AuditService | `'core'` |
| ExplainService | `'core'` |
| ProfileService | `'core'` |
| SecretService | `'core'` |
| SafeService | `'core'` |
| UnsafeService | `'core'` |
| StrategyService | `'core'` |
| DiagnosticService | `'core'` |
| PlanService | `'core'` |
| ThenableService | `'core'` |
| PluginRegistry | `'core'` |
| TopologyService | `'mset'` |
| ExecService | `'mset:infra'` |
| NavigationService | `'mset:infra'` |

---

## Phase 5: Update Imports/Exports

### 5.1 Re-export Files

| File | Updates Needed | Status |
|------|----------------|--------|
| `src/index.ts` | Update all provider exports to service names | [ ] |
| `src/kernel/index.ts` | Update imports and factory | [ ] |
| `src/core/index.ts` | Update interface exports | [ ] |

---

## Phase 6: Documentation Updates

| File | Updates Needed | Status |
|------|----------------|--------|
| All service files | Update JSDoc comments | [ ] |
| README.md | Update terminology | [ ] |
| `docs/architecture/*.md` | Update references | [ ] |

---

## Deferred: Implementation Fixes

These are **not** part of the terminology remediation but identified for future work:

| Issue | File | Description |
|-------|------|-------------|
| ⚠️ AuditService pattern | `audit-service.ts` | Refactor from ChainProjection to API-only service |
| ⚠️ GuardProvider @deprecated | `guard/index.ts` | Remove deprecation annotation |

---

## Execution Order

1. **Phase 1**: Core interface changes (foundation)
2. **Phase 4**: Add domain property to all services
3. **Phase 3**: Rename export constants
4. **Phase 2**: Rename files/directories
5. **Phase 5**: Update imports/exports with deprecation aliases
6. **Phase 6**: Documentation

---

## Risk Mitigation

- **Clean break**: No aliases - all references must be updated
- Run `pnpm build` and `pnpm test` after each phase
- Commit after each successful phase for easy rollback

---

## Verification

- [ ] `pnpm build` passes
- [ ] `pnpm test` passes (128 tests)
- [ ] No TypeScript errors
- [ ] `grep -r "Provider" src/` shows no remnants (except Plugin interface)
