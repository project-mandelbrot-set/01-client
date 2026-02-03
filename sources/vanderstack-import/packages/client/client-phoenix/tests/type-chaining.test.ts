
import { describe, it, expect } from 'vitest';
import { createFullKernel } from '../src/core/kernel-layers.js';
import type { Plugin } from '../src/core/sealed-kernel.js';
import type { GrantKernel } from '../src/core/kernel-layers.js';
import type { Grant } from '@mset/grants';

// Define two distinct service APIs
interface ServiceA {
    methodA(): string;
}

interface ServiceB {
    methodB(): string;
}

// Create plugins for them
const PluginA: Plugin<any, ServiceA> = {
    name: 'PluginA',
    attach: () => ({
        methodA: () => 'A'
    })
};

const PluginB: Plugin<any, ServiceB> = {
    name: 'PluginB',
    attach: () => ({
        methodB: () => 'B'
    })
};

describe('Polymorphic `this` Chaining', () => {
    it('should preserve previous APIs when chaining .use()', async () => {
        // Create a kernel and chain two plugins
        const kernel = createFullKernel()
            .use(PluginA)
            .use(PluginB);

        // Runtime check
        expect(kernel.methodA()).toBe('A');
        expect(kernel.methodB()).toBe('B');

        // Type check (this is the real test - if types were broken, this file wouldn't compile)
        // We can verify the type by assigning to a variable that expects both
        const typedKernel: { methodA(): string; methodB(): string } = kernel;

        // If the return type of .use(PluginB) was just SessionKernel & ServiceB,
        // then methodA would be missing from the type, and this would fail compilation.
        const resultA: string = typedKernel.methodA();
        const resultB: string = typedKernel.methodB();

        expect(resultA).toBe('A');
        expect(resultB).toBe('B');
    });
});
