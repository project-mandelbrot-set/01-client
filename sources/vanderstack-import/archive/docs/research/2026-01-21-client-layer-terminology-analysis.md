# Client Layer Terminology Analysis

*Date: 2026-01-21*

## Overview

This document provides a thorough analysis of the client layer architecture in `client-phoenix`, examining each provider implementation to understand its actual coupling patterns and determine appropriate categorization. This analysis addresses concerns about terminology conflation and inaccurate bucketing.

---

## Implementation Analysis

### Provider Directory Structure

```
client-phoenix/src/providers/
├── audit-provider.ts           # ChainProjection wrapping @mset/audit
├── claim/                      # SessionPlugin - grant claiming API
├── context/                    # SessionPlugin - kernel facade
├── exec/                       # SessionPlugin - command execution
├── feature-api-registry-provider.ts  # ChainProjection - consumer plugin gateway
├── guard/                      # SessionPlugin - runtime type narrowing
├── lazy/                       # SessionPlugin - deferred execution
├── mode/                       # SessionPlugin - mode grants
├── navigation/                 # SessionPlugin - SSH/LXC/Docker hops
├── topology/                   # Polymorphic provider - typed navigation
└── ...
```

---

## Detailed Implementation Analysis

### 1. AuditProvider (→ AuditService)

**Implementation Pattern**: `ChainProjection` **⚠️ DESIGN ISSUE**

**What it does**:
- Thin wrapper around `@mset/audit`
- Registers `AuditVisitor` on the context
- Exposes `getAuditLog()`, `getEvidence()`, `clearAuditLog()`, `getAuditCollector()`

**Coupling**:
- Depends on: `@mset/audit` (core package)
- No domain knowledge (works across MSET, legal, robotics domains)
- Self-contained orchestration

**Classification**: **Cross-Cutting Concern**
- Fully domain-agnostic
- Purely observability/debugging infrastructure
- Could be used in any domain

> [!WARNING]
> **Design Issue**: AuditProvider is implemented as a `ChainProjection` that adds `HasAuditing` capability type. This is unnecessary - it should use the observer pattern already built into core and expose a simple API (like LazyService does). The kernel type should NOT change. **Recommend refactoring to standard service pattern.**

---

### 2. LazyProvider

**Implementation Pattern**: `SessionPlugin`

**What it does**:
- Creates `PendingOperation` objects for deferred execution
- Provides `lazyExec()`, `lazyClaim()`, `plan()`
- Returns thenable objects that can be inspected before execution

**Coupling**:
- Uses kernel's `getContext()` for capturing state
- Uses `ExecProvider` internally for actual execution
- No core knowledge beyond standard kernel interface

**Classification**: **Cross-Cutting Concern**
- Execution planning pattern is domain-agnostic
- Same pattern applies to infra (lazyExec) and legal (lazyFile) domains
- The "lazy builder" pattern itself is universal

---

### 3. ContextProvider

**Implementation Pattern**: `SessionPlugin`

**What it does**:
- Exposes convenience methods on kernel: `getContext()`, `getTopologyPath()`, `getCurrentLocation()`, `hasCapability()`, `hasSecret()`
- Pure facade over existing `SessionKernel` methods

**Coupling**:
- Zero core imports beyond kernel interface
- No orchestration - just method forwarding

**Classification**: **Kernel Facade**
- Makes kernel methods more ergonomic
- Auto-attached by `mset()` factory
- Essential for developer experience

---

### 4. ClaimProvider

**Implementation Pattern**: `SessionPlugin`

**What it does**:
- Provides `validateClaim()`, `validateClaimMany()`, `claim()`
- Orchestrates `CoreClaimAPI` from `@mset/provider-core`
- Creates new kernels with accumulated grants via prototype inheritance

**Coupling**:
- Depends on: `@mset/provider-core` (core package)
- Uses `getCoreContext()` and `wrapContext()` for core ↔ client bridge
- Implements grant immutability pattern

**Classification**: **Chain Machinery**
- Essential for kernel evolution/grant accumulation
- Core to how the chain type propagates
- Without this, `SessionKernel<G | R>` pattern doesn't work

---

### 5. ModeProvider

**Implementation Pattern**: `SessionPlugin` (typed as `ClientProvider`)

