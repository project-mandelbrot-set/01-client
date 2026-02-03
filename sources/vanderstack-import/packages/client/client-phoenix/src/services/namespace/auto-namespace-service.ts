/**
 * AutoNamespaceService - Automatic namespacing using plugin name
 * 
 * This ChainProjection transforms a SessionKernel into a NamespacedKernel
 * where all subsequent plugin APIs are placed under their `name` property.
 * 
 * Usage:
 * ```typescript
 * const chain = createKernel()
 *     .use(AutoNamespaceService)
 *     .use(GuardService)      // → { GuardService: GuardAPI }
 *     .use(SecretService);    // → { GuardService, SecretService }
 * 
 * chain.GuardService.requireSecret('SSH_KEY');
 * chain.SecretService.resolveSecret('SSH_KEY');
 * ```
 * 
 * @module
 */

import type { Grant } from '@mset/grants';
import { createCoreClaimAPI } from '@mset/service-core';
import type { IChainSession } from '../../chain-session.js';
import { getCoreSession, wrapSession } from '../../chain-session.js';
import type { SessionKernel, SessionPlugin, ChainProjection } from '../../core/kernel-exports.js';
import type { NamespacedKernel, HasNamespaces } from '../../core/namespace-types.js';

// =============================================================================
// AutoNamespaceService Implementation
// =============================================================================

/**
 * Create a NamespacedKernel from a SessionKernel.
 * @internal
 */
function createNamespacedKernel<G extends Grant, NS extends Record<string, unknown>>(
    session: IChainSession<G>,
    namespaces: NS,
    attachedProviders: Set<string>
): NamespacedKernel<G, NS> {
    const kernel: NamespacedKernel<G, NS> = {
        namespaces,
        __grants: undefined as unknown as G,

        getSession(): IChainSession<G> {
            return session;
        },

        hasService(name: string): boolean {
            return attachedProviders.has(name);
        },

        // Implementation covers both overloads
        use<API, NameOrOut>(
            provider:
                | (SessionPlugin<G, API> & { readonly name: string })
                | ChainProjection<NamespacedKernel<G, NS>, NameOrOut>
        ): NamespacedKernel<G, NS & { [K in string]: API }> | NameOrOut {
            // Check if it's an chain projection
            if ('project' in provider) {
                return (provider as ChainProjection<NamespacedKernel<G, NS>, NameOrOut>).project(this);
            }

            // Feature plugin - namespace under provider.name
            const featureProvider = provider as SessionPlugin<G, API> & { readonly name: string };
            const providerName = featureProvider.name;

            // Check for memoization
            if (attachedProviders.has(providerName)) {
                return this as unknown as NamespacedKernel<G, NS & { [K in string]: API }>;
            }

            // Attach provider and get API
            // Note: We need to create a minimal kernel for the provider to attach to
            const stubKernel = {
                getSession: () => session,
                hasService: (name: string) => attachedProviders.has(name),
                getTopologyPath: () => session.topology,
                getCurrentLocation: () => session.topology.length > 0 ? session.topology[session.topology.length - 1] : 'local',
                hasCapability: (name: string) => session.hasCapability(name),
                __grants: undefined as unknown as G,
                __meta: { providers: Array.from(attachedProviders) },
                claim: async <New extends Grant>(grants: New[]): Promise<NamespacedKernel<G | New, NS>> => {
                    // Delegate to CoreClaimAPI - all fork logic encapsulated in core
                    const coreSession = getCoreSession(session);
                    const claimAPI = createCoreClaimAPI(coreSession);
                    const newCoreSession = await claimAPI.claim(grants);
                    const newChainSession = wrapSession(newCoreSession);
                    return createNamespacedKernel(newChainSession as IChainSession<G | New>, namespaces, attachedProviders);
                },
            };

            const api = featureProvider.attach(stubKernel as any);

            // Create new namespaces with this provider added
            const newNamespaces = {
                ...namespaces,
                [providerName]: api,
            } as NS & { [K in string]: API };

            // Track provider
            const newAttached = new Set(attachedProviders);
            newAttached.add(providerName);

            // Create new kernel with updated namespaces
            const newKernel = createNamespacedKernel(session, newNamespaces, newAttached);

            // Also expose the namespace on the kernel object itself
            (newKernel as any)[providerName] = api;

            return newKernel as NamespacedKernel<G, NS & { [K in string]: API }>;
        },

        async claim<New extends Grant>(grants: New[]): Promise<NamespacedKernel<G | New, NS>> {
            // Delegate to CoreClaimAPI - all fork logic encapsulated in core
            const coreSession = getCoreSession(session);
            const claimAPI = createCoreClaimAPI(coreSession);
            const newCoreSession = await claimAPI.claim(grants);
            const newChainSession = wrapSession(newCoreSession);
            return createNamespacedKernel(newChainSession as IChainSession<G | New>, namespaces, attachedProviders);
        },

        evolve<Out>(provider: ChainProjection<NamespacedKernel<G, NS>, Out>): Out {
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
 * AutoNamespaceService - Transforms SessionKernel to NamespacedKernel.
 * 
 * All subsequent providers will have their APIs placed under their `name` key.
 */
export const AutoNamespaceService: ChainProjection<
    SessionKernel<Grant>,
    NamespacedKernel<Grant, {}>
> = {
    name: 'AutoNamespaceService',

    project<G extends Grant>(kernel: SessionKernel<G>): NamespacedKernel<G, {}> {
        const session = kernel.getSession();
        const attachedProviders = new Set<string>();
        attachedProviders.add('AutoNamespaceService');
        return createNamespacedKernel(session, {}, attachedProviders);
    },
};

// =============================================================================
// Type guard for HasNamespaces capability
// =============================================================================

/**
 * Check if a kernel has the HasNamespaces capability.
 */
export function hasNamespaces<G extends Grant, NS extends Record<string, unknown>>(
    kernel: unknown
): kernel is HasNamespaces<G, NS> {
    return (
        typeof kernel === 'object' &&
        kernel !== null &&
        'namespaces' in kernel &&
        'getSession' in kernel &&
        typeof (kernel as any).getSession === 'function'
    );
}
