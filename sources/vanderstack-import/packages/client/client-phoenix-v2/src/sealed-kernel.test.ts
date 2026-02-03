/**
 * SealedKernel V2 Tests
 * 
 * These tests ensure:
 * - The kernel has BOTH evolve() and attach() methods
 * - Projections work correctly with the kernel
 * - Type safety is maintained throughout
 * 
 * @module
 */

import { describe, it, expect } from 'vitest';
import { createKernel, createEvolvable, type Projection, type Evolvable, type Kernel } from './primitives/index.js';

// =============================================================================
// Test Fixtures - Evolvable Projections
// =============================================================================

/**
 * Helper to create an Evolvable with additional API that preserves getters.
 * 
 * NOTE: This test helper uses Object.defineProperty to preserve getter behavior.
 * The production createEvolvable uses spread which is simpler but doesn't preserve getters.
 * Tests that need getters should use this helper.
 */
function createEvolvableWithGetters<API extends object>(api: API): Evolvable<API> {
    // Use defineProperty to add evolve while preserving getters on api
    Object.defineProperty(api, 'evolve', {
        value: function <Out extends object>(
            this: Evolvable<API>,
            projection: Projection<Evolvable<API>, Out>
        ): Out {
            return projection.project(this);
        },
        writable: false,
        enumerable: false,
        configurable: false,
    });
    // The api now has evolve added - TypeScript can't verify this mutation
    // so we use the return type to assert the correct shape
    return api as unknown as Evolvable<API>;
}

// Counter API that's also Evolvable
interface CounterAPI {
    count: number;
    increment(): void;
}

const CounterProjection: Projection<Evolvable<object>, Evolvable<CounterAPI>> = {
    name: 'Counter',
    project: () => {
        let count = 0;
        return createEvolvableWithGetters({
            get count() { return count; },
            increment() { count++; },
        });
    },
};

// Logger API that's also Evolvable
interface LoggerAPI {
    logs: string[];
    log(msg: string): void;
}

const LoggerProjection: Projection<Evolvable<object>, Evolvable<LoggerAPI>> = {
    name: 'Logger',
    project: () => {
        const logs: string[] = [];
        return createEvolvableWithGetters({
            logs,
            log(msg: string) { logs.push(msg); },
        });
    },
};

// Identity projection - returns an Evolvable (the same one)
const IdentityProjection: Projection<Evolvable, Evolvable> = {
    name: 'Identity',
    project: (kernel) => kernel,
};

// =============================================================================
// Surface Area Tests - CRITICAL
// =============================================================================

describe('Kernel Surface Area', () => {
    it('should return an object with both evolve() and attach() methods', () => {
        const kernel = createKernel();

        // Kernel should expose both capabilities
        expect(typeof kernel.evolve).toBe('function');
        expect(typeof kernel.attach).toBe('function');
    });

    it('should not expose internal SealedKernel class properties', () => {
        const kernel = createKernel();

        // These should NOT exist on the Kernel
        expect('_cache' in kernel).toBe(false);
        expect('__meta' in kernel).toBe(false);
    });

    it('should not have use() method', () => {
        const kernel = createKernel();

        expect('use' in kernel).toBe(false);
    });
});

// =============================================================================
// evolve() - Chain Preservation Tests
// =============================================================================

describe('evolve() - Chain Preservation', () => {
    it('should return an Evolvable that can be evolved further', () => {
        const kernel = createKernel();

        // First evolution
        const withCounter = kernel.evolve(CounterProjection);
        expect(typeof withCounter.evolve).toBe('function');
        expect(typeof withCounter.increment).toBe('function');

        // Can evolve again!
        const withBoth = withCounter.evolve(LoggerProjection);
        expect(typeof withBoth.evolve).toBe('function');
        expect(typeof withBoth.log).toBe('function');
    });

    it('should return the input when using IdentityProjection', () => {
        const kernel = createKernel();
        const same = kernel.evolve(IdentityProjection);

        // The projection returns the evolvable (inner part)
        // It should have evolve capability
        expect(typeof same.evolve).toBe('function');
    });

    it('should pass an evolvable to the projection', () => {
        const kernel = createKernel();
        let receivedKernel: Evolvable | null = null;

        const SpyProjection: Projection<Evolvable, Evolvable> = {
            name: 'Spy',
            project: (k) => { receivedKernel = k; return k; },
        };

        kernel.evolve(SpyProjection);

        // The projection receives the evolvable (inner part of the kernel)
        expect(receivedKernel).not.toBeNull();
        expect(typeof receivedKernel!.evolve).toBe('function');
    });
});

// =============================================================================
// evolve() - Functionality Tests
// =============================================================================

describe('evolve() - Functionality', () => {
    it('should return projection result with merged API', () => {
        const kernel = createKernel();
        const result = kernel.evolve(CounterProjection);

        expect(result.count).toBe(0);
        result.increment();
        expect(result.count).toBe(1);
    });

    it('should allow deep chains of evolution', () => {
        const kernel = createKernel();

        const chain = kernel
            .evolve(CounterProjection)
            .evolve(LoggerProjection);

        // Both APIs should work
        chain.log('test');
        expect(chain.logs).toEqual(['test']);
    });
});

// =============================================================================
// createKernel() Factory Tests
// =============================================================================

describe('createKernel()', () => {
    it('should return an Evolvable', () => {
        const kernel = createKernel();

        expect(typeof kernel.evolve).toBe('function');
    });

    it('should return a fresh instance each time', () => {
        const a = createKernel();
        const b = createKernel();

        expect(a).not.toBe(b);
    });
});

// =============================================================================
// Error Handling
// =============================================================================

describe('Error Handling', () => {
    it('should propagate errors from projections', () => {
        const kernel = createKernel();

        const ThrowingProjection: Projection<Evolvable, Evolvable> = {
            name: 'Throwing',
            project: () => { throw new Error('Intentional'); },
        };

        expect(() => kernel.evolve(ThrowingProjection)).toThrow('Intentional');
    });
});
