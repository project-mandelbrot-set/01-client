/**
 * StrategyService - Handles plugin method collisions via strategies.
 * 
 * This is a **CoreService** that provides useWith() method
 * for specifying how to handle method collisions when adding plugins.
 * 
 * Strategies:
 * - 'error': Throw error on collision (default behavior)
 * - 'namespace': Place colliding methods under plugin name
 * - 'replace': Replace existing methods
 * 
 * @example
 * ```typescript
 * createKernel()
 *   .use(StrategyProvider)
 *   .useWith(ProviderA, { strategy: 'namespace' })
 *   .useWith(ProviderB, { strategy: 'namespace' })
 *   // Access: chain.ProviderA.commonMethod()
 *   // Access: chain.ProviderB.commonMethod()
 * ```
 */

import type { Grant } from '@mset/grants';
import type { SessionKernel, SessionPlugin, CoreService } from '../../core/kernel-exports.js';

// =============================================================================
// Strategy Types
// =============================================================================

/**
 * Collision handling strategies.
 */
export type CollisionStrategy = 'error' | 'namespace' | 'replace';

/**
 * Options for useWith().
 */
export interface UseWithOptions {
    /** How to handle method collisions */
    strategy: CollisionStrategy;
}

// =============================================================================
// StrategyProvider API
// =============================================================================

/**
 * API surface for StrategyProvider.
 * 
 * @template K - The kernel type
 */
export interface StrategyServiceAPI<K extends SessionKernel<Grant>> {
    /**
     * Add a provider with a specified collision strategy.
     * 
     * @param provider - The provider to add
     * @param options - Strategy options
     * @returns Extended kernel with provider methods
     */
    useWith<API>(
        provider: SessionPlugin<Grant, API>,
        options: UseWithOptions
    ): K & (UseWithOptions['strategy'] extends 'namespace'
        ? { [Name in SessionPlugin<Grant, API>['name']]: API }
        : API
    );
}

// =============================================================================
// StrategyProvider Implementation
// =============================================================================

/**
 * Create the StrategyProvider API attached to a SessionKernel.
 */
function createStrategyServiceAPI<G extends Grant>(
    kernel: SessionKernel<G>
): StrategyServiceAPI<SessionKernel<G>> {
    return {
        useWith<API>(
            provider: SessionPlugin<Grant, API>,
            options: UseWithOptions
        ): SessionKernel<G> & any {
            const { strategy } = options;

            // Get existing methods from kernel
            const existingMethods = new Set<string>();
            if (kernel && typeof kernel === 'object') {
                for (const key of Object.keys(kernel)) {
                    existingMethods.add(key);
                }
            }

            // Get provider methods
            const providerAPI = provider.getAPIShape?.() ?? {};
            const providerMethods = Object.keys(providerAPI);

            // Check for collisions
            const collisions = providerMethods.filter(m => existingMethods.has(m));

            switch (strategy) {
                case 'error':
                    if (collisions.length > 0) {
                        throw new Error(
                            `Method collisions detected: ${collisions.join(', ')}. ` +
                            `Use strategy: 'namespace' or 'replace' to resolve.`
                        );
                    }
                    // Fall through to add provider normally
                    // Use unknown intermediary for type-safe casting
                    return kernel.use(provider as unknown as SessionPlugin<G, API>);

                case 'namespace': {
                    // Attach provider under its name
                    const attached = provider.attach(kernel as unknown as SessionKernel<Grant>);

                    // Create namespaced result
                    const namespaced = { [provider.name]: attached };
                    return Object.assign(Object.create(kernel), namespaced);
                }

                case 'replace':
                    // Just use the provider, replacing any existing methods
                    // Use unknown intermediary for type-safe casting
                    return kernel.use(provider as unknown as SessionPlugin<G, API>);

                default:
                    throw new Error(`Unknown strategy: ${strategy}`);
            }
        },
    };
}

// =============================================================================
// StrategyProvider Factory
// =============================================================================

/**
 * StrategyService factory implementing CoreService.
 */
export const StrategyService: CoreService<StrategyServiceAPI<SessionKernel<Grant>>> = {
    domain: 'core',
    name: 'StrategyService',

    getAPIShape(): StrategyServiceAPI<SessionKernel<Grant>> {
        // Placeholder for introspection - returns method signatures
        // The actual implementation is in attach()
        return {
            useWith: (() => { throw new Error('useWith is only available after attach'); }) as never,
        };
    },

    attach(kernel: SessionKernel<Grant>): StrategyServiceAPI<SessionKernel<Grant>> {
        return createStrategyServiceAPI(kernel);
    },
};

export default StrategyService;
