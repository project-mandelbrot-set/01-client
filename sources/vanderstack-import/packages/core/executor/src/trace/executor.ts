/**
 * TraceExecutor - The safe default executor
 * 
 * Only logs what would happen. Zero side effects.
 * This is the recommended default for all sessions.
 */

import { capGrant } from '@mset/grants';
import type { IExecutor, ExecutorResult, ExecutorOptions } from '../types.js';

/**
 * TraceExecutor logs operations without executing them.
 * 
 * This is the default executor for all sessions.
 * It provides a safe "what would happen" view of operations.
 */
export class TraceExecutor implements IExecutor {
    readonly requiredGrant = capGrant('trace');
    readonly priority = 0; // Lowest priority - fallback

    private readonly logger: (message: string) => void;

    constructor(logger: (message: string) => void = console.log) {
        this.logger = logger;
    }

    async execute(command: string, options?: ExecutorOptions): Promise<ExecutorResult> {
        // Log the trace
        const logMessage = `[TRACE] would execute: ${command}${options?.cwd ? ` (in ${options.cwd})` : ''}`;
        this.logger(logMessage);

        // Return a trace receipt
        return {
            traced: true,
            command,
            output: logMessage,
            mode: 'trace',
        };
    }
}

// Default singleton instance
export const traceExecutor = new TraceExecutor();
