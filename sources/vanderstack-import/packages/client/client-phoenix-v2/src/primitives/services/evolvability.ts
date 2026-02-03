/**
 * Evolvability Service - Bridge from Attachable to Evolvable
 * 
 * This service adds evolve() capability to any Attachable object.
 * Use it via attachable.attach(EvolvabilityService).
 * 
 * @module
 */

import { createEvolvable, type Evolvable } from '../evolvable.js';
import { type Attachable, type Service } from '../attachable.js';

/**
 * EvolvabilityService bridges Attachable to Evolvable.
 * Use this with attach() to add evolve() capability to an Attachable.
 * 
 * @example
 * const kernel = createAttachable({}).attach(EvolvabilityService);
 * // Result has both attach() and evolve()
 */
export const EvolvabilityService = {
    name: 'Evolvability' as const,
    attach<T extends object>(client: Attachable<T>): Evolvable<Attachable<T>> {
        return createEvolvable(client);
    },
} satisfies Service<Attachable<object>, Evolvable<Attachable<object>>>;
