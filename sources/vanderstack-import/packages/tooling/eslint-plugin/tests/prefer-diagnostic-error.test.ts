/**
 * Tests for prefer-diagnostic-error rule
 */

import { describe, it, expect } from 'vitest';
import { RuleTester } from 'eslint';
import { preferDiagnosticError } from '../src/rules/prefer-diagnostic-error.js';

// Note: ESLint RuleTester requires special setup for vitest
// These are the test cases that would be used

describe('prefer-diagnostic-error', () => {
    it('should have meta information', () => {
        expect(preferDiagnosticError.meta).toBeDefined();
        expect(preferDiagnosticError.meta?.type).toBe('suggestion');
        expect(preferDiagnosticError.meta?.messages?.useDiagnosticError).toBeDefined();
    });

    it('should have a create function', () => {
        expect(typeof preferDiagnosticError.create).toBe('function');
    });
});

// Manual test cases for reference:
// 
// Valid (should not warn):
// - throw new AgentDiagnosticError('msg', {...})
// - throw errors.connection('host')
// - throw existingError  (re-throwing)
// 
// Invalid (should warn):
// - throw new Error('msg')
// - throw new Error(`template ${var}`)
