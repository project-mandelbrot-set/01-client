/**
 * @mset/session - Unified Session API
 * 
 * Single import for common session needs:
 * ```typescript
 * import { 
 *   createSession, 
 *   ExecutorExtension, 
 *   SecretsExtension, 
 *   TopologyExtension 
 * } from '@mset/session';
 * ```
 * 
 * For tree-shaking, use subpaths:
 * - '@mset/session/executor' - Executor extension
 * - '@mset/session/secrets' - Secrets extension
 * - '@mset/session/topology' - Topology extension
 */

// Core types
export type { Session, Observer, DomainExtension, Service, ForkOptions, ForkRequest, GrantStrategy } from './types.js';

// Implementation
export { SessionImpl } from './impl.js';

// Fork strategies
export { applyStrategies } from './fork.js';

// Factory
export { createSession } from './factory.js';

// Branded Types for compile-time ID safety
export type { NodeId, SessionId, SecretName, ContainerId, Brand } from './branded.js';
export { nodeId, sessionId, secretName, containerId, isNodeId, isSessionId } from './branded.js';

// Error handling
export { AgentDiagnosticError } from '@mset/agent-errors';
export type { AgentDiagnostics } from '@mset/agent-errors';

// ============================================================================
// DomainExtension re-exports (everything you commonly need in one import)
// ============================================================================

export {
    ExecutorExtension,
    getExecutor,
    requireExecutor,
    executeCommand,
    createCoreExecutorAPI,
    type CoreExecutorAPI,
    type ModeReal,
    type ModeTrace,
    type ModeMock,
    type ModeDryRun,
    type AnyModeGrant,
} from './ext/executor/index.js';
export { SecretsExtension, createSecretsExtension, CoreSecretsProvider, createCoreSecretsProvider, type SecretsAPI } from './ext/secrets/index.js';
export { TopologyExtension, createTopologyExtension } from './ext/topology/index.js';
export {
    NavigationExtension,
    createNavigationExtension,
    createCoreNavigationAPI,
    type CoreNavigationAPI,
    type NavigationOptions,
    type NavigationProtocol,
} from './ext/navigation/index.js';
export {
    createCoreModeAPI,
    type CoreModeAPI,
    type ModeRealGrant,
    type ModeTraceGrant,
    type ModeMockGrant,
    type ModeDryRunGrant,
    type ExecutionMode,
} from './ext/mode/index.js';
export {
    createCoreClaimAPI,
    type CoreClaimAPI,
} from './ext/claim/index.js';
