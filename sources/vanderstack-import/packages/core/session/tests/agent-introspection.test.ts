/**
 * Tests for agent-first introspection methods
 */

import { describe, it, expect } from 'vitest';
import { createSession } from '../src/index.js';
import { capGrant, secGrant, platGrant, resourceGrant, createValidatedClaim } from '@mset/grants';

// Helper to create validated claims for test
function claim<G>(grant: G) {
    return createValidatedClaim(grant as any, 'bootstrap', 'test');
}

describe('Agent-First Introspection', () => {
    describe('hasCapability()', () => {
        it('should return true for existing capability (trace is default)', () => {
            const session = createSession();
            expect(session.hasCapability('trace')).toBe(true);
        });

        it('should return false for non-existent capability', () => {
            const session = createSession();
            expect(session.hasCapability('execute')).toBe(false);
        });

        it('should return true after asserting capability via fork', async () => {
            const session = createSession();
            const execClaim = await session.claim(capGrant('execute'));
            const execSession = session.fork({ add: [execClaim] });
            expect(execSession.hasCapability('execute')).toBe(true);
        });
    });

    describe('hasSecret()', () => {
        it('should return false when no secrets', () => {
            const session = createSession();
            expect(session.hasSecret('SSH_KEY')).toBe(false);
        });

        it('should return true after asserting secret grant via fork', async () => {
            const session = createSession();
            const secClaim = await session.claim(secGrant('SSH_KEY'));
            const secCtx = session.fork({ add: [secClaim] });
            expect(secCtx.hasSecret('SSH_KEY')).toBe(true);
        });
    });

    describe('hasPlatform()', () => {
        it('should return false when no platform', () => {
            const session = createSession();
            expect(session.hasPlatform('linux')).toBe(false);
        });

        it('should return true after asserting platform grant via fork', async () => {
            const session = createSession();
            const platClaim = await session.claim(platGrant('linux'));
            const linuxCtx = session.fork({ add: [platClaim] });
            expect(linuxCtx.hasPlatform('linux')).toBe(true);
        });
    });

    describe('hasResource()', () => {
        it('should return false when no resources', () => {
            const session = createSession();
            expect(session.hasResource('ssh-connection')).toBe(false);
        });

        it('should return true after asserting resource grant via fork', async () => {
            const session = createSession();
            const resClaim = await session.claim(resourceGrant('ssh-connection'));
            const resCtx = session.fork({ add: [resClaim] });
            expect(resCtx.hasResource('ssh-connection')).toBe(true);
        });
    });

    describe('hasAnyCapability()', () => {
        it('should return true if any capability matches', () => {
            const session = createSession(); // has 'trace' by default
            expect(session.hasAnyCapability('execute', 'trace')).toBe(true);
        });

        it('should return false if no capabilities match', () => {
            const session = createSession();
            expect(session.hasAnyCapability('execute', 'mock')).toBe(false);
        });
    });

    describe('hasAllCapabilities()', () => {
        it('should return true if all capabilities match', async () => {
            const session = createSession();
            const execClaim = await session.claim(capGrant('execute'));
            const multiCtx = session.fork({ add: [execClaim] });
            expect(multiCtx.hasAllCapabilities('trace', 'execute')).toBe(true);
        });

        it('should return false if any capability is missing', () => {
            const session = createSession();
            expect(session.hasAllCapabilities('trace', 'execute')).toBe(false);
        });
    });
});
