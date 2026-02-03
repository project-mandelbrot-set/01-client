/**
 * ConsoleTelemetry - Human-readable telemetry for debugging
 * 
 * Outputs spans and events to console with timing information.
 * Use this for L4 debugging scenarios.
 */

import type { ITelemetry, ISpan, Attributes, SpanStatusCode, AttributeValue } from './types.js';

let spanCounter = 0;

/**
 * Format attributes for console output
 */
function formatAttributes(attrs?: Attributes): string {
    if (!attrs || Object.keys(attrs).length === 0) return '';
    const parts = Object.entries(attrs)
        .filter(([_, v]) => v !== undefined && v !== null)
        .map(([k, v]) => `${k}=${JSON.stringify(v)}`);
    return parts.length > 0 ? ` [${parts.join(', ')}]` : '';
}

/**
 * Format duration in human-readable form
 */
function formatDuration(ms: number): string {
    if (ms < 1000) return `${ms.toFixed(0)}ms`;
    if (ms < 60000) return `${(ms / 1000).toFixed(2)}s`;
    const minutes = Math.floor(ms / 60000);
    const seconds = ((ms % 60000) / 1000).toFixed(1);
    return `${minutes}m ${seconds}s`;
}

/**
 * A span that logs to console with duration tracking.
 */
class ConsoleSpan implements ISpan {
    readonly spanId: string;
    readonly name: string;
    readonly startTime: Date;
    private attributes: Attributes;
    private events: Array<{ name: string; time: Date; attributes?: Attributes }> = [];
    private status: SpanStatusCode = 'UNSET';
    private statusMessage?: string;
    private ended = false;

    constructor(name: string, attributes?: Attributes) {
        this.spanId = `span-${++spanCounter}`;
        this.name = name;
        this.startTime = new Date();
        this.attributes = { ...attributes };

        console.log(`▶ [${this.spanId}] ${name}${formatAttributes(attributes)}`);
    }

    setAttribute(key: string, value: AttributeValue): void {
        this.attributes[key] = value;
    }

    addEvent(name: string, attributes?: Attributes): void {
        this.events.push({ name, time: new Date(), attributes });
        console.log(`  ↳ ${name}${formatAttributes(attributes)}`);
    }

    end(): void {
        if (this.ended) return;
        this.ended = true;

        const duration = Date.now() - this.startTime.getTime();
        const durationStr = formatDuration(duration);
        const statusIcon = this.status === 'ERROR' ? '✗' : '✓';

        console.log(`${statusIcon} [${this.spanId}] ${this.name} completed in ${durationStr}`);
    }

    endWithError(error: Error): void {
        this.setStatus('ERROR', error.message);

        if (this.ended) return;
        this.ended = true;

        const duration = Date.now() - this.startTime.getTime();
        const durationStr = formatDuration(duration);

        console.log(`✗ [${this.spanId}] ${this.name} failed in ${durationStr}: ${error.message}`);
    }

    setStatus(code: SpanStatusCode, message?: string): void {
        this.status = code;
        this.statusMessage = message;
    }
}

/**
 * ConsoleTelemetry - Human-readable output for debugging.
 * 
 * @example
 * import { setTelemetryProvider, ConsoleTelemetry } from '@mset/telemetry';
 * setTelemetryProvider(new ConsoleTelemetry());
 * 
 * // Output:
 * // ▶ [span-1] exec [command="uptime", host="prod-1"]
 * //   ↳ ssh:connected
 * // ✓ [span-1] exec completed in 1.23s
 */
export class ConsoleTelemetry implements ITelemetry {
    private prefix: string;

    constructor(prefix: string = '🔍') {
        this.prefix = prefix;
    }

    startSpan(name: string, attributes?: Attributes): ISpan {
        return new ConsoleSpan(name, attributes);
    }

    recordEvent(name: string, attributes?: Attributes): void {
        console.log(`${this.prefix} ${name}${formatAttributes(attributes)}`);
    }

    recordError(error: Error, attributes?: Attributes): void {
        console.error(`❌ ERROR: ${error.message}${formatAttributes(attributes)}`);
        if (error.stack) {
            console.error(`   ${error.stack.split('\n').slice(1, 4).join('\n   ')}`);
        }
    }

    async flush(): Promise<void> {
        // Console writes are synchronous, no-op
    }
}

/**
 * Create a console telemetry provider with optional prefix.
 */
export function createConsoleTelemetry(prefix?: string): ConsoleTelemetry {
    return new ConsoleTelemetry(prefix);
}
