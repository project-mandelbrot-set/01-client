/**
 * Topology Provider Contract
 *
 * Defines how providers participate in topology accumulation.
 * Providers use this interface to emit topology changes through
 * core primitives (grants, nodes) rather than provider-specific types.
 *
 * @example
 * ```typescript
 * class ProxmoxProvider implements ITopologyEmitter {
 *     createLxc(config: LxcConfig): TopologyEmission {
 *         // Create the LXC at runtime
 *         await this.runPct('create', config.vmid, ...);
 *
 *         // Emit topology change using primitives
 *         return {
 *             nodeId: `${this.host}:lxc:${config.vmid}`,
 *             platform: 'linux',
 *             grants: [topoGrant(`lxc:${config.vmid}`), platGrant('linux')],
 *         };
 *     }
 * }
 * ```
 */

import type { Grant } from '@mset/grants';

// =============================================================================
// Topology Emission Interface
// =============================================================================

/**
 * Result of a provider operation that modifies topology.
 * Uses only core primitives - no provider-specific types.
 */
export interface TopologyEmission {
    /**
     * The node ID for the created/modified resource.
     * Format: `parent:type:identifier` (e.g., 'proxmox-1:lxc:100')
     */
    readonly nodeId: string;

    /**
     * Platform of the resource (for PlatGrant).
     * @default 'linux'
     */
    readonly platform?: string;

    /**
     * Parent host if this is a child node.
     */
    readonly parent?: string;

    /**
     * Grants to add to the session.
     * Should include topoGrant, platGrant, and any capabilities.
     */
    readonly grants: readonly Grant[];

    /**
     * Optional metadata for the node.
     */
    readonly metadata?: Record<string, unknown>;
}

/**
 * Result of a provider operation that destroys topology resources.
 */
export interface TopologyDestruction {
    /**
     * Node IDs that were destroyed.
     */
    readonly destroyedNodeIds: readonly string[];

    /**
     * Whether the destruction was successful.
     */
    readonly success: boolean;
}

// =============================================================================
// Provider Interface
// =============================================================================

/**
 * Interface for providers that participate in topology accumulation.
 *
 * Providers implement this to declare that their operations can modify
 * the runtime topology. The type system uses this information to update
 * compile-time topology state.
 *
 * CRITICAL: Providers emit primitives (grants, node IDs), NOT provider-specific types.
 */
export interface ITopologyEmitter {
    /**
     * Provider name for debugging and audit logs.
     */
    readonly emitterName: string;

    /**
     * Hook called when the provider creates infrastructure.
     * Returns topology emission describing what was created.
     */
    readonly emitsTopology?: boolean;
}

/**
 * Options for topology-aware provider operations.
 */
export interface TopologyEmitterOptions {
    /**
     * Explicit platform override (default is usually 'linux').
     */
    platform?: string;

    /**
     * Custom node ID format override.
     */
    nodeIdFormat?: string;

    /**
     * Additional metadata to attach to the node.
     */
    metadata?: Record<string, unknown>;
}

// =============================================================================
// Topology Transform Primitives
// =============================================================================

/**
 * Description of a topology transformation.
 * Used by providers to declare what changes they make.
 */
export interface TopologyTransform {
    readonly type: 'add_host' | 'add_node' | 'destroy' | 'modify';
    readonly nodeId: string;
    readonly platform?: string;
    readonly parent?: string;
}

/**
 * Create a topology transform for adding a host.
 */
export function addHostTransform(
    nodeId: string,
    platform: string = 'linux'
): TopologyTransform {
    return { type: 'add_host', nodeId, platform };
}

/**
 * Create a topology transform for adding a child node.
 */
export function addNodeTransform(
    nodeId: string,
    parent: string,
    platform: string = 'linux'
): TopologyTransform {
    return { type: 'add_node', nodeId, platform, parent };
}

/**
 * Create a topology transform for destroying a node.
 */
export function destroyTransform(nodeId: string): TopologyTransform {
    return { type: 'destroy', nodeId };
}
