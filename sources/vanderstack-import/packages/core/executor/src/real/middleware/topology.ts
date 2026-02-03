/**
 * TopologyMiddleware - Jump host chaining via topology graph
 * 
 * Wraps an executor to automatically insert jump hosts when the target
 * requires indirect routing.
 */

import type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
import { type TopologyGraph, getTopologyGraph, type GraphEdge, type GraphPath } from '@mset/topology';

/**
 * Options for topology middleware
 */
export interface TopologyMiddlewareOptions {
    /** The topology graph to use for routing (REQUIRED) */
    graph: TopologyGraph;
    /** Enable verbose logging */
    verbose?: boolean;
}

/**
 * Creates a middleware that enriches execution chains with topology information.
 * 
 * @example
 * ```typescript
 * const graph = createTopologyGraph();
 * // ... configure graph ...
 * const executor = withTopology(realExecutor, { graph });
 * // Now requests to 'proxmox-2' will automatically route via 'proxmox-1'
 * ```
 */
export function withTopology(
    delegate: IExecutor,
    options: TopologyMiddlewareOptions
): IExecutor {
    const graph = options.graph;

    return {
        requiredGrant: delegate.requiredGrant,
        priority: delegate.priority,

        async execute(command: string, execOptions?: ExecutorOptions): Promise<ExecutorResult> {
            // Extract target from options if available
            const target = execOptions?.target;

            if (target) {
                // Check if we need a jump host
                const path = graph.findPath('local', target);

                if (path && path.length >= 1) {
                    // Multi-hop path detected
                    if (options.verbose) {
                        console.log(`[TopologyMiddleware] Routing to ${target} via: ${path.map((e: GraphEdge) => e.to).join(' -> ')}`);
                    }

                    // Enrich options with topology path
                    const enrichedOptions: ExecutorOptions = {
                        ...execOptions,
                        topologyPath: {
                            hops: path.map((e: GraphEdge) => ({
                                node: e.to,
                                method: e.method,
                                params: e.params
                            })),
                            totalCost: path.reduce((sum: number, e: GraphEdge) => sum + (e.cost || 1), 0),
                        },
                    };

                    return delegate.execute(command, enrichedOptions);
                }
            }

            // No topology enrichment needed
            return delegate.execute(command, execOptions);
        }
    };
}

/**
 * Class-based topology executor for more control
 */
export class TopologyExecutor implements IExecutor {
    private graph: TopologyGraph;
    private verbose: boolean;

    constructor(
        private delegate: IExecutor,
        options: TopologyMiddlewareOptions
    ) {
        this.graph = options.graph;
        this.verbose = options.verbose || false;
    }

    get requiredGrant() { return this.delegate.requiredGrant; }
    get priority() { return this.delegate.priority; }

    async execute(command: string, options?: ExecutorOptions): Promise<ExecutorResult> {
        const target = options?.target;

        if (target) {
            const path = this.graph.findPath('local', target);

            if (path && path.length >= 1) {
                if (this.verbose) {
                    console.log(`[TopologyExecutor] Routing to ${target} via: ${path.map((e: GraphEdge) => e.to).join(' -> ')}`);
                }

                return this.delegate.execute(command, {
                    ...options,
                    topologyPath: {
                        hops: path.map((e: GraphEdge) => ({
                            node: e.to,
                            method: e.method,
                            params: e.params
                        })),
                        totalCost: path.reduce((sum: number, e: GraphEdge) => sum + (e.cost || 1), 0),
                    },
                });
            }
        }

        return this.delegate.execute(command, options);
    }
}
