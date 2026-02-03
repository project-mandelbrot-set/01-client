/**
 * AttachCapability Shaper - Morph to Gain Attach
 * 
 * This shaper transforms a pure Blob into a Kernel by adding
 * the attach() capability.
 * 
 * This is the canonical way to gain attach capability:
 *   const kernel = mset().morph(AttachCapability);
 * 
 * @module
 */

import { type Blob, type Shaper } from '../primitives/blob.js';
import { type Kernel } from '../primitives/kernel.js';
import { addAttachCapability } from '../primitives/attachable.js';

/**
 * AttachCapability - Shaper that adds attach() to any Blob.
 * 
 * Use this via morph() to gain the ability to attach extensions:
 * 
 * @example
 * const blob = mset();                      // Blob<{}>
 * const kernel = blob.morph(AttachCapability);  // Kernel<{}>
 * const extended = kernel.attach(MyExtension);  // Kernel<{myAPI}>
 */
export const AttachCapability = {
    name: 'AttachCapability' as const,

    shape<T extends object>(input: Blob<T>): Kernel<T> {
        return addAttachCapability(input);
    }
} satisfies Shaper<Blob<object>, Kernel<object>>;
