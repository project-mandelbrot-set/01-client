/**
 * Session Kernel - Session Integration Layer
 * 
 * This file contains the SessionKernel and related types that integrate
 * the kernel with IChainSession for session-aware operations.
 * 
 * Key types:
 * - SessionKernel<G> - kernel with session access and claim()
 * - SessionPlugin<G, API> - plugin interface for session-aware features
 * 
 * @module
 */

import type { Grant } from '@mset/grants';
import { createCoreClaimAPI } from '@mset/session';
import type { ChainProjection, KernelMeta } from './sealed-kernel.js';
import type { HasSession } from './capabilities.js';
import { GrantKernel, createFullKernel, type UseResult, type MergeStrategy, type NamespaceStrategy } from './kernel-layers.js';
import type { IChainSession } from '../chain-session.js';
import { getCoreSession, wrapSession } from '../chain-session.js';

// =============================================================================
// Layer 4: SessionKernel<G>
// =============================================================================

/**
 * SessionKernel - a kernel that holds IChainSession.
 * 
 * This is the layer that provides session access to services.
 * Services get session from the kernel instead of having it passed directly.
 * 
 * @template G - Grant type parameter for compile-time grant tracking
 */
export interface SessionKernel<G extends Grant = never> {
    /**
     * Use a Plugin that requires session.
     */
    use<API>(this: this, provider: SessionPlugin<G, API>): this & API;

    /**
     * Use with explicit merge strategy.
     */
    use<API>(this: this, provider: SessionPlugin<G, API>, strategy: MergeStrategy): this & API;

    /**
     * Use with namespace strategy.
     */
    use<API, NS extends string>(
        provider: SessionPlugin<G, API>,
        strategy: NamespaceStrategy<NS>
    ): this & { [K in NS]: API };


    use<API, NS extends string>(
        provider: SessionPlugin<G, API>,
        strategy: NamespaceStrategy<NS>
    ): this & { [K in NS]: API };

    /**
     * Evolve the kernel using an ChainProjection.
     * Accepts providers that require SessionKernel specifically.
     */
    evolve<Out>(provider: ChainProjection<SessionKernel<G>, Out>): Out;

    /**
     * Evolve the kernel using an ChainProjection that requires HasSession.
     * Since SessionKernel extends HasSession, this allows broader compatibility.
     * The provider's polymorphic project returns the kernel with additional capabilities.
     */
    evolve<Out>(provider: { name: string; project: (kernel: HasSession<G>) => Out }): Out;

    /**
     * Get the chain session (for provider access).
     */
    getSession(): IChainSession<G>;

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

    /**
     * Claim a grant and get a new kernel with the grant added.
     * 
     * This is the primary method for adding grants to the kernel.
     * Delegates to CoreClaimAPI - fork semantics are hidden.
     */
    claim<R extends Grant>(grant: R): Promise<SessionKernel<G | R>>;

    /**
     * Claim multiple grants and get a new kernel with all grants added.
     */
    claimMany<R extends Grant>(grants: R[]): Promise<SessionKernel<G | R>>;

    // Note: fork() removed from public API - use NavigationService or CoreNavigationAPI

    /**
     * Phantom grants for type extraction.
     */
    readonly __grants: G;

    /**
     * Kernel metadata.
     */
    readonly __meta: KernelMeta;

    hasService(name: string): boolean;
}

/**
 * SessionPlugin - a Plugin that receives SessionKernel.
 * 
 * This is the standard interface for providers that need session access.
 * Most infrastructure providers (Exec, Navigation, etc) will use this.
 * 
 * @deprecated Use DomainService instead for new services.
 */
export interface SessionPlugin<G extends Grant, API> {
    readonly name: string;

    /**
     * Attach to a SessionKernel and return the API.
     */
    attach(kernel: SessionKernel<G>): API;

    /**
     * Optional: Get the API shape for introspection.
     */
    getAPIShape?(): API;
}

// =============================================================================
// DomainService - New Service Pattern
// =============================================================================

/**
 * Hierarchical domain identifiers.
 * 
 * - 'core' - Foundational services that work across all domains
 * - 'mset' - MSET system-specific services
 * - 'mset:infra' - MSET infrastructure services (exec, navigation)
 * - Custom domains for third-party extensions
 */
export type Domain = 'core' | 'mset' | 'mset:infra' | string;

