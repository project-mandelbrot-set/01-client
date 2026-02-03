/**
 * TopologyExtension - Session extension for topology-aware forking
 * 
 * This extension bridges the session system with the topology graph.
 * It allows forking sessions by node ID, automatically resolving
 * the path and adding necessary grants.
 * 
 * @example
 * import { TopologyExtension } from '@mset/session/topology';
 * import { getTopologyGraph } from '@mset/topology';
 * 
 * const session = createSession()
 *     .extend(new TopologyExtension(getTopologyGraph()));
 * 
 * const remoteSession = await session.fork('prod-web-1');
 */

import type { Grant, ValidatedClaim } from '@mset/grants';
import { topoGrant, envGrant, platGrant, netGrant } from '@mset/grants';
import { getTopologyPath, isNetGrant, getNetValue } from '@mset/grants/info';
import type { Session, DomainExtension, ForkRequest } from '../../types.js';
import type { TopologyGraph, NodeType } from '@mset/topology';
import { AgentDiagnosticError } from '@mset/agent-errors';
import { claimManyForExtension } from '../../helpers/claim.js';

/**
 * Network capability requirements for runtime validation.
 */
export type NetworkRequirement = 'direct-ssh' | 'direct-tcp' | 'reliable-transfer';

/**
 * Error thrown when network requirements are not met.
 */
export class NetworkRequirementError extends AgentDiagnosticError {
    constructor(
        public readonly requirement: NetworkRequirement,
        public readonly source: string,
        public readonly dest: string,
        message: string,
        suggestions: string[]
    ) {
        super(message, {
            operation: `requiresNetwork('${requirement}')`,
            attempted: [`Check network path from '${source}' to '${dest}'`],
            suggestions,
            session: { requirement, source, dest },
        });
        this.name = 'NetworkRequirementError';
    }
}

/**
 * Infer platform from node type.
 * Most infrastructure nodes are Linux.
 */
function inferPlatformFromType(type?: NodeType): string | null {
    switch (type) {
        case 'host':
        case 'lxc':
        case 'docker':
        case 'k8s-pod':
            return 'linux';
        default:
            return null;
    }
}

/**
 * TopologyExtension implementation.
 * Resolves paths between nodes and configures child sessions.
 */
export class TopologyExtension implements DomainExtension {
    readonly name = 'topology';

    constructor(private readonly graph: TopologyGraph) { }

    /**
     * Handle fork request for a node ID.
     */
    async onForkRequest(nodeId: string, session: Session<Grant>): Promise<ForkRequest | null> {
        // 1. Determine current location
        const path = getTopologyPath(session.grants);
        const lastLocation = path.length > 0 ? path[path.length - 1] : undefined;
        const currentLocation = lastLocation ?? 'local';

        // 2. Find path in graph
        const graphPath = this.graph.findPath(currentLocation, nodeId);

        if (!graphPath) {
            // If no path found, we can't handle this fork
            // Return null to let other extensions try (or fail if none)
            return null;
        }

        // 3. Construct grants
        const newGrants: Grant[] = [];

        // Add topo grant for the target node
        newGrants.push(topoGrant(nodeId));

        const targetNode = this.graph.getNode(nodeId);

        // Add environment grant from metadata
        if (targetNode?.metadata?.env && typeof targetNode.metadata.env === 'string') {
            newGrants.push(envGrant(targetNode.metadata.env));
        }

        // Add platform grant
        // Priority: metadata.platform > infer from type > default to 'linux'
        const explicitPlatform = targetNode?.metadata?.platform;
        const inferredPlatform = inferPlatformFromType(targetNode?.type);
        const platform = (typeof explicitPlatform === 'string' ? explicitPlatform : null)
            ?? inferredPlatform
            ?? 'linux';  // Most server infrastructure is Linux

        newGrants.push(platGrant(platform));

        // TODO: We could also add grants for the path (intermediate hops)
        // But for now, we just jump to the target.

        // Convert raw grants to validated claims (source: extension)
        const validatedClaims = await claimManyForExtension(
            session,
            newGrants,
            'TopologyExtension'
        );

        return {
            add: validatedClaims,
        };
    }

