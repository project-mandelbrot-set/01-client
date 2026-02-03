/**
 * Tests for result parsing utilities
 */

import { describe, it, expect } from 'vitest';
import { parseResult, isSuccess, getLines } from '../src/result-utils.js';
import type { ExecutorResult } from '../src/types.js';

// Helper to create a mock result
function mockResult(partial: Partial<ExecutorResult>): ExecutorResult {
    return {
        traced: false,
        command: 'test command',
        output: '',
        mode: 'execute',
        ...partial,
    };
}

describe('parseResult', () => {
    describe('json()', () => {
        it('should parse valid JSON output', () => {
            const result = parseResult(mockResult({
                output: '{"name": "test", "count": 42}',
            }));

            const parsed = result.json<{ name: string; count: number }>();
            expect(parsed.name).toBe('test');
            expect(parsed.count).toBe(42);
        });

        it('should throw on invalid JSON', () => {
            const result = parseResult(mockResult({
                output: 'not valid json',
            }));

            expect(() => result.json()).toThrow('Failed to parse output as JSON');
        });
    });

    describe('tryJson()', () => {
        it('should parse valid JSON output', () => {
            const result = parseResult(mockResult({
                output: '{"valid": true}',
            }));

            expect(result.tryJson<{ valid: boolean }>()?.valid).toBe(true);
        });

        it('should return undefined on invalid JSON', () => {
            const result = parseResult(mockResult({
                output: 'not valid json',
            }));

            expect(result.tryJson()).toBeUndefined();
        });
    });

    describe('lines()', () => {
        it('should split output by newlines', () => {
            const result = parseResult(mockResult({
                output: 'line1\nline2\nline3',
            }));

            expect(result.lines()).toEqual(['line1', 'line2', 'line3']);
        });

        it('should trim trailing empty lines', () => {
            const result = parseResult(mockResult({
                output: 'line1\nline2\n\n\n',
            }));

            expect(result.lines()).toEqual(['line1', 'line2']);
        });

        it('should handle empty output', () => {
            const result = parseResult(mockResult({
                output: '',
            }));

            expect(result.lines()).toEqual([]);
        });
    });

    describe('success()', () => {
        it('should return true for execute mode with no error', () => {
            const result = parseResult(mockResult({
                mode: 'execute',
                error: undefined,
            }));

            expect(result.success()).toBe(true);
        });

        it('should return false for execute mode with error', () => {
            const result = parseResult(mockResult({
                mode: 'execute',
                error: 'command failed',
            }));

            expect(result.success()).toBe(false);
        });

        it('should return true for trace mode', () => {
            const result = parseResult(mockResult({
                mode: 'trace',
            }));

            expect(result.success()).toBe(true);
        });

        it('should return true for mock mode', () => {
            const result = parseResult(mockResult({
                mode: 'mock',
            }));

            expect(result.success()).toBe(true);
        });
    });

    describe('table()', () => {
        it('should parse tabular output', () => {
            const result = parseResult(mockResult({
                output: 'NAME    STATUS    AGE\nfoo     Running   5m\nbar     Pending   1m',
            }));

            const table = result.table();
            expect(table.headers).toEqual(['NAME', 'STATUS', 'AGE']);
            expect(table.rows).toEqual([
                ['foo', 'Running', '5m'],
                ['bar', 'Pending', '1m'],
            ]);
        });

        it('should handle empty output', () => {
            const result = parseResult(mockResult({
                output: '',
            }));

            expect(result.table()).toEqual({ headers: [], rows: [] });
        });
    });

    describe('line()', () => {
        it('should return specific line by index', () => {
            const result = parseResult(mockResult({
                output: 'line0\nline1\nline2',
            }));

            expect(result.line(0)).toBe('line0');
            expect(result.line(1)).toBe('line1');
            expect(result.line(2)).toBe('line2');
        });

        it('should return undefined for out of bounds', () => {
            const result = parseResult(mockResult({
                output: 'line0',
            }));

            expect(result.line(5)).toBeUndefined();
        });
    });

    describe('lastLine()', () => {
        it('should return the last non-empty line', () => {
            const result = parseResult(mockResult({
                output: 'line1\nline2\nlast line\n\n',
            }));

            expect(result.lastLine()).toBe('last line');
        });
    });

    describe('includes()', () => {
        it('should check if output contains substring', () => {
            const result = parseResult(mockResult({
                output: 'the quick brown fox',
            }));

            expect(result.includes('brown')).toBe(true);
            expect(result.includes('red')).toBe(false);
        });
    });

    describe('match()', () => {
        it('should match regex against output', () => {
            const result = parseResult(mockResult({
                output: 'version: 1.2.3',
            }));

            const match = result.match(/version: (\d+\.\d+\.\d+)/);
            expect(match).not.toBeNull();
            expect(match?.[1]).toBe('1.2.3');
        });
    });
});

describe('isSuccess', () => {
    it('should return true for successful execution', () => {
        expect(isSuccess(mockResult({ mode: 'execute' }))).toBe(true);
    });

    it('should return false for failed execution', () => {
        expect(isSuccess(mockResult({ mode: 'execute', error: 'failed' }))).toBe(false);
    });

    it('should return true for trace mode', () => {
        expect(isSuccess(mockResult({ mode: 'trace' }))).toBe(true);
    });
});

describe('getLines', () => {
    it('should return output lines', () => {
        expect(getLines(mockResult({ output: 'a\nb\nc' }))).toEqual(['a', 'b', 'c']);
    });

    it('should trim trailing empty lines', () => {
        expect(getLines(mockResult({ output: 'a\nb\n\n' }))).toEqual(['a', 'b']);
    });
});
