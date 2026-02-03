/**
 * Type-level helpers for grant checking
 */

import type { Grant, StateGrant, SecGrant, CapGrant, NetGrant, ResourceGrant, TopoGrant, PlatGrant, EnvGrant } from './types.js';

// =============================================================================
// Has<G, R> - Check if grant G contains requirement R
// =============================================================================

/**
 * Type-level check: Does grant set G contain requirement R?
 * 
 * @example
 * type G = CapGrant<'execute'> | SecGrant<'SSH_KEY'>;
 * type Check1 = Has<G, CapGrant<'execute'>>;  // true
 * type Check2 = Has<G, CapGrant<'mock'>>;     // false
 */
export type Has<G extends Grant, R extends Grant> = R extends G ? true : false;

// =============================================================================
// Gated<G, R, Method> - Conditionally include method based on grants
// =============================================================================

/**
 * Method gating: Include Method only if G satisfies R
 * Returns `never` if requirement not met, making the method non-callable.
 * 
 * @example
 * interface MyAPI<G extends Grant> {
 *   // Always available
 *   status(): Promise<Status>;
 *   
 *   // Only available with execute capability
 *   exec: Gated<G, CapGrant<'execute'>, (cmd: string) => Promise<string>>;
 * }
 */
export type Gated<G extends Grant, R extends Grant, Method> =
    Has<G, R> extends true ? Method : never;

// =============================================================================
// ExtractGrants<G, Category> - Extract specific grant types
// =============================================================================

/**
 * Extract grants of a specific category from a grant union
 * 
 * @example
 * type G = CapGrant<'execute'> | SecGrant<'SSH_KEY'> | CapGrant<'trace'>;
 * type Caps = ExtractGrants<G, CapGrant<string>>;  // CapGrant<'execute'> | CapGrant<'trace'>
 */
export type ExtractGrants<G extends Grant, Category extends Grant> =
    G extends Category ? G : never;

// =============================================================================
// ExtractStateKeys<G> - Extract state keys from grants
// =============================================================================

/**
 * Extract state key strings from a union of grants.
 * Used with AuditedPipeline for compile-time safety.
 * 
 * @example
 * type G = CapGrant<'execute'> | StateGrant<'tailscale:ip'> | StateGrant<'ssh:session'>;
 * type Keys = ExtractStateKeys<G>;  // 'tailscale:ip' | 'ssh:session'
 * 
 * // In Session:
 * interface Session<G extends Grant> {
 *   readonly pipeline: AuditedPipeline<ExtractStateKeys<G>>;
 * }
 */
export type ExtractStateKeys<G extends Grant> =
    G extends StateGrant<infer K> ? K : never;

// =============================================================================
// ExtractSecretKeys<G> - Extract secret keys from grants
// =============================================================================

/**
 * Extract secret key strings from a union of grants.
 * 
 * @example
 * type G = CapGrant<'execute'> | SecGrant<'SSH_KEY'> | SecGrant<'API_TOKEN'>;
 * type Secrets = ExtractSecretKeys<G>;  // 'SSH_KEY' | 'API_TOKEN'
 */
export type ExtractSecretKeys<G extends Grant> =
    G extends SecGrant<infer K> ? K : never;

// =============================================================================
// ExtractCapabilities<G> - Extract capability keys from grants
// =============================================================================

/**
 * Extract capability strings from a union of grants.
 * 
 * @example
 * type G = CapGrant<'execute'> | SecGrant<'SSH_KEY'> | CapGrant<'trace'>;
 * type Caps = ExtractCapabilities<G>;  // 'execute' | 'trace'
 */
export type ExtractCapabilities<G extends Grant> =
    G extends CapGrant<infer K> ? K : never;

// =============================================================================
// ExtractNetworkRequirements<G> - Extract network requirements from grants
// =============================================================================

/**
 * Extract network requirement strings from a union of grants.
 * 
 * @example
 * type G = CapGrant<'execute'> | NetGrant<'direct-ssh'> | NetGrant<'reliable-transfer'>;
 * type Nets = ExtractNetworkRequirements<G>;  // 'direct-ssh' | 'reliable-transfer'
 */
export type ExtractNetworkRequirements<G extends Grant> =
    G extends NetGrant<infer K> ? K : never;

// =============================================================================
// ExtractResources<G> - Extract resource keys from grants
// =============================================================================

/**
 * Extract resource key strings from a union of grants.
 * 
 * @example
 * type G = CapGrant<'execute'> | ResourceGrant<'ssh-connection'> | ResourceGrant<'db-pool'>;
 * type Resources = ExtractResources<G>;  // 'ssh-connection' | 'db-pool'
 */
