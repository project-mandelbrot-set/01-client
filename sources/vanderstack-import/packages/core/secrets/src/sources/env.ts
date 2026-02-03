/**
 * EnvSecretSource - Resolves secrets from environment variables
 */

import type { ISecretSource, SecretResolution } from '../types.js';

/**
 * Secret provider that reads from process.env.
 * 
 * This is the most common provider for production use.
 */
export class EnvSecretSource implements ISecretSource {
    readonly name = 'env';

    async resolve(key: string): Promise<SecretResolution | null> {
        const value = process.env[key];
        if (value === undefined) {
            return null;
        }
        return {
            value,
            source: 'env',
        };
    }

    async exists(key: string): Promise<boolean> {
        return process.env[key] !== undefined;
    }

    async resolveMany(keys: string[]): Promise<Map<string, SecretResolution | null>> {
        const results = new Map<string, SecretResolution | null>();
        for (const key of keys) {
            results.set(key, await this.resolve(key));
        }
        return results;
    }
}
