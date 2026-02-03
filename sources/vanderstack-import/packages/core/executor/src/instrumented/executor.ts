/**
 * InstrumentedExecutor - Telemetry-enabled executor wrapper
 * 
 * Wraps any IExecutor to add automatic telemetry spans for all executions.
 * Uses the global telemetry provider - zero overhead when NoOpTelemetry is active.
 * 
 * @example
 * ```typescript
 * import { InstrumentedExecutor, wrapWithTelemetry } from '@mset/executor';
 * import { setTelemetryProvider, ConsoleTelemetry } from '@mset/telemetry';
 * 
 * // Enable console telemetry for debugging
 * setTelemetryProvider(new ConsoleTelemetry());
 * 
 * // Wrap the real executor
 * const executor = wrapWithTelemetry(realExecutor);
 * 
 * // All executions now create spans automatically
 * const result = await executor.execute('uptime');
 * // Console output:
 * // ▶ [span-1] exec [command="uptime", mode="execute"]
 * // ✓ [span-1] exec completed in 45ms
 * ```
 */

import type { IExecutor, ExecutorResult, ExecutorOptions } from '../types.js';
import type { CapGrant } from '@mset/grants';

/**
 * Telemetry interface matching @mset/telemetry.
 * Defined locally to avoid circular dependency.
 */
interface ITelemetrySpan {
    setAttribute(key: string, value: unknown): void;
    addEvent(name: string, attributes?: Record<string, unknown>): void;
    end(): void;
    endWithError(error: Error): void;
    setStatus(code: 'UNSET' | 'OK' | 'ERROR', message?: string): void;
}

interface ITelemetry {
    startSpan(name: string, attributes?: Record<string, unknown>): ITelemetrySpan;
    recordEvent(name: string, attributes?: Record<string, unknown>): void;
    recordError(error: Error, attributes?: Record<string, unknown>): void;
}

/**
 * Get the global telemetry provider dynamically.
 * Falls back to no-op if @mset/telemetry is not available.
 */
async function getTelemetryProvider(): Promise<ITelemetry> {
    try {
        const { getTelemetry } = await import('@mset/telemetry');
        return getTelemetry();
    } catch {
        // @mset/telemetry not available, return no-op
        return {
            startSpan: () => ({
                setAttribute: () => { },
                addEvent: () => { },
                end: () => { },
                endWithError: () => { },
                setStatus: () => { },
            }),
            recordEvent: () => { },
            recordError: () => { },
        };
    }
}

/**
 * InstrumentedExecutor wraps any executor with telemetry.
 * 
 * Creates spans for each execute() call with:
 * - command (truncated to 100 chars)
 * - mode (trace/mock/dry-run/execute)
 * - duration (automatic)
 * - error (if failed)
 */
export class InstrumentedExecutor implements IExecutor {
    private readonly inner: IExecutor;
    private readonly spanName: string;

    /**
     * Create an instrumented executor.
     * 
     * @param inner The executor to wrap
     * @param spanName Name prefix for spans (default: 'exec')
     */
    constructor(inner: IExecutor, spanName: string = 'exec') {
        this.inner = inner;
        this.spanName = spanName;
    }

    get requiredGrant(): CapGrant<string> {
        return this.inner.requiredGrant;
    }

    get priority(): number {
        return this.inner.priority;
    }

    async execute(command: string, options?: ExecutorOptions): Promise<ExecutorResult> {
        const telemetry = await getTelemetryProvider();
        const startTime = Date.now();

        // Truncate command for span attributes
        const displayCommand = command.length > 100
            ? `${command.substring(0, 100)}...`
            : command;

        const span = telemetry.startSpan(this.spanName, {
            command: displayCommand,
            'command.full_length': command.length,
            cwd: options?.cwd,
            target: options?.target,
        });

        try {
            const result = await this.inner.execute(command, options);

            // Add result attributes
            span.setAttribute('mode', result.mode);
            span.setAttribute('traced', result.traced);

            if (result.error) {
                span.setAttribute('error', result.error);
                span.setAttribute('failureType', result.failureType ?? 'unknown');
                span.setStatus('ERROR', result.error);

                // Record failure event
                span.addEvent('exec.failed', {
                    error: result.error,
                    failureType: result.failureType,
                    suggestions: result.suggestions?.join('; '),
                });
            } else {
                span.setStatus('OK');
            }

            if (result.durationMs) {
                span.setAttribute('durationMs', result.durationMs);
            }

            if (result.topologyPath) {
                span.setAttribute('topologyPath', result.topologyPath);
            }

            if (result.wasTimeout) {
                span.addEvent('exec.timeout', {
                    timeoutMs: options?.timeoutMs,
                });
            }

            // Calculate actual duration
            const duration = Date.now() - startTime;
            span.setAttribute('duration.measured', duration);

            span.end();
            return result;

        } catch (error) {
            span.endWithError(error as Error);
            throw error;
        }
    }
}

/**
 * Wrap an executor with telemetry instrumentation.
 * 
 * @param executor The executor to wrap
 * @param spanName Optional custom span name (default: 'exec')
 * @returns Instrumented executor
 * 
 * @example
 * const instrumented = wrapWithTelemetry(realExecutor);
 */
export function wrapWithTelemetry(executor: IExecutor, spanName?: string): IExecutor {
    return new InstrumentedExecutor(executor, spanName);
}

/**
 * Create an instrumented executor from the global execution mode.
 * This is a factory function that creates the appropriate executor
 * and wraps it with telemetry.
 */
export function createInstrumentedExecutor(baseExecutor: IExecutor): IExecutor {
    return new InstrumentedExecutor(baseExecutor);
}
