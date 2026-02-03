/**
 * ExecService - Command Execution Service
 * 
 * This is an **InfraService** that provides command execution.
 * Uses SessionKernel for session access and grant-based executor selection.
 * 
 * Domain: 'mset:infra' - infrastructure-specific service.
 * 
 * @sealed This service handles command execution - do not add unrelated functionality.
 */

import type { Grant } from '@mset/grants';
import { getTopologyPath } from '@mset/grants/info';
import { selectExecutor } from '@mset/executor';
import type {
    ExecutorResult,
    ExecutorOptions,
} from '@mset/executor';
import {
    realExecutor,
    traceExecutor,
    dryRunExecutor,
    wrapWithSession,
} from '@mset/executor';
import { enrichError } from '@mset/middleware-errors';
import { AgentDiagnosticError } from '@mset/agent-errors';
import type {
    MsetTraceRecord,
    ChainExecResult,
    ExecOptions,
    ExecScriptOptions,
    ChainStep,
} from '../../types.js';
import { createExecResult } from '../../core/result-factory.js';
import type { SessionKernel, InfraService } from '../../core/kernel-exports.js';

// =============================================================================
// ExecService API
// =============================================================================

/**
 * API exposed by ExecService when attached to a chain.
 */
export interface ExecAPI {
    /**
     * Execute a command on the current host.
     */
    exec(command: string, options?: ExecOptions): Promise<ChainExecResult>;

    /**
     * Execute a multi-line script.
     */
    execScript(script: string, options?: ExecScriptOptions): Promise<ChainExecResult>;
}

// =============================================================================
// ExecService Implementation
// =============================================================================

/**
 * Build topology hops from topology path.
 * Used for routing commands through the SSH/LXC/Docker chain.
 */
function buildHopsFromPath(path: readonly string[]): ExecutorOptions['topologyPath'] | undefined {
    if (path.length === 0) {
        return undefined;
    }

    const hops: NonNullable<ExecutorOptions['topologyPath']>['hops'] = [];

    for (const node of path) {
        // Parse node format: "host" or "host:method:target"
        const parts = node.split(':');
        if (parts.length >= 3) {
            const [_host, method, target] = parts;
            hops.push({
                node: target,
                method: method as 'ssh' | 'lxc' | 'docker',
                params: undefined,
            });
        } else {
            // Simple SSH hop
            hops.push({
                node,
                method: 'ssh',
                params: { host: node },
            });
        }
    }

    if (hops.length === 0) {
        return undefined;
    }

    return {
        hops,
        totalCost: hops.length,
    };
}

/**
 * Format executor result to ChainExecResult
 */
function formatResult(
    result: ExecutorResult,
    path: readonly string[],
    host: string,
    command: string,
    timing: { startedAt: Date; endedAt: Date; durationMs: number },
    traceRecord: MsetTraceRecord,
    trace: readonly MsetTraceRecord[],
    execOptions?: ExecOptions
): ChainExecResult {
    const stdout = result.output || '';
    const stderr = result.error || '';
    const exitCode = result.error ? 1 : 0;
    const newTrace = [...trace, traceRecord];

    // Handle strict mode
    if (execOptions?.strict && exitCode !== 0) {
        throw new AgentDiagnosticError(
            `Command failed with exit code ${exitCode}`,
            {
                operation: 'exec',
                attempted: [command],
                suggestions: [
                    'Check command syntax',
                    'Verify target host is accessible',
                    'Review stderr output below',
                ],
                session: {
                    stderr,
                    exitCode,
                    host,
                },
            }
        );
    }

    // Convert path to ChainStep format for backwards compatibility
    const chain: ChainStep[] = path.map(node => ({
        type: 'ssh' as const,
        target: node,
    }));

    return createExecResult({
        stdout,
        stderr,
        exitCode,
        chain,
        host,
        command,
        timing,
        trace: newTrace,
        wasTimeout: result.wasTimeout,
        failureType: result.failureType,
        suggestions: result.suggestions,
    });
}

/**
 * Create the ExecService API attached to a SessionKernel.
 */
