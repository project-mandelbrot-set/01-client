/**
 * buildEnvSecure - Build a secure environment for command execution
 * 
 * This function implements the "secure by default" pattern:
 * - If exposedSecrets is provided, ONLY those secrets are added to env
 * - If exposedSecrets is undefined/empty, NO secrets are added
 * 
 * This prevents accidental leakage of secrets to child processes.
 */

import type { SecretResolver } from '@mset/secrets';

/**
 * Options for building a secure environment
 */
export interface BuildEnvSecureOptions {
    /** Base environment (defaults to process.env) */
    baseEnv?: NodeJS.ProcessEnv;
    /** Additional environment variables to include */
    additionalEnv?: Record<string, string>;
    /** 
     * Explicit list of secret names to expose.
     * ONLY these secrets will be added to the environment.
     * If undefined or empty, NO secrets are added.
     */
    exposedSecrets?: string[];
    /** Secret resolver for fetching secrets */
    secretResolver?: SecretResolver;
    /** Pre-resolved secrets map (legacy, prefer secretResolver) */
    secrets?: Map<string, string>;
}

/**
 * Result of building a secure environment
 */
export interface SecureEnvResult {
    /** The built environment object */
    env: NodeJS.ProcessEnv;
    /** List of secrets that were successfully exposed */
    exposedBy: string[];
    /** List of secrets that were requested but not found */
    missing: string[];
}

/**
 * Build a secure environment for command execution.
 * 
 * @example
 * ```typescript
 * // Only expose ANSIBLE_VAULT_PASSWORD
 * const { env } = await buildEnvSecure({
 *     exposedSecrets: ['ANSIBLE_VAULT_PASSWORD'],
 *     secretResolver: session.secrets,
 * });
 * fork('ansible-playbook', args, { env });
 * ```
 * 
 * @param options - Configuration for building the environment
 */
export async function buildEnvSecure(options: BuildEnvSecureOptions = {}): Promise<SecureEnvResult> {
    const baseEnv = options.baseEnv ?? { ...process.env };
    const additionalEnv = options.additionalEnv ?? {};
    const exposedSecrets = options.exposedSecrets ?? [];

    // Start with base + additional (no secrets yet)
    const env: NodeJS.ProcessEnv = { ...baseEnv, ...additionalEnv };

    const exposedBy: string[] = [];
    const missing: string[] = [];

    // If no secrets requested, return immediately (secure by default)
    if (exposedSecrets.length === 0) {
        return { env, exposedBy, missing };
    }

    // Resolve requested secrets
    for (const secretName of exposedSecrets) {
        let secretValue: string | undefined;

        // Try secretResolver first (preferred)
        if (options.secretResolver) {
            const resolved = await options.secretResolver.resolve(secretName);
            if (resolved) {
                secretValue = resolved.value;
            }
        }

        // Fall back to secrets map (legacy)
        if (!secretValue && options.secrets) {
            secretValue = options.secrets.get(secretName);
        }

        if (secretValue) {
            env[secretName] = secretValue;
            exposedBy.push(secretName);
        } else {
            missing.push(secretName);
            // Log a warning for missing secrets
            console.warn(`[buildEnvSecure] Warning: Secret '${secretName}' was requested but not found.`);
        }
    }

    return { env, exposedBy, missing };
}
