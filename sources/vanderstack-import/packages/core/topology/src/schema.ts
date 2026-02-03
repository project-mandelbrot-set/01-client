/**
 * Topology Schema - Type-Level Topology Definition
 *
 * Enables compile-time checking of network operations by defining
 * the infrastructure topology as a TypeScript type.
 *
 * @example
 * ```typescript
 * // Define your topology
 * interface MyTopology extends TopologySchema {
 *     hosts: {
 *         'proxmox-1': { networks: ['home-tailnet'] };
 *         'proxmox-2': { networks: ['home-tailnet'] };
 *         'controller': { networks: ['home-tailnet'] };
 *     };\n *     networks: {\n *         'home-tailnet': { type: 'tailscale' };\n *         'office-lan': { type: 'lan' };\n *     };\n * }\n *\n * // Use mset() with topology inspection\n * const chain = mset().ssh('proxmox-1').pct(100);\n * console.log(chain.inspectTopology());
 * ```
 */

import type { NetworkType } from '@mset/types';

/**
 * Schema for a host in the topology.
 */
export interface HostSchema {
    /** Networks this host belongs to */
    networks: readonly string[];

    /** 
     * Secret key required to access this host (e.g., SSH key name).
     * If present, access will be gated by SecGrant<keySecret>.
     */
    keySecret?: string;
}

/**
 * Schema for a network in the topology.
 */
export interface NetworkSchema<T extends NetworkType = NetworkType> {
    /** The network type (determines capabilities) */
    type: T;
}

/**
 * The complete topology schema.
 * Users extend this interface to define their infrastructure.
 */
export interface TopologySchema {
    /** All hosts in the topology, keyed by host ID */
    hosts: Record<string, HostSchema>;

    /** All networks in the topology, keyed by network name */
    networks: Record<string, NetworkSchema>;
}

/**
 * Empty topology - no hosts defined.
 * 
 * This is the default for minimal profile. No SSH is possible
 * without either defining topology or using unsafe().
 * 
 * @example
 * ```typescript
 * // mset() with no topology cannot SSH
 * mset().ssh('host');  // ✗ Type error - no hosts in EmptyTopology
 * 
 * // Must use unsafe for ad-hoc access
 * mset().unsafe().ssh('host');  // ✓ OK - explicit bypass
 * ```
 */
export interface EmptyTopology extends TopologySchema {
    hosts: {};  // No hosts - ssh() unavailable at type level
    networks: {
        lan: { type: 'lan' };  // Local network for exec() only
    };
}

/**
 * Permissive topology - any string is a valid host.
 * 
 * Used by power/devops profiles for quick scripting
 * when developer doesn't want to define every host.
 * 
 * @example
 * ```typescript
 * // With power profile, any host is valid
 * mset(profile.power)
 *     .ssh('any-host')  // ✓ OK
 *     .exec('...');
 * ```
 */
export interface PermissiveTopology extends TopologySchema {
    hosts: Record<string, { networks: readonly ['default'] }>;
    networks: {
        default: { type: 'lan' };
    };
}

/**
 * Extract host IDs from a topology schema.
 * 
 * For EmptyTopology, this returns `never` (no valid hosts).
 * For PermissiveTopology, this returns `string` (any host valid).
 * For custom topologies, this returns the literal host names.
 */
export type HostIds<T extends TopologySchema> = keyof T['hosts'];

/**
 * Check if a topology has any hosts defined.
 */
export type HasHosts<T extends TopologySchema> =
    keyof T['hosts'] extends never ? false : true;

/**
 * Extract network names from a topology schema.
 */
export type NetworkNames<T extends TopologySchema> = keyof T['networks'];

