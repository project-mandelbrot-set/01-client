/**
 * Kernel Tests
 * 
 * Verifies the full-capability blob behavior:
 * - Kernel creation
 * - Socket pattern type accumulation
 * - Chained attach preserves types
 * - morph() after attach() sees accumulated API
 */

import { describe, it, expect } from 'vitest';
import { createKernel, type Kernel, type Extension, hasAttach, isBlob } from './index.js';
import { mset } from '../mset.js';
import { AttachCapability } from '../shapers/attach-capability.js';

describe('Kernel', () => {
    describe('createKernel', () => {
        it('should create kernel with both capabilities', () => {
            const kernel = createKernel();

            expect(isBlob(kernel)).toBe(true);
            expect(hasAttach(kernel)).toBe(true);
            expect(typeof kernel.morph).toBe('function');
            expect(typeof kernel.attach).toBe('function');
        });

        it('should include initial properties', () => {
            const kernel = createKernel({ name: 'test' });
            expect(kernel.name).toBe('test');
        });
    });

    describe('mset().morph(AttachCapability)', () => {
        it('should produce equivalent kernel', () => {
            const kernel = mset().morph(AttachCapability);

            expect(isBlob(kernel)).toBe(true);
            expect(hasAttach(kernel)).toBe(true);
            expect(typeof kernel.morph).toBe('function');
            expect(typeof kernel.attach).toBe('function');
        });
    });

    describe('attach chaining', () => {
        it('should extend socket with extension API', () => {
            const LoggingExtension: Extension<Kernel<object>, { log: (msg: string) => string }> = {
                name: 'Logging',
                extend: () => ({
                    log: (msg: string) => `[LOG] ${msg}`
                })
            };

            const kernel = createKernel();
            const withLogging = kernel.attach(LoggingExtension);

            expect(withLogging.log('hello')).toBe('[LOG] hello');
        });

        it('should accumulate multiple extensions', () => {
            const LoggingExt: Extension<Kernel<object>, { log: () => string }> = {
                name: 'Logging',
                extend: () => ({ log: () => 'logged' })
            };

            const GrantsExt: Extension<Kernel<object>, { grant: () => string }> = {
                name: 'Grants',
                extend: () => ({ grant: () => 'granted' })
            };

            const kernel = createKernel()
                .attach(LoggingExt)
                .attach(GrantsExt);

            // Both APIs available
            expect(kernel.log()).toBe('logged');
            expect(kernel.grant()).toBe('granted');

            // Still has attach
            expect(typeof kernel.attach).toBe('function');
        });

        it('should preserve morph through attachments', () => {
            const Ext: Extension<Kernel<object>, { value: number }> = {
                name: 'Value',
                extend: () => ({ value: 42 })
            };

            const kernel = createKernel().attach(Ext);

            // morph still works
            const reshaped = kernel.morph({
                name: 'Reshape',
                shape: (input) => ({ doubled: input.value * 2 })
            });

            expect(reshaped.doubled).toBe(84);
        });
    });

    describe('type inference (compile-time verification)', () => {
        it('should correctly type accumulated APIs', () => {
            interface LogAPI { log: (msg: string) => void }
            interface GrantAPI { addGrant: (g: string) => void; grants: Set<string> }

            const LogExt: Extension<Kernel<object>, LogAPI> = {
                name: 'Log',
                extend: () => ({ log: (_msg) => { } })
            };

            const GrantExt: Extension<Kernel<object>, GrantAPI> = {
                name: 'Grant',
                extend: () => ({ addGrant: (_g) => { }, grants: new Set<string>() })
            };

            const kernel = createKernel()
                .attach(LogExt)
                .attach(GrantExt);

            // These should compile without error (type test)
            kernel.log('test');
            kernel.addGrant('platform:linux');
            kernel.grants.has('test');
            kernel.morph({ name: 'x', shape: () => ({}) });
            kernel.attach({ name: 'y', extend: () => ({ extra: true }) });

            expect(true).toBe(true); // Compilation is the real test
        });
    });
});
