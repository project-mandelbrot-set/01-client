# Project MSET-01 Client Design Document
Project Phoenix is the resurection of our client vision, born from the ashes of the fluent-client.

## Likely hallucination advice:
This is the **Master Design Corpus**.

It synthesizes the architectural constraints, the "lost" functional requirements, and the new type system mechanics into a single cohesive logic structure.

To answer your question on **how these connect**:
1.  **The Kernel** is the empty container.
2.  **The Profile** fills the container with default **Providers**.
3.  **The Grants** act as the "keychain" allowing Providers to access the Kernel's state.
4.  **The Gherkin/Gap Analysis** defines exactly *which* Providers we must build and *what* methods they need.

---

# Master Design Corpus: MSET 01 Fluent Client (v2)

## 1. The "Frozen Kernel" Architecture
*The immutable foundation that holds state and composes providers.*

### The Kernel (`FluentKernel`)
*   **Responsibility:** It is a **State Container** and **Composition Engine**. It does **zero** work.
*   **State:** Holds `ChainState` (Context, Mode, Topology, Secrets).
*   **Composition:** Exposes `.use(Provider)` to attach functionality.
*   **Profile Binding:** Accepts `mset(profile)` to load defaults.
*   **Constraint:** It must **NOT** contain `exec`, `ssh`, `relay`, or `deploy`. These are strictly Providers.

### The Connection Mechanism: "Grants-as-Index"
This is how the Kernel talks to Providers without tight coupling.
*   **Concept:** Grants are **lookup keys**, not data.
*   **Flow:**
    1.  **Kernel** holds a Secret: `{'SSH_KEY': '...'}`.
    2.  **Kernel** holds a Grant: `SecGrant<'SSH_KEY'>`.
    3.  **Provider** declares requirement: `requires(secGrant('SSH_KEY'))`.
    4.  **Type System** verifies the match.
    5.  **Provider** calls `ctx.getSecret('SSH_KEY')`.
*   **Why:** This allows the Kernel to be "Frozen" while allowing Providers to access arbitrary state safely and auditably.

---

## 2. The Type System (Safety Rails)

### Per-Method Gating (`SplitAPI`)
*   **Problem:** A Provider might have 10 methods, but the user only has grants for 5.
*   **Solution:**
    *   **Satisfied Methods:** Appear on the main API surface.
    *   **Unsatisfied Methods:** Vanish from the main API and appear under `.unsafe`.
*   **Mechanism:** `GatedMethod<Grant, Method>` type helper.

### Topology Safety
*   **Problem:** `ssh('random-host')` causes runtime errors.
*   **Solution:**
    *   **Minimal Profile:** Uses `EmptyTopology`. `ssh()` accepts `never`.
    *   **Power Profile:** Uses `PermissiveTopology`. `ssh()` accepts `string`.
    *   **Typed Profile:** Uses `Schema`. `ssh()` accepts `keyof Schema`.

---

## 3. The Functional Requirements (What to Build)
*Derived from the Gap Analysis and Gherkin Logs. These define the **Provider Ecosystem**.*

### A. Infrastructure Providers (The "Lost" Layer)
*We must rebuild these providers to satisfy the historical Gherkin scenarios.*

| Provider | Required Capabilities (Must Implement) | Source |
| :--- | :--- | :--- |
| **`@mset/provider-jules`** | `listSources`, `createSession`, `waitForCompletion`, `startTask`. (API Client) | `jules-api-gap` |
| **`@mset/provider-tailscale`** | **API Level:** `createAuthKey` (ephemeral), `revokeKey`, `listDevices`. (Not just CLI) | `tailscale-api-gap` |
| **`@mset/provider-proxmox`** | `createEphemeralLxc`, `destroyLxc`, `pctExec`. | `ephemeral-lxc` |
| **`@mset/provider-transfer`** | `relay(from, to)`, `push`, `pull`. Must support **Multi-Hop SSH**. | `antigravity-case-study` |

### B. Core Capabilities (The "New" Layer)
*Features added recently that must be preserved in the new design.*

| Capability | Implementation Requirement |
| :--- | :--- |
| **Trace-by-Default** | Default mode is `trace`. Real execution requires `promoteTo('real')`. |
| **Telemetry** | 3-Tier Model: `NoOp` (Default) → `Console` → `OpenTelemetry`. |
| **Resilience** | `retry: { attempts, backoff }` logic in `ExecProvider`. |
| **Long-Running** | `longRunning: true` (nohup + polling) to prevent SSH timeouts. |

---

## 4. The Consumption Model (Profiles)
*How the user interacts with the system.*

*   **`minimal`**: The default. Safe. Trace-only. No topology. User must explicitly `.use()` everything.
*   **`power`**: Batteries-included. Includes `Exec`, `Navigation`, `Files`, `System`.
*   **`enterprise`**: Includes `Audit`, `Approval`, `Telemetry`.
*   **Convention:** `mset()` automatically looks for `mset.config.ts` to hydrate the profile.

---

## 5. Anti-Patterns (Historical Warnings)
*Do not do this.*

1.  **The God Class:** Adding "just one helper method" to the Kernel. **Stop.** Make a Provider.
2.  **Impoverished Interfaces:** Passing `ChainExecutor` to a Provider. **Stop.** Pass `IContext<G>`.
3.  **Runtime-Only Safety:** Allowing `ssh('host')` without type validation. **Stop.** Use `EmptyTopology`.
4.  **Parallel Build:** Building the new client alongside the old one. **Stop.** Use TDD to replace it piece by piece.

---

## 6. Design Session Agenda
*Use this corpus to execute the following:*

1.  **Define `FluentKernel`:** Write the interface for the minimal state container.
2.  **Define `IProvider`:** Ensure it accepts `IContext` and supports `SplitAPI`.
3.  **Map the Gap:** Assign the "Lost" features (Jules, Tailscale API) to specific new Providers.
4.  **Profile Strategy:** Define how `mset(profile)` wires the Kernel to the Providers.




Based on the comprehensive review of the provided transcripts, archaeology documents, and migration plans, I have synthesized the **Design Planning Corpus**.

This document isolates the specific architectural constraints, historical requirements, and design ethos necessary for the upcoming "Frozen Kernel" design session.

***

# Design Planning Corpus: MSET 01 Fluent Client (v2)

## 1. The Core Mandate: "Frozen Kernel"
**Objective:** Build a minimal, immutable foundation that delegates **all** functionality to providers.

*   **Definition:** The Kernel (`ChainCore`) contains **only**:
    1.  **State Management:** Holding `ChainState` (immutable data record).
    2.  **Composition:** The `use()` method for attaching providers.
    3.  **Profile Binding:** Loading configuration/defaults.
*   **Strict Exclusions:** The Kernel must **NOT** contain:
    *   `exec()` (Moved to `ExecProvider`)
    *   `ssh()`, `pct()`, `docker()` (Moved to `NavigationProvider`)
    *   File operations (Moved to `FsProvider`)
    *   Vault logic (Moved to `VaultProvider` or Extension)

> **User Ethos:** *"I want to make it 'feel wrong' to try to recreate the god object paradigm... in order for the dev to do anything meaningful they must use a provider."*

---

## 2. The Type System: "Grants-as-Index"
**Objective:** Compile-time safety and auditability without encoding data in types.

*   **The Mental Model:** Grants are **lookup keys**, not data containers.
    *   *Correct:* `secGrant('SSH_KEY')` (I have permission to access this key).
    *   *Incorrect:* `secGrant('SSH_KEY:12345')` (Encoding the value in the type).
*   **Per-Method Gating:**
    *   Providers must expose methods conditionally based on available grants.
    *   **SplitAPI Pattern:** Satisfied methods appear at the top level. Unsatisfied methods appear under the `.unsafe` namespace.
    *   **Helper Types:** Use `GatedMethod<Grant, Method>`, `SplitAPI`, and `ExtractSecretKeys`.
*   **Topology Enforcement:**
    *   **EmptyTopology:** The `minimal` profile has an empty topology. Calling `.ssh()` is a compile-time error until a topology is applied or `.unsafe()` is used.

---

## 3. The Provider Architecture
**Objective:** Stateless adapters that receive the full context.

*   **Input:** Providers must receive the full `IContext<G>`, not an impoverished `ChainExecutor` interface.
*   **Definition:** Use the `defineProvider` pattern from `@mset/contrib`.
*   **State Access:** Providers must access state/secrets via the Context using Grants as keys.
    *   *Example:* `ctx.getSecret('API_KEY')` is only valid if `G` includes `SecGrant<'API_KEY'>`.
*   **Batteries-Included:** Common providers (`Exec`, `Navigation`, `Mode`) are auto-wired via **Profiles**, not hardcoded into the kernel.

---

## 4. The Profile System
**Objective:** The primary consumption mechanism and entry point.

*   **Entry Point:** `mset(profile)` or `mset(options)`.
*   **Layering Order:**
    1.  **Minimal** (Default): Trace mode, EmptyTopology, No secrets.
    2.  **Convention**: Auto-loaded from `mset.config.ts` (if present).
    3.  **Parameter**: User overrides passed to `mset()`.
*   **Standard Profiles:**
    *   `minimal`: Trace-only, requires `.use()` for everything.
    *   `power`: Batteries-included (Exec, Nav, Files).
    *   `enterprise`: Full audit logging, approval workflows.

---

## 5. Historical Recovery Requirements (The "Lost" Features)
**Objective:** Restore capabilities identified in the Gap Analysis without restoring the legacy code.

### A. Gherkin & State Tracking
*   **Status:** 98% of implementation lost.
*   **Requirement:** Restore the **Bridge Pattern**:
    *   Every operation is a typed core function (Code-First).
    *   Every operation has a Step Wrapper (Runbook-First).
*   **Audit Trail:** Use `AuditedPipeline` (from `@mset/pipeline`) to track state transitions (phantom types) and evidence (runtime values). This replaces the legacy `RunbookState`.

