# Gap Analysis: checkpoint-commit

## Summary
- **Reviewer**: Jules
- **Date**: 2026-10-14 (simulated)
- **Commits Reviewed**: 16
- **Patterns Found**: 10

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `execScript` Implementation | `ac7bc98` | `packages/client/client-fluent/src/chain-builder.ts` | Identical `base64` implementation with single quotes fix |
| `getHistory()` | `32e6203` | `packages/client/client-fluent/src/chain-builder.ts` | Preserved in `ChainThenable` interface |
| `CommunityScriptProvider` / Whiptail Shim | `815947b` | `packages/providers/provider-community-scripts/src/prompt-matchers.ts` | Identical `TitleMatcher` and shim logic |
| `StateGrant Auditing` / `AuditedPipeline` | `da3171a` | `packages/core/pipeline/src/audited-pipeline.ts` | Preserved exactly as historical commit |
| `PipelineExtension` | `da3171a` | `packages/core/pipeline/src/extension.ts` | Preserved as `Observer` |
| `SecretResolver` | `278316b` | `packages/core/secrets/src/resolver.ts` | Preserved |
| `TraceExecutor` | `08888ed` | `packages/core/executor/src/trace/executor.ts` | Preserved |
| `MockExecutor` | `08888ed` | `packages/core/executor/src/mock/executor.ts` | Preserved with configuration logic |
| `AgentSatchel` | `83815b5` | `packages/providers/provider-satchel/src/satchel.ts` | Preserved (AES-256-GCM + scrypt) |
| `Tailscale` OAuth | `a413ed3` | `packages/providers/provider-tailscale/src/client.ts` | Preserved (OAuth Client ID/Secret support in `TailscaleClient` within provider) |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `diagnosticSnapshot()` | `32e6203` | `client-fluent` | LOW | N/A (Moved to `@mset/provider-diagnostics`, technically "Missing" from `chain-builder.ts` but available via extension) |
| `logs()` | `32e6203` | `client-fluent` | LOW | N/A (Moved to `@mset/provider-diagnostics`) |
| `JulesClient` | `a413ed3` | `packages/client-impl/src/agent/jules-client.ts` | CRITICAL | `git show a413ed3:packages/client-impl/src/agent/jules-client.ts > packages/providers/provider-jules/src/client.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `mset()` fluent API location | `client-fluent` (standalone) | `packages/client/client-fluent` | Structure moved to monorepo package but implementation is largely preserved. |
| `AgentOrchestrator` | `a413ed3` | `packages/providers/provider-claude` | The concept of orchestrating an AI agent has evolved. `provider-claude` exists, but the specific `Jules` integration (Google Jules) is missing. |

## Recommendations
1. **[CRITICAL]** Restore `JulesClient` logic if Google Jules support is still required. It should likely be wrapped in a new `@mset/provider-jules` package, following the pattern of `provider-claude`.
2. **[LOW]** Update `chain-builder.ts` comments to point to `provider-diagnostics` for `diagnosticSnapshot` and `logs` if not already clear (comments exist).
