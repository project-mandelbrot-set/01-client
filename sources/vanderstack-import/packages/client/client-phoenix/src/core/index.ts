/**
 * Core Module Barrel Export
 * 
 * Re-exports all core chain functionality.
 * 
 * The unified kernel architecture uses SealedKernel → SessionKernel.
 * Legacy ChainKernel is deprecated and will be removed.
 * See: docs/design/provider-isession-architecture.md
 */

// Result Factory
export { createExecResult } from './result-factory.js';

// SealedKernel - the base kernel mechanism
export { SealedKernel, type Plugin, type ChainProjection } from './sealed-kernel.js';

// Upgrade Providers - kernel evolution chain
export {
    createSessionKernelFromSession,
    type SessionKernel,
    type SessionPlugin,
} from './kernel-exports.js';

// Feature API Registry - new architecture for .unsafe and conflict handling
// See: UnsafeService, SafeService, FeatureAPIRegistryService

// Capability interfaces for loose coupling
export type {
    HasUse,
    HasMerge,
    HasStrategy,
    HasGrants,
    HasSession,
    HasUnsafe,
    HasCollision,
    MergeStrategy,
    NamespaceStrategy,
} from './capabilities.js';

export { hasCapability } from './capabilities.js';

// Exposure capability interfaces for Feature API Registry
export type {
    HasUnsafeExposure,
    HasSafeExposure,
    HasFeatureRegistry,
    HasExposureRegistry,
    FeatureRegistration,
    RegistryConflictStrategy,
    ConflictResolution,
    ExposureStrategy,
} from './exposure-capabilities.js';

export {
    hasUnsafeExposure,
    hasSafeExposure,
    hasFeatureRegistry,
    hasExposureRegistry,
} from './exposure-capabilities.js';
