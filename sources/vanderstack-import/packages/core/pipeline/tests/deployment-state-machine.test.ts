/**
 * DeploymentStateMachine Tests
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
    DeploymentStateMachine,
    createDeployment,
    type DeploymentStep,
    type DeploymentSession,
} from '../src/index.js';

describe('DeploymentStateMachine', () => {
    describe('basic execution', () => {
        it('should execute all steps in order', async () => {
            const executionOrder: string[] = [];

            const steps: DeploymentStep[] = [
                { name: 'step-1', execute: async () => { executionOrder.push('step-1'); } },
                { name: 'step-2', execute: async () => { executionOrder.push('step-2'); } },
                { name: 'step-3', execute: async () => { executionOrder.push('step-3'); } },
            ];

            const sm = new DeploymentStateMachine({ steps });
            const result = await sm.run();

            expect(result.success).toBe(true);
            expect(result.state).toBe('complete');
            expect(executionOrder).toEqual(['step-1', 'step-2', 'step-3']);
            expect(result.stepsCompleted).toBe(3);
        });

        it('should pass session between steps', async () => {
            const steps: DeploymentStep[] = [
                {
                    name: 'set-value',
                    execute: async (session) => {
                        session.data['key'] = 'value';
                    }
                },
                {
                    name: 'read-value',
                    execute: async (session) => {
                        expect(session.data['key']).toBe('value');
                    }
                },
            ];

            const sm = new DeploymentStateMachine({ steps });
            const result = await sm.run();

            expect(result.success).toBe(true);
            expect(result.data['key']).toBe('value');
        });

        it('should track duration', async () => {
            const steps: DeploymentStep[] = [
                { name: 'wait', execute: async () => { await delay(50); } },
            ];

            const sm = new DeploymentStateMachine({ steps });
            const result = await sm.run();

            expect(result.durationMs).toBeGreaterThanOrEqual(50);
        });
    });

    describe('failure handling', () => {
        it('should fail on step error', async () => {
            const steps: DeploymentStep[] = [
                { name: 'success', execute: async () => { } },
                { name: 'fail', execute: async () => { throw new Error('Boom!'); } },
            ];

            const sm = new DeploymentStateMachine({ steps });
            const result = await sm.run();

            expect(result.success).toBe(false);
            expect(result.state).toBe('failed');
            expect(result.error?.message).toBe('Boom!');
            expect(result.stepsCompleted).toBe(1);
        });

        it('should auto-rollback on failure', async () => {
            const rollbackOrder: string[] = [];

            const steps: DeploymentStep[] = [
                {
                    name: 'step-1',
                    execute: async () => { },
                    rollback: async () => { rollbackOrder.push('rollback-1'); }
                },
                {
                    name: 'step-2',
                    execute: async () => { },
                    rollback: async () => { rollbackOrder.push('rollback-2'); }
                },
                {
                    name: 'step-3',
                    execute: async () => { throw new Error('Fail'); }
                },
            ];

            const sm = new DeploymentStateMachine({ steps });
            const result = await sm.run();

            expect(result.success).toBe(false);
            expect(result.rollbackPerformed).toBe(true);
            // Rollback should be in reverse order
            expect(rollbackOrder).toEqual(['rollback-2', 'rollback-1']);
            expect(result.rolledBackSteps).toEqual(['step-2', 'step-1']);
        });

        it('should skip rollback when autoRollback is false', async () => {
            const rolled: string[] = [];

            const steps: DeploymentStep[] = [
                { name: 'step-1', execute: async () => { }, rollback: async () => { rolled.push('1'); } },
                { name: 'step-2', execute: async () => { throw new Error('Fail'); } },
            ];

            const sm = new DeploymentStateMachine({
                steps,
                options: { autoRollback: false }
            });
            const result = await sm.run();

            expect(result.success).toBe(false);
            expect(result.rollbackPerformed).toBe(false);
            expect(rolled).toHaveLength(0);
        });
    });

    describe('verification', () => {
        it('should run verify after execute', async () => {
            const order: string[] = [];

            const steps: DeploymentStep[] = [
                {
                    name: 'step',
                    execute: async () => { order.push('execute'); },
                    verify: async () => { order.push('verify'); return true; }
                },
            ];

            const sm = new DeploymentStateMachine({ steps });
            const result = await sm.run();

            expect(result.success).toBe(true);
            expect(order).toEqual(['execute', 'verify']);
        });

        it('should fail on verification failure', async () => {
            const steps: DeploymentStep[] = [
                {
                    name: 'step',
                    execute: async () => { },
                    verify: async () => false
                },
            ];

            const sm = new DeploymentStateMachine({ steps });
            const result = await sm.run();

            expect(result.success).toBe(false);
            expect(result.error?.message).toContain('Verification failed');
        });
    });

    describe('events', () => {
        it('should emit step-start and step-complete events', async () => {
            const events: string[] = [];

            const steps: DeploymentStep[] = [
                { name: 'step-1', execute: async () => { } },
            ];

            const sm = new DeploymentStateMachine({ steps });
            sm.on('step-start', (name) => events.push(`start:${name}`));
            sm.on('step-complete', (name) => events.push(`complete:${name}`));

            await sm.run();

            expect(events).toEqual(['start:step-1', 'complete:step-1']);
        });

        it('should emit state-change events', async () => {
            const states: string[] = [];

            const steps: DeploymentStep[] = [
                { name: 'step-1', execute: async () => { } },
            ];

            const sm = new DeploymentStateMachine({ steps });
            sm.on('state-change', (from, to) => states.push(`${from}->${to}`));

            await sm.run();

            expect(states).toContain('idle->preflight');
            expect(states).toContain('preflight->deploying');
            expect(states).toContain('deploying->complete');
        });
    });

    describe('timeout', () => {
        it('should timeout slow steps', async () => {
            const steps: DeploymentStep[] = [
                { name: 'slow', execute: async () => { await delay(5000); } },
            ];

            const sm = new DeploymentStateMachine({
                steps,
                options: { stepTimeoutMs: 50 }
            });
            const result = await sm.run();

            expect(result.success).toBe(false);
            expect(result.error?.message).toContain('timed out');
        });
    });

    describe('state management', () => {
        it('should start in idle state', () => {
            const sm = new DeploymentStateMachine({ steps: [] });
            expect(sm.getState()).toBe('idle');
        });

        it('should prevent running twice', async () => {
            const steps: DeploymentStep[] = [
                { name: 'slow', execute: async () => { await delay(100); } },
            ];

            const sm = new DeploymentStateMachine({ steps });
            const run1 = sm.run();

            await expect(sm.run()).rejects.toThrow('Cannot run deployment in state');

            await run1; // cleanup
        });

        it('should reset after completion', async () => {
            const steps: DeploymentStep[] = [
                { name: 'step', execute: async () => { } },
            ];

            const sm = new DeploymentStateMachine({ steps });
            await sm.run();

            expect(sm.getState()).toBe('complete');
            sm.reset();
            expect(sm.getState()).toBe('idle');
        });
    });

    describe('createDeployment helper', () => {
        it('should create a deployment state machine', async () => {
            const sm = createDeployment([
                { name: 'step', execute: async () => { } },
            ]);

            const result = await sm.run();
            expect(result.success).toBe(true);
        });
    });
});

// Helper
function delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}
