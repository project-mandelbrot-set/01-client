/**
 * CoreExecutorProvider - Type-gated command execution
 * 
 * This extension provides Gated<> APIs for command execution.
 * Methods are only callable when the session has the required mode grants.
 * 
 * This enforces at compile-time that you have the right execution mode.
 * 
 * @example
 * const api = createCoreExecutorAPI(session);
 * 
 * // Only works if session has CapGrant<'mode:real'>
 * const result = await api.execReal('uptime');
 * 
 * // Only works if session has CapGrant<'mode:trace'>  
 * const traceResult = await api.execTrace('echo hello');
 * 
 * @module @mset/session/ext/executor
 */

import type { Grant, CapGrant, Has, Gated } from '@mset/grants';
import type { Session } from '../../types.js';
import type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
import { selectExecutor, traceExecutor, dryRunExecutor, realExecutor } from '@mset/executor';

// =============================================================================
// Mode Grants
// =============================================================================

export type ModeReal = CapGrant<'mode:real'>;
export type ModeTrace = CapGrant<'mode:trace'>;
export type ModeMock = CapGrant<'mode:mock'>;
export type ModeDryRun = CapGrant<'mode:dryrun'>;
export type AnyModeGrant = ModeReal | ModeTrace | ModeMock | ModeDryRun;

// =============================================================================
// Core Executor API
// =============================================================================

/**
 * The Gated execution API exposed by CoreExecutorProvider.
 * 
 * Each method is only available when the session has the appropriate grant.
 * This provides compile-time enforcement of execution modes.
 */
export interface CoreExecutorAPI<G extends Grant> {
    /**
     * Execute a command in real mode.
     * @requires CapGrant<'mode:real'>
     */
    execReal: Gated<G, ModeReal, (command: string, options?: ExecutorOptions) => Promise<ExecutorResult>>;

    /**
     * Execute a command in trace mode (logs only, no side effects).
     * @requires CapGrant<'mode:trace'>
     */
    execTrace: Gated<G, ModeTrace, (command: string, options?: ExecutorOptions) => Promise<ExecutorResult>>;

    /**
     * Execute a command in mock mode (returns mock results).
     * @requires CapGrant<'mode:mock'>
     */
    execMock: Gated<G, ModeMock, (command: string, options?: ExecutorOptions) => Promise<ExecutorResult>>;

    /**
     * Execute a command in dry-run mode (simulated execution).
     * @requires CapGrant<'mode:dryrun'>
     */
    execDryRun: Gated<G, ModeDryRun, (command: string, options?: ExecutorOptions) => Promise<ExecutorResult>>;

    /**
     * Execute a command using the best executor for current grants.
     * Uses grant-based executor selection from the registry.
     * @requires Any mode grant
     */
    exec: Gated<G, AnyModeGrant, (command: string, options?: ExecutorOptions) => Promise<ExecutorResult>>;
}

// =============================================================================
// Factory Function
// =============================================================================

/**
 * Create a CoreExecutorAPI for a session.
 * 
 * The returned API has Gated methods - they're only callable
 * when the session has the required grants at compile-time.
 */
export function createCoreExecutorAPI<G extends Grant>(
    session: Session<G>
): CoreExecutorAPI<G> {
    // Get executor from registry based on grants, or use mode-specific fallback
    const getExecutorForMode = (mode: 'real' | 'trace' | 'mock' | 'dryrun'): IExecutor => {
        const registered = selectExecutor(session.grants as Grant[]);
        if (registered) return registered;

        switch (mode) {
            case 'real': return realExecutor;
            case 'trace': return traceExecutor;
            case 'dryrun': return dryRunExecutor;
            case 'mock': return traceExecutor; // Mock uses trace as fallback
            default: return traceExecutor;
        }
    };

    // Create mock result for mock mode
    const createMockResult = (command: string): ExecutorResult => ({
        traced: true,
        command,
        output: `[MOCK] Executed: ${command}`,
        mode: 'mock',
        wasTimeout: false,
    });

    return {
        execReal: async (command: string, options?: ExecutorOptions): Promise<ExecutorResult> => {
            const executor = getExecutorForMode('real');
            return executor.execute(command, options);
        },

        execTrace: async (command: string, options?: ExecutorOptions): Promise<ExecutorResult> => {
            const executor = getExecutorForMode('trace');
            return executor.execute(command, options);
        },

        execMock: async (command: string, _options?: ExecutorOptions): Promise<ExecutorResult> => {
            return createMockResult(command);
        },

        execDryRun: async (command: string, options?: ExecutorOptions): Promise<ExecutorResult> => {
            const executor = getExecutorForMode('dryrun');
            return executor.execute(command, options);
        },

        exec: async (command: string, options?: ExecutorOptions): Promise<ExecutorResult> => {
            // Select based on grants
            if (session.hasCapability('mode:real')) {
                return getExecutorForMode('real').execute(command, options);
            } else if (session.hasCapability('mode:dryrun')) {
                return getExecutorForMode('dryrun').execute(command, options);
            } else if (session.hasCapability('mode:mock')) {
                return createMockResult(command);
            } else {
                // Default to trace
                return getExecutorForMode('trace').execute(command, options);
            }
        },
    } as CoreExecutorAPI<G>;
}
