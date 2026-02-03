/**
 * CoreDiagnosticAPI - Aggregates diagnostic data from core extensions
 * 
 * This API lives in the core layer and knows about:
 * - AuditVisitor / AuditCollector
 * - PipelineExtension
 * - Session grants and introspection
 * 
 * It provides the raw diagnostic data that client-layer DiagnosticProvider
 * can facade into developer-friendly APIs.
 * 
 * @module
 */

import type { Session, Observer } from '@mset/session';
import type { Grant } from '@mset/grants';
import type { AuditEntry, AuditCollector } from '@mset/audit';
import { AuditVisitor } from '@mset/audit';

// =============================================================================
// Types
// =============================================================================

/**
 * Record of a grant claim event.
 */
export interface GrantHistoryEntry {
    /** The grant that was claimed */
    grant: string;
    /** Session ID where the claim occurred */
    sessionId: string;
    /** Timestamp of the claim */
    timestamp: Date;
}

/**
 * Complete diagnostic export for validation/serialization.
 */
export interface DiagnosticExport {
    /** Session ID */
    sessionId: string;
    /** Parent session ID if forked */
    parentId?: string;
    /** Current execution mode */
    mode: string | undefined;
    /** Accumulated topology path */
    topologyPath: readonly string[];
    /** All grants as strings */
    grants: readonly string[];
    /** Audit entries */
    auditEntries: readonly AuditEntry[];
    /** Pipeline state if available */
    pipelineState?: Record<string, unknown>;
    /** Export timestamp (ISO 8601) */
    timestamp: string;
}

/**
 * Core Diagnostic API for aggregating diagnostic data.
 */
export interface CoreDiagnosticAPI {
    /**
     * Get all audit entries for this session lineage.
     * Returns empty array if no AuditVisitor is registered.
     */
    getAuditEntries(): readonly AuditEntry[];

    /**
     * Get pipeline state if PipelineExtension exists.
     * Returns undefined if no pipeline extension.
     */
    getPipelineState(): Record<string, unknown> | undefined;

    /**
     * Get history of grant claims from audit entries.
     * Returns empty array if no AuditVisitor is registered.
     */
    getGrantHistory(): readonly GrantHistoryEntry[];

    /**
     * Get accumulated topology path from session.
     */
    getTopologyPath(): readonly string[];

    /**
     * Get current execution mode from capabilities.
     */
    getMode(): string | undefined;

    /**
     * Export all diagnostic data as JSON-serializable object.
     */
    exportDiagnostics(): DiagnosticExport;
}

// =============================================================================
// Implementation
// =============================================================================

/**
 * Find the AuditCollector from registered visitors.
 */
function findAuditCollector(visitors: readonly Observer[] | undefined): AuditCollector | undefined {
    if (!visitors) {
        return undefined;
    }
    for (const visitor of visitors) {
        if (visitor instanceof AuditVisitor) {
            // AuditVisitor has a collector property
            return (visitor as any).collector as AuditCollector;
        }
    }
    return undefined;
}

/**
 * Extract mode from capabilities list.
 * Looks for patterns like 'mode:trace', 'mode:real', etc.
 */
function extractMode(capabilities: readonly string[]): string | undefined {
    for (const cap of capabilities) {
        if (cap.startsWith('mode:')) {
            return cap.slice(5); // Remove 'mode:' prefix
        }
    }
    return undefined;
}

/**
 * Convert grants to readable strings.
 */
function grantsToStrings(grants: readonly Grant[] | undefined): readonly string[] {
    if (!grants) {
        return [];
    }
    return grants.map(g => {
        // Grants are branded types - try to extract useful info
        if (typeof g === 'object' && g !== null) {
            const grantObj = g as Record<string, unknown>;
            if ('type' in grantObj) {
                return String(grantObj.type);
            }
            if ('name' in grantObj) {
                return String(grantObj.name);
            }
        }
        return String(g);
    });
}

/**
 * Create CoreDiagnosticAPI for a given session.
 * 
 * This function aggregates data from:
 * - Session visitors (to find AuditCollector)
 * - Session extensions (to find PipelineExtension)
 * - Session introspection (grants, capabilities, topology)
 * 
 * @param session - The session to create diagnostic API for
 * @returns CoreDiagnosticAPI instance
 */
export function createCoreDiagnosticAPI(session: Session<Grant>): CoreDiagnosticAPI {
    const sessionId = session.id;

    return {
        getAuditEntries(): readonly AuditEntry[] {
            const collector = findAuditCollector(session.visitors);
            if (!collector) {
                return [];
            }
            // Return entries for this session and its lineage
            return collector.forSession(sessionId);
        },

        getPipelineState(): Record<string, unknown> | undefined {
            // Try to get pipeline extension
            try {
                const ext = session.getExtension?.('pipeline');
                if (ext && typeof ext === 'object' && 'getPipeline' in ext) {
                    const pipeline = (ext as any).getPipeline();
                    if (pipeline && typeof pipeline.getState === 'function') {
                        return pipeline.getState();
                    }
                }
            } catch {
                // Extension not found or incompatible - graceful fallback
            }
            return undefined;
        },

        getGrantHistory(): readonly GrantHistoryEntry[] {
            const collector = findAuditCollector(session.visitors);
            if (!collector) {
                return [];
            }

            // Filter claim entries and convert to GrantHistoryEntry
            const claimEntries = collector.forAction('claim');
            return claimEntries.map(entry => ({
                grant: entry.details?.grant
                    ? String(entry.details.grant)
                    : 'unknown',
                sessionId: entry.sessionId,
                timestamp: entry.timestamp,
            }));
        },

        getTopologyPath(): readonly string[] {
            // Use session's topology accessor
            return session.topology ?? [];
        },

        getMode(): string | undefined {
            const capabilities = session.capabilities ?? [];
            return extractMode(capabilities);
        },

        exportDiagnostics(): DiagnosticExport {
            return {
                sessionId: session.id,
                parentId: session.parentId,
                mode: this.getMode(),
                topologyPath: this.getTopologyPath(),
                grants: grantsToStrings(session.grants),
                auditEntries: this.getAuditEntries(),
                pipelineState: this.getPipelineState(),
                timestamp: new Date().toISOString(),
            };
        },
    };
}
