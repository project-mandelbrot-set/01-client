/**
 * Fork Builder Tests
 * 
 * Tests for the PendingFork helper pattern.
 */

import { describe, it, expect, vi } from 'vitest';
import { createSession } from '../src/factory.js';
import { createPendingFork, forkIntentToOptions } from '../src/helpers/fork-builder.js';
import { capGrant, secGrant, createValidatedClaim } from '@mset/grants';
import type { Grant, ValidatedClaim, CapGrant } from '@mset/grants';

// Helper to create a validated claim for tests
function claim<G extends Grant>(grant: G): ValidatedClaim<G> {
    return createValidatedClaim(grant, 'bootstrap', 'test');
}

describe('Fork Builder', () => {
    describe('forkIntentToOptions', () => {
        it('should convert empty intent to minimal options', () => {
            const options = forkIntentToOptions({
                additions: [],
                removals: [],
            });

            expect(options.add).toEqual([]);
            expect(options.drop).toBeUndefined();
        });

        it('should include drop claims for removals', () => {
            const modeClaim = claim(capGrant('mode:real'));
            const execClaim = claim(capGrant('execute'));

            const options = forkIntentToOptions({
                additions: [],
                removals: [modeClaim, execClaim] as ValidatedClaim<Grant>[],
            });

            expect(options.drop).toHaveLength(2);
            expect(options.drop?.[0]).toBe(modeClaim);
            expect(options.drop?.[1]).toBe(execClaim);
        });

        it('should pass through additions', () => {
            const execClaim = claim(capGrant('execute'));
            const options = forkIntentToOptions({
                additions: [execClaim],
                removals: [],
            });

            expect(options.add).toHaveLength(1);
            expect(options.add[0]).toBe(execClaim);
        });
    });

    describe('createPendingFork', () => {
        it('should create a pending fork with empty intent', () => {
            const session = createSession();
            const pending = createPendingFork(session);

            expect(pending.__pending).toBe(true);
            expect(pending.kind).toBe('fork');
            expect(pending.intent.additions).toEqual([]);
            expect(pending.intent.removals).toEqual([]);
        });

        it('should be chainable with add()', () => {
            const session = createSession();
            const execClaim = claim(capGrant('execute'));
            const secretClaim = claim(secGrant('API_KEY'));

            const pending = createPendingFork(session)
                .add(execClaim)
                .add(secretClaim);

            expect(pending.intent.additions).toHaveLength(2);
        });

        it('should be chainable with drop() using typed claims', () => {
            const session = createSession();
            const modeClaim = claim(capGrant('mode:real'));
            const execClaim = claim(capGrant('execute'));

            const pending = createPendingFork(session)
                .drop(modeClaim)
                .drop(execClaim);

            expect(pending.intent.removals).toHaveLength(2);
        });

        it('should support because() for audit reasons', () => {
            const session = createSession();

            const pending = createPendingFork(session)
                .because('Creating isolated test environment');

            expect(pending.intent.reason).toBe('Creating isolated test environment');
        });

        it('should chain multiple operations together', () => {
            const session = createSession();
            const execClaim = claim(capGrant('execute'));
            const modeClaim = claim(capGrant('mode:real'));

            const pending = createPendingFork(session)
                .add(execClaim)
                .drop(modeClaim)
                .because('Escalating with safety constraints');

            expect(pending.intent.additions).toHaveLength(1);
            expect(pending.intent.removals).toHaveLength(1);
            expect(pending.intent.reason).toBe('Escalating with safety constraints');
        });
    });

    describe('describe()', () => {
        it('should describe empty fork', () => {
            const session = createSession();
            const pending = createPendingFork(session);

            expect(pending.describe()).toBe('Fork (no changes)');
        });

        it('should describe additions', () => {
            const session = createSession();
            const execClaim = claim(capGrant('execute'));

            const pending = createPendingFork(session)
                .add(execClaim);

            expect(pending.describe()).toBe('Fork (+1 grants)');
        });

        it('should describe removals', () => {
            const session = createSession();
            const modeClaim = claim(capGrant('mode:real'));
            const execClaim = claim(capGrant('execute'));

            const pending = createPendingFork(session)
                .drop(modeClaim)
                .drop(execClaim);

            expect(pending.describe()).toBe('Fork (-2 grants)');
        });

        it('should describe both additions and removals', () => {
            const session = createSession();
            const execClaim = claim(capGrant('execute'));
            const modeClaim = claim(capGrant('mode:real'));

            const pending = createPendingFork(session)
                .add(execClaim)
                .drop(modeClaim);

            expect(pending.describe()).toBe('Fork (+1 grants, -1 grants)');
        });

        it('should include reason in description', () => {
            const session = createSession();
            const modeClaim = claim(capGrant('mode:real'));

            const pending = createPendingFork(session)
                .drop(modeClaim)
                .because('Safety first');

            expect(pending.describe()).toBe('Fork (-1 grants): Safety first');
        });
    });

    describe('execute()', () => {
        it('should return a promise', () => {
            const session = createSession();
            const pending = createPendingFork(session);

            const result = pending.execute();
            expect(result).toBeInstanceOf(Promise);
        });

        it('should fork the session with the intent', async () => {
            const session = createSession();
            const execClaim = claim(capGrant('execute'));

            const pending = createPendingFork(session)
                .add(execClaim);

            const child = await pending.execute();

            expect(child.hasCapability('execute')).toBe(true);
        });
    });

    describe('thenable behavior', () => {
        it('should be awaitable', async () => {
            const session = createSession();
            const execClaim = claim(capGrant('execute'));

            const child = await createPendingFork(session)
                .add(execClaim);

            expect(child.hasCapability('execute')).toBe(true);
        });

        it('should work with Promise.all', async () => {
            const session = createSession();
            const execClaim = claim(capGrant('execute'));
            const secretClaim = claim(secGrant('API_KEY'));

            const fork1 = createPendingFork(session).add(execClaim);
            const fork2 = createPendingFork(session).add(secretClaim);

            const [child1, child2] = await Promise.all([fork1, fork2]);

            expect(child1.hasCapability('execute')).toBe(true);
            expect(child2.secrets).toContain('API_KEY');
        });
    });

    describe('immutability', () => {
        it('should not mutate original pending fork', () => {
            const session = createSession();
            const execClaim = claim(capGrant('execute'));

            const original = createPendingFork(session);
            const withAdd = original.add(execClaim);

            expect(original.intent.additions).toHaveLength(0);
            expect(withAdd.intent.additions).toHaveLength(1);
        });

        it('should not mutate when chaining drop', () => {
            const session = createSession();
            const modeClaim = claim(capGrant('mode:real'));

            const original = createPendingFork(session);
            const withDrop = original.drop(modeClaim);

            expect(original.intent.removals).toHaveLength(0);
            expect(withDrop.intent.removals).toHaveLength(1);
        });
    });
});
