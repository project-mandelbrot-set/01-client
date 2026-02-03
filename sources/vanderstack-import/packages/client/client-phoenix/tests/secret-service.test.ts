/**
 * SecretService Tests
 * 
 * SecretService provides type-safe secret resolution:
 * - resolveSecret() - Resolve a secret, returns string or null
 * - requireSecret() - Require a secret, throws if missing
 * - claimSecret() - Claim a secret grant and fork new kernel
 * - hasSecretGrant() - Check if secret grant exists
 */

import { describe, it, expect } from 'vitest';
import { mset, SecretService } from '../src/kernel/index.js';

describe('SecretService', () => {
    describe('resolveSecret()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.resolveSecret).toBeDefined();
            expect(typeof chain.resolveSecret).toBe('function');
        });

        it('should return null for unconfigured secrets', async () => {
            const chain = mset();

            const result = await chain.resolveSecret('NONEXISTENT_KEY');

            expect(result).toBeNull();
        });
    });

    describe('requireSecret()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.requireSecret).toBeDefined();
            expect(typeof chain.requireSecret).toBe('function');
        });

        it('should throw for unconfigured secrets', async () => {
            const chain = mset();

            await expect(chain.requireSecret('NONEXISTENT_KEY'))
                .rejects.toThrow("Required secret 'NONEXISTENT_KEY' not found");
        });
    });

    describe('claimSecret()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.claimSecret).toBeDefined();
            expect(typeof chain.claimSecret).toBe('function');
        });

        it('should return new kernel with SecGrant', async () => {
            const chain = mset();

            const withSecret = await chain.claimSecret('SSH_KEY');

            expect(withSecret).toBeDefined();
            expect(withSecret.getSession).toBeDefined();
        });
    });

    describe('hasSecretGrant()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.hasSecretGrant).toBeDefined();
            expect(typeof chain.hasSecretGrant).toBe('function');
        });

        it('should return false for unclaimed secrets', () => {
            const chain = mset();

            expect(chain.hasSecretGrant('SSH_KEY')).toBe(false);
        });

        it('should return true after claiming secret', async () => {
            const chain = mset();

            const withSecret = await chain.claimSecret('SSH_KEY');
            // Re-attach SecretService to access hasSecretGrant
            const withProvider = withSecret.use(SecretService);

            expect(withProvider.hasSecretGrant('SSH_KEY')).toBe(true);
        });
    });

    describe('provider integration', () => {
        it('should be auto-used by mset()', () => {
            const chain = mset();

            expect(chain.resolveSecret).toBeDefined();
            expect(chain.requireSecret).toBeDefined();
            expect(chain.claimSecret).toBeDefined();
            expect(chain.hasSecretGrant).toBeDefined();
        });

        it('should be usable via explicit use()', () => {
            const chain = mset().use(SecretService);

            expect(chain.resolveSecret).toBeDefined();
        });
    });
});
