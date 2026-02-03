/**
 * Blob Primitive - The Amorphous Foundation
 * 
 * From the MSET philosophy:
 * > "I think of MSET as this amorphous blob... the transformation of this
 * >  amorphous blob into something that functions on the infrastructure domain."
 * 
 * The Blob is the formless foundation that can take any shape. It starts
 * with nothing but the ability to morph—to transform into new forms.
 * 
 * KEY CONCEPTS:
 * 
 * - **Blob<T>**: The amorphous foundation. T is the "socket"—an open generic
 *   that accumulates type information as capabilities are attached.
 * 
 * - **morph()**: The foundational transformation capability. Unlike attach(),
 *   which is additive, morph() is transformative—the Shaper decides what
 *   passes through and what emerges.
 * 
 * - **Shaper**: The contract for transformation. A Shaper takes an input and
 *   produces an output. It may preserve the input, extend it, or completely
 *   reshape it. Think of it as the mold that gives the blob its shape.
 * 
 * DESIGN DECISION:
 * morph() is the ONLY foundational capability. Everything else (including
 * the ability to attach extensions) is gained through morphing. This ensures
 * a single canonical path and eliminates path-dependent type issues.
 * 
 * @module
 */

// =============================================================================
// Brand Symbol - Runtime Nominal Distinction
// =============================================================================

/**
 * BlobBrand - Runtime symbol for nominal typing.
 * 
 * This symbol is added to every Blob at creation time. It enables runtime
 * type guards to narrow types without casts, and ensures we can distinguish
 * our Blob from any other object that might have a morph() method.
 */
export const BlobBrand: unique symbol = Symbol('mset.blob');

// =============================================================================
// Shaper Interface - The Transformation Contract
// =============================================================================

/**
 * Shaper - The contract for morphing a Blob into a new form.
 * 
 * A Shaper is like a mold: it takes the amorphous blob and gives it shape.
 * The Shaper implementation decides:
 * - What properties pass through from input to output
 * - What new capabilities are added
 * - Whether the blob remains morphable after transformation
 * 
 * IMPORTANT: The output type Out is unconstrained. Shapers have full freedom
 * to produce any shape. This is intentional—it allows transformative morphs
 * that can completely reshape the blob, including replacing capabilities.
 * 
 * @template In - The input blob type
 * @template Out - The output type (any object)
 * 
 * @example
 * // A shaper that adds logging capability
 * const LoggingShaper: Shaper<Blob<{}>, Blob<{ log: () => void }>> = {
 *     name: 'Logging',
 *     shape: (input) => createBlob({ ...input, log: () => console.log('hi') })
 * };
 */
export interface Shaper<In extends object, Out extends object> {
    /** Human-readable name for debugging and introspection */
    readonly name: string;

    /**
     * Transform the input into the output shape.
     * 
     * The implementation has a closure over the input, enabling patterns like:
     * - Proxying calls to the original blob
     * - Capturing state for later use
     * - Building adapters/bridges between shapes
     */
    shape(input: In): Out;
}

// =============================================================================
// Blob Type - The Amorphous Foundation
// =============================================================================

/**
 * Blob - The amorphous foundation with morph() capability.
 * 
 * The generic parameter T is the "socket"—an open slot that accumulates
 * type information as the blob takes shape through morphs and attachments.
 * 
 * T starts as {} (empty, formless) and grows as capabilities are added:
 * - Blob<{}> → the pure amorphous blob
 * - Blob<{ log: () => void }> → blob with logging
 * - Blob<{ log, grants }> → blob with logging and grants
 * 
 * The socket pattern ensures infinite extensibility without narrowing.
 * 
 * @template T - The accumulated type (socket contents)
 */
export type Blob<T extends object = {}> = T & {
    /**
     * morph - Transform the blob into a new shape.
     * 
     * This is the foundational capability. All other capabilities
     * (like attach) are gained through morphing.
     * 
     * The Shaper decides what the output looks like. It may:
     * - Preserve and extend the blob
     * - Completely reshape it
     * - Add or remove capabilities
     * 
     * @template Out - The output type (determined by Shaper)
     * @param shaper - The transformation contract
     * @returns Whatever the Shaper produces
     */
    morph<Out extends object>(shaper: Shaper<Blob<T>, Out>): Out;

    /** Brand for nominal typing - actual runtime property */
    readonly [BlobBrand]: true;
};

// =============================================================================
// Type Guards
// =============================================================================

/**
 * IsBlob - Type that matches objects with our blob brand.
 */
export type IsBlob = { readonly [BlobBrand]: true };

/**
 * NotBlob - Type that rejects objects with our blob brand.
 */
export type NotBlob = { [BlobBrand]?: never };

/**
 * isBlob - Runtime type guard that narrows to Blob.
 * 
 * Checks for the runtime brand symbol. Enables type-safe narrowing
 * without casts.
 */
export function isBlob<T extends object>(obj: T): obj is T & Blob<T> {
    return BlobBrand in obj;
}

// =============================================================================
// Factory Function
// =============================================================================

/**
 * createBlob - Create the amorphous foundation.
 * 
 * This is the primitive factory. For the developer-facing entry point,
 * use mset() instead.
 * 
 * @template T - Initial socket contents (default: empty)
 * @param input - Initial properties to include in the blob
 * @returns Blob<T> - The amorphous foundation with morph capability
 * 
 * @example
 * const blob = createBlob({});
 * const shaped = blob.morph(SomeShaper);
 */
export function createBlob<T extends object = {}>(input: T = {} as T): Blob<T> {
    // Forward reference for closure
    let blob: Blob<T>;

    const result = {
        ...input,
        [BlobBrand]: true as const,
        morph<Out extends object>(shaper: Shaper<Blob<T>, Out>): Out {
            // Use closure variable for type safety
            return shaper.shape(blob);
        }
    };

    blob = result as Blob<T>;
    return blob;
}
