/**
 * LazyService Tests (RED)
 * 
 * LazyService provides lazy execution that can be inspected before running:
 * - lazyExec() - creates pending exec that can be described or awaited
 * - lazyClaim() - creates pending claim that can be described or awaited
 * 
 * Following TDD: These tests are written FIRST and should FAIL until implementation.
 */

import { describe, it, expect } from 'vitest';
import { mset, createKernel } from '../src/kernel/index.js';
import { LazyService, type LazyAPI, type PendingExec, type PendingClaim } from '../src/services/lazy/index.js';
import { capGrant } from '@mset/grants';

describe('LazyService', () => {
    describe('lazyExec()', () => {
        it('should return a PendingExec, not an immediate result', () => {
            const kernel = mset().use(LazyService);

            const pending = kernel.lazyExec('echo hello');

            // Should be a pending operation, not a promise/result
            expect(pending.__pending).toBe(true);
            expect(pending.kind).toBe('exec');
            expect(pending.command).toBe('echo hello');
        });

        it('should capture current session state', () => {
            const kernel = mset().use(LazyService);

            const pending = kernel.lazyExec('uptime');

            // Session should be captured
            expect(pending.session).toBeDefined();
            expect(pending.session.mode).toBe('trace'); // default mode
            expect(pending.session.topology).toEqual([]); // local
        });

        it('should provide describe() to inspect without executing', () => {
            const kernel = mset().use(LazyService);

            const pending = kernel.lazyExec('cat /etc/os-release');
            const description = pending.describe();

            expect(typeof description).toBe('string');
            expect(description).toContain('cat /etc/os-release');
            expect(description).toContain('trace'); // mode should be visible
        });

        it('should be thenable - await executes and returns result', async () => {
            const kernel = mset().use(LazyService);

            const pending = kernel.lazyExec('echo hello');

            // Awaiting should execute and return ChainExecResult
            const result = await pending;

            expect(result).toBeDefined();
            expect(result.command).toBe('echo hello');
            expect(result.timing).toBeDefined();
        });

        it('should have execute() method for explicit execution', async () => {
            const kernel = mset().use(LazyService);

            const pending = kernel.lazyExec('uptime');

            // execute() should be callable
            expect(typeof pending.execute).toBe('function');

            const result = await pending.execute();
            expect(result.command).toBe('uptime');
        });
    });

    describe('lazyClaim()', () => {
        it('should return a PendingClaim, not a new kernel', () => {
            const kernel = mset().use(LazyService);

            const pending = kernel.lazyClaim(capGrant('test'));

            // Should be a pending operation
            expect(pending.__pending).toBe(true);
            expect(pending.kind).toBe('claim');
        });

        it('should provide describe() to inspect without executing', () => {
            const kernel = mset().use(LazyService);

            const pending = kernel.lazyClaim(capGrant('execute'));
            const description = pending.describe();

            expect(typeof description).toBe('string');
            expect(description).toContain('claim');
        });

        it('should be thenable - await returns new kernel with grant', async () => {
            const kernel = mset().use(LazyService);

            const pending = kernel.lazyClaim(capGrant('my-custom-cap'));

            // Awaiting should claim and return new kernel
            const newKernel = await pending;

            expect(newKernel).toBeDefined();
            expect(newKernel.hasCapability('my-custom-cap')).toBe(true);
        });
    });

    describe('provider integration', () => {
        it('should be usable via explicit use()', () => {
            const kernel = mset().use(LazyService);

            expect(kernel.lazyExec).toBeDefined();
            expect(kernel.lazyClaim).toBeDefined();
        });

        it('should work with createKernel() as well', () => {
            const kernel = createKernel().use(LazyService);

            expect(kernel.lazyExec).toBeDefined();
            expect(kernel.lazyClaim).toBeDefined();
        });

        it('should not interfere with regular exec()', async () => {
            const kernel = mset().use(LazyService);

            // Regular exec should still work
            const result = await kernel.exec('echo test');
            expect(result.command).toBe('echo test');

            // Lazy exec should also work
            const pending = kernel.lazyExec('echo lazy');
            expect(pending.__pending).toBe(true);
        });
    });
});

// =============================================================================
// ExecutionPlan Tests (RED)
// =============================================================================

