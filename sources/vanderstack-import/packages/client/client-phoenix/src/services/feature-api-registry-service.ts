/**
 * FeatureAPIRegistryService - Orchestrates Feature Registration and Exposure
 * 
 * This provider is the heart of the Feature API Registry architecture.
 * It intercepts use() calls for FeatureProviders and:
 * 1. Registers methods in an internal registry
 * 2. Exposes methods based on available capabilities (HasUnsafeExposure, HasSafeExposure)
 * 
 * Design: Inverted Control
 * - UnsafeService/SafeService are registered BEFORE this provider
 * - They grant "permission" about where methods can be exposed
 * - This provider checks those capabilities and orchestrates exposure
 * 
 * @example
 * // No exposure capabilities - methods are registered but not exposed
 * kernel.use(FeatureAPIRegistryService).use(ExecProvider);
 * // exec() is NOT callable
 * 
 * @example
 * // With unsafe capability
 * kernel.use(UnsafeService).use(FeatureAPIRegistryService).use(ExecProvider);
 * // exec() IS callable (grant-satisfied goes to top level, all go to .unsafe)
 * 
 * @example
 * // With both capabilities
 * kernel.use(UnsafeService).use(SafeService).use(FeatureAPIRegistryService).use(ExecProvider);
 * // Full exposure with conflict resolution via strategy
 * 
 * @module
 */

import type { Grant, Has, SplitAPI } from '@mset/grants';
import type { Plugin, KernelMeta } from '../core/sealed-kernel.js';
import { isFeaturePlugin } from '../core/sealed-kernel.js';
import type { HasSession, HasStrategy, HasUse } from '../core/capabilities.js';
import type {
    HasUnsafeExposure,
    HasSafeExposure,
    HasFeatureRegistry,
    HasExposureRegistry,
    FeatureRegistration,
    RegistryConflictStrategy,
    ExposureStrategy,
} from '../core/exposure-capabilities.js';
import { hasUnsafeExposure, hasSafeExposure, hasExposureRegistry } from '../core/exposure-capabilities.js';

// =============================================================================
// Grant-Aware Plugin
// =============================================================================

/**
 * GrantAwarePlugin - A Plugin that declares grant requirements.
 * 
 * The API returned by attach() should use Gated<G, Req, Method> for methods
 * that require specific grants. This enables compile-time visibility gating.
 * 
 * @template API - The API shape (may be parameterized by G)
 * @template Req - The grant requirements for this plugin
 */
export interface GrantAwarePlugin<API, Req extends Grant = never> {
    readonly name: string;
    /** Grant requirements for this plugin */
    readonly requires?: Req;
    /** Attach to a registry kernel and return the API */
    attach(kernel: RegistryKernel<Grant>): API;
    /** Optional: Get the API shape for introspection */
    getAPIShape?(): API;
}

/**
 * Type guard to check if a plugin has grant requirements.
 */
export function isGrantAwarePlugin<API>(
    provider: Plugin<unknown, API> | GrantAwarePlugin<API, Grant>
): provider is GrantAwarePlugin<API, Grant> {
    return 'requires' in provider && provider.requires !== undefined;
}

/**
 * Get the required grants from a provider (type-safe).
 * Returns undefined if the provider doesn't declare requirements.
 */
export function getPluginRequires(
    provider: Plugin<unknown, unknown> | GrantAwarePlugin<unknown, Grant>
): readonly Grant[] | undefined {
    if (isGrantAwarePlugin(provider)) {
        const req = provider.requires;
        if (req === undefined) return undefined;
        // Handle both single grant and array of grants
        if (Array.isArray(req)) {
            return req as readonly Grant[];
        }
        // Single grant - wrap in array
        return [req] as readonly Grant[];
    }
    return undefined;
}

/**
 * Get the required grants as string representations for runtime checking.
 * Used by checkGrantsSatisfied which needs string-based comparison.
 */
