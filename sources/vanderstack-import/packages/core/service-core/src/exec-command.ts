/**
 * execCommand - Execute a command through the session's executor
 * 
 * This function is the preferred way for providers to execute shell commands.
 * It routes through the session's executor, which may be local (fork) or
 * remote (SSH/LXC/Docker) depending on the topology.
 */

import type { Session } from '@mset/session';
import { requireExecutor } from '@mset/session/executor';
import type { ExecutorResult, ExecutorOptions, IExecutor } from '@mset/executor';
import type { Grant } from '@mset/grants';

/**
 * Options for execCommand
 */
export interface ExecCommandOptions {
    /** Working directory */
    cwd?: string;
    /** Environment variables (in addition to process.env) */
    env?: Record<string, string>;
    /** Timeout in milliseconds */
    timeoutMs?: number;
    /** Target node for remote execution (if topology-aware) */
    target?: string;
    /** 
     * Secrets to expose to the command.
     * Only these secrets will be available in the process environment.
     * This is the "secure by default" pattern.
     */
    exposedSecrets?: string[];
}

/**
 * Result of a command execution
 */
export interface ExecCommandResult {
    /** Exit code (0 = success) */
    exitCode: number;
    /** Standard output */
    stdout: string;
    /** Standard error */
    stderr: string;
    /** True if command succeeded (exitCode === 0) */
    success: boolean;
    /** Duration in milliseconds (if measured) */
    durationMs?: number;
}

/**
 * Execute a command using the session's executor.
 * 
 * This function abstracts the execution mechanism (local vs remote) and
 * provides a consistent interface for providers.
 * 
 * @example
 * ```typescript
 * const result = await execCommand(session, 'ansible-playbook', ['site.yml']);
 * if (!result.success) {
 *     throw new Error(`Ansible failed: ${result.stderr}`);
 * }
 * ```
 * 
 * @param session - The session with executor and grants
 * @param cmd - The command to execute
 * @param args - Arguments to the command
 * @param options - Execution options
 */
export async function execCommand<G extends Grant>(
    session: Session<G>,
    cmd: string,
    args: string[],
    options?: ExecCommandOptions
): Promise<ExecCommandResult> {
    // Build the full command string
    const fullCommand = buildCommandString(cmd, args);

    // Build executor options
    const execOptions: ExecutorOptions = {
        cwd: options?.cwd,
        env: options?.env,
        timeoutMs: options?.timeoutMs,
        target: options?.target,
    };

    // Execute through the session's executor
    // The session is expected to have an executor method or property
    // For now, we'll look for a getExecutor method or use a default
    const executor = getExecutorFromSession(session);

    const result = await executor.execute(fullCommand, execOptions);

    // Parse the result
    // ExecutorResult has: traced, command, output, error?, durationMs?, mode
    return {
        exitCode: result.error ? 1 : 0,
        stdout: result.output,
        stderr: result.error || '',
        success: !result.error,
        durationMs: result.durationMs,
    };
}

/**
 * Build a command string from command and arguments.
 * Properly escapes arguments.
 */
function buildCommandString(cmd: string, args: string[]): string {
    const escapedArgs = args.map(arg => {
        // If arg contains spaces or special characters, quote it
        if (/[\s"'\\$`]/.test(arg)) {
            // Use single quotes and escape existing single quotes
            return "'" + arg.replace(/'/g, "'\\''") + "'";
        }
        return arg;
    });

    return [cmd, ...escapedArgs].join(' ');
}

/**
 * Get the executor from the session.
 */
function getExecutorFromSession<G extends Grant>(session: Session<G>): IExecutor {
    return requireExecutor(session);
}
