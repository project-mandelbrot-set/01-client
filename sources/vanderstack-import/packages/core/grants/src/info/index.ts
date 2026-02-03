/**
 * @mset/grants/info - Grant Introspection
 * 
 * Runtime analysis of grants. Works with grants to provide type checkers
 * and value extractors.
 * 
 * @example
 * import { getTopologyPath, isAtLocation } from '@mset/grants/info';
 */

export {
    // Type checkers
    isCapGrant,
    isSecGrant,
    isPlatGrant,
    isTopoGrant,
    isStateGrant,
    isResourceGrant,
    isEnvGrant,
    isNetGrant,
    // Value extractors
    getCapValue,
    getSecValue,
    getPlatValue,
    getTopoValue,
    getStateValue,
    getResourceValue,
    getEnvValue,
    getNetValue,
    // High-level helpers
    getTopologyPath,
    isAtLocation,
    getCapabilities,
    getSecrets,
    getPlatforms,
    getResources,
    getStateKeys,
    getEnvironments,
    getNetworkRequirements,
    // Grant validation helpers
    grantToString,
    hasGrantIn,
    getMissingGrants,
} from './introspection.js';
