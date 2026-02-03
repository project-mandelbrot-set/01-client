/**
 * TopologyService - Type-Safe Topology Configuration
 * 
 * This provider enables compile-time type-safe navigation by accepting
 * a topology schema defined with `as const`. When hosts specify `keySecret`,
 * navigation methods are gated by `SecGrant<keySecret>` at compile-time.
 * 
 * ## Firewall Principle
 * 
 * This client provider does NOT import core extensions directly.
 * It uses `getCoreSession()` and delegates to `CoreNavigationProvider`
 * via the session's `use()` method.
 * 
 * @example
 * ```typescript
 * const MyTopology = {
 *     hosts: {
 *         'proxmox-1': { networks: ['lan'], keySecret: 'SSH_KEY_P1' },
 *         'local-dev': { networks: ['lan'] },  // No secret required
 *     },
 *     networks: {
 *         lan: { type: 'lan' },
 *     },
 * } as const;
 * 
 * const chain = mset().use(TopologyService(MyTopology));
 * 
 * // ❌ Type error: Missing SecGrant<'SSH_KEY_P1'>
 * chain.ssh('proxmox-1');
 * 
 * // ✅ Safe after claiming secret
 * const safe = await chain.claimSecret('SSH_KEY_P1');
 * safe.ssh('proxmox-1');
 * 
 * // ✓ No secret required for local-dev
 * chain.ssh('local-dev');
 * ```
 * 
 * @module
 */

import type { Grant, SecGrant, TopoGrant, Gated } from '@mset/grants';
import type { SessionKernel } from '../../core/kernel-exports.js';
import type { TopologySchema, HostIds } from '@mset/topology';

// =============================================================================
// Exported Type Helpers (for agent introspection)
// =============================================================================

/**
 * Extract the keySecret from a host in the schema.
 * Returns `undefined` for hosts without keySecret.
 * 
 * @example
 * type Secret = KeySecretOf<MyTopology, 'proxmox-1'>;  // 'SSH_KEY_P1'
 * type None = KeySecretOf<MyTopology, 'local-dev'>;   // undefined
 */
export type KeySecretOf<
    Schema extends TopologySchema,
    H extends keyof Schema['hosts']
> = Schema['hosts'][H] extends { keySecret: infer K } ? K : undefined;

/**
 * Determine if a host requires a secret grant.
 * If keySecret is defined, returns SecGrant<K>, otherwise returns never.
 * 
 * @example
 * type Req = SecretRequirement<MyTopology, 'proxmox-1'>;  // SecGrant<'SSH_KEY_P1'>
 * type None = SecretRequirement<MyTopology, 'local-dev'>; // never
 */
export type SecretRequirement<
    Schema extends TopologySchema,
    H extends keyof Schema['hosts']
> = KeySecretOf<Schema, H> extends string
    ? SecGrant<KeySecretOf<Schema, H> & string>
    : never;

/**
 * A kernel with TypedNavigationAPI attached.
 * Use this alias for cleaner type annotations.
 * 
 * @example
 * function processKernel(k: TopologyKernel<MyGrants, MyTopology>) { ... }
 */
export type TopologyKernel<
    G extends Grant,
    Schema extends TopologySchema
> = SessionKernel<G> & TypedNavigationAPI<G, Schema>;

/**
 * The result type of ssh() for a specific host.
 * Accounts for grant gating - returns `never` if SecGrant is missing.
 * 
 * @example
 * type Result = SshResult<CapGrant<'mode:trace'>, 'proxmox-1', MyTopology>;
 * // never (missing SecGrant<'SSH_KEY_P1'>)
 * 
 * type Safe = SshResult<SecGrant<'SSH_KEY_P1'>, 'proxmox-1', MyTopology>;
 * // Promise<TopologyKernel<..., MyTopology>>
 */
export type SshResult<
    G extends Grant,
    H extends string,
    Schema extends TopologySchema
> = Gated<
    G,
    SecretRequirement<Schema, H & keyof Schema['hosts']>,
    Promise<TopologyKernel<G | TopoGrant<H>, Schema>>
>;

/**
 * Host information extracted from the schema.
 * Useful for agent discoverability.
 */
export interface HostInfo {
    readonly id: string;
    readonly networks: readonly string[];
    readonly keySecret?: string;
    readonly requiresGrant: boolean;
}

// =============================================================================
// TypedNavigationAPI
// =============================================================================

/**
 * Type-safe navigation API facade.
 * 
 * Navigation methods are gated based on the topology schema:
 * - Hosts with `keySecret` require `SecGrant<keySecret>` before navigation
 * - Hosts without `keySecret` are freely accessible
 */
export interface TypedNavigationAPI<
    G extends Grant,
    Schema extends TopologySchema
