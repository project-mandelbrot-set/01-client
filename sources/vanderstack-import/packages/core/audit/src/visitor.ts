/**
 * AuditVisitor - Session visitor that records audit events
 * 
 * This implements the Visitor pattern (R-OPT-03) to allow audit
 * to be opt-in without hard-coding in the session.
 * 
 * @example
 * import { AuditVisitor, AuditCollector } from '@mset/audit';
 * 
 * const collector = new AuditCollector();
 * const session = createSession()
 *     .registerVisitor(new AuditVisitor(collector));
 */

import type { Grant } from '@mset/grants';
import { AuditCollector, globalAudit } from './collector.js';

/**
 * Observer interface (duplicated here to avoid circular dependency)
 * The canonical definition is in @mset/session
 */
export interface Observer {
    onClaim?(sessionId: string, grant: Grant): void;
    onFork?(parentId: string, childId: string): void;
    onUse?(sessionId: string, providerName: string): void;
    onClose?(sessionId: string): void;
}

/**
 * AuditVisitor implementation of Observer.
 * 
 * Records all session events to an AuditCollector.
 * Uses the global collector by default, or accepts a custom one.
 */
export class AuditVisitor implements Observer {
    constructor(private readonly collector: AuditCollector = globalAudit) { }

    onClaim(sessionId: string, grant: Grant): void {
        this.collector.recordClaim(sessionId, grant);
    }

    onFork(parentId: string, childId: string): void {
        this.collector.recordFork(parentId, childId);
    }

    onUse(sessionId: string, providerName: string): void {
        this.collector.recordUse(sessionId, providerName);
    }

    onClose(sessionId: string): void {
        this.collector.recordClose(sessionId);
    }
}

/**
 * Factory function for creating an AuditVisitor with the global collector.
 */
export function createAuditVisitor(collector?: AuditCollector): AuditVisitor {
    return new AuditVisitor(collector ?? globalAudit);
}