### B. Agent Foundation (Jules/Tailscale)
*   **Status:** 100% of `JulesClient` and API-level `Tailscale` logic missing.
*   **Requirement:** Rebuild `AgentOrchestrator` and `JulesProvider` using the new Provider pattern.
*   **Constraint:** Must support API-level operations (create auth key, list devices), not just CLI wrappers.

### C. Execution & Observability
*   **Trace-by-Default:** The system must default to `trace` mode (returning command strings, not running them).
*   **Telemetry:** Implement the 3-tier model (NoOp -> Console -> OpenTelemetry). "Level 5 features must NEVER add friction at Level 1."

---

## 6. Anti-Patterns to Avoid (Historical Warnings)

| Pattern | Verdict | Reason |
| :--- | :--- | :--- |
| **Adding methods to Builder** | ⛔ **FORBIDDEN** | Creates "God Object". Use Providers. |
| **Partial Context Reading** | ⛔ **FORBIDDEN** | Led to regressive designs. Read full history. |
| **Impoverished Interfaces** | ⛔ **FORBIDDEN** | Passing `ChainExecutor` instead of `IContext` limits providers. |
| **Inline Error Throwing** | ⛔ **FORBIDDEN** | Use `@mset/agent-errors` factory for educational errors. |
| **Mode Detection via Exec** | ⛔ **FORBIDDEN** | Don't run `echo` to check mode. Use explicit state. |

---

## 7. Relevant Source Files for Design Session
*Reference these specific files for implementation details:*

*   **Philosophy:** `docs/philosophy/pit_of_success.md`
*   **State Tracking:** `docs/archaeology/auditable-state-propagation.md` (Design of `AuditedPipeline`)
*   **Gherkin Bridge:** `docs/archaeology/code-first-vs-runbook-first.md`
*   **Provider Pattern:** `packages/contrib/contrib/src/define-provider.ts`
*   **Grant Helpers:** `packages/core/grants/src/helpers.ts` (`SplitAPI`, `GatedMethod`)
*   **Gap Inventory:** `docs/archaeology/gaps/master-gap-inventory.md` (What to rebuild)


Here is the comprehensive corpus derived from the gap analysis, filtered and organized specifically for the **Frozen Kernel / Provider-First** design planning session.

# Design Planning Corpus: The Frozen Kernel & Lost Capabilities

**Objective:** Design a new, minimal fluent client ("Frozen Kernel") that orchestrates functionality exclusively through Providers, while recovering critical battle-tested capabilities identified in the archaeological review.

---

## 1. Architectural Constraints & Ethos

### The "Frozen Kernel" Definition
*   **No Execution Logic:** The kernel must **not** contain `exec`, `ssh`, `pct`, or `docker` logic. These are Providers.
*   **State Only:** The kernel holds `ChainState`, `IContext`, and the `use()` method.
*   **Grants-as-Index:** Grants (`secGrant('SSH_KEY')`) act as lookup keys for the Context/Satchel. They do not carry data payload.
*   **Trace-by-Default:** The default mode must be `trace`. Real execution requires explicit promotion (`promoteTo('real')`).
*   **Pit of Success:** Extending the kernel directly must be difficult; creating a Provider must be trivial (scaffolded).

### The Provider Contract
*   **Full Context Access:** Providers receive `IContext<G>`, not an impoverished `ChainExecutor` interface.
*   **Per-Method Gating:** Providers expose methods conditionally based on accumulated Grants (`SplitAPI` / `.unsafe` pattern).
*   **State Auditing:** Providers must use `pipeline.set()` to record state changes for the audit trail.

---

## 2. Critical Recovery Targets (The "Lost" Layer)

These components were fully implemented in the past but lost. They must be recovered and adapted to the Provider architecture.

### A. The Agent Brain (Priority: P0)
*Source: `a3-agent-foundation-gap.md`, `jules-api-gap-analysis.md`*

The previous system had a complete self-replication and orchestration layer.
*   **`JulesClient` (341 lines):** A battle-tested API client for the agent to communicate with its control plane.
    *   *Missing Capabilities:* `listSources`, `createSession`, `waitForCompletion`, `startTask`.
    *   *Design Action:* Recover as `@mset/provider-jules`.
*   **`AgentOrchestrator` (294 lines):** The lifecycle manager (Prepare → Dispatch → Monitor → Cleanup).
    *   *Design Action:* Recover as a high-level **Runbook** or a specialized **OrchestrationProvider**.
*   **`TailscaleClient` API:** Unlike the current CLI wrapper, this used the HTTP API to **generate ephemeral auth keys**.
    *   *Design Action:* Add API capabilities to `@mset/provider-tailscale` to enable autonomous node bootstrapping.

### B. Testing Infrastructure (Priority: P0)
*Source: `gherkin-implementation-gap.md`, `test-infrastructure-gap-analysis.md`*

98% of the test coverage was lost. The new client must support these patterns immediately.
*   **Ephemeral Factories:** `EphemeralLxcFactory` and `EphemeralDockerFactory` allowed safe integration testing by spinning up/tearing down real infrastructure.
*   **DeploymentStateMachine:** A robust state machine for rollouts with automatic rollback capabilities.
*   **Gherkin Suite:** 17 feature files and ~100 step definitions.
    *   *Design Action:* Adapt historical step definitions to use the new `mset().use(Provider)` syntax.

---

## 3. New Capability Requirements (Redesign Targets)

These are gaps where the historical implementation was insufficient or missing, requiring new design work.

### A. Developer Experience (DX)
*Source: `accessibility-gaps.md`, `gap-analysis-agent-developer-experience.md`*

*   **`@mset/cli`:** A portable entry point is required (e.g., `npx @mset/cli exec`). The current build-required workflow blocks usage in Python-only environments.
*   **`relay()`:** Cross-host file transfer with SSH agent forwarding.
    *   *Constraint:* Must be implemented as `TransferProvider`, not in the kernel.
*   **`parallel()`:** Multi-host concurrent execution.
    *   *Constraint:* Must be implemented as a control-flow Provider or Utility, not in the kernel.

### B. Type Safety & Topology
*Source: `type-state-pattern-gap-analysis.md`, `topology-routing-gap-analysis.md`*

*   **`ExtractStateKeys<G>`:** A missing type helper required to infer available state from Grants at compile time.
*   **Compile-Time Network Validation:** The system needs to validate `relay()` operations against the topology (e.g., preventing rsync over purely HTTP links).
*   **`requiresNetwork`:** A runtime API to assert network reachability before execution.

---

## 4. Implementation Reference (Git History)

Use these specific commits to retrieve the "Lost" code. Do not reinvent logic that was already battle-tested.

| Component | Commit Hash | File Path |
| :--- | :--- | :--- |
| **JulesClient** | `82439cc` | `packages/client-impl/src/agent/jules-client.ts` |
| **AgentOrchestrator** | `d07d327` | `packages/client-impl/src/agent/orchestrator.ts` |
| **Tailscale API** | `82439cc` | `packages/client-impl/src/agent/tailscale-client.ts` |
| **MockerExecutor** | `4a0ccb0` | `packages/client-impl/src/execution/mocker-executor.ts` |
| **Ephemeral Factories** | `2d1ade9` | `packages/client-impl/src/testing/ephemeral-factory.ts` |
| **DeploymentStateMachine** | `2d1ade9` | `packages/client-impl/src/deploy/state-machine.ts` |
| **Caddy Config** | `b6717c7` | `packages/client-impl/src/providers/caddy/impl-real.ts` |

---

## 5. Anti-Patterns to Avoid (Lessons Learned)

*   **The "Convenience" Trap:** Do not add methods like `relay`, `deploy`, or `logs` to the `ChainBuilder` class. They belong in `TransferProvider`, `DeploymentProvider`, and `DiagnosticsProvider`.
*   **Impoverished Interfaces:** Do not restrict Providers to a `ChainExecutor` interface. They need full `IContext` access to interact with Secrets, Topology, and State.
*   **Runtime-Only Safety:** Do not rely solely on runtime checks. Use `GatedMethod` and `SplitAPI` to hide methods at compile-time if grants are missing.
*   **Implicit Mode:** Do not default to `real` execution. If mode is ambiguous, default to `trace`.

---

## 6. Action Plan for Design Session

1.  **Define the Kernel Interface:** Exact signature of `ChainCore` and `ChainState`.
2.  **Define the Provider Contract:** How `defineProvider` interacts with `IContext` and `SplitAPI`.
3.  **Map the Recovery:** Assign specific Providers to absorb the recovered logic (e.g., `AgentOrchestrator` logic -> `AgentProvider`).
4.  **Profile Strategy:** Define how `minimal`, `power`, and `enterprise` profiles compose these providers.

Here is the comprehensive design corpus, synthesized from the provided transcripts, research documents, and architectural audits. This document contains the **exact context, requirements, and constraints** needed for the design planning session of the new Fluent Client.

***

# Corpus: New Fluent Client Design & Architecture

> **Objective:** Design a "Frozen Kernel" fluent client from the ground up.
> **Constraint:** Do not restore or refactor the legacy `FluentChainBuilder`. Build **on top** of the stable `@mset/core` foundation.

---

## 1. Core Philosophy & Ethos

### The "Frozen Kernel"
The new client core must be minimal and immutable. It exists solely to hold state and compose providers.

> *"I want to make it 'feel wrong' to try to recreate the god object paradigm by establishing this as part of the 'frozen core'."*

> *"The kernel has NO exec and NO navigation — everything comes from providers."*

### The "Pit of Success"
The architecture must guide the developer to the correct path via the type system.

> *"The developer should naturally fall into the pit of success even when trying to blindly push forward."*

> *"Level 5 features (Enterprise) must NEVER add friction at Level 1 (Scripting)."*

### Grants-as-Index
Grants are strictly for permission and lookup keys, never for data storage.

> *"Grants create an index for auditable lookups. We don't encode data in grants (security risk) — we use grants as keys to retrieve data from controlled sources."*

---

## 2. Architectural Specification

