# Architecture Layer Categorization Report

**Date:** 2026-01-21  
**Status:** Updated with layer disambiguation

## Executive Summary

Based on codebase analysis, there are **four distinct architectural layers** with different responsibilities:

| Layer | Location | Purpose |
|-------|----------|---------|
| **MSET Domain Core** | `packages/core/*` | Auditing, RBAC, telemetry primitives |
| **Core Modules** | `packages/providers/*` | Command-level operations (git commit, kubectl) |
| **Client Core** | `client-phoenix/src/core/*` | Kernel evolution, projections, type machinery |
| **Client Features** | `client-phoenix/src/providers/*` | High-level APIs using existing core |

---

## Layer 1: MSET Domain Core (`packages/core/`)

**Purpose:** Fundamental primitives for the MSET 01 domain - auditing, RBAC, telemetry, secrets, context/session management.

**Key Abstraction:** `Session` (formerly "Context") with grants, claims, fork semantics.

### Packages

| Package | Description | Core Concept |
|---------|-------------|--------------|
| `@mset/context` | Session management | Session, fork, claim |
| `@mset/grants` | Grant system | Grant, Gated<>, Has<>, type helpers |
| `@mset/audit` | Audit trail | Event recording |
| `@mset/secrets` | Secret management | Secure key access |
| `@mset/telemetry` | Observability | Spans, tracing |
| `@mset/policy` | RBAC policies | Permission validation |
| `@mset/pipeline` | State pipeline | KV state management |
| `@mset/executor` | Execution handlers | SSH, LXC, Docker handlers |
| `@mset/topology` | Infrastructure graph | Hosts, nodes, connections |
| `@mset/types` | Type augmentation | Module augmentation sockets |
| `@mset/core` | Core utilities | Shared utilities |
| `@mset/relay` | Transfer relay | File transfer |
| `@mset/provider-core` | Execution utilities | localExec, streaming |

**Status:** ✅ Well-defined, distinct from other layers.

---

## Layer 2: Core Modules (`packages/providers/`)

**Purpose:** Command-level operations that know implementation details (CLI commands, API calls).

**Key Abstraction:** `defineProvider()` pattern returning `ProviderDefinition`.

### Pattern Issues Identified

The current `defineProvider()` pattern has these inconsistencies:

1. **Runtime-only grant validation** - doesn't use `Gated<>` for compile-time
2. **Requires `.toProvider()` call** - extra ceremony for `ctx.use()`
3. **No integration with client kernel** - operates on core `Session` not `SessionKernel`

### Providers (30 packages)

| Provider | Dependencies | Type |
|----------|-------------|------|
| provider-ansible | CLI | Command |
| provider-apt | CLI | Command |
| provider-caddy | CLI | Command |
| provider-claude | API | Integration |
| provider-community-scripts | Scripts | Utility |
| provider-deployment | Orchestration | Meta |
| provider-diagnostics | System | Utility |
| provider-docker-compose | CLI | Command |
| provider-exec | Core | Base |
| provider-fs | Node.js | Base |
| provider-gist | API | Integration |
| provider-gistdrop | API | Integration |
| provider-helm | CLI | Command |
| provider-interactive | CLI | Command |
| provider-json | Node.js | Base |
| provider-k3s-lxc-cluster | CLI | Orchestration |
| provider-kubernetes | CLI/API | Command |
| provider-long-running | Process | Utility |
| provider-network-diagnostics | CLI | Utility |
| provider-proxmox | API | Integration |
| provider-registry | Internal | Meta |
| provider-satchel | Crypto | Utility |
| provider-sealed-secrets | CLI | Command |
| provider-shell | Shell | Base |
| provider-ssh | Shell | Base |
| provider-system | OS | Base |
| provider-tailscale | CLI | Command |
| provider-terraform | CLI | Command |
| provider-transfer | I/O | Base |
| provider-unsafe | Internal | Meta |

**Status:** ⚠️ Uses `defineProvider()` pattern which needs review.

---

## Layer 3: Client Core (`client-phoenix/src/core/`)

**Purpose:** Kernel evolution machinery, type-safe projections, adapter/interceptor patterns.

**Key Abstractions:**
- `ChainProjection` - transforms kernel (may modify API surface)
- `Plugin` - base interface for attachable API
- Kernel evolution: SealedKernel → MergingKernel → StrategicKernel → GrantKernel → SessionKernel

### Files

| File | Role | Layer |
|------|------|-------|
| `sealed-kernel.ts` | Base kernel, Plugin, ChainProjection | Foundation |
| `kernel-layers.ts` | MergingKernel, StrategicKernel, GrantKernel | Evolution |
| `context-kernel.ts` | SessionKernel, SessionPlugin | Context bridge |
| `capabilities.ts` | HasSession, HasUse, etc. | Type capabilities |
| `exposure-capabilities.ts` | HasUnsafeExposure, HasSafeExposure | Exposure control |
| `namespace-types.ts` | Namespace kernel types | Namespace handling |
| `upgrade-providers.ts` | Re-export barrel | API surface |

