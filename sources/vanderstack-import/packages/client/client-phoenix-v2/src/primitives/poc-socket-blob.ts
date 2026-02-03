/**
 * POC: Socket Pattern Blob
 * 
 * This is a proof-of-concept exploring the socket pattern where
 * the generic parameter T acts as an extensible accumulator.
 * 
 * Key concepts:
 * - Blob<T> is the amorphous foundation with evolve()
 * - T is the "socket" that accumulates attached APIs
 * - evolve() can return anything (transformative)
 * - attach() always extends T (additive)
 * 
 * @module
 */

// =============================================================================
// Brands - Runtime Nominal Distinction
// =============================================================================

export const BlobBrand: unique symbol = Symbol('mset.blob');
export const AttachBrand: unique symbol = Symbol('mset.attach');

// =============================================================================
// Projection - The Transformative Contract
// =============================================================================

/**
 * Projection transforms an input into any output.
 * The projection decides what passes through.
 */
export interface Projection<In extends object, Out extends object> {
    readonly name: string;
    project(input: In): Out;
}

// =============================================================================
// Service - The Additive Contract
// =============================================================================

/**
 * Service provides an API to attach to a client.
 * The API gets merged into the client.
 */
export interface Service<Client extends object, API extends object> {
    readonly name: string;
    attach(client: Client): API;
}

// =============================================================================
// Blob<T> - The Amorphous Foundation
// =============================================================================

/**
 * Blob - The minimal evolvable kernel.
 * 
 * T is the "socket" - an open generic that accumulates type information.
 * evolve() is the foundational capability that enables all transformations.
 */
export type Blob<T extends object = {}> = T & {
    evolve<Out extends object>(projection: Projection<Blob<T>, Out>): Out;
    readonly [BlobBrand]: true;
};

// =============================================================================
// WithAttach<T> - Self-Referential Socket Extender
// =============================================================================

/**
 * WithAttach adds the attach capability to a Blob.
 * 
 * CRITICAL: The return type is self-referential!
 * attach() returns Blob<T & API> & WithAttach<T & API>
 * 
 * This enables infinite chaining while accumulating types in the socket.
 */
export type WithAttach<T extends object> = {
    attach<API extends object>(
        service: Service<Blob<T> & WithAttach<T>, API>
    ): Blob<T & API> & WithAttach<T & API>;

    readonly [AttachBrand]: true;
};

/**
 * AttachableBlob - A Blob with attach capability.
 * This is the common form after evolving with AttachCapability.
 */
export type AttachableBlob<T extends object = {}> = Blob<T> & WithAttach<T>;

// =============================================================================
// Type Guards
// =============================================================================

export function isBlob<T extends object>(obj: T): obj is T & Blob<T> {
    return BlobBrand in obj;
}

export function hasAttach<T extends object>(obj: T): obj is T & WithAttach<T> {
    return AttachBrand in obj;
}

// =============================================================================
// createBlob - Factory for Pure Blob
// =============================================================================

/**
 * Create a pure Blob with only evolve capability.
 * This is the true "amorphous" starting point.
 */
export function createBlob<T extends object = {}>(input: T = {} as T): Blob<T> {
    let blob: Blob<T>;

    const result = {
        ...input,
        [BlobBrand]: true as const,
        evolve<Out extends object>(projection: Projection<Blob<T>, Out>): Out {
            return projection.project(blob);
        }
    };

    blob = result as Blob<T>;
    return blob;
}

// =============================================================================
// AttachCapabilityProjection - Evolve to Gain Attach
// =============================================================================

/**
 * This projection adds the attach capability to any Blob.
 * 
 * The attach method creates a closure over the current state,
 * merges the service API, and recursively applies attach capability.
 */
export const AttachCapabilityProjection = {
    name: 'AttachCapability' as const,

    project<T extends object>(input: Blob<T>): AttachableBlob<T> {
        let attachableBlob: AttachableBlob<T>;

        const result = {
            ...input,
            [AttachBrand]: true as const,

            attach<API extends object>(
                service: Service<AttachableBlob<T>, API>
            ): AttachableBlob<T & API> {
                // Get the API from the service
                const api = service.attach(attachableBlob);

                // Merge into the socket (T becomes T & API)
                const merged = { ...attachableBlob, ...api };

                // Create new blob with extended socket
                const newBlob = createBlob(merged as T & API);

                // Recursively apply attach capability
                return AttachCapabilityProjection.project(newBlob);
            }
        };

        attachableBlob = result as AttachableBlob<T>;
        return attachableBlob;
    }
} satisfies Projection<Blob<object>, AttachableBlob<object>>;

// =============================================================================
// mset() - The Entry Point
// =============================================================================

/**
 * mset() creates the amorphous blob.
 * This is the "control panel" entry point from the philosophy doc.
 */
export function mset(): Blob<{}> {
    return createBlob({});
}

// =============================================================================
// VERIFICATION: Type Inference Tests
// =============================================================================

// --- Test Services ---

const LoggingService = {
    name: 'Logging',
    attach: (_client: AttachableBlob<object>) => ({
        log: (msg: string) => console.log(msg),
        debug: (msg: string) => console.debug(msg),
    })
} satisfies Service<AttachableBlob<object>, { log: (msg: string) => void; debug: (msg: string) => void }>;

const GrantService = {
    name: 'Grants',
    attach: (_client: AttachableBlob<object>) => ({
        grants: new Set<string>(),
        addGrant: (_grant: string) => { /* ... */ },
    })
} satisfies Service<AttachableBlob<object>, { grants: Set<string>; addGrant: (grant: string) => void }>;

// --- Type Flow Verification ---

function verifyTypeFlow() {
    // Step 1: Pure blob
    const blob = mset();
    //    ^? Blob<{}>

    // Step 2: Evolve to gain attach
    const attachable = blob.evolve(AttachCapabilityProjection);
    //    ^? AttachableBlob<{}>

    // Step 3: Attach logging - socket extends
    const withLogging = attachable.attach(LoggingService);
    //    ^? AttachableBlob<{ log: ..., debug: ... }>

    // Verify: log method exists and is typed
    withLogging.log('hello');
    withLogging.debug('debug msg');

    // Step 4: Attach grants - socket extends further
    const withGrants = withLogging.attach(GrantService);
    //    ^? AttachableBlob<{ log, debug, grants, addGrant }>

    // Verify: all methods exist
    withGrants.log('still works');
    withGrants.addGrant('platform:linux');
    withGrants.grants.has('platform:linux');

    // Step 5: Can continue evolving
    const evolved = withGrants.evolve({
        name: 'ControlPanel',
        project: (input) => {
            // input has: log, debug, grants, addGrant, evolve, attach
            return {
                // Can access everything from input
                logMessage: input.log,
                grantSet: input.grants,
                // And transform to new shape
                isReady: true,
                // Keep evolve for future transformations
                evolve: input.evolve,
            };
        }
    });
    //    ^? { logMessage, grantSet, isReady, evolve }

    // After evolution, we have the control panel shape
    evolved.logMessage('from control panel');
    evolved.isReady; // true

    return evolved;
}

// --- Export for external testing ---
export { verifyTypeFlow };
