# MSET 01 Client Architecture: Mental Map

> **Purpose**: Provide a comprehensive visual and conceptual map of the MSET 01 client architecture, clearly delineating the domain-agnostic kernel foundation from the MSET-specific infrastructure orchestration layer.

---

## Quick Navigation

> [!TIP]
> **For Agentic Developers**: Read sections in this order:
> 1. [Glossary](#glossary) — Understand key terms
> 2. [High-Level System Overview](#high-level-system-overview) — Visual orientation
> 3. [The Firewall](#the-firewall-client--core) — Understand the boundary
> 4. [Anti-Patterns](#anti-patterns--common-mistakes) — What NOT to do
> 5. [Extensibility Mechanisms](#extensibility-mechanisms) — How to contribute correctly

### Table of Contents

**Part 1: Architecture Overview**
- [Glossary](#glossary)
- [High-Level System Overview](#high-level-system-overview)
- [Layer 1: Domain-Agnostic Kernel](#layer-1-phoenix-client--domain-agnostic-kernel)
- [Layer 2: MSET Domain Providers](#layer-2-phoenix-client--mset-domain-providers)
- [Layer 3: Core (IContext)](#layer-3-core--icontext-and-extensions)
- [Layer 4: Core Packages](#layer-4-core-packages)
- [The Firewall](#the-firewall-client--core)

**Part 2: Core Functionality Deep Dive**
- [Grant State Accumulation](#grant-state-accumulation)
- [Audit, RBAC, and Trace](#audit-rbac-and-trace-via-visitors)
- [Execution Modes](#execution-modes)
- [Pipeline State Tracking](#pipeline-compile-time-state-tracking)

**Part 3: Extensibility & Onboarding**
- [Design Ethos](#design-ethos-type-safe-extensibility)
- [Example: AuditProvider](#example-1-building-an-auditprovider-client--core-bridge)
- [Interchangeable Providers](#interchangeable-implementations-namespace-providers)
- [Extensibility Mechanisms](#extensibility-mechanisms)
- [Anti-Patterns & Common Mistakes](#anti-patterns--common-mistakes)
- [Contributor Onboarding Guide](#contributor-onboarding-guide)

**Part 4: Design Enhancement Proposals**
- [DEP-001: Unify Provider Abstractions](#dep-001-unify-provider-abstractions)
- [DEP-002: Simplify Client Provider Types](#dep-002-simplify-client-provider-types)
- [DEP-003: Create QUICKREF.md](#dep-003-create-quickrefmd-for-agentic-developers)
- [DEP-004: Enhance Lint Rule Messages](#dep-004-enhance-lint-rule-messages)
- [DEP-005: Document Phantom Type Conventions](#dep-005-document-phantom-type-conventions)
- [DEP-006: IProvider Generic Variance](#dep-006-iprovider-generic-variance-resolution)
- [DEP-007: Canonical Export Barrels](#dep-007-canonical-export-barrels)
- [DEP-008: Trace Diagnostics Provider](#dep-008-trace-diagnostics-provider)
- [DEP-009: Ops Diagnostics Provider](#dep-009-ops-diagnostics-provider)
- [DEP-010: Agent Profile](#dep-010-agent-profile)

---

## Glossary

> [!IMPORTANT]
> **Understanding these terms is critical** before reading the rest of the document.

| Term | Definition |
|------|------------|
| **Phantom Type** | A type parameter that exists only at compile-time, not at runtime. Used to track grants without runtime overhead. |
| **Grant** | A type-level token representing a capability, secret, platform, or location. Grants accumulate as you perform operations. |
| **Monad** | A pattern for composing computations. Here, each `.use()` call transforms the kernel type, like flatMap/bind in functional programming. |
| **Kernel** | The pure mechanism (`SealedKernel`) that only knows how to accept providers via `.use()`. It has no domain knowledge. |
| **Provider** | An object that either adds API methods (`FeatureProvider`) or transforms the kernel (`UpgradeProvider`). |
| **Context** | The execution environment (`IContext<G>`) that holds grants and enables spawning child contexts. Lives in Core. |
| **Extension** | A plugin that intercepts context operations (spawn, secret resolution). Lives in Core. |
| **Visitor** | An observer that receives notifications of context events (audit, metrics, RBAC). Lives in Core. |
| **The Firewall** | The boundary between Client (API shaping) and Core (implementation). Client cannot execute anything without Core. |
| **`Has<G, R>`** | Type-level check: does grant set `G` include requirement `R`? Returns `true` or `false` at compile time. |
| **`Gated<G, R, M>`** | Conditional method: method `M` is only visible if `Has<G, R>` is true. Otherwise it's `never`. |

---

## Prerequisites

Before contributing, you should understand:

1. **TypeScript's Type System**
   - Conditional types (`T extends U ? A : B`)
   - Mapped types (`{ [K in keyof T]: ... }`)
   - Template literal types
   - `never` type and its behavior

2. **The MSET 01 Purpose**
   - Infrastructure orchestration (SSH, Docker, LXC, etc.)
   - Type-safe execution with audit trails
   - "From Anywhere to Anywhere" execution chains

3. **Key Files to Read First**
   - `@mset/client-phoenix/src/core/sealed-kernel.ts` — The pure foundation
   - `@mset/context/src/types.ts` — IContext interface
   - `@mset/grants/README.md` — Grant system documentation

---


## High-Level System Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         END CONSUMER INTERACTION                            │
│                                                                             │
│    mset()                                                                   │
│      .use(GuardProvider)         ← Feature Providers (Infrastructure APIs) │
│      .use(SecretProvider)                                                   │
│      .ssh('prod-web-1')          ← Fluent execution chain                   │
│      .exec('uptime')                                                        │
└───────────────────────────────────┬─────────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼─────────────────────────────────────────┐
│                     PHOENIX CLIENT LAYER (@mset/client-phoenix)             │
│ ┌─────────────────────────────────────────────────────────────────────────┐ │
│ │  MSET DOMAIN LAYER (Infrastructure Orchestration)                       │ │
│ │  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐        │ │
│ │  │ Navigation  │ │   Exec      │ │   Secret    │ │   Mode      │        │ │
│ │  │  Provider   │ │  Provider   │ │  Provider   │ │  Provider   │        │ │
│ │  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘        │ │
│ │  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐        │ │
│ │  │   Guard     │ │  Explain    │ │   Claim     │ │  Profile    │        │ │
│ │  │  Provider   │ │  Provider   │ │  Provider   │ │  Provider   │        │ │
│ │  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘        │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
│                                    │                                         │
│                         ┌──────────▼──────────┐                             │
│                         │  TRANSITION POINT   │                             │
│                         │  ContextProvider +  │                             │
│                         │  Grant Upgrade      │                             │
│                         └──────────┬──────────┘                             │
│                                    │                                         │
│ ┌─────────────────────────────────────────────────────────────────────────┐ │
│ │  DOMAIN-AGNOSTIC KERNEL (Pure Monad Structure)                          │ │
│ │  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐        │ │
│ │  │  Namespace  │ │  Flattening │ │  Strategy   │ │   Merge     │        │ │
│ │  │  Providers  │ │  Provider   │ │  Upgrade    │ │  Upgrade    │        │ │
│ │  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘        │ │
│ │                         ┌─────────────────┐                              │ │
│ │                         │  SEALED KERNEL  │ ← Pure mechanism (use only) │ │
│ │                         │     use()       │                              │ │
│ │                         └─────────────────┘                              │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
└───────────────────────────────────┬─────────────────────────────────────────┘
                                    │ FIREWALL
┌───────────────────────────────────▼─────────────────────────────────────────┐
│                          CORE LAYER (@mset/core/*)                          │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  @mset/context — The Execution Environment                          │   │
│  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐                    │   │
│  │  │  IContext   │ │   Visitor   │ │   Core      │                    │   │
│  │  │  use()      │ │  Pattern    │ │  Providers  │ ← Encapsulates     │   │
│  │  │  spawn()    │ │  (RBAC)     │ │  (Firewall) │   Extensions       │   │
│  │  │  claim()    │ │             │ │             │                    │   │
│  │  └─────────────┘ └─────────────┘ └──────┬──────┘                    │   │
│  │                                         │ internal only             │   │
│  │                               ┌─────────▼─────────┐                 │   │
│  │                               │   Extensions      │                 │   │
│  │                               │ (SecretsExt, etc) │                 │   │
│  │                               └───────────────────┘                 │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐       │
│  │  @mset/      │ │  @mset/      │ │  @mset/      │ │  @mset/      │       │
│  │  executor    │ │  secrets     │ │  topology    │ │  audit       │       │
│  └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘       │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐       │
│  │  @mset/      │ │  @mset/      │ │  @mset/      │ │  @mset/      │       │
│  │  grants      │ │  pipeline    │ │  policy      │ │  telemetry   │       │
│  └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘       │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Mermaid: Layer Interaction

```mermaid
flowchart TB
    subgraph Consumer["End Consumer"]
        A["mset().use(...).ssh().exec()"]
    end

    subgraph Phoenix["Phoenix Client Layer"]
        subgraph MSET["MSET Domain Providers"]
            Nav["NavigationProvider"]
            Exec["ExecProvider"]
            Secret["SecretProvider"]
            Mode["ModeProvider"]
            Guard["GuardProvider"]
            Claim["ClaimProvider"]
        end

        subgraph Transition["Transition Point"]
            Context["ContextProvider"]
            Grant["GrantUpgrade"]
        end

        subgraph Kernel["Domain-Agnostic Kernel"]
            Namespace["Namespace Providers"]
            Flatten["FlatteningProvider"]
            Strategy["StrategyUpgrade"]
            Merge["MergeUpgrade"]
            Sealed["SealedKernel (use only)"]
        end
    end

    subgraph Core["Core Layer"]
        IContext["IContext"]
        Visitor["Visitor Pattern"]
        Extensions["Extensions"]
        
        subgraph Packages["Core Packages"]
            executor["@mset/executor"]
            secrets["@mset/secrets"]
            topology["@mset/topology"]
            grants["@mset/grants"]
            audit["@mset/audit"]
        end
    end

    Consumer --> MSET
    MSET --> Transition
    Transition --> Kernel
    Kernel -.->|firewall| IContext
    IContext --> Extensions
    Extensions --> Packages
```

---

## Layer 1: Phoenix Client — Domain-Agnostic Kernel

**Location**: `@mset/client-phoenix/src/core/`

This layer is **completely independent** of the MSET domain. It could be forked and used for any fluent API system.

### SealedKernel

The absolute foundation. Has exactly **one method**: `use()`.

```typescript
class SealedKernel {
    use<O>(provider: FeatureProvider<this, O>): this & O;
    use<O>(provider: UpgradeProvider<this, O>): O;
}
```

### Provider Types

| Type | Purpose | Interface |
|------|---------|-----------|
| **FeatureProvider** | Adds API methods | `attach(kernel): API` |
| **UpgradeProvider** | Transforms kernel capabilities | `upgrade(kernel): NewKernel` |

### Upgrade Stack (Monad Evolution)

```
SealedKernel
    │ .use(MergeUpgrade)
    ▼
MergingKernel — Knows how to merge APIs
    │ .use(StrategyUpgrade)
    ▼
StrategicKernel — Conflict resolution strategies
    │ .use(GrantUpgrade)
    ▼
GrantKernel<G> — Phantom type grant tracking
    │ .use(ContextUpgrade)
    ▼
ContextKernel<G> — MSET domain begins here
```

### Namespace Providers (Conflict Resolution)

| Provider | Purpose |
|----------|---------|
| `AutoNamespaceProvider` | Automatic namespacing via `provider.name` |
| `StrategyNamespaceProvider` | Developer-controlled namespace keys |
| `FlatteningProvider` | Promotes unique methods to top-level |

---

## Layer 2: Phoenix Client — MSET Domain Providers

**Location**: `@mset/client-phoenix/src/providers/`

These providers are **MSET-specific** and depend on the Core layer.

### Feature Providers

| Provider | Methods | Delegates To |
|----------|---------|--------------|
| **ExecProvider** | `exec()`, `execScript()` | `@mset/executor` |
| **NavigationProvider** | `ssh()`, `pct()`, `docker()` | `createCoreNavigationAPI()` |
| **SecretProvider** | `resolveSecret()`, `requireSecret()`, `claimSecret()`, `hasSecretGrant()` | `createCoreClaimAPI()` |
| **ModeProvider** | `setMode()`, `promoteTo()`, `demoteTo()`, `getMode()` | `createCoreModeAPI()` |
| **GuardProvider** | `requireCapability()`, `requireSecret()`, `guardHasCapability()`, `guardHasSecret()`, `assertCapability()` | Type narrowing |
| **ClaimProvider** | `claim()`, `claimMany()`, `claimAndSpawn()` | `createCoreClaimAPI()` |
| **ExplainProvider** | `explainAccess()`, `listCapabilities()` | Context introspection |
| **ProfileProvider** | `useProfile()` | Batch provider attachment |

### API Registry Providers

| Provider | Purpose |
|----------|---------|
| `UnsafeProvider` | Adds `.unsafe` namespace for ungated methods |
| `SafeProvider` | Enables top-level exposure with conflict strategy |
| `FeatureAPIRegistryProvider` | Orchestrates method registration |

---

## Layer 3: Core — IContext and Extensions

**Location**: `@mset/context/`

This is the **frozen abstraction** that all client functionality delegates to.

### IContext Interface

```typescript
interface IContext<G extends Grant> {
    // State
    readonly id: string;
    readonly grants: readonly Grant[];
    readonly topology: readonly string[];
    
    // Grant Lifecycle
    claim<R extends Grant>(grant: R): Promise<ValidatedClaim<R>>;
    spawn<New extends Grant>(options: SpawnOptions<New>): IContext<G | New>;
    
    // Extension System
    extend(extension: IContextExtension): this;
    getExtension<T>(name: string): T | undefined;
    
    // Secret Resolution
    getSecret<K extends string>(key: K): Promise<string>;
    
    // Visitors (RBAC, Audit, Metrics)
    registerVisitor(visitor: Observer): this;
}
```

### Visitor Pattern (RBAC & Audit)

Visitors observe context events without coupling:

```typescript
interface Observer {
    onClaim(contextId: string, grant: Grant): void;
    onSpawn(parentId: string, childId: string): void;
    onUse(contextId: string, providerName: string): void;
    onClose(contextId: string): void;
    onSecretResolve(contextId: string, key: string): void;
}
```

**Use Cases**:
- Audit trail generation
- RBAC enforcement
- Metrics collection
- Call chain mapping

### Extension Pattern (Plugins)

Extensions intercept context operations:

```typescript
interface IContextExtension {
    readonly name: string;
    onSpawnRequest(nodeId: string, ctx: IContext<Grant>): Promise<SpawnOptions | null>;
    onSecretResolve(key: string, ctx: IContext<Grant>): Promise<string | null>;
    beforeUse(providerName: string, ctx: IContext<Grant>): void;
}
```

### Built-in Extensions

| Extension | Location | Purpose |
|-----------|----------|---------|
| **ExecutorExtension** | `@mset/context/ext/executor` | Executor selection based on grants |
| **SecretsExtension** | `@mset/context/ext/secrets` | Secret resolution via provider chain |
| **TopologyExtension** | `@mset/context/ext/topology` | Path resolution, network requirements |

### Visitor vs Extension: The Critical Distinction

> [!IMPORTANT]
> **Visitors** and **Extensions** serve different purposes. Understanding this distinction is essential.

```
                      ┌────────────────────────────────────────────────────┐
                      │                    IContext                         │
                      │  (The core abstraction for execution environments)  │
                      └──────┬────────────────────────────────────────┬─────┘
                             │                                        │
        ┌────────────────────┴────────────────────┐                   │
        ▼                                         ▼                   ▼
+------------------+                +-------------------------+
| Observer  |                |    IContextExtension    |
| (Observation)    |                |   (Behavior Injection)  |
+------------------+                +-------------------------+
| Hooks (void):    |                | Hooks (return value):   |
| - onAssertGrant  |                | - onSpawnRequest        |
| - onSpawn        |                | - onSecretResolve       |
| - onUse          |                | - beforeUse             |
| - onClose        |                |                         |
| - onSecretResolve|                |                         |
+------------------+                +-------------------------+
       │                                         │
       │ Fire and forget                         │ Chain of responsibility
       │ (audit, metrics)                        │ (first handler wins)
       ▼                                         ▼
+------------------+                +-------------------------+
| AuditVisitor     |                | TopologyExtension       |
| MetricsVisitor   |                | SecretsExtension        |
+------------------+                | ExecutorExtension       |
                                    +-------------------------+
```

| Aspect | `Observer` | `IContextExtension` |
|--------|-------------------|---------------------|
| **Purpose** | Passively **observe** events | Actively **intercept and modify** behavior |
| **Return Value** | `void` (fire and forget) | Returns value to handle request, or `null` to pass |
| **Use Case** | Audit trails, metrics, RBAC logging | Topology routing, secret resolution |
| **Example** | `AuditVisitor` records all events | `TopologyExtension` calculates paths for `spawn()` |

### The Secret Satchel Pattern

The secrets architecture follows four founding principles:

> "Secrets flow where needed, leave no trace, and the system always knows where they came from."
> — *Founding principle, commit 545564f*

| Principle | Description |
|-----------|-------------|
| **Declared Early, Resolved Late** | Secrets are specified via `SecGrant` at chain construction but fetched only when `ctx.getSecret()` is called |
| **Scoped Per-Command** | Secrets only exist in memory for the duration they're needed |
| **Leave No Trace** | No secrets in environment variables, no secrets in logs |
| **Provenance Tracking** | The system records which vault/source provided each secret (via audit visitors) |

```typescript
// Secret resolution flow:
// 1. Developer claims secret grant
const claim = await ctx.claim(secGrant('SSH_KEY'));
const childCtx = ctx.spawn({ add: [claim] });

// 2. Later, when actually needed:
const key = await childCtx.getSecret('SSH_KEY');  // Resolved just-in-time

// 3. Audit visitor records the resolution
// { action: 'secretResolve', key: 'SSH_KEY', source: 'vault', timestamp: ... }
```

---

## Layer 4: Core Packages

**Location**: `@mset/core/*`

| Package | Purpose | Key Exports |
|---------|---------|-------------|
| **@mset/executor** | Command execution | `IExecutor`, `registerExecutor()`, `traceExecutor`, `realExecutor` |
| **@mset/secrets** | Secret management | `ISecretProvider`, `SecretProviderChain`, `VaultProvider` |
| **@mset/topology** | Infrastructure graph | `TopologyGraph`, `reachability()`, `bfsPath()` |
| **@mset/grants** | Type-safe capabilities | `CapGrant`, `SecGrant`, `TopoGrant`, `Has<>` |
| **@mset/audit** | Audit collection | `AuditCollector`, `AuditVisitor` |
| **@mset/pipeline** | Audited pipelines | `AuditedPipeline`, `PipelineExtension` |
| **@mset/policy** | Policy evaluation | `PolicyEvaluator`, `PolicyGrant` |
| **@mset/telemetry** | Observability | `TelemetryCollector` |

---

## Mermaid: Provider Type Hierarchy

```mermaid
classDiagram
    class SealedKernel {
        +use(provider)
        +hasProvider(name)
    }
    
    class FeatureProvider {
        +name: string
        +attach(kernel): API
    }
    
    class UpgradeProvider {
        +name: string
        +upgrade(kernel): NewKernel
    }
    
    class ContextFeatureProvider {
        +name: string
        +attach(kernel): API
    }
    
    SealedKernel ..> FeatureProvider : accepts
    SealedKernel ..> UpgradeProvider : accepts
    FeatureProvider <|-- ContextFeatureProvider : extends for MSET domain
    
    class ExecProvider {
        +exec()
        +execScript()
    }
    
    class NavigationProvider {
        +ssh()
        +pct()
        +docker()
    }
    
    ContextFeatureProvider <|-- ExecProvider
    ContextFeatureProvider <|-- NavigationProvider
```

---

## The Firewall: Client ↔ Core

The Phoenix client **cannot accomplish anything** without the Core.

> [!IMPORTANT]
> **Encapsulation Rule**: Client providers should NOT access extensions directly.
> Extensions are firewalled inside core providers. Client providers attach core
> providers to the context via `ctx.use()`, never manipulate extensions.

### Import Boundary Rules

The client layer has strict import constraints:

| ✅ Client MAY Import From | ❌ Client MUST NOT Import |
|---------------------------|---------------------------|
| `@mset/grants` (grant types, factories) | Extension implementations |
| `@mset/context` (IContext, IProvider, Grant) | Factory functions (`create*API`) |
| `@mset/provider-core` (core providers) | Internal extension helpers |
| `@mset/audit` (AuditCollector, visitor types) | `ctx.getExtension()` calls |

```typescript
// ❌ WRONG: Client imports factory function
import { createCoreNavigationAPI } from '@mset/context';  // ❌ Breaches firewall
const api = createCoreNavigationAPI(ctx);  // ❌ Client knows internal factory

// ✅ CORRECT: Client uses ctx.use() with provider
import { CoreNavigationProvider } from '@mset/provider-core';  // ✅ Public interface
const navAPI = ctx.use(CoreNavigationProvider);  // ✅ Client only knows "attach"
```

| Client Responsibility | Core Responsibility |
|-----------------------|---------------------|
| API shape manipulation | Core Providers (encapsulate extensions) |
| Conflict resolution | Execution (via `ctx.use(CoreExecutorProvider)`) |
| Type accumulation | Secret resolution (via `ctx.use(CoreSecretsProvider)`) |
| Fluent chaining | Topology resolution (via `ctx.use(CoreNavigationProvider)`) |
| Orchestrate ctx.use() | Audit/RBAC (via Visitor pattern) |

```
┌──────────────────────┐         ┌───────────────────────────────────────────┐
│   Phoenix Client     │         │              Core Packages                │
│                      │         │                                           │
│  ┌────────────────┐  │         │  ┌─────────────────┐   ┌───────────────┐  │
│  │ ExecProvider   │──┼─────────┼──│CoreExecutorProv │──►│ ExecutorExt   │  │
│  │ (orchestrates) │  │         │  │ (encapsulates)  │   │ (internal)    │  │
│  └────────────────┘  │ ctx.use │  └─────────────────┘   └───────────────┘  │
│                      │ ────────│                                           │
│  ┌────────────────┐  │  ONLY   │  ┌─────────────────┐   ┌───────────────┐  │
│  │ SecretProvider │──┼─────────┼──│CoreSecretsProv  │──►│ SecretsExt    │  │
│  │ (orchestrates) │  │         │  │ (encapsulates)  │   │ (internal)    │  │
│  └────────────────┘  │         │  └─────────────────┘   └───────────────┘  │
│                      │         │                                           │
│  ❌ Client does NOT  │         │  Client sees:    │  Core internals:       │
│     import factory   │         │  - IContext      │  - Extensions          │
│     functions!       │         │  - IProvider     │  - Visitors            │
│                      │         │  - ctx.use()     │  - Implementation      │
└──────────────────────┘         └───────────────────────────────────────────┘
```

### Encapsulation Principle

```
Client Provider ──► ctx.use(CoreProvider) ──► Extension
      │                    │                     │
    Knows:               Knows:                Knows:
    - IContext           - Extension           - Implementation
    - Core Provider      - Grant types         - Runtime logic
    - Grant types        - Implementation      
                         
    Does NOT know:       Exposes:              Hidden from:
    - Extensions         - Domain API          - Client layer
    - Factory functions  - ctx.use() API
```

> [!NOTE]
> **IProvider Generic Variance Limitation**: The ideal pattern would be for core
> providers to implement `IProvider<API, Grant>` so clients use `ctx.use(CoreProvider)`.
> However, APIs like `CoreModeAPI<G>` are generic over the context's grants, causing
> a type variance conflict with `IProvider`'s conditional return type.
>
> **Current Workaround**: Core APIs are exported as factory functions from
> `@mset/provider-core`. Clients import `createCoreNavigationAPI` etc. from
> `@mset/provider-core` instead of `@mset/context`.
>
> **TODO**: Revisit this when TypeScript supports higher-kinded types or when
> we refactor the APIs to be non-generic (like `SecretsAPI`).

---

## Developer Audience Segmentation

| Role | Interaction Point | Typical Actions |
|------|-------------------|-----------------|
| **End Consumer** | `mset().use(...)` | Use existing providers, chain operations |
| **Feature Contributor** | `ContextFeatureProvider` | Build new infrastructure integrations |
| **Core Contributor** | `@mset/context`, `UpgradeProvider` | Extend context, build upgrades |
| **Kernel Contributor** | `SealedKernel`, `upgrade-providers.ts` | Extend the monad structure |

---

## Summary

The MSET 01 client architecture is cleanly segmented:

1. **Domain-Agnostic Kernel**: Pure monad structure (`SealedKernel` → upgrades). Could be used for any fluent API.

2. **MSET Domain Providers**: Infrastructure-specific (`ExecProvider`, `NavigationProvider`, etc.). Depend on Core.

3. **Core Layer**: Frozen abstractions (`IContext`, extensions, visitors). All real functionality lives here.

4. **Firewall**: Client manipulates API shape; Core provides implementation. No leakage.

---

# Part 2: Core Functionality Deep Dive

---

## Grant State Accumulation

Grants are **phantom types** that accumulate as you progress through operations. The grant union *grows* monotonically:

```
┌──────────────────────────────────────────────────────────────────┐
│  createContext()                                                 │
│  Grants: (none)                                                  │
│                                                                  │
│  │ claim(capGrant('execute'))                                    │
│  ▼                                                               │
│  Grants: CapGrant<'execute'>                                     │
│                                                                  │
│  │ claim(secGrant('SSH_KEY'))                                    │
│  ▼                                                               │
│  Grants: CapGrant<'execute'> | SecGrant<'SSH_KEY'>               │
│                                                                  │
│  │ spawn('prod-server')                                          │
│  ▼                                                               │
│  Grants: CapGrant<'execute'> | SecGrant<'SSH_KEY'> |             │
│          TopoGrant<'prod-server'>                                │
└──────────────────────────────────────────────────────────────────┘
```

### Grant Types

| Type | Factory | Purpose | Inheritance Strategy |
|------|---------|---------|---------------------|
| `CapGrant<C>` | `capGrant(c)` | Capabilities (execute, trace, mock) | `inherit` |
| `SecGrant<S>` | `secGrant(s)` | Secret authorization | `inherit` |
| `PlatGrant<P>` | `platGrant(p)` | Platform identity | `replace` |
| `TopoGrant<T>` | `topoGrant(t)` | Topology location | `accumulate` |
| `StateGrant<K>` | `stateGrant(k)` | Evidence/state captured | `drop` |
| `ResourceGrant<R>` | `resourceGrant(r)` | Resource handles | `drop` |
| `EnvGrant<E>` | `envGrant(e)` | Deployment environment (production, staging) | `replace` |
| `NetGrant<N>` | `netGrant(n)` | Network reachability requirements | `accumulate` |

### Type-Level Gating with `Has<>` and `Gated<>`

```typescript
// Has<G, R> checks if grant set G includes requirement R
type CanExecute = Has<MyGrants, CapGrant<'execute'>>;  // true | false

// Gated<G, R, Method> conditionally exposes methods
interface DatabaseAPI<G extends Grant> {
    status(): Promise<Status>;  // Always available
    insert: Gated<G, CapGrant<'write'>, (data: Row) => Promise<void>>;  // Only with 'write'
}
```

### How Providers Share Validated Information

One provider can accumulate grants, and another can consume them:

```mermaid
sequenceDiagram
    participant User
    participant GuardProvider
    participant Context
    participant ExecProvider
    
    User->>GuardProvider: requireSecret('SSH_KEY')
    GuardProvider->>Context: claim(secGrant('SSH_KEY'))
    Context-->>GuardProvider: ValidatedClaim<SecGrant<'SSH_KEY'>>
    GuardProvider->>Context: spawn({ add: [claim] })
    Context-->>GuardProvider: IContext<G | SecGrant<'SSH_KEY'>>
    GuardProvider-->>User: Chain with upgraded grants
    
    User->>ExecProvider: exec('ssh user@host')
    ExecProvider->>Context: getSecret('SSH_KEY')
    Note over ExecProvider,Context: Succeeds because SecGrant is present
    Context-->>ExecProvider: secret value
    ExecProvider-->>User: Execution result
```

---

## Audit, RBAC, and Trace via Visitors

### The Visitor Pattern

Visitors observe events **without coupling**. Register once, capture everything:

```typescript
const ctx = createContext()
    .registerVisitor(createAuditVisitor());

// All these are automatically recorded:
await ctx.claim(capGrant('execute'));        // → onAssertGrant
const child = await ctx.spawn('prod');       // → onSpawn
await ctx.getSecret('API_KEY');              // → onSecretResolve
```

### Audit Trail for Compliance

| Requirement | How @mset/audit Helps |
|-------------|----------------------|
| **SOC 2 Type II** | Complete operation trail with timestamps |
| **Change Management** | Track every command executed |
| **Incident Response** | Reconstruct what happened and when |
| **Access Control Proof** | Record grant assertions and secret access |

### Building an Operation Map

Use `AuditCollector` to reconstruct context lineage:

```typescript
function getContextLineage(contextId: string): AuditEntry[] {
    const lineage: AuditEntry[] = [];
    let currentId: string | undefined = contextId;
    
    while (currentId) {
        const entries = globalAudit.forContext(currentId);
        lineage.push(...entries);
        
        const spawnEntry = entries.find(e => e.action === 'spawn');
        currentId = spawnEntry?.parentContextId;
    }
    
    return lineage.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
}
```

### RBAC Integration

Visitors can enforce permissions at runtime:

```typescript
class RBACVisitor implements Observer {
    onAssertGrant(contextId: string, grant: Grant) {
        if (!this.userHasPermission(grant)) {
            throw new UnauthorizedError(`Cannot claim ${grant}`);
        }
    }
}
```

---

## Execution Modes

The executor provides multiple modes for different stages:

```
┌────────────┐  ┌────────────┐  ┌────────────┐  ┌──────────┐
│ realExec   │  │ mockExec   │  │ traceExec  │  │ dryRun   │
│ (execute)  │  │ (simulate) │  │ (log only) │  │ (verify) │
└─────┬──────┘  └────────────┘  └────────────┘  └──────────┘
      │
      ▼
┌──────────────────────────────────────────────────────────┐
│              Handler Registry                              │
│  ┌─────┐ ┌─────┐ ┌────────┐ ┌───────────┐ ┌───────┐      │
│  │ SSH │ │ LXC │ │ Docker │ │ Tailscale │ │ Local │      │
│  └─────┘ └─────┘ └────────┘ └───────────┘ └───────┘      │
└──────────────────────────────────────────────────────────┘
```

### Mode Selection by Grants

Executors self-register with their required grant:

```typescript
// mockExecutor requires capGrant('mock')
// realExecutor requires capGrant('execute')
// traceExecutor requires capGrant('trace')

const executor = selectExecutor(ctx.grants);
// Returns appropriate executor based on context's capabilities
```

### Trace Mode for Call Chain Mapping

Trace mode logs what *would* happen without executing:

```typescript
const result = await traceExecutor.execute('rm -rf /');
console.log(result.traced);  // true - nothing was deleted!
console.log(result.mode);    // 'trace'

// Trace output can be analyzed to build operation map
```

---

## Pipeline: Compile-Time State Tracking

The `AuditedPipeline<A>` tracks provider dependencies at compile time:

```typescript
const pipeline = createPipeline()
    .set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider');

// Type-safe get (compile error if key not set)
const ip = pipeline.get('tailscale:device-ip', 'SshProvider');

// Export dependency graph
const trace = pipeline.exportTrace();
// { dependencies: { SshProvider: ['TailscaleProvider'] } }
```

### Zero-Burden Auto-Capture via Extension

```typescript
const ctx = createContext()
    .extend(new PipelineExtension());

// All these are captured automatically:
const ssh = SshProvider.attach(ctx);      // Provider usage captured
await ctx.getSecret('SSH_KEY');           // Secret resolution captured
await ctx.claim(capGrant('execute'));     // Grant assertion captured
```

### Enterprise Value

| Feature | Benefit |
|---------|---------|
| **Compile-time safety** | Can't read unset values |
| **Dependency graphs** | Auto-generated from read/write |
| **Audit trails** | JSON export for compliance |
| **SOC2/HIPAA** | Evidence capture for regulated environments |

---

## Connecting Everything: Developer Flow

### 1. Setup with Audit + Pipeline

```typescript
const ctx = createContext()
    .registerVisitor(createAuditVisitor())
    .extend(new PipelineExtension())
    .extend(new ExecutorExtension())
    .extend(new SecretsExtension(secretProvider))
    .extend(new TopologyExtension(topologyGraph));
```

### 2. Client Provider Uses Core Provider (NOT Extensions)

```typescript
// ✅ CORRECT: Client provider uses core API
// NavigationProvider.ssh() internally:
const coreNav = createCoreNavigationAPI(ctx);  // Returns navigation API
const childCtx = await coreNav.navigateTo('prod-web-1');
// childCtx now has TopoGrant<'prod-web-1'> accumulated
```

> [!WARNING]
> **Encapsulation Reminder**: Client providers should NOT call `ctx.getExtension()`.
> Extensions are internal to core providers. See [Anti-Patterns](#anti-patterns--common-mistakes).

### 3. Another Client Provider Uses Core Provider Result

```typescript
// ✅ CORRECT: Client provider attaches core provider
// ExecProvider.exec() internally:
const execAPI = ctx.use(CoreExecutorProvider);
const result = await execAPI.run('uptime', {
    topologyPath: ctx.topology(),  // Uses accumulated topology
});
```

### 4. Full Audit Trail Available

```typescript
const trail = globalAudit.toJSON();
// {
//   entries: [
//     { action: 'spawn', contextId: 'ctx-123', ... },
//     { action: 'exec', command: 'uptime', mode: 'execute', ... },
//   ]
// }
```

---

# Part 3: Extensibility & Contributor Onboarding

---

## Design Ethos: Type-Safe Extensibility

The MSET architecture follows these principles to enable safe, predictable extension:

| Principle | Description |
|-----------|-------------|
| **Pit of Success** | Make the right way the easiest way |
| **Compile-Time Safety** | Catch errors before runtime via phantom types |
| **Loose Coupling** | Providers declare requirements, not implementations |
| **Monad-Like Composition** | Each layer transforms the previous without tight binding |
| **Core Does Work, Client Shapes API** | Clear responsibility separation |

### The `Has<>` Mechanism

Providers declare what they *need*, not what they *know about*:

```typescript
// Provider declares requirement
class SshProvider<G extends Grant> {
    readonly _requiresMarker = capGrant('execute');
    
    // Method only visible when requirement is met
    connect: Gated<G, CapGrant<'execute'>, (host: string) => Connection>;
}

// Consumer doesn't need to know provider internals
type CanConnect = Has<MyGrants, CapGrant<'execute'>>;  // true or false at compile time
```

---

## Example 1: Building an AuditProvider (Client → Core Bridge)

This example shows how a **client provider** exposes core functionality through an ergonomic fluent API.

### The Goal

Developer writes: `mset().use(AuditProvider).audit.viewTrail()`

Instead of: `globalAudit.forContext(ctx.id).map(...)`

### Implementation

```typescript
// File: src/providers/audit/audit-provider.ts

import type { ContextFeatureProvider } from '../../core/upgrade-providers.js';
import { CoreAuditProvider, type AuditAPI } from '@mset/audit';

/**
 * AuditProvider - Fluent bridge to @mset/audit
 * 
 * This provider demonstrates the correct pattern:
 * 1. Client orchestrates core provider attachment
 * 2. Core provider handles all implementation
 * 3. Client just shapes the API
 */

export const AuditProvider: ContextFeatureProvider<AuditAPI> = {
    name: 'Audit',
    
    attach(kernel): AuditAPI {
        const ctx = kernel.context;
        
        // ✅ CORRECT: Attach core provider (extension is internal)
        const auditAPI = ctx.use(CoreAuditProvider);
        
        // Core provider returns the API directly
        return auditAPI;
    },
};
```

### Key Pattern

```
┌─────────────────────────────────┐
│  Client Layer (AuditProvider)   │
│  - Orchestrates ctx.use()       │
│  - Returns core API             │──────┐
│  - No implementation logic      │      │
└─────────────────────────────────┘      │
                                         │ ctx.use(CoreAuditProvider)
                                         ▼
┌─────────────────────────────────┐
│  Core Provider (CoreAuditProv)  │
│  - Owns AuditExtension          │
│  - Encapsulates complexity      │
│  - Returns typed API            │
└─────────────────────────────────┘
                │
                ▼ (internal only)
┌─────────────────────────────────┐
│  Core Extension (AuditExt)      │
│  - AuditCollector (storage)     │
│  - AuditVisitor (event capture) │
│  - All implementation details   │
└─────────────────────────────────┘
```

---

## Example 2: TraceProvider (Execution Mode Switching)

```typescript
// File: src/providers/trace/trace-provider.ts

import type { ContextFeatureProvider } from '../../core/upgrade-providers.js';
import { CoreExecutorProvider, type ExecutorResult } from '@mset/executor';

interface TraceAPI {
    /** Log what command would do without executing */
    trace(command: string): Promise<ExecutorResult>;
    
    /** Check if currently in trace mode */
    isTracing(): boolean;
}

export const TraceProvider: ContextFeatureProvider<TraceAPI> = {
    name: 'Trace',
    
    attach(kernel): TraceAPI {
        const ctx = kernel.context;
        
        // ✅ CORRECT: Attach core executor provider
        const execAPI = ctx.use(CoreExecutorProvider);
        
        return {
            trace: async (command) => {
                // Core provider handles mode selection internally
                return execAPI.trace(command);
            },
            
            isTracing: () => {
                // Check capabilities via context (not extension)
                return ctx.capabilities.includes('trace');
            },
        };
    },
};
```

---

## Interchangeable Implementations: Namespace Providers

The `AutoNamespaceProvider` and `StrategyNamespaceProvider` demonstrate **interchangeable implementations** of the same concept.

### Pattern: Same Interface, Different Strategies

```typescript
// Both transform ContextKernel<G> → NamespacedKernel<G, Namespaces>
// Developer chooses based on preference:

// Option A: Automatic (use provider.name as namespace key)
const kernel = mset()
    .use(AutoNamespaceProvider)
    .use(SshProvider)      // Available as: kernel.ssh.connect()
    .use(DockerProvider);  // Available as: kernel.docker.run()

// Option B: Strategic (developer controls namespace keys)
const kernel = mset()
    .use(StrategyNamespaceProvider)
    .use(SshProvider, { namespace: 'remote' })      // kernel.remote.connect()
    .use(DockerProvider, { namespace: 'container' }); // kernel.container.run()
```

### Why This Matters

| Aspect | AutoNamespaceProvider | StrategyNamespaceProvider |
|--------|----------------------|---------------------------|
| **Control** | Convention-based | Developer-controlled |
| **Migration** | Easy to start | Easy to customize |
| **Collisions** | Uses provider.name | Custom keys avoid any conflict |

### FlatteningProvider: Works With Both

```typescript
// FlatteningProvider is designed to work with ANY namespace provider
.use(FlatteningProvider)
// Promotes unique methods to top-level, keeps collisions namespaced

// From AutoNamespaceProvider or StrategyNamespaceProvider:
// If only one provider has 'connect': kernel.connect()
// If multiple have 'connect': kernel.ssh.connect(), kernel.docker.connect()
```

---

## Extensibility Mechanisms

### 1. Adding a New Feature Provider

> [!WARNING]
> Client providers must **NOT** access extensions directly. Use core providers instead.

```typescript
// 1. Define the API
interface MyAPI {
    doSomething(): Promise<void>;
}

// 2. Create the provider (uses core provider, NOT extension)
export const MyProvider: ContextFeatureProvider<MyAPI> = {
    name: 'My',
    
    attach(kernel): MyAPI {
        const ctx = kernel.context;
        
        // ✅ CORRECT: Attach core provider (extension is encapsulated)
        const coreAPI = ctx.use(createCoreMyProvider({
            // configuration options
        }));
        
        return {
            doSomething: async () => {
                // Delegate to core provider (not extension!)
                await coreAPI.performAction();
            },
        };
    },
};

// 3. Use it
mset().use(MyProvider).my.doSomething();
```

**Key Pattern**: Client provider → Core provider → Extension (never skip the core provider).

### 2. Adding a New Upgrade Provider

```typescript
// Upgrade providers transform the kernel's type
export const MyUpgrade: UpgradeProvider<GrantKernel<G>, EnhancedKernel<G>> = {
    name: 'MyUpgrade',
    
    upgrade(kernel): EnhancedKernel<G> {
        // Return new kernel with enhanced capabilities
        return {
            ...kernel,
            newMethod: () => { /* ... */ },
        } as EnhancedKernel<G>;
    },
};
```

### 3. Adding a New Context Extension

```typescript
// Extensions plug into the core context
export class MyExtension implements IContextExtension {
    readonly name = 'my';
    
    async onSpawnRequest(nodeId: string, ctx: IContext<Grant>) {
        // Intercept spawn requests
        return null;  // Or return SpawnOptions
    }
    
    async onSecretResolve(key: string, ctx: IContext<Grant>) {
        // Intercept secret resolution
        return null;  // Or return the secret value
    }
}

// Register with context
ctx.extend(new MyExtension());
```

### 4. Adding a New Visitor

```typescript
// Visitors observe without coupling
export class MetricsVisitor implements Observer {
    onAssertGrant(contextId: string, grant: Grant) {
        metrics.increment('grants.asserted');
    }
    
    onSpawn(parentId: string, childId: string) {
        metrics.increment('contexts.spawned');
    }
}

// Register
ctx.registerVisitor(new MetricsVisitor());
```

---

## Contributor Onboarding Guide

### Where to Contribute

| Your Goal | Where to Work |
|-----------|---------------|
| Add infrastructure integration | `src/providers/` — Create a `ContextFeatureProvider` |
| Add core capability | `@mset/context` — Create an extension |
| Modify API shape/composition | `src/core/` — Upgrade providers |
| Add observability | `@mset/audit` or create a visitor |
| Add execution handler | `@mset/executor` — Handler registry |

### Quick Start Templates

#### Feature Provider Template

```typescript
import type { ContextFeatureProvider } from '../core/upgrade-providers.js';

interface MyAPI {
    // Define your methods
}

export const MyProvider: ContextFeatureProvider<MyAPI> = {
    name: 'My',
    attach(kernel): MyAPI {
        return {
            // Implement methods, delegate to core
        };
    },
};
```

#### Extension Template

```typescript
import type { IContextExtension, IContext } from '@mset/context';
import type { Grant, SpawnOptions } from '@mset/grants';

export class MyExtension implements IContextExtension {
    readonly name = 'my';
    
    async onSpawnRequest(nodeId: string, ctx: IContext<Grant>): Promise<SpawnOptions | null> {
        return null;  // Let other extensions handle
    }
    
    async onSecretResolve(key: string, ctx: IContext<Grant>): Promise<string | null> {
        return null;  // Let other extensions handle
    }
    
    beforeUse(providerName: string, ctx: IContext<Grant>): void {
        // Optional: intercept provider attachment
    }
}
```

### Mental Model Checklist

Before contributing, ensure you understand:

- [ ] **SealedKernel** is the pure mechanism (domain-agnostic)
- [ ] **UpgradeProviders** transform kernel capabilities
- [ ] **FeatureProviders** add API methods
- [ ] **Core implements**, Client shapes API
- [ ] **Core Providers encapsulate Extensions** (client never touches extensions)
- [ ] **Grants are phantom types** for compile-time safety
- [ ] **Visitors observe** without coupling
- [ ] **Extensions are internal** to core (accessed only by core providers)

---

## Anti-Patterns & Common Mistakes

> [!CAUTION]
> **These mistakes will break type safety or violate encapsulation.** Read carefully.

### ❌ Accessing Extensions from Client (Layer Violation)

**Wrong**: Client provider accesses extensions directly.

```typescript
// ❌ WRONG - Client bypasses core provider firewall
export const BadNavProvider: ContextFeatureProvider<NavAPI> = {
    name: 'Navigation',
    attach(kernel): NavAPI {
        const ctx = kernel.context;
        // ❌ VIOLATION: Accessing extension directly!
        const topoExt = ctx.getExtension<TopologyExtension>('topology');
        return {
            ssh: async (host) => {
                const options = await topoExt.onSpawnRequest(host, ctx);  // ❌
                return ctx.spawn(options);
            },
        };
    },
};
```

**Right**: Use core provider via `ctx.use()`.

```typescript
// ✅ RIGHT - Use core provider, not extension
export const NavProvider: ContextFeatureProvider<NavAPI> = {
    name: 'Navigation',
    attach(kernel): NavAPI {
        const ctx = kernel.context;
        // ✅ CORRECT: Use core API
        const coreNav = createCoreNavigationAPI(ctx);
        return {
            ssh: async (host) => {
                return coreNav.navigateTo(host);  // ✅ Core handles extension
            },
        };
    },
};
```

---

### ❌ Bypassing the Firewall

**Wrong**: Implementing execution logic in a client provider.

```typescript
// ❌ WRONG - Client provider doing Core's job
export const BadExecProvider: ContextFeatureProvider<ExecAPI> = {
    name: 'Exec',
    attach(kernel): ExecAPI {
        return {
            exec: async (cmd) => {
                // ❌ Implementing execution in client!
                const { execSync } = require('child_process');
                return execSync(cmd).toString();
            },
        };
    },
};
```

**Right**: Delegate to Core.

```typescript
// ✅ RIGHT - Delegate to Core extension
export const ExecProvider: ContextFeatureProvider<ExecAPI> = {
    name: 'Exec',
    attach(kernel): ExecAPI {
        const ctx = kernel.context;
        return {
            exec: async (cmd) => {
                // ✅ Core handles implementation
                const executor = getExecutor(ctx);
                return executor.execute(cmd);
            },
        };
    },
};
```

---

### ❌ Using `as any` to Bypass Type Errors

**Wrong**: Forcing types to work.

```typescript
// ❌ WRONG - Hiding a type error
const ctx = kernel.context as any;
ctx.doSomethingThatDoesntExist();  // Runtime error!
```

**Right**: Fix the type chain.

```typescript
// ✅ RIGHT - Proper grant checking
type CanExec = Has<G, CapGrant<'execute'>>;
if (canExecute) {
    // TypeScript now knows the method exists
    ctx.exec('uptime');
}
```

---

### ❌ Mutating Context State

**Wrong**: Modifying the context directly.

```typescript
// ❌ WRONG - Mutating grants array
(ctx as any)._grants.push(capGrant('admin'));  // Breaks immutability!
```

**Right**: Use spawn with validated claims.

```typescript
// ✅ RIGHT - Immutable state via spawn
const claim = await ctx.claim(capGrant('admin'));
const adminCtx = ctx.spawn({ add: [claim] });
// New context with new grants, original unchanged
```

---

### ❌ Accessing `kernel.context` Without Context Layer

**Wrong**: Assuming context is always available.

```typescript
// ❌ WRONG - Context doesn't exist at SealedKernel level
const BadProvider: FeatureProvider<SealedKernel, API> = {
    name: 'Bad',
    attach(kernel): API {
        const ctx = kernel.context;  // ❌ Does not exist!
        return { ... };
    },
};
```

**Right**: Use `ContextFeatureProvider` which guarantees context exists.

```typescript
// ✅ RIGHT - Use ContextFeatureProvider
const GoodProvider: ContextFeatureProvider<API> = {
    name: 'Good',
    attach(kernel): API {
        const ctx = kernel.context;  // ✅ Guaranteed to exist
        return { ... };
    },
};
```

---

### ❌ Creating Providers That Know About Other Providers

**Wrong**: Tight coupling between providers.

```typescript
// ❌ WRONG - Provider knows about another provider
export const CoupledProvider: ContextFeatureProvider<API> = {
    attach(kernel): API {
        // ❌ Direct dependency on SshProvider internals
        const sshApi = kernel.ssh;  // Assumes SshProvider was already attached!
        return { ... };
    },
};
```

**Right**: Declare requirements via grants, let the **type system** enforce dependencies.

> [!IMPORTANT]
> **Type-Level First, Runtime Second**
> 
> The `Has<G, R>` and `Gated<G, R, M>` type helpers enforce grant requirements at **compile time**.
> Runtime checks are only needed as **defense-in-depth** when developers use the `.unsafe` namespace
> to bypass type checking.

#### Primary Pattern: Type-Level Enforcement

```typescript
// ✅ BEST - Grant requirement enforced at compile time via IProvider
import { IProvider, Has, CapGrant, Grant } from '@mset/grants';

export interface SshRequiredAPI {
    connectViaSSH(): Promise<Connection>;
}

// This provider declares its requirement via _requiresMarker
export const SshRequiredProvider: IProvider<SshRequiredAPI, CapGrant<'ssh'>> = {
    _requiresMarker: capGrant('ssh'),
    
    attach<G extends Grant>(ctx: IContext<G>): Has<G, CapGrant<'ssh'>> extends true ? SshRequiredAPI : never {
        // If this attaches at all, SSH capability is GUARANTEED by the type system.
        // No runtime check needed.
        return {
            connectViaSSH: async () => { /* ... */ },
        };
    },
};

// Usage - compile error if SSH capability not present:
const api = ctx.use(SshRequiredProvider);  // ❌ Error if CapGrant<'ssh'> not in G
```

#### Secondary Pattern: Runtime Defense-in-Depth

```typescript
// ✅ ALSO GOOD - Runtime check as defense-in-depth for .unsafe usage
export const DefensiveProvider: ContextFeatureProvider<API> = {
    attach(kernel): API {
        const ctx = kernel.context;
        
        // This runtime check protects against developers who bypass
        // the type system using .unsafe or incorrect type assertions
        if (!ctx.hasCapability('ssh')) {
            throw new AgentDiagnosticError(
                'SSH capability required. Did you forget to call .claim(capGrant("ssh"))?'
            );
        }
        
        return { ... };
    },
};
```

#### The Complete Picture: Defense-in-Depth Strategy

| Layer | Mechanism | When It Triggers |
|-------|-----------|------------------|
| **Compile-Time** | `Has<G, R>`, `Gated<>` | Always (preferred) |
| **Runtime (Defense)** | `ctx.hasCapability()` check | When `.unsafe` bypasses types |
| **Audit** | `Observer.onAssertGrant()` | Post-fact compliance review |

The type system is the **primary** enforcement mechanism. Runtime checks are **guards** for when developers use escape hatches like `.unsafe`.

---

### ❌ Ignoring Grant Requirements

**Wrong**: Assuming grants are always present.

```typescript
// ❌ WRONG - No grant check
async function dangerousExec(ctx: IContext<Grant>, cmd: string) {
    await getExecutor(ctx).execute(cmd);  // May fail at runtime!
}
```

**Right**: Use `Gated<>` or explicit checks.

```typescript
// ✅ RIGHT - Type-gated method
interface SafeAPI<G extends Grant> {
    exec: Gated<G, CapGrant<'execute'>, (cmd: string) => Promise<Result>>;
}

// ✅ Or explicit runtime check
async function safeExec(ctx: IContext<G>) {
    if (!Has<G, CapGrant<'execute'>>) {
        throw new Error('execute capability required');
    }
    // Now safe to call
}
```

---

### ❌ Forgetting to Register Extensions

**Wrong**: Using extension methods without registering.

```typescript
// ❌ WRONG - Extension not registered
const ctx = createContext();
const secret = await ctx.getSecret('API_KEY');  // Returns undefined or throws!
```

**Right**: Always register extensions.

```typescript
// ✅ RIGHT - Extension registered
const ctx = createContext()
    .extend(new SecretsExtension(secretProvider));
const secret = await ctx.getSecret('API_KEY');  // Works!
```

---

### Summary of Rules

| Rule | Why |
|------|-----|
| **Never implement execution in Client** | Core handles all side effects |
| **Never use `as any`** | Phantom types are your safety net |
| **Never mutate state** | spawn() creates new contexts |
| **Use ContextFeatureProvider for MSET providers** | Guarantees context exists |
| **Declare requirements, not dependencies** | Loose coupling via grants |
| **Check grants before using capabilities** | Compile-time safety |
| **Always register extensions** | Plugins must be activated |

---


## Summary

The MSET architecture enables type-safe extensibility through:

1. **Clear layer separation** — Client shapes API, Core implements
2. **Monad-like composition** — Each upgrade transforms the previous
3. **Interchangeable patterns** — Namespace providers, execution modes
4. **Hook points everywhere** — Extensions, visitors, handler registry
5. **Compile-time safety** — `Has<>`, `Gated<>`, phantom types

New contributors can:
- **Use existing providers** — Just chain `.use(Provider)`
- **Build feature providers** — Bridge client to core
- **Extend the core** — Extensions and visitors
- **Transform the kernel** — Upgrade providers

---

## Provider Implementation Patterns

> [!IMPORTANT]
> These patterns ensure providers work correctly after `claim()` or `ssh()` returns a new kernel via prototype inheritance.

### Pattern: Dynamic Context Access via `this.getContext()`

**Problem**: After `claim()` or `ssh()`, the kernel is inherited via `Object.create(this)`. Provider methods inherited via prototype need to read the *current* context, not a stale context from attachment time.

**Solution**: Provider methods declare `this: ContextKernel<G>` and read context at call time:

```typescript
function createSecretAPI<G extends Grant>(_kernel: ContextKernel<G>): SecretAPI<G> {
    return {
        // ✅ Good: Read context dynamically via 'this'
        hasSecretGrant(this: ContextKernel<G>, key: string): boolean {
            const ctx = this.getContext();  // Current context at call time
            return ctx.secrets.includes(key);
        },
        
        // ✅ Good: claimSecret uses prototype inheritance
        async claimSecret<S extends string>(
            this: ContextKernel<G>, 
            secret: S
        ): Promise<ContextKernel<G | SecGrant<S>>> {
            const ctx = this.getContext();
            const coreCtx = getCoreContext(ctx);
            
            // Use prototype inheritance to preserve providers
            const newKernel = Object.create(this) as ContextKernel<G | SecGrant<S>>;
            (newKernel as any).getContext = () => newChainCtx;
            return newKernel;
        },
    };
}
```

---

### Anti-Pattern: Closure-Captured Context

> [!CAUTION]
> This anti-pattern breaks multi-hop navigation with grant accumulation.

**Problem**: Capturing `ctx = kernel.getContext()` at attachment time means methods always read the original context, even after `claim()` or `ssh()` returns a new kernel.

```typescript
// ❌ WRONG: Closure captures context at attachment time
function createSecretAPI<G extends Grant>(kernel: ContextKernel<G>): SecretAPI<G> {
    const ctx = kernel.getContext();  // Captured once at attach time
    
    return {
        hasSecretGrant(key: string): boolean {
            // This reads stale context after claim() or ssh()!
            return ctx.secrets.includes(key);
        },
    };
}
```

**Symptom**: After chained operations like:
```typescript
const withSecrets = await chain.claimSecret('SSH_KEY');
const hop1 = await withSecrets.ssh('host');  // ← Fails: "missing SecGrant"
```

The `ssh()` method checks `hasSecretGrant()` which reads from the closure-captured original context, not the context with the claimed secret.

---

### Pattern: Prototype Inheritance for Kernel Methods

Methods that return a new kernel (like `claim()`, `claimSecret()`, `ssh()`, `setMode()`) should use `Object.create(this)` to preserve all attached providers:

```typescript
async claim<R extends Grant>(this: ContextKernel<G>, grants: R[]): Promise<ContextKernel<G | R>> {
    const ctx = this.getContext();
    const coreCtx = getCoreContext(ctx);
    const newCoreCtx = await claimAPI.claim(grants);
    const newChainCtx = wrapContext(newCoreCtx);
    
    // ✅ Prototype inheritance preserves all attached providers
    const newKernel = Object.create(this) as ContextKernel<G | R>;
    
    // Override only context-dependent methods
    (newKernel as any).getContext = () => newChainCtx;
    (newKernel as any).hasCapability = (name: string) => newChainCtx.hasCapability(name);
    
    return newKernel;
}
```

**Benefits**:
- All provider methods are inherited automatically
- Provider methods access current context via `this.getContext()`
- No need to re-attach providers manually

---


# Part 4: Design Enhancement Proposals

> [!NOTE]
> This section captures identified design improvements for future implementation.
> Items are prioritized by impact on developer experience and system clarity.

---

## DEP-001: Unify Provider Abstractions

**Status**: ✅ Implemented  
**Priority**: High  
**Origin**: Agentic developer experience analysis

### Problem

The system has multiple provider abstractions:
- `IProvider<API, Req>` in core — with conditional types and grant requirements
- `ContextFeatureProvider<G, API>` in client — simpler, no grant gating
- Factory functions (`create*API`) — the actual pattern in use

This creates confusion about which abstraction to use where.

### Proposal

1. **Deprecate `IProvider` for core providers** — Keep only for backward compatibility
2. **Standardize on factory functions** for all core APIs
3. **Export a unified namespace**:
   ```typescript
   // @mset/provider-core
   export const Core = {
       navigation: createCoreNavigationAPI,
       mode: createCoreModeAPI,
       claim: createCoreClaimAPI,
       secrets: createCoreSecretsProvider,
   } as const;
   ```

### Rationale

- Factory functions have explicit signatures that are easy to read and debug
- No conditional type evaluation at call sites
- Errors point to actual call sites, not deep in type system
- Compatible with the evolution toward method-level `Gated<>` patterns

---

## DEP-002: Simplify Client Provider Types

**Status**: ✅ Implemented  
**Priority**: Medium  
**Origin**: Generic type complexity analysis

### Problem

Client provider definitions are verbose:
```typescript
ContextFeatureProvider<CapGrant<`mode:${M}`>, ModeProviderAPI<Grant>>
```

This is hard to read and increases cognitive load.

### Proposal

Introduce type aliases that hide complexity:
```typescript
// @mset/client-phoenix
type ClientProvider<API> = ContextFeatureProvider<Grant, API>;

// Usage becomes:
export const NavigationProvider: ClientProvider<NavigationAPI<Grant>> = { ... };
```

---

## DEP-003: Create QUICKREF.md for Agentic Developers

**Status**: ✅ Implemented  
**Priority**: High  
**Origin**: Discoverability analysis

### Problem

When implementing features, it's unclear where to find things:
- Core factories are in `@mset/context/ext/*/provider.ts`
- Client providers are in `packages/client/client-phoenix/src/providers/`
- Grant types are in `@mset/grants`

### Proposal

Create `/docs/agent/QUICKREF.md` with:
1. **Import map** — Where to find every major API
2. **Decision trees** — "If you need X, use Y"
3. **Copy-paste templates** — Common patterns ready to use
4. **Lint rule quick fixes** — What to do when each lint rule fires

---

## DEP-004: Enhance Lint Rule Messages

**Status**: ✅ Implemented  
**Priority**: Medium  
**Origin**: Error message analysis

### Problem

Lint messages say what's wrong but not how to fix it:
```
Importing "createCoreModeAPI" from @mset/context is discouraged
```

### Proposal

Add fix suggestions to lint messages:
```
❌ Importing "createCoreModeAPI" from @mset/context
✅ Import from @mset/provider-core instead:
   import { createCoreModeAPI } from '@mset/provider-core';
```

---

## DEP-005: Document Phantom Type Conventions

**Status**: ✅ Implemented  
**Priority**: Low  
**Origin**: Implicit convention analysis

### Problem

Patterns like `_requiresMarker` phantom types and `Has<G, Req>` conditionals are conventions that aren't obvious without reading implementations.

### Proposal

Create `/docs/architecture/PATTERNS.md` explaining:
- Why phantom types are used
- How conditional types work in this codebase
- The `Has<>` and `Gated<>` patterns
- When to use each pattern

---

## DEP-006: IProvider Generic Variance Resolution

**Status**: ✅ Resolved (via DEP-001)  
**Priority**: Low  
**Origin**: Type system analysis

### Problem

`IProvider<API, Req>` could not work with generic APIs like `CoreNavigationAPI<G>` because:
1. `IProvider` expected a non-generic `API` type
2. Core APIs are generic over the context's grants `G`
3. TypeScript lacks higher-kinded types to express `forall G. API<G>`

### Resolution

DEP-001 replaced `IProvider` with `Provider<API, G>` function type:
- Factory functions naturally preserve generics
- No conditional types or phantom markers needed
- The `Provider` type is just: `(ctx: IContext<G>) => API`

---

## DEP-007: Canonical Export Barrels

**Status**: ✅ Implemented  
**Priority**: Medium  
**Origin**: Import organization analysis

### Problem

Multiple packages export overlapping types, making it unclear which import to use:
- `Grant` from `@mset/grants` or `@mset/context`?
- `IContext` from `@mset/context` or re-exported?

### Solution

Established canonical ownership in QUICKREF.md:

| Type | Canonical Package | Re-exports Allowed |
|------|-------------------|-------------------|
| `Grant`, `CapGrant`, etc. | `@mset/grants` | Yes |
| `IContext`, `Provider` | `@mset/context` | No |
| Core factories | `@mset/provider-core` | **No** |
| `ContextKernel`, `ClientProvider` | `@mset/client-phoenix/core` | No |

> **Note**: `IProvider` has been removed and replaced with `Provider` (DEP-001).

Document this in the architecture and enforce via lint rules.

---

## DEP-008: Trace Diagnostics Provider

**Status**: ✅ Implemented  
**Priority**: High  
**Origin**: Agent developer experience requirements

### Problem

Agentic developers need rich diagnostic output to validate expectations during trace-only execution. The core has all the pieces (TraceExecutor, AuditCollector, PipelineExtension) but there's no unified way to aggregate and present this data for validation.

### Solution

Create a two-layer provider architecture that respects the **firewall principle**:

**Core Layer: `CoreDiagnosticAPI`** (in `@mset/provider-core`)
- Factory: `createCoreDiagnosticAPI(ctx: IContext)`
- Encapsulates access to: AuditVisitor, PipelineExtension, context introspection
- Exposes: `getAuditEntries()`, `getPipelineState()`, `getGrantHistory()`, `getTopologyPath()`, `getMode()`, `exportDiagnostics()`

**Client Layer: `DiagnosticProvider`** (in `@mset/client-phoenix`)
- FeatureProvider that facades `CoreDiagnosticAPI`
- Uses `getCoreContext()` to obtain core context, passes to factory
- Exposes: `getSnapshot()`, `exportTrace()`, `describeExecution()`, `getTracedCommands()`, `wasGrantClaimed()`

### Firewall Principle ⚠️

> [!IMPORTANT]
> **wrapContext() is the firewall**. It intentionally does NOT expose:
> - `visitors` (Observer[])
> - `extensions` (IContextExtension[])
> - Direct `spawn()` access
>
> If the client needs data from these internals, the **CORE must expose it via its API**.
> The client NEVER accesses core internals directly.

**Correct Pattern:**
```typescript
// ✅ CORRECT: Client uses core factory, which encapsulates visitor access
const coreCtx = getCoreContext(chainCtx);
const coreAPI = createCoreDiagnosticAPI(coreCtx);  // Core encapsulates visitors
const entries = coreAPI.getAuditEntries();          // Clean API
```

**Anti-Pattern:**
```typescript
// ❌ WRONG: Client trying to access visitors directly
const visitors = ctx.visitors;  // wrapContext doesn't expose this
const auditVisitor = visitors.find(...);  // Firewall violation!
```

### Architecture

```
CLIENT LAYER                                 CORE LAYER
─────────────                                ──────────
DiagnosticProvider                           CoreDiagnosticAPI
  │                                             │
  └─ getCoreContext(chainCtx) ────────────────► IContext
  └─ createCoreDiagnosticAPI(ctx) ────────────► │
  └─ coreAPI.getAuditEntries() ◄────────────────┘ (encapsulates visitors)
  └─ coreAPI.getTopologyPath() ◄────────────────┘ (uses ctx introspection)
```

### Implementation Files

| Layer | File | Purpose |
|-------|------|---------|
| Core | `@mset/provider-core/src/core-diagnostic-api.ts` | Factory + API |
| Client | `@mset/client-phoenix/src/providers/diagnostic/index.ts` | FeatureProvider |

---

## DEP-009: Ops Diagnostics Provider

**Status**: 🔵 Proposed  
**Priority**: Medium  
**Origin**: Legacy client-fluent feature migration

### Problem

Operational diagnostics (system state inspection) are needed for debugging failed deployments. The legacy client had `diagnosticSnapshot()` and `logs()` which execute commands like `df`, `free`, `journalctl` on remote hosts.

### Solution

Create a separate provider for operational diagnostics (distinct from trace diagnostics):

**Client Layer: `OpsProvider`** (in `@mset/client-phoenix`)
- FeatureProvider that orchestrates ExecProvider for specific diagnostic commands
- Provides:
  - `diagnosticSnapshot({ include: ['df', 'free', 'ps', 'network'] })`
  - `logs({ services, since, lines, source })`
  - `hasCommands(['curl', 'jq', 'wget'])`
  - `service(name).status()` / `.restart()` / `.logs()`

### Dependency

- Requires `ExecProvider` to be attached
- Works in any execution mode (trace returns mock data, real executes)

### Note

This is a **later phase** enhancement. Trace Diagnostics (DEP-008) should be implemented first to establish the pattern.

---

## DEP-010: Agent Profile

**Status**: 🔵 Proposed  
**Priority**: Medium  
**Origin**: Agent developer experience requirements

### Problem

Agentic developers need a profile that pre-wires audit, diagnostics, and trace mode for immediate productivity. Currently, users must manually attach providers:

```typescript
// Current: Manual, error-prone
const kernel = createKernel()
    .use(AuditProvider)
    .use(DiagnosticProvider)
    .use(ModeProvider).setMode('trace');
```

### Solution

Create an `agent` profile that bundles the recommended providers:

**Agent Profile Definition**:
```typescript
export const agentProfile = createProfile({
    name: 'agent',
    description: 'Batteries-included for agentic developers',
    mode: 'trace',            // Safe by default
    providers: [
        AuditProvider,        // Automatic audit capture
        DiagnosticProvider,   // Rich diagnostic output
        ExplainProvider,      // Context introspection
        ModeProvider,         // Mode management
    ],
    telemetry: { enabled: true, level: 'full' },
});
```

**Usage**:
```typescript
// Simple: Profile handles wiring
await mset(profile.agent)
    .ssh('host')
    .exec('uptime')
    .getSnapshot();  // Available because DiagnosticProvider in profile
```

### Prerequisites

- DEP-008 (Trace Diagnostics Provider) must be implemented first
- Profile system already exists, just needs new profile definition

---

## Implementation Prioritization

| DEP | Impact | Effort | Status |
|-----|--------|--------|--------|
| DEP-001 | High | Low | ✅ Done |
| DEP-002 | Medium | Low | ✅ Done |
| DEP-003 | High | Low | ✅ Done |
| DEP-004 | Medium | Medium | ✅ Done |
| DEP-005 | Low | Low | ✅ Done |
| DEP-006 | Low | Blocked | ✅ Resolved |
| DEP-007 | Medium | Medium | ✅ Done |
| DEP-008 | High | Medium | ✅ Done |
| DEP-009 | Medium | Medium | 🔵 Proposed |
| DEP-010 | Medium | Low | 🔵 Proposed |
