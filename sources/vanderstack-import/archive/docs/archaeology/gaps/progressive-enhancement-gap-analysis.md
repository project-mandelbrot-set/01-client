# Gap Analysis: progressive-enhancement

## Summary
- **Reviewer**: Jules
- **Date**: 2025-10-25
- **Commits Reviewed**: 1
- **Patterns Found**: 12

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `hasCapability` | [e5f6588:research/progressive-enhancement-case-study.md] | [packages/core/context/src/impl.ts] | Method name and behavior preserved on `IContext` |
| `MockStrategy` | [e5f6588:research/progressive-enhancement-case-study.md] | [packages/contrib/contrib/src/auto-mock.ts] | Concept preserved and re-exported in `define-provider.ts` |
| `Provider Config` | [e5f6588:research/progressive-enhancement-case-study.md] | [packages/contrib/contrib/src/define-provider.ts] | Supported via generic `Config` type in `defineProvider` |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `createNode()` | [e5f6588:research/progressive-enhancement-case-study.md] | [81] | HIGH | `git show e5f6588:packages/client-impl/src/index.ts` |
| `authorize()` | [e5f6588:research/progressive-enhancement-case-study.md] | [84] | HIGH | `git show e5f6588:packages/client-impl/src/node.ts` |
| `exec!` (bang operator) | [e5f6588:research/progressive-enhancement-case-study.md] | [95] | LOW | N/A (Syntax change) |
| `authorizeDryRun()` | [e5f6588:research/progressive-enhancement-case-study.md] | [348] | MEDIUM | `git show e5f6588:packages/client-impl/src/node.ts` |
| `defineConfigurableProvider` | [e5f6588:research/progressive-enhancement-case-study.md] | [421] | MEDIUM | `git show e5f6588:packages/client-impl/src/factory.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `createNode()` | `mset()` or `createContext()` | Factory moved to `@mset/client-fluent` (scripting) or `@mset/context` (explicit) |
| `node.authorize()` | `ctx.claim()` | Renamed to emphasize safety; fluent API handles grants implicitly |
| `node.exec()` | `chain.exec()` | Return type changed from raw output to `ChainExecResult` object with metadata |
| `defineProvider({...})` | `defineProvider(name).build()` | API changed from object literal to fluent builder pattern |
| `authorizeDryRun()` | `mset({ mock: true })` or `promoteTo('mock')` | Explicit dry-run method replaced by Execution Modes |

## Recommendations
1. **[HIGH]** Update documentation to reflect `mset()` and `defineProvider` builder patterns, as the "progressive enhancement" tutorial relies on deprecated APIs.
2. **[MEDIUM]** Consider adding a `defineConfigurableProvider` alias if the distinction between configurable and non-configurable providers is still architecturally significant, or document the `Config` generic usage.
3. **[LOW]** Restore a `createNode`-like helper in `examples/` if a "raw" non-fluent entry point is desired for educational purposes, separate from the full `mset` chain.
