/**
 * Extension Registry - Programmatic discovery for agents
 * 
 * Agents can use listExtensions() to discover what extensions are available
 * without needing to search documentation.
 */

/**
 * Metadata about an extension for programmatic discovery
 */
export interface ExtensionMeta {
    /** Unique extension name */
    name: string;
    /** Human-readable description */
    description: string;
    /** NPM package that provides this extension */
    package: string;
    /** What session events this extension handles */
    handles: ('fork' | 'secret' | 'beforeUse' | 'audit')[];
}

const extensionRegistry = new Map<string, ExtensionMeta>();

/**
 * Register an extension for programmatic discovery.
 * Call this from your extension's package entry point.
 * 
 * @example
 * registerExtension({
 *     name: 'topology',
 *     description: 'Resolves fork requests via topology graph lookup',
 *     package: '@mset/session-topology',
 *     handles: ['fork'],
 * });
 */
export function registerExtension(meta: ExtensionMeta): void {
    extensionRegistry.set(meta.name, meta);
}

/**
 * List all registered extensions.
 * Useful for agents to discover what's available.
 * 
 * @example
 * const extensions = listExtensions();
 * // [{ name: 'topology', handles: ['fork'], ... }]
 */
export function listExtensions(): ExtensionMeta[] {
    return Array.from(extensionRegistry.values());
}

/**
 * Get metadata for a specific extension by name.
 * 
 * @example
 * const topo = describeExtension('topology');
 * // { name: 'topology', description: '...', handles: ['fork'] }
 */
export function describeExtension(name: string): ExtensionMeta | undefined {
    return extensionRegistry.get(name);
}

/**
 * Check if an extension is registered
 */
export function hasExtension(name: string): boolean {
    return extensionRegistry.has(name);
}

/**
 * Clear the registry (useful for testing)
 */
export function clearRegistry(): void {
    extensionRegistry.clear();
}
