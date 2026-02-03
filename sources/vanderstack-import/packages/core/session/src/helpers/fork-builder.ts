/**
 * Fork Builder - Opt-in helpers for ergonomic fork operations
 * 
 * This module provides the PendingFork pattern which applies the existing
 * PendingOperation concept to session forking. It enables:
 * 
 * - Introspection before execution via describe()
 * - Chainable builder API via add() and drop()
 * - Thenable for seamless await compatibility
 * - Type-safe grant handling (no strings, only typed grants)
 * 
 * @example
 * import { createPendingFork } from '@mset/session/helpers';
 * 
 * const transition = createPendingFork(session)
 *     .add(sshClaim)
 *     .drop(modeClaim)  // Typed claim, not string!
 *     .because('Creating read-only access');
 * 
 * console.log(transition.describe());
 * const child = await transition;
 * 
 * @module @mset/session/helpers
 */

import type { Grant, ValidatedClaim } from '@mset/grants';
import type { Session, ForkOptions } from '../types.js';

// =============================================================================
// ForkIntent - Domain-level description of a fork
// =============================================================================

/**
 * Describes the intent of a fork operation.
 * 
 * This is the domain-layer concept that hides implementation details
 * like strategies and explicit flags.
 * 
 * @template Add - Grants being added
 * @template Drop - Grants being dropped
 */
export interface ForkIntent<Add extends Grant = never, Drop extends Grant = never> {
    /** Claims to add to the child session */
    readonly additions: ValidatedClaim<Add>[];

    /** Claims to drop from the child session (typed, not strings) */
    readonly removals: ValidatedClaim<Drop>[];

    /** Audit reason for this fork */
    readonly reason?: string | undefined;
}

// =============================================================================
// PendingFork - Lazy fork with introspection
// =============================================================================

/**
 * A pending fork operation that can be inspected before execution.
 * 
 * Implements PromiseLike<T> for seamless `await` compatibility.
 * Follows the same pattern as PendingOperation from lazy-service.
 * 
 * @template G - Current session grants
 * @template Add - Grants being added
 * @template Drop - Grants being dropped
 */
export interface PendingFork<G extends Grant, Add extends Grant = never, Drop extends Grant = never>
    extends PromiseLike<Session<Exclude<G, Drop> | Add>> {

    /** Marker for pending operations */
    readonly __pending: true;

    /** Operation kind for introspection */
    readonly kind: 'fork';

    /** The intent being built */
    readonly intent: ForkIntent<Add, Drop>;

    /**
     * Describe what this fork will do without executing.
     * Useful for agents to explain actions before taking them.
     */
    describe(): string;

    /**
     * Execute the fork explicitly.
     * Usually you'd just await the PendingFork directly.
     */
    execute(): Promise<Session<Exclude<G, Drop> | Add>>;

    /**
     * Add a validated claim to the fork.
     * Returns a new PendingFork with the addition.
     */
    add<NewGrant extends Grant>(
        claim: ValidatedClaim<NewGrant>
    ): PendingFork<G, Add | NewGrant, Drop>;

    /**
     * Drop a grant from the child session.
     * Takes a typed ValidatedClaim, not a string.
     */
    drop<DropGrant extends Grant>(
        claim: ValidatedClaim<DropGrant>
    ): PendingFork<G, Add, Drop | DropGrant>;

    /**
     * Set an audit reason for this fork.
     */
    because(reason: string): PendingFork<G, Add, Drop>;
}

// =============================================================================
// Factory Functions
// =============================================================================

/**
 * Convert a ForkIntent to ForkOptions.
 * 
 * This bridges the domain-level intent to the implementation-level options.
 */
export function forkIntentToOptions<Add extends Grant, Drop extends Grant>(
    intent: ForkIntent<Add, Drop>
): ForkOptions<Add, Drop> {
    return {
        add: intent.additions,
        ...(intent.removals.length > 0 ? { drop: intent.removals } : {}),
    } as ForkOptions<Add, Drop>;
}

/**
 * Create a PendingFork for a session.
 * 
 * This is the main entry point for the fork builder pattern.
 * 
 * @example
 * const transition = createPendingFork(session)
 *     .add(sshClaim)
 *     .add(secretClaim)
 *     .drop(realModeClaim)  // Typed claim!
 *     .because('Creating isolated production access');
 * 
 * console.log(transition.describe());
 * const child = await transition;
 */
export function createPendingFork<G extends Grant, Add extends Grant = never, Drop extends Grant = never>(
    session: Session<G>,
    intent: ForkIntent<Add, Drop> = { additions: [] as unknown as ValidatedClaim<Add>[], removals: [] as unknown as ValidatedClaim<Drop>[] }
): PendingFork<G, Add, Drop> {

    const describe = (): string => {
        const parts: string[] = [];

        if (intent.additions.length > 0) {
            parts.push(`+${intent.additions.length} grants`);
        }

        if (intent.removals.length > 0) {
            parts.push(`-${intent.removals.length} grants`);
        }

        if (parts.length === 0) {
            parts.push('no changes');
        }

        let description = `Fork (${parts.join(', ')})`;

        if (intent.reason) {
            description += `: ${intent.reason}`;
        }

        return description;
    };

    const execute = (): Promise<Session<Exclude<G, Drop> | Add>> => {
        const options = forkIntentToOptions(intent);
        return Promise.resolve(session.fork(options) as Session<Exclude<G, Drop> | Add>);
    };

    return {
        __pending: true,
        kind: 'fork',
        intent,

        describe,
        execute,

        // PromiseLike implementation
        then<R1 = Session<Exclude<G, Drop> | Add>, R2 = never>(
            onFulfilled?: ((value: Session<Exclude<G, Drop> | Add>) => R1 | PromiseLike<R1>) | null,
            onRejected?: ((reason: unknown) => R2 | PromiseLike<R2>) | null
        ): Promise<R1 | R2> {
            return execute().then(onFulfilled, onRejected);
        },

        // Builder methods
        add<NewGrant extends Grant>(
            claim: ValidatedClaim<NewGrant>
        ): PendingFork<G, Add | NewGrant, Drop> {
            return createPendingFork(session, {
                additions: [...intent.additions, claim] as ValidatedClaim<Add | NewGrant>[],
                removals: intent.removals,
                reason: intent.reason,
            });
        },

        drop<DropGrant extends Grant>(
            claim: ValidatedClaim<DropGrant>
        ): PendingFork<G, Add, Drop | DropGrant> {
            return createPendingFork(session, {
                additions: intent.additions,
                removals: [...intent.removals, claim] as ValidatedClaim<Drop | DropGrant>[],
                reason: intent.reason,
            });
        },

        because(reason: string): PendingFork<G, Add, Drop> {
            return createPendingFork(session, {
                ...intent,
                reason,
            });
        },
    };
}

// =============================================================================
// Type Aliases for Common Patterns
// =============================================================================

/**
 * A session transition that adds grants.
 * Domain alias for escalation patterns.
 */
export type Escalation<G extends Grant, Add extends Grant> = PendingFork<G, Add, never>;

/**
 * A session transition that removes grants.
 * Domain alias for de-escalation patterns.
 */
export type Deescalation<G extends Grant, Drop extends Grant> = PendingFork<G, never, Drop>;

/**
 * A session transition for creating isolated environments.
 * Domain alias for sandbox patterns.
 */
export type Sandbox<Only extends Grant> = PendingFork<never, Only, never>;

/**
 * Generic session transition type.
 * Can be used as a domain-neutral alias.
 */
export type SessionTransition<From extends Grant, To extends Grant> = PendingFork<From, To, never>;

