# Refactoring Scope: The "Unified Type" Migration

## Executive Summary
This document serves as the **Master Checklist** for the refactoring effort. It identifies every file that must be modified to move from "Closed Unions" to "Open Registries".

**Total Estimated Impact**:
-   **Core Packages**: 4 (`@mset/topology`, `@mset/executor`, `@mset/audit`, `@mset/grants`)
-   **Files to Modify**: ~12
-   **New Packages**: 1 (`@mset/types` - The "Socket")

---

## Phase 1: The "Socket" (New Package)
We need a central place for the empty interfaces that plugins will augment.

- [ ] **Create `@mset/types`**
    - [ ] `package.json`
    - [ ] `src/index.ts` (Exporting the empty interfaces)
        -   `export interface NodeTypes {}`
        -   `export interface ConnectionMethods {}`
        -   `export interface AuditEvents {}`
        -   `export interface GrantTypes {}`

---

## Phase 2: Topology Migration
**Goal**: Convert `NodeType` from a Union to `keyof NodeTypes`.

- [ ] **`packages/topology/src/types.ts`**
    -   [ ] Remove `export type NodeType = 'host' | ...`
    -   [ ] Import `NodeTypes` from `@mset/types`
    -   [ ] Define `export type NodeType = keyof NodeTypes`
- [ ] **`packages/topology/src/graph.ts`**
    -   [ ] Update validation logic to check against a Registry instead of hardcoded strings.

---

## Phase 3: Executor Migration
**Goal**: Decompose `RealExecutor` into a Registry of Handlers.

- [ ] **`packages/executor/src/types.ts`**
    -   [ ] Define `interface IExecutorHandler<TStep>`
- [ ] **`packages/executor/src/registry.ts`** (New File)
    -   [ ] Implement `ExecutorRegistry`
- [ ] **`packages/executor/src/real/executor.ts`**
    -   [ ] **DESTRUCTIVE**: Remove the giant `if/else` block.
    -   [ ] Inject `ExecutorRegistry`.
    -   [ ] Delegate execution: `registry.get(step.type).execute(step)`
- [ ] **`packages/executor/src/ssh/index.ts`** (and others)
    -   [ ] Create `SshExecutorHandler`
    -   [ ] Create `LxcExecutorHandler`
    -   [ ] Create `DockerExecutorHandler`

---

## Phase 4: Audit Migration
**Goal**: Allow plugins to define custom audit events.

- [ ] **`packages/audit/src/types.ts`**
    -   [ ] Remove `export type AuditAction = ...`
    -   [ ] Import `AuditEvents` from `@mset/types`
    -   [ ] Define `export type AuditAction = keyof AuditEvents`
- [ ] **`packages/audit/src/collector.ts`**
    -   [ ] Update `log()` to accept generic event data based on the key.

---

## Phase 5: Grant Migration
**Goal**: Allow new Grant types (e.g., `K8sGrant`).

- [ ] **`packages/grants/src/types.ts`**
    -   [ ] Remove `export type Grant = CapGrant | ...`
    -   [ ] Import `GrantTypes` from `@mset/types`
    -   [ ] Define `export type Grant = GrantTypes[keyof GrantTypes]`

---

## Phase 6: Plugin Updates (The "Augmentation")
We must update existing providers to "plug in" to the new system.

- [ ] **`packages/provider-ssh`**
    -   [ ] `src/index.ts`: Add `declare module '@mset/types' { ... }`
    -   [ ] Register `SshExecutorHandler`
- [ ] **`packages/provider-proxmox`**
    -   [ ] `src/index.ts`: Add `declare module '@mset/types' { ... }` for `lxc`
    -   [ ] Register `LxcExecutorHandler`
- [ ] **`packages/provider-docker`**
    -   [ ] `src/index.ts`: Add `declare module '@mset/types' { ... }` for `docker`
    -   [ ] Register `DockerExecutorHandler`

---

## Verification Checklist
- [ ] **Compilation**: `pnpm build` passes for the monorepo.
- [ ] **Autocomplete**: IDE suggests `'ssh'` when typing `NodeType`.
- [ ] **Runtime**: `mset().ssh().exec()` still works (Handlers are registered correctly).

## Integration with Other Research

We evaluated other research proposals to ensure alignment with this refactor.

### 1. K3s / Kubernetes Support (`architecture_design.md`)
**Recommendation: DEFER & USE AS VALIDATION**
-   **Why**: This proposal introduces new types (`k8s`, `helm`). Implementing it *now* would worsen the sprawl.
-   **Plan**: Implement K3s support *immediately after* Phase 6 as the **First Official Plugin** (`@mset/provider-k8s`). This will validate that the new architecture works.

### 2. Zero-Config Ergonomics (`ergonomics-vs-python.md`)
**Recommendation: INTEGRATE INTO CORE**
-   **Why**: Features like "Ambient Vault" and "Local-First" affect the `mset()` entry point.
-   **Plan**: When rewriting the `FluentChainBuilder` (implied by the move to Registries), we should bake in these ergonomic defaults.
    -   Default to `LocalExecutor` if no topology is provided.
    -   Auto-load `.mset.key` if present.
