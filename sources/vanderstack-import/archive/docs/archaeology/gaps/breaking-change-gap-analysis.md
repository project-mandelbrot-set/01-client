# Gap Analysis: breaking-change

## Summary
- **Reviewer**: Jules
- **Date**: 2026-01-05
- **Commits Reviewed**: 1 (`56a372c`)
- **Patterns Found**: 3

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `mset()` Entry Point | `typed-mset.ts` (deleted) | `packages/client/client-fluent/src/chain-builder.ts` | Replaced `typedMset<T>` with `mset()` returning `TypedRootChain<EmptyTopology>`. |
| Topology Awareness | `typed-chain.ts` (deleted) | `packages/client/client-fluent/src/typed-chain-interfaces.ts` | Type accumulation (phantom types) preserved but simplified; runtime state added via `RuntimeTopologyState`. |
| SSH/LXC/Docker Nav | `typed-chain.ts` (deleted) | `packages/client/client-fluent/src/typed-chain-interfaces.ts` | Navigation methods preserved in `TypedSshChain`, `TypedLxcChain`, etc. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `TypedTransferOptions` | `typed-chain.ts` | 56-80 | MEDIUM | `git show 56a372c:packages/client/client-fluent/src/typed-chain.ts` |
| `ValidTransferMethod` | `typed-chain.ts` | 76 | MEDIUM | `git show 56a372c:packages/client/client-fluent/src/typed-chain.ts` |
| `typedMset<T>` | `typed-mset.ts` | 1-331 | LOW | `git show 56a372c:packages/client/client-fluent/src/typed-mset.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| Static Topology Schema (`TopologySchema`) | Runtime Topology State (`RuntimeTopologyState`) | The "God Schema" approach (defining entire network upfront) was abandoned for "Discovery Accumulation" (learning topology as you traverse). |
| Explicit Typed Entry (`typedMset<MyTopo>`) | Implicit Typed Entry (`mset()`) | Users no longer pass a topology type. Types accumulate automatically via return types (e.g., `.ssh()` returns `TypedSshChain<AddHost<...>>`). |
| Compile-Time Transfer Validation | Runtime Check (Implicit) | The complex `ValidTransferMethod` conditional type (checking `directSSH` vs `http`) is gone. Validation likely happens at runtime now. |

## Recommendations
1.  **[MEDIUM] Restore Typed Transfer Limits**: The loss of `TypedTransferOptions` means we can't compile-time prevent `rsync` over purely HTTP links. Consider re-introducing a simplified `TransferOptions<Method>` that checks the current chain capabilities.
2.  **[LOW] Add Runtime Topology Validation**: Since we lost the static schema, ensure `RuntimeTopologyState` is actively used to validate operations (e.g., warn if jumping to a host that shouldn't be reachable based on previous steps).
3.  **[LOW] Documentation Update**: Ensure docs reflect that `mset()` is the only entry point and explain the "invisible" type accumulation.
