/**
 * ProfileExtension - Session extension for active profile configuration
 *
 * Owns the profile that was previously in KernelState.
 * Auditable via Observer.
 *
 * @packageDocumentation
 */

import type { DomainExtension, Session } from '@mset/session';
import type { Grant } from '@mset/grants';
import type { MsetProfile, createProfile } from '../profiles.js';
import type { MsetOptions } from '../types.js';

/**
 * DomainExtension for tracking the active profile.
 *
 * Previously: `KernelState.profile: MsetProfile`
 * Now: Owned by this extension on Session
 *
 * NOTE: Mode is NOT stored here - mode is expressed via grants
 * (CapGrant<'mode:trace'>, CapGrant<'mode:mock'>, CapGrant<'mode:real'>)
 */
export class ProfileExtension implements DomainExtension {
    readonly name = 'profile';

    private _profile: MsetProfile | undefined;
    private _options: MsetOptions;

    constructor(options: MsetOptions = {}, profile?: MsetProfile) {
        this._options = options;
        this._profile = profile;
    }

    /**
     * Get the active profile
     */
    get profile(): Readonly<MsetProfile> | undefined {
        return this._profile;
    }

    /**
     * Get the initial mset() options
     */
    get options(): Readonly<MsetOptions> {
        return this._options;
    }

    /**
     * Set a new profile
     */
    setProfile(profile: MsetProfile): void {
        this._profile = profile;
    }

    /**
     * Create a copy of this extension for forked sessions
     */
    clone(): ProfileExtension {
        return new ProfileExtension(this._options, this._profile);
    }

    /**
     * Called when fork() is invoked - profiles are inherited
     */
    async onForkRequest(
        _nodeId: string,
        _session: Session<Grant>
    ): Promise<null> {
        return null;
    }
}

/**
 * Get ProfileExtension from session, or undefined if not registered
 */
export function getProfileExtension(
    session: Session<Grant>
): ProfileExtension | undefined {
    return session.getExtension<ProfileExtension>('profile');
}

/**
 * Get active profile from session
 */
export function getProfile(session: Session<Grant>): MsetProfile | undefined {
    return getProfileExtension(session)?.profile;
}

/**
 * Get initial mset() options from session
 */
export function getMsetOptions(session: Session<Grant>): MsetOptions {
    return getProfileExtension(session)?.options ?? {};
}
