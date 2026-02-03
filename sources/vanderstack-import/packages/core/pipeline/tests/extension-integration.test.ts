/**
 * PipelineExtension Integration Tests
 * 
 * These tests verify that PipelineExtension correctly captures events
 * when integrated with a real session via Observer hooks.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { createSession } from '@mset/session';
import { capGrant, secGrant } from '@mset/grants';
import { PipelineExtension, createPipelineExtension } from '../src/extension.js';

describe('PipelineExtension Integration', () => {
    let extension: PipelineExtension;

    beforeEach(() => {
        extension = createPipelineExtension();
    });

    describe('auto-capture via Observer', () => {
        it('should capture grant assertions', async () => {
            const session = createSession();
            session.registerVisitor(extension);

            await session.claim(capGrant('execute'));

            const trace = extension.exportTrace();
            const grantEvents = trace.events.filter(e =>
                e.type === 'VALUE_SET' &&
                (e as any).key.startsWith('_internal:grant:')
            );

            expect(grantEvents.length).toBe(1);
            expect((grantEvents[0] as any).source).toBe('claim');
        });

        it('should capture fork events', async () => {
            const session = createSession();
            session.registerVisitor(extension);

            const keyClaim = await session.claim(secGrant('TEST_KEY'));
            const child = session.fork({ add: [keyClaim] });

            const trace = extension.exportTrace();
            const forkEvents = trace.events.filter(e =>
                e.type === 'VALUE_SET' &&
                (e as any).key.startsWith('_internal:fork:')
            );

            expect(forkEvents.length).toBe(1);
            expect((forkEvents[0] as any).value.childId).toBe(child.id);
        });

        it('should capture multiple grant assertions', async () => {
            const session = createSession();
            session.registerVisitor(extension);

            await session.claim(capGrant('execute'));
            await session.claim(secGrant('API_KEY'));

            const trace = extension.exportTrace();
            const grantEvents = trace.events.filter(e =>
                e.type === 'VALUE_SET' &&
                (e as any).key.startsWith('_internal:grant:')
            );

            expect(grantEvents.length).toBe(2);
        });
    });

    describe('explicit state API with session', () => {
        it('should allow explicit state setting via getPipeline', async () => {
            const session = createSession();
            session.registerVisitor(extension);

            // Simulate provider setting state
            const pipeline = extension.getPipeline();
            pipeline.set('tailscale:device-ip' as any, '100.64.0.1' as any, 'TailscaleProvider');

            const trace = extension.exportTrace();
            const stateEvents = trace.events.filter(e =>
                e.type === 'VALUE_SET' &&
                (e as any).key === 'tailscale:device-ip'
            );

            expect(stateEvents.length).toBe(1);
            expect((stateEvents[0] as any).value).toBe('100.64.0.1');
            expect((stateEvents[0] as any).source).toBe('TailscaleProvider');
        });

        it('should track dependencies between providers', () => {
            const pipeline = extension.getPipeline();

            // Provider A sets a value
            const p1 = pipeline.set('tailscale:device-ip' as any, '100.64.0.1' as any, 'TailscaleProvider');

            // Provider B reads and sets another value
            p1.get('tailscale:device-ip' as any, 'SshProvider');
            p1.set('ssh:connected-host' as any, 'prod-web-1' as any, 'SshProvider');

            const trace = extension.exportTrace();

            // SshProvider depends on TailscaleProvider
            expect(trace.dependencies['SshProvider']).toContain('TailscaleProvider');
        });
    });

    describe('child session inheritance', () => {
        it('should create child extension with inherited state', () => {
            const pipeline = extension.getPipeline();
            pipeline.set('tailscale:device-ip' as any, '100.64.0.1' as any, 'Parent');

            const childExtension = extension.createChildExtension();
            const childPipeline = childExtension.getPipeline();

            expect(childPipeline.has('tailscale:device-ip' as any)).toBe(true);
        });

        it('child and parent maintain separate event logs after fork', () => {
            // Design: pipelines diverge on fork - child copies parent state
            // but subsequent events go to separate logs. This is correct for
            // audit trails (each session branch has its own history).
            const pipeline = extension.getPipeline();
            pipeline.set('tailscale:device-ip' as any, '100.64.0.1' as any, 'Parent');

            const childExtension = extension.createChildExtension();
            const childPipeline = childExtension.getPipeline();
            childPipeline.set('ssh:session' as any, { connected: true } as any, 'Child');

            // Parent has 1 event (its own set)
            const parentTrace = extension.exportTrace();
            expect(parentTrace.events.length).toBe(1);

            // Child has 2 events (inherited + its own set)
            const childTrace = childExtension.exportTrace();
            expect(childTrace.events.length).toBe(2);
        });
    });

    describe('audit trace export', () => {
        it('should produce valid AuditTrace structure', async () => {
            const session = createSession();
            session.registerVisitor(extension);

            await session.claim(capGrant('execute'));
            const keyClaim = await session.claim(secGrant('KEY'));
            session.fork({ add: [keyClaim] });

            const trace = extension.exportTrace();

            // Structure checks
            expect(trace).toHaveProperty('events');
            expect(trace).toHaveProperty('dependencies');
            expect(trace).toHaveProperty('summary');
            expect(Array.isArray(trace.events)).toBe(true);
            expect(typeof trace.dependencies).toBe('object');
            expect(trace.summary).toHaveProperty('totalEvents');
            expect(trace.summary).toHaveProperty('uniqueKeys');
        });

        it('should include timestamps on all events', async () => {
            const session = createSession();
            session.registerVisitor(extension);

            await session.claim(capGrant('execute'));

            const trace = extension.exportTrace();
            expect(trace.events.length).toBeGreaterThan(0);

            for (const event of trace.events) {
                expect(event.timestamp).toBeInstanceOf(Date);
            }
        });
    });

    describe('zero-burden pattern', () => {
        it('should capture events without explicit provider changes', async () => {
            // This test verifies the "zero burden" pattern - providers don't need
            // to change their code to get baseline audit capture
            const session = createSession();
            session.registerVisitor(extension);

            // Standard session operations
            await session.claim(capGrant('execute'));
            await session.claim(secGrant('API_KEY'));
            const child = session.fork({ add: [] });  // empty add is fine

            const trace = extension.exportTrace();

            // All operations should be captured automatically
            expect(trace.events.length).toBeGreaterThanOrEqual(2);
            expect(trace.summary.producers).toContain('claim');
            expect(trace.summary.producers).toContain('fork');
        });
    });
});
