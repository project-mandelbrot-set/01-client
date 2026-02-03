/**
 * @mset/client-fluent - Type Definitions
 * 
 * All interfaces for the fluent chain builder, extracted for cleaner architecture.
 */

import type { ChainStep, ExecutionMode } from '@mset/executor';
import type { RuntimeTopologyState } from '@mset/topology';

// Re-export ChainStep for core modules
export type { ChainStep } from '@mset/executor';

// =============================================================================
// Core Chain Types
// =============================================================================

/**
 * Base options for step methods with mode override
 */
export interface StepModeOptions {
    /** Execution mode override for this step */
    mode?: ExecutionMode;
}

/**
 * Options for mset() entry point
 * 
 * @philosophyNote Trace by Default
 * The default execution mode is 'trace' (dry-run with logging).
 * This follows the "Pit of Success" philosophy: safe operations by default.
 * To execute real commands, use grant-based claims:
 *   - chain.claim(capGrant('execute'))
 */
export interface MsetOptions {
    /** Enable mock mode for testing */
    mock?: boolean;
    /** Enable trace recording for unwrap() code generation */
    trace?: boolean;
    /** 
     * Explicit execution mode.
     * - 'trace': Safe default, logs commands without executing (dry-run behavior)
     * - 'real': Execute commands for real (opt-in)
     * - 'mock': Return mock data for testing
     * @default 'trace'
     */
    mode?: ExecutionMode;
    /** Path to vault file (optional, can also use .vault() method) */
    vaultPath?: string;
    /** Project root for vault resolution */
    projectRoot?: string;
    /**
     * Auto-load vault from project root.
     * Part of "batteries-included" experience.
     * Set to false to disable vault auto-loading.
     * @default true
     */
    vault?: boolean;
    /**
     * Enable auto-resolution of SSH keys from vault.
     * When true, ssh() will try convention-based key names if keySecret not specified.
     * @default true (when vault is loaded)
     */
    autoResolveKeys?: boolean;
    /**
     * Convention patterns for auto-resolving SSH keys.
     * Can be an array of patterns (use {HOST} placeholder) or a function.
     * 
     * @default ['{HOST}_SSH_KEY', 'FLEET_SSH_PRIVATE_KEY', 'SSH_KEY_{HOST}']
     * 
     * @example
     * // Custom patterns
     * keyConventions: ['{HOST}_KEY', 'DEFAULT_SSH_KEY']
     * 
     * @example
     * // Custom resolver function
     * keyConventions: (host) => [`${host.toUpperCase()}_PRIVATE_KEY`]
     */
    keyConventions?: string[] | ((host: string) => string[]);
}

/**
 * Trace record for unwrap() code generation.
 * Records operations performed on the chain builder.
 */
export interface MsetTraceRecord {
    /** Full operation name (e.g., 'vault.load', 'ssh.connect') */
    readonly operation: string;
    /** Provider or component name */
    readonly providerName: string;
    /** Method name called */
    readonly method: string;
    /** Arguments passed to the method */
    readonly args: unknown[];
    /** Timestamp when operation was recorded */
    readonly timestamp: number;
}

// =============================================================================
// Execution Types
// =============================================================================

/**
 * PTY options for interactive sessions
 */
export interface PtyOptions {
    /** Enable PTY (required when using object form) */
    enabled: boolean;
    /** Terminal type (default: 'xterm') */
    term?: string;
    /** Terminal columns */
    cols?: number;
    /** Terminal rows */
    rows?: number;
}

/**
 * Options for exec() with streaming callback support
 */
export interface ExecOptions {
    /** Callback for stdout data (streaming) */
    onStdout?: (data: string) => void;
    /** Callback for stderr data (streaming) */
    onStderr?: (data: string) => void;
    /** Callback for exit (streaming) */
    onExit?: (code: number) => void;

    /**
     * Strict mode - throw AgentDiagnosticError on non-zero exit code.
     * @default false
     */
    strict?: boolean;

    /**
     * Require non-empty stdout - throw if command succeeds but returns no output.
     * @default false
     */
    requireOutput?: boolean;

    /**
     * Allocate a pseudo-terminal (PTY) for interactive scripts.
     */
    pty?: boolean | PtyOptions;

    /**
     * Timeout in milliseconds for command execution.
     * @default 60000 (60 seconds)
     */
    timeoutMs?: number;
}

/**
 * Options for execScript() - multi-line script execution
 */
