# Gap Analysis: topology-routing

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-28
- **Commits Reviewed**: 30
- **Patterns Found**: 15

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **Secret Satchel Philosophy** | `a5ebfe8:docs/guides/secrets-management.md` | `docs/guides/secrets-management.md` | Recovered fully |
| **Living Graph Engine** | `a5ebfe8:docs/guides/topology-routing.md` | `docs/guides/topology-routing.md` | Recovered fully |
| **Runtime Network Tracking** | `aee72ef:packages/core/topology/src/topology-debug.ts` | `packages/core/topology/src/topology-debug.ts` | `RuntimeEdge.network` and `RuntimeHostState.networks` present |
| **Topology Emission (Tailscale)** | `67fb575:packages/providers/provider-tailscale` | `packages/providers/provider-tailscale` | `topologyEmission` in `up()` and `waitForPeer` |
| **Topology Emission (Terraform)** | `99b8a81:packages/providers/provider-terraform` | `packages/providers/provider-terraform` | `getTopologyFromState` implemented |
| **Runtime Topology in Builder** | `2c1fc79:packages/client/client-fluent` | `packages/client/client-fluent/src/chain-builder.ts` | `runtimeTopology`, `getRuntimeTopology`, `inspectTopology` |
| **Topology Provider Contract** | `78f0bd2:packages/core/topology` | `packages/core/topology/src/topology-provider.ts` | `ITopologyProvider` interface |
| **Dynamic Type Accumulation** | `0fbdb4c:packages/core/topology` | `packages/core/topology/src/topology-state.ts` | `AddHost`, `AddNode`, `TopologyState` |
| **Graph Algorithms** | `8c5e2ce:packages/core/topology` | `packages/core/topology/src/graph.ts` | `TopologyGraph` and BFS |
| **Type Socket Migration** | `3ad05d6:packages/core/types` | `packages/core/types/src/index.ts` | `NodeTypes`, `ConnectionMethod` socket |
| **Introspection** | `08090ba:packages/grants` | `packages/grants/src/introspection.ts` | `getTopologyPath`, `isAtLocation` |
| **Real Execution Wiring** | `4f02a8a:packages/client/client-fluent` | `packages/client/client-fluent/src/chain-builder.ts` | `exec` uses `realExecutor` with topology |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| **requiresNetwork API** | `88ebb47:docs/research/18-abstract-network-requirements-design.md` | N/A | HIGH | `git show 88ebb47:docs/research/18-abstract-network-requirements-design.md` |
| **Compile-Time Network State** | `aee72ef` (Implied) | N/A | HIGH | `git show aee72ef:packages/core/topology/src/topology-debug.ts` |
| **assertNetwork Runtime** | `88ebb47:docs/research/18-abstract-network-requirements-design.md` | N/A | MEDIUM | `git show 88ebb47:docs/research/18-abstract-network-requirements-design.md` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| **Static Topology Schema** | `typedMset<T>()` | `mset()` with accumulated types | Static generic injection replaced by dynamic Phantom Type accumulation |

## Recommendations
1.  **[HIGH]** Implement `requiresNetwork<N>()` in `TypedChainThenable` to enforce network constraints at compile-time. This requires updating `HostState` in `topology-state.ts` to track `networks`.
2.  **[MEDIUM]** Add `assertNetwork(name)` to `FluentChainBuilder` for runtime verification.
3.  **[LOW]** Ensure `docs/research/18-abstract-network-requirements-design.md` is fully aligned with the planned implementation (it currently exists but the implementation is missing).
