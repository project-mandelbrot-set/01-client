/**
 * ValidatedClaim - A grant that has been validated through claim().
 * 
 * This is a branded type that cannot be constructed directly - grants must
 * go through session.claim() to become validated claims. This ensures:
 * 1. All grants pass through RBAC validation
 * 2. All grants are auditable via visitors
 * 3. fork() cannot accept raw grants
 * 
 * @example
 * const keyClaim = await session.claim(secGrant('SSH_KEY'));
 * const child = session.fork({ add: [keyClaim] });  // Type-safe!
 * 
 * @module
 */

import type { Grant } from './types.js';

// =============================================================================
// ValidatedClaim Type
// =============================================================================

declare const __validated: unique symbol;

/**
 * Source of the claim - how the grant was validated.
 */
export type ClaimSource =
    | 'manual'      // User called session.claim()
    | 'extension'   // Extension (e.g., TopologyExtension) created it
    | 'bootstrap';  // Test/bootstrap code (skips RBAC)

/**
 * A grant that has been validated through the claim system.
 * 
 * This branded type cannot be constructed without going through:
 * - session.claim() for manual claims
 * - createValidatedClaim() for extensions (internal API)
 */
export interface ValidatedClaim<G extends Grant> {
    /** Brand marker - ensures type cannot be spoofed */
    readonly [__validated]: true;
    /** The validated grant */
    readonly grant: G;
    /** Unix timestamp when claim was validated */
    readonly claimedAt: number;
    /** How this claim was created */
    readonly source: ClaimSource;
    /** Session ID where claim was made (audit trail) */
    readonly sessionId: string;
    /** Optional justification (for audit) */
    readonly justification?: string;
}

// =============================================================================
// Factory Function (Internal API)
// =============================================================================

// Symbol for runtime validation
const VALIDATED_SYMBOL = Symbol.for('__mset_validated_claim');

/**
 * Create a validated claim.
 * 
 * @internal - Only for use by Session.claim() and extensions.
 * Consumer code MUST use session.claim() to create validated claims.
 */
export function createValidatedClaim<G extends Grant>(
    grant: G,
    source: ClaimSource,
    sessionId: string,
    justification?: string
): ValidatedClaim<G> {
    return {
        [VALIDATED_SYMBOL]: true,
        grant,
        claimedAt: Date.now(),
        source,
        sessionId,
        justification,
    } as unknown as ValidatedClaim<G>;
}

/**
 * Type guard to check if a value is a ValidatedClaim.
 */
export function isValidatedClaim<G extends Grant>(
    value: unknown
): value is ValidatedClaim<G> {
    return (
        typeof value === 'object' &&
        value !== null &&
        VALIDATED_SYMBOL in value &&
        (value as Record<symbol, unknown>)[VALIDATED_SYMBOL] === true
    );
}

/**
 * Extract the raw grant from a validated claim.
 */
export function extractGrant<G extends Grant>(claim: ValidatedClaim<G>): G {
    return claim.grant;
}

/**
 * Extract grants from an array of validated claims.
 */
export function extractGrants<G extends Grant>(claims: ValidatedClaim<G>[]): G[] {
    return claims.map(c => c.grant);
}
