# Gap Analysis: client-exports

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-22
- **Commits Reviewed**: 11
- **Patterns Found**: 6

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `mset()` Chain Builder | `2ca1beb` | `packages/client/client-fluent/src/chain-builder.ts` | Fully preserved with enhancements (session, file ops) |
| Lazy Secret Resolution | `b1707fa` | `packages/client/client-fluent/src/chain-builder.ts` | Uses `context.spawn` with `secGrant` as designed |
| `unwrap()` | `e1c10ea` | `packages/client/client-fluent/src/unwrap.ts` | Preserved with handler registry support |
| `@mset/contrib` Facade | `46ac4da` | `packages/contrib/contrib/src/index.ts` | Moved from `packages/providers/contrib` to `packages/contrib/contrib` |
| `@mset/contrib-core` | `de1d64c` | `packages/contrib/contrib-core` | Preserved for advanced use cases |
| Documentation Updates | `4dbe23c`, `da850b0` | `docs/guides/DRY_RUN.md`, `docs/guides/getting-started.md` | Concepts fully integrated into current docs |

## Patterns Missing 🔴
*None found. All key architectural patterns from the corpus have been successfully migrated and preserved.*

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `FluentChainBuilder` | Basic exec/ssh/lxc/docker | Added `session()`, `execScript()`, `writeFile()`, `readFile()`, `waitFor()` | significantly enhanced with shell ergonomics and robust file operations |
| Provider Location | `packages/providers/contrib` | `packages/contrib/contrib` | Package location moved to dedicated `contrib` workspace group |
| `FluentContext` | `createFluentContext()` | `mset()` | Deprecated and removed in favor of `mset()` chain builder (as per `e1c10ea`) |

## Recommendations
1. **[LOW]** Update any remaining internal references to `packages/providers/contrib` to point to `packages/contrib/contrib` if not already handled by workspace aliases.
2. **[LOW]** Ensure `packages/contrib/contrib-core` documentation is discoverable alongside the main `@mset/contrib` docs.
