/**
 * Phoenix Session Extensions
 *
 * All Session extensions for Phoenix state management.
 * These replace the __kernelState hack with proper extension-based state.
 *
 * @packageDocumentation
 */

// Navigation (steps, currentHost)
export { NavigationExtension, getNavigationExtension, getSteps, getCurrentHost } from './navigation.js';

// Session (cwd, env)
export { SessionExtension, getSessionExtension, getSessionState } from './session.js';
export type { SessionState } from './session.js';

// Profile (profile config, mset options)
export { ProfileExtension, getProfileExtension, getProfile, getMsetOptions } from './profile.js';

// Topology (runtime topology graph)
export { TopologyExtension, getTopologyExtension, getTopology, getTopologyCurrentHost } from './topology.js';

// Secrets (resolved secrets cache)
export { SecretsExtension, getSecretsExtension, getSecretsCache } from './secrets.js';

// Trace (trace records for debugging)
export { TraceExtension, getTraceExtension, getTraceRecords } from './trace.js';
