# Gap Analysis: grant-introspection

## Summary
- **Reviewer**: Jules
- **Date**: 2025-05-15
- **Commits Reviewed**: 2
- **Patterns Found**: 4

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| Introspection Helpers | `packages/grants-info/src/introspection.ts` | `packages/core/grants/src/info/introspection.ts` | Functions `isCapGrant`, `getTopologyPath` etc. fully preserved |
| Context Properties | `packages/context/src/impl.ts` | `packages/core/context/src/impl.ts` | Properties `topology`, `capabilities` etc. preserved |
| Context Interface | `packages/context/src/types.ts` | `packages/core/context/src/types.ts` | Introspection properties on `IContext` preserved |
| Context Tests | `packages/context/tests/introspection.test.ts` | `packages/core/context/tests/introspection.test.ts` | Tests for context introspection preserved |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| Grant Introspection Unit Tests | `packages/grants-info/tests/introspection.test.ts` | ~190 | MEDIUM | `git show 5742b34:packages/grants-info/tests/introspection.test.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| Separate `@mset/grants-info` package | `@mset/grants/info` subpath export | The physical package separation was reverted/merged into a single package with a subpath export to maintain tree-shaking benefits without package overhead. |
| `assertGrant` in tests | `claim` | Tests now use `claim` reflecting the shift to "Safe by Default" where `assertGrant` became a protected operation. |
| Basic Introspection | Enhanced Introspection | New grant types (`EnvGrant`, `NetGrant`) and validation helpers (`grantToString`, `hasGrantIn`) added to support richer introspection. |

## Recommendations
1. **[MEDIUM]** Restore `packages/core/grants/tests/introspection.test.ts` to ensure direct unit test coverage of introspection helpers, independent of Context integration tests.
