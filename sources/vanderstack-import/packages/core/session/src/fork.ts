/**
 * Grant inheritance strategies for fork()
 */

import type { Grant, ValidatedClaim } from '@mset/grants';
import { getGrantStrategy, type GrantStrategy } from '@mset/grants';

// =============================================================================
// Strategy Implementation
// =============================================================================

/**
 * Get a unique key for a grant (for matching).
 * This is an internal implementation detail.
 */
function getGrantKey(grant: Grant): string {
    const brand = getBrand(grant);
    if (!brand) return '';
    const value = grant[brand as keyof typeof grant];
    return `${brand.description}:${String(value)}`;
}

/**
 * Apply inheritance strategies to compute child grants.
 * 
 * Uses typed ValidatedClaims for drop operations, ensuring
 * all grant references are type-safe and refactorable.
 */
export function applyStrategies<Parent extends Grant, Add extends Grant, Drop extends Grant>(
    parentGrants: readonly Parent[],
    addGrants: Add[],
    dropClaims: ValidatedClaim<Drop>[] = []
): Grant[] {
    // Convert typed drop claims to strategy overrides for internal use
    const strategyOverrides: Partial<Record<string, GrantStrategy>> = {};
    for (const claim of dropClaims) {
        const key = getGrantKey(claim.grant);
        strategyOverrides[key] = 'drop';
    }

    const result: Grant[] = [];
    const processedBrands = new Set<symbol>();

    // First, add all new grants
    for (const grant of addGrants) {
        result.push(grant);
        const brand = getBrand(grant);
        if (brand) {
            processedBrands.add(brand);
        }
    }

    // Then, apply inheritance strategies for parent grants
    for (const grant of parentGrants) {
        const brand = getBrand(grant);
        if (!brand) continue;

        // Check for grant-specific override first (typed drop)
        const grantKey = getGrantKey(grant);
        const grantSpecificStrategy = strategyOverrides[grantKey];

        // Fall back to brand-level default strategy
        const strategy = grantSpecificStrategy ?? getGrantStrategy(brand);

        switch (strategy) {
            case 'inherit':
                // Inherit: Copy parent grant if no identical grant already in result
                // (Different values of same category should all be copied)
                const parentValue = grant[brand as keyof typeof grant];
                const alreadyHas = result.some(g => {
                    const gBrand = getBrand(g);
                    if (gBrand !== brand) return false;
                    // Same brand - check if same value
                    const gValue = g[gBrand as keyof typeof g];
                    return gValue === parentValue;
                });
                if (!alreadyHas) {
                    result.push(grant);
                }
                break;

            case 'replace':
                // Only keep parent's if no new grant of same category
                if (!processedBrands.has(brand)) {
                    result.push(grant);
                    processedBrands.add(brand);
                }
                break;

            case 'accumulate':
                // Always add (track path)
                result.push(grant);
                break;

            case 'drop':
                // Never inherit
                break;
        }
    }

    return result;
}

/**
 * Get the brand symbol from a grant
 */
function getBrand(grant: Grant): symbol | undefined {
    const keys = Object.getOwnPropertySymbols(grant);
    // Look for known brand symbols
    for (const key of keys) {
        if (key.description?.startsWith('__')) {
            return key;
        }
    }
    // Also check for Symbol.for brands
    const objKeys = Object.keys(grant);
    for (const key of objKeys) {
        if (typeof key === 'string' && key.includes('Symbol')) {
            return Symbol.for(key.replace(/Symbol\(|\)/g, ''));
        }
    }
    return undefined;
}

