/**
 * mset() - The Control Panel Entry Point
 * 
 * From the MSET philosophy:
 * > "The control panel that the developer initially interacts through,
 * > in order to build the amorphous blob, is the Phoenix Client mset()
 * > function in TypeScript. It's the factory, or top-level entry point,
 * > which creates the amorphous blob."
 * 
 * This is where everything begins. The developer calls mset() to create
 * the amorphous blob—a formless foundation that can become anything.
 * 
 * USAGE PATTERNS:
 * 
 * 1. Pure blob (just morph):
 *    const blob = mset();
 *    const shaped = blob.morph(SomeShaper);
 * 
 * 2. Gain attach capability:
 *    const kernel = mset().morph(AttachCapability);
 *    const extended = kernel.attach(SomeExtension);
 * 
 * 3. Direct to kernel (convenience):
 *    import { createKernel } from '@mset/client-phoenix-v3';
 *    const kernel = createKernel();
 * 
 * THE AMORPHOUS BLOB:
 * 
 * The blob returned by mset() is intentionally minimal—it has only morph().
 * Everything else (attach, grants, sessions, etc.) is gained through
 * morphing. This ensures:
 * 
 * - Single canonical path to any capability
 * - No path-dependent type issues
 * - Clear evolution from formless to shaped
 * 
 * @module
 */

import { createBlob, type Blob } from './primitives/blob.js';

/**
 * mset - Create the amorphous blob.
 * 
 * This is the entry point to the MSET Client. It returns a pure blob
 * with only the morph() capability. Use morph() to shape it:
 * 
 * @example
 * import { mset, AttachCapability } from '@mset/client-phoenix-v3';
 * 
 * // Create the control panel
 * const panel = mset()
 *     .morph(AttachCapability)      // Gain attach()
 *     .attach(LoggingExtension)     // Add logging
 *     .attach(GrantExtension)       // Add grants
 *     .morph(ControlPanelShaper);   // Shape into final form
 * 
 * @returns Blob<{}> - The amorphous foundation
 */
export function mset(): Blob<{}> {
    return createBlob({});
}
