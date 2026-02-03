/**
 * Grant Introspection - Extract values from grant objects
 * 
 * These helpers allow runtime inspection of grants to determine
 * what capabilities, topology, etc. are present on a session.
 */

import type { Grant } from '../types.js';

// Brand symbols used for identifying grant types
const CAP_SYMBOL = Symbol.for('__cap');
const SEC_SYMBOL = Symbol.for('__sec');
const PLAT_SYMBOL = Symbol.for('__plat');
const TOPO_SYMBOL = Symbol.for('__topo');
const STATE_SYMBOL = Symbol.for('__state');
const RESOURCE_SYMBOL = Symbol.for('__resource');
const ENV_SYMBOL = Symbol.for('__env');
const NET_SYMBOL = Symbol.for('__net');

/**
 * Check if a grant is a capability grant
 */
export function isCapGrant(grant: Grant): boolean {
    return CAP_SYMBOL in (grant as object);
}

/**
 * Check if a grant is a secret grant
 */
export function isSecGrant(grant: Grant): boolean {
    return SEC_SYMBOL in (grant as object);
}

/**
 * Check if a grant is a platform grant
 */
export function isPlatGrant(grant: Grant): boolean {
    return PLAT_SYMBOL in (grant as object);
}

/**
 * Check if a grant is a topology grant
 */
export function isTopoGrant(grant: Grant): boolean {
    return TOPO_SYMBOL in (grant as object);
}

/**
 * Check if a grant is a state grant
 */
export function isStateGrant(grant: Grant): boolean {
    return STATE_SYMBOL in (grant as object);
}

/**
 * Check if a grant is a resource grant
 */
export function isResourceGrant(grant: Grant): boolean {
    return RESOURCE_SYMBOL in (grant as object);
}

/**
 * Check if a grant is an environment grant
 */
export function isEnvGrant(grant: Grant): boolean {
    return ENV_SYMBOL in (grant as object);
}

/**
 * Check if a grant is a network grant
 */
export function isNetGrant(grant: Grant): boolean {
    return NET_SYMBOL in (grant as object);
}

/**
 * Get the value of a capability grant
 */
export function getCapValue(grant: Grant): string | undefined {
    const obj = grant as Record<symbol, string>;
    return obj[CAP_SYMBOL];
}

/**
 * Get the value of a secret grant
 */
export function getSecValue(grant: Grant): string | undefined {
    const obj = grant as Record<symbol, string>;
    return obj[SEC_SYMBOL];
}

/**
 * Get the value of a platform grant
 */
export function getPlatValue(grant: Grant): string | undefined {
    const obj = grant as Record<symbol, string>;
    return obj[PLAT_SYMBOL];
}

/**
 * Get the value of a topology grant
 */
export function getTopoValue(grant: Grant): string | undefined {
    const obj = grant as Record<symbol, string>;
    return obj[TOPO_SYMBOL];
}

/**
 * Get the value of a state grant
 */
export function getStateValue(grant: Grant): string | undefined {
    const obj = grant as Record<symbol, string>;
    return obj[STATE_SYMBOL];
}

/**
 * Get the value of a resource grant
 */
export function getResourceValue(grant: Grant): string | undefined {
    const obj = grant as Record<symbol, string>;
    return obj[RESOURCE_SYMBOL];
}

/**
 * Get the value of an environment grant
 */
export function getEnvValue(grant: Grant): string | undefined {
    const obj = grant as Record<symbol, string>;
    return obj[ENV_SYMBOL];
}

/**
 * Get the value of a network grant
 */
export function getNetValue(grant: Grant): string | undefined {
    const obj = grant as Record<symbol, string>;
    return obj[NET_SYMBOL];
}

// =============================================================================
// High-Level Introspection
// =============================================================================

/**
 * Extract all topology locations from a list of grants
 * Returns the path through the infrastructure graph
 * 
 * @example
 * getTopologyPath(session.grants)
 * // ['jump-host', 'prod-web-1', 'docker:app']
 */
export function getTopologyPath(grants: readonly Grant[]): string[] {
    return grants
        .filter(isTopoGrant)
        .map(g => getTopoValue(g))
        .filter((v): v is string => v !== undefined);
}

/**
 * Check if session is at a specific location
 * 
 * @example
 * isAtLocation(session.grants, 'prod-web-1') // true
 */
export function isAtLocation(grants: readonly Grant[], location: string): boolean {
    return getTopologyPath(grants).includes(location);
}

/**
 * Get all capability values from grants
 */
export function getCapabilities(grants: readonly Grant[]): string[] {
    return grants
        .filter(isCapGrant)
        .map(g => getCapValue(g))
        .filter((v): v is string => v !== undefined);
}

/**
 * Get all secret names from grants
 */
