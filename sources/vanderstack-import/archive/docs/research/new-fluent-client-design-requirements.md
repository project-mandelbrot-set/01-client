# New Fluent Client Design Requirements

> **Purpose**: Consolidated requirements and design ethos for the new fluent client, extracted from historical session transcripts to prevent regression and ensure a clean, extensible, provider-first architecture.
>
> **Source**: Synthesized from 10 transcript summaries (2026-01-06 through 2026-01-09) and the existing `fluent-client-retrospective.md`.

---

## Executive Summary

The new fluent client must be a **minimal "frozen kernel"** that:
1. Cannot become a "God object" — it should "feel wrong" to extend it directly
2. Delegates **ALL functionality** to providers (including exec and navigation)
3. Provides full **compile-time type safety** through the profile and grant systems
4. Exposes a **minimal, changeable consumer API** that scripting developers love

---

## Foundational Concepts

### Grants as an Index System (Not Data Encoding)

> **Key Insight**: Grants are an *index* that allow the system to look up data, but they do not encode the data itself.

This distinction is critical for security and extensibility:

```typescript
// Grants are TYPE-LEVEL markers that enable lookup
SecGrant<'SSH_KEY'>   // The index — says "I may access SSH_KEY"
ctx.getSecret()       // The lookup — retrieves actual value via SecretsExtension

// We do NOT encode data in grants — that would be a security vulnerability:
// ❌ BadGrant<{ key: 'SSH_KEY', value: 'actual-secret' }>  // NEVER THIS
```

**Why This Matters:**
- Grants represent **permission**, not **possession**
- Data is retrieved through controlled extension interfaces (`IContextExtension`)
- Audit system captures the *access patterns* (who looked up what, when)
- Secrets never appear in type signatures or serialized grant lists

### Robust Type-Safe Extensibility (Not Arbitrary Strings)

> **Commitment**: The system uses a robust, extensible type mechanism — not arbitrary strings that "hope to line up."

All extensibility points leverage TypeScript's module augmentation for type-safe extension:

```typescript
// Type-safe extension via module augmentation
declare module '@mset/types' {
    interface NodeTypes {
        'nomad-alloc': { allocId: string; taskGroup: string };  // ✅ Strongly typed
    }
    
    interface ConnectionMethods {
        'nomad-exec': { allocId: string; task: string };  // ✅ Strongly typed
    }
    
    interface GrantTypes {
        'custom-grant': { scope: 'read' | 'write' };  // ✅ Strongly typed
    }
}

// NOT arbitrary strings:
// ❌ node.type === 'nomad-alloc'   // String comparison — no type safety
// ✅ node satisfies NodeTypes['nomad-alloc']  // Compile-time verified
```

**Extensibility Patterns:**

| Mechanism | What It Extends | Type Safety |
|-----------|-----------------|-------------|
| `NodeTypes` interface | Host/container types | Module augmentation |
| `ConnectionMethods` interface | Navigation methods | Module augmentation |
| `GrantTypes` interface | Custom grant types | Module augmentation |
| `AuditEvents` interface | Custom audit events | Module augmentation |
| `defineProvider()` | New provider capabilities | Generic type inference |
| `IContextExtension` | Lifecycle interception | Interface implementation |
| `Observer` | Observability hooks | Interface implementation |

---

## ⚠️ Historical Warning Sirens

> **Purpose**: The FluentChainBuilder evolved from 235 lines to 2,041 lines over 76 commits. This section documents exactly when and where dangerous patterns emerged so we don't repeat them.

### Evolution Timeline

| Phase | Commits | Lines | What Happened | Danger Signal |
|-------|---------|-------|---------------|---------------|
| **Origin** | `2ca1beb` | 235 | Clean: `ssh()`, `pct()`, `docker()`, `exec()` | — |
| **Infrastructure** | +4 | ~400 | Vault integration, topology, secrets | ⚠️ State fields started accumulating |
| **Convenience Methods** | +6 | ~800 | `waitFor()`, `writeFile()`, `readFile()`, `session()` | 🚨 First God Object symptoms |
| **Diagnostics Bloat** | +4 | ~1200 | `logs()`, `diagnosticSnapshot()`, `hasCommands()`, `rebootAndWait()`, `service()` | 🚨 **CRITICAL DANGER POINT** |
| **Domain Crossing** | +2 | ~1600 | `relay()`, `deploy()` integration | 🚨 Class doing unrelated things |
| **Cleanup Attempted** | +10 | ~1562 | `.use()` infrastructure, provider extraction | ⚠️ Attempted remedy but too late |

### 🚨 Danger Point 1: Convenience Method Addiction

**Commit**: `75bff7b` — "add hasCommands, rebootAndWait, service helpers" (+209 LOC)

**What Went Wrong**: These methods seemed helpful but created precedent:
```typescript
// Before (clean):
class FluentChainBuilder {
    ssh(), pct(), docker(), exec()  // Navigation + execution only
}

// After (slippery slope):
class FluentChainBuilder {
    ssh(), pct(), docker(), exec(),
    hasCommands(), rebootAndWait(), service(),  // ❌ Why are these here?
    logs(), diagnosticSnapshot()                 // ❌ System diagnostics in chain builder?
}
```

