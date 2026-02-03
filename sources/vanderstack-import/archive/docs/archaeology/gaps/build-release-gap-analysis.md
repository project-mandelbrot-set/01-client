# Gap Analysis: build-release

## Summary
- **Reviewer**: Jules
- **Date**: 2025-05-18
- **Commits Reviewed**: 15
- **Patterns Found**: 15

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **Pipeline Auditing** | `2aabd9b:feat(pipeline)` | `packages/core/pipeline/src/audited-pipeline.ts` | Full implementation of `AuditedPipeline<A>` and phantom types preserved. |
| **Pipeline Extension** | `2aabd9b:src/extension.ts` | `packages/core/pipeline/src/extension.ts` | `PipelineExtension` implementing `Observer` for auto-capture is preserved. |
| **Pipeline Integration Tests** | `eeca166:tests/extension-integration.test.ts` | `packages/core/pipeline/tests/extension-integration.test.ts` | All integration tests (auto-capture, explicit state, child inheritance) are preserved. |
| **Enterprise Documentation** | `10499cc:docs/enterprise/pipeline/*` | `docs/enterprise/pipeline/` | Comprehensive docs (Compliance Mapping, Provider Integration) are fully preserved. |
| **Client Auto-Wiring** | `f92c912:packages/client/client/src/index.ts` | `packages/client/client/src/index.ts` | `setupDefaults()` correctly registers the `pipeline` extension. |
| **Platform Grants (`platGrant`)** | `d2e3506:feat(providers)` | `packages/providers/*/src/provider.ts` | `platGrant('linux')` usage verified in `ansible`, `ssh`, and others. |
| **CI Workflow** | `c780e68:.github/workflows/ci.yml` | `.github/workflows/ci.yml` | CI configuration for build, test, and type-checking examples is preserved. |
| **Secrets Naming** | `c780e68:docs/guides/secrets-management.md` | `docs/guides/secrets-management.md` | "Key Naming Conventions" section (FLEET_SSH_PRIVATE_KEY etc.) is preserved. |
| **K3s Pipeline Script** | `296d262:examples/k3s-complete-pipeline.ts` | `examples/k3s-complete-pipeline.ts` | Full automation (Pave -> Reboot -> Deploy) is preserved. |
| **Provider Builder (`defineProvider`)** | `3083c18:docs/archaeology` | `packages/contrib/contrib/src/define-provider.ts` | Fluent builder pattern for providers is preserved. |
| **Monorepo Structure** | `e5b1667:refactor` | `packages/{core,client,providers,tooling}` | The "Ultra-Modular" directory structure is preserved. |
| **Commercial Strategy** | `755d0cb` | `COMMERCIALIZATION.md`, `STRATEGIC_ANALYSIS.md` | Strategic docs detailing "Intent-Based Execution" are preserved. |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `ctx.assertGrant()` | `ctx.claim()` | In `extension-integration.test.ts`, the API call `assertGrant` has been renamed to `claim` to explicitly signal the safety bypass nature of the operation in tests. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| (None) | - | - | - | - |

## Recommendations
1.  **[LOW]** Update `extension-integration.test.ts` comments to reflect the `claim` naming convention if they still reference the old name (checked: comments seem generic "assertGrant" which is fine).
2.  **[LOW]** Ensure new providers adopt `platGrant` by default, following the established pattern.
