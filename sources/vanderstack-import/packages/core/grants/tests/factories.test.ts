/**
 * Runtime tests for grant factory functions
 */

import { describe, it, expect } from 'vitest';
import {
    capGrant,
    secGrant,
    platGrant,
    topoGrant,
    stateGrant,
    resourceGrant,
} from '../src/index.js';

describe('Grant factory functions', () => {
    describe('capGrant()', () => {
        it('should create a capability grant', () => {
            const grant = capGrant('execute');
            expect(grant).toBeDefined();
            expect(typeof grant).toBe('object');
        });

        it('should preserve the capability name', () => {
            const grant = capGrant('execute');
            expect(grant[Symbol.for('__cap')]).toBe('execute');
        });

        it('should create distinct grants for different capabilities', () => {
            const exec = capGrant('execute');
            const trace = capGrant('trace');
            expect(exec[Symbol.for('__cap')]).not.toBe(trace[Symbol.for('__cap')]);
        });
    });

    describe('secGrant()', () => {
        it('should create a secret grant', () => {
            const grant = secGrant('SSH_KEY');
            expect(grant).toBeDefined();
            expect(grant[Symbol.for('__sec')]).toBe('SSH_KEY');
        });
    });

    describe('platGrant()', () => {
        it('should create a platform grant', () => {
            const grant = platGrant('linux');
            expect(grant).toBeDefined();
            expect(grant[Symbol.for('__plat')]).toBe('linux');
        });

        it('should support namespaced platforms', () => {
            const grant = platGrant('linux:debian');
            expect(grant[Symbol.for('__plat')]).toBe('linux:debian');
        });
    });

    describe('topoGrant()', () => {
        it('should create a topology grant', () => {
            const grant = topoGrant('prod-cluster');
            expect(grant).toBeDefined();
            expect(grant[Symbol.for('__topo')]).toBe('prod-cluster');
        });
    });

    describe('stateGrant()', () => {
        it('should create a state grant', () => {
            const grant = stateGrant('tailscale:status');
            expect(grant).toBeDefined();
            expect(grant[Symbol.for('__state')]).toBe('tailscale:status');
        });
    });

    describe('resourceGrant()', () => {
        it('should create a resource grant', () => {
            const grant = resourceGrant('ssh-connection');
            expect(grant).toBeDefined();
            expect(grant[Symbol.for('__resource')]).toBe('ssh-connection');
        });
    });
});

describe('Grant factory type inference', () => {
    it('should infer literal types from factory arguments', () => {
        // This test verifies that the generic type parameter is inferred correctly
        // If this compiles, the type inference is working
        const execGrant = capGrant('execute');
        const sshGrant = secGrant('SSH_KEY');

        // These would fail to compile if type inference wasn't working
        expect(execGrant).toBeDefined();
        expect(sshGrant).toBeDefined();
    });
});
