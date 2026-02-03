# Case Study: NavigationProtocol and the Independence of Navigation vs Topology

> **Purpose**: Educational deep-dive into architectural layering, concept independence, and the difference between "unused code" and "unwired abstraction." Use this as a mental model for evaluating when concepts should be merged vs kept separate.

---

## Executive Summary

The `NavigationProtocol` type was initially misidentified as "vestigial" (defined but unused). Deeper analysis revealed it serves a crucial purpose: **enabling navigation without requiring topology knowledge**.

This case study examines:

1. **The initial (incorrect) diagnosis** and why it seemed right
2. **The correct understanding** — navigation and topology are independent
3. **The real issue** — NavigationProtocol is unwired, not unneeded
4. **Remediation approach** — align, extend, and wire up

---

## The Initial (Incorrect) Diagnosis

### What We Saw

```typescript
// File: @mset/session/src/ext/navigation/extension.ts
export type NavigationProtocol = 'ssh' | 'pct' | 'docker' | 'local';

// The implementation ignores the protocol!
async navigateTo(nodeId: H, _options?: NavigationOptions) {
    const grant = topoGrant(nodeId);  // Only uses nodeId
    // protocol option is completely ignored
}
```

### Initial Conclusion (Wrong)

> "NavigationProtocol is vestigial—defined but never consumed. It should be deleted and navigation should derive connection method from the topology graph."

### Why It Seemed Right

1. The `_options` prefix indicates unused parameter
2. `ConnectionMethod` in `@mset/types` covers the same values
3. `TopologyExtension` derives method from graph edges
4. Simplification seemed like the right move

---

## The Correct Understanding

### Key Insight: Navigation ≠ Topology

Navigation and Topology are **independent concepts** that MSET chooses to join for convenience:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  Two Independent Concepts                                                   │
│                                                                             │
│  NAVIGATION = "Change my execution context to location X"                   │
│      - Adds TopoGrant<X> to grants                                          │
│      - Tracks path as list of locations                                     │
│      - DOES NOT require knowing HOW to connect                              │
│                                                                             │
│  TOPOLOGY = "Here's the graph of how nodes connect"                         │
│      - Defines nodes and edges with connection methods                      │
│      - Enables path finding between locations                               │
│      - DOES NOT require navigation                                          │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Two Valid Use Cases

| Use Case | Extension | How It Works |
|----------|-----------|--------------|
| **Navigation WITH topology** | `TopologyExtension` | Graph knows edges, derives connection method automatically |
| **Navigation WITHOUT topology** | `NavigationExtension` | User tells system HOW to connect via `protocol` option |

### Current Architecture Already Supports This

```typescript
// Session.fork(nodeId) iterates extensions until one handles it
for (const ext of this._extensions) {
    const result = await ext.onSpawnRequest?.(nodeId, ctx);
    if (result) break;  // First handler wins
}
```

- **With TopologyExtension**: It handles the request, uses graph
- **Without TopologyExtension**: NavigationExtension handles it, needs protocol hint

### Why NavigationProtocol Exists

NavigationProtocol is the **escape hatch** for:

1. Quick scripting without defining topology
2. Ad-hoc connections not in the graph
3. Third-party extensions that don't use MSET's topology model
4. Testing/mocking without infrastructure definitions

---

## The Real Issue: Unwired, Not Unneeded

### Problem Statement

NavigationProtocol is **defined but not consumed**. The abstraction exists, but wasn't wired up:

```typescript
// Protocol is passed...
coreNav.navigateTo(host, { protocol: 'ssh' });

// ...but ignored in implementation
async navigateTo(nodeId, _options) {  // _options unused!
    // Should use options.protocol somewhere
}
```

### This Is Different From "Vestigial"

| Term | Meaning | NavigationProtocol? |
|------|---------|---------------------|
| **Vestigial** | Served purpose in past, no longer needed | ❌ No |
| **Unwired** | Serves purpose, but not connected | ✅ Yes |
| **Redundant** | Duplicates another concept | ⚠️ Partially (overlaps with ConnectionMethod) |

---

## Additional Issues

### 1. Not Extensible (OCP Violation)

```typescript
// Hardcoded union - closed for extension
export type NavigationProtocol = 'ssh' | 'pct' | 'docker' | 'local';
```

Adding WireGuard navigation requires editing core.

### 2. Diverges from ConnectionMethod

| NavigationProtocol | ConnectionMethod | Issue |
|--------------------|------------------|-------|
| `'pct'` | `'lxc'` | Different names for same concept |
| — | `'tailscale'` | Missing from Protocol |
| — | `'k8s-exec'` | Missing from Protocol |

### 3. Duplicated Definition

