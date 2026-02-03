/**
 * @mset/secrets - Secret Provider Types
 */

/**
 * Result of resolving a secret
 */
export interface SecretResolution {
    /** The secret value */
    value: string;
    /** Where this secret came from (e.g., 'env', 'vault', 'literal') */
    source: string;
}

/**
 * A provider that can resolve secrets from a specific backend.
 * 
 * Providers are stateless and should be safe to share across sessions.
 */
export interface ISecretSource {
    /** Name of this provider (for debugging/logging) */
    readonly name: string;

    /**
     * Resolve a secret by key.
     * Returns null if the secret is not found in this provider.
     */
    resolve(key: string): Promise<SecretResolution | null>;

    /**
     * Resolve multiple secrets at once.
     * Default implementation calls resolve() for each key.
     */
    resolveMany?(keys: string[]): Promise<Map<string, SecretResolution | null>>;

    /**
     * Check if a secret exists without retrieving it.
     */
    exists(key: string): Promise<boolean>;
}

/**
 * A chain of secret providers that tries each in order.
 */
export interface ISecretSourceChain extends ISecretSource {
    /**
     * Add a provider to the end of the chain.
     */
    addProvider(provider: ISecretSource): void;

    /**
     * Get all providers in the chain.
     */
    getProviders(): readonly ISecretSource[];
}
