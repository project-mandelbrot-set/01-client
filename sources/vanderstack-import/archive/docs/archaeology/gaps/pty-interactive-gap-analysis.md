# Gap Analysis: pty-interactive

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-27
- **Commits Reviewed**: 7
- **Patterns Found**: 6

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| InteractiveProvider | `f395e51:docs/provider-interactive` | `packages/providers/provider-interactive` | Fully implemented with `shell()`, `isPtySupported()`, and `write()` |
| PTY Execution Options | `fe7ce56:packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | `ExecOptions` includes `pty?: boolean \| PtyOptions` |
| SSH PTY Flag | `85f752f:packages/core/executor/src/ssh/ssh-key-manager.ts` | `packages/core/executor/src/ssh/ssh-key-manager.ts` | Implements `-t -t` flag when PTY is requested |
| Whiptail Shim | `c54e5aa:feat(provider-community-scripts)` | `packages/providers/provider-community-scripts/src/prompt-matchers.ts` | Extracted to `prompt-matchers.ts` and used via `buildWhiptailShimFromMatchers` |
| PTY Types | `85f752f:packages/core/executor/src/ssh/types.ts` | `packages/core/executor/src/ssh/types.ts` | `PtyOptions` and `normalizePtyOptions` preserved |
| K3s Bootstrap Example | `85f752f:examples/k3s-step3-bootstrap.ts` | `examples/k3s-step3-bootstrap.ts` | Updated to use `execStream` and `execScript` with `pty: true` |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| Package Tour Visualization | `92c2c97:apps/docs/src/pages/interactive/PackageTour.tsx` | 1-198 | LOW | `git show 92c2c97:apps/docs/src/pages/interactive/PackageTour.tsx` |
| Interactive Playground | `63609ac:apps/docs/src/pages/interactive/Playground.tsx` | 1-237 | LOW | `git show 63609ac:apps/docs/src/pages/interactive/Playground.tsx` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| Whiptail Shim Implementation | Inline in `provider.ts` | Extracted to `prompt-matchers.ts` | Logic moved to dedicated file `prompt-matchers.ts` and exposed via `buildWhiptailShimFromMatchers`. |
| SSH Command Construction | `buildChainCommand` in `executor.ts` | `buildChainCommand` in `ssh-key-manager.ts` | PTY option passing logic moved deeper into `SshKeyManager`. |

## Recommendations
1. **[LOW]** Consider restoring the Package Tour and Playground if the `apps/docs` app is reinstated. Currently, the `apps` directory is missing.
2. **[MEDIUM]** Verify if `apps/` directory absence is intentional (repo restructuring) or an accidental deletion. If intentional, the missing patterns can be ignored or marked as "Won't Fix".
