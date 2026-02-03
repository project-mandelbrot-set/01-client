# Case Study: Fluent API Provider Composition Enhancement

> **Date**: 2026-01-03  
> **Author**: Architecture Team  
> **Status**: In Progress  
> **Packages Affected**: `@mset/client-fluent`, future `provider-diagnostics`, `provider-system`

---

## Executive Summary

This case study documents the enhancement of `FluentChainBuilder` from a god object (~2,000 lines) to a composable provider pattern. The goal is to enable scaling to dozens/hundreds of tools without bloating the core chain builder.

---

## Problem Statement

### Original Architecture

```typescript
// Every new method adds to this class - grows forever
class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, 
    SshChainBuilder, LxcChainBuilder, DockerChainBuilder {
    
    // Connection methods (core)
    ssh() { }
    pct() { }
    docker() { }
    exec() { }
    
    // Provider-level methods (should be extracted)
    logs() { }               // ← Diagnostics concern
    diagnosticSnapshot() { } // ← Diagnostics concern
    hasCommands() { }        // ← System concern
    rebootAndWait() { }      // ← System concern
    service() { }            // ← System concern
    // ... hundreds more coming?
}
```

### Metrics Before Refactor

| Metric | Value | Assessment |
|--------|-------|------------|
| File Size | 1,974 lines | ❌ Too large |
| Outline Items | 149 | ❌ Too many responsibilities |
| Interfaces Implemented | 5 | ❌ Single class, all concerns |

---

## Design Decision: Composable `.use()` Pattern

### Chosen Approach

```typescript
// Providers compose onto chain via use()
await mset().ssh('host')
    .use(DiagnosticsProvider, SystemProvider)
    .logs({ lines: 50 })           // from DiagnosticsProvider
    .service('k3s').restart();     // from SystemProvider
```

### Key Design Principles

1. **Flat namespace by default** - Methods merge directly onto chain
2. **Compile-time conflict detection** - TypeScript errors if methods collide
3. **Namespace escape hatch** - For conflicts, use `{ namespace: 'ns' }`
4. **Lazy provider attachment** - Providers instantiated on first method call

---

## Implementation Journey

### Phase 1: Infrastructure (Completed)

#### Created `use-providers.ts` (232 lines)

**What Worked Well:**
- TypeScript's `Extract<keyof A, keyof B>` cleanly detects overlapping keys
- Proxy pattern enables lazy provider attachment
- Type overloads (`UseSingle`, `UseTwo`, `UseThree`) provide clean DX

**Challenges Encountered:**

##### Challenge 1: `ExecThenable` vs `Promise` Type Mismatch

```typescript
// ChainExecutor interface originally had:
exec(command: string): Promise<{ stdout, stderr, exitCode }>

// But FluentChainBuilder.exec returns:
ExecThenable  // A thenable, not a Promise
```

**Error**: `Type 'ExecThenable' is missing properties: catch, finally, [Symbol.toStringTag]`

**Solution**: Changed to `PromiseLike` which is the minimal thenable contract:
```typescript
exec(command: string): PromiseLike<{ stdout: string; stderr: string; exitCode: number }>
```

**Lesson**: When designing interfaces for thenables, use `PromiseLike<T>` not `Promise<T>`.

---

##### Challenge 2: `Session<G>` Generic Constraint

```typescript
// First attempt - missing type argument
attach(ctx: Session): API  // TS2314: requires 1 type argument

// Second attempt - wrong constraint
attach(ctx: Session<unknown>): API  // TS2344: 'unknown' doesn't satisfy 'Grant'

// Final working version
import type { Grant } from '@mset/grants';
attach(ctx: Session<Grant>): API
```

**Lesson**: When working with generic types from other packages, always check their constraints. `Session<G>` requires `G extends Grant`.

---

##### Challenge 3: Type Cast in `use()` Method

```typescript
// Original - type error
return createProviderProxy(this, providers) as this;

// Error: Type 'this' is not assignable to type 'ChainExecutor'

// Solution - double cast through unknown
return createProviderProxy(
    this as unknown as ChainExecutor, 
    providers
) as unknown as this;
```

**Lesson**: When TypeScript can't verify structural compatibility between complex types, the `as unknown as T` pattern provides an escape hatch. The Proxy provides runtime type safety.

---

### Files Created/Modified

| File | Action | Lines | Purpose |
|------|--------|-------|---------|
| `src/use-providers.ts` | NEW | 233 | Provider composition types + Proxy |
| `src/chain-builder.ts` | MODIFIED | +70 | `use()`, `getContext()`, `getHost()` |
| `src/index.ts` | MODIFIED | +8 | New exports |

### New Types Exported

```typescript
// From use-providers.ts
export interface ChainProviderFactory<API> {
    readonly name: string;
    getAPIShape(): API;
    attach(ctx: Session<Grant>): API;
    attachToChain?(chain: ChainExecutor): API;
}

export interface ChainExecutor {
    exec(cmd: string): PromiseLike<{ stdout, stderr, exitCode }>;
    getContext(): Session<Grant>;
    getHost(): string;
}

export type UseTwo<Chain, P1, P2>  // Compile-time conflict detection
export type UseThree<Chain, P1, P2, P3>
```

