/**
 * Topology Debugging Utilities
 *
 * Runtime utilities for inspecting and debugging topology state.
 * These complement compile-time type safety with rich runtime diagnostics.
 *
 * @example
 * ```typescript
 * // During development, inspect accumulated topology
 * const chain = mset().ssh('p1').ssh('p2').pct(100);
 * console.log(inspectTopology(chain));
 *
 * // Output:
 * // Topology State:
 * //   currentHost: proxmox-2:lxc:100
 * //   currentPlatform: linux
 * //   path: local → proxmox-1 → proxmox-2 → proxmox-2:lxc:100
 * //   hosts: 3 known (proxmox-1, proxmox-2, proxmox-2:lxc:100)
 * //   edges: 3 proven connections
 * ```
 */

import type { TopologyState, EmptyTopology } from './topology-state.js';

// =============================================================================
// Runtime Topology State
// =============================================================================

/**
 * Runtime representation of topology state.
 * Mirrors the compile-time TopologyState but with actual values.
 */
export interface RuntimeTopologyState {
    readonly hosts: Map<string, RuntimeHostState>;
    readonly edges: RuntimeEdge[];
    readonly path: string[];
    readonly currentHost: string;
    readonly currentPlatform: string;
}

/**
 * Runtime edge with optional network label.
 * Network is user-defined (e.g., 'lan', 'tailnet', 'docker-bridge').
 */
export interface RuntimeEdge {
    readonly from: string;
    readonly to: string;
    readonly network?: string;
}

export interface RuntimeHostState {
    readonly platform: string;
    readonly parent?: string;
    readonly available: boolean;
    readonly metadata?: Record<string, unknown>;
    readonly networks?: string[];  // Networks this host belongs to
}

/**
 * Create an empty runtime topology state.
 */
export function createEmptyRuntimeTopology(): RuntimeTopologyState {
    return {
        hosts: new Map(),
        edges: [],
        path: ['local'],
        currentHost: 'local',
        currentPlatform: 'unknown',
    };
}

/**
 * Add a host to runtime topology state.
 * @param network - Optional network label (e.g., 'lan', 'tailnet', 'docker-bridge')
 */
export function runtimeAddHost(
    state: RuntimeTopologyState,
    hostId: string,
    platform: string = 'linux',
    network?: string
): RuntimeTopologyState {
    const newHosts = new Map(state.hosts);
    const hostNetworks = network ? [network] : [];
    newHosts.set(hostId, {
        platform,
        available: true,
        networks: hostNetworks,
    });

    const newEdge: RuntimeEdge = {
        from: state.currentHost,
        to: hostId,
        ...(network ? { network } : {}),
    };

    return {
        hosts: newHosts,
        edges: [...state.edges, newEdge],
        path: [...state.path, hostId],
        currentHost: hostId,
        currentPlatform: platform,
    };
}

/**
 * Add a child node to runtime topology state.
 * @param network - Optional network label (e.g., 'docker-bridge', 'k8s-pod')
 */
export function runtimeAddNode(
    state: RuntimeTopologyState,
    nodeId: string,
    platform: string = 'linux',
    network?: string
): RuntimeTopologyState {
    const newHosts = new Map(state.hosts);
    const nodeNetworks = network ? [network] : [];
    newHosts.set(nodeId, {
        platform,
        parent: state.currentHost,
        available: true,
        networks: nodeNetworks,
    });

    const newEdge: RuntimeEdge = {
        from: state.currentHost,
        to: nodeId,
        ...(network ? { network } : {}),
    };

    return {
        hosts: newHosts,
        edges: [...state.edges, newEdge],
        path: [...state.path, nodeId],
        currentHost: nodeId,
        currentPlatform: platform,
    };
}

// =============================================================================
// Topology Inspection
// =============================================================================

/**
 * Format topology state as a human-readable string.
 * Useful for debugging and logging.
 */
