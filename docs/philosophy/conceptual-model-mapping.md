# MSET Conceptual Model: Mapping Primitives to the Mental Model

> **Purpose**: Map all MSET primitives into the "amorphous blob → exoskeleton → control panel" mental model from [philosophy-mset-origins.md](../transcripts/philosophy-mset-origins.md). Classifies each term as **domain-agnostic** (could apply to any domain) or **MSET-specific** (tailored to infrastructure management).

---

## The Mental Model at a Glance

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  BOUNDED VOID (Terminal / Isolated Environment)                             │
│                                                                             │
│   ┌─────────────────────────────────────────────────────────────────────┐   │
│   │  EXOSKELETON (The evolved harness — built from MSET Domain)         │   │
│   │                                                                     │   │
│   │   ┌─────────────────────────────────────────────────────────────┐   │   │
│   │   │  CONTROL PANEL (Phoenix Client / mset())                    │   │   │
│   │   │                                                             │   │   │
│   │   │   ┌─────────┐ ┌─────────┐ ┌─────────┐                       │   │   │
│   │   │   │ Button  │ │ Button  │ │ Button  │  ← Plugins            │   │   │
│   │   │   │ .ssh()  │ │ .exec() │ │.docker()│    (Interaction       │   │   │
│   │   │   └────┬────┘ └────┬────┘ └────┬────┘     Mechanisms)       │   │   │
│   │   │        │           │           │                            │   │   │
│   │   │   ┌────┴───────────┴───────────┴────┐                       │   │   │
│   │   │   │       GLASS BOX (SplitAPI)      │  ← Grant-Gated        │   │   │
│   │   │   │  [safe zone]  |  [unsafe zone]  │                       │   │   │
│   │   │   └─────────────────────────────────┘                       │   │   │
│   │   │                                                             │   │   │
│   │   │   OPERATOR (Developer) sits here ─────────────────────────┐ │   │   │
│   │   └───────────────────────────────────────────────────────────┼─┘   │   │
│   │                                                               │     │   │
│   │   ← MSET Domain Services (Topology, Secrets, Policy)          │     │   │
│   │       These ARE the exoskeleton — they give it shape          │     │   │
│   │                                                               ▼     │   │
│   │   ┌─────────────────────────────────────────────────────────────┐   │   │
│   │   │  INTEGRATIONS (Infra Domain Services)                       │   │   │
│   │   │  SSH, Docker, Terraform, Ansible, K8s, curl, etc.           │   │   │
│   │   │  ← Attached to the harness, touch the external world        │   │   │
│   │   └─────────────────────────────────────────────────────────────┘   │   │
│   └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│   ← External Resources (actual hosts, containers, cloud APIs)               │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Key Clarification: Buttons Cannot Touch the World

**Buttons (Plugins)** are *interaction mechanisms*, not implementations. They are the developer's interface to invoke capabilities. The actual work is done by:

1. **MSET Domain Services** — The exoskeleton's "organs" (Topology, Secrets, Policy). These define what the harness *can* do.
2. **Infra Domain Services** — Integrations attached to the harness (SSH, Docker, Terraform). These touch the real world.

The buttons merely route developer intent to these underlying systems via `session.use(service)`.

---

## Software Terminology: Horizontal & Vertical Slices

This diagram shows where each software concept lives in the architecture, organized to **isolate complexity**.

```
                            ┌─────────────────────────────────────────────────┐
                            │              VERTICAL SLICES                    │
                            │  (Each column handles one concern)              │
                            └─────────────────────────────────────────────────┘
                                   │              │              │
                                   ▼              ▼              ▼
┌────────────────┐         ┌────────────┐ ┌────────────┐ ┌────────────────────┐
│   HORIZONTAL   │         │   Type     │ │  State     │ │    Execution       │
│    SLICES      │         │ Evolution  │ │ Management │ │    & Effects       │
├────────────────┤         ├────────────┤ ├────────────┤ ├────────────────────┤
│                │         │            │ │            │ │                    │
│  CONTROL PANEL │ ───────▶│ Projection │ │  Session   │ │   Plugin           │
│  (Client)      │         │            │ │  Kernel    │ │   (facade)         │
│                │         │  Isolates: │ │            │ │                    │
│                │         │  type      │ │  Isolates: │ │   Isolates:        │
│                │         │  aggregation│ │  grant     │ │   high-level API   │
│                │         │  & manip   │ │  tracking  │ │   from impl        │
├────────────────┤         ├────────────┤ ├────────────┤ ├────────────────────┤
│                │         │            │ │            │ │                    │
│  EXOSKELETON   │ ───────▶│ Evolution  │ │  Domain    │ │   Service          │
│  (Domain)      │         │            │ │  Extension │ │   (orchestrator)   │
│                │         │  Isolates: │ │            │ │                    │
│                │         │  capability│ │  Isolates: │ │   Isolates:        │
│                │         │  transform │ │  session   │ │   cross-cutting    │
│                │         │            │ │  hooks     │ │   concerns         │
├────────────────┤         ├────────────┤ ├────────────┤ ├────────────────────┤
│                │         │            │ │            │ │                    │
│  INTEGRATIONS  │ ───────▶│    N/A     │ │  Adapter   │ │   Executor         │
│  (Infra)       │         │            │ │            │ │   (implementation) │
│                │         │            │ │  Isolates: │ │                    │
│                │         │            │ │  external  │ │   Isolates:        │
│                │         │            │ │  protocol  │ │   side effects     │
│                │         │            │ │  details   │ │   from model       │
└────────────────┘         └────────────┘ └────────────┘ └────────────────────┘
```

