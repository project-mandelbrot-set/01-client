/**
 * TopologyGraph - Infrastructure graph with BFS pathfinding
 */

import type { GraphNode, GraphEdge, GraphPath, ConnectionMethod, TopologyConfig, NodeType, EdgeParams } from './types.js';

/**
 * A graph representing infrastructure topology.
 * 
 * Nodes are infrastructure elements (hosts, containers, pods).
 * Edges are connections between them (ssh, docker exec, kubectl exec).
 * 
 * @example
 * const graph = new TopologyGraph();
 * graph.addNode({ id: 'local', type: 'host' });
 * graph.addNode({ id: 'prod-web-1', type: 'host' });
 * graph.addEdge({ from: 'local', to: 'prod-web-1', method: 'ssh' });
 * 
 * const path = graph.findPath('local', 'prod-web-1');
 * // => [{ from: 'local', to: 'prod-web-1', method: 'ssh' }]
 */
export class TopologyGraph {
    private nodes: Map<string, GraphNode> = new Map();
    private edges: Map<string, GraphEdge[]> = new Map();
    private pathCache: Map<string, GraphPath | null> = new Map();

    /**
     * Add a node to the graph.
     */
    addNode(node: GraphNode): void {
        this.nodes.set(node.id, node);
        this.invalidateCache();
    }

    /**
     * Get a node by ID.
     */
    getNode(id: string): GraphNode | undefined {
        return this.nodes.get(id);
    }

    /**
     * Check if a node exists.
     */
    hasNode(id: string): boolean {
        return this.nodes.has(id);
    }

    /**
     * Add an edge between two nodes.
     */
    addEdge(edge: GraphEdge): void {
        let nodeEdges = this.edges.get(edge.from);
        if (!nodeEdges) {
            nodeEdges = [];
            this.edges.set(edge.from, nodeEdges);
        }
        nodeEdges.push(edge);
        this.invalidateCache();
    }

    /**
     * Get all edges from a node.
     */
    getEdges(from: string): GraphEdge[] {
        return this.edges.get(from) ?? [];
    }

    /**
     * Find the shortest path between two nodes using BFS.
     * Returns null if no path exists.
     */
    findPath(startId: string, endId: string): GraphPath | null {
        // Check cache
        const cacheKey = `${startId}->${endId}`;
        if (this.pathCache.has(cacheKey)) {
            const cached = this.pathCache.get(cacheKey);
            return cached ?? null;
        }

        // Validate nodes exist
        if (!this.nodes.has(startId) || !this.nodes.has(endId)) {
            this.pathCache.set(cacheKey, null);
            return null;
        }

        // Same node = empty path
        if (startId === endId) {
            const emptyPath: GraphPath = [];
            this.pathCache.set(cacheKey, emptyPath);
            return emptyPath;
        }

        // BFS
        const queue: Array<{ id: string; path: GraphPath }> = [
            { id: startId, path: [] }
        ];
        const visited = new Set<string>();

        while (queue.length > 0) {
            const current = queue.shift()!;
            const { id, path } = current;

            if (visited.has(id)) {
                continue;
            }
            visited.add(id);

            const neighbors = this.edges.get(id) ?? [];
            for (const edge of neighbors) {
                const newPath = [...path, edge];

                if (edge.to === endId) {
                    this.pathCache.set(cacheKey, newPath);
                    return newPath;
                }

                if (!visited.has(edge.to)) {
                    queue.push({ id: edge.to, path: newPath });
                }
            }
        }

        // No path found
        this.pathCache.set(cacheKey, null);
        return null;
    }

    /**
     * Get all nodes of a specific type.
     */
    getNodesByType(type: NodeType): GraphNode[] {
        return Array.from(this.nodes.values()).filter(n => n.type === type);
    }

    /**
     * Get all nodes.
     */
    getAllNodes(): GraphNode[] {
        return Array.from(this.nodes.values());
    }

    /**
     * Get all edges.
     */
    getAllEdges(): GraphEdge[] {
        const allEdges: GraphEdge[] = [];
        for (const edges of this.edges.values()) {
            allEdges.push(...edges);
        }
        return allEdges;
    }

    /**
     * Remove a node and its edges.
     */
    removeNode(id: string): boolean {
        const existed = this.nodes.delete(id);
        this.edges.delete(id);
        // Note: We don't remove edges pointing TO this node for performance
        // The cache invalidation handles correctness
        this.invalidateCache();
        return existed;
    }

    /**
     * Clear the entire graph.
     */
    clear(): void {
        this.nodes.clear();
        this.edges.clear();
        this.invalidateCache();
    }

    /**
     * Invalidate the path cache.
     */
    private invalidateCache(): void {
        this.pathCache.clear();
    }

    /**
     * Load nodes and edges from a configuration object.
     */
    loadFromConfig(config: TopologyConfig): void {
        for (const node of config.nodes) {
            this.addNode({
                id: node.id,
                type: node.type as NodeType,
                name: node.name,
                parent: node.parent,
                metadata: node.metadata,
            });
        }

        for (const edge of config.edges) {
            this.addEdge({
                from: edge.from,
                to: edge.to,
                method: edge.method as ConnectionMethod,
                cost: edge.cost,
                params: edge.params as EdgeParams | undefined,
            });
        }
    }

    /**
     * Add a link between two nodes, auto-creating nodes if needed.
     */
    addLink(
        from: string,
        to: string,
        method: ConnectionMethod,
        params?: EdgeParams
    ): void {
        // Auto-create nodes if they don't exist
        if (!this.nodes.has(from)) {
            this.addNode({ id: from, type: 'host' });
        }
        if (!this.nodes.has(to)) {
            // Infer type from method
            const type: NodeType = method === 'docker' ? 'docker'
                : method === 'lxc' ? 'lxc'
                    : method === 'k8s-exec' ? 'k8s-pod'
                        : 'host';
            this.addNode({ id: to, type });
        }

        this.addEdge({
            from,
            to,
            method,
            cost: 1,
            params,
        });
    }

    /**
     * Get the number of nodes.
     */
    get nodeCount(): number {
        return this.nodes.size;
    }

    /**
     * Get the number of edges.
     */
    get edgeCount(): number {
        let count = 0;
        for (const edges of this.edges.values()) {
            count += edges.length;
        }
        return count;
    }
}

// Singleton instance
let instance: TopologyGraph | null = null;

/**
 * Get the global topology graph singleton.
 */
export function getTopologyGraph(): TopologyGraph {
    if (!instance) {
        instance = new TopologyGraph();
    }
    return instance;
}

/**
 * Reset the global topology graph (clear all nodes/edges).
 */
export function resetTopologyGraph(): void {
    if (instance) {
        instance.clear();
    }
}

/**
 * Create a new independent topology graph.
 */
export function createTopologyGraph(): TopologyGraph {
    return new TopologyGraph();
}

/**
 * Create a topology graph from a configuration object.
 */
export function createGraphFromConfig(config: TopologyConfig): TopologyGraph {
    const graph = new TopologyGraph();
    graph.loadFromConfig(config);
    return graph;
}
