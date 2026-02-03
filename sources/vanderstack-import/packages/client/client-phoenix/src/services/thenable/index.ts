/**
 * ThenableService - Async Chain Resolution Service
 * 
 * This is a **CoreService** that adds then() capability,
 * making chains awaitable.
 * 
 * @sealed This service handles thenable resolution - do not add unrelated functionality.
 */

import type { Grant } from '@mset/grants';
import { getTopologyPath } from '@mset/grants/info';
import type { ChainExecResult, MsetTraceRecord } from '../../types.js';
import { createExecResult } from '../../core/result-factory.js';
import type { SessionKernel, CoreService } from '../../core/kernel-exports.js';

// =============================================================================
// ThenableService API
// =============================================================================

/**
 * API exposed by ThenableService when attached to a chain.
 * Makes the chain a proper PromiseLike<ChainExecResult>.
 */
export interface ThenableAPI {
    /**
     * Thenable interface - allows await on chain directly.
     * When awaited without explicit exec(), returns a trace result.
     */
    then<TResult1 = ChainExecResult, TResult2 = never>(
        onfulfilled?: ((value: ChainExecResult) => TResult1 | PromiseLike<TResult1>) | null,
        onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
    ): Promise<TResult1 | TResult2>;
}

// =============================================================================
// ThenableService Implementation
// =============================================================================

/**
 * Create the ThenableService API attached to a SessionKernel.
 */
function createThenableAPI(kernel: SessionKernel<Grant>): ThenableAPI {
    return {
        then<TResult1 = ChainExecResult, TResult2 = never>(
            onfulfilled?: ((value: ChainExecResult) => TResult1 | PromiseLike<TResult1>) | null,
            onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
        ): Promise<TResult1 | TResult2> {
            const session = kernel.getSession();

            // Get topology info from grants
            const path = getTopologyPath(session.grants);
            const currentHost = path.length > 0 ? path[path.length - 1] : 'local';

            // Trace is now handled by visitors, not stored
            const trace: MsetTraceRecord[] = [];

            // Return trace summary when awaited
            const result: ChainExecResult = createExecResult({
                stdout: `Chain ready: ${path.length} hops to ${currentHost}`,
                stderr: '',
                exitCode: 0,
                chain: [],  // Steps derived from path
                host: currentHost,
                command: '(chain awaited)',
                timing: {
                    startedAt: new Date(),
                    endedAt: new Date(),
                    durationMs: 0,
                },
                trace,
            });

            return Promise.resolve(result).then(onfulfilled, onrejected);
        },
    };
}

/**
 * ThenableService factory implementing CoreService.
 * 
 * @example
 * const result = await createKernel()
 *     .use(ThenableService)
 *     .use(NavigationService)
 *     .ssh('host');
 * // result.stdout = "Chain ready: 1 hops to host"
 */
export const ThenableService: CoreService<ThenableAPI> = {
    domain: 'core',
    name: 'ThenableService',

    getAPIShape(): ThenableAPI {
        // Return a properly-typed stub for type introspection only.
        const stub: ThenableAPI = {
            then<TResult1 = ChainExecResult, TResult2 = never>(
                _onfulfilled?: ((value: ChainExecResult) => TResult1 | PromiseLike<TResult1>) | null,
                _onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
            ): Promise<TResult1 | TResult2> {
                throw new Error('getAPIShape stub should not be called');
            },
        };
        return stub;
    },

    attach(kernel: SessionKernel<Grant>): ThenableAPI {
        return createThenableAPI(kernel);
    },
};

// Default export for convenience
export default ThenableService;