export function getPluginRequiresAsStrings(
    provider: Plugin<unknown, unknown> | GrantAwarePlugin<unknown, Grant>
): readonly string[] | undefined {
    const grants = getPluginRequires(provider);
    if (!grants) return undefined;
    // Convert each grant to its string representation
    return grants.map(grant => {
        if (typeof grant === 'string') return grant;
        // For typed grants, extract the key/name
        if (typeof grant === 'object' && grant !== null) {
            if ('key' in grant) return `sec:${(grant as { key: string }).key}`;
            if ('name' in grant) return `cap:${(grant as { name: string }).name}`;
            if ('platform' in grant) return `plat:${(grant as { platform: string }).platform}`;
        }
        return String(grant);
    });
}

// =============================================================================
// Registry Kernel Type
// =============================================================================

/**
 * Kernel with feature registry capability.
 * 
 * The exact type depends on what exposure capabilities were added before.
 * 
 * @template G - The grant type from the session
 */
export type RegistryKernel<G extends Grant> = HasSession<G> & HasFeatureRegistry & {
    /**
     * Use a grant-aware feature plugin.
     * 
     * When the provider's requirements are satisfied by G:
     * - Methods appear at top level
     * 
     * When requirements are NOT satisfied:
     * - Methods appear under .unsafe namespace
     * 
     * @template API - The provider's API type
     * @template Req - The provider's grant requirements
     */
    use<API, Req extends Grant = never>(
        provider: GrantAwarePlugin<API, Req>,
        strategyOverride?: RegistryConflictStrategy
    ): Has<G, Req> extends true
        ? RegistryKernel<G> & API
        : RegistryKernel<G> & { unsafe: API };
};

// =============================================================================
// FeatureAPIRegistryService Implementation
// =============================================================================

/**
 * FeatureAPIRegistryService - adds HasFeatureRegistry capability and intercepts use().
 * 
 * Once this provider is applied, subsequent use() calls for FeatureProviders are
 * intercepted and methods are:
 * 1. Registered in the internal registry
 * 2. Exposed based on available capabilities (HasUnsafeExposure, HasSafeExposure)
 * 
 * Requires HasUse capability on input kernel for type-safe use() forwarding.
 */
export const FeatureAPIRegistryService: Plugin<
    HasSession<Grant> & HasUse,
    RegistryKernel<Grant>