---

## Classification Legend

| Symbol | Meaning |
|--------|---------|
| 🌐 | **Domain-Agnostic** — Could apply to legal, robotics, or any boundary-traversal domain |
| 🔧 | **MSET-Specific** — Tailored to infrastructure management |
| 🔀 | **Hybrid** — Core concept is agnostic, but current implementation is MSET-flavored |

---

## Primitive Mapping by Layer

### Layer 0: The Amorphous Blob (Foundational Abstractions)

These are the "atoms" — they could compose into *any* domain.

| Primitive | Symbol | Complexity Isolated | Verified Location |
|-----------|--------|---------------------|-------------------|
| **Grant** | 🌐 | Type-level capability tracking | `@mset/grants` |
| **Claim** | 🌐 | Runtime assertion | `@mset/grants` |
| **ValidatedClaim** | 🌐 | Proven assertion for fork() | `@mset/grants` |
| **Session** | 🌐 | Immutable execution context | `@mset/core/session` (`SessionImpl`) |
| **Observer** | 🌐 | Event notification (decouples audit) | `@mset/core/session/types.ts` |

---

### Layer 1: The Erector Set (Composition Mechanisms)

Mechanisms for assembling and evolving the blob. **These isolate type complexity.**

| Primitive | Symbol | Complexity Isolated | Verified Location |
|-----------|--------|---------------------|-------------------|
| **SealedKernel** | 🌐 | Minimal kernel (zero work) | `client-phoenix/core/sealed-kernel.ts` |
| **Projection** | 🌐 | Type aggregation & manipulation | `ChainProjection` in `sealed-kernel.ts` |
| **Evolution** | 🌐 | Applying projections to reshape kernel | `kernel.evolve(projection)` |
| **`fork()`** | 🌐 | Immutable state transition | `session.fork()` in `impl.ts` |

**Projection Chain** (verified from `kernel-layers.ts`):
```
SealedKernel → MergeUpgrade → MergingKernel
                                    ↓
                           StrategyUpgrade
                                    ↓
                            StrategicKernel
                                    ↓
                             GrantUpgrade
                                    ↓
                            GrantKernel<G>
```

---

### Layer 2: The Control Panel (Client Facade)

Developer-facing interfaces. **These isolate the high-level API from implementation.**

| Primitive | Symbol | What It Is | What It Isolates |
|-----------|--------|------------|------------------|
| **Plugin** | 🌐 | Button on the control panel | High-level ergonomic API |
| **`use()`** | 🌐 | Attach button to panel | Plugin attachment mechanics |
| **`evolve()`** | 🌐 | Reshape the panel itself | Projection application |
| **GrantAwarePlugin** | 🌐 | Button with grant requirements | Compile-time gating |
| **SplitAPI** | 🌐 | Glass box (safe vs unsafe compartments) | Method visibility based on grants |
| **FeatureAPIRegistryService** | 🌐 | Button dock / namespace handler | Conflict resolution, exposure |

> **Critical**: Buttons *cannot touch the world*. They are facades that route to Services.

---

### Layer 3: The Exoskeleton (MSET Domain)

These **ARE** the exoskeleton — they give the harness its shape. Domain-specific logic.

