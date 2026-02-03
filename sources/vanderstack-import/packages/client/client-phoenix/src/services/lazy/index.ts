/**
 * LazyService - Lazy Execution Service
 * 
 * This is a **CoreService** that provides lazy execution.
 * Operations return PendingOperation types that can be inspected before
 * execution or awaited for immediate execution (thenable).
 * 
 * Domain: 'core' - foundational cross-cutting service.
 * 
 * @example
 * const kernel = mset().use(LazyService);
 * 
 * // Create pending exec - doesn't run yet
 * const pending = kernel.lazyExec('uptime');
 * console.log(pending.describe()); // [trace] local: uptime
 * 
 * // Execute when ready
 * const result = await pending;
 * 
 * @example
 * // Compose operations into a plan
 * const plan = kernel.plan(
 *     kernel.lazyExec('uptime'),
 *     kernel.lazyExec('hostname'),
 * );
 * console.log(plan.describe());
 * const results = await plan.execute();
 * 
 * @sealed This service handles lazy execution - do not add unrelated functionality.
 */

import type { Grant } from '@mset/grants';
import { grantToString } from '@mset/grants/info';
import type { SessionKernel, CoreService } from '../../core/kernel-exports.js';
import type { ChainExecResult, ExecOptions } from '../../types.js';
import { ExecService } from '../exec/index.js';
import {
    type PendingOperation,
    type PendingExec,
    type PendingClaim,
    type ExecutionPlan,
    createPendingExec,
    createPendingClaim,
    createExecutionPlan,
} from './pending-operation.js';

// =============================================================================
// LazyAPI
// =============================================================================

/**
 * API exposed by LazyService when attached to a kernel.
 */
export interface LazyAPI<G extends Grant> {
    /**
     * Create a pending command execution.
     * 
     * Returns a PendingExec that can be:
     * - Inspected via describe()
     * - Executed via execute() or await
     */
    lazyExec(command: string, options?: ExecOptions): PendingExec<ChainExecResult>;

    /**
     * Create a pending grant claim.
     * 
     * Returns a PendingClaim that can be:
     * - Inspected via describe()
     * - Executed via execute() or await
     */
    lazyClaim<R extends Grant>(grant: R): PendingClaim<G | R>;

    /**
     * Compose multiple pending operations into an ExecutionPlan.
     * 
     * The plan can be:
     * - Inspected via describe()
     * - Validated via validate()
     * - Serialized via toAST()
     * - Executed via execute() or await
     */
    plan(...operations: PendingOperation<unknown>[]): ExecutionPlan;
}

// =============================================================================
// LazyService Implementation
// =============================================================================

/**
 * Create the LazyAPI attached to a SessionKernel.
 */
function createLazyAPI<G extends Grant>(kernel: SessionKernel<G>): LazyAPI<G> {
    return {
        lazyExec(command: string, options?: ExecOptions): PendingExec<ChainExecResult> {
            const session = kernel.getSession();

            // Capture current session state
            const topology = [...kernel.getTopologyPath()];
            let mode: string = 'trace';
            if (session.hasCapability('mode:real')) {
                mode = 'real';
            } else if (session.hasCapability('mode:mock')) {
                mode = 'mock';
            } else if (session.hasCapability('mode:trace')) {
                mode = 'trace';
            }

            // Capture secrets from session
            const secretsRequired = [...session.secrets];

            // Detect if any grants have the __unsafe marker (from UnsafeGrant)
            const grants = session.grants as unknown as Array<{ __unsafe?: boolean }>;
            const usedUnsafe = grants.some(g => g && typeof g === 'object' && '__unsafe' in g && g.__unsafe === true);

            return createPendingExec({
                command,
                session: { topology, mode, usedUnsafe, secretsRequired },
                executor: async () => {
                    // Use ExecService for actual execution
                    const withExec = kernel.use(ExecService);
                    return withExec.exec(command, options);
                },
            });
        },

        lazyClaim<R extends Grant>(grant: R): PendingClaim<G | R> {
            const grantName = grantToString(grant);

            return createPendingClaim<G | R>({
                grant,
                grantName,
                executor: async () => {
                    // Use kernel's claimMany method for array of grants
                    return kernel.claimMany([grant]) as Promise<SessionKernel<G | R>>;
                },
            });
        },

        plan(...operations: PendingOperation<unknown>[]): ExecutionPlan {
            return createExecutionPlan({ operations });
        },
    };
}

// =============================================================================
// LazyService Factory
// =============================================================================

/**
 * LazyService - lazy execution service.
 * 
 * Domain: 'core' - foundational cross-cutting service.
 * 
 * @example
 * const kernel = createKernel()
 *     .use(LazyService);
 * 
 * const pending = kernel.lazyExec('uptime');
 * console.log(pending.describe()); // [trace] local: uptime
 * const result = await pending;    // Actually executes
 */
export const LazyService: CoreService<LazyAPI<Grant>> = {
    domain: 'core',
    name: 'LazyService',

    getAPIShape(): LazyAPI<Grant> {
        return {
            lazyExec: () => { throw new Error('Not attached'); },
            lazyClaim: () => { throw new Error('Not attached'); },
            plan: () => { throw new Error('Not attached'); },
        };
    },

    attach<G extends Grant>(kernel: SessionKernel<G>): LazyAPI<G> {
        return createLazyAPI(kernel);
    },
};

// Re-export types
export type {
    PendingExec,
    PendingClaim,
    PendingOperation,
    ExecutionPlan,
    ValidationResult,
    PlanAST,
} from './pending-operation.js';

// Default export for convenience
export default LazyService;
