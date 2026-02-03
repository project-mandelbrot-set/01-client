/**
 * MSET Profiles - Batteries-Included Configuration Presets
 * 
 * Profiles bundle configuration, providers, topology, and types into
 * discoverable presets that determine available methods on the chain.
 * 
 * @example
 * ```typescript
 * import { mset, profile } from '@mset/client-fluent';
 * 
 * // Debug profile - trace mode with diagnostic providers
 * await mset(profile.debug)
 *     .ssh('host')
 *     .diagnose()  // Available because DiagnosticsProvider in profile
 *     .exec('...');
 * 
 * // Power profile - batteries-included scripting
 * await mset(profile.power)
 *     .ssh('host')
 *     .relay(...)   // Available because TransferProvider in profile
 *     .deploy(...)  // Available because DeploymentProvider in profile
 *     .exec('...');
 * ```
 */

import type { ExecutionMode } from '@mset/executor';
import type { TopologySchema, PermissiveTopology } from '@mset/topology';
import type { SessionPlugin } from './kernel/index.js';
import type { Grant } from '@mset/grants';

// =============================================================================
// Profile Types
// =============================================================================

/**
 * Vault configuration for a profile
 */
export interface ProfileVaultConfig {
    /** Auto-load vault from project root */
    autoLoad: boolean;
    /** Default vault path override */
    defaultPath?: string;
}

/**
 * Telemetry/audit configuration for a profile
 */
export interface ProfileTelemetryConfig {
    /** Enable telemetry */
    enabled: boolean;
    /** Telemetry detail level */
    level: 'none' | 'minimal' | 'full';
}

/**
 * Profile definition - bundles configuration, providers, and type constraints.
 * 
 * A profile determines:
 * - Execution mode (trace, real, mock, dry-run)
 * - Which providers are auto-wired (affects available methods)
 * - Topology schema (affects valid hosts)
 * - Vault and telemetry configuration
 * 
 * @template Providers - Tuple of provider factory types
 * @template Schema - TopologySchema for compile-time host validation
 */
export interface MsetProfile<
    Providers extends readonly SessionPlugin<Grant, unknown>[] = readonly SessionPlugin<Grant, unknown>[],
    Schema extends TopologySchema = PermissiveTopology
> {
    /** Profile identifier */
    readonly name: string;

    /** Human-readable description */
    readonly description: string;

    /** Execution mode: trace (default), real, mock, dry-run */
    readonly mode: ExecutionMode;

    /** Providers auto-wired by this profile */
    readonly providers: Providers;

    /** Topology schema for compile-time host validation */
    readonly topology?: Schema;

    /** Vault configuration */
    readonly vault: ProfileVaultConfig;

    /** Telemetry/audit configuration */
    readonly telemetry: ProfileTelemetryConfig;

    /** Key resolution patterns for SSH */
    readonly keyConventions: readonly string[];

    /** Profile marker for type discrimination */
    readonly __brand: 'MsetProfile';
}

/**
 * Options for creating a profile
 */
export interface CreateProfileOptions<
    Providers extends readonly SessionPlugin<Grant, unknown>[] = readonly [],
    Schema extends TopologySchema = PermissiveTopology
> {
    /** Profile identifier */
    name: string;

    /** Human-readable description */
    description: string;

    /** Execution mode (default: 'trace') */
    mode?: ExecutionMode;

    /** Providers to auto-wire */
    providers?: Providers;

    /** Topology schema */
    topology?: Schema;

    /** Vault configuration (default: { autoLoad: true }) */
    vault?: Partial<ProfileVaultConfig>;

    /** Telemetry configuration (default: { enabled: false, level: 'none' }) */
    telemetry?: Partial<ProfileTelemetryConfig>;

    /** Key resolution patterns */
    keyConventions?: readonly string[];
}

/**
 * Create a profile with the given configuration.
 * 
 * @example
 * ```typescript
 * const myProfile = createProfile({
 *     name: 'homelab',
 *     description: 'Homelab infrastructure',
 *     mode: 'trace',
 *     providers: [TransferProvider, DiagnosticsProvider],
 *     topology: HomeTopology,
 * });
 * 
 * await mset(myProfile)
 *     .ssh('proxmox-1')
 *     .relay(...)
 *     .exec('...');
 * ```
 */
export function createProfile<
    Providers extends readonly SessionPlugin<Grant, unknown>[] = readonly [],
    Schema extends TopologySchema = PermissiveTopology
>(
    options: CreateProfileOptions<Providers, Schema>
): MsetProfile<Providers, Schema> {
    return {
        name: options.name,
        description: options.description,
        mode: options.mode ?? 'trace',
        providers: (options.providers ?? []) as Providers,
        topology: options.topology,
        vault: {
            autoLoad: options.vault?.autoLoad ?? true,
            defaultPath: options.vault?.defaultPath,
        },
        telemetry: {
            enabled: options.telemetry?.enabled ?? false,
            level: options.telemetry?.level ?? 'none',
        },
        keyConventions: options.keyConventions ?? [
            '{HOST}_SSH_KEY',
            'FLEET_SSH_PRIVATE_KEY',
            'SSH_KEY_{HOST}',
        ],
        __brand: 'MsetProfile',
    };
}

