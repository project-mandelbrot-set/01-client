# Gap Analysis: tenancy-isolation

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-22
- **Commits Reviewed**: 0 (Conceptual Review per instructions)
- **Patterns Found**: 3

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `EnvGrant` | N/A (Core Primitive) | `packages/core/grants/src/types.ts` | Core primitive for tracking environment context (`production`, `staging`). |
| `ProdGuard` | N/A (Tooling) | `packages/tooling/prod-guard` | Implements "Double Elevation" safety pattern using `ProdAuthGrant`. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `NamespaceGrant` | Conceptual | N/A | HIGH | N/A (New Implementation Needed) |
| `ResourcePool` | Conceptual | N/A | MEDIUM | N/A (New Implementation Needed) |
| `Workspace` | Conceptual | N/A | HIGH | N/A (New Implementation Needed) |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `ProdIsolation` (Implicit) | `ProdGuard` (Explicit Tooling) | Production safety checks moved from implicit context rules to an explicit, opt-in tooling package (`@mset/prod-guard`) requiring active authorization. |

## Recommendations
1. **[HIGH]** **Implement `NamespaceGrant`**: To support multi-tenancy within a single execution environment, introduce `NamespaceGrant<N>` to scope resources and secrets to a specific tenant or project.
2. **[HIGH]** **Introduce `Workspace` Concept**: Agents should operate within a "Workspace" that aggregates Grants, Topology, and Policies, providing a clear boundary for tenancy isolation beyond simple Grant lists.
3. **[MEDIUM]** **Add `ResourcePool` Logic**: For robust agent execution, define `ResourcePool` limits (e.g., max concurrent connections, max execution time) enforced by the Context to prevent "noisy neighbor" issues in multi-tenant scenarios.
