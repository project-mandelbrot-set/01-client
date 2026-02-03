# Gap Analysis: ssh-transport

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-22
- **Commits Reviewed**: 16
- **Patterns Found**: 14

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `execScript` Abstraction | `1189e9d`:`chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | Uses base64 encoding + single quotes (correct). |
| `SshKeyManager` Singleton | `256e24b`:`ssh-key-manager.ts` | `packages/core/executor/src/ssh/ssh-key-manager.ts` | Duplicate removed in `256e24b`. |
| `ProxyCommand` Logic | `27b8b68`:`ssh-key-manager.ts` | `packages/core/executor/src/ssh/ssh-key-manager.ts` | Handles 2-hop optimization. |
| Streaming Support | `10878af`:`provider-ssh/provider.ts` | `packages/providers/provider-ssh/src/provider.ts` | Implements `execStream` with callbacks. |
| Whiptail Shim Pattern | `4f1aa85`:`test-full-community-script.ts` | `packages/providers/provider-community-scripts/src/prompt-matchers.ts` | Evolved into exhaustive 28-step wizard matcher. |
| Context Spawning | `f77b5da`:`provider-ssh/provider.ts` | `packages/providers/provider-ssh/src/provider.ts` | `connect()` returns connection with child context. |
| PTY Support | `a20d29a`:`ssh-key-manager.ts` | `packages/core/executor/src/ssh/types.ts` | `PtyOptions` interface and `-t -t` logic preserved. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `buildScriptCommand` Quoting Fix | `ac7bc98`:`ssh-key-manager.ts` | 386 | HIGH | `git show ac7bc98:packages/core/executor/src/ssh/ssh-key-manager.ts` |

**Note on Missing Pattern**:
- `FluentChainBuilder.execScript` (client) correctly uses **single quotes**: `echo '${b64}' | base64 -d | ...`
- `SshKeyManager.buildScriptCommand` (core) uses **double quotes**: `echo "${b64}" | base64 -d | ...`
- This represents a regression in the core utility that contradicts Discovery 9 ("Double quotes in base64 cause shell expansion").

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| Generic Whiptail Shim | `examples/test-full-community-script.ts` (Simple case) | `packages/providers/provider-community-scripts/src/prompt-matchers.ts` | Evolved from a simple script to a typed `TitleMatcher` system handling 28+ specific prompts for Alpine Docker. |
| `SshConnection` Interface | `packages/provider-ssh/src/types.ts` | `packages/providers/provider-ssh/src/types.ts` | Now generic `SshConnection<G>` to support typed remote grants (`SshRemoteGrants`). |
| Provider Definition | `defineProvider` usage | `packages/providers/provider-ssh/src/provider.ts` | Fully adopted `defineProvider` builder pattern with `withReal`/`withMock` separation. |

## Recommendations
1. **[HIGH]** Fix quoting in `SshKeyManager.buildScriptCommand`. The core utility is unsafe compared to the client implementation. It must use single quotes around the base64 string to prevent shell expansion.
2. **[MEDIUM]** Add a regression test for `SshKeyManager` that specifically checks for single quotes in the generated command, ensuring `$` characters in base64 content are not interpolated.
3. **[LOW]** Verify if `packages/providers/provider-community-scripts` usage of `createFluentExecutor` (from commit `16db45b`) is fully integrated or if it needs better type safety for the injected executor.
