/**
 * @mset/middleware-errors - Error enrichment middleware
 * 
 * Wraps an executor to automatically enrich errors with AgentDiagnosticError,
 * providing sessionual suggestions based on error patterns and system state.
 * 
 * This is the "Error Boundary" pattern - catch all errors at the middleware
 * level and enhance them before they reach user code.
 */

import type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
import { AgentDiagnosticError } from '@mset/agent-errors';
import type { ErrorEnrichmentOptions } from './types.js';
import { enrichError } from './enricher.js';

/**
 * Creates an error enrichment middleware that wraps an executor.
 * 
 * All errors thrown by the inner executor are caught and converted to
 * AgentDiagnosticError with sessionual suggestions based on:
 * - Error message pattern matching
 * - Available vault keys
 * - Secrets map state
 * - Target topology information
 * 
 * @example
 * ```typescript
 * const executor = withErrorEnrichment(
 *     withTopology(realExecutor, { graph }),
 *     { vault }
 * );
 * 
 * // Now any error includes helpful suggestions:
 * // "SSH Key Secret 'WRONG' not found"
 * // 💡 Suggestions:
 * //   - Available SSH keys: FLEET_SSH_PRIVATE_KEY
 * //   - Recommended: 'FLEET_SSH_PRIVATE_KEY' works across all fleet hosts
 * ```
 */
export function withErrorEnrichment(
    delegate: IExecutor,
    options: ErrorEnrichmentOptions = {}
): IExecutor {
    return {
        requiredGrant: delegate.requiredGrant,
        priority: delegate.priority,

        async execute(command: string, execOptions?: ExecutorOptions): Promise<ExecutorResult> {
            try {
                return await delegate.execute(command, execOptions);
            } catch (error) {
                // If already an AgentDiagnosticError, pass through
                if (error instanceof AgentDiagnosticError) {
                    throw error;
                }

                // Enrich the error with session
                const enriched = enrichError(
                    error as Error,
                    {
                        command,
                        target: execOptions?.target,
                        secretsMap: execOptions?.secrets as Map<string, string> | undefined,
                        vault: options.vault,
                        options: execOptions as Record<string, unknown>,
                    },
                    options.patterns
                );

                if (options.verbose) {
                    console.log('[ErrorEnrichment] Enriched error:', enriched.diagnostics);
                }

                throw enriched;
            }
        },
    };
}
