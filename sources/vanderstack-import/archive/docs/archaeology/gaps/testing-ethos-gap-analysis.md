# Gap Analysis: testing-ethos

## Summary
- **Reviewer**: Jules
- **Date**: 2026-02-13
- **Commits Reviewed**: 1 (Recovered 59ce49b)
- **Patterns Found**: 4

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **Testing Philosophy** | `docs/guides/testing-ethos.md` | `docs/guides/testing-ethos.md` | Document was correctly recovered and describes the intended ethos. |
| **Test Context Helpers** | `packages/tooling/testing` | `packages/tooling/testing/src/index.ts` | `createMockContext` and `createExecContext` are fully implemented and exported. |
| **Gherkin Integration** | `packages/client/runbook` | `packages/client/runbook` | `cucumber.js` and `features/` directory structure exist; `ssh-chaining.feature` demonstrates usage. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| **`@real` Tag Usage** | `docs/guides/testing-ethos.md` | N/A | HIGH | `git show 59ce49b:packages/client-impl/test/cucumber.js` (Hypothetical - implementation missing) |
| **Graceful Degradation** | `docs/guides/testing-ethos.md` | N/A | HIGH | `git show 59ce49b:packages/client-impl/test/utils.ts` (Hypothetical - `canRunRealTests` missing) |
| **Ephemeral Factories** | `packages/client-impl/test/factories` | N/A | MEDIUM | `git show 59ce49b:packages/client-impl/test/factories` (Missing `EphemeralLxcFactory`) |
| **Feature Suite** | `features/` | N/A | MEDIUM | `git show 23a508f:features/deployment.feature` (Missing `deployment`, `real-infrastructure`, `secrets` features) |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| **Feature Organization** | `features/*.feature` | `packages/client/runbook/features/integration/*.feature` | Feature files are now namespaced under `integration/` in the `runbook` package rather than root. |
| **Mocking Strategy** | `@mock` tag (implied) | `@mocked` tag | The existing feature file uses `@mocked` instead of `@mock` or `@real` tags. |

## Recommendations
1. **[CRITICAL]** Restore the `canRunRealTests` helper pattern in `@mset/testing` to enable graceful degradation for integration tests.
2. **[HIGH]** Implement the `@real` tag configuration in `packages/client/runbook/cucumber.js` (excluding it by default) to separate fast CI tests from slow real infra tests.
3. **[MEDIUM]** Re-implement `EphemeralLxcFactory` in `packages/providers/provider-k3s-lxc-cluster` to support test resource cleanup.
4. **[MEDIUM]** Recover the missing feature files (`deployment.feature`, `secrets.feature`) to restore full scenario coverage.
