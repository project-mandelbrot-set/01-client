/**
 * Schema-Aware Typed Chain Interfaces
 * 
 * These interfaces extend the base typed chain interfaces to also carry
 * a TopologySchema type parameter, enabling compile-time host validation.
 * 
 * This file is separate from typed-chain-interfaces.ts to avoid circular
 * dependencies - chain-builder.ts imports these, so they can't import
 * from chain-builder.ts.
 */

import type {
    TopologyState,
    InitialTopologyState,
    AddHost,
    AddNode,
    LxcNodeId,
    DockerNodeId,
    TopologySchema,
    HostIds,
} from '@mset/topology';
import type {
    TypedRootChain,
    TypedVaultChain,
    TypedSshChain,
    TypedLxcChain,
    TypedDockerChain,
} from './typed-chain-interfaces.js';
import type { SshOptions, LxcOptions, DockerOptions } from './types.js';

// =============================================================================
// Schema-Aware Chain Interfaces
// =============================================================================

/**
 * Typed root chain with schema awareness.
 * 
 * This extends TypedRootChain to constrain host names to those in the schema.
 * 
 * @template Schema - The TopologySchema defining valid hosts
 * @template T - Current TopologyState (accumulates through operations)
 */
export interface TypedRootChainImpl<
    Schema extends TopologySchema,
    T extends TopologyState
> extends TypedRootChain<T> {
    /**
     * Load secrets from vault.
     */
    vault(vaultPath?: string): TypedVaultChainImpl<Schema, T>;

    /**
     * Connect to a host via SSH.
     * Host is constrained to those in Schema.hosts for compile-time validation.
     * 
     * @template H - Host ID (constrained to Schema.hosts keys)
     */
    ssh<H extends string & HostIds<Schema>>(
        host: H,
        options?: SshOptions
    ): TypedSshChainImpl<Schema, AddHost<T, H, 'linux'>, H>;
}

/**
 * Typed vault chain with schema awareness.
 */
export interface TypedVaultChainImpl<
    Schema extends TopologySchema,
    T extends TopologyState
> extends TypedVaultChain<T> {
    ssh<H extends string & HostIds<Schema>>(
        host: H,
        options?: SshOptions
    ): TypedSshChainImpl<Schema, AddHost<T, H, 'linux'>, H>;

    getSecret<K extends string>(key: K): Promise<string>;
}

/**
 * Typed SSH chain with schema awareness.
 * 
 * @template Schema - The TopologySchema
 * @template T - Current TopologyState  
 * @template H - Current host ID
 */
export interface TypedSshChainImpl<
    Schema extends TopologySchema,
    T extends TopologyState,
    H extends string
> extends TypedSshChain<T, H> {
    /**
     * SSH to another host in the topology.
     */
    ssh<NewHost extends string & HostIds<Schema>>(
        host: NewHost,
        options?: SshOptions
    ): TypedSshChainImpl<Schema, AddHost<T, NewHost, 'linux'>, NewHost>;

    /**
     * Enter an LXC container.
     */
    pct<V extends number>(
        vmid: V,
        options?: LxcOptions
    ): TypedLxcChainImpl<Schema, AddNode<T, LxcNodeId<H, V>, 'linux'>, LxcNodeId<H, V>>;

    /**
     * Enter a Docker container.
     */
    docker<C extends string>(
        container: C,
        options?: DockerOptions
    ): TypedDockerChainImpl<Schema, AddNode<T, DockerNodeId<H, C>, 'linux'>, DockerNodeId<H, C>>;
}

/**
 * Typed LXC chain with schema awareness.
 */
export interface TypedLxcChainImpl<
    Schema extends TopologySchema,
    T extends TopologyState,
    N extends string
> extends TypedLxcChain<T, N> {
    docker<C extends string>(
        container: C,
        options?: DockerOptions
    ): TypedDockerChainImpl<Schema, AddNode<T, DockerNodeId<N, C>, 'linux'>, DockerNodeId<N, C>>;
}

/**
 * Typed Docker chain with schema awareness.
 */
export interface TypedDockerChainImpl<
    Schema extends TopologySchema,
    T extends TopologyState,
    N extends string
> extends TypedDockerChain<T, N> {
    // Terminal - no further navigation
}

// =============================================================================
// Type Utilities
// =============================================================================

/**
 * Extract the Schema from a typed chain.
 */
export type SchemaOf<Chain> = Chain extends TypedRootChainImpl<infer S, TopologyState> ? S : never;

/**
 * Check if a host is valid for the given schema.
 */
export type IsValidHost<
    Schema extends TopologySchema,
    H extends string
> = H extends HostIds<Schema> ? true : false;

/**
 * Constrain a host type to only valid hosts.
 * Returns `never` if host is not in schema.
 */
export type ValidHost<
    Schema extends TopologySchema,
    H extends string
> = H extends HostIds<Schema> ? H : never;
