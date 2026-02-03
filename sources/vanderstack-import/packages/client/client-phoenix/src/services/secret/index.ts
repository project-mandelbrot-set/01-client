/**
 * SecretService - Type-Safe Secret Resolution
 * 
 * Provides ergonomic access to the secrets system:
 * - resolveSecret(key) - Resolve a secret, returns string or null
 * - requireSecret(key) - Resolve or throw if missing
 * - claimSecret(key) - Claim secret grant and fork new kernel
 * 
 * Domain: 'core' - foundational service for all domains.
 * Architecture: Orchestrates CoreClaimAPI from @mset/session for claimSecret.
 * All grant creation and fork operations happen in core.
 * 
 * @example
 * const chain = mset();
 * 
 * // Resolve a secret (may be null)
 * const apiKey = await chain.resolveSecret('API_KEY');
 * 
 * // Require a secret (throws if missing)
 * const sshKey = await chain.requireSecret('SSH_KEY');
 */

import type { Grant, SecGrant } from '@mset/grants';
import { secGrant } from '@mset/grants';
import { createCoreClaimAPI } from '@mset/service-core';
import {
    type SessionKernel,
    type CoreService,
} from '../../core/kernel-exports.js';
import { getCoreSession, wrapSession } from '../../chain-session.js';

// =============================================================================
// SecretService API
// =============================================================================

/**
 * API exposed by SecretService.
 */
export interface SecretAPI<G extends Grant> {
    /**
     * Resolve a secret by name.
     * Uses the configured secret provider chain.
     * Returns null if secret is not found.
     */
    resolveSecret(key: string): Promise<string | null>;

    /**
     * Require a secret, throwing if not found.
     */
    requireSecret(key: string): Promise<string>;

    /**
     * Claim a secret grant and fork a new kernel with it.
     * Returns a new kernel with SecGrant<S> in its type.
     */
    claimSecret<S extends string>(secret: S): Promise<SessionKernel<G | SecGrant<S>>>;

    /**
     * Check if a secret grant exists in the session.
     */
    hasSecretGrant(key: string): boolean;
}

// =============================================================================
// SecretService Implementation
// =============================================================================

/**
 * Create SecretService API from SessionKernel.
 * 
 * Uses 'this' pattern for dynamic session access - methods read session
 * from the current kernel at call time, not attachment time.
 * This enables correct behavior after claim() or ssh() via prototype inheritance.
 */
function createSecretAPI<G extends Grant>(_kernel: SessionKernel<G>): SecretAPI<G> {
    return {
        // Use 'this' for dynamic session access
        async resolveSecret(this: SessionKernel<G>, key: string): Promise<string | null> {
            try {
                const session = this.getSession();
                // CAST: getSecret requires SecGrant in type, but at runtime we check existence
                return await session.getSecret(key as any);
            } catch {
                return null;
            }
        },

        async requireSecret(this: SessionKernel<G> & SecretAPI<G>, key: string): Promise<string> {
            const value = await this.resolveSecret(key);
            if (value === null) {
                throw new Error(
                    `Required secret '${key}' not found. ` +
                    `Ensure it is configured in your secret provider chain.`
                );
            }
            return value;
        },

        // claimSecret uses prototype inheritance to preserve providers
        async claimSecret<S extends string>(this: SessionKernel<G>, secret: S): Promise<SessionKernel<G | SecGrant<S>>> {
            const session = this.getSession();
            const coreSession = getCoreSession(session);

            // Delegate to CoreClaimAPI
            const claimAPI = createCoreClaimAPI(coreSession);
            const grant = secGrant(secret);
            const newCoreSession = await claimAPI.claim([grant]);
            const newChainSession = wrapSession(newCoreSession);

            // Use prototype inheritance to preserve attached plugins
            const newKernel = Object.create(this) as SessionKernel<G | SecGrant<S>>;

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

        // hasSecretGrant uses dynamic session access
        hasSecretGrant(this: SessionKernel<G>, key: string): boolean {
            const session = this.getSession();
            return session.secrets.includes(key);
        },
    };
}

// =============================================================================
// SecretService Export
// =============================================================================

/**
 * SecretService - secret resolution methods.
 * 
 * Domain: 'core' - foundational service for all domains.
 */
export const SecretService: CoreService<SecretAPI<Grant>> = {
    domain: 'core',
    name: 'SecretService',

    getAPIShape(): SecretAPI<Grant> {
        return {
            resolveSecret: async () => null,
            requireSecret: async () => '',
            claimSecret: (async () => ({} as unknown)) as SecretAPI<Grant>['claimSecret'],
            hasSecretGrant: () => false,
        };
    },

    attach(kernel: SessionKernel<Grant>): SecretAPI<Grant> {
        return createSecretAPI(kernel);
    },
};

export default SecretService;
