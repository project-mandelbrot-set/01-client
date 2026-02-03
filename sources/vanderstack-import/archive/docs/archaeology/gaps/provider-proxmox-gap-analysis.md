# Gap Analysis: provider-proxmox

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-21
- **Commits Reviewed**: 14
- **Patterns Found**: 12

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **Unified ProxmoxProvider** | `e0be8f4:packages/provider-proxmox/src/provider.ts` | `packages/providers/provider-proxmox/src/provider.ts` | Uses `defineProvider` to consolidate API and Shell operations. |
| **PCT Operations** | `eb12c94:packages/providers/provider-proxmox/src/real.ts` | `packages/providers/provider-proxmox/src/real.ts` | `pct.create`, `destroy`, `resize`, `set` are fully implemented. |
| **Template Management** | `b6c1aea:packages/providers/provider-proxmox/src/real.ts` | `packages/providers/provider-proxmox/src/real.ts` | `templates.list`, `ensure`, `available` helpers present. |
| **Container Helpers** | `b6c1aea:packages/providers/provider-proxmox/src/real.ts` | `packages/providers/provider-proxmox/src/real.ts` | `containers.getConfig`, `start`, `stop`, `exists` present. |
| **Topology Emission** | `99b8a81:packages/providers/provider-proxmox/src/real.ts` | `packages/providers/provider-proxmox/src/real.ts` | `pct.create` returns `topologyEmission` for graph tracking. |
| **Streaming Execution** | `4fe3a2d:packages/providers/provider-proxmox/src/real.ts` | `packages/providers/provider-proxmox/src/real.ts` | Uses `createStreamExecutor` for `pctExecStream`. |
| **Audit Integration** | `371bd89:packages/providers/provider-proxmox/src/real.ts` | `packages/providers/provider-proxmox/src/real.ts` | Uses `createStreamExecutor` audit features and module augmentation. |
| **LXC Handler Registration** | `5951dac:packages/exec-real/src/executor.ts` | `packages/providers/provider-proxmox/src/index.ts` | `LxcExecutionHandler` is registered on import. |
| **Type-Safe Grants** | `e0be8f4:packages/provider-proxmox/src/provider.ts` | `packages/providers/provider-proxmox/src/provider.ts` | Requires `capGrant('execute')`, `platGrant('linux')`, `secGrant('PROXMOX_API_TOKEN')`. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| **VM Management (qm)** | `e59f4d0:packages/provider-proxmox/src/provider.ts` | ~15 | MEDIUM | `git show e59f4d0:packages/provider-proxmox/src/provider.ts` |
| **ProxmoxShellProvider** | `legacy` | N/A | LOW | N/A (Superseded by Unified Provider) |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| **ProxmoxApiProvider** | `ProxmoxProvider` | Merged into unified provider. `API` methods are now top-level or grouped under helpers (`templates`, `containers`). |
| **Separate Streaming Pkg** | `ProxmoxProvider` | Streaming (`pctExecStream`) is now a first-class method on the main provider interface. |
| **LXC Creation** | `pct.create` | Now includes `topologyEmission` and robust option handling compared to early shell wrappers. |

## Recommendations
1. **[MEDIUM] Restore VM Management**: The current implementation heavily favors LXC (`pct`). The historical `qm` wrappers (start/stop) seen in commit `e59f4d0` are missing from the current `ProxmoxAPI` interface. These should be restored under a `vm` helper property similar to `pct` and `containers`.
2. **[LOW] Add Interactive Shell**: The `pctEnter` method for interactive PTY sessions is defined in the interface but marked optional/missing implementation details in some contexts. Ensure it's fully supported for the "homelab admin" persona.
