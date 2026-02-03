# Gap Analysis: execution-engine

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-26
- **Commits Reviewed**: 21
- **Patterns Found**: 15

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `IExecutor` Interface | `packages/executor/src/types.ts` | `packages/core/executor/src/types.ts` | Core interface preserved |
| Execution Modes | `packages/exec-{real,mock,trace,dryrun}` | `packages/core/executor/src/{real,mock,trace,dryrun}` | All 4 modes preserved |
| `getExecutor()` | `packages/context/src/types.ts` | `packages/core/context/src/types.ts` | Added to IContext interface |
| `execScript` (Base64) | `packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | Preserved with single-quote fix |
| PTY Support (`-t -t`) | `packages/core/executor/src/ssh/ssh-key-manager.ts` | `packages/core/executor/src/ssh/ssh-key-manager.ts` | Preserved in `buildSshCommand` |
| Fail-Loud (`strict`) | `packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | `strict` and `requireOutput` options preserved |
| Timeout Detection | `packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | `wasTimeout`, `failureType` preserved |
| `CommunityScriptsProvider` Shim | `packages/providers/provider-community-scripts` | `packages/providers/provider-community-scripts` | Whiptail shim pattern preserved |
| Executor Injection | `packages/providers/provider-community-scripts` | `packages/providers/provider-community-scripts` | `config.executor` injection preserved |
| `ProxyCommand` 2-hop | `packages/core/executor/src/ssh/ssh-key-manager.ts` | `packages/core/executor/src/ssh/ssh-key-manager.ts` | Logic preserved |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `@mset/context-executor` Package | `packages/context-executor` | N/A | LOW | N/A (Merged into context) |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `buildTopologyFromChain` | `buildHopsFromChain` | Logic simplified to build `topologyPath` options directly instead of creating a full `TopologyGraph` object inside the chain builder. |
| `@mset/context-executor` | `packages/core/context/src/ext/executor` | The extension was merged into the core context package structure (under `ext/`) rather than being a standalone package, simplifying dependency management. |
| `@mset/agent-errors` | `packages/tooling/agent-errors` | Moved from `packages/core` to `packages/tooling`. |
| `context-executor` export | `packages/provider-core/src/exec-command.ts` | Now imports `requireExecutor` from `@mset/context/executor` (subpath export) instead of separate package. |

## Recommendations
1. **[LOW]** Update any documentation referencing `@mset/context-executor` as a standalone package to point to `@mset/context/executor`.
2. **[LOW]** Ensure `AgentDiagnosticError` imports in documentation reflect the new `packages/tooling` location if referenced by file path, though package name `@mset/agent-errors` remains valid.
