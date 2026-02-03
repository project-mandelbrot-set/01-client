# Client Developer Experience Audit

**Date**: 2025-12-30  
**Purpose**: Identify opportunities to simplify, consolidate, and improve the MSET Client codebase to make it easier for new contributors to understand and extend.

---

## Executive Summary

The MSET client has grown to **40 packages** with **177+ TypeScript source files**. While feature-rich, this complexity presents challenges for onboarding new developers. This audit identifies opportunities for simplification without sacrificing type safety or functionality.

---

## Current Architecture Overview

```
packages/
├── Core Infrastructure (9 packages)
│   ├── context (19 files)       # IContext, grants, extensions
│   ├── executor (28 files)      # Command execution (real/mock/trace)
│   ├── grants (11 files)        # Type-level capability system
│   ├── secrets (11 files)       # Secret resolution chain
│   ├── topology (7 files)       # Network topology graph
│   └── 4 more...
│
├── Provider Ecosystem (18 packages)
│   ├── provider-proxmox         # Proxmox VE API
│   ├── provider-ssh             # SSH execution
│   ├── provider-shell           # Shell commands
│   └── 15 more...
│
├── Client/Fluent API (3 packages)
│   ├── client-fluent            # mset().ssh().exec() API
│   ├── client-core              # Core client types
│   └── client                   # Re-exports
│
└── Support Packages (10 packages)
    ├── runbook                  # Task orchestration
    ├── audit                    # Audit logging
    └── 8 more...
```

---

## Pain Points Identified

### 1. **Package Proliferation**

| Issue | Evidence |
|-------|----------|
| Too many small packages | 18 provider packages, many with only 5-6 files |
| Duplicate patterns | Each provider re-implements mock/real/types pattern |
| Import complexity | `@mset/provider-x` vs `@mset/x` vs `@mset/client-x` naming |

**Recommendation**: Consolidate providers into `@mset/providers` with sub-exports:
```typescript
// Before: 18 imports
import { ProxmoxAPI } from '@mset/provider-proxmox';
import { ShellAPI } from '@mset/provider-shell';

// After: 1 import, tree-shakeable
import { proxmox, shell } from '@mset/providers';
```

---

### 2. **Overlapping Execution Paths**

Three overlapping executor implementations:

| Package | Purpose | Overlap |
|---------|---------|---------|
| `executor/real` | Execute commands | SSH, LXC, Docker |
| `provider-ssh` | SSH execution | Duplicates executor SSH logic |
| `executor/interactive` | Interactive shells | Separate from real executor |

**Recommendation**: Unify into single `executor` with execution strategies:
```typescript
executor.execute(cmd, { strategy: 'real' | 'mock' | 'trace' | 'interactive' });
```

---

### 3. **Context vs Chain Builder Confusion**

Two parallel APIs for the same use case:

| API | Style | When to Use |
|-----|-------|-------------|
| `IContext<G>` | Provider-centric | Formal grants, extension registration |
| `FluentChainBuilder<G>` | Script-centric | Quick SSH chains, vault access |

**Issue**: Developers don't know which to use. Chain builder creates context internally but exposes different interface.

**Recommendation**: Clear documentation or unify. Consider `mset().toContext()` as the bridge, but document it prominently.

---

### 4. **Generic Type Complexity**

The `<G extends Grant>` generic permeates the codebase but:
- Often ends up as `Grant` (base type)
- Requires type casts in many places (we just fixed this)
- Factory pattern needed to preserve types across method chains

**Evidence**: We added `FluentChainBuilder.create<G>()` factory to preserve generics.

**Recommendation**: Document the grant system clearly. Consider simplifying to:
- `Context` (always has full grants) for scripts
- `RestrictedContext<G>` for production with explicit grants

---

### 5. **Inconsistent Provider Patterns**

Some providers follow patterns, others don't:

| Pattern | Used By | Not Used By |
|---------|---------|-------------|
| Real/Mock split | proxmox, shell | community-scripts |
| `create*API()` factory | proxmox | ssh (uses class directly) |
| Types in separate file | most | some inline types |

**Recommendation**: Create `packages/provider-template/` as reference implementation. Document the standard provider pattern.

---

### 6. **Script Accumulation**

The `scripts/` directory has **108 files** including many one-off debug scripts.

**Recommendation**: 
1. Move reusable scripts to `examples/`
2. Delete obsolete debug scripts
3. Keep only essential tooling scripts

---

## Recommended Consolidations

### Phase 1: Low-Risk Cleanup

1. **Delete obsolete scripts** (debug-*, test-*, fix-* that are one-off)
2. **Consolidate client packages**: `client` + `client-core` → `client`
3. **Document provider pattern** in `docs/contributing/provider-guide.md`

### Phase 2: Provider Consolidation

1. **Create `@mset/providers`** umbrella package
2. **Move small providers** into it as sub-modules
3. **Keep large providers** (proxmox, kubernetes) standalone

### Phase 3: Executor Simplification

1. **Merge `provider-ssh`** into `executor/ssh`
2. **Integrate interactive executor** into main executor
3. **Single execution interface** with strategy pattern

---

## Developer Onboarding Friction

### What's Hard to Understand

1. **Grant System**: Why does `IContext<G>` need generics? What grants do I need?
2. **Topology**: When do I need middleware-topology? What does it do?
3. **Secret Resolution**: Why secretChain, vault, and withSecrets?
4. **Execution Modes**: Real vs Mock vs Trace vs Interactive - when to use each?

### Recommended Documentation

1. **Getting Started Guide**: 5-minute first script
2. **Architecture Overview**: Visual diagram of package relationships
3. **Grant System Explainer**: With type examples
4. **Provider Development Guide**: Template-based

---

## Immediate Actions

### High Impact, Low Effort

| Action | Effort | Impact |
|--------|--------|--------|
| Delete 50+ obsolete scripts | 1 hour | Reduces noise |
| Add `docs/architecture.md` | 2 hours | Reduces confusion |
| Provider pattern template | 2 hours | Standardizes future work |

### Medium Effort

| Action | Effort | Impact |
|--------|--------|--------|
| Consolidate client packages | 4 hours | Cleaner imports |
| Merge provider-ssh into executor | 8 hours | Less duplication |
| Create @mset/providers umbrella | 1 day | Simpler dependencies |

---

## Conclusion

The MSET client is **feature-rich but complex**. The main opportunities are:

1. **Reduce package count** from 40 to ~15 core packages
2. **Standardize patterns** across providers
3. **Improve documentation** significantly
4. **Clean up scripts directory**

These changes would make it significantly easier for new contributors to understand and extend the client.
