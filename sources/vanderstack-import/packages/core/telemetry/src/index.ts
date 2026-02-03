/**
 * @mset/telemetry - Public API
 * 
 * Enterprise observability with progressive enhancement.
 * 
 * ## Levels of Telemetry
 * 
 * **L1-L3 (Default)**: NoOpTelemetry - zero overhead, all calls are no-ops
 * 
 * **L4 (Debugging)**: ConsoleTelemetry - human-readable console output
 * 
 * @example
 * import { setTelemetryProvider, ConsoleTelemetry } from '@mset/telemetry';
 * setTelemetryProvider(new ConsoleTelemetry());
 * 
 * **L5 (Enterprise)**: OpenTelemetry integration (separate package)
 * 
 * @packageDocumentation
 */

// Core types
export type {
    ITelemetry,
    ISpan,
    Attributes,
    AttributeValue,
    SpanStatusCode,
    TelemetryConfig,
} from './types.js';

// Providers
export { NoOpTelemetry, noOpTelemetry } from './noop.js';
export { ConsoleTelemetry, createConsoleTelemetry } from './console.js';

// Global registry
export {
    getTelemetry,
    setTelemetryProvider,
    resetTelemetry,
    isTelemetryActive,
} from './registry.js';

/**
 * Helper to wrap an async operation in a span.
 * Automatically handles success/error and timing.
 * 
 * @example
 * const result = await withSpan('fetch-data', { url }, async (span) => {
 *     const response = await fetch(url);
 *     span.addEvent('response-received', { status: response.status });
 *     return response.json();
 * });
 */
export async function withSpan<T>(
    name: string,
    attributes: Attributes | undefined,
    fn: (span: ISpan) => Promise<T>
): Promise<T> {
    const { getTelemetry } = await import('./registry.js');
    const span = getTelemetry().startSpan(name, attributes);

    try {
        const result = await fn(span);
        span.end();
        return result;
    } catch (error) {
        span.endWithError(error as Error);
        throw error;
    }
}

// Re-export for type inference
import type { Attributes, ISpan } from './types.js';
