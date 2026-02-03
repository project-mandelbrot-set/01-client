/**
 * Attachability Projection - Bridge from Evolvable to Attachable
 * 
 * This projection adds attach() capability to any Evolvable object.
 * Use it via evolvable.evolve(AttachabilityProjection).
 * 
 * Mirrors EvolvabilityService: both are bridges between the two primitives.
 * - AttachabilityProjection: Evolvable → Attachable<Evolvable>
 * - EvolvabilityService: Attachable → Evolvable<Attachable>
 * 
 * @module
 */

import type { Evolvable, Projection } from '../evolvable.js';
import { type Attachable, createAttachable } from '../attachable.js';

/**
 * AttachabilityProjection - Evolves ANY Evolvable to add attach().
 * 
 * Uses `satisfies` to validate the Projection interface while
 * preserving the generic signature for type inference.
 * 
 * @example
 * const kernel = createEvolvable({}).evolve(AttachabilityProjection);
 * // Result has both evolve() and attach()
 */
export const AttachabilityProjection = {
    name: 'Attachability' as const,
    project<T extends Evolvable>(input: T): Attachable<T> {
        return createAttachable(input);
    },
} satisfies Projection<Evolvable, Attachable<Evolvable>>;
