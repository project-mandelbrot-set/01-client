/**
 * Session Types - The core abstraction for execution environments
 * 
 * A Session represents an execution environment with associated grants.
 * It's the "node" in the infrastructure graph, carrying type-level
 * information about what capabilities, secrets, and permissions are available.
 */

import type { Grant, Has, Gated, ResourceGrant, SecGrant, SecretKeysFor, ValidatedClaim } from '@mset/grants';

// =============================================================================
// Session Visitor Pattern (R-OPT-03)
// =============================================================================

/**
 * Visitor interface for observing session events without coupling.
 * 
 * This enables optional features like audit, metrics, and logging
 * to observe session operations without the session knowing about them.
 * 
 * @example
 * class AuditVisitor implements Observer {
 *     onClaim(sessionId, grant) {
 *         this.collector.recordClaim(sessionId, grant);
 *     }
 * }
 * 
 * const session = createSession();
 * session.registerVisitor(new AuditVisitor());
 */
export interface Observer {
    /** Called when a grant is claimed on this session */
    onClaim?(sessionId: string, grant: Grant): void;

    /** Called when a child session is forked */
    onFork?(parentId: string, childId: string): void;

    /** Called when a provider is attached to this session */
    onUse?(sessionId: string, providerName: string): void;

    /** Called when this session is closed */
    onClose?(sessionId: string): void;

    /** Called when a secret is resolved */
    onSecretResolve?(sessionId: string, key: string): void;
}

// =============================================================================
// Session DomainExtension Pattern (R-OPT-05)
// =============================================================================

/**
 * Domain-level fork request from extensions.
 * 
 * Extensions return this simple type when resolving fork requests.
 * The core converts it to ForkOptions internally.
 * 
 * @template Add - Grants being added
 * @template Drop - Grants being dropped (optional)
 */
export interface ForkRequest<Add extends Grant = Grant, Drop extends Grant = never> {
    /** Claims to add to the child session */
    readonly add: ValidatedClaim<Add>[];

    /** Optional claims to drop from inheritance */
    readonly drop?: ValidatedClaim<Drop>[];

    /** Optional metadata for downstream processing */
    readonly metadata?: Record<string, unknown>;
}

/**
 * DomainExtension interface for pluggable session features.
 * 
 * Extensions can intercept and handle session operations like fork
 * and secret resolution. They're registered with extend() and inherited
 * by forked child sessions.
 * 
 * @example
 * class TopologyExtension implements DomainExtension {
 *     name = 'topology';
 *     
 *     constructor(private graph: TopologyGraph) {}
 *     
 *     async onForkRequest(nodeId: string) {
 *         const path = this.graph.findPath('local', nodeId);
 *         if (!path) return null;
 *         return {
 *             add: path.map(p => topoGrant(p.node.id)),
 *         };
 *     }
 * }
 * 
 * // Usage
 * const session = createSession().extend(new TopologyExtension(graph));
 * const remote = await session.fork('prod-web-1'); // Uses topology to resolve
 */
export interface DomainExtension {
    /** Unique name for this extension */
    readonly name: string;

    /**
     * Called when fork() is invoked with a string node ID.
     * Return a ForkRequest to handle the fork, or null to pass to next extension.
     */
    onForkRequest?(nodeId: string, session: Session<Grant>): Promise<ForkRequest | null>;

    /**
     * Called when getSecret() is invoked.
     * Return the secret value to handle, or null to pass to next extension.
     */
    onSecretResolve?(key: string, session: Session<Grant>): Promise<string | null>;

    /**
     * Called before a provider is attached.
     * Can be used for validation or preparation.
     */
    beforeUse?(providerName: string, session: Session<Grant>): void;
}
// =============================================================================

/**
 * A Service is a function that creates an API from a session.
 * 
 * This is the unified abstraction for all services:
 * - Stateless: Export the function directly
 * - Stateful: Create via factory that returns the Service function
 * 
 * @example
 * // Stateless service
 * const CoreNavigationService: Service<CoreNavigationAPI> = (session) => 
 *     createCoreNavigationAPI(session);
 * 
 * // Stateful service (factory)
 * const createSecretsService = (config: SecretsConfig): Service<SecretsAPI> => 
 *     (session) => createSecretsAPI(session, config);
 */
