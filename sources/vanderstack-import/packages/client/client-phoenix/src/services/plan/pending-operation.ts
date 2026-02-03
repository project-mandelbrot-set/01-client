/**
 * PendingOperation Types - Lightweight Lazy Execution Primitives
 * 
 * These types enable lazy/deferred execution patterns without external deps.
 * All pending types implement PromiseLike<T> for seamless `await` compatibility.
 * 
 * @see LazyProvider for the provider that creates these
 */

import type { Grant } from '@mset/grants';
import type { ChainExecResult } from '../../types.js';
import type { SessionKernel } from '../../core/session-kernel.js';

// =============================================================================
// Base Pending Operation
// =============================================================================

/**
 * Base interface for all pending operations.
 */
export interface PendingOperation<T> extends PromiseLike<T> {
    /** Marker for pending operations */
    readonly __pending: true;

    /** Operation kind for introspection */
    readonly kind: string;

    /** Describe the operation without executing */
    describe(): string;

    /** Execute the operation explicitly */
    execute(): Promise<T>;
}

// =============================================================================
// PendingExec
// =============================================================================

/**
 * Captured session state for a pending exec.
 */
export interface PendingExecSession {
    readonly topology: readonly string[];
    readonly mode: string;
    /** Whether this operation was created via unsafe escape hatch */
    readonly usedUnsafe?: boolean;
    /** Secret names required for this operation (from session.secrets) */
    readonly secretsRequired: readonly string[];
}

/**
 * A pending command execution that can be inspected before running.
 */
export interface PendingExec<T = ChainExecResult> extends PendingOperation<T> {
    readonly kind: 'exec';
    readonly command: string;
    readonly session: PendingExecSession;
}

/**
 * Options for creating a PendingExec.
 */
export interface CreatePendingExecOptions<T> {
    command: string;
    session: PendingExecSession;
    executor: () => Promise<T>;
}

/**
 * Create a PendingExec that is thenable.
 */
export function createPendingExec<T = ChainExecResult>(
    opts: CreatePendingExecOptions<T>
): PendingExec<T> {
    return {
        __pending: true,
        kind: 'exec',
        command: opts.command,
        session: opts.session,

        describe(): string {
            const path = opts.session.topology.length > 0
                ? opts.session.topology.join(' → ')
                : 'local';
            return `[${opts.session.mode}] ${path}: ${opts.command}`;
        },

        execute(): Promise<T> {
            return opts.executor();
        },

        then<R1 = T, R2 = never>(
            onFulfilled?: ((value: T) => R1 | PromiseLike<R1>) | null,
            onRejected?: ((reason: unknown) => R2 | PromiseLike<R2>) | null
        ): Promise<R1 | R2> {
            return this.execute().then(onFulfilled, onRejected);
        },
    };
}

// =============================================================================
// PendingClaim
// =============================================================================

/**
 * A pending grant claim that can be inspected before running.
 */
export interface PendingClaim<G extends Grant = Grant> extends PendingOperation<SessionKernel<G>> {
    readonly kind: 'claim';
    readonly grant: Grant;
}

/**
 * Options for creating a PendingClaim.
 */
export interface CreatePendingClaimOptions<G extends Grant> {
    grant: Grant;
    grantName: string;
    executor: () => Promise<SessionKernel<G>>;
}

/**
 * Create a PendingClaim that is thenable.
 */
export function createPendingClaim<G extends Grant>(
    opts: CreatePendingClaimOptions<G>
): PendingClaim<G> {
    return {
        __pending: true,
        kind: 'claim',
        grant: opts.grant,

        describe(): string {
            return `claim(${opts.grantName})`;
        },

        execute(): Promise<SessionKernel<G>> {
            return opts.executor();
        },

        then<R1 = SessionKernel<G>, R2 = never>(
            onFulfilled?: ((value: SessionKernel<G>) => R1 | PromiseLike<R1>) | null,
            onRejected?: ((reason: unknown) => R2 | PromiseLike<R2>) | null
        ): Promise<R1 | R2> {
            return this.execute().then(onFulfilled, onRejected);
        },
    };
}

