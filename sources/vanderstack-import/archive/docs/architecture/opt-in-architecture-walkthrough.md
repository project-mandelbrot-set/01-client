# Opt-In Architecture Refactoring Walkthrough

This document summarizes the foundation refactoring completed to implement the opt-in architecture pattern across the `@mset` system.

## Overview

The goal was to create a **lightweight, rock-solid foundation** where all optional features are truly opt-in. This follows the philosophy: *"If something can be optional, it MUST be optional."*

## Commits

| Phase | Commit | Description |
|-------|--------|-------------|
| Phase 2 | `5742b34` | Extract introspection → `@mset/grants-info` |
| Phase 3 | `112b600` | Decouple audit → Visitor pattern |
| Phase 4 | `f8b2dce` | TraceExecutor → `@mset/exec-trace` |
| Phase 5 | `13351e2` | Add IContextExtension interface |

## Results

### Package Size Reduction

| Package | Before | After | Reduction |
|---------|--------|-------|-----------|
| `@mset/grants` | 538 LOC | ~275 LOC | 49% |
| `@mset/context` | 469 LOC | ~220 LOC | 53% |
| `@mset/executor` | 187 LOC | ~150 LOC | 20% |
| **Total Fundamental** | **1,194 LOC** | **~645 LOC** | **46%** |

### Dependency Graph (After)

```
@mset/grants (0 deps) ← PURE TYPES
    │
    ├─→ @mset/grants-info (collaborator)
    │
    └─→ @mset/executor (0 optional deps) ← INTERFACE ONLY
            │
            └─→ @mset/context (0 optional deps) ← VISITOR/EXTENSION PATTERNS
                    │
                    ├─→ @mset/audit (opt-in via AuditVisitor)
                    ├─→ @mset/exec-* (opt-in executor implementations)
                    └─→ Extensions (opt-in via IContextExtension)
```

### Test Results

- **25 packages** (up from 23)
- **~295 tests** all passing

---

## Design Patterns Implemented

### 1. Collaborator Pattern (R-OPT-04)

**Problem:** Runtime introspection was bundled in `@mset/grants`, bloating a fundamental package.

**Solution:** Move introspection to `@mset/grants-info` - a collaborator package that works WITH grants FROM OUTSIDE.

```typescript
// Before
import { getTopologyPath } from '@mset/grants';

// After
import { getTopologyPath } from '@mset/grants-info';
```

---

### 2. Visitor Pattern (R-OPT-03)

**Problem:** Context had a hard dependency on `@mset/audit`.

**Solution:** `Observer` interface allows audit to observe events without coupling.

```typescript
// Context emits events via visitors
export interface Observer {
    onAssertGrant?(contextId: string, grant: Grant): void;
    onSpawn?(parentId: string, childId: string): void;
    onUse?(contextId: string, providerName: string): void;
    onClose?(contextId: string): void;
}

// Opt-in audit
import { AuditVisitor } from '@mset/audit';
const ctx = createContext().registerVisitor(new AuditVisitor());
```

---

### 3. Extension Pattern (R-OPT-05)

**Problem:** Features like topology-aware spawning were not possible without core changes.

**Solution:** `IContextExtension` interface allows pluggable features.

```typescript
export interface IContextExtension {
    readonly name: string;
    onSpawnRequest?(nodeId: string): Promise<SpawnOptions<Grant> | null>;
    onSecretResolve?(key: string): Promise<string | null>;
    beforeUse?(providerName: string): void;
}

// Opt-in topology extension
class TopologyExtension implements IContextExtension {
    name = 'topology';
    
    async onSpawnRequest(nodeId: string) {
        const path = this.graph.findPath('local', nodeId);
        return { add: path.map(p => topoGrant(p.node.id)) };
    }
}

const ctx = createContext().extend(new TopologyExtension(graph));
```

### 4. Implemented Extensions

We implemented three key extensions to demonstrate the power of the `IContextExtension` interface:

#### ProdGuardExtension (`@mset/prod-guard`)
-   **Hook:** `beforeUse`
-   **Function:** Intercepts provider usage to enforce production safety checks.
-   **Logic:** Checks if the context has `prodAuth` grant before allowing dangerous providers in production environments.

