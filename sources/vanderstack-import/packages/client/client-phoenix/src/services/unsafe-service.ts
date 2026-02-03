/**
 * UnsafeService - Exposure Strategy for .unsafe Namespace
 * 
 * This provider implements the ExposureStrategy interface and registers
 * itself with the kernel's exposure registry. FeatureAPIRegistryService
 * queries this strategy to determine which methods to expose to .unsafe.
 * 
 * Design: Pluggable Exposure Architecture
 * - UnsafeService implements ExposureStrategy interface
 * - Registered BEFORE FeatureAPIRegistryService
 * - selectMethods() returns unsatisfied methods for .unsafe exposure
 * - Provides fallback access for methods without grants
 * 
 * @example
 * kernel
 *   .use(UnsafeService)              // Registers UnsafeExposureStrategy
 *   .use(FeatureAPIRegistryService)  // Queries strategies for exposure
 *   .use(ExecProvider)                // Methods go to .unsafe if grants unsatisfied
 *   .unsafe.exec('ls')                // Always accessible via .unsafe
 * 
 * @module
 */

import type { Grant } from '@mset/grants';
import type { Plugin } from '../core/sealed-kernel.js';
import type { HasSession } from '../core/capabilities.js';
import type {
    HasUnsafeExposure,
    HasExposureRegistry,
    ExposureStrategy
} from '../core/exposure-capabilities.js';

// =============================================================================
// UnsafeService Types
// =============================================================================

/**
 * Kernel with unsafe exposure capability and exposure registry.
 */
export type KernelWithUnsafe<G extends Grant> = HasSession<G> & HasUnsafeExposure & HasExposureRegistry;

// =============================================================================
// UnsafeExposureStrategy Implementation
// =============================================================================

/**
 * Check if grants satisfy requirements.
 */
function checkGrantsSatisfied(grants: readonly Grant[], requires: readonly Grant[]): boolean {
    if (requires.length === 0) return true;

    const grantStrings = new Set<string>();
    for (const g of grants) {
        if (typeof g === 'string') {
            grantStrings.add(g);
        } else if (g && typeof g === 'object' && 'type' in g) {
            grantStrings.add((g as { type: string }).type);
        }
    }

    for (const req of requires) {
        const reqStr = typeof req === 'string' ? req :
            (req && typeof req === 'object' && 'type' in req) ? (req as { type: string }).type : '';
        if (!grantStrings.has(reqStr)) {
            return false;
        }
    }
    return true;
}

/**
 * UnsafeExposureStrategy - Exposes unsatisfied methods to .unsafe namespace.
 * 
 * This provides a fallback mechanism for methods that can't be exposed
 * at top-level due to missing grants. All methods are always accessible
 * in the .unsafe namespace for debugging and emergency access.
 */
export const UnsafeExposureStrategy: ExposureStrategy = {
    name: 'UnsafeExposure',
    priority: 100,  // Lower priority - fallback after safe
    namespace: 'unsafe',  // .unsafe namespace

    selectMethods<API extends Record<string, unknown>>(
        api: API,
        grants: readonly Grant[],
        requires: readonly Grant[]
    ): Partial<API> {
        // Expose if grants are NOT satisfied (fallback for unsatisfied)
        // OR always expose to unsafe for complete access
        if (!checkGrantsSatisfied(grants, requires)) {
            return { ...api };  // Expose to .unsafe
        }
        // Even if satisfied, still expose to unsafe for complete access
        return { ...api };
    }
};

// =============================================================================
// UnsafeService Implementation
// =============================================================================

/**
 * UnsafeService - Registers UnsafeExposureStrategy with the kernel.
 * 
 * This provider:
 * 1. Adds HasUnsafeExposure capability marker
 * 2. Creates the .unsafe namespace (initially empty)
 * 3. Creates/updates the exposure registry
 * 4. Registers UnsafeExposureStrategy for FeatureAPIRegistryService to query
 */
export const UnsafeService = {
    name: 'UnsafeService',

    attach<G extends Grant, K extends HasSession<G>>(kernel: K): HasUnsafeExposure & HasExposureRegistry {
        // Get existing strategies or create new array
        const existingStrategies = '__exposureStrategies' in kernel
            ? (kernel as unknown as HasExposureRegistry).__exposureStrategies
            : [];

        // Add UnsafeExposureStrategy if not already registered
        const hasStrategy = existingStrategies.some(s => s.name === UnsafeExposureStrategy.name);
        const strategies = hasStrategy
            ? existingStrategies
            : [...existingStrategies, UnsafeExposureStrategy].sort((a, b) => a.priority - b.priority);

        // Create the unsafe namespace (initially empty, populated by FeatureAPIRegistryService)
        const unsafeNamespace: Record<string, unknown> = {};

        // Return capability marker, namespace, and exposure registry to be merged
        return {
            __hasUnsafeExposure: true as const,
            __hasExposureRegistry: true as const,
            __exposureStrategies: strategies,
            unsafe: unsafeNamespace,
        };
    },
} satisfies {
    name: string;
    attach<G extends Grant, K extends HasSession<G>>(kernel: K): HasUnsafeExposure & HasExposureRegistry
};

// =============================================================================
// Factory Function
// =============================================================================

/**
 * Create a kernel with unsafe exposure capability.
 * 
 * Convenience function for cases where you need to create programmatically.
 */
export function addUnsafeCapability<G extends Grant>(
    kernel: HasSession<G>
): KernelWithUnsafe<G> {
    return UnsafeService.attach(kernel) as unknown as KernelWithUnsafe<G>;
}
