/**
 * RealStreamingExecutor - Streaming command execution
 * 
 * Provides real-time output streaming for long-running commands.
 * 
 * @example
 * import { realStreamingExecutor } from '@mset/executor';
 * 
 * for await (const chunk of realStreamingExecutor.executeStream('apt upgrade -y')) {
 *     if (chunk.type === 'stdout') process.stdout.write(chunk.data ?? '');
 *     if (chunk.type === 'stderr') process.stderr.write(chunk.data ?? '');
 *     if (chunk.type === 'exit') console.log(`Exit code: ${chunk.code}`);
 * }
 */

import { spawn } from 'child_process';
import { capGrant } from '@mset/grants';
import type {
    IStreamingExecutor,
    ExecutorResult,
    ExecutorOptions,
    StreamChunk,
    StreamingExecutorOptions
} from '../types.js';
import { DEFAULT_SAFE_ENV_VARS } from '../types.js';

/**
 * RealStreamingExecutor yields output chunks in real-time.
 * 
 * This executor is ideal for:
 * - Long-running builds
 * - Package upgrades with progress
 * - AI agent interactions
 * - Log tailing
 */
export class RealStreamingExecutor implements IStreamingExecutor {
    readonly requiredGrant = capGrant('execute');
    readonly priority = 100;

    /**
     * Execute a command and return the buffered result.
     * For streaming, use executeStream() instead.
     */
    async execute(command: string, options?: ExecutorOptions): Promise<ExecutorResult> {
        const startTime = Date.now();
        let stdout = '';
        let stderr = '';
        let exitCode = 0;

        try {
            for await (const chunk of this.executeStream(command, options)) {
                if (chunk.type === 'stdout' && chunk.data) {
                    stdout += chunk.data;
                } else if (chunk.type === 'stderr' && chunk.data) {
                    stderr += chunk.data;
                } else if (chunk.type === 'exit') {
                    exitCode = chunk.code ?? 0;
                }
            }

            if (exitCode !== 0) {
                return {
                    traced: false,
                    command,
                    output: stdout,
                    error: stderr || `Exit code ${exitCode}`,
                    mode: 'execute',
                    durationMs: Date.now() - startTime,
                };
            }

            return {
                traced: false,
                command,
                output: stdout,
                mode: 'execute',
                durationMs: Date.now() - startTime,
            };
        } catch (error) {
            return {
                traced: false,
                command,
                output: '',
                error: error instanceof Error ? error.message : String(error),
                mode: 'execute',
                durationMs: Date.now() - startTime,
            };
        }
    }

    /**
     * Execute a command with streaming output.
     * Yields StreamChunk objects as output arrives.
     */
    async *executeStream(
        command: string,
        options?: StreamingExecutorOptions
    ): AsyncGenerator<StreamChunk, void, undefined> {
        // Build environment based on secureEnv setting
        let env: NodeJS.ProcessEnv;
        if (options?.secureEnv) {
            const allowed = options.allowedInheritedEnv ?? DEFAULT_SAFE_ENV_VARS;
            env = {};
            for (const key of allowed) {
                if (process.env[key]) {
                    env[key] = process.env[key];
                }
            }
            if (options.env) {
                Object.assign(env, options.env);
            }
        } else {
            env = { ...process.env, ...options?.env };
        }

        const child = spawn('bash', ['-c', command], {
            cwd: options?.cwd,
            env,
            timeout: options?.timeoutMs,
        });

        // Create event emitter wrapper for async iteration
        const chunks: StreamChunk[] = [];
        let done = false;
        let error: Error | null = null;
        let resolveNext: (() => void) | null = null;

        const pushChunk = (chunk: StreamChunk) => {
            chunks.push(chunk);
            // Invoke callbacks if provided
            if (chunk.type === 'stdout' && chunk.data && options?.onStdout) {
                options.onStdout(chunk.data);
            } else if (chunk.type === 'stderr' && chunk.data && options?.onStderr) {
                options.onStderr(chunk.data);
            } else if (chunk.type === 'exit' && options?.onExit) {
                options.onExit(chunk.code ?? 0);
            }
            // Wake up the iterator if it's waiting
            if (resolveNext) {
                const r = resolveNext;
                resolveNext = null;
                r();
            }
        };

        child.stdout.on('data', (data: Buffer) => {
            pushChunk({
                type: 'stdout',
                data: data.toString(),
                timestamp: new Date()
            });
        });

        child.stderr.on('data', (data: Buffer) => {
            pushChunk({
                type: 'stderr',
                data: data.toString(),
                timestamp: new Date()
            });
        });

        child.on('close', (code) => {
            pushChunk({
                type: 'exit',
                code: code ?? 0,
                timestamp: new Date()
            });
            done = true;
            if (resolveNext) {
                const r = resolveNext;
                resolveNext = null;
                r();
            }
        });

        child.on('error', (err) => {
            error = err;
            done = true;
            if (resolveNext) {
                const r = resolveNext;
                resolveNext = null;
                r();
            }
        });

        // Yield chunks as they arrive
        while (true) {
            if (chunks.length > 0) {
                yield chunks.shift()!;
            } else if (done) {
                if (error) {
                    throw error;
                }
                return;
            } else {
                // Wait for next event
                await new Promise<void>((resolve) => {
                    resolveNext = resolve;
                });
            }
        }
    }
}

/**
 * Singleton instance for convenience.
 */
export const realStreamingExecutor = new RealStreamingExecutor();