> = {
    name: 'FeatureAPIRegistryService',

    attach<G extends Grant>(kernel: HasSession<G> & HasUse): RegistryKernel<G> {
        // Initialize the registry
        const registry: FeatureRegistration[] = [];

        // Check which exposure capabilities are present
        const kernelHasUnsafe = hasUnsafeExposure(kernel);
        const kernelHasSafe = hasSafeExposure(kernel);

        // NEW: Check for exposure registry (pluggable strategies)
        const hasStrategies = hasExposureRegistry(kernel);
        const exposureStrategies: readonly ExposureStrategy[] = hasStrategies
            ? (kernel as unknown as HasExposureRegistry).__exposureStrategies
            : [];

        // Track exposed methods for conflict detection
        const exposedMethods = new Map<string, string>(); // methodName → providerName

        // Track registered providers for memoization
        const registeredProviders = new Set<string>();

        // Get unsafe namespace if available
        const unsafeNamespace = kernelHasUnsafe
            ? (kernel as unknown as HasUnsafeExposure).unsafe as Record<string, unknown>
            : null;

        // Define the use function to be shared between registryAPI and newKernel
        function useFunction<API>(
            this: RegistryKernel<G>,
            provider: Plugin<RegistryKernel<G>, API>,
            strategyOverride?: RegistryConflictStrategy
        ): unknown {
            // Pass through non-feature plugins to original kernel
            if (!isFeaturePlugin(provider)) {
                // kernel has use() via HasUse capability
                const upgraded = (kernel as any).use(provider);
                // Re-wrap with our registry
                return createWrappedKernel(upgraded, registry, {
                    hasUnsafe: kernelHasUnsafe,
                    hasSafe: kernelHasSafe,
                    exposedMethods,
                    unsafeNamespace,
                });
            }

            // Memoization: if this provider was already registered, return self
            if (registeredProviders.has(provider.name)) {
                return this;
            }

            // It's a feature plugin - register and expose
            // We need a temporary kernel that has the registry API mixed in to pass to attach
            const tempRegistryKernel = Object.assign(Object.create(kernel), registryAPI) as RegistryKernel<G>;
            const api = provider.attach(tempRegistryKernel);

            if (!api || typeof api !== 'object') {
                return this; // Provider returned nothing
            }

            registeredProviders.add(provider.name);

            // Determine conflict strategy
            const strategy = strategyOverride ?? (kernelHasSafe ? 'namespace' : 'error');

            // Process each method from the API
            const publicMethods: Record<string, unknown> = {};

            for (const [methodName, method] of Object.entries(api)) {
                if (typeof method !== 'function') continue;

                // Register the method
                const registration: FeatureRegistration = {
                    providerName: provider.name,
                    methodName,
                    method: method as (...args: unknown[]) => unknown,
                    requiredGrants: getPluginRequires(provider),
                    registeredAt: Date.now(),
                };
                registry.push(registration);

                // Check for conflict
                const existingProvider = exposedMethods.get(methodName);
                let finalName = methodName;

                if (existingProvider) {
                    // Conflict detected
                    switch (strategy) {
                        case 'error':
                            throw new Error(
                                `Method conflict: '${methodName}' already registered by '${existingProvider}', ` +
                                `cannot register from '${provider.name}'. ` +
                                `Use SafeService for conflict resolution.`
                            );
                        case 'namespace':
                            // Auto-namespace: providerName.methodName
                            finalName = `${provider.name}_${methodName}`;
                            break;
                        case 'replace':
                            // Last wins - just overwrite
                            break;
                        case 'skip':
                            // First wins - skip this method
                            continue;
                    }
                }

                // Mark as exposed
                exposedMethods.set(finalName, provider.name);

                // Always add to unsafe namespace (all methods)
                if (unsafeNamespace) {
                    // For conflicts, namespace under plugin name
                    if (existingProvider && unsafeNamespace[methodName]) {
                        // Create provider sub-namespace if conflict
                        const providerNs = (unsafeNamespace[existingProvider] as Record<string, unknown>) || {};
                        unsafeNamespace[existingProvider] = providerNs;
                        // Move existing method to its namespace
                        if (!providerNs[methodName]) {
                            providerNs[methodName] = unsafeNamespace[methodName];
                        }
                        // Add new method under its plugin namespace
                        const newProviderNs = (unsafeNamespace[provider.name] as Record<string, unknown>) || {};
                        unsafeNamespace[provider.name] = newProviderNs;
                        newProviderNs[methodName] = method;
                    } else {
                        unsafeNamespace[finalName] = method;
                    }
                }

                // Add to public API based on exposure strategies
                const providerRequiresStrings = getPluginRequiresAsStrings(provider);
                const session = kernel.getSession();

                // Query exposure strategies for where to expose this method
                if (exposureStrategies.length > 0) {
                    // Pluggable strategies: query each strategy
                    for (const strategy of exposureStrategies) {
                        const apiForStrategy = { [finalName]: method };
                        const selected = strategy.selectMethods(
                            apiForStrategy,
                            session.grants || [],
                            (providerRequiresStrings ?? []).map(s => s as unknown as Grant)
                        );

                        if (Object.keys(selected).length > 0) {
                            if (strategy.namespace === null) {
                                // Top-level exposure
                                publicMethods[finalName] = method;
                            } else if (strategy.namespace === 'unsafe' && unsafeNamespace) {
                                // Already handled above for .unsafe
                            }
                        }
                    }
                } else if (kernelHasUnsafe || kernelHasSafe) {
                    // LEGACY: Backward compatibility with old capability-check model
                    const grantsSatisfied = checkGrantsSatisfied(session, providerRequiresStrings);
                    if (grantsSatisfied) {
                        publicMethods[finalName] = method;
                    }
                }
            }

// Return kernel with new methods merged AND use() properly bound
if (Object.keys(publicMethods).length > 0) {
    // Create a new kernel that has accumulated methods + proper use()
    // IMPORTANT: We need to copy methods from current kernel (this) if available
    // Use destructuring to exclude internal properties (type-safe, no delete needed)
    const {
        __registry: _omit1,
        __hasFeatureRegistry: _omit2,
        use: _omit3,
        ...currentMethods
    } = this as unknown as Record<string, unknown>;

    const newKernel = Object.assign(
        Object.create(kernel),
        currentMethods,  // Accumulated methods from previous use() calls
        publicMethods,   // New methods from this use() call
        {
            __registry: registry,
            __hasFeatureRegistry: true as const,
            // Reuse the SAME function reference to avoid recursion issues
            // and ensure consistent behavior
            use: useFunction,
        }
    );
    return newKernel;
}

return this;
        }

// Create the registry kernel API to be merged
const registryAPI = {
    __hasFeatureRegistry: true as const,
    __registry: registry,
    __registeredProviders: registeredProviders,  // Expose for testing

    // Override use() to intercept feature plugins
    use: useFunction,
};

return registryAPI as unknown as RegistryKernel<G>;
    },
};

