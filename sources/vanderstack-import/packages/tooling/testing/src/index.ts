/**
 * @mset/testing - Test Utilities for MSET Packages
 * 
 * Provides helper functions for creating test sessions with pre-configured
 * grants. These utilities reduce boilerplate in provider and integration tests.
 * 
 * @example Creating a mock session for provider testing
 * ```typescript
 * import { createMockSession } from '@mset/testing';
 * 
 * it('should work with mock provider', async () => {
 *     const session = await createMockSession();
 *     const api = session.use(MyProvider);
 *     // Test mock API...
 * });
 * ```
 * 
 * @example Creating an exec session for integration testing
 * ```typescript
 * import { createExecSession } from '@mset/testing';
 * 
 * it('should execute real commands', async () => {
 *     const session = await createExecSession();
 *     const shell = session.use(ShellProvider);
 *     const result = await shell.exec('echo hello');
 * });
 * ```
 * 
 * @packageDocumentation
 */

import { createSession, type Session } from '@mset/session';
import {
    capGrant,
    platGrant,
    secGrant,
    createValidatedClaim,
    type Grant,
    type CapGrant,
    type PlatGrant,
    type SecGrant,
} from '@mset/grants';

// =============================================================================
// Mock Session Factory
// =============================================================================

/**
 * Create a test session with mock and linux grants.
 * 
 * Use this for testing provider mock implementations.
 * The session will have:
 * - capGrant('mock') - signals mock mode
 * - platGrant('linux') - platform grant required by most providers
 * - capGrant('trace') - default trace capability
 * 
 * @example
 * ```typescript
 * const session = await createMockSession();
 * const ansible = session.use(AnsibleProvider);
 * expect(ansible.run).toBeDefined();
 * ```
 */
export async function createMockSession(): Promise<
    Session<CapGrant<'trace'> | CapGrant<'mock'> | PlatGrant<'linux'>>
> {
    const session = createSession();

    // Create validated claims for test bootstrap
    const mockClaim = createValidatedClaim(capGrant('mock'), 'bootstrap', 'testing');
    const linuxClaim = createValidatedClaim(platGrant('linux'), 'bootstrap', 'testing');

    // Fork once with all claims
    return session.fork({ add: [mockClaim, linuxClaim] as any }) as Session<
        CapGrant<'trace'> | CapGrant<'mock'> | PlatGrant<'linux'>
    >;
}

// =============================================================================
// Exec Session Factory
// =============================================================================

/**
 * Create a test session with execute and linux grants.
 * 
 * Use this for integration tests that execute real commands.
 * The session will have:
 * - capGrant('execute') - enables real command execution
 * - platGrant('linux') - platform grant required by most providers
 * - capGrant('trace') - default trace capability
 * 
 * ⚠️ **Warning**: This enables real command execution. Only use in
 * integration tests that are prepared to handle real side effects.
 * 
 * @example
 * ```typescript
 * const session = await createExecSession();
 * const shell = session.use(ShellProvider);
 * const result = await shell.exec('echo hello');
 * expect(result.output).toBe('hello\n');
 * ```
 */
export async function createExecSession(): Promise<
    Session<CapGrant<'trace'> | CapGrant<'execute'> | PlatGrant<'linux'>>
> {
    const session = createSession();

    // Create validated claims for test bootstrap
    const execClaim = createValidatedClaim(capGrant('execute'), 'bootstrap', 'testing');
    const linuxClaim = createValidatedClaim(platGrant('linux'), 'bootstrap', 'testing');

    // Fork once with all claims
    return session.fork({ add: [execClaim, linuxClaim] as any }) as Session<
        CapGrant<'trace'> | CapGrant<'execute'> | PlatGrant<'linux'>
    >;
}

// =============================================================================
// Session with Secret
// =============================================================================

/**
 * Create a test session with mock mode and specific secrets.
 * 
 * Use this for testing providers that require secret grants.
 * 
 * @param secrets - Secret names to include in the session
 * 
 * @example
 * ```typescript
 * const session = await createMockSessionWithSecrets('GITHUB_TOKEN', 'SSH_KEY');
 * const gist = session.use(GistProvider);
 * ```
 */
export async function createMockSessionWithSecrets<S extends string>(
    ...secrets: S[]
): Promise<Session<CapGrant<'trace'> | CapGrant<'mock'> | PlatGrant<'linux'> | SecGrant<S>>> {
    const session = createSession();

    // Create validated claims for test bootstrap
    const claims = [
        createValidatedClaim(capGrant('mock'), 'bootstrap', 'testing'),
        createValidatedClaim(platGrant('linux'), 'bootstrap', 'testing'),
        ...secrets.map(s => createValidatedClaim(secGrant(s), 'bootstrap', 'testing')),
    ];

    return session.fork({ add: claims as any }) as Session<
        CapGrant<'trace'> | CapGrant<'mock'> | PlatGrant<'linux'> | SecGrant<S>
    >;
}

/**
 * Create a test session with execute mode and specific secrets.
 * 
 * @param secrets - Secret names to include in the session
 */
export async function createExecSessionWithSecrets<S extends string>(
    ...secrets: S[]
): Promise<Session<CapGrant<'trace'> | CapGrant<'execute'> | PlatGrant<'linux'> | SecGrant<S>>> {
    const session = createSession();

    // Create validated claims for test bootstrap
    const claims = [
        createValidatedClaim(capGrant('execute'), 'bootstrap', 'testing'),
        createValidatedClaim(platGrant('linux'), 'bootstrap', 'testing'),
        ...secrets.map(s => createValidatedClaim(secGrant(s), 'bootstrap', 'testing')),
    ];

    return session.fork({ add: claims as any }) as Session<
        CapGrant<'trace'> | CapGrant<'execute'> | PlatGrant<'linux'> | SecGrant<S>
    >;
}
