/**
 * Tutorial: Phoenix V2 - The Developer Experience
 * 
 * This file demonstrates how developers interact with MSET.
 * Notice: you never see "SealedKernel" - only MSETClient.
 * 
 * Key insight: ALL projections return Evolvable things.
 * The chain is never broken.
 * 
 * @module
 */

import {
    mset,
    AttachabilityProjection,
    createEvolvable,
    type MSETClient,
    type Service,
    type Projection,
    type Evolvable,
} from '@mset/client-phoenix-v2';

// =============================================================================
// Step 1: Start with the pure client
// =============================================================================

// This is the entry point. You get an MSETClient.
// It can only do one thing: evolve().
const client: MSETClient = mset();

// At this point, the client is the "amorphous blob".
// It has no services, no capabilities - just evolvability.

// =============================================================================
// Step 2: Evolve to add attach() capability
// =============================================================================

// The first evolution adds attach() for services.
// AttachabilityProjection preserves evolve() and adds attach().
// TypeScript INFERS the type - no explicit annotation needed!
const attachable = client.evolve(AttachabilityProjection);

// Now we can attach services!

// =============================================================================
// Step 3: Create and attach a service
// =============================================================================

// Define a simple service (like v1's Plugin)
interface GreeterAPI {
    greet(name: string): string;
}

// Services don't need explicit type annotations - TypeScript infers them!
const GreeterService = {
    name: 'Greeter',
    attach: () => ({
        greet: (name: string) => `Hello, ${name}!`,
    }),
};

// Attach it - types accumulate!
const withGreeter = attachable.attach(GreeterService);

// =============================================================================
// TYPE VERIFICATION: Ensure MSETClient is preserved through the chain
// =============================================================================

// This function requires its input to extend MSETClient.
// If TypeScript loses the MSETClient type, this will cause a compile error.
function requiresMSETClient<T extends MSETClient>(client: T): T {
    return client;
}

// This MUST compile - proves withGreeter still contains MSETClient's type
const verified = requiresMSETClient(withGreeter);

// TypeScript knows withGreeter has greet()
console.log(withGreeter.greet('World')); // "Hello, World!"

// =============================================================================
// Step 4: Chain more services
// =============================================================================

interface CounterAPI {
    count: number;
    increment(): void;
}

const CounterService = {
    name: 'Counter',
    attach: () => {
        let count = 0;
        return {
            get count() { return count; },
            increment() { count++; },
        };
    },
};

// Attach another service - types keep accumulating
const withBoth = withGreeter.attach(CounterService);

// TypeScript knows we have BOTH APIs
console.log(withBoth.greet('TypeScript'));
withBoth.increment();
console.log(withBoth.count);

// =============================================================================
// Step 5: The client can still evolve!
// =============================================================================

// Attachable preserves evolve(), so we can keep evolving.
// IMPORTANT: All projections must return Evolvable to preserve the chain.

// Helper to create an Evolvable with additional API
function createEvolvableWith<API extends object>(api: API): Evolvable<API> {
    return createEvolvable(api);
}

interface GrantAware {
    hasGrant(name: string): boolean;
    grant(name: string): void;
}

const GrantProjection: Projection<Evolvable, Evolvable & GrantAware> = {
    name: 'Grant',
    project: () => {
        const grants = new Set<string>();
        return createEvolvableWith({
            hasGrant: (name: string) => grants.has(name),
            grant: (name: string) => { grants.add(name); },
        });
    },
};

const withGrants = withBoth.evolve(GrantProjection);

// We have grant capabilities
withGrants.grant('admin');
console.log(withGrants.hasGrant('admin')); // true

// And we can still evolve further!
console.log(typeof withGrants.evolve); // 'function'

// =============================================================================
// Summary
// =============================================================================

/**
 * The developer journey:
 *
 * 1. mset() → MSETClient (pure evolvability)
 * 2. client.evolve(AttachabilityProjection) → Attachable<MSETClient> (+attach)
 * 3. attachable.attach(Service) → Attachable<MSETClient & ServiceAPI>
 * 4. client.evolve(Projection) → New Evolvable shape
 *
 * Key points:
 * - You never touch SealedKernel - it's hidden
 * - All projections return Evolvable - chain never breaks
 * - Types accumulate through the chain via polymorphic `this`
 */

// Demo file - no exports needed
// These variables can be observed via console.log
