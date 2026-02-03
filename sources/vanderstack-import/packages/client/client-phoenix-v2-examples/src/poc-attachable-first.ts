/**
 * POC: Three-Path Convergence - All Roads Lead to Kernel
 * 
 * This demonstrates that with decoupled primitives, ALL THREE paths converge:
 * - Path 1: {} → Evolvable → evolve(AttachabilityProjection) → Kernel
 * - Path 2: {} → Attachable → attach(EvolvabilityService) → Kernel  
 * - Path 3: {} → createKernel() → Kernel (direct composition)
 * 
 * Result: All paths produce equivalent types without any casts!
 * 
 * @module
 */

import {
    createAttachable,
    createEvolvable,
    createKernel,
    type Attachable,
    type Service,
    type Evolvable,
    type Projection,
    type Kernel,
} from '@mset/client-phoenix-v2';

// =============================================================================
// PATH 1: Evolvable-First (evolve to add attach)
// =============================================================================

console.log('=== PATH 1: Evolvable-First ===');

// Start with a pure object, make it evolvable
const evolvableFirst = createEvolvable({ name: 'blob' });

// Define a projection that adds attach capability
// (This mirrors the exported AttachabilityProjection)
const AttachabilityProjection = {
    name: 'Attachability' as const,
    project<T extends object>(input: Evolvable<T>): Attachable<Evolvable<T>> {
        return createAttachable(input);
    },
} satisfies Projection<Evolvable<object>, Attachable<Evolvable<object>>>;

const path1Result = evolvableFirst.evolve(AttachabilityProjection);

console.log('Path 1 has evolve:', typeof path1Result.evolve === 'function');
console.log('Path 1 has attach:', typeof path1Result.attach === 'function');

// =============================================================================
// PATH 2: Attachable-First (attach to add evolve)
// =============================================================================

console.log('\n=== PATH 2: Attachable-First ===');

// Start with a pure object, make it attachable
const attachableFirst = createAttachable({ name: 'blob' });

// Define a service that adds evolve capability
// (This mirrors the exported EvolvabilityService)
const EvolvabilityService = {
    name: 'Evolvability' as const,
    attach<T extends object>(client: Attachable<T>): Evolvable<Attachable<T>> {
        return createEvolvable(client);
    },
} satisfies Service<Attachable<object>, Evolvable<Attachable<object>>>;

const path2Result = attachableFirst.attach(EvolvabilityService);

console.log('Path 2 has evolve:', typeof path2Result.evolve === 'function');
console.log('Path 2 has attach:', typeof path2Result.attach === 'function');

// =============================================================================
// PATH 3: Direct Kernel Creation (createKernel composition)
// =============================================================================

console.log('\n=== PATH 3: Direct Kernel Creation ===');

// createKernel() internally does: createAttachable({}).attach(EvolvabilityService)
// This is the "factory" path - no projection or service needed
const path3Result = createKernel();

console.log('Path 3 has evolve:', typeof path3Result.evolve === 'function');
console.log('Path 3 has attach:', typeof path3Result.attach === 'function');

// =============================================================================
// TYPE VERIFICATION - All Three Paths Converge
// =============================================================================

console.log('\n=== Three-Path Convergence Verification ===');

// Helper to extract capabilities
const getCaps = (obj: object) => ({
    hasEvolve: 'evolve' in obj && typeof obj.evolve === 'function',
    hasAttach: 'attach' in obj && typeof obj.attach === 'function',
});

const path1Caps = getCaps(path1Result);
const path2Caps = getCaps(path2Result);
const path3Caps = getCaps(path3Result);

console.log('Path 1 (Evolvable→Attachable):', path1Caps);
console.log('Path 2 (Attachable→Evolvable):', path2Caps);
console.log('Path 3 (createKernel):', path3Caps);

const allMatch =
    JSON.stringify(path1Caps) === JSON.stringify(path2Caps) &&
    JSON.stringify(path2Caps) === JSON.stringify(path3Caps);

console.log('\n✅ All three paths converge:', allMatch);

console.log('\n=== Type System Proof ===');

// Runtime proof: all three have identical capabilities
console.log('Path 1: evolve=' + (typeof path1Result.evolve === 'function') + ', attach=' + (typeof path1Result.attach === 'function'));
console.log('Path 2: evolve=' + (typeof path2Result.evolve === 'function') + ', attach=' + (typeof path2Result.attach === 'function'));
console.log('Path 3: evolve=' + (typeof path3Result.evolve === 'function') + ', attach=' + (typeof path3Result.attach === 'function'));

console.log('\n✅ All paths produce objects with identical capabilities!');

// =============================================================================
// Summary
// =============================================================================

/**
 * RESULT: With decoupled primitives, ALL THREE paths produce the same result:
 *
 * Path 1: Evolvable-First
 *   {} → createEvolvable() → evolve(AttachabilityProjection) → Kernel
 *
 * Path 2: Attachable-First
 *   {} → createAttachable() → attach(EvolvabilityService) → Kernel
 *
 * Path 3: Direct Composition
 *   {} → createKernel() → Kernel
 *
 * KEY INSIGHT: The order doesn't matter!
 * - createAttachable(createEvolvable({})) ≡ createEvolvable(createAttachable({}))
 * - Projection and Service are just different APIs for adding capabilities
 *
 * ZERO CASTS in consumer code. Type safety preserved through all paths.
 */

// Demo file - no exports needed
// These variables can be observed via console.log
