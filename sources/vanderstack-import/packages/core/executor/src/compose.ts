/**
 * @mset/executor - Middleware Composition Utilities
 * 
 * Provides functional composition helpers for building executor middleware stacks.
 */

import type { IExecutor } from './types.js';

/**
 * Middleware function that wraps an executor.
 */
export type ExecutorMiddleware = (executor: IExecutor) => IExecutor;

/**
 * Compose multiple middleware into a single middleware function.
 * Middlewares are applied right-to-left (like function composition).
 * 
 * @example
 * ```typescript
 * const stack = composeMiddleware(
 *     withProdCommands({ verbose: true }),
 *     withTopology({ graph }),
 * );
 * const executor = stack(realExecutor);
 * // Equivalent to: withProdCommands(withTopology(realExecutor))
 * ```
 */
export function composeMiddleware(
    ...middlewares: ExecutorMiddleware[]
): ExecutorMiddleware {
    if (middlewares.length === 0) {
        return (executor) => executor;
    }

    if (middlewares.length === 1) {
        // Safe: we just checked length is 1
        return middlewares[0]!;
    }

    return (executor: IExecutor) => {
        return middlewares.reduceRight(
            (acc, middleware) => middleware(acc),
            executor
        );
    };
}

/**
 * Pipe multiple middleware into a single middleware function.
 * Middlewares are applied left-to-right (like unix pipes).
 * 
 * @example
 * ```typescript
 * const stack = pipeMiddleware(
 *     withTopology({ graph }),
 *     withProdCommands({ verbose: true }),
 * );
 * const executor = stack(realExecutor);
 * // Equivalent to: withProdCommands(withTopology(realExecutor))
 * // (topology wraps first, then prod-commands)
 * ```
 */
export function pipeMiddleware(
    ...middlewares: ExecutorMiddleware[]
): ExecutorMiddleware {
    if (middlewares.length === 0) {
        return (executor) => executor;
    }

    if (middlewares.length === 1) {
        // Safe: we just checked length is 1
        return middlewares[0]!;
    }

    return (executor: IExecutor) => {
        return middlewares.reduce(
            (acc, middleware) => middleware(acc),
            executor
        );
    };
}
