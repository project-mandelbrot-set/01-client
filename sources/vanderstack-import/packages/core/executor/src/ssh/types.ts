/**
 * @mset/exec-ssh - Step Types
 * 
 * Discriminated unions for type-safe execution chains.
 */

import type { ExecutionMode } from '../types.js';

/**
 * SSH step options
 */
export interface SshStepOptions {
    host: string;
    user?: string;
    port?: number;
    keySecret?: string;
    /** Runtime path to temp key file (set by withKeys) */
    keyPath?: string;
    /** Execution mode for this step (default: inherit from chain) */
    mode?: ExecutionMode;
}

/**
 * SSH execution step
 */
export interface SshStep {
    type: 'ssh';
    target: string;
    options?: SshStepOptions;
}

/**
 * LXC container step options
 */
export interface LxcStepOptions {
    container: string;
    /** Runtime: 'lxc' (default, uses lxc-attach) or 'proxmox' (uses pct exec) */
    runtime?: 'lxc' | 'proxmox';
    /** Execution mode for this step (default: inherit from chain) */
    mode?: ExecutionMode;
}

/**
 * LXC container execution step
 */
export interface LxcStep {
    type: 'lxc';
    target: string;
    options?: LxcStepOptions;
}

/**
 * Docker container step options
 */
export interface DockerStepOptions {
    container: string;
    runtime?: 'docker' | 'podman';
    /** Execution mode for this step (default: inherit from chain) */
    mode?: ExecutionMode;
}

/**
 * Docker container execution step
 */
export interface DockerStep {
    type: 'docker';
    target: string;
    options?: DockerStepOptions;
}

/**
 * Union of all execution step types
 */
export type ChainStep = SshStep | LxcStep | DockerStep;

/**
 * Options for pseudo-terminal (PTY) allocation.
 * Used for interactive scripts like whiptail, dialog, ncurses.
 * 
 * @example
 * // Simple boolean
 * { pty: true }
 * 
 * // Full options (future)
 * { pty: { enabled: true, term: 'xterm-256color', cols: 120, rows: 40 } }
 */
export interface PtyOptions {
    /** Enable PTY allocation */
    enabled: boolean;
    /** Terminal type (default: 'xterm-256color') */
    term?: string;
    /** Terminal columns (future - ssh2 support) */
    cols?: number;
    /** Terminal rows (future - ssh2 support) */
    rows?: number;
}

/**
 * Options for building SSH command chains
 */
export interface CommandBuildOptions {
    /**
     * Allocate a pseudo-terminal for interactive scripts.
     * 
     * When enabled:
     * - Adds `-t -t` to SSH command to force PTY
     * - stdout and stderr are merged (PTY limitation)
     * - Scripts using whiptail/dialog/ncurses will work
     * 
     * @example
     * // Simple boolean
     * await exec(cmd, { pty: true });
     * 
     * // Future: full options
     * await exec(cmd, { pty: { enabled: true, term: 'xterm-256color' } });
     */
    pty?: boolean | PtyOptions;

    /**
     * SSH verbosity level.
     * 
     * - 'quiet': No debug output (recommended for agents)
     * - 'normal': Standard output (default)
     * - 'debug': Verbose debug output (-v flag)
     * 
     * @default 'quiet' when MSET_QUIET_SSH=true, otherwise 'normal'
     * 
     * @example
     * await exec(cmd, { verbosity: 'quiet' });
     */
    verbosity?: 'quiet' | 'normal' | 'debug';
}

/**
 * Normalize PTY options from boolean or object form
 */
export function normalizePtyOptions(pty: boolean | PtyOptions | undefined): PtyOptions | null {
    if (pty === undefined || pty === false) return null;
    if (pty === true) {
        return { enabled: true, term: 'xterm-256color' };
    }
    return pty;
}

