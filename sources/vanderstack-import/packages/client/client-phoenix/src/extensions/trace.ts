/**
 * TraceExtension - Manages trace records for debugging
 *
 * Owns the trace records array for debugging and audit.
 * Previously stored in KernelState.trace.
 *
 * @packageDocumentation
 */

import type { Session, DomainExtension } from '@mset/session';
import type { Grant } from '@mset/grants';
import type { MsetTraceRecord } from '../types.js';

/**
 * DomainExtension that manages trace records.
 * Implements DomainExtension for auditability and cloning.
 */
export class TraceExtension implements DomainExtension {
    readonly name = 'trace';

    private _records: MsetTraceRecord[];

    constructor(initialRecords?: MsetTraceRecord[]) {
        this._records = initialRecords ? [...initialRecords] : [];
    }

    /**
     * Get all trace records (immutable view)
     */
    get records(): readonly MsetTraceRecord[] {
        return this._records;
    }

    /**
     * Get the number of trace records
     */
    get length(): number {
        return this._records.length;
    }

    /**
     * Add a trace record
     */
    add(record: MsetTraceRecord): void {
        this._records.push(record);
    }

    /**
     * Add a trace record with auto-timestamp
     */
    trace(operation: string, providerName: string, method: string, args: unknown[] = []): void {
        this._records.push({
            timestamp: Date.now(),
            operation,
            providerName,
            method,
            args,
        });
    }

    /**
     * Clear all trace records
     */
    clear(): void {
        this._records = [];
    }

    /**
     * Get the last N records
     */
    last(n: number = 1): readonly MsetTraceRecord[] {
        return this._records.slice(-n);
    }

    // =========================================================================
    // DomainExtension Implementation
    // =========================================================================

    /**
     * Called by visitor pattern for auditability
     */
    accept(visitor: { visitExtension?(name: string, data: unknown): void }): void {
        visitor.visitExtension?.(this.name, {
            recordCount: this._records.length,
            lastOperation: this._records.length > 0
                ? this._records[this._records.length - 1].operation
                : null,
        });
    }

    /**
     * Clone for session forking
     */
    clone(): TraceExtension {
        return new TraceExtension([...this._records]);
    }
}

// =============================================================================
// Helper Functions
// =============================================================================

/**
 * Get TraceExtension from session
 */
export function getTraceExtension(session: Session<Grant>): TraceExtension | undefined {
    return session.getExtension<TraceExtension>('trace');
}

/**
 * Get trace records from session
 */
export function getTraceRecords(session: Session<Grant>): readonly MsetTraceRecord[] {
    return getTraceExtension(session)?.records ?? [];
}
