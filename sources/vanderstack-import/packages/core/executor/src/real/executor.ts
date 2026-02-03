/**
 * RealExecutor - Actual command execution
 * 
 * WARNING: This executor has REAL SIDE EFFECTS.
 * Only sessions with CapGrant<'execute'> should use this.
 */

import { spawn } from 'child_process';
import { capGrant } from '@mset/grants';
import type { IExecutor, ExecutorResult, ExecutorOptions } from '../types.js';
import { DEFAULT_SAFE_ENV_VARS } from '../types.js';
import { sshKeyManager, type ChainStep, type ISshKeyManager } from '../ssh/index.js';

// Static import for fail-fast handler registration
// This ensures handlers are registered when RealExecutor is used, not during execution
import { handlerRegistry } from '../handler-registry.js';
import '../handlers/index.js'; // Side-effect import: registers all built-in handlers

/**
 * RealExecutor actually runs commands with real side effects.
 */
export class RealExecutor implements IExecutor {
    readonly requiredGrant = capGrant('execute');
    readonly priority = 100; // Highest priority

    /**
     * Create a RealExecutor with optional dependency injection.
     * @param keyManager - SSH key manager (defaults to sshKeyManager singleton)
     */
    constructor(private readonly keyManager: ISshKeyManager = sshKeyManager) { }

    async execute(command: string, options?: ExecutorOptions): Promise<ExecutorResult> {
        const startTime = Date.now();

        try {
            let finalCommand = command;
            const secrets = options?.secrets || new Map();

            // Handle remote execution via topology path
            if (options?.topologyPath && options.topologyPath.hops.length > 0) {
                const chain: ChainStep[] = [];
                for (const hop of options.topologyPath.hops) {
                    // Handlers are already registered via static import above
                    const handler = handlerRegistry.get(hop.method);
                    if (!handler) {
                        throw new Error(
                            `No handler registered for connection method: ${hop.method}. ` +
                            `Registered methods: ${handlerRegistry.supportedMethods().join(', ')}`
                        );
                    }

                    const step = handler.convertHop({
                        node: hop.node,
                        method: hop.method,
                        params: hop.params,
                    });

                    if (!step) {
                        throw new Error(
                            `Handler for '${hop.method}' could not convert hop params. ` +
                            `Check that required parameters are provided.`
                        );
                    }

                    chain.push(step);
                }

                // Inject keys and build nested command
                // Prefer secretResolver if available, fall back to secrets Map
                const executeWithKeys = async (modifiedChain: ChainStep[]): Promise<ExecutorResult> => {
                    const cmd = this.keyManager.buildChainCommand(
                        modifiedChain,
                        command,
                        options?.pty ? { pty: options.pty } : undefined
                    );

                    // Build topology path string for diagnostics
                    const pathStringParts = ['local', ...options!.topologyPath!.hops.map(h => h.node)];
                    const pathString = pathStringParts.join(' → ');

                    const result = await this.runShellCommand(cmd, options);
                    return this.buildResult(cmd, result, startTime, pathString);
                };

                if (options?.secretResolver) {
                    return await this.keyManager.withKeysResolver(chain, options.secretResolver, executeWithKeys);
                } else {
                    return await this.keyManager.withKeys(chain, secrets, executeWithKeys);
                }
            }

            const result = await this.runShellCommand(finalCommand, options);
            return this.buildResult(finalCommand, result, startTime);
        } catch (error) {
            // Classify catch errors (these are setup/config errors, not command failures)
            return {
                traced: false,
                command,
                output: '',
                error: error instanceof Error ? error.message : String(error),
                mode: 'execute',
                durationMs: Date.now() - startTime,
                failureType: 'unknown',
                wasTimeout: false,
            };
        }
    }

    /**
     * Build ExecutorResult with proper failure classification.
     */
    private buildResult(
        command: string,
        result: { stdout: string; stderr: string; exitCode: number; signal?: string; wasTimeout: boolean },
        startTime: number,
        topologyPath?: string
    ): ExecutorResult {
        const durationMs = Date.now() - startTime;

        // Success case
        if (result.exitCode === 0) {
            return {
                traced: false,
                command,
                output: result.stdout,
                mode: 'execute',
                durationMs,
                wasTimeout: false,
                ...(topologyPath ? { topologyPath } : {}),
            };
        }

        // Failure case - classify the failure type
        let failureType: ExecutorResult['failureType'] = 'command';
        const combinedOutput = result.stderr + result.stdout;

        if (result.wasTimeout) {
            failureType = 'timeout';
        } else if (
            combinedOutput.includes('Permission denied') ||
            combinedOutput.includes('publickey') ||
            combinedOutput.includes('authentication')
        ) {
            failureType = 'auth';
        } else if (
            combinedOutput.includes('Connection refused') ||
            combinedOutput.includes('Connection timed out') ||
            combinedOutput.includes('No route to host') ||
            combinedOutput.includes('Host is unreachable')
        ) {
            failureType = 'connection';
        }

        return {
            traced: false,
            command,
            output: result.stdout || result.stderr,
            error: `Command failed with exit code ${result.exitCode}${result.signal ? ` (${result.signal})` : ''}: ${result.stderr || result.stdout}`,
            mode: 'execute',
            durationMs,
            failureType,
            wasTimeout: result.wasTimeout,
            ...(result.signal ? { signal: result.signal } : {}),
            ...(topologyPath ? { topologyPath } : {}),
        };
    }

    /**
     * Internal result from shell command execution.
     * Contains all data needed for failure classification.
     */
    private runShellCommand(command: string, options?: ExecutorOptions): Promise<{
        stdout: string;
        stderr: string;
        exitCode: number;
        signal?: string;
        wasTimeout: boolean;
    }> {
        return new Promise((resolve) => {
            // Build environment based on secureEnv setting
            let env: NodeJS.ProcessEnv;
            if (options?.secureEnv) {
                // Secure mode: Only pass explicitly provided env + allowed inherited
                const allowed = options.allowedInheritedEnv ?? DEFAULT_SAFE_ENV_VARS;
                env = {};
                for (const key of allowed) {
                    if (process.env[key]) {
                        env[key] = process.env[key];
                    }
                }
                // Merge explicitly provided env vars
                if (options.env) {
                    Object.assign(env, options.env);
                }
            } else {
                // Default (legacy) mode: Inherit all process.env
                env = { ...process.env, ...options?.env };
            }

            const child = spawn('bash', ['-c', command], {
                cwd: options?.cwd,
                env,
                timeout: options?.timeoutMs,
            });

            let stdout = '';
            let stderr = '';

            child.stdout.on('data', data => { stdout += data.toString(); });
            child.stderr.on('data', data => { stderr += data.toString(); });

            child.on('close', (code, signal) => {
                // Detect if killed by timeout (SIGTERM from Node's timeout option)
                const wasTimeout = signal === 'SIGTERM' || signal === 'SIGKILL';

                resolve({
                    stdout,
                    stderr,
                    exitCode: code ?? (wasTimeout ? 124 : 1), // 124 is standard timeout exit code
                    ...(signal ? { signal } : {}),
                    wasTimeout,
                });
            });

            child.on('error', (err) => {
                // Process spawn errors (e.g., command not found)
                resolve({
                    stdout: '',
                    stderr: err.message,
                    exitCode: 127, // Standard "command not found" code
                    wasTimeout: false,
                });
            });
        });
    }
}

export const realExecutor = new RealExecutor();
