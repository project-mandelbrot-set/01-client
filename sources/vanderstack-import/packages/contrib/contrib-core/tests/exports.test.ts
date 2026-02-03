import { describe, it, expect } from 'vitest';

// Import everything from the package to verify exports
import * as contribCore from '../src/index.js';

describe('@mset/contrib-core exports', () => {
    describe('session forking', () => {
        it('should export forkWith', () => {
            expect(contribCore.forkWith).toBeDefined();
        });

        it('should export ForkBuilder', () => {
            expect(contribCore.ForkBuilder).toBeDefined();
        });
    });

    describe('session factory', () => {
        it('should export createSession', () => {
            expect(contribCore.createSession).toBeDefined();
        });
    });

    describe('secret providers', () => {
        it('should export SecretSourceChain', () => {
            expect(contribCore.SecretSourceChain).toBeDefined();
        });

        it('should export createSecretChain', () => {
            expect(contribCore.createSecretChain).toBeDefined();
        });

        it('should export EnvSecretSource', () => {
            expect(contribCore.EnvSecretSource).toBeDefined();
        });

        it('should export VaultSecretSource', () => {
            expect(contribCore.VaultSecretSource).toBeDefined();
        });

        it('should export SatchelSecretSource', () => {
            expect(contribCore.SatchelSecretSource).toBeDefined();
        });

        it('should export createResolverFromProvider', () => {
            expect(contribCore.createResolverFromProvider).toBeDefined();
        });

        it('should export createResolverFromMap', () => {
            expect(contribCore.createResolverFromMap).toBeDefined();
        });

        it('should export chainResolvers', () => {
            expect(contribCore.chainResolvers).toBeDefined();
        });
    });

    describe('topology', () => {
        it('should export TopologyGraph', () => {
            expect(contribCore.TopologyGraph).toBeDefined();
        });

        it('should export createTopologyGraph', () => {
            expect(contribCore.createTopologyGraph).toBeDefined();
        });

        it('should export getTopologyGraph', () => {
            expect(contribCore.getTopologyGraph).toBeDefined();
        });

        it('should export resetTopologyGraph', () => {
            expect(contribCore.resetTopologyGraph).toBeDefined();
        });
    });

    describe('grant introspection', () => {
        it('should export getTopologyPath', () => {
            expect(contribCore.getTopologyPath).toBeDefined();
        });

        it('should export isAtLocation', () => {
            expect(contribCore.isAtLocation).toBeDefined();
        });

        it('should export getCapabilities', () => {
            expect(contribCore.getCapabilities).toBeDefined();
        });

        it('should export getSecrets', () => {
            expect(contribCore.getSecrets).toBeDefined();
        });

        it('should export getPlatforms', () => {
            expect(contribCore.getPlatforms).toBeDefined();
        });

        it('should export getResources', () => {
            expect(contribCore.getResources).toBeDefined();
        });
    });

    describe('executor registration', () => {
        it('should export registerExecutor', () => {
            expect(contribCore.registerExecutor).toBeDefined();
        });

        it('should export getRegisteredExecutors', () => {
            expect(contribCore.getRegisteredExecutors).toBeDefined();
        });
    });

    describe('audit', () => {
        it('should export AuditCollector', () => {
            expect(contribCore.AuditCollector).toBeDefined();
        });

        it('should export globalAudit', () => {
            expect(contribCore.globalAudit).toBeDefined();
        });

        it('should export AuditVisitor', () => {
            expect(contribCore.AuditVisitor).toBeDefined();
        });

        it('should export createAuditVisitor', () => {
            expect(contribCore.createAuditVisitor).toBeDefined();
        });
    });
});
