# Gap Analysis: provider-community-scripts

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-24
- **Commits Reviewed**: 18
- **Patterns Found**: 14

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **Native Docker LXC Creation** | `0437af8:provider.ts` | `packages/providers/provider-community-scripts/src/provider.ts` | `createDockerLxc` implements `pct create` with Docker flags |
| **Docker Installation Adapter** | `0437af8:provider.ts` | `packages/providers/provider-community-scripts/src/provider.ts` | `installDocker` uses stdin piping for pre-answering |
| **Whiptail Shim Generation** | `c54e5aa:provider.ts` | `packages/providers/provider-community-scripts/src/provider.ts` | Delegated to `prompt-matchers.ts` via `buildWhiptailShimFromMatchers` |
| **Title-Based Prompt Matching** | `a65b0ee:prompt-matchers.ts` | `packages/providers/provider-community-scripts/src/prompt-matchers.ts` | `ALPINE_DOCKER_PROMPTS` contains 28 stable matchers |
| **Dual-SHA Validation** | `a65b0ee:sha-validator.ts` | `packages/providers/provider-community-scripts/src/sha-validator.ts` | `validateScriptSHA` checks both main script and build.func |
| **Template Management** | `559935f:provider.ts` | `packages/providers/provider-community-scripts/src/provider.ts` | `ensureTemplate` and `TEMPLATE_INFO` preserved |
| **SSH Executor Injection** | `16db45b:index.ts` | `packages/providers/provider-community-scripts/src/index.ts` | `createFluentExecutor` and `CommandExecutor` interface |
| **Debug Options** | `a65b0ee:types.ts` | `packages/providers/provider-community-scripts/src/types.ts` | `DebugOptions` interface for remote logging configuration |
| **Example: Integration Test** | `5ad36a1:examples/test-community-scripts-integration.ts` | `examples/test-community-scripts-integration.ts` | Integration test suite preserved |
| **Example: K3s Bootstrap** | `c54e5aa:examples/k3s-step3-bootstrap.ts` | `examples/k3s-step3-bootstrap.ts` | Bootstrap script using shim |
| **Case Study: Zero to One** | `b95c558:docs` | `packages/contrib/contrib/docs/case-study-zero-to-one-homelab.md` | Full case study preserved |
| **Case Study: K3s Journey** | `7806ad9:docs` | `packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md` | Implementation journey preserved |
| **Migration Utilities** | `b95c558:examples` | `examples/check-migration.ts`, `examples/check-p1-containers.ts`, `examples/check-p1-docker.ts` | Utility scripts preserved |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| **None** | - | - | - | - |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| **Whiptail Shim (Pattern Matching)** | `c54e5aa` (Case/Esac regex) | `a65b0ee` (Title-based matchers) | Moved from raw regex in `provider.ts` to structured `TitleMatcher` objects in `prompt-matchers.ts` for stability against script changes. |
| **Legacy `buildWhiptailShim`** | `provider.ts` | `provider.ts` | Method signature preserved but implementation deprecated and now delegates to `buildWhiptailShimFromMatchers` to maintain backward compatibility. |
| **Template Filenames** | `TEMPLATE_INFO` (Debian 12.7) | `TEMPLATE_INFO` (Debian 12.12) | Updated to match current upstream PVE templates (Commit `99de2cf`). |

## Recommendations
1. **[LOW]** **Deprecation Cleanup**: The legacy `buildWhiptailShim` method in `provider.ts` is marked deprecated. Consider scheduling removal in a future major version.
2. **[LOW]** **SHA Update**: Ensure `KNOWN_SHAS` in `sha-validator.ts` are periodically verified against upstream changes, as indicated by the "verified-integration-test" version tag.
