/**
 * localExec - Execute commands locally via child_process
 * 
 * This is for control-node providers (Ansible, Kubernetes, Terraform, etc.)
 * that run from the local machine to manage remote infrastructure.
 * 
 * For remote execution through the session's executor (topology-aware),
 * use execCommand() instead.
 * 
 * @example
 * ```typescript
 * // Simple command
 * const result = await localExec('docker ps');
 * 
 * // With options
 * const result = await localExec('ansible-playbook', {
 *     args: ['site.yml', '-i', 'inventory'],
 *     cwd: '/app',
 * });
 * ```
 */

import { spawn } from 'child_process';

/**
 * Options for local command execution
 */
export interface LocalExecOptions {
    /** Arguments to pass to the command */
    args?: string[];
    /** Working directory */
    cwd?: string;
    /** Use shell for command execution (default: true for string commands) */
    shell?: boolean;
    /** Environment variables */
    env?: NodeJS.ProcessEnv;
    /** Timeout in milliseconds */
    timeoutMs?: number;
}

/**
 * Result of a local command execution
 */
export interface LocalExecResult {
    /** Exit code (0 = success) */
    exitCode: number;
    /** Standard output */
    stdout: string;
    /** Standard error */
    stderr: string;
    /** True if command succeeded (exitCode === 0) */
    success: boolean;
}

/**
 * Execute a command locally using child_process.spawn
 * 
 * This function consolidates the common pattern used across providers
 * to reduce boilerplate and ensure consistent error handling.
 * 
 * @param command - Command to execute (if shell=true) or command name (if shell=false)
 * @param options - Execution options
 * @returns Result with stdout, stderr, exitCode, and success flag
 */
export function localExec(command: string, options: LocalExecOptions = {}): Promise<LocalExecResult> {
    return new Promise((resolve) => {
        const useShell = options.shell ?? (options.args === undefined);

        const child = useShell
            ? spawn(command, { shell: true, cwd: options.cwd, env: options.env })
            : spawn(command, options.args ?? [], { shell: false, cwd: options.cwd, env: options.env });

        let stdout = '';
        let stderr = '';
        let killed = false;

        // Timeout handling
        let timeoutId: NodeJS.Timeout | undefined;
        if (options.timeoutMs) {
            timeoutId = setTimeout(() => {
                killed = true;
                child.kill('SIGTERM');
            }, options.timeoutMs);
        }

        child.stdout.on('data', (data) => { stdout += data.toString(); });
        child.stderr.on('data', (data) => { stderr += data.toString(); });

        child.on('close', (code) => {
            if (timeoutId) clearTimeout(timeoutId);

            const exitCode = killed ? 124 : (code ?? 1); // 124 = timeout exit code
            resolve({
                exitCode,
                stdout: stdout.trim(),
                stderr: stderr.trim(),
                success: exitCode === 0,
            });
        });

        child.on('error', (err) => {
            if (timeoutId) clearTimeout(timeoutId);
            resolve({
                exitCode: 1,
                stdout: '',
                stderr: err.message,
                success: false,
            });
        });
    });
}

/**
 * Convenience wrapper that throws on error
 * 
 * @example
 * ```typescript
 * // Throws if command fails
 * const output = await localExecOrThrow('docker ps');
 * ```
 */
export async function localExecOrThrow(command: string, options: LocalExecOptions = {}): Promise<string> {
    const result = await localExec(command, options);
    if (!result.success) {
        throw new Error(`Command failed (exit ${result.exitCode}): ${result.stderr || result.stdout}`);
    }
    return result.stdout;
}
