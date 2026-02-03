/**
 * POC: Attachable-First Bridge to Evolvable
 * 
 * This demonstrates that starting with createAttachable() and using
 * a bridging service, we can produce a type that satisfies BOTH:
 * - IsAttachable (has attach())
 * - IsEvolvable (has evolve())
 * 
 * This is Path 2 from our three-path convergence, but focused on
 * proving the result satisfies both branded type guards.
 * 
 * @module
 */

import {
    createAttachable,
    createEvolvable,
    type Attachable,
    type Evolvable,
    type Service,
    type IsAttachable,
    type IsEvolvable,
} from '@mset/client-phoenix-v2';

// =============================================================================
// THE BRIDGE: EvolvabilityService
// =============================================================================

/**
 * EvolvabilityService bridges Attachable to Evolvable.
 * It takes an Attachable and wraps it as Evolvable, preserving all properties.
 */
const EvolvabilityService = {
    name: 'Evolvability' as const,
    attach<T extends object>(client: Attachable<T>): Evolvable<Attachable<T>> {
        // createEvolvable wraps the attachable, preserving attach()
        return createEvolvable(client);
    },
} satisfies Service<Attachable<object>, Evolvable<Attachable<object>>>;

// =============================================================================
// THE PROOF: createAttachable({}).attach(EvolvabilityService)
// =============================================================================

console.log('=== Attachable-First Bridge Proof ===\n');

// Start with pure object, make it attachable
const attachable = createAttachable({ name: 'blob' });

console.log('Step 1: createAttachable({ name: "blob" })');
console.log('  - has attach():', typeof attachable.attach === 'function');
console.log('  - has evolve():', 'evolve' in attachable);

// Attach the EvolvabilityService to bridge to Evolvable
const bridged = attachable.attach(EvolvabilityService);

console.log('\nStep 2: attachable.attach(EvolvabilityService)');
console.log('  - has attach():', typeof bridged.attach === 'function');
console.log('  - has evolve():', typeof bridged.evolve === 'function');

// =============================================================================
// TYPE SYSTEM PROOF: Both branded type guards pass
// =============================================================================

console.log('\n=== Compile-Time Type Proof ===\n');

// These compile-time checks prove 'bridged' satisfies both brands

// Type assertion: bridged extends IsAttachable  
type AssertIsAttachable = typeof bridged extends IsAttachable ? true : false;
const _checkAttachable: AssertIsAttachable = true;

// Type assertion: bridged extends IsEvolvable
type AssertIsEvolvable = typeof bridged extends IsEvolvable ? true : false;
const _checkEvolvable: AssertIsEvolvable = true;

console.log('✅ typeof bridged extends IsAttachable:', _checkAttachable);
console.log('✅ typeof bridged extends IsEvolvable:', _checkEvolvable);

// =============================================================================
// RUNTIME PROOF: Both capabilities work
// =============================================================================

console.log('\n=== Runtime Capability Proof ===\n');

// Use evolve() - proves Evolvable capability works
const afterEvolve = bridged.evolve({
    name: 'Identity',
    project: (input) => input,  // Identity projection preserves everything
});

console.log('After evolve():', typeof afterEvolve === 'object' ? 'success' : 'failed');

// Use attach() - proves Attachable capability works (it's still there!)
const afterAttach = bridged.attach({
    name: 'Extra',
    attach: () => ({ extra: 42 }),
});

console.log('After attach():', afterAttach.extra === 42 ? 'success' : 'failed');

// =============================================================================
// KEY INSIGHT
// =============================================================================

console.log('\n=== Key Insight ===\n');
console.log('The EvolvabilityService is a "bridge" that transforms:');
console.log('  Attachable<T> → Evolvable<Attachable<T>>');
console.log('');
console.log('The result satisfies BOTH:');
console.log('  - IsAttachable (from the inner Attachable<T>)');
console.log('  - IsEvolvable (from the outer Evolvable wrapper)');
console.log('');
console.log('This proves that Attachable and Evolvable compose orthogonally!');

/**
 * SUMMARY:
 *
 * createAttachable({}).attach(EvolvabilityService) produces:
 *   Evolvable<Attachable<{ name: string }>>
 *
 * Which satisfies:
 *   - IsAttachable ✅ (has branded attach())
 *   - IsEvolvable ✅ (has branded evolve())
 *
 * The bridge pattern allows Attachable-first development while
 * gaining Evolvable capabilities when needed.
 */

// Demo file - no exports needed