export type ExtractResources<G extends Grant> =
    G extends ResourceGrant<infer K> ? K : never;

// =============================================================================
// HasState<G, K> - Check if grant has specific state key
// =============================================================================

/**
 * Check if a grant set includes a specific state key.
 * 
 * Convenience passthrough to `Has<G, StateGrant<K>>`.
 * 
 * @example
 * type G = StateGrant<'tailscale:ip'> | CapGrant<'execute'>;
 * type HasIp = HasState<G, 'tailscale:ip'>;  // true
 * type HasSession = HasState<G, 'ssh:session'>;  // false
 */
export type HasState<G extends Grant, K extends string> = Has<G, StateGrant<K>>;

// =============================================================================
// RequiresState<Keys> - Create StateGrant union from key strings
// =============================================================================

/**
 * Create a StateGrant union from a union of key strings.
 * Useful for expressing state dependencies in function signatures.
 * 
 * @example
 * type Required = RequiresState<'tailscale:ip' | 'ssh:session'>;
 * // = StateGrant<'tailscale:ip'> | StateGrant<'ssh:session'>
 */
export type RequiresState<Keys extends string> = StateGrant<Keys>;

// =============================================================================
// HasSecret<G, K> - Check if grant has specific secret key
// =============================================================================

/**
 * Check if a grant set includes a specific secret key.
 * 
 * Convenience passthrough to `Has<G, SecGrant<K>>`.
 * 
 * @example
 * type G = SecGrant<'SSH_KEY'> | CapGrant<'execute'>;
 * type HasKey = HasSecret<G, 'SSH_KEY'>;  // true
 * type HasOther = HasSecret<G, 'OTHER'>;  // false
 */
export type HasSecret<G extends Grant, K extends string> = Has<G, SecGrant<K>>;

// =============================================================================
// NarrowToRequirements<G, Req> - Intersect session grants with requirements
// =============================================================================

// =============================================================================
// HasCapability<G, C> - Check if grant has specific capability
// =============================================================================

/**
 * Check if a grant set includes a specific capability.
 * 
 * Convenience passthrough to `Has<G, CapGrant<C>>`.
 * Compile-time type-level check returning type literal `true` or `false`.
 * 
 * @example
 * type G = CapGrant<'execute'> | SecGrant<'SSH_KEY'>;
 * type HasExec = HasCapability<G, 'execute'>;  // true
 * type HasMock = HasCapability<G, 'mock'>;     // false
 */
export type HasCapability<G extends Grant, C extends string> = Has<G, CapGrant<C>>;

// =============================================================================
// HasMode<G, M> - Check if grant has specific execution mode
// =============================================================================

/**
 * Check if a grant set includes a specific execution mode.
 * 
 * Modes are capability grants with 'mode:' prefix.
 * This is a compile-time type-level check.
 * 
 * @example
 * type G = CapGrant<'mode:trace'> | CapGrant<'execute'>;
 * type IsTrace = HasMode<G, 'trace'>;  // true
 * type IsReal = HasMode<G, 'real'>;    // false
 */
export type HasMode<G extends Grant, M extends string> =
    HasCapability<G, `mode:${M}`>;

// =============================================================================
// HasTopology<G, T> - Check if grant has specific topology location
// =============================================================================

/**
 * Check if a grant set includes a specific topology location.
 * 
 * Convenience passthrough to `Has<G, TopoGrant<T>>`.
 * 
 * @example
 * type G = TopoGrant<'prod-web-1'> | CapGrant<'execute'>;
 * type AtProd = HasTopology<G, 'prod-web-1'>;  // true
 * type AtDev = HasTopology<G, 'dev-server'>;   // false
 */
export type HasTopology<G extends Grant, T extends string> = Has<G, TopoGrant<T>>;

// =============================================================================
// HasPlatform<G, P> - Check if grant has specific platform
// =============================================================================

/**
 * Check if a grant set includes a specific platform.
 * 
 * Convenience passthrough to `Has<G, PlatGrant<P>>`.
 * 
 * @example
 * type G = PlatGrant<'linux'> | CapGrant<'execute'>;
 * type IsLinux = HasPlatform<G, 'linux'>;    // true
 * type IsWindows = HasPlatform<G, 'windows'>; // false
 */
export type HasPlatform<G extends Grant, P extends string> = Has<G, PlatGrant<P>>;

// =============================================================================
// HasResource<G, R> - Check if grant has specific resource
// =============================================================================

