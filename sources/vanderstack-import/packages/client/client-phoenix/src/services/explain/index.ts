/**
 * ExplainService - Debugging & Diagnostics
 * 
 * Provides developer-facing tools for understanding session state:
 * - explainAccess(method) - Why can't I call this method?
 * - listGrants() - What grants do I have?
 * - listCapabilities() - What capabilities do I have?
 * - listSecrets() - What secrets are available?
 * - showSession() - Summary of current session state
 * 
 * Domain: 'core' - foundational service for all domains.
 * Designed for AI agents and developers debugging access issues.
 * 
 * @example
 * const chain = mset();
 * 
 * // Why can't I access exec with real mode?
 * console.log(chain.explainAccess('exec', 'mode:real'));
 * // → "exec requires mode:real, but session has mode:trace"
 */

import type { Grant } from '@mset/grants';
import type { SessionKernel, CoreService } from '../../core/kernel-exports.js';

// =============================================================================
// ExplainService API
// =============================================================================

/**
 * Session summary for debugging.
 */
export interface SessionSummary {
    /** Current execution mode */
    mode: string | undefined;
    /** List of capability grants */
    capabilities: readonly string[];
    /** List of secret grants */
    secrets: readonly string[];
    /** List of topology grants (navigation path) */
    topology: readonly string[];
    /** Total number of grants */
    totalGrants: number;
}

/**
 * API exposed by ExplainService.
 */
export interface ExplainAPI<G extends Grant> {
    /**
     * Explain why a capability might not be available.
     * 
     * @param capability - The capability to check
     * @returns Human-readable explanation
     * 
     * @example
     * console.log(chain.explainAccess('mode:real'));
     * // → "Capability 'mode:real' is NOT present. Session has: mode:trace"
     */
    explainAccess(capability: string): string;

    /**
     * List all capabilities in the current session.
     * 
     * @returns Array of capability strings
     */
    listCapabilities(): readonly string[];

    /**
     * List all secret grants in the current session.
     * 
     * @returns Array of secret names
     */
    listSecrets(): readonly string[];

    /**
     * List all topology grants (navigation path) in the current session.
     * 
     * @returns Array of topology nodes
     */
    listTopology(): readonly string[];

    /**
     * Get a summary of the current session state.
     * 
     * Useful for debugging and AI agent diagnostics.
     * 
     * @returns SessionSummary object
     */
    showSession(): SessionSummary;

    /**
     * Format session summary as a human-readable string.
     * 
     * @returns Multiline string describing session state
     */
    describeSession(): string;
}

// =============================================================================
// ExplainService Implementation
// =============================================================================

/**
 * Create ExplainService API from SessionKernel.
 * 
 * Uses 'this' pattern for dynamic session access - methods read session
 * from the current kernel at call time, not attachment time.
 */
function createExplainAPI<G extends Grant>(_kernel: SessionKernel<G>): ExplainAPI<G> {
    return {
        explainAccess(this: SessionKernel<G>, capability: string): string {
            const session = this.getSession();
            const hasIt = session.hasCapability(capability);

            if (hasIt) {
                return `Capability '${capability}' IS present. ✓`;
            }

            const available = session.capabilities;
            if (available.length === 0) {
                return `Capability '${capability}' is NOT present. Session has no capabilities.`;
            }

            return `Capability '${capability}' is NOT present. Session has: ${available.join(', ')}`;
        },

        listCapabilities(this: SessionKernel<G>): readonly string[] {
            return this.getSession().capabilities;
        },

        listSecrets(this: SessionKernel<G>): readonly string[] {
            return this.getSession().secrets;
        },

        listTopology(this: SessionKernel<G>): readonly string[] {
            // Topology is tracked via topology grants
            return this.getSession().platforms; // This is a simplification - actual topology would need more work
        },

        showSession(this: SessionKernel<G>): SessionSummary {
            const session = this.getSession();
            const capabilities = session.capabilities;
            const mode = capabilities.find(c => c.startsWith('mode:'));

            return {
                mode,
                capabilities,
                secrets: session.secrets,
                topology: session.platforms,
                totalGrants: session.grants.length,
            };
        },

        describeSession(this: SessionKernel<G> & ExplainAPI<G>): string {
            const summary = this.showSession();
            const lines: string[] = [
                '=== Session Summary ===',
                `Mode: ${summary.mode || 'undefined'}`,
                `Capabilities: ${summary.capabilities.length > 0 ? summary.capabilities.join(', ') : 'none'}`,
                `Secrets: ${summary.secrets.length > 0 ? summary.secrets.join(', ') : 'none'}`,
                `Topology: ${summary.topology.length > 0 ? summary.topology.join(' → ') : 'local'}`,
                `Total Grants: ${summary.totalGrants}`,
            ];
            return lines.join('\n');
        },
    };
}

// =============================================================================
// ExplainService Export
// =============================================================================

/**
 * ExplainService - debugging and diagnostic methods.
 * 
 * Domain: 'core' - foundational service for all domains.
 */
export const ExplainService: CoreService<ExplainAPI<Grant>> = {
    domain: 'core',
    name: 'ExplainService',

    getAPIShape(): ExplainAPI<Grant> {
        return {
            explainAccess: () => '',
            listCapabilities: () => [],
            listSecrets: () => [],
            listTopology: () => [],
            showSession: () => ({ mode: undefined, capabilities: [], secrets: [], topology: [], totalGrants: 0 }),
            describeSession: () => '',
        };
    },

    attach(kernel: SessionKernel<Grant>): ExplainAPI<Grant> {
        return createExplainAPI(kernel);
    },
};

export default ExplainService;