    /**
     * Check if a network requirement is satisfied between current session and target.
     * 
     * @param requirement - The network capability required
     * @param targetId - The target node ID
     * @param session - The current session
     * @returns true if requirement is satisfied
     */
    checkNetworkRequirement(
        requirement: NetworkRequirement,
        targetId: string,
        session: Session<Grant>
    ): boolean {
        const path = getTopologyPath(session.grants);
        const currentLocation = path.length > 0 ? path[path.length - 1] : 'local';

        // Check if requirement is already in grants (compile-time checked)
        const hasNetGrantForReq = session.grants.some(
            g => isNetGrant(g) && getNetValue(g) === requirement
        );
        if (hasNetGrantForReq) return true;

        // Check runtime topology via graph edges
        const edges = this.graph.getAllEdges?.() ?? [];
        const edge = edges.find(e => e.from === currentLocation && e.to === targetId);
        if (!edge) return false;

        // Check edge method capabilities
        switch (requirement) {
            case 'direct-ssh':
                return edge.method === 'ssh';
            case 'direct-tcp':
                return edge.method === 'ssh' || edge.method === 'tailscale';
            case 'reliable-transfer':
                // Direct SSH is reliable, proxied/tailscale may not be
                return edge.method === 'ssh';
            default:
                return false;
        }
    }

    /**
     * Assert that a network requirement is satisfied, throwing if not.
     * 
     * @param requirement - The network capability required
     * @param targetId - The target node ID
     * @param session - The current session
     * @throws NetworkRequirementError if requirement not met
     */
    requiresNetwork(
        requirement: NetworkRequirement,
        targetId: string,
        session: Session<Grant>
    ): void {
        if (!this.checkNetworkRequirement(requirement, targetId, session)) {
            const path = getTopologyPath(session.grants);
            const currentLocation = path.length > 0 ? path[path.length - 1] : 'local';

            throw new NetworkRequirementError(
                requirement,
                currentLocation ?? 'local',
                targetId,
                `Network requirement '${requirement}' not satisfied between '${currentLocation}' and '${targetId}'`,
                [
                    `Verify network topology includes a path supporting ${requirement}`,
                    `Consider using a different transfer method`,
                    `Check if netGrant('${requirement}') can be added to session`,
                ]
            );
        }
    }

    /**
     * Assert network requirement and return upgraded session with netGrant.
     * 
     * @param requirement - The network capability required
     * @param targetId - The target node ID
     * @param session - The current session
     * @returns Session with added netGrant
     * @throws NetworkRequirementError if requirement not met
     */
    async assertNetwork(
        requirement: NetworkRequirement,
        targetId: string,
        session: Session<Grant>
    ): Promise<ValidatedClaim<Grant>> {
        this.requiresNetwork(requirement, targetId, session);
        return session.claim(netGrant(requirement));
    }
}

/**
 * Factory function for creating a TopologyExtension
 */
export function createTopologyExtension(graph: TopologyGraph): TopologyExtension {
    return new TopologyExtension(graph);
}

/**
 * Standalone helper to require network capabilities from a session.
 * 
 * @example
 * const topoExt = session.getExtension<TopologyExtension>('topology');
 * requiresNetwork(topoExt, 'direct-ssh', 'prod-web-1', session);
 * // Throws if direct SSH not available
 */
export function requiresNetwork(
    extension: TopologyExtension,
    requirement: NetworkRequirement,
    targetId: string,
    session: Session<Grant>
): void {
    extension.requiresNetwork(requirement, targetId, session);
}


// =============================================================================
// Core Provider
// =============================================================================

export { createCoreTopologyProvider, type CoreTopologyAPI } from './provider.js';