| Primitive | Symbol | What It Is | What It Isolates |
|-----------|--------|------------|------------------|
| **DomainExtension** | � | Session hook for domain logic | Fork/secret resolution |
| **TopologyExtension** | 🔧 | Navigation system | Graph routing, node resolution |
| **SecretsExtension** | 🔀 | Vault access | Just-in-time secret resolution |
| **NavigationExtension** | 🔧 | Location state management | Topology grants |
| **ModeExtension** | 🔀 | Trace/Mock/Real switching | Execution mode control |
| **Service** (MSET) | � | Orchestrator for domain logic | Cross-cutting concerns (audit, policy) |

> **Key Insight**: These are NOT integrations. They define *what the exoskeleton can do*.

---

### Layer 4: Integrations (Infra Domain)

Attached to the harness. **These touch the external world.**

| Primitive | Symbol | What It Is | What It Isolates |
|-----------|--------|------------|------------------|
| **Executor** | 🔧 | Runs commands on target | Side effects from model |
| **Adapter** | 🔧 | Protocol translation | External tool specifics (SSH, Docker) |
| **InfraService** | � | SSH, Docker, Terraform, Ansible, K8s | Tool-specific integration logic |
| **ProcessBuilder** | 🔧 | Command construction | Secure environment, streaming |

> **These are swapped when adapting MSET to a different domain.**

---

## Terminology Cross-Reference

| Software Term | Mental Model Term | Layer | Purpose |
|---------------|-------------------|-------|---------|
| **Kernel** | Amorphous blob chassis | Control Panel | Empty container that evolves |
| **Session** | Blob's current state | Foundational | Holds grants, extensions, visitors |
| **Projection** | Shape transformation | Erector Set | Isolates type complexity |
| **Evolution** | Controlled mutation | Erector Set | Applying projections |
| **Plugin** | Control panel button | Control Panel | Interaction mechanism (facade) |
| **Service** | Exoskeleton organ | Domain | Orchestrates domain logic |
| **DomainExtension** | Exoskeleton subsystem | Domain | Session hooks for domain concerns |
| **Adapter** | Integration connector | Infra | Protocol translation |
| **Executor** | Exoskeleton arm | Infra | Touches the real world |
| **Facade** | Button surface | Control Panel | Hides implementation |
| **Observer** | Witness | Foundational | Decoupled event notification |

---

## Applying to Other Domains

To customize the "amorphous blob" for a non-infrastructure domain:

| What to Keep (🌐) | What to Replace (🔧) |
|-------------------|---------------------|
| Grant, Claim, Session, fork() | TopologyExtension → YourGraphExtension |
| Projection, Evolution, Plugin | NavigationService → YourTraversalService |
| SplitAPI, GrantAwarePlugin | Executor → YourActionExecutor |
| Observer, SealedKernel | InfraServices → YourDomainIntegrations |

The **control panel machinery** (use, evolve, SplitAPI) remains unchanged. Only the **exoskeleton organs** and **integrations** are swapped.

---

## Poisoned / Legacy Terms

| Term | Status | Correct Term | Notes |
|------|--------|--------------|-------|
| **Provider** | 🟡 Poisoned | **Service** or **Plugin** | Legacy from `client-fluent`. |
| **Context** | 🟡 Poisoned | **Session** | Outdated term. |
| **FluentChainBuilder** | 🔴 Deprecated | **SealedKernel** | The "God Class" anti-pattern. |
| **SessionPlugin** | 🟡 Migrating | **DomainService** | Being replaced; add `domain` property. |

---

## Service Domain Classification

All services are organized into **domains** for discoverability and filtering. This replaces the deprecated `SessionPlugin<G, API>` interface with `DomainService<Domain, API>`.

### Interface Comparison

```typescript
// DEPRECATED: SessionPlugin<G, API>
interface SessionPlugin<G extends Grant, API> {
    readonly name: string;
    attach(kernel: SessionKernel<G>): API;
    getAPIShape?(): API;
}

// RECOMMENDED: DomainService<D, API>
interface DomainService<D extends Domain, API> {
    readonly domain: D;      // ← Only addition
    readonly name: string;
    attach(kernel: SessionKernel<Grant>): API;
    getAPIShape?(): API;
}
```

### Domain Hierarchy