```typescript
// Defined TWICE in the same package!
// extension.ts line 29:
export type NavigationProtocol = 'ssh' | 'pct' | 'docker' | 'local';

// provider.ts line 29:
export type NavigationProtocol = 'ssh' | 'pct' | 'docker' | 'local';
```

---

## Remediation Approach

### 1. Make Extensible via Socket Pattern

```typescript
// @mset/types/src/index.ts
export interface NavigationProtocols {
    ssh: {};
    lxc: {};  // Renamed from 'pct'
    docker: {};
    local: {};
}
export type NavigationProtocol = keyof NavigationProtocols;
```

### 2. Align with ConnectionMethod

```typescript
// NavigationProtocol is the subset of ConnectionMethods usable for navigation
export interface NavigationProtocols extends Pick<
    ConnectionMethods,
    'ssh' | 'lxc' | 'docker' | 'local'
> {}
```

### 3. Wire Up the Protocol

```typescript
// Actually USE the protocol option
async navigateTo(nodeId, options) {
    const grant = topoGrant(nodeId);
    const claim = createValidatedClaim(grant, 'extension', 'CoreNavigationProvider');

    return ctx.fork({
        add: [claim],
        metadata: {
            navigationProtocol: options?.protocol ?? 'ssh',
        },
    });
}
```

### 4. Standardize 'pct' → 'lxc'

```typescript
// User-facing method can still be .pct()
// But internally uses 'lxc' with runtime discrimination
await coreNav.navigateTo(nodeId, { 
    protocol: 'lxc',
    connectionOptions: { runtime: 'proxmox' }
});
```

---

## Broader Lessons

### Lesson 1: Unused ≠ Unneeded

Before deleting "unused" code, ask:

> "Is this abstraction serving a use case that isn't currently wired up?"

The answer determines whether to delete (truly vestigial) or complete (unwired abstraction).

### Lesson 2: Concept Independence

When two concepts seem related, ask:

> "Can one exist without the other? Should a third-party be able to use them independently?"

If yes, keep them loosely coupled with clear extension points.

### Lesson 3: Alignment vs Merger

Overlapping types don't always need merging. Options:

| Approach | When to Use |
|----------|-------------|
| **Merge** | Concepts are truly identical, separation causes confusion |
| **Alias** | One is a subset of the other (`type A = Extract<B, ...>`) |
| **Align** | Same vocabulary, but independent extension paths |

NavigationProtocol should **align** with ConnectionMethod, not merge.

### Lesson 4: The Socket Pattern Enables Layering

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  Base Layer: Sockets (extensible interfaces)                                │
│  ConnectionMethods, NavigationProtocols, NodeTypes, etc.                    │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│  Core Extensions: Pick from sockets, use independently                      │
│  NavigationExtension (uses NavigationProtocol)                              │
│  TopologyExtension (uses ConnectionMethod from edges)                       │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│  Domain Layer: Joins concepts for convenience                               │
│  TopologyService (navigation + topology + secrets)                          │
└─────────────────────────────────────────────────────────────────────────────┘
```

Each layer can be used independently. MSET's domain layer joins them as opt-in enhancements.

---

## Detection Methodology (Revised)

### Question 1: Is This Truly Unused?

```
┌────────────────────────────────────────────────────────────────────────────┐
│  Is the type/parameter prefixed with _underscore?                          │
└──────────────────────────────────┬─────────────────────────────────────────┘
                                   │ YES
                                   ▼
┌────────────────────────────────────────────────────────────────────────────┐
│  Does the abstraction represent a valid use case?                          │
└──────────────────────────────────┬─────────────────────────────────────────┘
                   NO │                        │ YES
                      ▼                        ▼
           ┌────────────────────┐   ┌────────────────────────────────────────┐
           │  Delete (vestigial)│   │  Wire up (incomplete implementation)   │
           └────────────────────┘   └────────────────────────────────────────┘
```

### Question 2: Should These Concepts Merge?

```
┌────────────────────────────────────────────────────────────────────────────┐
│  Are these concepts ALWAYS used together?                                  │
└──────────────────────────────────┬─────────────────────────────────────────┘
                   YES │                        │ NO
                       ▼                        ▼
           ┌────────────────────┐   ┌────────────────────────────────────────┐
           │  Consider merging  │   │  Keep separate, ensure aligned         │
           └────────────────────┘   │  vocabulary via shared socket          │
                                    └────────────────────────────────────────┘
```

---

## Conclusion

The NavigationProtocol case study demonstrates:

1. **Surface analysis can mislead** — "unused" might mean "unwired"
2. **Concept independence matters** — navigation and topology serve different purposes
3. **Layered architecture** — core provides sockets, domain joins concepts
4. **Alignment over merger** — keep flexibility for third-party extensions

The remediation preserves architectural flexibility while fixing the actual issues: lack of extensibility, vocabulary divergence, and unwired implementation.
