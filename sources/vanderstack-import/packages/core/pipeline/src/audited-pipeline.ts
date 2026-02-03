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
 * Navigation metadata for internal tracking.
 * Used by ssh(), pct(), docker() methods for audit trail.
 */
export interface NavigationData {
    /** Navigation target (hostname, vmid, container name) */
    readonly target?: string;
    /** Host for SSH connections */
    readonly host?: string;
    /** User for SSH connections */
    readonly user?: string;
    /** VMID for LXC/PCT containers */
    readonly vmid?: number;
    /** Container name for Docker */
    readonly container?: string;
    /** Container runtime (docker, podman) */
    readonly runtime?: string;
    /** Timestamp of navigation */
    readonly timestamp: Date;
}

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
     * Set internal navigation state. Used by ssh(), pct(), docker() methods.
     * This bypasses StateRegistry for dynamic navigation keys.
     * 
     * @param navType The navigation type ('ssh', 'lxc', 'docker')
     * @param target The navigation target (host, vmid, container name)
     * @param data Navigation metadata
     * @param source The source component
     * @returns This pipeline (type unchanged, navigation is internal tracking)
     */
    setNavigation(
        navType: 'ssh' | 'lxc' | 'docker',
        target: string,
        data: NavigationData,
        source: string
    ): this {
        const key = `_internal:${navType}:${target}`;
        const event: ValueSetEvent = {
            type: 'VALUE_SET',
            key,
            value: data,
            source,
            timestamp: new Date(),
        };

        this.events.push(event);
        this.values.set(key, data);
        this.setters.set(key, source);

        return this;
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
