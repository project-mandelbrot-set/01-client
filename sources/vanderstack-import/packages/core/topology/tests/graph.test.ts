import { describe, it, expect, beforeEach } from 'vitest';
import {
    TopologyGraph,
    createTopologyGraph,
    getTopologyGraph,
    resetTopologyGraph,
} from '../src/index.js';

describe('TopologyGraph', () => {
    let graph: TopologyGraph;

    beforeEach(() => {
        graph = createTopologyGraph();
    });

    describe('nodes', () => {
        it('should add and retrieve nodes', () => {
            graph.addNode({ id: 'node1', type: 'host', name: 'Server 1' });

            const node = graph.getNode('node1');
            expect(node).toBeDefined();
            expect(node?.name).toBe('Server 1');
            expect(node?.type).toBe('host');
        });

        it('should check node existence', () => {
            graph.addNode({ id: 'exists', type: 'host' });

            expect(graph.hasNode('exists')).toBe(true);
            expect(graph.hasNode('missing')).toBe(false);
        });

        it('should remove nodes', () => {
            graph.addNode({ id: 'to-remove', type: 'host' });
            expect(graph.hasNode('to-remove')).toBe(true);

            graph.removeNode('to-remove');
            expect(graph.hasNode('to-remove')).toBe(false);
        });

        it('should get nodes by type', () => {
            graph.addNode({ id: 'h1', type: 'host' });
            graph.addNode({ id: 'h2', type: 'host' });
            graph.addNode({ id: 'd1', type: 'docker' });

            const hosts = graph.getNodesByType('host');
            expect(hosts).toHaveLength(2);

            const containers = graph.getNodesByType('docker');
            expect(containers).toHaveLength(1);
        });
    });

    describe('edges', () => {
        it('should add and retrieve edges', () => {
            graph.addNode({ id: 'a', type: 'host' });
            graph.addNode({ id: 'b', type: 'host' });
            graph.addEdge({ from: 'a', to: 'b', method: 'ssh' });

            const edges = graph.getEdges('a');
            expect(edges).toHaveLength(1);
            expect(edges[0]?.to).toBe('b');
            expect(edges[0]?.method).toBe('ssh');
        });

        it('should return empty array for nodes with no edges', () => {
            graph.addNode({ id: 'isolated', type: 'host' });

            const edges = graph.getEdges('isolated');
            expect(edges).toHaveLength(0);
        });
    });

    describe('pathfinding', () => {
        it('should find direct path', () => {
            graph.addNode({ id: 'a', type: 'host' });
            graph.addNode({ id: 'b', type: 'host' });
            graph.addEdge({ from: 'a', to: 'b', method: 'ssh' });

            const path = graph.findPath('a', 'b');

            expect(path).not.toBeNull();
            expect(path).toHaveLength(1);
            expect(path![0]?.from).toBe('a');
            expect(path![0]?.to).toBe('b');
        });

        it('should find multi-hop path', () => {
            graph.addNode({ id: 'local', type: 'local' });
            graph.addNode({ id: 'jump', type: 'host' });
            graph.addNode({ id: 'target', type: 'host' });
            graph.addEdge({ from: 'local', to: 'jump', method: 'ssh' });
            graph.addEdge({ from: 'jump', to: 'target', method: 'ssh' });

            const path = graph.findPath('local', 'target');

            expect(path).not.toBeNull();
            expect(path).toHaveLength(2);
            expect(path![0]?.to).toBe('jump');
            expect(path![1]?.to).toBe('target');
        });

        it('should return null for unreachable nodes', () => {
            graph.addNode({ id: 'isolated1', type: 'host' });
            graph.addNode({ id: 'isolated2', type: 'host' });

            const path = graph.findPath('isolated1', 'isolated2');

            expect(path).toBeNull();
        });

        it('should return empty path for same node', () => {
            graph.addNode({ id: 'self', type: 'host' });

            const path = graph.findPath('self', 'self');

            expect(path).not.toBeNull();
            expect(path).toHaveLength(0);
        });

        it('should return null for missing nodes', () => {
            expect(graph.findPath('missing1', 'missing2')).toBeNull();
        });

        it('should find complex topology paths', () => {
            // Create a diamond topology
            //     jump1
            //   /       \
            // local      target
            //   \       /
            //     jump2
            graph.addNode({ id: 'local', type: 'local' });
            graph.addNode({ id: 'jump1', type: 'host' });
            graph.addNode({ id: 'jump2', type: 'host' });
            graph.addNode({ id: 'target', type: 'host' });

            graph.addEdge({ from: 'local', to: 'jump1', method: 'ssh' });
            graph.addEdge({ from: 'local', to: 'jump2', method: 'ssh' });
            graph.addEdge({ from: 'jump1', to: 'target', method: 'ssh' });
            graph.addEdge({ from: 'jump2', to: 'target', method: 'ssh' });

            const path = graph.findPath('local', 'target');

            expect(path).not.toBeNull();
            expect(path).toHaveLength(2);
            // BFS finds shortest path - could be either route
            expect(['jump1', 'jump2']).toContain(path![0]?.to);
        });
    });

    describe('addLink', () => {
        it('should auto-create nodes when adding links', () => {
            graph.addLink('host-a', 'host-b', 'ssh');

            expect(graph.hasNode('host-a')).toBe(true);
            expect(graph.hasNode('host-b')).toBe(true);

            const path = graph.findPath('host-a', 'host-b');
            expect(path).toHaveLength(1);
        });

        it('should infer node type from connection method', () => {
            graph.addLink('host', 'container', 'docker');

            const container = graph.getNode('container');
            expect(container?.type).toBe('docker');
        });
    });

    describe('loadFromConfig', () => {
        it('should load topology from config object', () => {
            graph.loadFromConfig({
                nodes: [
                    { id: 'local', type: 'host', name: 'Local Machine' },
                    { id: 'server', type: 'host', name: 'Production Server' },
                ],
                edges: [
                    { from: 'local', to: 'server', method: 'ssh' },
                ],
            });

            expect(graph.nodeCount).toBe(2);
            expect(graph.edgeCount).toBe(1);

            const path = graph.findPath('local', 'server');
            expect(path).toHaveLength(1);
        });
    });

    describe('clear', () => {
        it('should remove all nodes and edges', () => {
            graph.addNode({ id: 'a', type: 'host' });
            graph.addNode({ id: 'b', type: 'host' });
            graph.addEdge({ from: 'a', to: 'b', method: 'ssh' });

            graph.clear();

            expect(graph.nodeCount).toBe(0);
            expect(graph.edgeCount).toBe(0);
        });
    });
});

describe('singleton', () => {
    beforeEach(() => {
        resetTopologyGraph();
    });

    it('should return the same instance', () => {
        const graph1 = getTopologyGraph();
        const graph2 = getTopologyGraph();

        expect(graph1).toBe(graph2);
    });

    it('should reset correctly', () => {
        const graph = getTopologyGraph();
        graph.addNode({ id: 'test', type: 'host' });

        resetTopologyGraph();

        expect(graph.hasNode('test')).toBe(false);
    });
});