function createExecAPI(kernel: SessionKernel<Grant>): ExecAPI {
    return {
        async exec(command: string, options?: ExecOptions): Promise<ChainExecResult> {
            const startedAt = new Date();
            const session = kernel.getSession();

            // Get topology info from grants (replaces Phoenix extensions)
            const path = getTopologyPath(session.grants);
            const currentHost = path.length > 0 ? path[path.length - 1] : 'local';

            // Mode is determined via grants (canonical design)
            let mode: 'trace' | 'mock' | 'real' | 'dryrun' = 'trace';
            if (session.hasCapability('mode:real')) {
                mode = 'real';
            } else if (session.hasCapability('mode:mock')) {
                mode = 'mock';
            } else if (session.hasCapability('mode:dryrun')) {
                mode = 'dryrun';
            } else if (session.hasCapability('mode:trace')) {
                mode = 'trace';
            }

            // Trace records (now tracked by visitors, not stored)
            const trace: MsetTraceRecord[] = [];

            // Wrap command with session from options
            const wrappedCommand = wrapWithSession(command, {});

            // Build executor options
            const execOptions: ExecutorOptions = {
                timeoutMs: options?.timeoutMs,
            };

            // Add topology path if we have hops
            if (path.length > 0) {
                execOptions.topologyPath = buildHopsFromPath(path);
            }

            // Record trace
            const traceRecord: MsetTraceRecord = {
                timestamp: startedAt.getTime(),
                operation: 'ExecService.exec',
                providerName: 'ExecService',
                method: 'exec',
                args: [command, options],
            };

            // Error enrichment wrapper
            const executeWithEnrichment = async <T>(fn: () => Promise<T>): Promise<T> => {
                try {
                    return await fn();
                } catch (error) {
                    if (error instanceof AgentDiagnosticError) {
                        throw error;
                    }
                    throw enrichError(error as Error, {
                        command,
                        target: currentHost,
                        secretsMap: new Map(),
                    });
                }
            };

            // Build timing info
            const buildTiming = () => {
                const endedAt = new Date();
                return {
                    startedAt,
                    endedAt,
                    durationMs: endedAt.getTime() - startedAt.getTime(),
                };
            };

            // Try to use registered executor based on grants
            const registeredExecutor = selectExecutor(session.grants);
            if (registeredExecutor) {
                const result = await executeWithEnrichment(() =>
                    registeredExecutor.execute(wrappedCommand, execOptions)
                );
                return formatResult(result, path, currentHost, command, buildTiming(), traceRecord, trace, options);
            }

            // Fallback to mode-based executor selection
            switch (mode) {
                case 'mock':
                    return createExecResult({
                        stdout: `[MOCK] Executed: ${command}`,
                        stderr: '',
                        exitCode: 0,
                        chain: path.map(n => ({ type: 'ssh' as const, target: n })),
                        host: currentHost,
                        command,
                        timing: buildTiming(),
                        trace: [...trace, traceRecord],
                    });
                case 'trace':
                    const traceResult = await executeWithEnrichment(() =>
                        traceExecutor.execute(wrappedCommand, execOptions)
                    );
                    return formatResult(traceResult, path, currentHost, command, buildTiming(), traceRecord, trace, options);
                case 'dryrun':
                    const dryRunResult = await executeWithEnrichment(() =>
                        dryRunExecutor.execute(wrappedCommand, execOptions)
                    );
                    return formatResult(dryRunResult, path, currentHost, command, buildTiming(), traceRecord, trace, options);
                case 'real':
                default:
                    const realResult = await executeWithEnrichment(() =>
                        realExecutor.execute(wrappedCommand, execOptions)
                    );
                    return formatResult(realResult, path, currentHost, command, buildTiming(), traceRecord, trace, options);
            }
        },

        async execScript(script: string, options?: ExecScriptOptions): Promise<ChainExecResult> {
            // Wrap script in bash -c or specified shell
            const shell = options?.shell ?? 'bash';
            const escapedScript = script.replace(/'/g, "'\\''");
            const command = `${shell} -c '${escapedScript}'`;
            return this.exec(command, options);
        },
    };
}

// =============================================================================
// ExecService Factory
// =============================================================================

/**
 * ExecService - command execution service.
 * 
 * Domain: 'mset:infra' - infrastructure-specific service.
 * 
 * @example
 * const kernel = createKernel()
 *     .use(ExecService)
 *     .exec('uptime');
 */
export const ExecService: InfraService<ExecAPI> = {
    domain: 'mset:infra',
    name: 'ExecService',

    getAPIShape(): ExecAPI {
        return {
            exec: async () => { throw new Error('Not attached'); },
            execScript: async () => { throw new Error('Not attached'); },
        };
    },

    attach(kernel: SessionKernel<Grant>): ExecAPI {
        return createExecAPI(kernel);
    },
};

// Default export for convenience
export default ExecService;
