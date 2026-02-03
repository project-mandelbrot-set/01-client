/**
 * Kernel Capability Interfaces
 * 
 * These interfaces define the capabilities that kernels can have.
 * Upgrade providers depend on capabilities, not concrete types,
 * enabling loose coupling between layers.
 * 
 * Layer 1 (Core Mechanism):
 * - HasUse: Basic use() method
 * - HasMerge: API merging
 * - HasStrategy: Conflict resolution
 * 
 * Layer 2 (Client Core):
 * - HasGrants: Phantom type grant tracking
 * - HasSession: IChainSession storage
 * - HasUnsafe: .unsafe namespace
 * - HasCollision: Collision detection
 * 
 * @module
 */

import type { Grant } from '@mset/grants';
import type { Plugin, ChainProjection, KernelMeta } from './sealed-kernel.js';

// =============================================================================
// Layer 1: Core Mechanism Capabilities
// =============================================================================

/**
 * HasUse - The most fundamental capability.
 * 
 * A kernel that can use providers to extend itself.
 */
export interface HasUse {
    /**
     * Use a feature plugin to add API methods.
     */
    use<API>(provider: Plugin<this, API>): this & API;

    /**
     * Use an chain projection to transform the kernel.
     */
    use<Out>(provider: ChainProjection<this, Out>): Out;

    /**
     * Kernel metadata for lineage tracking.
     */
    readonly __meta: KernelMeta;

    /**
     * Check if a plugin has been attached.
     */
    hasService(name: string): boolean;
}

/**
 * HasMerge - Capability to merge APIs onto the kernel.
 * 
 * When a kernel HasMerge, feature plugin APIs are merged
 * onto the kernel object using Object.assign patterns.
 */
export interface HasMerge extends HasUse {
    // Inherits use() which performs merging
}

/**
 * MergeStrategy - Conflict resolution strategies.
 */
export type MergeStrategy =
    | 'merge'      // Default: merge APIs, error on conflict
    | 'replace'    // Replace conflicting methods with new provider's
    | 'skip';      // Skip conflicting methods (keep existing)

/**
 * NamespaceStrategy - Puts provider under a namespace key.
 */
export interface NamespaceStrategy<NS extends string> {
    namespace: NS;
}

/**
 * HasStrategy - Capability for conflict resolution.
 * 
 * When a kernel HasStrategy, use() can accept a strategy parameter
 * to handle method name conflicts.
 */
export interface HasStrategy extends HasMerge {
    /**
     * Use a feature plugin with default merge strategy.
     */
    use<API>(provider: Plugin<this, API>): this & API;

    /**
     * Use an chain projection to transform the kernel.
     */
    use<Out>(provider: ChainProjection<this, Out>): Out;

    /**
     * Use with explicit merge strategy.
     */
    use<API>(
        provider: Plugin<this, API>,
        strategy: MergeStrategy
    ): this & API;

    /**
     * Use with namespace strategy.
     */
    use<API, NS extends string>(
        provider: Plugin<this, API>,
        strategy: NamespaceStrategy<NS>
    ): this & { [K in NS]: API };
}

// =============================================================================
// Layer 2: Client Core Capabilities
// =============================================================================

/**
 * HasGrants - Capability for phantom type grant tracking.
 * 
 * When a kernel HasGrants, it tracks grants at the type level
 * for compile-time capability checking.
 */
export interface HasGrants<G extends Grant> extends HasStrategy {
    /**
     * Claim a grant, adding it to the type-level accumulator.
     */
    claim<R extends Grant>(grant: R): Promise<HasGrants<G | R>>;

    /**
     * Phantom type for extracting grants.
     */
    readonly __grants: G;
}

/**
 * HasSession - Capability for session storage.
 * 
 * When a kernel HasSession, it holds an IChainSession and provides
 * methods to access it and fork child sessions.
 */
export interface HasSession<G extends Grant> extends HasGrants<G> {
    /**
     * Get the chain session.
     */
    getSession(): import('../chain-session.js').IChainSession<G>;

    /**
     * Get the current topology path.
     */
    getTopologyPath(): readonly string[];

    /**
     * Get the current location (last hop in topology).
     */
    getCurrentLocation(): string;

    /**
     * Check if session has a capability.
     */
    hasCapability(name: string): boolean;

    // Note: fork() removed from public API - use NavigationService or CoreNavigationAPI
}

/**
 * HasUnsafe - Capability for .unsafe namespace.
 * 
 * When a kernel HasUnsafe, it provides an escape hatch for
 * accessing grant-hidden methods.
 */
export interface HasUnsafe<G extends Grant> extends HasSession<G> {
    /**
     * Access all methods, bypassing grant visibility.
     */
    readonly unsafe: Record<string, unknown>;
}

/**
 * CollisionStrategy - How to handle method collisions.
 */
export type CollisionStrategy = 'error' | 'namespace' | 'replace';

/**
 * HasCollision - Capability for collision detection.
 * 
 * When a kernel HasCollision, it tracks attached methods and
 * can detect/handle conflicts.
 */
export interface HasCollision<G extends Grant> extends HasUnsafe<G> {
    /**
     * Collision strategy for this kernel instance.
     */
    readonly collisionStrategy: CollisionStrategy;

    /**
     * Set of method names already attached.
     */
    readonly attachedMethods: ReadonlySet<string>;

    /**
     * Use with explicit collision strategy.
     */
    useWith<API>(
        provider: import('./kernel-exports.js').SessionPlugin<G, API>,
        options: { strategy: CollisionStrategy }
    ): this & unknown;
}

// =============================================================================
// Type Utilities
// =============================================================================

/**
 * Check if a kernel has a specific capability at runtime.
 */
export function hasCapability<C extends keyof CapabilityCheckers>(
    kernel: unknown,
    capability: C
): kernel is CapabilityCheckers[C] {
    return CapabilityCheckerFns[capability](kernel);
}

/**
 * Capability checker functions.
 */
const CapabilityCheckerFns = {
    use: (k: unknown): k is HasUse =>
        typeof k === 'object' && k !== null && 'use' in k,
    merge: (k: unknown): k is HasMerge =>
        CapabilityCheckerFns.use(k),
    strategy: (k: unknown): k is HasStrategy =>
        CapabilityCheckerFns.use(k), // Runtime check is same, type differs
    grants: (k: unknown): k is HasGrants<Grant> =>
        typeof k === 'object' && k !== null && '__grants' in k,
    session: (k: unknown): k is HasSession<Grant> =>
        typeof k === 'object' && k !== null && 'getSession' in k,
    unsafe: (k: unknown): k is HasUnsafe<Grant> =>
        typeof k === 'object' && k !== null && 'unsafe' in k,
    collision: (k: unknown): k is HasCollision<Grant> =>
        typeof k === 'object' && k !== null && 'collisionStrategy' in k,
};

type CapabilityCheckers = {
    use: HasUse;
    merge: HasMerge;
    strategy: HasStrategy;
    grants: HasGrants<Grant>;
    session: HasSession<Grant>;
    unsafe: HasUnsafe<Grant>;
    collision: HasCollision<Grant>;
};

// =============================================================================
// Re-export core types for convenience
// =============================================================================

export type { MergeStrategy as StrategyType };
