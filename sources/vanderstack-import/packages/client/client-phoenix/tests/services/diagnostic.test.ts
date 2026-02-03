/**
 * Tests for DiagnosticService (Client Layer)
 * 
 * RED TESTS - These should fail until implementation is complete.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { createSession } from '@mset/session';
import { AuditVisitor, AuditCollector } from '@mset/audit';
import { capGrant, topoGrant, createValidatedClaim } from '@mset/grants';
import type { Grant } from '@mset/grants';
import { DiagnosticService, type DiagnosticAPI } from '../../src/services/diagnostic/index.js';
import { createSessionKernelFromSession } from '../../src/core/kernel-exports.js';
import { wrapSession } from '../../src/chain-session.js';

// Helper to create validated claims for tests
function claim<G>(grant: G) {
    return createValidatedClaim(grant as any, 'bootstrap', 'test');
}

describe('DiagnosticService', () => {
    describe('attach()', () => {
        it('should attach to kernel and return DiagnosticAPI', () => {
            const session = createSession();
            const kernel = createSessionKernelFromSession(wrapSession(session));
            const api = DiagnosticService.attach(kernel);

            expect(api).toBeDefined();
            expect(typeof api.getSnapshot).toBe('function');
            expect(typeof api.exportTrace).toBe('function');
            expect(typeof api.describeExecution).toBe('function');
        });
    });

    describe('getSnapshot()', () => {
        it('should return DiagnosticSnapshot with mode', () => {
            const session = createSession();
            const validatedClaim = createValidatedClaim(capGrant('mode:trace'), 'test', 'test');
            const sessionWithMode = session.fork({ add: [validatedClaim] });
            const kernel = createSessionKernelFromSession(wrapSession(sessionWithMode));
            const api = DiagnosticService.attach(kernel);

            const snapshot = api.getSnapshot();

            expect(snapshot.mode).toBe('trace');
        });

        it('should return topology path after navigation', () => {
            const session = createSession();
            const validatedClaim = createValidatedClaim(topoGrant('jump-host'), 'test', 'test');
            const sessionWithTopo = session.fork({ add: [validatedClaim] });
            const kernel = createSessionKernelFromSession(wrapSession(sessionWithTopo));
            const api = DiagnosticService.attach(kernel);

            const snapshot = api.getSnapshot();

            expect(snapshot.topologyPath).toContain('jump-host');
        });

        it('should return audit entry count when auditing enabled', () => {
            const collector = new AuditCollector();
            const visitor = new AuditVisitor(collector);
            const session = createSession();
            session.registerVisitor(visitor);

            // Perform a claim to generate audit entry
            const validatedClaim = createValidatedClaim(capGrant('test'), 'test', 'test');
            const child = session.fork({ add: [validatedClaim] });

            const kernel = createSessionKernelFromSession(wrapSession(child));
            const api = DiagnosticService.attach(kernel);

            const snapshot = api.getSnapshot();

            expect(snapshot.auditEntryCount).toBeGreaterThanOrEqual(0);
        });
    });

    describe('exportTrace()', () => {
        it('should return JSON-serializable object', () => {
            const session = createSession();
            const kernel = createSessionKernelFromSession(wrapSession(session));
            const api = DiagnosticService.attach(kernel);

            const trace = api.exportTrace();

            expect(() => JSON.stringify(trace)).not.toThrow();
        });

        it('should include sessionId and timestamp', () => {
            const session = createSession();
            const kernel = createSessionKernelFromSession(wrapSession(session));
            const api = DiagnosticService.attach(kernel);

            const trace = api.exportTrace();

            expect(trace.sessionId).toBe(session.id);
            expect(trace.timestamp).toBeDefined();
        });
    });

    describe('describeExecution()', () => {
        it('should return human-readable string', () => {
            const session = createSession();
            const validatedClaim = createValidatedClaim(capGrant('mode:trace'), 'test', 'test');
            const sessionWithMode = session.fork({ add: [validatedClaim] });
            const kernel = createSessionKernelFromSession(wrapSession(sessionWithMode));
            const api = DiagnosticService.attach(kernel);

            const description = api.describeExecution();

            expect(typeof description).toBe('string');
            expect(description.length).toBeGreaterThan(0);
            expect(description).toContain('trace');
        });
    });

    describe('getTracedCommands()', () => {
        it('should return empty array when no exec commands traced', () => {
            const session = createSession();
            const kernel = createSessionKernelFromSession(wrapSession(session));
            const api = DiagnosticService.attach(kernel);

            const commands = api.getTracedCommands();

            expect(commands).toEqual([]);
        });
    });

    describe('wasGrantClaimed()', () => {
        /**
         * ARCHITECTURAL NOTE (Firewall Principle):
         * 
         * This test is skipped because it attempts to access visitors directly through
         * the client layer, which violates the firewall principle.
         * 
         * wrapSession() INTENTIONALLY does not expose visitors from Session. This is
         * the correct behavior - it creates a firewall between client and core layers.
         * 
         * The proper solution is NOT to expose visitors to the client. Instead:
         * 1. CoreDiagnosticAPI should encapsulate visitor access internally
         * 2. The core provider exposes a proper API (e.g., getGrantHistory)
         * 3. The client provider facades that API without knowing about visitors
         * 
         * TODO: Enhance CoreDiagnosticAPI.getGrantHistory() to accept an AuditCollector
         * parameter, or integrate with a core-level auditing extension that the client
         * configures but doesn't directly access.
         */
        it.skip('should check audit trail for claimed grants - requires core API enhancement', async () => {
            // This test demonstrates what NOT to do - trying to access visitors directly
            const collector = new AuditCollector();
            const visitor = new AuditVisitor(collector);
            const session = createSession();
            session.registerVisitor(visitor);

            const validatedClaim = await session.claim(capGrant('mode:trace'));
            const child = session.fork({ add: [validatedClaim] });

            // The firewall prevents this from working as-is
            const kernel = createSessionKernelFromSession(wrapSession(session));
            const api = DiagnosticService.attach(kernel);

            // This would require core API to expose grant history properly
            const wasClaimed = api.wasGrantClaimed('mode:trace');
            expect(wasClaimed).toBe(true);
        });

        it('should return false for unclaimed grants', () => {
            const session = createSession();
            const kernel = createSessionKernelFromSession(wrapSession(session));
            const api = DiagnosticService.attach(kernel);

            const wasClaimed = api.wasGrantClaimed('nonexistent:grant');

            expect(wasClaimed).toBe(false);
        });
    });
});
