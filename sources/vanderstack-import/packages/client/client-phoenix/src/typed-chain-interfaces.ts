/**
 * Typed Chain Interfaces - Type-Accumulating Chain Builder
 *
 * These interfaces extend the base chain builder interfaces to carry
 * TopologyState through the fluent chain, enabling compile-time
 * validation of network operations.
 *
 * @example
 * ```typescript
 * // Types accumulate invisibly as operations happen
 * const chain = mset()     // TypedChain<EmptyTopology>
 *     .ssh('proxmox-1')    // TypedChain<AddHost<..., 'proxmox-1', 'linux'>>
 *     .pct(100);           // TypedChain<AddNode<..., 'proxmox-1:lxc:100', 'linux'>>
 *
 * // User doesn't see any of this - they just write:
 * await mset().ssh('host').exec('uptime');
 * ```
 */

import type {
    TopologyState,
    InitialTopologyState,
    AddHost,
    AddNode,
    LxcNodeId,
    DockerNodeId,
    RuntimeTopologyState,
} from '@mset/topology';
import type {
    ChainExecResult,
    ExecOptions,
    ChainSession,
    MsetTraceRecord,
    SshOptions,
    LxcOptions,
    DockerOptions,
    SessionOptions,
} from './types.js';
import type { ExecutionMode } from '@mset/executor';

// =============================================================================
// Typed Chain Builder Interfaces
// =============================================================================

/**
 * Base interface for typed chain builders.
 * Extends ChainThenable with topology-aware exec.
 */
export interface TypedChainThenable<T extends TopologyState> extends PromiseLike<ChainSession> {
    /** Execute a command at the current chain position */
    exec(command: string, options?: ExecOptions): Promise<ChainExecResult>;

    /** Get the execution history for debugging */
    getHistory(): readonly MsetTraceRecord[];

    /** Get the current runtime topology state */
    getRuntimeTopology(): RuntimeTopologyState;

    /** Get formatted topology state as a string */
    inspectTopology(): string;
}

/**
 * Typed promotable chain builder.
 * Supports mode changes while preserving topology state.
 */
export interface TypedPromotableChain<
    T extends TopologyState,
    Self extends TypedPromotableChain<T, Self>
> extends TypedChainThenable<T> {
    /** Set mode to 'real' for all subsequent steps */
    promoteToReal(): Self;
    /** Set mode to 'mock' for all subsequent steps */
    promoteToMock(): Self;
    /** Set mode for all subsequent steps */
    promoteTo(mode: ExecutionMode): Self;
    /** Set session options for persistent cwd/env */
    session(options: SessionOptions): Self;
}

/**
 * Typed SSH chain builder.
 * After SSH connection, allows entering LXC/Docker containers.
 *
 * @template T - Current topology state
 * @template H - Current host ID
 */
export interface TypedSshChain<
    T extends TopologyState,
    H extends string
> extends TypedPromotableChain<T, TypedSshChain<T, H>> {
    /**
     * Enter an LXC container via pct exec.
     * Adds a child node to topology.
     */
    pct<V extends number>(
        vmid: V,
        options?: LxcOptions
    ): TypedLxcChain<AddNode<T, LxcNodeId<H, V>, 'linux'>, LxcNodeId<H, V>>;

    /**
     * Enter a Docker container.
     * Adds a child node to topology.
     */
    docker<C extends string>(
        container: C,
        options?: DockerOptions
    ): TypedDockerChain<AddNode<T, DockerNodeId<H, C>, 'linux'>, DockerNodeId<H, C>>;

    /**
     * SSH to another host.
     * Adds an edge proving connectivity.
     */
    ssh<NewHost extends string>(
        host: NewHost,
        options?: SshOptions & { platform?: string }
    ): TypedSshChain<AddHost<T, NewHost, 'linux'>, NewHost>;
}

/**
 * Typed LXC chain builder.
 * After entering LXC, can enter Docker containers.
 */
export interface TypedLxcChain<
    T extends TopologyState,
    N extends string
> extends TypedPromotableChain<T, TypedLxcChain<T, N>> {
    /**
     * Enter a Docker container within the LXC.
     */
    docker<C extends string>(
        container: C,
        options?: DockerOptions
    ): TypedDockerChain<AddNode<T, DockerNodeId<N, C>, 'linux'>, DockerNodeId<N, C>>;
}

/**
 * Typed Docker chain builder.
 * Terminal - can only exec commands.
 */
export interface TypedDockerChain<
    T extends TopologyState,
    N extends string
> extends TypedPromotableChain<T, TypedDockerChain<T, N>> {
    // No additional navigation methods from Docker
}

/**
 * Typed Vault chain builder.
 * After vault() loads secrets, allows SSH connections.
 */
export interface TypedVaultChain<T extends TopologyState>
    extends TypedPromotableChain<T, TypedVaultChain<T>> {
    /**
     * Connect to a remote host via SSH.
     * Adds the host to topology with default platform 'linux'.
     */
    ssh<H extends string>(
        host: H,
        options?: SshOptions & { platform?: string }
    ): TypedSshChain<AddHost<T, H, 'linux'>, H>;

    /**
     * Get a secret value from the vault.
     */
    getSecret<K extends string>(key: K): Promise<string>;
}

/**
 * Typed Root chain builder.
 * Entry point from mset() with initial empty topology.
 */
export interface TypedRootChain<T extends TopologyState = InitialTopologyState>
    extends TypedPromotableChain<T, TypedRootChain<T>> {
    /**
     * Load secrets from a vault file.
     */
    vault(vaultPath?: string): TypedVaultChain<T>;

    /**
     * Connect to a remote host via SSH.
     */
    ssh<H extends string>(
        host: H,
        options?: SshOptions & { platform?: string }
    ): TypedSshChain<AddHost<T, H, 'linux'>, H>;
}

// =============================================================================
// Type Utilities for Accessing Topology State
// =============================================================================

/**
 * Extract the topology state from a typed chain.
 */
export type TopologyOf<Chain extends TypedChainThenable<TopologyState>> =
    Chain extends TypedChainThenable<infer T> ? T : never;

/**
 * Extract the current host from a typed chain.
 */
export type CurrentHostOf<Chain extends TypedChainThenable<TopologyState>> =
    TopologyOf<Chain>['currentHost'];

/**
 * Extract the current platform from a typed chain.
 */
export type CurrentPlatformOf<Chain extends TypedChainThenable<TopologyState>> =
    TopologyOf<Chain>['currentPlatform'];
