# Gap Analysis: provider-shell

## Summary
- **Reviewer**: Jules
- **Date**: 2026-01-01
- **Commits Reviewed**: 29
- **Patterns Found**: 14

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `execStream` (Shell) | `889a73c` | `packages/providers/provider-shell/src/provider.ts` | Implemented via `createStreamExecutor` abstraction |
| `ShellStreamChunk` | `889a73c` | `packages/providers/provider-shell/src/types.ts` | Identical interface |
| `ShellExecOptions` (Callbacks) | `889a73c` | `packages/providers/provider-shell/src/types.ts` | `onStdout`, `onStderr`, `onExit` preserved |
| `localExec` | `80fbc71` | `packages/core/provider-core/src/local-exec.ts` | Identical implementation |
| `localExecOrThrow` | `80fbc71` | `packages/core/provider-core/src/local-exec.ts` | Identical implementation |
| `execCommand` | `80fbc71` | `packages/core/provider-core/src/exec-command.ts` | Routes via context executor as designed |
| `buildEnvSecure` | `80fbc71` | `packages/core/provider-core/src/build-env-secure.ts` | Secure-by-default logic preserved |
| `execScript` | `ac7bc98` | `packages/client/client-fluent/src/chain-builder.ts` | Uses single quotes around base64 (Correct per commit `ac7bc98`) |
| `RealStreamingExecutor` | `3cf4639` | `packages/core/executor/src/real/streaming.ts` | Full implementation present |
| `IStreamingExecutor` | `3cf4639` | `packages/core/executor/src/types.ts` | Interface preserved |
| `StreamChunk` | `3cf4639` | `packages/core/executor/src/types.ts` | Interface preserved |
| `SshKeyManager` | `9af3b0d` | `packages/core/executor/src/ssh/ssh-key-manager.ts` | Temp file management and cleanup preserved |
| `ChainStreamChunk` | `e8c7c35` | `packages/client/client-fluent/src/chain-builder.ts` | Includes `host` property for tracking |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `buildScriptCommand` (Double Quotes Bug) | `ac7bc98` | executor/src/ssh/ssh-key-manager.ts | MEDIUM | `git show ac7bc98:packages/core/executor/src/ssh/ssh-key-manager.ts` |

**Note on `buildScriptCommand`**: The historical commit `ac7bc98` explicitly notes that *double quotes* around base64 were a bug and fixed to *single quotes*. The current implementation in `ssh-key-manager.ts` uses double quotes: `return \`echo "\${b64}" | base64 -d | \${shell} \${shellArgs}\`;`. This is a regression that re-introduces the shell expansion vulnerability.

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `hasCommands`, `rebootAndWait`, `service` in `FluentChainBuilder` | `75bff7b` | Moved to Providers | Methods were removed from the builder to reduce bloat and moved to `@mset/provider-diagnostics` and `@mset/provider-system`. Current builder has comments directing users to `chain.use()`. |
| `proxmox` streaming | `4fe3a2d` | `createStreamExecutor` | Refactored to use centralized `createStreamExecutor` utility in `@mset/provider-core` instead of custom implementation. |

## Recommendations
1. **[HIGH]** Fix `buildScriptCommand` in `packages/core/executor/src/ssh/ssh-key-manager.ts`. It currently uses double quotes (`echo "${b64}"`), which allows shell expansion of the base64 content. It must be changed to single quotes (`echo '${b64}'`) as identified in commit `ac7bc98`.
2. **[LOW]** Update `FluentChainBuilder` comments or documentation to explicitly reference the new locations of `rebootAndWait` and `service` helpers to aid migration.
