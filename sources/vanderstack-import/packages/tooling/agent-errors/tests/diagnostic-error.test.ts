/**
 * Tests for AgentDiagnosticError
 */

import { describe, it, expect } from 'vitest';
import { AgentDiagnosticError } from '../src/index.js';

describe('AgentDiagnosticError', () => {
    it('should format message with diagnostics', () => {
        const error = new AgentDiagnosticError('Fork failed', {
            operation: 'fork',
            attempted: ['SecretsExtension', 'TopologyExtension'],
            suggestions: ['Add TopologyExtension', 'Check node ID'],
        });

        expect(error.message).toContain('Fork failed');
        expect(error.message).toContain('📋 Diagnostics:');
        expect(error.message).toContain('Operation: fork');
        expect(error.message).toContain('Attempted: SecretsExtension, TopologyExtension');
        expect(error.message).toContain('💡 Suggestions:');
        expect(error.message).toContain('Add TopologyExtension');
    });

    it('should include session in message when provided', () => {
        const error = new AgentDiagnosticError('Fork failed', {
            operation: 'fork',
            attempted: [],
            suggestions: [],
            session: { requestedNode: 'prod-db' },
        });

        expect(error.message).toContain('requestedNode');
        expect(error.message).toContain('prod-db');
    });

    it('should have name AgentDiagnosticError', () => {
        const error = new AgentDiagnosticError('Test', {
            operation: 'test',
            attempted: [],
            suggestions: [],
        });

        expect(error.name).toBe('AgentDiagnosticError');
    });

    it('should expose diagnostics property', () => {
        const diagnostics = {
            operation: 'fork',
            attempted: ['ext1'],
            suggestions: ['fix1'],
            session: { key: 'value' },
        };
        const error = new AgentDiagnosticError('Test', diagnostics);

        expect(error.diagnostics).toEqual(diagnostics);
    });

    it('should serialize to JSON', () => {
        const error = new AgentDiagnosticError('Test', {
            operation: 'fork',
            attempted: ['ext1'],
            suggestions: ['fix1'],
        });

        const json = error.toJSON();
        expect(json.diagnostics.operation).toBe('fork');
    });
});
