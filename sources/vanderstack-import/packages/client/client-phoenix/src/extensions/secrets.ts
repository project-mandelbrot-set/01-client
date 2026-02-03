/**
 * SecretsExtension - Manages resolved secrets cache
 *
 * Owns the secrets cache for resolved secret values.
 * Previously stored in KernelState.secrets.
 *
 * @packageDocumentation
 */

import type { Session, DomainExtension } from '@mset/session';
import type { Grant } from '@mset/grants';

/**
 * DomainExtension that manages resolved secrets cache.
 * Implements DomainExtension for auditability and cloning.
 */
export class SecretsExtension implements DomainExtension {
    readonly name = 'secrets';

    private _cache: Map<string, string>;

    constructor(initialCache?: Map<string, string>) {
        this._cache = initialCache ? new Map(initialCache) : new Map();
    }

    /**
     * Get the secrets cache (immutable view)
     */
    get cache(): ReadonlyMap<string, string> {
        return this._cache;
    }

    /**
     * Check if a secret is cached
     */
    has(key: string): boolean {
        return this._cache.has(key);
    }

    /**
     * Get a cached secret value
     */
    get(key: string): string | undefined {
        return this._cache.get(key);
    }

    /**
     * Set a secret in the cache
     */
    set(key: string, value: string): void {
        this._cache.set(key, value);
    }

    /**
     * Clear all cached secrets
     */
    clear(): void {
        this._cache.clear();
    }

    /**
     * Get the number of cached secrets
     */
    get size(): number {
        return this._cache.size;
    }

    // =========================================================================
    // DomainExtension Implementation
    // =========================================================================

    /**
     * Called by visitor pattern for auditability
     * NOTE: Does NOT expose secret values, only keys
     */
    accept(visitor: { visitExtension?(name: string, data: unknown): void }): void {
        visitor.visitExtension?.(this.name, {
            cachedKeys: Array.from(this._cache.keys()),
            count: this._cache.size,
        });
    }

    /**
     * Clone for session forking
     */
    clone(): SecretsExtension {
        return new SecretsExtension(new Map(this._cache));
    }

    /**
     * Resolve a secret (hook for DomainExtension)
     * This is called by session.getSecret() if the secret is in cache
     */
    async onSecretResolve(key: string, _session: Session<Grant>): Promise<string | null> {
        return this._cache.get(key) ?? null;
    }
}

// =============================================================================
// Helper Functions
// =============================================================================

/**
 * Get SecretsExtension from session
 */
export function getSecretsExtension(session: Session<Grant>): SecretsExtension | undefined {
    return session.getExtension<SecretsExtension>('secrets');
}

/**
 * Get secrets cache from session
 */
export function getSecretsCache(session: Session<Grant>): ReadonlyMap<string, string> {
    return getSecretsExtension(session)?.cache ?? new Map();
}
