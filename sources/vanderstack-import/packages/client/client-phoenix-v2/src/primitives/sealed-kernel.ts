/**
 * Sealed Kernel - Type-Safe Capability Transformers
 * 
 * Provides functions to add capabilities (evolvable, attachable) with
 * compile-time safety that prevents double-wrapping.
 * 
 * Architecture:
 * - Specialized kernelFrom* functions handle each capability state
 * - asKernel() is a unified entry point that proxies to them via runtime guards
 * - Overloads provide compile-time type safety at call sites
 * 
 * @module
 */

import { createAttachable, isAttachable, type Attachable, type IsAttachable, type NotAttachable } from './attachable.js';
import { isEvolvable, type Evolvable, type IsEvolvable, type NotEvolvable } from './evolvable.js';
import { EvolvabilityService } from './services/evolvability.js';
import { AttachabilityProjection } from './projections/attachability.js';

// =============================================================================
// Kernel Type - Composition of Both Primitives
// =============================================================================

/**
 * Kernel - An object with BOTH attach() and evolve() capabilities.
 * 
 * This is the composition: Evolvable<Attachable<T>>
 * - The inner Attachable<T> adds attach() to T
 * - The outer Evolvable<...> adds evolve() to that
 * 
 * This matches the bridge pattern: createAttachable().attach(EvolvabilityService)
 * 
 * Result: T & { attach(), evolve() }
 * 
 * @template T - The base type (preserved through composition)
 */
export type Kernel<T extends object = object> = Evolvable<Attachable<T>>;

// =============================================================================
// createKernel - Pure Kernel Factory
// =============================================================================

/**
 * createKernel - Create a pure, minimal kernel from nothing.
 * 
 * Returns a Kernel<{}> with both attach() and evolve() capabilities.
 * Use this as the starting point for a new "blob".
 * 
 * @example
 * const blob = createKernel();
 * const shaped = blob
 *     .attach(LoggingService)
 *     .evolve(GrantProjection);
 */
export function createKernel(): Kernel<{}> {
    // Delegate to kernelFromNeither for empty object
    return kernelFromNeither({});
}

// =============================================================================
// Specialized kernelFrom* Functions - Explicit Type Constraints
// =============================================================================

/**
 * kernelFromBoth - Input already has both capabilities, return as-is.
 * Use when you know the input is already a kernel.
 */
export function kernelFromBoth<T extends object & IsAttachable & IsEvolvable>(input: T): T {
    return input;
}

/**
 * kernelFromEvolvable - Add attach() to an evolvable object.
 * Use when input has evolve() but not attach().
 * 
 * Uses createAttachable directly for proper generic inference.
 * (evolve(AttachabilityProjection) would work but loses generic type due to satisfies constraint)
 */
export function kernelFromEvolvable<T extends object>(
    input: Evolvable<T>
): Attachable<Evolvable<T>> {
    // Use createAttachable directly - proper generic inference, no assertion needed
    return createAttachable(input);
}

/**
 * kernelFromAttachable - Add evolve() to an attachable object.
 * Uses the bridge pattern: attach(EvolvabilityService).
 * Use when input has attach() but not evolve().
 */
export function kernelFromAttachable<T extends object & IsAttachable & NotEvolvable>(
    input: Attachable<T>
): Evolvable<Attachable<T>> {
    // Types flow through - no cast needed!
    return input.attach(EvolvabilityService);
}

/**
 * kernelFromNeither - Add both capabilities to a plain object.
 * Uses the bridge pattern: createAttachable then attach(EvolvabilityService).
 * Use when input has neither capability.
 */
export function kernelFromNeither<T extends object & NotAttachable & NotEvolvable>(input: T): Kernel<T> {
    // Create attachable first (strips the NotAttachable constraint at runtime)
    // Then use EvolvabilityService to add evolve
    type BaseT = T extends (infer U & NotAttachable & NotEvolvable) ? U : T;
    const attachable = createAttachable(input as unknown as BaseT);
    return attachable.attach(EvolvabilityService) as Kernel<T>;
}

// =============================================================================
// asKernel - Unified Entry Point (Proxies to Specialized Functions)
// =============================================================================

/**
 * asKernel - Ensure an object has BOTH capabilities.
 * 
 * COMPILE-TIME DISPATCH based on input type (via overloads):
 * - Already has both → return as-is
 * - Has evolve only → add attach
 * - Has attach only → add evolve via bridge
 * - Has neither → add both via bridge
 * 
 * @example
 * const kernel = asKernel(createKernel());        // Already a kernel
 * const kernel = asKernel(createEvolvable({}));   // Adds attach
 * const kernel = asKernel(createAttachable({}));  // Adds evolve
 * const kernel = asKernel({ name: 'foo' });       // Adds both
 */

// Overload 1: Already has both
export function asKernel<T extends object & IsEvolvable & IsAttachable>(input: T): T;

// Overload 2: Has evolve, needs attach
export function asKernel<T extends object & IsEvolvable & NotAttachable>(input: T): Attachable<T>;

// Overload 3: Has attach, needs evolve
export function asKernel<T extends object & NotEvolvable & IsAttachable>(input: T): Evolvable<T>;

// Overload 4: Has neither, needs both
export function asKernel<T extends object & NotEvolvable & NotAttachable>(input: T): Kernel<T>;

// Implementation - uses runtime type guards for dispatch
export function asKernel<T extends object>(input: T): object {
    // Runtime type guards determine which path to take
    const hasEvolve = isEvolvable(input);
    const hasAttach = isAttachable(input);

    if (hasEvolve && hasAttach) {
        // Already a kernel
        return input;
    }
    if (hasEvolve && !hasAttach) {
        // Has evolve but not attach - use AttachabilityProjection via evolve()
        return input.evolve(AttachabilityProjection);
    }
    if (!hasEvolve && hasAttach) {
        // Has attach but not evolve - use bridge via existing attach()
        return input.attach(EvolvabilityService);
    }
    // Neither - use bridge pattern: Attachable-first, then attach EvolvabilityService
    return createAttachable(input).attach(EvolvabilityService);
}
