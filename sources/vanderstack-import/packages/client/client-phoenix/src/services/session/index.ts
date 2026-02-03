/**
 * SessionFacade - Provides session access to the chain.
 * 
 * This is a **CoreService** that exposes session access methods.
 * Since SessionKernel already has getSession(), this service adds
 * convenience methods like getTopologyPath() and hasCapability().
 * 
 * The mset() factory auto-uses this service.
 * 
 * @example
 * const kernel = createSessionKernelFromSession(session);
 * const chain = kernel.use(SessionFacade);
 * chain.getSession(); // From SessionFacade
 */

import type { Grant } from '@mset/grants';
import type { IChainSession } from '../../chain-session.js';
import type { SessionKernel, CoreService } from '../../core/kernel-exports.js';

// =============================================================================
// SessionFacade API
// =============================================================================

/**
 * API exposed by SessionFacade.
 * 
 * Provides session access and introspection methods.
 */
export interface SessionFacadeAPI<G extends Grant> {
    /**
     * Get the chain's session.
     * Returns IChainSession (Phoenix layer type).
     */
    getSession(): IChainSession<G>;

    /**
     * Get the current topology path.
     * @example ['prod-jump', 'prod-web-1']
     */
    getTopologyPath(): readonly string[];

    /**
     * Get the current location (last hop in topology).
     * Returns 'local' if no navigation has occurred.
     */
    getCurrentLocation(): string;

    /**
     * Check if session has a capability.
     */
    hasCapability(name: string): boolean;

    /**
     * Check if session has a secret.
     */
    hasSecret(name: string): boolean;
}

// =============================================================================
// SessionFacade Factory
// =============================================================================

/**
 * Create SessionFacade API from SessionKernel.
 * 
 * Captures the kernel's getSession at attachment time to avoid
 * infinite recursion when the service's API is merged onto the kernel.
 */
function createSessionFacadeAPI<G extends Grant>(kernel: SessionKernel<G>): SessionFacadeAPI<G> {
    // Capture the kernel's getSession at attachment time
    // This avoids infinite recursion when our getSession is merged onto the kernel
    const getKernelSession = () => kernel.getSession();

    return {
        getSession(): IChainSession<G> {
            return getKernelSession() as IChainSession<G>;
        },

        getTopologyPath(): readonly string[] {
            return getKernelSession().topology;
        },

        getCurrentLocation(): string {
            const topo = getKernelSession().topology;
            return topo.length > 0 ? topo[topo.length - 1] : 'local';
        },

        hasCapability(name: string): boolean {
            return getKernelSession().hasCapability(name);
        },

        hasSecret(name: string): boolean {
            return getKernelSession().hasSecret(name);
        },
    };
}

/**
 * SessionFacade - provides session access methods to the chain.
 * 
 * Domain: 'core' - foundational service for all domains.
 * Auto-used by mset() factory.
 */
export const SessionFacade: CoreService<SessionFacadeAPI<Grant>> = {
    domain: 'core',
    name: 'SessionFacade',

    getAPIShape(): SessionFacadeAPI<Grant> {
        return {
            getSession: () => ({} as IChainSession<Grant>),
            getTopologyPath: () => [],
            getCurrentLocation: () => 'local',
            hasCapability: () => false,
            hasSecret: () => false,
        };
    },

    attach(kernel: SessionKernel<Grant>): SessionFacadeAPI<Grant> {
        return createSessionFacadeAPI(kernel);
    },
};

export default SessionFacade;
