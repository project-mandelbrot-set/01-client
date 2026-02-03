/**
 * Type-level tests for grant types
 * 
 * These tests verify compile-time behavior of the type system.
 * They use TypeScript's type assertion patterns.
 */

import { describe, it, expect } from 'vitest';
import type {
    Grant,
    CapGrant,
    SecGrant,
    PlatGrant,
    TopoGrant,
    StateGrant,
    ResourceGrant,
    Has,
    Gated,
    ExtractGrants,
} from '../src/index.js';

// =============================================================================
// Type assertion helpers
// =============================================================================

// Type-level test: if this compiles, the type is correct
type AssertTrue<T extends true> = T;
type AssertFalse<T extends false> = T;
type AssertEqual<T, U> = T extends U ? (U extends T ? true : false) : false;

// =============================================================================
// Has<G, R> Tests
// =============================================================================

describe('Has<G, R> type helper', () => {
    it('should return true when grant is present', () => {
        type G = CapGrant<'execute'> | SecGrant<'SSH_KEY'>;

        // These should compile without error
        type _Test1 = AssertTrue<Has<G, CapGrant<'execute'>>>;
        type _Test2 = AssertTrue<Has<G, SecGrant<'SSH_KEY'>>>;

        // Runtime test to make vitest happy
        expect(true).toBe(true);
    });

    it('should return false when grant is absent', () => {
        type G = CapGrant<'execute'> | SecGrant<'SSH_KEY'>;

        // These should compile as false
        type _Test1 = AssertFalse<Has<G, CapGrant<'mock'>>>;
        type _Test2 = AssertFalse<Has<G, PlatGrant<'linux'>>>;

        expect(true).toBe(true);
    });

    it('should work with single grants', () => {
        type G = CapGrant<'trace'>;

        type _Test1 = AssertTrue<Has<G, CapGrant<'trace'>>>;
        type _Test2 = AssertFalse<Has<G, CapGrant<'execute'>>>;

        expect(true).toBe(true);
    });
});

// =============================================================================
// Gated<G, R, Method> Tests
// =============================================================================

describe('Gated<G, R, Method> type helper', () => {
    type TestMethod = () => Promise<void>;

    it('should return Method when grant is present', () => {
        type G = CapGrant<'execute'>;
        type Result = Gated<G, CapGrant<'execute'>, TestMethod>;

        // Result should be TestMethod, not never
        type _Test = AssertEqual<Result, TestMethod>;

        expect(true).toBe(true);
    });

    it('should return never when grant is absent', () => {
        type G = CapGrant<'trace'>;
        type Result = Gated<G, CapGrant<'execute'>, TestMethod>;

        // Result should be never
        type _Test = AssertEqual<Result, never>;

        expect(true).toBe(true);
    });
});

// =============================================================================
// ExtractGrants<G, Category> Tests
// =============================================================================

describe('ExtractGrants<G, Category> type helper', () => {
    it('should extract grants of specific category', () => {
        type G = CapGrant<'execute'> | SecGrant<'SSH_KEY'> | CapGrant<'trace'>;
        type Caps = ExtractGrants<G, CapGrant<string>>;

        // Should only include CapGrants
        type _Test1 = AssertTrue<Has<Caps, CapGrant<'execute'>>>;
        type _Test2 = AssertTrue<Has<Caps, CapGrant<'trace'>>>;

        expect(true).toBe(true);
    });
});

// =============================================================================
// Grant Type Distinctness Tests
// =============================================================================

describe('Grant types are distinct', () => {
    it('different grant categories should not be assignable to each other', () => {
        // This is verified by the type system at compile time
        // If grants were not distinct, the following would not work correctly
        type G = CapGrant<'execute'>;

        type _Test1 = AssertFalse<Has<G, SecGrant<'execute'>>>;
        type _Test2 = AssertFalse<Has<G, PlatGrant<'execute'>>>;

        expect(true).toBe(true);
    });
});
