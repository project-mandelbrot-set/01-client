# Gap Analysis: documentation

## Summary
- **Reviewer**: Jules
- **Date**: 2026-01-05
- **Commits Reviewed**: 29
- **Patterns Found**: 47

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `pit_of_success.md` | `4cd07fb:docs/philosophy/pit_of_success.md` | `docs/philosophy/pit_of_success.md` | Contains 11 pillars |
| `progressive-enhancement.md` | `4cd07fb:docs/philosophy/progressive-enhancement.md` | `docs/philosophy/progressive-enhancement.md` | |
| `right-tool-for-the-job-analysis.md` | `8cb5c46:docs/research/right-tool-for-the-job-analysis.md` | `docs/research/right-tool-for-the-job-analysis.md` | |
| `gap-analysis-agent-developer-experience.md` | `861203a:docs/research/gap-analysis-agent-developer-experience.md` | `docs/research/gap-analysis-agent-developer-experience.md` | |
| `FEATURE_INVENTORY.md` | `44472af:docs/FEATURE_INVENTORY.md` | `docs/FEATURE_INVENTORY.md` | |
| `ONBOARDING.md` | `4cd07fb:docs/ONBOARDING.md` | `docs/ONBOARDING.md` | |
| `17-network-topology-reachability-design.md` | `741bdf0:docs/research/17-network-topology-reachability-design.md` | `docs/research/17-network-topology-reachability-design.md` | |
| `ReachabilityGraph` | `26c37fc:packages/core/topology/src/reachability.ts` | `packages/core/topology/src/reachability.ts` | |
| `buildReachabilityGraph` | `26c37fc:packages/core/topology/src/reachability.ts` | `packages/core/topology/src/reachability.ts` | |
| `NetworkConfig` | `26c37fc:packages/core/topology/src/network-config.ts` | `packages/core/topology/src/network-config.ts` | |
| `NetGrant` | `26c37fc:packages/core/grants/src/types.ts` | `packages/core/grants/src/types.ts` | |
| `netGrant` factory | `26c37fc:packages/core/grants/src/factories.ts` | `packages/core/grants/src/factories.ts` | |
| `isNetGrant` | `26c37fc:packages/core/grants/src/info/introspection.ts` | `packages/core/grants/src/info/introspection.ts` | |
| `getNetValue` | `26c37fc:packages/core/grants/src/info/introspection.ts` | `packages/core/grants/src/info/introspection.ts` | |
| `getNetworkRequirements` | `26c37fc:packages/core/grants/src/info/introspection.ts` | `packages/core/grants/src/info/introspection.ts` | |
| `writeFile` | `873ee2e:packages/client/client-fluent/README.md` | `packages/client/client-fluent/src/chain-builder.ts` | |
| `readFile` | `32e6203:packages/client/client-fluent/README.md` | `packages/client/client-fluent/src/chain-builder.ts` | |
| `waitFor` | `873ee2e:packages/client/client-fluent/README.md` | `packages/client/client-fluent/src/chain-builder.ts` | |
| `session` | `587764f:packages/client/client-fluent/README.md` | `packages/client/client-fluent/src/chain-builder.ts` | |
| `execStream` | `873ee2e:packages/client/client-fluent/README.md` | `packages/client/client-fluent/src/chain-builder.ts` | |
| `execScript` | `873ee2e:packages/client/client-fluent/README.md` | `packages/client/client-fluent/src/chain-builder.ts` | |
| `getHistory` | `32e6203:packages/client/client-fluent/README.md` | `packages/client/client-fluent/src/chain-builder.ts` | |
| `getRuntimeTopology` | `6fbb28d:docs/FEATURE_INVENTORY.md` | `packages/client/client-fluent/src/chain-builder.ts` | |
| `inspectTopology` | `6fbb28d:docs/FEATURE_INVENTORY.md` | `packages/client/client-fluent/src/chain-builder.ts` | |
| `parseResult` | `f5b3254:packages/core/executor/tests/result-utils.test.ts` | `packages/core/executor/src/result-utils.ts` | |
| `isSuccess` | `f5b3254:packages/core/executor/tests/result-utils.test.ts` | `packages/core/executor/src/result-utils.ts` | |
| `getLines` | `f5b3254:packages/core/executor/tests/result-utils.test.ts` | `packages/core/executor/src/result-utils.ts` | |
| `ERROR_PATTERNS` | `73d1907:packages/tooling/middleware-errors/README.md` | `packages/tooling/middleware-errors/src/enricher.ts` | |
| `known-issues.md` | `73d1907:docs/troubleshooting/known-issues.md` | `docs/troubleshooting/known-issues.md` | |
| `pct.create` | `25158e5:packages/providers/provider-proxmox/README.md` | `packages/providers/provider-proxmox/src/provider.ts` | Via `ProxmoxConfig` interface |
| `GistDropProvider` | `62701ea:packages/providers/provider-gistdrop/README.md` | `packages/providers/provider-gistdrop/src/provider.ts` | |
| `SystemProvider` | `05dc7c3:packages/client/client-fluent/README.md` | `packages/providers/provider-system/src/provider.ts` | |
| `DiagnosticsProvider` | `32e6203:packages/client/client-fluent/README.md` | `packages/providers/provider-diagnostics/src/provider.ts` | |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| (None) | | | | |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `logs()` in `FluentChainBuilder` | `DiagnosticsProvider.logs()` | Methods `logs()`, `diagnosticSnapshot()` were moved from core `FluentChainBuilder` to `@mset/provider-diagnostics` to reduce core bloat. Users now access them via `.use(DiagnosticsProvider)`. |
| `diagnosticSnapshot()` in `FluentChainBuilder` | `DiagnosticsProvider.snapshot()` | Moved to `DiagnosticsProvider`. |
| `hasCommands()` in `FluentChainBuilder` | `SystemProvider.hasCommands()` | Moved to `@mset/provider-system`. |
| `rebootAndWait()` in `FluentChainBuilder` | `SystemProvider.rebootAndWait()` | Moved to `@mset/provider-system`. |
| `service()` in `FluentChainBuilder` | `SystemProvider.service()` | Moved to `@mset/provider-system`. |

## Recommendations
1. **[LOW]** Update `client-fluent` README examples to reflect the new location of `logs()` and `service()` (usage via `.use()`). The historical commits documented them as core methods, but they are now in providers.
