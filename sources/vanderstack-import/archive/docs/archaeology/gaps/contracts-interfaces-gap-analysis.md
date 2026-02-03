# Gap Analysis: contracts-interfaces

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-28
- **Commits Reviewed**: 6
- **Patterns Found**: 6

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| Topology Contracts | `78f0bd2:packages/core/topology/src/topology-provider.ts` | `packages/core/topology/src/topology-provider.ts` | `ITopologyProvider` and `TopologyEmission` preserved with identical purpose. `RuntimeTopologyState` updated to support network labels. |
| Topology Debugging | `78f0bd2:packages/core/topology/src/topology-debug.ts` | `packages/core/topology/src/topology-debug.ts` | `formatTopology`, `serializeTopology` preserved. `validateTransfer` implementation refined. |
| Context Extensions | `13351e2:packages/context/src/types.ts` | `packages/core/context/src/types.ts` | `IContextExtension` interface preserved. `onSpawnRequest` signature evolved to include `ctx`. |
| Provider Definition | `6c821cf:packages/client-api/src/contracts/provider.ts` | `packages/core/context/src/types.ts` | `IProvider` matches the unified `attach` pattern. `defineProvider` helper exists in `packages/contrib/contrib`. |
| Type-State Security | `16e1c8a:packages/client-api/src/contracts/node-builder.ts` | `packages/client/client-fluent/src/typed-chain-interfaces.ts` | The concept of accumulating type-state (TopologyState) is preserved in `TypedChainThenable`, though the `INodeBuilderRaw` interface name is gone. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `@mset/client-api` Package | `16e1c8a:packages/client-api` | All | MEDIUM | `git show 16e1c8a:packages/client-api` |
| `INodeBuilderRaw` | `16e1c8a:packages/client-api/src/contracts/node-builder.ts` | 256 | LOW | `git show 16e1c8a:packages/client-api/src/contracts/node-builder.ts` |
| `getExecutor()` on Context | `469c6ef:packages/context/src/types.ts` | 14 | MEDIUM | `git show 469c6ef:packages/context/src/types.ts` |
| `audit` property on Context | `96c6621:packages/context/src/types.ts` | 18 | MEDIUM | `git show 96c6621:packages/context/src/types.ts` |
| `ITypedProvider` | `16e1c8a:packages/client-api/src/contracts/provider.ts` | 115 | LOW | `git show 16e1c8a:packages/client-api/src/contracts/provider.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| Executor Access | `ctx.getExecutor()` | `requireExecutor(ctx)` / `ExecutorExtension` | Executor access was decoupled from the core `IContext` interface. It is now accessed via `packages/core/context/src/ext/executor/extension.ts` using the `ExecutorExtension` or the `requireExecutor` helper. |
| Audit Trail | `ctx.audit` property | `AuditVisitor` | The audit trail was moved from a direct property on `IContext` to the Visitor pattern (`packages/core/audit/src/visitor.ts`) to decouple auditing from core execution. |
| Client Contracts | `@mset/client-api` | Scattered | The centralized "contract layer" package was abandoned. Interfaces are now co-located with their domains (`@mset/context`, `@mset/topology`, `@mset/executor`). |
| Fluent Builder | `INodeBuilderRaw` | `FluentChainBuilder` | The builder implementation moved to `packages/client/client-fluent`. It retains type-safety via `TypedChainThenable` but uses a "Proxied Thenable" pattern for better runtime behavior. |

## Recommendations
1. **[MEDIUM]** **Standardize Executor Access**: The removal of `getExecutor()` makes access less discoverable. Ensure `requireExecutor` is consistently used and documented in provider authoring guides.
2. **[LOW]** **Update Documentation**: References to `@mset/client-api` should be removed from any remaining documentation, as the package is gone.
3. **[LOW]** **Verify Audit Visitor Usage**: Ensure `AuditVisitor` is automatically registered in standard contexts (`mset()`, `createContext()`) to maintain the "Audit by Default" philosophy, as it's no longer hardcoded in `ContextImpl`.
