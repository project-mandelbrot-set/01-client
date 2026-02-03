/**
 * @mset/contrib-core - Core DomainExtension Primitives
 *
 * This package is for SYSTEM ARCHITECTS who need to extend the MSET kernel.
 * 
 * If you're building a standard provider (wrapping a CLI tool), use @mset/contrib instead.
 * This package is for when you need to:
 * - Create sessions that fork child sessions (like SSH jump hosts)
 * - Implement custom extensions (audit, telemetry, guards)
 * - Build custom secret backends (Vault, AWS Secrets Manager)
 * - Manipulate the topology graph directly
 * - Register custom executors
 *
 * @example
 * import {
 *     // Session forking (for gateway providers)
 *     forkWith,
 *     ForkBuilder,
 *
 *     // Full session types
 *     type Session,
 *     type DomainExtension,
 *     type Observer,
 *
 *     // Secret backend authoring
 *     type ISecretSource,
 *
 *     // Topology manipulation
 *     createTopologyGraph,
 *     TopologyGraph,
 *
 *     // Grant introspection
 *     getCapabilities,
 *     getSecrets,
 *
 *     // Executor registration
 *     registerExecutor,
 * } from '@mset/contrib-core';
 */

// =============================================================================
// Session Forking (for gateway providers like SSH, Tailscale)
// =============================================================================

export { forkWith, ForkBuilder } from '@mset/fork';

// =============================================================================
// Full Session Types (for advanced session manipulation)
// =============================================================================

export type {
    Session,
    DomainExtension,
    Observer,
    Service,
    ForkOptions,
    GrantStrategy,
} from '@mset/session';

export { createSession } from '@mset/session';

// =============================================================================
// Secret Backend Authoring
// =============================================================================

export type {
    ISecretSource,
    ISecretSourceChain,
    SecretResolution,
    SecretResolver,
    ResolvedSecret,
} from '@mset/secrets';

export {
    SecretSourceChain,
    createSecretChain,
    EnvSecretSource,
    VaultSecretSource,
    SatchelSecretSource,
    createResolverFromProvider,
    createResolverFromMap,
    chainResolvers,
} from '@mset/secrets';

// =============================================================================
// Topology Graph Manipulation
// =============================================================================

export {
    TopologyGraph,
    createTopologyGraph,
    getTopologyGraph,
    resetTopologyGraph,
} from '@mset/topology';

export type {
    NodeType,
    ConnectionMethod,
    GraphNode,
    GraphEdge,
    GraphPath,
    TopologyConfig,
    EdgeParams,
    SshEdgeParams,
    LxcEdgeParams,
    DockerEdgeParams,
} from '@mset/topology';

// =============================================================================
// Grant Introspection (for policy engines, guards)
// =============================================================================

export {
    getTopologyPath,
    isAtLocation,
    getCapabilities,
    getSecrets,
    getPlatforms,
    getResources,
} from '@mset/grants/info';

// =============================================================================
// Executor Registration (for custom execution modes)
// =============================================================================

export {
    registerExecutor,
    getRegisteredExecutors,
} from '@mset/executor';

export type {
    IExecutor,
    ExecutorResult,
    ExecutorOptions,
} from '@mset/executor';

// =============================================================================
// Audit Types (for custom audit backends)
// =============================================================================

export type {
    AuditEntry,
    AuditAction,
    AuditTrail,
    AuditEvent,
    EvidenceEntry,
} from '@mset/audit';

export { AuditCollector, globalAudit, AuditVisitor, createAuditVisitor } from '@mset/audit';

