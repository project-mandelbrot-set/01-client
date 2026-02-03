/**
 * Kernel Factory Integration Tests
 * 
 * Tests the real kernel factory with actual providers.
 * These tests verify the kernel is properly wired up.
 * 
 * Minimal frozen kernel surface: use(), getSession() ONLY
 * All other functionality comes from providers or Session.
 */

import { describe, it, expect } from 'vitest';
import { mset, createKernel } from '../src/kernel/index.js';
import { ExecService } from '../src/services/exec/index.js';
import { ThenableService } from '../src/services/thenable/index.js';

describe('Kernel Factory', () => {
    describe('mset()', () => {
        it('should return chain with SessionFacade (proxy)', () => {
            const chain = mset();
            // mset() auto-uses SessionFacade, returns proxy
            expect(chain.use).toBeDefined();
            expect(chain.getSession).toBeDefined();
            expect(chain.getTopologyPath).toBeDefined();
        });

        it('should have use() method', () => {
            const kernel = mset();
            expect(typeof kernel.use).toBe('function');
        });

        it('should have getSession() method', () => {
            const kernel = mset();
            expect(typeof kernel.getSession).toBe('function');
        });

        it('should have getTopologyPath() from SessionFacade', () => {
            const chain = mset();
            // Now available from auto-used SessionFacade
            expect(chain.getTopologyPath).toBeDefined();
            expect(chain.getTopologyPath()).toEqual([]);
        });

        it('should have getCurrentLocation() from SessionFacade', () => {
            const chain = mset();
            // Now available from auto-used SessionFacade
            expect(chain.getCurrentLocation).toBeDefined();
            expect(chain.getCurrentLocation()).toBe('local');
        });
    });

    describe('createKernel()', () => {
        it('should return a SessionKernel (not a class instance)', () => {
            const kernel = createKernel();
            // SessionKernel is an object, not a class instance
            expect(kernel.use).toBeDefined();
            expect(kernel.getSession).toBeDefined();
        });

        it('mset() returns SessionKernel with SessionFacade', () => {
            const chain = mset();
            // mset() auto-uses SessionFacade
            expect(chain.use).toBeDefined();
            expect(chain.getSession).toBeDefined();
        });

        it('should accept options', () => {
            // Use mset() to get session access via SessionFacade
            const chain = mset({ mode: 'mock' });
            // Mode is now a grant, not in state
            const session = chain.getSession();
            // Should have mock mode grant
            expect(session.hasCapability('mode:mock')).toBe(true);
        });
    });

    describe('Initial Session State', () => {
        it('should have empty topology via session', () => {
            // mset() auto-uses SessionFacade
            const chain = mset();
            const session = chain.getSession();
            expect(session.topology).toEqual([]);
        });

        it('should have trace mode grant by default', () => {
            const kernel = mset();
            const session = kernel.getSession();
            expect(session.hasCapability('mode:trace')).toBe(true);
        });

        it('should allow options to be passed', () => {
            const kernel = mset({ mode: 'mock' });
            expect(kernel).toBeDefined();
        });
    });

    describe('Provider Integration', () => {
        it('should accept ExecService via use()', () => {
            const kernel = mset();
            // This should not throw
            const extended = kernel.use(ExecService);
            expect(extended).toBeDefined();
        });

        it('should accept ThenableService via use()', () => {
            const kernel = mset();
            // This should not throw
            const extended = kernel.use(ThenableService);
            expect(extended).toBeDefined();
        });

        it('should accept multiple providers', () => {
            const kernel = mset();
            // This should not throw
            const extended = kernel.use(ExecService, ThenableService);
            expect(extended).toBeDefined();
        });
    });
});

describe('Kernel Surface Area', () => {
    it('should NOT have exec() directly on bare kernel', () => {
        const kernel = createKernel();
        expect((kernel as any).exec).toBeUndefined();
    });

    it('should NOT have then() directly on bare kernel', () => {
        const kernel = createKernel();
        expect((kernel as any).then).toBeUndefined();
    });

    it('should NOT have ssh() directly on bare kernel', () => {
        // Use createKernel for bare kernel
        const kernel = createKernel();
        expect((kernel as any).ssh).toBeUndefined();
    });

    it('createKernel() should have the SessionKernel surface', () => {
        // createKernel returns SessionKernel with getSession built-in
        const kernel = createKernel();

        // SessionKernel has these methods
        expect(kernel.use).toBeDefined();
        expect(kernel.getSession).toBeDefined();
        expect(kernel.getTopologyPath).toBeDefined();
        expect(kernel.getCurrentLocation).toBeDefined();
        expect(kernel.hasCapability).toBeDefined();

        // Should NOT contain provider methods
        expect((kernel as any).exec).toBeUndefined();
        expect((kernel as any).then).toBeUndefined();
        expect((kernel as any).ssh).toBeUndefined();
    });

    it('mset() should include SessionFacade methods', () => {
        const chain = mset();

        // SessionFacade is auto-used, so these should exist
        expect(chain.getSession).toBeDefined();
        expect(chain.getTopologyPath).toBeDefined();
        expect(chain.getCurrentLocation).toBeDefined();
        expect(chain.hasCapability).toBeDefined();
    });
});
