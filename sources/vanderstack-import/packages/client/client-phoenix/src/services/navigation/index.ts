/**
 * NavigationService - SSH, LXC, Docker navigation
 * 
 * This is an **InfraService** that provides navigation methods.
 * 
 * Architecture: Orchestrates CoreNavigationAPI from @mset/session.
 * All grant creation and fork operations happen in core.
 * 
 * Domain: 'mset:infra' - infrastructure-specific service.
 * 
 * @example
 * const kernel = createKernel().use(NavigationService);
 * const remote = await kernel.ssh('prod-jump');
 * // Type: SessionKernel<G | TopoGrant<'prod-jump'>>
 */

import type { Grant, TopoGrant } from '@mset/grants';
import { createCoreNavigationAPI } from '@mset/service-core';
import {
    type SessionKernel,
    type InfraService,
    createSessionKernelFromSession,
} from '../../core/kernel-exports.js';
import { getCoreSession, wrapSession } from '../../chain-session.js';
import type { SshOptions, LxcOptions, DockerOptions } from '../../types.js';

// =============================================================================
// Navigation API Types
// =============================================================================

/**
 * Navigation API provided by NavigationService.
 * 
 * Each method returns a new SessionKernel with accumulated TopoGrant.
 * The generic G flows through, ensuring grant accumulation is tracked.
 */
export interface NavigationAPI<G extends Grant> {
    /**
     * Connect to a host via SSH.
     * Returns new kernel with TopoGrant<H> added.
     */
    ssh<H extends string>(host: H, options?: SshOptions): Promise<SessionKernel<G | TopoGrant<H>>>;

    /**
     * Connect to an LXC container (requires prior SSH hop).
     * Returns new kernel with TopoGrant for the container.
     */
    pct<V extends number>(vmid: V, options?: LxcOptions): Promise<SessionKernel<G | TopoGrant<`${string}:lxc:${V}`>>>;

    /**
     * Connect to a Docker container (requires prior SSH hop).
     * Returns new kernel with TopoGrant for the container.
     */
    docker<C extends string>(container: C, options?: DockerOptions): Promise<SessionKernel<G | TopoGrant<`${string}:docker:${C}`>>>;
}

// =============================================================================
// NavigationService Implementation
// =============================================================================

/**
 * Create navigation API that uses 'this' for dynamic session access.
 * 
 * IMPORTANT: Methods use function() syntax (not arrow functions) so that
 * 'this' refers to the kernel at call time. This enables prototype-inherited
 * methods to work on new sessions after claim().
 */
function createNavigationAPI<G extends Grant>(_kernel: SessionKernel<G>): NavigationAPI<G> {
    // Helper to create a child kernel with prototype inheritance
    function createChildKernel<NewG extends Grant>(
        thisKernel: SessionKernel<G>,
        newCoreSession: any
    ): SessionKernel<NewG> {
        const newChainSession = wrapSession(newCoreSession);

        // Use prototype inheritance to preserve attached plugins
        const newKernel = Object.create(thisKernel) as SessionKernel<NewG>;

        // Override session-dependent methods
        (newKernel as any).getSession = () => newChainSession;
        (newKernel as any).hasCapability = (name: string) => newChainSession.hasCapability(name);
        (newKernel as any).getTopologyPath = () => {
            return (newChainSession as any).topology ?? [];
        };
        (newKernel as any).getCurrentLocation = () => {
            const topo = newKernel.getTopologyPath();
            return topo.length > 0 ? topo[topo.length - 1] : 'local';
        };

        return newKernel;
    }

    return {
        async ssh<H extends string>(this: SessionKernel<G>, host: H, _options?: SshOptions): Promise<SessionKernel<G | TopoGrant<H>>> {
            // Read session dynamically via 'this'
            const session = this.getSession();
            const coreSession = getCoreSession(session);
            const coreNav = createCoreNavigationAPI(coreSession);
            const newCoreSession = await coreNav.navigateTo(host, { protocol: 'ssh' });
            // Use prototype inheritance to preserve providers
            return createChildKernel<G | TopoGrant<H>>(this, newCoreSession);
        },

        async pct<V extends number>(this: SessionKernel<G>, vmid: V, _options?: LxcOptions): Promise<SessionKernel<G | TopoGrant<`${string}:lxc:${V}`>>> {
            const session = this.getSession();
            const coreSession = getCoreSession(session);
            const coreNav = createCoreNavigationAPI(coreSession);
            const path = coreNav.getTopologyPath();

            if (path.length === 0) {
                throw new Error(
                    'pct() requires prior SSH connection. Use .ssh(host).pct(vmid)'
                );
            }

            const currentHost = path[path.length - 1];
            const nodeId = `${currentHost}:lxc:${vmid}` as `${string}:lxc:${V}`;
            // Use 'lxc' as the standardized protocol with 'proxmox' runtime for pct
            const newCoreSession = await coreNav.navigateTo(nodeId, {
                protocol: 'lxc',
                connectionOptions: { runtime: 'proxmox' }
            });
            return createChildKernel<G | TopoGrant<`${string}:lxc:${V}`>>(this, newCoreSession);
        },

        async docker<C extends string>(this: SessionKernel<G>, container: C, _options?: DockerOptions): Promise<SessionKernel<G | TopoGrant<`${string}:docker:${C}`>>> {
            const session = this.getSession();
            const coreSession = getCoreSession(session);
            const coreNav = createCoreNavigationAPI(coreSession);
            const path = coreNav.getTopologyPath();

            if (path.length === 0) {
                throw new Error(
                    'docker() requires prior SSH connection. Use .ssh(host).docker(container)'
                );
            }

            const currentHost = path[path.length - 1];
            const nodeId = `${currentHost}:docker:${container}` as `${string}:docker:${C}`;
            const newCoreSession = await coreNav.navigateTo(nodeId, { protocol: 'docker' });
            return createChildKernel<G | TopoGrant<`${string}:docker:${C}`>>(this, newCoreSession);
        },
    };
}

// =============================================================================
// NavigationService Factory
// =============================================================================

/**
 * NavigationService - SSH, LXC, Docker navigation.
 * 
 * Domain: 'mset:infra' - infrastructure-specific service.
 */
export const NavigationService: InfraService<NavigationAPI<Grant>> = {
    domain: 'mset:infra',
    name: 'NavigationService',

    getAPIShape(): NavigationAPI<Grant> {
        return {
            ssh: async () => ({} as SessionKernel<Grant>),
            pct: async () => ({} as SessionKernel<Grant>),
            docker: async () => ({} as SessionKernel<Grant>),
        };
    },

    attach(kernel: SessionKernel<Grant>): NavigationAPI<Grant> {
        return createNavigationAPI(kernel);
    },
};

export default NavigationService;