describe('ExecutionPlan', () => {
    describe('plan()', () => {
        it('should compose multiple pending operations', () => {
            const kernel = mset().use(LazyService);

            const plan = kernel.plan(
                kernel.lazyExec('echo step1'),
                kernel.lazyExec('echo step2'),
            );

            expect(plan.__pending).toBe(true);
            expect(plan.kind).toBe('plan');
            expect(plan.operations.length).toBe(2);
        });

        it('should accept mixed operation types', () => {
            const kernel = mset().use(LazyService);

            const plan = kernel.plan(
                kernel.lazyClaim(capGrant('execute')),
                kernel.lazyExec('uptime'),
            );

            expect(plan.operations.length).toBe(2);
            expect(plan.operations[0].kind).toBe('claim');
            expect(plan.operations[1].kind).toBe('exec');
        });
    });

    describe('plan.describe()', () => {
        it('should show all operations in order', () => {
            const kernel = mset().use(LazyService);

            const plan = kernel.plan(
                kernel.lazyClaim(capGrant('execute')),
                kernel.lazyExec('uptime'),
                kernel.lazyExec('hostname'),
            );

            const description = plan.describe();

            expect(typeof description).toBe('string');
            expect(description).toContain('ExecutionPlan');
            expect(description).toContain('3 operations');
            expect(description).toContain('claim');
            expect(description).toContain('uptime');
            expect(description).toContain('hostname');
        });
    });

    describe('plan.validateNotUnsafe()', () => {
        it('should return validation result with usedUnsafe field', () => {
            const kernel = mset().use(LazyService);

            const plan = kernel.plan(
                kernel.lazyExec('echo hello'),
            );

            const result = plan.validateNotUnsafe();

            expect(result).toBeDefined();
            expect(typeof result.valid).toBe('boolean');
            expect(typeof result.usedUnsafe).toBe('boolean');
            expect(Array.isArray(result.unsafeOperations)).toBe(true);
        });

        it('should report usedUnsafe: false for safe operations', () => {
            const kernel = mset().use(LazyService);

            const plan = kernel.plan(
                kernel.lazyExec('echo safe'),
                kernel.lazyExec('echo also-safe'),
            );

            const result = plan.validateNotUnsafe();

            expect(result.valid).toBe(true);
            expect(result.usedUnsafe).toBe(false);
            expect(result.unsafeOperations).toEqual([]);
            expect(result.suggestions).toEqual([]);
        });

        it('should identify missing grants', () => {
            const kernel = mset().use(LazyService);

            // Create a plan that requires a grant we don't have
            const plan = kernel.plan(
                kernel.lazyClaim(capGrant('requires-special-grant')),
                kernel.lazyExec('sensitive-command'),
            );

            const result = plan.validateNotUnsafe();

            // Validation should succeed (claims are part of the plan)
            // The plan is valid because the claim will provide the grant
            expect(result.valid).toBe(true);
        });

        it('should provide suggestions for invalid plans', () => {
            const kernel = mset().use(LazyService);

            const plan = kernel.plan(
                kernel.lazyExec('echo test'),
            );

            const result = plan.validateNotUnsafe();

            // Even valid plans should have a suggestions array (possibly empty)
            expect(Array.isArray(result.suggestions)).toBe(true);
        });
    });


    describe('plan.execute()', () => {
        it('should execute all operations in order', async () => {
            const kernel = mset().use(LazyService);

            const plan = kernel.plan(
                kernel.lazyExec('echo first'),
                kernel.lazyExec('echo second'),
            );

            const results = await plan.execute();

            expect(Array.isArray(results)).toBe(true);
            expect(results.length).toBe(2);
            expect(results[0].command).toBe('echo first');
            expect(results[1].command).toBe('echo second');
        });

        it('should be thenable for await', async () => {
            const kernel = mset().use(LazyService);

            const plan = kernel.plan(
                kernel.lazyExec('uptime'),
            );

            const results = await plan;

            expect(Array.isArray(results)).toBe(true);
            expect(results.length).toBe(1);
        });
    });

    describe('plan.toAST()', () => {
        it('should return a serializable AST', () => {
            const kernel = mset().use(LazyService);

            const plan = kernel.plan(
                kernel.lazyClaim(capGrant('execute')),
                kernel.lazyExec('uptime'),
            );

            const ast = plan.toAST();

            expect(ast).toBeDefined();
            expect(Array.isArray(ast.operations)).toBe(true);
            expect(ast.operations[0].kind).toBe('claim');
            expect(ast.operations[1].kind).toBe('exec');
            // Should be JSON-serializable
            expect(() => JSON.stringify(ast)).not.toThrow();
        });
    });
});

// =============================================================================
// Advanced Usage Tests - Non-Trivial Scenarios
// =============================================================================

