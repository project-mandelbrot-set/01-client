/**
 * SshKeyManager - Secure temporary SSH key management
 * 
 * Writes SSH keys to temporary files with strict permissions (0600),
 * executes the callback, and cleans up the files.
 */

import * as fs from 'fs';
import * as path from 'path';
import type { ChainStep, SshStep, LxcStep, DockerStep, CommandBuildOptions } from './types.js';
import { normalizePtyOptions } from './types.js';
import type { ISshKeyManager, ScriptOptions } from './interfaces.js';
import { AgentDiagnosticError } from '@mset/agent-errors';

/**
 * Manages temporary SSH keys for execution.
 * 
 * Future improvements:
 * - Use /dev/shm for in-memory storage on Linux.
 * - Use ssh-agent forwarding to avoid writing files entirely.
 */
export class SshKeyManager implements ISshKeyManager {
    /**
     * Execute a callback with temporary SSH keys injected into the chain.
     * Ensures keys are cleaned up after execution (try/finally).
     * 
     * @param chain - The execution chain
     * @param secrets - Pre-resolved secrets map
     * @param callback - Function to execute with injected keys
     */
    async withKeys<T>(
        chain: ChainStep[],
        secrets: Map<string, string>,
        callback: (chain: ChainStep[]) => Promise<T>
    ): Promise<T> {
        const tempFiles: string[] = [];
        const modifiedChain = chain.map(step => {
            if (step.type === 'ssh' && step.options?.keySecret) {
                const secretName = step.options.keySecret;
                const secretValue = secrets.get(secretName);
                if (!secretValue) {
                    const availableKeys = Array.from(secrets.keys());
                    const sshKeys = availableKeys.filter(k =>
                        k.toLowerCase().includes('key') ||
                        k.toLowerCase().includes('ssh') ||
                        k.toLowerCase().includes('private')
                    );

                    // Build suggestions based on available keys
                    const suggestions: string[] = [];
                    if (secrets.size === 0) {
                        suggestions.push('Secrets map is empty - vault may not have loaded correctly');
                        suggestions.push('If using fluent API, ensure .vault() is called before .ssh()');
                        suggestions.push('Check that secrets.enc.json exists and MASTER_KEY is set');
                    } else {
                        if (sshKeys.length > 0) {
                            suggestions.push(`Available SSH-related keys: ${sshKeys.join(', ')}`);
                        }
                        if (availableKeys.includes('FLEET_SSH_PRIVATE_KEY')) {
                            suggestions.push(`Try: keySecret: 'FLEET_SSH_PRIVATE_KEY' (works across fleet)`);
                        }
                        // Fuzzy match suggestion
                        const similar = availableKeys.find(k =>
                            k.includes(secretName.split('_').pop() || '')
                        );
                        if (similar && similar !== secretName) {
                            suggestions.push(`Did you mean: '${similar}'?`);
                        }
                    }

                    throw new AgentDiagnosticError(
                        `SSH Key Secret '${secretName}' not found in resolved secrets`,
                        {
                            operation: 'SSH key resolution',
                            attempted: [secretName],
                            suggestions,
                            session: {
                                secretsMapSize: secrets.size,
                                requestedKey: secretName,
                                availableKeys: availableKeys.slice(0, 10), // Limit to avoid huge output
                                sshRelatedKeys: sshKeys,
                            },
                        }
                    );
                }

                const tempKeyPath = this.writeTempKey(secretValue, tempFiles);

                return {
                    ...step,
                    options: {
                        ...step.options,
                        keyPath: tempKeyPath
                    }
                };
            }
            return step;
        });

        try {
            return await callback(modifiedChain);
        } finally {
            this.cleanupTempFiles(tempFiles);
        }
    }

