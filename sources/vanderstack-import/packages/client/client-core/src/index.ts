/**
 * @mset/client-core - Minimal Client Entry Point
 * 
 * This package provides the absolute minimum needed to start working with MSET:
 * - Grant types and factories
 * - Session creation and manipulation
 * - Error handling
 * 
 * It does NOT include:
 * - Executors (add via @mset/exec-* packages)
 * - Audit system (add via @mset/audit)
 * - Contrib/defineProvider (add via @mset/contrib)
 * 
 * For the full "batteries-included" experience, use @mset/client instead.
 * 
 * @example Earning grants via fork (recommended)
 * ```typescript
 * import { createSession } from '@mset/client-core';
 * import { TopologyExtension } from '@mset/session/topology';
 * 
 * const session = await createSession()
 *     .extend(new TopologyExtension(graph))
 *     .fork('prod-web-1');
 * // Session now has: platGrant('linux'), topoGrant('prod-web-1')
 * ```
 * 
 * @example Bootstrap mode (tests only)
 * ```typescript
 * // UNSAFE: Only use in tests or bootstrap code
 * const session = await createSession()
 *     .claim(capGrant('mock'))
 *     .claim(platGrant('linux'));
 * ```
 */

// =============================================================================
// Grant System (from @mset/grants)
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
} from '@mset/grants';

// =============================================================================
// Grant Introspection (from @mset/grants/info)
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
// Session System (from @mset/session)
// =============================================================================

export type {
    Session,
    Observer,
    DomainExtension,
    Service,
    ForkOptions,
    GrantStrategy,
} from '@mset/session';

export { createSession } from '@mset/session';

// Branded types for type-safe IDs
export type {
    NodeId,
    SessionId,
    SecretName,
    ContainerId,
    Brand,
} from '@mset/session';

export {
    nodeId,
    sessionId,
    secretName,
    containerId,
    isNodeId,
    isSessionId,
} from '@mset/session';

// =============================================================================
// Error Handling (from @mset/agent-errors)
// =============================================================================

export { AgentDiagnosticError } from '@mset/agent-errors';
export type { AgentDiagnostics } from '@mset/agent-errors';
