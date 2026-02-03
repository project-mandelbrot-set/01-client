# Recovery Research: StateGrant Auditing (AuditedPipeline)

**Date**: 2025-12-31  
**Status**: ✅ **IMPLEMENTED** — See `@mset/pipeline` package  
**Priority**: High (Enterprise/Compliance Value)  
**Source**: `auditable-state-propagation.md` from deleted `client-impl` package

> [!IMPORTANT]  
> **This document is historical context.** The feature described here has been fully implemented.
> - For implementation: See [`@mset/pipeline`](file:///config/Antigravity/project-mset-01-client/packages/core/pipeline)
> - For usage guide: See [Enterprise Pipeline Documentation](file:///config/Antigravity/project-mset-01-client/docs/enterprise/pipeline/README.md)
> - For implementation journey: See [`implementation-journey-stategrant-auditing.md`](file:///config/Antigravity/project-mset-01-client/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md)

---

## Executive Summary

The design document `auditable-state-propagation.md` (1,842 lines) specifies a comprehensive state auditing system that was **never implemented**. This document provides all information needed to implement it.

---

## What Exists vs. What Was Designed

| Component | Design Status | Implementation Status |
|-----------|---------------|----------------------|
| `StateGrant<K>` type | ✅ Designed | ✅ **EXISTS** in `@mset/grants` |
| `stateGrant(k)` factory | ✅ Designed | ✅ **EXISTS** in `@mset/grants` |
| `StateRegistry` interface | ✅ Designed | ❌ **MISSING** |
| `AuditedPipeline<Available>` class | ✅ Designed | ❌ **MISSING** |
| `setState()` / `getState()` on context | ✅ Designed | ❌ **MISSING** |
| Event sourcing (VALUE_SET, VALUE_READ) | ✅ Designed | ❌ **MISSING** |
| Dependency graph generation | ✅ Designed | ❌ **MISSING** |
| Audit trail export | ✅ Designed | ❌ **MISSING** |

---

## Value Proposition

### For Regulated Environments
Auditors need to answer:
- **What** values were used at each step?
- **Where** did each value originate?
- **When** was each transformation applied?
- **Who/What** performed the transformation?

### For Developers (Compile-Time Safety)
```typescript
// Step B: Requires 'tailscale-ip', sets 'ssh-session'
async function sshConnect<A extends 'tailscale-ip'>(  // Must have tailscale-ip
    pipeline: AuditedPipeline<A>
): Promise<AuditedPipeline<A | 'ssh-session'>> {
    const ip = pipeline.get('tailscale-ip', 'sshConnect');  // Guaranteed to exist!
    // ...
}
```

If you try to call `sshConnect()` without first running a step that provides `'tailscale-ip'`, you get a **compile error**.

---

## Implementation Reference (from Design Doc)

### 1. StateRegistry Interface

```typescript
// Location: packages/core/context/src/state-registry.ts (NEW)

/**
 * Central registry of all possible state keys and their types.
 * Extend via module augmentation.
 */
interface StateRegistry extends
    TailscaleStateKeys,
    SshStateKeys,
    DeploymentStateKeys {}

interface TailscaleStateKeys {
    'tailscale:device-ip': string;
    'tailscale:auth-key': string;
    'tailscale:device-id': string;
}

interface SshStateKeys {
    'ssh:session': SshSession;  // Define elsewhere
    'ssh:host-fingerprint': string;
    'ssh:command-output': string;
}

interface DeploymentStateKeys {
    'deployment:result': DeploymentOutput;  // Define elsewhere
}
```

### 2. StateEvent Types

```typescript
// Location: packages/core/context/src/state-events.ts (NEW)

type StateEvent =
    | { type: 'VALUE_SET'; key: string; value: unknown; source: string; timestamp: Date }
    | { type: 'VALUE_READ'; key: string; consumer: string; timestamp: Date }
    | { type: 'TRANSFORMATION'; input: string[]; output: string; transformer: string };
```

### 3. AuditedPipeline Class

```typescript
// Location: packages/core/context/src/audited-pipeline.ts (NEW)

import { StateRegistry } from './state-registry.js';
import { StateEvent } from './state-events.js';

/**
 * AuditedPipeline tracks state with phantom types AND event sourcing.
 * 
 * - `set()` returns new pipeline with key added to Available
 * - `get()` requires key to be in Available (compile-time check)
 * - All operations logged for audit trail
 */
export class AuditedPipeline<Available extends keyof StateRegistry = never> {
    private events: StateEvent[] = [];
    private values: Map<string, unknown> = new Map();
    
    /**
     * Set a state value. Expands the Available type parameter.
     */
    set<K extends keyof StateRegistry>(
        key: K,
        value: StateRegistry[K],
        source: string
    ): AuditedPipeline<Available | K> {
        this.events.push({ 
            type: 'VALUE_SET', 
            key, 
            value, 
            source, 
            timestamp: new Date() 
        });
        this.values.set(key as string, value);
        // Type assertion required for phantom type transformation
        return this as unknown as AuditedPipeline<Available | K>;
    }
    
    /**
     * Get a state value. Only callable if key is in Available.
     */
    get<K extends Available & keyof StateRegistry>(
        key: K,
        consumer: string
    ): StateRegistry[K] {
        this.events.push({ 
            type: 'VALUE_READ', 
            key: key as string, 
            consumer, 
            timestamp: new Date() 
        });
        return this.values.get(key as string) as StateRegistry[K];
    }
    
    /**
     * Export the full audit trail.
     */
    exportTrace(): AuditTrace {
        return {
            events: [...this.events],
            summary: this.buildDependencyGraph()
        };
    }
    
    private buildDependencyGraph(): Record<string, string[]> {
        const graph: Record<string, string[]> = {};
        const lastSetter: Record<string, string> = {};
        
        for (const event of this.events) {
            if (event.type === 'VALUE_SET') {
                lastSetter[event.key] = event.source;
            } else if (event.type === 'VALUE_READ') {
                // The consumer depends on whoever last set this value
                const dependsOn = lastSetter[event.key];
                if (dependsOn) {
                    graph[event.consumer] = graph[event.consumer] || [];
                    if (!graph[event.consumer].includes(dependsOn)) {
                        graph[event.consumer].push(dependsOn);
                    }
                }
            }
        }
        
        return graph;
    }
}

interface AuditTrace {
    events: StateEvent[];
    summary: Record<string, string[]>;
}
```

### 4. Integration with IContext

```typescript
// Location: packages/core/context/src/types.ts (MODIFY)

import { AuditedPipeline } from './audited-pipeline.js';

export interface IContext<G extends Grant> {
    // ... existing methods ...
    
    /**
     * Get the state pipeline for audited state tracking.
     * Available keys depend on what StateGrants are in G.
     */
    readonly pipeline: AuditedPipeline<ExtractStateKeys<G>>;
}

// Helper type to extract state keys from grants
type ExtractStateKeys<G extends Grant> = 
    G extends StateGrant<infer K> ? K : never;
```

---

## Git References (main-backup)

### Commit Where Design Was Created
```bash
# View the original design doc being added
git show dbd29b4:packages/client-impl/docs/research/auditable-state-propagation.md | head -100

# View commit that deleted client-impl (context for why it wasn't implemented)
git show 23a508fa --stat | head -30
```

### Related Commits on Current Main
| Commit | Description | Relevance |
|--------|-------------|-----------|
| `82c5b49` | feat(context): replace resolveSecret with grant-aware getSecret | Shows grant-aware pattern already implemented for secrets |
| `b1707fa` | feat(secrets): implement lazy, grant-aware secret resolution | Similar pattern to what StateGrant needs |

---

## Implementation Phases

### Phase 1: Core Types (1 day)
- [ ] Create `packages/core/context/src/state-registry.ts`
- [ ] Create `packages/core/context/src/state-events.ts`
- [ ] Create `packages/core/context/src/audited-pipeline.ts`
- [ ] Add tests

### Phase 2: Context Integration (1 day)
- [ ] Add `pipeline` property to `IContext`
- [ ] Wire up `StateGrant` checking
- [ ] Add `ExtractStateKeys<G>` helper type

### Phase 3: Provider Integration (2 days)
- [ ] Update providers to use `pipeline.set()` where they produce values
- [ ] Update providers to use `pipeline.get()` where they consume values
- [ ] Ensure audit events fire correctly

### Phase 4: Export & Tooling (1 day)
- [ ] Add `exportTrace()` to context
- [ ] Add JSON export format for compliance tools
- [ ] Add dependency graph visualization

---

## Success Criteria

From original design doc:
- [ ] No `as any` casts in step implementations
- [ ] Audit trail exportable for every pipeline execution
- [ ] Compile error when accessing unavailable state keys
- [ ] Dependency graph shows how each value was derived

---

## Test Cases

```typescript
// Test: Compile-time safety
it('should fail at compile time if accessing unset key', () => {
    const pipeline = new AuditedPipeline();
    // @ts-expect-error - 'ssh:session' not in Available
    pipeline.get('ssh:session', 'test');
});

// Test: Audit trail
it('should record VALUE_SET events', () => {
    const pipeline = new AuditedPipeline()
        .set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider');
    
    const trace = pipeline.exportTrace();
    expect(trace.events[0]).toMatchObject({
        type: 'VALUE_SET',
        key: 'tailscale:device-ip',
        value: '100.64.0.1',
        source: 'TailscaleProvider'
    });
});

// Test: Dependency graph
it('should build dependency graph from read/write patterns', () => {
    const pipeline = new AuditedPipeline()
        .set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider');
    
    // Simulate a consumer reading the value
    const ip = pipeline.get('tailscale:device-ip', 'SshProvider');
    
    const trace = pipeline.exportTrace();
    expect(trace.summary).toEqual({
        'SshProvider': ['TailscaleProvider']
    });
});
```

---

## Files to Create

| File | Purpose |
|------|---------|
| `packages/core/context/src/state-registry.ts` | Type registry for state keys |
| `packages/core/context/src/state-events.ts` | Event types for audit trail |
| `packages/core/context/src/audited-pipeline.ts` | Main AuditedPipeline class |
| `packages/core/context/src/state-helpers.ts` | ExtractStateKeys and other helpers |
| `packages/core/context/tests/audited-pipeline.test.ts` | Tests |

---

## Decision Points

1. **Integration Level**: Add `pipeline` to `IContext`, or create separate `AuditedContext`?
2. **Extensibility**: Use module augmentation for `StateRegistry`, or closed type?
3. **Persistence**: Store events in memory only, or support external sinks?