**The Pattern That Emerged**:
1. "This would be convenient on the chain..."
2. Add method directly to FluentChainBuilder
3. File grows, testing complexity explodes
4. Eventually impossible to reason about

**Prevention in New Design**:
> Any feature that can be expressed as a provider **MUST** be a provider. The kernel has no convenience methods.

### 🚨 Danger Point 2: Domain Boundary Violations

**Commit**: `9554b84` — "integrate relay() and deploy() into FluentChainBuilder"

**What Went Wrong**: File transfer and deployment are completely different domains from SSH chain building:
```typescript
// relay() is file transfer — different concern
// deploy() is deployment orchestration — different concern
// Yet both ended up in the same 2000-line class
```

**Why It Happened**:
- "It's more convenient to call `.relay()` on a chain than `.use(TransferProvider).relay()`"
- Fluent API desire overrode architectural boundaries

**Prevention in New Design**:
> Domain-specific functionality lives in domain-specific providers. The kernel doesn't know about file transfer, deployment, or diagnostics.

### 🚨 Danger Point 3: State Field Accumulation

**Commits**: Multiple across timeline

**What Went Wrong**: The class accumulated private state fields:
```typescript
private steps: ChainStep[];
private options: MsetOptions;
private secretProvider: ISecretProvider;
private secrets: Map<string, string>;
private context: IContext;
private mode: ExecutionMode;
private topology: RuntimeTopologyState;
private session: SessionOptions;
private trace: TraceRecord[];
// ... more fields kept appearing
```

**Why It's Dangerous**:
- Each field is mutable state to track
- Field interactions create subtle bugs
- Testing requires mocking all state combinations
- Eventually nobody understands the full state machine

**Prevention in New Design**:
> The kernel has ONLY `ChainState` (immutable record) + `IContext`. All "fields" are properties of these two sources of truth.

### 🚨 Danger Point 4: The "Just Wire It Through" Anti-Pattern

**Multiple Commits**: "wire pty option through", "thread topology context", etc.

**What Went Wrong**: Features from other layers got "wired through" the chain builder:
```typescript
// PTY (executor concern) wired through chain builder
// Topology (context concern) wired through chain builder  
// Sessions (middleware concern) wired through chain builder
```

**Why It Happened**:
- "The chain builder is the API surface, so we wire everything through it"
- This made chain builder know about every layer's concerns

**Prevention in New Design**:
> The kernel delegates to `IContext` and providers. It never "wires through" concerns from other layers. If something needs to be accessible, it's accessed via `ctx.getExtension()` or `chain.use(Provider)`.

### Implementation Warning Sirens

When implementing the new fluent client, **stop and reconsider** if you find yourself:

| Warning Sign | What It Indicates | Correct Response |
|--------------|-------------------|------------------|
| Adding a method to the kernel | God object gravity | Create a provider instead |
| Adding a private field to the kernel | State accumulation | Use ChainState or IContext |
| Method takes more than 2 parameters | Complexity creep | Use options object or provider config |
| Method does I/O directly | Domain violation | Delegate to extension or provider |
| Method name includes domain term (logs, deploy, transfer) | Domain crossing | Definitely needs a provider |
| "It would be convenient to..." | Classic God object rationalization | If convenient, make it a provider |

### File Size Guardrail

**Hard Limit**: The new fluent kernel MUST remain under 200 lines.

If approaching this limit:
1. Stop adding features
2. Audit what can become a provider
3. Consider if the kernel is accumulating concerns that belong in IContext or extensions


## Core Design Principles

### 1. The "Pit of Success" Philosophy

> **Verbatim Ethos**: "Make the right thing easy and the wrong thing hard. Users should 'fall into' good practices by default."

| Principle | Implementation |
|-----------|----------------|
| **Opt-In Complexity** | Start with `mset().exec('cmd')`, add features only as needed |
| **Type-State Security** | Cannot call `.exec()` without proving grants at compile-time |
| **Trace by Default** | Operations are traced, not executed, until explicitly promoted |
| **Lazy Secrets ("Satchel")** | Secrets resolved JIT, scoped per-command, never in env vars |
| **Escape Hatches ("Aji")** | `.unsafe` namespace provides escape when grants aren't satisfied |
| **Glass Box Orchestration** | Educational-first — errors teach, operations are visible |
| **Leverage, Don't Replace** | Orchestrate existing tools (SSH, Terraform, Ansible) with type safety |

### 2. Progressive Enhancement (5 Levels)

> **Critical Constraint**: "Changes at Level 5 must NEVER add friction at Level 1."

```
Level 1: Scripting         → const result = await ssh.exec('uptime');
Level 2: Type-Safe Providers → Grant-gated provider methods
Level 3: Provider Composition → Spawn contexts, compose providers
Level 4: Production Operations → Topology, multi-hop, secret chains
Level 5: Enterprise Audit    → Audit trails, compliance, StateGrant
```

### 3. The Python Developer Test

> **Benchmark**: "Would a Python homelab admin feel comfortable with this?"

The API must feel natural to someone used to Python scripting, not enterprise Java patterns.