export type Service<API, G extends Grant = Grant> = (session: Session<G>) => API;

// =============================================================================
// Fork Options
// =============================================================================

/**
 * Strategy for handling grants when forking child sessions.
 * 
 * @internal Used by the fork implementation, not exposed to consumers.
 */
export type GrantStrategy = 'inherit' | 'replace' | 'accumulate' | 'drop';

/**
 * Options for forking a child session.
 * 
 * Uses typed ValidatedClaims for both additions and removals,
 * ensuring all grant references are type-safe and refactorable.
 * 
 * @template Add - Grants being added to the child
 * @template Drop - Grants being removed from inheritance
 */
export interface ForkOptions<Add extends Grant, Drop extends Grant = never> {
    /** Validated claims to add to the new session */
    add: ValidatedClaim<Add>[];

    /** 
     * Validated claims to drop from inheritance.
     * These grants will NOT be inherited from the parent.
     */
    drop?: ValidatedClaim<Drop>[];

    /** 
     * Optional metadata for downstream processing.
     * Used by navigation to pass protocol hints to executor layer.
     */
    metadata?: Record<string, unknown>;
}


// =============================================================================
// Session Interface
// =============================================================================

/**
 * The Session interface - minimal by design.
 * 
 * A session is an execution environment with associated grants.
 * All operations are type-gated based on the grants.
 * 
 * @template G The union of grants this session possesses
 */
export interface Session<G extends Grant> {
    /**
     * Claim a grant with audit trail.
     * 
     * This is the primary method for earning grants. It creates a ValidatedClaim
     * which can be used with fork(). The claim is auditable via the onClaim
     * visitor hook.
     * 
     * "Claim" means the caller is asserting the grant is valid. Extensions can
     * intercept via visitors for RBAC/audit. An optional validator can be provided
     * for async validation.
     * 
     * @param grant - The grant to claim
     * @param validator - Optional async validator (if provided, validates the claim)
     * @returns A ValidatedClaim that can be used with fork()
     * 
     * @example
     * const keyClaim = await session.claim(secGrant('SSH_KEY'));
     * const child = session.fork({ add: [keyClaim] });
     */
    claim<R extends Grant>(
        grant: R,
        validator?: () => Promise<boolean>
    ): Promise<ValidatedClaim<R>>;

    /**
     * Attach a provider to this session.
     * 
     * The provider is called with this session and returns an API.
     * Visitors are notified for audit/trace purposes.
     */
    use<API>(provider: Service<API, G>): API;

    /**
     * Fork a child session with new grants.
     * Grant inheritance depends on category strategies.
     */
    fork<Add extends Grant, Drop extends Grant = never>(options: ForkOptions<Add, Drop>): Session<Exclude<G, Drop> | Add>;

    /**
     * Fork a child session by node ID (R-OPT-05).
     * Delegates to registered extensions (e.g. TopologyExtension).
     */
    fork(nodeId: string): Promise<Session<G | Grant>>;

    /**
     * Close the session and release resources.
     * Only available if session has a ResourceGrant.
     */
    close: Gated<G, ResourceGrant<string>, () => Promise<void>>;

    /**
     * For use with `await using` syntax (TypeScript 5.2+).
     * Only available if session has a ResourceGrant.
     */
    [Symbol.asyncDispose]: Gated<G, ResourceGrant<string>, () => Promise<void>>;

    /**
     * Get the grants on this session (runtime access)
     */
    readonly grants: readonly Grant[];

    /**
     * Register a visitor to observe session events (R-OPT-03).
     * Visitors are inherited by forked child sessions.
     * 
     * @example
     * session.registerVisitor(new AuditVisitor());
     */
    registerVisitor(visitor: Observer): this;

    /**
     * Get all registered visitors.
     */
    readonly visitors: readonly Observer[];

    /**
     * Register an extension for pluggable features (R-OPT-05).
     * Extensions are inherited by forked child sessions.
     * 
     * @example
     * session.extend(new TopologyExtension(graph));
     */
    extend(extension: DomainExtension): this;

