/**
 * Upgrade Providers - Re-export barrel for backwards compatibility
 * 
 * This file re-exports from the split files:
 * - kernel-layers.ts - Kernel layer stack (MergingKernel, StrategicKernel, GrantKernel)
 * - session-kernel.ts - Session integration (SessionKernel, SessionPlugin)
 * 
 * @module
 */

// =============================================================================
// Re-exports from kernel-layers.ts
// =============================================================================

export {
    // Type utilities
    type UseResult,
    type WithGrants,

    // Layer 1: MergingKernel
    type MergingKernel,
    MergeUpgrade,

    // Layer 2: StrategicKernel
    type MergeStrategy,
    type NamespaceStrategy,
    type StrategicKernel,
    StrategyUpgrade,

    // Layer 3: GrantKernel
    type GrantAwarePlugin,
    type GrantError,
    type GrantKernel,
    GrantUpgrade,

    // Factory
    createFullKernel,

    // From sealed-kernel
    SealedKernel,
    type ChainProjection,
    type Plugin,
    type AnyPlugin,
    type KernelMeta,
} from './kernel-layers.js';

// =============================================================================
// Re-exports from session-kernel.ts
// =============================================================================

export {
    // Layer 4: SessionKernel
    type SessionKernel,
    type SessionPlugin,
    type SessionUpgradeOptions,
    createSessionUpgrade,
    createSessionKernelFromSession,

    // DomainService pattern (new)
    type Domain,
    type DomainService,
    type CoreService,
    type MsetService,
    type InfraService,
} from './session-kernel.js';
