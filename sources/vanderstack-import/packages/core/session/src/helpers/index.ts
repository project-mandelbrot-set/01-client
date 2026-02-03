/**
 * @mset/session/helpers - Opt-in helper utilities for session operations
 * 
 * This module provides ergonomic patterns that build on the core Session API
 * without polluting the core interface.
 */

// Claim helpers for extensions
export {
    claimForExtension,
    claimManyForExtension,
} from './claim.js';

// Fork builder
export {
    createPendingFork,
    forkIntentToOptions,

    // Types
    type PendingFork,
    type ForkIntent,

    // Type aliases for domain adaptation
    type Escalation,
    type Sandbox,
    type SessionTransition,
} from './fork-builder.js';
