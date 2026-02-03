import { describe, it, expect, beforeEach } from 'vitest';
import { AuditCollector, globalAudit } from '../src/index.js';
import { capGrant } from '@mset/grants';

describe('AuditCollector', () => {
    let collector: AuditCollector;

    beforeEach(() => {
        collector = new AuditCollector();
    });

    describe('recordExec()', () => {
        it('should record exec entries', () => {
            collector.recordExec('session-1', 'ls -la', 'trace', 'success', 10);

            expect(collector.entries.length).toBe(1);
            expect(collector.entries[0]!.action).toBe('exec');
            expect(collector.entries[0]!.details?.command).toBe('ls -la');
        });

        it('should truncate long commands in description', () => {
            const longCommand = 'a'.repeat(100);
            collector.recordExec('session-1', longCommand, 'execute', 'success');

            expect(collector.entries[0]!.description.length).toBeLessThan(100);
            expect(collector.entries[0]!.description).toContain('...');
        });
    });

    describe('recordClaim()', () => {
        it('should record grant claims', () => {
            const grant = capGrant('execute');
            collector.recordClaim('session-1', grant);

            expect(collector.entries.length).toBe(1);
            expect(collector.entries[0]!.action).toBe('claim');
        });
    });

    describe('recordFork()', () => {
        it('should record fork with parent reference', () => {
            collector.recordFork('parent-session', 'child-session');

            expect(collector.entries.length).toBe(1);
            expect(collector.entries[0]!.parentSessionId).toBe('parent-session');
            expect(collector.entries[0]!.sessionId).toBe('child-session');
        });
    });

    describe('forSession()', () => {
        it('should filter entries by session', () => {
            collector.recordExec('session-1', 'cmd1', 'trace', 'success');
            collector.recordExec('session-2', 'cmd2', 'trace', 'success');
            collector.recordExec('session-1', 'cmd3', 'trace', 'success');

            const session1Entries = collector.forSession('session-1');
            expect(session1Entries.length).toBe(2);
        });
    });

    describe('forAction()', () => {
        it('should filter entries by action type', () => {
            collector.recordExec('session-1', 'cmd', 'trace', 'success');
            collector.recordFork('session-1', 'session-2');
            collector.recordClose('session-1');

            const execEntries = collector.forAction('exec');
            expect(execEntries.length).toBe(1);
        });
    });

    describe('toJSON()', () => {
        it('should export as JSON with ISO timestamps', () => {
            collector.recordExec('session-1', 'ls', 'trace', 'success');

            const json = collector.toJSON() as { entries: Array<{ timestamp: string }> };
            expect(json.entries[0]!.timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T/);
        });
    });

    describe('captureEvidence()', () => {
        it('should capture secret:resolved evidence', () => {
            const evidence = collector.captureEvidence('secret:resolved', {
                name: 'API_KEY',
                source: 'vault',
            }, 'provider-test');

            expect(collector.evidence.length).toBe(1);
            expect(evidence.eventType).toBe('secret:resolved');
            expect(evidence.data.name).toBe('API_KEY');
            expect(evidence.source).toBe('provider-test');
        });

        it('should generate description for evidence events', () => {
            const evidence = collector.captureEvidence('command:executed', {
                command: 'apt update',
            });

            expect(evidence.description).toContain('apt update');
        });

        it('should also create an audit entry for evidence', () => {
            collector.captureEvidence('lxc:entered', { vmid: 100 });

            expect(collector.entries.length).toBe(1);
            expect(collector.entries[0]!.action).toBe('evidence');
        });

        it('should filter evidence by type', () => {
            collector.captureEvidence('secret:resolved', { name: 'KEY1' });
            collector.captureEvidence('command:executed', { command: 'ls' });
            collector.captureEvidence('secret:resolved', { name: 'KEY2' });

            const secrets = collector.getEvidenceByType('secret:resolved');
            expect(secrets.length).toBe(2);
        });
    });
});

describe('globalAudit', () => {
    beforeEach(() => {
        globalAudit.clear();
    });

    it('should be a singleton collector', () => {
        globalAudit.recordExec('test', 'echo', 'trace', 'success');
        expect(globalAudit.entries.length).toBe(1);
    });
});
