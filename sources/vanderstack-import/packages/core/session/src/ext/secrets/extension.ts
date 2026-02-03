/**
 * SecretsExtension - Session extension for secret resolution
 * 
 * This extension bridges the session system with the secrets system.
 * It allows sessions to resolve secrets using a configured provider chain.
 * 
 * @example
 * import { SecretsExtension } from '@mset/session/secrets';
 * import { SecretSourceChain } from '@mset/secrets';
 * 
 * const chain = new SecretSourceChain();
 * const session = createSession()
 *     .extend(new SecretsExtension(chain));
 * 
 * const secret = await session.getSecret('API_KEY');
 */

import type { Session, DomainExtension } from '../../types.js';
import type { Grant } from '@mset/grants';
import type { ISecretSource } from '@mset/secrets';

/**
 * SecretsExtension implementation.
 * Delegates secret resolution to a SecretSource (or chain).
 */
export class SecretsExtension implements DomainExtension {
    readonly name = 'secrets';

    constructor(private readonly provider: ISecretSource) { }

    /**
     * Resolve a secret using the configured provider.
     */
    async onSecretResolve(key: string, session: Session<Grant>): Promise<string | null> {
        try {
            const resolution = await this.provider.resolve(key);
            return resolution?.value ?? null;
        } catch (error) {
            // If provider throws (e.g. not found), return null to let other extensions try
            return null;
        }
    }
}

/**
 * Factory function for creating a SecretsExtension
 */
export function createSecretsExtension(provider: ISecretSource): SecretsExtension {
    return new SecretsExtension(provider);
}
