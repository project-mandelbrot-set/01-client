import { describe, it, expect } from 'vitest';
import { createSession } from '../src/factory.js';
import { capGrant, secGrant, topoGrant, platGrant, resourceGrant, createValidatedClaim } from '@mset/grants';

// Helper to create validated claims for test
function claim<G>(grant: G) {
    return createValidatedClaim(grant as any, 'bootstrap', 'test');
}

describe('Session Introspection', () => {
    describe('topology', () => {
        it('should return empty array for fresh session', () => {
            const session = createSession();
            expect(session.topology).toEqual([]);
        });

        it('should return topology from grants', () => {
            const session = createSession().fork({
                add: [claim(topoGrant('jump-host'))],
            }).fork({
                add: [claim(topoGrant('prod-web-1'))],
            });

            expect(session.topology).toContain('jump-host');
            expect(session.topology).toContain('prod-web-1');
        });
    });

    describe('isAt', () => {
        it('should check if at location', () => {
            const session = createSession().fork({
                add: [claim(topoGrant('prod-web-1'))],
            });

            expect(session.isAt('prod-web-1')).toBe(true);
            expect(session.isAt('staging-web-1')).toBe(false);
        });
    });

    describe('capabilities', () => {
        it('should return trace for fresh session', () => {
            const session = createSession();
            expect(session.capabilities).toContain('trace');
        });

        it('should accumulate capabilities', async () => {
            const session = createSession();
            const execClaim = await session.claim(capGrant('execute'));
            const execSession = session.fork({ add: [execClaim] });
            expect(execSession.capabilities).toContain('trace');
            expect(execSession.capabilities).toContain('execute');
        });
    });

    describe('secrets', () => {
        it('should return empty for fresh session', () => {
            const session = createSession();
            expect(session.secrets).toEqual([]);
        });

        it('should return secrets from grants', async () => {
            const session = createSession();
            const sshClaim = await session.claim(secGrant('SSH_KEY'));
            const session2 = session.fork({ add: [sshClaim] });
            const apiClaim = await session2.claim(secGrant('API_TOKEN'));
            const session3 = session2.fork({ add: [apiClaim] });

            expect(session3.secrets).toContain('SSH_KEY');
            expect(session3.secrets).toContain('API_TOKEN');
        });
    });

    describe('platforms', () => {
        it('should return empty for fresh session', () => {
            const session = createSession();
            expect(session.platforms).toEqual([]);
        });

        it('should return platforms from grants', () => {
            const session = createSession().fork({
                add: [claim(platGrant('linux')), claim(platGrant('docker'))],
            });

            expect(session.platforms).toContain('linux');
            expect(session.platforms).toContain('docker');
        });
    });

    describe('resources', () => {
        it('should return empty for fresh session', () => {
            const session = createSession();
            expect(session.resources).toEqual([]);
        });

        it('should return resources from grants', () => {
            const session = createSession().fork({
                add: [claim(resourceGrant('ssh-connection'))],
            });

            expect(session.resources).toContain('ssh-connection');
        });
    });
});
