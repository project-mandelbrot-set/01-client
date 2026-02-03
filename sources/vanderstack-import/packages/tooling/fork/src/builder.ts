/**
 * ForkBuilder - Fluent builder for cast-free session creation
 * 
 * This builder accumulates grant types, allowing TypeScript to
 * infer the exact grant union without requiring type casts.
 * 
 * @example
 * const session = forkWith()
 *     .cap('execute')
 *     .topo('prod-server')
 *     .resource('ssh-connection')
 *     .build();
 * // Type: Session<CapGrant<'execute'> | TopoGrant<'prod-server'> | ResourceGrant<'ssh-connection'>>
 */

import type { Grant, CapGrant, SecGrant, PlatGrant, TopoGrant, StateGrant, ResourceGrant } from '@mset/grants';
import { capGrant, secGrant, platGrant, topoGrant, stateGrant, resourceGrant } from '@mset/grants';
import type { Session } from '@mset/session';
import { SessionImpl } from '@mset/session';

/**
 * Fluent builder for creating sessions with specific grants.
 * 
 * Each method adds a grant and returns a new builder type
 * with the accumulated grants. The final `build()` returns
 * an Session with the exact grant union inferred.
 * 
 * @template G The union of grants accumulated so far
 */
export class ForkBuilder<G extends Grant = never> {
    constructor(private readonly _grants: Grant[] = []) { }

    /**
     * Add a capability grant
     * @example .cap('execute'), .cap('mock'), .cap('trace')
     */
    cap<C extends string>(capability: C): ForkBuilder<G | CapGrant<C>> {
        return new ForkBuilder<G | CapGrant<C>>([...this._grants, capGrant(capability)]);
    }

    /**
     * Add a secret grant
     * @example .sec('SSH_KEY'), .sec('TAILSCALE_AUTH')
     */
    sec<S extends string>(secret: S): ForkBuilder<G | SecGrant<S>> {
        return new ForkBuilder<G | SecGrant<S>>([...this._grants, secGrant(secret)]);
    }

    /**
     * Add a platform grant
     * @example .plat('linux'), .plat('windows'), .plat('linux:debian')
     */
    plat<P extends string>(platform: P): ForkBuilder<G | PlatGrant<P>> {
        return new ForkBuilder<G | PlatGrant<P>>([...this._grants, platGrant(platform)]);
    }

    /**
     * Add a topology grant (location in infrastructure)
     * @example .topo('prod-web-1'), .topo('docker:app')
     */
    topo<T extends string>(topology: T): ForkBuilder<G | TopoGrant<T>> {
        return new ForkBuilder<G | TopoGrant<T>>([...this._grants, topoGrant(topology)]);
    }

    /**
     * Add a state grant (captured evidence/data)
     * @example .state('tailscale:status'), .state('git:clone-path')
     */
    state<K extends string>(key: K): ForkBuilder<G | StateGrant<K>> {
        return new ForkBuilder<G | StateGrant<K>>([...this._grants, stateGrant(key)]);
    }

    /**
     * Add a resource grant (held resources requiring cleanup)
     * @example .resource('ssh-connection'), .resource('db-pool')
     */
    resource<R extends string>(res: R): ForkBuilder<G | ResourceGrant<R>> {
        return new ForkBuilder<G | ResourceGrant<R>>([...this._grants, resourceGrant(res)]);
    }

    /**
     * Build the final session with all accumulated grants.
     * 
     * @returns Session with the exact union of all added grants
     */
    build(): Session<G> {
        // Safe because we've accumulated exactly the grants that G represents
        return new SessionImpl(this._grants) as unknown as Session<G>;
    }

    /**
     * Get the grants that have been accumulated (for inspection)
     */
    get grants(): readonly Grant[] {
        return this._grants;
    }
}


/**
 * Create a new fork builder.
 * 
 * This is the primary entry point for cast-free session creation.
 * 
 * @example
 * const session = forkWith()
 *     .cap('execute')
 *     .topo(hostname)
 *     .resource('ssh-connection')
 *     .build();
 */
export function forkWith(): ForkBuilder<never> {
    return new ForkBuilder();
}
