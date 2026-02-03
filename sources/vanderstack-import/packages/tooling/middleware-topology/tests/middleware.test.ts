import { describe, it, expect, vi, beforeEach } from 'vitest';
import { withTopology, TopologyExecutor } from '../src/index.js';
import { createTopologyGraph } from '@mset/topology';
import type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
import { capGrant } from '@mset/grants';

describe('@mset/middleware-topology', () => {
    describe('exports', () => {
        it('should export withTopology', () => {
            expect(withTopology).toBeDefined();
        });

        it('should export TopologyExecutor', () => {
            expect(TopologyExecutor).toBeDefined();
        });
    });

    describe('withTopology', () => {
        let mockExecutor: IExecutor;
        let executeSpy: ReturnType<typeof vi.fn>;

        beforeEach(() => {
            executeSpy = vi.fn().mockResolvedValue({
                traced: false,
                command: 'test',
                output: 'success',
                mode: 'execute',
            } as ExecutorResult);

            mockExecutor = {
                requiredGrant: capGrant('execute'),
                priority: 100,
                execute: executeSpy,
            };
        });

        it('should pass through when no target is specified', async () => {
            const graph = createTopologyGraph();
            const wrapped = withTopology(mockExecutor, { graph });

            await wrapped.execute('echo hello');

            expect(executeSpy).toHaveBeenCalledWith('echo hello', undefined);
        });

        it('should pass through when target has no path', async () => {
            const graph = createTopologyGraph();
            graph.addNode({ id: 'local', type: 'host' });
            const wrapped = withTopology(mockExecutor, { graph });

            await wrapped.execute('echo hello', { target: 'unknown-host' });

            expect(executeSpy).toHaveBeenCalledWith('echo hello', { target: 'unknown-host' });
        });

        it('should add topologyPath for single-hop route', async () => {
            const graph = createTopologyGraph();
            graph.addNode({ id: 'local', type: 'host' });
            graph.addNode({ id: 'prod-web-1', type: 'host' });
            graph.addEdge({
                from: 'local',
                to: 'prod-web-1',
                method: 'ssh',
                params: { host: '10.0.0.1', user: 'root' },
            });

            const wrapped = withTopology(mockExecutor, { graph });
            await wrapped.execute('uptime', { target: 'prod-web-1' });

            expect(executeSpy).toHaveBeenCalledWith('uptime', expect.objectContaining({
                target: 'prod-web-1',
                topologyPath: {
                    hops: [{
                        node: 'prod-web-1',
                        method: 'ssh',
                        params: { host: '10.0.0.1', user: 'root' },
                    }],
                    totalCost: 1,
                },
            }));
        });

        it('should add topologyPath for multi-hop route (jump host)', async () => {
            const graph = createTopologyGraph();
            graph.addNode({ id: 'local', type: 'host' });
            graph.addNode({ id: 'jump-host', type: 'host' });
            graph.addNode({ id: 'internal-db', type: 'host' });

            // local -> jump-host -> internal-db
            graph.addEdge({
                from: 'local',
                to: 'jump-host',
                method: 'ssh',
                params: { host: 'jump.example.com', user: 'admin' },
            });
            graph.addEdge({
                from: 'jump-host',
                to: 'internal-db',
                method: 'ssh',
                params: { host: '192.168.1.10', user: 'root' },
            });

            const wrapped = withTopology(mockExecutor, { graph });
            await wrapped.execute('psql --version', { target: 'internal-db' });

            expect(executeSpy).toHaveBeenCalledWith('psql --version', expect.objectContaining({
                target: 'internal-db',
                topologyPath: {
                    hops: [
                        { node: 'jump-host', method: 'ssh', params: { host: 'jump.example.com', user: 'admin' } },
                        { node: 'internal-db', method: 'ssh', params: { host: '192.168.1.10', user: 'root' } },
                    ],
                    totalCost: 2,
                },
            }));
        });

        it('should support LXC container routing', async () => {
            const graph = createTopologyGraph();
            graph.addNode({ id: 'local', type: 'host' });
            graph.addNode({ id: 'proxmox-host', type: 'host' });
            graph.addNode({ id: 'web-container', type: 'lxc' });

            graph.addEdge({
                from: 'local',
                to: 'proxmox-host',
                method: 'ssh',
                params: { host: 'proxmox.local', user: 'root' },
            });
            graph.addEdge({
                from: 'proxmox-host',
                to: 'web-container',
                method: 'lxc',
                params: { container: '100' },
            });

            const wrapped = withTopology(mockExecutor, { graph });
            await wrapped.execute('apt update', { target: 'web-container' });

            expect(executeSpy).toHaveBeenCalledWith('apt update', expect.objectContaining({
                topologyPath: {
                    hops: [
                        { node: 'proxmox-host', method: 'ssh', params: { host: 'proxmox.local', user: 'root' } },
                        { node: 'web-container', method: 'lxc', params: { container: '100' } },
                    ],
                    totalCost: 2,
                },
            }));
        });
    });

    describe('TopologyExecutor', () => {
        it('should work as a class-based executor', async () => {
            const executeSpy = vi.fn().mockResolvedValue({
                traced: false,
                command: 'test',
                output: 'success',
                mode: 'execute',
            } as ExecutorResult);

            const mockExecutor: IExecutor = {
                requiredGrant: capGrant('execute'),
                priority: 100,
                execute: executeSpy,
            };

            const graph = createTopologyGraph();
            graph.addLink('local', 'server', 'ssh', { host: '10.0.0.1' });

            const executor = new TopologyExecutor(mockExecutor, { graph });

            expect(executor.requiredGrant).toBe(mockExecutor.requiredGrant);
            expect(executor.priority).toBe(100);

            await executor.execute('whoami', { target: 'server' });

            expect(executeSpy).toHaveBeenCalledWith('whoami', expect.objectContaining({
                topologyPath: expect.objectContaining({
                    hops: expect.any(Array),
                }),
            }));
        });
    });
});
