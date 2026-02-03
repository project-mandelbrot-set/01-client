/**
 * Tests for error factory
 */
import { describe, it, expect } from 'vitest';
import { errors, wrapError, AgentDiagnosticError } from '../src/index.js';

describe('errors factory', () => {
    describe('connection', () => {
        it('should create connection error with host', () => {
            const err = errors.connection('proxmox-1');
            expect(err).toBeInstanceOf(AgentDiagnosticError);
            expect(err.message).toContain('proxmox-1');
            expect(err.diagnostics.operation).toContain('ssh.connect');
            expect(err.diagnostics.suggestions.length).toBeGreaterThan(0);
        });

        it('should include cause when provided', () => {
            const cause = new Error('Connection refused');
            const err = errors.connection('host', cause);
            expect(err.diagnostics.session?.causeMessage).toBe('Connection refused');
        });
    });

    describe('timeout', () => {
        it('should create timeout error with timing', () => {
            const err = errors.timeout('apt upgrade', 60000);
            expect(err.message).toContain('60000ms');
            expect(err.diagnostics.suggestions.some(s => s.includes('Increase timeout'))).toBe(true);
        });
    });

    describe('permission', () => {
        it('should create permission error for read', () => {
            const err = errors.permission('/etc/secrets', 'read');
            expect(err.message).toContain('Permission denied');
            expect(err.message).toContain('read');
            expect(err.diagnostics.session?.operation).toBe('read');
        });
    });

    describe('secretNotFound', () => {
        it('should create secret not found error', () => {
            const err = errors.secretNotFound('API_KEY', ['SECRET_1', 'SECRET_2']);
            expect(err.message).toContain('API_KEY');
            expect(err.diagnostics.suggestions.some(s => s.includes('SECRET_1'))).toBe(true);
        });

        it('should handle empty available keys', () => {
            const err = errors.secretNotFound('KEY');
            expect(err.diagnostics.suggestions.some(s => s.includes('No secrets loaded'))).toBe(true);
        });
    });

    describe('vaultNotLoaded', () => {
        it('should suggest loading vault', () => {
            const err = errors.vaultNotLoaded();
            expect(err.diagnostics.suggestions.some(s => s.includes('vault()'))).toBe(true);
        });
    });

    describe('fileNotFound', () => {
        it('should include path and host', () => {
            const err = errors.fileNotFound('/tmp/config.json', 'server-1');
            expect(err.message).toContain('/tmp/config.json');
            expect(err.message).toContain('server-1');
        });
    });

    describe('jsonParse', () => {
        it('should include content preview', () => {
            const err = errors.jsonParse('not json', 'curl api');
            expect(err.diagnostics.session?.contentPreview).toContain('not json');
        });
    });

    describe('transferFailed', () => {
        it('should include source and destination', () => {
            const err = errors.transferFailed('/tmp/file', 'dest', '/data/file');
            expect(err.message).toContain('/tmp/file');
            expect(err.message).toContain('dest');
        });
    });

    describe('deploymentFailed', () => {
        it('should include step name', () => {
            const err = errors.deploymentFailed('update-config');
            expect(err.message).toContain('update-config');
        });
    });

    describe('serviceOperation', () => {
        it('should include service and operation', () => {
            const err = errors.serviceOperation('nginx', 'restart');
            expect(err.diagnostics.suggestions.some(s => s.includes('journalctl'))).toBe(true);
        });
    });
});

describe('wrapError', () => {
    it('should wrap plain error', () => {
        const err = wrapError(new Error('Something failed'), { operation: 'test.op' });
        expect(err).toBeInstanceOf(AgentDiagnosticError);
        expect(err.diagnostics.operation).toBe('test.op');
    });

    it('should add session to existing diagnostic error', () => {
        const original = errors.connection('host');
        const wrapped = wrapError(original, { operation: 'wrapper', host: 'new-host' });
        expect(wrapped.diagnostics.session?.host).toBe('new-host');
    });
});
