/**
 * GuardService - Centralized Runtime Validation
 * 
 * Provides centralized runtime grant validation so individual plugins
 * don't need to implement defensive checks. This service handles runtime
 * validation in one place, complementing compile-time `Gated<>` patterns.
 * 
 * Use cases:
 * - Defense-in-depth runtime checks
 * - Dynamic grants that can't be verified at compile time
 * - User input-driven grant requirements
 * 
 * @example
 * ```typescript
 * // Runtime narrowing
 * const realChain = chain.requireCapability('mode:real');
 * realChain.exec('uptime');  // Type: SessionKernel<G & CapGrant<'mode:real'>>
 * 
 * // Conditional checks
 * if (chain.guardHasCapability('mode:real')) {
 *     // Safe to use real mode operations
 * }
 * ```
 * 
 * @see {@link Gated} for compile-time safe method gating
 */

import type { Grant, CapGrant, SecGrant } from '@mset/grants';
import type { SessionKernel, CoreService } from '../../core/kernel-exports.js';

// =============================================================================
// GuardService API
// =============================================================================

/**
 * API exposed by GuardService.
 */
export interface GuardAPI<G extends Grant> {
    /**
     * Require a specific capability, throwing if not present.
     * 
     * Returns the same kernel with a narrowed type that includes
     * the required capability grant.
     * 
     * @param capability - The capability string to require (e.g., 'mode:real')
     * @returns Same kernel with narrowed type G & CapGrant<C>
     * @throws Error if capability is not present
     * 
     * @example
     * const realChain = chain.requireCapability('mode:real');
     * // Type: SessionKernel<G & CapGrant<'mode:real'>>
     */
    requireCapability<C extends string>(capability: C): SessionKernel<G & CapGrant<C>> & GuardAPI<G & CapGrant<C>>;

    /**
     * Require a specific secret grant, throwing if not present.
     * 
     * @param secret - The secret name to require (e.g., 'SSH_KEY')
     * @returns Same kernel with narrowed type G & SecGrant<S>
     * @throws Error if secret grant is not present
     */
    requireSecret<S extends string>(secret: S): SessionKernel<G & SecGrant<S>> & GuardAPI<G & SecGrant<S>>;

    /**
     * Check if a capability exists in the current session.
     * 
     * @param capability - The capability to check
     * @returns true if capability exists
     * 
     * @example
     * if (chain.guardHasCapability('mode:real')) {
     *     // Can use real mode operations
     * }
     */
    guardHasCapability(capability: string): boolean;

    /**
     * Check if a secret grant exists in the current session.
     * 
     * @param secret - The secret name to check
     * @returns true if secret grant exists
     */
    guardHasSecret(secret: string): boolean;

    /**
     * Assert a capability exists without type narrowing.
     * 
     * Throws if capability is missing but doesn't affect types.
     * Use when you want runtime validation without type changes.
     * 
     * @param capability - The capability to assert
     * @param message - Optional custom error message
     * @throws Error if capability is not present
     */
    assertCapability(capability: string, message?: string): void;
}

// =============================================================================
// GuardService Implementation
// =============================================================================

/**
 * Create GuardService API from SessionKernel.
 * 
 * Uses 'this' pattern for dynamic session access - methods read session
 * from the current kernel at call time, not attachment time.
 * This enables correct behavior after claim() or ssh() via prototype inheritance.
 */
function createGuardAPI<G extends Grant>(_kernel: SessionKernel<G>): GuardAPI<G> {
    const api: GuardAPI<G> = {
        requireCapability<C extends string>(this: SessionKernel<G>, capability: C): SessionKernel<G & CapGrant<C>> & GuardAPI<G & CapGrant<C>> {
            const session = this.getSession();
            if (!session.hasCapability(capability)) {
                throw new Error(
                    `Required capability not present: ${capability}. ` +
                    `Available capabilities: ${session.capabilities.join(', ')}`
                );
            }
            // Return same kernel with narrowed type
            // Safe because we verified the capability exists
            return this as unknown as SessionKernel<G & CapGrant<C>> & GuardAPI<G & CapGrant<C>>;
        },

        requireSecret<S extends string>(this: SessionKernel<G>, secret: S): SessionKernel<G & SecGrant<S>> & GuardAPI<G & SecGrant<S>> {
            const session = this.getSession();
            const secrets = session.secrets;
            if (!secrets.includes(secret)) {
                throw new Error(
                    `Required secret grant not present: ${secret}. ` +
                    `Available secrets: ${secrets.join(', ')}`
                );
            }
            return this as unknown as SessionKernel<G & SecGrant<S>> & GuardAPI<G & SecGrant<S>>;
        },

        guardHasCapability(this: SessionKernel<G>, capability: string): boolean {
            const session = this.getSession();
            return session.hasCapability(capability);
        },

        guardHasSecret(this: SessionKernel<G>, secret: string): boolean {
            const session = this.getSession();
            return session.secrets.includes(secret);
        },

        assertCapability(this: SessionKernel<G>, capability: string, message?: string): void {
            const session = this.getSession();
            if (!session.hasCapability(capability)) {
                throw new Error(
                    message || `Assertion failed: capability not present: ${capability}`
                );
            }
        },
    };

    return api;
}

// =============================================================================
// GuardService Export
// =============================================================================

/**
 * GuardService - centralized runtime grant validation.
 * 
 * Domain: 'core' - foundational cross-cutting service.
 */
export const GuardService: CoreService<GuardAPI<Grant>> = {
    domain: 'core',
    name: 'GuardService',

    getAPIShape(): GuardAPI<Grant> {
        return {
            requireCapability: (() => ({} as unknown)) as GuardAPI<Grant>['requireCapability'],
            requireSecret: (() => ({} as unknown)) as GuardAPI<Grant>['requireSecret'],
            guardHasCapability: () => false,
            guardHasSecret: () => false,
            assertCapability: () => { },
        };
    },

    attach(kernel: SessionKernel<Grant>): GuardAPI<Grant> {
        return createGuardAPI(kernel);
    },
};

export default GuardService;