> {
    /**
     * Connect to a host via SSH.
     * 
     * If the host has a `keySecret` in the schema, this method is gated
     * by `SecGrant<keySecret>`. Otherwise, it's directly accessible.
     * 
     * @param host - Host ID from the topology schema
     * @returns Promise of upgraded kernel with TopoGrant<host> added
     */
    ssh<H extends string & HostIds<Schema>>(host: H): SshResult<G, H, Schema>;

    /**
     * Claim a secret grant and return kernel with TypedNavigationAPI preserved.
     * 
     * This wraps the underlying claimSecret() to ensure the topology-typed
     * navigation methods remain available after claiming a secret.
     * 
     * @param secret - Secret name to claim (must match keySecret in schema)
     * @returns Promise of upgraded kernel with SecGrant<S> and TypedNavigationAPI
     */
    claimSecret<S extends string>(secret: S): Promise<TopologyKernel<G | SecGrant<S>, Schema>>;

    /**
     * List all hosts in the topology with their grant requirements.
     * Useful for agent discoverability and introspection.
     * 
     * @returns Array of host information including grant requirements
     */
    listHosts(): readonly HostInfo[];

    /**
     * Get information about a specific host.
     * 
     * @param host - Host ID from the topology schema
     * @returns Host information or undefined if not found
     */
    getHostInfo<H extends string & HostIds<Schema>>(host: H): HostInfo;
}

// =============================================================================
// TopologyService Factory
// =============================================================================

/**
 * Polymorphic chain projection that preserves the grant type G.
 * 
 * This is needed so that `Gated<G, SecGrant<K>, M>` can correctly resolve
 * to `never` at compile-time when the grant is not satisfied.
 */
export interface PolymorphicTopologyService<Schema extends TopologySchema> {
    readonly name: string;
    attach<G extends Grant>(kernel: SessionKernel<G>): TypedNavigationAPI<G, Schema>;
}

/**
 * Create a TopologyService for type-safe navigation.
 * 
 * **Compile-time safety**: When a host has a `keySecret`, calling `ssh(host)`
 * will be a compile-time error unless the kernel has `SecGrant<keySecret>`.
 * 
 * @param schema - Topology schema defined with `as const`
 * @returns Polymorphic chain projection that preserves grant type G
 * 
 * @example
 * ```typescript
 * const chain = mset().use(TopologyService(MyTopology));
 * 
 * // ❌ Compile-time error: ssh() returns never when grant missing
 * chain.ssh('proxmox-1');
 * 
 * // ✅ Works after claiming secret
 * const safe = await chain.claimSecret('SSH_KEY_P1');
 * safe.ssh('proxmox-1');
 * 
 * // 📋 List available hosts
 * chain.listHosts();  // [{ id: 'proxmox-1', requiresGrant: true, ... }, ...]
 * ```
 */
export function TopologyService<Schema extends TopologySchema>(
    schema: Schema
): PolymorphicTopologyService<Schema> {
    return {
        name: 'TopologyService',
        attach<G extends Grant>(kernel: SessionKernel<G>): TypedNavigationAPI<G, Schema> {
            return createTypedNavigationAPI<G, Schema>(kernel, schema);
        },
    };
}

// =============================================================================
// Implementation
// =============================================================================

/** Internal kernel type with required methods */
interface KernelWithMethods<G extends Grant> {
    ssh: (h: string) => Promise<SessionKernel<G>>;
    claimSecret: <S extends string>(s: S) => Promise<SessionKernel<G | SecGrant<S>>>;
    claim: <R extends Grant>(grants: R[]) => Promise<SessionKernel<G | R>>;
    hasSecretGrant?: (key: string) => boolean;
    getSession: () => { secrets?: readonly string[]; hasSecret?: (name: string) => boolean };
}

/**
 * Create the typed navigation API implementation.
 */
