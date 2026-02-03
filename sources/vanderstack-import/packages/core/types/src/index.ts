/**
 * @mset/types - The "Socket" for Module Augmentation
 *
 * This package defines empty interfaces that plugins can augment to add
 * their own types to the MSET ecosystem. By using TypeScript's module
 * augmentation, plugins can extend these interfaces without modifying core.
 *
 * @example
 * // In @mset/provider-k8s:
 * declare module '@mset/types' {
 *     interface NodeTypes {
 *         'k8s-pod': { namespace: string; pod: string };
 *     }
 * }
 */

// =============================================================================
// Node Types - What kinds of infrastructure nodes exist
// =============================================================================

/**
 * Registry of node types in the infrastructure topology.
 * Plugins augment this interface to add their own node types.
 *
 * @example
 * // Core types
 * interface NodeTypes {
 *     host: {};
 *     local: {};
 * }
 *
 * // Plugin augmentation
 * declare module '@mset/types' {
 *     interface NodeTypes {
 *         'k8s-pod': { namespace: string; pod: string };
 *     }
 * }
 */
export interface NodeTypes {
    /** A bare-metal or VM host */
    host: {};
    /** The local machine */
    local: {};
    /** An LXC container */
    lxc: { container: string };
    /** A Docker container */
    docker: { container: string };
    /** A Kubernetes pod */
    'k8s-pod': { namespace: string; pod: string };
    /** A Tailscale node */
    tailscale: { hostname: string };
    /** A virtual machine */
    vm: { vmid: number };
}

/**
 * Union of all registered node types.
 * Automatically includes types from augmented interfaces.
 */
export type NodeType = keyof NodeTypes;

// =============================================================================
// Connection Methods - How to connect between nodes
// =============================================================================

/**
 * Registry of connection methods for topology edges.
 * Plugins augment this interface to add their own connection methods.
 */
export interface ConnectionMethods {
    /** SSH connection */
    ssh: { host: string; user?: string; port?: number; keySecret?: string };
    /** LXC attach (lxc-attach or pct exec) */
    lxc: { container: string; runtime?: 'lxc' | 'proxmox' };
    /** Docker exec */
    docker: { container: string; runtime?: 'docker' | 'podman' };
    /** Tailscale SSH */
    tailscale: { hostname: string; tailscaleSsh?: boolean };
    /** Kubernetes exec */
    'k8s-exec': { namespace: string; pod: string; container?: string };
    /** Local execution (no network hop) */
    local: {};
}

/**
 * Union of all registered connection methods.
 */
export type ConnectionMethod = keyof ConnectionMethods;

/**
 * Get the params type for a specific connection method.
 */
export type ConnectionParams<M extends ConnectionMethod> = ConnectionMethods[M];

// =============================================================================
// Navigation Protocols - Subset of connection methods for navigation
// =============================================================================

/**
 * Registry of navigation protocols.
 * These are the connection methods that support "navigating to" or "entering"
 * a session (as opposed to just connecting for data transfer).
 * 
 * Plugins augment this interface to add their own navigation protocols.
 * NavigationProtocol enables navigation WITHOUT requiring a topology graph -
 * the user explicitly specifies how to connect.
 * 
 * @example
 * // Plugin augmentation for WireGuard navigation
 * declare module '@mset/types' {
 *     interface NavigationProtocols {
 *         wg: { interface: string };
 *     }
 * }
 */
export interface NavigationProtocols {
    /** SSH into a remote host */
    ssh: {};
    /** Enter an LXC container (lxc-attach or pct exec) */
    lxc: {};
    /** Enter a Docker container (docker exec) */
    docker: {};
    /** Local execution (no navigation) */
    local: {};
    /** Enter a Kubernetes pod */
    'k8s-exec': {};
    /** Connect via Tailscale */
    tailscale: {};
}

/**
 * Union of all registered navigation protocols.
 * Used when navigating WITHOUT topology - user specifies protocol explicitly.
 */
export type NavigationProtocol = keyof NavigationProtocols;

// =============================================================================
// Audit Events - What events can be logged
// =============================================================================

/**
 * Registry of audit event types.
 * Plugins augment this interface to add their own event types.
 */
export interface AuditEvents {
    // Core audit actions
    /** Command execution */
    'exec': { command: string; result: 'success' | 'failure' };
    /** Grant assertion */
    'claim': { grant: string; result: 'granted' | 'denied' };
    /** Session fork */
    'fork': { sessionId?: string };
    /** Provider attachment */
    'use': { provider: string };
    /** Session close */
    'close': { sessionId: string };
    /** Evidence capture */
    'evidence': { type: string; data: unknown };

    // Streaming events
    /** Streaming command started */
    'stream:started': { command: string; source: string };
    /** Streaming command completed */
    'stream:completed': { command: string; exitCode: number; durationMs: number; source: string };
    /** Streaming command error */
    'stream:error': { command: string; error: string; source: string };

    // Evidence events
    /** Secret resolved */
    'secret:resolved': { key: string; source: string };
    /** Secret not found */
    'secret:missed': { key: string };
    /** Provider method invoked */
    'provider:invoked': { provider: string; method: string };
    /** Command executed */
    'command:executed': { command: string; exitCode?: number };
    /** LXC container entered */
    'lxc:entered': { container: string };
    /** SSH connection established */
    'ssh:connected': { host: string; user?: string };
    /** File read */
    'file:read': { path: string };
    /** File written */
    'file:written': { path: string };
    /** State changed */
    'state:changed': { key: string; value: unknown };
}

/**
 * Union of all registered audit event types.
 */
