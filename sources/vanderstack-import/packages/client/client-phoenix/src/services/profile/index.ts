/**
 * ProfileService - Type-Safe Batch Service Attachment
 * 
 * A profile is a collection of services that can be attached in one call.
 * This service adds `useProfile()` for ergonomic batch attachment while
 * preserving full type safety.
 * 
 * Domain: 'core' - foundational service for all domains.
 * 
 * @example
 * // Define a profile
 * const AdminProfile = [ClaimService, ExecService, NavigationService] as const;
 * 
 * // Apply with full type safety
 * const chain = mset().useProfile(AdminProfile);
 * // Type: ChainWithSession<G> & ClaimAPI<G> & ExecAPI<G> & NavigationAPI<G>
 */

import type { Grant } from '@mset/grants';
import type { SessionKernel, SessionPlugin, CoreService, ChainProjection } from '../../core/kernel-exports.js';
import { isFeaturePlugin } from '../../core/sealed-kernel.js';

// =============================================================================
// Type Helpers
// =============================================================================

/**
 * Extract the API type from a SessionPlugin.
 * 
 * @example
 * type API = ProviderAPI<typeof ClaimService>; // ClaimAPI<Grant>
 */
type ProviderAPI<P> = P extends SessionPlugin<Grant, infer API> ? API : unknown;

/**
 * Recursively merge all plugin APIs from a tuple.
 */
export type MergeProfileAPIs<Profile extends readonly (SessionPlugin<Grant, unknown> | ChainProjection<any, any>)[]> =
    Profile extends readonly [infer First, ...infer Rest]
    ? First extends SessionPlugin<Grant, infer API>
    ? Rest extends readonly (SessionPlugin<Grant, unknown> | ChainProjection<any, any>)[]
    ? API & MergeProfileAPIs<Rest>
    : API
    : Rest extends readonly (SessionPlugin<Grant, unknown> | ChainProjection<any, any>)[]
    ? MergeProfileAPIs<Rest>
    : unknown
    : unknown;

// =============================================================================
// ProfileService API
// =============================================================================

/**
 * API exposed by ProfileService.
 * 
 * Provides the `useProfile()` method for batch service attachment.
 */
export interface ProfileAPI<G extends Grant> {
    /**
     * Apply a profile (collection of services) to this chain.
     * 
     * The resulting kernel has all service APIs merged with full type safety.
     * Profile must be defined with `as const` to preserve tuple types.
     * 
     * @param profile - Readonly tuple of services
     * @returns SessionKernel with all service APIs merged
     * 
     * @example
     * const AdminProfile = [ClaimService, ExecService] as const;
     * const chain = mset().useProfile(AdminProfile);
     * chain.claim(...);  // From ClaimService
     * chain.exec(...);   // From ExecService
     */
    useProfile<P extends readonly (SessionPlugin<G, unknown> | ChainProjection<any, any>)[]>(
        profile: P
    ): SessionKernel<G> & MergeProfileAPIs<P>;
}

// =============================================================================
// ProfileService Factory
// =============================================================================

/**
 * Create ProfileService API from SessionKernel.
 */
function createProfileAPI<G extends Grant>(kernel: SessionKernel<G>): ProfileAPI<G> {
    return {
        useProfile<P extends readonly (SessionPlugin<G, unknown> | ChainProjection<any, any>)[]>(
            profile: P
        ): SessionKernel<G> & MergeProfileAPIs<P> {
            // Apply each service in sequence
            let result: SessionKernel<G> = kernel;
            for (const provider of profile) {
                if (isFeaturePlugin(provider)) {
                    result = result.use(provider as SessionPlugin<G, unknown>) as SessionKernel<G>;
                } else {
                    // Projection - use evolve
                    result = (result as any).evolve(provider);
                }
            }
            // SAFE CAST: Type is computed at compile time via MergeProfileAPIs<P>
            return result as SessionKernel<G> & MergeProfileAPIs<P>;
        },
    };
}

// =============================================================================
// ProfileService Export
// =============================================================================

/**
 * ProfileService - provides `useProfile()` for batch service attachment.
 * 
 * Domain: 'core' - foundational service for all domains.
 * Auto-used by mset() factory.
 */
export const ProfileService: CoreService<ProfileAPI<Grant>> = {
    domain: 'core',
    name: 'ProfileService',

    getAPIShape(): ProfileAPI<Grant> {
        // Stub for introspection
        return {
            useProfile: (() => ({} as SessionKernel<Grant>)) as ProfileAPI<Grant>['useProfile'],
        };
    },

    attach(kernel: SessionKernel<Grant>): ProfileAPI<Grant> {
        return createProfileAPI(kernel);
    },
};

export default ProfileService;
