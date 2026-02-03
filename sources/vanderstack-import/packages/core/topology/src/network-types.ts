/**
 * Type-Level Network Utilities
 *
 * These types enable compile-time computation of network relationships
 * between hosts, allowing the type system to validate network operations.
 */

import type { NetworkType, NetworkCapabilityRegistry, NetworkCapabilities } from '@mset/types';
import type { TopologySchema } from './schema.js';

// =============================================================================
// Host Network Resolution
// =============================================================================

/**
 * Get the networks a host belongs to.
 *
 * @example
 * type Networks = HostNetworks<MyTopology, 'proxmox-1'>;
 * // 'home-tailnet'
 */
export type HostNetworks<
    T extends TopologySchema,
    H extends keyof T['hosts']
> = T['hosts'][H]['networks'][number];

// =============================================================================
// Shared Network Resolution
// =============================================================================

/**
 * Find networks that both hosts belong to.
 *
 * @example
 * type Shared = SharedNetworks<MyTopology, 'proxmox-1', 'proxmox-2'>;
 * // 'home-tailnet' (if both are on it)
 */
export type SharedNetworks<
    T extends TopologySchema,
    A extends keyof T['hosts'],
    B extends keyof T['hosts']
> = Extract<HostNetworks<T, A>, HostNetworks<T, B>>;

/**
 * Check if two hosts share any network.
 */
export type HasSharedNetwork<
    T extends TopologySchema,
    A extends keyof T['hosts'],
    B extends keyof T['hosts']
> = SharedNetworks<T, A, B> extends never ? false : true;

// =============================================================================
// Network Type Resolution
// =============================================================================

/**
 * Get the network type for a named network.
 *
 * @example
 * type NetType = NetworkTypeOf<MyTopology, 'home-tailnet'>;
 * // 'tailscale'
 */
export type NetworkTypeOf<
    T extends TopologySchema,
    N extends keyof T['networks']
> = T['networks'][N]['type'];

/**
 * Get the network type between two hosts.
 * Returns the type of the first shared network.
 *
 * @example
 * type NetBetween = NetworkBetween<MyTopology, 'proxmox-1', 'proxmox-2'>;
 * // 'tailscale'
 */
export type NetworkBetween<
    T extends TopologySchema,
    A extends keyof T['hosts'],
    B extends keyof T['hosts']
> = SharedNetworks<T, A, B> extends infer N
    ? N extends keyof T['networks']
    ? NetworkTypeOf<T, N>
    : never
    : never;

// =============================================================================
// Capability Checking
// =============================================================================

/**
 * Get capabilities for a network type from the registry.
 */
export type CapabilitiesOf<N extends NetworkType> =
    N extends keyof NetworkCapabilityRegistry
    ? NetworkCapabilityRegistry[N]
    : NetworkCapabilities;  // Default conservative capabilities

/**
 * Check if a network type has a specific capability.
 *
 * @example
 * type CanSSH = HasCapability<'lan', 'directSSH'>;
 * // true
 *
 * type CanSSHTailscale = HasCapability<'tailscale', 'directSSH'>;
 * // false
 */
export type HasCapability<
    N extends NetworkType,
    C extends keyof NetworkCapabilities
> = N extends keyof NetworkCapabilityRegistry
    ? NetworkCapabilityRegistry[N][C]
    : false;

/**
 * Can hosts directly SSH to each other?
 *
 * @example
 * // Given MyTopology where proxmox-1 and proxmox-2 share 'tailscale' network
 * type Result = CanDirectSSH<MyTopology, 'proxmox-1', 'proxmox-2'>;
 * // false (tailscale has directSSH: false)
 */
export type CanDirectSSH<
    T extends TopologySchema,
    A extends keyof T['hosts'],
    B extends keyof T['hosts']
> = NetworkBetween<T, A, B> extends infer N
    ? N extends NetworkType
    ? HasCapability<N, 'directSSH'>
    : false
    : false;

/**
 * Can hosts reach TCP ports on each other?
 */
export type CanDirectTCP<
    T extends TopologySchema,
    A extends keyof T['hosts'],
    B extends keyof T['hosts']
> = NetworkBetween<T, A, B> extends infer N
    ? N extends NetworkType
    ? HasCapability<N, 'directTCP'>
    : false
    : false;

/**
 * Is the network reliable for large transfers?
 */
export type IsReliableTransfer<
    T extends TopologySchema,
    A extends keyof T['hosts'],
    B extends keyof T['hosts']
> = NetworkBetween<T, A, B> extends infer N
    ? N extends NetworkType
    ? HasCapability<N, 'reliableTransfer'>
    : false
    : false;

// =============================================================================
// Transfer Method Validation
// =============================================================================

/**
 * Transfer methods available in the system.
 */
export type TransferMethodType = 'rsync' | 'scp' | 'http' | 'auto';

/**
 * Validate that a transfer method is allowed based on network capabilities.
 * Returns the method if valid, or `never` if invalid (causing compile error).
 *
 * @example
 * // On LAN (directSSH: true)
 * type Valid = ValidTransferMethod<LanTopology, 'host-a', 'host-b', 'rsync'>;
 * // 'rsync' (allowed)
 *
 * // On Tailscale (directSSH: false)
 * type Invalid = ValidTransferMethod<TailscaleTopology, 'host-a', 'host-b', 'rsync'>;
 * // never (compile error!)
 */
export type ValidTransferMethod<
    T extends TopologySchema,
    Source extends keyof T['hosts'] | 'local',
    Dest extends keyof T['hosts'],
    M extends TransferMethodType
> = M extends 'rsync' | 'scp'
    ? Source extends keyof T['hosts']
    ? CanDirectSSH<T, Source, Dest> extends true
    ? M
    : never  // SSH methods require directSSH
    : M  // From 'local' we don't know the network
    : M;  // 'http' and 'auto' are always allowed

/**
 * Get the recommended transfer method based on network capabilities.
 */
export type RecommendedTransferMethod<
    T extends TopologySchema,
    Source extends keyof T['hosts'] | 'local',
    Dest extends keyof T['hosts']
> = Source extends keyof T['hosts']
    ? CanDirectSSH<T, Source, Dest> extends true
    ? 'rsync'
    : 'http'
    : 'auto';
