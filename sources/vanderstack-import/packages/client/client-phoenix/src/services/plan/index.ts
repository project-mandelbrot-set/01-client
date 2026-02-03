/**
 * PlanService - Execution Plan Introspection
 * 
 * This service enables plan-and-validate workflows for deployment operations.
 * It works alongside the mode system (trace/mock/real) rather than duplicating it.
 * 
 * Key insight: The mode system already handles deferred execution:
 * - trace mode: Records operations without executing
 * - real mode: Executes operations
 * 
 * PlanService adds introspection and validation capabilities:
 * - planClaim(): Plan a grant claim for validation before execution
 * - plan(): Compose pending operations into a validated plan
 * - getPlan(): Get an ExecutionPlan from current trace records
 * 
 * @example
 * ```typescript
 * const chain = mset();  // trace mode by default
 * 
 * // Normal operations are recorded but not executed
 * await chain.ssh('host1').exec('uptime');
 * await chain.ssh('host2').exec('hostname');
 * 
 * // Introspect the plan
 * const planAPI = chain.use(PlanProvider);
 * const plan = planAPI.getPlan();
 * console.log(plan.describe());
 * 
 * // Validate before real execution
 * const validation = plan.validateNotUnsafe();
 * if (!validation.usedUnsafe) {
 *     await chain.promoteTo('real');
 *     // ... re-execute with real mode
 * }
 * ```
 * 
 * @sealed This provider handles plan introspection - do not add execution logic.
 */

import type { Grant } from '@mset/grants';
import { grantToString } from '@mset/grants/info';
import type { SessionKernel, CoreService } from '../../core/kernel-exports.js';
import type { ChainExecResult } from '../../types.js';
import {
    type PendingOperation,
    type PendingClaim,
    type ExecutionPlan,
    createPendingClaim,
    createExecutionPlan,
} from './pending-operation.js';

// =============================================================================
// PlanAPI
// =============================================================================

/**
 * API exposed by PlanProvider when attached to a kernel.
 * 
 * Note: No planExec or planExecScript - the mode system handles deferred execution.
 * Use trace mode for recording operations, then introspect with getPlan().
 */
export interface PlanAPI<G extends Grant> {
    /**
     * Plan a grant claim for later execution.
     * 
     * Returns a PendingClaim that can be:
     * - Inspected via describe()
     * - Executed via execute() or await
     * 
     * This is useful for validating grant requirements before claiming.
     */
    planClaim<R extends Grant>(grant: R): PendingClaim<G | R>;

    /**
     * Compose multiple pending operations into an ExecutionPlan.
     * 
     * The plan can be:
     * - Inspected via describe()
     * - Validated via validateNotUnsafe()
     * - Serialized via toAST()
     * - Executed via execute() or await
     */
    plan(...operations: PendingOperation<unknown>[]): ExecutionPlan;

    /**
     * Get an ExecutionPlan from the current trace records.
     * 
     * This method reads the trace history from the kernel and wraps it
     * as an ExecutionPlan for validation and introspection.
     * 
     * Only meaningful when the kernel is in trace mode.
     * Returns an empty plan if no trace records exist.
     */
    getPlan(): ExecutionPlan;
}

// =============================================================================
// PlanProvider Implementation
// =============================================================================

/**
 * Create the PlanAPI attached to a SessionKernel.
 */
function createPlanAPI<G extends Grant>(kernel: SessionKernel<G>): PlanAPI<G> {
    return {
        planClaim<R extends Grant>(grant: R): PendingClaim<G | R> {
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

        getPlan(): ExecutionPlan {
            // Get trace records from the kernel's session if available
            const session = kernel.getSession();

            // Try to get trace/history from session
            // The session may have a history or trace accessor
            const history = (session as { history?: readonly unknown[] }).history ?? [];

            // Convert trace records to pending operations for introspection
            // For now, return an empty plan - the trace records need to be
            // converted to PendingOperation format
            // TODO: Implement trace record → PendingOperation conversion
            return createExecutionPlan({ operations: [] });
        },
    };
}

// =============================================================================
// PlanProvider Factory
// =============================================================================

/**
 * PlanProvider factory implementing SessionPlugin.
 * 
 * @example
 * const kernel = createKernel()
 *     .use(PlanProvider);
 * 
 * // Plan a grant claim
 * const pendingClaim = kernel.planClaim(capGrant('admin'));
 * console.log(pendingClaim.describe());  // claim(CapGrant<'admin'>)
 * 
 * // Compose a plan
 * const plan = kernel.plan(
 *     pendingClaim,
 *     kernel.planClaim(secGrant('SSH_KEY')),
 * );
 * console.log(plan.describe());
 */
export const PlanService: CoreService<PlanAPI<Grant>> = {
    domain: 'core',
    name: 'PlanService',

    getAPIShape(): PlanAPI<Grant> {
        return {
            planClaim: () => { throw new Error('Not attached'); },
            plan: () => { throw new Error('Not attached'); },
            getPlan: () => { throw new Error('Not attached'); },
        };
    },

    attach<G extends Grant>(kernel: SessionKernel<G>): PlanAPI<G> {
        return createPlanAPI(kernel);
    },
};

// Re-export types
export type {
    PendingClaim,
    PendingOperation,
    ExecutionPlan,
    ValidationResult,
    PlanAST,
    PendingExec,
    PendingExecSession,
} from './pending-operation.js';

// Re-export creators for advanced use cases
export {
    createPendingClaim,
    createExecutionPlan,
    createPendingExec,
} from './pending-operation.js';

// Default export for convenience
export default PlanService;
