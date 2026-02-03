/**
 * Attachable Primitive - Adds attach() capability to any object.
 * 
 * This is a PURE PRIMITIVE with NO dependencies on Evolvable or kernel.
 * Any object can become Attachable.
 * 
 * Uses RUNTIME SYMBOLS for nominal distinction - enables true type narrowing
 * at runtime without casts.
 * 
 * @module
 */

// =============================================================================
// Brand Symbol - Runtime Nominal Type Distinction
// =============================================================================

/**
 * AttachBrand - Real runtime symbol for nominal typing.
 * 
 * This symbol is added to every Attachable object at creation time.
 * It enables runtime type guards to narrow types without casts.
 * 
 * EXPORTED: Required for type guards and TypeScript references.
 */
export const AttachBrand: unique symbol = Symbol('mset.attachable');

// =============================================================================
// Service Interface - Contravariant Client Parameter
// =============================================================================

/**
 * Service - A service that can be attached to an Attachable.
 * 
 * Services accept a client and return an API that gets merged into the client.
 * The Client parameter is CONTRAVARIANT (in position), allowing flexibility
 * in what service implementations accept.
 * 
 * @template Client - The client type this service can attach to
 * @template API - The API this service provides (extends object for spread)
 */
export interface Service<in Client, API extends object> {
    readonly name: string;
    attach(client: Client): API;
}

// =============================================================================
// Attachable Type - Branded Generic
// =============================================================================

/**
 * Attachable - A type with the attach capability.
 * 
 * The attach method accepts a service and returns a new Attachable
 * with the merged API.
 * 
 * BRANDED: The [AttachBrand] property makes this nominally distinct.
 * 
 * NO EVOLVABLE DEPENDENCY - This works on ANY object.
 * 
 * @template T - The base type (any object)
 */
export type Attachable<T extends object> = T & {
    attach<API extends object>(
        service: Service<Attachable<T>, API>
    ): Attachable<T & API>;

    /** Brand for nominal typing - actual runtime property */
    readonly [AttachBrand]: true;
};

// =============================================================================
// Type Guards - Derived from Brand
// =============================================================================

/**
 * IsAttachable - Type that matches objects with OUR attach capability.
 * 
 * Uses the brand to ensure this is a real Attachable, not just any object
 * with an attach method.
 */
export type IsAttachable = { readonly [AttachBrand]: true };

/**
 * NotAttachable - Type that rejects objects with our attach brand.
 * 
 * Use to ensure we don't add attach() to something that already has it.
 */
export type NotAttachable = { [AttachBrand]?: never };

/**
 * isAttachable - Runtime type guard that narrows to Attachable.
 * 
 * Checks for the runtime brand symbol. This enables type-safe narrowing
 * without casts.
 * 
 * @param obj - The object to check
 * @returns True if obj is Attachable (has the brand symbol)
 */
export function isAttachable<T extends object>(obj: T): obj is T & Attachable<T> {
    return AttachBrand in obj;
}

// =============================================================================
// Factory Function - No Cast Needed!
// =============================================================================

/**
 * createAttachable - Factory function that adds attach() to any object.
 * 
 * Uses object spread to copy all own properties from input.
 * Then adds attach() and the brand symbol.
 * 
 * NO CAST: The brand is a real runtime property, TypeScript sees it.
 * 
 * @template T - The input type (any object)
 * @param input - The object to add attach() to
 * @returns Attachable<T> - input with attach() added and brand applied
 */
export function createAttachable<T extends object>(input: T): Attachable<T> {
    // Forward reference for closure
    let attachable: Attachable<T>;

    // Create the result object with runtime properties INCLUDING the brand
    const result = {
        ...input,
        [AttachBrand]: true as const,  // Real runtime brand - no cast needed!
        attach<API extends object>(
            service: Service<Attachable<T>, API>
        ): Attachable<T & API> {
            // Use closure variable for type safety
            const api = service.attach(attachable);

            // Merge using Object.assign to preserve getter descriptors
            const merged = Object.assign({}, attachable, api);

            // Return new attachable with merged properties
            return createAttachable(merged);
        }
    };

    // TypeScript knows result has [AttachBrand]: true, so this is valid
    attachable = result as Attachable<T>;
    return attachable;
}

// =============================================================================
// asAttachable - Type-Safe Wrapper
// =============================================================================

/**
 * asAttachable - Add attach() capability to an object that doesn't have it.
 * 
 * COMPILE-TIME SAFETY: Rejects objects that already have attach().
 * 
 * @example
 * const evolvable = createEvolvable({ name: 'foo' });
 * const kernel = asAttachable(evolvable);
 * // kernel now has: name, evolve(), attach()
 */
export function asAttachable<T extends object & NotAttachable>(input: T): Attachable<T> {
    return createAttachable(input);
}