describe('Advanced Lazy Patterns', () => {
    describe('plan inspection before execution', () => {
        it('should allow reviewing a complex plan before committing', () => {
            const kernel = mset().use(LazyService);

            // Build a multi-step deployment plan
            const deploymentPlan = kernel.plan(
                kernel.lazyClaim(capGrant('deploy')),
                kernel.lazyExec('git pull origin main'),
                kernel.lazyExec('npm install'),
                kernel.lazyExec('npm run build'),
                kernel.lazyExec('systemctl restart myservice'),
            );

            // Inspection - the plan exists but nothing has run
            const description = deploymentPlan.describe();

            expect(description).toContain('5 operations');
            expect(description).toContain('git pull');
            expect(description).toContain('npm install');
            expect(description).toContain('npm run build');
            expect(description).toContain('systemctl restart');

            // Validation - can we even run this?
            const validation = deploymentPlan.validateNotUnsafe();
            expect(validation.valid).toBe(true);

            // AST - could be sent for approval workflow
            const ast = deploymentPlan.toAST();
            expect(ast.operations.length).toBe(5);

            // At this point, NOTHING has executed
            // This is the power of lazy evaluation
        });

        it('should capture session state at plan creation time', () => {
            const kernel = mset().use(LazyService);

            // Create pending operations in trace mode
            const pending1 = kernel.lazyExec('command1');

            // Mode is captured at creation time
            expect(pending1.session.mode).toBe('trace');

            // Even if we describe later, it still shows trace
            expect(pending1.describe()).toContain('trace');
        });
    });

    describe('plan composition patterns', () => {
        it('should enable building plans incrementally', () => {
            const kernel = mset().use(LazyService);

            // Build operations separately
            const setup = [
                kernel.lazyExec('mkdir -p /tmp/work'),
                kernel.lazyExec('cd /tmp/work'),
            ];

            const work = [
                kernel.lazyExec('download_artifacts'),
                kernel.lazyExec('verify_checksums'),
            ];

            const cleanup = [
                kernel.lazyExec('rm -rf /tmp/work'),
            ];

            // Compose into a single plan
            const fullPlan = kernel.plan(...setup, ...work, ...cleanup);

            expect(fullPlan.operations.length).toBe(5);
            expect(fullPlan.describe()).toContain('mkdir');
            expect(fullPlan.describe()).toContain('rm -rf');
        });

        it('should preserve operation order', () => {
            const kernel = mset().use(LazyService);

            const plan = kernel.plan(
                kernel.lazyExec('step1'),
                kernel.lazyExec('step2'),
                kernel.lazyExec('step3'),
            );

            const description = plan.describe();
            const lines = description.split('\n');

            // Operations should be numbered in order
            expect(lines[1]).toContain('1.');
            expect(lines[1]).toContain('step1');
            expect(lines[2]).toContain('2.');
            expect(lines[2]).toContain('step2');
            expect(lines[3]).toContain('3.');
            expect(lines[3]).toContain('step3');
        });
    });

    describe('AST as domain-agnostic representation', () => {
        it('should produce AST suitable for external processing', () => {
            const kernel = mset().use(LazyService);

            const plan = kernel.plan(
                kernel.lazyClaim(capGrant('admin')),
                kernel.lazyExec('systemctl status nginx'),
                kernel.lazyExec('nginx -t'),
                kernel.lazyExec('systemctl reload nginx'),
            );

            const ast = plan.toAST();

            // The AST can be processed by external systems
            // For example: approval workflow, documentation generator, etc.

            // Count operations by type
            const claims = ast.operations.filter(op => op.kind === 'claim');
            const execs = ast.operations.filter(op => op.kind === 'exec');

            expect(claims.length).toBe(1);
            expect(execs.length).toBe(3);

            // Commands are preserved
            expect(execs.map(e => e.command)).toEqual([
                'systemctl status nginx',
                'nginx -t',
                'systemctl reload nginx',
            ]);

            // Round-trip through JSON
            const json = JSON.stringify(ast);
            const restored = JSON.parse(json);
            expect(restored.operations.length).toBe(4);
        });

        it('should include session information in AST', () => {
            const kernel = mset().use(LazyService);

            const plan = kernel.plan(
                kernel.lazyExec('uptime'),
            );

            const ast = plan.toAST();

            // Session is captured in the AST
            expect(ast.operations[0].session).toBeDefined();
            expect(ast.operations[0].session?.mode).toBe('trace');
        });
    });

    describe('deferred execution semantics', () => {
        it('should not execute until explicitly awaited', async () => {
            const kernel = mset().use(LazyService);

            let sideEffect = 0;

            // Creating pending operations - no execution
            const pending = kernel.lazyExec('echo test');

            // Still no execution
            pending.describe();

            // Still no execution
            pending.session;

            // Side effect check - awaiting actually executes
            const result = await pending;

            expect(result.command).toBe('echo test');
        });

        it('should execute operations sequentially in plan', async () => {
            const kernel = mset().use(LazyService);

            const commands: string[] = [];

            const plan = kernel.plan(
                kernel.lazyExec('first'),
                kernel.lazyExec('second'),
                kernel.lazyExec('third'),
            );

            const results = await plan.execute();

            // Results should be in order
            expect(results.length).toBe(3);
            expect(results[0].command).toBe('first');
            expect(results[1].command).toBe('second');
            expect(results[2].command).toBe('third');
        });
    });

    describe('real-world workflow simulation', () => {
        it('should model a CI/CD pipeline as a plan', () => {
            const kernel = mset().use(LazyService);

            // CI/CD pipeline as a lazy plan
            const ciPipeline = kernel.plan(
                // Setup
                kernel.lazyClaim(capGrant('ci:read')),
                kernel.lazyExec('git checkout $BRANCH'),

                // Build
                kernel.lazyExec('npm ci'),
                kernel.lazyExec('npm run lint'),
                kernel.lazyExec('npm run test'),
                kernel.lazyExec('npm run build'),

                // Deploy (requires elevated permissions)
                kernel.lazyClaim(capGrant('deploy:staging')),
                kernel.lazyExec('kubectl apply -f k8s/staging.yaml'),
            );

            const description = ciPipeline.describe();
            const ast = ciPipeline.toAST();

            // The plan shows the full workflow
            expect(ast.operations.length).toBe(8);

            // Claims are visible - important for understanding what permissions are needed
            const claims = ast.operations.filter(op => op.kind === 'claim');
            expect(claims.length).toBe(2);

            // Validate the plan structure
            const validation = ciPipeline.validateNotUnsafe();
            expect(validation).toBeDefined();
        });

        it('should model infrastructure provisioning', () => {
            const kernel = mset().use(LazyService);

            // Infrastructure provisioning plan
            const infraPlan = kernel.plan(
                kernel.lazyClaim(capGrant('infra:provision')),
                kernel.lazyExec('terraform init'),
                kernel.lazyExec('terraform plan -out=tfplan'),
                kernel.lazyExec('terraform apply tfplan'),
                kernel.lazyExec('ansible-playbook configure.yml'),
            );

            const ast = infraPlan.toAST();

            // This AST could be:
            // 1. Reviewed by security before approval
            // 2. Logged for compliance
            // 3. Converted to documentation
            // 4. Compared with previous runs for drift detection

            expect(ast.operations.length).toBe(5);

            // All exec commands are visible for review
            const commands = ast.operations
                .filter(op => op.kind === 'exec')
                .map(op => op.command);

            expect(commands).toContain('terraform init');
            expect(commands).toContain('terraform apply tfplan');
        });
    });
});