---

## Frozen Kernel Architecture

### What the Kernel MUST Have

> **User Ethos**: "My main concern is surrounding `use`, the use function drives much of the type system safety."

| Component | Purpose |
|-----------|---------|
| `use()` | Provider composition — the heart of type system safety |
| `getState()` | State inspection (via immutable ChainState) |
| Profile binding | `mset(profile)` configuration mechanism |

### What the Kernel MAY NOT Have (Provider Features)

> **User Ethos**: "Because we have an unsafe provider I believe `promoteTo`, and `assertGrant` can be captured as provider features and don't need to be part of the core. My gut tells me `then` could also be a provider feature."

| Feature | Rationale |
|---------|-----------|
| `exec()` | Comes from ExecProvider |
| `ssh()` / `pct()` / `docker()` | Comes from NavigationProvider |
| `assertGrant()` | Could be a GrantProvider feature |
| `promoteTo()` / `promoteToReal()` / `promoteToMock()` | Could be a ModeProvider feature |
| `then()` | Could be a ThenableProvider feature |
| `relay()` / `push()` / `pull()` | Comes from TransferProvider |
| `logs()` / `service()` | Comes from DiagnosticsProvider |

### The "Feel Wrong" Principle

> **Verbatim Ethos**: "I want to make it 'feel wrong' to try to recreate the god object paradigm by establishing this as part of the 'frozen core'. In order for the dev to do anything meaningful they must use a provider."

The kernel must be so minimal that extending it directly is obviously incorrect. All meaningful functionality comes from providers.

---

## Profile-Driven Configuration

### Profile Layering Semantics

> **Verbatim Ethos**: "The profile integration is critical, it is the 'primary' intended mechanism of using the client. Its most meaningful usage the developer will need a dozen or more providers or other 'batteries' features and this is the alias mechanism intended to allow the developer to create re-usable 'packages' or 'runbooks' of capabilities."

```
mset()                    → minimal (default) + convention overlay
mset(profile)             → minimal + convention + profile (additive)
mset(profile1, profile2)  → minimal + convention + merge(profile1, profile2)
```

### Convention Loading via `mset.config.ts`

> **User Ethos**: "The developer will always need to import mset in order to call mset(), but I would prefer the developer always import mset from client-fluent. The client-fluent should use the default profile of minimal and also the default profile of conventionProfile."

```typescript
// mset.config.ts - Project root convention file
import { configure, profile } from '@mset/client-fluent';
import type { HomeTopology } from './types/topology';

export const mset = configure({
    extends: profile.power,
    topology: {} as HomeTopology,
    providers: [TransferProvider, DeploymentProvider],
});
```

### Intelligent Merge Strategy

> **Verbatim Ethos**: "Our intelligent default is minimal but limiting to just that is a bad dev experience so we also have a convention mechanism to apply the convention as our default. When the user passes one or more profiles as arguments we should have an intelligent default behavior which works for the 80% case."

The convention + minimal combination provides **zero ceremony** for the common case while preserving full customizability.

---

## Per-Method Grant Requirements

### API Splitting Type System

> **Design Goal**: Methods that require unsatisfied grants appear under `.unsafe` namespace, not hidden entirely.

```typescript
// Type helpers
SatisfiedAPI<API, G>    // Methods whose requirements ARE satisfied
UnsatisfiedAPI<API, G>  // Methods whose requirements are NOT satisfied
SplitAPI<API, G>        // = SatisfiedAPI + { unsafe: UnsatisfiedAPI }

// Runtime
Gated<G, Req, Method>   // Method visible only if Has<G, Req>
```

### The `.unsafe` Escape Hatch

> **Verbatim Ethos**: "Have a universal mechanism where any provider with unsatisfied method requirements has those methods exposed under unsafe so that anytime a developer is attempting to use the provider when they do not see the suggestion for the mechanism they are expecting they will instead see the unsafe mechanism."

```typescript
const api = chain.use(SomeProvider);

// If grant IS satisfied:
api.methodName()           // ✅ Available directly

// If grant is NOT satisfied:
api.unsafe.methodName()    // ⚠️ Available via escape hatch
```

### Provider Grant Declaration

Providers declare both:
1. **Global requirements** — Required for any provider method
2. **Per-method requirements** — Required for specific methods

```typescript
defineProvider('example')
  .requires(platGrant('linux'))  // Global: Linux platform required
  .method('readSecure', { requires: secGrant('SSH_KEY') })  // Per-method
  .build()
```

---

## Extensibility Model

### The Established Patterns (Already Designed)

> **User Query**: "There was already a session where we went through exhaustive work to ensure that functionality was extensible and interceptable without needing to be familiar with the implementation details."

The core has **three distinct extensibility patterns** that the fluent client must build upon:

### 1. `IContextExtension` — Lifecycle Interception

Extensions intercept lifecycle events without providers knowing about them:

