/**
 * TopologyExtension - Manages runtime topology state
 *
 * Owns the runtime topology graph, current host, and navigation path.
 * Previously stored in KernelState.topology.
 *
 * @packageDocumentation
 */

import type { Session, DomainExtension } from '@mset/session';
import type { Grant } from '@mset/grants';
import {
    type RuntimeTopologyState,
    type RuntimeHostState,
    createEmptyRuntimeTopology,
    runtimeAddHost,
    runtimeAddNode,
} from '@mset/topology';

/**
 * DomainExtension that manages runtime topology state.
 * Implements DomainExtension for auditability and cloning.
 */
export class TopologyExtension implements DomainExtension {
    readonly name = 'topology';

    private _topology: RuntimeTopologyState;

    constructor(initialTopology?: RuntimeTopologyState) {
        this._topology = initialTopology ?? createEmptyRuntimeTopology();
    }

    /**
     * Get the current topology state (immutable view)
     */
    get state(): RuntimeTopologyState {
        return this._topology;
    }

    /**
     * Get the current host
     */
    get currentHost(): string {
        return this._topology.currentHost;
    }

    /**
     * Get the current platform
     */
    get currentPlatform(): string {
        return this._topology.currentPlatform;
    }

    /**
     * Get the navigation path
     */
    get path(): readonly string[] {
        return this._topology.path;
    }

    /**
     * Get known hosts
     */
    get hosts(): ReadonlyMap<string, RuntimeHostState> {
        return this._topology.hosts;
    }

    /**
     * Navigate to a new host (adds edge)
     */
    addHost(hostId: string, platform: string = 'linux', network?: string): void {
        this._topology = runtimeAddHost(this._topology, hostId, platform, network);
    }

    /**
     * Navigate to a child node (container, LXC, etc.)
     */
    addNode(nodeId: string, platform: string = 'linux', network?: string): void {
        this._topology = runtimeAddNode(this._topology, nodeId, platform, network);
    }

    /**
     * Reset topology to initial state
     */
    reset(): void {
        this._topology = createEmptyRuntimeTopology();
    }

    // =========================================================================
    // DomainExtension Implementation
    // =========================================================================

    /**
     * Called by visitor pattern for auditability
     */
    accept(visitor: { visitExtension?(name: string, data: unknown): void }): void {
        visitor.visitExtension?.(this.name, {
            currentHost: this._topology.currentHost,
            currentPlatform: this._topology.currentPlatform,
            path: [...this._topology.path],
            hostCount: this._topology.hosts.size,
            edgeCount: this._topology.edges.length,
        });
    }

    /**
     * Clone for session forking
     */
    clone(): TopologyExtension {
        // Deep clone the topology state
        return new TopologyExtension({
            ...this._topology,
            hosts: new Map(this._topology.hosts),
            edges: [...this._topology.edges],
            path: [...this._topology.path],
        });
    }
}

// =============================================================================
// Helper Functions
// =============================================================================

/**
 * Get TopologyExtension from session
 */
export function getTopologyExtension(session: Session<Grant>): TopologyExtension | undefined {
    return session.getExtension<TopologyExtension>('topology');
}

/**
 * Get current topology state from session
 */
export function getTopology(session: Session<Grant>): RuntimeTopologyState | undefined {
    return getTopologyExtension(session)?.state;
}

/**
 * Get current host from session
 */
export function getTopologyCurrentHost(session: Session<Grant>): string {
    return getTopologyExtension(session)?.currentHost ?? 'local';
}
