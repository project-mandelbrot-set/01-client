/**
 * LiteralSecretSource - In-memory secret storage
 */

import type { ISecretSource, SecretResolution } from '../types.js';

/**
 * Secret provider that stores secrets in memory.
 * 
 * Useful for:
 * - Testing
 * - Passing secrets programmatically
 * - Overriding secrets at runtime
 */
export class LiteralSecretSource implements ISecretSource {
    readonly name = 'literal';
    private secrets: Map<string, string>;

    constructor(secrets: Record<string, string> = {}) {
        this.secrets = new Map(Object.entries(secrets));
    }

    async resolve(key: string): Promise<SecretResolution | null> {
        const value = this.secrets.get(key);
        if (value === undefined) {
            return null;
        }
        return {
            value,
            source: 'literal',
        };
    }

    async exists(key: string): Promise<boolean> {
        return this.secrets.has(key);
    }

    async resolveMany(keys: string[]): Promise<Map<string, SecretResolution | null>> {
        const results = new Map<string, SecretResolution | null>();
        for (const key of keys) {
            results.set(key, await this.resolve(key));
        }
        return results;
    }

    /**
     * Add or update a secret.
     */
    set(key: string, value: string): void {
        this.secrets.set(key, value);
    }

    /**
     * Remove a secret.
     */
    delete(key: string): boolean {
        return this.secrets.delete(key);
    }

    /**
     * Clear all secrets.
     */
    clear(): void {
        this.secrets.clear();
    }
}
