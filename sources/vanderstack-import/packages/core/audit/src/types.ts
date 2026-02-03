/**
 * Audit Types - Data structures for operation recording
 *
 * Types are now imported from @mset/types to allow module augmentation.
 */

import type { Grant } from '@mset/grants';
import type { AuditEvent, AuditEventData } from '@mset/types';

/**
 * Types of auditable actions - now imported from @mset/types
 * Plugins can extend via module augmentation:
 *
 * @example
 * declare module '@mset/types' {
 *     interface AuditEvents {
 *         'k8s:pod-created': { namespace: string; pod: string };
 *     }
 * }
 */
export type AuditAction = AuditEvent;

/**
 * Evidence entry for detailed audit tracking
 */
export interface EvidenceEntry {
    /** Type of evidence event */
    eventType: AuditEvent;
    /** Timestamp of the event */
    timestamp: Date;
    /** Human-readable description */
    description: string;
    /** Event-specific data */
    data: Record<string, unknown>;
    /** Source that generated this evidence (e.g., provider name) */
    source?: string;
}

/**
 * A single audit log entry
 */
export interface AuditEntry {
    /** Unique identifier for this entry */
    id: string;

    /** Timestamp of the action */
    timestamp: Date;

    /** The type of action */
    action: AuditAction;

    /** Human-readable description */
    description: string;

    /** The session ID where this action occurred */
    sessionId: string;

    /** Parent session ID (if forked) */
    parentSessionId?: string;

    /** Command or operation details */
    details?: {
        command?: string;
        grant?: Grant;
        provider?: string;
        result?: 'success' | 'failure';
        error?: string;
        durationMs?: number;
        evidence?: EvidenceEntry;
    };

    /** Execution mode used */
    mode?: 'trace' | 'mock' | 'dry-run' | 'execute';
}

/**
 * An audit trail containing multiple entries
 */
export interface AuditTrail {
    /** All entries in chronological order */
    entries: AuditEntry[];

    /** Get entries for a specific session */
    forSession(sessionId: string): AuditEntry[];

    /** Get entries of a specific action type */
    forAction(action: AuditAction): AuditEntry[];

    /** Export as JSON */
    toJSON(): object;
}
