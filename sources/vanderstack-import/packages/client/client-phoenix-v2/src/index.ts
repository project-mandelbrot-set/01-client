/**
 * Phoenix V2 - Type-Safe Client
 * 
 * A clean-slate rebuild with:
 * - Independent primitives (Attachable, Evolvable)
 * - Bridge services and projections that compose primitives
 * - Branded types for nominal distinction
 * - All capabilities added via bridges
 * 
 * @module
 */

// Core exports
export { mset, type MSETClient, type Projection, type Evolvable } from './client.js';

// Primitive exports (for advanced usage)
// Include brand symbols for TypeScript declaration emit
export {
    AttachBrand,
    EvolveBrand,
    createKernel,
    createAttachable,
    createEvolvable,
    type Kernel,
    type Attachable,
    type Service,
    type IsAttachable,
    type NotAttachable,
    type IsEvolvable,
    type NotEvolvable,
    // Bridges
    EvolvabilityService,
    AttachabilityProjection,
} from './primitives/index.js';
