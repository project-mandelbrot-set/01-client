/**
 * SessionMiddleware - Apply session state (cwd, env) to commands
 * 
 * Wraps commands with `cd <cwd> &&` and `export VAR=val &&` as needed.
 * This keeps shell command construction logic in the executor layer,
 * not embedded in the fluent chain builder.
 * 
 * @example
 * ```typescript
 * const executor = withSession(realExecutor, {
 *     cwd: '/app',
 *     env: { NODE_ENV: 'production' }
 * });
 * 
 * // Commands will be prefixed with: export NODE_ENV='production' && cd '/app' &&
 * await executor.execute('npm start');
 * ```
 */

import type { IExecutor, ExecutorResult, ExecutorOptions } from '../../types.js';

/**
 * Session state for command execution
 */
export interface SessionState {
    /** Working directory for commands */
    cwd?: string;
    /** Environment variables to set */
    env?: Record<string, string>;
}

/**
 * Escape a value for shell single-quote session
 * 
 * @example
 * escapeForShell("it's") // "it'\\''s"
 */
export function escapeForShell(value: string): string {
    return value.replace(/'/g, "'\\''");
}

/**
 * Wrap a command with session session (cwd, env)
 * 
 * @param command - The original command
 * @param session - Session state to apply
 * @returns The wrapped command
 * 
 * @example
 * wrapWithSession('npm start', { cwd: '/app', env: { NODE_ENV: 'production' } })
 * // Returns: "export NODE_ENV='production' && cd '/app' && npm start"
 */
export function wrapWithSession(command: string, session: SessionState): string {
    const parts: string[] = [];

    // Add environment exports first
    if (session.env) {
        for (const [key, value] of Object.entries(session.env)) {
            const escapedValue = escapeForShell(value);
            parts.push(`export ${key}='${escapedValue}'`);
        }
    }

    // Add working directory
    if (session.cwd) {
        parts.push(`cd '${session.cwd}'`);
    }

    // If we have session parts, join with && and append command
    if (parts.length > 0) {
        return `${parts.join(' && ')} && ${command}`;
    }

    return command;
}

/**
 * Options for session middleware
 */
export interface SessionMiddlewareOptions {
    /** Initial session state */
    session: SessionState;
}

/**
 * Creates a middleware that applies session state to all commands.
 * 
 * @example
 * ```typescript
 * const executor = withSession(realExecutor, {
 *     session: { cwd: '/app', env: { DEBUG: '1' } }
 * });
 * ```
 */
export function withSession(
    delegate: IExecutor,
    options: SessionMiddlewareOptions
): IExecutor {
    return {
        requiredGrant: delegate.requiredGrant,
        priority: delegate.priority,

        async execute(command: string, execOptions?: ExecutorOptions): Promise<ExecutorResult> {
            const wrappedCommand = wrapWithSession(command, options.session);
            return delegate.execute(wrappedCommand, execOptions);
        }
    };
}