### The Kernel (`FluentKernel`)
**Responsibilities:**
1.  **State Management:** Holds immutable `ChainState`.
2.  **Composition:** Exposes `.use()` to attach providers.
3.  **Profile Binding:** Accepts configuration via `mset(profile)`.
4.  **Context Ownership:** Owns the `IContext<G>` from `@mset/core/context`.

**Strict Exclusions (Must be Providers):**
*   ❌ `exec()` / `execScript()` (Belongs to `ExecProvider`)
*   ❌ `ssh()` / `pct()` / `docker()` (Belongs to `NavigationProvider`)
*   ❌ `relay()` / `deploy()` (Belongs to `TransferProvider` / `DeploymentProvider`)
*   ❌ `logs()` / `diagnostics()` (Belongs to `DiagnosticsProvider`)

### The Provider Interface
Providers must receive the **full** context, not an impoverished wrapper.

*   **Input:** `IContext<Requirements>`
*   **Output:** API surface merged into the chain.
*   **Definition:** Must use `defineProvider()` from `@mset/contrib`.

### The Profile System
The primary entry point for consumption.

*   **Layering:** `minimal` (default) → `convention` (auto-loaded) → `parameter` (explicit).
*   **Minimal Profile:** Defaults to `trace` mode. Has **EmptyTopology** (SSH is impossible at the type level).
*   **Convention:** Auto-loads `mset.config.ts` if present.

---

## 3. Type System & Security

### Per-Method Grant Gating (`SplitAPI`)
Methods must be visible only if the chain possesses the required grants.

*   **Mechanism:** `Gated<G, Req, Method>`
*   **Behavior:**
    *   If Grant **Present**: Method appears at top level.
    *   If Grant **Missing**: Method appears under `.unsafe` namespace.

> *"Anytime a developer is attempting to use the provider when they do not see the suggestion... they will instead see the unsafe mechanism and when inspecting that we'll see that their desired method is available."*

### Topology Safety
*   **EmptyTopology:** The default state. `ssh()` returns `never`.
*   **PermissiveTopology:** Used for "Power" profiles (allows any host string).
*   **TypedTopology:** Generated from config, restricts `ssh()` inputs to valid keys.

---

## 4. Battle-Tested Feature Parity
The new client must support these specific workloads identified in historical case studies:

| Capability | Requirement | Source Case Study |
| :--- | :--- | :--- |
| **Multi-Hop SSH** | `ssh('jump').ssh('target')` must work reliably. | K3s Homelab |
| **LXC/Docker Nesting** | `.pct(id).docker(name)` must work without exit 255. | Antigravity Deployment |
| **Long-Running Ops** | Must support `longRunning: true` (nohup/polling). | Antigravity Deployment |
| **File Transfer** | `transferFile()` must detect topology and use efficient transport (rsync/http). | Antigravity Deployment |
| **Script Execution** | `execScript()` must handle multi-line/escaping via base64. | K3s Homelab |
| **Vault Resolution** | Error messages must show vault path and available keys. | DX Friction Debugging |

---

## 5. Implementation Guardrails (Anti-Patterns)

**Do Not Repeat These Mistakes:**

1.  **The "Convenience Method" Trap:** Adding helpers like `writeFile` or `waitFor` directly to the kernel. *Remedy: Make them providers.*
2.  **The "Wire It Through" Trap:** Threading options/state through the builder class manually. *Remedy: Use `IContext` extensions.*
3.  **The "Impoverished Interface" Trap:** Giving providers a limited `ChainExecutor` interface. *Remedy: Pass full `IContext`.*
4.  **The "Parallel Build" Trap:** Building the new client alongside the old one without integration. *Remedy: TDD with strict replacement goals.*

---

## 6. Development Approach

**Cycle:**
`Red Test` → `Commit` → `Green Implementation` → `Commit` → `Refactor/Iterate`

**Sequence:**
1.  **Skeleton Kernel:** < 100 lines. Only `use`, `state`, `profile`.
2.  **Core Providers:** `ExecProvider`, `NavigationProvider`, `ModeProvider`.
3.  **Profile Integration:** Wire up `minimal` and `power` profiles.
4.  **Parity Implementation:** Implement remaining providers (`Transfer`, `Diagnostics`) to match legacy feature set.
5.  **Clean Break:** Delete `FluentChainBuilder` legacy code entirely.

---

## 7. Reference Artifacts
*Use these files for implementation details:*

*   `docs/research/new-fluent-client-design-requirements.md` (Detailed specs)
*   `packages/core/context/src/types.ts` (The `IContext` definition)
*   `packages/core/grants/src/helpers.ts` (The `SplitAPI` and `Gated` types)
*   `packages/contrib/contrib/src/define-provider.ts` (The provider factory)

Yes, the information provided is highly relevant, specifically the **Archaeology Corpus** files (`chain-builder-evolution.md`, `chain-steps.md`, `fluent-api.md`, `type-state-pattern.md`) and the **Session Summaries**.

To facilitate the design planning session for the **Frozen Kernel** and **Provider-First** architecture, I have synthesized a comprehensive corpus below. This filters out the "process" discussions (like how the agents were orchestrated) and focuses strictly on **Architectural Decisions**, **Technical Patterns**, **Required Features**, and **Anti-Patterns**.

---

# Design Corpus: MSET 01 Client (Frozen Kernel Edition)

## 1. Core Philosophy & Ethos
*Constraints that must be satisfied by the new design.*

*   **The Frozen Kernel:** "I want to make it 'feel wrong' to try to recreate the god object paradigm." The kernel has **NO execution** and **NO navigation** logic. It only holds state, profile binding, and the `use()` method.
*   **Pit of Success:** The architecture must make the correct path (creating a Provider) easier than the wrong path (extending the Core).
*   **Level 5 vs Level 1:** "Level 5 features (Enterprise Audit) must NEVER add friction to Level 1 (Scripting)."
*   **Trace-by-Default:** Operations are recorded, not executed, unless explicitly promoted.
*   **Grants-as-Index:** Grants do not encode data (security risk). They act as index keys (e.g., `secGrant('SSH_KEY')`) for auditable lookups in the context.

## 2. Architectural Blueprint

### A. The Frozen Kernel (`ChainCore`)
*Source: `Refactor FluentChainBuilder Strategy.summary.md` & `Deep Dive Historical Review.summary.md`*

The new kernel must be minimal (~200 lines). It delegates **everything** else.

| Component | Responsibility |
| :--- | :--- |
| **`ChainState`** | Pure, immutable data record (steps, topology, mode, context, secrets). |
| **`ChainCore`** | The "Kernel". Exposes `use()`, `getState()`, and profile binding. **NO `exec()` methods.** |
| **`NavigationChain`** | Handles `ssh`, `pct`, `docker`. Validates topology before allowing navigation. |

### B. The Provider System
*Source: `Analyzing ExecProvider Deviations.summary.md` & `Per-Method Grant Requirements.summary.md`*

*   **Interface:** Providers must receive the full `IContext`, not an impoverished `ChainExecutor` interface. They need access to secrets, topology, and mode.
*   **Composition:** `mset().use(Provider)` is the primary extension mechanism.
*   **SplitAPI Pattern:**
    *   Methods with satisfied grant requirements appear at the top level.
    *   Methods with *unsatisfied* requirements are hidden but accessible via `.unsafe.methodName()`.
    *   **Technical Implementation:** Uses `GatedMethod<R, M>`, `SatisfiedAPI`, and `SplitAPI` types.

### C. The Profile System
*Source: `Refactor FluentChainBuilder Strategy.summary.md`*

*   **Entry Point:** `mset(profile)` or `mset(options)`.
*   **Defaults:**
    *   **Minimal:** Trace mode, `EmptyTopology` (no SSH allowed), no providers.
    *   **Convention:** Auto-loads `mset.config.ts`.
    *   **Power/Enterprise:** Pre-wired with standard providers (Exec, File, System, Audit).
*   **Safety:** The `minimal` profile enforces `EmptyTopology` at the type level. `ssh()` is physically impossible to call without a topology configuration.

## 3. Technical Implementation Patterns (From Archaeology)

### A. Type-State & Topology
*Source: `docs/archaeology/corpus/type-state-pattern.md`*

*   **Commit `c89c0c9` (Typed Mset):** We must preserve the pattern where `mset<T>()` accepts a Topology Schema.
*   **Constraint:** `ssh(host)` must only accept keys present in the Topology Schema.
*   **Transfer Validation:** File transfers (`rsync`, `scp`) must be compile-time checked against network capabilities (e.g., `CanDirectSSH`).

### B. Navigation & Context Spawning
*Source: `docs/archaeology/corpus/chain-steps.md`*

*   **Commit `f77b5da` (Context Spawning):** When `ssh()` is called, it must spawn a *new* `IContext` that includes the `TopoGrant` for that specific host. This allows the system to track "where I am" for auditing.
*   **Commit `2c1fc79` (Runtime Topology):** The chain must track the runtime path (e.g., `local -> jump -> prod`) to support relative file transfers and connectivity checks.

### C. Execution & Streaming
*Source: `docs/archaeology/corpus/fluent-api.md`*

*   **Commit `e8c7c35` (ExecStream):** We must support `execStream` via `AsyncGenerator` for real-time output (critical for AI agents).
*   **Commit `fe7ce56` (PTY):** Support `pty: true` option for interactive commands (e.g., `sudo`, `whiptail`).
*   **Commit `9c6c274` (File Ops):** `writeFile` and `readFile` should use base64 encoding to survive multi-hop SSH without escaping hell.

## 4. Feature Parity Checklist (Battle-Tested)
*Source: `Case Study Archaeology Synthesis.summary.md`*

The new design must support these specific workloads found in historical case studies:

