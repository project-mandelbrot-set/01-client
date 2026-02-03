/**
 * ISshKeyManager - Interface for SSH key management dependency injection
 */

import type { ChainStep, CommandBuildOptions } from './types.js';

/**
 * Minimal SecretResolver interface for dependency injection.
 */
export interface SecretResolverLike {
    resolve(name: string): Promise<{ value: string; source: string } | undefined>;
}

/**
 * Interface for SSH key management.
 * Allows dependency injection and mocking of key handling.
 */
export interface ISshKeyManager {
    /**
     * Execute a callback with temporary SSH keys injected into the chain.
     * Keys are written to temp files and cleaned up after execution.
     */
    withKeys<T>(
        chain: ChainStep[],
        secrets: Map<string, string>,
        callback: (chain: ChainStep[]) => Promise<T>
    ): Promise<T>;

    /**
     * Execute a callback with temporary SSH keys resolved on-demand.
     * Uses SecretResolver for lazy resolution with source tracking.
     */
    withKeysResolver<T>(
        chain: ChainStep[],
        resolver: SecretResolverLike,
        callback: (chain: ChainStep[]) => Promise<T>
    ): Promise<T>;

    /**
     * Build a command string for a chain of steps, handling ProxyCommand for multi-hop SSH.
     * @param chain - The execution chain
     * @param innerCommand - The command to execute at the end of the chain
     * @param options - Optional build options including PTY allocation
     */
    buildChainCommand(chain: ChainStep[], innerCommand: string, options?: CommandBuildOptions): string;

    /**
     * Build a single SSH command for one step (used internally by buildChainCommand).
     * @param step - The SSH step
     * @param innerCommand - The command to execute
     * @param options - Optional build options including PTY allocation
     */
    buildSshCommand(step: ChainStep, innerCommand: string, options?: CommandBuildOptions): string;

    /**
     * Build a base64-encoded script command for robust multi-line execution.
     * 
     * Encodes the script as base64 and wraps it in a self-decoding command.
     * This avoids all quote/newline escaping issues across SSH hops.
     * 
     * @param script - The script content (multi-line safe)
     * @param options - Optional script execution options
     * @returns Command string: `echo "BASE64" | base64 -d | shell -s`
     */
    buildScriptCommand(script: string, options?: ScriptOptions): string;
}

/**
 * Options for script execution through SSH.
 */
export interface ScriptOptions {
    /** Shell to use for execution (default: 'bash') */
    shell?: 'bash' | 'sh';
    /** Arguments to pass to the shell */
    shellArgs?: string[];
}
