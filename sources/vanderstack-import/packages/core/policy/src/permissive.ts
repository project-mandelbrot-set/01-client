/**
 * Permissive Policy Service - Allows everything
 * 
 * Default for homelab environments.
 */

import type { IPolicyService, PolicyDecision, PolicySession, Requirement, AuthorizationGrant } from './types.js';

/**
 * Generate a simple unique token.
 */
function generateToken(): string {
    return `grant-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Permissive policy service - allows everything.
 * Default for homelab environments.
 */
export class PermissivePolicyService implements IPolicyService {
    readonly name = 'permissive' as const;
    private grants: Map<string, AuthorizationGrant> = new Map();

    async checkPolicy(
        requirements: Requirement[],
        _session?: PolicySession
    ): Promise<PolicyDecision> {
        const grant: AuthorizationGrant = {
            token: generateToken(),
            requirements,
            expiresAt: new Date(Date.now() + 3600000) // 1 hour
        };

        this.grants.set(grant.token, grant);

        return {
            allowed: true,
            grant
        };
    }

    async validateGrant(token: string): Promise<boolean> {
        const grant = this.grants.get(token);
        if (!grant) {
            return false;
        }
        if (grant.expiresAt && grant.expiresAt < new Date()) {
            this.grants.delete(token);
            return false;
        }
        return true;
    }

    async revokeGrant(token: string): Promise<void> {
        this.grants.delete(token);
    }
}
