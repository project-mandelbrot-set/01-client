/**
 * @mset/service-core/src/streaming.ts
 * 
 * Centralized streaming execution factory for providers.
 * 
 * This module eliminates duplication across SSH, shell, and proxmox providers
 * by providing a single, type-safe streaming implementation with:
 * - Automatic audit integration
 * - Callback support (onStdout, onStderr, onExit)
 * - Generic chunk transformation for multi-hop
 * 
 * @example
 * // In SSH provider:
 * async *execStream(command: string, options?: SshExecOptions) {
 *     yield* createStreamExecutor({
 *         fork: () => fork('ssh', this.buildSshArgs(command)),
 *         transform: (chunk) => ({ ...chunk, host: this.host }),
 *         audit: { sessionId: this.sessionId, command, source: 'SshProvider' }
 *     }, options);
 * }
 */

import { spawn, type ChildProcess } from 'child_process';

// =============================================================================
// Types
// =============================================================================

/**
 * Base chunk type that all provider chunks must extend.
 * Matches the StreamChunk from @mset/executor.
 */
export interface BaseStreamChunk {
    type: 'stdout' | 'stderr' | 'exit';
    data?: string;
    code?: number;
    timestamp: Date;
}

/**
 * Streaming callbacks - matches StreamingExecutorOptions pattern.
 */
export interface StreamingCallbacks {
    onStdout?: (data: string) => void;
    onStderr?: (data: string) => void;
    onExit?: (code: number) => void;
}

/**
 * Audit session for automatic audit trail integration.
 */
export interface StreamAuditSession {
    /** Session ID for audit trail */
    sessionId: string;
    /** Command being executed */
    command: string;
    /** Provider or component name */
    source: string;
}

/**
 * Configuration for createStreamExecutor.
 * 
 * @typeParam T The chunk type to yield (must extend BaseStreamChunk)
 */
export interface StreamExecutorConfig<T extends BaseStreamChunk = BaseStreamChunk> {
    /**
     * Factory function to fork the child process.
     * Called once when streaming begins.
     */
    fork: () => ChildProcess;

    /**
     * Optional transformer to convert BaseStreamChunk to provider-specific type.
     * Use this to add host info, connection metadata, etc.
     * 
     * @example
     * transform: (chunk) => ({ ...chunk, host: this.host })
     */
    transform?: (chunk: BaseStreamChunk) => T;

    /**
     * Optional audit session for automatic audit trail integration.
     * When provided, records 'stream:started' and 'stream:completed' events.
     */
    audit?: StreamAuditSession;
}

// =============================================================================
// Audit Integration (lazy import to avoid circular deps)
// =============================================================================

interface AuditInterface {
    record: (action: string, sessionId: string, description: string, details?: Record<string, unknown>) => void;
    captureEvidence: (eventType: string, data: Record<string, unknown>, source?: string) => void;
}

let globalAuditRef: AuditInterface | null = null;

/**
 * Lazy-load the global audit to avoid circular dependencies.
 * Always returns a non-null interface (no-op if audit not available).
 */
function getAudit(): AuditInterface {
    if (globalAuditRef === null) {
        try {
            // Dynamic import to avoid hard dependency
            // eslint-disable-next-line @typescript-eslint/no-require-imports
            const auditModule = require('@mset/audit');
            globalAuditRef = auditModule.globalAudit;
        } catch {
            // Audit not available - create no-op
            globalAuditRef = {
                record: () => { },
                captureEvidence: () => { },
            };
        }
    }
    return globalAuditRef!;
}

// =============================================================================
// Factory Implementation
// =============================================================================

/**
 * Create a streaming executor from a fork configuration.
 * 
 * This is the **centralized abstraction** for all streaming execution.
 * Providers should use this instead of implementing their own streaming logic.
 * 
 * @typeParam T The chunk type to yield
 * @param config Configuration including fork function and optional transform
 * @param callbacks Optional callbacks for stdout/stderr/exit
 * @yields Chunks of type T as they arrive
 * 
 * @example
 * // SSH provider using the factory
 * async *execStream(command: string, options?: SshExecOptions) {
 *     yield* createStreamExecutor({
 *         fork: () => fork('ssh', this.buildSshArgs(command)),
 *         transform: (chunk) => ({ ...chunk, host: this.host }),
 *         audit: { sessionId: 'session-123', command, source: 'SshProvider' }
 *     }, options);
 * }
 */
