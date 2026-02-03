/**
 * Result Parsing Utilities
 * 
 * Helper functions for parsing executor results.
 * These don't modify the ExecutorResult interface - they wrap it with
 * convenient parsing methods.
 * 
 * @example
 * ```typescript
 * import { parseResult } from '@mset/executor';
 * 
 * const raw = await executor.execute('kubectl get pods -o json');
 * const result = parseResult(raw);
 * 
 * // Parse as JSON
 * const pods = result.json<PodList>();
 * 
 * // Get lines
 * for (const line of result.lines()) {
 *   console.log(line);
 * }
 * 
 * // Check success
 * if (result.success()) {
 *   console.log('Command succeeded');
 * }
 * ```
 */

import type { ExecutorResult } from './types.js';

/**
 * Enhanced result wrapper with parsing utilities
 */
export interface ParsedResult extends ExecutorResult {
    /**
     * Parse output as JSON
     * @throws Error if output is not valid JSON
     */
    json<T = unknown>(): T;

    /**
     * Try to parse output as JSON, return undefined on failure
     */
    tryJson<T = unknown>(): T | undefined;

    /**
     * Split output into lines (trims empty lines at end)
     */
    lines(): string[];

    /**
     * Check if command succeeded (exit code 0 or mode is trace/mock)
     */
    success(): boolean;

    /**
     * Parse tabular output (whitespace-separated)
     * First row is headers, subsequent rows are data
     */
    table(): { headers: string[]; rows: string[][] };

    /**
     * Get a specific line by index (0-based)
     */
    line(index: number): string | undefined;

    /**
     * Get the last line of output
     */
    lastLine(): string | undefined;

    /**
     * Check if output contains a substring
     */
    includes(text: string): boolean;

    /**
     * Match output against a regex
     */
    match(pattern: RegExp): RegExpMatchArray | null;
}

/**
 * Wrap an executor result with parsing utilities
 * 
 * @example
 * ```typescript
 * const raw = await mset().ssh('host').exec('ls -la');
 * const result = parseResult(raw);
 * 
 * // Check success
 * if (result.success()) {
 *   const files = result.lines();
 * }
 * 
 * // Parse JSON output
 * const data = parseResult(await exec('cat config.json')).json<Config>();
 * ```
 */
export function parseResult(result: ExecutorResult): ParsedResult {
    return {
        ...result,

        json<T = unknown>(): T {
            try {
                return JSON.parse(result.output);
            } catch (e) {
                throw new Error(`Failed to parse output as JSON: ${(e as Error).message}\nOutput: ${result.output.slice(0, 200)}`);
            }
        },

        tryJson<T = unknown>(): T | undefined {
            try {
                return JSON.parse(result.output);
            } catch {
                return undefined;
            }
        },

        lines(): string[] {
            const rawLines = result.output.split('\n');
            // Trim trailing empty lines
            while (rawLines.length > 0 && (rawLines.at(-1)?.trim() ?? '') === '') {
                rawLines.pop();
            }
            return rawLines;
        },

        success(): boolean {
            // For trace/mock modes, always consider "success"
            if (result.mode === 'trace' || result.mode === 'mock') {
                return true;
            }
            // For real execution, check if there's no error
            return !result.error;
        },

        table(): { headers: string[]; rows: string[][] } {
            const rawLines = result.output.split('\n').filter(l => l.trim());
            if (rawLines.length === 0) {
                return { headers: [], rows: [] };
            }

            const firstLine = rawLines[0] ?? '';
            const headers = firstLine.split(/\s+/).filter(Boolean);
            const rows = rawLines.slice(1).map(line => line.split(/\s+/).filter(Boolean));

            return { headers, rows };
        },

        line(index: number): string | undefined {
            const lines = result.output.split('\n');
            return lines[index];
        },

        lastLine(): string | undefined {
            const lines = result.output.split('\n').filter(l => l.trim());
            return lines[lines.length - 1];
        },

        includes(text: string): boolean {
            return result.output.includes(text);
        },

        match(pattern: RegExp): RegExpMatchArray | null {
            return result.output.match(pattern);
        },
    };
}

/**
 * Check if result indicates success
 * Convenience function for simple checks without wrapping
 * 
 * @example
 * ```typescript
 * const result = await exec('apt update');
 * if (isSuccess(result)) {
 *   console.log('Update succeeded');
 * }
 * ```
 */
export function isSuccess(result: ExecutorResult): boolean {
    return !result.error && (result.mode === 'execute' || result.mode === 'trace' || result.mode === 'mock');
}

/**
 * Get output lines from result
 * Convenience function for common operation
 * 
 * @example
 * ```typescript
 * const lines = getLines(await exec('ls -1'));
 * ```
 */
export function getLines(result: ExecutorResult): string[] {
    const rawLines = result.output.split('\n');
    while (rawLines.length > 0 && (rawLines.at(-1)?.trim() ?? '') === '') {
        rawLines.pop();
    }
    return rawLines;
}
