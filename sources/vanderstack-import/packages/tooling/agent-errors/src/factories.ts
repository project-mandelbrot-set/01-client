/**
 * @mset/agent-errors - Error Factory
 * 
 * Centralized factory for creating rich diagnostic errors.
 * Usage: import { errors } from '@mset/agent-errors';
 *        throw errors.connection('host', error);
 */

import { AgentDiagnosticError } from './diagnostic-error.js';

/**
 * Error factory providing pre-configured diagnostic errors for common failure patterns.
 * 
 * @example
 * import { errors } from '@mset/agent-errors';
 * 
 * // Connection failures
 * throw errors.connection('proxmox-1', originalError);
 * 
 * // Timeouts
 * throw errors.timeout('apt upgrade', 60000);
 * 
 * // Permission issues
 * throw errors.permission('/etc/secrets', 'read');
 * 
 * // Secrets
 * throw errors.secretNotFound('API_KEY', ['SECRET_1', 'SECRET_2']);
 */
export const errors = {
    /**
     * Connection failure to a host
     */
    connection: (host: string, cause?: Error) =>
        new AgentDiagnosticError(
            `Failed to connect to ${host}`,
            {
                operation: `ssh.connect(${host})`,
                attempted: [
                    `SSH connection to ${host}`,
                    cause ? `Error: ${cause.message}` : 'Connection attempt',
                ],
                suggestions: [
                    `Check if ${host} is reachable: ping ${host}`,
                    'Verify SSH key is loaded: ssh-add -l',
                    `Try connecting manually: ssh root@${host}`,
                    'Check firewall rules on the target host',
                    'Verify the host is powered on and SSH daemon is running',
                ],
                session: { host, causeMessage: cause?.message },
            }
        ),

    /**
     * Command execution timeout
     */
    timeout: (command: string, timeoutMs: number) =>
        new AgentDiagnosticError(
            `Command timed out after ${timeoutMs}ms`,
            {
                operation: `exec(${command.substring(0, 50)}...)`,
                attempted: [
                    `Execute command with ${timeoutMs}ms timeout`,
                    'Command was killed due to timeout',
                ],
                suggestions: [
                    `Increase timeout: exec(cmd, { timeoutMs: ${timeoutMs * 2} })`,
                    'Check if command hangs waiting for input',
                    'Consider using execStream for progress visibility',
                    'For long-running ops, use nohup polling pattern',
                ],
                session: { command: command.substring(0, 200), timeoutMs },
            }
        ),

    /**
     * Permission denied error
     */
    permission: (path: string, operation: 'read' | 'write' | 'execute') =>
        new AgentDiagnosticError(
            `Permission denied: ${operation} ${path}`,
            {
                operation: `file.${operation}(${path})`,
                attempted: [`${operation} ${path}`],
                suggestions: [
                    `Check permissions: ls -la ${path}`,
                    'Run with elevated privileges (sudo)',
                    `Check ownership: stat ${path}`,
                    'Verify the path exists',
                ],
                session: { path, operation },
            }
        ),

    /**
     * Secret not found in vault
     */
    secretNotFound: (key: string, availableKeys: string[] = []) =>
        new AgentDiagnosticError(
            `Secret '${key}' not found in vault`,
            {
                operation: `vault.getSecret(${key})`,
                attempted: [
                    `Look up secret '${key}'`,
                    `Vault has ${availableKeys.length} secrets loaded`,
                ],
                suggestions: [
                    availableKeys.length > 0
                        ? `Available keys: ${availableKeys.slice(0, 5).join(', ')}${availableKeys.length > 5 ? '...' : ''}`
                        : 'No secrets loaded in vault',
                    'Load vault: mset().vault()',
                    `Add secret: npx satchel add ${key}`,
                    'Check if vault file exists',
                ],
                session: { key, availableCount: availableKeys.length },
            }
        ),

    /**
     * Vault not loaded
     */
    vaultNotLoaded: () =>
        new AgentDiagnosticError(
            'Vault not loaded - no secret provider available',
            {
                operation: 'vault.access',
                attempted: ['Access secrets without loading vault'],
                suggestions: [
                    'Load vault explicitly: mset().vault()',
                    'Ensure vault file exists: secrets.enc.json',
                    'Check vault key: .mset.key',
                    'Or set vault: false to disable auto-loading',
                ],
                session: {},
            }
        ),

    /**
     * File not found
     */
    fileNotFound: (path: string, host: string) =>
        new AgentDiagnosticError(
            `File not found: ${path} on ${host}`,
            {
                operation: `file.read(${path})`,
                attempted: [`Read ${path} from ${host}`],
                suggestions: [
                    `Check if file exists: ssh ${host} 'ls -la ${path}'`,
                    'Verify the path is absolute',
                    'Check if parent directory exists',
                    'Ensure you have read permissions',
                ],
                session: { path, host },
            }
        ),

    /**
     * JSON parse failure
     */
    jsonParse: (content: string, command: string) =>
        new AgentDiagnosticError(
            'Failed to parse output as JSON',
            {
                operation: 'result.json()',
                attempted: ['JSON.parse(stdout)'],
                suggestions: [
                    'Check command output format',
                    'Use .lines() for line-by-line output',
                    'Verify the command produces JSON',
                    'Check for error messages in output',
                ],
                session: {
                    command: command.substring(0, 100),
                    contentPreview: content.substring(0, 200),
                },
            }
        ),

    /**
     * Transfer/relay failure
     */
    transferFailed: (sourcePath: string, destHost: string, destPath: string, cause?: Error) =>
        new AgentDiagnosticError(
            `File transfer failed: ${sourcePath} → ${destHost}:${destPath}`,
            {
                operation: `relay(${sourcePath}, ${destHost}, ${destPath})`,
                attempted: [
                    'Validate source file exists',
                    'Check destination reachability',
                    'Execute scp/rsync',
                    cause ? `Error: ${cause.message}` : 'Transfer attempt',
                ],
                suggestions: [
                    `Check source exists: ls -la ${sourcePath}`,
                    `Verify dest host: ssh ${destHost} 'echo OK'`,
                    'Check SSH agent: ssh-add -l',
                    'Ensure destination directory exists',
                    'Try with retry option: { retry: { attempts: 3 } }',
                ],
                session: { sourcePath, destHost, destPath, causeMessage: cause?.message },
            }
        ),

    /**
     * Deployment step failure
     */
    deploymentFailed: (stepName: string, cause?: Error) =>
        new AgentDiagnosticError(
            `Deployment step '${stepName}' failed`,
            {
                operation: `deploy.step(${stepName})`,
                attempted: [
                    `Execute step: ${stepName}`,
                    cause ? `Error: ${cause.message}` : 'Step execution',
                ],
                suggestions: [
                    'Check step execute function for errors',
                    'Verify preconditions are met',
                    'Review previous step outputs',
                    'Check if rollback was triggered',
                ],
                session: { stepName, causeMessage: cause?.message },
            }
        ),

    /**
     * Service operation failure
     */
    serviceOperation: (service: string, operation: string, cause?: Error) =>
        new AgentDiagnosticError(
            `Service operation failed: ${operation} ${service}`,
            {
                operation: `service(${service}).${operation}()`,
                attempted: [`systemctl ${operation} ${service}`],
                suggestions: [
                    `Check service status: systemctl status ${service}`,
                    `View logs: journalctl -u ${service} -n 50`,
                    'Verify service unit file exists',
                    cause?.message?.includes('not found')
                        ? `Service may not be installed: apt install ${service}`
                        : 'Check system logs for details',
                ],
                session: { service, operation, causeMessage: cause?.message },
            }
        ),
};

/**
 * Helper to wrap an error with additional session
 */
export function wrapError(error: unknown, session: { operation: string; host?: string }): AgentDiagnosticError {
    if (error instanceof AgentDiagnosticError) {
        // Already a diagnostic error, add session
        return new AgentDiagnosticError(error.message, {
            ...error.diagnostics,
            session: { ...error.diagnostics.session, ...session },
        });
    }

    const message = error instanceof Error ? error.message : String(error);
    return new AgentDiagnosticError(
        message,
        {
            operation: session.operation,
            attempted: [session.operation],
            suggestions: ['Check the original error message for details'],
            session: { ...session, originalError: message },
        }
    );
}
