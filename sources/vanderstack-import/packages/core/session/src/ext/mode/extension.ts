/**
 * CoreModeProvider - Encapsulates mode grant forking
 * 
 * This provides a core-level API for adding mode grants to sessions.
 * Client providers (ModeProvider) should use this instead of fork() directly.
 * 
 * @example
 * const api = createCoreModeAPI(session);
 * const realSession = api.setModeReal();  // Returns Session<G | CapGrant<'mode:real'>>
 * 
 * @module @mset/session/ext/mode
 */

import type { Grant, CapGrant, ValidatedClaim } from '@mset/grants';
import { capGrant } from '@mset/grants';
import type { Session } from '../../types.js';
import { claimForExtension } from '../../helpers/claim.js';

// =============================================================================
// Mode Types
// =============================================================================

export type ModeRealGrant = CapGrant<'mode:real'>;
export type ModeTraceGrant = CapGrant<'mode:trace'>;
export type ModeMockGrant = CapGrant<'mode:mock'>;
export type ModeDryRunGrant = CapGrant<'mode:dryrun'>;

export type ExecutionMode = 'trace' | 'mock' | 'real' | 'dryrun';

// =============================================================================
// Core Mode API
// =============================================================================

/**
 * The API exposed by CoreModeProvider.
 * 
 * Each method encapsulates fork() and returns a new session with the mode grant.
 */
export interface CoreModeAPI<G extends Grant> {
    /**
     * Set execution mode to 'real'.
     * @returns New session with CapGrant<'mode:real'> added
     */
    setModeReal(): Promise<Session<G | ModeRealGrant>>;

    /**
     * Set execution mode to 'trace'.
     * @returns New session with CapGrant<'mode:trace'> added
     */
    setModeTrace(): Promise<Session<G | ModeTraceGrant>>;

    /**
     * Set execution mode to 'mock'.
     * @returns New session with CapGrant<'mode:mock'> added
     */
    setModeMock(): Promise<Session<G | ModeMockGrant>>;

    /**
     * Set execution mode to 'dry-run'.
     * @returns New session with CapGrant<'mode:dryrun'> added
     */
    setModeDryRun(): Promise<Session<G | ModeDryRunGrant>>;

    /**
     * Set execution mode by name.
     * @param mode - The mode to set
     * @returns New session with corresponding mode grant
     */
    setMode<M extends ExecutionMode>(mode: M): Promise<Session<G | CapGrant<`mode:${M}`>>>;


    /**
     * Get the current execution mode from session grants.
     */
    getMode(): ExecutionMode | undefined;
}

// =============================================================================
// Factory Function
// =============================================================================

/**
 * Create a CoreModeAPI for a session.
 * 
 * This encapsulates fork() for mode grants.
 */
export function createCoreModeAPI<G extends Grant>(
    session: Session<G>
): CoreModeAPI<G> {
    const forkWithMode = async <M extends string>(modeName: M): Promise<Session<G | CapGrant<`mode:${M}`>>> => {
        const grant = capGrant(`mode:${modeName}`) as CapGrant<`mode:${M}`>;
        const claim = await claimForExtension(session, grant, 'CoreModeProvider');
        return session.fork({ add: [claim as ValidatedClaim<CapGrant<`mode:${M}`>>] });
    };

    return {
        async setModeReal(): Promise<Session<G | ModeRealGrant>> {
            return forkWithMode('real');
        },

        async setModeTrace(): Promise<Session<G | ModeTraceGrant>> {
            return forkWithMode('trace');
        },

        async setModeMock(): Promise<Session<G | ModeMockGrant>> {
            return forkWithMode('mock');
        },

        async setModeDryRun(): Promise<Session<G | ModeDryRunGrant>> {
            return forkWithMode('dryrun');
        },

        async setMode<M extends ExecutionMode>(mode: M): Promise<Session<G | CapGrant<`mode:${M}`>>> {
            return forkWithMode(mode);
        },

        getMode(): ExecutionMode | undefined {
            if (session.hasCapability('mode:real')) return 'real';
            if (session.hasCapability('mode:mock')) return 'mock';
            if (session.hasCapability('mode:trace')) return 'trace';
            if (session.hasCapability('mode:dryrun')) return 'dryrun';
            return undefined;
        },
    };
}
