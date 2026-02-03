/**
 * Network Configuration for Topology
 *
 * Defines network segments and how they connect hosts.
 * Uses NetworkType and NetworkCapabilities from @mset/types.
 */

import type { NetworkType, NetworkParams } from '@mset/types';

/**
 * Configuration for a network segment in the topology.
 * Each network has a type (from NetworkTypes registry) and members.
 */
export interface NetworkConfig<T extends NetworkType = NetworkType> {
    /** Type-safe network type from NetworkTypes registry */
    type: T;

    /** Network-specific parameters from NetworkTypes */
    params?: NetworkParams<T>;

    /** Hosts that are members of this network */
    members: string[];

    /** Human-readable description for error messages */
    description?: string;
}

/**
 * Extended topology configuration with network segments.
 */
export interface NetworkTopologyConfig {
    /**
     * Named network segments.
     * Each network has a type and list of member hosts.
     *
     * @example
     * networks: {
     *   'office-lan': {
     *     type: 'lan',
     *     params: { subnet: '192.168.1.0/24' },
     *     members: ['server1', 'server2'],
     *   },
     * }
     */
    networks: Record<string, NetworkConfig>;
}

/**
 * Get the networks that contain a specific host
 */
export function getHostNetworks(
    config: NetworkTopologyConfig,
    hostId: string
): Array<{ name: string; config: NetworkConfig }> {
    return Object.entries(config.networks)
        .filter(([, net]) => net.members.includes(hostId))
        .map(([name, config]) => ({ name, config }));
}

/**
 * Find shared networks between two hosts
 */
export function getSharedNetworks(
    config: NetworkTopologyConfig,
    hostA: string,
    hostB: string
): Array<{ name: string; config: NetworkConfig }> {
    const networksA = new Set(
        Object.entries(config.networks)
            .filter(([, net]) => net.members.includes(hostA))
            .map(([name]) => name)
    );

    return Object.entries(config.networks)
        .filter(([name, net]) => networksA.has(name) && net.members.includes(hostB))
        .map(([name, config]) => ({ name, config }));
}
