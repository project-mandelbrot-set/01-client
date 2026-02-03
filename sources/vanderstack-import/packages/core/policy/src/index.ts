/**
 * @mset/policy - Authorization Policy Service
 * 
 * Implements the "Boarding Pass" pattern for authorization.
 * - PermissivePolicyService: Allows everything (homelab mode)
 * - DenyAllPolicyService: Blocks everything (lockdown mode)
 */

// Types
export type {
    IPolicyService,
    PolicyDecision,
    PolicySession,
    Requirement,
    AuthorizationGrant,
} from './types.js';

// Implementations
export { PermissivePolicyService } from './permissive.js';
export { DenyAllPolicyService } from './deny-all.js';

// Default policy
export {
    getDefaultPolicyService,
    setDefaultPolicyService,
    resetDefaultPolicyService,
} from './default.js';
