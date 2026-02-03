/**
 * AttachabilityProjection Tests
 * 
 * These tests verify:
 * - attach() works for non-colliding services
 * - Types accumulate correctly
 * - CollisionError type is produced on collision (compile-time only)
 * 
 * @module
 */

import { describe, it, expect } from 'vitest';
import { mset, AttachabilityProjection, type Attachable, type Service, type Evolvable } from '../../index.js';

// =============================================================================
// Test Fixtures
// =============================================================================

interface GreeterAPI {
    greet(name: string): string;
}

const GreeterService: Service<Attachable<Evolvable>, GreeterAPI> = {
    name: 'Greeter',
    attach: () => ({
        greet: (name: string) => `Hello, ${name}!`,
    }),
};

interface CounterAPI {
    getCount(): number;
    increment(): void;
}

const CounterService: Service<Attachable<Evolvable>, CounterAPI> = {
    name: 'Counter',
    attach: () => {
        let count = 0;
        return {
            getCount() { return count; },
            increment() { count++; },
        };
    },
};

// =============================================================================
// AttachabilityProjection Tests
// =============================================================================

describe('AttachabilityProjection', () => {
    it('should add attach() method to MSETClient', () => {
        const client = mset();
        const attachable = client.evolve(AttachabilityProjection);

        expect(typeof attachable.attach).toBe('function');
    });

    it('should preserve evolve() after evolving', () => {
        const client = mset();
        const attachable = client.evolve(AttachabilityProjection);

        expect(typeof attachable.evolve).toBe('function');
    });
});

// =============================================================================
// attach() Tests
// =============================================================================

describe('attach()', () => {
    it('should attach a service and return client with API', () => {
        const client = mset()
            .evolve(AttachabilityProjection)
            .attach(GreeterService);

        expect(client.greet('World')).toBe('Hello, World!');
    });

    it('should accumulate APIs from multiple services', () => {
        const client = mset()
            .evolve(AttachabilityProjection)
            .attach(GreeterService)
            .attach(CounterService);

        // Both APIs should work
        expect(client.greet('TypeScript')).toBe('Hello, TypeScript!');
        expect(client.getCount()).toBe(0);
        client.increment();
        expect(client.getCount()).toBe(1);
    });

    it('should preserve attach() after attaching a service', () => {
        const client = mset()
            .evolve(AttachabilityProjection)
            .attach(GreeterService);

        expect(typeof client.attach).toBe('function');
    });

    it('should preserve evolve() after attaching a service', () => {
        const client = mset()
            .evolve(AttachabilityProjection)
            .attach(GreeterService);

        expect(typeof client.evolve).toBe('function');
    });
});

// =============================================================================
// Collision Detection Tests (Compile-Time)
// =============================================================================

describe('Collision Detection', () => {
    /**
     * This test documents the EXPECTED compile-time behavior.
     * 
     * If you uncomment the code below, it SHOULD produce a type error:
     * "Property 'greet' does not exist on type 'CollisionError<"greet">'"
     * 
     * The collision detection is compile-time only - runtime just overwrites.
     */
    it('should document collision behavior (see comments for type test)', () => {
        // COMPILE-TIME TEST (uncomment to verify type error):
        //
        // interface DuplicateGreeterAPI {
        //     greet(name: string): string;  // Same key as GreeterService!
        // }
        // 
        // const DuplicateGreeterService: Service<AttachableClient, DuplicateGreeterAPI> = {
        //     name: 'DuplicateGreeter',
        //     attach: () => ({ greet: (name: string) => `Duplicate: ${name}` }),
        // };
        // 
        // const client = mset()
        //     .evolve(AttachabilityProjection)
        //     .attach(GreeterService)
        //     .attach(DuplicateGreeterService);  // Returns CollisionError<"greet">
        //
        // client.greet('test');  // ERROR: Property 'greet' does not exist on type 'CollisionError<"greet">'

        // Runtime test - just verify services can be attached
        const client = mset()
            .evolve(AttachabilityProjection)
            .attach(GreeterService);

        expect(client.greet('test')).toBe('Hello, test!');
    });
});
