# Gap Analysis: observability

## Summary
- **Reviewer**: Jules
- **Date**: 2025-02-18
- **Commits Reviewed**: 4
- **Patterns Found**: 6

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `TraceExecutor` | `f8b2dce:@mset/exec-trace` | `packages/core/executor/src/trace/executor.ts` | Structurally merged back into core executor package, but functionality preserved. |
| `AgentDiagnosticError` | `fe6b433:@mset/agent-errors` | `packages/tooling/agent-errors/src/diagnostic-error.ts` | Fully preserved including `AgentDiagnostics` interface. |
| `withErrorEnrichment` | `fe6b433:@mset/middleware-errors` | `packages/tooling/middleware-errors/src/middleware.ts` | Fully preserved middleware pattern. |
| `AuditVisitor` / `AuditCollector` | `f8b2dce:@mset/audit` | `packages/core/audit/src/` | Fully preserved. |
| `Observer` | `f8b2dce:@mset/context` | `packages/core/context/src/types.ts` | Interface definition preserved. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `MockRule` Interface | `4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts` | 32-53 | HIGH | `git show 4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts` |
| `MockerExecutor` (Rich Rules) | `4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts` | 87-230 | HIGH | `git show 4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts` |
| Mock Factories (`mockPattern`, `mockCommand`, etc.) | `4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts` | 235-348 | HIGH | `git show 4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `TraceExecutor` Package | `@mset/exec-trace` | `packages/core/executor` | The dedicated package `@mset/exec-trace` was dissolved and `TraceExecutor` was moved back into the core `@mset/executor` package structure. |
| `MockExecutor` Implementation | `MockerExecutor` (Rule-based) | `MockExecutor` (Config-based) | The historical `MockerExecutor` supported an ordered list of `MockRule` objects with matchers and responders. The current `MockExecutor` uses a simpler `MockConfig` with a `defaultOutput` and a basic `mockOutputs` Map (string/RegExp -> string). The complex rule management (add/prepend/remove rules) and fallback strategies ('trace', 'empty', 'error') were lost. |
| Fluent Error Enrichment | Middleware usage | Inline helper | The `FluentChainBuilder` now uses an inline `executeWithEnrichment` helper that manually calls `enrichError` and `AgentDiagnosticError` logic, rather than wrapping the executor with the `withErrorEnrichment` middleware function directly, though the effect is similar. |

## Recommendations
1. **[HIGH]** Restore the rich `MockerExecutor` capabilities. The current `MockExecutor` is too primitive for complex testing scenarios that require stateful or pattern-based mocking (e.g., simulating specific command outputs for different hosts). Recover the `MockRule` interface and factory functions (`mockPattern`, `mockCommand`, `mockHost`) from commit `4a0ccb0`.
2. **[MEDIUM]** Re-evaluate the package merging of executors. While consolidating `TraceExecutor` into `packages/core/executor` simplifies the package graph, ensure that the clear separation of concerns (and opt-in nature) envisioned in `f8b2dce` is maintained via exports.
3. **[LOW]** Align `FluentChainBuilder` error handling with the standard middleware pattern. Using `withErrorEnrichment` directly would be more consistent than the custom inline implementation.
