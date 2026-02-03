# Gap Analysis: dependencies

## Summary
- **Reviewer**: Jules
- **Date**: 2025-05-18
- **Commits Reviewed**: 1
- **Patterns Found**: 1

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| Minimal Dependencies in Shell Provider | `1ae0fe4:packages/provider-shell/package.json` | `packages/providers/provider-shell/package.json` | The `provider-shell` continues to avoid `@mset/executor` and `@mset/exec-real`, using direct `spawn` for simple local execution. It now includes `@mset/provider-core` for `createStreamExecutor`, which is a centralized shared utility, not an executor engine dependency. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| (None found) | - | - | - | - |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| Direct `spawn` implementation | `provider-shell` logic | `provider-shell` + `provider-core` | While `realExec` still uses `spawn` directly, `realExecStream` now delegates to `createStreamExecutor` in `@mset/provider-core` to standardize streaming behavior across providers, evolving the "dependency minimization" philosophy to "shared utility minimization". |

## Recommendations
1. **[LOW]** **Monitor Provider Dependencies**: Ensure other providers (like `provider-ssh`) justify their use of `@mset/executor` (which `provider-ssh` currently does) vs direct implementation to maintain the "opt-in complexity" philosophy. `provider-shell` sets a good example of "simple tools for simple tasks".
