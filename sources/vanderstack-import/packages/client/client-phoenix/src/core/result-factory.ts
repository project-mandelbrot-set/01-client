/**
 * Result Factory - Shared ChainExecResult creator
 * 
 * This module provides the shared createExecResult function used by both
 * FluentChainBuilder and ChainCore to avoid code duplication.
 * 
 * @internal Not part of public API
 */

import { AgentDiagnosticError } from '@mset/agent-errors';
import type { ChainExecResult, ChainStep, MsetTraceRecord } from '../types.js';

/**
 * Input data for creating an execution result
 */
export interface ExecResultData {
    stdout: string;
    stderr: string;
    exitCode: number;
    chain: readonly ChainStep[];
    host: string;
    command: string;
    timing: {
        startedAt: Date;
        endedAt: Date;
        durationMs: number;
    };
    trace?: readonly MsetTraceRecord[];
    wasTimeout?: boolean;
    failureType?: ChainExecResult['failureType'];
    suggestions?: string[];
}

/**
 * Create a ChainExecResult with helper methods attached.
 * 
 * This factory creates results with:
 * - ok: boolean getter for success check
 * - isEmpty: boolean getter for empty output
 * - json<T>(): Parse stdout as JSON
 * - lines(): Split stdout into lines
 * - firstLine(): Get first line of stdout
 * 
 * @internal Used by exec() implementations in ChainCore and FluentChainBuilder
 */
export function createExecResult(data: ExecResultData): ChainExecResult {
    const stdout = data.stdout;

    return {
        ...data,
        // Spread doesn't include readonly arrays properly, cast needed
        chain: data.chain as ChainStep[],
        wasTimeout: data.wasTimeout ?? false,
        failureType: data.failureType,
        suggestions: data.suggestions,

        get ok() {
            return data.exitCode === 0 && data.stdout.trim().length > 0;
        },

        get isEmpty() {
            return data.stdout.trim().length === 0;
        },

        json<T = unknown>(): T {
            try {
                return JSON.parse(stdout) as T;
            } catch (e) {
                throw new AgentDiagnosticError(
                    `Failed to parse stdout as JSON`,
                    {
                        operation: 'ChainExecResult.json()',
                        attempted: ['JSON.parse(stdout)'],
                        suggestions: [
                            'Check command output format',
                            'Use .lines() for line-by-line output',
                        ],
                        session: {
                            command: data.command,
                            stdoutPreview: stdout.substring(0, 200),
                            parseError: String(e),
                        },
                    }
                );
            }
        },

        lines(): string[] {
            return stdout.split('\n')
                .map(line => line.trim())
                .filter(line => line.length > 0);
        },

        firstLine(): string {
            const first = stdout.split('\n')[0];
            return first?.trim() ?? '';
        },
    };
}
