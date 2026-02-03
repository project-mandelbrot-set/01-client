import type {
    CapGrant,
    SecGrant,
    PlatGrant,
    TopoGrant,
    StateGrant,
    ResourceGrant,
    EnvGrant,
    NetGrant,
} from './types.js';

// We need access to the brand symbols for runtime creation
// Since they're declared in types.ts, we recreate them here
// (they're the same unique symbols due to module-level declaration)
declare const __cap: unique symbol;
declare const __sec: unique symbol;
declare const __plat: unique symbol;
declare const __topo: unique symbol;
declare const __state: unique symbol;
declare const __resource: unique symbol;
declare const __env: unique symbol;
declare const __net: unique symbol;

/**
 * Create a capability grant
 * @example capGrant('execute'), capGrant('mock'), capGrant('trace')
 */
export function capGrant<C extends string>(capability: C): CapGrant<C> {
    return { [Symbol.for('__cap')]: capability } as unknown as CapGrant<C>;
}

/**
 * Create a secret grant
 * @example secGrant('SSH_KEY'), secGrant('TAILSCALE_AUTH_KEY')
 */
export function secGrant<S extends string>(secret: S): SecGrant<S> {
    return { [Symbol.for('__sec')]: secret } as unknown as SecGrant<S>;
}

/**
 * Create a platform grant
 * @example platGrant('linux'), platGrant('windows'), platGrant('linux:debian')
 */
export function platGrant<P extends string>(platform: P): PlatGrant<P> {
    return { [Symbol.for('__plat')]: platform } as unknown as PlatGrant<P>;
}

/**
 * Create a topology grant
 * @example topoGrant('prod-cluster'), topoGrant('docker:app')
 */
export function topoGrant<T extends string>(topology: T): TopoGrant<T> {
    return { [Symbol.for('__topo')]: topology } as unknown as TopoGrant<T>;
}

/**
 * Create a state grant
 * @example stateGrant('tailscale:status'), stateGrant('git:clone-path')
 */
export function stateGrant<K extends string>(key: K): StateGrant<K> {
    return { [Symbol.for('__state')]: key } as unknown as StateGrant<K>;
}

/**
 * Create a resource grant
 * @example resourceGrant('ssh-connection'), resourceGrant('db-pool')
 */
export function resourceGrant<R extends string>(resource: R): ResourceGrant<R> {
    return { [Symbol.for('__resource')]: resource } as unknown as ResourceGrant<R>;
}

/**
 * Create an environment grant
 * @example envGrant('production'), envGrant('staging'), envGrant('development')
 */
export function envGrant<E extends string>(environment: E): EnvGrant<E> {
    return { [Symbol.for('__env')]: environment } as unknown as EnvGrant<E>;
}

/**
 * Create a network grant
 * Encodes network reachability requirements for provider operations.
 * 
 * @example netGrant('direct-ssh'), netGrant('direct-tcp'), netGrant('reliable-transfer')
 */
export function netGrant<N extends string>(requirement: N): NetGrant<N> {
    return { [Symbol.for('__net')]: requirement } as unknown as NetGrant<N>;
}
