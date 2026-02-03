/**
 * Tests for createSession factory
 */

import { describe, it, expect } from 'vitest';
import { createSession } from '../src/index.js';

describe('createSession()', () => {
    it('should create a session with only trace capability', () => {
        const session = createSession();

        expect(session.grants.length).toBe(1);
        // Check that the grant has the cap brand
        const grant = session.grants[0] as Record<symbol, string>;
        expect(grant[Symbol.for('__cap')]).toBe('trace');
    });

    it('should create distinct sessions each time', () => {
        const session1 = createSession();
        const session2 = createSession();

        expect(session1).not.toBe(session2);
    });
});
