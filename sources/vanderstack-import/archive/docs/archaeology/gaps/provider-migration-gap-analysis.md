# Gap Analysis: provider-migration

## Summary
- **Reviewer**: Jules
- **Date**: 2025-10-25
- **Commits Reviewed**: 4
- **Patterns Found**: 5

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `execStream` (Concept) | `b2971ad:packages/client-impl/src/contracts/node.ts` | `packages/core/executor/src/real/streaming.ts` | Evolved into `IStreamingExecutor.executeStream` |
| Modular Provider Structure | `3e73a8f:docs/research/modular-ecosystem-architecture.md` | `packages/providers/*` | Preserved perfectly |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `defineUnifiedProvider` | `6876573:packages/client-impl/src/factory/unified-provider-factory.ts` | 1-322 | MEDIUM | `git show 6876573:packages/client-impl/src/factory/unified-provider-factory.ts` |
| `ProxmoxStreamingProvider` | `b2971ad:packages/client-impl/src/providers/proxmox-streaming/provider.ts` | 1-57 | MEDIUM | `git show b2971ad:packages/client-impl/src/providers/proxmox-streaming/provider.ts` |
| `UnifiedAuthorizedNode` | `6876573:packages/client-impl/src/factory/unified-provider-factory.ts` | 23-65 | LOW | `git show 6876573:packages/client-impl/src/factory/unified-provider-factory.ts` |
| `unsafeCoerce` | `24421be:packages/client-impl/experiments/src/internal/coerce.ts` | 22-31 | LOW | `git show 24421be:packages/client-impl/experiments/src/internal/coerce.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `defineProvider` | `packages/client-impl/src/factory/provider-factory.ts` | `packages/contrib/contrib/src/define-provider.ts` | Moved from a simple object spec to a fluent builder pattern (`.requires().withReal().build()`). No longer uses `unsafeCoerce` internally. |
| `defineConfigurableProvider` | `packages/client-impl/src/factory/provider-factory.ts` | `packages/contrib/contrib/src/define-provider.ts` | Merged into `defineProvider` via `Config` generic type in the builder. |

## Recommendations
1. **[MEDIUM]** Extract `ProxmoxStreamingProvider` logic (specifically `pctExecStream` and `pctInteractive`) and integrate it into `packages/providers/provider-proxmox` if not already present in the new streaming implementation.
2. **[LOW]** The concept of `UnifiedAuthorizedNode` (providing a "safe" node wrapper for providers) is valuable. Ensure `IContext` in `defineProvider` offers equivalent safety guarantees without requiring manual grants assertions inside the provider.
3. **[LOW]** Consider if `unsafeCoerce` was serving a purpose that the new builder missed (e.g. specialized type bridging), though the new builder seems robust.