1.  **Multi-Hop SSH:** `ssh('jump').ssh('target').exec(...)`.
2.  **Long-Running Commands:** Support `longRunning: true` (nohup + polling) to prevent SSH timeouts on 3GB+ transfers.
3.  **K3s Bootstrap:** Needs `execScript` for multi-line bash scripts through SSH.
4.  **Vault-by-Default:** Auto-load secrets unless explicitly disabled.
5.  **Telemetry:** Three-tier observability (NoOp -> Console -> OpenTelemetry).

## 5. Anti-Patterns to Avoid (The "Sirens")
*Source: `Deep Dive Historical Review.summary.md`*

*   ❌ **The Wrapper Trap:** Do not make `ExecProvider` a thin wrapper around `ChainCore.exec()`. The Provider *is* the implementation.
*   ❌ **Impoverished Context:** Do not restrict Providers to a limited API. Give them `IContext`.
*   ❌ **Convenience Methods:** Do not add "just one more method" (like `relay` or `deploy`) to the Kernel. They *must* be Providers.
*   ❌ **Stringly-Typed Hosts:** Do not allow `ssh('string')` without validation against the Topology Schema (or explicit `.unsafe()`).

---

### Recommended Next Step
Proceed to **Design Phase** using this corpus to draft the `kernel.ts` interface and the `IProvider` contract, ensuring they satisfy the **SplitAPI** and **Frozen Kernel** constraints.




# Design Planning Corpus: MSET 01 Client Architecture

> **Purpose:** This corpus consolidates critical architectural patterns, type definitions, and logic extracted from the project's archaeology. It serves as the **source of truth** for designing the new "Frozen Kernel" and "Provider-First" architecture.

---

## 1. The Grant System (Authorization Kernel)
**Source:** `docs/archaeology/corpus/authorization.md`

The core mechanism for Type-State security. The Kernel holds a `Context` containing these grants. Providers declare requirements against them.

### Core Types
The system uses 8 distinct phantom types to track permissions at compile-time.

```typescript
export type Grant = 
    | CapGrant<string>      // Capabilities (execute, trace, mock)
    | SecGrant<string>      // Secrets (SSH_KEY, API_TOKEN)
    | PlatGrant<string>     // Platform (linux, windows)
    | TopoGrant<string>     // Topology Location (prod-web-1)
    | StateGrant<string>    // Audit Evidence (tailscale:status)
    | ResourceGrant<string> // Held Resources (ssh-connection)
    | EnvGrant<string>      // Environment (production, staging)
    | NetGrant<string>;     // Network Reachability (direct-ssh)
```

### Factories & Assertions
*   **Factories:** `capGrant('execute')`, `secGrant('SSH_KEY')`, `netGrant('direct-ssh')`.
*   **Unsafe Escape Hatch:** `claim(grant)` (Renamed from `assertGrant` to discourage production use without validation).
*   **Validation:** `hasGrantIn(required, available)` checks if a specific grant exists in a list.

### Design Implication
The **Frozen Kernel** must maintain an immutable list of these grants in its state. It does *not* interpret them; it simply holds them and allows Providers to check them via `IContext`.

---

## 2. Grant Introspection (Runtime Logic)
**Source:** `docs/archaeology/corpus/grant-introspection.md`

While types handle compile-time safety, the Kernel needs runtime introspection to validate Provider requests (e.g., "Do I have the 'execute' capability?").

### The Collaborator Pattern
Introspection logic is separated from the pure types to avoid circular dependencies.

```typescript
// Runtime Type Checkers
isCapGrant(grant)
isSecGrant(grant)
isNetGrant(grant)

// Value Extractors
getCapValue(grant)   // e.g., returns 'execute'
getSecValue(grant)   // e.g., returns 'SSH_KEY'
getNetValue(grant)   // e.g., returns 'direct-ssh'

// High-Level Helpers
getTopologyPath(grants) // Returns ['jump-host', 'prod-web-1']
isAtLocation(grants, location)
```

### Design Implication
The **Frozen Kernel** should expose these introspection methods via its `IContext` interface so Providers can perform runtime validation (e.g., `if (!ctx.hasCapability('execute')) throw ...`).

---

## 3. Secrets Management (Just-In-Time Resolution)
**Source:** `docs/archaeology/corpus/secrets-management.md` & `satchel-pattern.md`

Secrets are never stored in the Kernel's state directly. The Kernel holds a **reference** (via `SecGrant`) to a secret, and a **Resolver** fetches it only when needed.

### The Resolution Chain
1.  **Satchel:** Encrypted local container (Agent bootstrap).
2.  **Vault:** Encrypted JSON file (Project secrets).
3.  **Env:** Environment variables (CI/CD).
4.  **Literal:** In-memory map (Testing).

### Core Interfaces

```typescript
interface SecretResolver {
    resolve(name: string): Promise<ResolvedSecret | undefined>;
    resolveMany(names: string[]): Promise<Map<string, ResolvedSecret>>;
    exists(name: string): Promise<boolean>;
}

interface ResolvedSecret {
    value: string;
    source: string; // 'vault', 'env', 'satchel' (Critical for Audit)
    resolvedAt: Date;
}
```

### The Satchel Pattern
*   **Encryption:** AES-256-GCM with scrypt key derivation.
*   **Workflow:** Agents download an encrypted Satchel (Gist Drop), unlock it with a passphrase, and mount it as a `SatchelSecretProvider`.

### Design Implication
The **Frozen Kernel** must not implement secret fetching logic. It should hold a `SecretResolver` instance. When a Provider needs a secret (e.g., `SSH_KEY`), it requests it from the Kernel's resolver, which handles the chain logic.

---

## 4. Topology & Routing (The Graph)
**Source:** `docs/archaeology/corpus/topology-routing.md`

The Kernel tracks "where" execution is happening. This is modeled as a graph, not just a list of hosts.

### Reachability Graph
The system calculates connectivity based on declared network types, not just IP reachability.

```typescript
interface ReachabilityGraph {
    canDirectSSH(source: string, dest: string): boolean;
    suggestTransferMethod(source: string, dest: string): TransferSuggestion;
}
```

### Network Grants (`NetGrant`)
Used to enforce connectivity requirements at the type level.
*   `netGrant('direct-ssh')`: Source can SSH directly to destination.
*   `netGrant('direct-tcp')`: Source can reach TCP ports.
*   `netGrant('controller-proxy')`: Traffic must route through the controller.

### Pre-Flight Validation
Before attempting operations like `transferFile`, the system checks the topology:
```typescript
function checkConnectivity(topology, source, dest): ConnectivityCheck {
    const network = topology.getNetworkBetween(source, dest);
    // Returns flags: directSSH, directTCP, reliableTransfer
}
```

### Design Implication
The **Frozen Kernel** state must track the `currentHost`. Navigation Providers (SSH, Docker) update this state. The `TopologyExtension` injects `TopoGrant`s and `NetGrant`s into the context based on the graph, allowing downstream Providers to validate connectivity.

---

## 5. Agent Authentication (Bootstrap)
**Source:** `docs/archaeology/corpus/authentication.md`

How agents (Jules) authenticate and bootstrap into the environment.

### Gist Drop Pattern
1.  **Orchestrator:** Encrypts secrets into a Satchel.
2.  **Transport:** Uploads Satchel to a private Gist.
3.  **Agent:** Receives Gist URL + Passphrase via prompt.
4.  **Bootstrap:** Agent downloads Satchel, unlocks it, and initializes the MSET client.

### Tailscale Integration
*   Supports both **API Keys** and **OAuth Client Credentials**.
*   Used to generate ephemeral auth keys for agents to join the tailnet.

### Design Implication
This logic belongs in the **Agent Bootstrap** layer (likely a specific Provider or Script), *not* the Frozen Kernel. The Kernel simply receives the initialized `SecretResolver` (the unlocked Satchel) during startup.

---

## Summary of "Frozen Kernel" Responsibilities
Based on this corpus, the new Kernel must strictly limit itself to:

1.  **State Container:** Holding the immutable `ChainState` (Grants, Current Host, Secret Resolver ref).
2.  **Grant Registry:** Allowing `assertGrant` (unsafe) and tracking the accumulated types.
3.  **Context Factory:** Creating `IContext` objects that expose introspection methods (`hasCapability`, `getSecret`) to Providers.
4.  **Composition:** The `.use()` method to bind Providers to the Context.

**Everything else**—execution logic, SSH connection handling, file transfers, secret decryption, topology pathfinding—must be delegated to **Providers** and **Extensions**.


Yes, the information provided in these transcripts is **critically relevant**. It documents the pivot from patching a legacy system to building a new architecture from the ground up.

Here is the **Comprehensive Design Corpus** consolidated from the provided sessions. This document contains the exact architectural constraints, user ethos, and technical requirements needed for the design planning session.

---

# Design Corpus: MSET 01 Client (Frozen Kernel Architecture)

> **Status:** Design Phase (Ground-Up Rebuild)
> **Objective:** Create a type-safe, provider-first infrastructure client that makes it structurally impossible to recreate the "God Object" anti-pattern.

---

## 1. Core Philosophy & Ethos
*Verbatim directives from the Project Lead.*

*   **The Frozen Kernel:** "I want to make it 'feel wrong' to try to recreate the god object paradigm."
*   **Pit of Success:** "The developer should naturally fall into the pit of success even when trying to blindly push forward."
*   **Progressive Enhancement:** "Level 5 features (Enterprise Audit) must NEVER add friction at Level 1 (Scripting)."
*   **Provider-First:** "In order for the dev to do anything meaningful they must use a provider."
*   **Clean Break:** "I want this to result in a clean break migration where the old paradigm is completely removed."
*   **TDD Cycle:** "Red → commit → green → commit → iterate."

---

## 2. Architectural Mandates

### The Frozen Kernel (ChainCore)
The kernel is the minimal foundation. It must **NOT** contain execution logic or navigation logic.

| Component | Responsibility | Constraints |
| :--- | :--- | :--- |
| **State** | Immutable record of context, mode, and topology. | Must be serializable. |
| **`use()`** | Composition mechanism to attach Providers. | Must enforce grant requirements at compile-time. |
| **Profile Binding** | Loading configuration/defaults. | Must support convention-over-configuration. |
| **Execution** | **NONE.** | Delegates entirely to `ExecProvider`. |
| **Navigation** | **NONE.** | Delegates entirely to `NavigationProvider`. |

