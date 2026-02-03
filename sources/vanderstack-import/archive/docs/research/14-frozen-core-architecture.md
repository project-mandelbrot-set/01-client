# Research: Frozen Core Architecture

**Date**: 2025-12-30  
**Contributors**: Multi-agent architectural review  
**Status**: Discussion document  

---

## Vision Statement

> **The Core becomes the Kernel.** It stabilizes and stops moving. Innovation moves to User Space (`contrib` and `extension-kit`).

The goal is to reach a state where `packages/core/*` never needs to change again. All extension, customization, and new capabilities are achieved through well-defined facades without touching core internals.

---

## Current State Assessment

### Core Packages

| Package | Role | Current Stability |
|---------|------|-------------------|
| `@mset/grants` | Permission primitives | ✅ Stable - pure types |
| `@mset/context` | Execution environment | ✅ Stable - extensions handle variation |
| `@mset/executor` | Command execution | ⚠️ Handler registry extensible, types may evolve |
| `@mset/topology` | Graph structure | ✅ Stable |
| `@mset/types` | Module augmentation socket | ✅ Designed for extension |
| `@mset/spawn` | Context creation helpers | ⚠️ Not exposed via facade |
| `@mset/secrets` | Secret resolution chain | ✅ Interface-based (extensible) |

### Existing Facade

`@mset/contrib` currently exposes:
- `defineProvider`, `ProviderBuilder`
- Grant factories (`capGrant`, `secGrant`, etc.)
- Local execution (`localExec`, `localExecOrThrow`)
- Remote execution (`execCommand`)
- Handler registration (`handlerRegistry`, `IExecutionHandler`)
- Type augmentation socket (`NodeTypes`, `ConnectionMethods`, etc.)

---

## The "Leakage" Debate

### Agent A's Position (External Reviewer)

> "Advanced providers are 'leaking' and importing from core packages to get specific functionality that isn't yet exposed via `@mset/contrib`."

**Evidence cited:**
```typescript
// provider-caddy
import { getExecutor, executeCommand } from '@mset/context/executor';

// provider-proxmox
import type { IContext } from '@mset/context';
import { getExecutor } from '@mset/context/executor';

// provider-ssh
import { spawnWith } from '@mset/spawn';
```

**Proposed solution:** Expand facades to re-export all needed pieces.

### Agent B's Position (Session Reviewer)

> "The 'leakage' framing may be overstated. Verify empirically before restructuring."

**Counter-evidence from audit:**
```bash
# Actual violations found in current codebase (provider src files):
packages/providers/provider-proxmox/src/real.ts:9:import type { Grant, SecGrant } from '@mset/grants';
packages/providers/provider-registry/src/registry.ts:8:import type { Grant } from '@mset/grants';
packages/providers/provider-ssh/src/types.ts:10:import type { Grant, TopoGrant, ResourceGrant, CapGrant } from '@mset/grants';
```

**Observations:**
1. These are **type imports** (not runtime), in `types.ts` files
2. ESLint rule already exists and shows **no errors** on `pnpm lint`
3. The cited examples (`getExecutor` in caddy/proxmox) may be from a different branch state

**Proposed approach:** Verify first, then decide. Don't aggressively expand facade without evidence.

### Synthesis

Both perspectives agree on the **goal** (frozen core, contrib facades). They differ on:

| Question | Agent A | Agent B |
|----------|---------|---------|
| Is leakage happening now? | Yes, significantly | Minimal, mostly type imports |
| Should we expand contrib? | Yes, immediately | Verify first |
| Single facade or tiered? | Single expanded contrib | Tiered: `contrib` + `contrib-advanced` |

---

## Proposed Architecture: Two-Tier Facades

**Final Decision**: Use `@mset/contrib` (standard) + `@mset/contrib-core` (advanced)

The naming `contrib-core` was chosen because:
1. **Parallel structure** — Both start with `contrib`, clearly a family
2. **Intent signal** — "core" implies "you're touching deeper layers"
3. **Warning embedded** — Developers seeing "core" in the name will intuit "be careful here"
4. **Discoverability** — Searching for "contrib" finds both packages

### Tier 1: `@mset/contrib` (Standard Facade)

**Target Audience:** Tool Integrators (90% of contributors)

**Goal:** "I want to wrap a CLI tool (Terraform, Ansible, Helm) so it can be used in a chain."

**Capabilities:**
- Provider building (`defineProvider`)
- Grant factories (`capGrant`, `secGrant`, etc.)
- Local execution (`localExec`, `localExecOrThrow`)
- Remote execution (`execCommand`)
- Handler registration (`handlerRegistry`, `IExecutionHandler`)
- Type augmentation

**Status:** ✅ Mostly complete

---

### Tier 2: `@mset/contrib-advanced` or `@mset/extension-kit` (Advanced Facade)

**Target Audience:** System Architects & Core Extenders

**Goal:** "I want to change *how* the system works (new topology logic, custom execution strategies, deep telemetry)."

**Status:** ❌ Currently missing; these users import directly from `@mset/*` packages

#### Required Exports

| Category | Exports | Use Case |
|----------|---------|----------|
| **Context Lifecycle** | `IContextExtension`, `Observer` | Chaos Monkey, Cost Estimator, Custom Telemetry |
| **Context Spawning** | `spawnWith`, `SpawnBuilder` | SSH jumpbox, Tailscale gateway |
| **Full Context Type** | `IContext`, `SpawnOptions` | Advanced providers manipulating context |
| **Execution Pipeline** | `IExecutor`, `registerExecutor` | Custom executors (WebSocket, Kubernetes API) |
| **Secret Backend** | `ISecretProvider`, `SecretResolution` | Vault, AWS Secrets Manager, HashiCorp backends |
| **Topology Internals** | `TopologyGraph`, `GraphPath`, `createTopologyGraph` | Least-cost routing, custom graph algorithms |
| **Grant Introspection** | `getCapabilities`, `getSecrets`, `isAtLocation` | Policy engines, guards |
| **Audit Types** | `AuditEvent`, `AuditAction` | Custom audit backends, compliance logging |

