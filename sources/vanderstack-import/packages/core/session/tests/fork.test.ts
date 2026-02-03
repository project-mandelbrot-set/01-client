/**
 * Tests for fork strategies
 */

import { describe, it, expect } from 'vitest';
import { capGrant, platGrant, topoGrant, secGrant, stateGrant, createValidatedClaim } from '@mset/grants';
import { createSession } from '../src/index.js';

// Helper to get grant value
function getGrantValue(grant: unknown, brandKey: string): string | undefined {
    const g = grant as Record<symbol, string>;
    return g[Symbol.for(brandKey)];
}

// Helper to check if grant has a specific brand
function hasBrand(grant: unknown, brandKey: string): boolean {
    const g = grant as Record<symbol, string>;
    return Symbol.for(brandKey) in g;
}

// Helper to create test validated claims
function claim<G>(grant: G) {
    return createValidatedClaim(grant as any, 'bootstrap', 'test');
}

describe('fork() strategies', () => {
    describe('inherit strategy (CapGrant, SecGrant)', () => {
        it('should inherit capabilities from parent', async () => {
            const session1 = createSession();
            // Get execute claim and fork to create session2 with execute grant
            const execClaim = await session1.claim(capGrant('execute'));
            const session2 = session1.fork({ add: [execClaim] });

            // Fork with new grants - use validated claims
            const session3 = session2.fork({ add: [claim(secGrant('SSH_KEY'))] });

            // Should have 'trace' and 'execute' from parent AND 'SSH_KEY' from fork
            // Due to inherit strategy for CapGrant and SecGrant
            const caps = session3.grants.filter(g => hasBrand(g, '__cap'));
            const secs = session3.grants.filter(g => hasBrand(g, '__sec'));

            expect(caps.length).toBeGreaterThanOrEqual(1);
            expect(secs.length).toBe(1);
        });
    });

    describe('replace strategy (PlatGrant)', () => {
        it('should replace platform with new value', () => {
            const session1 = createSession();
            const session2 = session1.fork({ add: [claim(platGrant('linux'))] });

            // Fork with different platform
            const session3 = session2.fork({ add: [claim(platGrant('windows'))] });

            // Should only have 'windows' due to replace strategy
            const platforms = session3.grants.filter(g => hasBrand(g, '__plat'));
            expect(platforms.length).toBe(1);
            expect(getGrantValue(platforms[0], '__plat')).toBe('windows');
        });
    });

    describe('accumulate strategy (TopoGrant)', () => {
        it('should accumulate topology grants', () => {
            const session1 = createSession();
            const session2 = session1.fork({ add: [claim(topoGrant('jumpbox'))] });
            const session3 = session2.fork({ add: [claim(topoGrant('production'))] });

            // Should have both 'jumpbox' AND 'production' due to accumulate strategy
            const topos = session3.grants.filter(g => hasBrand(g, '__topo'));
            expect(topos.length).toBe(2);
        });
    });

    describe('drop strategy (StateGrant, ResourceGrant)', () => {
        it('should not inherit state grants', () => {
            const session1 = createSession();
            const session2 = session1.fork({ add: [claim(stateGrant('some:state'))] });

            // Forking again should drop the state grant
            const session3 = session2.fork({ add: [claim(secGrant('NEW'))] });

            // StateGrant should not be inherited (drop strategy)
            const states = session3.grants.filter(g => hasBrand(g, '__state'));
            expect(states.length).toBe(0);
        });
    });

    describe('typed drop for fresh session', () => {
        it('should drop parent grants using typed drop claims', async () => {
            const session1 = createSession();
            // session1 has trace grant by default
            const traceClaim = await session1.claim(capGrant('trace'));

            // Fork with mock, explicitly dropping trace
            const session2 = session1.fork({
                add: [claim(capGrant('mock'))],
                drop: [traceClaim]  // Typed drop: remove trace from parent
            });

            // Should have 'mock' but NOT 'trace' (it was dropped)
            const caps = session2.grants.filter(g => hasBrand(g, '__cap'));
            expect(caps.length).toBe(1);
            expect(getGrantValue(caps[0], '__cap')).toBe('mock');
        });
    });
});