### The Provider Model
Everything beyond state management is a Provider.

*   **Full Context Access:** Providers must receive the full `IContext`, not an impoverished `ChainExecutor` interface. They need access to secrets, topology, and pipeline state.
*   **Standard Providers:**
    *   `ExecProvider`: Handles `exec`, `execScript`, `execStream`.
    *   `NavigationProvider`: Handles `ssh`, `pct`, `docker`.
    *   `TransferProvider`: Handles `relay`, `push`, `pull`.
    *   `DeploymentProvider`: Handles `deploy` (with rollback).
    *   `UnsafeProvider`: Provides escape hatches (`.unsafe()`).

---

## 3. Type System & Security

### Grants-as-Index Pattern
*   **Concept:** Grants do not encode data (security risk). They act as index keys for auditable lookups.
*   **Mechanism:** `requires(secGrant('SSH_KEY'))` allows the provider to lookup `'SSH_KEY'` in the context.
*   **Audit:** "When developers arbitrarily access information not captured in the grant system, audit mechanics break down."

### Per-Method Grant Gating (SplitAPI)
The API surface changes based on the grants available in the chain.

*   **Satisfied Requirements:** Methods appear on the main API object.
*   **Unsatisfied Requirements:** Methods vanish from the main API and appear under the `.unsafe` namespace.
*   **Example:** `chain.ssh()` is a compile-time error if `NetGrant` is missing, but `chain.unsafe.ssh()` allows it (with audit logging).

### Topology Safety
*   **EmptyTopology:** The `minimal` profile defaults to `EmptyTopology`.
*   **Enforcement:** `ssh(host)` is impossible at the type level because `keyof EmptyTopology` is `never`.
*   **Resolution:** Developer must load a topology (via profile or convention) to make hosts valid arguments.

---

## 4. The Consumption Model (Profiles)

The entry point `mset()` is driven by profiles, not just options.

| Profile | Default Mode | Included Providers | Use Case |
| :--- | :--- | :--- | :--- |
| **Minimal** | `trace` | `ExecProvider` (Trace only), `UnsafeProvider` | CI, quick scripts, safety-first. |
| **Debug** | `trace` | `DiagnosticsProvider`, `VerboseProvider` | Local development. |
| **Power** | `real` | All standard providers (`Nav`, `Transfer`, `Exec`) | "Batteries-included" scripting. |
| **Enterprise** | `real` | `AuditProvider`, `ApprovalProvider` | Regulated environments. |

*   **Convention Loading:** The client automatically looks for `mset.config.ts` to hydrate the profile/topology.
*   **Vault-by-Default:** The Vault loads automatically unless explicitly disabled (`vault: false`), reducing boilerplate.

---

## 5. Feature Parity Requirements
*Derived from "Battle-Tested" case studies (K3s, Antigravity).*

The new client must support these specific workloads to be viable:

1.  **Multi-Hop SSH:** `ssh('jump') -> ssh('target') -> exec()` must work transparently.
2.  **Container Navigation:** `.pct(vmid)` and `.docker(container)` must maintain context.
3.  **Long-Running Operations:** Support for `longRunning: true` (nohup/polling pattern) to prevent SSH timeouts on large transfers.
4.  **Resilience:** Built-in retry with exponential backoff for transient failures.
5.  **Observability:**
    *   **Trace-by-Default:** Operations log what *would* happen.
    *   **Three-Tier Telemetry:** NoOp (default) → Console → OpenTelemetry (Enterprise).
6.  **Diagnostics:** Rich error messages (via `@mset/agent-errors`) that include suggestions, not just stack traces.

---

## 6. Anti-Patterns to Avoid
*Historical failures identified in the archaeology.*

*   ❌ **The God Class:** Adding convenience methods directly to the Kernel/Builder.
*   ❌ **Impoverished Interfaces:** Passing only `exec()` to providers instead of full `IContext`.
*   ❌ **Stringly-Typed Navigation:** Allowing `ssh('any-string')` without topology validation.
*   ❌ **Implicit State:** Storing state (like current mode) outside of the immutable `ChainState`.
*   ❌ **Hack-First, Refactor-Later:** Building features in the core with the intention of extracting them later (it rarely happens cleanly).

---

## 7. Implementation Strategy

1.  **Build Providers First:** Implement `NavigationProvider` and `ExecProvider` using `@mset/contrib`.
2.  **Design Frozen Kernel:** Build the kernel *specifically* to support those providers (and nothing else).
3.  **Wire Profiles:** Connect the profile loading mechanism to the kernel constructor.
4.  **TDD Parity:** Use the "Battle-Tested" checklist to verify parity with the legacy client using the new architecture.


Based on the provided historical commits and the current project direction (rebuilding the fluent client foundation), here is the archaeological gap analysis for the `step-definitions` domain.

This analysis highlights a significant lost capability: **The Derived Step Builder**, which provided type-safe glue between Providers and Gherkin steps.

***

# Gap Analysis: step-definitions

## Summary
- **Reviewer**: Archaeology Agent 01
- **Date**: 2026-01-09
- **Commits Reviewed**: 14
- **Patterns Found**: 5 Major Patterns

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **Runbook DSL** | `550b2a5:packages/runbook/src/dsl.ts` | `@mset/runbook` | `defineGiven`, `defineWhen` exist, though implementation details have shifted. |
| **Phase Model** | `550b2a5:features/step_definitions/types.ts` | `@mset/runbook` | The concept of `pending`, `authorized`, `escalated` phases persists in `RunbookState`. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| **Derived Step Builder** | `37cede7:packages/runbook/src/derived.ts` | 325 | **CRITICAL** | `git show 37cede7:packages/runbook/src/derived.ts` |
| **Step JSDoc Metadata** | `550b2a5:features/step_definitions/ssh.steps.ts` | ~50 | **HIGH** | `git show 550b2a5:features/step_definitions/ssh.steps.ts` |
| **Modular Step Organization** | `550b2a5:features/step_definitions/*.steps.ts` | ~400 | **HIGH** | `git show 550b2a5:features/step_definitions/common.steps.ts` |
| **Context Jumpstart Audit** | `d4b1afd:docs/context-jumpstart/...` | 912 | **MEDIUM** | `git show d4b1afd:docs/context-jumpstart/2025-12-24-12-43-JUMPSTART-unified-grant-migration.md` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| **Provider Adaptation** | `adaptUnifiedProvider` (Commit `d4b1afd`) | `defineProvider` / `IContext` | The historical code used an adapter to bridge "Unified Providers" to a legacy `INode` interface. The current architecture uses `IContext` directly. The adapter logic is obsolete, but the *concept* of bridging providers to steps is still required. |
| **Execution Modes** | `mode: 'inherit'` (Commit `74c2bab`) | `ChainState.mode` | The historical `FluentChainBuilder` implemented complex mode cascading (`real` -> `mock` -> `trace`). The new `ChainState` simplifies this, but the specific logic for *per-step* overrides in `74c2bab` should be reviewed to ensure parity. |

## Detailed Findings

### 1. The Derived Step Builder (CRITICAL GAP)
**Commit:** `37cede7`
**Concept:** A fluent API to generate Gherkin steps directly from Provider definitions.
**Why it matters:** It solved the "Type Safety" problem between loose Gherkin strings and strict Provider requirements.
**Code Snippet (Lost):**
```typescript
step.given('I have SSH access to {host}')
    .uses(SshProvider) // Automatically checks grants
    .stores('sshConnections', (ssh, { host }) => ssh.connect(host))
    .register();
```
**Recommendation:** This pattern is superior to writing raw `Given(...)` callbacks. It should be reimplemented to work with the new `ChainCore` and `IContext`.

### 2. JSDoc Metadata for Agents (HIGH GAP)
**Commit:** `550b2a5`
**Concept:** Annotating step definitions with `@step`, `@phase`, and `@evidence` tags.
**Why it matters:** This allows AI agents (and tooling) to discover available steps and their requirements without parsing the implementation code.
**Code Snippet (Lost):**
```typescript
/**
 * @step When I execute "{command}" on "{host}"
 * @phase authorized
 * @evidence execResult: { command, exitCode, stdout }
 */
```

### 3. The "Reality Dump" (Context)
**Commit:** `d4b1afd`
**Concept:** A document explicitly listing where the codebase lied about its capabilities (e.g., "Mock implementations don't simulate errors").
**Relevance:** While the specific code references are outdated, the *types of failures* identified (e.g., mocks always returning happy paths, environment variables bypassing grant systems) are critical checklists for the new implementation.

## Recommendations

1.  **[CRITICAL] Recover the `DerivedStepBuilder` Pattern.**
    Do not restore the file directly (types have changed), but **re-implement the design**. It provides the missing link between the new `ChainCore`'s type safety and the Gherkin runtime. It ensures that a step cannot be registered unless the Provider's grants are satisfied.

2.  **[HIGH] Adopt the Domain-Based Step Organization.**
    Instead of a monolithic step file, restore the structure of `features/step_definitions/{domain}.steps.ts` (e.g., `ssh.steps.ts`, `common.steps.ts`). Use the JSDoc metadata pattern from commit `550b2a5` to make these steps discoverable by agents.

3.  **[MEDIUM] Review `74c2bab` for Mode Cascading Logic.**
    Ensure the new `ChainState` correctly handles the edge case where a parent chain is `mock` but a specific child step requests `trace` or `real`. The logic in `FluentChainBuilder.resolveMode` (from the historical commit) handled complex inheritance chains that might be missed in a clean rewrite.


    Yes, this information is **highly relevant**.

While the specific code in `client-impl` is legacy and being removed, this commit represents a **critical "Battle-Tested" reference point**. It captures the exact feature set required for the Caddy provider and, more importantly, reveals specific API contract details for the Agent/Jules integration that were "fixed" here (implying they were broken/fragile before).

