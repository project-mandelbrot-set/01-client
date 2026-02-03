/**
 * @mset/session/executor - Executor access extension
 * 
 * This extension provides executor access to sessions without coupling
 * the core session package to the executor system.
 * 
 * Usage:
 * ```typescript
 * import { ExecutorExtension } from '@mset/session/executor';
 * import { realExecutor } from '@mset/executor/real';
 * 
 * // Register executors first
 * registerExecutor(realExecutor);
 * 
 * // Extend session with executor support
 * const session = createSession().extend(new ExecutorExtension());
 * 
 * // Now you can get the executor
 * const executor = getExecutor(session);
 * ```
 */

import type { Grant } from '@mset/grants';
import type { Session, DomainExtension } from '../../types.js';
import type { IExecutor } from '@mset/executor';
import { selectExecutor } from '@mset/executor';

/**
 * Symbol for storing executor reference on session
 */
const EXECUTOR_KEY = Symbol.for('@mset/session-executor');

/**
 * ExecutorExtension provides executor access to sessions.
 * 
 * This is the recommended way to access executors from sessions,
 * keeping the core session package decoupled from the executor system.
 */
export class ExecutorExtension implements DomainExtension {
    readonly name = 'executor';

    /**
     * Called when fork() is invoked - not used by this extension
     */
    async onForkRequest(): Promise<null> {
        return null;
    }

    /**
     * Called when resolveSecret() is invoked - not used by this extension
     */
    async onSecretResolve(): Promise<null> {
        return null;
    }
}

/**
 * Get the executor for a session.
 * 
 * Uses the executor registry to select the best executor based on
 * the session's grants.
 * 
 * @example
 * ```typescript
 * const executor = getExecutor(session);
 * if (executor) {
 *     const result = await executor.execute('uptime');
 * }
 * ```
 */
export function getExecutor<G extends Grant>(session: Session<G>): IExecutor | undefined {
    return selectExecutor(session.grants as Grant[]);
}

/**
 * Get the executor for a session, throwing if none available.
 * 
 * @throws Error if no executor matches the session's grants
 */
export function requireExecutor<G extends Grant>(session: Session<G>): IExecutor {
    const executor = getExecutor(session);
    if (!executor) {
        throw new Error(
            'No executor available for session. ' +
            'Ensure an executor is registered that matches the session grants.'
        );
    }
    return executor;
}

/**
 * Execute a command using the session's executor.
 * 
 * Convenience function that combines getExecutor() and execute().
 * 
 * @example
 * ```typescript
 * const result = await executeCommand(session, 'echo hello');
 * console.log(result.output); // 'hello'
 * ```
 */
export async function executeCommand<G extends Grant>(
    session: Session<G>,
    command: string,
    options?: Parameters<IExecutor['execute']>[1]
): Promise<ReturnType<IExecutor['execute']>> {
    const executor = requireExecutor(session);
    return executor.execute(command, options);
}
