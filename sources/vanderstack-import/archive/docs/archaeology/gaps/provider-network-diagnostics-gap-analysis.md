# Gap Analysis: provider-network-diagnostics

## Summary
- **Reviewer**: Jules
- **Date**: 2025-02-04
- **Commits Reviewed**: 4
- **Patterns Found**: 5

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `TopologyGraph` | `8c5e2ce:packages/topology/src/graph.ts` | `packages/core/topology/src/graph.ts` | Fully preserved with BFS pathfinding and node/edge types. |
| `whiptailShim` | `a20d29a:examples/k3s-step3-bootstrap.ts` | `packages/providers/provider-community-scripts/src/prompt-matchers.ts` | Preserved and significantly hardened. Moved from ad-hoc script to robust title-based matching library. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `withHealthCheck` | `2b09724:docs/planning/provider_enhancements.md` | N/A | HIGH | N/A (Feature proposed in docs but never implemented) |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| SSH Command Escaping | `a20d29a` (Manual Base64/printf hacks in docs) | `FluentChainBuilder.execScript` | Native API support (`execScript`) uses Base64 encoding transparently to safely execute multi-line scripts across SSH hops. |
| Network Diagnostics | `d45b020` (Manual `pct list` checks) | `@mset/provider-network-diagnostics` | Manual ad-hoc scripts replaced by a dedicated provider offering structured `checkTls`, `checkDns`, `testHttps`, and `traceroute`. |

## Recommendations
1. **[HIGH]** Implement `withHealthCheck` in `defineProvider`. This was identified as a key feature for "Pre-flight" routing checks in documentation but is missing from the builder API.
2. **[MEDIUM]** Add documentation linking `execScript` to the "Discovery 8" findings to explain *why* it uses Base64 (preventing SSH shell escaping issues).
3. **[LOW]** Consider adding `pct` status checks to `NetworkDiagnosticsProvider` or ensure `ProxmoxProvider` covers the "Container Status" use case from the legacy `check-all-hosts.ts` script.
