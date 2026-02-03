/**
 * ClaimService Tests
 * 
 * Per TDD cycle: red tests → commit → implement → green → commit
 * 
 * ClaimService provides ergonomic methods for working with ValidatedClaim:
 * - validateClaim() - single grant validation (returns ValidatedClaim)
 * - validateClaimMany() - batch grant validation in parallel
 * - claim() - claim grants and get new kernel (primary API)
 */

import { describe, it, expect, vi } from 'vitest';
import { capGrant, secGrant, type Grant, type ValidatedClaim } from '@mset/grants';
import { mset } from '../src/kernel/index.js';
import { ClaimService, type ClaimAPI } from '../src/services/claim/index.js';

describe('ClaimService', () => {
    describe('validateClaim()', () => {
        it('should return a ValidatedClaim', async () => {
            const chain = mset();

            const claim = await chain.validateClaim(secGrant('SSH_KEY'));

            expect(claim).toBeDefined();
            expect(claim.grant).toBeDefined();
        });

        it('should fire onClaim visitor for audit', async () => {
            const chain = mset();
            const visitor = {
                onClaim: vi.fn(),
            };
            chain.getSession().registerVisitor(visitor);

            await chain.validateClaim(secGrant('SSH_KEY'));

            expect(visitor.onClaim).toHaveBeenCalled();
        });

        it('should accept optional justification parameter', async () => {
            const chain = mset();

            // Should compile and work with justification
            const claim = await chain.validateClaim(secGrant('SSH_KEY'), 'Bootstrap phase');

            expect(claim).toBeDefined();
        });
    });

    describe('validateClaimMany()', () => {
        it('should return array of ValidatedClaims', async () => {
            const chain = mset();

            const claims = await chain.validateClaimMany(
                secGrant('SSH_KEY'),
                secGrant('API_TOKEN'),
                capGrant('sudo')
            );

            expect(claims).toHaveLength(3);
            expect(claims[0].grant).toBeDefined();
            expect(claims[1].grant).toBeDefined();
            expect(claims[2].grant).toBeDefined();
        });

        it('should execute claims in parallel', async () => {
            const chain = mset();
            const startTime = Date.now();

            // Multiple claims should run in parallel, not serially
            await chain.validateClaimMany(
                secGrant('A'),
                secGrant('B'),
                secGrant('C')
            );

            const elapsed = Date.now() - startTime;
            // If serial, would take ~300ms each; parallel should be much faster
            expect(elapsed).toBeLessThan(500);
        });
    });

    describe('claim()', () => {
        it('should return new kernel with accumulated grants', async () => {
            const chain = mset();

            const child = await chain.claim([secGrant('SSH_KEY')]);

            // Child should have the new grant
            expect(child.getSession().hasSecret('SSH_KEY')).toBe(true);
        });

        it('should preserve parent grants in child', async () => {
            const chain = mset(); // Has mode:trace by default

            const child = await chain.claim([secGrant('SSH_KEY')]);

            // Child should have both parent's trace and new SSH_KEY
            expect(child.getSession().hasCapability('mode:trace')).toBe(true);
            expect(child.getSession().hasSecret('SSH_KEY')).toBe(true);
        });

        it('should allow chaining after claim', async () => {
            const chain = mset();

            const child = await chain.claim([secGrant('SSH_KEY')]);

            // Should still have use() and other kernel methods
            expect(child.use).toBeDefined();
            expect(child.getSession).toBeDefined();
            // ClaimService can be re-attached to the child if needed
            const childWithClaim = child.use(ClaimService);
            expect(childWithClaim.validateClaim).toBeDefined();
        });
    });

    describe('provider integration', () => {
        it('should be auto-used by mset()', () => {
            const chain = mset();

            // claim should be available directly on chain
            expect(chain.validateClaim).toBeDefined();
            expect(chain.validateClaimMany).toBeDefined();
            expect(chain.claim).toBeDefined();
        });

        it('should be usable via explicit use()', () => {
            const chain = mset().use(ClaimService);

            expect(chain.validateClaim).toBeDefined();
        });
    });
});
