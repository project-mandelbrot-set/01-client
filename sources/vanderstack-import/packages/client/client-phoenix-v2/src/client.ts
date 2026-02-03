/**
 * MSETClient - The Developer-Facing Interface
 * 
 * This is what developers see and work with. They never interact with
 * the kernel directly - it's an implementation detail.
 * 
 * MSETClient is the amorphous blob that can evolve into any shape.
 * 
 * @module
 */

import { createEvolvable, type Projection, type Evolvable } from './primitives/index.js';

// Re-export core types for convenience
export type { Projection, Evolvable };

// =============================================================================
// MSETClient Type - The Public Contract
// =============================================================================

/**
 * MSETClient - The evolvable client type.
 * 
 * This is the ONLY type developers should use.
 * It can evolve into any shape via projections.
 * 
 * The name "MSETClient" is intentional - developers think in terms of
 * the client, not the internal kernel machinery.
 * 
 * MSETClient is just Evolvable<{}> - an empty base with evolve().
 */
export type MSETClient = Evolvable<object>;

// =============================================================================
// mset() Factory - The Entry Point
// =============================================================================

/**
 * mset - Create a new MSET client.
 * 
 * This is THE entry point for developers. Returns an MSETClient
 * that can be evolved into any shape.
 * 
 * @example
 * const client = mset();
 * const attachable = client.evolve(AttachabilityProjection);
 */
export function mset(): MSETClient {
    return createEvolvable({});
}