**What it does**:
- Provides `setMode()`, `promoteTo()`, `demoteTo()`, `getMode()`
- Orchestrates `CoreModeAPI` from `@mset/provider-core`
- Creates new kernels with mode grants via prototype inheritance

**Coupling**:
- Depends on: `@mset/provider-core`
- Bridges core `ExecutionMode` type to client layer
- Mode grants affect how `ExecProvider` selects executors

**Classification**: **Chain Machinery**
- Controls execution semantics (trace/mock/real)
- Mode is a capability grant affecting downstream behavior
- Essential for the RBAC/mode system

---

### 6. GuardProvider (→ GuardService)

**Implementation Pattern**: `SessionPlugin`

**What it does**:
- Provides `requireCapability()`, `requireSecret()`, `guardHasCapability()`, `guardHasSecret()`, `assertCapability()`
- Runtime type narrowing (returns `SessionKernel<G & CapGrant<C>>`)
- Uses `this` pattern for dynamic context access

**Coupling**:
- Zero core imports - works entirely with kernel interface
- Type manipulation only - no state transformation

**Classification**: **Cross-Cutting Concern**
- Provides centralized runtime validation so individual plugins don't need to defend
- Complements compile-time `Gated<>` pattern with runtime defense-in-depth
- Useful when compile-time gating isn't possible (dynamic grants, user input)

---

### 7. ExecProvider

**Implementation Pattern**: `SessionPlugin`

**What it does**:
- Provides `exec()`, `execScript()`
- Uses `ExecutorManager.getExecutor()` to select real/mock/trace executor
- Builds topology hops from current context for SSH/LXC routing
- Formats results with trace records

**Coupling**:
- Uses `kernel.getContext()` for mode/topology access
- Uses `@mset/executor` for actual execution
- Heavy domain coupling to infrastructure concepts (hosts, SSH, shell commands)

**Classification**: **Domain-Specific Infrastructure**
- Specific to the MSET infrastructure domain
- Concepts: hosts, SSH hops, shell commands, executors
- NOT applicable to legal or robotics domains without modification

---

### 8. NavigationProvider

**Implementation Pattern**: `SessionPlugin` (typed as `ClientProvider`)

**What it does**:
- Provides `ssh()`, `pct()`, `docker()`
- Orchestrates `CoreNavigationAPI` from `@mset/provider-core`
- Creates child kernels with `TopoGrant<H>` via prototype inheritance

**Coupling**:
- Depends on: `@mset/provider-core`
- Uses `getCoreContext()` and `wrapContext()`
- Heavy domain coupling: SSH, LXC containers, Docker

**Classification**: **Domain-Specific Infrastructure**
- Specific to the MSET/infrastructure domain
- Concepts: SSH hosts, proxmox containers, Docker containers
- NOT directly applicable to legal domain (though legal has "navigation" through entity structures)

---

### 9. TopologyProvider

**Implementation Pattern**: **Polymorphic Provider** (custom factory pattern)

**What it does**:
- Takes a `TopologySchema` at construction time
- Provides typed `ssh()`, `claimSecret()`, `listHosts()`, `getHostInfo()`
- Uses `Gated<G, SecGrant<K>, Method>` for compile-time grant checking
- Creates `TopologyKernel<G, Schema>` with schema-aware navigation

**Coupling**:
- Depends on: `@mset/topology` for schema types
- Uses underlying `NavigationProvider.ssh()` for actual navigation
- Domain coupling: MSET infrastructure topology concepts

**Classification**: **Domain-Specific Configuration Layer**
- Sits atop NavigationProvider with domain-specific schema
- Type-safe navigation based on declared topology
- Schema could be generalized (legal entity topology, network topology, etc.)

---

### 10. FeatureAPIRegistryProvider + GrantAwareFeatureProvider

**Implementation Pattern**: `ChainProjection` + custom interface

**What it does**:
- `FeatureAPIRegistryProvider`: Transforms kernel into `RegistryKernel`
- Intercepts `use()` calls for feature providers
- Exposes methods based on grant satisfaction (`Has<G, Req>`)
- Manages `.unsafe` namespace for grant-unsatisfied methods

**Coupling**:
- Uses `HasSession`, `HasUse`, `HasUnsafeExposure`, `HasSafeExposure` capabilities
- Complex orchestration of exposure strategies
- Domain-agnostic - this is pure chain machinery for extensibility