```typescript
interface IContextExtension {
    readonly name: string;
    
    // Called when spawn() is invoked with a string node ID
    onSpawnRequest?(nodeId: string, ctx: IContext<Grant>): Promise<SpawnOptions<Grant> | null>;
    
    // Called when getSecret() is invoked
    onSecretResolve?(key: string, ctx: IContext<Grant>): Promise<string | null>;
    
    // Called before a provider is attached
    beforeUse?(providerName: string, ctx: IContext<Grant>): void;
}
```

**Examples:**
- `TopologyExtension` — Resolves node IDs to paths with granted permissions
- `SecretsExtension` — Resolves secrets from multiple backends
- `ExecutorExtension` — Provides command execution capabilities

### 2. `Observer` — Observability (Observer Pattern)

Visitors observe events without coupling to provide audit, metrics, logging:

```typescript
interface Observer {
    onAssertGrant?(contextId: string, grant: Grant): void;
    onSpawn?(parentId: string, childId: string): void;
    onUse?(contextId: string, providerName: string): void;
    onClose?(contextId: string): void;
    onSecretResolve?(contextId: string, key: string): void;
}
```

**Examples:**
- `PipelineExtension` — Auto-captures all events for audit trail
- `AuditVisitor` — Records operations for compliance

### 3. `defineProvider` via `@mset/contrib` — Provider Creation

The `defineProvider` fluent builder is the **single API for contributors**:

```typescript
export const MyProvider = defineProvider('my-provider')
    .requires(capGrant('execute'), secGrant('SSH_KEY'))
    .withAutoMock()
    .withReal((ctx) => ({
        myMethod: async () => {
            // ctx is IContext<Req> with required grants satisfied
            const key = await ctx.getSecret('SSH_KEY');
            // ...
        }
    }))
    .build();
```

**Key Point**: Providers receive `IContext<G>` through this pattern, where `G` is the union of their declared required grants. This is **type-constrained** — the provider can only access what it declared.

### How ChainExecutor Should Evolve

> **Root Cause of Past Failures**: "ChainExecutor gives providers only 3 methods, sidelining secrets, topology, mode, pipeline, etc."

**Previous (impoverished):**
```typescript
interface ChainExecutor {
  exec(cmd: string): Promise<Result>;  // ❌ Only 3 methods
  getContext(): IContext;
  getHost(): string;
}
```

**Correct Approach**: Providers created via `defineProvider` receive their `IContext<Req>` directly in the `.withReal()` factory — they don't need `ChainExecutor` at all. The `ChainExecutor` interface should be deprecated in favor of the established `defineProvider` pattern.

### Secret Resolution Type Safety

Providers can only access secrets matching their declared grant requirements:

```typescript
// If provider declares: requires(secGrant('SSH_KEY'))
ctx.getSecret('SSH_KEY')     // ✅ Type-safe, allowed
ctx.getSecret('OTHER_KEY')   // ❌ Compile error — not in declared grants
```

---

## Semantic Enforcement (Navigation)

### The validateNavigation() Pattern

> **Discovery**: Deleted ChainCore/NavigationChain had critical semantic enforcement that FluentChainBuilder violates.

| Method | Purpose |
|--------|---------|
| `validateNavigation()` | Runtime check for topology OR unsafeScope |
| `consumeUnsafeScope()` | Resets 'next' unsafe back to 'none' after navigation |
| `TypedNavigationChain` | Compile-time host validation via type constraints |

### unsafe() Scope Semantics

> **Current Bug**: FluentChainBuilder's navigation methods don't call `consumeUnsafeScope()`.

The `unsafe()` scope should:
1. Apply only to the **next** navigation call
2. Reset automatically after navigation completes
3. Be consumed by `consumeUnsafeScope()` in NavigationChain

---

## Clean Break Migration Requirements

### No Deprecation Markers

> **User Ethos**: "I want to avoid deprecation markers in favor of a clean break migration."

Deprecated code should be removed entirely, not marked with `@deprecated`.

### Legacy Removal Goals

> **User Ethos**: "I want this to result in a clean break migration where by the end the old paradigm is completely removed so we don't have anything which may lead astray to create a new god class."

The goal is complete removal of:
- `FluentChainBuilder` God class (1,500+ lines)
- All legacy field declarations
- All direct method implementations that should be providers

---

## Historical Failure Patterns (Avoid)

### Attempt 1: Direct Extension
**What Happened**: ChainCore had 17+ type errors from API drift, method signature conflicts.
**Lesson**: Keep API in sync, don't let drift accumulate.

### Attempt 2: Field-by-Field Migration
**What Happened**: Semantic mismatches (`currentMode` vs resolved mode), mutation issues (`traceRecords`).
**Lesson**: Understand semantics before migrating, some fields need special handling.

### Attempt 3: Build ChainCore from Ground Up
**What Happened**: Discovered deleted files had critical semantic enforcement.
**Lesson**: Review git history for lost functionality before rebuilding.

### Attempt 4: ExecProvider as Thin Wrapper
**What Happened**: Architecture inverted — exec logic stayed in kernel.
**Lesson**: Provider should own the logic, not wrap core methods.

---

## Root Causes to Prevent

| Cause | Prevention |
|-------|------------|
| **API Drift** | Maintain ChainCore in sync with evolution |
| **Impoverished Provider Interface** | Use `defineProvider` pattern — providers get typed `IContext<Req>` |
| **Semantic Enforcement Bypass** | Wire validateNavigation() and consumeUnsafeScope() |
| **God Class Gravity** | Make extending kernel "feel wrong" |

