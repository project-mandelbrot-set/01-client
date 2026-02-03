/**
 * @mset/executor - Unified Executor API
 * 
 * Single import for common executor needs:
 * ```typescript
 * import { realExecutor, mockExecutor, withProdCommands } from '@mset/executor';
 * ```
 * 
 * For tree-shaking or specific needs, use subpaths:
 * - '@mset/executor/real' - Real execution
 * - '@mset/executor/mock' - Mock execution for testing
 * - '@mset/executor/trace' - Trace-only execution
 * - '@mset/executor/dryrun' - Dry-run execution  
 * - '@mset/executor/ssh' - SSH chain utilities
 */

// Core types and registry
export type {
    IExecutor,
    ExecutorResult,
    ExecutorOptions,
    SafeEnvVar,
    ExecutionMode,
    // Streaming types
    StreamChunk,
    IStreamingExecutor,
    StreamingExecutorOptions
} from './types.js';
export { DEFAULT_SAFE_ENV_VARS, DEFAULT_EXECUTION_MODE } from './types.js';
export { registerExecutor, selectExecutor, getRegisteredExecutors } from './registry.js';
export { composeMiddleware, pipeMiddleware } from './compose.js';
export type { ExecutorMiddleware } from './compose.js';

// Handler registry (for extensible execution)
export type { IExecutionHandler, TopologyHop } from './handler.js';
export { ExecutionHandlerRegistry, handlerRegistry } from './handler-registry.js';
export { SshExecutionHandler, LxcExecutionHandler, DockerExecutionHandler, TailscaleExecutionHandler, LocalExecutionHandler } from './handlers/index.js';

// ============================================================================
// Convenience re-exports (everything you commonly need in one import)
// ============================================================================

// Executors
export { TraceExecutor, traceExecutor } from './trace/index.js';
export { MockExecutor, mockExecutor, configureMock } from './mock/index.js';
export type { MockConfig } from './mock/index.js';
export { DryRunExecutor, dryRunExecutor } from './dryrun/index.js';
export { RealExecutor, realExecutor } from './real/index.js';
export { RealStreamingExecutor, realStreamingExecutor } from './real/index.js';

// SSH utilities
export { SshKeyManager, sshKeyManager } from './ssh/index.js';
export type { ChainStep, SshStep, LxcStep, DockerStep, ISshKeyManager } from './ssh/index.js';

// Middleware (commonly composed with realExecutor)
export { withProdCommands, isSafeCommand, ProductionProtectionError } from './real/middleware/prod-commands.js';
export type { ProdCommandMiddlewareOptions, IsProductionHost } from './real/middleware/prod-commands.js';
export { withSession, wrapWithSession, escapeForShell } from './real/middleware/session.js';
export type { SessionState, SessionMiddlewareOptions } from './real/middleware/session.js';

// Result parsing utilities
export { parseResult, isSuccess, getLines } from './result-utils.js';
export type { ParsedResult } from './result-utils.js';

// Telemetry instrumentation
export { InstrumentedExecutor, wrapWithTelemetry, createInstrumentedExecutor } from './instrumented/index.js';

// NOTE: For withTopology, import from @mset/client or @mset/middleware-topology
// (not re-exported here to avoid circular dependency)


