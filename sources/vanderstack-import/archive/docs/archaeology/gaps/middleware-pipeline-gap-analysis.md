# Gap Analysis: middleware-pipeline

## Summary
- **Reviewer**: Jules
- **Date**: 2025-02-12
- **Commits Reviewed**: 17
- **Patterns Found**: 7

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **Provider Composition (.use)** | `packages/client/client-fluent/src/use-providers.ts` | `packages/client/client-fluent/src/use-providers.ts` | Implementation preserved exactly. |
| **Middleware Errors** | `packages/tooling/middleware-errors/src/enricher.ts` | `packages/tooling/middleware-errors/src/enricher.ts` | All error patterns (SSH, K3s, Docker, etc.) preserved. |
| **AuditedPipeline** | `packages/core/pipeline/src/audited-pipeline.ts` | `packages/core/pipeline/src/audited-pipeline.ts` | Core class and phantom type tracking preserved. |
| **Docker Compose Provider** | `packages/provider-docker-compose/src/provider.ts` | `packages/providers/provider-docker-compose/src/provider.ts` | Fully preserved with all methods and mock implementation. |
| **Executor Handlers** | `packages/executor/src/handler-registry.ts` | `packages/core/executor/src/handler-registry.ts` | Registry and handlers preserved, moved to `core/executor`. |
| **Terraform Provider** | `packages/client-impl/experiments/src/providers/terraform` | `packages/providers/provider-terraform` | Promoted from experiment to full provider package. |
| **K3s Pipeline Scripts** | `examples/k3s-complete-pipeline.ts` | `examples/k3s-complete-pipeline.ts` | Example scripts preserved. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| **Client Impl Experiments** | `packages/client-impl/experiments` | N/A | LOW | N/A (Intentionally removed/migrated) |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| **PipelineExtension** | Implemented `IContextExtension` and `Observer` | Implements only `Observer` | The extension no longer implements `IContextExtension` interface. Methods like `onSpawnRequest` and `beforeUse` were removed, focusing purely on observation via `Observer`. |
| **Executor Package** | `packages/executor` | `packages/core/executor` | The executor package was moved into the `core` directory structure. |

## Recommendations
1. **[LOW]** Update documentation to reflect that `PipelineExtension` only implements `Observer`.
2. **[LOW]** Ensure any code relying on `PipelineExtension` as an `IContextExtension` is updated (unlikely given it's mostly internal).
