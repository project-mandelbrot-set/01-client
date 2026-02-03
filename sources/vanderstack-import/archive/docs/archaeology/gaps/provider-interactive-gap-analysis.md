# Gap Analysis: provider-interactive

## Summary
- **Reviewer**: Jules
- **Date**: 2026-01-04
- **Commits Reviewed**: 3
- **Patterns Found**: 4

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| Tailscale Grant Count | `1c86f49`: `provider-tailscale` | `packages/providers/provider-tailscale/tests/provider.test.ts` | Count is 3 (`execute`, `linux`, `TAILSCALE_AUTH`). |
| Community Scripts Stdin | `9ad7571`: `provider-community-scripts` | `packages/providers/provider-community-scripts/src/provider.ts` | `buildStdinResponses` function and piping logic are present. |
| Interactive Provider Docs | `f395e51`: `provider-interactive` | `packages/providers/provider-interactive/README.md` | Documentation content is identical to the commit. |
| Interactive Provider API | `f395e51`: `provider-interactive` (implied) | `packages/providers/provider-interactive/src/provider.ts` | Implementation matches the API described in the docs. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| (None) | N/A | N/A | N/A | N/A |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| Interactive Provider Grants | `capGrant('execute')` (README) | `capGrant('execute')`, `platGrant('linux')` (Source) | The implementation now strictly requires `platGrant('linux')` in addition to `execute`, enhancing safety. |
| Whiptail Shim Logic | `buildWhiptailShim` (implicit in commit 9ad7571) | `prompt-matchers.ts` | The whiptail shim logic has been extracted into a dedicated `prompt-matchers.ts` file with robust title-based matching, evolving beyond the initial implementation. |

## Recommendations
1. **[LOW]** Update `provider-interactive` README to reflect the `platGrant('linux')` requirement in the "Required Grants" section to match the implementation.
