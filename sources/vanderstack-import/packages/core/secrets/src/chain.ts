/**
 * SecretSourceChain - Prioritized secret resolution
 */

import type { ISecretSource, ISecretSourceChain, SecretResolution } from './types.js';

/**
 * A chain of secret providers that tries each in order.
 * 
 * The first provider that returns a non-null result wins.
 * 
 * @example
 * const chain = new SecretSourceChain([
 *     new EnvSecretSource(),
 *     new LiteralSecretSource({ FALLBACK_KEY: 'default' }),
 * ]);
 * 
 * // Tries env first, then literal
 * const secret = await chain.resolve('API_KEY');
 */
export class SecretSourceChain implements ISecretSourceChain {
    readonly name = 'chain';
    private providers: ISecretSource[] = [];

    constructor(providers: ISecretSource[] = []) {
        this.providers = [...providers];
    }

    /**
     * Add a provider to the end of the chain (lowest priority).
     */
    addProvider(provider: ISecretSource): void {
        this.providers.push(provider);
    }

    /**
     * Add a provider to the start of the chain (highest priority).
     */
    prependProvider(provider: ISecretSource): void {
        this.providers.unshift(provider);
    }

    /**
     * Get all providers in the chain.
     */
    getProviders(): readonly ISecretSource[] {
        return [...this.providers];
    }

    /**
     * Resolve a secret, trying each provider in order.
     */
    async resolve(key: string): Promise<SecretResolution | null> {
        for (const provider of this.providers) {
            const result = await provider.resolve(key);
            if (result !== null) {
                return result;
            }
        }
        return null;
    }

    /**
     * Check if a secret exists in any provider.
     */
    async exists(key: string): Promise<boolean> {
        for (const provider of this.providers) {
            if (await provider.exists(key)) {
                return true;
            }
        }
        return false;
    }

    /**
     * Resolve multiple secrets at once.
     */
    async resolveMany(keys: string[]): Promise<Map<string, SecretResolution | null>> {
        const results = new Map<string, SecretResolution | null>();
        for (const key of keys) {
            results.set(key, await this.resolve(key));
        }
        return results;
    }
}

/**
 * Create a secret provider chain with the given providers.
 * Convenience function for cleaner API.
 */
export function createSecretChain(providers: ISecretSource[] = []): SecretSourceChain {
    return new SecretSourceChain(providers);
}

// Default chain singleton
let defaultChain: SecretSourceChain | null = null;

/**
 * Get the default secret chain.
 * Creates one with EnvSecretSource if not already set.
 */
export function getDefaultSecretChain(): SecretSourceChain {
    if (!defaultChain) {
        // Lazy import to avoid circular deps
        const { EnvSecretSource } = require('./sources/env.js');
        defaultChain = new SecretSourceChain([new EnvSecretSource()]);
    }
    return defaultChain;
}

/**
 * Set the default secret chain.
 */
export function setDefaultSecretChain(chain: SecretSourceChain): void {
    defaultChain = chain;
}

/**
 * Reset the default secret chain (for testing).
 */
export function resetDefaultSecretChain(): void {
    defaultChain = null;
}
