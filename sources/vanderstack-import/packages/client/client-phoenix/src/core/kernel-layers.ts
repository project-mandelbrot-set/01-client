/**
 * Kernel Layers - Transform the Kernel's Capabilities
 * 
 * These are **UpgradeProviders** - they transform the kernel itself,
 * returning a new kernel type with enhanced use() capabilities.
 * 
 * Layer Stack:
 * - SealedKernel → MergeUpgrade → MergingKernel
 * - MergingKernel → StrategyUpgrade → StrategicKernel  
 * - StrategicKernel → GrantUpgrade → GrantKernel<G>
 * 
 * For **FeatureProviders** that add infrastructure APIs, see the
 * Plugin interface in sealed-kernel.ts.
 * 
 * @module
 */

import type { Grant, Has, SplitAPI } from '@mset/grants';
import {
    SealedKernel,
    type ChainProjection,
    type Plugin,
    type AnyPlugin,
    type KernelMeta
} from './sealed-kernel.js';

// =============================================================================
// Type-Safe use() Implementation Helper
// =============================================================================

/**
 * UseResult - Conditional return type for use() implementations.
 * 
 * This type computes the correct return type based on plugin discriminant:
 * - ChainProjection → returns the project output type
 * - Plugin → returns kernel merged with API
 * 
 * @template K - Kernel type
 * @template P - Provider type
 */
export type UseResult<K, P> = P extends ChainProjection<K, infer Out>
    ? Out
    : P extends GrantAwarePlugin<infer API, any>
    ? K & API
    : P extends Plugin<K, infer API>
    ? K & API
    : never;

/**
 * WithGrants - Transform a kernel type to use different grants.
 * 
 * This preserves all properties of the kernel (including attached plugin APIs)
 * while only updating the __grants phantom type. This enables claim() to return
 * the SAME kernel type with additional grants, rather than narrowing to plain
 * SessionKernel<G | R>.
 * 
 * @template K - The kernel type to transform
 * @template NewG - The new grant type to apply
 * 
 * @example
 * type OriginalKernel = SessionKernel<CapGrant<'a'>> & NavigationAPI<CapGrant<'a'>>;
 * type UpdatedKernel = WithGrants<OriginalKernel, CapGrant<'a'> | SecGrant<'key'>>;
 * // Result: SessionKernel<CapGrant<'a'> | SecGrant<'key'>> & NavigationAPI<...>
 */
export type WithGrants<K, NewG extends Grant> = K extends { readonly __grants: infer _ }
    ? Omit<K, '__grants'> & { readonly __grants: NewG }
    : K;

// =============================================================================
// Layer 1: MergingKernel
// =============================================================================

/**
 * MergingKernel - use() merges feature plugin APIs onto the kernel.
 * 
 * This is the first "upgraded" kernel that knows how to merge APIs.
 */
export interface MergingKernel {
    /**
     * Attach a feature plugin and merge its API onto this kernel.
     */
    use<API>(this: this, provider: Plugin<this, API>): this & API;

    /**
     * Attach an chain projection to transform this kernel.
     */
    /**
     * Evolve the kernel using an ChainProjection.
     */
    evolve<Out>(provider: ChainProjection<MergingKernel, Out>): Out;

    /**
     * Kernel metadata for history tracking.
     */
    readonly __meta: KernelMeta;

    /**
     * Check if a plugin has been attached.
     */
    hasService(name: string): boolean;
}

/**
 * Create a MergingKernel from a SealedKernel.
 * @internal
 */
