/**
 * Tests for executor registry
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { capGrant } from '@mset/grants';
import {
    registerExecutor,
    selectExecutor,
    getRegisteredExecutors,
    traceExecutor,
} from '../src/index.js';
import type { IExecutor, ExecutorResult } from '../src/index.js';

// Mock executor for testing
class MockTestExecutor implements IExecutor {
    readonly requiredGrant = capGrant('mock');
    readonly priority = 50;

    async execute(command: string): Promise<ExecutorResult> {
        return {
            traced: false,
            command,
            output: `[MOCK] ${command}`,
            mode: 'mock',
        };
    }
}

// Real executor for testing
class RealTestExecutor implements IExecutor {
    readonly requiredGrant = capGrant('execute');
    readonly priority = 100;

    async execute(command: string): Promise<ExecutorResult> {
        return {
            traced: false,
            command,
            output: `[REAL] ${command}`,
            mode: 'execute',
        };
    }
}

describe('Executor Registry', () => {
    describe('selectExecutor()', () => {
        beforeEach(() => {
            // Register traceExecutor for these tests (not auto-registered)
            registerExecutor(traceExecutor);
        });

        it('should return undefined when no matching grants', () => {
            const grants = [capGrant('unknown')];
            const executor = selectExecutor(grants);

            // No executor requires 'unknown' capability, so returns undefined
            expect(executor).toBeUndefined();
        });

        it('should select TraceExecutor for trace grant', () => {
            const grants = [capGrant('trace')];
            const executor = selectExecutor(grants);

            expect(executor).toBe(traceExecutor);
        });
    });

    describe('registerExecutor()', () => {
        it('should register new executors', () => {
            const mockExec = new MockTestExecutor();
            registerExecutor(mockExec);

            const registered = getRegisteredExecutors();
            expect(registered).toContain(mockExec);
        });

        it('should select higher priority executor when multiple match', () => {
            const mockExec = new MockTestExecutor();
            const realExec = new RealTestExecutor();

            registerExecutor(mockExec);
            registerExecutor(realExec);

            // With execute grant, should get real executor (priority 100)
            const grants = [capGrant('execute'), capGrant('mock')];
            const executor = selectExecutor(grants);

            expect(executor).toBe(realExec);
        });
    });
});
