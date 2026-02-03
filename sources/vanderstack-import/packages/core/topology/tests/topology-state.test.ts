/**
 * Type-Level Tests for Topology State Accumulation
 *
 * These tests verify that the type system correctly tracks topology
 * as operations flow through the chain. They use TypeScript's type
 * inference to validate behavior at compile time.
 *
 * Run: pnpm test
 *
 * Note: These tests don't execute at runtime - they verify types compile.
 */

import { describe, it, expectTypeOf } from 'vitest';
import type {
    TopologyState,
    EmptyTopology,
    HostState,
    AddHost,
    AddNode,
    MarkUnavailable,
    HasHost,
    IsAvailable,
    HasEdge,
    HostPlatform,
    LxcNodeId,
    DockerNodeId,
} from '../src/topology-state.js';

describe('TopologyState Types', () => {
    describe('EmptyTopology', () => {
        it('should have correct initial state', () => {
            type E = EmptyTopology;

            expectTypeOf<E['currentHost']>().toEqualTypeOf<'local'>();
            expectTypeOf<E['currentPlatform']>().toEqualTypeOf<'unknown'>();
            expectTypeOf<E['path']>().toEqualTypeOf<readonly ['local']>();
            expectTypeOf<E['hosts']>().toEqualTypeOf<{}>();
            expectTypeOf<E['edges']>().toEqualTypeOf<readonly []>();
        });
    });

    describe('AddHost', () => {
        it('should add a host to empty topology', () => {
            type Result = AddHost<EmptyTopology, 'proxmox-1', 'linux'>;

            expectTypeOf<Result['currentHost']>().toEqualTypeOf<'proxmox-1'>();
            expectTypeOf<Result['currentPlatform']>().toEqualTypeOf<'linux'>();
            expectTypeOf<Result['path']>().toEqualTypeOf<
                readonly ['local', 'proxmox-1']
            >();
        });

        it('should chain multiple hosts', () => {
            type Step1 = AddHost<EmptyTopology, 'proxmox-1', 'linux'>;
            type Step2 = AddHost<Step1, 'proxmox-2', 'linux'>;

            expectTypeOf<Step2['currentHost']>().toEqualTypeOf<'proxmox-2'>();
            expectTypeOf<Step2['path']>().toEqualTypeOf<
                readonly ['local', 'proxmox-1', 'proxmox-2']
            >();
        });

        it('should record edges between hosts', () => {
            type Step1 = AddHost<EmptyTopology, 'a', 'linux'>;
            type Step2 = AddHost<Step1, 'b', 'linux'>;

            // First edge: local -> a
            // Second edge: a -> b
            // Can't easily test tuple contents, but structure is correct
            type EdgeCount = Step2['edges']['length'];
            expectTypeOf<EdgeCount>().toEqualTypeOf<2>();
        });
    });

    describe('AddNode', () => {
        it('should add a child node', () => {
            type AfterSsh = AddHost<EmptyTopology, 'proxmox-1', 'linux'>;
            type AfterLxc = AddNode<AfterSsh, 'proxmox-1:lxc:100', 'linux'>;

            expectTypeOf<AfterLxc['currentHost']>().toEqualTypeOf<
                'proxmox-1:lxc:100'
            >();
        });
    });

    describe('LxcNodeId', () => {
        it('should generate correct node ID format', () => {
            type Id = LxcNodeId<'proxmox-1', 100>;
            expectTypeOf<Id>().toEqualTypeOf<'proxmox-1:lxc:100'>();
        });
    });

    describe('DockerNodeId', () => {
        it('should generate correct node ID format', () => {
            type Id = DockerNodeId<'proxmox-1', 'caddy'>;
            expectTypeOf<Id>().toEqualTypeOf<'proxmox-1:docker:caddy'>();
        });
    });

    describe('HasHost', () => {
        it('should detect known hosts', () => {
            type WithHost = AddHost<EmptyTopology, 'myhost', 'linux'>;

            type Known = HasHost<WithHost, 'myhost'>;
            type Unknown = HasHost<WithHost, 'otherhost'>;

            expectTypeOf<Known>().toEqualTypeOf<true>();
            expectTypeOf<Unknown>().toEqualTypeOf<false>();
        });
    });

    describe('IsAvailable', () => {
        it('should detect available hosts', () => {
            type WithHost = AddHost<EmptyTopology, 'myhost', 'linux'>;

            type Available = IsAvailable<WithHost, 'myhost'>;
            expectTypeOf<Available>().toEqualTypeOf<true>();
        });
    });

    describe('HostPlatform', () => {
        it('should return platform of known host', () => {
            type WithLinux = AddHost<EmptyTopology, 'linuxhost', 'linux'>;

            type Platform = HostPlatform<WithLinux, 'linuxhost'>;
            expectTypeOf<Platform>().toEqualTypeOf<'linux'>();
        });

        it('should return unknown for unknown host', () => {
            type Platform = HostPlatform<EmptyTopology, 'unknownhost'>;
            expectTypeOf<Platform>().toEqualTypeOf<'unknown'>();
        });
    });

    describe('Complex Chain', () => {
        it('should accumulate through full nuke-and-pave scenario', () => {
            // Scenario: local -> proxmox-1 -> proxmox-2 -> lxc:100 -> docker:app
            type Step1 = AddHost<EmptyTopology, 'proxmox-1', 'linux'>;
            type Step2 = AddHost<Step1, 'proxmox-2', 'linux'>;
            type Step3 = AddNode<Step2, LxcNodeId<'proxmox-2', 100>, 'linux'>;
            type Step4 = AddNode<
                Step3,
                DockerNodeId<LxcNodeId<'proxmox-2', 100>, 'app'>,
                'linux'
            >;

            // Verify final state
            expectTypeOf<Step4['currentHost']>().toEqualTypeOf<
                'proxmox-2:lxc:100:docker:app'
            >();
            expectTypeOf<Step4['currentPlatform']>().toEqualTypeOf<'linux'>();

            // Verify all hosts are known
            type HasP1 = HasHost<Step4, 'proxmox-1'>;
            type HasP2 = HasHost<Step4, 'proxmox-2'>;
            type HasLxc = HasHost<Step4, 'proxmox-2:lxc:100'>;

            expectTypeOf<HasP1>().toEqualTypeOf<true>();
            expectTypeOf<HasP2>().toEqualTypeOf<true>();
            expectTypeOf<HasLxc>().toEqualTypeOf<true>();
        });
    });
});
