/**
 * @mset/topology - Public API
 *
 * Infrastructure topology graph with BFS pathfinding,
 * network reachability analysis, and compile-time type utilities.
 */

// Types
export type {
    NodeType,
    ConnectionMethod,
    GraphNode,
    GraphEdge,
    GraphPath,
    TopologyConfig,
    // Edge parameter types
    EdgeParams,
    SshEdgeParams,
    LxcEdgeParams,
    DockerEdgeParams,
    K8sExecEdgeParams,
    TailscaleEdgeParams,
} from './types.js';

// Graph
export {
    TopologyGraph,
    getTopologyGraph,
    resetTopologyGraph,
    createTopologyGraph,
    createGraphFromConfig,
} from './graph.js';

// Network Configuration
export type {
    NetworkConfig,
    NetworkTopologyConfig,
} from './network-config.js';

export {
    getHostNetworks,
    getSharedNetworks,
} from './network-config.js';

// Reachability
export type {
    ReachabilityGraph,
    TransferSuggestion,
    ConnectivityCheck,
} from './reachability.js';

export {
    buildReachabilityGraph,
    getNetworkCapabilities,
    registerNetworkCapabilities,
} from './reachability.js';

// Type-Level Schema (for compile-time topology checking)
export type {
    TopologySchema,
    HostSchema,
    NetworkSchema,
    EmptyTopology,        // No hosts - ssh() unavailable
    PermissiveTopology,   // Any host valid - for power profiles
    HostIds,
    HasHosts,
    NetworkNames,
} from './schema.js';

// Type-Level Network Utilities (for compile-time validation)
export type {
    HostNetworks,
    SharedNetworks,
    HasSharedNetwork,
    NetworkTypeOf,
    NetworkBetween,
    CapabilitiesOf,
    HasCapability,
    CanDirectSSH,
    CanDirectTCP,
    IsReliableTransfer,
    TransferMethodType,
    ValidTransferMethod,
    RecommendedTransferMethod,
} from './network-types.js';

// Dynamic Topology State (for type-accumulating chain)
export type {
    TopologyState,
    EmptyTopology as InitialTopologyState,  // Renamed to avoid collision with schema.EmptyTopology
    HostState,
    AddHost,
    AddNode,
    MarkUnavailable,
    HasHost,
    IsAvailable,
    HasEdge,
    HostPlatform,
    KnownHosts,
    RequireAvailable,
    RequireKnownOrNew,
    LxcNodeId,
    DockerNodeId,
} from './topology-state.js';

// Topology Debugging & Runtime Utilities
export type {
    RuntimeTopologyState,
    RuntimeHostState,
    RuntimeEdge,
    TopologyStateSnapshot,
    TopologyValidation,
    DirectSSH_NotAvailable,
    Host_Unknown,
    Host_Unavailable,
    TopologyEdge,
    TopologyHost,
} from './topology-debug.js';

export {
    createEmptyRuntimeTopology,
    runtimeAddHost,
    runtimeAddNode,
    formatTopology,
    serializeTopology,
    validateTransfer,
    getEdges,
    getHosts,
    getPath,
    compactTopology,
    getNetworks,
    hasNetwork,
} from './topology-debug.js';

// Topology Provider Contract
export type {
    TopologyEmission,
    TopologyDestruction,
    ITopologyEmitter,
    TopologyEmitterOptions,
    TopologyTransform,
} from './topology-emitter.js';

export {
    addHostTransform,
    addNodeTransform,
    destroyTransform,
} from './topology-emitter.js';