---

## Correct Architecture Diagram

```
              ┌─────────────────────────────────────┐
              │      Frozen Fluent Kernel           │
              │  (State, use(), Profile Binding)    │
              │                                     │
              │  - mset(profile)                    │
              │  - .use(Provider)                   │
              │  - getState()                       │
              └───────────────┬─────────────────────┘
                              │ OWNS
                              ▼
              ┌─────────────────────────────────────┐
              │          IContext<Grant>            │
              │  (from @mset/context)               │
              │                                     │
              │  ✅ All grant tracking              │
              │  ✅ All secret resolution           │
              │  ✅ All extension lifecycle         │
              │  ✅ All visitor notification        │
              │  ✅ All spawn semantics             │
              └───────────────┬─────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────────┐
        │                     │                         │
        ▼                     ▼                         ▼
┌───────────────┐   ┌───────────────┐       ┌───────────────┐
│ ExecProvider  │   │ NavigationProv│       │ TransferProv  │
│  (exec logic) │   │ (ssh/pct/dock)│       │ (relay/push)  │
│               │   │               │       │               │
│ ✅ From profile│   │ ✅ From profile│       │ ✅ Via .use()  │
└───────────────┘   └───────────────┘       └───────────────┘
```

---

## Grant-Based Auditability

### The Core Insight

> **Ethos**: When developers only access state through the grant system, every piece of information flowing through the system is captured and auditable. When developers arbitrarily access information outside the grant system, audit mechanics break down.

The grant requirement system is not just about type safety — it enables **complete introspection** of all information in the system:

```typescript
// ✅ AUDITABLE: State accessed through grants
const key = await ctx.getSecret('SSH_KEY');  // PipelineExtension captures this
// Audit trail knows: who requested, what secret, when, from what context

// ❌ NOT AUDITABLE: State accessed outside grants
const key = process.env.SSH_KEY;  // System has no visibility
// This circumvents the entire safety/audit model
```

### How Grants Enable Audit

| Grant Type | What It Tracks | Audit Value |
|------------|----------------|-------------|
| `SecGrant<K>` | Which secrets are accessed | Enterprise compliance for credential management |
| `TopoGrant<H>` | Navigation through hosts | Full path reconstruction, jump box analysis |
| `CapGrant<C>` | Capabilities used | What operations were authorized |
| `StateGrant<K>` | Application state accessed | Data provenance, transformation audit |
| `EnvGrant<E>` | Environment classification | Production vs dev distinction |
| `NetGrant<N>` | Network requirements | VPN status, connectivity requirements |

### The `Observer` Auto-Capture Model

Because all operations flow through `IContext`, the `PipelineExtension` (implementing `Observer`) automatically captures:

```typescript
// All of these are auto-captured without provider awareness:
ctx.claim(grant)   // onAssertGrant → records grant acquisition
ctx.spawn('host')               // onSpawn → records navigation with lineage
ctx.use(Provider)               // onUse → records provider attachment
ctx.getSecret('key')            // onSecretResolve → records secret access
ctx.close()                     // onClose → records lifecycle
```

**Result**: Any developer can call `exportTrace()` to see exactly what happened — because everything flowed through the grant-constrained interface.

---

## Execution Modes and Role-Based Authorization

### Mode Hierarchy

> **Ethos**: The default experience is trace mode. The developer must explicitly express intent for more dangerous operations.

| Mode | Permission | Side Effects | Use Case |
|------|------------|--------------|----------|
| `trace` | Read-only inspection | None — operations recorded but not executed | **Default**, auditing, dry-run |
| `mock` | Simulated execution | None — mock implementations respond | Testing, CI, development |
| `dryRun` | Validated but not executed | None — shows what would happen | Pre-flight validation |
| `real` | Full execution | Actual mutations | Production execution |

### Mode Promotion for Enterprise RBAC

> **Ethos**: Promoting to `real` mode is a mechanism for integrating Role-Based Authorization. Enterprise users can gate production execution behind organizational controls.

```typescript
// Mode promotion is NOT automatic — it requires explicit intent
const chain = await mset()
    .promoteTo('real');  // Developer explicitly requests real execution

// Enterprise integration point: promoteTo can require authorization
const chain = await mset()
    .authorizeWith(OktaProvider)  // Check RBAC before allowing promotion
    .promoteTo('real');
```

### Mode as Provider Feature

Per user ethos, mode promotion should come from a `ModeProvider`, not the kernel:

```typescript
// ModeProvider exposes mode control methods
const api = chain.use(ModeProvider);

api.promoteTo('real');      // Explicit promotion
api.promoteToMock();        // For testing
api.demoteTo('trace');      // Step back to safe mode
api.getCurrentMode();       // Inspection
```

### Production Guard Pattern

> **Ethos**: The system must capture the concept of specific environments being production and having mutation guard requirements.

