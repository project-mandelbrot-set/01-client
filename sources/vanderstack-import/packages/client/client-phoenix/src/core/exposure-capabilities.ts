/**
 * Exposure Capability Interfaces
 * 
 * These interfaces define capabilities for API exposure mechanisms.
 * They are used by FeatureAPIRegistryService to determine where to expose APIs.
 * 
 * Design: Inverted Control
 * - UnsafeService adds HasUnsafeExposure capability
 * - SafeService adds HasSafeExposure capability
 * - FeatureAPIRegistryService checks for these capabilities and exposes accordingly
 * 
 * @module
 */

import type { Grant } from '@mset/grants';

// =============================================================================
// Feature Registration Types
// =============================================================================

/**
 * A registration in the feature API registry.
 * 
 * Captures metadata about registered feature methods for audit and exposure.
 */
export interface FeatureRegistration {
    /** Provider name (for audit trail and conflict namespacing) */
    readonly providerName: string;

    /** Method name */
    readonly methodName: string;

    /** The actual method implementation */
    readonly method: (...args: unknown[]) => unknown;

    /** Grants required for this method (for grant-gated exposure) */
    readonly requiredGrants?: readonly Grant[];

    /** Timestamp of registration (for audit) */
    readonly registeredAt: number;
}

// =============================================================================
// Exposure Capability Interfaces
// =============================================================================

/**
 * HasUnsafeExposure - Capability indicating kernel can expose to .unsafe namespace.
 * 
 * When a kernel has this capability, FeatureAPIRegistryService will:
 * - Expose all methods to .unsafe namespace (bypassing grant checks)
 * - Expose grant-satisfied methods to top level
 */
export interface HasUnsafeExposure {
    /** Marker for type detection */
    readonly __hasUnsafeExposure: true;

    /** 
     * The .unsafe namespace containing all registered methods.
     * Methods are added here regardless of grant status.
     */
    readonly unsafe: Record<string, unknown>;
}

/**
 * HasSafeExposure - Capability indicating kernel can expose with conflict strategy.
 * 
 * When a kernel has this capability, FeatureAPIRegistryService will:
 * - Use kernel's HasStrategy for conflict resolution
 * - Apply grant-gating to method visibility
 */
export interface HasSafeExposure {
    /** Marker for type detection */
    readonly __hasSafeExposure: true;
}

/**
 * HasFeatureRegistry - Capability indicating kernel has a feature API registry.
 * 
 * When present, use() calls for FeatureProviders are intercepted and
 * methods are registered (and optionally exposed based on other capabilities).
 */
export interface HasFeatureRegistry {
    /** Marker for type detection */
    readonly __hasFeatureRegistry: true;

    /** 
     * Readonly access to registered features (for audit).
     */
    readonly __registry: readonly FeatureRegistration[];
}

// =============================================================================
// Type Guards
// =============================================================================

/**
 * Check if kernel has unsafe exposure capability.
 */
export function hasUnsafeExposure(kernel: unknown): kernel is HasUnsafeExposure {
    return (
        typeof kernel === 'object' &&
        kernel !== null &&
        '__hasUnsafeExposure' in kernel &&
        (kernel as HasUnsafeExposure).__hasUnsafeExposure === true
    );
}

/**
 * Check if kernel has safe exposure capability.
 */
export function hasSafeExposure(kernel: unknown): kernel is HasSafeExposure {
    return (
        typeof kernel === 'object' &&
        kernel !== null &&
        '__hasSafeExposure' in kernel &&
        (kernel as HasSafeExposure).__hasSafeExposure === true
    );
}

/**
 * Check if kernel has feature registry capability.
 */
export function hasFeatureRegistry(kernel: unknown): kernel is HasFeatureRegistry {
    return (
        typeof kernel === 'object' &&
        kernel !== null &&
        '__hasFeatureRegistry' in kernel &&
        (kernel as HasFeatureRegistry).__hasFeatureRegistry === true
    );
}

// =============================================================================
// Conflict Resolution Types
// =============================================================================

/**
 * Strategy for resolving method name conflicts in the registry.
 */
export type RegistryConflictStrategy =
    | 'error'      // Throw on conflict (default without SafeService)
    | 'namespace'  // Auto-namespace: providerName.methodName
    | 'replace'    // Last provider wins
    | 'skip';      // First provider wins

/**
 * Conflict resolution result.
 */
export interface ConflictResolution {
    /** Final method name (may be namespaced) */
    readonly finalName: string;

    /** Was the method namespaced due to conflict? */
    readonly wasNamespaced: boolean;

    /** Provider that "won" if there was a conflict */
    readonly winningProvider?: string;
}

// =============================================================================
// Pluggable Exposure Strategy Interface
// =============================================================================

/**
 * ExposureStrategy - Interface for pluggable method exposure.
 * 
 * Safe/Unsafe providers implement this interface.
 * Developers can create custom implementations for custom exposure logic.
 * 
 * @example
 * const CustomExposure: ExposureStrategy = {
 *     name: 'CustomExposure',
 *     namespace: 'custom',
 *     priority: 50,
 *     selectMethods(api, grants, requires) {
 *         // Custom logic for what to expose
 *         return customFilter(api);
 *     }
 * };
 */
export interface ExposureStrategy<G extends Grant = Grant> {
    /**
     * Unique name for this strategy (for debugging/audit).
     */
    readonly name: string;

    /**
     * Priority order for exposure (lower = earlier).
     * SafeService: 0 (first), UnsafeService: 100 (fallback)
     */
    readonly priority: number;

    /**
     * Target namespace for exposed methods.
     * - null = top-level (public API)
     * - 'unsafe' = .unsafe namespace
     * - 'custom' = .custom namespace (developer-defined)
     */
    readonly namespace: string | null;

    /**
     * Determine which methods from an API should be exposed by this strategy.
     * 
     * @param api The accumulated API from feature plugin
     * @param grants Current grants available in session
     * @param requires Grant requirements for the API
     * @returns Record of methods to expose, or empty object if none
     */
    selectMethods<API extends Record<string, unknown>>(
        api: API,
        grants: readonly Grant[],
        requires: readonly Grant[]
    ): Partial<API>;
}

/**
 * HasExposureRegistry - Capability for registering exposure strategies.
 * 
 * Kernels with this capability can have exposure strategies registered.
 * FeatureAPIRegistryService queries these strategies when exposing methods.
 */
export interface HasExposureRegistry {
    /** Marker for type detection */
    readonly __hasExposureRegistry: true;

    /**
     * Registered exposure strategies, sorted by priority.
     */
    readonly __exposureStrategies: readonly ExposureStrategy[];
}

/**
 * Check if kernel has exposure registry capability.
 */
export function hasExposureRegistry(kernel: unknown): kernel is HasExposureRegistry {
    return (
        typeof kernel === 'object' &&
        kernel !== null &&
        '__hasExposureRegistry' in kernel &&
        (kernel as HasExposureRegistry).__hasExposureRegistry === true
    );
}
