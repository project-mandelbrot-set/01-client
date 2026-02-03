# Gap Analysis: chain-steps

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-27
- **Commits Reviewed**: 13
- **Patterns Found**: 12

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `mset()` fluent chain builder | `e1c10ea:packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | Implements `RootChainBuilder` |
| Proxied Thenable pattern | `2ca1beb:packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | `FluentChainBuilder` implements `then` |
| `vault()` integration | `3a539b7:packages/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | Loading secrets from `VaultSecretProvider` |
| `ssh()`, `pct()`, `docker()` steps | `2ca1beb:packages/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | Navigation methods |
| `exec()` execution | `2ca1beb:packages/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | Core execution primitive |
| Runtime topology tracking | `2c1fc79:packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | `runtimeTopology` property and helpers |
| PTY support | `fe7ce56:packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | `ExecOptions.pty` |
| Provider composition via `.use()` | `7ca67b4:packages/contrib/contrib/docs/case-study-fluent-provider-composition.md` | `packages/client/client-fluent/src/use-providers.ts` | `createProviderProxy` and `detectConflicts` |
| Anti-pattern warning | `9180a9a:packages/contrib/contrib/README.md` | `packages/contrib/contrib/README.md` | "⚠️ Critical: Do NOT Extend FluentChainBuilder" |
| Diagnostics Provider | `7ca67b4:packages/providers/provider-diagnostics/src/provider.ts` | `packages/providers/provider-diagnostics/src/provider.ts` | `DiagnosticsProvider` with `logs` and `snapshot` |
| System Provider | `7ca67b4:packages/providers/provider-system/src/provider.ts` | `packages/providers/provider-system/src/provider.ts` | `SystemProvider` with `hasCommands`, `rebootAndWait`, `service` |
| Secret resolution chain | `0fd8516:packages/secrets/src/chain.ts` | `packages/core/secrets/src/chain.ts` | `SecretProviderChain` and `createSecretChain` |
| SSH context spawning | `f77b5da:packages/provider-ssh/src/provider.ts` | `packages/providers/provider-ssh/src/provider.ts` | `connect` returns connection with context |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| (None found) | | | | |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `DiagnosticsProvider` in `packages/providers/provider-diagnostics` | `packages/providers/provider-diagnostics/src/provider.ts` | Package location moved to `packages/providers/` (standard structure), implementation largely preserved. |
| `SystemProvider` in `packages/providers/provider-system` | `packages/providers/provider-system/src/provider.ts` | Package location moved to `packages/providers/` (standard structure), implementation largely preserved. |
| `@mset/secrets` package | `packages/core/secrets` | Moved to core package group (`packages/core/secrets`), implementation preserved. |

## Recommendations
1. **[LOW]** Ensure new providers follow the `.use()` pattern documented in `packages/contrib/contrib/README.md`.
