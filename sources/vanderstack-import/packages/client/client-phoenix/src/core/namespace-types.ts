/**
 * Namespace Types - Type definitions for the namespace/flattening architecture
 * 
 * This module provides the type-level infrastructure for:
 * 1. NamespacedKernel - All APIs under plugin name keys
 * 2. HasNamespaces - Capability interface for loose coupling
 * 3. UniqueMethodsFrom / CollidingNamespaces - Flattening computations
 * 4. FlattenedKernel - Ergonomic final API
 * 
 * @module
 */

import type { Grant } from '@mset/grants';
import type { IChainSession } from '../chain-session.js';
import type { SessionPlugin, ChainProjection } from './kernel-exports.js';

// =============================================================================
// Capability Interfaces (Loose Coupling)
// =============================================================================

/**
 * HasNamespaces - Capability interface for kernels with namespaced APIs.
 * 
 * This enables loose coupling: FlatteningService works with ANY kernel
 * that satisfies this interface, regardless of how it was created.
 */
export interface HasNamespaces<G extends Grant, NS extends Record<string, unknown>> {
    /**
     * The accumulated namespaces record.
     */
    readonly namespaces: NS;

    /**
     * Access to the chain session.
     */
    getSession(): IChainSession<G>;

    /**
     * Check if a plugin has been attached.
     */
    hasService(name: string): boolean;

    /**
     * Phantom grants for type extraction.
     */
    readonly __grants: G;
}

// =============================================================================
// NamespacedKernel - All APIs under namespace keys
// =============================================================================

/**
 * NamespacedKernel - A kernel where all plugin APIs are namespaced.
 * 
 * This is the intermediate layer that guarantees no collisions by putting
 * each provider's API under its own namespace key.
 * 
 * @template G - Grant type parameter
 * @template NS - Accumulated namespaces record { ProviderName: API }
 */
export interface NamespacedKernel<
    G extends Grant,
    NS extends Record<string, unknown> = {}
> extends HasNamespaces<G, NS> {
    /**
     * Attach a provider and namespace its API under the provider's name.
     * 
     * @template API - The provider's API type
     * @template Name - The provider's name (literal string type)
     */
    use<API, Name extends string>(
        provider: SessionPlugin<G, API> & { readonly name: Name }
    ): NamespacedKernel<G, NS & { [K in Name]: API }>;

    /**
     * Attach an chain projection to transform this kernel.
     */
    use<Out>(provider: ChainProjection<NamespacedKernel<G, NS>, Out>): Out;

    /**
     * Evolve the kernel using an ChainProjection.
     */
    evolve<Out>(provider: ChainProjection<NamespacedKernel<G, NS>, Out>): Out;

    /**
     * Claim grants and get a new kernel with those grants.
     * 
     * This delegates to CoreClaimAPI - all fork logic is encapsulated in core.
     * The resulting kernel preserves the namespace structure.
     * 
     * @param grants - The grants to claim
     * @returns New NamespacedKernel with accumulated grants
     */
    claim<New extends Grant>(grants: New[]): Promise<NamespacedKernel<G | New, NS>>;
}

/**
 * StrategicNamespacedKernel - A kernel that accepts custom namespace options.
 * 
 * Similar to NamespacedKernel, but allows the developer to specify the
 * namespace key explicitly via options.
 */
export interface StrategicNamespacedKernel<
    G extends Grant,
    NS extends Record<string, unknown> = {}
> extends HasNamespaces<G, NS> {
    /**
     * Attach a provider with a custom namespace key.
     * 
     * @template API - The provider's API type
     * @template Key - The custom namespace key (literal string type)
     */
    use<API, Key extends string>(
        provider: SessionPlugin<G, API>,
        options: { namespace: Key }
    ): StrategicNamespacedKernel<G, NS & { [K in Key]: API }>;

    /**
     * Attach an chain projection to transform this kernel.
     */
    use<Out>(provider: ChainProjection<StrategicNamespacedKernel<G, NS>, Out>): Out;

    /**
     * Evolve the kernel using an ChainProjection.
     */
    evolve<Out>(provider: ChainProjection<StrategicNamespacedKernel<G, NS>, Out>): Out;

    /**
     * Claim grants and get a new kernel with those grants.
     * 
     * This delegates to CoreClaimAPI - all fork logic is encapsulated in core.
     * The resulting kernel preserves the namespace structure.
     * 
     * @param grants - The grants to claim
     * @returns New StrategicNamespacedKernel with accumulated grants
     */
    claim<New extends Grant>(grants: New[]): Promise<StrategicNamespacedKernel<G | New, NS>>;
}

