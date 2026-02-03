/**
 * Primitives - The Building Blocks
 * 
 * This module exports the foundational types and functions for the
 * amorphous blob pattern.
 * 
 * TERMINOLOGY:
 * - Blob: The amorphous foundation with morph() capability
 * - Shaper: Contract for transformation (used with morph)
 * - Extension: Contract for adding functionality (used with attach)
 * - Kernel: Blob with both morph and attach capabilities
 * 
 * @module
 */

// Blob - The amorphous foundation
export {
    BlobBrand,
    type Blob,
    type Shaper,
    type IsBlob,
    type NotBlob,
    isBlob,
    createBlob,
} from './blob.js';

// Attachable - The extension capability
export {
    AttachBrand,
    type Extension,
    type WithAttach,
    type IsAttachable,
    type NotAttachable,
    hasAttach,
} from './attachable.js';

// Kernel - Full-capability blob
export {
    type Kernel,
    createKernel,
} from './kernel.js';