export function formatTopology(state: RuntimeTopologyState): string {
    const lines: string[] = [];

    lines.push('Topology State:');
    lines.push(`  currentHost: ${state.currentHost}`);
    lines.push(`  currentPlatform: ${state.currentPlatform}`);
    lines.push(`  path: ${state.path.join(' → ')}`);
    lines.push(`  hosts: ${state.hosts.size} known`);

    if (state.hosts.size > 0) {
        for (const [id, info] of state.hosts) {
            const parent = info.parent ? ` (child of ${info.parent})` : '';
            const avail = info.available ? '' : ' [UNAVAILABLE]';
            const nets = info.networks?.length ? ` [${info.networks.join(', ')}]` : '';
            lines.push(`    - ${id}: ${info.platform}${parent}${avail}${nets}`);
        }
    }

    lines.push(`  edges: ${state.edges.length} proven connections`);
    for (const edge of state.edges) {
        const net = edge.network ? ` (${edge.network})` : '';
        lines.push(`    - ${edge.from} → ${edge.to}${net}`);
    }

    return lines.join('\n');
}

// =============================================================================
// Type-Safe Topology Accessors
// =============================================================================

/**
 * Edge representation as an object (ergonomic accessor).
 */
export interface TopologyEdge {
    from: string;
    to: string;
    network?: string;
}

/**
 * Host representation as an object (ergonomic accessor).
 */
export interface TopologyHost {
    id: string;
    platform: string;
    parent?: string;
    available: boolean;
    networks?: string[];
}

/**
 * Get edges as an array of objects.
 * 
 * @example
 * ```typescript
 * const edges = getEdges(topology);
 * for (const { from, to, network } of edges) {
 *     console.log(`${from} → ${to}${network ? ` (${network})` : ''}`);
 * }
 * ```
 */
export function getEdges(state: RuntimeTopologyState): TopologyEdge[] {
    return state.edges.map(edge => ({
        from: edge.from,
        to: edge.to,
        ...(edge.network ? { network: edge.network } : {}),
    }));
}

/**
 * Get hosts as an array of objects (more ergonomic than Map).
 * 
 * @example
 * ```typescript
 * const hosts = getHosts(topology);
 * for (const { id, platform, networks } of hosts) {
 *     console.log(`${id}: ${platform} [${networks?.join(', ') || 'no network'}]`);
 * }
 * ```
 */
export function getHosts(state: RuntimeTopologyState): TopologyHost[] {
    return Array.from(state.hosts.entries()).map(([id, info]) => ({
        id,
        platform: info.platform,
        parent: info.parent,
        available: info.available,
        networks: info.networks,
    }));
}

/**
 * Get path as a copy of the traversal array.
 */
export function getPath(state: RuntimeTopologyState): string[] {
    return [...state.path];
}

/**
 * Compact topology string for error messages and logs.
 * 
 * @example
 * ```typescript
 * console.log(compactTopology(topology));
 * // Output: "local → proxmox-1 → proxmox-2"
 * ```
 */
export function compactTopology(state: RuntimeTopologyState): string {
    return state.path.join(' → ');
}

/**
 * Get all unique networks in the topology.
 * 
 * @example
 * ```typescript
 * const networks = getNetworks(topology);
 * // ['lan', 'tailnet', 'docker-bridge']
 * ```
 */
export function getNetworks(state: RuntimeTopologyState): string[] {
    const networkSet = new Set<string>();

    // Collect networks from hosts
    for (const [, info] of state.hosts) {
        for (const net of info.networks || []) {
            networkSet.add(net);
        }
    }

    // Collect networks from edges
    for (const edge of state.edges) {
        if (edge.network) {
            networkSet.add(edge.network);
        }
    }

    return Array.from(networkSet);
}

/**
 * Check if topology includes a specific network.
 * 
 * @example
 * ```typescript
 * if (hasNetwork(topology, 'tailnet')) {
 *     // Execute Tailscale-specific operations
 * }
 * ```
 */
export function hasNetwork(state: RuntimeTopologyState, network: string): boolean {
    return state.edges.some(e => e.network === network) ||
        Array.from(state.hosts.values()).some(h => h.networks?.includes(network));
}

/**
 * Serialize topology state to JSON for audit logs.
 */
