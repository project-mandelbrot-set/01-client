/**
 * @mset/secrets - SecretResolver Factory Functions
 * 
 * Create SecretResolver instances from various sources.
 */

import type { ISecretSource } from './types.js';
import type { SecretResolver, ResolvedSecret } from './resolver.js';

/**
 * Create a SecretResolver from an ISecretSource.
 * This bridges the existing provider system with the new resolver interface.
 */
export function createResolverFromProvider(provider: ISecretSource): SecretResolver {
    return {
        async resolve(name: string): Promise<ResolvedSecret | undefined> {
            const result = await provider.resolve(name);
            if (!result) return undefined;

            return {
                value: result.value,
                source: result.source,
                resolvedAt: new Date(),
            };
        },

        async resolveMany(names: string[]): Promise<Map<string, ResolvedSecret>> {
            const results = new Map<string, ResolvedSecret>();

            // Use provider's resolveMany if available
            if (provider.resolveMany) {
                const providerResults = await provider.resolveMany(names);
                for (const [name, result] of providerResults) {
                    if (result) {
                        results.set(name, {
                            value: result.value,
                            source: result.source,
                            resolvedAt: new Date(),
                        });
                    }
                }
            } else {
                // Fallback to individual resolution
                await Promise.all(names.map(async (name) => {
                    const result = await this.resolve(name);
                    if (result) {
                        results.set(name, result);
                    }
                }));
            }

            return results;
        },

        async exists(name: string): Promise<boolean> {
            return provider.exists(name);
        }
    };
}

/**
 * Create a SecretResolver from a pre-resolved Map.
 * Useful for backwards compatibility with existing Map<string, string> patterns.
 */
export function createResolverFromMap(
    secrets: Map<string, string>,
    source: string = 'map'
): SecretResolver {
    return {
        async resolve(name: string): Promise<ResolvedSecret | undefined> {
            const value = secrets.get(name);
            if (value === undefined) return undefined;

            return {
                value,
                source,
                resolvedAt: new Date(),
            };
        },

        async resolveMany(names: string[]): Promise<Map<string, ResolvedSecret>> {
            const results = new Map<string, ResolvedSecret>();

            for (const name of names) {
                const value = secrets.get(name);
                if (value !== undefined) {
                    results.set(name, {
                        value,
                        source,
                        resolvedAt: new Date(),
                    });
                }
            }

            return results;
        },

        async exists(name: string): Promise<boolean> {
            return secrets.has(name);
        }
    };
}

/**
 * Create a SecretResolver that chains multiple resolvers.
 * Tries each resolver in order until one returns a value.
 */
export function chainResolvers(...resolvers: SecretResolver[]): SecretResolver {
    return {
        async resolve(name: string): Promise<ResolvedSecret | undefined> {
            for (const resolver of resolvers) {
                const result = await resolver.resolve(name);
                if (result) return result;
            }
            return undefined;
        },

        async resolveMany(names: string[]): Promise<Map<string, ResolvedSecret>> {
            const results = new Map<string, ResolvedSecret>();
            const remaining = new Set(names);

            for (const resolver of resolvers) {
                if (remaining.size === 0) break;

                const partialResults = await resolver.resolveMany([...remaining]);
                for (const [name, result] of partialResults) {
                    results.set(name, result);
                    remaining.delete(name);
                }
            }

            return results;
        },

        async exists(name: string): Promise<boolean> {
            for (const resolver of resolvers) {
                if (await resolver.exists(name)) return true;
            }
            return false;
        }
    };
}
