# Design: Progressive Execution Modes

## Overview

**Progressive Execution Modes** allows per-step mode overrides in the MSET fluent chain API, enabling incremental promotion from mock → trace → dryrun → real execution.

## Problem Statement

Currently, execution mode is all-or-nothing:
```typescript
mset({ mock: true })   // Everything mocked
mset({ mock: false })  // Everything real
```

This prevents developers from incrementally verifying their deployment chain.

## Solution

Add an optional `mode` parameter to chain methods that cascades down the topology:

```typescript
type ExecutionMode = 'real' | 'mock' | 'trace' | 'dryrun' | 'inherit';

mset({ mock: false })
  .ssh('gateway', { mode: 'real' })      // Verify SSH works
  .pct(100, { mode: 'trace' })           // Log only, don't exec
  .docker('caddy', { mode: 'inherit' })  // Inherits 'trace' from parent
  .exec('caddy reload');
```

## Design Principles

1. **Opt-In**: Default behavior unchanged. `mode` is always optional.
2. **Cascade**: Mode inherits down the chain unless overridden.
3. **Type-Safe**: Invalid mode combinations are compile-time errors.
4. **Auditable**: Audit log shows mode used for each step.

## API Changes

### ChainStep Types
```typescript
interface ChainStepOptions {
  mode?: ExecutionMode;
}

interface SshOptions extends ChainStepOptions {
  user?: string;
  keySecret?: string;
}
```

### promoteToReal() Helper
```typescript
mset({ mock: true })
  .ssh('host')
  .promoteToReal()  // Everything after this point is real
  .pct(100)
  .exec('...');
```

## Mode Cascade Logic

```
mset({ mock: true })        → mode = 'mock'
  .ssh('host')              → mode = 'mock' (inherited)
  .pct(100, {mode:'real'})  → mode = 'real' (override)
  .docker('caddy')          → mode = 'real' (inherited from pct)
```

## Implementation Phases

### Phase 1: Core Types
- Add `ExecutionMode` type to `@mset/executor`
- Add `mode` field to `ChainStep` interface

### Phase 2: Chain Builder
- Modify `FluentChainBuilder` to track mode per step
- Implement mode cascade in `exec()`

### Phase 3: Promotion Helper
- Add `promoteToReal()`, `promoteToMock()`, `promoteTo(mode)` methods

### Phase 4: Evidence
- Capture mode in step results for auditability

## Backwards Compatibility

| Scenario | Behavior |
|----------|----------|
| `mset({ mock: true })` | All steps mock (unchanged) |
| `mset({ mock: false })` | All steps real (unchanged) |
| `mset().ssh('x', { mode: 'trace' })` | SSH step uses trace executor |

## Verification Plan

1. Unit tests for mode cascade logic
2. Integration test with multi-hop chain
3. Dogfood with antigravity-manager deployment
