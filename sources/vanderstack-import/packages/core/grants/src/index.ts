/**
 * @mset/grants - Unified Grant API
 * 
 * Single import for common grant needs:
 * ```typescript
 * import { capGrant, secGrant, getTopologyPath, isAtLocation } from '@mset/grants';
 * ```
 * 
 * For tree-shaking, introspection is also at '@mset/grants/info'.
 */

// Types
export type {
    Grant,
    CapGrant,
    SecGrant,
    PlatGrant,
    TopoGrant,
    StateGrant,
    ResourceGrant,
    EnvGrant,
    NetGrant,
} from './types.js';

// Type helpers
export type {
    Has,
    Gated,
    ExtractGrants,
    ExtractStateKeys,
    ExtractSecretKeys,
    ExtractCapabilities,
    ExtractNetworkRequirements,
    ExtractResources,
    HasState,
    HasSecret,
    HasCapability,
    HasMode,
    HasTopology,
    HasPlatform,
    HasResource,
    HasEnv,
    HasNetwork,
    RequiresState,
    NarrowToRequirements,
    SecretKeysFor,
    StateKeysFor,
    // Per-method grant types
    UnsafeGrant,
    GatedMethod,
    ExtractRequirement,
    ExtractMethod,
    SatisfiedAPI,
    UnsatisfiedAPI,
    UnsafeWrapper,
    SplitAPI,
} from './helpers.js';

// Factory functions
export {
    capGrant,
    secGrant,
    platGrant,
    topoGrant,
    stateGrant,
    resourceGrant,
    envGrant,
    netGrant,
} from './factories.js';

// Registry
export type { GrantStrategy, GrantCategoryMeta } from './registry.js';
export {
    registerGrantCategory,
    getGrantStrategy,
    getRegisteredCategories,
} from './registry.js';

// ValidatedClaim (for fork() integration)
export type { ValidatedClaim, ClaimSource } from './validated-claim.js';
export {
    createValidatedClaim,
    isValidatedClaim,
    extractGrant,
    extractGrants,
} from './validated-claim.js';

// ============================================================================
// Introspection re-exports (everything you commonly need in one import)
// ============================================================================

export {
    // Type checkers
    isCapGrant,
    isSecGrant,
    isPlatGrant,
    isTopoGrant,
    isStateGrant,
    isResourceGrant,
    isNetGrant,
    // Value extractors
    getCapValue,
    getSecValue,
    getPlatValue,
    getTopoValue,
    getStateValue,
    getResourceValue,
    getNetValue,
    // High-level helpers
    getTopologyPath,
    isAtLocation,
    getCapabilities,
    getSecrets,
    getPlatforms,
    getResources,
    getStateKeys,
    getNetworkRequirements,
    // Grant validation helpers
    grantToString,
    hasGrantIn,
    getMissingGrants,
} from './info/index.js';
