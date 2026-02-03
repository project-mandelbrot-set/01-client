/**
 * @mset/telemetry - Tests
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
    getTelemetry,
    setTelemetryProvider,
    resetTelemetry,
    isTelemetryActive,
    NoOpTelemetry,
    ConsoleTelemetry,
    withSpan,
} from '../src/index.js';

describe('Telemetry Registry', () => {
    beforeEach(() => {
        resetTelemetry();
    });

    it('should default to NoOpTelemetry', () => {
        expect(isTelemetryActive()).toBe(false);
    });

    it('should allow setting a custom provider', () => {
        setTelemetryProvider(new ConsoleTelemetry());
        expect(isTelemetryActive()).toBe(true);
    });

    it('should reset to NoOp', () => {
        setTelemetryProvider(new ConsoleTelemetry());
        expect(isTelemetryActive()).toBe(true);

        resetTelemetry();
        expect(isTelemetryActive()).toBe(false);
    });
});

describe('NoOpTelemetry', () => {
    it('should create spans that do nothing', () => {
        const telemetry = new NoOpTelemetry();
        const span = telemetry.startSpan('test-span', { key: 'value' });

        expect(span.name).toBe('test-span');
        expect(span.spanId).toBeDefined();

        // These should not throw
        span.setAttribute('foo', 'bar');
        span.addEvent('test-event');
        span.setStatus('OK');
        span.end();
    });

    it('should handle recordEvent and recordError', () => {
        const telemetry = new NoOpTelemetry();

        // These should not throw
        telemetry.recordEvent('test', { key: 'value' });
        telemetry.recordError(new Error('test error'));
    });

    it('should flush without error', async () => {
        const telemetry = new NoOpTelemetry();
        await telemetry.flush();
    });
});

describe('ConsoleTelemetry', () => {
    let consoleSpy: ReturnType<typeof vi.spyOn>;
    let consoleErrorSpy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => { });
        consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => { });
    });

    it('should log span start and end', () => {
        const telemetry = new ConsoleTelemetry();
        const span = telemetry.startSpan('test-operation', { host: 'prod-1' });

        expect(consoleSpy).toHaveBeenCalledWith(
            expect.stringContaining('test-operation')
        );
        expect(consoleSpy).toHaveBeenCalledWith(
            expect.stringContaining('host=')
        );

        span.end();

        expect(consoleSpy).toHaveBeenCalledWith(
            expect.stringContaining('completed')
        );
    });

    it('should log events within span', () => {
        const telemetry = new ConsoleTelemetry();
        const span = telemetry.startSpan('parent');

        span.addEvent('child-event', { key: 'value' });

        expect(consoleSpy).toHaveBeenCalledWith(
            expect.stringContaining('child-event')
        );

        span.end();
    });

    it('should log errors correctly', () => {
        const telemetry = new ConsoleTelemetry();
        const span = telemetry.startSpan('failing-op');

        span.endWithError(new Error('Connection refused'));

        expect(consoleSpy).toHaveBeenCalledWith(
            expect.stringContaining('failed')
        );
        expect(consoleSpy).toHaveBeenCalledWith(
            expect.stringContaining('Connection refused')
        );
    });

    it('should log recordEvent', () => {
        const telemetry = new ConsoleTelemetry();
        telemetry.recordEvent('secret:resolved', { name: 'SSH_KEY' });

        expect(consoleSpy).toHaveBeenCalledWith(
            expect.stringContaining('secret:resolved')
        );
    });

    it('should log recordError', () => {
        const telemetry = new ConsoleTelemetry();
        telemetry.recordError(new Error('Test error'), { session: 'test' });

        expect(consoleErrorSpy).toHaveBeenCalledWith(
            expect.stringContaining('ERROR')
        );
    });
});

describe('withSpan helper', () => {
    beforeEach(() => {
        resetTelemetry();
    });

    it('should wrap successful operations', async () => {
        const result = await withSpan('test-op', { key: 'value' }, async (span) => {
            span.addEvent('working');
            return 'success';
        });

        expect(result).toBe('success');
    });

    it('should handle errors and rethrow', async () => {
        await expect(
            withSpan('failing-op', undefined, async () => {
                throw new Error('Test failure');
            })
        ).rejects.toThrow('Test failure');
    });

    it('should work with ConsoleTelemetry', async () => {
        const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => { });
        setTelemetryProvider(new ConsoleTelemetry());

        await withSpan('traced-op', { foo: 'bar' }, async (span) => {
            span.addEvent('step-1');
            return 42;
        });

        expect(consoleSpy).toHaveBeenCalledWith(
            expect.stringContaining('traced-op')
        );
    });
});

describe('Duration formatting', () => {
    it('should format durations in human-readable form', async () => {
        const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => { });
        setTelemetryProvider(new ConsoleTelemetry());

        const span = getTelemetry().startSpan('quick-op');
        span.end();

        // Should show milliseconds for fast operations
        expect(consoleSpy).toHaveBeenCalledWith(
            expect.stringMatching(/completed in \d+ms/)
        );
    });
});
