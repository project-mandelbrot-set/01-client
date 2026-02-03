# Gap Analysis: pit-violation-fix

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-26
- **Commits Reviewed**: 1 (4ee9875)
- **Patterns Found**: 3

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| Compile-Time Capability Safety | `docs/research/gherkin-runbook-paradigm.md` | `@mset/contrib/src/define-provider.ts` | The core philosophy of "TypeScript refuses to compile code calling non-existent methods" is preserved via `defineProvider`'s `attach` method, which returns `never` if grants are missing. |
| Explicit Grant Requirements | `docs/research/gherkin-runbook-paradigm.md` | `@mset/contrib/src/define-provider.ts` | Providers still explicitly declare their requirements (e.g., `.requires(capGrant('execute'))`), similar to the historical `ITailscaleProvider<C>`. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| Granular Method Intersection Types | `docs/research/gherkin-runbook-paradigm.md` | 511-530 | MEDIUM | `git show 4ee9875:docs/research/gherkin-runbook-paradigm.md` |
| `requireCapability` Runtime Helper | `docs/research/gherkin-runbook-paradigm.md` | 506 | LOW | `git show 4ee9875:docs/research/gherkin-runbook-paradigm.md` |

**Note on Granular Types**: The historical pattern allowed a single provider instance to expose different methods based on the generic `C`. For example, `rotateKey()` only existed if `C extends 'mutate'`. Current providers (e.g., `TailscaleProvider`) are "all-or-nothing" — you either have the grants to get the full API, or you get `never`. The fine-grained method visibility has been lost in favor of simpler provider-level gating.

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `requireExecute(state)` Step Helper | `RunbookPhase` in `defineGiven(...)` | The imperative check inside step definitions (`requireExecute`) has been evolved into a declarative phase system (`defineGiven(..., 'pending', 'authorized', ...)`). The `RunbookState` type now encodes the capability level (`authorized` = execute, `escalated` = mutate), preserving the type safety but changing the DX. |
| `ITailscaleProvider<C>` | `ProviderDefinition` | The manual generic interface pattern has been replaced by the `defineProvider` builder, which abstracts away the type complexity but enforces the same safety guarantees at the provider boundary. |

## Recommendations
1. **[MEDIUM]** **Document the "All-or-Nothing" Trade-off**: The shift from granular method visibility to provider-level gating simplifies the type system but reduces "Least Privilege" at the code level (e.g., you can't pass a "read-only Tailscale provider" to a function easily). We should document this trade-off in `packages/contrib/contrib/README.md`.
2. **[LOW]** **Formalize `escalated` Phase**: The `RunbookPhase` concept (`pending`, `authorized`, `escalated`) effectively replaces the granular `requireMutate` checks. We should ensure `escalated` is consistently used for destructive operations across all runbooks to maintain the spirit of the original "mutate" capability check.