// =============================================================================
// Helper Functions
// =============================================================================

interface WrapOptions {
    hasUnsafe: boolean;
    hasSafe: boolean;
    exposedMethods: Map<string, string>;
    unsafeNamespace: Record<string, unknown> | null;
}

/**
 * Check if session grants satisfy provider requirements.
 * 
 * @param session - The session to check grants on
 * @param providerRequires - Array of grant strings required by the provider
 * @returns true if all requirements are satisfied (or no requirements)
 */
function checkGrantsSatisfied(
    session: { hasCapability?: (name: string) => boolean; grants?: readonly unknown[] } | undefined,
    providerRequires: readonly string[] | undefined
): boolean {
    // No requirements = always satisfied
    if (!providerRequires || providerRequires.length === 0) {
        return true;
    }

    // No session = cannot satisfy
    if (!session) {
        return false;
    }

    // Check each required grant
    for (const req of providerRequires) {
        // Parse grant format: "cap:name" → check hasCapability('name')
        if (req.startsWith('cap:')) {
            const capName = req.slice(4);  // Remove 'cap:' prefix
            if (!session.hasCapability?.(capName)) {
                return false;
            }
        } else if (req.startsWith('sec:')) {
            // For secret grants, check if session has the grant
            // This is a simplified check - full implementation would use Has<G, Req>
            if (!session.grants?.some((g) =>
                g && typeof g === 'object' && 'key' in g && g.key === req.slice(4)
            )) {
                return false;
            }
        } else {
            // Unknown grant type - use capability check as fallback
            if (!session.hasCapability?.(req)) {
                return false;
            }
        }
    }

    return true;
}

/**
 * Create a wrapped kernel that preserves registry state through upgrades.
 * @param kernel - The upgraded kernel (type varies based on chain projection output)
 */
function createWrappedKernel<G extends Grant>(
    kernel: unknown,
    registry: FeatureRegistration[],
    options: WrapOptions
): RegistryKernel<G> {
    // Cast kernel to expected shape for internal operations
    const typedKernel = kernel as HasSession<G> & HasUse;

    return Object.assign(
        Object.create(typedKernel),
        {
            __hasFeatureRegistry: true as const,
            __registry: registry,
            use: <API>(provider: Plugin<RegistryKernel<G>, API>, strategy?: RegistryConflictStrategy): unknown => {
                if (!isFeaturePlugin(provider)) {
                    return createWrappedKernel(typedKernel.use(provider), registry, options);
                }
                // Feature plugin - use registry logic
                // Create a new registry kernel to handle the feature plugin
                // We need to re-attach the registry service to get the intercepted use()
                const registryAPI = FeatureAPIRegistryService.attach(typedKernel);
                const registryKernel = Object.assign(Object.create(typedKernel), registryAPI);
                return (registryKernel as RegistryKernel<G>).use(provider as unknown as Plugin<RegistryKernel<G>, API>, strategy);
            },
        }
    );
}

// =============================================================================
// Factory Function
// =============================================================================

/**
 * Create a kernel with feature registry capability.
 * 
 * Convenience function for cases where you need to create programmatically.
 */
export function addFeatureRegistry<G extends Grant>(
    kernel: HasSession<G>
): RegistryKernel<G> {
    return FeatureAPIRegistryService.attach(kernel) as unknown as RegistryKernel<G>;
}
