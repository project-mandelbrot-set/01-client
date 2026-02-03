/**
 * CoreClaimProvider - Encapsulates grant claiming and session creation
 * 
 * This provides a core-level API for claiming grants and creating sessions.
 * Client providers should use this instead of fork() directly.
 * 
 * Domain Terminology:
 * - validateClaim() - Validate and create a ValidatedClaim for a grant (internal)
 * - claim() - The primary public API: validate + redeem atomically
 * - redeemClaims() - Exchange validated claims for a session with grants (internal)
 * 
 * Note: "fork" is an implementation detail term, not a domain term.
 * 
 * @example
 * const api = createCoreClaimAPI(session);
 * const newSession = await api.claim([secGrant('SSH_KEY')]);
 * 
 * @module @mset/session/ext/claim
 */

import type { Grant, ValidatedClaim } from '@mset/grants';
import type { Session } from '../../types.js';

// =============================================================================
// Core Claim API
// =============================================================================

/**
 * The API exposed by CoreClaimProvider.
 * 
 * Encapsulates session creation for grant operations.
 */
export interface CoreClaimAPI<G extends Grant> {
    /**
     * Validate a grant and get a ValidatedClaim.
     * 
     * This is for internal use. Client code should prefer claim() which
     * combines validation and redemption.
     * 
     * @param grant - The grant to validate
     * @returns A ValidatedClaim that can be redeemed via redeemClaims()
     */
    validateClaim<R extends Grant>(grant: R): Promise<ValidatedClaim<R>>;

    /**
     * Validate multiple grants in parallel.
     * 
     * @param grants - The grants to validate
     * @returns Array of ValidatedClaims
     */
    validateClaimMany<R extends Grant>(...grants: R[]): Promise<ValidatedClaim<R>[]>;

    /**
     * Validate grants and redeem them for a new session in one atomic step.
     * 
     * This is the primary method for client providers to add grants.
     * It encapsulates validateClaim() + redeemClaims() and hides internals.
     * 
     * @param grants - The grants to claim
     * @returns New Session with accumulated grants
     */
    claim<R extends Grant>(grants: R[]): Promise<Session<G | R>>;

    /**
     * Redeem already-validated claims for a session with grants.
     * 
     * Internal use only - for when claims are pre-validated.
     * 
     * @param claims - Pre-validated claims to redeem
     * @returns New Session with accumulated grants
     */
    redeemClaims<R extends Grant>(claims: ValidatedClaim<R>[]): Session<G | R>;
}

// =============================================================================
// Factory Function
// =============================================================================

/**
 * Create a CoreClaimAPI for a session.
 * 
 * This encapsulates session creation for grant operations.
 */
export function createCoreClaimAPI<G extends Grant>(
    session: Session<G>
): CoreClaimAPI<G> {
    return {
        async validateClaim<R extends Grant>(grant: R): Promise<ValidatedClaim<R>> {
            return session.claim(grant);
        },

        async validateClaimMany<R extends Grant>(...grants: R[]): Promise<ValidatedClaim<R>[]> {
            return Promise.all(grants.map(g => session.claim(g)));
        },

        async claim<R extends Grant>(grants: R[]): Promise<Session<G | R>> {
            const claims = await Promise.all(grants.map(g => session.claim(g)));
            return session.fork({ add: claims as ValidatedClaim<R>[] }) as Session<G | R>;
        },

        redeemClaims<R extends Grant>(claims: ValidatedClaim<R>[]): Session<G | R> {
            return session.fork({ add: claims }) as Session<G | R>;
        },
    };
}