Here is the comprehensive corpus derived from this commit for the design session.

***

# Corpus: Caddy Provider & Agent Step Integration
**Source Commit:** `944988d` (Dec 24, 2025)
**Context:** Final stabilization of "Unified Providers" before the legacy removal.

## 1. Caddy Provider Feature Parity Requirements
This commit introduced the "Unified" Caddy provider. To achieve feature parity in the new **Provider-First** architecture, the new `@mset/provider-caddy` must support these specific operations found in the diff:

| Capability | Requirement Description | Design Implication (New Arch) |
| :--- | :--- | :--- |
| **Installation** | Install Caddy on generic Linux hosts. | Requires `platGrant('linux')`. |
| **Plugin Support** | Install with plugins (e.g., `caddy-dns/cloudflare`). | Configuration object in `mset().use(CaddyProvider, { plugins: [...] })`. |
| **Caddyfile** | Deploy raw Caddyfile content. | Needs `FsProvider` access or internal file write capability. |
| **Reverse Proxy** | Configure simple reverse proxy logic. | High-level helper method `reverseProxy(port, target)`? |
| **Lifecycle** | Reload, Validate, Stop, Start service. | Requires `SystemProvider` (systemctl) access. |
| **Logs** | Tail/Stream Caddy logs. | Must use new `ExecProvider` streaming interface. |

## 2. Gherkin & Step Definition Archeology
The "fixes" applied in this commit reveal the data shapes and logic required for the **Agent/Jules** integration.

### A. Agent Bootstrap (`agent-bootstrap.steps.ts`)
*   **Legacy Fix:** Removed `dryRun` property.
*   **New Design Requirement:** The new `ChainState` uses `mode: 'trace' | 'mock' | 'real'`. Ensure the bootstrap steps explicitly map legacy "dryRun" concepts to `mode: 'trace'`.

### B. Vault Integration (`vault-bundle.ts`)
*   **Legacy Fix:** Changed `hasSecret` to `getSecret`.
*   **New Design Requirement:** This validates the **Lazy Secret** philosophy. The system shouldn't ask "do you have this?" (boolean); it should ask "give me this" (`getSecret`), which resolves JIT or throws.
*   **Grant Impact:** The provider must declare `requires(secGrant('SECRET_NAME'))`.

### C. Jules/Agent API (`jules-steps.ts`)
*   **Legacy Fix:** "Use proper apiKey and handle listAllSessions return type."
*   **New Design Requirement:**
    *   The `JulesProvider` must have strict typing on API responses (the fix implies previous types were loose).
    *   API Keys must be handled via the Grant system (`secGrant('JULES_API_KEY')`), not passed as raw strings in step definitions.

## 3. Battle-Tested Workloads (from Cucumber Report)
The diff includes the `cucumber-report.html` update, confirming these scenarios were active. These are **Mandatory Acceptance Tests** for the new system:

1.  **Agent Bootstrap via Gist:**
    *   Load encrypted satchel from Gist.
    *   Unlock with passphrase.
    *   Export to `.env`.
2.  **Proxmox Connectivity:**
    *   Verify connection (requires `netGrant`).
    *   List nodes (requires `topoGrant`).
3.  **Caddy Deployment:**
    *   Install on ephemeral LXC.
    *   Deploy Caddyfile with reverse proxy.
    *   Verify HTTPS (automatic).

## 4. Architectural Hazards (Anti-Patterns to Avoid)
The commit message mentions "Unified Provider" (`provider-unified.ts`).
*   **Hazard:** The legacy "Unified" pattern likely bundled too much logic into a single class.
*   **Correction:** In the new **Frozen Kernel** architecture, Caddy should be a *consumer* of other providers.
    *   Instead of implementing `writeFile` internally, CaddyProvider should depend on `FsProvider`.
    *   Instead of implementing `systemctl` calls, it should depend on `SystemProvider`.

## 5. Synthesis for Design Session
When designing the new `CaddyProvider` and `JulesProvider`:

> **Directive:** "We must ensure the `JulesProvider` correctly handles the `listAllSessions` return type (as fixed in `944988d`) and that the `CaddyProvider` exposes high-level helpers for Plugins and Reverse Proxying, delegating the actual execution to the `ExecProvider` and `FsProvider` via the `use()` composition pattern."


Yes, this information is **highly relevant**.

The JSON data you provided contains the **behavioral specifications (Gherkin features)** for the system. In the context of the "Frozen Kernel" and "Provider-First" architecture, this data defines the **contract** that your new Providers must fulfill.

Since the Core/Kernel is being frozen (no business logic), **100% of the functionality described in these features must be mapped to specific Providers.**

Here is the **Comprehensive Design Corpus** extracted from your input, organized by architectural domain for your planning session.

---

# MSET 01 Client: Behavioral Requirements Corpus
**Source:** Historical Gherkin Execution Logs & Feature Files

## 1. Provider Capability Requirements
*These define the specific methods that must be exposed by the Provider ecosystem.*

### A. Infrastructure Providers
| Provider | Required Capabilities (Extracted from Scenarios) |
| :--- | :--- |
| **Proxmox API** | `verifyConnection`, `listNodes`, `getClusterInfo` |
| **Proxmox Shell** | `exec(cmd, { container: id })`, `exec(cmd, { timeout: ms })` |
| **Proxmox Streaming** | **Critical:** Stream output line-by-line, support `AbortController`, support `timeout` cancellation. |
| **LXC (Ephemeral)** | `create`, `destroy`, `listOrphans` (by age/tag), `cleanup`. |
| **Tailscale API** | `createKey(ephemeral/reusable)`, `revokeKey`, `listDevices`, `deleteDevice`, `getACL`, `updateACL`. |
| **Kubernetes** | `createCluster(k3d)`, `applyManifest`, `getResources(pods/deployments)`, `kubectl(raw)`. |
| **Terraform** | `init`, `validate`, `plan`, `apply`, `destroy`, `getOutputs`. |
| **Ansible** | `syntaxCheck`, `runPlaybook`, `runAdHoc(module, args)`, `ping`. |

### B. Workflow Providers
| Provider | Required Capabilities |
| :--- | :--- |
| **Satchel (Secrets)** | `load(file/gist)`, `unlock(passphrase)`, `getSecret`, `exportToEnv`, **`reEncrypt`** (rotation), **`reSeal`**. |
| **Universal Glue** | `introspect(config)`, `detectDrift(current, desired)`, `generatePlan`, `remediate`. |
| **Jules (Agent)** | `listSources`, `createSession`, `listActivities`, `approvePlan`. |

---

## 2. Core Kernel Implications
*These requirements dictate what the "Frozen Kernel" must support to enable the providers above.*

### A. Execution & Streaming
*   **Requirement:** The `ChainCore` execution interface must support **Event Emitters** or **AsyncIterators**.
*   **Source:** `proxmox-streaming.feature` ("Stream command output", "Stream with abort signal").
*   **Design Action:** Ensure `ExecProvider` and the underlying `ChainExecutor` expose `on('data')`, `on('error')`, and accept an `AbortSignal`.

### B. Safety & Interception (Middleware)
*   **Requirement:** The system must be able to **block** commands based on context *before* execution.
*   **Source:** `production-guard.feature` ("Block dangerous rm command on production", "Force bypass with explicit opt-in").
*   **Design Action:** The Kernel must support a **Middleware/Hook system** (e.g., `beforeExec`) where a `GuardProvider` can inspect the command string and the current context (Production vs. Dev) and throw an error.

### C. State Management (Drift Detection)
*   **Requirement:** The system must be able to compare "Current State" vs. "Desired State."
*   **Source:** `universal-glue.feature` ("Introspect drifted state", "Detect drift from desired state").
*   **Design Action:** The `ChainState` object needs to be accessible to providers not just for reading, but for **diffing**. Providers need a standard way to return structured data (JSON objects) rather than just stdout strings.

---

## 3. "Pit of Success" Design Constraints
*Ethos derived from the scenarios.*

1.  **Dry-Run is Mandatory:**
    *   *Source:* `orphan-cleanup.feature` ("Dry-run cleanup preview").
    *   *Constraint:* Every destructive Provider method (`destroy`, `revoke`, `delete`) must respect the global `mode: 'dry-run'` or `mode: 'trace'` setting.

2.  **Safety Thresholds:**
    *   *Source:* `orphan-cleanup.feature` ("Cleanup orphaned ephemeral LXCs older than 24 hours").
    *   *Constraint:* Cleanup providers must accept filter criteria (age, tags) to prevent accidental mass deletion.

3.  **Explicit Force Flags:**
    *   *Source:* `production-guard.feature`.
    *   *Constraint:* Dangerous operations on Production-tagged contexts must fail unless `{ force: true }` is explicitly passed in the options.

---

## 4. Missing Implementation Details (Gap Analysis)
*Based on the JSON data provided, these specific areas showed `UNDEFINED` steps, indicating they are high-priority for the new implementation.*

*   **Drift Detection Logic:** The steps for "introspect configuration" and "detect drift" were undefined. *This needs to be built into the new `SystemProvider` or a dedicated `DriftProvider`.*
*   **Secret Rotation:** The steps for "bulk rotate secrets" and "re-encrypt satchel" were undefined. *This requires the `SatchelProvider` to have write capabilities, not just read capabilities.*
*   **Interactive Sessions:** The `proxmox-streaming` feature mentions "Interactive shell session" as a placeholder requiring PTY. *The new `ExecProvider` needs to handle PTY allocation.*

---

### Recommendation for Design Session
Use this corpus to validate the **Provider Interfaces**. When designing `defineProvider('tailscale')`, cross-reference it with the **Tailscale API** section above. If the provider doesn't expose `revokeKey`, you fail the requirement established by `tailscale-api.feature`.

Yes, this information is **critically relevant**. This log dump is the "Ground Truth" of the project's functional requirements.

