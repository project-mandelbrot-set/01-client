/**
 * Tests for prefer-telemetry rule
 */

import { describe, it, expect } from 'vitest';
import { preferTelemetry } from '../src/rules/prefer-telemetry.js';

describe('prefer-telemetry', () => {
    it('should have meta information', () => {
        expect(preferTelemetry.meta).toBeDefined();
        expect(preferTelemetry.meta?.type).toBe('suggestion');
        expect(preferTelemetry.meta?.messages?.useTelemetry).toBeDefined();
    });

    it('should have a create function', () => {
        expect(typeof preferTelemetry.create).toBe('function');
    });

    it('should have schema for options', () => {
        expect(preferTelemetry.meta?.schema).toBeDefined();
        expect(Array.isArray(preferTelemetry.meta?.schema)).toBe(true);
    });
});

// Manual test cases for reference:
// 
// Valid (should not warn):
// - getTelemetry().startSpan('name')
// - await withSpan('name', {}, async () => {...})
// - console.log in test files (when allowInTests: true)
// 
// Invalid (should warn):
// - console.log('message')
// - console.error('error')
// - console.debug('debug info')
