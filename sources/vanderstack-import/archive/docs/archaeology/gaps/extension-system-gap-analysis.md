# Gap Analysis: extension-system

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-26
- **Commits Reviewed**: 2
- **Patterns Found**: 5

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `IContextExtension` Interface | `packages/context/src/types.ts` | `packages/core/context/src/types.ts` | Preserved with method signature evolution (added `ctx` arg) |
| `Observer` Interface | `packages/context/src/types.ts` | `packages/core/context/src/types.ts` | Preserved and expanded |
| `ContextImpl.extend()` | `packages/context/src/impl.ts` | `packages/core/context/src/impl.ts` | Preserved |
| `ContextImpl.registerVisitor()` | `packages/context/src/impl.ts` | `packages/core/context/src/impl.ts` | Preserved |
| `AuditVisitor` | `packages/audit/src/visitor.ts` | `packages/core/audit/src/visitor.ts` | Preserved exactly |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| (None) | - | - | - | - |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `IContextExtension` hooks (no context arg) | `onSpawnRequest(nodeId, ctx)` | Methods now receive `ctx` as 2nd argument, allowing extensions to inspect context state |
| `Observer` (4 hooks) | `Observer` (5 hooks) | Added `onSecretResolve` to visitor interface for auditing secret usage |
| `packages/context` | `packages/core/context` | Package moved to `core` subdirectory |
| `packages/audit` | `packages/core/audit` | Package moved to `core` subdirectory |
| Ad-hoc extensions | `packages/core/context/src/ext/` | Standard extensions (`Topology`, `Secrets`, `Executor`) now formalized in `src/ext` |

## Recommendations
1. **[LOW]** Update documentation examples to reflect the new `ctx` argument in `IContextExtension` methods if they rely on historical snippets.
2. **[LOW]** Ensure `onSecretResolve` is consistently implemented across all visitors if they intend to audit secret access.
