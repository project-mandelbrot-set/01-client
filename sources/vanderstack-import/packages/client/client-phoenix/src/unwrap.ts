/**
 * @mset/client-fluent - Unwrap: Generate explicit code from trace
 * 
 * This module provides the unwrap() function which converts trace records
 * into explicit TypeScript code, enabling a "teach by showing" experience.
 * 
 * Features:
 * - Registry-based handler system for extensibility
 * - Smart default handler that auto-generates from trace metadata
 * - Provider opt-in override for prettier/idiomatic output
 */

import type { MsetTraceRecord, ChainSession, ChainExecResult } from './types.js';

// =============================================================================
// Handler Interface and Registry
// =============================================================================

/**
 * Handler for generating code from a trace record.
 * 
 * Providers can register custom handlers for prettier output.
 * The default handler uses trace metadata directly.
 */
export interface UnwrapHandler {
    /**
     * Check if this handler can process the record.
     * Return true to handle, false to pass to next handler.
     */
    canHandle(record: MsetTraceRecord): boolean;

    /**
     * Generate code for the record.
     * Return the chain method call (e.g., ".ssh('host')").
     * Return null to skip this record (e.g., for internal operations).
     */
    generate(record: MsetTraceRecord, session: UnwrapSession): string | null;
}

/**
 * Session passed to handlers for additional information.
 */
export interface UnwrapSession {
    /** All trace records for reference */
    allRecords: readonly MsetTraceRecord[];
    /** Current index in the trace */
    currentIndex: number;
    /** Lines accumulated so far (for adding comments, etc.) */
    lines: string[];
    /** Whether comments are enabled */
    comments: boolean;
}

// Registry of custom handlers (keyed by plugin name)
const handlerRegistry = new Map<string, UnwrapHandler>();

/**
 * Register a custom unwrap handler for a provider.
 * 
 * @param providerName - The plugin name to handle (matches record.providerName)
 * @param handler - The handler implementation
 * 
 * @example
 * registerUnwrapHandler('kubernetes', {
 *     canHandle: (r) => r.providerName === 'kubernetes',
 *     generate: (r) => `.k8s('${r.args[0]}')`,
 * });
 */
export function registerUnwrapHandler(providerName: string, handler: UnwrapHandler): void {
    handlerRegistry.set(providerName, handler);
}

/**
 * Clear all registered handlers (for testing).
 */
export function clearUnwrapHandlers(): void {
    handlerRegistry.clear();
}

/**
 * Get all registered handler names (for introspection).
 */
export function listUnwrapHandlers(): string[] {
    return Array.from(handlerRegistry.keys());
}

// =============================================================================
// Built-in Handlers (provide better output than default)
// =============================================================================

const vaultHandler: UnwrapHandler = {
    canHandle: (r) => r.providerName === 'vault',
    generate: (r, session) => {
        if (r.method === 'load') {
            const vaultPath = r.args[0] as string | undefined;
            if (vaultPath && vaultPath !== 'secrets.enc.json') {
                return `.vault('${escapeString(vaultPath)}')`;
            }
            return `.vault()`;
        }
        if (r.method === 'getSecret') {
            const key = r.args[0] as string;
            if (session.comments) {
                session.lines.push('');
                session.lines.push(`// Get secret: ${key}`);
            }
            // getSecret is async, so we output separately
            session.lines.push(`const ${key.toLowerCase().replace(/_/g, '')} = await chain.getSecret('${key}');`);
            return null; // Don't add to chain
        }
        return null;
    },
};

const sshHandler: UnwrapHandler = {
    canHandle: (r) => r.providerName === 'ssh',
    generate: (r) => {
        if (r.method === 'connect') {
            const host = r.args[0] as string;
            const sshOptions = r.args[1] as { keySecret?: string; user?: string } | undefined;
            if (sshOptions?.keySecret || sshOptions?.user) {
                const optParts: string[] = [];
                if (sshOptions.keySecret) {
                    optParts.push(`keySecret: '${sshOptions.keySecret}'`);
                }
                if (sshOptions.user && sshOptions.user !== 'root') {
                    optParts.push(`user: '${sshOptions.user}'`);
                }
                return `.ssh('${escapeString(host)}', { ${optParts.join(', ')} })`;
            }
            return `.ssh('${escapeString(host)}')`;
        }
        return null;
    },
};

const lxcHandler: UnwrapHandler = {
    canHandle: (r) => r.providerName === 'lxc',
    generate: (r) => {
        if (r.method === 'pct') {
            const vmid = r.args[0] as number;
            return `.pct(${vmid})`;
        }
        return null;
    },
};

const dockerHandler: UnwrapHandler = {
    canHandle: (r) => r.providerName === 'docker',
    generate: (r) => {
        if (r.method === 'enter') {
            const container = r.args[0] as string;
            const dockerOptions = r.args[1] as { runtime?: string } | undefined;
            if (dockerOptions?.runtime && dockerOptions.runtime !== 'docker') {
                return `.docker('${escapeString(container)}', { runtime: '${dockerOptions.runtime}' })`;
            }
            return `.docker('${escapeString(container)}')`;
        }
        return null;
    },
};

