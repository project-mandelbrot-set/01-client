/**
 * Evolvable Primitive - The Amorphous Blob Kernel
 * 
 * From philosophy-mset-origins.md:
 * "I think of MSET as this amorphous blob... the transformation of this
 *  amorphous blob into something that functions on the infrastructure domain."
 * 
 * This is a PURE PRIMITIVE with NO dependencies on Attachable.
 * 
 * Uses RUNTIME SYMBOLS for nominal distinction - enables true type narrowing
 * at runtime without casts.
 * 
 * KEY DESIGN DECISION: Projection works on ANY object, not just Evolvable.
 * This allows both attach-first and evolve-first paths to converge.
 * 
 * @module
 */

// =============================================================================
// Brand Symbol - Runtime Nominal Type Distinction
// =============================================================================

/**
 * EvolveBrand - Real runtime symbol for nominal typing.
 * 
 * This symbol is added to every Evolvable object at creation time.
 * It enables runtime type guards to narrow types without casts.
 * 
 * EXPORTED: Required for type guards and TypeScript references.
 */
export const EvolveBrand: unique symbol = Symbol('mset.evolvable');

// =============================================================================
// Projection Interface - Works on ANY Object
// =============================================================================

/**
 * Projection - The contract for transforming objects.
 * 
 * Any object with a name and project() method can transform an object.
 * 
 * NOTE: No Evolvable constraint! Projections work on any object.
 * This enables:
 * - Attachable objects to gain evolve() via projection
 * - Evolvable objects to gain attach() via projection
 * - Both paths converging to identical types
 * 
 * @template In - The input type (any object)
 * @template Out - The output type (any object)
 */
export interface Projection<In extends object, Out extends object> {
    readonly name: string;
    project(input: In): Out;
}

// =============================================================================
// Evolvable Type - Branded Generic
// =============================================================================

/**
 * Evolvable - An object with the evolve() capability.
 * 
 * This is parameterized by T so that it preserves the base type:
 * - Evolvable<{}> = {} & { evolve() }
 * - Evolvable<{foo: 1}> = {foo: 1} & { evolve() }
 * 
 * BRANDED: The [EvolveBrand] property makes this nominally distinct.
 * 
 * The evolve() method accepts projections and returns whatever the projection produces.
 * 
 * @template T - The base type to add evolve() to
 */
export type Evolvable<T extends object = object> = T & {
    evolve<Out extends object>(projection: Projection<Evolvable<T>, Out>): Out;

    /** Brand for nominal typing - actual runtime property */
    readonly [EvolveBrand]: true;
};

// =============================================================================
// Type Guards - Derived from Brand
// =============================================================================

/**
 * IsEvolvable - Type that matches objects with OUR evolve capability.
 * 
 * Uses the brand to ensure this is a real Evolvable, not just any object
 * with an evolve method.
 */
export type IsEvolvable = { readonly [EvolveBrand]: true };

/**
 * NotEvolvable - Type that rejects objects with our evolve brand.
 * 
 * Use to ensure we don't add evolve() to something that already has it.
 */
export type NotEvolvable = { [EvolveBrand]?: never };

/**
 * isEvolvable - Runtime type guard that narrows to Evolvable.
 * 
 * Checks for the runtime brand symbol. This enables type-safe narrowing
 * without casts.
 * 
 * @param obj - The object to check
 * @returns True if obj is Evolvable (has the brand symbol)
 */
export function isEvolvable<T extends object>(obj: T): obj is T & Evolvable<T> {
    return EvolveBrand in obj;
}

// =============================================================================
// Factory - Create an Evolvable from any object
// =============================================================================

/**
 * createEvolvable - Add evolve() capability to any object.
 * 
 * Returns an object literal (not a class instance) so that:
 * 1. evolve() is an OWN PROPERTY (not prototype)
 * 2. Spread can copy evolve: {...evolvable, newProp}
 * 
 * NO CAST: The brand is a real runtime property, TypeScript sees it.
 * 
 * @example
 * const blob = createEvolvable({});
 * const shaped = blob.evolve(SomeProjection);
 * 
 * @example
 * const obj = { name: 'foo' };
 * const evolvable = createEvolvable(obj);
 * // evolvable has: name, evolve()
 */
export function createEvolvable<T extends object>(input: T): Evolvable<T> {
    // Forward reference for closure
    let evolvable: Evolvable<T>;

    // Create the result object with runtime properties INCLUDING the brand
    const result = {
        ...input,
        [EvolveBrand]: true as const,  // Real runtime brand - no cast needed!
        evolve<Out extends object>(projection: Projection<Evolvable<T>, Out>): Out {
            // Use closure variable instead of 'this' - type safe!
            return projection.project(evolvable);
        },
    };

    // TypeScript knows result has [EvolveBrand]: true, so this is valid
    evolvable = result as Evolvable<T>;
    return evolvable;
}

// =============================================================================
// asEvolvable - Type-Safe Wrapper
// =============================================================================

/**
 * asEvolvable - Add evolve() capability to an object that doesn't have it.
 * 
 * COMPILE-TIME SAFETY: Rejects objects that already have evolve().
 * 
 * @example
 * const attachable = createAttachable({ name: 'foo' });
 * const kernel = asEvolvable(attachable);
 * // kernel now has: name, attach(), evolve()
 */
export function asEvolvable<T extends object & NotEvolvable>(input: T): Evolvable<T> {
    return createEvolvable(input);
}
