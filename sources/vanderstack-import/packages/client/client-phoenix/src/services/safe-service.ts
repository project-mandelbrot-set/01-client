/**
 * SafeService - Exposure Strategy for Grant-Gated Top-Level API
 * 
 * This provider implements the ExposureStrategy interface and registers
 * itself with the kernel's exposure registry. FeatureAPIRegistryService
 * queries this strategy to determine which methods to expose at top-level.
 * 
 * Design: Pluggable Exposure Architecture
 * - SafeService implements ExposureStrategy interface
 * - Registered BEFORE FeatureAPIRegistryService
 * - selectMethods() returns satisfied methods for top-level exposure
 * - FeatureAPIRegistryService queries all registered strategies
 * 
 * @example
 * kernel
 *   .use(SafeService)                // Registers SafeExposureStrategy
 *   .use(FeatureAPIRegistryService)  // Queries strategies for exposure
 *   .use(ExecProvider)                // Methods exposed if grants satisfied
 * 
 * @module
 */

import type { Grant, Has } from '@mset/grants';
import type { Plugin } from '../core/sealed-kernel.js';
import type { HasSession } from '../core/capabilities.js';
import type {
    HasSafeExposure,
    HasExposureRegistry,
    ExposureStrategy
} from '../core/exposure-capabilities.js';

// =============================================================================
// SafeService Types
// =============================================================================

/**
 * Kernel with safe exposure capability and exposure registry.
 */
export type KernelWithSafe<G extends Grant> = HasSession<G> & HasSafeExposure & HasExposureRegistry;

// =============================================================================
// SafeExposureStrategy Implementation
// =============================================================================

/**
 * Check if grants satisfy requirements.
 * Uses string comparison for runtime check (type-level is Has<G, Req>).
 * 
 * Grants are stored as: { [Symbol.for('__cap')]: 'admin' }
 * Requires are strings like: 'cap:admin'
 */
function checkGrantsSatisfied(grants: readonly Grant[], requires: readonly Grant[]): boolean {
    if (requires.length === 0) return true;

    // Build a set of available grants in "prefix:value" format
    const availableGrants = new Set<string>();

    // Symbol keys for grant types
    const capSym = Symbol.for('__cap');
    const secSym = Symbol.for('__sec');
    const platSym = Symbol.for('__plat');
    const topoSym = Symbol.for('__topo');
    const stateSym = Symbol.for('__state');
    const resourceSym = Symbol.for('__resource');
    const envSym = Symbol.for('__env');
    const netSym = Symbol.for('__net');

    for (const g of grants) {
        if (typeof g === 'string') {
            availableGrants.add(g);
        } else if (g && typeof g === 'object') {
            // Check for grant objects using Symbol keys
            const gAny = g as Record<symbol, unknown>;
            if (gAny[capSym]) availableGrants.add(`cap:${gAny[capSym]}`);
            if (gAny[secSym]) availableGrants.add(`sec:${gAny[secSym]}`);
            if (gAny[platSym]) availableGrants.add(`plat:${gAny[platSym]}`);
            if (gAny[topoSym]) availableGrants.add(`topo:${gAny[topoSym]}`);
            if (gAny[stateSym]) availableGrants.add(`state:${gAny[stateSym]}`);
            if (gAny[resourceSym]) availableGrants.add(`resource:${gAny[resourceSym]}`);
            if (gAny[envSym]) availableGrants.add(`env:${gAny[envSym]}`);
            if (gAny[netSym]) availableGrants.add(`net:${gAny[netSym]}`);
        }
    }

    // Check each requirement
    for (const req of requires) {
        const reqStr = typeof req === 'string' ? req : '';
        if (!reqStr || !availableGrants.has(reqStr)) {
            return false;
        }
    }
    return true;
}

/**
 * SafeExposureStrategy - Marks methods for top-level exposure.
 * 
 * This is the "compliance gate" marker. When this strategy is registered,
 * FeatureAPIRegistryService exposes grant-satisfied methods at top-level.
 * 
 * Note: Grant checking is done by the registry, not by this strategy.
 * The strategy's role is to indicate WHERE to expose (namespace: null = top-level).
 */
export const SafeExposureStrategy: ExposureStrategy = {
    name: 'SafeExposure',
    priority: 0,  // First priority - safe exposure comes first
    namespace: null,  // Top-level (public API)

    selectMethods<API extends Record<string, unknown>>(
        api: API,
        grants: readonly Grant[],
        requires: readonly Grant[]
    ): Partial<API> {
        // Only expose methods at top-level if grant requirements are satisfied
        if (checkGrantsSatisfied(grants, requires)) {
            return { ...api };
        }
        // Requirements not satisfied - don't expose at top-level
        return {};
    }
};

// =============================================================================
// SafeService Implementation
// =============================================================================

/**
 * SafeService - Registers SafeExposureStrategy with the kernel.
 * 
 * This provider:
 * 1. Adds HasSafeExposure capability marker
 * 2. Creates/updates the exposure registry
 * 3. Registers SafeExposureStrategy for FeatureAPIRegistryService to query
 */
export const SafeService = {
    name: 'SafeService',

    attach<G extends Grant, K extends HasSession<G>>(kernel: K): HasSafeExposure & HasExposureRegistry {
        // Get existing strategies or create new array
        const existingStrategies = '__exposureStrategies' in kernel
            ? (kernel as unknown as HasExposureRegistry).__exposureStrategies
            : [];

        // Add SafeExposureStrategy if not already registered
        const hasStrategy = existingStrategies.some(s => s.name === SafeExposureStrategy.name);
        const strategies = hasStrategy
            ? existingStrategies
            : [...existingStrategies, SafeExposureStrategy].sort((a, b) => a.priority - b.priority);

        // Return capability marker and exposure registry to be merged
        return {
            __hasSafeExposure: true as const,
            __hasExposureRegistry: true as const,
            __exposureStrategies: strategies,
        };
    },
} satisfies {
    name: string;
    attach<G extends Grant, K extends HasSession<G>>(kernel: K): HasSafeExposure & HasExposureRegistry
};

// =============================================================================
// Factory Function
// =============================================================================

/**
 * Create a kernel with safe exposure capability.
 * 
 * Convenience function for cases where you need to create programmatically.
 */
export function addSafeCapability<G extends Grant>(
    kernel: HasSession<G>
): KernelWithSafe<G> {
    return SafeService.attach(kernel) as unknown as KernelWithSafe<G>;
}