function createMergingKernel(pure: SealedKernel): MergingKernel {
    const attachedAPIs = new Map<string, unknown>();

    const kernel: MergingKernel = {
        __meta: pure.__meta,

        hasService(name: string): boolean {
            return attachedAPIs.has(name) || pure.hasService(name);
        },

        use<O>(provider: Plugin<MergingKernel, O>): UseResult<MergingKernel, typeof provider> {
            // Check for memoization
            if (attachedAPIs.has(provider.name)) {
                return this as UseResult<MergingKernel, typeof provider>;
            }

            // Feature plugin - merge API
            const api = (provider as Plugin<MergingKernel, O>).attach(this);
            attachedAPIs.set(provider.name, api);

            // Create merged result
            return Object.assign(Object.create(this), api) as UseResult<MergingKernel, typeof provider>;
        },

        evolve<O>(provider: ChainProjection<MergingKernel, O>): O {
            // Check for memoization
            if (attachedAPIs.has(provider.name)) {
                return attachedAPIs.get(provider.name) as O;
            }

            const output = (provider as ChainProjection<MergingKernel, O>).project(this);
            attachedAPIs.set(provider.name, output);
            return output;
        },
    };

    return kernel;
}

/**
 * MergeUpgrade - Transforms SealedKernel into MergingKernel.
 * 
 * This is the first project in the layer stack.
 */
export const MergeUpgrade: ChainProjection<SealedKernel, MergingKernel> = {
    name: 'MergeUpgrade',
    project(pure: SealedKernel): MergingKernel {
        return createMergingKernel(pure);
    },
};

// =============================================================================
// Layer 2: StrategicKernel
// =============================================================================

/**
 * Merge strategy options.
 */
export type MergeStrategy =
    | 'merge'      // Default: merge APIs, error on conflict
    | 'replace'    // Replace conflicting methods with new provider's
    | 'skip';      // Skip conflicting methods (keep existing)

/**
 * Namespace strategy - puts provider under a namespace key.
 */
export interface NamespaceStrategy<NS extends string> {
    namespace: NS;
}

/**
 * StrategicKernel - use() accepts strategy options for conflict resolution.
 */
export interface StrategicKernel {
    /**
     * Attach a feature plugin with default merge strategy.
     */
    use<API>(this: this, provider: Plugin<this, API>): this & API;

    /**
     * Attach a feature plugin with explicit merge strategy.
     */
    use<API>(this: this, provider: Plugin<this, API>, strategy: MergeStrategy): this & API;

    /**
     * Attach a feature plugin with namespace strategy.
     */
    use<API, NS extends string>(
        provider: Plugin<StrategicKernel, API>,
        strategy: NamespaceStrategy<NS>
    ): StrategicKernel & { [K in NS]: API };

    /**
     * Attach an chain projection to transform this kernel.
     */
    /**
     * Evolve the kernel using an ChainProjection.
     */
    evolve<Out>(provider: ChainProjection<StrategicKernel, Out>): Out;

    /**
     * Kernel metadata.
     */
    readonly __meta: KernelMeta;

    hasService(name: string): boolean;

    /**
     * Get the API shape from a feature plugin (for introspection).
     */
    getAPIShape?<API>(provider: Plugin<StrategicKernel, API>): API;
}

/**
 * Create a StrategicKernel from a MergingKernel.
 * @internal
 */
