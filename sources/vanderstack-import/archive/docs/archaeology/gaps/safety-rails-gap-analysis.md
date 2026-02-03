# Gap Analysis: safety-rails

## Summary
- **Reviewer**: Jules
- **Date**: 2025-05-13
- **Commits Reviewed**: 3 (c89c0c9, dfecb13, 4ee9875)
- **Patterns Found**: 3

## Patterns Preserved ✅

| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| Topology Schema | `packages/core/topology/src/schema.ts` | `packages/core/topology/src/schema.ts` | The core schema types (`TopologySchema`, `HostSchema`) and network capability types (`CanDirectSSH`, etc.) are preserved intact. |
| ProdGuard | `packages/tooling/prod-guard` | `packages/tooling/prod-guard` | Preserved as an extension (`ProdGuardExtension`) but not integrated into the `mset()` fluent builder by default. |

## Patterns Missing 🔴

| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| Typed Chain Implementation | `packages/client/client-fluent/src/typed-mset.ts` | 331 | **CRITICAL** | `git show c89c0c9:packages/client/client-fluent/src/typed-mset.ts` |
| Typed Chain Interface (Impl) | `packages/client/client-fluent/src/typed-chain.ts` | 228 | **CRITICAL** | `git show c89c0c9:packages/client/client-fluent/src/typed-chain.ts` |
| Conditional Capability Types | `docs/research/gherkin-runbook-paradigm.md` | N/A | **HIGH** | N/A (Documentation concept not implemented) |

## Patterns Evolved 🔄

| Historical | Current | What Changed |
|------------|---------|--------------|
| Conditional Capabilities | `TailscaleProvider<C>` with conditional methods | `defineProvider().requires(...)` | The historical concept of methods *only existing* if a capability is present (via conditional types) has been replaced by `defineProvider`. The new pattern ensures the provider cannot be *attached* without grants, but once attached, the full API is exposed. This loses the fine-grained per-method compile-time safety described in `4ee9875`. |

## Recommendations
1. **[CRITICAL]** Restore `typed-mset.ts` and `typed-chain.ts` to `packages/client/client-fluent/src/`. The interfaces exist in `typed-chain-interfaces.ts` but the implementation is missing, leaving the "Topology Safety" feature incomplete.
2. **[HIGH]** Review the decision to abandon conditional capability types. If `defineProvider` is the standard, verify if runtime checks in `attach` are sufficient for safety, or if the "compile-time footgun elimination" goal needs to be revisited.
3. **[MEDIUM]** Consider adding `ProdGuard` integration options to `mset()` builder options (e.g., `mset({ prodGuard: true })`) to make it more accessible for fluent API users.
