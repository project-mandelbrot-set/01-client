/**
 * ExecService Tests
 * 
 * ExecService provides mode-aware command execution:
 * - exec() - executes a command using the appropriate executor
 * - execScript() - executes a multi-line script
 */

import { describe, it, expect } from 'vitest';
import { mset } from '../src/kernel/index.js';
import { ExecService, type ExecAPI } from '../src/services/exec/index.js';

describe('ExecService', () => {
    describe('exec()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.exec).toBeDefined();
            expect(typeof chain.exec).toBe('function');
        });

        it('should execute in trace mode by default', async () => {
            const chain = mset(); // mode:trace by default

            const result = await chain.exec('echo hello');

            expect(result).toBeDefined();
            expect(result.command).toBe('echo hello');
            // In trace mode, no actual execution
            expect(result.host).toBe('local');
        });

        it('should return execution result with timing', async () => {
            const chain = mset();

            const result = await chain.exec('uptime');

            expect(result.timing).toBeDefined();
            expect(result.timing.startedAt).toBeInstanceOf(Date);
            expect(result.timing.endedAt).toBeInstanceOf(Date);
            expect(typeof result.timing.durationMs).toBe('number');
        });
    });

    describe('execScript()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.execScript).toBeDefined();
            expect(typeof chain.execScript).toBe('function');
        });

        it('should wrap script in shell', async () => {
            const chain = mset();
            const script = `
                echo "Line 1"
                echo "Line 2"
            `;

            const result = await chain.execScript(script);

            expect(result).toBeDefined();
            // The command should be wrapped in bash -c
            expect(result.command).toContain('bash -c');
        });
    });

    describe('provider integration', () => {
        it('should be auto-used by mset()', () => {
            const chain = mset();

            // exec and execScript should be available directly
            expect(chain.exec).toBeDefined();
            expect(chain.execScript).toBeDefined();
        });

        it('should be usable via explicit use()', () => {
            const chain = mset().use(ExecService);

            expect(chain.exec).toBeDefined();
        });
    });
});
