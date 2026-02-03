# Gap Analysis: case-study

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-22
- **Commits Reviewed**: 25
- **Patterns Found**: 8

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| Antigravity Zero-to-One | `c3b358f:packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md` | `packages/runbooks/zero-to-one/` | Full runbook implementation exists |
| K3s LXC Configuration | `cce2a39:packages/providers/provider-k3s-lxc-cluster/src/utils.ts` | `packages/providers/provider-k3s-lxc-cluster/src/utils.ts` | `generateLxcConfig` and `generateBootScript` preserved |
| ExecStream (AsyncGenerator) | `889a73c:packages/providers/provider-shell/src/provider.ts` | `packages/core/executor/src/real/streaming.ts` | Pattern adopted across core and providers |
| StateGrant Auditing (Core) | `326e01a:packages/core/pipeline/src/audited-pipeline.ts` | `packages/core/pipeline/src/audited-pipeline.ts` | `AuditedPipeline` and `PipelineExtension` preserved |
| Fluent `.pct()` Method | `c3b358f:packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md` | `packages/client/client-fluent/src/chain-builder.ts` | `.pct()` method exists in chain builder |
| Documentation: Progressive Enhancement | `e5f6588:packages/client-impl/docs/research/progressive-enhancement-case-study.md` | `docs/archaeology/progressive-enhancement-case-study.md` | File moved to archaeology folder |
| Documentation: Migration Case Study | `94076e5:packages/client-impl/docs/research/migration-case-study.md` | `docs/archaeology/migration-case-study.md` | File moved to archaeology folder |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `ExtractStateKeys<G>` | `f469756:packages/core/pipeline/src/helpers.ts` | N/A | HIGH | `git show f469756:packages/core/pipeline/src/helpers.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `CommunityScriptsProvider` (Empty shell) | `packages/providers/provider-community-scripts/src/provider.ts` | The provider was listed as an "Empty shell" in historical docs but is now a fully implemented provider with template management, native LXC creation, and Docker installation capabilities. |

## Recommendations
1. **[HIGH]** Recover `ExtractStateKeys<G>` helper type. This type was referenced in the StateGrant auditing design for extracting keys from Grant types but is missing from the current codebase. It is likely needed for advanced type inference in the auditing system.
2. **[LOW]** Update `docs/archaeology/progressive-enhancement-case-study.md` and `docs/archaeology/migration-case-study.md` to reflect their new location if they are referenced by other active documentation, or ensure redirects/links are maintained.
3. **[LOW]** Update any historical references to `CommunityScriptsProvider` being an "empty shell" to reflect its current mature state.