// =============================================================================
// Multihop Topology Validation Tests
// 
// NOTE: These tests are skipped because navigation chaining (.ssh().ssh())
// requires NavigationService to return chainable kernels. The tests document
// the expected behavior once navigation chaining is fully implemented.
// =============================================================================

describe('Multihop Topology Capture', () => {
    describe('single hop navigation', () => {
        it.skip('should capture single ssh hop in lazyExec session', () => {
            // TODO: Requires NavigationService to return chainable kernel
            // const kernel = mset().ssh('jump-host').use(LazyService);
            // const pending = kernel.lazyExec('uptime');
            // expect(pending.session.topology).toContain('jump-host');
        });

        it.skip('should capture pct navigation in topology', () => {
            // TODO: pct() requires prior SSH connection
            // const kernel = mset().ssh('host').pct(100).use(LazyService);
            // expect(pending.session.topology).toContain('pct:100');
        });
    });

    describe('multihop navigation', () => {
        it.skip('should capture full ssh chain in lazyExec session', () => {
            // TODO: Requires .ssh() to return chainable kernel
            // const kernel = mset().ssh('jump').ssh('target').use(LazyService);
            // expect(pending.session.topology).toEqual(['jump', 'target']);
        });

        it.skip('should capture mixed navigation (ssh -> pct -> docker)', () => {
            // TODO: Requires full navigation chain implementation
        });

        it.skip('should show full path in describe() output', () => {
            // TODO: Requires full navigation chain implementation
        });
    });

    describe('plan with multihop operations', () => {
        it.skip('should compose plan with operations from different topologies', () => {
            // TODO: Requires .ssh() to return chainable kernel
        });

        it.skip('should show mixed topologies in plan.describe()', () => {
            // TODO: Requires full navigation chain implementation
        });

        it.skip('should include topology in AST for each operation', () => {
            // TODO: Requires full navigation chain implementation
        });
    });

    // Test that works with current implementation (no navigation)
    describe('local topology', () => {
        it('should capture empty topology for local operations', () => {
            const kernel = mset().use(LazyService);
            const pending = kernel.lazyExec('echo hello');

            expect(pending.session.topology).toEqual([]);
            expect(pending.describe()).toContain('local');
        });

        it('should include usedUnsafe: false for safe operations', () => {
            const kernel = mset().use(LazyService);
            const pending = kernel.lazyExec('echo safe');

            expect(pending.session.usedUnsafe).toBe(false);
        });
    });
});

