# Gap Analysis: provider-helm

## Summary
- **Reviewer**: Jules
- **Date**: 2025-02-18
- **Commits Reviewed**: 0 (No historical commits provided)
- **Patterns Found**: 3 (Current implementation analysis)

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **Control Node Execution** | N/A | `packages/providers/provider-helm/src/provider.ts` | The provider uses `localExec` to run `helm` CLI from the control node (agent), consistent with `provider-kubernetes` and `provider-terraform` patterns. |
| **Provider Definition** | N/A | `packages/providers/provider-helm/src/provider.ts` | Uses `defineProvider` with `requires(capGrant('execute'))` and `platGrant('linux')`. |
| **Mock Implementation** | N/A | `packages/providers/provider-helm/src/provider.ts` | Includes a full `createMockAPI` implementation for testing without a cluster. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| **Context-Aware Execution** | N/A (implied by architecture) | N/A | HIGH | Refactor to use `context.executor.exec` instead of `localExec` to support multi-hop execution (e.g., inside an LXC via SSH). |
| **Zod Schema Validation** | N/A (Standard Pattern) | N/A | MEDIUM | Add `z.object({...})` schemas for runtime validation of inputs, currently missing from `defineProvider`. |
| **Version/Compatibility Check** | N/A | N/A | LOW | `ensureInstalled` checks existence but not version compatibility (e.g., Helm v2 vs v3). |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| **Manual `pct exec` (Examples)** | `HelmProvider` (Library) | Historical/Example usage manually constructs `pct exec ... helm` strings. The current provider abstracts `helm` commands but locks execution to the local control node, losing the ability to run *inside* a container easily unless the agent is there. |

## Recommendations
1. **[HIGH]** **Refactor for Remote Execution**: Modify `createRealAPI` to accept an `Executor` (or use the context's executor) instead of hardcoding `localExec`. This would allow `ctx.use(HelmProvider)` to work on remote hosts (SSH/LXC) just like `SshProvider`, aligning with the "From Anywhere to Anywhere" vision.
2. **[MEDIUM]** **Add Zod Schemas**: Implement `zod` schemas for `InstallOptions` and `UpgradeOptions` to ensure runtime type safety for agent inputs.
3. **[LOW]** **Unified Example Usage**: Update examples to use `HelmProvider` where possible, or document why manual `pct exec` is preferred (likely due to the remote execution gap).
