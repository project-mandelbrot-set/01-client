# Developer Persona Architecture

**Date**: 2025-12-30
**Purpose**: Define developer personas and optimize package structure for each.

---

## Three Developer Personas

| Persona | Interaction Mode | Primary Concern |
|---------|------------------|-----------------|
| **Scripters** | `mset()` fluent API | Minimal ceremony, "just works" |
| **Provider Authors** | Extension points | Clear patterns, isolated domains |
| **Core Contributors** | All packages | Architecture integrity |

---

## Current State Analysis

From churn analysis, hotspots occur where personas **collide**:
- `chain-builder.ts` (6 changes) - scripter DX
- `executor/src/index.ts` (6 changes) - core surface
- `context/src/impl.ts` (5 changes) - core+provider intersection

**Problem**: Provider authors currently need 4 packages:
- `@mset/contrib` - defining providers
- `@mset/grants` - grant types
- `@mset/types` - augmentation socket
- `@mset/executor` - handlers

---

## Recommendation: Unified Facades

### For Provider Authors: `@mset/contrib`

Make `@mset/contrib` the **one-stop shop**:

```typescript
import { 
    // Provider building
    createProvider,
    defineProvider,
    
    // Handler registration
    registerHandler,
    IExecutionHandler,
    
    // Type augmentation (re-exports)
    type NodeTypes,
    type ConnectionMethods,
    type ExecutionModes,
    type AuditEvents,
    
    // Common grants (re-exports)
    secGrant,
    capGrant,
} from '@mset/contrib';
```

**Benefits**:
- Single import for provider authors
- Documentation in one place
- Internal isolation preserved

### For Scripters: `@mset/client`

Already good, enhance with shell-like shortcuts:

```typescript
import { mset, $ } from '@mset/client';

// Minimal ceremony
await $`uptime`;

// With context
await mset().vault().ssh('gateway').exec('uptime');
```

---

## Implementation Plan

1. **Expand `@mset/contrib`** to re-export:
   - Types from `@mset/types`
   - Grants from `@mset/grants`
   - Handler registry from `@mset/executor`

2. **Add comprehensive README** to `@mset/contrib`:
   - "Provider Author Guide"
   - Module augmentation examples
   - Handler registration patterns

3. **Update existing providers** to import from `@mset/contrib`:
   - Verify single-package imports work

---

## Package Role Summary

| Package | Primary Audience | Role |
|---------|------------------|------|
| `@mset/client` | Scripters | Full API facade |
| `@mset/client-fluent` | Scripters | Scripting DX |
| `@mset/contrib` | Provider Authors | Extension facade |
| `@mset/types` | Core/Internal | Augmentation socket |
| `@mset/grants` | Core/Internal | Permission model |
| `@mset/executor` | Core/Internal | Execution engine |
| `@mset/context` | Core/Internal | Runtime context |

---

## Success Criteria

- Provider authors import **only** from `@mset/contrib`
- Scripters import **only** from `@mset/client`
- Core packages remain isolated (internal dependencies only)
