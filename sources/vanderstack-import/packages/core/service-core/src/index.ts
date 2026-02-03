/**
 * @mset/service-core - Reusable utilities for building services
 * 
 * This package provides helper functions that allow services to be
 * executor-agnostic (local or remote).
 */

// Remote execution (through session executor)
export { execCommand, type ExecCommandOptions, type ExecCommandResult } from './exec-command.js';

// Local execution (direct fork - for control-node services)
export { localExec, localExecOrThrow, type LocalExecOptions, type LocalExecResult } from './local-exec.js';

// Environment building
export { buildEnvSecure } from './build-env-secure.js';

// Streaming execution (centralized abstraction for services)
export {
    createStreamExecutor,
    pipelineStream,
    bufferStream,
    type BaseStreamChunk,
    type StreamingCallbacks,
    type StreamAuditSession,
    type StreamExecutorConfig,
    type IStreamingHandler,
} from './streaming.js';

// =============================================================================
// Core Service APIs - Public interface for client services
// =============================================================================
// 
// These are the authorized ways for client services to access core functionality.
// Client services MUST import from @mset/service-core, NOT from @mset/session.
//
// The lint rule `no-session-internals` enforces this boundary.

/**
 * Navigation - encapsulates session.fork() for topology navigation
 */
export {
    createCoreNavigationAPI,
    type CoreNavigationAPI,
    type NavigationProtocol,
    type NavigationOptions,
} from '@mset/session';

/**
 * Mode - encapsulates session.fork() for execution mode grants
 */
export {
    createCoreModeAPI,
    type CoreModeAPI,
    type ExecutionMode,
} from '@mset/session';

/**
 * Claim - encapsulates session.fork() for grant claiming
 */
export {
    createCoreClaimAPI,
    type CoreClaimAPI,
} from '@mset/session';

/**
 * Secrets - encapsulates secret resolution via extension
 */
export {
    createCoreSecretsProvider,
    CoreSecretsProvider,
    type SecretsAPI,
} from '@mset/session';

/**
 * Diagnostics - aggregates audit, pipeline, and session data
 */
export {
    createCoreDiagnosticAPI,
    type CoreDiagnosticAPI,
    type DiagnosticExport,
    type GrantHistoryEntry,
} from './core-diagnostic-api.js';

