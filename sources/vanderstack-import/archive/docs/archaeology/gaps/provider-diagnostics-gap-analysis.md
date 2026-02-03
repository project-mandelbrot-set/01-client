# Gap Analysis: provider-diagnostics

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-27
- **Commits Reviewed**: 8
- **Patterns Found**: 6

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| DiagnosticsProvider | commit:7ca67b4 | packages/providers/provider-diagnostics | Implemented as a separate provider package |
| SystemProvider | commit:7ca67b4 | packages/providers/provider-system | Implemented as a separate provider package |
| logs() implementation | commit:b1a21a1 | packages/providers/provider-diagnostics/src/provider.ts | Logic moved from builder to provider |
| diagnosticSnapshot() implementation | commit:91107f9 | packages/providers/provider-diagnostics/src/provider.ts | Logic moved from builder to provider |
| getHistory() | commit:32e6203 | packages/client/client-fluent/src/chain-builder.ts | Remains on builder as it relies on internal trace records |
| AgentDiagnosticError usage | commit:7ca67b4 | packages/client/client-fluent/src/chain-builder.ts | extensively used for error enrichment |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| README.md documentation update | commit:32e6203 | packages/client/client-fluent/README.md | MEDIUM | N/A (Manual update needed) |
| FEATURE_INVENTORY.md update | commit:32e6203 | docs/FEATURE_INVENTORY.md | LOW | N/A (Manual update needed) |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| Direct `logs()` method on builder | `.use(DiagnosticsProvider).logs()` | Moved to opt-in provider to reduce builder bloat ("God Object" anti-pattern) |
| Direct `diagnosticSnapshot()` method on builder | `.use(DiagnosticsProvider).snapshot()` | Renamed to `snapshot()` within provider context |
| Direct `hasCommands()` method on builder | `.use(SystemProvider).hasCommands()` | Moved to system provider |
| Direct `rebootAndWait()` method on builder | `.use(SystemProvider).rebootAndWait()` | Moved to system provider |
| Direct `service()` method on builder | `.use(SystemProvider).service()` | Moved to system provider |

## Recommendations
1. **[MEDIUM]** Update `packages/client/client-fluent/README.md` to reflect that `logs()` and `diagnosticSnapshot()` are no longer direct methods on the chain builder, but require `.use(DiagnosticsProvider)`.
2. **[LOW]** Update `docs/FEATURE_INVENTORY.md` to correctly classify these features under their respective providers rather than as core client-fluent features.
