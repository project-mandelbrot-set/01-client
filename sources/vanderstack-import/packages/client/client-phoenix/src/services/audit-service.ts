/**
 * AuditService - Observability for Session Operations
 * 
 * This Plugin adds auditing capabilities to a kernel by leveraging
 * the @mset/audit core package.
 * 
 * Design: Thin wrapper around @mset/audit - no re-implementation.
 * 
 * @example
 * // Basic usage with global collector
 * const kernel = createSessionKernelFromSession(session)
 *     .use(AuditService);
 * 
 * // Get audit log
 * const entries = kernel.getAuditLog();
 * 
 * @example
 * // Custom collector
 * import { AuditCollector } from '@mset/audit';
 * 
 * const collector = new AuditCollector();
 * const kernel = createSessionKernelFromSession(session)
 *     .use(createAuditService({ collector }));
 * 
 * @module
 */

import type { Grant } from '@mset/grants';
import type { Plugin } from '../core/sealed-kernel.js';
import type { HasSession } from '../core/capabilities.js';
import {
    AuditVisitor,
    AuditCollector,
    globalAudit,
    type AuditEntry,
    type EvidenceEntry,
} from '@mset/audit';

// =============================================================================
// HasAuditing Capability
// =============================================================================

/**
 * Capability marker for kernels with auditing.
 * 
 * Exposes methods to access the audit log from @mset/audit.
 */
export interface HasAuditing {
    /** Marker for type detection */
    readonly __hasAuditing: true;
    /** Get the audit log entries */
    getAuditLog(): readonly AuditEntry[];
    /** Get evidence entries (StateGrant-style captures) */
    getEvidence(): readonly EvidenceEntry[];
    /** Clear the audit log */
    clearAuditLog(): void;
    /** Get the underlying collector for advanced use */
    getAuditCollector(): AuditCollector;
}

/**
 * Type guard for HasAuditing capability.
 */
export function hasAuditing(kernel: unknown): kernel is HasAuditing {
    return (
        typeof kernel === 'object' &&
        kernel !== null &&
        '__hasAuditing' in kernel &&
        (kernel as HasAuditing).__hasAuditing === true
    );
}

// =============================================================================
// AuditService Options
// =============================================================================

/**
 * Options for AuditService.
 */
export interface AuditServiceOptions {
    /**
     * Custom collector (default: globalAudit from @mset/audit).
     * 
     * Using globalAudit means all sessions share the same audit log,
     * which is typically what you want for enterprise observability.
     */
    collector?: AuditCollector;
}

// =============================================================================
// AuditService Implementation
// =============================================================================

/**
 * Create an AuditService with custom options.
 * 
 * This is a thin wrapper around @mset/audit that:
 * 1. Registers an AuditVisitor on the session
 * 2. Exposes getAuditLog() and related methods on the kernel
 * 
 * All the actual audit logic lives in @mset/audit.
 */
export function createAuditService<G extends Grant>(
    options: AuditServiceOptions = {}
): Plugin<HasSession<G>, HasAuditing> {
    const collector = options.collector ?? globalAudit;

    return {
        name: 'AuditService',

        attach(kernel: HasSession<G>): HasAuditing {
            // Get the session and register the visitor from @mset/audit
            const session = kernel.getSession();
            const visitor = new AuditVisitor(collector);
            // This is the bridge between client and core - AuditService is
            // the designated place for registering the audit visitor.
            // eslint-disable-next-line @mset/no-session-internals
            session.registerVisitor(visitor);

            // Return auditing capabilities to be merged onto kernel
            return {
                __hasAuditing: true as const,
                getAuditLog: () => collector.entries,
                getEvidence: () => collector.getEvidence(),
                clearAuditLog: () => collector.clear(),
                getAuditCollector: () => collector,
            };
        },
    };
}

/**
 * Default AuditService with global collector.
 * 
 * Uses globalAudit from @mset/audit for unified observability.
 */
export const AuditService = createAuditService();

// =============================================================================
// Re-exports from @mset/audit for convenience
// =============================================================================

export { AuditCollector, AuditVisitor, globalAudit } from '@mset/audit';
export type { AuditEntry, AuditAction, AuditTrail, EvidenceEntry } from '@mset/audit';