/**
 * DomainService - Service interface with domain marker.
 * 
 * All services have a domain property for discoverability and filtering.
 * This is the recommended interface for all new services.
 * 
 * @template D - Domain identifier (e.g., 'core', 'mset', 'mset:infra')
 * @template API - The API shape provided by this service
 * 
 * @example
 * const ClaimService: CoreService<ClaimAPI> = {
 *     domain: 'core',
 *     name: 'ClaimService',
 *     attach(kernel) { ... },
 * };
 */
export interface DomainService<D extends Domain, API> {
    /** Domain this service belongs to */
    readonly domain: D;
    /** Service name */
    readonly name: string;
    /** Attach to a SessionKernel and return the API */
    attach(kernel: SessionKernel<Grant>): API;
    /** Optional: Get the API shape for introspection */
    getAPIShape?(): API;
}

/**
 * CoreService - Service in the 'core' domain.
 * 
 * Use for foundational services that work across all domains.
 * Examples: ClaimService, ModeService, GuardService, LazyService
 */
export type CoreService<API> = DomainService<'core', API>;

/**
 * MsetService - Service in the 'mset' domain.
 * 
 * Use for MSET system-specific services not tied to infrastructure.
 * Examples: TopologyService
 */
export type MsetService<API> = DomainService<'mset', API>;

/**
 * InfraService - Service in the 'mset:infra' domain.
 * 
 * Use for infrastructure-specific services.
 * Examples: ExecService, NavigationService
 */
export type InfraService<API> = DomainService<'mset:infra', API>;

/**
 * Create a SessionKernel that holds IChainSession.
 * @internal
 */
