/**
 * PreflightBuilder - Fluent API for composing validation checks
 * 
 * @example
 * const result = await preflight()
 *     .check('SSH key', secretExists(process.env.SSH_KEY))
 *     .check('Config file', fileReadable('~/.ssh/config'))
 *     .run();
 * 
 * if (!result.ok) {
 *     console.error('Preflight failed:', result.failed);
 * }
 */

import type { CheckDefinition, CheckResult, PreflightResult, ValidatorFn } from './types.js';

/**
 * Execute a single check and return the result
 */
async function executeCheck(check: CheckDefinition): Promise<CheckResult> {
    const startTime = Date.now();

    try {
        const result = await check.validator();
        const durationMs = Date.now() - startTime;

        if (result === true) {
            return { name: check.name, ok: true, durationMs };
        }

        return {
            name: check.name,
            ok: false,
            error: typeof result === 'string' ? result : 'Check failed',
            durationMs,
        };
    } catch (err) {
        return {
            name: check.name,
            ok: false,
            error: err instanceof Error ? err.message : String(err),
            durationMs: Date.now() - startTime,
        };
    }
}

/**
 * Preflight builder for composing validation checks
 */
export class PreflightBuilder {
    private readonly checks: CheckDefinition[] = [];
    private sequential = false;

    /**
     * Add a named check with a validator
     * 
     * @param name Human-readable name for the check
     * @param validator Validator function or built-in validator
     */
    check(name: string, validator: ValidatorFn): PreflightBuilder {
        this.checks.push({ name, validator });
        return this;
    }

    /**
     * Run checks sequentially instead of in parallel
     * Use when checks have dependencies on each other
     */
    runSequential(): PreflightBuilder {
        this.sequential = true;
        return this;
    }

    /**
     * Execute all checks and return the result.
     * By default, checks run in parallel for speed.
     */
    async run(): Promise<PreflightResult> {
        const startTime = Date.now();

        let results: CheckResult[];

        if (this.sequential) {
            // Sequential execution
            results = [];
            for (const check of this.checks) {
                results.push(await executeCheck(check));
            }
        } else {
            // Parallel execution (default)
            results = await Promise.all(this.checks.map(executeCheck));
        }

        const passed = results.filter(r => r.ok);
        const failed = results.filter(r => !r.ok);

        return {
            ok: failed.length === 0,
            passed,
            failed,
            durationMs: Date.now() - startTime,
        };
    }

    /**
     * Run all checks and throw if any fail.
     * Useful for fail-fast scenarios.
     */
    async requireAll(): Promise<PreflightResult> {
        const result = await this.run();

        if (!result.ok) {
            const failures = result.failed
                .map(f => `  - ${f.name}: ${f.error}`)
                .join('\n');
            throw new Error(`Preflight checks failed:\n${failures}`);
        }

        return result;
    }

    /**
     * Get the list of checks (for inspection)
     */
    get checkList(): readonly CheckDefinition[] {
        return this.checks;
    }
}

/**
 * Create a new preflight builder
 * 
 * @example
 * const result = await preflight()
 *     .check('API key', secretExists(process.env.API_KEY))
 *     .run();
 */
export function preflight(): PreflightBuilder {
    return new PreflightBuilder();
}
