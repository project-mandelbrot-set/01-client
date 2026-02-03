/**
 * Attachable Primitive - The Extension Socket
 * 
 * From the MSET philosophy:
 * > "The plugin system... allows the developer to attach new buttons or
 * > functions... all a facade intended to give the developer a convenient
 * > mechanism and high-level interface."
 * 
 * Attachability is the capability to extend the blob with new APIs.
 * Unlike morphing (which transforms), attaching is strictly ADDITIVE—
 * you never lose capabilities when attaching.
 * 
 * KEY CONCEPTS:
 * 
 * - **Extension**: The contract for adding functionality. An extension
 *   provides an API that gets merged into the blob's socket. Think of
 *   extensions as "buttons" being added to the control panel.
 * 
 * - **WithAttach<T>**: The attach capability itself. This is a self-referential
 *   type—attaching returns a new blob with attach still available, enabling
 *   infinite chaining while accumulating types.
 * 
 * - **Socket Pattern**: The generic T accumulates APIs from each extension.
 *   After .attach(ext1).attach(ext2), T contains both ext1API and ext2API.
 * 
 * DESIGN DECISION:
 * Attach is NOT a foundational primitive—it's gained through morphing.
 * This ensures a single canonical path to the kernel and eliminates
 * path-dependent type issues.
 * 
 * @module
 */

import { type Blob, BlobBrand, createBlob } from './blob.js';

// =============================================================================
// Brand Symbol - Runtime Nominal Distinction
// =============================================================================

/**
 * AttachBrand - Runtime symbol for nominal typing.
 * 
 * This symbol marks objects that have the attach capability.
 */
export const AttachBrand: unique symbol = Symbol('mset.attach');

// =============================================================================
// Extension Interface - The Additive Contract
// =============================================================================

/**
 * Extension - The contract for attaching functionality to a blob.
 * 
 * An extension is like a plugin: it provides an API that gets merged
 * into the blob. Extensions are:
 * - Additive: they never remove existing capabilities
 * - Composable: multiple extensions can be attached in sequence
 * - Type-safe: the API type flows through via generics
 * 
 * The Client parameter is contravariant (in position), allowing flexibility
 * in what extension implementations accept.
 * 
 * @template Client - The client type this extension attaches to
 * @template API - The API this extension provides (extends object for spread)
 * 
 * @example
 * const LoggingExtension: Extension<Kernel<object>, { log: (msg: string) => void }> = {
 *     name: 'Logging',
 *     extend: (client) => ({ log: (msg) => console.log(msg) })
 * };
 */
export interface Extension<in Client, API extends object> {
    /** Human-readable name for debugging and introspection */
    readonly name: string;

    /**
     * Provide the API to attach to the client.
     * 
     * The implementation receives the current client state and returns
     * the API to merge. The returned API becomes part of the blob's socket.
     */
    extend(client: Client): API;
}

// =============================================================================
// WithAttach Type - Self-Referential Socket Extender
// =============================================================================

/**
 * WithAttach - The attach capability as a type.
 * 
 * CRITICAL: This type is self-referential. The return type of attach()
 * includes WithAttach<T & API>, enabling infinite chaining:
 * 
 *   blob.attach(ext1).attach(ext2).attach(ext3)...
 * 
 * Each attach call:
 * 1. Extends T with the extension's API
 * 2. Preserves the attach capability for further chaining
 * 3. Preserves the morph capability (via Blob<...>)
 * 
 * @template T - The current socket contents
 */
export type WithAttach<T extends object> = {
    /**
     * attach - Extend the blob with new functionality.
     * 
     * This is ADDITIVE: you get everything you had, plus the extension's API.
     * The socket (T) grows with each attachment.
     * 
     * @template API - The API provided by the extension
     * @param extension - The extension to attach
     * @returns Blob with extended socket and preserved capabilities
     */
    attach<API extends object>(
        extension: Extension<Blob<T> & WithAttach<T>, API>
    ): Blob<T & API> & WithAttach<T & API>;

    /** Brand for nominal typing - actual runtime property */
    readonly [AttachBrand]: true;
};

// =============================================================================
// Type Guards
// =============================================================================

/**
 * IsAttachable - Type that matches objects with attach capability.
 */
export type IsAttachable = { readonly [AttachBrand]: true };

/**
 * NotAttachable - Type that rejects objects with attach capability.
 */
export type NotAttachable = { [AttachBrand]?: never };

/**
 * hasAttach - Runtime type guard for attach capability.
 */
export function hasAttach<T extends object>(obj: T): obj is T & WithAttach<T> {
    return AttachBrand in obj;
}

// =============================================================================
// addAttachCapability - Internal Factory
// =============================================================================

/**
 * addAttachCapability - Add the attach capability to a blob.
 * 
 * This is used internally by the AttachCapability shaper.
 * Most consumers should use blob.morph(AttachCapability) instead.
 * 
 * @internal
 */
export function addAttachCapability<T extends object>(
    input: Blob<T>
): Blob<T> & WithAttach<T> {
    // Forward reference for closure
    let attachableBlob: Blob<T> & WithAttach<T>;

    const result = {
        ...input,
        [AttachBrand]: true as const,

        attach<API extends object>(
            extension: Extension<Blob<T> & WithAttach<T>, API>
        ): Blob<T & API> & WithAttach<T & API> {
            // Get the API from the extension
            const api = extension.extend(attachableBlob);

            // Merge into the socket (T becomes T & API)
            const merged = { ...attachableBlob, ...api };

            // Create new blob with extended socket
            const newBlob = createBlob(merged as T & API);

            // Recursively add attach capability
            return addAttachCapability(newBlob);
        }
    };

    attachableBlob = result as Blob<T> & WithAttach<T>;
    return attachableBlob;
}
