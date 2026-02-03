/**
 * OpenTelemetryProvider - Full OpenTelemetry SDK Integration
 * 
 * This is the L5 enterprise telemetry provider that exports traces
 * to any OpenTelemetry-compatible backend:
 * - Jaeger
 * - Datadog
 * - Grafana Tempo
 * - AWS X-Ray
 * - Google Cloud Trace
 * - And many more...
 * 
 * @example
 * ```typescript
 * import { setTelemetryProvider } from '@mset/telemetry';
 * import { OpenTelemetryProvider } from '@mset/telemetry/opentelemetry';
 * 
 * // Basic setup with OTLP exporter
 * const provider = new OpenTelemetryProvider({
 *     serviceName: 'mset-deployment',
 *     endpoint: 'http://jaeger:4318/v1/traces',
 * });
 * 
 * setTelemetryProvider(provider);
 * 
 * // All operations now traced and exported
 * await mset({ host: 'prod-1' }).exec('uptime');
 * 
 * // Flush before shutdown
 * await provider.flush();
 * ```
 */

import {
    trace,
    SpanStatusCode as OtelSpanStatusCode,
    type Tracer,
    type Span as OtelSpan,
} from '@opentelemetry/api';

import {
    NodeTracerProvider,
    BatchSpanProcessor,
    SimpleSpanProcessor,
} from '@opentelemetry/sdk-trace-node';

import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { resourceFromAttributes } from '@opentelemetry/resources';
import { ATTR_SERVICE_NAME, ATTR_SERVICE_VERSION } from '@opentelemetry/semantic-conventions';

import type { ITelemetry, ISpan, Attributes, SpanStatusCode, TelemetryConfig, AttributeValue } from './types.js';

/**
 * Configuration for OpenTelemetryProvider.
 */
export interface OpenTelemetryConfig extends TelemetryConfig {
    /** OTLP endpoint URL (e.g., 'http://jaeger:4318/v1/traces') */
    endpoint?: string;

    /** Use batch processing for better performance (default: true) */
    batchProcessing?: boolean;

    /** Custom headers for the exporter (e.g., API keys) */
    headers?: Record<string, string>;
}

/**
 * Wrap an OTel span to match our ISpan interface.
 */
class OpenTelemetrySpan implements ISpan {
    readonly spanId: string;
    readonly name: string;
    readonly startTime: Date;
    private readonly span: OtelSpan;
    private ended = false;

    constructor(span: OtelSpan, name: string) {
        this.span = span;
        this.name = name;
        this.spanId = span.spanContext().spanId;
        this.startTime = new Date();
    }

    setAttribute(key: string, value: AttributeValue): void {
        if (this.ended) return;
        // OTel only accepts primitives and arrays of primitives
        if (value !== undefined && value !== null) {
            this.span.setAttribute(key, value as any);
        }
    }

    addEvent(name: string, attributes?: Attributes): void {
        if (this.ended) return;
        this.span.addEvent(name, attributes as any);
    }

    end(): void {
        if (this.ended) return;
        this.ended = true;
        this.span.end();
    }

    endWithError(error: Error): void {
        if (this.ended) return;
        this.ended = true;
        this.span.recordException(error);
        this.span.setStatus({ code: OtelSpanStatusCode.ERROR, message: error.message });
        this.span.end();
    }

    setStatus(code: SpanStatusCode, message?: string): void {
        if (this.ended) return;
        const otelCode = code === 'ERROR'
            ? OtelSpanStatusCode.ERROR
            : code === 'OK'
                ? OtelSpanStatusCode.OK
                : OtelSpanStatusCode.UNSET;
        this.span.setStatus({ code: otelCode, message });
    }
}

/**
 * OpenTelemetryProvider - Full enterprise telemetry.
 * 
 * Wraps the OpenTelemetry SDK to provide distributed tracing
 * with export to any OTLP-compatible backend.
 */
export class OpenTelemetryProvider implements ITelemetry {
    private readonly tracer: Tracer;
    private readonly provider: NodeTracerProvider;
    private readonly config: OpenTelemetryConfig;

    constructor(config: OpenTelemetryConfig = {}) {
        this.config = config;

        // Create resource with service info using v2 API
        const resource = resourceFromAttributes({
            [ATTR_SERVICE_NAME]: config.serviceName ?? 'mset-client',
            [ATTR_SERVICE_VERSION]: config.serviceVersion ?? '0.1.0',
            ...(config.environment ? { 'deployment.environment': config.environment } : {}),
        });

        // Create exporter
        const exporter = new OTLPTraceExporter({
            url: config.endpoint,
            headers: config.headers,
        });

        // Create span processor
        const processor = config.batchProcessing !== false
            ? new BatchSpanProcessor(exporter)
            : new SimpleSpanProcessor(exporter);

        // Create tracer provider with resource and processor
        this.provider = new NodeTracerProvider({
            resource,
            spanProcessors: [processor],
        });

        // Register the provider globally
        this.provider.register();

        // Get a tracer
        this.tracer = trace.getTracer(config.serviceName ?? 'mset-client');
    }

    startSpan(name: string, attributes?: Attributes): ISpan {
        const span = this.tracer.startSpan(name, {
            attributes: attributes as any,
        });

        return new OpenTelemetrySpan(span, name);
    }

    recordEvent(name: string, attributes?: Attributes): void {
        const currentSpan = trace.getActiveSpan();
        if (currentSpan) {
            currentSpan.addEvent(name, attributes as any);
        }
    }

    recordError(error: Error, attributes?: Attributes): void {
        const currentSpan = trace.getActiveSpan();
        if (currentSpan) {
            currentSpan.recordException(error);
            if (attributes) {
                for (const [key, value] of Object.entries(attributes)) {
                    if (value !== undefined && value !== null) {
                        currentSpan.setAttribute(key, value as any);
                    }
                }
            }
        }
    }

    async flush(): Promise<void> {
        await this.provider.forceFlush();
    }

    /**
     * Shutdown the provider (call before process exit).
     */
    async shutdown(): Promise<void> {
        await this.provider.shutdown();
    }
}

/**
 * Create an OpenTelemetry provider with common presets.
 */
export function createOpenTelemetryProvider(
    serviceName: string,
    options?: Partial<OpenTelemetryConfig>
): OpenTelemetryProvider {
    return new OpenTelemetryProvider({
        serviceName,
        ...options,
    });
}

/**
 * Create a provider configured for Jaeger.
 */
export function createJaegerProvider(
    serviceName: string,
    jaegerUrl: string = 'http://localhost:4318/v1/traces'
): OpenTelemetryProvider {
    return new OpenTelemetryProvider({
        serviceName,
        endpoint: jaegerUrl,
    });
}

/**
 * Create a provider configured for Grafana Tempo.
 */
export function createTempoProvider(
    serviceName: string,
    tempoUrl: string = 'http://localhost:4318/v1/traces'
): OpenTelemetryProvider {
    return new OpenTelemetryProvider({
        serviceName,
        endpoint: tempoUrl,
    });
}
