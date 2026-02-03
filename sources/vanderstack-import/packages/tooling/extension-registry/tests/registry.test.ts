/**
 * Tests for DomainExtension Registry
 */

import { describe, it, expect, beforeEach } from 'vitest';
import {
    registerExtension,
    listExtensions,
    describeExtension,
    hasExtension,
    clearRegistry,
} from '../src/index.js';

describe('DomainExtension Registry', () => {
    beforeEach(() => {
        clearRegistry();
    });

    describe('registerExtension()', () => {
        it('should register an extension', () => {
            registerExtension({
                name: 'my-extension',
                description: 'My custom extension',
                package: '@my/extension',
                handles: ['secret'],
            });

            expect(hasExtension('my-extension')).toBe(true);
        });
    });

    describe('listExtensions()', () => {
        it('should return array of registered extensions', () => {
            registerExtension({
                name: 'test-topology',
                description: 'Test topology extension',
                package: '@mset/test-topology',
                handles: ['fork'],
            });

            const extensions = listExtensions();
            expect(Array.isArray(extensions)).toBe(true);
            expect(extensions.length).toBe(1);
        });

        it('should include registered extension', () => {
            registerExtension({
                name: 'test-topology',
                description: 'Test topology extension',
                package: '@mset/test-topology',
                handles: ['fork'],
            });

            const extensions = listExtensions();
            const testExt = extensions.find(e => e.name === 'test-topology');
            expect(testExt).toBeDefined();
            expect(testExt?.handles).toContain('fork');
        });
    });

    describe('describeExtension()', () => {
        it('should return metadata for registered extension', () => {
            registerExtension({
                name: 'test-topology',
                description: 'Test topology extension',
                package: '@mset/test-topology',
                handles: ['fork'],
            });

            const meta = describeExtension('test-topology');
            expect(meta).toBeDefined();
            expect(meta?.package).toBe('@mset/test-topology');
        });

        it('should return undefined for unknown extension', () => {
            expect(describeExtension('nonexistent')).toBeUndefined();
        });
    });

    describe('hasExtension()', () => {
        it('should return true for registered extension', () => {
            registerExtension({
                name: 'test-ext',
                description: 'Test',
                package: '@mset/test',
                handles: ['fork'],
            });

            expect(hasExtension('test-ext')).toBe(true);
        });

        it('should return false for unknown extension', () => {
            expect(hasExtension('unknown-extension')).toBe(false);
        });
    });

    describe('clearRegistry()', () => {
        it('should remove all extensions', () => {
            registerExtension({
                name: 'ext1',
                description: 'Test',
                package: '@mset/test',
                handles: ['fork'],
            });

            expect(listExtensions().length).toBe(1);
            clearRegistry();
            expect(listExtensions().length).toBe(0);
        });
    });
});
