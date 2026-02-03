/**
 * Phoenix Session Factory
 *
 * Creates Session instances with all required extensions for Phoenix.
 * This replaces the __kernelState hack with proper extension-based state.
 *
 * @packageDocumentation
 */

import { createSession, type Session } from '@mset/session';
import type { CapGrant } from '@mset/grants';
import { NavigationExtension } from '../extensions/navigation.js';
import { SessionExtension } from '../extensions/session.js';
import { ProfileExtension } from '../extensions/profile.js';
import { TopologyExtension } from '../extensions/topology.js';
import { SecretsExtension } from '../extensions/secrets.js';
import { TraceExtension } from '../extensions/trace.js';
import type { MsetOptions } from '../types.js';
import type { MsetProfile } from '../profiles.js';

/**
 * Create a Phoenix-ready Session with all standard extensions.
 *
 * Extensions registered:
 * - NavigationExtension: tracks steps and current host
 * - SessionExtension: tracks cwd/env session state
 * - ProfileExtension: tracks active profile and mset options
 * - TopologyExtension: tracks runtime topology graph
 * - SecretsExtension: caches resolved secrets
 * - TraceExtension: tracks trace records for debugging
 *
 * @param options - Initial mset() options
 * @param profile - Optional profile to use
 * @returns Session with extensions registered
 */
export function createPhoenixSession(
    options: MsetOptions = {},
    profile?: MsetProfile
): Session<CapGrant<'trace'>> {
    return createSession()
        .extend(new NavigationExtension())
        .extend(new SessionExtension())
        .extend(new ProfileExtension(options, profile))
        .extend(new TopologyExtension())
        .extend(new SecretsExtension())
        .extend(new TraceExtension());
}

/**
 * Re-export all extension types for provider access
 */
export {
    NavigationExtension,
    SessionExtension,
    ProfileExtension,
    TopologyExtension,
    SecretsExtension,
    TraceExtension,
} from '../extensions/index.js';

/**
 * Re-export all helper functions for provider access
 */
export {
    // Navigation
    getSteps,
    getCurrentHost,
    // Session
    getSessionState,
    // Profile
    getProfile,
    getMsetOptions,
    // Topology
    getTopology,
    getTopologyCurrentHost,
    // Secrets
    getSecretsCache,
    // Trace
    getTraceRecords,
} from '../extensions/index.js';
