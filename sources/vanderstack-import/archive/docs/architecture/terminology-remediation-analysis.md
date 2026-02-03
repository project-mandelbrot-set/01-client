# Terminology Remediation Analysis

> **Status**: Updated 2026-01-20 — All Phase 1 renames complete

---

## Completed Renames ✅

| Commit | Old Name | New Name | Files |
|--------|----------|----------|-------|
| `c54cb99` | `IContextVisitor` | `Observer` | 20+ |
| `d4dc7a6` | `IContextExtension` | `Extension` | 41 |
| `f8c1a13` | `Extension` | `DomainExtension` | 39 |
| `82b743f` | `UpgradeProvider` | `ChainProjection` | 22 |
| `82b743f` | `upgrade()` | `project()` | — |
| `0e3c448` | `IContext` | `Session` | 98 |
| `1eaef8a` | `ContextKernel` | `SessionKernel` | 37 |
| `7e2b0ec` | `FeatureProvider` | `Plugin` | 35 |
| `7e2b0ec` | `ContextFeatureProvider` | `ContextPlugin` | — |
| `09e3c35` | `ContextPlugin` | `SessionPlugin` | 34 |
| `09e3c35` | `HasContext` | `HasSession` | — |
| `191da44` | `spawn()` | `fork()` | 122 |
| `191da44` | `SpawnOptions` | `ForkOptions` | — |
| `191da44` | `onSpawn` | `onFork` | — |

---

## Remaining Terminology

### Tier 1: Kernel → Chain Family

| Current | Proposed | Notes |
|---------|----------|-------|
| `SealedKernel` | `SealedBaseChain` | Base type |
| `MergingKernel` | `MergingChain` | Layer 1 |
| `StrategicKernel` | `StrategicChain` | Layer 2 |
| `GrantKernel<G>` | `GrantedChain<G>` | Layer 3 |
| `SessionKernel<G>` | `SessionChain<G>` | Final layer (already renamed from ContextKernel) |
| `KernelMeta` | `ChainMeta` | Metadata type |

---

### Tier 2: Deferred Architectural Changes

| Current | Proposed | Why Deferred |
|---------|----------|--------------|
| `Provider<API, G>` (core) | `Accessor<API>` | Different interface shape |
| `use()` (core) | `access()` | Behavioral change |
| `use()` (client) | `add()` | Depends on Kernel→Chain |

---

## Summary

- **10+ terminology renames** completed
- **~500+ files** updated across codebase
- Core packages build successfully
- Pre-existing `@mset/topology` build issue unrelated to renames
