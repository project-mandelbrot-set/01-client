/**
 * SessionExtension - Session extension for session state (cwd, env)
 *
 * Owns the session configuration that was previously in KernelState.
 * Auditable via Observer.
 *
 * @packageDocumentation
 */

import type { DomainExtension, Session } from '@mset/session';
import type { Grant } from '@mset/grants';
import type { SessionOptions } from '../types.js';

/**
 * Internal session state with optional fields populated
 */
export interface SessionState {
    /** Working directory for commands */
    readonly cwd?: string;
    /** Environment variables for commands */
    readonly env: Readonly<Record<string, string>>;
}

/**
 * DomainExtension for tracking session state (cwd, env, shell settings).
 *
 * Previously: `KernelState.session: Readonly<SessionOptions>`
 * Now: Owned by this extension on Session
 */
export class SessionExtension implements DomainExtension {
    readonly name = 'session';

    private _state: SessionState = {
        env: {},
    };

    /**
     * Get the current session state (immutable view)
     */
    get state(): Readonly<SessionState> {
        return this._state;
    }

    /**
     * Get the current working directory
     */
    get cwd(): string | undefined {
        return this._state.cwd;
    }

    /**
     * Get the current environment variables
     */
    get env(): Readonly<Record<string, string>> {
        return this._state.env;
    }

    /**
     * Update session options.
     * Merges with existing state (env is merged, cwd is replaced).
     */
    update(options: SessionOptions): void {
        this._state = {
            cwd: options.cwd ?? this._state.cwd,
            env: { ...this._state.env, ...options.env },
        };
    }

    /**
     * Create a copy of this extension for forked sessions
     */
    clone(): SessionExtension {
        const cloned = new SessionExtension();
        cloned._state = {
            cwd: this._state.cwd,
            env: { ...this._state.env },
        };
        return cloned;
    }

    /**
     * Called when fork() is invoked - sessions are inherited
     */
    async onForkRequest(
        _nodeId: string,
        _session: Session<Grant>
    ): Promise<null> {
        return null;
    }
}

/**
 * Get SessionExtension from session, or undefined if not registered
 */
export function getSessionExtension(
    session: Session<Grant>
): SessionExtension | undefined {
    return session.getExtension<SessionExtension>('session');
}

/**
 * Get current session state from session
 */
export function getSessionState(session: Session<Grant>): SessionState {
    const ext = getSessionExtension(session);
    return ext?.state ?? { env: {} };
}
