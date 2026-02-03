/**
 * AuditCollector - Automatic operation recording
 */

import type { Grant } from '@mset/grants';
import type { AuditEvent } from '@mset/types';
import type { AuditEntry, AuditAction, AuditTrail, EvidenceEntry } from './types.js';

/**
 * Generates unique IDs for audit entries
 */
function generateId(): string {
    return `audit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * AuditCollector records all operations automatically.
 * No configuration needed - just use it.
 */
export class AuditCollector implements AuditTrail {
    entries: AuditEntry[] = [];
    evidence: EvidenceEntry[] = [];

    /**
     * Capture evidence for audit trail (StateGrant-style).
     * 
     * @example
     * ```typescript
     * session.audit.captureEvidence('secret:resolved', {
     *     name: 'PROXMOX_API_TOKEN',
     *     source: 'vault',
     * });
     * ```
     */
    captureEvidence(
        eventType: AuditEvent,
        data: Record<string, unknown>,
        source?: string
    ): EvidenceEntry {
        const entry: EvidenceEntry = {
            eventType,
            timestamp: new Date(),
            description: this.describeEvidenceEvent(eventType, data),
            data,
            source,
        };
        this.evidence.push(entry);

        // Also record as an audit entry for unified trail
        this.record(
            'evidence',
            source ?? 'system',
            entry.description,
            { evidence: entry }
        );

        return entry;
    }

    /**
     * Generate human-readable description for evidence events.
     */
    private describeEvidenceEvent(eventType: AuditEvent, data: Record<string, unknown>): string {
        switch (eventType) {
            case 'secret:resolved':
                return `Secret '${data.name ?? 'unknown'}' resolved from ${data.source ?? 'unknown'}`;
            case 'secret:missed':
                return `Secret '${data.name ?? 'unknown'}' was requested but not found`;
            case 'provider:invoked':
                return `Provider '${data.provider ?? 'unknown'}' method '${data.method ?? 'unknown'}' invoked`;
            case 'command:executed':
                return `Command executed: ${String(data.command ?? 'unknown').substring(0, 50)}`;
            case 'lxc:entered':
                return `Entered LXC container ${data.vmid ?? data.container ?? 'unknown'}`;
            case 'ssh:connected':
                return `SSH connected to ${data.host ?? 'unknown'}`;
            case 'file:read':
                return `File read: ${data.path ?? 'unknown'}`;
            case 'file:written':
                return `File written: ${data.path ?? 'unknown'}`;
            case 'state:changed':
                return `State changed: ${data.description ?? 'unknown operation'}`;
            default:
                return `Evidence: ${eventType}`;
        }
    }

    /**
     * Get all evidence entries.
     */
    getEvidence(): EvidenceEntry[] {
        return this.evidence;
    }

    /**
     * Get evidence by event type.
     */
    getEvidenceByType(eventType: AuditEvent): EvidenceEntry[] {
        return this.evidence.filter(e => e.eventType === eventType);
    }


    /**
     * Record an action
     */
    record(
        action: AuditAction,
        sessionId: string,
        description: string,
        details?: AuditEntry['details'],
        parentSessionId?: string,
        mode?: AuditEntry['mode']
    ): AuditEntry {
        const entry: AuditEntry = {
            id: generateId(),
            timestamp: new Date(),
            action,
            sessionId,
            description,
            details,
            parentSessionId,
            mode,
        };

        this.entries.push(entry);
        return entry;
    }

    /**
     * Record an exec action
     */
    recordExec(
        sessionId: string,
        command: string,
        mode: AuditEntry['mode'],
        result: 'success' | 'failure',
        durationMs?: number,
        error?: string
    ): AuditEntry {
        return this.record(
            'exec',
            sessionId,
            `Executed: ${command.substring(0, 50)}${command.length > 50 ? '...' : ''}`,
            { command, result, durationMs, error },
            undefined,
            mode
        );
    }

    /**
     * Record a grant claim
     */
    recordClaim(sessionId: string, grant: Grant): AuditEntry {
        return this.record(
            'claim',
            sessionId,
            `Claimed grant`,
            { grant }
        );
    }

    /**
     * Record a fork operation
     */
    recordFork(parentSessionId: string, childSessionId: string): AuditEntry {
        return this.record(
            'fork',
            childSessionId,
            `Forked from parent session`,
            undefined,
            parentSessionId
        );
    }

    /**
     * Record provider attachment
     */
    recordUse(sessionId: string, providerName: string): AuditEntry {
        return this.record(
            'use',
            sessionId,
            `Attached provider: ${providerName}`,
            { provider: providerName }
        );
    }

    /**
     * Record session close
     */
    recordClose(sessionId: string): AuditEntry {
        return this.record(
            'close',
            sessionId,
            `Session closed`
        );
    }

    forSession(sessionId: string): AuditEntry[] {
        return this.entries.filter(e => e.sessionId === sessionId);
    }

    forAction(action: AuditAction): AuditEntry[] {
        return this.entries.filter(e => e.action === action);
    }

    toJSON(): object {
        return {
            entryCount: this.entries.length,
            entries: this.entries.map(e => ({
                ...e,
                timestamp: e.timestamp.toISOString(),
            })),
        };
    }

    /**
     * Clear all entries (for testing)
     */
    clear(): void {
        this.entries = [];
    }
}

// Global singleton for automatic collection
export const globalAudit = new AuditCollector();
