/**
 * DiagnosticService - Client-Layer Diagnostics Façade
 * 
 * This service facades CoreDiagnosticAPI from @mset/service-core
 * with developer-friendly methods for trace-based validation.
 * 
 * ## Architecture (Firewall Principle)
 * 
 * ```
 * CLIENT LAYER                           CORE LAYER
 * ─────────────                          ──────────
 * DiagnosticProvider                     CoreDiagnosticAPI
 *   │                                       │
 *   └─ getCoreSession() ──────────────────► │
 *   └─ createCoreDiagnosticAPI() ─────────► │
 *   └─ facades API methods ◄───────────────┘
 * ```
 * 
 * **Key Principle**: The client layer NEVER accesses core internals like:
 * - Observer (audit/metrics observers)
 * - Extension (plugins)
 * - session.fork() directly
 * 
 * Instead, the client uses `getCoreSession()` to obtain a reference to the
 * core session, then passes it to core provider factories (like `createCoreDiagnosticAPI`)
 * which encapsulate all internal access.
 * 
 * **wrapSession() is the firewall**: It intentionally does NOT expose visitors
 * or extensions. If the client needs access to auditing data, the CORE must
 * expose that via its API, and the CLIENT must consume that API.
 * 
 * @example
 * const kernel = createKernel()
 *     .evolve(AuditService)
 *     .use(DiagnosticProvider);
 * 
 * const snapshot = kernel.getSnapshot();
 * console.log(snapshot);
 * 
 * @module
 */

import type { Grant } from '@mset/grants';
import {
    createCoreDiagnosticAPI,
    type CoreDiagnosticAPI,
    type DiagnosticExport,
} from '@mset/service-core';
import type { SessionKernel, CoreService } from '../../core/kernel-exports.js';
import { getCoreSession } from '../../chain-session.js';

// =============================================================================
// Types
// =============================================================================

/**
 * Aggregated diagnostic snapshot for quick inspection.
 */
export interface DiagnosticSnapshot {
    /** Current execution mode (trace, real, mock) */
    mode: string | undefined;
    /** Accumulated topology path */
    topologyPath: readonly string[];
    /** Number of grants in session */
    grantCount: number;
    /** Number of audit entries recorded */
    auditEntryCount: number;
    /** Last command executed (if any) */
    lastCommand?: string;
}

/**
 * Record of a traced command.
 */
export interface TracedCommand {
    /** The command string */
    command: string;
    /** Session ID where command was executed */
    sessionId: string;
    /** When the command was traced */
    timestamp: Date;
}

/**
 * DiagnosticAPI - developer-friendly diagnostic methods.
 */
export interface DiagnosticAPI<G extends Grant> {
    /**
     * Get a quick snapshot of diagnostic state.
     * Useful for debugging and logging.
     */
    getSnapshot(): DiagnosticSnapshot;

    /**
     * Export complete diagnostic trace as JSON.
     * Suitable for validation, comparison, and storage.
     */
    exportTrace(): DiagnosticExport;

    /**
     * Get human-readable description of execution state.
     * Useful for logging and agent feedback.
     */
    describeExecution(): string;

    /**
     * Get all commands that were traced (not executed).
     * Only available in trace mode.
     */
    getTracedCommands(): readonly TracedCommand[];

    /**
     * Check if a specific grant type was claimed.
     * Searches the audit trail for claim events.
     */
    wasGrantClaimed(grantType: string): boolean;
}

// =============================================================================
// Implementation
// =============================================================================

/**
 * Create DiagnosticAPI bound to a SessionKernel.
 * 
 * Captures the kernel at attachment time to avoid issues when methods
 * are called directly on the returned API object.
 */
function createDiagnosticAPI<G extends Grant>(kernel: SessionKernel<G>): DiagnosticAPI<G> {
    // Capture kernel.getSession at attachment time
    const getKernelSession = () => kernel.getSession();

    // Helper to get CoreDiagnosticAPI from current session
    function getCoreAPI(): CoreDiagnosticAPI {
        const session = getKernelSession();
        const coreSession = getCoreSession(session);
        return createCoreDiagnosticAPI(coreSession as any);
    }

    return {
        getSnapshot(): DiagnosticSnapshot {
            const coreAPI = getCoreAPI();
            const session = getKernelSession();
            const coreSession = getCoreSession(session);
            const auditEntries = coreAPI.getAuditEntries();
            const execEntries = auditEntries.filter(e => e.action === 'exec');
            const lastExec = execEntries[execEntries.length - 1];

            return {
                mode: coreAPI.getMode(),
                topologyPath: coreAPI.getTopologyPath(),
                grantCount: (coreSession.grants ?? []).length,
                auditEntryCount: auditEntries.length,
                lastCommand: lastExec?.details?.command as string | undefined,
            };
        },

        exportTrace(): DiagnosticExport {
            return getCoreAPI().exportDiagnostics();
        },

        describeExecution(): string {
            const snapshot = this.getSnapshot();
            const lines: string[] = [
                '=== Execution Diagnostic ===',
                `Mode: ${snapshot.mode ?? 'undefined'}`,
                `Topology: ${snapshot.topologyPath.length > 0 ? snapshot.topologyPath.join(' → ') : 'local'}`,
                `Grants: ${snapshot.grantCount}`,
                `Audit Entries: ${snapshot.auditEntryCount}`,
            ];

            if (snapshot.lastCommand) {
                lines.push(`Last Command: ${snapshot.lastCommand}`);
            }

            return lines.join('\n');
        },

        getTracedCommands(): readonly TracedCommand[] {
            const coreAPI = getCoreAPI();
            const entries = coreAPI.getAuditEntries();
            const execEntries = entries.filter(e => e.action === 'exec');

            return execEntries.map(entry => ({
                command: (entry.details?.command as string) ?? 'unknown',
                sessionId: entry.sessionId,
                timestamp: entry.timestamp,
            }));
        },

        wasGrantClaimed(grantType: string): boolean {
            const coreAPI = getCoreAPI();
            const history = coreAPI.getGrantHistory();
            return history.some(entry => entry.grant.includes(grantType));
        },
    };
}

// =============================================================================
// DiagnosticService Export
// =============================================================================

/**
 * DiagnosticService - provides diagnostic and trace inspection methods.
 * 
 * This is a CoreService that facades CoreDiagnosticAPI.
 */
export const DiagnosticService: CoreService<DiagnosticAPI<Grant>> = {
    domain: 'core',
    name: 'DiagnosticService',

    getAPIShape(): DiagnosticAPI<Grant> {
        return {
            getSnapshot: () => ({
                mode: undefined,
                topologyPath: [],
                grantCount: 0,
                auditEntryCount: 0,
            }),
            exportTrace: () => ({
                sessionId: '',
                mode: undefined,
                topologyPath: [],
                grants: [],
                auditEntries: [],
                timestamp: new Date().toISOString(),
            }),
            describeExecution: () => '',
            getTracedCommands: () => [],
            wasGrantClaimed: () => false,
        };
    },

    attach(kernel: SessionKernel<Grant>): DiagnosticAPI<Grant> {
        return createDiagnosticAPI(kernel);
    },
};

export default DiagnosticService;
