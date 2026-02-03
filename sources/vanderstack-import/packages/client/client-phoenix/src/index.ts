/**
 * @mset/client-fluent - Public API
 *
 * DX-focused fluent API for infrastructure workflows.
 * Use this for quick prototyping and troubleshooting.
 *
 * @example
 * import { mset, unwrap } from '@mset/client-fluent';
 *
 * // Quick prototyping with trace enabled
 * const result = await mset({ trace: true })
 *     .vault()
 *     .ssh('gateway', { keySecret: 'SSH_KEY' })
 *     .exec('uptime');
 *
 * // Generate explicit code for production
 * console.log(unwrap(result));
 *
 * @example
 * // Inspect topology as you navigate
 * const chain = mset().ssh('proxmox-1').pct(100);
 * console.log(chain.inspectTopology());
 * // Topology State:
 * //   currentHost: proxmox-1:lxc:100
 * //   path: local → proxmox-1 → proxmox-1:lxc:100
 */

export {
    unwrap,
    registerUnwrapHandler,
    clearUnwrapHandlers,
    listUnwrapHandlers
} from './unwrap.js';
export type { UnwrapOptions, UnwrapHandler, UnwrapSession } from './unwrap.js';

// Chain builder - scripting-like DX
// mset() now includes Feature API Registry by default
export { mset, createKernel, createSealedKernel, type SessionKernel } from './kernel/index.js';
// Note: SessionKernel is the unified kernel type; ChainKernel is deprecated
export type {
    MsetOptions,
    MsetTraceRecord,
    ChainExecResult,
    ChainStreamChunk,
    ChainSession,
    ExecOptions,
    SshOptions,
    WriteFileOptions,
    ReadFileOptions,
    ReadFileResult,
    SessionOptions,
    LogsOptions,
    LogsResult,
    SnapshotCategory,
    SnapshotOptions,
    SnapshotResult,
    HasCommandsResult,
    RebootOptions,
    RebootResult,
    ServiceHelper,
    ServiceStatusResult,
    WaitForOptions,
    WaitForResult,
    WaitForPredicate,
    RootChainBuilder,
    VaultChainBuilder,
    SshChainBuilder,
    LxcChainBuilder,
    DockerChainBuilder,
} from './types.js';

// Provider composition types (unified system)
export type {
    Plugin,
    ChainProjection,
    SessionPlugin,
} from './kernel/index.js';

// Feature API Registry - new architecture for .unsafe and conflict handling
export {
    UnsafeService,
    SafeService,
    FeatureAPIRegistryService,
    type KernelWithUnsafe,
    type KernelWithSafe,
    type RegistryKernel,
    type HasUnsafeExposure,
    type HasSafeExposure,
    type HasFeatureRegistry,
    type RegistryConflictStrategy,
} from './kernel/index.js';

// Auditing - observability for session operations
// Now a thin wrapper around @mset/audit
export {
    AuditService,
    createAuditService,
    hasAuditing,
    // Re-exports from @mset/audit
    AuditCollector,
    AuditVisitor,
    globalAudit,
} from './services/audit-service.js';
export type {
    HasAuditing,
    AuditServiceOptions,
    AuditEntry,
    AuditAction,
    AuditTrail,
    EvidenceEntry,
} from './services/audit-service.js';

// =============================================================================
// Typed Chain Builder (Unified Topology-Aware Interfaces)
// =============================================================================

// Unified Typed Chain Interfaces - type-accumulating chain with topology tracking
export type {
    TypedChainThenable,
    TypedPromotableChain,
    TypedSshChain,
    TypedLxcChain,
    TypedDockerChain,
    TypedVaultChain,
    TypedRootChain,
    TopologyOf,
    CurrentHostOf,
    CurrentPlatformOf,
} from './typed-chain-interfaces.js';

// Schema-Aware Typed Chain Types (for mset<MyTopology>())
export type {
    TypedRootChainImpl,
    TypedVaultChainImpl,
    TypedSshChainImpl,
    TypedLxcChainImpl,
    TypedDockerChainImpl,
    SchemaOf,
    IsValidHost,
    ValidHost,
} from './typed-chain-schema.js';

// =============================================================================
// Profiles - Batteries-Included Configuration Presets
// =============================================================================

export {
    // Profile factory
    createProfile,
    isProfile,
    // Built-in profiles
    profile,
    minimalProfile,
    debugProfile,
    powerProfile,
    enterpriseProfile,
    testProfile,
    // Configure function for project setup
    configure,
    isConfiguredMset,
} from './profiles.js';

export type {
    MsetProfile,
    CreateProfileOptions,
    ProfileVaultConfig,
    ProfileTelemetryConfig,
    ProfileTopology,
    ConfigureOptions,
    ConfiguredMset,
    ResolvedConfig,
} from './profiles.js';

// Profile provider mappings (documentation)
export {
    PROFILE_PROVIDERS,
    getProfileProviders,
    type ProfileName,
} from './profile-services.js';

// =============================================================================
// Lazy Execution (Builder Pattern)
// =============================================================================

export {
    LazyService,
    type LazyAPI,
    type PendingExec,
    type PendingClaim,
    type PendingOperation,
    type ExecutionPlan,
    type ValidationResult,
    type PlanAST,
} from './services/lazy/index.js';
