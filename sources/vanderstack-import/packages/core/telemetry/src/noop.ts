/**
 * NoOpTelemetry - Zero overhead telemetry implementation
 * 
 * This is the default provider. All operations are no-ops.
 * Used for L1-L3 scenarios where telemetry is not needed.
 */

import type { ITelemetry, ISpan, Attributes, SpanStatusCode, AttributeValue } from './types.js';

let spanCounter = 0;

/**
 * A span that does absolutely nothing.
 * All method calls are no-ops for zero overhead.
 */
class NoOpSpan implements ISpan {
    readonly spanId: string;
    readonly name: string;
    readonly startTime: Date;

    constructor(name: string) {
        this.spanId = `noop-${++spanCounter}`;
        this.name = name;
        this.startTime = new Date();
    }

    setAttribute(_key: string, _value: AttributeValue): void {
        // No-op
    }

    addEvent(_name: string, _attributes?: Attributes): void {
        // No-op
    }

    end(): void {
        // No-op
    }

    endWithError(_error: Error): void {
        // No-op
    }

    setStatus(_code: SpanStatusCode, _message?: string): void {
        // No-op
    }
}

/**
 * NoOpTelemetry - The default telemetry implementation.
 * 
 * All operations are no-ops for zero runtime overhead.
 * This is what L1-L3 developers get by default.
 */
export class NoOpTelemetry implements ITelemetry {
    startSpan(name: string, _attributes?: Attributes): ISpan {
        return new NoOpSpan(name);
    }

    recordEvent(_name: string, _attributes?: Attributes): void {
        // No-op
    }

    recordError(_error: Error, _attributes?: Attributes): void {
        // No-op
    }

    async flush(): Promise<void> {
        // No-op
    }
}

/**
 * Singleton instance for zero-allocation access.
 */
export const noOpTelemetry = new NoOpTelemetry();
