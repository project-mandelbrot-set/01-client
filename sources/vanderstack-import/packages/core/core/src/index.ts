/**
 * @mset/core - Core Contributor Facade
 *
 * This package provides STABLE extensibility points for core contributors.
 * It insulates consumers from volatile implementation details in the core packages.
 *
 * Use this package when:
 * - Building new session extensions
 * - Implementing custom executors
 * - Creating audit integrations
 * - Extending the grant system
 *
 * @example
 * import {
 *     // Session interfaces
 *     type Session,
 *     type Observer,
 *     type DomainExtension,
 *
 *     // Executor interfaces
 *     type IExecutor,
 *     type ExecutorResult,
 *     type ExecutorOptions,
 *
 *     // Grant system
 *     type Grant,
 *     type CapGrant,
 *     type SecGrant,
 *
 *     // Type augmentation
 *     type AuditEvents,
 *     type NodeTypes,
 * } from '@mset/core';
 */

// =============================================================================
// Session System (from @mset/session)
// Stable interfaces for session extensions and visitors.
// =============================================================================

export type {
    Session,
    Observer,
    DomainExtension,
} from '@mset/session';

// =============================================================================
// Executor System (from @mset/executor)
// Stable interfaces for command execution.
// =============================================================================

export type {
    IExecutor,
    ExecutorResult,
    ExecutorOptions,
    IExecutionHandler,
    TopologyHop,
} from '@mset/executor';

export {
    handlerRegistry,
    ExecutionMode,
    DEFAULT_EXECUTION_MODE,
} from '@mset/executor';

// =============================================================================
// Grant System (from @mset/grants)
// Complete grant API for core extensions.
// =============================================================================

export type {
    Grant,
    CapGrant,
    SecGrant,
    PlatGrant,
    TopoGrant,
    StateGrant,
    ResourceGrant,
    EnvGrant,
    Has,
    Gated,
    ExtractGrants,
} from '@mset/grants';

export {
    capGrant,
    secGrant,
    platGrant,
    topoGrant,
    stateGrant,
    resourceGrant,
    envGrant,
    // Introspection
    isCapGrant,
    isSecGrant,
    isPlatGrant,
    isTopoGrant,
    isStateGrant,
    isResourceGrant,
    getCapValue,
    getSecValue,
    getPlatValue,
    getTopoValue,
    getStateValue,
    getResourceValue,
    getTopologyPath,
    isAtLocation,
    getCapabilities,
    getSecrets,
    getPlatforms,
    getResources,
    getStateKeys,
} from '@mset/grants';

// =============================================================================
// Type Augmentation Socket (from @mset/types)
// Full type socket for extending MSET.
// =============================================================================

export type {
    NodeTypes,
    NodeType,
    ConnectionMethods,
    ConnectionMethod,
    ConnectionParams,
    AuditEvents,
    AuditEvent,
    AuditEventData,
    GrantTypes,
    GrantType,
    ExecutionModes,
} from '@mset/types';

// =============================================================================
// Audit System (from @mset/audit)
// Audit trail and evidence collection.
// =============================================================================

export type {
    AuditCollector,
} from '@mset/audit';

// =============================================================================
// Agent Errors (from @mset/agent-errors)
// Structured errors for AI agent feedback.
// =============================================================================

export {
    AgentDiagnosticError,
    type AgentDiagnostics,
} from '@mset/agent-errors';

// =============================================================================
// Pipeline System (from @mset/pipeline)
// Compile-time state dependency tracking for enterprise audit.
// =============================================================================

export type {
    StateKey,
    StateValue,
    StateEvent,
    ValueSetEvent,
    ValueReadEvent,
    TransformationEvent,
    AuditTrace,
} from '@mset/pipeline';

export {
    AuditedPipeline,
    createPipeline,
    PipelineExtension,
    createPipelineExtension,
} from '@mset/pipeline';
