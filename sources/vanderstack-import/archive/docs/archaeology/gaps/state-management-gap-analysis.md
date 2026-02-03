# Gap Analysis: state-management

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-28
- **Commits Reviewed**: 11
- **Patterns Found**: 12

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `AuditedPipeline` | `packages/core/pipeline/src/audited-pipeline.ts` | `packages/core/pipeline/src/audited-pipeline.ts` | Exact match. Tracks state with phantom types & event sourcing. |
| `StateRegistry` | `packages/core/pipeline/src/state-registry.ts` | `packages/core/types/src/index.ts` | Moved to `@mset/types` to serve as the "Type Kernel" for module augmentation across the monorepo. |
| `Observer` | `packages/core/context/src/types.ts` | `packages/core/context/src/types.ts` | Preserved as the primary mechanism for observation (audit, logging). |
| `AuditVisitor` | `packages/core/audit/src/visitor.ts` | `packages/core/audit/src/visitor.ts` | Implements `Observer` to record events to `AuditCollector`. |
| `PipelineExtension` | `packages/core/pipeline/src/extension.ts` | `packages/core/pipeline/src/extension.ts` | Implements `Observer` to capture events into `AuditedPipeline`. |
| `claim` | `packages/core/context/src/types.ts` | `packages/core/context/src/types.ts` | Renamed from `assertGrant` to explicitly flag risk. |
| `spawn` | `packages/core/context/src/types.ts` | `packages/core/context/src/types.ts` | Preserved with `TopologyExtension` integration for auto-earning grants. |
| Grant Introspection | `packages/grants/src/introspection.ts` | `packages/core/grants/src/info/introspection.ts` | `isStateGrant`, `getStateValue`, `getStateKeys` preserved. |
| `StateGrant` | `packages/grants/src/types.ts` | `packages/core/grants/src/types.ts` | Preserved as a branded phantom type for state tracking. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `FluentContext` | `packages/client/client-fluent/src/fluent-context.ts` | ~260 | LOW | (Intentionally replaced by `FluentChainBuilder`) |
| `FluentTraceRecord` | `packages/client/client-fluent/src/chain-builder.ts` | ~10 | LOW | Replaced by `MsetTraceRecord`. |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `assertGrant` | `claim` | Renamed to `claim` to enforce "Pit of Success" by discouraging runtime overrides in production code. |
| `FluentContext` | `mset()` / `FluentChainBuilder` | The fluent API was unified into `mset()` which uses `FluentChainBuilder` internally. This supports both scripting and tracing in a single entry point. |
| `StateRegistry` | `packages/core/pipeline` | Moved to `packages/core/types` | Centralized in `@mset/types` to resolve circular dependencies and allow global module augmentation by providers. |
| `IContextExtension` | `Interceptor` | `Interceptor + Visitor` | Split into `IContextExtension` (for behavior injection like secrets/routing) and `Observer` (for passive observation like audit). |

## Recommendations
1. **[LOW]** Ensure all core providers (SSH, Tailscale, Terraform) have updated `StateRegistry` augmentations in their `src/index.ts` to match the centralized definition in `@mset/types`.
2. **[LOW]** Verify that `PipelineExtension` in `@mset/pipeline` is capturing all new `AuditEvents` defined in `@mset/types` (e.g., streaming events) to ensure complete audit trails.
