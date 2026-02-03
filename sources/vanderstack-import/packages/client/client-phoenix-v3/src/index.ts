/**
 * @mset/client-phoenix-v3
 * 
 * Phoenix V3 - Socket pattern primitives for the amorphous blob.
 * 
 * From the MSET philosophy:
 * > "I think of MSET as this amorphous blob... the transformation of this
 * > amorphous blob into something that functions on the infrastructure domain."
 * 
 * This package provides the foundational primitives for building type-safe,
 * infinitely extensible client systems using the socket pattern.
 * 
 * CORE CONCEPTS:
 * 
 * - **mset()**: Entry point. Creates the amorphous blob.
 * - **morph()**: Transform the blob into new shapes (via Shapers)
 * - **attach()**: Extend the blob with new APIs (via Extensions)
 * - **Kernel**: Blob with both morph and attach capabilities
 * 
 * TERMINOLOGY:
 * 
 * | Term | Role |
 * |------|------|
 * | Blob | The amorphous foundation |
 * | Shaper | Contract for transformation (morph) |
 * | Extension | Contract for adding APIs (attach) |
 * | Kernel | Full-capability blob |
 * 
 * @example
 * import { mset, AttachCapability } from '@mset/client-phoenix-v3';
 * 
 * const kernel = mset()
 *     .morph(AttachCapability)
 *     .attach(LoggingExtension)
 *     .attach(GrantExtension);
 * 
 * kernel.log('Ready');
 * kernel.addGrant('platform:linux');
 * 
 * @module
 */

// Entry point
export { mset } from './mset.js';

// Primitives
export {
    // Blob
    BlobBrand,
    type Blob,
    type Shaper,
    type IsBlob,
    type NotBlob,
    isBlob,
    createBlob,
    // Attachable
    AttachBrand,
    type Extension,
    type WithAttach,
    type IsAttachable,
    type NotAttachable,
    hasAttach,
    // Kernel
    type Kernel,
    createKernel,
} from './primitives/index.js';

// Shapers
export { AttachCapability } from './shapers/index.js';
