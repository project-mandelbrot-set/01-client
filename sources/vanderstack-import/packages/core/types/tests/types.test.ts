import { describe, it, expect } from 'vitest';
import { DEFAULT_EXECUTION_MODE } from '../src/index.js';
import type {
    NodeTypes,
    NodeType,
    ConnectionMethods,
    ConnectionMethod,
    AuditEvents,
    AuditEvent,
    GrantTypes,
    GrantType,
    ExecutionModes,
    ExecutionMode,
    StateRegistry,
} from '../src/index.js';

describe('@mset/types', () => {
    describe('DEFAULT_EXECUTION_MODE', () => {
        it('should be "inherit"', () => {
            expect(DEFAULT_EXECUTION_MODE).toBe('inherit');
        });
    });

    describe('NodeTypes', () => {
        // Type-level test: these would fail to compile if types are wrong
        it('should have expected built-in node types', () => {
            const nodeTypes: NodeType[] = [
                'host',
                'local',
                'lxc',
                'docker',
                'k8s-pod',
                'tailscale',
                'vm',
            ];

            expect(nodeTypes).toContain('host');
            expect(nodeTypes).toContain('local');
            expect(nodeTypes).toContain('lxc');
            expect(nodeTypes).toContain('docker');
        });
    });

    describe('ConnectionMethods', () => {
        it('should have expected built-in connection methods', () => {
            const methods: ConnectionMethod[] = [
                'ssh',
                'lxc',
                'docker',
                'tailscale',
                'k8s-exec',
                'local',
            ];

            expect(methods).toContain('ssh');
            expect(methods).toContain('lxc');
            expect(methods).toContain('docker');
            expect(methods).toContain('local');
        });
    });

    describe('AuditEvents', () => {
        it('should have expected built-in audit events', () => {
            const events: AuditEvent[] = [
                'exec',
                'claim',
                'fork',
                'use',
                'close',
                'evidence',
                'stream:started',
                'stream:completed',
                'stream:error',
                'secret:resolved',
                'secret:missed',
                'provider:invoked',
                'command:executed',
                'lxc:entered',
                'ssh:connected',
                'file:read',
                'file:written',
                'state:changed',
            ];

            expect(events).toContain('exec');
            expect(events).toContain('fork');
            expect(events).toContain('ssh:connected');
        });
    });

    describe('GrantTypes', () => {
        it('should have expected built-in grant types', () => {
            const types: GrantType[] = [
                'capability',
                'secret',
                'platform',
                'topology',
                'environment',
            ];

            expect(types).toContain('capability');
            expect(types).toContain('secret');
            expect(types).toContain('platform');
        });
    });

    describe('ExecutionModes', () => {
        it('should have expected built-in execution modes', () => {
            const modes: ExecutionMode[] = [
                'real',
                'mock',
                'trace',
                'dryrun',
                'inherit',
            ];

            expect(modes).toContain('real');
            expect(modes).toContain('mock');
            expect(modes).toContain('trace');
            expect(modes).toContain('dryrun');
            expect(modes).toContain('inherit');
        });
    });

    describe('StateRegistry', () => {
        // StateRegistry is empty by default and filled by module augmentation
        // This test just verifies the interface exists
        it('should be an interface that can be augmented', () => {
            // TypeScript compilation of this file verifies the interface exists
            // Runtime-wise, we just verify the import succeeded
            const registry: StateRegistry = {};
            expect(registry).toBeDefined();
        });
    });
});