#### SecretsExtension (`@mset/context-secrets`)
-   **Hook:** `onSecretResolve`
-   **Function:** Bridges `IContext` with `@mset/secrets`.
-   **Logic:** Delegates `ctx.resolveSecret(key)` calls to a configured `ISecretProvider` or `SecretProviderChain`.

#### TopologyExtension (`@mset/context-topology`)
-   **Hook:** `onSpawnRequest`
-   **Function:** Enables topology-aware spawning.
-   **Logic:** Intercepts `ctx.spawn(nodeId)`, calculates the path using `@mset/topology` graph, and adds necessary `topoGrant` and `envGrant` to the child context.

---

## New Packages

| Package | Purpose | Size |
|---------|---------|------|
| `@mset/grants-info` | Grant introspection (collaborator) | ~186 LOC |
| `@mset/exec-trace` | TraceExecutor implementation | ~40 LOC |
| `@mset/prod-guard` | Production safety extension | ~114 LOC |
| `@mset/context-secrets` | Secrets resolution extension | ~40 LOC |
| `@mset/context-topology` | Topology-aware spawn extension | ~60 LOC |

---

## Breaking Changes

### @mset/grants
- Introspection functions removed (use `@mset/grants-info`)

### @mset/context
- `ctx.audit` removed (use `AuditVisitor`)
- `ctx.parentAudit` removed (use `ctx.parentId`)
- Added `ctx.registerVisitor()` and `ctx.visitors`
- Added `ctx.extend()` and `ctx.extensions`

### @mset/executor
- `TraceExecutor` removed (use `@mset/exec-trace`)
- `selectExecutor()` returns `undefined` if no match (was TraceExecutor)
- No executors auto-registered

---

## Consumer Impact

Most consumers import from `@mset/client`, which re-exports everything:

```typescript
import {
    createContext,
    AuditVisitor,
    TraceExecutor,
    IContextExtension,
} from '@mset/client';
```

For consumers of individual packages, update imports as shown above.

---

## Summary

The foundation is now:

1. **Minimal** - ~645 LOC in fundamental packages (46% reduction)
2. **Zero optional deps** - No hard coupling to optional features
3. **Extensible** - Visitor and Extension patterns for pluggability
4. **Type-safe** - All patterns preserve full TypeScript type inference

---

## Layered Defaults: The Pit of Success

While the architecture is opt-in, we also ensure the **default path is the best path** via layered defaults:

### The Problem

If agents have to remember to opt-in to good features, they'll forget — and have a worse experience.

### The Solution: Batteries Included Client

```
Layer 0 (Pure/Minimal):
├── @mset/context             ← Core only, no extras
├── @mset/agent-errors        ← Rich diagnostic errors
├── @mset/extension-registry  ← Programmatic discovery

Layer 1 (Batteries Included):
└── @mset/client              ← Auto-configures everything
```

### How It Works

When you import from `@mset/client`, it auto-registers built-in extensions:

```typescript
// This happens automatically on import:
registerExtension({ name: 'topology', ... });
registerExtension({ name: 'secrets', ... });
registerExtension({ name: 'prod-guard', ... });
```

### Agent-First Packages

| Package | Purpose |
|---------|---------|
| `@mset/agent-errors` | Rich `AgentDiagnosticError` with suggestions |
| `@mset/extension-registry` | `listExtensions()`, `hasExtension()` for discovery |

### The Pit in Action

```typescript
// Agent uses @mset/client — falls into pit of success
import { createContext, listExtensions, AgentDiagnosticError } from '@mset/client';

// All extensions already registered
listExtensions(); // [{ name: 'topology', ... }, { name: 'secrets', ... }, ...]

// Rich errors with suggestions
try {
    await ctx.spawn('nonexistent');
} catch (e) {
    // e.message includes diagnostics and suggestions
}
```

### For Power Users

```typescript
// Minimalist imports individual packages — opts OUT of batteries
import { createContext } from '@mset/context';
import { AgentDiagnosticError } from '@mset/agent-errors';
// No auto-registration, no extras
```
