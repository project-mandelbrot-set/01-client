/**
 * Key Resolution - Convention-based SSH key lookup
 * 
 * Resolves SSH keys from vault using naming conventions.
 * Extracted from FluentChainBuilder to keep secrets logic in secrets package.
 * 
 * @example
 * ```typescript
 * import { resolveKeyByConvention } from '@mset/secrets';
 * 
 * const keyName = resolveKeyByConvention(vault, 'proxmox-1');
 * // Tries: PROXMOX_1_SSH_KEY, SSH_KEY_PROXMOX_1, PROXMOX_1_PRIVATE_KEY, FLEET_SSH_PRIVATE_KEY
 * ```
 */

import type { ISecretSource } from './types.js';
import { VaultSecretSource } from './sources/vault.js';

/**
 * Default SSH key naming conventions.
 * {HOST} is replaced with the normalized hostname (e.g., proxmox-1 -> PROXMOX_1)
 */
export const DEFAULT_KEY_CONVENTIONS = [
    '{HOST}_SSH_KEY',
    'SSH_KEY_{HOST}',
    '{HOST}_PRIVATE_KEY',
    'FLEET_SSH_PRIVATE_KEY',
] as const;

/**
 * Options for key resolution
 */
export interface KeyResolutionOptions {
    /** Patterns to try. Use {HOST} as placeholder. */
    conventions?: string[] | ((host: string) => string[]);
}

/**
 * Normalize a hostname for key lookup.
 * 
 * @example
 * normalizeHostForKey('proxmox-1') // 'PROXMOX_1'
 * normalizeHostForKey('web.server.com') // 'WEB_SERVER_COM'
 */
export function normalizeHostForKey(host: string): string {
    return host.toUpperCase().replace(/-/g, '_').replace(/\./g, '_');
}

/**
 * Resolve an SSH key from a vault using convention-based naming.
 * 
 * Tries each pattern in order, returning the first key that exists in the vault.
 * Returns undefined if no matching key is found.
 * 
 * @param provider - The secret provider (usually VaultSecretSource)
 * @param host - The SSH target host
 * @param options - Resolution options
 * @returns The key name if found, undefined otherwise
 * 
 * @example
 * const keyName = resolveKeyByConvention(vault, 'proxmox-1');
 * if (keyName) {
 *     const key = await vault.resolve(keyName);
 * }
 */
export function resolveKeyByConvention(
    provider: ISecretSource,
    host: string,
    options?: KeyResolutionOptions
): string | undefined {
    const normalizedHost = normalizeHostForKey(host);

    // Get patterns from options or use defaults
    const conventions = options?.conventions;
    let patterns: string[];

    if (typeof conventions === 'function') {
        patterns = conventions(host);
    } else if (Array.isArray(conventions)) {
        patterns = conventions;
    } else {
        patterns = [...DEFAULT_KEY_CONVENTIONS];
    }

    // Expand patterns and check vault
    for (const pattern of patterns) {
        const keyName = pattern.replace('{HOST}', normalizedHost);

        // Check if key exists in vault (via provider's listKeys if available)
        if (provider instanceof VaultSecretSource) {
            const availableKeys = provider.listKeys();
            if (availableKeys.includes(keyName)) {
                return keyName;
            }
        }
    }

    return undefined;
}