```typescript
// EnvGrant enables environment-aware guards
ctx.claim(envGrant('production'))  // Marks this as production

// ProdGuardProvider (enterprise profile) intercepts mutations
defineProvider('prod-guard')
    .requires(envGrant('production'))
    .withReal((ctx) => ({
        beforeMutation: async (operation: string) => {
            // Enterprise can require:
            // - Additional approval
            // - Change ticket
            // - Time window validation
            if (!await validateChangeWindow()) {
                throw new ProductionGuardError('Outside change window');
            }
        }
    }))
    .build();
```

---

## Network Topology and Reachability

### The Problem Space

> **Ethos**: Grants dictate edges — whether a VPN connection can be reached from a specific machine, or whether a jump box is needed.

Infrastructure isn't a flat network. Real-world constraints include:
- Some hosts require VPN (Tailscale, WireGuard)
- Some paths require jump boxes
- Some networks have different reliability characteristics
- Enterprise networks have complex routing requirements

### Topology Grants

| Grant | Purpose |
|-------|---------|
| `TopoGrant<Host>` | Permission to navigate to a specific host |
| `NetGrant<'tailscale'>` | Network reachability via Tailscale |
| `NetGrant<'direct-ssh'>` | Direct SSH connectivity established |
| `NetGrant<'reliable-transfer'>` | Path suitable for large file transfers |

### TopologyExtension as the Resolver

The `TopologyExtension` (implementing `IContextExtension`) is the mechanism for:

1. **Path Resolution**: Given target, find route through infrastructure
2. **Grant Accumulation**: Collect grants for intermediate hops
3. **Network Validation**: Ensure required network types are available

```typescript
// TopologyExtension.onSpawnRequest() resolves paths
async onSpawnRequest(nodeId: string, ctx: IContext<Grant>) {
    // Find path from current location to target
    const path = this.graph.findPath(currentLocation, nodeId);
    
    if (!path) return null;  // No route — let other extensions try
    
    // Accumulate grants for the path
    return {
        add: [
            topoGrant(nodeId),
            platGrant(inferPlatform(targetNode)),
            envGrant(targetNode.metadata.env),
        ]
    };
}
```

### `requiresNetwork()` Runtime Helper

```typescript
// Providers can require network capabilities
const ext = ctx.getExtension<TopologyExtension>('topology');

// Throws NetworkRequirementError if not satisfied
ext.requiresNetwork('direct-ssh', targetHost, ctx);
ext.requiresNetwork('reliable-transfer', targetHost, ctx);
```

### Jump Box Support

Multi-hop SSH is modeled as accumulated `TopoGrant`s:

```typescript
// mset() starts at 'local'
// .ssh('jump-host') adds TopoGrant<'jump-host'>
// .ssh('internal-host') adds TopoGrant<'internal-host'>
// Each hop validated against topology graph edges

await mset()
    .ssh('jump-host')           // TopoGrant<'jump-host'> added
    .ssh('internal-host')       // TopoGrant<'internal-host'> added
    .exec('internal-command');  // Executed on internal-host
```

---

## Type Safety as Primary Value Proposition

### Why Type Safety Matters

> **Ethos**: This is the primary value proposition of our library. Without it, developers might as well write raw dog scripts.

Type safety provides:
1. **Compile-Time Error Detection** — Invalid operations fail before deployment
2. **IDE Guidance** — Autocomplete shows only valid operations
3. **Self-Documenting API** — Types explain what's possible
4. **Refactoring Confidence** — Type checker catches breaking changes
5. **Agent Safety** — AI agents can't accidentally execute dangerous operations

### Type-Level Grant Checking

```typescript
// Without SecGrant<'SSH_KEY'>, this won't compile:
await ctx.getSecret('SSH_KEY');  // ❌ Compile error

// With SecGrant<'SSH_KEY'>, this compiles:
const secureCtx = await ctx.claim(secGrant('SSH_KEY'));
await secureCtx.getSecret('SSH_KEY');  // ✅ Compiles
```

### Type-Level Host Checking

```typescript
// With empty topology, ssh() isn't even available:
mset()
    .ssh('any-host');  // ❌ Property 'ssh' does not exist

// With defined topology, only valid hosts allowed:
interface MyTopology {
    hosts: { 'web-1': {}; 'db-1': {}; };
}
mset<MyTopology>()
    .ssh('web-1');    // ✅ Compiles
    .ssh('unknown');  // ❌ Argument not assignable
```

### Per-Method Grant Visibility

```typescript
// Method only appears in autocomplete if grant is satisfied
const api = chain.use(SecureProvider);

// If SecGrant<'TLS_CERT'> NOT satisfied:
api.secureConnect();       // ❌ Method not visible
api.unsafe.secureConnect(); // ✅ Visible as escape hatch

// If SecGrant<'TLS_CERT'> IS satisfied:
api.secureConnect();       // ✅ Method visible directly
```

### Provider API Type Constraints

```typescript
// Provider factory receives type-constrained context
defineProvider('my-provider')
    .requires(secGrant('API_KEY'), platGrant('linux'))
    .withReal((ctx: IContext<SecGrant<'API_KEY'> | PlatGrant<'linux'>>) => ({
        // ctx.getSecret('API_KEY')   ✅ Type allows
        // ctx.getSecret('OTHER')     ❌ Type forbids
        // ctx.hasPlatform('linux')   ✅ Guaranteed true
    }))
    .build();
```