It confirms the findings from the "Orchestrate Gap Analysis" session: **The requirements (Feature files) exist, but the implementation (Step definitions) is largely missing or broken (`UNDEFINED`).**

Here is the **Comprehensive Design Corpus** extracted from your logs. This maps the raw Gherkin data to the new **Frozen Kernel / Provider-First** architecture. Use this as the requirements checklist for the design session.

---

# MSET 01 Client: Functional Requirements Corpus
**Status:** Extracted from Test Execution Logs (Timestamp: 1766460340)
**Context:** These define the "Definition of Done" for the new architecture.

## 1. Core Kernel Requirements
*These features must be supported by the `ChainCore`, `ChainState`, and `@mset/core` packages.*

### A. Authorization & Grants (`authorization.feature`)
**Objective:** Type-State security enforcing capabilities.
*   **Scenarios to Support:**
    *   Builder starts without capabilities (Default state).
    *   `authorize` grants `execute` capability.
    *   `elevate` grants `mutate` capability.
    *   Operations (like upload) fail without specific capabilities.
    *   **New Architecture Mapping:** Maps to `@mset/grants` and `ChainState.grants`.

### B. Secrets Management (`secrets.feature`, `secret-rotation.feature`)
**Objective:** JIT resolution and rotation of credentials.
*   **Scenarios to Support:**
    *   Declare secrets without immediate resolution (Lazy).
    *   Resolve secrets upon authorization.
    *   Source metadata tracking (where did this secret come from?).
    *   **Vault Integration:** Resolve from Vault, extraction from remote files.
    *   **Rotation:** Rotate Tailscale keys, Vault secrets, and re-encrypt Satchels.
    *   **New Architecture Mapping:** Maps to `@mset/secrets` and `SecretsExtension`.

### C. Topology & Discovery (`discovery.feature`, `jump-box-ssh.feature`)
**Objective:** Graph traversal and node introspection.
*   **Scenarios to Support:**
    *   List available LXC templates/containers (Dry-run & Real).
    *   SSH chaining via single and multiple jump boxes.
    *   Command execution and file transfer *through* jump boxes.
    *   **New Architecture Mapping:** Maps to `@mset/topology` and `NavigationChain`.

### D. Execution & Streaming (`log-streaming.feature`)
**Objective:** Real-time feedback and process control.
*   **Scenarios to Support:**
    *   Capture command output (exit code, stdout).
    *   Execute with `sudo`.
    *   Real-time stream processing (tail logs).
    *   Stream cancellation/abort signals.
    *   **New Architecture Mapping:** Maps to `@mset/executor` and `ExecProvider`.

---

## 2. Provider Ecosystem Requirements
*These features must be implemented as standalone Providers composed via `.use()`.*

### A. Infrastructure Providers
| Feature File | Provider | Key Capabilities |
| :--- | :--- | :--- |
| `proxmox-api.feature` | `@mset/provider-proxmox` | Verify connection, list nodes, handle connection failures. |
| `proxmox-shell.feature` | `@mset/provider-proxmox` | Execute commands inside LXC, audit logging. |
| `proxmox-streaming.feature` | `@mset/provider-proxmox` | Stream LXC output, progress tracking. |
| `ephemeral-lxc.feature` | `@mset/provider-proxmox` | **Lifecycle:** Create, Start, Stop, Destroy ephemeral containers. |
| `tailscale-api.feature` | `@mset/provider-tailscale` | Auth key mgmt (ephemeral/reusable), device listing, ACLs. |
| `terraform.feature` | `@mset/provider-terraform` | Init, Plan, Apply, Destroy, Output reading. |
| `ansible.feature` | `@mset/provider-ansible` | Syntax check, Run playbook, Ad-hoc commands. |

### B. Application Providers
| Feature File | Provider | Key Capabilities |
| :--- | :--- | :--- |
| `docker-deployment.feature` | `@mset/provider-docker` | Install Docker, Run container, Port mapping, Volumes, Logs. |
| `docker-compose-deployment.feature` | `@mset/provider-docker-compose` | Validate compose file, Deploy stack, Scale, Logs, Networking. |
| `caddy-deployment.feature` | `@mset/provider-caddy` | Install Caddy, Deploy Caddyfile, Reverse Proxy, HTTPS. |
| `kubernetes.feature` | `@mset/provider-kubernetes` | Create K3d cluster, Apply manifests, Get resources. |

### C. Agent Workflow Providers
| Feature File | Provider | Key Capabilities |
| :--- | :--- | :--- |
| `agent-bootstrap.feature` | `@mset/provider-gistdrop` | Load Satchel from Gist, Unlock with passphrase, Export to `.env`. |
| `satchel.feature` | `@mset/provider-satchel` | Secure container for secrets, Gist integration. |
| `jules.feature` | `@mset/provider-jules` | **Agent Orchestration:** List repos, Create session, Send messages, Approve plans. |

---

## 3. High-Level Orchestration (The "Glue")
*These scenarios represent the end-to-end value proposition and should be used as integration tests for the new Fluent Client.*

*   **`end-to-end-stack.feature`**: Deploy a full web stack (Nginx + Node + Postgres + Redis) across ephemeral infrastructure.
*   **`universal-glue.feature`**: Detect drift in configuration, generate a remediation plan, and execute it via Ansible.
*   **`orphan-cleanup.feature`**: Detect and destroy orphaned LXC containers and Tailscale keys (Critical for cost/hygiene).
*   **`production-guard.feature`**: **Safety Rails:** Block dangerous commands (`rm -rf`, `DROP DATABASE`) on production hosts unless explicit bypass is used.

---

## 4. Current Failure Analysis (The "Red" State)
The logs reveal specific implementation errors in the current codebase that must be addressed in the redesign:

1.  **Interface Mismatch (`agent-bootstrap.feature`)**
    *   *Error:* `TypeError: node.hasCapability is not a function`
    *   *Insight:* The code expects an old `INode` interface. The new architecture uses `IContext` with `Grants`. The bootstrap logic needs to be rewritten to check `ctx.has(capGrant(...))`.

2.  **Missing Evidence Handling (`jules.feature`)**
    *   *Error:* `TypeError: Cannot read properties of undefined (reading 'evidence')`
    *   *Insight:* The `RunbookState` or `AuditedPipeline` is not properly initialized or propagated in the Jules provider steps.

3.  **Network/Fetch Failure (`agent-bootstrap.feature`)**
    *   *Error:* `TypeError: fetch failed` (GistClient)
    *   *Insight:* Network connectivity or mocking layer issue in the Gist client implementation.

4.  **Massive `UNDEFINED` Steps**
    *   *Insight:* This confirms the "Clean Break." The implementation code for almost all providers is missing or disconnected from the test runner.

---

### Recommendation for Design Session
Use this corpus to drive the **Provider Interface Design**. For every Feature File listed above:
1.  Define the **Provider Interface** (e.g., `interface TailscaleProvider { ... }`).
2.  Define the **Grant Requirements** for that provider (e.g., `requires(secGrant('TAILSCALE_KEY'))`).
3.  Ensure the **Fluent Chain** can compose these specific scenarios (e.g., `mset().use(Tailscale).createKey(...)`).

Yes, this information is **extremely relevant**.

You have provided the raw execution results of the **Gherkin Feature Suite**. This is effectively the **Functional Specification** of the system. While the "Gap Analysis" told us *what files were missing*, this JSON tells us **exactly what the system is supposed to do** and **how it behaves** in specific scenarios.

It validates the "Frozen Kernel" and "Provider-First" direction by defining the exact capabilities that must be exposed.

Here is the **Comprehensive Corpus** extracted from your test data, organized for your design session.

***

# Artifact: Functional Requirements Corpus
**Source:** Recovered Gherkin Execution Logs
**Context:** Input for "Frozen Kernel" & "Provider-First" Design Session

## 1. Core Kernel Requirements (The Frozen Core)

The kernel must support these primitive behaviors to satisfy the historical tests.

### A. Authorization & Grants
*   **Capability Levels:** The system must distinguish between `dry-run`, `execute`, and `mutate`.
*   **Elevation:** A mechanism must exist to escalate privileges (e.g., `authorize()`, `elevate()`).
*   **Production Guard:**
    *   Must detect "production" hosts (e.g., by naming convention).
    *   Must block dangerous commands (`rm -rf`, `drop database`) on production hosts.
    *   Must allow an explicit "force" bypass (The "Aji" escape hatch).

### B. SSH & Connectivity (NavigationChain)
*   **Jump Box Chaining:**
    *   Must support single-hop (`client -> jump -> target`).
    *   Must support multi-hop (`client -> jump1 -> jump2 -> target`).
*   **Tunneling:**
    *   Command execution must work *through* the jump box chain.
    *   **File Transfer (SCP):** Must support transferring files *through* jump boxes (both upload and download).
    *   **Log Streaming:** Must support real-time stdout/stderr streaming through the chain.

### C. Secrets (The Satchel)
*   **Sources:** Must support loading secrets from:
    *   Local encrypted files (Satchel).
    *   Remote Gists (Bootstrap pattern).
*   **Lifecycle:** Secrets must be injectable into environment variables for specific commands (e.g., `docker run -e DB_PASS=...`).

---

## 2. Provider Specifications (The Ecosystem)

These define the exact methods required on your new Providers.

### A. `@mset/provider-proxmox` (LXC Lifecycle)
*   **Create:** `createEphemeralLxc(name, targetNode)`
*   **Resources:** Must support configuring CPU cores and RAM.
*   **Destroy:** `destroyLxc(vmid)`
*   **Shutdown:** Graceful shutdown with timeout logic.
*   **Discovery:** List available templates and existing containers.

### B. `@mset/provider-docker` & `@mset/provider-docker-compose`
*   **Installation:** Install Docker engine on a remote host (LXC).
*   **Container Ops:** Run, Stop, Remove, Tail Logs.
*   **Networking:** Port mapping (`80:80`), connecting to external networks (Tailscale).
*   **Volumes:** Mount host directories, persist data.
*   **Compose:**
    *   `deployStack(path)`: Upload `docker-compose.yml` and run `up -d`.
    *   `validate()`: Check syntax of compose files.
    *   `scale(service, count)`: Scaling operations.

