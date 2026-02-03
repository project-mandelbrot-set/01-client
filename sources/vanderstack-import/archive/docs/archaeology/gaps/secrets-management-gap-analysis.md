# Gap Analysis: secrets-management

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-27
- **Commits Reviewed**: 25
- **Patterns Found**: 7

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| VaultSecretProvider Discovery | `6751c62:packages/core/secrets/src/providers/vault.ts` | `packages/core/secrets/src/providers/vault.ts` | `findKey`, `describe`, `autoDetectRoot` preserved exact implementation. |
| ChainExecResult Structured Output | `6751c62:packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | `.json()`, `.lines()`, `.ok` helpers preserved. |
| Agent-Friendly SSH Errors | `bf8a823:packages/core/executor/src/ssh/ssh-key-manager.ts` | `packages/core/executor/src/ssh/ssh-key-manager.ts` | `AgentDiagnosticError` with fuzzy matching and suggestions preserved. |
| Fluent Chain Secret Resolution | `300a84f:packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | `resolveChainSecrets` method preserved. |
| SealedSecrets Provider | `27a6da1:packages/providers/provider-sealed-secrets` | `packages/providers/provider-sealed-secrets` | `seal`, `verifyCertificate` methods preserved. |
| Secret Satchel Philosophy | `a5ebfe8:docs/guides/secrets-management.md` | `docs/guides/secrets-management.md` | "Declared Early, Resolved Late" philosophy preserved. |
| Key Naming Conventions | `c780e68:docs/guides/secrets-management.md` | `docs/guides/secrets-management.md` | Naming patterns (`FLEET_SSH_PRIVATE_KEY`) preserved. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| Satchel `exportToEnv` | `27c0ad6:packages/client-impl/src/providers/satchel/provider-unified.ts` | 154 | MEDIUM | `git show 27c0ad6:packages/client-impl/src/providers/satchel/provider-unified.ts` |
| Satchel `toRecord` | `27c0ad6:packages/client-impl/src/providers/satchel/provider-unified.ts` | 147 | MEDIUM | `git show 27c0ad6:packages/client-impl/src/providers/satchel/provider-unified.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `SatchelUnifiedProvider` (Grant-based) | `SatchelProvider` (Package-based) | The "unified" provider pattern using `StateGrant` for audit evidence (commit `27c0ad6`) was replaced by a dedicated `@mset/provider-satchel` package (commit `c964fd4`). The new implementation focuses on core encryption (`Satchel` class) but lost the convenience methods `exportToEnv` and `toRecord` and the explicit audit tracking via `setState` found in the unified prototype. |

## Recommendations
1. **[MEDIUM]** Restore `toRecord()` and `exportToEnv()` methods to `@mset/provider-satchel`. These are valuable utility methods for debugging and integrating with legacy tools that expect environment variables.
2. **[LOW]** Consider re-implementing the `StateGrant` audit evidence pattern for Satchel operations (`satchel:loaded`, `satchel:unlocked`) to align with the "Glass Box" philosophy, as the current implementation is purely functional and lacks this observability layer.