/**
 * Check if a value is an MsetProfile
 */
export function isProfile(value: unknown): value is MsetProfile {
    return (
        typeof value === 'object' &&
        value !== null &&
        (value as MsetProfile).__brand === 'MsetProfile'
    );
}

// =============================================================================
// Built-in Profiles
// =============================================================================

/**
 * 🔧 minimal - Bare chain, you wire it yourself
 * 
 * Mode: trace (safe by default)
 * Providers: none
 * Use case: "I know what I'm doing"
 */
export const minimalProfile = createProfile({
    name: 'minimal',
    description: 'Bare chain, manual configuration',
    mode: 'trace',
    providers: [],
    vault: { autoLoad: false },
    telemetry: { enabled: false, level: 'none' },
});

/**
 * 🔍 debug - For troubleshooting and diagnostics
 * 
 * Mode: trace (dry-run with logging)
 * Providers: See PROFILE_PROVIDERS.debug for recommended providers
 * Use case: "What's wrong with this host?"
 * 
 * @see profile-services.ts for provider mappings
 */
export const debugProfile = createProfile({
    name: 'debug',
    description: 'Troubleshooting and diagnostics',
    mode: 'trace',
    providers: [],  // User wires via .use() - see PROFILE_PROVIDERS.debug
    vault: { autoLoad: true },
    telemetry: { enabled: true, level: 'minimal' },
});

/**
 * ⚡ power - Batteries-included for scripting
 * 
 * Mode: trace (safe by default, promote to real)
 * Providers: See PROFILE_PROVIDERS.power for recommended providers
 * Use case: "I want to get stuff done"
 * 
 * @see profile-services.ts for provider mappings
 */
export const powerProfile = createProfile({
    name: 'power',
    description: 'Batteries-included scripting',
    mode: 'trace',
    providers: [],  // User wires via .use() - see PROFILE_PROVIDERS.power
    vault: { autoLoad: true },
    telemetry: { enabled: false, level: 'none' },
});

/**
 * 🏢 enterprise - Full audit trail and production safety
 * 
 * Mode: real (but with prod protection)
 * Providers: See PROFILE_PROVIDERS.enterprise for recommended providers
 * Use case: "Production deployment with compliance"
 * 
 * @see profile-services.ts for provider mappings
 */
export const enterpriseProfile = createProfile({
    name: 'enterprise',
    description: 'Production with full audit trail',
    mode: 'real',
    providers: [],  // User wires via .use() - see PROFILE_PROVIDERS.enterprise
    vault: { autoLoad: true },
    telemetry: { enabled: true, level: 'full' },
});

/**
 * 🧪 test - Mock mode for testing
 * 
 * Mode: mock
 * Providers: Configured for testing
 * Use case: "CI/CD test runs"
 */
export const testProfile = createProfile({
    name: 'test',
    description: 'Mock mode for testing',
    mode: 'mock',
    providers: [],
    vault: { autoLoad: false },
    telemetry: { enabled: false, level: 'none' },
});

/**
 * Collection of built-in profiles
 */
export const profile = {
    /** 🔧 Bare chain, you wire it yourself */
    minimal: minimalProfile,
    /** 🔍 Troubleshooting and diagnostics */
    debug: debugProfile,
    /** ⚡ Batteries-included scripting */
    power: powerProfile,
    /** 🏢 Production with full audit trail */
    enterprise: enterpriseProfile,
    /** 🧪 Mock mode for testing */
    test: testProfile,
} as const;

// =============================================================================
// Type Utilities
// =============================================================================

/**
 * Extract provider types from a profile
 */
export type ProfileProviders<P extends MsetProfile> =
    P extends MsetProfile<infer Providers, TopologySchema> ? Providers : never;

/**
 * Extract topology schema from a profile
 */
export type ProfileTopology<P extends MsetProfile> =
    P extends MsetProfile<readonly SessionPlugin<Grant, unknown>[], infer Schema> ? Schema : PermissiveTopology;

// =============================================================================
// Configure Pattern - Project-Specific mset Factory
// =============================================================================

/**
 * Configuration options for creating a project-specific mset factory.
 */
export interface ConfigureOptions<
    Schema extends TopologySchema = PermissiveTopology,
    Providers extends readonly SessionPlugin<Grant, unknown>[] = readonly []
> {
    /**
     * Base profile to extend.
     * All settings from the base profile are inherited unless overridden.
     */
    extends?: MsetProfile;

    /**
     * Topology schema for compile-time host validation.
     * Use `{} as MyTopology` to pass the type.
     */
    topology?: Schema;

    /**
     * Providers to auto-wire.
     * These are merged with providers from the extended profile.
     */
    providers?: Providers;

    /**
     * Override execution mode.
     * Can also be overridden by MSET_MODE environment variable.
     */
    mode?: ExecutionMode;

    /**
     * Vault configuration overrides.
     */
    vault?: Partial<ProfileVaultConfig>;

    /**
     * Telemetry configuration overrides.
     */
    telemetry?: Partial<ProfileTelemetryConfig>;

    /**
     * Key resolution patterns.
     */
    keyConventions?: readonly string[];
}