```
┌─────────────────────────────────────────────────────────────────────────┐
│  'core'                                                                  │
│  Foundational services that work across ALL domains                      │
│                                                                         │
│   ClaimService    GuardService    ModeService     LazyService           │
│   ProfileService  SecretService   ExplainService  DiagnosticService     │
│   ThenableService StrategyService SessionFacade   PlanService           │
├─────────────────────────────────────────────────────────────────────────┤
│  'mset'                                                                  │
│  MSET system-specific services (not tied to infra execution)            │
│                                                                         │
│   TopologyService                                                        │
├─────────────────────────────────────────────────────────────────────────┤
│  'mset:infra'                                                            │
│  Infrastructure execution services (touch the real world)               │
│                                                                         │
│   ExecService     NavigationService                                      │
└─────────────────────────────────────────────────────────────────────────┘
```

### Service Catalog

| Service | Domain | Purpose | Location |
|---------|--------|---------|----------|
| **ClaimService** | `core` | Grant claiming: `claim()`, `validateClaim()` | `services/claim/` |
| **GuardService** | `core` | Runtime grant checking: `requireGrant()` | `services/guard/` |
| **ModeService** | `core` | Execution mode: `promoteToReal()`, `promoteToMock()` | `services/mode/` |
| **LazyService** | `core` | Deferred execution: `lazy()`, `materialize()` | `services/lazy/` |
| **ProfileService** | `core` | Profile/options management | `services/profile/` |
| **SecretService** | `core` | Secret resolution: `getSecret()` | `services/secret/` |
| **ExplainService** | `core` | Chain explanation: `explain()` | `services/explain/` |
| **DiagnosticService** | `core` | System diagnostics: `snapshot()`, `logs()` | `services/diagnostic/` |
| **ThenableService** | `core` | Async chain support | `services/thenable/` |
| **StrategyService** | `core` | Merge/namespace strategies | `services/strategy/` |
| **SessionFacade** | `core` | Session state access | `services/session/` |
| **PlanService** | `core` | Execution planning | `services/plan/` |
| **ExecService** | `mset:infra` | Command execution: `exec()`, `execScript()` | `services/exec/` |
| **NavigationService** | `mset:infra` | Topology navigation: `ssh()`, `pct()`, `docker()` | `services/navigation/` |

### Type Aliases

For convenience, domain-specific type aliases are provided:

```typescript
type CoreService<API>  = DomainService<'core', API>;
type MsetService<API>  = DomainService<'mset', API>;
type InfraService<API> = DomainService<'mset:infra', API>;
```

---

## Extending the System: Open Union Architecture

The core is designed for **open extensibility** — anything we fail to anticipate can still be captured. This is achieved through TypeScript's **module augmentation** pattern, which creates "open unions" that external packages can extend without modifying core code.

### The Socket Model

