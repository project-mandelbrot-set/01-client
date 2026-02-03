/**
 * Tests for AutoNamespaceService
 * 
 * RED tests first, then GREEN implementation.
 */

import { describe, it, expect } from 'vitest';
import { createKernel } from '../src/kernel/index.js';
import { AutoNamespaceService } from '../src/services/namespace/auto-namespace-service.js';
import type { SessionKernel, SessionPlugin } from '../src/core/kernel-exports.js';
import type { Grant } from '@mset/grants';

// =============================================================================
// Test Providers
// =============================================================================

interface TestProviderAAPI {
    methodA(): string;
    sharedMethod(): string;
}

const TestProviderA: SessionPlugin<Grant, TestProviderAAPI> = {
    name: 'TestProviderA',
    attach(): TestProviderAAPI {
        return {
            methodA: () => 'fromA',
            sharedMethod: () => 'sharedFromA',
        };
    },
};

interface TestProviderBAPI {
    methodB(): string;
    sharedMethod(): string;
}

const TestProviderB: SessionPlugin<Grant, TestProviderBAPI> = {
    name: 'TestProviderB',
    attach(): TestProviderBAPI {
        return {
            methodB: () => 'fromB',
            sharedMethod: () => 'sharedFromB',
        };
    },
};

// =============================================================================
// Tests
// =============================================================================

describe('AutoNamespaceService', () => {
    describe('basic functionality', () => {
        it('should transform SessionKernel to NamespacedKernel', () => {
            const kernel = createKernel();
            const namespaced = kernel.evolve(AutoNamespaceService);

            expect(namespaced).toBeDefined();
            expect(namespaced.namespaces).toBeDefined();
            expect(typeof namespaced.getSession).toBe('function');
        });

        it('should have empty namespaces initially', () => {
            const kernel = createKernel();
            const namespaced = kernel.evolve(AutoNamespaceService);

            expect(namespaced.namespaces).toEqual({});
        });

        it('should preserve session access', () => {
            const kernel = createKernel();
            const namespaced = kernel.evolve(AutoNamespaceService);

            const session = namespaced.getSession();
            expect(session).toBeDefined();
            expect(typeof session.hasCapability).toBe('function');
        });
    });

    describe('provider namespacing', () => {
        it('should namespace provider API under provider name', () => {
            const kernel = createKernel();
            const namespaced = kernel
                .evolve(AutoNamespaceService)
                .use(TestProviderA);

            // API should be under namespace
            expect((namespaced as any).TestProviderA).toBeDefined();
            expect((namespaced as any).TestProviderA.methodA()).toBe('fromA');
        });

        it('should accumulate multiple namespaces', () => {
            const kernel = createKernel();
            const namespaced = kernel
                .evolve(AutoNamespaceService)
                .use(TestProviderA)
                .use(TestProviderB);

            // Both providers should be namespaced
            expect((namespaced as any).TestProviderA).toBeDefined();
            expect((namespaced as any).TestProviderB).toBeDefined();
            expect((namespaced as any).TestProviderA.methodA()).toBe('fromA');
            expect((namespaced as any).TestProviderB.methodB()).toBe('fromB');
        });

        it('should NOT expose methods at top level', () => {
            const kernel = createKernel();
            const namespaced = kernel
                .evolve(AutoNamespaceService)
                .use(TestProviderA);

            // Method should NOT be at top level
            expect((namespaced as any).methodA).toBeUndefined();
        });

        it('should handle colliding method names without conflict', () => {
            const kernel = createKernel();
            const namespaced = kernel
                .evolve(AutoNamespaceService)
                .use(TestProviderA)
                .use(TestProviderB);

            // Both sharedMethod implementations accessible via namespace
            expect((namespaced as any).TestProviderA.sharedMethod()).toBe('sharedFromA');
            expect((namespaced as any).TestProviderB.sharedMethod()).toBe('sharedFromB');
        });
    });

    describe('namespaces record', () => {
        it('should track namespaces in the namespaces property', () => {
            const kernel = createKernel();
            const namespaced = kernel
                .evolve(AutoNamespaceService)
                .use(TestProviderA)
                .use(TestProviderB);

            expect(namespaced.namespaces).toHaveProperty('TestProviderA');
            expect(namespaced.namespaces).toHaveProperty('TestProviderB');
        });
    });

    describe('hasService', () => {
        it('should track attached providers', () => {
            const kernel = createKernel();
            const namespaced = kernel
                .evolve(AutoNamespaceService)
                .use(TestProviderA);

            expect(namespaced.hasService('AutoNamespaceService')).toBe(true);
            expect(namespaced.hasService('TestProviderA')).toBe(true);
            expect(namespaced.hasService('TestProviderB')).toBe(false);
        });
    });

    describe('memoization', () => {
        it('should not re-attach same provider', () => {
            const kernel = createKernel();
            const namespaced = kernel
                .evolve(AutoNamespaceService)
                .use(TestProviderA)
                .use(TestProviderA); // Attach again

            // Should still work (memoized)
            expect((namespaced as any).TestProviderA.methodA()).toBe('fromA');
        });
    });
});
