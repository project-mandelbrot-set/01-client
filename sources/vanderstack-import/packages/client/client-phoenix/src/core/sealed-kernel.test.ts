/**
 * Pure Kernel - Unit Tests
 * 
 * Tests for the self-extending kernel architecture.
 */

import { describe, it, expect } from 'vitest';
import {
    SealedKernel,
    IdentityPlugin,
    type Plugin,
    type ChainProjection,
} from './sealed-kernel.js';
import {
    MergeUpgrade,
    StrategyUpgrade,
    GrantUpgrade,
    createFullKernel,
    type MergingKernel,
    type StrategicKernel,
    type GrantKernel,
} from './kernel-exports.js';
import type { CapGrant } from '@mset/grants';

describe('SealedKernel', () => {
    describe('use() with Plugin', () => {
        it('should attach a feature plugin and merge its API', () => {
            const kernel = new SealedKernel();

            const HelloProvider: Plugin<SealedKernel, { greeting: string }> = {
                name: 'Hello',
                attach: () => ({ greeting: 'hello' }),
            };

            const result = kernel.use(HelloProvider);
            expect(result.greeting).toBe('hello');
        });

        it('should track feature plugin in history', () => {
            const kernel = new SealedKernel();

            const TrackedProvider: Plugin<SealedKernel, { tracked: true }> = {
                name: 'Tracked',
                attach: () => ({ tracked: true }),
            };

            kernel.use(TrackedProvider);
            expect(kernel.hasService('Tracked')).toBe(true);
        });

        it('should memoize feature plugin attachments', () => {
            const kernel = new SealedKernel();
            let attachCount = 0;

            const CountingProvider: Plugin<SealedKernel, { count: number }> = {
                name: 'Counting',
                attach: () => {
                    attachCount++;
                    return { count: attachCount };
                },
            };

            const first = kernel.use(CountingProvider);
            const second = kernel.use(CountingProvider);

            expect(first.count).toBe(1);
            expect(second.count).toBe(1); // Memoized - same reference
            expect(attachCount).toBe(1);  // Only called once
        });
    });

    describe('use() with ChainProjection', () => {
        it('should satisfy right identity (m.evolve(Identity) = m)', () => {
            const kernel = new SealedKernel();
            const result = kernel.evolve(IdentityPlugin);

            // Identity project returns the same kernel
            expect(result).toBe(kernel);
        });

        it('should project kernel to new type', () => {
            const kernel = new SealedKernel();
            const merging = kernel.evolve(MergeUpgrade);

            // MergeUpgrade transforms SealedKernel → MergingKernel
            expect(typeof merging.use).toBe('function');
            expect(typeof merging.hasService).toBe('function');
        });
    });
});

describe('MergeUpgrade', () => {
    it('should project SealedKernel to MergingKernel', () => {
        const pure = new SealedKernel();
        const merging = pure.evolve(MergeUpgrade);

        expect(typeof merging.use).toBe('function');
        expect(typeof merging.hasService).toBe('function');
    });

    it('should allow merging feature plugin APIs onto kernel', () => {
        const pure = new SealedKernel();
        const merging = pure.evolve(MergeUpgrade);

        // Plugin for MergingKernel
        const SayHelloProvider: Plugin<MergingKernel, { sayHello(): string }> = {
            name: 'SayHello',
            attach: () => ({
                sayHello: () => 'Hello, World!',
            }),
        };

        const withHello = merging.use(SayHelloProvider);
        expect(withHello.sayHello()).toBe('Hello, World!');
    });
});

describe('StrategyUpgrade', () => {
    it('should project MergingKernel to StrategicKernel', () => {
        const pure = new SealedKernel();
        const merging = pure.evolve(MergeUpgrade);
        const strategic = merging.evolve(StrategyUpgrade);

        expect(typeof strategic.use).toBe('function');
    });

    it('should support namespace strategy', () => {
        const pure = new SealedKernel();
        const merging = pure.evolve(MergeUpgrade);
        const strategic = merging.evolve(StrategyUpgrade);

        // Plugin with namespace support
        const MathProvider: Plugin<StrategicKernel, { add(a: number, b: number): number }> = {
            name: 'Math',
            attach: () => ({
                add: (a: number, b: number) => a + b,
            }),
        };

        // When using namespace strategy, the API should be under 'math' key
        const withMath = strategic.use(MathProvider, { namespace: 'math' });

        // The namespaced API accesses the attached version
        expect((withMath as any).math).toBeDefined();
        expect((withMath as any).math.add(2, 3)).toBe(5);
    });
});

describe('GrantUpgrade', () => {
    it('should project StrategicKernel to GrantKernel', () => {
        const pure = new SealedKernel();
        const merging = pure.evolve(MergeUpgrade);
        const strategic = merging.evolve(StrategyUpgrade);
        const granted = strategic.evolve(GrantUpgrade);

        expect(typeof granted.use).toBe('function');
        expect(typeof granted.claim).toBe('function');
    });

    it('should accumulate grants via claim', () => {
        const kernel = createFullKernel();

        // Type-level test: claim returns GrantKernel with accumulated type
        const withTrace = kernel.claim({} as CapGrant<'trace'>);
        const withBoth = withTrace.claim({} as CapGrant<'execute'>);

        // Runtime: hasService tracks the kernel identity
        expect(typeof withBoth.use).toBe('function');
    });
});

describe('Full Upgrade Chain', () => {
    it('should create fully upgraded kernel in one step', () => {
        const kernel = createFullKernel();

        expect(typeof kernel.use).toBe('function');
        expect(typeof kernel.claim).toBe('function');
        expect(typeof kernel.hasService).toBe('function');
    });

    it('should record project history on the kernel', () => {
        // Step by step project via UpgradeProviders
        const pure = new SealedKernel();
        expect(pure.getHistory()).toEqual([]);

        const merging = pure.evolve(MergeUpgrade);
        // After evolve(), history should be updated on the source kernel
        expect(pure.getHistory()).toContain('MergeUpgrade');

        // The returned kernel inherits the meta
        expect(merging.__meta.providers).toContain('MergeUpgrade');
    });
});

describe('Provider Type Distinction', () => {
    it('should distinguish Plugin by attach method', () => {
        const featureProvider: Plugin<SealedKernel, { foo: string }> = {
            name: 'Feature',
            attach: () => ({ foo: 'bar' }),
        };

        expect('attach' in featureProvider).toBe(true);
        expect('project' in featureProvider).toBe(false);
    });

    it('should distinguish ChainProjection by project method', () => {
        const upgradeProvider: ChainProjection<SealedKernel, SealedKernel> = {
            name: 'Upgrade',
            project: (k) => k,
        };

        expect('project' in upgradeProvider).toBe(true);
        expect('attach' in upgradeProvider).toBe(false);
    });
});
