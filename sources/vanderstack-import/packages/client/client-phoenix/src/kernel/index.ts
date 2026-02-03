/**
 * Phoenix Kernel Factory
 * 
 * Provides factory functions for creating kernels at different levels:
 * - createSealedKernel() - Pure mechanism, no grants
 * - createKernel() - SessionKernel with grants (via CoreProvider)
 * - mset() - Full chain with SessionFacade
 * 
 * The architecture demonstrates kernel adaptability:
 * SealedKernel → CoreProvider → SessionKernel<G> → FeatureProviders
 */

import type { Grant, CapGrant } from '@mset/grants';
import { capGrant, createValidatedClaim } from '@mset/grants';
import type { Session } from '@mset/session';
import { createSession, TopologyExtension, SecretsExtension, ExecutorExtension } from '@mset/session';
import { registerExecutor, traceExecutor, mockExecutor, realExecutor } from '@mset/executor';
import { getDefaultSecretChain } from '@mset/secrets';
import { createTopologyGraph, type TopologyGraph } from '@mset/topology';

import { SealedKernel, type ChainProjection } from '../core/sealed-kernel.js';
import {
    createSessionKernelFromSession,
    type SessionKernel,
    type SessionPlugin,
} from '../core/kernel-exports.js';
import { wrapSession } from '../chain-session.js';
import { SessionFacade, type SessionFacadeAPI } from '../services/session/index.js';
import { ClaimService, type ClaimAPI } from '../services/claim/index.js';
import { ProfileService, type ProfileAPI } from '../services/profile/index.js';
import { ExecService, type ExecAPI } from '../services/exec/index.js';
import { NavigationService, type NavigationAPI } from '../services/navigation/index.js';
import { ModeService, type ModeServiceAPI } from '../services/mode/index.js';
import { GuardService, type GuardAPI } from '../services/guard/index.js';
import { ExplainService, type ExplainAPI } from '../services/explain/index.js';
import { SecretService, type SecretAPI } from '../services/secret/index.js';

// Feature API Registry providers
import { UnsafeService } from '../services/unsafe-service.js';
import { SafeService } from '../services/safe-service.js';
import { FeatureAPIRegistryService } from '../services/feature-api-registry-service.js';

// =============================================================================
// Factory Options
// =============================================================================

/**
 * Options for kernel creation.
 */
export interface CreateKernelOptions {
    /** Topology graph for navigation validation */
    topology?: TopologyGraph;
    /** Initial mode (default: 'trace') */
    mode?: 'trace' | 'mock' | 'real';
}

// =============================================================================
// Chain Types
// =============================================================================

/**
 * Chain type returned by mset().
 * 
 * This is SessionKernel with core providers auto-attached:
 * - SessionFacade: getSession()
 * - ClaimService: validateClaim(), validateClaimMany(), claim()
 * - ProfileService: useProfile()
 * - ExecService: exec(), execScript()
 * - NavigationService: ssh(), pct(), docker()
 * - ModeService: setMode(), promoteTo(), demoteTo(), getMode()
 * - GuardService: requireCapability(), requireSecret(), guardHasCapability(), guardHasSecret(), assertCapability()
 * - ExplainService: explainAccess(), listCapabilities(), showSession(), describeSession()
 * - SecretService: resolveSecret(), requireSecret(), claimSecret()
 */
export type ChainWithSession<G extends Grant> = SessionKernel<G> & SessionFacadeAPI<G> & ClaimAPI<G> & ProfileAPI<G> & ExecAPI & NavigationAPI<G> & ModeServiceAPI<G> & GuardAPI<G> & ExplainAPI<G> & SecretAPI<G>;

// =============================================================================
// Executor Registration
// =============================================================================

let executorsRegistered = false;
function ensureExecutorsRegistered() {
    if (executorsRegistered) return;
    registerExecutor(traceExecutor);
    registerExecutor(mockExecutor);
    registerExecutor(realExecutor);
    executorsRegistered = true;
}

// =============================================================================
// Factory Functions
// =============================================================================

/**
 * Create a pure kernel with no grant awareness.
 * 
 * This is the purest form of the kernel - just use().
 * 
 * @example
 * const pure = createSealedKernel();
 */
export function createSealedKernel(): SealedKernel {
    return new SealedKernel();
}

/**
 * Create a grant-aware SessionKernel with Session.
 * 
 * This creates a full kernel ready for using SessionFeatureProviders.
 * 
 * @param options - Configuration options
 * @returns SessionKernel with initial mode grant
 * 
 * @example
 * const kernel = createKernel();
 * // Type: SessionKernel<CapGrant<'mode:trace'>>
 */
export function createKernel<M extends 'trace' | 'mock' | 'real' = 'trace'>(
    options: CreateKernelOptions & { mode?: M } = {}
): SessionKernel<CapGrant<`mode:${M}`>> {
    // Ensure executors are registered
    ensureExecutorsRegistered();

    // Create topology graph (empty by default)
    const topology = options.topology ?? createTopologyGraph();

    // Create base session with core extensions
    const baseSession = createSession()
        .extend(new TopologyExtension(topology))
        .extend(new SecretsExtension(getDefaultSecretChain()))
        .extend(new ExecutorExtension());

    // Add initial mode grant
    const mode = options.mode ?? 'trace' as M;
    const modeGrant = capGrant(`mode:${mode}`) as CapGrant<`mode:${M}`>;

    // Create validated claim for bootstrap (source: bootstrap)
    const modeClaim = createValidatedClaim(modeGrant, 'bootstrap', 'createKernel');

    // Create session with mode grant
    const session = baseSession.fork({ add: [modeClaim] }) as Session<CapGrant<`mode:${M}`>>;

    // Wrap as IChainSession and create SessionKernel
    const chainSession = wrapSession(session);
    return createSessionKernelFromSession(chainSession);
}

