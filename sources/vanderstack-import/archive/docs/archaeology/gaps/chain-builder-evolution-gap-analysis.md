# Gap Analysis: chain-builder-evolution

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-20
- **Commits Reviewed**: 4
- **Patterns Found**: 4

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| Runtime Topology Tracking | `2c1fc79:packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | Fully preserved with `runtimeTopology`, `runtimeAddHost`, `inspectTopology`. |
| Doc Warning: Do NOT Extend | `9180a9a:packages/contrib/contrib/README.md` | `packages/contrib/contrib/README.md` | The warning "⚠️ Critical: Do NOT Extend FluentChainBuilder" is present verbatim. |
| Doc Warning: Progressive Enhancement | `9180a9a:docs/philosophy/progressive-enhancement.md` | `docs/philosophy/progressive-enhancement.md` | The note about provider access via `.use()` is preserved. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| Educational Patterns | `cf74834:packages/client-impl/src/builder/educational-patterns.ts` | 41 | MEDIUM | `git show cf74834:packages/client-impl/src/builder/educational-patterns.ts` |
| Target Validation | `cf74834:packages/client-impl/src/builder/node-builder.ts` | 5 | MEDIUM | `git show cf74834:packages/client-impl/src/builder/node-builder.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| NodeBuilderImpl (Type-State) | `d48648b:packages/client-impl/src/builder/node-builder.ts` | `FluentChainBuilder` (Proxied Thenable) | The "Type-State Builder" pattern (`NodeBuilderImpl<C, S>`) was replaced by the "Proxied Thenable" pattern in `FluentChainBuilder`. The explicit generic tracking of capabilities (`C`) and secrets (`S`) at the builder level was traded for a more dynamic, scripting-friendly approach in the fluent client, though capability tracking remains in the underlying `IContext`. |
| HybridFactory | `d48648b:packages/client-impl/src/builder/hybrid-factory.ts` | `mset()` factory | The complex factory creating `ProductionGuard -> Topology -> RealExecutor` chains was replaced by the simpler `mset()` factory which configures executors via the `ExecutorOptions` and `mset` options. |

## Recommendations
1. **[MEDIUM]** Recover `checkEducationalPatterns` logic from `cf74834`. This logic provided valuable "pit of success" guidance (e.g., suggesting `.docker()` instead of `exec('docker exec ...')`). It should be integrated into `FluentChainBuilder.exec` or an executor middleware.
2. **[MEDIUM]** Recover `validateTarget` logic. The sanitization of target names (preventing shell injection in target identifiers) is a safety feature that seems to have been lost in the transition.
