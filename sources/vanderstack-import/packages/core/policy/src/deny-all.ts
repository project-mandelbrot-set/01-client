/**
 * Deny-All Policy Service - Blocks everything
 * 
 * Useful for testing or locked-down environments.
 */

import type { IPolicyService, PolicyDecision, PolicySession, Requirement } from './types.js';

/**
 * Deny-all policy service - denies everything.
 * Useful for testing or locked-down environments.
 */
export class DenyAllPolicyService implements IPolicyService {
    readonly name = 'deny-all';

    async checkPolicy(
        _requirements: Requirement[],
        _session?: PolicySession
    ): Promise<PolicyDecision> {
        return {
            allowed: false,
            reason: 'All requests are denied by policy'
        };
    }

    async validateGrant(_token: string): Promise<boolean> {
        return false;
    }

    async revokeGrant(_token: string): Promise<void> {
        // No-op
    }
}
