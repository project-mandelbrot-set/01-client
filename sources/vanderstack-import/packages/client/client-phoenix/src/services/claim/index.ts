/**
 * ClaimService - Ergonomic grant claiming API
 * 
 * This provider adds user-friendly methods for working with grants:
 * - validateClaim() - get a ValidatedClaim for a grant (internal)
 * - validateClaimMany() - batch validation in parallel (internal)
 * - claim() - claim grants and get new kernel (primary API)
 * 
 * Architecture: Orchestrates CoreClaimAPI from @mset/session.
 * All session creation happens in core.
 * 
 * @example
 * const chain = mset();
 * 
 * // Claim grants (primary API)
 * const child = await chain.claim([secGrant('KEY')]);
 */

import type { Grant, ValidatedClaim } from '@mset/grants';
import { createCoreClaimAPI } from '@mset/service-core';
import {
    type SessionKernel,
    type CoreService,
    createSessionKernelFromSession,
} from '../../core/kernel-exports.js';
import { getCoreSession, wrapSession } from '../../chain-session.js';

// =============================================================================
// ClaimService API
// =============================================================================

/**
 * API exposed by ClaimService.
 * 
 * Provides ergonomic grant claiming methods.
 */
export interface ClaimAPI<G extends Grant> {
    /**
     * Validate a grant and get a ValidatedClaim.
     * 
     * Returns a ValidatedClaim that can be redeemed via redeemClaims().
     * Fires the onAssertGrant visitor for audit integration.
     * 
     * @param grant - The grant to validate
     * @param justification - Optional audit justification
     * @returns A ValidatedClaim for internal use
     * 
     * @deprecated Consider using claim() instead which handles validation and redemption
     */
    validateClaim<R extends Grant>(grant: R, justification?: string): Promise<ValidatedClaim<R>>;

    /**
     * Validate multiple grants in parallel.
     * 
     * More efficient than sequential validateClaim() calls for batch operations.
     * 
     * @param grants - The grants to validate
     * @returns Array of ValidatedClaims
     * 
     * @deprecated Consider using claim() instead which handles validation and redemption
     */
    validateClaimMany<R extends Grant>(...grants: R[]): Promise<ValidatedClaim<R>[]>;

    /**
     * Claim grants and get a new kernel with those grants added.
     * 
     * Combines validate + redeem for common use case.
     * The resulting kernel has all parent grants plus the new claims.
     * 
     * @param grants - The grants to claim
     * @returns New SessionKernel with accumulated grants
     */
    claim<R extends Grant>(grants: R[]): Promise<SessionKernel<G | R>>;
}

// =============================================================================
// ClaimService Factory
// =============================================================================

/**
 * Create ClaimService API from SessionKernel.
 * Orchestrates CoreClaimAPI from @mset/session.
 */
function createClaimAPI<G extends Grant>(kernel: SessionKernel<G>): ClaimAPI<G> {
    const session = kernel.getSession();
    const coreSession = getCoreSession(session);

    return {
        async validateClaim<R extends Grant>(grant: R, _justification?: string): Promise<ValidatedClaim<R>> {
            // Delegate to CoreClaimAPI
            const claimAPI = createCoreClaimAPI(coreSession);
            return claimAPI.validateClaim(grant);
        },

        async validateClaimMany<R extends Grant>(...grants: R[]): Promise<ValidatedClaim<R>[]> {
            // Delegate to CoreClaimAPI
            const claimAPI = createCoreClaimAPI(coreSession);
            return claimAPI.validateClaimMany(...grants);
        },

        // Use 'this' for dynamic session access and prototype inheritance
        async claim<R extends Grant>(this: SessionKernel<G>, grants: R[]): Promise<SessionKernel<G | R>> {
            // Get session dynamically from 'this'
            const currentSession = this.getSession();
            const currentCoreSession = getCoreSession(currentSession);

            // Delegate to CoreClaimAPI
            const claimAPI = createCoreClaimAPI(currentCoreSession);
            const newCoreSession = await claimAPI.claim(grants);
            const newChainSession = wrapSession(newCoreSession);

            // Use prototype inheritance to preserve attached plugins
            const newKernel = Object.create(this) as SessionKernel<G | R>;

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
    };
}

// =============================================================================
// ClaimService Export
// =============================================================================

/**
 * ClaimService - provides ergonomic grant claiming methods to the chain.
 * 
 * Domain: 'core' - foundational service for all domains.
 * Auto-used by mset() factory.
 */
export const ClaimService: CoreService<ClaimAPI<Grant>> = {
    domain: 'core',
    name: 'ClaimService',

    getAPIShape(): ClaimAPI<Grant> {
        return {
            validateClaim: (() => Promise.resolve({} as ValidatedClaim<Grant>)) as ClaimAPI<Grant>['validateClaim'],
            validateClaimMany: (() => Promise.resolve([])) as ClaimAPI<Grant>['validateClaimMany'],
            claim: (() => Promise.resolve({} as SessionKernel<Grant>)) as ClaimAPI<Grant>['claim'],
        };
    },

    attach(kernel: SessionKernel<Grant>): ClaimAPI<Grant> {
        return createClaimAPI(kernel);
    },
};

export default ClaimService;

