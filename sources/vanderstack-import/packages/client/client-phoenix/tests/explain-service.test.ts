/**
 * ExplainService Tests
 * 
 * ExplainService provides debugging and diagnostics:
 * - explainAccess() - Human-readable explanation of capability status
 * - listCapabilities() - List all capabilities
 * - listSecrets() - List all secret grants
 * - showSession() - Get session summary object
 * - describeSession() - Format as human-readable string
 */

import { describe, it, expect } from 'vitest';
import { mset, ExplainService } from '../src/kernel/index.js';

describe('ExplainService', () => {
    describe('explainAccess()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.explainAccess).toBeDefined();
            expect(typeof chain.explainAccess).toBe('function');
        });

        it('should explain present capabilities', () => {
            const chain = mset(); // has mode:trace

            const explanation = chain.explainAccess('mode:trace');

            expect(explanation).toContain('IS present');
            expect(explanation).toContain('✓');
        });

        it('should explain missing capabilities', () => {
            const chain = mset();

            const explanation = chain.explainAccess('mode:real');

            expect(explanation).toContain('NOT present');
            expect(explanation).toContain('mode:trace');
        });
    });

    describe('listCapabilities()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.listCapabilities).toBeDefined();
            expect(typeof chain.listCapabilities).toBe('function');
        });

        it('should return array of capabilities', () => {
            const chain = mset();

            const caps = chain.listCapabilities();

            expect(Array.isArray(caps)).toBe(true);
            expect(caps).toContain('mode:trace');
        });
    });

    describe('listSecrets()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.listSecrets).toBeDefined();
            expect(typeof chain.listSecrets).toBe('function');
        });

        it('should return array of secrets', () => {
            const chain = mset();

            const secrets = chain.listSecrets();

            expect(Array.isArray(secrets)).toBe(true);
        });
    });

    describe('showSession()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.showSession).toBeDefined();
            expect(typeof chain.showSession).toBe('function');
        });

        it('should return session summary object', () => {
            const chain = mset();

            const summary = chain.showSession();

            expect(summary).toBeDefined();
            expect(summary.mode).toBe('mode:trace');
            expect(summary.capabilities).toContain('mode:trace');
            expect(summary.totalGrants).toBeGreaterThan(0);
        });
    });

    describe('describeSession()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.describeSession).toBeDefined();
            expect(typeof chain.describeSession).toBe('function');
        });

        it('should return multiline string', () => {
            const chain = mset();

            const description = chain.describeSession();

            expect(typeof description).toBe('string');
            expect(description).toContain('Session Summary');
            expect(description).toContain('Mode:');
            expect(description).toContain('mode:trace');
        });
    });

    describe('provider integration', () => {
        it('should be auto-used by mset()', () => {
            const chain = mset();

            expect(chain.explainAccess).toBeDefined();
            expect(chain.listCapabilities).toBeDefined();
            expect(chain.listSecrets).toBeDefined();
            expect(chain.showSession).toBeDefined();
            expect(chain.describeSession).toBeDefined();
        });

        it('should be usable via explicit use()', () => {
            const chain = mset().use(ExplainService);

            expect(chain.explainAccess).toBeDefined();
        });
    });
});