---

## Logging, Diagnostics, and Observability

### The Observability Philosophy

> **Ethos**: Diagnostic information should be as simple as invoking a method to view what happened, provided the system correctly uses internally tracked state captured by the grant system.

The system should NOT require developers to hack in debugging mechanisms. Between trace mode, mock capabilities, and built-in observability extension points, all diagnostic information should be naturally available.

### Built-In Observability Mechanisms

| Mechanism | Purpose | Access |
|-----------|---------|--------|
| **Trace Mode** | Records what would happen | Default behavior |
| **PipelineExtension** | Auto-captures all context events | `ctx.getExtension('pipeline').exportTrace()` |
| **Observer** | Custom observability hooks | `ctx.registerVisitor(myVisitor)` |
| **AgentDiagnosticError** | Errors with context and suggestions | Built into all MSET errors |

### The Trace Mode Debugging Pattern

```typescript
// Default: trace mode shows exactly what would happen
const chain = mset();

await chain.ssh('host').exec('dangerous-command');

// Get trace records showing the operations
const trace = chain.getState().trace;
console.log(trace);
// [
//   { operation: 'ssh', target: 'host', timestamp: ... },
//   { operation: 'exec', command: 'dangerous-command', wouldExecute: true }
// ]
```

### Pipeline Export for Deep Inspection

```typescript
// Get the audit pipeline for comprehensive state tracking
const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();

// Export complete trace with all state transformations
const trace: AuditTrace = pipeline?.exportTrace();

// Trace contains:
// - All grant acquisitions
// - All spawns with lineage
// - All provider attachments
// - All secret resolutions
// - Custom state from providers
```

### Custom Observability via Visitors

```typescript
// Register custom observers without modifying any providers
class MetricsVisitor implements Observer {
    onAssertGrant(ctxId: string, grant: Grant) {
        metrics.increment('grants.acquired', { type: grantToString(grant) });
    }
    
    onSpawn(parentId: string, childId: string) {
        metrics.increment('contexts.spawned');
    }
    
    onSecretResolve(ctxId: string, key: string) {
        metrics.increment('secrets.resolved', { key });
    }
}

ctx.registerVisitor(new MetricsVisitor());
```

### Error Messages as Documentation

```typescript
// AgentDiagnosticError provides rich context
throw new AgentDiagnosticError('Connection failed', {
    operation: 'ssh.connect',
    attempted: ['Resolved jump host path', 'Authenticated with SSH key'],
    suggestions: [
        'Check that SSH agent is running',
        'Verify host is in topology',
        'Confirm VPN connection is active',
    ],
    context: { host, user, keyType },
});
```

---

## Developer Experience Scenarios

### Scenario 1: Basic Scripting (Should Just Work)

```typescript
// ✅ EXPECTED: Zero ceremony local execution
import { mset } from '@mset/client-fluent';

// Default is trace mode — completely safe
const result = await mset().exec('echo hello');
// result.stdout === '' (trace mode doesn't execute)
// result.mode === 'trace'
// result.wouldHaveRun === 'echo hello'

// DESIGN VERIFICATION:
// - mset() works without any configuration ✅
// - Default mode is trace (no side effects) ✅
// - Result indicates what would have happened ✅
```

### Scenario 2: Type-Safe Topology (Compile-Time Host Validation)

```typescript
// ✅ EXPECTED: Unknown hosts fail at compile time
import { mset } from './mset.config';  // Has MyTopology

mset().ssh('valid-host').exec('cmd');    // ✅ Compiles
mset().ssh('unknown').exec('cmd');       // ❌ Compile error: 'unknown' not in hosts

// DESIGN VERIFICATION:
// - Host validation happens at compile time ✅
// - Invalid hosts are caught before deployment ✅
// - IDE autocomplete shows only valid hosts ✅
```

### Scenario 3: Grant-Gated Methods (Per-Method Requirements)

```typescript
// ✅ EXPECTED: Methods appear based on satisfied grants
import { SecureTransferProvider } from '@mset/provider-secure-transfer';

const chain = mset();
const api = chain.use(SecureTransferProvider);

// Without SecGrant<'TLS_CERT'>:
api.securePush();              // ❌ Method not visible in autocomplete
api.unsafe.securePush();       // ✅ Visible under .unsafe with warning

// With SecGrant<'TLS_CERT'>:
const secureChain = await chain.assertGrant(secGrant('TLS_CERT'));
const secureApi = secureChain.use(SecureTransferProvider);
secureApi.securePush();        // ✅ Now visible directly

// DESIGN VERIFICATION:
// - Unsatisfied grants hide methods ✅
// - .unsafe namespace provides escape hatch ✅
// - Satisfied grants reveal methods ✅
```

### Scenario 4: Mode Promotion (Explicit Intent)

