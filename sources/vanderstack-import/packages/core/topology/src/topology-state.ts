/**
 * Topology State - Dynamic Type Accumulation
 *
 * This module defines the type-level representation of infrastructure topology
 * that accumulates through fluent API operations.
 *
 * @example
 * ```typescript
 * // Types accumulate as operations happen (invisible to user)
 * const chain = mset()     // TopologyState = EmptyTopology
 *     .ssh('proxmox-1')    // TopologyState now includes 'proxmox-1'
 *     .ssh('proxmox-2')    // TopologyState now includes path through both
 *     .pct(100);           // TopologyState now includes 'proxmox-2:lxc:100'
 *
 * // User just writes this - types work in the background
 * await mset().ssh('host').exec('uptime');
 * ```
 */

// =============================================================================
// Core State Types
// =============================================================================

/**
 * Represents a known host in the topology.
 */
export interface HostState {
    /** Platform of the host (e.g., 'linux', 'freebsd', 'windows') */
    readonly platform: string;
    /** Parent host if created by/on another host */
    readonly parent?: string;
    /** Whether the host is currently available (false after destruction) */
    readonly available: boolean;
}

/**
 * Compile-time representation of known infrastructure topology.
 * This accumulates through operations and enables type-safe validation.
 */
export interface TopologyState {
    /** Known hosts and their properties */
    readonly hosts: Readonly<Record<string, HostState>>;

    /**
     * Proven connectivity edges.
     * Each tuple [A, B] means "we successfully connected from A to B".
     */
    readonly edges: ReadonlyArray<readonly [string, string]>;

    /** Current path from origin to position */
    readonly path: ReadonlyArray<string>;

    /** Current host ID (where we are now) */
    readonly currentHost: string;

    /** Current platform (for PlatGrant inference) */
    readonly currentPlatform: string;
}

/**
 * The initial topology state before any operations.
 * Used as the default type parameter for FluentChainBuilder.
 */
export interface EmptyTopology extends TopologyState {
    readonly hosts: {};
    readonly edges: readonly [];
    readonly path: readonly ['local'];
    readonly currentHost: 'local';
    readonly currentPlatform: 'unknown';
}

// =============================================================================
// Type-Level State Transformations
// =============================================================================

/**
 * Add a host to the topology state.
 * Called when SSH connects to a new host.
 *
 * @template T - Current topology state
 * @template H - Host ID being added
 * @template Platform - Platform of the host (default: 'linux')
 */
export type AddHost<
    T extends TopologyState,
    H extends string,
    Platform extends string = 'linux'
> = {
    readonly hosts: T['hosts'] & {
        readonly [K in H]: {
            readonly platform: Platform;
            readonly available: true;
        };
    };
    readonly edges: readonly [...T['edges'], readonly [T['currentHost'], H]];
    readonly path: readonly [...T['path'], H];
    readonly currentHost: H;
    readonly currentPlatform: Platform;
};

/**
 * Add a child node to the topology state.
 * Called when entering LXC, Docker container, etc.
 *
 * @template T - Current topology state
 * @template NodeId - Full node ID (e.g., 'proxmox-1:lxc:100')
 * @template Platform - Platform of the node (default: 'linux')
 */
export type AddNode<
    T extends TopologyState,
    NodeId extends string,
    Platform extends string = 'linux'
> = {
    readonly hosts: T['hosts'] & {
        readonly [K in NodeId]: {
            readonly platform: Platform;
            readonly parent: T['currentHost'];
            readonly available: true;
        };
    };
    readonly edges: readonly [...T['edges'], readonly [T['currentHost'], NodeId]];
    readonly path: readonly [...T['path'], NodeId];
    readonly currentHost: NodeId;
    readonly currentPlatform: Platform;
};

/**
 * Mark a host as unavailable (after destruction).
 * Does NOT remove from topology - enables immutable history.
 *
 * @template T - Current topology state
 * @template H - Host ID to mark unavailable
 */
export type MarkUnavailable<
    T extends TopologyState,
    H extends keyof T['hosts']
> = {
    readonly hosts: {
        readonly [K in keyof T['hosts']]: K extends H
        ? Omit<T['hosts'][K], 'available'> & { readonly available: false }
        : T['hosts'][K];
    };
    readonly edges: T['edges'];
    readonly path: T['path'];
    readonly currentHost: T['currentHost'];
    readonly currentPlatform: T['currentPlatform'];
};

// =============================================================================
// Type-Level Queries
// =============================================================================

/**
 * Check if a host exists in the topology.
 */
export type HasHost<
    T extends TopologyState,
    H extends string
> = H extends keyof T['hosts'] ? true : false;

/**
 * Check if a host is available (not destroyed).
 */
export type IsAvailable<
    T extends TopologyState,
    H extends string
> = H extends keyof T['hosts']
    ? T['hosts'][H]['available'] extends true
    ? true
    : false
    : false;

/**
 * Check if two hosts have a proven connection edge.
 * Returns true if we've successfully connected from A to B.
 */
export type HasEdge<
    T extends TopologyState,
    A extends string,
    B extends string
> = readonly [A, B] extends T['edges'][number] ? true : false;

/**
 * Get the platform of a host.
 */
export type HostPlatform<
    T extends TopologyState,
    H extends string
> = H extends keyof T['hosts']
    ? T['hosts'][H]['platform']
    : 'unknown';

/**
 * Get all known host IDs from the topology.
 */
export type KnownHosts<T extends TopologyState> = keyof T['hosts'];

// =============================================================================
// Validation Types
// =============================================================================

/**
 * Require a host to be available before targeting it.
 * Returns H if available, never if not (causing compile error).
 */
export type RequireAvailable<
    T extends TopologyState,
    H extends string
> = IsAvailable<T, H> extends true ? H : never;

/**
 * Require a host to exist in the topology.
 * Returns H if known, or allows any string (for discovery).
 */
export type RequireKnownOrNew<
    T extends TopologyState,
    H extends string
> = H extends keyof T['hosts'] ? H : H;  // Always allow - SSH discovers new hosts

// =============================================================================
// Utility: Create Node IDs
// =============================================================================

/**
 * Generate a node ID for an LXC container.
 */
export type LxcNodeId<
    Parent extends string,
    Vmid extends number
> = `${Parent}:lxc:${Vmid}`;

/**
 * Generate a node ID for a Docker container.
 */
export type DockerNodeId<
    Parent extends string,
    Container extends string
> = `${Parent}:docker:${Container}`;
