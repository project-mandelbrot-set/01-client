/**
 * Standard Profiles
 * 
 * Pre-defined collections of providers for common use cases.
 * Use with kernel.useProfile() for type-safe batch attachment.
 * 
 * @example
 * import { mset, DevProfile } from '@mset/client-phoenix';
 * 
 * const chain = mset()
 *     .ssh('host')
 *     .use(DevProfile);
 */

import { ClaimService } from '../services/claim/index.js';
import { SessionFacade } from '../services/session/index.js';
import { ProfileService } from '../services/profile/index.js';
import { ExecService } from '../services/exec/index.js';
import { NavigationService } from '../services/navigation/index.js';
import { ModeService } from '../services/mode/index.js';
import { AuditService } from '../services/audit-service.js';

// =============================================================================
// Standard Profiles
// =============================================================================

/**
 * Minimal Profile - Core functionality only.
 * 
 * Use when you need the lightest possible setup.
 * Includes: getSession, claim, useProfile
 */
export const MinimalProfile = [
    SessionFacade,
    ClaimService,
    ProfileService,
] as const;

/**
 * Developer Profile - Full development experience.
 * 
 * Includes everything needed for typical development workflows:
 * - Grant claiming (validateClaim, validateClaimMany, claim)
 * - Profile management (useProfile)
 * - Command execution (exec, execScript)
 * - Navigation (ssh, pct, docker)
 * - Mode transitions (setMode, promoteTo, demoteTo)
 */
export const DevProfile = [
    SessionFacade,
    ClaimService,
    ProfileService,
    ExecService,
    NavigationService,
    ModeService,
] as const;

/**
 * Production Profile - Full features with auditing.
 * 
 * Everything from DevProfile plus:
 * - Audit trail capture
 * 
 * Use for deployments and production operations.
 */
export const ProdProfile = [
    SessionFacade,
    ClaimService,
    ProfileService,
    ExecService,
    NavigationService,
    ModeService,
    AuditService,
] as const;

/**
 * Navigation Profile - SSH navigation only.
 * 
 * Lightweight profile for when you only need navigation.
 * Re-attach after fork() to continue navigating.
 */
export const NavigationProfile = [
    NavigationService,
    ExecService,
] as const;

// =============================================================================
// Profile Types
// =============================================================================

export type MinimalProfileType = typeof MinimalProfile;
export type DevProfileType = typeof DevProfile;
export type ProdProfileType = typeof ProdProfile;
export type NavigationProfileType = typeof NavigationProfile;
