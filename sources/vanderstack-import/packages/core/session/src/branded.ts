/**
 * Branded Types - Compile-time type safety for IDs
 * 
 * These types prevent accidentally mixing up different ID types
 * that are all strings at runtime.
 * 
 * @example
 * function getNode(id: NodeId): GraphNode { ... }
 * function getSession(id: SessionId): Session { ... }
 * 
 * const nodeId = 'web-1' as NodeId;
 * const ctxId = 'session-abc' as SessionId;
 * 
 * getNode(nodeId); // ✅ OK
 * getNode(ctxId);  // ❌ Type error!
 */

/**
 * Unique symbol for branding
 */
declare const __brand: unique symbol;

/**
 * Base branded type
 */
export type Brand<T, B> = T & { readonly [__brand]: B };

// =============================================================================
// Common Branded Types
// =============================================================================

/**
 * A unique node identifier in the topology graph
 */
export type NodeId = Brand<string, 'NodeId'>;

/**
 * A unique session identifier
 */
export type SessionId = Brand<string, 'SessionId'>;

/**
 * A secret name identifier
 */
export type SecretName = Brand<string, 'SecretName'>;

/**
 * A container identifier (LXC VMID or Docker container name)
 */
export type ContainerId = Brand<string, 'ContainerId'>;

// =============================================================================
// Factory Functions (for creating branded types from strings)
// =============================================================================

/**
 * Create a NodeId from a string
 */
export function nodeId(id: string): NodeId {
    return id as NodeId;
}

/**
 * Create a SessionId from a string
 */
export function sessionId(id: string): SessionId {
    return id as SessionId;
}

/**
 * Create a SecretName from a string
 */
export function secretName(name: string): SecretName {
    return name as SecretName;
}

/**
 * Create a ContainerId from a string
 */
export function containerId(id: string): ContainerId {
    return id as ContainerId;
}

// =============================================================================
// Type Guards
// =============================================================================

/**
 * Check if a value is a NodeId
 */
export function isNodeId(value: unknown): value is NodeId {
    return typeof value === 'string';
}

/**
 * Check if a value is a SessionId
 */
export function isSessionId(value: unknown): value is SessionId {
    return typeof value === 'string';
}
