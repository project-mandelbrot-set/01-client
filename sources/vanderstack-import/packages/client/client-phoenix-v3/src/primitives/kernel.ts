/**
 * Kernel - The Full-Capability Blob
 * 
 * From the MSET philosophy:
 * > "The control panel that the developer initially interacts through...
 * > is the Phoenix Client mset() function in TypeScript. It's the factory,
 * > or top-level entry point, which creates the amorphous blob."
 * 
 * The Kernel is a Blob with all foundational capabilities:
 * - morph() - Transform into new shapes (from Blob)
 * - attach() - Extend with new APIs (from WithAttach)
 * 
 * This is the "control panel" in its initial form—ready to be shaped
 * and extended to become the exoskeleton the operator wears.
 * 
 * KEY CONCEPTS:
 * 
 * - **Kernel<T>**: Blob<T> & WithAttach<T> — has both morph and attach
 * - **Socket Pattern**: T accumulates all attached APIs
 * - **Canonical Form**: All paths lead here (no path-dependent types)
 * 
 * @module
 */

import { type Blob, createBlob } from './blob.js';
import { type WithAttach, addAttachCapability } from './attachable.js';

// Re-export brands for external use
export { BlobBrand } from './blob.js';
export { AttachBrand } from './attachable.js';

// =============================================================================
// Kernel Type
// =============================================================================

/**
 * Kernel - A Blob with both morph and attach capabilities.
 * 
 * This is the canonical full-capability type. Whether you start with
 * a pure blob and morph to gain attach, or use createKernel() directly,
 * you arrive at the same type.
 * 
 * The socket (T) is open for infinite extension via attach().
 * The shape can be transformed via morph().
 * 
 * @template T - The accumulated socket contents
 */
export type Kernel<T extends object = {}> = Blob<T> & WithAttach<T>;

// =============================================================================
// Factory Function
// =============================================================================

/**
 * createKernel - Create a full-capability blob.
 * 
 * This is a convenience function equivalent to:
 *   createBlob({}).morph(AttachCapability)
 * 
 * Use this when you want both morph and attach from the start.
 * 
 * @template T - Initial socket contents (default: empty)
 * @param input - Initial properties to include
 * @returns Kernel<T> - Full-capability blob
 * 
 * @example
 * const kernel = createKernel();
 * const extended = kernel
 *     .attach(LoggingExtension)
 *     .attach(GrantExtension)
 *     .morph(ControlPanelShaper);
 */
export function createKernel<T extends object = {}>(input: T = {} as T): Kernel<T> {
    const blob = createBlob(input);
    return addAttachCapability(blob);
}
