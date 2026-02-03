/**
 * Grant Category Registry
 * 
 * Runtime registry for grant categories. Handles:
 * - Inheritance strategy defaults
 * - Custom grant registration
 * - Grant serialization for audit
 */

import type { Grant } from './types.js';

// =============================================================================
// Types
// =============================================================================

/**
 * Inheritance strategy for grants when forking child sessions
 */
export type GrantStrategy = 'inherit' | 'replace' | 'accumulate' | 'drop';

/**
 * Metadata for a grant category
 */
export interface GrantCategoryMeta {
    /** Unique name of the grant category */
    name: string;
    /** The symbol brand used for this category */
    brand: symbol;
    /** Default inheritance strategy */
    defaultStrategy: GrantStrategy;
    /** Serialize grant to JSON-safe format */
    serialize?: (grant: Grant) => unknown;
}

// =============================================================================
// Registry
// =============================================================================

const categoryRegistry = new Map<symbol, GrantCategoryMeta>();

/**
 * Register a grant category with its metadata
 */
export function registerGrantCategory(meta: GrantCategoryMeta): void {
    categoryRegistry.set(meta.brand, meta);
}

/**
 * Get the inheritance strategy for a grant category
 */
export function getGrantStrategy(brand: symbol): GrantStrategy {
    return categoryRegistry.get(brand)?.defaultStrategy ?? 'inherit';
}

/**
 * Get all registered grant categories
 */
export function getRegisteredCategories(): ReadonlyMap<symbol, GrantCategoryMeta> {
    return categoryRegistry;
}

// =============================================================================
// Built-in Category Registration
// =============================================================================

// Register built-in categories with their default strategies
const builtinCategories: Array<Omit<GrantCategoryMeta, 'brand'> & { brandKey: string }> = [
    { name: 'CapGrant', brandKey: '__cap', defaultStrategy: 'inherit' },
    { name: 'SecGrant', brandKey: '__sec', defaultStrategy: 'inherit' },
    { name: 'PlatGrant', brandKey: '__plat', defaultStrategy: 'replace' },
    { name: 'TopoGrant', brandKey: '__topo', defaultStrategy: 'accumulate' },
    { name: 'StateGrant', brandKey: '__state', defaultStrategy: 'drop' },
    { name: 'ResourceGrant', brandKey: '__resource', defaultStrategy: 'drop' },
];

for (const { name, brandKey, defaultStrategy } of builtinCategories) {
    registerGrantCategory({
        name,
        brand: Symbol.for(brandKey),
        defaultStrategy,
    });
}