export type AuditEvent = keyof AuditEvents;

/**
 * Get the data type for a specific audit event.
 */
export type AuditEventData<E extends AuditEvent> = AuditEvents[E];

// =============================================================================
// Grant Types - What capabilities can be granted
// =============================================================================

/**
 * Registry of grant types.
 * Plugins augment this interface to add their own grant types.
 */
export interface GrantTypes {
    /** Capability grants (execute, mock, trace) */
    capability: { type: 'execute' | 'mock' | 'trace' };
    /** Secret grants */
    secret: { key: string };
    /** Platform grants */
    platform: { os: string };
    /** Topology grants */
    topology: { region: string };
    /** Environment grants */
    environment: { env: 'production' | 'staging' | 'development' };
}

/**
 * Union of all registered grant types.
 */
export type GrantType = keyof GrantTypes;

// =============================================================================
// Execution Modes - How commands are executed
// =============================================================================

/**
 * Registry of execution modes.
 * Plugins augment this interface to add custom execution modes.
 *
 * @example
 * // Plugin augmentation
 * declare module '@mset/types' {
 *     interface ExecutionModes {
 *         'benchmark': {};  // Custom mode for benchmarking
 *     }
 * }
 */
export interface ExecutionModes {
    /** Execute commands on real infrastructure */
    real: {};
    /** Return simulated results without executing */
    mock: {};
    /** Log commands without executing, return trace info */
    trace: {};
    /** Validate commands but don't execute */
    dryrun: {};
    /** Inherit mode from parent step (default) */
    inherit: {};
}

/**
 * Union of all registered execution modes.
 */
export type ExecutionMode = keyof ExecutionModes;

// =============================================================================
// State Registry - Audited state keys for pipeline tracking
// =============================================================================

/**
 * Registry of state keys and their value types for AuditedPipeline.
 * Providers augment this interface to declare what state they produce.
 * This enables compile-time checking of state dependencies.
 *
 * @example
 * // In a provider package:
 * declare module '@mset/types' {
 *     interface StateRegistry {
 *         'tailscale:device-ip': string;
 *         'ssh:session': SshSession;
 *     }
 * }
 */
export interface StateRegistry {
    // Base registry is empty - filled by module augmentation
}

/**
 * Default execution mode when none is specified.
 */
export const DEFAULT_EXECUTION_MODE: ExecutionMode = 'inherit';

// =============================================================================
// Network Types - What kinds of networks can connect hosts
// =============================================================================

/**
 * Registry of network types for topology reachability.
 * Plugins augment this interface to add proprietary VPN types.
 *
 * Base types provide sensible defaults:
 * - lan: Local area network with direct connectivity
 * - vpn: Generic VPN (capabilities vary)
 * - public: Public internet (no inherent trust)
 *
 * @example
 * // Plugin augmentation for enterprise VPN
 * declare module '@mset/types' {
 *     interface NetworkTypes {
 *         'aws-transit-gateway': {
 *             transitGatewayId: string;
 *             attachmentIds: string[];
 *         };
 *         'cloudflare-tunnel': {
 *             tunnelId: string;
 *         };
 *     }
 * }
 */
export interface NetworkTypes {
    /** Local area network - direct connectivity between hosts */
    lan: { subnet?: string };

    /** Generic VPN - connectivity depends on configuration */
    vpn: { directConnectivity: boolean };

    /** Public internet - no inherent trust or direct paths */
    public: {};
}

/**
 * Union of all registered network types.
 */
export type NetworkType = keyof NetworkTypes;

/**
 * Get the params type for a specific network type.
 */
export type NetworkParams<N extends NetworkType> = NetworkTypes[N];

// =============================================================================
// Network Capabilities - What operations each network type supports
// =============================================================================

/**
 * Describes the connectivity capabilities of a network type.
 * Used to determine which transfer methods are available.
 */
export interface NetworkCapabilities {
    /** Can hosts on this network type SSH directly to each other? */
    directSSH: boolean;

    /** Can hosts reach TCP ports on each other? */
    directTCP: boolean;

    /** Is this network type suitable for large file transfers? */
    reliableTransfer: boolean;

    /** Estimated latency characteristics */
    latency: 'low' | 'medium' | 'high' | 'variable';
}

/**
 * Registry mapping network types to their capabilities.
 * Plugins augment this interface when adding new network types.
 *
 * @example
 * // When adding a new network type, also define its capabilities:
 * declare module '@mset/types' {
 *     interface NetworkTypes {
 *         wireguard: { interfaceName: string };
 *     }
 *     interface NetworkCapabilityRegistry {
 *         wireguard: {
 *             directSSH: true;
 *             directTCP: true;
 *             reliableTransfer: true;
 *             latency: 'low';
 *         };
 *     }
 * }
 */
export interface NetworkCapabilityRegistry {
    /** LAN provides full direct connectivity */
    lan: {
        directSSH: true;
        directTCP: true;
        reliableTransfer: true;
        latency: 'low';
    };

    /** Generic VPN - conservative defaults (may be relay-based) */
    vpn: {
        directSSH: false;
        directTCP: false;
        reliableTransfer: false;
        latency: 'variable';
    };

    /** Public internet - no direct connectivity assumed */
    public: {
        directSSH: false;
        directTCP: false;
        reliableTransfer: false;
        latency: 'variable';
    };
}

/**
 * Get the capabilities type for a specific network type.
 */
export type NetworkCapabilitiesFor<N extends NetworkType> =
    N extends keyof NetworkCapabilityRegistry
    ? NetworkCapabilityRegistry[N]
    : NetworkCapabilities;