```typescript
// ✅ EXPECTED: Real execution requires explicit promotion
const chain = mset();  // Starts in trace mode

await chain.exec('rm -rf /');  // Traces only, no side effects!
console.log(chain.getState().mode);  // 'trace'

// Explicit promotion required for real execution
const realChain = await chain.use(ModeProvider).promoteTo('real');
await realChain.exec('rm -rf /');  // ⚠️ THIS WOULD ACTUALLY RUN

// DESIGN VERIFICATION:
// - Default is always trace (safe) ✅
// - Promotion requires explicit call ✅
// - Dangerous operations never run by accident ✅
```

### Scenario 5: Multi-Hop Navigation (Jump Box Pattern)

```typescript
// ✅ EXPECTED: Multi-hop SSH accumulated through topology
await mset()
    .ssh('jump-box')           // TopoGrant<'jump-box'> added
    .ssh('internal-server')    // TopoGrant<'internal-server'> added
    .exec('internal-command'); // Runs on internal-server via jump-box

// Audit trace shows complete path:
// local → jump-box → internal-server → exec

// DESIGN VERIFICATION:
// - Multi-hop chains correctly ✅
// - All hops validated against topology ✅
// - Complete path auditable ✅
```

### Scenario 6: Production Guard (Enterprise RBAC)

```typescript
// ✅ EXPECTED: Production mutations require additional authorization
import { mset, profile } from '@mset/client-fluent';

const prodChain = mset(profile.enterprise);

await prodChain
    .ssh('prod-db-1')                    // EnvGrant<'production'> from topology
    .use(ModeProvider).promoteTo('real') // Triggers ProdGuardProvider
    .exec('DROP TABLE users;');          // Blocked by ProdGuardProvider

// Error:
// ProductionGuardError: Mutation blocked
// - Environment: production
// - Operation: exec(DROP TABLE users;)
// - Suggestions:
//   - Ensure change ticket is approved
//   - Execute within change window
//   - Use MSET_ALLOW_PROD_WRITE=true for emergencies

// DESIGN VERIFICATION:
// - Production detection via EnvGrant ✅
// - ProdGuardProvider intercepts mutations ✅
// - Clear error with remediation steps ✅
```

### Scenario 7: Complete Audit Trail (Compliance)

```typescript
// ✅ EXPECTED: Every operation auditable via pipeline
import { PipelineExtension } from '@mset/pipeline';

const ctx = createContext()
    .extend(new TopologyExtension(graph))
    .extend(new PipelineExtension())
    .registerVisitor(complianceVisitor);

await ctx.spawn('prod-web-1');
const secureCtx = await ctx.claim(secGrant('DB_PASSWORD'));
const db = secureCtx.use(DatabaseProvider);
await db.query('SELECT * FROM users');

// Get complete audit trail
const pipeline = ctx.getExtension<PipelineExtension>('pipeline');
const trace = pipeline?.exportTrace();

// trace contains:
// - spawn: { parentId: 'ctx-1', childId: 'ctx-2', target: 'prod-web-1' }
// - grant: { contextId: 'ctx-2', grant: SecGrant<'DB_PASSWORD'> }
// - use: { contextId: 'ctx-2', provider: 'DatabaseProvider' }
// - query: { contextId: 'ctx-2', sql: 'SELECT * FROM users' }

// DESIGN VERIFICATION:
// - All operations auto-captured ✅
// - No manual instrumentation needed ✅
// - Complete provenance available ✅
```

### Scenario 8: Network Requirement Validation

```typescript
// ✅ EXPECTED: Network requirements validated before transfer
const topoExt = ctx.getExtension<TopologyExtension>('topology');

// This validates network path supports reliable transfer
topoExt.requiresNetwork('reliable-transfer', 'backup-server', ctx);

// If not satisfied, throws with suggestions:
// NetworkRequirementError: Network requirement 'reliable-transfer' not satisfied
// - Source: current-host
// - Destination: backup-server
// - Suggestions:
//   - Verify topology includes a path supporting reliable-transfer
//   - Consider using a different transfer method
//   - Check if netGrant('reliable-transfer') can be added

// DESIGN VERIFICATION:
// - Network requirements checked before operation ✅
// - Error provides remediation guidance ✅
// - Different requirement types supported ✅
```

---

## Success Criteria

1. **FluentChainBuilder deleted** — No remnants of God class
2. **Kernel < 200 lines** — Only use(), getState(), profile binding
3. **All methods from providers** — exec, navigation, transfer, diagnostics, mode
4. **Full type safety** — Grants enforced at compile-time
5. **Profile-driven defaults** — Convention + minimal = zero ceremony
6. **`.unsafe` escape hatch** — Unsatisfied requirements accessible via namespace
7. **Semantic enforcement active** — validateNavigation(), consumeUnsafeScope() wired
8. **Python Developer Test passes** — API feels natural to scripting developers
9. **Complete auditability** — All state flows through grant-captured operations
10. **Mode promotion explicit** — Real execution requires conscious opt-in
11. **Network constraints modeled** — VPN, jump boxes, reachability via grants
12. **Observability built-in** — Diagnostics from trace/pipeline without hacking

---

*This document consolidates requirements from all historical sessions to serve as the definitive reference for the new fluent client design. The developer experience scenarios serve as pseudo-code test cases for implementation verification.*