export async function* createStreamExecutor<T extends BaseStreamChunk = BaseStreamChunk>(
    config: StreamExecutorConfig<T>,
    callbacks?: StreamingCallbacks
): AsyncGenerator<T, void, undefined> {
    const audit = getAudit();
    const startTime = Date.now();

    // Record stream start
    if (config.audit) {
        audit.record('stream:started', config.audit.sessionId,
            `Streaming: ${config.audit.command}`, {
            command: config.audit.command,
            source: config.audit.source,
        });
    }

    const child = config.fork();

    // Queue and signaling for async iteration
    const chunks: BaseStreamChunk[] = [];
    let done = false;
    let error: Error | null = null;
    let resolveNext: (() => void) | null = null;
    let exitCode = 0;

    const pushChunk = (chunk: BaseStreamChunk) => {
        chunks.push(chunk);

        // Invoke callbacks if provided
        if (chunk.type === 'stdout' && chunk.data && callbacks?.onStdout) {
            callbacks.onStdout(chunk.data);
        } else if (chunk.type === 'stderr' && chunk.data && callbacks?.onStderr) {
            callbacks.onStderr(chunk.data);
        } else if (chunk.type === 'exit' && callbacks?.onExit) {
            exitCode = chunk.code ?? 0;
            callbacks.onExit(exitCode);
        }

        // Wake up the iterator if waiting
        if (resolveNext) {
            const r = resolveNext;
            resolveNext = null;
            r();
        }
    };

    // Attach event handlers
    child.stdout?.on('data', (data: Buffer) => {
        pushChunk({
            type: 'stdout',
            data: data.toString(),
            timestamp: new Date(),
        });
    });

    child.stderr?.on('data', (data: Buffer) => {
        pushChunk({
            type: 'stderr',
            data: data.toString(),
            timestamp: new Date(),
        });
    });

    child.on('close', (code) => {
        exitCode = code ?? 0;
        pushChunk({
            type: 'exit',
            code: exitCode,
            timestamp: new Date(),
        });
        done = true;

        // Record stream completion
        if (config.audit) {
            audit.record('stream:completed', config.audit.sessionId,
                `Stream finished: exit ${exitCode}`, {
                command: config.audit.command,
                exitCode,
                durationMs: Date.now() - startTime,
                source: config.audit.source,
            });
        }

        if (resolveNext) {
            const r = resolveNext;
            resolveNext = null;
            r();
        }
    });

    child.on('error', (err) => {
        error = err;
        done = true;

        // Record error
        if (config.audit) {
            audit.record('stream:error', config.audit.sessionId,
                `Stream error: ${err.message}`, {
                command: config.audit.command,
                error: err.message,
                source: config.audit.source,
            });
        }

        if (resolveNext) {
            const r = resolveNext;
            resolveNext = null;
            r();
        }
    });

    // Yield chunks as they arrive
    const transform = config.transform ?? ((c: BaseStreamChunk) => c as T);

    while (true) {
        if (chunks.length > 0) {
            yield transform(chunks.shift()!);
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

// =============================================================================
// Multi-Hop Pipeline Support
// =============================================================================

/**
 * Interface for handlers that can wrap a stream through their transport layer.
 * 
 * Used for multi-hop streaming where each hop transforms the stream.
 */
export interface IStreamingHandler {
    /** Connection method this handler supports */
    readonly method: string;

    /**
     * Wrap an inner stream through this handler's transport.
     * 
     * @param inner The stream from the previous hop (or initial command)
     * @param params Connection parameters for this hop
     * @returns A new stream that wraps the inner stream through this transport
     */
    wrapStream<T extends BaseStreamChunk>(
        inner: AsyncGenerator<T, void, undefined>,
        params: Record<string, unknown>
    ): AsyncGenerator<T, void, undefined>;
}

/**
 * Pipeline a command through multiple hops.
 * 
 * This is the core of multi-hop streaming - it composes handlers
 * to create a stream that flows through each hop in sequence.
 * 
 * @example
 * // SSH -> LXC -> command
 * const stream = pipelineStream(
 *     [
 *         { handler: sshHandler, params: { host: 'jump' } },
 *         { handler: lxcHandler, params: { vmid: 100 } },
 *     ],
 *     'npm install'
 * );
 * 
 * for await (const chunk of stream) {
 *     console.log(chunk.data);
 * }
 */
export async function* pipelineStream<T extends BaseStreamChunk = BaseStreamChunk>(
    hops: Array<{ handler: IStreamingHandler; params: Record<string, unknown> }>,
    initialStream: AsyncGenerator<T, void, undefined>
): AsyncGenerator<T, void, undefined> {
    let currentStream = initialStream;

    for (const hop of hops) {
        currentStream = hop.handler.wrapStream(currentStream, hop.params);
    }

    yield* currentStream;
}

// =============================================================================
// Utility: Buffer stream to result
// =============================================================================

/**
 * Buffer a stream into a final result.
 * 
 * Useful when you want to use the streaming infrastructure but
 * ultimately need a buffered result.
 */
export async function bufferStream<T extends BaseStreamChunk>(
    stream: AsyncGenerator<T, void, undefined>
): Promise<{ stdout: string; stderr: string; exitCode: number }> {
    let stdout = '';
    let stderr = '';
    let exitCode = 0;

    for await (const chunk of stream) {
        if (chunk.type === 'stdout' && chunk.data) {
            stdout += chunk.data;
        } else if (chunk.type === 'stderr' && chunk.data) {
            stderr += chunk.data;
        } else if (chunk.type === 'exit') {
            exitCode = chunk.code ?? 0;
        }
    }

    return { stdout, stderr, exitCode };
}
