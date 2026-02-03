/**
 * Profile Provider Mappings
 * 
 * This file documents which providers are recommended for each profile.
 * Users wire providers via `.use()` or `configure()`.
 * 
 * This approach avoids circular dependencies while providing
 * clear guidance on batteries-included configurations.
 */

// Note: This file contains only string constants for provider package names.
// Actual provider types come from the respective @mset/provider-* packages.

// =============================================================================
// Provider Module Names (for documentation and dynamic import)
// =============================================================================

/**
 * Provider packages available for each profile.
 * Users import these directly from the respective @mset/provider-* packages.
 */
export const PROFILE_PROVIDERS = {
    /**
     * 🔧 minimal - No default providers
     * User explicitly wires what they need.
     */
    minimal: [] as const,

    /**
     * 🔍 debug - Diagnostics and system introspection
     * 
     * @example
     * import { DiagnosticsProvider } from '@mset/provider-diagnostics';
     * import { SystemProvider } from '@mset/provider-system';
     * import { NetworkDiagnosticsProvider } from '@mset/provider-network-diagnostics';
     * 
     * mset(profile.debug)
     *     .use(DiagnosticsProvider, SystemProvider, NetworkDiagnosticsProvider)
     *     .ssh('host')
     *     .diagnose()
     */
    debug: [
        '@mset/provider-diagnostics',
        '@mset/provider-system',
        '@mset/provider-network-diagnostics',
    ] as const,

    /**
     * ⚡ power - Batteries-included scripting
     * 
     * @example
     * import { TransferProvider } from '@mset/provider-transfer';
     * import { DeploymentProvider } from '@mset/provider-deployment';
     * import { FSProvider } from '@mset/provider-fs';
     * import { ShellProvider } from '@mset/provider-shell';
     * import { SystemProvider } from '@mset/provider-system';
     * 
     * mset(profile.power)
     *     .use(TransferProvider, DeploymentProvider, FSProvider, ShellProvider, SystemProvider)
     *     .ssh('host')
     *     .relay(...)
     */
    power: [
        '@mset/provider-transfer',
        '@mset/provider-deployment',
        '@mset/provider-fs',
        '@mset/provider-shell',
        '@mset/provider-system',
        '@mset/provider-diagnostics',
    ] as const,

    /**
     * 🏢 enterprise - Full audit trail and production safety
     * 
     * @example
     * import { TransferProvider } from '@mset/provider-transfer';
     * import { DeploymentProvider } from '@mset/provider-deployment';
     * import { DiagnosticsProvider } from '@mset/provider-diagnostics';
     * // Plus all Power providers...
     * 
     * mset(profile.enterprise)
     *     .use(...allPowerProviders, DiagnosticsProvider)
     *     .ssh('host')
     *     ...
     */
    enterprise: [
        '@mset/provider-transfer',
        '@mset/provider-deployment',
        '@mset/provider-fs',
        '@mset/provider-shell',
        '@mset/provider-system',
        '@mset/provider-diagnostics',
        '@mset/provider-network-diagnostics',
    ] as const,

    /**
     * 🧪 test - Mock mode for testing
     * Typically no providers needed (mock executors handle everything).
     */
    test: [] as const,
} as const;

/**
 * Type for profile provider mapping keys
 */
export type ProfileName = keyof typeof PROFILE_PROVIDERS;

/**
 * Get the list of recommended provider packages for a profile.
 */
export function getProfileProviders(profileName: ProfileName): readonly string[] {
    return PROFILE_PROVIDERS[profileName];
}