---

## Verification Results

| Check | Status |
|-------|--------|
| Build passes | ✅ |
| DTS generation | ✅ |
| 79 existing tests | ✅ Pass |
| Type inference | ✅ Working |

---

## Design Decision: Clean Break Migration

> **Decision Date**: 2026-01-03  
> **Decision**: Remove old methods entirely, not deprecate

### Rationale

1. **Pit of Success** - New developers should find only one way to do things, and that way should be correct
2. **No Misleading Artifacts** - `@deprecated` annotations leave breadcrumbs that confuse newcomers
3. **Clean Codebase** - Removing ~400 lines of duplicate code is better than maintaining two implementations
4. **Clear Documentation** - New developers should encounter the `.use()` pattern from day one

### What This Means

```typescript
// ❌ Old pattern (will be REMOVED, not deprecated)
await mset().ssh('host').logs({ lines: 50 });

// ✅ New pattern (only way)
await mset().ssh('host').use(DiagnosticsProvider).logs({ lines: 50 });
```

### Migration Impact

| Aspect | Deprecation Approach | Clean Break Approach |
|--------|---------------------|----------------------|
| Old scripts | Continue working | Must update |
| New developers | See confusing `@deprecated` | See only correct pattern |
| Codebase | +400 lines of dead code | -400 lines |
| Maintenance | Two code paths | One code path |

**We chose Clean Break** because the fluent API is internal tooling used by AI agents - not a public npm library with external consumers. Breaking changes are acceptable.

---

## Verification Results

| Check | Status |
|-------|--------|
| Build passes | ✅ |
| DTS generation | ✅ |
| 79 existing tests | ✅ Pass |
| Type inference | ✅ Working |

---


## Phase 4: Clean Break Migration ✅ COMPLETE

### What Was Removed

| File | Before | After | Lines Removed |
|------|--------|-------|---------------|
| `chain-builder.ts` | 2,042 | 1,694 | **-348** |
| `chain-builder.test.ts` | 709 | 558 | **-151** |
| Bundle (index.js) | 37.46 KB | 31.39 KB | **-6.07 KB** |

### Methods Removed from FluentChainBuilder

These methods were **completely removed** (not deprecated):
- `logs()` → Use `DiagnosticsProvider.logs()`
- `diagnosticSnapshot()` → Use `DiagnosticsProvider.snapshot()`
- `hasCommands()` → Use `SystemProvider.hasCommands()`
- `rebootAndWait()` → Use `SystemProvider.rebootAndWait()`
- `service()` → Use `SystemProvider.service()`
- `convertSinceToJournalctl()` (private helper)

### Migration Note Left in Code

```typescript
// NOTE: logs(), diagnosticSnapshot(), hasCommands(), rebootAndWait(), service()
// have been moved to @mset/provider-diagnostics and @mset/provider-system
// Use chain.use(DiagnosticsProvider, SystemProvider) to access these methods.
```

### Verification Results

| Check | Status |
|-------|--------|
| Build passes | ✅ |
| All 61 tests pass | ✅ |
| DTS generation | ✅ |
| Bundle size reduced | ✅ -6.07 KB |

### Lesson Learned: sed for Large Removals

`replace_file_content` struggled with large multi-line removals. Using `sed -i -e 'N,Md'` was more reliable for removing ~350 lines at once.


---

## Key Learnings

### TypeScript Patterns That Worked

1. **Conditional types for conflict detection**
   ```typescript
   type HasConflict<A, B> = Extract<keyof A, keyof B> extends never ? false : true;
   ```

2. **Proxy for lazy attachment**
   ```typescript
   return new Proxy(chain, {
       get(target, prop) {
           if (prop in target) return target[prop];
           // Find provider with this method...
       }
   });
   ```

3. **Type overloads for clean DX**
   ```typescript
   use<P1>(p1: Factory<P1>): this & P1;
   use<P1, P2>(p1: Factory<P1>, p2: Factory<P2>): this & Merged<P1, P2>;
   ```

### Pitfalls to Avoid

1. **Don't assume `Promise` for thenables** - Use `PromiseLike`
2. **Check generic constraints in imported types** - `Session<G extends Grant>`
3. **Complex type casts need `unknown` intermediate** - `as unknown as T`

---

## Appendix: Full Type System for Conflict Detection

```typescript
// Extract common keys (conflicts)
type CommonKeys<A, B> = Extract<keyof A, keyof B>;

// Check if conflict exists
type HasConflict<A, B> = CommonKeys<A, B> extends never ? false : true;

// Get conflicting method names
type ConflictingMethods<A, B> = CommonKeys<A, B>;

// Produce compile error for conflicts
type ConflictError<Methods> = {
    readonly __CONFLICT_ERROR__: `Conflict: ${Methods & string}. Use namespace.`;
};

// Merge or error
type MergedProviders<A, B> = HasConflict<A, B> extends true
    ? ConflictError<ConflictingMethods<A, B>>
    : A & B;
```
