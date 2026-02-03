/**
 * @mset/topology - Type definitions
 *
 * Types are now imported from @mset/types (the "socket") to allow
 * module augmentation by plugins.
 */

// Import from the type socket - these can be extended via module augmentation
export type { NodeType, ConnectionMethod, ConnectionParams } from '@mset/types';

// Re-import for local use
import type { NodeType, ConnectionMethod } from '@mset/types';

/**
 * A node in the infrastructure topology
 */
export interface GraphNode {
    /** Unique identifier for this node */
    id: string;
    /** Type of node */
    type: NodeType;
    /** Human-readable name (optional) */
    name?: string;
    /** Parent node ID (for nested nodes like containers) */
    parent?: string;
    /** Additional metadata */
    metadata?: Record<string, unknown>;
}

// =============================================================================
// Edge Parameters - Discriminated Unions for Type Safety
// =============================================================================

/**
 * SSH connection parameters
 */
export interface SshEdgeParams {
    host: string;
    user?: string;
    port?: number;
    keySecret?: string;
}

/**
 * LXC container execution parameters
 */
export interface LxcEdgeParams {
    container: string;
    /** Runtime: 'lxc' (default, uses lxc-attach) or 'proxmox' (uses pct exec) */
    runtime?: 'lxc' | 'proxmox';
}

/**
 * Docker container execution parameters
 */
export interface DockerEdgeParams {
    container: string;
    runtime?: 'docker' | 'podman';
}

/**
 * Kubernetes exec parameters
 */
export interface K8sExecEdgeParams {
    namespace: string;
    pod: string;
    container?: string;
}

/**
 * Tailscale connection parameters
 */
export interface TailscaleEdgeParams {
    hostname: string;
    /** Use Tailscale SSH instead of regular SSH */
    tailscaleSsh?: boolean;
}

/**
 * Union of all edge parameter types
 */
export type EdgeParams =
    | SshEdgeParams
    | LxcEdgeParams
    | DockerEdgeParams
    | K8sExecEdgeParams
    | TailscaleEdgeParams;

// =============================================================================
// Graph Types
// =============================================================================

/**
 * An edge connecting two nodes
 */
export interface GraphEdge {
    /** Source node ID */
    from: string;
    /** Destination node ID */
    to: string;
    /** Connection method to use */
    method: ConnectionMethod;
    /** Cost for pathfinding (lower = preferred, default: 1) */
    cost?: number;
    /** Strongly-typed connection parameters */
    params?: EdgeParams;
}

/**
 * A path through the topology (sequence of edges)
 */
export type GraphPath = GraphEdge[];

/**
 * Configuration for loading a topology from JSON
 */
export interface TopologyConfig {
    nodes: Array<{
        id: string;
        type: string;
        name?: string;
        parent?: string;
        keySecret?: string;
        metadata?: Record<string, unknown>;
    }>;
    edges: Array<{
        from: string;
        to: string;
        method: string;
        cost?: number;
        params?: Record<string, unknown>;
    }>;
}
