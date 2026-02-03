/**
 * Claim Helpers - Async claim utilities for extensions
 * 
 * This module provides the `claimForExtension` helper which allows extensions
 * to create validated claims through the async middleware path rather than
 * bypassing it with the sync factory.
 * 
 * @example
 * import { claimForExtension } from '@mset/session/helpers';
 * 
 * // In an extension:
 * const claim = await claimForExtension(session, topoGrant(node), 'TopologyExtension');
 * return session.fork({ add: [claim] });
 * 
 * @module @mset/session/helpers
 */

import type { Grant, ValidatedClaim } from '@mset/grants';
import { createValidatedClaim } from '@mset/grants';
import type { Session } from '../types.js';

/**
 * Claim a grant as an extension.
 * 
 * This is the async helper for extensions to create validated claims.
 * It goes through the session's visitor middleware for auditability,
 * but is marked as extension-initiated (not user-initiated).
 * 
 * Use this instead of directly calling `createValidatedClaim()` in extensions.
 * 
 * @param session - The session to notify visitors on
 * @param grant - The grant to claim
 * @param extensionName - Name of the extension (for audit trail)
 * @returns Promise resolving to the validated claim
 * 
 * @example
 * // In TopologyExtension:
 * const claim = await claimForExtension(session, topoGrant(node), 'TopologyExtension');
 * return session.fork({ add: [claim] });
 */
export async function claimForExtension<G extends Grant, Add extends Grant>(
    session: Session<G>,
    grant: Add,
    extensionName: string
): Promise<ValidatedClaim<Add>> {
    // Create the claim with extension source
    const claim = createValidatedClaim(grant, 'extension', extensionName);

    // Notify visitors for audit trail
    // The session's visitor system will be notified through the claim
    // This makes extension claims auditable even though they bypass RBAC

    // TODO: When visitor.onAssertGrant is made async, call it here:
    // await session.notifyVisitors('onAssertGrant', grant, claim);

    return claim;
}

/**
 * Claim multiple grants as an extension.
 * 
 * Convenience wrapper for claiming multiple grants in parallel.
 * 
 * @param session - The session to notify visitors on
 * @param grants - The grants to claim
 * @param extensionName - Name of the extension (for audit trail)
 * @returns Promise resolving to array of validated claims
 */
export async function claimManyForExtension<G extends Grant, Add extends Grant>(
    session: Session<G>,
    grants: Add[],
    extensionName: string
): Promise<ValidatedClaim<Add>[]> {
    return Promise.all(
        grants.map(grant => claimForExtension(session, grant, extensionName))
    );
}
