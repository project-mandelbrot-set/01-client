/**
 * SatchelSecretSource - Bridge encrypted satchels to secret chain
 * 
 * Allows unlocked Satchel instances to be used in SecretSourceChain.
 */

import type { ISecretSource, SecretResolution } from '../types.js';

/**
 * Interface for Satchel-like objects.
 * This avoids a hard dependency on @mset/provider-satchel.
 */
export interface ISatchelLike {
    get(key: string): string | undefined;
    has(key: string): boolean;
    keys(): string[];
}

/**
 * A secret provider that wraps an unlocked Satchel.
 * 
 * @example
 * import { Satchel, SatchelProvider } from '@mset/provider-satchel';
 * import { createSecretChain, SatchelSecretSource, EnvSecretSource } from '@mset/secrets';
 * 
 * // Load and unlock satchel
 * const satchel = await Satchel.unlock(encryptedData, 'passphrase');
 * 
 * // Create chain with satchel as highest priority
 * const chain = createSecretChain([
 *     new SatchelSecretSource(satchel),
 *     new EnvSecretSource(),
 * ]);
 * 
 * // Resolve secrets - tries satchel first, then env
 * const secret = await chain.resolve('SSH_KEY');
 */
export class SatchelSecretSource implements ISecretSource {
    readonly name = 'satchel';
    private readonly satchel: ISatchelLike;

    constructor(satchel: ISatchelLike) {
        this.satchel = satchel;
    }

    async resolve(key: string): Promise<SecretResolution | null> {
        const value = this.satchel.get(key);
        if (value === undefined) {
            return null;
        }
        return {
            value,
            source: 'satchel',
        };
    }

    async exists(key: string): Promise<boolean> {
        return this.satchel.has(key);
    }

    async resolveMany(keys: string[]): Promise<Map<string, SecretResolution | null>> {
        const results = new Map<string, SecretResolution | null>();
        for (const key of keys) {
            results.set(key, await this.resolve(key));
        }
        return results;
    }

    /**
     * Get all keys available in this satchel.
     */
    getKeys(): string[] {
        return this.satchel.keys();
    }
}
