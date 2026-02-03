/**
 * @mset/fork - Ergonomic fork helpers for cast-free session creation
 * 
 * This package provides contributor-friendly APIs for creating sessions
 * without requiring type casts. All casts are abstracted away in the
 * builder and factory implementations.
 * 
 * @example
 * // Builder API (recommended - most discoverable)
 * import { forkWith } from '@mset/fork';
 * 
 * const session = forkWith()
 *     .cap('execute')
 *     .topo('prod-server')
 *     .resource('ssh-connection')
 *     .build();
 * 
 * @example
 * // Factory API (simpler - for quick forks)
 * import { forkSession } from '@mset/fork';
 * import { capGrant, topoGrant } from '@mset/grants';
 * 
 * const session = forkSession(capGrant('execute'), topoGrant('prod'));
 */

// Builder API
export { ForkBuilder, forkWith } from './builder.js';

// Factory API
export { forkSession } from './factory.js';