### Key Type Distinctions

```typescript
// PROJECTION: Transforms kernel type (may hide/move methods)
interface ChainProjection<InputKernel, OutputKernel> {
    readonly name: string;
    project(kernel: InputKernel): OutputKernel;
}

// PLUGIN: Adds API methods (extends without rewriting)
interface Plugin<K, API> {
    readonly name: string;
    attach(kernel: K): API;
}

// SESSION PLUGIN: Plugin for SessionKernel specifically
interface SessionPlugin<G extends Grant, API> {
    readonly name: string;
    attach(kernel: SessionKernel<G>): API;
}
```

### ChainProjections (Transform API)

| Name | Input | Output | Purpose |
|------|-------|--------|---------|
| `MergeUpgrade` | SealedKernel | MergingKernel | Add merge strategy |
| `StrategyUpgrade` | MergingKernel | StrategicKernel | Add namespace strategy |
| `GrantUpgrade` | StrategicKernel | GrantKernel | Add grant tracking |
| `ContextUpgrade` | GrantKernel | SessionKernel | Add context/session |

**Status:** ✅ Well-defined architecture.

---

## Layer 4: Client Features (`client-phoenix/src/providers/`)

**Purpose:** High-level APIs that use existing kernel capabilities without implementation details.

**Key Abstraction:** `SessionPlugin` (attaches to SessionKernel, returns API)

### Providers

| Provider | Type | Purpose |
|----------|------|---------|
| `audit-provider.ts` | Feature | Audit access |
| `claim/` | Feature | Grant claiming |
| `context/` | Feature | Context access |
| `diagnostic/` | Feature | Diagnostics |
| `exec/` | Feature | Command execution |
| `explain/` | Feature | Plan explanation |
| `guard/` | Feature | Grant guards |
| `lazy/` | **Feature** | Lazy/deferred execution |
| `mode/` | Feature | Mode switching |
| `namespace/` | Feature | Namespace handling |
| `navigation/` | Feature | Topology navigation |
| `plan/` | **Feature** | Plan introspection |
| `profile/` | Feature | Profile management |
| `secret/` | Feature | Secret access |
| `strategy/` | Feature | Strategy configuration |
| `thenable/` | Feature | Promise integration |
| `topology/` | Feature | Topology access |
| `safe-provider.ts` | Exposure | Safe namespace |
| `unsafe-provider.ts` | Exposure | Unsafe namespace |
| `feature-api-registry-provider.ts` | Meta | Feature registration |

**Status:** ✅ Uses `SessionPlugin` pattern correctly.

---

## Ambiguities Identified

### 1. `Plugin` vs `SessionPlugin` Naming

**Issue:** The user noted that "Feature Provider" → "Plugin" rename may be incorrect.

**Current state:**
- `Plugin` in `sealed-kernel.ts` is the base interface
- `SessionPlugin` in `context-kernel.ts` is the context-aware version
- `ClientProvider` is an alias for `SessionPlugin<Grant, API>`

**Clarification needed:**
- Should `Plugin` stay as the base interface name?
- Is "Feature Provider" the correct term for `SessionPlugin`?

### 2. `defineProvider()` Layer Placement

**Issue:** The providers in `packages/providers/` use `defineProvider()` which operates on core `Session`, not client `SessionKernel`.

**Options:**
1. Keep as "Core Modules" layer with `Session` access
2. Migrate to `SessionPlugin` pattern (client layer)
3. Create a new "Modules" interface distinct from `SessionPlugin`

### 3. `GrantAwareFeatureProvider` vs `GrantAwareProvider`

**Found two similar interfaces:**
- `GrantAwareProvider` in `kernel-layers.ts` (attaches to GrantKernel)
- `GrantAwareFeatureProvider` in `feature-api-registry-provider.ts` (for registry)

**Conflict:** These serve similar purposes but at different kernel layers.

### 4. Mode Checking Pattern

**Two approaches found:**
- Runtime: `ctx.hasCapability('mode:real')` in LazyProvider
- Compile-time: `HasMode<G, 'real'>` type helper

**Question:** Should `defineProvider()` use compile-time mode checking?

---

## Terminology Recommendation

Based on analysis:

| Current Term | Proposed Term | Interface | Layer |
|--------------|---------------|-----------|-------|
| Plugin | Plugin | `Plugin<K, API>` | Client Core (base) |
| Feature Provider | SessionPlugin | `SessionPlugin<G, API>` | Client Features |
| Upgrade Provider | ChainProjection | `ChainProjection<In, Out>` | Client Core (transforms) |
| GrantAwareFeatureProvider | GrantPlugin | TBD | Client Features (grant-aware) |
| Provider (core) | Module | TBD | Core Modules |

---

## Next Steps

1. **Confirm terminology** with stakeholders
2. **Decide on `defineProvider()` future**:
   - Keep for core modules with Session access?
   - Deprecate in favor of SessionPlugin?
   - Create distinct Module interface?
3. **Unify `GrantAware*` patterns**
4. **Document layering** in project documentation
