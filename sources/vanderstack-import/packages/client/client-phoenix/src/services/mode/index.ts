/**
 * ModeService - Adds execution mode grants to the chain.
 * 
 * This is a **CoreService** that provides methods to set
 * the execution mode and add corresponding capability grants.
 * 
 * Architecture: Orchestrates CoreModeAPI from @mset/session.
 * All grant creation and fork operations happen in core.
 * 
 * @example
 * ```typescript
 * createKernel()
 *   .use(ModeService)
 *   .setMode('trace')  // Returns SessionKernel<CapGrant<'mode:trace'>>
 *   .use(ExecService)
 *   .exec('uptime');   // Now exec() is available with trace mode
 * ```
 */

import type { Grant, CapGrant } from '@mset/grants';
import { createCoreModeAPI, type ExecutionMode as CoreExecutionMode } from '@mset/service-core';
import {
    type SessionKernel,
    type CoreService,
} from '../../core/kernel-exports.js';
import { getCoreSession, wrapSession } from '../../chain-session.js';

// =============================================================================
// Mode Types
// =============================================================================

/**
 * Valid execution modes.
 */
export type ExecutionMode = 'trace' | 'mock' | 'real';

/**
 * Map mode to its capability grant type.
 */
export type ModeGrant<M extends ExecutionMode> = CapGrant<`mode:${M}`>;

// =============================================================================
// ModeService API
// =============================================================================

/**
 * API surface for ModeService.
 * 
 * @template G - Current chain grants
 */
export interface ModeServiceAPI<G extends Grant> {
    /**
     * Set the execution mode, adding the corresponding grant to the chain.
     * 
     * @param mode - The execution mode to set
     * @returns New kernel with mode grant added
     * 
     * @example
     * kernel.use(ModeService).setMode('trace')
     * // Returns SessionKernel<G | CapGrant<'mode:trace'>>
     */
    setMode<M extends ExecutionMode>(mode: M): Promise<SessionKernel<G | ModeGrant<M>>>;

    /**
     * Promote from a lower mode to a higher mode.
     * Semantic alias for setMode when elevating privileges.
     * 
     * @param targetMode - The mode to promote to
     * @returns New kernel with promoted mode grant
     */
    promoteTo<M extends ExecutionMode>(targetMode: M): Promise<SessionKernel<G | ModeGrant<M>>>;

    /**
     * Demote from a higher mode to a lower mode.
     * Semantic alias for setMode when reducing privileges.
     * 
     * @param targetMode - The mode to demote to
     * @returns New kernel with demoted mode grant
     */
    demoteTo<M extends ExecutionMode>(targetMode: M): Promise<SessionKernel<G | ModeGrant<M>>>;

    /**
     * Get the current execution mode from the chain grants.
     * @returns The current mode, or undefined if not set
     */
    getMode(): ExecutionMode | undefined;
}

// =============================================================================
// ModeService Implementation
// =============================================================================

/**
 * Create the ModeService API attached to a SessionKernel.
 * 
 * Uses 'this' pattern for dynamic session access - methods read session
 * from the current kernel at call time, not attachment time.
 * This enables correct behavior after claim() or ssh() via prototype inheritance.
 */
function createModeServiceAPI<G extends Grant>(
    _kernel: SessionKernel<G>
): ModeServiceAPI<G> {
    return {
        // setMode uses prototype inheritance to preserve providers
        async setMode<M extends ExecutionMode>(this: SessionKernel<G>, mode: M): Promise<SessionKernel<G | ModeGrant<M>>> {
            const session = this.getSession();
            const coreSession = getCoreSession(session);

            // Delegate to CoreModeAPI (now async)
            const coreMode = createCoreModeAPI(coreSession);
            const newCoreSession = await coreMode.setMode(mode as CoreExecutionMode);
            const newChainSession = wrapSession(newCoreSession);

            // Use prototype inheritance to preserve attached plugins
            const newKernel = Object.create(this) as SessionKernel<G | ModeGrant<M>>;

            // Override session-dependent methods
            (newKernel as any).getSession = () => newChainSession;
            (newKernel as any).hasCapability = (name: string) => newChainSession.hasCapability(name);
            (newKernel as any).getTopologyPath = () => (newChainSession as any).topology ?? [];
            (newKernel as any).getCurrentLocation = () => {
                const topo = newKernel.getTopologyPath();
                return topo.length > 0 ? topo[topo.length - 1] : 'local';
            };

            return newKernel;
        },

        async promoteTo<M extends ExecutionMode>(this: SessionKernel<G>, targetMode: M): Promise<SessionKernel<G | ModeGrant<M>>> {
            return (this as unknown as ModeServiceAPI<G>).setMode.call(this, targetMode) as unknown as Promise<SessionKernel<G | ModeGrant<M>>>;
        },

        async demoteTo<M extends ExecutionMode>(this: SessionKernel<G>, targetMode: M): Promise<SessionKernel<G | ModeGrant<M>>> {
            return (this as unknown as ModeServiceAPI<G>).setMode.call(this, targetMode) as unknown as Promise<SessionKernel<G | ModeGrant<M>>>;
        },

        getMode(this: SessionKernel<G>): ExecutionMode | undefined {
            const session = this.getSession();
            const coreSession = getCoreSession(session);
            const coreMode = createCoreModeAPI(coreSession);
            return coreMode.getMode() as ExecutionMode | undefined;
        },
    };
}

// =============================================================================
// ModeService Factory
// =============================================================================

/**
 * ModeService - provides execution mode management.
 * 
 * Domain: 'core' - foundational service for all domains.
 */
export const ModeService: CoreService<ModeServiceAPI<Grant>> = {
    domain: 'core',
    name: 'ModeService',

    getAPIShape(): ModeServiceAPI<Grant> {
        return {
            setMode: async () => ({} as SessionKernel<Grant>),
            promoteTo: async () => ({} as SessionKernel<Grant>),
            demoteTo: async () => ({} as SessionKernel<Grant>),
            getMode: () => undefined,
        };
    },

    attach(kernel: SessionKernel<Grant>): ModeServiceAPI<Grant> {
        return createModeServiceAPI(kernel);
    },
};

export default ModeService;
