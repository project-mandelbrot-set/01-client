# Gap Analysis: Philosophy & Core Pillars

**Corpus Tag**: `philosophy`
**Analysis Date**: 2024-05-20 (Simulated)
**Analyst**: Jules (AI Agent)

## 1. Executive Summary

Project-MSET 01 has largely succeeded in implementing its "Pit of Success" philosophy, with strong adherence to "Opt-In Complexity", "Chainability", and "Glass Box Orchestration". The "Fluent vs. Context" bifurcation successfully serves two distinct user modes (Scripting vs. Engineering).

 However, two critical philosophical violations were detected in the Fluent API (`mset()`):
1.  **Trace by Default is Lost**: The fluent builder defaults to `real` execution unless explicitly mocked, contradicting the safety-first ethos.
2.  **Type-State Safety Leak**: The fluent layer bypasses the strict `Grant` checks enforced by the `Context` layer, trading safety for ergonomics.

---

## 2. Pillar Analysis

| Pillar | Status | Notes |
| :--- | :--- | :--- |
| **1. Opt-In Complexity** | ✅ **Preserved** | `mset()` works zero-config. Extensions are strictly opt-in. |
| **2. Type-State Security** | ⚠️ **Partial** | Enforced strictly in `@mset/context`, but bypassed in `@mset/client-fluent`. |
| **3. Trace by Default** | ❌ **LOST** | `mset()` defaults to `real` execution mode. |
| **4. The "Satchel"** | ✅ **Preserved** | `SatchelProvider` and `VaultSecretProvider` implement this faithfully. |
| **5. The "Aji"** | ✅ **Evolved** | `assertGrant` renamed to `claim` to be more explicit. |
| **6. Chainability** | ✅ **Preserved** | Fluent API enables robust multi-hop composition. |
| **7. Glass Box** | ✅ **Preserved** | `AgentDiagnosticError` provides "Error as Documentation". |
| **8. High-Value Defaults** | ✅ **Preserved** | SshProvider uses `accept-new` and sensible defaults. |
| **9. Python Test** | ✅ **Preserved** | `mset()` API is concise and readable. |
| **10. Progressive Enhancement** | ✅ **Preserved** | Clear layering: Scripting (`mset`) → Engineering (`Context`). |
| **11. Double-Loop Learning** | ✅ **Preserved** | Error messages include suggestions and context. |
| **12. Leverage, Don't Replace** | ✅ **Preserved** | Wraps existing tools (SSH, Docker, Proxmox) rather than reimplementing. |

---

## 3. Detailed Findings

### 3.1. Violation: Trace by Default (Pillar #3)

**Principle**: "The safest code is code that doesn't run. By default, all operations are traced, not executed."
**Reality**: `FluentChainBuilder` defaults to `real` mode.

**Evidence**:
`packages/client/client-fluent/src/chain-builder.ts`:
```typescript
private resolveMode(stepMode?: ExecutionMode): ExecutionMode {
    // ...
    // Fall back to options.mock for backwards compatibility
    return this.options.mock ? 'mock' : 'real'; // Defaults to REAL!
}
```

**Impact**: A user running `mset().ssh('prod').exec('rm -rf /')` will destroy production if they forget `{ mock: true }`. This is a "Summit of Success" (requires knowledge to be safe) rather than a "Pit of Success" (safe by default).

### 3.2. Gap: Type-State Safety in Fluent Layer (Pillar #2)

**Principle**: "You literally cannot call `.exec()` until you have proven you have the right grants."
**Reality**: The Fluent API bypasses grant checks.

**Evidence**:
In `ContextImpl`, `use()` strictly checks grants:
```typescript
use<API, Req>(provider: IProvider<API, Req>): Has<G, Req> extends true ? API : never
```

However, `FluentChainBuilder` manually instantiates providers and executors without checking if the underlying `context` has the required grants.
```typescript
// chain-builder.ts
exec(command: string) {
    // ...
    return this.executeWithMode(...); // Calls realExecutor directly
}
```
`RealExecutor` *has* a `requiredGrant` property, but it is not checked by the `FluentChainBuilder` before invocation.

---

## 4. Recommendations

1.  **Restore Trace Default**: Change `FluentChainBuilder` default mode to `'trace'` (or `'dryrun'`). Require explicit `.promoteToReal()` or `mset({ mode: 'real' })` to execute side effects.
2.  **Enforce Grants in Fluent**: The `FluentChainBuilder` should check `this.context.hasCapability('execute')` before calling `realExecutor`.
3.  **Documentation Update**: If the "Scripting" layer intentionally trades safety for speed, the philosophy document should be updated to reflect that `mset()` is an "Escape Hatch" relative to the strict `Context` API.
