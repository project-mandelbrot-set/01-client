# Gap Analysis: integration-testing

## Summary
- **Reviewer**: Jules
- **Date**: 2025-10-25
- **Commits Reviewed**: 14
- **Patterns Found**: 18

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `createStreamExecutor` | `4ebd5d0:packages/core/provider-core/src/streaming.ts` | `packages/core/provider-core/src/streaming.ts` | Centralized streaming abstraction is fully preserved. |
| `PipelineExtension` Integration Tests | `eeca166:packages/core/pipeline/tests/extension-integration.test.ts` | `packages/core/pipeline/tests/extension-integration.test.ts` | Integration tests for audit capture are present. |
| `CommunityScriptsProvider` Integration | `5ad36a1:examples/test-community-scripts-integration.ts` | `packages/providers/provider-community-scripts` | Provider implementation exists, though specific example file may be moved/evolved. |
| `FluentChainBuilder.vault()` | `3a539b7:packages/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | Vault integration in fluent chain builder is preserved. |
| `parseResult` Utility | `873ee2e:packages/core/executor/README.md` | `packages/core/executor/src/result-utils.ts` | Result parsing utilities are present. |
| `ProviderRegistry` Integration | `6500333:packages/client-fluent/src/fluent-context.ts` | `packages/client/client-fluent/src/fluent-context.ts` | Registry lookup in fluent context is preserved. |
| `CommunityScriptsProvider` Exports | `2f30f4d:packages/providers/provider-community-scripts` | `packages/providers/provider-community-scripts/src/index.ts` | `validateScriptSHA`, `captureCurrentSHAs`, etc. are exported. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `packages/client-impl` | `59ce49b:packages/client-impl` | All | **CRITICAL** | `git show 59ce49b:packages/client-impl` |
| Gherkin Test Suite (`features/*.feature`) | `59ce49b:packages/client-impl/tests/features` | ~200 | **HIGH** | `git show 59ce49b:packages/client-impl/tests/features` |
| `EphemeralLxcFactory` | `59ce49b:packages/client-impl/src/testing/ephemeral-factory.ts` | 173 | **HIGH** | `git show 59ce49b:packages/client-impl/src/testing/ephemeral-factory.ts` |
| `cleanup-orphans.ts` Script | `59ce49b:packages/client-impl/scripts/cleanup-orphans.ts` | 51 | **MEDIUM** | `git show 59ce49b:packages/client-impl/scripts/cleanup-orphans.ts` |
| `docs/requirements.md` (R-INTG-xx) | `3c70c45:docs/requirements.md` | 258 | **HIGH** | `git show 3c70c45:docs/requirements.md` |
| `docs/why-01-client.md` | `59ce49b:docs/why-01-client.md` | 156 | **MEDIUM** | `git show 59ce49b:docs/why-01-client.md` |
| `test-config.ts` (Dry Run Consolidation) | `59ce49b:packages/client-impl/tests/test-config.ts` | 144 | **MEDIUM** | `git show 59ce49b:packages/client-impl/tests/test-config.ts` |
| `VaultManager` (Singleton) | `545564f:packages/client-impl/src/secrets/vault-manager.ts` | 196 | **MEDIUM** | `git show 545564f:packages/client-impl/src/secrets/vault-manager.ts` |
| `DeploymentService` | `59ce49b:packages/client-impl/src/services/deployment.ts` | 205 | **LOW** | `git show 59ce49b:packages/client-impl/src/services/deployment.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `ShellProvider` Streaming | Custom implementation in `provider-shell` | Uses `createStreamExecutor` from `@mset/provider-core` | Code deduplicated, now uses centralized factory. |
| `SshProvider` Streaming | Custom implementation in `provider-ssh` | Uses `createStreamExecutor` from `@mset/provider-core` | Code deduplicated, now uses centralized factory. |
| `mset()` Fluent API | `packages/client-fluent` | `packages/client/client-fluent` | Package moved to `packages/client/` scope. |
| Runbook Implementation | `packages/client-impl/tests/features` | `packages/client/runbook` | Runbook infrastructure partially exists but lacks the comprehensive test suite of the legacy implementation. |
| Secret Management | `packages/client-impl/src/secrets` | `@mset/secrets` (`packages/core/secrets`) | Secret management moved to core package; `VaultManager` singleton pattern seems replaced by `VaultSecretProvider` usage. |

## Recommendations
1. **[CRITICAL]** Recover the Gherkin test suite (`features/` and `step-definitions/`) from `packages/client-impl`. These tests provided critical validation for authorization, deployment, and real infrastructure interactions that appear missing in the current `runbook` package.
2. **[HIGH]** Restore `docs/requirements.md` section 15 (Integration Requirements). This documentation defines the contract for context-topology and context-secrets integration which is essential for enterprise features.
3. **[HIGH]** Recover `EphemeralLxcFactory` and `cleanup-orphans.ts`. These utilities are vital for safe integration testing against real Proxmox infrastructure without leaving garbage artifacts.
4. **[MEDIUM]** Evaluate if `VaultManager` (singleton) features need to be ported to `@mset/secrets` or if the current `VaultSecretProvider` is sufficient. The legacy manager handled key loading from multiple sources which might be useful.
