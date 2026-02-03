/**
 * Tests for StrategyNamespaceService
 */

import { describe, it, expect } from 'vitest';
import { createKernel } from '../src/kernel/index.js';
import { StrategyNamespaceService } from '../src/services/namespace/strategy-namespace-service.js';
import type { SessionPlugin } from '../src/core/kernel-exports.js';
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

describe('StrategyNamespaceService', () => {
    describe('basic functionality', () => {
        it('should transform SessionKernel to StrategicNamespacedKernel', () => {
            const kernel = createKernel();
            const namespaced = kernel.evolve(StrategyNamespaceService);

            expect(namespaced).toBeDefined();
            expect(namespaced.namespaces).toBeDefined();
            expect(typeof namespaced.getSession).toBe('function');
        });

        it('should have empty namespaces initially', () => {
            const kernel = createKernel();
            const namespaced = kernel.evolve(StrategyNamespaceService);

            expect(namespaced.namespaces).toEqual({});
        });
    });

    describe('custom namespace keys', () => {
        it('should namespace provider API under custom key', () => {
            const kernel = createKernel();
            const namespaced = kernel
                .evolve(StrategyNamespaceService)
                .use(TestProviderA, { namespace: 'myCustomNS' });

            // API should be under custom namespace
            expect((namespaced as any).myCustomNS).toBeDefined();
            expect((namespaced as any).myCustomNS.methodA()).toBe('fromA');
        });

        it('should support different custom keys for different providers', () => {
            const kernel = createKernel();
            const namespaced = kernel
                .evolve(StrategyNamespaceService)
                .use(TestProviderA, { namespace: 'alpha' })
                .use(TestProviderB, { namespace: 'beta' });

            expect((namespaced as any).alpha).toBeDefined();
            expect((namespaced as any).beta).toBeDefined();
            expect((namespaced as any).alpha.methodA()).toBe('fromA');
            expect((namespaced as any).beta.methodB()).toBe('fromB');
        });

        it('should handle colliding method names without conflict', () => {
            const kernel = createKernel();
            const namespaced = kernel
                .evolve(StrategyNamespaceService)
                .use(TestProviderA, { namespace: 'first' })
                .use(TestProviderB, { namespace: 'second' });

            // Both sharedMethod implementations accessible via namespace
            expect((namespaced as any).first.sharedMethod()).toBe('sharedFromA');
            expect((namespaced as any).second.sharedMethod()).toBe('sharedFromB');
        });
    });

    describe('namespaces record', () => {
        it('should track namespaces with custom keys', () => {
            const kernel = createKernel();
            const namespaced = kernel
                .evolve(StrategyNamespaceService)
                .use(TestProviderA, { namespace: 'customA' })
                .use(TestProviderB, { namespace: 'customB' });

            expect(namespaced.namespaces).toHaveProperty('customA');
            expect(namespaced.namespaces).toHaveProperty('customB');
        });
    });

    describe('hasService', () => {
        it('should track attached providers by original name', () => {
            const kernel = createKernel();
            const namespaced = kernel
                .evolve(StrategyNamespaceService)
                .use(TestProviderA, { namespace: 'myNS' });

            expect(namespaced.hasService('StrategyNamespaceService')).toBe(true);
            expect(namespaced.hasService('TestProviderA')).toBe(true);
            expect(namespaced.hasService('TestProviderB')).toBe(false);
        });
    });
});