export interface ExecScriptOptions extends ExecOptions {
    /** Shell to use (default: 'bash') */
    shell?: 'bash' | 'sh';
}

/**
 * Result of executing a command through the chain.
 */
export interface ChainExecResult {
    /** Standard output */
    stdout: string;
    /** Standard error */
    stderr: string;
    /** Exit code */
    exitCode: number;
    /** The chain of steps that were executed (for debugging) */
    chain: ChainStep[];
    /** Host where command ran */
    host: string;
    /** The command that was executed */
    command: string;
    /** Timing information for performance analysis */
    timing: {
        /** When execution started */
        startedAt: Date;
        /** When execution completed */
        endedAt: Date;
        /** Duration in milliseconds */
        durationMs: number;
    };
    /** Trace records if tracing was enabled */
    trace?: readonly MsetTraceRecord[];
    /** True if command succeeded (exitCode === 0 and stdout not empty) */
    readonly ok: boolean;
    /** True if stdout is empty or whitespace only */
    readonly isEmpty: boolean;
    /** True if command was killed due to timeout */
    wasTimeout: boolean;
    /** Classification of failure type when exitCode !== 0 */
    failureType?: 'timeout' | 'auth' | 'connection' | 'command' | 'unknown';
    /** Suggestions for resolving the failure */
    suggestions?: string[];
    /** Parse stdout as JSON */
    json<T = unknown>(): T;
    /** Split stdout into lines (trims whitespace, filters empty) */
    lines(): string[];
    /** Get first line of stdout */
    firstLine(): string;
}

/**
 * A chunk of streaming output from execStream()
 */
export interface ChainStreamChunk {
    /** Type of chunk */
    type: 'stdout' | 'stderr' | 'exit';
    /** Data for stdout/stderr chunks */
    data?: string;
    /** Exit code (only for exit type) */
    code?: number;
    /** Timestamp when chunk was received */
    timestamp: Date;
    /** Host where command is running */
    host: string;
}

/**
 * Result when awaiting a chain without exec()
 */
export interface ChainSession {
    /** The chain of steps built so far */
    chain: ChainStep[];
    /** Whether in mock mode */
    mock: boolean;
    /** Loaded secrets (keys only, values are private) */
    secretKeys: string[];
    /** Trace records if tracing was enabled */
    trace?: readonly MsetTraceRecord[];
}

/**
 * Return type for exec() - is thenable and has chained exec
 */
export interface ExecThenable extends PromiseLike<ChainExecResult> {
    exec(command: string): ExecThenable;
}

// =============================================================================
// Connection Types
// =============================================================================

/**
 * SSH connection options
 */
export interface SshOptions extends StepModeOptions {
    /** SSH user (default: root) */
    user?: string;
    /** Secret key name for SSH private key */
    keySecret?: string;
}

/**
 * LXC container options
 */
export interface LxcOptions extends StepModeOptions {
    // Future: additional LXC-specific options
}

/**
 * Docker container options
 */
export interface DockerOptions extends StepModeOptions {
    /** Container runtime (default: 'docker') */
    runtime?: 'docker' | 'podman';
}

// =============================================================================
// Session Types
// =============================================================================

/**
 * Options for session() - persistent working directory and environment
 */
export interface SessionOptions {
    /** Working directory for all subsequent commands */
    cwd?: string;
    /** Environment variables for all subsequent commands */
    env?: Record<string, string>;
}

/**
 * Internal session state
 */
export interface SessionState extends SessionOptions {
    // Marker for internal use
}

// =============================================================================
// File Operations Types
// =============================================================================

/**
 * Options for writeFile() - remote file creation
 */
export interface WriteFileOptions {
    /** Append to file instead of overwriting (default: false) */
    append?: boolean;
    /** File permissions in octal (e.g., '0644', '0600') */
    mode?: string;
    /** Create parent directories if they don't exist (default: true) */
    mkdir?: boolean;
}

/**
 * Options for readFile() - remote file reading
 */
export interface ReadFileOptions {
    /** Encoding for text files (default: 'utf-8'). Set to null for binary. */
    encoding?: BufferEncoding | null;
}

/**
 * Result of readFile operation
 */
export interface ReadFileResult {
    /** Whether the file exists */
    exists: boolean;
    /** File content as string (if text) */
    content: string;
    /** File content as Buffer (if binary or always available) */
    buffer: Buffer;
    /** File size in bytes */
    size: number;
    /** The path that was read */
    path: string;
}

