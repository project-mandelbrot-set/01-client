/**
 * Executor Types - Interfaces for command execution
 */

import type { Grant, CapGrant } from '@mset/grants';
import type { EdgeParams, ConnectionMethod } from '@mset/topology';
import { ExecutionMode, DEFAULT_EXECUTION_MODE } from '@mset/types';

// Re-export for convenience
export type { ExecutionMode };
export { DEFAULT_EXECUTION_MODE };

// =============================================================================
// Safe Environment Variables
// =============================================================================

/**
 * Known-safe environment variables that can be inherited in secureEnv mode.
 * These are the minimum needed for most shell commands to work correctly.
 */
export type SafeEnvVar =
    | 'PATH'      // Required for command resolution
    | 'HOME'      // Required for home directory access
    | 'USER'      // Current username
    | 'SHELL'     // User's shell
    | 'TERM'      // Terminal type
    | 'LANG'      // Locale
    | 'LC_ALL'    // Locale override
    | 'TZ'        // Timezone
    | 'TMPDIR'    // Temp directory
    | 'XDG_RUNTIME_DIR'; // XDG runtime directory

/**
 * Default safe environment variables to inherit when secureEnv is true.
 */
export const DEFAULT_SAFE_ENV_VARS: SafeEnvVar[] = [
    'PATH',
    'HOME',
    'USER',
    'SHELL',
    'TERM',
];

// ExecutionMode is now imported from @mset/types

// =============================================================================
// Executor Result
// =============================================================================

/**
 * Result of an executor operation
 */
export interface ExecutorResult {
    /** Whether the operation was a trace/mock (not real) */
    traced: boolean;

    /** The command that was (or would be) executed */
    command: string;

    /** Output from the operation (real or mocked) */
    output: string;

    /** Error message if operation failed */
    error?: string;

    /** Duration in milliseconds (if measured) */
    durationMs?: number;

    /** Which executor mode was used */
    mode: 'trace' | 'mock' | 'dry-run' | 'execute';

    /**
     * Classification of failure type when error occurred.
     * 
     * - 'timeout': Command was killed due to timeout
     * - 'auth': SSH authentication failed
     * - 'connection': Failed to establish connection
     * - 'command': Command completed but with non-zero exit code
     * - 'unknown': Failure type could not be determined
     */
    failureType?: 'timeout' | 'auth' | 'connection' | 'command' | 'unknown';

    /**
     * True if the command was terminated due to timeout.
     * When true, failureType will also be 'timeout'.
     */
    wasTimeout?: boolean;

    /**
     * Signal that terminated the process (if any).
     * Examples: 'SIGTERM', 'SIGKILL', 'SIGINT'
     */
    signal?: string;

    /**
     * Suggestions for resolving the failure.
     * Populated by error-as-guidance patterns.
     */
    suggestions?: string[];

    /**
     * Topology path that was traversed for this command.
     * Useful for debugging multi-hop failures.
     * 
     * @example "local → proxmox-1 → proxmox-2 → CT200"
     */
    topologyPath?: string;
}

// =============================================================================
// Executor Interface
// =============================================================================

/**
 * An executor handles command execution based on granted capabilities.
 */
export interface IExecutor {
    /** The capability grant required for this executor */
    readonly requiredGrant: CapGrant<string>;

    /** Priority for executor selection (higher = selected first) */
    readonly priority: number;

    /** Execute a command and return the result */
    execute(command: string, options?: ExecutorOptions): Promise<ExecutorResult>;
}

// =============================================================================
// Streaming Execution
// =============================================================================

/**
 * A chunk of output from a streaming command execution.
 * 
 * @example
 * for await (const chunk of executor.executeStream('apt upgrade -y')) {
 *     if (chunk.type === 'stdout') process.stdout.write(chunk.data);
 *     if (chunk.type === 'stderr') process.stderr.write(chunk.data);
 *     if (chunk.type === 'exit') console.log(`Exit code: ${chunk.code}`);
 * }
 */
export interface StreamChunk {
    /** Type of chunk: stdout data, stderr data, or exit signal */
    type: 'stdout' | 'stderr' | 'exit';

