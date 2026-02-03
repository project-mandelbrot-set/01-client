/**
 * Global Telemetry Registry
 * 
 * Provides global access to the telemetry provider.
 * Defaults to NoOpTelemetry for zero overhead.
 */

import type { ITelemetry } from './types.js';
import { noOpTelemetry } from './noop.js';

/**
 * The global telemetry provider.
 * Defaults to NoOpTelemetry for zero runtime overhead.
 */
let globalProvider: ITelemetry = noOpTelemetry;

/**
 * Get the current telemetry provider.
 * 
 * @example
 * const telemetry = getTelemetry();
 * const span = telemetry.startSpan('my-operation');
 * try {
 *     await doWork();
 *     span.end();
 * } catch (err) {
 *     span.endWithError(err);
 * }
 */
export function getTelemetry(): ITelemetry {
    return globalProvider;
}

/**
 * Set the global telemetry provider.
 * Call this once at application startup.
 * 
 * @example
 * // Enable console debugging
 * import { setTelemetryProvider, ConsoleTelemetry } from '@mset/telemetry';
 * setTelemetryProvider(new ConsoleTelemetry());
 * 
 * // Later: full OpenTelemetry
 * import { OpenTelemetryProvider } from '@mset/telemetry/opentelemetry';
 * setTelemetryProvider(new OpenTelemetryProvider({ ... }));
 */
export function setTelemetryProvider(provider: ITelemetry): void {
    globalProvider = provider;
}

/**
 * Reset to default NoOp telemetry (useful for testing).
 */
export function resetTelemetry(): void {
    globalProvider = noOpTelemetry;
}

/**
 * Check if telemetry is active (non-NoOp).
 */
export function isTelemetryActive(): boolean {
    return globalProvider !== noOpTelemetry;
}
