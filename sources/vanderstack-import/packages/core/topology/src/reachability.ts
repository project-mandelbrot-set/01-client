/**
 * Reachability Graph
 *
 * Computes inter-host connectivity from network topology configuration.
 * Uses the NetworkCapabilityRegistry to determine what operations are
 * available between hosts on different network types.
 */

import type { NetworkType, NetworkCapabilities, NetworkCapabilityRegistry } from '@mset/types';
import type { NetworkConfig, NetworkTopologyConfig } from './network-config.js';
import { getSharedNetworks } from './network-config.js';

/**
 * Transfer method suggestion with reasoning.
 */
export interface TransferSuggestion {
    /** Recommended transfer method */
    method: 'rsync' | 'scp' | 'http' | 'controllerRelay';

    /** Human-readable reason for this recommendation */
    reason: string;

    /** Warning if the transfer may be unreliable */
    warning?: string;
}

/**
 * Result of a connectivity check between two hosts.
 */
export interface ConnectivityCheck {
    /** Can hosts SSH directly to each other? */
    directSSH: boolean;

    /** Can hosts reach TCP ports on each other? */
    directTCP: boolean;

    /** Is the network reliable for large transfers? */
    reliableTransfer: boolean;

    /** Recommended transfer method */
    recommendedMethod: 'rsync' | 'scp' | 'http' | 'controllerRelay';

    /** Warning message if connectivity is limited */
    warning?: string;

    /** The network used for this connection (if any) */
    network?: { name: string; type: NetworkType };
}

/**
 * Default capabilities for known network types.
 * These match the NetworkCapabilityRegistry in @mset/types.
 */
const DEFAULT_CAPABILITIES: Record<string, NetworkCapabilities> = {
    lan: { directSSH: true, directTCP: true, reliableTransfer: true, latency: 'low' },
    vpn: { directSSH: false, directTCP: false, reliableTransfer: false, latency: 'variable' },
    public: { directSSH: false, directTCP: false, reliableTransfer: false, latency: 'variable' },
};

/**
 * Plugin-registered network capabilities.
 * Providers can register their network type capabilities here.
 */
const registeredCapabilities = new Map<string, NetworkCapabilities>();

/**
 * Register capabilities for a custom network type.
 * Call this when loading a network provider.
 *
 * @example
 * registerNetworkCapabilities('tailscale', {
 *   directSSH: false,
 *   directTCP: false,
 *   reliableTransfer: false,
 *   latency: 'variable',
 * });
 */
export function registerNetworkCapabilities(
    networkType: string,
    capabilities: NetworkCapabilities
): void {
    registeredCapabilities.set(networkType, capabilities);
}

/**
 * Get capabilities for a network type.
 * Checks registered capabilities first, then falls back to defaults.
 */
export function getNetworkCapabilities(networkType: string): NetworkCapabilities {
    // Check plugin-registered capabilities first
    const registered = registeredCapabilities.get(networkType);
    if (registered) return registered;

    // Check default capabilities
    const defaults = DEFAULT_CAPABILITIES[networkType];
    if (defaults) return defaults;

    // Unknown network type - conservative defaults
    return {
        directSSH: false,
        directTCP: false,
        reliableTransfer: false,
        latency: 'variable',
    };
}

/**
 * Interface for querying network reachability between hosts.
 */
export interface ReachabilityGraph {
    /**
     * Check if source can directly SSH to dest
     */
    canDirectSSH(source: string, dest: string): boolean;

    /**
     * Check if source can reach TCP ports on dest
     */
    canDirectTCP(source: string, dest: string): boolean;

    /**
     * Check if there's any connectivity path between hosts
     */
    hasAnyPath(source: string, dest: string): boolean;

    /**
     * Get connectivity information between two hosts
     */
    getConnectivity(source: string, dest: string): ConnectivityCheck;

    /**
     * Get suggested transfer method for a host pair
     */
    suggestTransferMethod(source: string, dest: string): TransferSuggestion;

    /**
     * Explain why a transfer method would fail
     */
    explainFailure(source: string, dest: string, method: string): string;
}

/**
 * Build a ReachabilityGraph from network topology configuration.
 */
