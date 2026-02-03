/**
 * Tests for CoreDiagnosticAPI
 * 
 * RED TESTS - These should fail until implementation is complete.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { createSession } from '@mset/session';
import { AuditVisitor, AuditCollector } from '@mset/audit';
import { capGrant, secGrant, topoGrant, createValidatedClaim } from '@mset/grants';
import { createCoreDiagnosticAPI } from '../src/core-diagnostic-api.js';

// Helper to create validated claims for tests
function claim<G>(grant: G) {
    return createValidatedClaim(grant as any, 'bootstrap', 'test');
}

describe('CoreDiagnosticAPI', () => {
    describe('createCoreDiagnosticAPI', () => {
        it('should return a valid API object', () => {
            const session = createSession();
            const api = createCoreDiagnosticAPI(session);

            expect(api).toBeDefined();
            expect(typeof api.getAuditEntries).toBe('function');
            expect(typeof api.getTopologyPath).toBe('function');
            expect(typeof api.getMode).toBe('function');
            expect(typeof api.getGrantHistory).toBe('function');
            expect(typeof api.exportDiagnostics).toBe('function');
        });
    });

    describe('getAuditEntries()', () => {
        it('should return empty array when no AuditVisitor registered', () => {
            const session = createSession();
            const api = createCoreDiagnosticAPI(session);

            const entries = api.getAuditEntries();
            expect(entries).toEqual([]);
        });

        it('should return audit entries when AuditVisitor is registered', async () => {
            const collector = new AuditCollector();
            const visitor = new AuditVisitor(collector);
            const session = createSession();
            session.registerVisitor(visitor);

            // Perform some operations
            await session.claim(capGrant('execute'));

            const api = createCoreDiagnosticAPI(session);
            const entries = api.getAuditEntries();

            expect(entries.length).toBeGreaterThan(0);
            expect(entries.some(e => e.action === 'claim')).toBe(true);
        });
    });

    describe('getTopologyPath()', () => {
        it('should return empty array for root session', () => {
            const session = createSession();
            const api = createCoreDiagnosticAPI(session);

            const path = api.getTopologyPath();
            expect(path).toEqual([]);
        });

        it('should return accumulated topology path after fork with topo grant', () => {
            const session = createSession();
            const child = session.fork({ add: [claim(topoGrant('jump-host'))] });

            const api = createCoreDiagnosticAPI(child);
            const path = api.getTopologyPath();

            expect(path).toContain('jump-host');
        });
    });

    describe('getMode()', () => {
        it('should return undefined when no mode grant set', () => {
            const session = createSession();
            const api = createCoreDiagnosticAPI(session);

            expect(api.getMode()).toBeUndefined();
        });

        it('should return mode when mode capability is set', async () => {
            const session = createSession();
            const validatedClaim = await session.claim(capGrant('mode:trace'));
            const sessionWithMode = session.fork({ add: [validatedClaim] });

            const api = createCoreDiagnosticAPI(sessionWithMode);
            expect(api.getMode()).toBe('trace');
        });
    });

    describe('getGrantHistory()', () => {
        it('should return empty array for fresh session', () => {
            const session = createSession();
            const api = createCoreDiagnosticAPI(session);

            const history = api.getGrantHistory();
            expect(history).toEqual([]);
        });

        it('should track grant claims when AuditVisitor registered', async () => {
            const collector = new AuditCollector();
            const visitor = new AuditVisitor(collector);
            const session = createSession();
            session.registerVisitor(visitor);

            await session.claim(capGrant('execute'));
            await session.claim(secGrant('SSH_KEY'));

            const api = createCoreDiagnosticAPI(session);
            const history = api.getGrantHistory();

            expect(history.length).toBe(2);
        });
    });

    describe('exportDiagnostics()', () => {
        it('should return complete diagnostic export', async () => {
            const collector = new AuditCollector();
            const visitor = new AuditVisitor(collector);
            const session = createSession();
            session.registerVisitor(visitor);

            const validatedClaim = await session.claim(capGrant('mode:trace'));
            const sessionWithMode = session.fork({ add: [validatedClaim] });

            const api = createCoreDiagnosticAPI(sessionWithMode);
            const exported = api.exportDiagnostics();

            expect(exported.sessionId).toBe(sessionWithMode.id);
            expect(exported.mode).toBe('trace');
            expect(exported.timestamp).toBeDefined();
            expect(Array.isArray(exported.auditEntries)).toBe(true);
            expect(Array.isArray(exported.grants)).toBe(true);
        });

        it('should be JSON serializable', async () => {
            const session = createSession();
            const api = createCoreDiagnosticAPI(session);
            const exported = api.exportDiagnostics();

            const json = JSON.stringify(exported);
            expect(() => JSON.parse(json)).not.toThrow();
        });
    });

    describe('graceful fallback', () => {
        it('should work without any visitors registered', () => {
            const session = createSession();
            const api = createCoreDiagnosticAPI(session);

            // All methods should work without throwing
            expect(() => api.getAuditEntries()).not.toThrow();
            expect(() => api.getTopologyPath()).not.toThrow();
            expect(() => api.getMode()).not.toThrow();
            expect(() => api.getGrantHistory()).not.toThrow();
            expect(() => api.exportDiagnostics()).not.toThrow();
        });
    });
});
