/**
 * DryRunExecutor - Combines trace logging with mock data
 * 
 * This is the sweet spot for development and testing:
 * - Logs what WOULD happen (trace)
 * - Returns plausible mock data (mock)
 * - Zero side effects
 */

import { capGrant } from '@mset/grants';
import type { IExecutor, ExecutorResult, ExecutorOptions } from '../types.js';
import { MockExecutor } from '../mock/executor.js';

/**
 * DryRunExecutor combines trace logging with mock data return.
 * It's the ideal mode for safe development and testing.
 */
export class DryRunExecutor implements IExecutor {
    readonly requiredGrant = capGrant('dry-run');
    readonly priority = 75; // Higher than mock, lower than execute

    private readonly logger: (msg: string) => void;
    private readonly mockExecutor: MockExecutor;

    constructor(logger: (msg: string) => void = console.log) {
        this.logger = logger;
        this.mockExecutor = new MockExecutor();
    }

    async execute(command: string, options?: ExecutorOptions): Promise<ExecutorResult> {
        // First, log the trace (like TraceExecutor)
        const logMessage = `[DRY-RUN] would execute: ${command}${options?.cwd ? ` (in ${options.cwd})` : ''}`;
        this.logger(logMessage);

        // Then, get mock data (like MockExecutor)
        const mockResult = await this.mockExecutor.execute(command, options);

        // Return combined result
        return {
            traced: true,
            command,
            output: mockResult.output,
            mode: 'dry-run',
        };
    }
}

export const dryRunExecutor = new DryRunExecutor();
