/**
 * @mset/telemetry - Core Types
 * 
 * Enterprise observability with progressive enhancement.
 * Zero overhead by default (NoOp), opt-in console debugging,
 * full OpenTelemetry for enterprise integration.
 */

/**
 * Span status codes matching OpenTelemetry semantics.
 */
export type SpanStatusCode = 'UNSET' | 'OK' | 'ERROR';

/**
 * Attributes that can be attached to spans and events.
 * Matches OpenTelemetry AttributeValue type.
 */
export type AttributeValue =
    | string
    | number
    | boolean
    | undefined
    | null
    | string[]
    | number[]
    | boolean[];

export type Attributes = Record<string, AttributeValue>;

/**
 * A span represents a timed operation with optional attributes and events.
 * Spans track duration automatically when ended.
 */
export interface ISpan {
    /** Unique identifier for this span */
    readonly spanId: string;

    /** The operation name */
    readonly name: string;

    /** When the span started */
    readonly startTime: Date;

    /** Add an attribute after span creation */
    setAttribute(key: string, value: AttributeValue): void;

    /** Record an event within this span */
    addEvent(name: string, attributes?: Attributes): void;

    /** Mark span as success and end (records duration) */
    end(): void;

    /** Mark span as error and end */
    endWithError(error: Error): void;

    /** Set status explicitly */
    setStatus(code: SpanStatusCode, message?: string): void;
}

/**
 * The telemetry interface for all observability operations.
 * Implementations can be no-op, console, or full OpenTelemetry.
 */
export interface ITelemetry {
    /** 
     * Start a new span (timed operation).
     * Call span.end() when the operation completes.
     * 
     * @example
     * const span = telemetry.startSpan('exec', { command: 'uptime', host: 'prod-1' });
     * try {
     *     const result = await doWork();
     *     span.end();
     * } catch (err) {
     *     span.endWithError(err);
     * }
     */
    startSpan(name: string, attributes?: Attributes): ISpan;

    /**
     * Record a point-in-time event (not timed).
     * 
     * @example
     * telemetry.recordEvent('secret:resolved', { name: 'SSH_KEY' });
     */
    recordEvent(name: string, attributes?: Attributes): void;

    /**
     * Record an error event.
     * 
     * @example
     * telemetry.recordError(new Error('Connection refused'), { host: 'prod-1' });
     */
    recordError(error: Error, attributes?: Attributes): void;

    /**
     * Flush any buffered telemetry (for shutdown).
     * No-op implementations can ignore this.
     */
    flush(): Promise<void>;
}

/**
 * Telemetry configuration for enterprise providers.
 */
export interface TelemetryConfig {
    /** Service name for identification */
    serviceName?: string;

    /** Service version */
    serviceVersion?: string;

    /** Environment (production, staging, development) */
    environment?: string;

    /** Custom attributes to add to all spans */
    defaultAttributes?: Attributes;
}
