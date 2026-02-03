# Gap Evaluation Framework

**Purpose**: Prioritize recovered gaps by foundational value to the 01 Client ecosystem  
**Criteria**: Focus on core library concerns, ergonomics, and "batteries included" capabilities  
**Deprioritized**: Specific providers (implementation details easily rebuilt from scratch)

---

## Evaluation Criteria

### Tier 1: Core Foundation (High Priority)
Features that benefit **every developer** using or contributing to 01 Client:
- Type system enhancements
- Auditing and compliance infrastructure
- State management patterns
- Execution model improvements
- Developer ergonomics (reduce boilerplate, prevent errors)

### Tier 2: Ecosystem Enablers (Medium Priority)
Features that enable **classes of use cases**:
- Authentication/authorization patterns
- Runbook/Gherkin infrastructure
- Testing infrastructure
- CLI and tooling

### Tier 3: Provider-Specific (Lower Priority)
Specific tool integrations (implementation details):
- Individual API clients (Jules, GitHub, etc.)
- Provider-specific implementations
- Can be rebuilt from scratch without losing nuance

---

## Gap Evaluation Matrix

### CORRECTED After Deep Inspection (2025-12-31)

Many items previously marked as gaps are **actually implemented**:

### ✅ IMPLEMENTED (Remove from Gaps)

| Item | Location | Status |
|------|----------|--------|
| **SecretResolver** | `@mset/secrets` exports `SecretResolver`, `ResolvedSecret`, `createResolverFromProvider` | ✅ |
| **SatchelSecretProvider** | `@mset/secrets` exports `SatchelSecretProvider` | ✅ |
| **VaultSecretProvider** | `@mset/secrets` exports `VaultSecretProvider`, `VaultCrypto` | ✅ |
| **Handler Registry** | `@mset/executor` exports `ExecutionHandlerRegistry`, `handlerRegistry` | ✅ |
| **TopologyGraph** | `@mset/topology` exports `TopologyGraph` with BFS pathfinding | ✅ |
| **Cast-free spawn** | `@mset/spawn` exports `SpawnBuilder`, `spawnWith`, `spawnContext` | ✅ |
| **Extension Registry** | `@mset/extension-registry` exports `registerExtension`, `listExtensions` | ✅ |
| **Handler decomposition** | `@mset/executor` has `SshExecutionHandler`, `LxcExecutionHandler`, etc. | ✅ |

---

### 🔴 TRUE GAPS (Confirmed Missing - Priority Order)

| Gap | Category | Value Proposition | Recovery Priority |
|-----|----------|------------------|-------------------|
| **StateGrant Auditing (AuditedPipeline)** | Core | Compile-time state deps, compliance | **P1** |
| **TypeSafeProviderFactory / defineProvider** | Core | Ergonomic provider authorship | **P1** |
| **IContextExtension** | Core | Pluggable context features | **P2** |
| **Bridge Pattern (Step DSL)** | Runbook | Non-technical authorship | **P2** |
| **Typed Gherkin Phases 1-4** | Runbook | Structured execution | **P2** |
| **RunbookState with evidence** | Runbook | Automatic audit trails | **P2** |
| **Auto-mock strategy** | Testing | Reduce test boilerplate | **P3** |
| **execStream** | Streaming | Real-time output for AI agents | **P3** |

---

### ⚪ DEPRIORITIZED (Provider-Specific / Easily Rebuilt)

| Gap | Category | Reason to Deprioritize |
|-----|----------|----------------------|
| **Jules API client** | Provider | API wrapper, no nuance lost |
| **Gist Drop bootstrap** | Tooling | Simple pattern, easily rebuilt |
| **Tailscale OAuth** | Auth | Standard OAuth, no novel patterns |

---

## Updated Recovery Plan

### Phase 1: Type Safety Foundation (HIGH PRIORITY)

Focus on **ergonomics for provider authors**:

1. **TypeSafeProviderFactory / defineProvider pattern**
   - Commits: `24421bed`, `e4fecdb0`
   - Value: Every provider author benefits
   - Check if `@mset/provider-core` has this

