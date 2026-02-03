/**
 * ModeService Tests
 * 
 * ModeService provides ergonomic mode transitions:
 * - setMode() - Set execution mode
 * - promoteTo() - Elevate to higher privilege mode
 * - demoteTo() - Reduce to lower privilege mode
 * - getMode() - Get current mode
 */

import { describe, it, expect } from 'vitest';
import { mset, ModeService } from '../src/kernel/index.js';

describe('ModeService', () => {
    describe('getMode()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.getMode).toBeDefined();
            expect(typeof chain.getMode).toBe('function');
        });

        it('should return trace by default', () => {
            const chain = mset();
            expect(chain.getMode()).toBe('trace');
        });

        it('should return specified mode', () => {
            const chain = mset({ mode: 'mock' });
            expect(chain.getMode()).toBe('mock');
        });

        it('should return real for real mode', () => {
            const chain = mset({ mode: 'real' });
            expect(chain.getMode()).toBe('real');
        });
    });

    describe('setMode()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.setMode).toBeDefined();
            expect(typeof chain.setMode).toBe('function');
        });

        it('should return new kernel with updated mode', async () => {
            const chain = mset();
            const realChain = await chain.setMode('real');

            expect(realChain).toBeDefined();
            expect(realChain.getSession).toBeDefined();
        });
    });

    describe('promoteTo()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.promoteTo).toBeDefined();
            expect(typeof chain.promoteTo).toBe('function');
        });

        it('should elevate mode', async () => {
            const chain = mset();
            const realChain = await chain.promoteTo('real');

            expect(realChain).toBeDefined();
        });
    });

    describe('demoteTo()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.demoteTo).toBeDefined();
            expect(typeof chain.demoteTo).toBe('function');
        });

        it('should demote mode from real', async () => {
            const chain = mset({ mode: 'real' });
            const safeChain = await chain.demoteTo('trace');

            expect(safeChain).toBeDefined();
        });
    });

    describe('provider integration', () => {
        it('should be auto-used by mset()', () => {
            const chain = mset();

            expect(chain.setMode).toBeDefined();
            expect(chain.promoteTo).toBeDefined();
            expect(chain.demoteTo).toBeDefined();
            expect(chain.getMode).toBeDefined();
        });

        it('should be usable via explicit use()', () => {
            const chain = mset().use(ModeService);

            expect(chain.setMode).toBeDefined();
        });
    });
});
