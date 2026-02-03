/**
 * StrategyNamespaceService - Developer-controlled namespacing
 * 
 * This ChainProjection transforms a SessionKernel into a StrategicNamespacedKernel
 * where the developer explicitly specifies the namespace key for each provider.
 * 
 * Usage:
 * ```typescript
 * const chain = createKernel()
 *     .use(StrategyNamespaceService)
 *     .use(GuardProvider, { namespace: 'guard' })
 *     .use(SecretSource, { namespace: 'secrets' });
 * 
 * chain.guard.requireSecret('SSH_KEY');
 * chain.secrets.resolveSecret('SSH_KEY');
 * ```
 * 
 * @module
 */

import type { Grant } from '@mset/grants';
import { createCoreClaimAPI } from '@mset/service-core';
import type { IChainSession } from '../../chain-session.js';
import { getCoreSession, wrapSession } from '../../chain-session.js';
import type { SessionKernel, SessionPlugin, ChainProjection } from '../../core/kernel-exports.js';
import type { StrategicNamespacedKernel, HasNamespaces } from '../../core/namespace-types.js';

// =============================================================================
// StrategyNamespaceService Implementation
// =============================================================================

/**
 * Create a StrategicNamespacedKernel from a SessionKernel.
 * @internal
 */
function createStrategicNamespacedKernel<G extends Grant, NS extends Record<string, unknown>>(
    session: IChainSession<G>,
    namespaces: NS,
    attachedProviders: Set<string>
): StrategicNamespacedKernel<G, NS> {
    const kernel: StrategicNamespacedKernel<G, NS> = {
        namespaces,
        __grants: undefined as unknown as G,

        getSession(): IChainSession<G> {
            return session;
        },

        hasService(name: string): boolean {
            return attachedProviders.has(name);
        },

        // Implementation covers both overloads
        use<API, KeyOrOut>(
            provider:
                | SessionPlugin<G, API>
                | ChainProjection<StrategicNamespacedKernel<G, NS>, KeyOrOut>,
            options?: { namespace: string }
        ): StrategicNamespacedKernel<G, NS & { [K in string]: API }> | KeyOrOut {
            // Check if it's an chain projection
            if ('project' in provider) {
                return (provider as ChainProjection<StrategicNamespacedKernel<G, NS>, KeyOrOut>).project(this);
            }

            // Feature plugin - namespace under the provided key
            const featureProvider = provider as SessionPlugin<G, API>;
            const providerName = featureProvider.name;
            const namespaceKey = options?.namespace ?? providerName;

            // Check for memoization
            if (attachedProviders.has(providerName)) {
                return this as unknown as StrategicNamespacedKernel<G, NS & { [K in string]: API }>;
            }

            // Attach provider and get API
            const stubKernel = {
                getSession: () => session,
                hasService: (name: string) => attachedProviders.has(name),
                getTopologyPath: () => session.topology,
                getCurrentLocation: () => session.topology.length > 0 ? session.topology[session.topology.length - 1] : 'local',
                hasCapability: (name: string) => session.hasCapability(name),
                __grants: undefined as unknown as G,
                __meta: { providers: Array.from(attachedProviders) },
                claim: async <New extends Grant>(grants: New[]): Promise<StrategicNamespacedKernel<G | New, NS>> => {
                    // Delegate to CoreClaimAPI - all fork logic encapsulated in core
                    const coreSession = getCoreSession(session);
                    const claimAPI = createCoreClaimAPI(coreSession);
                    const newCoreSession = await claimAPI.claim(grants);
                    const newChainSession = wrapSession(newCoreSession);
                    return createStrategicNamespacedKernel(newChainSession as IChainSession<G | New>, namespaces, attachedProviders);
                },
            };

            const api = featureProvider.attach(stubKernel as any);

            // Create new namespaces with this provider added under the custom key
            const newNamespaces = {
                ...namespaces,
                [namespaceKey]: api,
            } as NS & { [K in string]: API };

            // Track provider
            const newAttached = new Set(attachedProviders);
            newAttached.add(providerName);

            // Create new kernel with updated namespaces
            const newKernel = createStrategicNamespacedKernel(session, newNamespaces, newAttached);

            // Also expose the namespace on the kernel object itself
            (newKernel as any)[namespaceKey] = api;

            return newKernel as StrategicNamespacedKernel<G, NS & { [K in string]: API }>;
        },

        async claim<New extends Grant>(grants: New[]): Promise<StrategicNamespacedKernel<G | New, NS>> {
            // Delegate to CoreClaimAPI - all fork logic encapsulated in core
            const coreSession = getCoreSession(session);
            const claimAPI = createCoreClaimAPI(coreSession);
            const newCoreSession = await claimAPI.claim(grants);
            const newChainSession = wrapSession(newCoreSession);
            return createStrategicNamespacedKernel(newChainSession as IChainSession<G | New>, namespaces, attachedProviders);
        },

        evolve<Out>(provider: ChainProjection<StrategicNamespacedKernel<G, NS>, Out>): Out {
            return provider.project(this);
        },
    };

    // Expose all existing namespaces on the kernel object
    for (const [name, api] of Object.entries(namespaces)) {
        (kernel as any)[name] = api;
    }

    return kernel;
}

/**
 * StrategyNamespaceService - Transforms SessionKernel to StrategicNamespacedKernel.
 * 
 * Providers are namespaced under a developer-specified key.
 */
export const StrategyNamespaceService: ChainProjection<
    SessionKernel<Grant>,
    StrategicNamespacedKernel<Grant, {}>
> = {
    name: 'StrategyNamespaceService',

    project<G extends Grant>(kernel: SessionKernel<G>): StrategicNamespacedKernel<G, {}> {
        const session = kernel.getSession();
        const attachedProviders = new Set<string>();
        attachedProviders.add('StrategyNamespaceService');
        return createStrategicNamespacedKernel(session, {}, attachedProviders);
    },
};
