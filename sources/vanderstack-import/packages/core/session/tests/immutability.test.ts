/**
 * Tests for session immutability
 */

import { describe, it, expect } from 'vitest';
import { capGrant, secGrant, createValidatedClaim } from '@mset/grants';
import { createSession } from '../src/index.js';

// Helper to create validated claims for test
function claim<G>(grant: G) {
    return createValidatedClaim(grant as any, 'bootstrap', 'test');
}

describe('Session Immutability', () => {
    it('claim should return a ValidatedClaim', async () => {
        const session1 = createSession();
        const result = await session1.claim(capGrant('execute'));

        // Should return a ValidatedClaim with 'grant' property
        expect(result).toHaveProperty('grant');
        expect(result).toHaveProperty('claimedAt');
    });

    it('original session should keep its grants after claim', async () => {
        const session1 = createSession();

        // session1 has only 'trace'
        expect(session1.grants.length).toBe(1);

        // Create a claim (does not modify session1)
        await session1.claim(capGrant('execute'));

        // session1 should STILL have only 'trace'
        expect(session1.grants.length).toBe(1);
    });

    it('fork should return a NEW session', () => {
        const session1 = createSession();
        const session2 = session1.fork({ add: [claim(secGrant('SSH_KEY'))] });

        expect(session1).not.toBe(session2);
    });

    it('original session keeps grants after fork', () => {
        const session1 = createSession();
        const initialGrantCount = session1.grants.length;

        session1.fork({ add: [claim(secGrant('SSH_KEY')), claim(secGrant('API_KEY'))] });

        // session1 should be unchanged
        expect(session1.grants.length).toBe(initialGrantCount);
    });
});
