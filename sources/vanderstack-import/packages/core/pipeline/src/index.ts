/**
 * @mset/pipeline - Compile-time state dependency tracking
 * 
 * This package provides:
 * - AuditedPipeline<A>: Phantom type tracking of state dependencies
 * - PipelineExtension: Auto-capture via Observer hooks
 * - StateRegistry: Module augmentation for type-safe state keys
 * 
 * ## Zero Burden for Baseline Audit
 * 
 * The extension auto-captures:
 * - Provider attachments (onUse)
 * - Secret resolutions (onSecretResolve)
 * - Grant claims (onClaim)
 * - Session forks (onFork)
 * 
 * ## Opt-In for Custom State
 * 
 * Providers can explicitly track custom state:
 * 
 * @example
 * ```typescript
 * // Declare state in StateRegistry
 * declare module '@mset/types' {
 *     interface StateRegistry {
 *         'tailscale:device-ip': string;
 *     }
 * }
 * 
 * // Use in provider
 * const pipeline = session.getExtension<PipelineExtension>('pipeline')?.getPipeline();
 * pipeline?.set('tailscale:device-ip', ip, 'TailscaleProvider');
 * ```
 * 
 * @packageDocumentation
 */

// State registry types
export type { StateKey, StateValue } from './state-registry.js';

// State events
export type {
    StateEvent,
    ValueSetEvent,
    ValueReadEvent,
    TransformationEvent,
    AuditTrace
} from './state-events.js';

// Core pipeline
export { AuditedPipeline, createPipeline, type NavigationData } from './audited-pipeline.js';

// DomainExtension
export { PipelineExtension, createPipelineExtension } from './extension.js';

// Deployment state machine
export {
    DeploymentStateMachine,
    createDeployment,
} from './deployment-state-machine.js';

export type {
    DeploymentState,
    DeploymentStep,
    DeploymentSession,
    DeploymentOptions,
    DeploymentResult,
    DeploymentEvents,
} from './deployment-state-machine.js';