---

## Verification Tests: "Can Core Be Frozen?"

To declare core "Finished," these scenarios must be achievable using **only** facade packages:

### Test 1: Custom Transport
> Can I build a `WebSocketProvider` that executes commands over a WS socket instead of SSH?

**Requirements:**
- `IExecutionHandler` + `handlerRegistry` (in contrib)
- Possibly `IContext` for connection state management

**Verdict:** Should work with `contrib-advanced`

### Test 2: Policy Engine
> Can I build an extension that checks an OPA server before every `exec`?

**Requirements:**
- `IContextExtension.beforeUse`
- Ability to wrap/intercept executor

**Verdict:** Requires `IContextExtension` in `contrib-advanced`

### Test 3: State Backend
> Can I replace the in-memory `TopologyGraph` with a Redis-backed graph?

**Requirements:**
- `TopologyGraph` as interface, not implementation
- Registration mechanism for alternative implementations

**Verdict:** May require additional abstraction in core first

### Test 4: Secret Backend
> Can I add a custom secret provider (AWS Secrets Manager)?

**Requirements:**
- `ISecretProvider` interface
- Registration with `SecretsExtension`

**Verdict:** Should work if `ISecretProvider` exposed via `contrib-advanced`

---

## Contract for Frozen Core

### Invariants That Must Hold

1. **All extension points are interface-based**
   - ✅ Extensions, handlers, providers use interfaces
   - ⚠️ Some audit types still hardcoded unions

2. **All types are augmentable**
   - ✅ `@mset/types` provides module augmentation socket
   - ⚠️ Audit event types may need migration

3. **No hardcoded unions in core**
   - ✅ `ExecutionMode` migrated to `@mset/types`
   - ⚠️ `AuditAction`, `EvidenceEventType` still closed

4. **All lifecycle hooks exposed**
   - ✅ `IContextExtension` has `onSpawn`, `beforeUse`, `onSecretResolve`
   - Verify completeness

### Success Criteria

Core is "frozen" when:

1. **No provider imports directly from core** — ESLint catches all violations
2. **New connection types** can be added with zero changes to `packages/core/*`
3. **New secret backends** can be added by implementing `ISecretProvider`
4. **New audit backends** can be added via extension pattern
5. **The only reasons to touch core:**
   - Bug fixes
   - Performance improvements
   - TypeScript version upgrades

---

## Remaining Gaps

| Gap | Severity | Resolution |
|-----|----------|------------|
| `spawnWith` not in facade | Medium | Add to `contrib-advanced` |
| `IContext` type not in facade | Low | Type-only, add to `contrib-advanced` |
| `IContextExtension` not in facade | Medium | Add to `contrib-advanced` |
| `ISecretProvider` not exposed | Medium | Add to `contrib-advanced` |
| Audit types still hardcoded | Low | Migrate to `@mset/types` socket |
| `TopologyGraph` is implementation | Low | Consider interface extraction |

---

## Proposed Package Structure

```
packages/
  core/
    context/       # FROZEN - Execution environment
    executor/      # FROZEN - Runs what it's told
    grants/        # FROZEN - Pure types
    topology/      # FROZEN - Graph primitives
    types/         # FROZEN - Augmentation socket
    secrets/       # FROZEN - Secret resolution
    audit/         # FROZEN - Audit types

  providers/
    contrib/           # For Tool Builders
                       # 90% of contributors
                       # Safe, high-level API

    contrib-advanced/  # For System Architects
                       # 10% of contributors
                       # Low-level, powerful primitives
                       # "You are changing the physics"

  tooling/
    ...existing...
```

---

## Action Items (When Ready)

### Phase 1: Create `@mset/contrib-advanced`

1. Create new package at `packages/providers/contrib-advanced`
2. Re-export advanced primitives:
   - `spawnWith`, `SpawnBuilder` from `@mset/spawn`
   - `IContext`, `IContextExtension`, `Observer` from `@mset/context`
   - `ISecretProvider` from `@mset/secrets`
   - `TopologyGraph`, `createTopologyGraph` from `@mset/topology`
   - `getCapabilities`, `getSecrets`, etc. from `@mset/grants/info`
   - `registerExecutor`, `IExecutor` from `@mset/executor`

### Phase 2: Update ESLint

1. Add `@mset/context`, `@mset/spawn`, `@mset/secrets` to restricted imports
2. Allow imports from `@mset/contrib` and `@mset/contrib-advanced`
3. Type-only imports from core should be warning, not error

### Phase 3: Migrate Existing Providers

1. Update `provider-ssh` to import from `contrib-advanced`
2. Update any other providers with core imports
3. Verify lint passes

### Phase 4: Lock Down Core

1. Add api-extractor or similar to `packages/core/*`
2. Document public API surface
3. Any changes require major version bump discussion

---

## Open Questions

1. **Naming:** `contrib-advanced` vs `extension-kit`?
   - `contrib-advanced` — clearly related to contrib
   - `extension-kit` — signals "system extension" more strongly

2. **Type imports:** Should type-only imports from core be allowed?
   - Pro: Less churn, types are stable
   - Con: Breaks "single import" DX goal

3. **TopologyGraph:** Is the current implementation sufficiently abstract?
   - May need to extract interface for Test 3 (Redis backend)

4. **Timeline:** Implement now or defer until after Fluent API unification?