/**
 * Create a full chain with SessionFacade auto-attached.
 * 
 * Equivalent to: createKernel().evolve(SessionFacade)
 * 
 * This is the primary factory for most use cases.
 * 
 * @param options - Configuration options
 * @returns SessionKernel with SessionFacade attached
 * 
 * @example
 * const chain = mset();
 * const session = chain.getSession();      // From SessionFacade
 * const loc = chain.getCurrentLocation(); // 'local'
 * 
 * @example
 * const result = await mset()
 *     .use(ExecService)
 *     .exec('uptime');
 */
export function mset<M extends 'trace' | 'mock' | 'real' = 'trace'>(
    options: CreateKernelOptions & { mode?: M } = {}
): ChainWithSession<CapGrant<`mode:${M}`>> {
    const kernel = createKernel(options);

    // Build the full chain with Feature API Registry
    // 
    // Note: Casts are required because:
    // 1. SessionFacade uses invariant Grant type (not generic over G)
    // 2. Provider chain accumulates types but TypeScript can't infer through
    //    multiple .use() calls with UpgradeProviders (HasUse → HasSession etc)
    //
    // These casts are SAFE at the factory boundary because:
    // - createKernel<M>() guarantees session has CapGrant<`mode:${M}`>
    // - Providers don't add/remove grants, only expose APIs
    const chain = (kernel as SessionKernel<CapGrant<`mode:${M}`>>)
        .use(SessionFacade as unknown as SessionPlugin<CapGrant<`mode:${M}`>, any>)
        .use(ClaimService as SessionPlugin<CapGrant<`mode:${M}`>, ClaimAPI<Grant>>)
        .use(ProfileService as SessionPlugin<CapGrant<`mode:${M}`>, ProfileAPI<Grant>>)
        .use(ExecService as SessionPlugin<CapGrant<`mode:${M}`>, ExecAPI>)
        .use(NavigationService as SessionPlugin<CapGrant<`mode:${M}`>, NavigationAPI<Grant>>)
        .use(ModeService as SessionPlugin<CapGrant<`mode:${M}`>, ModeServiceAPI<Grant>>)
        .use(GuardService as SessionPlugin<CapGrant<`mode:${M}`>, GuardAPI<Grant>>)
        .use(ExplainService as SessionPlugin<CapGrant<`mode:${M}`>, ExplainAPI<Grant>>)
        .use(SecretService as SessionPlugin<CapGrant<`mode:${M}`>, SecretAPI<Grant>>);

    const evolved = (chain as unknown as SessionKernel<CapGrant<`mode:${M}`>>)
        .use(UnsafeService as unknown as SessionPlugin<CapGrant<`mode:${M}`>, any>)
        .use(SafeService as unknown as SessionPlugin<CapGrant<`mode:${M}`>, any>)
        .use(FeatureAPIRegistryService as unknown as SessionPlugin<CapGrant<`mode:${M}`>, any>);

    return evolved as unknown as ChainWithSession<CapGrant<`mode:${M}`>>;
}

// =============================================================================
// Re-exports for convenience
// =============================================================================

export { SealedKernel } from '../core/sealed-kernel.js';
export { SessionFacade, type SessionFacadeAPI } from '../services/session/index.js';
export { ClaimService, type ClaimAPI } from '../services/claim/index.js';
export { ProfileService, type ProfileAPI, type MergeProfileAPIs } from '../services/profile/index.js';
export { ExecService, type ExecAPI } from '../services/exec/index.js';
export { NavigationService, type NavigationAPI } from '../services/navigation/index.js';
export { ModeService, type ModeServiceAPI, type ExecutionMode, type ModeGrant } from '../services/mode/index.js';
export { GuardService, type GuardAPI } from '../services/guard/index.js';
export { ExplainService, type ExplainAPI, type SessionSummary } from '../services/explain/index.js';
export { SecretService, type SecretAPI } from '../services/secret/index.js';

// Standard Profiles
export {
    MinimalProfile,
    DevProfile,
    ProdProfile,
    NavigationProfile,
} from '../profiles/index.js';

// Re-export kernel types
export type {
    SessionKernel,
    SessionPlugin,
    Plugin,
    ChainProjection
} from '../core/kernel-exports.js';

// =============================================================================
// Feature API Registry Architecture
// =============================================================================
// =============================================================================
// New Feature API Registry Architecture (recommended)
// =============================================================================

// Exposure capability markers
export { UnsafeService, type KernelWithUnsafe } from '../services/unsafe-service.js';
export { SafeService, type KernelWithSafe } from '../services/safe-service.js';

// Feature API Registry orchestrator
export {
    FeatureAPIRegistryService,
    type RegistryKernel,
} from '../services/feature-api-registry-service.js';

// Exposure capability types and guards
export {
    type HasUnsafeExposure,
    type HasSafeExposure,
    type HasFeatureRegistry,
    type FeatureRegistration,
    type RegistryConflictStrategy,
    hasUnsafeExposure,
    hasSafeExposure,
    hasFeatureRegistry,
} from '../core/exposure-capabilities.js';