/**
 * Check if a grant set includes a specific resource.
 * 
 * Convenience passthrough to `Has<G, ResourceGrant<R>>`.
 * 
 * @example
 * type G = ResourceGrant<'ssh-connection'> | CapGrant<'execute'>;
 * type HasSSH = HasResource<G, 'ssh-connection'>;  // true
 * type HasDB = HasResource<G, 'db-pool'>;          // false
 */
export type HasResource<G extends Grant, R extends string> = Has<G, ResourceGrant<R>>;

// =============================================================================
// HasEnv<G, E> - Check if grant has specific environment
// =============================================================================

/**
 * Check if a grant set includes a specific environment.
 * 
 * Convenience passthrough to `Has<G, EnvGrant<E>>`.
 * 
 * @example
 * type G = EnvGrant<'production'> | CapGrant<'execute'>;
 * type IsProd = HasEnv<G, 'production'>;  // true
 * type IsStaging = HasEnv<G, 'staging'>;  // false
 */
export type HasEnv<G extends Grant, E extends string> = Has<G, EnvGrant<E>>;

// =============================================================================
// HasNetwork<G, N> - Check if grant has specific network requirement
// =============================================================================

/**
 * Check if a grant set includes a specific network requirement.
 * 
 * Convenience passthrough to `Has<G, NetGrant<N>>`.
 * 
 * @example
 * type G = NetGrant<'direct-ssh'> | CapGrant<'execute'>;
 * type HasDirectSSH = HasNetwork<G, 'direct-ssh'>;  // true
 * type HasTunnel = HasNetwork<G, 'tunnel'>;          // false
 */
export type HasNetwork<G extends Grant, N extends string> = Has<G, NetGrant<N>>;

// =============================================================================
// NarrowToRequirements<G, Req> - Intersect session grants with requirements
// =============================================================================

/**
 * Narrow a grant set to only include grants matching requirements.
 * Used to create a view of session that only shows required grants.
 * 
 * @example
 * type G = CapGrant<'execute'> | SecGrant<'SSH_KEY'> | SecGrant<'API_TOKEN'>;
 * type Req = SecGrant<'SSH_KEY'>;
 * type Narrowed = NarrowToRequirements<G, Req>;  // SecGrant<'SSH_KEY'>
 */
export type NarrowToRequirements<G extends Grant, Req extends Grant> =
    G extends Req ? G : never;

// =============================================================================
// SecretKeysFor<G> - Utility to get allowed secret keys for a grant set
// =============================================================================

/**
 * Get the union of secret keys available for a grant set.
 * This is the key constraint for Session.getSecret().
 * 
 * @example
 * type G = SecGrant<'SSH_KEY'> | SecGrant<'API_TOKEN'> | CapGrant<'execute'>;
 * type Keys = SecretKeysFor<G>;  // 'SSH_KEY' | 'API_TOKEN'
 */
export type SecretKeysFor<G extends Grant> = ExtractSecretKeys<G>;

// =============================================================================
// StateKeysFor<G> - Utility to get allowed state keys for a grant set
// =============================================================================

/**
 * Get the union of state keys available for a grant set.
 * This is the key constraint for pipeline access.
 * 
 * @example
 * type G = StateGrant<'tailscale:ip'> | StateGrant<'ssh:session'> | CapGrant<'execute'>;
 * type Keys = StateKeysFor<G>;  // 'tailscale:ip' | 'ssh:session'
 */
export type StateKeysFor<G extends Grant> = ExtractStateKeys<G>;

// =============================================================================
// UnsafeGrant<Req> - Marker grant for bypassing type-level validation
// =============================================================================

/**
 * Marker grant that satisfies a requirement while flagging it as unsafe.
 * Used by the .unsafe namespace to bypass grant checking at type level.
 * 
 * @example
 * // When calling .unsafe.connect(), the type system treats it as having:
 * type G = ChainGrants | UnsafeGrant<SecGrant<'SSH_KEY'>>;
 * // This satisfies Has<G, SecGrant<'SSH_KEY'>> = true
 */
export type UnsafeGrant<Req extends Grant> = Req & { readonly __unsafe: true };

// =============================================================================
// GatedMethod<R, Method> - Method with its requirement exposed
// =============================================================================

/**
 * A method that declares its grant requirement.
 * When the requirement is not satisfied, the method becomes `never` via Gated,
 * but the requirement can still be extracted for the .unsafe namespace.
 * 
 * @template R - The grant requirement for this method
 * @template Method - The method signature
 */
export interface GatedMethod<R extends Grant, Method> {
    readonly __requires?: R;
    readonly __method?: Method;
}

