import { describe, it, expect } from 'vitest';
import { ForkBuilder, forkWith, forkSession } from '../src/index.js';
import { capGrant, topoGrant, resourceGrant, secGrant, platGrant } from '@mset/grants';

describe('ForkBuilder', () => {
    describe('Basic API', () => {
        it('should create an empty builder', () => {
            const builder = forkWith();
            expect(builder).toBeInstanceOf(ForkBuilder);
            expect(builder.grants).toHaveLength(0);
        });

        it('should accumulate grants', () => {
            const builder = forkWith()
                .cap('execute')
                .topo('prod-server');

            expect(builder.grants).toHaveLength(2);
        });
    });

    describe('Grant methods', () => {
        it('should add capability grants', () => {
            const builder = forkWith().cap('execute');
            expect(builder.grants).toHaveLength(1);
        });

        it('should add secret grants', () => {
            const builder = forkWith().sec('SSH_KEY');
            expect(builder.grants).toHaveLength(1);
        });

        it('should add platform grants', () => {
            const builder = forkWith().plat('linux');
            expect(builder.grants).toHaveLength(1);
        });

        it('should add topology grants', () => {
            const builder = forkWith().topo('prod-web-1');
            expect(builder.grants).toHaveLength(1);
        });

        it('should add state grants', () => {
            const builder = forkWith().state('tailscale:status');
            expect(builder.grants).toHaveLength(1);
        });

        it('should add resource grants', () => {
            const builder = forkWith().resource('ssh-connection');
            expect(builder.grants).toHaveLength(1);
        });
    });

    describe('build()', () => {
        it('should create a session with accumulated grants', () => {
            const session = forkWith()
                .cap('execute')
                .topo('prod-server')
                .resource('ssh-connection')
                .build();

            expect(session).toBeDefined();
            expect(session.grants).toHaveLength(3);
        });

        it('should create a session that can use providers', () => {
            const session = forkWith()
                .cap('execute')
                .build();

            // Session should have the grants array accessible
            expect(session.grants.length).toBeGreaterThan(0);
        });
    });

    describe('Fluent chaining', () => {
        it('should support full chain for SSH-like fork', () => {
            const hostname = 'prod-web-1';

            const session = forkWith()
                .cap('execute')
                .topo(hostname)
                .resource('ssh-connection')
                .build();

            expect(session.grants).toHaveLength(3);
        });

        it('should support complex multi-grant chains', () => {
            const session = forkWith()
                .cap('execute')
                .sec('SSH_KEY')
                .plat('linux')
                .topo('jumpbox')
                .state('connected-at')
                .resource('ssh-connection')
                .build();

            expect(session.grants).toHaveLength(6);
        });
    });
});

describe('forkSession', () => {
    it('should create a session from grant arguments', () => {
        const session = forkSession(
            capGrant('execute'),
            topoGrant('prod-server'),
        );

        expect(session).toBeDefined();
        expect(session.grants).toHaveLength(2);
    });

    it('should handle multiple grants', () => {
        const session = forkSession(
            capGrant('execute'),
            topoGrant('prod-web-1'),
            resourceGrant('ssh-connection'),
        );

        expect(session.grants).toHaveLength(3);
    });

    it('should work with a single grant', () => {
        const session = forkSession(capGrant('trace'));
        expect(session.grants).toHaveLength(1);
    });
});

describe('Type inference (compile-time verification)', () => {
    // These tests verify that types are correctly inferred
    // They will fail to compile if type inference is broken

    it('should infer builder types correctly', () => {
        const builder = forkWith()
            .cap('execute')
            .topo('host');

        // If types are correct, this compiles without error
        // The grants array should be accessible
        expect(builder.grants.length).toBeGreaterThan(0);
    });

    it('should infer session types correctly', () => {
        const session = forkWith()
            .cap('execute')
            .build();

        // If types are correct, grants should be accessible
        expect(session.grants.length).toBeGreaterThan(0);
    });
});
