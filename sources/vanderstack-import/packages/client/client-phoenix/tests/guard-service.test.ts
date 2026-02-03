/**
 * GuardService Tests
 * 
 * GuardService provides runtime type narrowing:
 * - requireCapability() - Throws if missing, returns narrowed type
 * - requireSecret() - Throws if missing, returns narrowed type
 * - guardHasCapability() - Boolean check
 * - guardHasSecret() - Boolean check
 * - assertCapability() - Throws if missing without type narrowing
 */

import { describe, it, expect } from 'vitest';
import { mset, GuardService } from '../src/kernel/index.js';

describe('GuardService', () => {
    describe('requireCapability()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.requireCapability).toBeDefined();
            expect(typeof chain.requireCapability).toBe('function');
        });

        it('should return kernel when capability exists', () => {
            const chain = mset(); // has mode:trace by default

            const narrowed = chain.requireCapability('mode:trace');

            expect(narrowed).toBeDefined();
            expect(narrowed.getSession).toBeDefined();
        });

        it('should throw when capability is missing', () => {
            const chain = mset(); // has mode:trace

            expect(() => chain.requireCapability('mode:real')).toThrow('Required capability not present');
        });
    });

    describe('requireSecret()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.requireSecret).toBeDefined();
            expect(typeof chain.requireSecret).toBe('function');
        });

        // Note: requireSecret is now async (from SecretService)
        // and throws if secret is not found/configured
        it('should throw when secret is missing', async () => {
            const chain = mset();

            await expect(chain.requireSecret('SSH_KEY')).rejects.toThrow('Required secret');
        });
    });

    describe('guardHasCapability()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.guardHasCapability).toBeDefined();
            expect(typeof chain.guardHasCapability).toBe('function');
        });

        it('should return true when capability exists', () => {
            const chain = mset();

            expect(chain.guardHasCapability('mode:trace')).toBe(true);
        });

        it('should return false when capability is missing', () => {
            const chain = mset();

            expect(chain.guardHasCapability('mode:real')).toBe(false);
        });
    });

    describe('guardHasSecret()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.guardHasSecret).toBeDefined();
            expect(typeof chain.guardHasSecret).toBe('function');
        });

        it('should return false when no secrets granted', () => {
            const chain = mset();

            expect(chain.guardHasSecret('SSH_KEY')).toBe(false);
        });
    });

    describe('assertCapability()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.assertCapability).toBeDefined();
            expect(typeof chain.assertCapability).toBe('function');
        });

        it('should not throw when capability exists', () => {
            const chain = mset();

            expect(() => chain.assertCapability('mode:trace')).not.toThrow();
        });

        it('should throw when capability is missing', () => {
            const chain = mset();

            expect(() => chain.assertCapability('mode:real')).toThrow('Assertion failed');
        });

        it('should use custom message when provided', () => {
            const chain = mset();

            expect(() => chain.assertCapability('mode:real', 'Custom error message'))
                .toThrow('Custom error message');
        });
    });

    describe('provider integration', () => {
        it('should be auto-used by mset()', () => {
            const chain = mset();

            expect(chain.requireCapability).toBeDefined();
            expect(chain.requireSecret).toBeDefined();
            expect(chain.guardHasCapability).toBeDefined();
            expect(chain.guardHasSecret).toBeDefined();
            expect(chain.assertCapability).toBeDefined();
        });

        it('should be usable via explicit use()', () => {
            const chain = mset().use(GuardService);

            expect(chain.requireCapability).toBeDefined();
        });
    });
});
