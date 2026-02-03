/**
 * @mset/extension-registry - Public API
 * 
 * Programmatic extension discovery for AI agents.
 * Agents can use listExtensions() to discover what's available
 * without needing to search documentation.
 */

export {
    registerExtension,
    listExtensions,
    describeExtension,
    hasExtension,
    clearRegistry,
} from './registry.js';

export type { ExtensionMeta } from './registry.js';
