/**
 * Executor Registry - Grant-based executor selection
 * 
 * NOTE: This registry does NOT auto-register any executors.
 * Executors must be registered by the consumer:
 * 
 * @example
 * import { registerExecutor } from '@mset/executor';
 * import { traceExecutor } from '@mset/executor/trace';
 * 
 * registerExecutor(traceExecutor);
 */

import type { Grant } from '@mset/grants';
import { getCapValue, isCapGrant } from '@mset/grants/info';
import type { IExecutor } from './types.js';

// =============================================================================
// Registry
// =============================================================================

const executorRegistry: IExecutor[] = [];

/**
 * Register an executor with the system.
 * Executors are selected based on grants and priority.
 */
export function registerExecutor(executor: IExecutor): void {
    executorRegistry.push(executor);
    // Sort by priority descending (highest first)
    executorRegistry.sort((a, b) => b.priority - a.priority);
}

/**
 * Select the appropriate executor based on available grants.
 * 
 * Selection logic:
 * 1. Filter to executors whose required grant is in the grant set
 * 2. Select the highest priority executor
 * 3. Return undefined if no matching executor
 */
export function selectExecutor(grants: readonly Grant[]): IExecutor | undefined {
    // Find all matching executors
    for (const executor of executorRegistry) {
        const requiredCap = getCapValue(executor.requiredGrant);

        // Check if grants include the required capability
        const hasGrant = grants.some(g => {
            if (!isCapGrant(g)) return false;
            return getCapValue(g) === requiredCap;
        });

        if (hasGrant) {
            return executor;
        }
    }

    // No matching executor found
    return undefined;
}

/**
 * Get all registered executors (for debugging/introspection)
 */
export function getRegisteredExecutors(): readonly IExecutor[] {
    return executorRegistry;
}

/**
 * Clear all registered executors (for testing)
 */
export function clearExecutorRegistry(): void {
    executorRegistry.length = 0;
}