// =============================================================================
// WaitFor Types
// =============================================================================

/**
 * Executor function passed to waitFor predicates
 */
export type WaitForExec = (command: string) => PromiseLike<ChainExecResult>;

/**
 * Predicate function for custom wait conditions
 */
export type WaitForPredicate = (exec: WaitForExec) => Promise<boolean>;

/**
 * Options for waitFor() polling
 */
export interface WaitForOptions {
    /** Maximum time to wait in milliseconds (default: 60000 = 1 minute) */
    timeoutMs?: number;
    /** Interval between polls in milliseconds (default: 2000 = 2 seconds) */
    intervalMs?: number;
    /** Expected output to match for string conditions (trims whitespace) */
    expect?: string;
    /** Message to include in timeout error */
    message?: string;
}

/**
 * Result of a successful waitFor operation
 */
export interface WaitForResult {
    /** Whether the condition was met */
    success: boolean;
    /** Number of attempts made */
    attempts: number;
    /** Total time waited in milliseconds */
    elapsedMs: number;
    /** Last execution result (for debugging) */
    lastResult?: ChainExecResult;
}

// =============================================================================
// Service Types
// =============================================================================

/**
 * Service helper for systemctl operations
 */
export interface ServiceHelper {
    /** Check service status */
    status(): Promise<ServiceStatusResult>;
    /** Restart the service */
    restart(): Promise<ChainExecResult>;
    /** Stop the service */
    stop(): Promise<ChainExecResult>;
    /** Start the service */
    start(): Promise<ChainExecResult>;
    /** Get recent logs */
    logs(options?: { lines?: number }): Promise<LogsResult>;
}

/**
 * Result from service().status()
 */
export interface ServiceStatusResult {
    /** Whether service is active */
    active: boolean;
    /** Service state: 'running', 'stopped', 'failed', etc. */
    state: string;
    /** Raw status output */
    raw: string;
}

/**
 * Options for logs() - remote log retrieval
 */
export interface LogsOptions {
    /** Specific services/units to get logs from (journalctl -u) */
    services?: string[];
    /** Time specification: '5m', '1h', '2d', or ISO timestamp */
    since?: string;
    /** Number of lines to retrieve (default: 100) */
    lines?: number;
    /** Log source: 'journalctl' (default) or 'dmesg' */
    source?: 'journalctl' | 'dmesg';
    /** Priority level filter */
    priority?: 'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug';
    /** Include extra fields in output (journalctl --output=verbose) */
    verbose?: boolean;
}

/**
 * Result from logs() - retrieved log content
 */
export interface LogsResult {
    /** The log content as a string */
    content: string;
    /** Log entries as an array of lines */
    lines: string[];
    /** Number of lines retrieved */
    lineCount: number;
    /** The source that was queried */
    source: 'journalctl' | 'dmesg';
    /** Host where logs were retrieved from */
    host: string;
}

// =============================================================================
// Diagnostic Types
// =============================================================================

/**
 * Categories of data to include in diagnostic snapshot
 */
export type SnapshotCategory =
    | 'dmesg'          // Kernel messages
    | 'journalctl'     // Systemd journal
    | 'df'             // Disk usage
    | 'free'           // Memory usage
    | 'ps'             // Process list
    | 'network'        // Network stats (ip addr, ss -tuln)
    | 'uptime'         // System uptime and load
    | 'env';           // Environment variables

/**
 * Options for diagnosticSnapshot() - system state capture
 */
export interface SnapshotOptions {
    /** Categories to include (default: ['dmesg', 'journalctl', 'df', 'free', 'ps']) */
    include?: SnapshotCategory[];
    /** Specific services for journalctl (overrides default all services) */
    services?: string[];
    /** Lines of logs to capture (default: 50) */
    logLines?: number;
}

/**
 * Result from diagnosticSnapshot() - captured system state
 */
export interface SnapshotResult {
    /** Host where snapshot was taken */
    host: string;
    /** Timestamp when snapshot was taken */
    timestamp: Date;
    /** Captured data by category */
    data: Partial<Record<SnapshotCategory, string>>;
    /** Combined human-readable summary */
    summary: string;
}

/**
 * Result from hasCommands() - utility availability check
 */
export type HasCommandsResult = Record<string, boolean>;

// =============================================================================
// Reboot Types
// =============================================================================

/**
 * Options for rebootAndWait() - reboot with reconnect
 */