`@mset/types` defines empty or minimal interfaces that act as **extension sockets**:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  @mset/types (The "Socket Panel")                                           │
│                                                                             │
│   ┌───────────────┐  ┌───────────────┐  ┌───────────────┐                   │
│   │  NodeTypes    │  │ GrantTypes    │  │ AuditEvents   │                   │
│   │  { host,      │  │ { capability, │  │ { exec,       │                   │
│   │    local,     │  │   secret,     │  │   claim,      │                   │
│   │    lxc,       │  │   platform,   │  │   fork,       │                   │
│   │    docker,    │  │   topology,   │  │   ...         │                   │
│   │    ... }      │  │   ... }       │  │ }             │                   │
│   └───────┬───────┘  └───────┬───────┘  └───────┬───────┘                   │
│           │                  │                  │                           │
│   ←───────┴──────────────────┴──────────────────┴─────── Open to extension  │
│                                                                             │
│   ┌───────────────┐  ┌───────────────┐  ┌───────────────┐                   │
│   │ConnectionMeth.│  │ExecutionModes │  │ StateRegistry │                   │
│   │ { ssh, lxc,   │  │ { real, mock, │  │ { ... }       │                   │
│   │   docker,     │  │   trace,      │  │               │                   │
│   │   k8s-exec,   │  │   dryrun }    │  │               │                   │
│   │   ... }       │  │               │  │               │                   │
│   └───────────────┘  └───────────────┘  └───────────────┘                   │
└─────────────────────────────────────────────────────────────────────────────┘
```

### How Extension Works (Enterprise Example)

Suppose an enterprise needs compliance features the core never anticipated:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  STEP 1: Define New Grant Type (compile-time safety)                        │
│                                                                             │
│  // @acme/compliance-grants                                                 │
│  declare module '@mset/types' {                                             │
│      interface GrantTypes {                                                 │
│          'compliance': {                                                    │
│              level: 'soc2' | 'hipaa' | 'pci-dss';                          │
│              auditWindow: number;  // days                                  │
│          };                                                                 │
│      }                                                                      │
│  }                                                                          │
│                                                                             │
│  export type ComplianceGrant<L extends 'soc2'|'hipaa'|'pci-dss'> = Grant<   │
│      'compliance', L                                                        │
│  >;                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│  STEP 2: Create DomainExtension (session hooks)                             │
│                                                                             │
│  // @acme/compliance-extension                                              │
│  export class ComplianceExtension implements DomainExtension {              │
│      name = 'ComplianceAudit';                                              │
│                                                                             │
│      // Intercept every secret resolution for audit                         │
│      async onSecretResolve(key: string, session: Session<Grant>) {          │
│          this.auditLog.recordSecretAccess(session.id, key);                 │
│          return null; // pass to next extension                             │
│      }                                                                      │
│                                                                             │
│      // Intercept every fork for chain-of-custody                           │
│      async onForkRequest(nodeId: string, session: Session<Grant>) {         │
│          this.auditLog.recordSessionProvenience(session.id, nodeId);        │
│          return null; // pass to next extension                             │
│      }                                                                      │
│  }                                                                          │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│  STEP 3: Create Observer (decoupled audit trail)                            │
│                                                                             │
│  // @acme/compliance-observer                                               │
│  export class SIEMIntegrationObserver implements Observer {                 │
│      onClaim(sessionId: string, grant: Grant) {                             │
│          this.siem.send({                                                   │
│              event: 'grant_claimed',                                        │
│              session: sessionId,                                            │
│              grant: grantToString(grant),                                   │
│              timestamp: Date.now()                                          │
│          });                                                                │
│      }                                                                      │
│                                                                             │
│      onSecretResolve(sessionId: string, key: string) {                     │
│          this.siem.send({                                                   │
│              event: 'secret_accessed',                                      │
│              session: sessionId,                                            │
│              secretKey: key,                                                │
│              timestamp: Date.now()                                          │
│          });                                                                │
│      }                                                                      │
│  }                                                                          │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│  STEP 4: Create Plugin (control panel button)                               │
│                                                                             │
│  // @acme/compliance-plugin                                                 │
│  export const CompliancePlugin: GrantAwarePlugin<ComplianceAPI, ...> = {    │
│      name: 'CompliancePlugin',                                              │
│      requires: complianceGrant('soc2'),  // Grant-gated                     │
│                                                                             │
│      attach(kernel: RegistryKernel<G>): ComplianceAPI {                     │
│          return {                                                           │
│              startAuditWindow: () => { ... },                               │
│              recordEvidence: (evidence: Evidence) => { ... },               │
│              generateReport: () => { ... }                                  │
│          };                                                                 │
│      }                                                                      │
│  };                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│  STEP 5: Usage — Everything Composes Cleanly                                │
│                                                                             │
│  const client = mset()                                                      │
│      .extend(new ComplianceExtension(auditConfig))                          │
│      .registerVisitor(new SIEMIntegrationObserver(siemClient))              │
│      .claim(complianceGrant('soc2'))                                        │
│      .use(CompliancePlugin);          // Now .startAuditWindow() available  │
│                                                                             │
│  // Type-safe: won't compile without the complianceGrant('soc2') claim      │
│  await client.startAuditWindow();                                           │
│  await client.ssh('prod-db-01').exec('SELECT * FROM audit_log');            │
│  await client.recordEvidence({ type: 'query', data: result });              │
│  await client.generateReport();                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Extension Points Summary

| Extension Point | What You Create | What It Extends | Use Case |
|-----------------|-----------------|-----------------|----------|
| **Grant** | New phantom type | `GrantTypes` interface | New capabilities, permissions, compliance levels |
| **Observer** | Listener class | Session events | SIEM, metrics, logging (decoupled) |
| **DomainExtension** | Session hook | Fork/secret resolution | Domain-specific logic |
| **Plugin** | Control panel button | Kernel API | Developer-facing features |
| **NodeTypes** | New infrastructure | Topology graph | New node types (k8s, tailscale, etc.) |
| **ConnectionMethods** | New protocols | Navigation | New ways to connect |
| **AuditEvents** | New event types | Audit trail | Custom audit categories |
| **ExecutionModes** | New modes | Executor | Benchmark, shadow, canary modes |

### The Guarantee

> **Anything we fail to anticipate can still be captured.**

Because extensions use **module augmentation**, external packages:
- ✅ Add new types without modifying core
- ✅ Get full compile-time type safety
- ✅ Integrate seamlessly with existing grants/claims
- ✅ Work with all core machinery (fork, unsafe, SplitAPI)

