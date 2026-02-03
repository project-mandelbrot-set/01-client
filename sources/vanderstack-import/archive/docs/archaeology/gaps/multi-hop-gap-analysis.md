# Gap Analysis: multi-hop-execution

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-06
- **Commits Reviewed**: 3
- **Patterns Found**: 5

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| Multi-hop ProxyCommand Logic | `27b8b68`: `packages/core/executor/src/ssh/ssh-key-manager.ts` | `packages/core/executor/src/ssh/ssh-key-manager.ts` | `buildChainCommand` correctly handles 2-hop optimization and nesting for LXC/Docker steps. |
| Context Spawning on Connect | `f77b5da`: `packages/provider-ssh/src/provider.ts` | `packages/providers/provider-ssh/src/provider.ts` | `connect()` returns `SshConnection` with a `.context` property carrying topology grants. |
| SshRemoteGrants Type | `f77b5da`: `packages/provider-ssh/src/types.ts` | `packages/providers/provider-ssh/src/types.ts` | Type definition preserved, used in `SshConnection<G>`. |
| Multi-hop Example Script | `2add150`: `examples/test-proxmox-3-4.ts` | `examples/test-proxmox-3-4.ts` | Test script for vault-based multi-hop SSH is fully preserved. |
| DX Friction Research | `2add150`: `docs/research/16-dx-friction-debugging-session.md` | `docs/research/16-dx-friction-debugging-session.md` | Research notes on debugging friction are preserved. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| None | - | - | - | - |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| Manual Context Construction | `new ContextImpl([...])` | `spawnWith().cap(...).build()` | `SshProvider` now uses the fluent `spawnWith` builder from `@mset/spawn` to create the child context, improving readability and type safety compared to manual `ContextImpl` instantiation. |

## Recommendations
1. **[LOW]** **Refactor Examples**: The example `examples/test-proxmox-3-4.ts` still uses manual `VaultSecretProvider` instantiation. Consider updating it to use the fluent `.vault()` API more idiomatically if possible, though it works as is.
2. **[LOW]** **Promote Research to Guides**: The findings in `docs/research/16-dx-friction-debugging-session.md` are valuable. Consider moving actionable items (like better error messages) into a developer guide or contributing guidelines.