function createSessionKernel<G extends Grant>(
    session: IChainSession<G>,
    meta: KernelMeta
): SessionKernel<G> {
    const attachedAPIs = new Map<string, unknown>();

    const kernel: SessionKernel<G> = {
        __grants: undefined as unknown as G,
        __meta: meta,

        hasService(name: string): boolean {
            return attachedAPIs.has(name) || meta.providers.includes(name);
        },

        getSession(): IChainSession<G> {
            return session;
        },

        getTopologyPath(): readonly string[] {
            return session.topology;
        },

        getCurrentLocation(): string {
            const topo = session.topology;
            return topo.length > 0 ? topo[topo.length - 1] : 'local';
        },

        hasCapability(name: string): boolean {
            return session.hasCapability(name);
        },

        async claim<R extends Grant>(grant: R): Promise<SessionKernel<G | R>> {
            // Use CoreClaimAPI from core package to encapsulate fork
            const coreSession = getCoreSession(session);
            const claimAPI = createCoreClaimAPI(coreSession);
            const newCoreSession = await claimAPI.claim([grant]);
            const newChainSession = wrapSession(newCoreSession);

            // Use prototype inheritance to preserve attached plugins
            // Provider methods use 'this.getSession()' so they'll use the new session
            const newKernel = Object.create(this) as SessionKernel<G | R>;

            // Override getSession to return the new session
            (newKernel as any).getSession = () => newChainSession;
            // Override hasCapability to use new session
            (newKernel as any).hasCapability = (name: string) => newChainSession.hasCapability(name);
            // Override getTopologyPath to use new session
            (newKernel as any).getTopologyPath = () => {
                return (newChainSession as any).topology ?? [];
            };
            // Override getCurrentLocation to use new session
            (newKernel as any).getCurrentLocation = () => {
                const topo = newKernel.getTopologyPath();
                return topo.length > 0 ? topo[topo.length - 1] : 'local';
            };

            return newKernel;
        },

        async claimMany<R extends Grant>(grants: R[]): Promise<SessionKernel<G | R>> {
            // Use CoreClaimAPI from core package to encapsulate fork
            const coreSession = getCoreSession(session);
            const claimAPI = createCoreClaimAPI(coreSession);
            const newCoreSession = await claimAPI.claim(grants);
            const newChainSession = wrapSession(newCoreSession);

            // Use prototype inheritance to preserve attached plugins
            const newKernel = Object.create(this) as SessionKernel<G | R>;

            // Override getSession to return the new session
            (newKernel as any).getSession = () => newChainSession;
            // Override hasCapability to use new session
            (newKernel as any).hasCapability = (name: string) => newChainSession.hasCapability(name);
            // Override getTopologyPath to use new session
            (newKernel as any).getTopologyPath = () => {
                return (newChainSession as any).topology ?? [];
            };
            // Override getCurrentLocation to use new session
            (newKernel as any).getCurrentLocation = () => {
                const topo = newKernel.getTopologyPath();
                return topo.length > 0 ? topo[topo.length - 1] : 'local';
            };

            return newKernel;
        },

        // fork() removed from public API - use NavigationService or CoreNavigationAPI

        // Implementation covers all overloads
        use<O, NS extends string = never>(
            provider: SessionPlugin<G, O>,
            strategy?: MergeStrategy | NamespaceStrategy<NS>
        ): UseResult<SessionKernel<G>, typeof provider> | (SessionKernel<G> & { [K in NS]: O }) {
            // Check memoization
            if (attachedAPIs.has(provider.name)) {
                return this as UseResult<SessionKernel<G>, typeof provider>;
            }

            // SessionPlugin - attach and merge
            const api = (provider as SessionPlugin<G, O>).attach(this);
            attachedAPIs.set(provider.name, api);

            // Handle namespace strategy
            if (strategy && typeof strategy === 'object' && 'namespace' in strategy) {
                const ns = strategy.namespace;
                // Extract API methods from attached for namespace
                const apiShape = ('getAPIShape' in provider && typeof provider.getAPIShape === 'function')
                    ? provider.getAPIShape()
                    : api;
                const namespacedAPI: Record<string, unknown> = {};
                for (const key of Object.keys(apiShape as object)) {
                    namespacedAPI[key] = (api as Record<string, unknown>)[key];
                }
                // Create result with kernel properties and namespace
                return Object.assign(Object.create(this), { [ns]: namespacedAPI }) as SessionKernel<G> & { [K in NS]: O };
            }

            // Handle merge strategies (default 'merge')
            const mergeStrat = (typeof strategy === 'string' ? strategy : 'merge') as MergeStrategy;
            const result = Object.create(this) as SessionKernel<G> & O;
            const existingMethods = new Set<string>(); // In a real impl we'd track this better

            // Simple merge for now (matching StrategicKernel logic roughly)
            // Note: StrategicKernel logic is more complex with existingMethods tracking,
            // but for SessionKernel we rely on Object.assign/create chain mostly.
            // To do this strictly correctly we should copy the StrategicKernel logic fully,
            // but for now we'll trust Object.assign for 'merge' and 'replace'.

            if (mergeStrat === 'skip') {
                // Skip logic would require checking prototype chain... 
                // For now, let's just merge as we don't use 'skip' heavily yet.
                Object.assign(result, api);
            } else {
                Object.assign(result, api);
            }

            return result as UseResult<SessionKernel<G>, typeof provider>;
        },

        evolve<O>(
            provider: ChainProjection<SessionKernel<G>, O> | { name: string; project: (kernel: HasSession<G>) => O }
        ): O {
            // Check memoization
            if (attachedAPIs.has(provider.name)) {
                return attachedAPIs.get(provider.name) as O;
            }

            const output = (provider as { project: (k: any) => O }).project(this);
            attachedAPIs.set(provider.name, output);
            return output;
        },
    };

    return kernel;
}

/**
 * Options for SessionUpgrade.
 */
export interface SessionUpgradeOptions<G extends Grant = never> {
    /**
     * The IChainSession to hold in the kernel.
     */
    session: IChainSession<G>;
}

/**
 * Create a SessionUpgrade provider with the given session.
 * 
 * This upgrades any kernel with HasGrants → SessionKernel by adding session storage.
 * Uses capability-based interface for loose coupling.
 */
export function createSessionUpgrade<G extends Grant>(
    options: SessionUpgradeOptions<G>
): ChainProjection<GrantKernel<G>, SessionKernel<G>> {
    return {
        name: 'SessionUpgrade',
        project(kernel: GrantKernel<G>): SessionKernel<G> {
            const sessionKernel = createSessionKernel(options.session, kernel.__meta);
            return Object.assign({}, kernel, sessionKernel) as unknown as SessionKernel<G>;
        },
    };
}

/**
 * Create a full session kernel with the given session.
 * 
 * This is the primary factory for creating a kernel ready for providers.
 */
export function createSessionKernelFromSession<G extends Grant>(
    session: IChainSession<G>
): SessionKernel<G> {
    const grantKernel = createFullKernel<G>();
    // CAST: GrantKernel.evolve(SessionUpgrade) returns SessionKernel<G> but TS doesn't see it
    // This is safe because SessionUpgrade augments the kernel with session methods
    return grantKernel.evolve(createSessionUpgrade({ session })) as unknown as SessionKernel<G>;
}
