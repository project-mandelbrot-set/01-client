/**
 * Relay Cross-Host Transfer Tests
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
    relay,
    createMockRelayExecutor,
    verifyEndpoints,
    type FileEndpoint,
    type RelayOptions,
} from '../src/index.js';

describe('relay()', () => {
    describe('command generation', () => {
        it('should generate correct SSH pipe command', async () => {
            const executor = createMockRelayExecutor();

            await relay({
                from: { host: 'source', path: '/tmp/file.tar' },
                to: { host: 'dest', path: '/tmp/file.tar' },
            }, executor);

            expect(executor.commands.length).toBeGreaterThan(0);
            const cmd = executor.commands[0];
            expect(cmd).toContain('ssh');
            expect(cmd).toContain('source');
            expect(cmd).toContain('cat /tmp/file.tar');
            expect(cmd).toContain('dest');
        });

        it('should include ProxyJump for single hop', async () => {
            const executor = createMockRelayExecutor();

            await relay({
                from: { host: 'source', path: '/tmp/file.tar' },
                to: { host: 'dest', path: '/tmp/file.tar' },
                via: 'jump-box',
            }, executor);

            const cmd = executor.commands[0];
            expect(cmd).toContain('-J root@jump-box');
        });

        it('should include ProxyJump for multiple hops', async () => {
            const executor = createMockRelayExecutor();

            await relay({
                from: { host: 'source', path: '/tmp/file.tar' },
                to: { host: 'dest', path: '/tmp/file.tar' },
                via: ['hop1', 'hop2'],
            }, executor);

            const cmd = executor.commands[0];
            expect(cmd).toContain('-J root@hop1,root@hop2');
        });

        it('should include agent forwarding flag', async () => {
            const executor = createMockRelayExecutor();

            await relay({
                from: { host: 'source', path: '/tmp/file.tar' },
                to: { host: 'dest', path: '/tmp/file.tar' },
            }, executor);

            const cmd = executor.commands[0];
            expect(cmd).toContain('-A');
        });

        it('should create destination directory by default', async () => {
            const executor = createMockRelayExecutor();

            await relay({
                from: { host: 'source', path: '/tmp/file.tar' },
                to: { host: 'dest', path: '/data/backups/file.tar' },
            }, executor);

            const cmd = executor.commands[0];
            expect(cmd).toContain('mkdir -p /data/backups');
        });

        it('should use custom SSH user and port', async () => {
            const executor = createMockRelayExecutor();

            await relay({
                from: { host: 'source', path: '/tmp/file.tar', user: 'admin', port: 2222 },
                to: { host: 'dest', path: '/tmp/file.tar', user: 'deploy', port: 3333 },
            }, executor);

            const cmd = executor.commands[0];
            expect(cmd).toContain('admin@source');
            expect(cmd).toContain('-p 2222');
            expect(cmd).toContain('deploy@dest');
            expect(cmd).toContain('-p 3333');
        });
    });

    describe('result handling', () => {
        it('should return success on successful transfer', async () => {
            const executor = createMockRelayExecutor();

            const result = await relay({
                from: { host: 'source', path: '/tmp/file.tar' },
                to: { host: 'dest', path: '/tmp/file.tar' },
            }, executor);

            expect(result.success).toBe(true);
            expect(result.durationMs).toBeGreaterThanOrEqual(0);
            expect(result.command).toBeDefined();
        });

        it('should return failure on executor error', async () => {
            const executor = {
                async exec() {
                    return { stdout: '', stderr: 'Connection refused', exitCode: 1 };
                }
            };

            const result = await relay({
                from: { host: 'source', path: '/tmp/file.tar' },
                to: { host: 'dest', path: '/tmp/file.tar' },
            }, executor);

            expect(result.success).toBe(false);
            expect(result.error?.message).toContain('Relay failed');
        });

        it('should handle timeout', async () => {
            const executor = {
                async exec() {
                    // Simulate slow command
                    await new Promise(resolve => setTimeout(resolve, 100));
                    return { stdout: '', stderr: '', exitCode: 0 };
                }
            };

            const result = await relay({
                from: { host: 'source', path: '/tmp/file.tar' },
                to: { host: 'dest', path: '/tmp/file.tar' },
                timeoutMs: 10, // Very short timeout
            }, executor);

            expect(result.success).toBe(false);
            expect(result.error?.message).toContain('timeout');
        });
    });

    describe('mock execution', () => {
        it('should work without executor (mock mode)', async () => {
            const result = await relay({
                from: { host: 'source', path: '/tmp/file.tar' },
                to: { host: 'dest', path: '/tmp/file.tar' },
            });

            expect(result.success).toBe(true);
        });

        it('should call progress callback in mock mode', async () => {
            const progress: number[] = [];

            await relay({
                from: { host: 'source', path: '/tmp/file.tar' },
                to: { host: 'dest', path: '/tmp/file.tar' },
                onProgress: (pct) => progress.push(pct),
            });

            expect(progress.length).toBeGreaterThan(0);
            expect(progress).toContain(100);
        });
    });
});

describe('createMockRelayExecutor()', () => {
    it('should track executed commands', async () => {
        const executor = createMockRelayExecutor();

        await executor.exec('test command 1');
        await executor.exec('test command 2');

        expect(executor.commands).toEqual(['test command 1', 'test command 2']);
    });

    it('should simulate successful cat commands', async () => {
        const executor = createMockRelayExecutor();

        const result = await executor.exec('ssh host cat /tmp/file');

        expect(result.exitCode).toBe(0);
    });
});

describe('verifyEndpoints()', () => {
    it('should check if source file exists', async () => {
        const executor = createMockRelayExecutor();

        const results = await verifyEndpoints(
            { host: 'source', path: '/tmp/file.tar' },
            { host: 'dest', path: '/tmp/file.tar' },
            undefined,
            executor
        );

        // Mock executor returns success
        expect(results.from).toBe(false); // Mock doesn't include 'OK' in stdout
        expect(results.to).toBe(false);
    });

    it('should work without executor', async () => {
        const results = await verifyEndpoints(
            { host: 'source', path: '/tmp/file.tar' },
            { host: 'dest', path: '/tmp/file.tar' },
        );

        // Without executor, both default to true
        expect(results.from).toBe(true);
        expect(results.to).toBe(true);
    });
});