// =============================================================================
// Type-Level Uniqueness Detection
// =============================================================================

/**
 * AllMethodNames - Extract all method names across all namespaces.
 */
export type AllMethodNames<NS> = NS extends Record<string, infer APIs>
    ? APIs extends Record<string, unknown>
    ? keyof APIs
    : never
    : never;

/**
 * ProvidersWithMethod - Get the namespace keys that contain a specific method.
 */
export type ProvidersWithMethod<NS, M extends string> = {
    [K in keyof NS]: M extends keyof NS[K] ? K : never
}[keyof NS];

/**
 * IsUniqueMethod - Check if a method appears in exactly one namespace.
 * 
 * Uses distributive conditional types to count occurrences.
 */
export type IsUniqueMethod<NS, M extends string> =
    // Get all providers that have this method
    ProvidersWithMethod<NS, M> extends infer Providers
    // Check if it's a single provider (not a union)
    ? [Providers] extends [keyof NS]
    // Further check: is it a single key, not a union of keys?
    ? Providers extends keyof NS
    // Count check: if we can assign the union to a single element, it's unique
    ? { [K in keyof NS]: K extends Providers ? 1 : 0 }[keyof NS] extends 1
    ? true
    : false
    : false
    : false
    : false;

/**
 * UniqueMethodsFrom - Extract unique methods from all namespaces.
 * 
 * Returns a mapped type with only methods that appear in exactly one namespace.
 */
export type UniqueMethodsFrom<NS extends Record<string, Record<string, unknown>>> = {
    [K in keyof NS]: {
        [M in keyof NS[K]as IsUniqueMethod<NS, M & string> extends true ? M : never]:
        NS[K][M]
    }
}[keyof NS];

/**
 * CollidingMethodsFrom - Extract colliding methods (grouped by namespace).
 * 
 * Returns a record with namespaces containing only their colliding methods.
 */
export type CollidingMethodsFrom<NS extends Record<string, Record<string, unknown>>> = {
    [K in keyof NS]: {
        [M in keyof NS[K]as IsUniqueMethod<NS, M & string> extends true ? never : M]:
        NS[K][M]
    }
};

// =============================================================================
// FlattenedKernel - Ergonomic final API
// =============================================================================

/**
 * FlattenedKernel - The final ergonomic kernel type.
 * 
 * - Unique methods are at the top level (no namespace prefix needed)
 * - Colliding methods remain under their plugin namespace
 * 
 * @template G - Grant type parameter
 * @template NS - The original namespaces record
 */
export type FlattenedKernel<
    G extends Grant,
    NS extends Record<string, Record<string, unknown>>
> = {
    /**
     * Access to the chain session.
     */
    getSession(): IChainSession<G>;

    /**
     * Check if a plugin has been attached.
     */
    hasService(name: string): boolean;

    /**
     * Phantom grants for type extraction.
     */
    readonly __grants: G;

    /**
     * Claim grants and get a new kernel with those grants.
     * 
     * This delegates to CoreClaimAPI - all fork logic is encapsulated in core.
     * 
     * @param grants - The grants to claim
     * @returns New FlattenedKernel with accumulated grants
     */
    claim<New extends Grant>(grants: New[]): Promise<FlattenedKernel<G | New, NS>>;

    /**
     * Evolve the kernel using an ChainProjection.
     */
    evolve<Out>(provider: ChainProjection<FlattenedKernel<G, NS>, Out>): Out;
}
    // Unique methods promoted to top level
    & UnionToIntersection<UniqueMethodsFrom<NS>>
    // Colliding methods remain namespaced
    & CollidingMethodsFrom<NS>;

// =============================================================================
// Utility Types
// =============================================================================

/**
 * UnionToIntersection - Convert a union type to an intersection type.
 * 
 * Used to merge unique methods from different namespaces into a single object.
 */
export type UnionToIntersection<U> =
    (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void
    ? I
    : never;

/**
 * EmptyRecord - Helper for empty namespace initialization.
 */
export type EmptyRecord = Record<string, never>;