2. **IContextExtension pattern** (if not already in extension-registry)
   - Commit: `13351e24`
   - Check: Does extension-registry provide context extension?

### Phase 2: Auditing & Compliance (HIGH PRIORITY)

The main gap that could provide enterprise value:

3. **StateGrant Auditing (AuditedPipeline)**
   - Design doc: `auditable-state-propagation.md`
   - Recovery doc: `stategrant-auditing-recovery.md`
   - This is the **primary gap** - full implementation guide available

### Phase 3: Runbook Infrastructure (MEDIUM PRIORITY)

If non-technical runbook authorship is a goal:

4. **Bridge Pattern (Step DSL)**
   - Design doc: `code-first-vs-runbook-first.md`
   - Provides: `defineWhen`, `defineGiven`, `defineThen`
   - Automatic evidence capture

5. **Typed Gherkin Phases + RunbookState**
   - Enables phase validation (setup → authorized → active → verify)
   - Evidence tracking

### Phase 4: Testing/Streaming (LOWER PRIORITY)

6. **Auto-mock strategy** - Nice-to-have for testing DX
7. **execStream** - Only if AI agent streaming is priority

---

## Recommended Recovery Order

### Phase 1: Type Safety Foundation (Week 1-2)
These form the foundation for safe provider and context authorship:

1. **TypeSafeProviderFactory** + **defineProvider pattern**
   - Commit: `24421bed` (Type-Safe Provider Factory pattern)
   - Value: Every provider author benefits

2. **IContextExtension**
   - Commit: `13351e24` (pluggable features R-OPT-05)
   - Value: Enables opt-in architecture expansion

### Phase 2: Auditing & Compliance (Week 2-3)
These enable enterprise adoption:

3. **StateGrant Auditing (AuditedPipeline)**
   - Design doc: `auditable-state-propagation.md`
   - Value: Compile-time state tracking, compliance

4. **Handler Registry** (if still needed)
   - Commit: `c017ee6a`
   - Value: Modular executor architecture

### Phase 3: Runbook Infrastructure (Week 3-4)
These enable non-technical runbook authorship:

5. **Bridge Pattern (Step DSL)**
   - Design doc: `code-first-vs-runbook-first.md`
   - Recovery doc: `bridge-pattern-step-dsl-recovery.md`
   - Value: defineWhen/defineGiven/defineThen

6. **Typed Gherkin Phases + RunbookState**
   - Commits: `648c917e`, `7affce92`, `4c218bef`
   - Value: Structured execution, automatic evidence

### Phase 4: Testing Infrastructure (Week 4-5)

7. **Auto-mock strategy**
   - Commit: `d62c8253`
   - Value: Reduces test boilerplate

8. **execStream** (if AI agent use cases are priority)
   - Commit: `b2971ada`
   - Value: Real-time output for agents

---

## Questions to Answer for ⚠️ EVALUATE Items

Before recovering these, investigate current implementation:

1. **IContextExtension**: Does current extension-registry package provide this? Check `packages/tooling/extension-registry/`

2. **Handler Registry**: Is executor already modular enough? Check `packages/core/executor/`

3. **SecretResolver / SatchelSecretProvider**: Does current secrets package cover this? Check `packages/core/secrets/`

4. **TopologyGraph**: Does current topology package have algorithms? Check `packages/core/topology/`

5. **Multi-hop spawning**: Does current spawn package support this? Check `packages/tooling/spawn/`

6. **Ephemeral state machine**: Is this addressed by current test patterns?

---

## Commits for Deep Dive

```bash
# Type Safety Foundation
git show 24421bed  # Type-Safe Provider Factory
git show 13351e24  # IContextExtension

# Auditing
git show 96c6621a  # R-AUDIT-02, R-AUDIT-04

# Runbook Infrastructure  
git show 648c917e  # Typed Gherkin Phases 1-3
git show 7affce92  # Phase 4 pre-flight
git show 4c218bef  # RunbookState with evidence

# Testing
git show d62c8253  # Auto-mock strategy
git show b2971ada  # execStream
```

---

*Created: 2025-12-31*
