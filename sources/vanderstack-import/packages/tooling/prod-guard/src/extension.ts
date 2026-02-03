/**
 * ProdGuardExtension - Session extension for production safety
 * 
 * This extension implements the R-OPT-05 pattern to provide
 * production guards as an opt-in feature.
 * 
 * @example
 * import { ProdGuardExtension } from '@mset/prod-guard';
 * 
 * const session = createSession()
 *     .extend(new ProdGuardExtension());
 * 
 * // Now session.use() will validate production authorization
 */

import type { Grant } from '@mset/grants';
import type { Session } from '@mset/session';
import { isProductionSession, hasProdAuthorization } from './helpers.js';

/**
 * DomainExtension interface (duplicated to avoid circular deps)
 */
export interface DomainExtension {
    readonly name: string;
    onForkRequest?(nodeId: string): Promise<{ add: Grant[] } | null>;
    onSecretResolve?(key: string): Promise<string | null>;
    beforeUse?(providerName: string, session: Session<Grant>): void;
}

/**
 * Configuration for ProdGuardExtension
 */
export interface ProdGuardOptions {
    /**
     * Providers that require production authorization.
     * If not specified, ALL providers require auth on production.
     */
    restrictedProviders?: string[];

    /**
     * Custom error message when auth is missing
     */
    errorMessage?: string;

    /**
     * If true, only warn instead of throwing
     */
    warnOnly?: boolean;
}

/**
 * ProdGuardExtension validates that sessions have proper
 * authorization before using providers on production environments.
 * 
 * Default behavior: On production, all providers require prod-authorized grant.
 */
export class ProdGuardExtension implements DomainExtension {
    readonly name = 'prod-guard';

    private readonly opts: ProdGuardOptions;

    constructor(options: ProdGuardOptions = {}) {
        this.opts = options;
    }

    /**
     * Called before a provider is attached.
     * Throws if on production without proper authorization.
     */
    beforeUse(providerName: string, session: Session<Grant>): void {
        // Only validate if on production
        if (!isProductionSession(session)) {
            return;
        }

        // Check if this provider is restricted (or all are)
        const isRestricted = !this.opts.restrictedProviders ||
            this.opts.restrictedProviders.includes(providerName);

        if (!isRestricted) {
            return;
        }

        // Check for prod authorization
        if (!hasProdAuthorization(session)) {
            const message = this.opts.errorMessage ??
                `Production authorization required before using ${providerName}. ` +
                `Call authorizeProd(session) first.`;

            if (this.opts.warnOnly) {
                console.warn(`[ProdGuard] ${message}`);
            } else {
                throw new Error(`[ProdGuard] ${message}`);
            }
        }
    }
}

/**
 * Factory function for creating a ProdGuardExtension
 */
export function createProdGuard(options?: ProdGuardOptions): ProdGuardExtension {
    return new ProdGuardExtension(options);
}
