import { describe, it, expect } from 'vitest';
import { createSession } from '../src/factory.js';
import { capGrant, secGrant, createValidatedClaim } from '@mset/grants';
import type { Grant } from '@mset/grants';
import type { Observer } from '../src/types.js';

// Helper to create validated claims for test
function claim<G>(grant: G) {
    return createValidatedClaim(grant as any, 'bootstrap', 'test');
}

/**
 * Mock visitor for testing event notifications
 */
class TestVisitor implements Observer {
    readonly events: { type: string; args: unknown[] }[] = [];

    onClaim(sessionId: string, grant: Grant): void {
        this.events.push({ type: 'claim', args: [sessionId, grant] });
    }

    onFork(parentId: string, childId: string): void {
        this.events.push({ type: 'fork', args: [parentId, childId] });
    }

    onUse(sessionId: string, providerName: string): void {
        this.events.push({ type: 'use', args: [sessionId, providerName] });
    }

    onClose(sessionId: string): void {
        this.events.push({ type: 'close', args: [sessionId] });
    }
}

describe('Visitor Pattern Integration', () => {
    describe('Session visitor registration', () => {
        it('should have registerVisitor method', () => {
            const session = createSession();
            expect(typeof session.registerVisitor).toBe('function');
        });

        it('should have visitors getter', () => {
            const session = createSession();
            expect(session.visitors).toBeDefined();
            expect(Array.isArray(session.visitors)).toBe(true);
        });

        it('should have id property', () => {
            const session = createSession();
            expect(session.id).toBeDefined();
            expect(session.id).toMatch(/^session-/);
        });

        it('registerVisitor should return this for chaining', () => {
            const session = createSession();
            const visitor = new TestVisitor();
            const result = session.registerVisitor(visitor);
            expect(result).toBe(session);
        });
    });

    describe('Visitor event notifications', () => {
        it('should notify visitors on claim', async () => {
            const session = createSession();
            const visitor = new TestVisitor();
            session.registerVisitor(visitor);

            await session.claim(capGrant('execute'));

            const assertEvents = visitor.events.filter(e => e.type === 'claim');
            expect(assertEvents.length).toBe(1);
            expect(assertEvents[0]?.args[0]).toBe(session.id);
        });

        it('should notify visitors on fork', () => {
            const session = createSession();
            const visitor = new TestVisitor();
            session.registerVisitor(visitor);

            const child = session.fork({ add: [claim(secGrant('TEST_SECRET'))] });

            const forkEvents = visitor.events.filter(e => e.type === 'fork');
            expect(forkEvents.length).toBe(1);
            expect(forkEvents[0]?.args[0]).toBe(session.id);  // parent
            expect(forkEvents[0]?.args[1]).toBe(child.id);  // child
        });
    });

    describe('Visitor inheritance (R-OPT-03)', () => {
        it('forked session should inherit visitors', () => {
            const parent = createSession();
            const visitor = new TestVisitor();
            parent.registerVisitor(visitor);

            const child = parent.fork({ add: [claim(secGrant('KEY'))] });

            expect(child.visitors.length).toBe(1);
            expect(child.visitors[0]).toBe(visitor);
        });

        it('root session should start with no visitors', () => {
            const session = createSession();
            expect(session.visitors.length).toBe(0);
        });

        it('child events should notify inherited visitors', async () => {
            const root = createSession();
            const visitor = new TestVisitor();
            root.registerVisitor(visitor);

            const child = root.fork({ add: [claim(secGrant('A'))] });
            await child.claim(capGrant('execute'));

            // Should have: fork event from parent, claim from child
            expect(visitor.events.length).toBe(2);
            expect(visitor.events[0]?.type).toBe('fork');
            expect(visitor.events[1]?.type).toBe('claim');
        });
    });

    describe('Lineage tracking', () => {
        it('forked session should have parentId', () => {
            const parent = createSession();
            const child = parent.fork({ add: [claim(secGrant('KEY'))] });

            expect(child.parentId).toBe(parent.id);
        });

        it('root session should not have parentId', () => {
            const session = createSession();
            expect(session.parentId).toBeUndefined();
        });

        it('should enable lineage tracking across generations', () => {
            const root = createSession();
            const child = root.fork({ add: [claim(secGrant('A'))] });
            const grandchild = child.fork({ add: [claim(secGrant('B'))] });

            expect(grandchild.parentId).toBe(child.id);
            expect(child.parentId).toBe(root.id);
            expect(root.parentId).toBeUndefined();
        });
    });

    describe('Multiple visitors', () => {
        it('should notify all registered visitors', async () => {
            const session = createSession();
            const visitor1 = new TestVisitor();
            const visitor2 = new TestVisitor();

            session.registerVisitor(visitor1);
            session.registerVisitor(visitor2);

            await session.claim(capGrant('execute'));

            expect(visitor1.events.length).toBe(1);
            expect(visitor2.events.length).toBe(1);
        });
    });

    describe('Visitor safety', () => {
        it('should continue on visitor error', async () => {
            const session = createSession();
            const badVisitor: Observer = {
                onClaim() {
                    throw new Error('Visitor error');
                },
            };
            const goodVisitor = new TestVisitor();

            session.registerVisitor(badVisitor);
            session.registerVisitor(goodVisitor);

            // Should not throw
            await session.claim(capGrant('execute'));

            // Good visitor should still have received the event
            expect(goodVisitor.events.length).toBe(1);
        });
    });
});
