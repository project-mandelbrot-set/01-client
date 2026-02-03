/**
 * ISshKeyManager - Interface for SSH key management dependency injection
 */

import type { ChainStep } from '../ssh/types.js';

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
     * Build a command string for a chain of steps, handling ProxyCommand for multi-hop SSH.
     */
    buildChainCommand(chain: ChainStep[], innerCommand: string): string;

    /**
     * Build a single SSH command for one step (used internally by buildChainCommand).
     */
    buildSshCommand(step: ChainStep, innerCommand: string): string;
}
