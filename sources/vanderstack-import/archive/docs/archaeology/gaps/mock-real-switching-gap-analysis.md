# Gap Analysis: mock-real-switching

## Summary
- **Reviewer**: Jules
- **Date**: 2024-05-18
- **Commits Reviewed**: 0 (No historical commits provided in corpus)
- **Patterns Found**: 5

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| Fluent API Mocking | `mock.api` (implied) | `packages/client/client-fluent/src/chain-builder.ts` | `mset({ mock: true })` and `promoteToMock()` are fully implemented |
| Mock Executor | `configureMock` (implied) | `packages/core/executor/src/mock/executor.ts` | `MockExecutor` and `configureMock` exist |
| Execution Modes | N/A | `packages/core/executor/src/types.ts` | `ExecutionMode` ('real', 'mock', 'trace', 'dryrun') is central type |
| Provider Mocking | N/A | `packages/client/client-fluent/src/use-providers.ts` | Providers use `ChainExecutor` which respects builder's mock mode |
| Segmented Execution | N/A | `packages/client/client-fluent/src/chain-builder.ts` | Mixed real/mock steps supported via `executeWithMode` logic |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| Test Fixtures | `test.fixture` (implied) | N/A | LOW | N/A (Concept likely evolved into `configureMock`) |
| Context Factory Mocking | N/A | `packages/core/context/src/factory.ts` | MEDIUM | Manual implementation required in Context API |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| Global Mock Config | `configureMock` | `configureMock` in `executor/mock` | Still global, but now integrated with `mset({ mock: true })` via `MockExecutor` fallback |
| Provider Isolation | Independent Providers | `ChainExecutor` Interface | Providers now delegate execution back to the chain builder, inheriting its mode (real/mock) automatically |

## Recommendations
1. **[MEDIUM]** Add a `mock` option to `createContext` or a `createMockContext` helper to bring the "first-class mocking" experience to the Explicit API, matching the Fluent API's ease of use.
2. **[LOW]** Document `configureMock` more prominently in `testing-ethos.md` or `mock-real-switching.md` as the primary way to inject test fixtures.