function createTypedNavigationAPI<G extends Grant, Schema extends TopologySchema>(
    kernel: SessionKernel<G>,
    schema: Schema
): TypedNavigationAPI<G, Schema> {
    const baseKernel = kernel as unknown as KernelWithMethods<G>;
    // Don't bind - we want .call(this) to set 'this' session dynamically
    const baseSsh = baseKernel.ssh;
    const claimMethod = baseKernel.claim;

    if (!baseSsh) {
        throw new Error(
            'TopologyService requires NavigationProvider. ' +
            'Make sure to use mset() which includes NavigationProvider by default.'
        );
    }

    if (!claimMethod) {
        throw new Error(
            'TopologyService requires claim() on kernel. ' +
            'Make sure to use mset() which provides this by default.'
        );
    }

    // Pre-compute host info for listHosts()
    const hostInfoCache: readonly HostInfo[] = Object.entries(schema.hosts).map(
        ([id, config]) => {
            const hostConfig = config as { networks?: readonly string[]; keySecret?: string };
            return {
                id,
                networks: hostConfig.networks ?? [],
                keySecret: hostConfig.keySecret,
                requiresGrant: hostConfig.keySecret !== undefined,
            };
        }
    );

    const hostInfoMap = new Map<string, HostInfo>(
        hostInfoCache.map(info => [info.id, info])
    );

    /** Get the keySecret for a host */
    function getHostKeySecret(host: string): string | undefined {
        return hostInfoMap.get(host)?.keySecret;
    }

    /** Check if a kernel has a specific secret grant */
    function hasSecretGrantOnKernel(k: KernelWithMethods<Grant>, key: string): boolean {
        // IMPORTANT: Don't use k.hasSecretGrant - it captures session at attachment time
        // Always use getSession().hasSecret() for dynamic session access after claim()
        try {
            const session = k.getSession() as { hasSecret?: (name: string) => boolean; secrets?: readonly string[] };
            if (session.hasSecret) {
                return session.hasSecret(key);
            }
            // Fallback to secrets array
            return session.secrets?.includes(key) ?? false;
        } catch {
            return false;
        }
    }

    /** 
     * Create TypedNavigationAPI that uses 'this' for dynamic session access.
     * This enables prototype-inherited methods to work on child kernels.
     */
    function createThisBasedAPI<CG extends Grant>(
        _schema: Schema
    ): TypedNavigationAPI<CG, Schema> {
        return {
            // ssh uses 'this' to check grants on the current kernel
            ssh<H extends string & HostIds<Schema>>(this: SessionKernel<CG> & TypedNavigationAPI<CG, Schema>, host: H): SshResult<CG, H, Schema> {
                const requiredSecret = getHostKeySecret(host);
                const thisKernel = this as unknown as KernelWithMethods<CG>;
                if (requiredSecret && !hasSecretGrantOnKernel(thisKernel, requiredSecret)) {
                    throw new Error(
                        `Cannot SSH to '${host}': missing SecGrant<'${requiredSecret}'>. ` +
                        `Call claimSecret('${requiredSecret}') first.`
                    );
                }
                // Call NavigationProvider.ssh on this kernel
                return baseSsh.call(this, host) as unknown as SshResult<CG, H, Schema>;
            },

            async claimSecret<S extends string>(this: SessionKernel<CG>, secret: S): Promise<TopologyKernel<CG | SecGrant<S>, Schema>> {
                const { secGrant } = await import('@mset/grants');
                const grant = secGrant(secret);
                const newKernel = await claimMethod.call(this, [grant]) as SessionKernel<CG | SecGrant<S>>;
                // Attach TypedNavigationAPI to the new kernel
                return Object.assign(newKernel, createThisBasedAPI<CG | SecGrant<S>>(_schema));
            },

            listHosts(): readonly HostInfo[] {
                return hostInfoCache;
            },

            getHostInfo<H extends string & HostIds<Schema>>(host: H): HostInfo {
                const info = hostInfoMap.get(host);
                if (!info) {
                    throw new Error(`Unknown host '${host}' in topology`);
                }
                return info;
            },
        };
    }

    return {
        // Use function syntax (not arrow) so 'this' refers to the kernel
        ssh<H extends string & HostIds<Schema>>(this: SessionKernel<G> & TypedNavigationAPI<G, Schema>, host: H): SshResult<G, H, Schema> {
            const requiredSecret = getHostKeySecret(host);
            // Check grants on THIS kernel (not closure-captured baseKernel)
            const thisKernel = this as unknown as KernelWithMethods<G>;
            if (requiredSecret && !hasSecretGrantOnKernel(thisKernel, requiredSecret)) {
                throw new Error(
                    `Cannot SSH to '${host}': missing SecGrant<'${requiredSecret}'>. ` +
                    `Call claimSecret('${requiredSecret}') first.`
                );
            }
            // Call the underlying ssh on this kernel (NavigationProvider.ssh uses prototype inheritance)
            return baseSsh.call(this, host) as unknown as SshResult<G, H, Schema>;
        },

        async claimSecret<S extends string>(this: SessionKernel<G>, secret: S): Promise<TopologyKernel<G | SecGrant<S>, Schema>> {
            const { secGrant } = await import('@mset/grants');
            const grant = secGrant(secret);
            // Call claim on THIS kernel (not closure-captured claimMethod)
            const newKernel = await claimMethod.call(this, [grant]) as SessionKernel<G | SecGrant<S>>;
            // Don't need to track secrets separately - let session handle it
            // Just attach the TypedNavigationAPI to the new kernel
            return Object.assign(newKernel, createThisBasedAPI<G | SecGrant<S>>(schema));
        },

        listHosts(): readonly HostInfo[] {
            return hostInfoCache;
        },

        getHostInfo<H extends string & HostIds<Schema>>(host: H): HostInfo {
            const info = hostInfoMap.get(host);
            if (!info) {
                throw new Error(`Unknown host '${host}' in topology`);
            }
            return info;
        },
    };
}

export default TopologyService;