**Classification**: **Consumer Extensibility Gateway**
- This IS the consumer API extension point
- `GrantAwareFeatureProvider` = the interface consumers implement
- Infrastructure for third-party plugins

---

## Categorization Summary

Based on actual implementation analysis:

| Provider | Pattern | Category | Domain Coupling |
|----------|---------|----------|-----------------|
| **AuditService** | SessionPlugin | Cross-Cutting | `'core'` |
| **LazyService** | SessionPlugin | Cross-Cutting | `'core'` |
| **GuardService** | SessionPlugin | Cross-Cutting | `'core'` |
| **ContextService** | SessionPlugin | Kernel Facade | `'core'` |
| **ClaimService** | SessionPlugin | Chain Machinery | `'core'` |
| **ModeService** | SessionPlugin | Chain Machinery | `'core'` |
| **PluginRegistry** | ChainProjection | Consumer Gateway | `'core'` |
| **TopologyService** | Polymorphic | Domain Configuration | `'mset'` |
| **ExecService** | SessionPlugin | Domain Infrastructure | `'mset:infra'` |
| **NavigationService** | SessionPlugin | Domain Infrastructure | `'mset:infra'` |

---

## Service Behavior Patterns

Services can be categorized by whether they alter the kernel's grant type:

### Type-Altering Services (Legitimate)

These services return a new kernel with a different grant type `G`. This is the core mechanism for grant accumulation.

| Service | Input | Output | Reason |
|---------|-------|--------|--------|
| `ClaimService` | `SessionKernel<G>` | `SessionKernel<G \| R>` | Adds claimed grants |
| `ModeService` | `SessionKernel<G>` | `SessionKernel<G \| ModeGrant>` | Adds mode capability |
| `NavigationService` | `SessionKernel<G>` | `SessionKernel<G \| TopoGrant>` | Adds topology grant |

### API-Only Services (No Type Change)

These services add methods but don't change the grant type. They work with whatever `G` is present.

| Service | Returns | G Changes? |
|---------|---------|------------|
| `ExecService` | `ExecAPI` | No |
| `LazyService` | `LazyAPI` | No |
| `ContextService` | `ContextAPI` | No |
| `GuardService` | `GuardAPI` | No (narrowing is per-call) |
| **AuditService** | `AuditAPI` | **Should be No** ⚠️ |

> [!IMPORTANT]
> `AuditService` is currently implemented as a projection that adds `HasAuditing` type. This is incorrect - it should be an API-only service like `LazyService`.

---

## DomainService Type Definition

All services have a domain marker using hierarchical domain identifiers:

```typescript
// Hierarchical domain identifiers
type Domain = 'core' | 'mset' | 'mset:infra' | 'legal' | 'amazon' | string;

/**
 * Base service interface - all services have a domain.
 * @template D - Domain identifier (e.g., 'core', 'mset', 'mset:infra')
 * @template API - The API shape provided by this service
 */
interface DomainService<D extends string, API> {
  /** Domain this service belongs to */
  readonly domain: D;
  /** Service name */
  readonly name: string;
  /** Attach to kernel and return API */
  attach(kernel: SessionKernel): API;
}

// Type aliases for common domains
type CoreService<API> = DomainService<'core', API>;
type MsetService<API> = DomainService<'mset', API>;
type InfraService<API> = DomainService<'mset:infra', API>;

// Usage examples:
const ClaimService: CoreService<ClaimAPI> = { domain: 'core', ... };
const LazyService: CoreService<LazyAPI> = { domain: 'core', ... };
const GuardService: CoreService<GuardAPI> = { domain: 'core', ... };
const TopologyService: MsetService<TopologyAPI> = { domain: 'mset', ... };
const ExecService: InfraService<ExecAPI> = { domain: 'mset:infra', ... };
const NavigationService: InfraService<NavigationAPI> = { domain: 'mset:infra', ... };

// Third-party examples:
const LegalEntityService: DomainService<'legal', EntityAPI> = { domain: 'legal', ... };
const S3Service: DomainService<'amazon', S3API> = { domain: 'amazon', ... };
```

**Benefits for agent developers:**
- **Discoverability**: Query "What services are in domain `'mset:infra'`?"
- **Filtering**: Skip `'mset:infra'` services when building for legal domain
- **Hierarchical matching**: Match `'mset:*'` to get all MSET-related services
- **Consistency**: Every service has `service.domain` - no special cases