    /**
     * Get all registered extensions.
     */
    readonly extensions: readonly DomainExtension[];

    /**
     * Get a specific extension by name with type safety.
     * 
     * @example
     * // Get the pipeline extension for state tracking
     * const pipelineExt = session.getExtension<PipelineExtension>('pipeline');
     * const pipeline = pipelineExt?.getPipeline();
     * 
     * @example
     * // Get topology extension for path finding
     * const topoExt = session.getExtension<TopologyExtension>('topology');
     * const path = topoExt?.findPath('jump-host', 'prod-web-1');
     */
    getExtension<T extends DomainExtension>(name: string): T | undefined;

    /**
     * Resolve a secret value. 
     * 
     * **Type-safe**: K is constrained to SecGrant keys in this session's grants.
     * If G doesn't include any SecGrant, K becomes `never` (no secrets available).
     * 
     * @param key The secret key (must have SecGrant<K> in session grants)
     * @throws AgentDiagnosticError if secret not found in any provider
     * @emits 'onSecretResolve' visitor event for audit
     * 
     * @example
     * // First, assert the grant
     * const ctxWithSecret = await session.claim(secGrant('SSH_KEY'));
     * // Then resolve the secret - only 'SSH_KEY' is allowed
     * const key = await ctxWithSecret.getSecret('SSH_KEY');  // ✅ Works
     * const other = await ctxWithSecret.getSecret('OTHER');  // ❌ Compile error
     */
    getSecret<K extends SecretKeysFor<G>>(key: K): Promise<string>;

    /**
     * Unique identifier for this session
     */
    readonly id: string;

    /**
     * Parent session's ID for lineage tracking.
     * Present only on forked sessions.
     */
    readonly parentId: string | undefined;

    /**
     * Forked child sessions for lineage tracking.
     * Used for recursive disposal when parent is closed.
     */
    readonly children: ReadonlySet<Session<Grant>>;

    // =========================================================================
    // Introspection Helpers
    // =========================================================================

    /**
     * Get the topology path - where this session is in the infrastructure
     * @example session.topology // ['jump-host', 'prod-web-1', 'docker:app']
     */
    readonly topology: readonly string[];

    /**
     * Check if this session is at a specific location
     * @example session.isAt('prod-web-1') // true
     */
    isAt(location: string): boolean;

    /**
     * Get all capability names on this session
     * @example session.capabilities // ['trace', 'mock', 'execute']
     */
    readonly capabilities: readonly string[];

    /**
     * Get all secret names on this session
     * @example session.secrets // ['SSH_KEY', 'API_TOKEN']
     */
    readonly secrets: readonly string[];

    /**
     * Get all platform names on this session
     * @example session.platforms // ['linux', 'docker']
     */
    readonly platforms: readonly string[];

    /**
     * Get all resources held by this session
     * @example session.resources // ['ssh-connection', 'db-pool']
     */
    readonly resources: readonly string[];

    // =========================================================================
    // Agent-First Grant Checking (no Symbol internals exposed)
    // =========================================================================

    /**
     * Check if this session has a specific capability grant
     * @example session.hasCapability('execute') // true
     */
    hasCapability(name: string): boolean;

    /**
     * Check if this session has a specific secret grant
     * @example session.hasSecret('SSH_KEY') // true
     */
    hasSecret(name: string): boolean;

    /**
     * Check if this session has a specific platform grant
     * @example session.hasPlatform('linux') // true
     */
    hasPlatform(name: string): boolean;

    /**
     * Check if this session has a specific resource grant
     * @example session.hasResource('ssh-connection') // true
     */
    hasResource(name: string): boolean;

    /**
     * Check if this session has ANY of the specified capabilities
     * @example session.hasAnyCapability('execute', 'mock') // true if either
     */
    hasAnyCapability(...names: string[]): boolean;

    /**
     * Check if this session has ALL of the specified capabilities
     * @example session.hasAllCapabilities('trace', 'execute') // true if both
     */
    hasAllCapabilities(...names: string[]): boolean;
}
