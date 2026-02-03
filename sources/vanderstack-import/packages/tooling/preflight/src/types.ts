/**
 * Preflight Result Types
 * 
 * Types for validation check results.
 */

/**
 * Result of a single preflight check
 */
export interface CheckResult {
    /** Name of the check */
    name: string;
    /** Whether the check passed */
    ok: boolean;
    /** Error message if check failed */
    error?: string;
    /** Duration in milliseconds */
    durationMs: number;
}

/**
 * Result of running all preflight checks
 */
export interface PreflightResult {
    /** Whether all checks passed */
    ok: boolean;
    /** Checks that passed */
    passed: CheckResult[];
    /** Checks that failed */
    failed: CheckResult[];
    /** Total duration in milliseconds */
    durationMs: number;
}

/**
 * A validator function returns true if valid, or an error message if not
 */
export type ValidatorFn = () => Promise<boolean | string> | boolean | string;

/**
 * A check definition with name and validator
 */
export interface CheckDefinition {
    name: string;
    validator: ValidatorFn;
}
