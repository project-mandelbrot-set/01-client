/**
 * FlatteningService - Promotes unique methods to top-level API
 * 
 * This ChainProjection transforms any NamespacedKernel (auto or strategic)
 * into a FlattenedKernel where:
 * - Unique methods (appearing in only one namespace) are at the top level
 * - Colliding methods (appearing in multiple namespaces) stay namespaced
 * 
 * This provider demonstrates the Monad-Adapter pattern's flexibility:
 * it works with ANY kernel satisfying HasNamespaces, regardless of
 * which namespace provider was used upstream.
 * 
 * Usage:
 * ```typescript
 * // Works with AutoNamespaceService:
 * createKernel()
 *     .use(AutoNamespaceService)
 *     .use(GuardService)
 *     .use(SecretService)
 *     .use(FlatteningService);
 * 
 * // Works identically with StrategyNamespaceService:
 * createKernel()
 *     .use(StrategyNamespaceService)
 *     .use(GuardService, { namespace: 'guard' })
 *     .use(SecretService, { namespace: 'secrets' })
 *     .use(FlatteningService);
 * 
 * // After flattening:
 * chain.assertCapability('execute');    // ✅ Promoted (unique to GuardService)
 * chain.resolveSecret('SSH_KEY');       // ✅ Promoted (unique to SecretService)
 * chain.GuardService.requireSecret();   // ✅ Namespaced (collision)
 * chain.SecretService.requireSecret();  // ✅ Namespaced (collision)
 * ```
 * 
 * @module
 */

import type { Grant } from '@mset/grants';
import { createCoreClaimAPI } from '@mset/service-core';
import type { IChainSession } from '../../chain-session.js';
import { getCoreSession, wrapSession } from '../../chain-session.js';
import type { ChainProjection } from '../../core/kernel-exports.js';
import type { HasNamespaces, FlattenedKernel } from '../../core/namespace-types.js';

// =============================================================================
// Method Uniqueness Detection (Runtime)
// =============================================================================

/**
 * Detect which methods are unique (appear in exactly one namespace).
 * @internal
 */
function detectMethodUniqueness(namespaces: Record<string, Record<string, unknown>>): {
    uniqueMethods: Map<string, { provider: string; method: unknown }>;
    collidingMethods: Map<string, Set<string>>; // methodName → Set<providerName>
} {
    const methodCounts = new Map<string, { providers: string[]; method: unknown }>();

    // Count occurrences of each method across all namespaces
    for (const [providerName, api] of Object.entries(namespaces)) {
        if (typeof api !== 'object' || api === null) continue;

        for (const [methodName, method] of Object.entries(api)) {
            const existing = methodCounts.get(methodName);
            if (existing) {
                existing.providers.push(providerName);
            } else {
                methodCounts.set(methodName, { providers: [providerName], method });
            }
        }
    }

    // Separate unique from colliding
    const uniqueMethods = new Map<string, { provider: string; method: unknown }>();
    const collidingMethods = new Map<string, Set<string>>();

    for (const [methodName, { providers, method }] of methodCounts) {
        if (providers.length === 1) {
            uniqueMethods.set(methodName, { provider: providers[0], method });
        } else {
            collidingMethods.set(methodName, new Set(providers));
        }
    }

    return { uniqueMethods, collidingMethods };
}

// =============================================================================
// FlatteningService Implementation
// =============================================================================

/**
 * Create a FlattenedKernel from a HasNamespaces kernel.
 * @internal
 */
function createFlattenedKernel<G extends Grant, NS extends Record<string, Record<string, unknown>>>(
    source: HasNamespaces<G, NS>
): FlattenedKernel<G, NS> {
    const namespaces = source.namespaces as Record<string, Record<string, unknown>>;
    const session = source.getSession();

    // Detect uniqueness
    const { uniqueMethods, collidingMethods } = detectMethodUniqueness(namespaces);

    // Build the flattened kernel
    const kernel: Record<string, unknown> = {
        __grants: undefined as unknown as G,

        getSession(): IChainSession<G> {
            return session;
        },

        hasService(name: string): boolean {
            return source.hasService(name);
        },

        async claim<New extends Grant>(grants: New[]): Promise<FlattenedKernel<G | New, NS>> {
            // Delegate to CoreClaimAPI - all fork logic encapsulated in core
            const coreSession = getCoreSession(session);
            const claimAPI = createCoreClaimAPI(coreSession);
            const newCoreSession = await claimAPI.claim(grants);
            const newChainSession = wrapSession(newCoreSession);
            const newSource: HasNamespaces<G | New, NS> = {
                namespaces: namespaces as NS,
                __grants: undefined as unknown as G | New,
                getSession: () => newChainSession as IChainSession<G | New>,
                hasService: source.hasService,
            };
            return createFlattenedKernel(newSource);
        },

        evolve<Out>(provider: ChainProjection<FlattenedKernel<G, NS>, Out>): Out {
            return provider.project(this as unknown as FlattenedKernel<G, NS>);
        },
    };

    // Add unique methods at top level
    for (const [methodName, { method }] of uniqueMethods) {
        kernel[methodName] = method;
    }

    // Add namespaces with only colliding methods
    for (const [providerName, api] of Object.entries(namespaces)) {
        if (typeof api !== 'object' || api === null) continue;

        const collidingApi: Record<string, unknown> = {};
        let hasCollisions = false;

        for (const [methodName, method] of Object.entries(api)) {
            if (collidingMethods.has(methodName)) {
                collidingApi[methodName] = method;
                hasCollisions = true;
            }
        }

        if (hasCollisions) {
            kernel[providerName] = collidingApi;
        }
    }

    return kernel as unknown as FlattenedKernel<G, NS>;
}

/**
 * FlatteningService - Transforms any HasNamespaces kernel to FlattenedKernel.
 * 
 * This provider demonstrates the Monad-Adapter pattern's flexibility:
 * - Works with AutoNamespaceService
 * - Works with StrategyNamespaceService
 * - Works with any custom namespace provider satisfying HasNamespaces
 */
export const FlatteningService: ChainProjection<
    HasNamespaces<Grant, Record<string, Record<string, unknown>>>,
    FlattenedKernel<Grant, Record<string, Record<string, unknown>>>
> = {
    name: 'FlatteningService',

    project<G extends Grant, NS extends Record<string, Record<string, unknown>>>(
        kernel: HasNamespaces<G, NS>
    ): FlattenedKernel<G, NS> {
        return createFlattenedKernel(kernel);
    },
};