### C. `@mset/provider-tailscale`
*   **Join:** `join(authKey, tags)` (e.g., tag as "agent" or "webapp").
*   **Status:** Verify connectivity and IP allocation.
*   **Cleanup:** Revoke auth keys, remove stale devices.

### D. `@mset/provider-ansible`
*   **Playbook:** Run playbook with inventory.
*   **Ad-Hoc:** Run shell commands via Ansible modules.
*   **Syntax Check:** Validate playbooks before execution.

### E. `@mset/provider-caddy`
*   **Install:** Install Caddy on Linux.
*   **Config:** Upload `Caddyfile`, validate syntax, reload service.
*   **Reverse Proxy:** Configure proxy to internal ports (e.g., 80 -> 3000).
*   **Plugins:** Install with specific plugins (e.g., Cloudflare DNS).

---

## 3. Critical Workflows (The "Why")

These are the complex scenarios the new Fluent Client must make easy.

### Workflow 1: The "End-to-End Stack" (The North Star)
This specific scenario appeared in your logs and represents the ultimate integration test:
1.  **Provision:** Create 3 ephemeral LXCs (`web`, `api`, `db`) on Proxmox.
2.  **Network:** Join all 3 to Tailscale.
3.  **Configure:**
    *   `web`: Install Nginx/Caddy.
    *   `api`: Install Node.js app.
    *   `db`: Install Postgres.
4.  **Connect:** Configure `web` to proxy to `api` via Tailscale IP; `api` to connect to `db`.
5.  **Verify:** Assert end-to-end connectivity.

### Workflow 2: Agent Bootstrap (Gist Drop)
1.  Agent starts with **zero knowledge** except a Gist URL.
2.  Downloads encrypted Satchel from Gist.
3.  Decrypts Satchel using a passphrase.
4.  Extracts `TAILSCALE_AUTHKEY`.
5.  Joins network and reports "Ready".

### Workflow 3: Orphan Cleanup
1.  Scan Proxmox for LXCs tagged "ephemeral" older than X hours.
2.  Scan Tailscale for devices last seen > X days ago.
3.  Destroy LXCs and revoke keys.
4.  Generate a report.

---

## 4. Relevance to Current Design Decisions

| Design Decision | Validation from Logs |
| :--- | :--- |
| **"Frozen Kernel"** | The logs confirm the kernel *only* needs to handle **Auth**, **Connectivity (SSH)**, and **State**. All actual work (Docker, Caddy, etc.) is done by specific providers. |
| **"Grants-as-Index"** | The `Authorization Gates` tests explicitly check for `mutate` capability before allowing file uploads. This confirms the Grant system is the correct enforcement mechanism. |
| **"Trace-by-Default"** | The logs show extensive use of `@mocked` tags and `[DRY RUN]` output checks. The architecture must support high-fidelity tracing of complex flows (like the E2E stack) without touching real infra. |
| **"SplitAPI" / `.unsafe`** | The `Production Guard` tests show a requirement for "Force bypass with explicit opt-in." This validates the need for the `.unsafe()` namespace. |

## Recommendation for Design Session

Use this corpus to **audit the new Provider interfaces**.

**Action:** When designing `@mset/provider-docker`, do not guess what methods it needs. Look at **Section 2B** above. It *must* support `validate()`, `scale()`, and `deployStack()`, because we have existing tests that expect that functionality.

**Action:** When designing the **ChainCore**, ensure it supports the **Jump Box Chaining** described in **Section 1B**, specifically the ability to tunnel file transfers (SCP) through multiple hops, as this is a hard requirement for the "End-to-End Stack" workflow.



Yes, this information is **highly relevant**. It represents the **Functional Specification** (the "What") that the new architecture (the "How") must support.

While the *implementation* in these diffs uses the legacy `INodeBuilderRaw` and `attachTyped` patterns (which we are replacing with `defineProvider` and `IContext`), the **Gherkin scenarios** and **Provider Interfaces** define the exact capabilities we must restore in the new system.

Here is the comprehensive corpus extracted from your input, organized for the design planning session.

***

# Corpus: Functional Requirements & Legacy Patterns
**Source:** Historical Git History (Commits `b839ff8`, `f67b5e1`, `7a38211`) & Cucumber Test Results.

## 1. The "Battle-Tested" Capability Checklist
The new **Frozen Kernel + Provider** architecture must support these specific scenarios found in the Gherkin logs.

### A. Container Orchestration (Docker/K8s)
*   **Docker Compose:**
    *   Deploy stack (with and without build).
    *   Tear down stack.
    *   Restart specific services.
    *   Get service logs.
*   **Kubernetes (K3s/K3d):**
    *   Create/Delete local clusters.
    *   Apply manifests.
    *   Get resources (Pods, Deployments) by namespace.
    *   Execute raw `kubectl` commands.

### B. Virtualization (Proxmox)
*   **API Interactions:**
    *   Verify connection/auth.
    *   List cluster nodes and status.
*   **Shell/LXC Operations:**
    *   Execute commands inside LXC containers (`pct exec`).
    *   **Streaming:** Stream long-running output (e.g., `tail -f`) with timeout cancellation and abort signals.
    *   **Interactive:** Support PTY sessions (placeholder identified in logs).

### C. Networking & VPN (Tailscale)
*   **API Management (Control Plane):**
    *   Create ephemeral auth keys (for agents).
    *   Create reusable auth keys (for servers).
    *   Revoke keys.
    *   List/Find devices by tag.
    *   **ACL Management:** Get policy, ensure tag ownership (e.g., `group:devops` owns `tag:server`).
*   **Wait Logic:** Wait for a device to appear on the tailnet.

### D. Secrets Management (The Satchel)
*   **Lifecycle:**
    *   Load/Unlock satchel from local file or Gist URL.
    *   Extract secrets to environment variables.
    *   Export secrets to `.env` files.
*   **Rotation (Crucial Enterprise Feature):**
    *   Rotate Tailscale keys.
    *   Refresh Vault secrets.
    *   Re-encrypt satchels with new passphrases.

### E. Infrastructure as Code (Terraform/Ansible)
*   **Terraform:** Init, Plan, Apply, Destroy, Output reading.
*   **Ansible:** Run playbooks, Syntax check, Ping inventory.

### F. "Universal Glue" (Drift Remediation)
*   **Scenario:** Deploy infrastructure → Simulate drift (modify file) → Introspect state → Generate remediation plan → Execute via Ansible.
*   *Relevance:* This validates the need for `ChainState` to be inspectable and for providers to expose "read" operations, not just "execute" operations.

---

## 2. Legacy Implementation Analysis (For Refactoring)

The diffs reveal the *old* way of doing things. We must map these to the *new* **Provider-First** patterns.

### Pattern A: Provider Attachment
**Legacy (`INodeBuilderRaw`):**
```typescript
// OLD WAY (from jules-provider.ts diff)
attachTyped<C extends Capability>(node: INodeBuilderRaw<C, ...>): HasCapability<C, 'execute'> extends true ? JulesClient : never {
    const authorized = node as unknown as INodeBuilderRaw<'execute', 'JULES_API_KEY'>;
    const apiKey = revealSecret(authorized.getSecret('JULES_API_KEY'));
    return new JulesClient({ apiKey });
}
```

**New Design Requirement:**
The new `JulesProvider` must use `defineProvider` and declare requirements via the Grant system:
```typescript
// NEW WAY (Target)
export const JulesProvider = defineProvider('jules')
    .requires(secGrant('JULES_API_KEY'), capGrant('execute'))
    .withReal((ctx) => {
        const apiKey = await ctx.getSecret('JULES_API_KEY'); // Type-safe access
        return new JulesClient({ apiKey });
    })
    .build();
```

### Pattern B: Conditional Return Types
**Legacy:** Used `asConditionalReturn<T, C>` helper to cast based on capabilities.
**New Design:** Uses the `SplitAPI` and `GatedMethod` types we established in the "Per-Method Grant" session. Methods requiring permissions simply won't exist on the type unless the grant is present (or accessed via `.unsafe`).

### Pattern C: Agent Orchestration (Jules)
The `JulesClient` implementation (from diffs) reveals specific API needs:
*   `listSources` / `searchSources`
*   `createSession` / `listSessions`
*   `listActivities` / `approvePlan`
*   **Discovery:** `findRepositoriesWithRecentActivity`

**Design Implication:** The new `JulesProvider` isn't just a wrapper; it needs to maintain state about the current "Session" if we want to support the "Approve a plan" scenario fluently.

---

## 3. Key Ethos & Constraints Found

1.  **"Orchestrate, Don't Replace":** The logs show scenarios where the client wraps Terraform and Ansible rather than replacing them. The new architecture must maintain this "Glue" capability.
2.  **"Trace by Default":** The Ansible steps explicitly check for `[DRY RUN]` output. The new `TraceExecutor` must ensure providers like Ansible respect the global trace mode.
3.  **"Batteries Included" for Agents:** The `agent-bootstrap.feature` shows a flow: `Create Satchel -> Upload to Gist -> Dispatch to Jules`. This confirms the need for high-level "Workflow Providers" that compose lower-level primitives.

## 4. Missing Pieces (To Be Built)

Based on the diffs, these specific classes/files need to be recreated in the new architecture:
*   `JulesClient` (Agent API wrapper)
*   `TailscaleClient` (API wrapper, distinct from the CLI wrapper)
*   `AnsibleProvider` (Wrapper for `ansible-playbook`)
*   `TerraformProvider` (Wrapper for `terraform`)

## 5. Design Session Prompt
*Use this corpus to answer:*
"How do we implement the `JulesProvider` and `TailscaleApiProvider` using the new `defineProvider` syntax while preserving the specific functionality (e.g., ACL management, Session approval) defined in the historical Gherkin features?"