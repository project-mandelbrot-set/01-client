/**
 * @mset/prod-guard - Runtime helpers
 * 
 * Helper functions for production authorization.
 */

import type { Grant, CapGrant, EnvGrant } from '@mset/grants';
import { capGrant, envGrant } from '@mset/grants';
import { getEnvironments } from '@mset/grants/info';
import type { Session } from '@mset/session';
import type { ProdAuthGrant } from './types.js';

// =============================================================================
// Grant Factories
// =============================================================================

/**
 * Create the production environment marker grant.
 * This should be added by topology/provider when entering a production node.
 */
export function productionEnv(): EnvGrant<'production'> {
    return envGrant('production');
}

/**
 * Create the production authorization grant.
 * This must be explicitly asserted by the user.
 */
export function prodAuth(): ProdAuthGrant {
    return capGrant('prod-authorized');
}

// =============================================================================
// Session Helpers
// =============================================================================

/**
 * Check if a session is on a production environment.
 */
export function isProductionSession<G extends Grant>(session: Session<G>): boolean {
    // Use public introspection API
    return getEnvironments(session.grants).includes('production');
}

/**
 * Check if a session has production authorization.
 */
export function hasProdAuthorization<G extends Grant>(session: Session<G>): boolean {
    return session.hasCapability('prod-authorized');
}

/**
 * Check if a session can execute - respecting production guards.
 * 
 * Logic:
 * - If on production: requires both execute AND prod-authorized
 * - If not on production: only requires execute
 */
export function canExecute<G extends Grant>(session: Session<G>): boolean {
    if (!session.hasCapability('execute')) return false;

    if (isProductionSession(session)) {
        return hasProdAuthorization(session);
    }

    return true;
}

// =============================================================================
// Authorization Ceremonies
// =============================================================================

/**
 * Assert production authorization on a session.
 * 
 * This is the "second elevation" required before execute on production.
 * Returns a new session with the prod-auth grant added.
 * 
 * @example
 * const prod = await ssh.connect('prod-server');
 * // prod.session has EnvGrant<'production'>
 * 
 * const authed = await authorizeProd(prod.session);
 * // authed has ProdAuthGrant
 * 
 * const execClaim = await authed.claim(capGrant('execute'));
 * const execSession = authed.fork({ add: [execClaim] });
 * // Now exec() is available
 */
export async function authorizeProd<G extends Grant>(
    session: Session<G>
): Promise<Session<G | ProdAuthGrant>> {
    const claim = await session.claim(prodAuth());
    return session.fork({ add: [claim] });
}

/**
 * Mark a session as being in production environment.
 * 
 * This should be called by providers when connecting to production nodes.
 * Usually triggered by topology metadata.
 * Returns a new session with the production env grant added.
 */
export async function markAsProduction<G extends Grant>(
    session: Session<G>
): Promise<Session<G | EnvGrant<'production'>>> {
    const claim = await session.claim(productionEnv());
    return session.fork({ add: [claim] });
}
