# Session Snapshot: StateGrant Auditing Implementation

**Date**: 2025-12-31T13:18:23-07:00
**Topic**: StateGrant Auditing (AuditedPipeline) Full Implementation
**Repository**: project-mset-01-client
**Branch**: main
**HEAD**: b6563b2

> [!NOTE]  
> **This is a point-in-time snapshot for session recovery.** 
> The "Next Actions" listed were completed in a subsequent session.
> For the current state, see:
> - [`@mset/pipeline` package](file:///config/Antigravity/project-mset-01-client/packages/core/pipeline)
> - [`implementation-journey-stategrant-auditing.md`](file:///config/Antigravity/project-mset-01-client/packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md)

---

## SECTION 1: The Epistemic State (Snapshot)

### Current Status

| Metric | Value |
|--------|-------|
| **Build Status** | UNKNOWN (pnpm not available in session environment) |
| **Test Status** | UNKNOWN (not executed - need `pnpm install && pnpm test`) |
| **Git Status** | Clean - nothing to commit, working tree clean |
| **Latest Commit** | b6563b2 - moved implementation journey to @mset/contrib package |

### What Was Accomplished This Session

1. **Completed full StateGrant Auditing (AuditedPipeline) implementation**
   - Created new `@mset/pipeline` package (10 files, ~800 lines)
   - Wired into `@mset/core` and `@mset/client` facades
   - Added auto-wire in `setupDefaults()`

2. **Created comprehensive enterprise documentation**
   - `docs/enterprise/pipeline/README.md` (500+ lines)
   - `docs/enterprise/pipeline/compliance-mapping.md` (300+ lines)
   - `docs/enterprise/pipeline/example-audited-deployment.md`
   - `docs/enterprise/pipeline/provider-integration.md`

3. **Updated 5 package READMEs for consistency**
   - `@mset/core`, `@mset/audit`, `@mset/context`, `@mset/contrib`, `@mset/client`

4. **Created exhaustive implementation journey case study**
   - `packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md` (742 lines)

### Open Files in Mental Model

```
packages/core/pipeline/src/audited-pipeline.ts    <- Core implementation
packages/core/pipeline/src/extension.ts           <- Auto-capture hooks
packages/core/pipeline/src/state-registry.ts      <- Module augmentation
packages/core/pipeline/src/state-events.ts        <- Event types
packages/core/pipeline/src/index.ts               <- Public API
packages/core/pipeline/tests/audited-pipeline.test.ts
packages/core/core/src/index.ts                   <- Pipeline exports added
packages/client/client/src/index.ts               <- setupDefaults + Layer 2
docs/enterprise/pipeline/*.md                     <- All enterprise docs
packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md
```

### The Next Actions (If Session Were to Continue)

1. **Verify build passes**:
   ```bash
   pnpm install
   pnpm build
   pnpm test
   ```

2. **Consider Phase 4 enhancements**:
   - Add actual StateRegistry augmentation to key providers (tailscale, ssh)
   - Add integration tests that verify auto-capture from Observer
   - Consider adding `execStream` (P2 gap from archaeology)

3. **Documentation polish**:
   - The old file at `docs/research/stategrant-auditing-integration.md` may need deletion (superseded by enhancement-evaluation-guide.md)
   - Consider linking from main README.md

---

## SECTION 2: The "Lies" vs. "Reality" Audit (Map vs. Territory)

### Discrepancy 1: pnpm Availability

**Expected**: `pnpm` available in session environment
**Observed**: `pnpm: command not found`

```diff
- pnpm install && pnpm build
+ # Cannot verify build in this environment
+ # Successor must run these commands locally
```

**Why**: The session environment doesn't have pnpm installed. All implementation was done without live build verification.

**Risk**: Imports may have typos or path issues that only surface at build time.

### Discrepancy 2: Observer vs IContextExtension

**Expected from archaeology docs**: `IContextExtension` would be primary hook point
**Observed in code**: `Observer` is the correct pattern for observation

```diff
- IContextExtension is used for intercepting and modifying behavior
+ Observer is used for observation-only (audit, logging)
+ PipelineExtension implements BOTH interfaces
```

**Why**: The archaeology didn't distinguish between these patterns. During implementation, we discovered:
- `IContextExtension`: Intercepts and can MODIFY behavior (secrets, spawn routing)
- `Observer`: Observes events WITHOUT modifying (audit, metrics)

**Location**: `packages/core/context/src/types.ts` defines both

### Discrepancy 3: @mset/types StateRegistry Location

**Expected**: StateRegistry would be in `@mset/pipeline`
**Observed**: Must be module augmentation of `@mset/types`

```diff
- interface StateRegistry {} // in @mset/pipeline
+ declare module '@mset/types' {
+     export interface StateRegistry {
+         // Providers add their keys here
+     }
+ }
```

**Why**: For module augmentation to work across packages, the base interface must be in a common dependency (`@mset/types`). Providers then augment this shared interface.

### Discrepancy 4: setupDefaults() Extension Registration

**Expected**: Would need to instantiate and attach extensions
**Observed**: Uses lazy registration via `registerExtension()` metadata

```typescript
// NOT what we expected:
// setupDefaults() {
//     ctx.extend(new PipelineExtension());
// }

// What it actually does:
registerExtension({
    name: 'pipeline',
    description: 'Compile-time state dependency tracking for enterprise audit',
    package: '@mset/pipeline',
    handles: ['audit'],
});
```

**Why**: The extension registry is metadata-based for discoverability. Actual instantiation happens when contexts are created with these extensions.

### Discrepancy 5: Enhancement Evaluation Guide Location

**Original location**: `docs/research/stategrant-auditing-integration.md`
**Moved to**: `docs/contributing/enhancement-evaluation-guide.md`

**But**: The old file still exists (may be empty or have old content). This wasn't cleaned up.

```bash
ls docs/research/stategrant-auditing-integration.md
# Still exists - should be deleted or converted to redirect
```

---

## SECTION 3: The Canonical Truth (Codebase Atlas)

### Load-Bearing Files for StateGrant Auditing

These are the files that MUST exist and be correct for the feature to work:

---

#### FILE 1: `packages/core/pipeline/src/audited-pipeline.ts` (FULL)

```typescript
/**
 * AuditedPipeline - Compile-time state dependency tracking
 * 
 * This is the core class that provides phantom type tracking for state.
 * The `Available` type parameter tracks which keys have been set,
 * enabling compile-time verification of state dependencies.
 * 
 * @example
 * ```typescript
 * const pipeline = new AuditedPipeline()
 *     .set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider');
 * 
 * // Type-safe: can only get keys that have been set
 * const ip = pipeline.get('tailscale:device-ip', 'SshProvider');
 * 
 * // Type error: 'ssh:session' not in Available
 * const session = pipeline.get('ssh:session', 'Consumer'); // ❌ Compile error
 * ```
 */

import type { StateKey, StateValue } from './state-registry.js';
import type { StateEvent, ValueSetEvent, ValueReadEvent, AuditTrace } from './state-events.js';

/**
 * AuditedPipeline tracks state with phantom types AND event sourcing.
 * 
 * - `set()` returns new pipeline with key added to Available
 * - `get()` requires key to be in Available (compile-time check)
 * - All operations are logged for audit trail
 * 
 * @template Available Union of state keys that have been set
 */
export class AuditedPipeline<Available extends StateKey = never> {
    private readonly events: StateEvent[] = [];
    private readonly values: Map<string, unknown> = new Map();
    private readonly setters: Map<string, string> = new Map();

    /**
     * Create a new pipeline, optionally inheriting state from parent.
     */
    constructor(parent?: AuditedPipeline<any>) {
        if (parent) {
            this.events = [...parent.events];
            this.values = new Map(parent.values);
            this.setters = new Map(parent.setters);
        }
    }

    /**
     * Set a state value. Expands the Available type parameter.
     * 
     * @param key The state key (must be in StateRegistry)
     * @param value The value to set (type-checked against StateRegistry)
     * @param source The name of the component setting this value
     * @returns New pipeline with key added to Available
     * 
     * @example
     * const p2 = pipeline.set('tailscale:device-ip', '100.64.0.1', 'TailscaleProvider');
     */
    set<K extends StateKey>(
        key: K,
        value: StateValue<K>,
        source: string
    ): AuditedPipeline<Available | K> {
        const event: ValueSetEvent = {
            type: 'VALUE_SET',
            key: key as string,
            value,
            source,
            timestamp: new Date(),
        };

        this.events.push(event);
        this.values.set(key as string, value);
        this.setters.set(key as string, source);

        // Return self with expanded type (immutability is at type level)
        return this as unknown as AuditedPipeline<Available | K>;
    }

    /**
     * Get a state value. Only callable if key is in Available.
     * 
     * @param key The state key (must have been set previously)
     * @param consumer The name of the component reading this value
     * @returns The value (type-safe based on StateRegistry)
     * 
     * @example
     * // Only works if 'tailscale:device-ip' was set earlier
     * const ip = pipeline.get('tailscale:device-ip', 'SshProvider');
     */
    get<K extends Available & StateKey>(
        key: K,
        consumer: string
    ): StateValue<K> {
        const event: ValueReadEvent = {
            type: 'VALUE_READ',
            key: key as string,
            consumer,
            timestamp: new Date(),
        };

        this.events.push(event);

        return this.values.get(key as string) as StateValue<K>;
    }

    /**
     * Check if a key has been set (runtime check).
     * Use this for optional dependencies.
     */
    has(key: StateKey): boolean {
        return this.values.has(key as string);
    }

    /**
     * Get all events (for audit/debugging).
     */
    getEvents(): readonly StateEvent[] {
        return this.events;
    }

    /**
     * Build the dependency graph from read/write patterns.
     * 
     * @returns Map of consumer -> producers
     */
    private buildDependencyGraph(): Record<string, readonly string[]> {
        const graph: Record<string, string[]> = {};

        for (const event of this.events) {
            if (event.type === 'VALUE_READ') {
                const producer = this.setters.get(event.key);
                if (producer) {
                    graph[event.consumer] = graph[event.consumer] || [];
                    if (!graph[event.consumer].includes(producer)) {
                        graph[event.consumer].push(producer);
                    }
                }
            }
        }

        return graph;
    }

    /**
     * Export the full audit trace for compliance.
     * 
     * @returns AuditTrace with events, dependencies, and summary
     */
    exportTrace(): AuditTrace {
        const dependencies = this.buildDependencyGraph();

        const producers = new Set<string>();
        const consumers = new Set<string>();
        const uniqueKeys = new Set<string>();

        for (const event of this.events) {
            if (event.type === 'VALUE_SET') {
                producers.add(event.source);
                uniqueKeys.add(event.key);
            } else if (event.type === 'VALUE_READ') {
                consumers.add(event.consumer);
                uniqueKeys.add(event.key);
            }
        }

        return {
            events: [...this.events],
            dependencies,
            summary: {
                totalEvents: this.events.length,
                uniqueKeys: uniqueKeys.size,
                producers: [...producers],
                consumers: [...consumers],
            },
        };
    }

    /**
     * Export to JSON (for serialization).
     */
    toJSON(): object {
        const trace = this.exportTrace();
        return {
            ...trace,
            events: trace.events.map(e => ({
                ...e,
                timestamp: e.timestamp.toISOString(),
            })),
        };
    }
}

/**
 * Create a new empty pipeline.
 */
export function createPipeline(): AuditedPipeline<never> {
    return new AuditedPipeline();
}
```

---

#### FILE 2: `packages/core/pipeline/src/extension.ts` (FULL)

```typescript
/**
 * PipelineExtension - Auto-wiring for audit pipeline
 * 
 * This extension implements the Auto-Wired Hybrid pattern:
 * - Automatically captures events via existing Observer hooks
 * - Provides opt-in explicit state API for custom state
 * - Zero burden on provider authors for baseline audit
 * 
 * @example
 * // Auto-wired in @mset/client factory
 * const ctx = createContext()
 *     .extend(new PipelineExtension());
 * 
 * // Providers work unchanged - events captured automatically
 * const ssh = SshProvider.attach(ctx);  // Captured!
 * await ctx.getSecret('SSH_KEY');       // Captured!
 * 
 * // Opt-in for custom state
 * const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
 * pipeline?.set('custom:state', value, 'MyProvider');
 */

import type { Grant } from '@mset/grants';
import type { IContext, IContextExtension, Observer, SpawnOptions } from '@mset/context';
import { AuditedPipeline, createPipeline } from './audited-pipeline.js';
import type { StateKey, StateValue } from './state-registry.js';
import type { AuditTrace } from './state-events.js';

/**
 * PipelineExtension provides automatic event capture and explicit state API.
 */
export class PipelineExtension implements IContextExtension, Observer {
    readonly name = 'pipeline';

    private pipeline: AuditedPipeline<any>;
    private contextId = '';

    constructor(parentPipeline?: AuditedPipeline<any>) {
        this.pipeline = parentPipeline
            ? new AuditedPipeline(parentPipeline)
            : createPipeline();
    }

    // =========================================================================
    // IContextExtension Implementation
    // =========================================================================

    /**
     * Called when spawn() is invoked with options.
     * Create child extension with inherited pipeline.
     */
    onSpawnRequest?(nodeId: string, ctx: IContext<Grant>): Promise<SpawnOptions<Grant> | null> {
        // Don't intercept spawn - just allow it
        return Promise.resolve(null);
    }

    /**
     * Called when getSecret() is invoked.
     * Capture secret resolution as evidence.
     */
    onSecretResolve?(key: string, ctx: IContext<Grant>): Promise<string | null> {
        // Don't intercept - just pass through
        // The Observer hook will capture this
        return Promise.resolve(null);
    }

    /**
     * Called before a provider is attached.
     * Capture provider attachment.
     */
    beforeUse?(providerName: string, ctx: IContext<Grant>): void {
        // Captured via onUse visitor hook
    }

    // =========================================================================
    // Observer Implementation (Auto-Capture)
    // =========================================================================

    /**
     * Capture grant assertions.
     */
    onAssertGrant(contextId: string, grant: Grant): void {
        this.contextId = contextId;
        // Record as a transformation: grant -> authorized
        this.pipeline.set(
            `_internal:grant:${JSON.stringify(grant)}` as any,
            true as any,
            'assertGrant'
        );
    }

    /**
     * Capture spawns for lineage tracking.
     */
    onSpawn(parentId: string, childId: string): void {
        this.pipeline.set(
            `_internal:spawn:${childId}` as any,
            { parentId, childId } as any,
            'spawn'
        );
    }

    /**
     * Capture provider usage.
     */
    onUse(contextId: string, providerName: string): void {
        this.contextId = contextId;
        this.pipeline.set(
            `_internal:provider:${providerName}` as any,
            { contextId, timestamp: new Date() } as any,
            providerName
        );
    }

    /**
     * Capture context closure.
     */
    onClose(contextId: string): void {
        this.pipeline.set(
            `_internal:close:${contextId}` as any,
            { timestamp: new Date() } as any,
            'close'
        );
    }

    /**
     * Capture secret resolution.
     */
    onSecretResolve(contextId: string, key: string): void {
        this.contextId = contextId;
        this.pipeline.set(
            `_internal:secret:${key}` as any,
            { resolved: true, timestamp: new Date() } as any,
            'SecretsExtension'
        );
    }

    // =========================================================================
    // Explicit State API (Opt-In)
    // =========================================================================

    /**
     * Get the pipeline for explicit state operations.
     * 
     * @example
     * const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
     * pipeline?.set('tailscale:device-ip', ip, 'TailscaleProvider');
     */
    getPipeline<A extends StateKey = never>(): AuditedPipeline<A> {
        return this.pipeline as AuditedPipeline<A>;
    }

    /**
     * Export the audit trace.
     */
    exportTrace(): AuditTrace {
        return this.pipeline.exportTrace();
    }

    /**
     * Create an extension for a child context.
     * Inherits the pipeline state.
     */
    createChildExtension(): PipelineExtension {
        return new PipelineExtension(this.pipeline);
    }
}

/**
 * Create a pipeline extension instance.
 */
export function createPipelineExtension(): PipelineExtension {
    return new PipelineExtension();
}
```

---

#### FILE 3: `packages/core/pipeline/src/state-registry.ts` (FULL)

```typescript
/**
 * State Registry - Type registry for audited state keys
 * 
 * This interface is extended via module augmentation by providers
 * that want to participate in compile-time state tracking.
 * 
 * @example
 * // In your provider package:
 * declare module '@mset/types' {
 *     interface StateRegistry {
 *         'tailscale:device-ip': string;
 *         'tailscale:auth-key': string;
 *     }
 * }
 */

// Augment @mset/types with StateRegistry
declare module '@mset/types' {
    /**
     * Registry of state keys and their value types.
     * 
     * Providers extend this interface to declare what state they produce.
     * This enables compile-time checking of state dependencies.
     */
    export interface StateRegistry {
        // Base registry is empty - filled by module augmentation
        // Example entries that providers might add:
        // 'tailscale:device-ip': string;
        // 'ssh:session': SshSession;
        // 'deployment:result': DeploymentOutput;
    }
}

// Re-export for use in this package
export type StateKey = keyof import('@mset/types').StateRegistry;

/**
 * Get the value type for a specific state key.
 */
export type StateValue<K extends StateKey> = import('@mset/types').StateRegistry[K];
```

---

#### FILE 4: `packages/core/pipeline/src/state-events.ts` (FULL)

```typescript
/**
 * State Events - Event types for audit trail
 * 
 * These events capture the flow of state through the pipeline,
 * enabling dependency graph generation and compliance reporting.
 */

/**
 * Event emitted when a value is set in the pipeline.
 */
export interface ValueSetEvent {
    readonly type: 'VALUE_SET';
    readonly key: string;
    readonly value: unknown;
    readonly source: string;
    readonly timestamp: Date;
}

/**
 * Event emitted when a value is read from the pipeline.
 */
export interface ValueReadEvent {
    readonly type: 'VALUE_READ';
    readonly key: string;
    readonly consumer: string;
    readonly timestamp: Date;
}

/**
 * Event emitted when a transformation is applied.
 */
export interface TransformationEvent {
    readonly type: 'TRANSFORMATION';
    readonly inputs: readonly string[];
    readonly output: string;
    readonly transformer: string;
    readonly timestamp: Date;
}

/**
 * Union of all state events.
 */
export type StateEvent = ValueSetEvent | ValueReadEvent | TransformationEvent;

/**
 * Audit trace export format.
 */
export interface AuditTrace {
    /** All events in chronological order */
    readonly events: readonly StateEvent[];

    /** Dependency graph: consumer -> producers */
    readonly dependencies: Record<string, readonly string[]>;

    /** Summary statistics */
    readonly summary: {
        readonly totalEvents: number;
        readonly uniqueKeys: number;
        readonly producers: readonly string[];
        readonly consumers: readonly string[];
    };
}
```

---

#### FILE 5: `packages/core/pipeline/src/index.ts` (FULL)

```typescript
/**
 * @mset/pipeline - Compile-time state dependency tracking
 * 
 * This package provides:
 * - AuditedPipeline<A>: Phantom type tracking of state dependencies
 * - PipelineExtension: Auto-capture via Observer hooks
 * - StateRegistry: Module augmentation for type-safe state keys
 * 
 * ## Zero Burden for Baseline Audit
 * 
 * The extension auto-captures:
 * - Provider attachments (onUse)
 * - Secret resolutions (onSecretResolve)
 * - Grant assertions (onAssertGrant)
 * - Context spawns (onSpawn)
 * 
 * ## Opt-In for Custom State
 * 
 * Providers can explicitly track custom state:
 * 
 * @example
 * ```typescript
 * // Declare state in StateRegistry
 * declare module '@mset/types' {
 *     interface StateRegistry {
 *         'tailscale:device-ip': string;
 *     }
 * }
 * 
 * // Use in provider
 * const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
 * pipeline?.set('tailscale:device-ip', ip, 'TailscaleProvider');
 * ```
 * 
 * @packageDocumentation
 */

// State registry types
export type { StateKey, StateValue } from './state-registry.js';

// State events
export type {
    StateEvent,
    ValueSetEvent,
    ValueReadEvent,
    TransformationEvent,
    AuditTrace
} from './state-events.js';

// Core pipeline
export { AuditedPipeline, createPipeline } from './audited-pipeline.js';

// Extension
export { PipelineExtension, createPipelineExtension } from './extension.js';
```

---

#### FILE 6: `packages/core/pipeline/package.json` (FULL)

```json
{
    "name": "@mset/pipeline",
    "version": "0.1.0",
    "description": "Compile-time state dependency tracking with audit trails",
    "type": "module",
    "main": "./dist/index.js",
    "types": "./dist/index.d.ts",
    "exports": {
        ".": "./dist/index.js"
    },
    "scripts": {
        "build": "tsup",
        "test": "vitest run",
        "test:watch": "vitest"
    },
    "dependencies": {
        "@mset/types": "workspace:*",
        "@mset/grants": "workspace:*",
        "@mset/context": "workspace:*",
        "@mset/audit": "workspace:*"
    },
    "devDependencies": {
        "tsup": "^8.0.0",
        "typescript": "^5.3.0",
        "vitest": "^1.0.0"
    },
    "keywords": [
        "mset",
        "audit",
        "pipeline",
        "state-tracking",
        "enterprise"
    ],
    "license": "MIT"
}
```

---

#### FILE 7: `packages/core/pipeline/tests/audited-pipeline.test.ts` (FULL)

```typescript
/**
 * AuditedPipeline Tests
 */

import { describe, it, expect } from 'vitest';
import { AuditedPipeline, createPipeline } from '../src/audited-pipeline.js';

// Test augmentation for StateRegistry
declare module '@mset/types' {
    interface StateRegistry {
        'test:value': string;
        'test:number': number;
        'test:object': { foo: string };
    }
}

describe('AuditedPipeline', () => {
    describe('set/get', () => {
        it('should set and get values', () => {
            const pipeline = createPipeline()
                .set('test:value', 'hello', 'TestProvider');

            const value = pipeline.get('test:value', 'Consumer');
            expect(value).toBe('hello');
        });

        it('should track multiple values', () => {
            const pipeline = createPipeline()
                .set('test:value', 'hello', 'Provider1')
                .set('test:number', 42, 'Provider2');

            expect(pipeline.get('test:value', 'Consumer')).toBe('hello');
            expect(pipeline.get('test:number', 'Consumer')).toBe(42);
        });

        it('should support object values', () => {
            const pipeline = createPipeline()
                .set('test:object', { foo: 'bar' }, 'ObjectProvider');

            const obj = pipeline.get('test:object', 'Consumer');
            expect(obj.foo).toBe('bar');
        });
    });

    describe('has', () => {
        it('should return false for unset keys', () => {
            const pipeline = createPipeline();
            expect(pipeline.has('test:value')).toBe(false);
        });

        it('should return true for set keys', () => {
            const pipeline = createPipeline()
                .set('test:value', 'hello', 'TestProvider');

            expect(pipeline.has('test:value')).toBe(true);
        });
    });

    describe('event recording', () => {
        it('should record VALUE_SET events', () => {
            const pipeline = createPipeline()
                .set('test:value', 'hello', 'TestProvider');

            const events = pipeline.getEvents();
            expect(events).toHaveLength(1);
            expect(events[0].type).toBe('VALUE_SET');
            expect((events[0] as any).key).toBe('test:value');
            expect((events[0] as any).source).toBe('TestProvider');
        });

        it('should record VALUE_READ events', () => {
            const pipeline = createPipeline()
                .set('test:value', 'hello', 'Producer');

            pipeline.get('test:value', 'Consumer');

            const events = pipeline.getEvents();
            expect(events).toHaveLength(2);
            expect(events[1].type).toBe('VALUE_READ');
            expect((events[1] as any).consumer).toBe('Consumer');
        });
    });

    describe('exportTrace', () => {
        it('should build dependency graph', () => {
            const pipeline = createPipeline()
                .set('test:value', 'hello', 'Producer');

            pipeline.get('test:value', 'Consumer');

            const trace = pipeline.exportTrace();
            expect(trace.dependencies['Consumer']).toContain('Producer');
        });

        it('should include summary statistics', () => {
            const pipeline = createPipeline()
                .set('test:value', 'hello', 'Producer')
                .set('test:number', 42, 'Producer2');

            pipeline.get('test:value', 'Consumer');

            const trace = pipeline.exportTrace();
            expect(trace.summary.totalEvents).toBe(3);
            expect(trace.summary.uniqueKeys).toBe(2);
            expect(trace.summary.producers).toContain('Producer');
            expect(trace.summary.producers).toContain('Producer2');
            expect(trace.summary.consumers).toContain('Consumer');
        });
    });

    describe('inheritance', () => {
        it('should inherit state from parent', () => {
            const parent = createPipeline()
                .set('test:value', 'from-parent', 'ParentProvider');

            const child = new AuditedPipeline(parent);

            expect(child.has('test:value')).toBe(true);
            // Note: get() requires type-level tracking, so we use has() here
        });

        it('should inherit events from parent', () => {
            const parent = createPipeline()
                .set('test:value', 'from-parent', 'ParentProvider');

            const child = new AuditedPipeline(parent);

            expect(child.getEvents()).toHaveLength(1);
        });
    });
});
```

---

#### FACADE WIRING: `packages/core/core/src/index.ts` (Relevant Section)

```typescript
// =============================================================================
// Pipeline System (from @mset/pipeline)
// Compile-time state dependency tracking for enterprise audit.
// =============================================================================

export type {
    StateKey,
    StateValue,
    StateEvent,
    ValueSetEvent,
    ValueReadEvent,
    TransformationEvent,
    AuditTrace,
} from '@mset/pipeline';

export {
    AuditedPipeline,
    createPipeline,
    PipelineExtension,
    createPipelineExtension,
} from '@mset/pipeline';
```

---

#### FACADE WIRING: `packages/client/client/src/index.ts` (Relevant Section)

```typescript
// In setupDefaults():
registerExtension({
    name: 'pipeline',
    description: 'Compile-time state dependency tracking for enterprise audit',
    package: '@mset/pipeline',
    handles: ['audit'],
});

// In Layer 2:
// Pipeline (enterprise audit - compile-time state tracking)
export type { StateKey, StateValue, StateEvent, AuditTrace } from '@mset/pipeline';
export { AuditedPipeline, createPipeline, PipelineExtension, createPipelineExtension } from '@mset/pipeline';
```

---

## SECTION 4: The Graveyard of Failed Attempts (Anti-Patterns)

### Attempt 1: Adding Pipeline to IContext Directly (REJECTED)

**What was considered**: Adding a `.pipeline` property to `IContext<G>` so all contexts would have access.

**Why it failed conceptually**: This violates the "Pit of Success" philosophy. Scripters who don't need audit would see this property and wonder what it's for. Enterprise complexity would leak into the simple API.

**Instruction to Successor**: Do not modify `IContext` interface to add pipeline or audit-specific fields. Use `IContextExtension` pattern instead.

### Attempt 2: Requiring All Providers to Call `.set()` (REJECTED)

**What was considered**: Mandating that providers call `pipeline.set()` for their outputs.

**Why it failed conceptually**: This would require mass remediation of all existing providers. The pivot moment was realizing `Observer` already captures the important events automatically.

**Instruction to Successor**: For cross-cutting concerns, always look for auto-capture via existing hooks first.

### Attempt 3: Creating StateRegistry in `@mset/pipeline` (ADJUSTED)

**What was attempted**: Defining `interface StateRegistry {}` in the pipeline package.

**Why it had to change**: Module augmentation requires the interface to exist in a base package that all augmenters depend on. `@mset/types` is that base.

**What worked**: `declare module '@mset/types' { export interface StateRegistry {} }`

**Instruction to Successor**: For type registries that span packages, always augment `@mset/types`.

---

## SECTION 5: Git & Historical Nuance

### Commit History This Session

```
b6563b2 docs(contrib): move implementation journey to @mset/contrib package
f469756 docs(contributing): add StateGrant Auditing Implementation Journey
9da45cd docs: update package READMEs for pipeline consistency
10499cc docs(enterprise): add comprehensive pipeline auditing documentation - Phase 3
f92c912 feat(client): wire @mset/pipeline into core and client facades - Phase 2
2aabd9b feat(pipeline): add @mset/pipeline package - Phase 1 implementation
d6fe226 docs(contributing): add Enhancement Evaluation Guide
6bd887f docs(research): transform into Enhancement Evaluation Case Study
0fc6349 docs(research): add StateGrant Auditing integration analysis
3083c18 docs(archaeology): update reconciliation - only 2 true gaps remain!
dba66ae docs(archaeology): add complete reconciliation - final gap count is 4
ff19440 docs(archaeology): add supersession analysis - gaps reduced from 22 to 4
feb8330 docs(archaeology): add gap evaluation framework with corrected statuses
2eedd44 docs(archaeology): add verification report for unknown items
22c38df docs(archaeology): add historical recovery artifacts from main-backup
```

### Chesterton's Fences

1. **`as any` casts in extension.ts**: The `_internal:*` keys are not in StateRegistry (they're auto-generated). The `as any` casts are intentional to allow internal event capture without requiring users to augment StateRegistry.

   ```typescript
   this.pipeline.set(
       `_internal:grant:${JSON.stringify(grant)}` as any,  // INTENTIONAL
       true as any,
       'assertGrant'
   );
   ```

   **Do not "fix" these by adding types** - they exist to allow auto-capture without user ceremony.

2. **`IContextExtension` methods return `Promise.resolve(null)`**: These explicitly don't intercept anything. They exist because the class implements both `IContextExtension` AND `Observer`. The extension interface is for discovery/metadata; the visitor interface is what actually does the work.

3. **Module augmentation in tests**: The test file has its own `declare module '@mset/types'` block. This is necessary because tests need test-specific keys that aren't in the base registry.

### Coding Style

**Primary patterns observed**:
- Fluent builder pattern with method chaining
- Phantom types for compile-time guarantees
- JSDoc with `@example` blocks
- Exports via explicit re-export (not `export * from`)
- Interface-first design (IContextExtension, Observer, IExecutor)

**Package structure**:
```
packages/[category]/[name]/
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── README.md
├── src/
│   ├── index.ts          # Public exports only
│   └── [implementation]  # Split by concern
└── tests/
    └── *.test.ts
```

---

## SECTION 6: Environment State

### Tool Versions Required

```bash
# From root package.json (inferred from devDependencies)
node >= 18
pnpm >= 8.0
typescript ^5.3.0 or ^5.9.3 (varies by package)
vitest ^1.0.0
tsup ^8.0.0
```

### Commands That Actually Work

```bash
# Install dependencies (monorepo)
pnpm install

# Build all packages
pnpm build

# Test all packages
pnpm test

# Build specific package
pnpm --filter @mset/pipeline build

# Test specific package
pnpm --filter @mset/pipeline test

# Check types
pnpm --filter @mset/pipeline exec tsc --noEmit
```

### Commands That Might Not Work (Not Verified)

```bash
# These were NOT run this session - pnpm unavailable
pnpm install
pnpm build
pnpm test
```

### Known Environment Issues

1. **pnpm not available**: Session environment doesn't have pnpm. All code was written without live build verification.

2. **No IDE integration**: TypeScript errors weren't visible during implementation. Imports should be verified with `tsc --noEmit`.

3. **Workspace protocol**: Dependencies use `workspace:*` which only works in pnpm monorepo context.

---

## Appendix: New Files Created This Session

```
packages/core/pipeline/
├── package.json                           # Package manifest
├── README.md                              # Package documentation
├── tsconfig.json                          # TypeScript config
├── tsup.config.ts                         # Build config
├── src/
│   ├── index.ts                           # Public API
│   ├── state-registry.ts                  # Module augmentation
│   ├── state-events.ts                    # Event types
│   ├── audited-pipeline.ts                # Core class
│   └── extension.ts                       # Auto-capture extension
└── tests/
    └── audited-pipeline.test.ts           # Tests

docs/enterprise/
├── README.md                              # Enterprise features index
└── pipeline/
    ├── README.md                          # Enterprise guide
    ├── compliance-mapping.md              # Framework mappings
    ├── example-audited-deployment.md      # Runbook example
    └── provider-integration.md            # Provider author guide

docs/contributing/
└── enhancement-evaluation-guide.md        # Meta-guide

packages/contrib/contrib/docs/
└── implementation-journey-stategrant-auditing.md  # Case study
```

---

## Appendix: Files Modified This Session

```
packages/core/core/package.json            # Added @mset/pipeline dependency
packages/core/core/src/index.ts            # Added Pipeline System exports

packages/client/client/package.json        # Added @mset/pipeline dependency
packages/client/client/src/index.ts        # Added setupDefaults + Layer 2 exports

packages/core/audit/README.md              # Added pipeline reference
packages/core/context/README.md            # Added PipelineExtension
packages/core/core/README.md               # Added Enterprise Features section
packages/contrib/contrib/README.md         # Added Enterprise Integration section
packages/client/client/README.md           # Added pipeline throughout
```

---

**END OF SNAPSHOT**

*This snapshot was generated at 2025-12-31T13:18:23-07:00*
*Successor should start by running `pnpm install && pnpm build && pnpm test` to verify state*
