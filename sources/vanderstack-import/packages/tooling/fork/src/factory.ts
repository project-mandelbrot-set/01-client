/**
 * Factory function for forking sessions with inferred types
 * 
 * Alternative to ForkBuilder for simple cases.
 * Uses TypeScript's const type parameter inference.
 * 
 * @example
 * const session = forkSession(
 *     capGrant('execute'),
 *     topoGrant('prod-server'),
 * );
 */

import type { Grant } from '@mset/grants';
import type { Session } from '@mset/session';
import { SessionImpl } from '@mset/session';

/**
 * Utility type: extracts the union type from a tuple of grants
 */
type UnionOfTuple<T extends readonly Grant[]> = T[number];

/**
 * Create a session with the specified grants.
 * 
 * Uses TypeScript 5.0+ const type parameter inference
 * to preserve literal types from the arguments.
 * 
 * @example
 * import { capGrant, topoGrant, resourceGrant } from '@mset/grants';
 * 
 * const session = forkSession(
 *     capGrant('execute'),
 *     topoGrant('prod-web-1'),
 *     resourceGrant('ssh-connection'),
 * );
 * // Type: Session<CapGrant<'execute'> | TopoGrant<'prod-web-1'> | ResourceGrant<'ssh-connection'>>
 * 
 * @param grants The grants to include in the session
 * @returns A new session with the specified grants
 */
export function forkSession<const T extends readonly Grant[]>(
    ...grants: T
): Session<UnionOfTuple<T>> {
    // CAST: Required at the boundary between runtime and type system
    // Safe because the const type parameter preserves literal types
    return new SessionImpl([...grants]) as unknown as Session<UnionOfTuple<T>>;
}
