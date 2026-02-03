/**
 * PipelineExtension - Auto-wiring for audit pipeline
 * 
 * This extension implements the Auto-Wired Hybrid pattern:
 * - Automatically captures events via existing Observer hooks
 * - Provides opt-in explicit state API for custom state
 * - Zero burden on provider authors for baseline audit
 * 
 * @example
 * // Auto-wired in @mset/client factory
 * const session = createSession()
 *     .extend(new PipelineExtension());
 * 
 * // Providers work unchanged - events captured automatically
 * const ssh = SshProvider.attach(session);  // Captured!
 * await session.getSecret('SSH_KEY');       // Captured!
 * 
 * // Opt-in for custom state
 * const pipeline = session.getExtension<PipelineExtension>('pipeline')?.getPipeline();
 * pipeline?.set('custom:state', value, 'MyProvider');
 */

import type { Grant } from '@mset/grants';
import type { Observer } from '@mset/session';
import { AuditedPipeline, createPipeline } from './audited-pipeline.js';
import type { StateKey } from './state-registry.js';
import type { AuditTrace } from './state-events.js';

/**
 * PipelineExtension provides automatic event capture and explicit state API.
 * 
 * Note: This extension implements only Observer (observation pattern).
 * We don't intercept operations - we just observe them for audit purposes.
 */
export class PipelineExtension implements Observer {
    readonly name = 'pipeline';

    private pipeline: AuditedPipeline<any>;
    private sessionId = '';

    constructor(parentPipeline?: AuditedPipeline<any>) {
        this.pipeline = parentPipeline
            ? new AuditedPipeline(parentPipeline)
            : createPipeline();
    }

    // =========================================================================
    // Observer Implementation (Auto-Capture)
    // =========================================================================

    /**
     * Capture grant claims.
     */
    onClaim(sessionId: string, grant: Grant): void {
        this.sessionId = sessionId;
        // Record as a transformation: grant -> authorized
        this.pipeline.set(
            `_internal:grant:${JSON.stringify(grant)}` as any,
            true as any,
            'claim'
        );
    }

    /**
     * Capture forks for lineage tracking.
     */
    onFork(parentId: string, childId: string): void {
        this.pipeline.set(
            `_internal:fork:${childId}` as any,
            { parentId, childId } as any,
            'fork'
        );
    }

    /**
     * Capture provider usage.
     */
    onUse(sessionId: string, providerName: string): void {
        this.sessionId = sessionId;
        this.pipeline.set(
            `_internal:provider:${providerName}` as any,
            { sessionId, timestamp: new Date() } as any,
            providerName
        );
    }

    /**
     * Capture session closure.
     */
    onClose(sessionId: string): void {
        this.pipeline.set(
            `_internal:close:${sessionId}` as any,
            { timestamp: new Date() } as any,
            'close'
        );
    }

    /**
     * Capture secret resolution.
     */
    onSecretResolve(sessionId: string, key: string): void {
        this.sessionId = sessionId;
        this.pipeline.set(
            `_internal:secret:${key}` as any,
            { resolved: true, timestamp: new Date() } as any,
            'SecretsExtension'
        );
    }

    // =========================================================================
    // Explicit State API (Opt-In)
    // =========================================================================

    /**
     * Get the pipeline for explicit state operations.
     * 
     * @example
     * const pipeline = session.getExtension<PipelineExtension>('pipeline')?.getPipeline();
     * pipeline?.set('tailscale:device-ip', ip, 'TailscaleProvider');
     */
    getPipeline<A extends StateKey = never>(): AuditedPipeline<A> {
        return this.pipeline as AuditedPipeline<A>;
    }

    /**
     * Export the audit trace.
     */
    exportTrace(): AuditTrace {
        return this.pipeline.exportTrace();
    }

    /**
     * Create an extension for a child session.
     * Inherits the pipeline state.
     */
    createChildExtension(): PipelineExtension {
        return new PipelineExtension(this.pipeline);
    }
}

/**
 * Create a pipeline extension instance.
 */
export function createPipelineExtension(): PipelineExtension {
    return new PipelineExtension();
}
