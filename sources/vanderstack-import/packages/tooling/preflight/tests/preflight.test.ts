import { describe, it, expect } from 'vitest';
import {
    preflight,
    PreflightBuilder,
    secretExists,
    secretValid,
    envEquals,
    envSet,
    custom,
} from '../src/index.js';

describe('PreflightBuilder', () => {
    describe('Basic API', () => {
        it('should create an empty builder', () => {
            const builder = preflight();
            expect(builder).toBeInstanceOf(PreflightBuilder);
            expect(builder.checkList).toHaveLength(0);
        });

        it('should add checks fluently', () => {
            const builder = preflight()
                .check('Check 1', () => true)
                .check('Check 2', () => true);

            expect(builder.checkList).toHaveLength(2);
        });
    });

    describe('run()', () => {
        it('should return ok when all checks pass', async () => {
            const result = await preflight()
                .check('Always true', () => true)
                .run();

            expect(result.ok).toBe(true);
            expect(result.passed).toHaveLength(1);
            expect(result.failed).toHaveLength(0);
        });

        it('should return failures when checks fail', async () => {
            const result = await preflight()
                .check('Always false', () => false)
                .run();

            expect(result.ok).toBe(false);
            expect(result.passed).toHaveLength(0);
            expect(result.failed).toHaveLength(1);
        });

        it('should support error messages from validators', async () => {
            const result = await preflight()
                .check('With message', () => 'Custom error message')
                .run();

            expect(result.failed[0]?.error).toBe('Custom error message');
        });

        it('should handle async validators', async () => {
            const result = await preflight()
                .check('Async check', async () => {
                    await new Promise(r => setTimeout(r, 10));
                    return true;
                })
                .run();

            expect(result.ok).toBe(true);
        });

        it('should catch exceptions', async () => {
            const result = await preflight()
                .check('Throws', () => { throw new Error('Boom'); })
                .run();

            expect(result.ok).toBe(false);
            expect(result.failed[0]?.error).toBe('Boom');
        });

        it('should include duration', async () => {
            const result = await preflight()
                .check('Quick', () => true)
                .run();

            expect(result.durationMs).toBeGreaterThanOrEqual(0);
            expect(result.passed[0]?.durationMs).toBeGreaterThanOrEqual(0);
        });
    });

    describe('requireAll()', () => {
        it('should return result when all pass', async () => {
            const result = await preflight()
                .check('Pass', () => true)
                .requireAll();

            expect(result.ok).toBe(true);
        });

        it('should throw when any fail', async () => {
            await expect(
                preflight()
                    .check('Fail', () => 'Something went wrong')
                    .requireAll()
            ).rejects.toThrow('Preflight checks failed');
        });
    });

    describe('runSequential()', () => {
        it('should run checks in order', async () => {
            const order: number[] = [];

            const result = await preflight()
                .check('First', () => { order.push(1); return true; })
                .check('Second', () => { order.push(2); return true; })
                .check('Third', () => { order.push(3); return true; })
                .runSequential()
                .run();

            expect(result.ok).toBe(true);
            expect(order).toEqual([1, 2, 3]);
        });
    });
});

describe('Validators', () => {
    describe('secretExists', () => {
        it('should pass for truthy values', () => {
            const validator = secretExists('my-secret');
            expect(validator()).toBe(true);
        });

        it('should fail for undefined', () => {
            const validator = secretExists(undefined);
            expect(validator()).toContain('not set');
        });

        it('should fail for empty string', () => {
            const validator = secretExists('');
            expect(validator()).toContain('empty');
        });
    });

    describe('secretValid', () => {
        it('should pass when validator returns true', () => {
            const validator = secretValid('sk-abc123', v => v.startsWith('sk-'));
            expect(validator()).toBe(true);
        });

        it('should fail when validator returns false', () => {
            const validator = secretValid('bad-key', v => v.startsWith('sk-'));
            expect(validator()).toContain('failed');
        });

        it('should return custom error message', () => {
            const validator = secretValid('bad', () => 'Must be at least 10 chars');
            expect(validator()).toBe('Must be at least 10 chars');
        });

        it('should fail for undefined', () => {
            const validator = secretValid(undefined, () => true);
            expect(validator()).toContain('not set');
        });
    });

    describe('envEquals', () => {
        it('should pass when env matches', () => {
            process.env.TEST_VAR = 'expected';
            const validator = envEquals('TEST_VAR', 'expected');
            expect(validator()).toBe(true);
            delete process.env.TEST_VAR;
        });

        it('should fail when env differs', () => {
            process.env.TEST_VAR = 'actual';
            const validator = envEquals('TEST_VAR', 'expected');
            const result = validator();
            expect(result).toContain('expected');
            expect(result).toContain('actual');
            delete process.env.TEST_VAR;
        });
    });

    describe('envSet', () => {
        it('should pass when env is set', () => {
            expect(envSet('HOME')()).toBe(true);
        });

        it('should fail when env is not set', () => {
            expect(envSet('DEFINITELY_NOT_SET_XYZ123')()).toContain('not set');
        });
    });

    describe('custom', () => {
        it('should wrap custom function', () => {
            const validator = custom(() => true);
            expect(validator()).toBe(true);
        });

        it('should support async', async () => {
            const validator = custom(async () => true);
            expect(await validator()).toBe(true);
        });
    });
});