export function getSecrets(grants: readonly Grant[]): string[] {
    return grants
        .filter(isSecGrant)
        .map(g => getSecValue(g))
        .filter((v): v is string => v !== undefined);
}

/**
 * Get all platform values from grants
 */
export function getPlatforms(grants: readonly Grant[]): string[] {
    return grants
        .filter(isPlatGrant)
        .map(g => getPlatValue(g))
        .filter((v): v is string => v !== undefined);
}

/**
 * Get all resource values from grants
 */
export function getResources(grants: readonly Grant[]): string[] {
    return grants
        .filter(isResourceGrant)
        .map(g => getResourceValue(g))
        .filter((v): v is string => v !== undefined);
}

/**
 * Get all state keys from grants
 */
export function getStateKeys(grants: readonly Grant[]): string[] {
    return grants
        .filter(isStateGrant)
        .map(g => getStateValue(g))
        .filter((v): v is string => v !== undefined);
}

/**
 * Get all environment values from grants
 * 
 * @example
 * getEnvironments(session.grants)
 * // ['production'] or ['staging']
 */
export function getEnvironments(grants: readonly Grant[]): string[] {
    return grants
        .filter(isEnvGrant)
        .map(g => getEnvValue(g))
        .filter((v): v is string => v !== undefined);
}

/**
 * Get all network requirements from grants
 * 
 * @example
 * getNetworkRequirements(session.grants)
 * // ['direct-ssh', 'reliable-transfer']
 */
export function getNetworkRequirements(grants: readonly Grant[]): string[] {
    return grants
        .filter(isNetGrant)
        .map(g => getNetValue(g))
        .filter((v): v is string => v !== undefined);
}

// =============================================================================
// Grant Validation Helpers
// =============================================================================

/**
 * Convert a grant to a human-readable string for error messages
 * 
 * @example
 * grantToString(capGrant('execute')) // "capGrant('execute')"
 * grantToString(secGrant('SSH_KEY')) // "secGrant('SSH_KEY')"
 */
export function grantToString(grant: Grant): string {
    if (isCapGrant(grant)) return `capGrant('${getCapValue(grant)}')`;
    if (isSecGrant(grant)) return `secGrant('${getSecValue(grant)}')`;
    if (isPlatGrant(grant)) return `platGrant('${getPlatValue(grant)}')`;
    if (isTopoGrant(grant)) return `topoGrant('${getTopoValue(grant)}')`;
    if (isStateGrant(grant)) return `stateGrant('${getStateValue(grant)}')`;
    if (isResourceGrant(grant)) return `resourceGrant('${getResourceValue(grant)}')`;
    if (isEnvGrant(grant)) return `envGrant('${getEnvValue(grant)}')`;
    if (isNetGrant(grant)) return `netGrant('${getNetValue(grant)}')`;
    return 'unknownGrant()';
}

/**
 * Check if a specific grant exists in a list of grants
 * 
 * @example
 * hasGrantIn(capGrant('execute'), session.grants) // true if execute capability exists
 */
export function hasGrantIn(required: Grant, grants: readonly Grant[]): boolean {
    if (isCapGrant(required)) {
        const value = getCapValue(required);
        const capabilities = getCapabilities(grants);

        // Special case: capGrant('mock') implicitly satisfies capGrant('execute')
        // This allows tests to use providers that require execute without actually executing
        if (value === 'execute' && capabilities.includes('mock')) {
            return true;
        }

        return capabilities.includes(value!);
    }
    if (isSecGrant(required)) {
        const value = getSecValue(required);
        return getSecrets(grants).includes(value!);
    }
    if (isPlatGrant(required)) {
        const value = getPlatValue(required);
        return getPlatforms(grants).includes(value!);
    }
    if (isTopoGrant(required)) {
        const value = getTopoValue(required);
        return getTopologyPath(grants).includes(value!);
    }
    if (isResourceGrant(required)) {
        const value = getResourceValue(required);
        return getResources(grants).includes(value!);
    }
    if (isStateGrant(required)) {
        const value = getStateValue(required);
        return getStateKeys(grants).includes(value!);
    }
    if (isEnvGrant(required)) {
        const value = getEnvValue(required);
        return getEnvironments(grants).includes(value!);
    }
    if (isNetGrant(required)) {
        const value = getNetValue(required);
        return getNetworkRequirements(grants).includes(value!);
    }
    return false;
}

/**
 * Find all missing grants from a list of required grants
 * 
 * @example
 * const missing = getMissingGrants(
 *   [capGrant('execute'), secGrant('SSH_KEY')],
 *   session.grants
 * );
 * // Returns [secGrant('SSH_KEY')] if SSH_KEY is missing
 */
export function getMissingGrants(required: readonly Grant[], available: readonly Grant[]): Grant[] {
    return required.filter(req => !hasGrantIn(req, available));
}

