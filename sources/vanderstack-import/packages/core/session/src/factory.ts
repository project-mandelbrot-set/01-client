/**
 * Session Factory - Entry point for creating sessions
 */

import type { CapGrant } from '@mset/grants';
import { capGrant } from '@mset/grants';
import type { Session } from './types.js';
import { SessionImpl } from './impl.js';

/**
 * Create a new session with only trace capability.
 * 
 * This is the entry point for all session creation.
 * A fresh session can only trace operations - it cannot execute.
 * 
 * To earn additional grants, use extensions:
 * - TopologyExtension adds platGrant and topoGrant via fork()
 * - ExecutorExtension provides execution capabilities
 * - SecretsExtension validates and provides secret grants
 * 
 * @example Earning grants via fork (recommended)
 * ```typescript
 * const session = await createSession()
 *     .extend(new TopologyExtension(graph))
 *     .fork('prod-web-1');
 * // session now has: platGrant('linux'), topoGrant('prod-web-1')
 * ```
 */
export function createSession(): Session<CapGrant<'trace'>> {
    const traceGrant = capGrant('trace');
    return new SessionImpl<CapGrant<'trace'>>([traceGrant]);
}
