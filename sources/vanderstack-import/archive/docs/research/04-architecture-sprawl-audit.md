# Architecture Audit: Foundation Deep Dive

## Executive Summary

**Verdict**: The Core Foundation (`@mset/topology`, `@mset/executor`) violates the Open/Closed Principle. It is not possible to add new infrastructure types (e.g., `k8s-pod`) without modifying the core packages.

## 1. Topology Violations

The `NodeType` and `ConnectionMethod` are hardcoded union types in `@mset/topology`.

**File**: `packages/topology/src/types.ts`
```typescript
// ❌ Hardcoded Union - Closed for extension
export type NodeType = 'host' | 'lxc' | 'docker' | 'k8s-pod' | 'tailscale' | 'vm' | 'local';

export type ConnectionMethod = 'ssh' | 'lxc' | 'docker' | 'tailscale' | 'k8s-exec' | 'local';
```

**Impact**: To add a new type (e.g., `aws-lambda`), you must:
1.  Modify `packages/topology/src/types.ts`.
2.  Recompile the entire topology package.
3.  Update all consumers to handle the new case.

## 2. Executor Coupling

The `RealExecutor` contains hardcoded logic for specific connection methods, effectively acting as a "God Executor".

**File**: `packages/executor/src/real/executor.ts`
```typescript
// ❌ Coupling: Executor knows about Docker details
} else if (method === 'docker' && params && 'container' in params) {
    const dockerParams = params as { container: string; runtime?: 'docker' | 'podman' };
    // ...
}
```

**Impact**: The "Executor" is not generic. It is a monolithic implementation of every supported connection method.

## 3. Grant System Rigidity

The `Grant` type is also a discriminated union, which means adding new capability types requires modifying the core.

**File**: `packages/grants/src/types.ts`
```typescript
export type Grant = 
    | CapGrant 
    | SecGrant 
    | PlatGrant 
    | TopoGrant 
    | StateGrant 
    | ResourceGrant 
    | EnvGrant;
```

## Proposed Solution: Registry Pattern & Generics

### 1. Generic Topology
Make `NodeType` and `ConnectionMethod` generic strings or allow module augmentation.

```typescript
export type NodeType = string; // Or use a registry
```

### 2. Pluggable Executors
Instead of one `RealExecutor` with a giant switch statement, use a **Chain of Responsibility** or **Middleware** pattern where providers register their own execution logic.

```typescript
// @mset/provider-docker
registerExecutorStrategy('docker', (step) => { ... });
```

### 3. Open Grant System
Allow extensions to define their own Grant types that satisfy a `IGrant` interface, rather than a hardcoded union.

## Historical Analysis (`main-backup`)

We reviewed the `main-backup` branch to see if this coupling is a recent regression.

**Findings**:
- **Persistent Coupling**: The `RealExecutor` in `main-backup` (in `packages/exec-real`) also contained hardcoded logic for `lxc` and `docker`.
- **Evolution**: The architecture has *always* been coupled at the execution layer. The "Opt-In" philosophy was applied to the *consumer* side (Context API) but not the *implementer* side (Executor).
- **Conclusion**: This is a foundational design flaw, not a recent "sprawl". It requires a refactor of the core interfaces, not just a cleanup.

## 4. Cross-Cutting Concerns Audit

### Secrets (Status: ✅ Good)
The `@mset/secrets` package uses an interface-based design (`ISecretProvider`).
- **Open**: You can implement `ISecretProvider` to add a new backend (e.g., AWS Secrets Manager) without modifying the core.
- **Verdict**: This is the pattern we should emulate elsewhere.

### Audit (Status: ❌ Bad)
The `@mset/audit` package relies on hardcoded union types for events.

**File**: `packages/audit/src/types.ts`
```typescript
// ❌ Closed for extension
export type AuditAction = 'exec' | 'assertGrant' | 'spawn' | ...;
export type EvidenceEventType = 'secret:resolved' | 'ssh:connected' | ...;
```

**Impact**: A provider cannot define its own audit event types (e.g., `k8s:pod-created`). It must coerce its events into existing types or modify the core.
