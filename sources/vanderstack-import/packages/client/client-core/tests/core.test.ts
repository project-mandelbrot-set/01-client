/**
 * Tests for @mset/client-core
 */

import { describe, it, expect } from 'vitest';

describe('@mset/client-core', () => {
    describe('exports', () => {
        it('should export grant factories', async () => {
            const mod = await import('../src/index.js');
            expect(mod.capGrant).toBeDefined();
            expect(mod.secGrant).toBeDefined();
            expect(mod.platGrant).toBeDefined();
            expect(mod.topoGrant).toBeDefined();
            expect(mod.stateGrant).toBeDefined();
            expect(mod.resourceGrant).toBeDefined();
            expect(mod.envGrant).toBeDefined();
        });

        it('should export session factory', async () => {
            const mod = await import('../src/index.js');
            expect(mod.createSession).toBeDefined();
        });

        it('should export grant introspection functions', async () => {
            const mod = await import('../src/index.js');
            expect(mod.getTopologyPath).toBeDefined();
            expect(mod.isAtLocation).toBeDefined();
            expect(mod.getCapabilities).toBeDefined();
            expect(mod.getSecrets).toBeDefined();
        });

        it('should export branded type factories', async () => {
            const mod = await import('../src/index.js');
            expect(mod.nodeId).toBeDefined();
            expect(mod.sessionId).toBeDefined();
            expect(mod.secretName).toBeDefined();
            expect(mod.containerId).toBeDefined();
        });

        it('should export AgentDiagnosticError', async () => {
            const mod = await import('../src/index.js');
            expect(mod.AgentDiagnosticError).toBeDefined();
        });
    });

    describe('basic usage', () => {
        it('should create session with grants', async () => {
            const { createSession, capGrant, secGrant } = await import('../src/index.js');

            const baseSession = createSession();
            const traceClaim = await baseSession.claim(capGrant('trace'));
            const session = baseSession.fork({ add: [traceClaim] });
            expect(session.grants.length).toBeGreaterThanOrEqual(1);

            const apiKeyClaim = await session.claim(secGrant('API_KEY'));
            const session2 = session.fork({ add: [apiKeyClaim] });
            expect(session2.grants.length).toBeGreaterThan(session.grants.length);
        });

        it('should introspect grants', async () => {
            const { createSession, capGrant, getCapabilities } = await import('../src/index.js');

            const baseSession = createSession();
            const execClaim = await baseSession.claim(capGrant('execute'));
            const session = baseSession.fork({ add: [execClaim] });
            const caps = getCapabilities(session.grants);
            expect(caps).toContain('execute');
        });
    });
});