// =============================================================================
// ExecutionPlan
// =============================================================================

/**
 * Result of plan validation.
 */
export interface ValidationResult {
    /** Whether the plan passed validation */
    valid: boolean;
    /** Whether any operations used unsafe escape hatches */
    usedUnsafe: boolean;
    /** Operations that used unsafe (indices) */
    unsafeOperations: number[];
    /** Missing grants (if any) */
    missingGrants: Grant[];
    /** Suggestions for fixing issues */
    suggestions: string[];
}

/**
 * Serializable AST representation of a plan.
 */
export interface PlanAST {
    operations: Array<{
        kind: string;
        command?: string;
        grantType?: string;
        grantKey?: string;
        session?: {
            topology: readonly string[];
            mode: string;
        };
    }>;
}

/**
 * A composed execution plan that batches multiple operations.
 */
export interface ExecutionPlan extends PendingOperation<unknown[]> {
    readonly kind: 'plan';
    readonly operations: readonly PendingOperation<unknown>[];

    /** Validate that the plan doesn't use unsafe escape hatches */
    validateNotUnsafe(): ValidationResult;

    /** Convert to serializable AST */
    toAST(): PlanAST;
}

/**
 * Options for creating an ExecutionPlan.
 */
export interface CreateExecutionPlanOptions {
    operations: PendingOperation<unknown>[];
}

/**
 * Create an ExecutionPlan from pending operations.
 */
export function createExecutionPlan(
    opts: CreateExecutionPlanOptions
): ExecutionPlan {
    return {
        __pending: true,
        kind: 'plan',
        operations: opts.operations,

        describe(): string {
            const lines = [
                `ExecutionPlan (${opts.operations.length} operations):`,
            ];
            opts.operations.forEach((op, i) => {
                lines.push(`  ${i + 1}. ${op.describe()}`);
            });
            return lines.join('\n');
        },

        validateNotUnsafe(): ValidationResult {
            // Detect if any operations used unsafe escape hatches
            const unsafeOperations: number[] = [];

            opts.operations.forEach((op, index) => {
                if (op.kind === 'exec') {
                    const execOp = op as PendingExec;
                    if (execOp.session.usedUnsafe) {
                        unsafeOperations.push(index);
                    }
                }
            });

            const usedUnsafe = unsafeOperations.length > 0;
            const suggestions: string[] = [];

            if (usedUnsafe) {
                suggestions.push(
                    `${unsafeOperations.length} operation(s) used unsafe escape hatches. ` +
                    `Consider using proper grant claims for production.`
                );
            }

            return {
                valid: true, // Plan is executable, but may have used unsafe
                usedUnsafe,
                unsafeOperations,
                missingGrants: [],
                suggestions,
            };
        },

        toAST(): PlanAST {
            return {
                operations: opts.operations.map(op => {
                    if (op.kind === 'exec') {
                        const execOp = op as PendingExec;
                        return {
                            kind: 'exec',
                            command: execOp.command,
                            session: execOp.session,
                        };
                    } else if (op.kind === 'claim') {
                        const claimOp = op as PendingClaim;
                        return {
                            kind: 'claim',
                            // Grant info would need introspection
                            grantType: 'grant',
                        };
                    }
                    return { kind: op.kind };
                }),
            };
        },

        async execute(): Promise<unknown[]> {
            const results: unknown[] = [];
            for (const op of opts.operations) {
                results.push(await op.execute());
            }
            return results;
        },

        then<R1 = unknown[], R2 = never>(
            onFulfilled?: ((value: unknown[]) => R1 | PromiseLike<R1>) | null,
            onRejected?: ((reason: unknown) => R2 | PromiseLike<R2>) | null
        ): Promise<R1 | R2> {
            return this.execute().then(onFulfilled, onRejected);
        },
    };
}
