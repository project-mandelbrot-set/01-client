/**
 * ProfileService Tests
 * 
 * ProfileService enables batch provider attachment with full type safety.
 * 
 * Use cases:
 * - Apply a collection of providers in one call
 * - Define reusable "profiles" (e.g., AdminProfile, DevProfile)
 * - Maintain type safety across the merged API
 */

import { describe, it, expect, expectTypeOf } from 'vitest';
import { type Grant, secGrant } from '@mset/grants';
import { mset, type SessionKernel, type SessionPlugin } from '../src/kernel/index.js';
import { ProfileService, type ProfileAPI, type MergeProfileAPIs } from '../src/services/profile/index.js';
import { ClaimService, type ClaimAPI } from '../src/services/claim/index.js';
import { SessionFacade, type SessionFacadeAPI } from '../src/services/session/index.js';

// =============================================================================
// Test Providers (for testing profile merging)
// =============================================================================

interface ProviderA_API {
    methodA(): string;
}

const ProviderA: SessionPlugin<Grant, ProviderA_API> = {
    name: 'ProviderA',
    getAPIShape: () => ({ methodA: () => 'stub' }),
    attach: () => ({ methodA: () => 'Hello from A' }),
};

interface ProviderB_API {
    methodB(): number;
}

const ProviderB: SessionPlugin<Grant, ProviderB_API> = {
    name: 'ProviderB',
    getAPIShape: () => ({ methodB: () => 0 }),
    attach: () => ({ methodB: () => 42 }),
};

interface ProviderC_API {
    methodC(): boolean;
}

const ProviderC: SessionPlugin<Grant, ProviderC_API> = {
    name: 'ProviderC',
    getAPIShape: () => ({ methodC: () => false }),
    attach: () => ({ methodC: () => true }),
};

// =============================================================================
// Tests
// =============================================================================

describe('ProfileService', () => {
    describe('useProfile()', () => {
        it('should apply a single provider', () => {
            const chain = mset();
            const profile = [ProviderA] as const;

            const result = chain.useProfile(profile);

            expect(result.methodA).toBeDefined();
            expect(result.methodA()).toBe('Hello from A');
        });

        it('should apply multiple providers', () => {
            const chain = mset();
            const profile = [ProviderA, ProviderB, ProviderC] as const;

            const result = chain.useProfile(profile);

            expect(result.methodA()).toBe('Hello from A');
            expect(result.methodB()).toBe(42);
            expect(result.methodC()).toBe(true);
        });

        it('should preserve kernel methods after applying profile', () => {
            const chain = mset();
            const profile = [ProviderA] as const;

            const result = chain.useProfile(profile);

            // Kernel methods should still exist
            expect(result.use).toBeDefined();
            expect(result.getSession).toBeDefined();
        });

        it('should work with empty profile', () => {
            const chain = mset();
            const emptyProfile = [] as const;

            const result = chain.useProfile(emptyProfile);

            // Should return kernel unchanged
            expect(result.use).toBeDefined();
            expect(result.getSession).toBeDefined();
        });

        it('should be chainable with other providers', () => {
            const chain = mset();
            const profile = [ProviderA] as const;

            const result = chain
                .useProfile(profile)
                .use(ProviderB);

            expect(result.methodA()).toBe('Hello from A');
            expect(result.methodB()).toBe(42);
        });
    });

    describe('type safety', () => {
        it('should merge types correctly for single provider', () => {
            type Profile = readonly [typeof ProviderA];
            type Merged = MergeProfileAPIs<Profile>;

            // Should be ProviderA_API
            expectTypeOf<Merged>().toMatchTypeOf<ProviderA_API>();
        });

        it('should merge types correctly for multiple providers', () => {
            type Profile = readonly [typeof ProviderA, typeof ProviderB, typeof ProviderC];
            type Merged = MergeProfileAPIs<Profile>;

            // Should be ProviderA_API & ProviderB_API & ProviderC_API
            expectTypeOf<Merged>().toMatchTypeOf<ProviderA_API>();
            expectTypeOf<Merged>().toMatchTypeOf<ProviderB_API>();
            expectTypeOf<Merged>().toMatchTypeOf<ProviderC_API>();
        });

        it('should return unknown for empty profile', () => {
            type Profile = readonly [];
            type Merged = MergeProfileAPIs<Profile>;

            // For empty profile, result is unknown (no APIs added)
            expectTypeOf<Merged>().toEqualTypeOf<unknown>();
        });
    });

    describe('provider integration', () => {
        it('should be auto-used by mset()', () => {
            const chain = mset();

            // useProfile should be available directly
            expect(chain.useProfile).toBeDefined();
        });

        it('should work with real providers like ClaimService', () => {
            const chain = mset();
            // Note: ClaimService and SessionFacade are already auto-used by mset()
            // This tests that useProfile can apply additional providers
            const profile = [ProviderA, ProviderB] as const;

            const result = chain.useProfile(profile);

            // Should have methods from profile
            expect(result.methodA()).toBe('Hello from A');
            expect(result.methodB()).toBe(42);
            // Should still have methods from auto-used providers
            expect(result.claim).toBeDefined();
            expect(result.getSession).toBeDefined();
        });
    });

    describe('real-world usage patterns', () => {
        it('should support named profile definitions', () => {
            // Define reusable profiles
            const TestingProfile = [ProviderA, ProviderB] as const;
            const MinimalProfile = [ProviderA] as const;

            const testChain = mset().useProfile(TestingProfile);
            const minimalChain = mset().useProfile(MinimalProfile);

            expect(testChain.methodA).toBeDefined();
            expect(testChain.methodB).toBeDefined();
            expect(minimalChain.methodA).toBeDefined();
            // @ts-expect-error - methodB should not exist on minimal chain
            expect(minimalChain.methodB).toBeUndefined();
        });
    });
});