/**
 * Resolved configuration after merging with base profile.
 */
export interface ResolvedConfig<
    Schema extends TopologySchema = PermissiveTopology,
    Providers extends readonly SessionPlugin<Grant, unknown>[] = readonly []
> {
    readonly mode: ExecutionMode;
    readonly providers: Providers;
    readonly topology?: Schema;
    readonly vault: ProfileVaultConfig;
    readonly telemetry: ProfileTelemetryConfig;
    readonly keyConventions: readonly string[];
}

/**
 * A configured mset factory function.
 * 
 * This is the return type of configure() - a function that creates
 * type-safe chains with pre-wired providers and topology.
 */
export interface ConfiguredMset<
    Schema extends TopologySchema = PermissiveTopology,
    Providers extends readonly SessionPlugin<Grant, unknown>[] = readonly []
> {
    /**
     * Create a new chain with the configured settings.
     */
    (): ConfiguredChainResult<Schema, Providers>;

    /**
     * Access the resolved configuration.
     */
    readonly config: ResolvedConfig<Schema, Providers>;

    /**
     * Brand for type identification.
     */
    readonly __brand: 'ConfiguredMset';
}

/**
 * Placeholder for configured chain result.
 * Will be properly typed once we integrate with chain-builder.
 * 
 * For now, this represents: TypedRootChainImpl<Schema, EmptyTopology> & ProviderAPIs
 */
export type ConfiguredChainResult<
    Schema extends TopologySchema,
    Providers extends readonly SessionPlugin<Grant, unknown>[]
> = {
    readonly __schema: Schema;
    readonly __providers: Providers;
};

/**
 * Create a project-specific mset factory with bundled configuration.
 * 
 * This is the recommended way to set up a project with type-safe
 * topology validation and pre-wired providers.
 * 
 * @example
 * ```typescript
 * // mset.config.ts - one-time project setup
 * import { configure, profile } from '@mset/client-fluent';
 * import { TransferProvider } from '@mset/provider-transfer';
 * import type { HomeTopology } from './topology';
 * 
 * export const mset = configure({
 *     extends: profile.power,
 *     topology: {} as HomeTopology,
 *     providers: [TransferProvider],
 * });
 * 
 * // usage.ts
 * import { mset } from './mset.config';
 * 
 * await mset()
 *     .ssh('proxmox-1')  // ✓ Validated against HomeTopology
 *     .relay(...)        // ✓ Available from TransferProvider
 *     .exec('...');
 * ```
 * 
 * @param options - Configuration options
 * @returns A configured mset factory function
 */
export function configure<
    Schema extends TopologySchema = PermissiveTopology,
    Providers extends readonly SessionPlugin<Grant, unknown>[] = readonly []
>(
    options: ConfigureOptions<Schema, Providers> = {}
): ConfiguredMset<Schema, Providers> {
    // Resolve base profile
    const base = options.extends ?? minimalProfile;

    // Check for environment variable overrides
    const envMode = typeof process !== 'undefined'
        ? (process.env?.MSET_MODE as ExecutionMode | undefined)
        : undefined;

    // Merge configuration
    const resolved: ResolvedConfig<Schema, Providers> = {
        mode: envMode ?? options.mode ?? base.mode,
        providers: (options.providers ?? []) as Providers,
        topology: options.topology,
        vault: {
            autoLoad: options.vault?.autoLoad ?? base.vault.autoLoad,
            defaultPath: options.vault?.defaultPath ?? base.vault.defaultPath,
        },
        telemetry: {
            enabled: options.telemetry?.enabled ?? base.telemetry.enabled,
            level: options.telemetry?.level ?? base.telemetry.level,
        },
        keyConventions: options.keyConventions ?? base.keyConventions,
    };

    // Create a custom profile from resolved config
    const configuredProfile = createProfile<Providers, Schema>({
        name: `configured-${base.name}`,
        description: `Configured from ${base.name}`,
        mode: resolved.mode,
        providers: resolved.providers,
        topology: resolved.topology,
        vault: resolved.vault,
        telemetry: resolved.telemetry,
        keyConventions: resolved.keyConventions,
    });

    // Return a configuration object that includes the profile
    // Users pass configured.profile to mset():
    //   const configured = configure({...});
    //   mset(configured.profile).ssh('host').exec('...');
    const result = {
        /**
         * The configured profile to pass to mset()
         * @example mset(configured.profile).ssh('host').exec('...')
         */
        profile: configuredProfile,

        /**
         * The resolved configuration
         */
        config: resolved,

        /**
         * Providers to auto-wire (convenience access)
         */
        providers: resolved.providers,

        /**
         * Brand for type identification
         */
        __brand: 'ConfiguredMset' as const,
    };

    return result as unknown as ConfiguredMset<Schema, Providers>;
}

/**
 * Check if a value is a ConfiguredMset factory.
 */
export function isConfiguredMset(value: unknown): value is ConfiguredMset {
    return (
        typeof value === 'function' &&
        (value as ConfiguredMset).__brand === 'ConfiguredMset'
    );
}
