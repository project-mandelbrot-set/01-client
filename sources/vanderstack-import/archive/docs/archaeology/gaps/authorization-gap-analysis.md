# Gap Analysis: authorization

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-28
- **Commits Reviewed**: 24
- **Patterns Found**: 14

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| 7 Core Grant Types | `4efcdb9:packages/grants/src/types.ts` | `packages/core/grants/src/types.ts` | Cap, Sec, Plat, Topo, State, Resource, Env all present. Added `NetGrant`. |
| `claim` | `ddcad10:packages/core/context/src/types.ts` | `packages/core/context/src/types.ts` | Renaming preserved. |
| `Observer` | `da3171a:packages/core/context/src/types.ts` | `packages/core/context/src/types.ts` | Pattern for observation preserved. |
| `AuditedPipeline` | `326e01a:packages/core/pipeline/src/audited-pipeline.ts` | `packages/core/pipeline/src/audited-pipeline.ts` | Core class implemented. |
| `StateRegistry` | `326e01a:packages/core/pipeline/src/state-registry.ts` | `packages/core/pipeline/src/state-registry.ts` | Module augmentation pattern preserved. |
| Provider `platGrant` Enforcement | `d2e3506:packages/providers/provider-ssh/src/provider.ts` | `packages/providers/provider-ssh/src/provider.ts` | `.requires(platGrant('linux'))` is enforced. |
| Multi-Grant Validation | `43f7dcb:packages/contrib/contrib/src/define-provider.ts` | `packages/contrib/contrib/src/define-provider.ts` | Validates all required grants, not just execute. |
| Introspection Collaborator | `5742b34:packages/grants-info/src/introspection.ts` | `packages/core/grants/src/info/introspection.ts` | Logic separated from types (see Evolved). |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `@mset/grants-info` Package | `5742b34:packages/grants-info/package.json` | N/A | MEDIUM | `git show 5742b34:packages/grants-info/package.json` |
| `provider-tailscale` | `1c86f49:packages/providers/provider-tailscale` | N/A | HIGH | `git show 1c86f49:packages/providers/provider-tailscale` |
| StateGrant Adoption (Providers) | `83137bf:packages/client-impl/src/providers` | N/A | MEDIUM | N/A (Implementation gap) |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| Separate `@mset/grants-info` package | Subpath export `@mset/grants/info` | The introspection logic was merged back into the grants package as a subpath export to simplify dependency management while maintaining logical separation. |
| `StateGrant` Usage | `pipeline.set()` | Providers do not yet actively call `pipeline.set()` or `setState`, meaning the auditing feature is structurally present but operationally dormant in providers. |

## Recommendations
1. **[MEDIUM]** Remove zombie dependency `"@mset/grants-info": "workspace:*"` from `packages/core/context/package.json`. It resolves to nothing and only works because code imports from `@mset/grants/info`.
2. **[HIGH]** Recover `provider-tailscale`. It appears to be missing from the `packages/providers` directory but is referenced in history.
3. **[MEDIUM]** Adopt `StateGrant` auditing in core providers (`ssh`, `docker`) by adding `pipeline.set()` calls to critical operations, fulfilling the vision of the "StateGrant Auditing" feature.