export interface RebootOptions {
    /** Maximum time to wait for host to come back online (default: 300000ms = 5min) */
    maxWaitMs?: number;
    /** Interval between connection attempts (default: 10000ms = 10sec) */
    intervalMs?: number;
    /** Initial delay before starting to poll (default: 30000ms = 30sec) */
    initialDelayMs?: number;
}

/**
 * Result from rebootAndWait()
 */
export interface RebootResult {
    /** Whether host came back online */
    success: boolean;
    /** Time spent waiting in milliseconds */
    waitedMs: number;
    /** Number of reconnection attempts */
    attempts: number;
}

// =============================================================================
// Relay Types - Cross-host file transfer
// =============================================================================

/**
 * Progress callback for relay transfer
 */
export interface RelayProgress {
    /** Percentage complete (0-100) */
    percent: number;
    /** Bytes transferred so far */
    bytesTransferred: number;
    /** Estimated total bytes (if known) */
    totalBytes?: number;
    /** Transfer speed in bytes/second */
    speedBps?: number;
    /** Estimated time remaining in seconds */
    etaSeconds?: number;
}

/**
 * Retry configuration for transient failures
 */
export interface RetryOptions {
    /** Number of retry attempts (default: 0 = no retry) */
    attempts?: number;
    /** Initial delay between retries in ms (default: 1000) */
    delayMs?: number;
    /** Backoff multiplier (default: 2 = exponential) */
    backoffMultiplier?: number;
    /** Maximum delay between retries in ms (default: 30000) */
    maxDelayMs?: number;
    /** Error patterns to retry on (default: connection errors) */
    retryOn?: string[];
}

/**
 * Options for relay() - cross-host file transfer
 */
export interface RelayTransferOptions {
    /** Intermediate host(s) to jump through (SSH ProxyJump) */
    via?: string | string[];
    /** SSH user on destination (default: root) */
    user?: string;
    /** SSH port on destination (default: 22) */
    port?: number;
    /** Timeout for transfer in milliseconds (default: 300000 = 5min) */
    timeoutMs?: number;
    /** Enable SSH compression (default: true) */
    compress?: boolean;
    /** Create destination directory if missing (default: true) */
    createDestDir?: boolean;
    /** Progress callback for monitoring transfer */
    onProgress?: (progress: RelayProgress) => void;
    /** Retry configuration for transient failures */
    retry?: RetryOptions;
    /** Validate source file exists before transfer (default: true) */
    validateSource?: boolean;
}

/**
 * Diagnostic information for relay failures
 */
export interface RelayDiagnostics {
    /** Source file info */
    source: {
        host: string;
        path: string;
        exists?: boolean;
        sizeBytes?: number;
    };
    /** Destination info */
    destination: {
        host: string;
        path: string;
        reachable?: boolean;
    };
    /** Intermediate hops */
    hops: string[];
    /** Retry attempts made */
    retryAttempts: number;
    /** SSH agent status */
    sshAgentAvailable?: boolean;
}

/**
 * Result of relay() operation
 */
export interface RelayTransferResult {
    /** Whether transfer succeeded */
    success: boolean;
    /** Bytes transferred (0 if unknown) */
    bytesTransferred: number;
    /** Duration in milliseconds */
    durationMs: number;
    /** Error if failed */
    error?: Error;
    /** SSH command used (for debugging) */
    command?: string;
    /** Retry attempts made */
    retryAttempts?: number;
    /** Diagnostic info for failures */
    diagnostics?: RelayDiagnostics;
    /** Suggestions for fixing failures */
    suggestions?: string[];
}

// =============================================================================
// Deployment Types - Multi-step deployment with rollback
// =============================================================================

/**
 * Execution session passed to deployment step functions.
 */
export interface ChainDeploymentSession {
    /** Execute a command in the current deployment session */
    exec(command: string): PromiseLike<ChainExecResult>;
    /** Arbitrary data store for passing values between steps */
    data: Record<string, unknown>;
    /** Current step number (0-indexed) */
    currentStep: number;
    /** Total number of steps */
    totalSteps: number;
}

/**
 * A single step in a deployment.
 */
export interface ChainDeploymentStep {
    /** Step name for logging and tracking */
    name: string;
    /** Execute this step. Throw to indicate failure. */
    execute: (session: ChainDeploymentSession) => Promise<void>;
    /** Optional: Rollback this step on failure. */
    rollback?: (session: ChainDeploymentSession) => Promise<void>;
    /** Optional: Verify this step succeeded. Return false to trigger rollback. */
    verify?: (session: ChainDeploymentSession) => Promise<boolean>;
}

