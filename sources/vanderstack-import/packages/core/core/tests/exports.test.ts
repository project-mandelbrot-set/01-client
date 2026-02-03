import { describe, it, expect } from 'vitest';

// Import everything from the package to verify exports
import * as core from '../src/index.js';

describe('@mset/core exports', () => {
    describe('executor system', () => {
        it('should export handlerRegistry', () => {
            expect(core.handlerRegistry).toBeDefined();
        });

        it('should export DEFAULT_EXECUTION_MODE', () => {
            expect(core.DEFAULT_EXECUTION_MODE).toBeDefined();
        });
    });

    describe('grant factories', () => {
        it('should export capGrant', () => {
            expect(core.capGrant).toBeDefined();
        });

        it('should export secGrant', () => {
            expect(core.secGrant).toBeDefined();
        });

        it('should export platGrant', () => {
            expect(core.platGrant).toBeDefined();
        });

        it('should export topoGrant', () => {
            expect(core.topoGrant).toBeDefined();
        });

        it('should export stateGrant', () => {
            expect(core.stateGrant).toBeDefined();
        });

        it('should export resourceGrant', () => {
            expect(core.resourceGrant).toBeDefined();
        });

        it('should export envGrant', () => {
            expect(core.envGrant).toBeDefined();
        });
    });

    describe('grant introspection', () => {
        it('should export isCapGrant', () => {
            expect(core.isCapGrant).toBeDefined();
        });

        it('should export isSecGrant', () => {
            expect(core.isSecGrant).toBeDefined();
        });

        it('should export isPlatGrant', () => {
            expect(core.isPlatGrant).toBeDefined();
        });

        it('should export isTopoGrant', () => {
            expect(core.isTopoGrant).toBeDefined();
        });

        it('should export isStateGrant', () => {
            expect(core.isStateGrant).toBeDefined();
        });

        it('should export isResourceGrant', () => {
            expect(core.isResourceGrant).toBeDefined();
        });

        it('should export getCapValue', () => {
            expect(core.getCapValue).toBeDefined();
        });

        it('should export getSecValue', () => {
            expect(core.getSecValue).toBeDefined();
        });

        it('should export getPlatValue', () => {
            expect(core.getPlatValue).toBeDefined();
        });

        it('should export getTopoValue', () => {
            expect(core.getTopoValue).toBeDefined();
        });

        it('should export getStateValue', () => {
            expect(core.getStateValue).toBeDefined();
        });

        it('should export getResourceValue', () => {
            expect(core.getResourceValue).toBeDefined();
        });

        it('should export getTopologyPath', () => {
            expect(core.getTopologyPath).toBeDefined();
        });

        it('should export isAtLocation', () => {
            expect(core.isAtLocation).toBeDefined();
        });

        it('should export getCapabilities', () => {
            expect(core.getCapabilities).toBeDefined();
        });

        it('should export getSecrets', () => {
            expect(core.getSecrets).toBeDefined();
        });

        it('should export getPlatforms', () => {
            expect(core.getPlatforms).toBeDefined();
        });

        it('should export getResources', () => {
            expect(core.getResources).toBeDefined();
        });

        it('should export getStateKeys', () => {
            expect(core.getStateKeys).toBeDefined();
        });
    });

    describe('agent errors', () => {
        it('should export AgentDiagnosticError', () => {
            expect(core.AgentDiagnosticError).toBeDefined();
        });
    });

    describe('pipeline system', () => {
        it('should export AuditedPipeline', () => {
            expect(core.AuditedPipeline).toBeDefined();
        });

        it('should export createPipeline', () => {
            expect(core.createPipeline).toBeDefined();
        });

        it('should export PipelineExtension', () => {
            expect(core.PipelineExtension).toBeDefined();
        });

        it('should export createPipelineExtension', () => {
            expect(core.createPipelineExtension).toBeDefined();
        });
    });
});
