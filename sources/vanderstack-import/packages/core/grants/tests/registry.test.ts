/**
 * Tests for the grant category registry
 */

import { describe, it, expect, beforeEach } from 'vitest';
import {
    registerGrantCategory,
    getGrantStrategy,
    getRegisteredCategories,
} from '../src/index.js';

describe('Grant Registry', () => {
    describe('Built-in categories', () => {
        it('should have CapGrant registered with inherit strategy', () => {
            const strategy = getGrantStrategy(Symbol.for('__cap'));
            expect(strategy).toBe('inherit');
        });

        it('should have SecGrant registered with inherit strategy', () => {
            const strategy = getGrantStrategy(Symbol.for('__sec'));
            expect(strategy).toBe('inherit');
        });

        it('should have PlatGrant registered with replace strategy', () => {
            const strategy = getGrantStrategy(Symbol.for('__plat'));
            expect(strategy).toBe('replace');
        });

        it('should have TopoGrant registered with accumulate strategy', () => {
            const strategy = getGrantStrategy(Symbol.for('__topo'));
            expect(strategy).toBe('accumulate');
        });

        it('should have StateGrant registered with drop strategy', () => {
            const strategy = getGrantStrategy(Symbol.for('__state'));
            expect(strategy).toBe('drop');
        });

        it('should have ResourceGrant registered with drop strategy', () => {
            const strategy = getGrantStrategy(Symbol.for('__resource'));
            expect(strategy).toBe('drop');
        });
    });

    describe('Custom grant registration', () => {
        it('should allow registering custom grant categories', () => {
            const customBrand = Symbol.for('__customGrant');

            registerGrantCategory({
                name: 'CustomGrant',
                brand: customBrand,
                defaultStrategy: 'accumulate',
            });

            const strategy = getGrantStrategy(customBrand);
            expect(strategy).toBe('accumulate');
        });

        it('should return inherit for unknown brands', () => {
            const unknownBrand = Symbol.for('__unknownGrant');
            const strategy = getGrantStrategy(unknownBrand);
            expect(strategy).toBe('inherit');
        });
    });

    describe('getRegisteredCategories()', () => {
        it('should return all registered categories', () => {
            const categories = getRegisteredCategories();
            expect(categories.size).toBeGreaterThanOrEqual(6);
        });

        it('should include built-in categories', () => {
            const categories = getRegisteredCategories();
            const capMeta = categories.get(Symbol.for('__cap'));

            expect(capMeta).toBeDefined();
            expect(capMeta?.name).toBe('CapGrant');
        });
    });
});
