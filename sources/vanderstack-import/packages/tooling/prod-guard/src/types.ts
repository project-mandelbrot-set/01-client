/**
 * @mset/prod-guard - Type definitions
 * 
 * Types for production environment guarding.
 */

import type { Grant, CapGrant, EnvGrant, Has } from '@mset/grants';

// =============================================================================
// Production Authorization Grant
// =============================================================================

/**
 * A special capability grant that acknowledges production access.
 * This is required BEFORE execute capability on production environments.
 */
export type ProdAuthGrant = CapGrant<'prod-authorized'>;

// =============================================================================
// Type-Level Helpers
// =============================================================================

/**
 * Check if a grant set includes production environment marker.
 */
export type IsProduction<G extends Grant> = Has<G, EnvGrant<'production'>>;

/**
 * Check if a grant set includes production authorization.
 */
export type HasProdAuth<G extends Grant> = Has<G, ProdAuthGrant>;

/**
 * Check if a grant set includes execute capability.
 */
export type HasExecute<G extends Grant> = Has<G, CapGrant<'execute'>>;

// =============================================================================
// Production-Safe Execute Type
// =============================================================================

/**
 * Execute method that requires double elevation for production.
 * 
 * Logic:
 * - If on production AND has prod-auth → allow
 * - If on production AND no prod-auth → never (compile error)
 * - If NOT on production → allow normally
 * 
 * @example
 * // Non-production: single elevation
 * type DevGrants = CapGrant<'execute'>;
 * type DevExec = ProdSafeExec<DevGrants, () => Promise<string>>;  // ✅ allowed
 * 
 * // Production without auth: blocked
 * type ProdNoAuth = CapGrant<'execute'> | EnvGrant<'production'>;
 * type BadExec = ProdSafeExec<ProdNoAuth, () => Promise<string>>;  // ❌ never
 * 
 * // Production with auth: allowed
 * type ProdWithAuth = CapGrant<'execute'> | EnvGrant<'production'> | ProdAuthGrant;
 * type GoodExec = ProdSafeExec<ProdWithAuth, () => Promise<string>>;  // ✅ allowed
 */
export type ProdSafeExec<G extends Grant, Method> =
    // First check: Do we have execute at all?
    HasExecute<G> extends true
    // Yes, we have execute. Now check if we're on production.
    ? IsProduction<G> extends true
    // Yes, we're on production. Do we have prod-auth?
    ? HasProdAuth<G> extends true
    // Yes! Double elevation complete. Allow exec.
    ? Method
    // No prod-auth. Block at compile time.
    : never
    // Not on production. Single elevation is sufficient.
    : Method
    // No execute capability at all.
    : never;

// =============================================================================
// Convenience Type for API Designers
// =============================================================================

/**
 * Simplified guard: Can this grant set execute on its current environment?
 * 
 * Returns true if:
 * - Has execute AND (not production OR has prod-auth)
 */
export type CanExecute<G extends Grant> =
    HasExecute<G> extends true
    ? IsProduction<G> extends true
    ? HasProdAuth<G>
    : true
    : false;
