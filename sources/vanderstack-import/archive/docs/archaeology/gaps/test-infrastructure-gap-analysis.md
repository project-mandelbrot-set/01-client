# Gap Analysis: test-infrastructure

## Summary
- **Reviewer**: Jules
- **Date**: 2024-05-22
- **Commits Reviewed**: 6
- **Patterns Found**: 8

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `TraceExecutor` | `4a0ccb0:packages/client-impl/src/execution/trace-executor.ts` | `packages/core/executor/src/trace/executor.ts` | Concept preserved, implementation simplified. |
| `DryRunExecutor` | `52437de:packages/exec-dryrun/src/executor.ts` | `packages/core/executor/src/dryrun/executor.ts` | Preserved as combination of trace logging + mock data. |
| `withAutoMock` | `fd63a5a:packages/contrib/src/define-provider.ts` | `packages/contrib/contrib/src/define-provider.ts` | Preserved and widely used in provider definitions. |
| `ZeroToOne` Runbook | `a393c5a:packages/runbooks/zero-to-one/src/runner.ts` | `packages/runbooks/zero-to-one/src/runner.ts` | Logic and structure fully preserved. |
| Test Context Helpers | `packages/tooling/testing/src/index.ts` | `packages/tooling/testing/src/index.ts` | `createMockContext`, `createExecContext` preserved. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `MockerExecutor` (Rule Engine) | `4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts` | 348 | MEDIUM | `git show 4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts` |
| `mockPattern` Factory | `4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts` | 15 | MEDIUM | `git show 4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts` |
| `mockCommand` Factory | `4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts` | 10 | MEDIUM | `git show 4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts` |
| `mockHost` Factory | `4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts` | 10 | LOW | `git show 4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts` |
| `mockContainer` Factory | `4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts` | 10 | LOW | `git show 4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts` |
| `mockJson` Factory | `4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts` | 12 | LOW | `git show 4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| **Trace History** | `TraceExecutor` maintained an internal `trace: TraceEntry[]` array. | `TraceExecutor` is stateless (logs only). History is now tracked in `FluentChainBuilder` via `traceRecords`. |
| **Mocking Strategy** | `MockerExecutor` used a sophisticated Rule/Matcher engine. | `MockExecutor` uses a simple `Map<string | RegExp, string>` configuration via `configureMock`. Complex mocking is delegated to Provider `withAutoMock` strategies. |
| **Dry Run Output** | `DryRunExecutor` returned complex `ExecutorResult`. | `DryRunExecutor` returns standard `ExecutorResult` with `mode: 'dry-run'` and `traced: true`. |

## Recommendations
1. **[MEDIUM]** Evaluate if the advanced `MockerExecutor` rule engine is needed for complex integration tests where simple RegExp matching is insufficient. If so, recover `packages/client-impl/src/execution/mocker-executor.ts`.
2. **[LOW]** Consider re-introducing helper factories (`mockPattern`, `mockCommand`) as utilities for `configureMock` to improve readability of test setup.
3. **[INFO]** Documentation should clarify that "Trace History" is now accessed via `chain.getHistory()` rather than inspecting the executor directly.
