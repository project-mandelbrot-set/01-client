/**
 * CoreSecretsProvider - Core provider that encapsulates SecretsExtension
 * 
 * This is the reference implementation for the "core provider" pattern.
 * It returns a Provider<SecretsAPI> that wraps the SecretsExtension internally.
 * 
 * Client providers should use session.use(createCoreSecretsProvider(config)) instead of
 * accessing the SecretsExtension directly.
 * 
 * @example
 * // Client provider pattern:
 * const SecretsProvider = createCoreSecretsProvider({ provider: envProvider });
 * const secretsAPI = session.use(SecretsProvider);
 * const value = await secretsAPI.getSecret('API_KEY');
 */

import type { Grant, SecGrant } from '@mset/grants';
import { secGrant } from '@mset/grants';
import type { Session, Service } from '../../types.js';
import type { ISecretSource, SecretResolution } from '@mset/secrets';
import { SecretsExtension } from '../secrets/extension.js';
import { claimForExtension } from '../../helpers/claim.js';

// =============================================================================
// Secrets API (what the provider returns to consumers)
// =============================================================================

/**
 * API returned by CoreSecretsProvider.
 * This is what client providers see - NOT the extension.
 */
export interface SecretsAPI {
    /**
     * Resolve a secret value by key.
     * The key must have a corresponding SecGrant in the session.
     * @throws if secret not found
     */
    getSecret(key: string): Promise<string>;

    /**
     * Check if a secret exists without retrieving it.
     */
    hasSecret(key: string): Promise<boolean>;

    /**
     * Resolve multiple secrets at once.
     */
    getSecrets(keys: string[]): Promise<Map<string, string>>;

    /**
     * Get the resolution details (value + source).
     */
    getResolution(key: string): Promise<SecretResolution | null>;

    /**
     * Claim a secret grant and fork a new session with it.
     * Encapsulates fork() for secret grant claiming.
     * @param secretName - The secret to claim
     * @returns New session with SecGrant<S> added
     */
    claimSecret<S extends string>(secretName: S): Promise<Session<SecGrant<S>>>;
}

// =============================================================================
// Core Provider Configuration
// =============================================================================

/**
 * Configuration for CoreSecretsProvider
 */
export interface CoreSecretsProviderConfig {
    /**
     * The secret provider (or chain) to use for resolution.
     */
    provider: ISecretSource;
}

// =============================================================================
// CoreSecretsProvider Factory
// =============================================================================

/**
 * Create a secrets provider with the given configuration.
 * 
 * This is the stateful provider pattern: the factory captures config
 * and returns a Provider function.
 * 
 * @example
 * import { createCoreSecretsProvider } from '@mset/service-core';
 * import { EnvSecretSource } from '@mset/secrets';
 * 
 * const SecretsProvider = createCoreSecretsProvider({
 *     provider: new EnvSecretSource(),
 * });
 * 
 * // In client code:
 * const api = session.use(SecretsProvider);
 * const value = await api.getSecret('API_KEY');
 */
export function createCoreSecretsProvider(
    config: CoreSecretsProviderConfig
): Service<SecretsAPI> {
    // Named function for audit purposes
    return function CoreSecretsProvider<G extends Grant>(session: Session<G>): SecretsAPI {
        // Register extension if not already present
        const existingExt = session.getExtension<SecretsExtension>('secrets');
        if (!existingExt) {
            session.extend(new SecretsExtension(config.provider));
        }

        // Get the extension (now guaranteed to exist)
        const ext = session.getExtension<SecretsExtension>('secrets')!;
        const secretProvider = config.provider;

        // Return the API that wraps the extension's functionality
        return {
            async getSecret(key: string): Promise<string> {
                // Delegate to session's getSecret which respects grants
                return session.getSecret(key as any);
            },

            async hasSecret(key: string): Promise<boolean> {
                return secretProvider.exists(key);
            },

            async getSecrets(keys: string[]): Promise<Map<string, string>> {
                const results = new Map<string, string>();
                for (const key of keys) {
                    try {
                        const value = await session.getSecret(key as any);
                        results.set(key, value);
                    } catch {
                        // Skip failures
                    }
                }
                return results;
            },

            async getResolution(key: string): Promise<SecretResolution | null> {
                return secretProvider.resolve(key);
            },

            async claimSecret<S extends string>(secretName: S): Promise<Session<SecGrant<S>>> {
                const grant = secGrant(secretName);
                const claim = await claimForExtension(session, grant, 'CoreSecretsProvider');
                // CAST: session.fork returns Session<G | SecGrant<S>> but we expose as Session<SecGrant<S>>
                // since the caller only cares about the new grant, not preserving parent's type
                return session.fork({ add: [claim] }) as unknown as Session<SecGrant<S>>;
            },
        };
    };
}

/**
 * @deprecated Use createCoreSecretsProvider() factory instead.
 * This alias is kept for backward compatibility during migration.
 */
export const CoreSecretsProvider = createCoreSecretsProvider;
