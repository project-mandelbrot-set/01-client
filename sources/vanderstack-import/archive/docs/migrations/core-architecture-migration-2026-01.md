# Core Architecture Migration Plan

> **Date**: 2026-01-07  
> **Status**: APPROVED  
> **Approach**: Clean Break (no deprecation markers)

---

## Executive Summary

This migration overhauls the core system to reduce the 2,709-line `FluentChainBuilder` god object to ~500 lines, enables trace-by-default for philosophy compliance, unifies error handling, and consolidates the relay implementation.

### Goals

| Goal | Before | After |
|------|--------|-------|
| Chain builder size | 2,709 lines | ~500 lines |
| Default execution mode | `'real'` | `'trace'` |
| Types location | Inline in chain-builder | Dedicated `types.ts` |
| Error pattern | Mixed | Unified `AgentDiagnosticError` |
| Relay duplication | 3 places | 1 place (TransferProvider) |

---

## Phase 1: Foundation (Types & Trace Default)

### 1.1 Extract Types to Dedicated File

**Goal**: Move all interfaces from `chain-builder.ts` to `types.ts`

**Interfaces to Extract**:
- StepModeOptions, MsetOptions, MsetTraceRecord
- ExecOptions, PtyOptions, ChainExecResult, ChainStreamChunk, ChainContext
- SshOptions, LxcOptions, DockerOptions
- SessionState, SessionOptions, ExecThenable
- WriteFileOptions, ReadFileResult, ReadFileOptions
- RelayProgress, RetryOptions, RelayTransferOptions, RelayDiagnostics, RelayTransferResult
- ChainDeploymentContext, ChainDeploymentStep, ChainDeploymentOptions, ChainDeploymentResult
- ExecScriptOptions, ServiceApi, ServiceStatusResult, LogsResult

**Files Changed**:
- [NEW] `packages/client/client-fluent/src/types.ts`
- [MODIFY] `packages/client/client-fluent/src/chain-builder.ts`
- [MODIFY] `packages/client/client-fluent/src/index.ts`

---

### 1.2 Enable Trace by Default

**Goal**: Change default execution mode from `'real'` to `'trace'`

**Change in resolveMode()**:
```typescript
// Before
return 'real';  // Philosophy violation

// After  
return 'trace'; // Pit of Success
```

---

## Phase 2: Chain Builder Decomposition

### 2.1 Extract Chain Executor Module
- New file: `chain-executor.ts` (~300 lines)
- Methods: exec(), execStream(), execScript()

### 2.2 Extract File Operations Module
- New file: `chain-files.ts` (~150 lines)
- Methods: writeFile(), readFile()

### 2.3 Extract Session Module
- New file: `chain-session.ts` (~150 lines)
- Methods: session(), waitFor(), wrapCommandWithSession()

### 2.4 Extract Service Module  
- New file: `chain-service.ts` (~100 lines)
- Class: ServiceApi with status(), restart(), stop(), start(), logs()

### 2.5 Extract Secrets Module
- New file: `chain-secrets.ts` (~150 lines)
- Methods: vault(), getSecret(), tryAutoLoadVault(), tryResolveKeySecret()

---

## Phase 3: Relay Consolidation

### 3.1 Inline @mset/relay into TransferProvider
1. Copy relay core logic into `provider-transfer/src/relay-core.ts`
2. Update TransferProvider to use inline logic
3. Remove `relay()` method from FluentChainBuilder (clean break)
4. Update `@mset/relay` to re-export from TransferProvider

### 3.2 Remove deploy() from ChainBuilder
- Remove method (clean break)
- Types remain in provider-deployment

---

## Phase 4: Unified Error Handling

### 4.1 Create Error Factory
New file: `packages/tooling/agent-errors/src/factories.ts`

```typescript
export const errors = {
    connection: (host, cause?) => new AgentDiagnosticError({...}),
    timeout: (command, timeoutMs) => new AgentDiagnosticError({...}),
    permission: (path, operation) => new AgentDiagnosticError({...}),
    secretNotFound: (key, availableKeys) => new AgentDiagnosticError({...}),
    vaultNotLoaded: () => new AgentDiagnosticError({...}),
};
```

### 4.2 Apply Error Factory Throughout
Replace inline `throw new Error()` with factory calls across all modules.

---

## Phase 5: Final Cleanup

- Update exports in index.ts
- Update FEATURE_INVENTORY.md
- Create migration tests

---

## File Structure After Migration

```
packages/client/client-fluent/src/
├── index.ts              → Re-exports
├── types.ts              → All interfaces (~400 lines)
├── chain-builder.ts      → Core builder (~500 lines)
├── chain-executor.ts     → exec/execStream/execScript (~300 lines)
├── chain-files.ts        → writeFile/readFile (~150 lines)
├── chain-session.ts      → session/waitFor (~150 lines)
├── chain-service.ts      → service API (~100 lines)
├── chain-secrets.ts      → vault/getSecret (~150 lines)
└── use-providers.ts      → Provider composition (existing)
```

---

## Commit Order

1. feat(client-fluent): extract types to dedicated module
2. feat(client-fluent): enable trace-by-default
3. refactor(client-fluent): extract chain-executor module
4. refactor(client-fluent): extract chain-files module
5. refactor(client-fluent): extract chain-session module
6. refactor(client-fluent): extract chain-service module
7. refactor(client-fluent): extract chain-secrets module
8. refactor(provider-transfer): inline relay core logic
9. refactor(client-fluent): remove relay() method (clean break)
10. refactor(client-fluent): remove deploy() method (clean break)
11. feat(agent-errors): add error factory
12. refactor: apply error factory throughout
13. docs: update FEATURE_INVENTORY.md

---

## Success Criteria

- [ ] FluentChainBuilder < 600 lines
- [ ] All tests pass
- [ ] Default mode is trace
- [ ] No relay() or deploy() on chain builder
- [ ] Error factory in use
- [ ] FEATURE_INVENTORY updated
