/**
 * CoreNavigationProvider - Encapsulates fork() for navigation
 * 
 * This is the ONLY authorized way for client providers to fork sessions
 * for navigation purposes. It enforces the Firewall by keeping fork()
 * inside the core layer.
 * 
 * Client providers should use this instead of calling kernel.fork() directly.
 * 
 * @example
 * // In client NavigationProvider:
 * const coreNav = session.getExtension<CoreNavigationAPI<G>>('navigation');
 * const newSession = await coreNav.navigateTo(host, { protocol: 'ssh' });
 * 
 * @module @mset/session/ext/navigation
 */

import type { Grant, TopoGrant, ValidatedClaim } from '@mset/grants';
import { topoGrant } from '@mset/grants';
import type { Session, ForkRequest, DomainExtension } from '../../types.js';
import type { NavigationProtocol } from '@mset/types';
import { claimForExtension } from '../../helpers/claim.js';

// Re-export for consumers
export type { NavigationProtocol } from '@mset/types';

// =============================================================================
// Navigation Options
// =============================================================================

/**
 * Options for navigation.
 */
export interface NavigationOptions {
    /** Protocol to use for connection */
    protocol?: NavigationProtocol;
    /** Additional options for the connection */
    connectionOptions?: Record<string, unknown>;
}

// =============================================================================
// Core Navigation API
// =============================================================================

/**
 * The API exposed by CoreNavigationProvider.
 * 
 * This is what client providers use to navigate without calling fork() directly.
 */
export interface CoreNavigationAPI<G extends Grant> {
    /**
     * Navigate to a new topology node.
     * 
     * This is the encapsulated way to fork sessions for navigation.
     * It creates a ValidatedClaim with source 'core:navigation' for auditability.
     * 
     * @param nodeId - The topology node ID to navigate to
     * @param options - Navigation options
     * @returns A new session with the TopoGrant added
     */
    navigateTo<H extends string>(
        nodeId: H,
        options?: NavigationOptions
    ): Promise<Session<G | TopoGrant<H>>>;

    /**
     * Get the current topology path.
     */
    getTopologyPath(): readonly string[];

    /**
     * Get the current location (last hop).
     */
    getCurrentLocation(): string;
}

// =============================================================================
// CoreNavigationProvider Implementation
// =============================================================================

/**
 * Create a CoreNavigationAPI for a session.
 * 
 * This is called by the NavigationExtension or can be used directly.
 */
export function createCoreNavigationAPI<G extends Grant>(
    session: Session<G>
): CoreNavigationAPI<G> {
    return {
        async navigateTo<H extends string>(
            nodeId: H,
            options?: NavigationOptions
        ): Promise<Session<G | TopoGrant<H>>> {
            // Create a validated claim with extension source for auditability
            const grant = topoGrant(nodeId);
            const claim = await claimForExtension(
                session,
                grant,
                'CoreNavigationProvider'
            );

            // Fork using the encapsulated fork mechanism
            // Include navigation protocol hint for downstream executor selection
            const newSession = session.fork({
                add: [claim as ValidatedClaim<TopoGrant<H>>],
                metadata: {
                    navigationProtocol: options?.protocol ?? 'ssh',
                    connectionOptions: options?.connectionOptions,
                },
            });

            return newSession as Session<G | TopoGrant<H>>;
        },

        getTopologyPath(): readonly string[] {
            return session.topology ?? [];
        },

        getCurrentLocation(): string {
            const path = session.topology ?? [];
            return path[path.length - 1] ?? 'local';
        },
    };
}

// =============================================================================
// Navigation DomainExtension
// =============================================================================

/**
 * NavigationExtension - Provides CoreNavigationAPI via session extension.
 * 
 * Register this extension on your session to get access to navigateTo().
 */
export class NavigationExtension implements DomainExtension {
    readonly name = 'navigation';

    /**
     * Get the navigation API for a session.
     */
    getAPI<G extends Grant>(session: Session<G>): CoreNavigationAPI<G> {
        return createCoreNavigationAPI(session);
    }

    /**
     * Handle fork requests by node ID.
     * This allows session.fork('nodeId') to work via the extension.
     */
    async onForkRequest(
        nodeId: string,
        session: Session<Grant>
    ): Promise<ForkRequest | null> {
        const grant = topoGrant(nodeId);
        const claim = await claimForExtension(
            session,
            grant,
            'NavigationExtension'
        );

        return {
            add: [claim],
        };
    }

    /**
     * Clone this extension for child sessions.
     */
    clone(): NavigationExtension {
        return new NavigationExtension();
    }
}

/**
 * Create a NavigationExtension instance.
 */
export function createNavigationExtension(): NavigationExtension {
    return new NavigationExtension();
}