export function buildReachabilityGraph(config: NetworkTopologyConfig): ReachabilityGraph {
    return {
        canDirectSSH(source: string, dest: string): boolean {
            const connectivity = this.getConnectivity(source, dest);
            return connectivity.directSSH;
        },

        canDirectTCP(source: string, dest: string): boolean {
            const connectivity = this.getConnectivity(source, dest);
            return connectivity.directTCP;
        },

        hasAnyPath(source: string, dest: string): boolean {
            const shared = getSharedNetworks(config, source, dest);
            return shared.length > 0;
        },

        getConnectivity(source: string, dest: string): ConnectivityCheck {
            const shared = getSharedNetworks(config, source, dest);

            if (shared.length === 0) {
                return {
                    directSSH: false,
                    directTCP: false,
                    reliableTransfer: false,
                    recommendedMethod: 'controllerRelay',
                    warning: `No shared network found between "${source}" and "${dest}"`,
                };
            }

            // Find the best network (with most capabilities)
            let bestNetwork: { name: string; config: NetworkConfig } | null = null;
            let bestCaps: NetworkCapabilities | null = null;

            for (const net of shared) {
                const caps = getNetworkCapabilities(net.config.type);
                if (!bestCaps || (caps.directSSH && !bestCaps.directSSH) ||
                    (caps.reliableTransfer && !bestCaps.reliableTransfer)) {
                    bestNetwork = net;
                    bestCaps = caps;
                }
            }

            if (!bestNetwork || !bestCaps) {
                return {
                    directSSH: false,
                    directTCP: false,
                    reliableTransfer: false,
                    recommendedMethod: 'controllerRelay',
                    warning: 'Failed to determine network capabilities',
                };
            }

            // Determine recommended method based on capabilities
            let recommendedMethod: 'rsync' | 'scp' | 'http' | 'controllerRelay';
            if (bestCaps.directSSH && bestCaps.reliableTransfer) {
                recommendedMethod = 'rsync';
            } else if (bestCaps.directSSH) {
                recommendedMethod = 'scp';
            } else if (bestCaps.directTCP) {
                recommendedMethod = 'http';
            } else {
                recommendedMethod = 'controllerRelay';
            }

            return {
                directSSH: bestCaps.directSSH,
                directTCP: bestCaps.directTCP,
                reliableTransfer: bestCaps.reliableTransfer,
                recommendedMethod,
                warning: !bestCaps.reliableTransfer
                    ? `Network "${bestNetwork.name}" (${bestNetwork.config.type}) may not be reliable for large transfers`
                    : undefined,
                network: { name: bestNetwork.name, type: bestNetwork.config.type },
            };
        },

        suggestTransferMethod(source: string, dest: string): TransferSuggestion {
            const connectivity = this.getConnectivity(source, dest);

            return {
                method: connectivity.recommendedMethod,
                reason: connectivity.network
                    ? `Based on shared network "${connectivity.network.name}" (${connectivity.network.type})`
                    : 'No shared network - routing through controller',
                warning: connectivity.warning,
            };
        },

        explainFailure(source: string, dest: string, method: string): string {
            const connectivity = this.getConnectivity(source, dest);
            const lines: string[] = [];

            lines.push(`🔴 Transfer method "${method}" failed between "${source}" and "${dest}"`);
            lines.push('');

            if (!connectivity.network) {
                lines.push('💡 No shared network found between these hosts');
                lines.push('');
                lines.push('📋 Solutions:');
                lines.push('   1. Add both hosts to a common network in topology');
                lines.push('   2. Use controllerRelay to route through orchestrator');
            } else {
                const caps = getNetworkCapabilities(connectivity.network.type);
                lines.push(`💡 Network "${connectivity.network.name}" (${connectivity.network.type}):`);
                lines.push(`   - directSSH: ${caps.directSSH}`);
                lines.push(`   - directTCP: ${caps.directTCP}`);
                lines.push(`   - reliableTransfer: ${caps.reliableTransfer}`);
                lines.push('');
                lines.push('📋 Solutions:');

                if (method === 'rsync' || method === 'scp') {
                    if (!caps.directSSH) {
                        lines.push('   1. Use transferViaHttp() for TCP-based transfer');
                        lines.push('   2. Use controllerRelay to route through orchestrator');
                    }
                }

                if (method === 'http' && !caps.directTCP) {
                    lines.push('   1. Use controllerRelay to route through orchestrator');
                }

                lines.push(`   Alternative: Recommended method is "${connectivity.recommendedMethod}"`);
            }

            return lines.join('\n');
        },
    };
}