## Proposed Terminology

### Category 1: Core Services (domain: `'core'`)

Foundational services that work across all domains.

| Current Name | Proposed | Rationale |
|--------------|----------|-----------|
| `ClaimProvider` | `ClaimService` | Grant claiming |
| `ModeProvider` | `ModeService` | Mode grants |
| `AuditProvider` | `AuditService` | Observability |
| `LazyProvider` | `LazyService` | Execution planning |
| `GuardProvider` | `GuardService` | Runtime validation |
| `ContextProvider` | `ContextService` | Kernel facade |
| `FeatureAPIRegistryProvider` | `PluginRegistry` | Consumer plugins |

### Category 2: MSET Domain Services (domain: `'mset'`)

Services specific to the MSET system but not tied to infrastructure.

| Current Name | Proposed | Rationale |
|--------------|----------|-----------|
| `TopologyProvider` | `TopologyService` | MSET topology schema |

### Category 3: Infrastructure Services (domain: `'mset:infra'`)

Services specific to infrastructure operations.

| Current Name | Proposed | Rationale |
|--------------|----------|-----------|
| `ExecProvider` | `ExecService` | Shell execution |
| `NavigationProvider` | `NavigationService` | SSH/LXC/Docker hops |

### Category 4: Consumer Extensibility

The interface for external consumers to extend the API.

| Current Name | Proposed | Rationale |
|--------------|----------|-----------|
| `GrantAwareFeatureProvider` | `Plugin` | Consumer-facing term |

---

## Key Insights

### 1. "Service" Over "Provider"

The term **"Service"** is preferred over "Provider" to avoid the ambiguity of the past system. This creates clear separation:
- **Service**: Internal functionality (ClaimService, GuardService, ExecService)
- **Plugin**: Consumer-facing extensibility (what consumers implement)
- **Projection**: Type transformations (PluginRegistry)

### 2. GuardService as Cross-Cutting

`GuardService` serves a critical cross-cutting purpose: **centralized runtime validation**. Rather than requiring every plugin to implement defensive checks, `GuardService` handles runtime grant validation in one place. This:
- Reduces defensive code duplication across plugins
- Complements compile-time `Gated<>` pattern with runtime defense-in-depth
- Handles cases where compile-time gating isn't possible (dynamic grants, user input)

### 3. Not Everything is a "Plugin"

The term "Plugin" was applied too broadly. There are distinct concepts:
- **Chain Machinery**: Makes the kernel work (ClaimService, ModeService, PluginRegistry)
- **Cross-Cutting**: Universal utilities (AuditService, LazyService, GuardService)
- **Domain Services**: MSET-specific (ExecService, NavigationService, TopologyService)
- **Consumer Plugins**: External extensibility (`Plugin` interface)

### 4. Domain Coupling vs Interface Pattern

The interface pattern (`SessionPlugin`) doesn't determine the category. Both `LazyService` (domain-agnostic) and `ExecService` (domain-specific) use the same interface, but they serve completely different purposes.

### 5. The Interface Naming Question

With "Service" as the implementation term, the interface might be:
- `ServicePlugin` → `Service` (interface)
- `SessionPlugin` → `ChainService` (interface)

Open for discussion.

---

## Open Questions for Discussion

1. **Is "Plugin" reserved for consumer-facing extensibility?**
   - If yes, what do we call `SessionPlugin` interface?
   - Options: `ChainModule`, `ChainFeature`, `KernelFeature`

2. **Domain association via `DomainService<D, API>` type**
   - Domain marker on type level (e.g., `'mset'`, `'legal'`, `'amazon'`)
   - Makes domain coupling explicit without cluttering names
   - Third parties can define their own domains

3. **Are projections the right pattern for cross-cutting concerns?**
   - `AuditProvider` is a `ChainProjection` - but it doesn't transform types meaningfully
   - Should cross-cutting concerns use a different pattern?

4. **How does this map to terminology-redesign-v9.md?**
   - That doc proposed: Plugin → Module → Executor → Session
   - Need to reconcile with this analysis

---

## Next Steps

1. **Finalize terminology decisions** (stakeholder discussion)
2. **Create migration plan** for any renames
3. **Update architecture documentation** with layer definitions
4. **Add JSDoc comments** clarifying purpose of each category