    /** The data for stdout/stderr chunks */
    data?: string;

    /** Exit code (only present when type is 'exit') */
    code?: number;

    /** Timestamp when this chunk was received */
    timestamp: Date;
}

/**
 * A streaming executor that can yield output chunks in real-time.
 * 
 * This extends the base IExecutor with streaming capabilities for
 * long-running commands where real-time feedback is valuable.
 * 
 * @example
 * // Real-time output for package upgrades
 * for await (const chunk of executor.executeStream('apt upgrade -y')) {
 *     process.stdout.write(chunk.data ?? '');
 * }
 * 
 * @example
 * // Collect output while streaming
 * const chunks: StreamChunk[] = [];
 * for await (const chunk of executor.executeStream('make build')) {
 *     chunks.push(chunk);
 *     if (chunk.type !== 'exit') console.log(chunk.data);
 * }
 */
export interface IStreamingExecutor extends IExecutor {
    /**
     * Execute a command with streaming output.
     * 
     * @param command The command to execute
     * @param options Execution options
     * @yields StreamChunk for each piece of output
     */
    executeStream(
        command: string,
        options?: StreamingExecutorOptions
    ): AsyncGenerator<StreamChunk, void, undefined>;
}

/**
 * Options for streaming executor operations.
 * Extends base ExecutorOptions with streaming-specific settings.
 */
export interface StreamingExecutorOptions extends ExecutorOptions {
    /**
     * Callback for stdout data (alternative to async iteration).
     * Called for each chunk of stdout output.
     */
    onStdout?: (data: string) => void;

    /**
     * Callback for stderr data (alternative to async iteration).
     * Called for each chunk of stderr output.
     */
    onStderr?: (data: string) => void;

    /**
     * Callback for command exit (alternative to async iteration).
     * Called when the command completes.
     */
    onExit?: (code: number) => void;
}

/**
 * Options for executor operations
 */
export interface ExecutorOptions {
    /** Working directory for the command */
    cwd?: string;

    /** Environment variables */
    env?: Record<string, string>;

    /** Timeout in milliseconds */
    timeoutMs?: number;

    /**
     * Secure environment mode - if true, does NOT inherit process.env.
     * Only explicitly provided `env` vars are passed to the child process.
     * This is the recommended default for production to prevent secret leakage.
     */
    secureEnv?: boolean;

    /**
     * List of environment variable names to inherit from process.env
     * when secureEnv is true. Defaults to SafeEnvVar values.
     * 
     * Use `SafeEnvVar` type for known-safe values, or string for custom.
     */
    allowedInheritedEnv?: (SafeEnvVar | string)[];

    /** Mock data to return (for mock/dry-run modes) */
    mockData?: string;

    // =========================================================================
    // Middleware Options
    // =========================================================================

    /** Target host for remote execution */
    target?: string;

    /** Force execution even on production hosts (bypasses safety checks) */
    force?: boolean;

    /** Mark command as safe (bypasses production checks) */
    safe?: boolean;

    /** 
     * Secrets available for this execution (pre-resolved).
     * Note: Prefer secretResolver for structured resolution with metadata.
     */
    secrets?: Map<string, string>;

    /**
     * Secret resolver for on-demand secret fetching.
     * Provides lazy resolution with source tracking for audit.
     */
    secretResolver?: {
        resolve(name: string): Promise<{ value: string; source: string } | undefined>;
    };

    /** Topology path resolved by TopologyMiddleware */
    topologyPath?: {
        hops: Array<{
            node: string;
            method: ConnectionMethod;
            params?: EdgeParams;
        }>;
        totalCost: number;
    };

    /**
     * Allocate a pseudo-terminal (PTY) for interactive scripts.
     * 
     * When enabled:
     * - SSH uses `-t -t` to force PTY allocation
     * - stdout and stderr are merged (PTY limitation)
     * - Scripts using whiptail/dialog/ncurses will work
     * 
     * Can be a boolean (true = use defaults) or full PtyOptions object.
     */
    pty?: boolean | {
        enabled: boolean;
        term?: string;
        cols?: number;
        rows?: number;
    };
}

