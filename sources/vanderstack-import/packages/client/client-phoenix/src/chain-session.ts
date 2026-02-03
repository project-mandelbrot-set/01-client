/**
 * IChainSession - Phoenix Layer Session Interface
 * 
 * This is the session interface that providers and user-space code sees.
 * It creates a type firewall between:
 * - Core layer (@mset/session) - defines Session
 * - Phoenix layer (@mset/client-phoenix) - defines IChainSession
 * 
 * Providers import IChainSession from Phoenix, NOT Session from core.
 * This allows Phoenix to control what session capabilities are exposed.
 * 
 * @example
 * // Provider only imports from Phoenix
 * import type { IChainSession } from '@mset/client-phoenix';
 * 
 * const MyProvider = {
 *     attach(session: IChainSession<Grant>) {
 *         if (session.hasCapability('mode:real')) {
 *             // ...
 *         }
 *     }
 * };
 */

import type { Grant, SecretKeysFor, ValidatedClaim } from '@mset/grants';
import type { Observer } from '@mset/session';

// Note: ChainKernel/forkKernel removed - providers now use kernel.fork()

// =============================================================================
// IChainSession Interface
// =============================================================================

/**
 * Phoenix session interface - what providers see.
 * 
 * This is a projection of Session that exposes only what Phoenix
 * wants to expose. Providers depend on this, NOT on @mset/session.
 * 
 * Key design choice: fork() returns IChainSession (not Session)
 * to maintain the abstraction boundary.
 */
export interface IChainSession<G extends Grant> {
    // =========================================================================
    // Topology
    // =========================================================================

    /**
     * Current topology path as string array.
     * @example ['prod-jump', 'prod-web-1']
     */
    readonly topology: readonly string[];

    // =========================================================================
    // Grant Checking (Runtime)
    // =========================================================================

    /**
     * Check if session has a capability grant.
     * @example session.hasCapability('mode:real')
     */
    hasCapability(name: string): boolean;

    /**
     * Check if session has a secret grant.
     * @example session.hasSecret('SSH_KEY')
     */
    hasSecret(name: string): boolean;

    /**
     * Check if session has a platform grant.
     * @example session.hasPlatform('linux')
     */
    hasPlatform(name: string): boolean;

    /**
     * Check if session has a resource grant.
     * @example session.hasResource('ssh-connection')
     */
    hasResource(name: string): boolean;

    // =========================================================================
    // Grant Accumulation
    // =========================================================================

    // Note: fork() removed from client interface - use CoreClaimAPI or CoreNavigationAPI
    // to fork sessions with grants. See implementation_plan.md for migration guide.

    /**
     * Claim a grant with audit trail.
     * 
     * This is the primary method for earning grants. Returns a ValidatedClaim
     * that can be used with fork(). Fires onAssertGrant visitor for audit.
     * 
     * @param grant - The grant to claim
     * @returns ValidatedClaim for use with fork()
     * 
     * @example
     * const keyClaim = await session.claim(secGrant('SSH_KEY'));
     * const child = session.fork({ add: [keyClaim] });
     */
    claim<R extends Grant>(grant: R): Promise<ValidatedClaim<R>>;

    // =========================================================================
    // Secrets
    // =========================================================================

    /**
     * Resolve a secret value.
     * @param key Secret key (must have SecGrant<K> in session grants)
     * @remarks Uses SecretKeysFor<G> to restrict keys to those with granted SecGrant
     */
    getSecret<K extends SecretKeysFor<G>>(key: K): Promise<string>;

    // =========================================================================
    // Introspection
    // =========================================================================

    /**
     * Read-only access to grants (for debugging/auditing).
     */
    readonly grants: readonly Grant[];

    /**
     * All capability names on this session.
     */
    readonly capabilities: readonly string[];

    /**
     * All secret names on this session.
     */
    readonly secrets: readonly string[];

    /**
     * All platform names on this session.
     */
    readonly platforms: readonly string[];

    // =========================================================================
    // Observability (Visitor Pattern)
    // =========================================================================

    /**
     * Register a visitor to observe session events.
     * 
     * This allows auditing, logging, and other observability use cases.
     * Visitors receive callbacks for: assertGrant, fork, use, close, secretResolve
     * 
     * @example
     * session.registerVisitor({
     *     onFork: (parentId, childId) => console.log(`Forked ${childId}`),
     * });
     */
    registerVisitor(visitor: Observer): this;

    // =========================================================================
    // Internal Access (for Core Providers only)
    // =========================================================================

    /**
     * Get the underlying core Session.
     * 
     * @internal - Only for use by core providers (CoreClaimAPI, CoreNavigationAPI, etc.)
     * Client providers should NOT use this directly.
     * 
     * This is a symbol-keyed method to discourage casual usage.
     */
    [GET_CORE_SESSION](): unknown;
}

/**
 * Symbol for internal core session access.
 * @internal
 */
export const GET_CORE_SESSION = Symbol.for('mset:getCoreSession');

// =============================================================================
// ChainSession Adapter
// =============================================================================

// Import from core - ONLY PLACE that imports Session
import type { Session } from '@mset/session';

/**
 * Wraps core Session as Phoenix IChainSession.
 * 
 * This adapter is the bridge between layers. It's the ONLY place
 * that imports from @mset/session. All other Phoenix code uses IChainSession.
 * 
 * @internal - Not exported publicly, used by kernel
 */
export function wrapSession<G extends Grant>(session: Session<G>): IChainSession<G> {
    const wrapped: IChainSession<G> = {
        // Topology
        get topology() { return session.topology; },

        // Grant checking
        hasCapability: (name: string) => session.hasCapability(name),
        hasSecret: (name: string) => session.hasSecret(name),
        hasPlatform: (name: string) => session.hasPlatform(name),
        hasResource: (name: string) => session.hasResource(name),

        // Note: fork() removed - use CoreClaimAPI or CoreNavigationAPI

        // BRIDGE: claim - returns ValidatedClaim for use with fork()

        async claim<R extends Grant>(grant: R): Promise<ValidatedClaim<R>> {
            return session.claim(grant);
        },

        // Secrets - type-safe: keys restricted to SecretKeysFor<G>
        getSecret: <K extends SecretKeysFor<G>>(key: K) => session.getSecret(key),

        // Introspection
        get grants() { return session.grants; },
        get capabilities() { return session.capabilities; },
        get secrets() { return session.secrets; },
        get platforms() { return session.platforms; },

        // Observability - delegate to core Session
        registerVisitor(visitor: Observer): IChainSession<G> {
            session.registerVisitor(visitor);
            return wrapped;
        },

        // Internal: Core session access for core providers
        [GET_CORE_SESSION](): Session<G> {
            return session;
        },
    };

    return wrapped;
}

// =============================================================================
// Type Utilities
// =============================================================================

/**
 * Extract grants from a chain session type.
 */
export type ChainSessionGrants<S> = S extends IChainSession<infer G> ? G : never;

/**
 * Get the underlying core Session from an IChainSession.
 * 
 * @internal - Only for use by core provider integration code.
 * @param chainSession - The wrapped IChainSession
 * @returns The underlying Session
 */
export function getCoreSession<G extends Grant>(chainSession: IChainSession<G>): Session<G> {
    const coreSession = chainSession[GET_CORE_SESSION]();
    return coreSession as Session<G>;
}
