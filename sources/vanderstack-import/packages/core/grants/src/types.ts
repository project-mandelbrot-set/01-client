/**
 * @mset/grants - Grant Type System
 * 
 * Grants are phantom types that encode permissions, capabilities, resources,
 * and session at compile time. They are the foundation of the type-safe
 * infrastructure automation system.
 */

// =============================================================================
// Brand Symbols (private, used for type branding)
// =============================================================================

declare const __cap: unique symbol;
declare const __sec: unique symbol;
declare const __plat: unique symbol;
declare const __topo: unique symbol;
declare const __state: unique symbol;
declare const __resource: unique symbol;
declare const __env: unique symbol;

// =============================================================================
// Grant Types
// =============================================================================

/**
 * Capability Grant - Permits a class of operations
 * @example CapGrant<'execute'> | CapGrant<'mock'> | CapGrant<'trace'>
 */
export type CapGrant<C extends string> = { readonly [__cap]: C };

/**
 * Secret Grant - Tracks available secrets
 * @example SecGrant<'SSH_KEY'> | SecGrant<'TAILSCALE_AUTH_KEY'>
 */
export type SecGrant<S extends string> = { readonly [__sec]: S };

/**
 * Platform Grant - Tracks the target platform
 * @example PlatGrant<'linux'> | PlatGrant<'windows'> | PlatGrant<'linux:debian'>
 */
export type PlatGrant<P extends string> = { readonly [__plat]: P };

/**
 * Topology Grant - Tracks location in infrastructure graph
 * @example TopoGrant<'prod-cluster'> | TopoGrant<'docker:app'>
 */
export type TopoGrant<T extends string> = { readonly [__topo]: T };

/**
 * State Grant - Tracks captured evidence/audit data
 * @example StateGrant<'tailscale:status'> | StateGrant<'git:clone-path'>
 */
export type StateGrant<K extends string> = { readonly [__state]: K };

/**
 * Resource Grant - Tracks held resources requiring cleanup
 * @example ResourceGrant<'ssh-connection'> | ResourceGrant<'db-pool'>
 */
export type ResourceGrant<R extends string> = { readonly [__resource]: R };

/**
 * Environment Grant - Tracks deployment environment session
 * @example EnvGrant<'production'> | EnvGrant<'staging'> | EnvGrant<'development'>
 */
export type EnvGrant<E extends string> = { readonly [__env]: E };

// Network Grant
declare const __net: unique symbol;

/**
 * Network Grant - Tracks network reachability requirements
 * Used to express connectivity constraints between hosts in the topology.
 * 
 * @example NetGrant<'direct-ssh'> | NetGrant<'direct-tcp'> | NetGrant<'reliable-transfer'>
 */
export type NetGrant<N extends string> = { readonly [__net]: N };

/**
 * Union of all grant types
 */
export type Grant =
    | CapGrant<string>
    | SecGrant<string>
    | PlatGrant<string>
    | TopoGrant<string>
    | StateGrant<string>
    | ResourceGrant<string>
    | EnvGrant<string>
    | NetGrant<string>;