const execHandler: UnwrapHandler = {
    canHandle: (r) => r.providerName === 'exec',
    generate: (r) => {
        if (r.method === 'run') {
            const command = r.args[0] as string;
            return `.exec('${escapeString(command)}')`;
        }
        return null;
    },
};

// =============================================================================
// Default Handler (uses trace metadata directly)
// =============================================================================

/**
 * Default handler: auto-generates code from trace metadata.
 * Used when no custom handler is registered.
 */
const defaultHandler: UnwrapHandler = {
    canHandle: () => true,
    generate: (r) => {
        // Format: .methodName(arg1, arg2, ...)
        const formattedArgs = r.args.map(formatArg).join(', ');
        return `.${r.method}(${formattedArgs})`;
    },
};

/**
 * Format an argument for code generation.
 */
function formatArg(arg: unknown): string {
    if (arg === undefined) return 'undefined';
    if (arg === null) return 'null';
    if (typeof arg === 'string') return `'${escapeString(arg)}'`;
    if (typeof arg === 'number' || typeof arg === 'boolean') return String(arg);
    if (Array.isArray(arg)) return `[${arg.map(formatArg).join(', ')}]`;
    if (typeof arg === 'object') {
        const pairs = Object.entries(arg as Record<string, unknown>)
            .map(([k, v]) => `${k}: ${formatArg(v)}`);
        return `{ ${pairs.join(', ')} }`;
    }
    return String(arg);
}

// =============================================================================
// Built-in Handlers Registration
// =============================================================================

// Register built-in handlers (can be overridden by providers)
const builtinHandlers: Array<[string, UnwrapHandler]> = [
    ['vault', vaultHandler],
    ['ssh', sshHandler],
    ['lxc', lxcHandler],
    ['docker', dockerHandler],
    ['exec', execHandler],
];

// Initialize with built-in handlers
builtinHandlers.forEach(([name, handler]) => handlerRegistry.set(name, handler));

// =============================================================================
// Unwrap Options
// =============================================================================

export interface UnwrapOptions {
    /** Include code comments (default: true) */
    comments?: boolean;
    /** Variable name for the result (default: 'result') */
    sessionName?: string;
    /** Include import statements (default: true) */
    includeImports?: boolean;
}

/**
 * Input types that unwrap() can handle.
 */
type UnwrapInput =
    | { trace?: readonly MsetTraceRecord[] }  // ChainSession or ChainExecResult
    | readonly MsetTraceRecord[];              // Direct trace array

// =============================================================================
// Main unwrap() Function
// =============================================================================

/**
 * Generate explicit composition code from trace records.
 * 
 * Uses a registry-based handler system:
 * - Built-in handlers for vault, ssh, lxc, docker, exec
 * - Default handler auto-generates from trace metadata
 * - Providers can register custom handlers via registerUnwrapHandler()
 * 
 * @param input - Result with trace enabled, or a trace array
 * @param options - Configuration for code generation
 * @returns TypeScript code as a string
 * 
 * @example
 * const result = await mset({ trace: true })
 *     .vault()
 *     .ssh('gateway', { keySecret: 'SSH_KEY' })
 *     .exec('uptime');
 * 
 * const code = unwrap(result);
 * // Output:
 * // import { mset } from '@mset/client-fluent';
 * // 
 * // const result = await mset()
 * //     .vault()
 * //     .ssh('gateway', { keySecret: 'SSH_KEY' })
 * //     .exec('uptime');
 */
export function unwrap(input: UnwrapInput, options: UnwrapOptions = {}): string {
    const {
        comments = true,
        sessionName = 'result',
        includeImports = true,
    } = options;

    // Extract trace records from input
    let trace: readonly MsetTraceRecord[];
    if (Array.isArray(input)) {
        trace = input;
    } else {
        trace = (input as { trace?: readonly MsetTraceRecord[] }).trace ?? [];
    }

    if (trace.length === 0) {
        return comments
            ? '// No operations recorded. Make sure to use mset({ trace: true })'
            : '';
    }

    const lines: string[] = [];

    // Generate imports
    if (includeImports) {
        lines.push(`import { mset } from '@mset/client-fluent';`);
        lines.push('');
    }

    // Check if the chain ends with exec
    const hasExec = trace.some(r => r.providerName === 'exec');

    if (comments) {
        lines.push('// Generated from mset() chain trace');
    }

    // Start building the chain
    const chainParts: string[] = [];
    chainParts.push(`mset()`);

    // Create session for handlers
    const session: UnwrapSession = {
        allRecords: trace,
        currentIndex: 0,
        lines,
        comments,
    };

    // Process each record through the registry
    for (let i = 0; i < trace.length; i++) {
        const record = trace[i];
        session.currentIndex = i;

        // Look up handler: custom > builtin > default
        const handler = handlerRegistry.get(record.providerName) ?? defaultHandler;

        if (handler.canHandle(record)) {
            const result = handler.generate(record, session);
            if (result !== null) {
                chainParts.push(`    ${result}`);
            }
        }
    }

    // Assemble the chain
    const prefix = hasExec ? `const ${sessionName} = await ` : 'const chain = ';
    lines.push(prefix + chainParts.join('\n') + ';');

    return lines.join('\n');
}

// =============================================================================
// Helpers
// =============================================================================

/**
 * Escape a string for use in code.
 */
function escapeString(str: string): string {
    return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n');
}
