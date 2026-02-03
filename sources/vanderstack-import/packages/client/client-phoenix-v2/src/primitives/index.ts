/**
 * Primitives - Independent Building Blocks
 * 
 * These are pure, reusable primitives with no cross-dependencies.
 * Each can be used independently or composed together.
 * 
 * Uses RUNTIME SYMBOLS for true nominal distinction at compile-time AND runtime.
 * 
 * @module
 */

// Attachable - Adds attach() capability to any object
export {
    AttachBrand,
    type Attachable,
    type Service,
    type IsAttachable,
    type NotAttachable,
    isAttachable,
    createAttachable,
    asAttachable,
} from './attachable.js';

// Evolvable - Adds evolve() capability to any object
export {
    EvolveBrand,
    type Evolvable,
    type Projection,
    type IsEvolvable,
    type NotEvolvable,
    isEvolvable,
    createEvolvable,
    asEvolvable,
} from './evolvable.js';

// Services - Capability bridges (Attachable → Evolvable)
export { EvolvabilityService } from './services/index.js';

// Projections - Capability bridges (Evolvable → Attachable)
export { AttachabilityProjection } from './projections/index.js';

// Kernel - Unified type with BOTH attach() and evolve()
// Plus type-safe transformers and specialized functions
export {
    type Kernel,
    createKernel,
    kernelFromBoth,
    kernelFromEvolvable,
    kernelFromAttachable,
    kernelFromNeither,
    asKernel,
} from './sealed-kernel.js';
