/**
 * MockExecutor - Returns mock data without execution
 * 
 * Used for testing and development without real side effects.
 * Unlike TraceExecutor, it returns plausible mock data.
 */

import { capGrant } from '@mset/grants';
import type { IExecutor, ExecutorResult, ExecutorOptions } from '../types.js';

/**
 * Configuration for mock data
 */
export interface MockConfig {
    /** Default output when no specific mock is configured */
    defaultOutput?: string;
    /** Map of command patterns to mock outputs */
    mockOutputs?: Map<string | RegExp, string>;
}

const globalMockConfig: MockConfig = {
    defaultOutput: '[mock output]',
    mockOutputs: new Map(),
};

/**
 * Configure global mock behavior
 */
export function configureMock(config: Partial<MockConfig>): void {
    if (config.defaultOutput !== undefined) {
        globalMockConfig.defaultOutput = config.defaultOutput;
    }
    if (config.mockOutputs) {
        for (const [pattern, output] of config.mockOutputs) {
            globalMockConfig.mockOutputs!.set(pattern, output);
        }
    }
}

/**
 * MockExecutor returns configured mock data without executing commands.
 */
export class MockExecutor implements IExecutor {
    readonly requiredGrant = capGrant('mock');
    readonly priority = 50; // Higher than trace, lower than execute

    async execute(command: string, options?: ExecutorOptions): Promise<ExecutorResult> {
        // Check for command-specific mock first
        if (options?.mockData) {
            return {
                traced: false,
                command,
                output: options.mockData,
                mode: 'mock',
            };
        }

        // Check global mock config
        let output = globalMockConfig.defaultOutput ?? '[mock]';

        for (const [pattern, mockOutput] of globalMockConfig.mockOutputs ?? []) {
            if (typeof pattern === 'string' && command.includes(pattern)) {
                output = mockOutput;
                break;
            } else if (pattern instanceof RegExp && pattern.test(command)) {
                output = mockOutput;
                break;
            }
        }

        return {
            traced: false,
            command,
            output,
            mode: 'mock',
        };
    }
}

export const mockExecutor = new MockExecutor();