/**
 * Options for deploy() operation
 */
export interface ChainDeploymentOptions {
    /** Whether to auto-rollback on failure (default: true) */
    autoRollback?: boolean;
    /** Timeout per step in milliseconds (default: 300000 = 5min) */
    stepTimeoutMs?: number;
    /** Initial session data */
    initialData?: Record<string, unknown>;
}

/**
 * Result of deploy() operation
 */
export interface ChainDeploymentResult {
    /** Whether deployment succeeded */
    success: boolean;
    /** Final state: 'complete' | 'failed' */
    state: 'complete' | 'failed';
    /** Error if failed */
    error?: Error;
    /** Total duration in milliseconds */
    durationMs: number;
    /** Number of steps completed */
    stepsCompleted: number;
    /** Whether rollback was performed */
    rollbackPerformed: boolean;
    /** Steps that were rolled back */
    rolledBackSteps: string[];
    /** Final session data */
    data: Record<string, unknown>;
}

// =============================================================================
// Chain Builder Interfaces
// =============================================================================

/**
 * Base interface for all chain builders - they are Thenables that resolve to ChainSession
 */
export interface ChainThenable extends PromiseLike<ChainSession> {
    /** Execute a command at the current chain position */
    exec(command: string, options?: ExecOptions): ExecThenable;
    /** Execute a command with streaming output */
    execStream(command: string, options?: ExecOptions): AsyncGenerator<ChainStreamChunk, void, undefined>;
    /** Execute a multi-line script at the current chain position */
    execScript(script: string, options?: ExecScriptOptions): ExecThenable;
    /** Write content to a file at the current chain position */
    writeFile(path: string, content: string | Buffer, options?: WriteFileOptions): ExecThenable;
    /** Read content from a remote file */
    readFile(path: string, options?: ReadFileOptions): Promise<ReadFileResult>;
    /** Wait for a condition to be met at the current chain position */
    waitFor(condition: string | WaitForPredicate, options?: WaitForOptions): Promise<WaitForResult>;
    /** Get the execution history for debugging */
    getHistory(): readonly MsetTraceRecord[];
    /** Get the current runtime topology state */
    getRuntimeTopology(): RuntimeTopologyState;
    /** Get formatted topology state as a string */
    inspectTopology(): string;
}

/**
 * Chain builders that support promotion methods
 */
export interface PromotableChainBuilder<T> extends ChainThenable {
    /** Set mode to 'real' for all subsequent steps */
    promoteToReal(): T;
    /** Set mode to 'mock' for all subsequent steps */
    promoteToMock(): T;
    /** Set mode for all subsequent steps */
    promoteTo(mode: ExecutionMode): T;
    /** Set session options for persistent cwd/env */
    session(options: SessionOptions): T;
}

/**
 * Chain builder after SSH connection
 */
export interface SshChainBuilder extends PromotableChainBuilder<SshChainBuilder> {
    /** Enter an LXC container via pct exec */
    pct(vmid: number, options?: LxcOptions): LxcChainBuilder;
    /** Enter a Docker container */
    docker(container: string, options?: DockerOptions): DockerChainBuilder;
}

/**
 * Chain builder after LXC entry
 */
export interface LxcChainBuilder extends PromotableChainBuilder<LxcChainBuilder> {
    /** Enter a Docker container within the LXC */
    docker(container: string, options?: DockerOptions): DockerChainBuilder;
}

/**
 * Chain builder after Docker entry
 */
export interface DockerChainBuilder extends PromotableChainBuilder<DockerChainBuilder> {
    // No additional methods beyond exec and promotion
}

/**
 * Chain builder with vault configured
 */
export interface VaultChainBuilder extends PromotableChainBuilder<VaultChainBuilder> {
    /** Connect to a remote host via SSH */
    ssh(host: string, options?: SshOptions): SshChainBuilder;
    /** Get a secret value from the vault */
    getSecret<K extends string>(key: K): Promise<string>;
}

/**
 * Root chain builder from mset()
 */
export interface RootChainBuilder extends PromotableChainBuilder<RootChainBuilder> {
    /** Load secrets from a vault file */
    vault(vaultPath?: string): VaultChainBuilder;
    /** Connect to a remote host via SSH (vault not loaded, keySecret won't work) */
    ssh(host: string, options?: SshOptions): SshChainBuilder;
}
