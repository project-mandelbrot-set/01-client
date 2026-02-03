/**
 * Tests for FlatteningService
 * 
 * Critical: These tests demonstrate that FlatteningService works with
 * BOTH AutoNamespaceService and StrategyNamespaceService, proving
 * the loose coupling of the Monad-Adapter architecture.
 */

import { describe, it, expect } from 'vitest';
import { createKernel } from '../src/kernel/index.js';
import { AutoNamespaceService } from '../src/services/namespace/auto-namespace-service.js';
import { StrategyNamespaceService } from '../src/services/namespace/strategy-namespace-service.js';
import { FlatteningService } from '../src/services/namespace/flattening-service.js';
import type { SessionPlugin } from '../src/core/kernel-exports.js';
import type { Grant } from '@mset/grants';

// =============================================================================
// Test Providers
// =============================================================================

interface ProviderAAPI {
    uniqueToA(): string;
    sharedMethod(): string;
}

const ProviderA: SessionPlugin<Grant, ProviderAAPI> = {
    name: 'ProviderA',
    attach(): ProviderAAPI {
        return {
            uniqueToA: () => 'uniqueA',
            sharedMethod: () => 'sharedFromA',
        };
    },
};

interface ProviderBAPI {
    uniqueToB(): string;
    sharedMethod(): string;
}

const ProviderB: SessionPlugin<Grant, ProviderBAPI> = {
    name: 'ProviderB',
    attach(): ProviderBAPI {
        return {
            uniqueToB: () => 'uniqueB',
            sharedMethod: () => 'sharedFromB',
        };
    },
};

interface ProviderCAPI {
    uniqueToC(): string;
}

const ProviderC: SessionPlugin<Grant, ProviderCAPI> = {
    name: 'ProviderC',
    attach(): ProviderCAPI {
        return {
            uniqueToC: () => 'uniqueC',
        };
    },
};

// =============================================================================
// Tests
// =============================================================================

describe('FlatteningService', () => {
    describe('with AutoNamespaceService', () => {
        it('should promote unique methods to top level', () => {
            const chain = createKernel()
                .evolve(AutoNamespaceService)
                .use(ProviderA)
                .use(ProviderB)
                .evolve(FlatteningService);

            // Unique methods should be at top level
            expect((chain as any).uniqueToA()).toBe('uniqueA');
            expect((chain as any).uniqueToB()).toBe('uniqueB');
        });

        it('should keep colliding methods namespaced', () => {
            const chain = createKernel()
                .evolve(AutoNamespaceService)
                .use(ProviderA)
                .use(ProviderB)
                .evolve(FlatteningService);

            // sharedMethod exists in both, should be namespaced
            expect((chain as any).sharedMethod).toBeUndefined();
            expect((chain as any).ProviderA.sharedMethod()).toBe('sharedFromA');
            expect((chain as any).ProviderB.sharedMethod()).toBe('sharedFromB');
        });

        it('should handle providers with only unique methods', () => {
            const chain = createKernel()
                .evolve(AutoNamespaceService)
                .use(ProviderC)
                .evolve(FlatteningService);

            // All methods unique, all promoted
            expect((chain as any).uniqueToC()).toBe('uniqueC');
            // No namespace needed if all methods promoted
        });
    });

    describe('with StrategyNamespaceService', () => {
        it('should promote unique methods to top level', () => {
            const chain = createKernel()
                .evolve(StrategyNamespaceService)
                .use(ProviderA, { namespace: 'alpha' })
                .use(ProviderB, { namespace: 'beta' })
                .evolve(FlatteningService);

            // Unique methods should be at top level
            expect((chain as any).uniqueToA()).toBe('uniqueA');
            expect((chain as any).uniqueToB()).toBe('uniqueB');
        });

        it('should keep colliding methods namespaced with custom keys', () => {
            const chain = createKernel()
                .evolve(StrategyNamespaceService)
                .use(ProviderA, { namespace: 'alpha' })
                .use(ProviderB, { namespace: 'beta' })
                .evolve(FlatteningService);

            // sharedMethod exists in both, should be under custom namespaces
            expect((chain as any).sharedMethod).toBeUndefined();
            expect((chain as any).alpha.sharedMethod()).toBe('sharedFromA');
            expect((chain as any).beta.sharedMethod()).toBe('sharedFromB');
        });
    });

    describe('interchangeability demonstration', () => {
        it('should produce equivalent results from both namespace providers', () => {
            // Path A: AutoNamespaceService
            const chainA = createKernel()
                .evolve(AutoNamespaceService)
                .use(ProviderA)
                .use(ProviderB)
                .evolve(FlatteningService);

            // Path B: StrategyNamespaceService (with matching names)
            const chainB = createKernel()
                .evolve(StrategyNamespaceService)
                .use(ProviderA, { namespace: 'ProviderA' })
                .use(ProviderB, { namespace: 'ProviderB' })
                .evolve(FlatteningService);

            // Both should have same behavior
            expect((chainA as any).uniqueToA()).toBe((chainB as any).uniqueToA());
            expect((chainA as any).uniqueToB()).toBe((chainB as any).uniqueToB());
            expect((chainA as any).ProviderA.sharedMethod()).toBe((chainB as any).ProviderA.sharedMethod());
            expect((chainA as any).ProviderB.sharedMethod()).toBe((chainB as any).ProviderB.sharedMethod());
        });
    });

    describe('edge cases', () => {
        it('should handle empty namespaces', () => {
            const chain = createKernel()
                .evolve(AutoNamespaceService)
                .evolve(FlatteningService);

            expect(chain).toBeDefined();
            expect(typeof chain.getSession).toBe('function');
        });

        it('should handle single provider (all methods unique)', () => {
            const chain = createKernel()
                .evolve(AutoNamespaceService)
                .use(ProviderA)
                .evolve(FlatteningService);

            // All methods are unique when only one provider
            expect((chain as any).uniqueToA()).toBe('uniqueA');
            expect((chain as any).sharedMethod()).toBe('sharedFromA');
        });

        it('should preserve session access', () => {
            const chain = createKernel()
                .evolve(AutoNamespaceService)
                .use(ProviderA)
                .evolve(FlatteningService);

            const session = chain.getSession();
            expect(session).toBeDefined();
        });
    });
});
