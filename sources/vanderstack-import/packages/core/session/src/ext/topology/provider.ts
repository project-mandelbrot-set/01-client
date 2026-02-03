/**
 * CoreTopologyProvider - Core provider that encapsulates TopologyExtension
 * 
 * This provider follows the core provider pattern to expose topology functionality
 * without allowing direct extension manipulation by client code.
 */

import type { Grant } from '@mset/grants';
import type { Session, Service } from '../../types.js';
import type { TopologyGraph } from '@mset/topology';
import { TopologyExtension } from './extension.js';

// =============================================================================
// Core Topology API
// =============================================================================

/**
 * API returned by CoreTopologyProvider.
 */
export interface CoreTopologyAPI {
    /**
     * Get the current topology graph.
     */
    getGraph(): TopologyGraph;
}

// =============================================================================
// CoreTopologyProvider Factory
// =============================================================================

/**
 * Create a core topology provider with the given graph.
 * 
 * This provider updates the session's topology extension with the provided graph.
 * 
 * @param graph - The topology graph to use
 */
export function createCoreTopologyProvider(
    graph: TopologyGraph
): Service<CoreTopologyAPI> {
    return function CoreTopologyProvider<G extends Grant>(session: Session<G>): CoreTopologyAPI {
        // Core concern: DomainExtension manipulation
        // We replace/update the extension with the new graph
        // This is safe because it's done within the Core layer
        session.extend(new TopologyExtension(graph));

        return {
            getGraph: () => graph,
        };
    };
}