    /**
     * Execute a callback with temporary SSH keys resolved on-demand.
     * Uses SecretResolver for lazy resolution with source tracking.
     * 
     * @param chain - The execution chain
     * @param resolver - Secret resolver for on-demand fetching
     * @param callback - Function to execute with injected keys
     */
    async withKeysResolver<T>(
        chain: ChainStep[],
        resolver: { resolve(name: string): Promise<{ value: string; source: string } | undefined> },
        callback: (chain: ChainStep[]) => Promise<T>
    ): Promise<T> {
        const tempFiles: string[] = [];

        // Collect all key secrets needed
        const neededSecrets = chain
            .filter((s): s is SshStep => s.type === 'ssh' && !!s.options?.keySecret)
            .map(s => s.options!.keySecret!);

        // Resolve all secrets in parallel
        const resolvedSecrets = new Map<string, string>();
        await Promise.all(neededSecrets.map(async (secretName) => {
            const result = await resolver.resolve(secretName);
            if (result) {
                resolvedSecrets.set(secretName, result.value);
            }
        }));

        const modifiedChain = chain.map(step => {
            if (step.type === 'ssh' && step.options?.keySecret) {
                const secretName = step.options.keySecret;
                const secretValue = resolvedSecrets.get(secretName);
                if (!secretValue) {
                    const resolvedKeys = Array.from(resolvedSecrets.keys());
                    const suggestions: string[] = [
                        'Secret could not be resolved from vault',
                        'Verify the secret key exists in secrets.enc.json',
                    ];
                    if (resolvedKeys.length > 0) {
                        suggestions.push(`Successfully resolved keys: ${resolvedKeys.join(', ')}`);
                    }

                    throw new AgentDiagnosticError(
                        `SSH Key Secret '${secretName}' could not be resolved`,
                        {
                            operation: 'SSH key resolver',
                            attempted: [secretName],
                            suggestions,
                            session: {
                                requestedKey: secretName,
                                resolvedKeys,
                            },
                        }
                    );
                }

                const tempKeyPath = this.writeTempKey(secretValue, tempFiles);

                return {
                    ...step,
                    options: {
                        ...step.options,
                        keyPath: tempKeyPath
                    }
                };
            }
            return step;
        });

        try {
            return await callback(modifiedChain);
        } finally {
            this.cleanupTempFiles(tempFiles);
        }
    }

    /**
     * Write a secret to a temp file with strict permissions.
     */
    private writeTempKey(secretValue: string, tempFiles: string[]): string {
        const tempKeyPath = path.join('/tmp', `ssh_key_${Date.now()}_${Math.random().toString(36).substring(7)}`);
        const finalKeyContent = secretValue.endsWith('\n') ? secretValue : secretValue + '\n';

        // Ensure strict permissions (0600)
        fs.writeFileSync(tempKeyPath, finalKeyContent, { mode: 0o600 });
        tempFiles.push(tempKeyPath);

        return tempKeyPath;
    }

    /**
     * Cleanup temporary key files.
     */
    private cleanupTempFiles(tempFiles: string[]): void {
        for (const file of tempFiles) {
            if (fs.existsSync(file)) {
                try {
                    fs.unlinkSync(file);
                } catch (e) {
                    console.warn(`[SshKeyManager] Failed to cleanup temp key ${file}:`, e);
                }
            }
        }
    }

    /**
     * Build an SSH command string from a chain step.
     * @param options - Optional build options including PTY allocation
     */
    buildSshCommand(step: ChainStep, innerCommand: string, options?: CommandBuildOptions): string {
        if (step.type !== 'ssh') {
            throw new Error(`Expected ssh step, got ${step.type}`);
        }

        const host = step.options?.host || step.target;
        const user = step.options?.user || 'root';
        const port = step.options?.port || 22;
        const keyArg = step.options?.keyPath ? `-i ${step.options.keyPath}` : '';

        // PTY allocation: -t -t forces pseudo-terminal even without local TTY
        const ptyOpts = normalizePtyOptions(options?.pty);
        const ptyArg = ptyOpts?.enabled ? '-t -t' : '';

        // Verbosity: default to quiet unless explicitly set to debug
        const verbArg = this.getVerbosityArg(options?.verbosity);

        // Quote the inner command for SSH
        const quotedCommand = this.quote(innerCommand);

        return `ssh ${ptyArg} ${verbArg} -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -p ${port} ${keyArg} ${user}@${host} ${quotedCommand}`.trim().replace(/\s+/g, ' ');
    }

