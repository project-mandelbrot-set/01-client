/**
 * RealStreamingExecutor Tests
 */

import { describe, it, expect } from 'vitest';
import { RealStreamingExecutor, realStreamingExecutor } from '../src/real/index.js';
import type { StreamChunk } from '../src/types.js';

describe('RealStreamingExecutor', () => {
    describe('executeStream', () => {
        it('should yield stdout chunks for echo command', async () => {
            const chunks: StreamChunk[] = [];

            for await (const chunk of realStreamingExecutor.executeStream('echo "hello world"')) {
                chunks.push(chunk);
            }

            // Should have at least stdout and exit
            expect(chunks.length).toBeGreaterThanOrEqual(2);

            const stdoutChunks = chunks.filter(c => c.type === 'stdout');
            const exitChunks = chunks.filter(c => c.type === 'exit');

            expect(stdoutChunks.length).toBeGreaterThanOrEqual(1);
            expect(exitChunks.length).toBe(1);

            // Check content
            const allStdout = stdoutChunks.map(c => c.data).join('');
            expect(allStdout.trim()).toBe('hello world');

            // Check exit code
            expect(exitChunks[0]?.code).toBe(0);
        });

        it('should yield stderr chunks for error output', async () => {
            const chunks: StreamChunk[] = [];

            for await (const chunk of realStreamingExecutor.executeStream('echo "error" >&2')) {
                chunks.push(chunk);
            }

            const stderrChunks = chunks.filter(c => c.type === 'stderr');
            expect(stderrChunks.length).toBeGreaterThanOrEqual(1);

            const allStderr = stderrChunks.map(c => c.data).join('');
            expect(allStderr.trim()).toBe('error');
        });

        it('should include timestamps on all chunks', async () => {
            const chunks: StreamChunk[] = [];
            const before = new Date();

            for await (const chunk of realStreamingExecutor.executeStream('echo "test"')) {
                chunks.push(chunk);
            }

            const after = new Date();

            for (const chunk of chunks) {
                expect(chunk.timestamp).toBeInstanceOf(Date);
                expect(chunk.timestamp.getTime()).toBeGreaterThanOrEqual(before.getTime());
                expect(chunk.timestamp.getTime()).toBeLessThanOrEqual(after.getTime());
            }
        });

        it('should invoke onStdout callback', async () => {
            const stdoutData: string[] = [];

            for await (const chunk of realStreamingExecutor.executeStream('echo "callback test"', {
                onStdout: (data) => stdoutData.push(data),
            })) {
                // consume iterator
            }

            expect(stdoutData.length).toBeGreaterThanOrEqual(1);
            expect(stdoutData.join('').trim()).toBe('callback test');
        });

        it('should invoke onExit callback with exit code', async () => {
            let exitCode: number | undefined;

            for await (const chunk of realStreamingExecutor.executeStream('exit 0', {
                onExit: (code) => { exitCode = code; },
            })) {
                // consume iterator
            }

            expect(exitCode).toBe(0);
        });

        it('should handle non-zero exit codes', async () => {
            const chunks: StreamChunk[] = [];

            for await (const chunk of realStreamingExecutor.executeStream('exit 42')) {
                chunks.push(chunk);
            }

            const exitChunk = chunks.find(c => c.type === 'exit');
            expect(exitChunk?.code).toBe(42);
        });
    });

    describe('execute (buffered)', () => {
        it('should return buffered result', async () => {
            const result = await realStreamingExecutor.execute('echo "buffered"');

            expect(result.output.trim()).toBe('buffered');
            expect(result.mode).toBe('execute');
            expect(result.traced).toBe(false);
        });

        it('should return error for non-zero exit', async () => {
            const result = await realStreamingExecutor.execute('exit 1');

            expect(result.error).toBeDefined();
            expect(result.error).toContain('1');
        });
    });

    describe('class instantiation', () => {
        it('should have correct requiredGrant', () => {
            const executor = new RealStreamingExecutor();
            expect(executor.requiredGrant).toBeDefined();
        });

        it('should have priority of 100', () => {
            const executor = new RealStreamingExecutor();
            expect(executor.priority).toBe(100);
        });
    });
});
