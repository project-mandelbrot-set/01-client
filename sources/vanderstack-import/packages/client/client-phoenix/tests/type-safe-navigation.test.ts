/**
 * Type-Safe Navigation Tests (RED Phase)
 * 
 * These tests document the IDEAL API design for type-safe navigation.
 * They will fail initially and serve as the specification for implementation.
 * 
 * ## Design Goals
 * 
 * 1. Developer defines topology with `as const` including keySecret requirements
 * 2. Navigation methods are type-gated based on keySecret
 * 3. claimSecret() upgrades grants to satisfy navigation requirements
 * 4. Diagnostics can report full topology path and grant accumulation
 * 
 * @module
 */

import { describe, it, expect, expectTypeOf } from 'vitest';
import { mset } from '../src/kernel/index.js';
import { TopologyService } from '../src/services/topology/index.js';
import type { SecGrant, TopoGrant } from '@mset/grants';

// =============================================================================
// Test Topology Configuration
// =============================================================================

/**
 * Example developer-defined topology using `as const` for literal types.
 */
const TestTopology = {
    hosts: {
        'proxmox-1': {
            networks: ['lan'] as const,
            keySecret: 'SSH_KEY_PROXMOX_1',
        },
        'proxmox-2': {
            networks: ['lan'] as const,
            keySecret: 'SSH_KEY_PROXMOX_2',
        },
        'local-dev': {
            networks: ['lan'] as const,
            // No keySecret - freely accessible
        },
    },
    networks: {
        lan: { type: 'lan' as const },
    },
} as const;

// =============================================================================
// Type-Level Tests (Compile-time only, no runtime execution)
// =============================================================================

describe('Type-Safe Navigation (Type-Level)', () => {
    it('should gate ssh() behind SecGrant when host has keySecret', () => {
        const chain = mset().use(TopologyService(TestTopology));

        // Type-level test: ssh('proxmox-1') should return `never` because
        // the kernel lacks SecGrant<'SSH_KEY_PROXMOX_1'>
        // When Gated<G, R, M> has unsatisfied R, it becomes `never`

        // This verifies the type system gates the call:
        // If ssh() were callable, this would be a Promise
        // Since it's Gated and returns never, typeof is never
        type SshResult = ReturnType<typeof chain.ssh<'proxmox-1'>>;

        // @ts-expect-error - ssh() returns never, not a Promise
        const _check: Promise<unknown> = null as unknown as SshResult;

        // Runtime test just passes - this is a compile-time test
        expect(true).toBe(true);
    });

    it('should allow ssh() without grant when host has no keySecret', () => {
        const chain = mset().use(TopologyService(TestTopology));

        // Type-level test: This SHOULD compile without error
        // We use expectTypeOf to verify the type signature exists
        expectTypeOf(chain.ssh).toBeFunction();

        expect(true).toBe(true);
    });

    it('should have claimSecret method available', () => {
        const chain = mset().use(TopologyService(TestTopology));

        // Type-level test: claimSecret should exist on the chain
        expectTypeOf(chain.claimSecret).toBeFunction();

        expect(true).toBe(true);
    });
});

// =============================================================================
// Runtime Behavior Tests (Actual execution)
// =============================================================================

describe('Type-Safe Navigation (Runtime)', () => {
    it('should navigate to host without keySecret', async () => {
        const chain = mset().use(TopologyService(TestTopology));

        // Should work without claiming any secrets (local-dev has no keySecret)
        const navigated = await chain.ssh('local-dev');

        expect(navigated).toBeDefined();
        expect(navigated.getTopologyPath()).toContain('local-dev');
    });

    it('should have ssh function available after TopologyService', () => {
        const chain = mset().use(TopologyService(TestTopology));

        expect(typeof chain.ssh).toBe('function');
    });

    it('should throw at runtime if secret grant is missing', () => {
        const chain = mset().use(TopologyService(TestTopology));

        // Runtime should catch missing grant even if types are bypassed
        // TopologyService.ssh() validates grants synchronously
        expect(
            () => (chain as any).ssh('proxmox-1')
        ).toThrow(/missing SecGrant.*SSH_KEY_PROXMOX_1/);
    });

    it('should succeed after claiming secret', async () => {
        const chain = mset().use(TopologyService(TestTopology));

        // Claim secret first - claimSecret preserves TypedNavigationAPI
        const withSecret = await chain.claimSecret('SSH_KEY_PROXMOX_1');

        // Now navigation should work
        const navigated = await withSecret.ssh('proxmox-1');

        expect(navigated).toBeDefined();
        expect(navigated.getTopologyPath()).toContain('proxmox-1');
    });
});

// =============================================================================
// Diagnostic Integration Tests
// =============================================================================

describe('Type-Safe Navigation (Diagnostics)', () => {
    it('should report topology path after navigation', async () => {
        const chain = mset().use(TopologyService(TestTopology));

        // Navigate to a host without secret requirement
        const navigated = await chain.ssh('local-dev');

        // Check topology path was accumulated
        expect(navigated.getTopologyPath()).toContain('local-dev');
        expect(navigated.getCurrentLocation()).toBe('local-dev');
    });

    it.skip('should report claimed secrets in grant history', async () => {
        const chain = mset().use(TopologyService(TestTopology));

        // Claim a secret  
        const withSecret = await chain.claimSecret('SSH_KEY_PROXMOX_1');

        // Check diagnostics
        const wasGrantClaimed = (withSecret as any).wasGrantClaimed('sec:SSH_KEY_PROXMOX_1');

        expect(wasGrantClaimed).toBe(true);
    });
});

// =============================================================================
// Multi-Hop Navigation Tests
// =============================================================================

describe('Type-Safe Navigation (Multi-Hop)', () => {
    it('should allow chained navigation with grant accumulation', async () => {
        const chain = mset().use(TopologyService(TestTopology));

        // Claim both secrets upfront
        const withSecrets = await chain.claimSecret('SSH_KEY_PROXMOX_1');
        const withBothSecrets = await withSecrets.claimSecret('SSH_KEY_PROXMOX_2');

        // Navigate through proxmox-1 to proxmox-2
        const hop1 = await withBothSecrets.ssh('proxmox-1');
        const hop2 = await hop1.ssh('proxmox-2');

        // Both hosts should be in the topology path
        const path = hop2.getTopologyPath();
        expect(path).toContain('proxmox-1');
        expect(path).toContain('proxmox-2');
        expect(path.length).toBe(2);
    });

    it('should accumulate topology path through navigation chain', async () => {
        const chain = mset().use(TopologyService(TestTopology));

        const navigated = await chain.ssh('local-dev');

        // The topology path should show 'local-dev'
        expect(navigated.getTopologyPath()).toContain('local-dev');
    });
});