    /**
     * Build a single SSH command for a chain of steps, using ProxyCommand for multi-hop.
     * @param options - Optional build options including PTY allocation
     */
    buildChainCommand(chain: ChainStep[], innerCommand: string, options?: CommandBuildOptions): string {
        const debug = process.env.MSET_DEBUG_SSH === 'true';
        if (debug) {
            console.log('[MSET_DEBUG] buildChainCommand input:', {
                chainLength: chain.length,
                innerCommand: innerCommand.substring(0, 100),
                steps: chain.map(s => ({ type: s.type, target: s.target }))
            });
        }

        const sshSteps = chain.filter((s): s is SshStep => s.type === 'ssh');
        const otherSteps = chain.filter(s => s.type !== 'ssh');

        if (sshSteps.length === 0) return innerCommand;

        // Build the "inner" command from non-SSH steps (LXC, Docker, etc.)
        let innerCmd = innerCommand;
        for (let i = chain.length - 1; i >= 0; i--) {
            const step = chain[i];
            if (!step || step.type === 'ssh') continue;  // Skip SSH steps for now

            if (step.type === 'lxc') {
                const lxcStep = step as LxcStep;
                const runtime = lxcStep.options?.runtime ?? 'lxc';
                const container = lxcStep.options?.container ?? step.target;
                if (runtime === 'proxmox') {
                    innerCmd = `pct exec ${container} -- ${innerCmd}`;
                } else {
                    innerCmd = `lxc-attach -n ${container} -- ${innerCmd}`;
                }
            } else if (step.type === 'docker') {
                const dockerStep = step as DockerStep;
                const runtime = dockerStep.options?.runtime ?? 'docker';
                const container = dockerStep.options?.container ?? step.target;
                innerCmd = `${runtime} exec ${container} ${innerCmd}`;
            }
        }

        // Now handle SSH hops with ProxyCommand optimization for 2-hop chains
        if (sshSteps.length === 2) {
            const jump = sshSteps[0];
            const target = sshSteps[1];
            if (!jump || !target) throw new Error('Invalid SSH step chain');

            const jumpHost = jump.options?.host || jump.target;
            const jumpUser = jump.options?.user || 'root';
            const jumpPort = jump.options?.port || 22;
            const jumpKey = jump.options?.keyPath ? `-i ${jump.options.keyPath}` : '';

            const targetHost = target.options?.host || target.target;
            const targetUser = target.options?.user || 'root';
            const targetPort = target.options?.port || 22;
            const targetKey = target.options?.keyPath ? `-i ${target.options.keyPath}` : '';

            // PTY allocation: -t -t forces pseudo-terminal even without local TTY
            const ptyOpts = normalizePtyOptions(options?.pty);
            const ptyArg = ptyOpts?.enabled ? '-t -t' : '';

            // Verbosity: default to quiet unless explicitly set to debug
            const verbArg = this.getVerbosityArg(options?.verbosity);

            const proxyCmd = `ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -W %h:%p ${jumpKey} -p ${jumpPort} ${jumpUser}@${jumpHost}`;
            const quotedCommand = this.quote(innerCmd);

            const finalCmd = `ssh ${ptyArg} ${verbArg} -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o BatchMode=yes -o "ProxyCommand=${proxyCmd}" ${targetKey} -p ${targetPort} ${targetUser}@${targetHost} ${quotedCommand}`.trim().replace(/\s+/g, ' ');
            if (debug) {
                console.log('[MSET_DEBUG] buildChainCommand output (2-hop):', finalCmd.substring(0, 200));
            }
            return finalCmd;
        }

        // For 1-hop or 3+ hops, nest the SSH commands
        let cmd = innerCmd;
        for (let i = sshSteps.length - 1; i >= 0; i--) {
            const sshStep = sshSteps[i];
            if (!sshStep) continue;
            cmd = this.buildSshCommand(sshStep, cmd, options);
        }
        if (debug) {
            console.log('[MSET_DEBUG] buildChainCommand output (n-hop):', cmd.substring(0, 200));
        }
        return cmd;
    }

    private quote(s: string): string {
        // Single quote and escape existing single quotes
        return "'" + s.replace(/'/g, "'\\''") + "'";
    }

    /**
     * Get SSH verbosity argument based on options.
     * Default is quiet (no -v) unless MSET_DEBUG_SSH=true or explicitly set to 'debug'
     */
    private getVerbosityArg(verbosity?: 'quiet' | 'normal' | 'debug'): string {
        // Environment variable override for debugging
        if (process.env.MSET_DEBUG_SSH === 'true' && !verbosity) {
            return '-v';
        }

        switch (verbosity) {
            case 'debug':
                return '-v';
            case 'quiet':
            case 'normal':
            default:
                // No -v flag - quiet by default for better agent DX
                return '';
        }
    }

    /**
     * Build a base64-encoded script command for robust multi-line execution.
     * 
     * This encodes the script as base64 and wraps it in a self-decoding command:
     *   echo "BASE64" | base64 -d | shell -s
     * 
     * This approach avoids all quote/newline escaping issues across SSH hops.
     * The `-s` flag tells the shell to read commands from stdin.
     * 
     * @param script - The script content (multi-line safe)
     * @param options - Optional script execution options
     * @returns Command string safe for SSH execution
     */
    buildScriptCommand(script: string, options?: ScriptOptions): string {
        const shell = options?.shell ?? 'bash';
        const shellArgs = options?.shellArgs?.join(' ') ?? '-s';

        // Encode script as base64 - this is universally safe across shells
        const b64 = Buffer.from(script, 'utf-8').toString('base64');

        // Build self-decoding command:
        // - Double quotes around base64 (it never contains special chars)
        // - Pipe through base64 -d to decode
        // - Pipe to shell with -s to read from stdin
        return `echo "${b64}" | base64 -d | ${shell} ${shellArgs}`;
    }
}

/** Default singleton instance */
export const sshKeyManager = new SshKeyManager();