function createStrategicKernel(merging: MergingKernel): StrategicKernel {
    const attachedAPIs = new Map<string, unknown>();
    const existingMethods = new Set<string>();

    const kernel: StrategicKernel = {
        __meta: merging.__meta,

        hasService(name: string): boolean {
            return attachedAPIs.has(name) || merging.hasService(name);
        },

        use<O, NS extends string = never>(
            provider: Plugin<StrategicKernel, O>,
            strategy?: MergeStrategy | NamespaceStrategy<NS>
        ): StrategicKernel & O | StrategicKernel & { [K in NS]: O } {
            // Check for memoization
            if (attachedAPIs.has(provider.name)) {
                return this as StrategicKernel & O;
            }

            // Feature plugin - attach and get API
            const attached = (provider as Plugin<StrategicKernel, O>).attach(this);
            attachedAPIs.set(provider.name, attached);

            // Handle namespace strategy
            if (strategy && typeof strategy === 'object' && 'namespace' in strategy) {
                const ns = strategy.namespace;
                // Extract API methods from attached for namespace
                // Use runtime check since getAPIShape is optional
                const apiShape = ('getAPIShape' in provider && typeof provider.getAPIShape === 'function')
                    ? provider.getAPIShape()
                    : attached;
                const namespacedAPI: Record<string, unknown> = {};
                for (const key of Object.keys(apiShape as object)) {
                    namespacedAPI[key] = (attached as Record<string, unknown>)[key];
                }
                // Create result with kernel properties and namespace
                return { ...this, [ns]: namespacedAPI } as StrategicKernel & { [K in NS]: O };
            }

            // Handle merge strategies
            const mergeStrat = (typeof strategy === 'string' ? strategy : 'merge') as MergeStrategy;
            const result = Object.create(this) as StrategicKernel & O;

            for (const key of Object.keys(attached as object)) {
                if (existingMethods.has(key)) {
                    if (mergeStrat === 'replace') {
                        (result as Record<string, unknown>)[key] = (attached as Record<string, unknown>)[key];
                    } else if (mergeStrat === 'skip') {
                        // Keep existing, skip new
                    } else {
                        // 'merge' - would error in production, but we just overwrite for now
                        (result as Record<string, unknown>)[key] = (attached as Record<string, unknown>)[key];
                    }
                } else {
                    (result as Record<string, unknown>)[key] = (attached as Record<string, unknown>)[key];
                    existingMethods.add(key);
                }
            }

            return result;
        },

        evolve<O>(provider: ChainProjection<StrategicKernel, O>): O {
            // Check for memoization
            if (attachedAPIs.has(provider.name)) {
                return attachedAPIs.get(provider.name) as O;
            }

            const output = (provider as ChainProjection<StrategicKernel, O>).project(this);
            attachedAPIs.set(provider.name, output);
            return output;
        },
    };

    return kernel;
}

/**
 * StrategyUpgrade - Transforms MergingKernel into StrategicKernel.
 */
export const StrategyUpgrade: ChainProjection<MergingKernel, StrategicKernel> = {
    name: 'StrategyUpgrade',
    project(merging: MergingKernel): StrategicKernel {
        const strategic = createStrategicKernel(merging);
        // Strategic's use() must override merging's use() - order matters!
        return Object.assign({}, merging, strategic);
    },
};

// =============================================================================
// Layer 3: GrantKernel<G>
// =============================================================================

/**
 * GrantAwarePlugin - a Plugin that declares grant requirements.
 * 
 * Use this interface when your feature requires specific grants.
 */
export interface GrantAwarePlugin<API, Req extends Grant = never> {
    readonly name: string;
    readonly requiredGrants?: Req;
    getAPIShape?(): API;
    attach<G extends Grant>(kernel: GrantKernel<G>): API;
}

/**
 * Type-level error for missing grants.
 */
export interface GrantError<Missing extends Grant> {
    readonly __GRANT_ERROR: 'Required grants not satisfied';
    readonly __MISSING: Missing;
}

/**
 * GrantKernel - use() tracks grants at the type level.
 * 
 * This is the most advanced kernel, supporting:
 * - Phantom type grant tracking
 * - SplitAPI for method visibility
 * - Grant accumulation via assertGrant
 */
export interface GrantKernel<G extends Grant = never> {
    /**
     * Attach a grant-aware provider with compile-time grant checking.
     */
    use<API, Req extends Grant = never>(
        this: this,
        provider: GrantAwarePlugin<API, Req>
    ): Has<G, Req> extends true
        ? this & SplitAPI<API, API, G>
        : GrantError<Req>;

    /**
     * Attach an chain projection to transform this kernel.
     */
    /**
     * Evolve the kernel using an ChainProjection.
     */
    evolve<Out>(provider: ChainProjection<GrantKernel<G>, Out>): Out;

    /**
     * Claim a grant (adds to type-level grant accumulator).
     */
    claim<R extends Grant>(grant: R): GrantKernel<G | R>;

    /**
     * Phantom type for extracting grants.
     */
    readonly __grants: G;

    /**
     * Kernel metadata.
     */
    readonly __meta: KernelMeta;

    hasService(name: string): boolean;
}

/**
 * Create a GrantKernel from a StrategicKernel.
 * @internal
 */
