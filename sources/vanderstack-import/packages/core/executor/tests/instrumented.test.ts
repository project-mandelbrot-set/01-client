/**
 * InstrumentedExecutor Tests
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { InstrumentedExecutor, wrapWithTelemetry } from '../src/index.js';
import type { IExecutor, ExecutorResult, ExecutorOptions } from '../src/types.js';
import { capGrant } from '@mset/grants';

// Mock executor for testing
class MockTestExecutor implements IExecutor {
    readonly requiredGrant = capGrant('execute');
    readonly priority = 10;
    public calls: Array<{ command: string; options?: ExecutorOptions }> = [];

    async execute(command: string, options?: ExecutorOptions): Promise<ExecutorResult> {
        this.calls.push({ command, options });

        if (command.includes('fail')) {
            return {
                traced: false,
                command,
                output: '',
                error: 'Command failed',
                mode: 'execute',
                failureType: 'command',
            };
        }

        return {
            traced: false,
            command,
            output: 'success',
            mode: 'execute',
            durationMs: 100,
        };
    }
}

describe('InstrumentedExecutor', () => {
    let mockExecutor: MockTestExecutor;

    beforeEach(() => {
        mockExecutor = new MockTestExecutor();
    });

    it('should delegate to inner executor', async () => {
        const instrumented = new InstrumentedExecutor(mockExecutor);

        const result = await instrumented.execute('uptime');

        expect(mockExecutor.calls).toHaveLength(1);
        expect(mockExecutor.calls[0].command).toBe('uptime');
        expect(result.output).toBe('success');
    });

    it('should preserve executor grant', () => {
        const instrumented = new InstrumentedExecutor(mockExecutor);
        expect(instrumented.requiredGrant).toEqual(mockExecutor.requiredGrant);
    });

    it('should preserve executor priority', () => {
        const instrumented = new InstrumentedExecutor(mockExecutor);
        expect(instrumented.priority).toBe(10);
    });

    it('should handle failed commands', async () => {
        const instrumented = new InstrumentedExecutor(mockExecutor);

        const result = await instrumented.execute('fail-command');

        expect(result.error).toBe('Command failed');
        expect(result.failureType).toBe('command');
    });

    it('should pass through options', async () => {
        const instrumented = new InstrumentedExecutor(mockExecutor);

        await instrumented.execute('ls', {
            cwd: '/tmp',
            target: 'remote-host',
        });

        expect(mockExecutor.calls[0].options?.cwd).toBe('/tmp');
        expect(mockExecutor.calls[0].options?.target).toBe('remote-host');
    });

    it('should support custom span name', async () => {
        const instrumented = new InstrumentedExecutor(mockExecutor, 'custom-span');

        // Just verify it doesn't throw
        const result = await instrumented.execute('test');
        expect(result.mode).toBe('execute');
    });
});

describe('wrapWithTelemetry', () => {
    it('should return an InstrumentedExecutor', () => {
        const mockExecutor = new MockTestExecutor();
        const wrapped = wrapWithTelemetry(mockExecutor);

        expect(wrapped).toBeInstanceOf(InstrumentedExecutor);
    });

    it('should support custom span name', () => {
        const mockExecutor = new MockTestExecutor();
        const wrapped = wrapWithTelemetry(mockExecutor, 'my-executor');

        expect(wrapped).toBeInstanceOf(InstrumentedExecutor);
    });
});