export function serializeTopology(state: RuntimeTopologyState): TopologyStateSnapshot {
    return {
        timestamp: new Date().toISOString(),
        currentHost: state.currentHost,
        currentPlatform: state.currentPlatform,
        path: [...state.path],
        hosts: Object.fromEntries(
            Array.from(state.hosts.entries()).map(([id, info]) => [
                id,
                {
                    platform: info.platform,
                    parent: info.parent,
                    available: info.available,
                    networks: info.networks,
                },
            ])
        ),
        edges: state.edges.map(edge => ({
            from: edge.from,
            to: edge.to,
            ...(edge.network ? { network: edge.network } : {}),
        })),
    };
}

/**
 * Serialized snapshot of topology state for audit logs.
 */
export interface TopologyStateSnapshot {
    readonly timestamp: string;
    readonly currentHost: string;
    readonly currentPlatform: string;
    readonly path: string[];
    readonly hosts: Record<string, {
        platform: string;
        parent?: string;
        available: boolean;
    }>;
    readonly edges: Array<{ from: string; to: string }>;
}

// =============================================================================
// Pre-Flight Validation
// =============================================================================

/**
 * Validation result with diagnostics.
 */
export interface TopologyValidation {
    readonly valid: boolean;
    readonly operation: string;
    readonly source: string;
    readonly destination: string;
    readonly reason?: string;
    readonly suggestions: string[];
}

/**
 * Validate a transfer operation at runtime.
 * Provides helpful diagnostics when operation would fail.
 */
export function validateTransfer(
    state: RuntimeTopologyState,
    destination: string,
    method: 'rsync' | 'scp' | 'http' | 'auto'
): TopologyValidation {
    const source = state.currentHost;

    // Check if destination is known
    const destHost = state.hosts.get(destination);

    // Check if there's a proven edge
    const hasEdge = state.edges.some(
        edge =>
            (edge.from === source && edge.to === destination) ||
            (edge.from === destination && edge.to === source)
    );

    // For SSH-based methods, we need to know about the destination
    if (method === 'rsync' || method === 'scp') {
        if (!destHost) {
            return {
                valid: false,
                operation: `transfer (${method})`,
                source,
                destination,
                reason: `Destination '${destination}' is not in known topology`,
                suggestions: [
                    `Use method: 'auto' to let the system choose`,
                    `SSH to '${destination}' first to establish connectivity`,
                    `If host is external, consider using http transfer`,
                ],
            };
        }

        if (!hasEdge && !destHost.parent) {
            return {
                valid: false,
                operation: `transfer (${method})`,
                source,
                destination,
                reason: `No proven connection between '${source}' and '${destination}'`,
                suggestions: [
                    `Use method: 'http' for hosts without direct SSH`,
                    `Use method: 'auto' to let the system choose`,
                    `Establish SSH connection to prove connectivity`,
                ],
            };
        }
    }

    return {
        valid: true,
        operation: `transfer (${method})`,
        source,
        destination,
        suggestions: [],
    };
}

// =============================================================================
// Descriptive Error Types (for better TypeScript errors)
// =============================================================================

/**
 * These branded types embed error session in the type name.
 * When TypeScript shows an error, the type name hints at the cause.
 */

declare const __topologyError: unique symbol;

/**
 * Error type indicating direct SSH is not available.
 * Type name appears in error messages, hinting at the issue.
 */
export type DirectSSH_NotAvailable<Source extends string, Dest extends string> = {
    readonly [__topologyError]: `Cannot use rsync/scp: no direct SSH from '${Source}' to '${Dest}'`;
    readonly suggestion: 'Use method: "http" or "auto" instead';
};

/**
 * Error type indicating a host is unknown.
 */
export type Host_Unknown<H extends string> = {
    readonly [__topologyError]: `Host '${H}' is not in the topology`;
    readonly suggestion: 'SSH to this host first to add it to topology';
};

/**
 * Error type indicating a host is unavailable (destroyed).
 */
export type Host_Unavailable<H extends string> = {
    readonly [__topologyError]: `Host '${H}' was destroyed and is no longer available`;
    readonly suggestion: 'Re-provision the host or target a different destination';
};
