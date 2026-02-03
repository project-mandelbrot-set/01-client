/**
 * AgentDiagnosticError - Rich errors designed for AI agents
 * 
 * Includes what was tried, why it failed, and suggestions for fixing.
 * This makes debugging much easier for agents who can't easily search docs.
 */

export interface AgentDiagnostics {
    /** What operation was attempted */
    operation: string;
    /** What was checked/tried */
    attempted: string[];
    /** Suggested fixes */
    suggestions: string[];
    /** Related session/state for debugging */
    session?: Record<string, unknown>;
}

export class AgentDiagnosticError extends Error {
    public readonly diagnostics: AgentDiagnostics;

    constructor(message: string, diagnostics: AgentDiagnostics) {
        super(AgentDiagnosticError.format(message, diagnostics));
        this.name = 'AgentDiagnosticError';
        this.diagnostics = diagnostics;
    }

    private static format(msg: string, d: AgentDiagnostics): string {
        const lines = [msg, '', '📋 Diagnostics:'];
        lines.push(`  Operation: ${d.operation}`);
        if (d.attempted.length) {
            lines.push(`  Attempted: ${d.attempted.join(', ')}`);
        }
        if (d.session) {
            lines.push(`  Session: ${JSON.stringify(d.session)}`);
        }
        if (d.suggestions.length) {
            lines.push('', '💡 Suggestions:');
            d.suggestions.forEach(s => lines.push(`  - ${s}`));
        }
        return lines.join('\n');
    }

    /**
     * Get a JSON-serializable representation for structured error handling
     */
    toJSON(): { message: string; diagnostics: AgentDiagnostics } {
        return {
            message: this.message,
            diagnostics: this.diagnostics,
        };
    }
}