// =============================================================================
// ExtractRequirement<M> - Extract grant requirement from a GatedMethod
// =============================================================================

/**
 * Extract the grant requirement from a GatedMethod type.
 * Returns `never` if the method doesn't have requirements.
 * 
 * @example
 * type M = GatedMethod<SecGrant<'SSH_KEY'>, () => void>;
 * type Req = ExtractRequirement<M>;  // SecGrant<'SSH_KEY'>
 */
export type ExtractRequirement<M> = M extends GatedMethod<infer R, unknown> ? R : never;

/**
 * Extract the original method from a GatedMethod type.
 */
export type ExtractMethod<M> = M extends GatedMethod<Grant, infer Method> ? Method : M;

// =============================================================================
// SatisfiedAPI<API, G> - Extract methods whose requirements ARE satisfied
// =============================================================================

/**
 * Extract only the methods from API where grant requirements are satisfied.
 * Methods without requirements are always included.
 * Methods with unsatisfied requirements are excluded (become `never`).
 * 
 * @example
 * interface MyAPI {
 *   ping(): void;  // No requirement
 *   connect: Gated<G, SecGrant<'SSH_KEY'>, () => void>;  // Requires SSH_KEY
 * }
 * 
 * type G = CapGrant<'execute'>;  // No SSH_KEY
 * type Visible = SatisfiedAPI<MyAPI, G>;  // { ping(): void }
 */
export type SatisfiedAPI<API, G extends Grant> = {
    [K in keyof API as API[K] extends never ? never : K]: API[K];
};

// =============================================================================
// UnsatisfiedAPI<API, G> - Extract methods whose requirements are NOT satisfied
// =============================================================================

/**
 * Extract methods from API where grant requirements are NOT satisfied.
 * These methods are made available under the .unsafe namespace.
 * 
 * The extracted methods are wrapped to:
 * 1. Expose their original requirement via __requires
 * 2. Provide the method signature for calling
 * 
 * @example
 * interface MyAPI<G extends Grant> {
 *   ping(): void;
 *   connect: Gated<G, SecGrant<'SSH_KEY'>, () => void>;
 * }
 * 
 * type G = CapGrant<'execute'>;  // No SSH_KEY
 * type Hidden = UnsatisfiedAPI<MyAPI<G>, G>;  
 * // { connect: UnsafeWrapper<SecGrant<'SSH_KEY'>, () => void> }
 */
export type UnsatisfiedAPI<API, OriginalAPI, G extends Grant> = {
    [K in keyof API as API[K] extends never ? K : never]:
    K extends keyof OriginalAPI
    ? UnsafeWrapper<ExtractRequirementFromOriginal<OriginalAPI[K]>, ExtractMethodFromOriginal<OriginalAPI[K]>>
    : never;
};

/**
 * Extract requirement from a Gated type in the original (uninstantiated) API.
 */
export type ExtractRequirementFromOriginal<T> =
    T extends GatedMethod<infer R, unknown> ? R : never;

/**
 * Extract method from a Gated type in the original API.
 */
export type ExtractMethodFromOriginal<T> =
    T extends GatedMethod<Grant, infer M> ? M : T;

// =============================================================================
// UnsafeWrapper<Req, Method> - Wrapper for unsafe method access
// =============================================================================

/**
 * Wrapper type for methods accessed via .unsafe namespace.
 * Exposes the requirement for IDE inspection while allowing the call.
 * 
 * @template Req - The unsatisfied grant requirement
 * @template Method - The original method signature
 */
export interface UnsafeWrapper<Req extends Grant, Method> {
    /** The grant requirement that was bypassed (for IDE inspection) */
    readonly __requires?: Req;
    /** Call the method unsafely, bypassing grant validation */
    (...args: Method extends (...args: infer A) => unknown ? A : never):
        Method extends (...args: unknown[]) => infer R ? R : never;
}

// =============================================================================
// SplitAPI<API, G> - Combined type for split API access
// =============================================================================

/**
 * Split an API into satisfied methods at top level and unsatisfied under .unsafe.
 * 
 * @example
 * type Result = SplitAPI<MyAPI<G>, MyAPI<never>, G>;
 * // {
 * //   ping(): void;           // Satisfied - at top level
 * //   unsafe: {
 * //     connect(): void;      // Unsatisfied - under .unsafe
 * //   }
 * // }
 */
export type SplitAPI<API, OriginalAPI, G extends Grant> =
    SatisfiedAPI<API, G> & {
        readonly unsafe: UnsatisfiedAPI<API, OriginalAPI, G>;
    };