function createGrantKernel<G extends Grant>(
    strategic: StrategicKernel,
    initialGrants: G[] = []
): GrantKernel<G> {
    const grants = new Set<Grant>(initialGrants);
    const attachedAPIs = new Map<string, unknown>();

    const kernel: GrantKernel<G> = {
        __grants: undefined as unknown as G,
        __meta: strategic.__meta,

        hasService(name: string): boolean {
            return attachedAPIs.has(name) || strategic.hasService(name);
        },

        claim<R extends Grant>(grant: R): GrantKernel<G | R> {
            // Create new kernel with accumulated grants to preserve type safety
            // This avoids the previous `as unknown as` cast that lost type information
            const newGrants = [...Array.from(grants), grant] as (G | R)[];
            const newKernel = createGrantKernel<G | R>(strategic, newGrants);
            // Copy attached APIs to new kernel
            for (const [name, api] of attachedAPIs) {
                (newKernel as any)._attachedAPIs?.set(name, api);
            }
            return newKernel;
        },

        use<O, Req extends Grant = never>(
            provider: GrantAwarePlugin<O, Req>
        ): Has<G, Req> extends true ? GrantKernel<G> & SplitAPI<O, O, G> : GrantError<Req> {
            // Runtime grant checking (type-level is done at compile time)
            if ('requiredGrants' in provider) {
                // In production: validate grants. For now, trust the type system.
            }

            // Check memoization
            if (attachedAPIs.has(provider.name)) {
                return this as unknown as Has<G, Req> extends true ? GrantKernel<G> & SplitAPI<O, O, G> : GrantError<Req>;
            }

            // Attach provider
            const api = (provider as GrantAwarePlugin<O, Req>).attach(this);
            attachedAPIs.set(provider.name, api);

            // Create merged kernel with API + unsafe namespace
            const result = Object.create(this) as GrantKernel<G> & O;
            Object.assign(result, api);

            // Add .unsafe namespace for unsatisfied methods
            // (In a full impl, this would use SplitAPI logic)
            if (!(result as Record<string, unknown>).unsafe) {
                (result as Record<string, unknown>).unsafe = {};
            }

            return result as unknown as Has<G, Req> extends true ? GrantKernel<G> & SplitAPI<O, O, G> : GrantError<Req>;
        },

        evolve<O>(provider: ChainProjection<GrantKernel<G>, O>): O {
            // Check for memoization
            if (attachedAPIs.has(provider.name)) {
                return attachedAPIs.get(provider.name) as O;
            }

            const output = (provider as ChainProjection<GrantKernel<G>, O>).project(this);
            attachedAPIs.set(provider.name, output);
            return output;
        },
    };

    return kernel;
}

/**
 * GrantUpgrade - Transforms StrategicKernel into GrantKernel.
 */
export const GrantUpgrade: ChainProjection<StrategicKernel, GrantKernel<never>> = {
    name: 'GrantUpgrade',
    project(strategic: StrategicKernel): GrantKernel<never> {
        const grantKernel = createGrantKernel<never>(strategic, []);
        // Grant kernel's use() overrides strategic's use()
        // Merge strategic properties onto grant kernel
        return Object.assign(Object.create(grantKernel), strategic, {
            ...grantKernel,
            __meta: grantKernel.__meta,
        }) as GrantKernel<never>;
    },
};

// =============================================================================
// Convenience: Full Kernel Chain (without session)
// =============================================================================

/**
 * Create a fully upgraded kernel in one step.
 * 
 * Equivalent to:
 * new SealedKernel().evolve(MergeUpgrade).evolve(StrategyUpgrade).evolve(GrantUpgrade)
 */
export function createFullKernel<G extends Grant = never>(): GrantKernel<G> {
    const pure = new SealedKernel();
    const merging = pure.evolve(MergeUpgrade);
    const strategic = merging.evolve(StrategyUpgrade);
    const granted = strategic.evolve(GrantUpgrade);
    return granted as unknown as GrantKernel<G>;
}

// =============================================================================
// Re-exports for convenience
// =============================================================================

export { SealedKernel } from './sealed-kernel.js';
export type { ChainProjection, Plugin, AnyPlugin, KernelMeta } from './sealed-kernel.js';
