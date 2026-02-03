/**
 * Local Execution Handler
 *
 * Handles conversion of local topology hops into executable ChainSteps.
 * Local connections are converted to SSH connections to localhost.
 */

import type { IExecutionHandler, TopologyHop } from '../handler.js';
import type { ChainStep } from '../ssh/index.js';

/**
 * Handler for local connection method.
 */
export class LocalExecutionHandler implements IExecutionHandler {
    readonly method = 'local';

    convertHop(hop: TopologyHop): ChainStep | undefined {
        if (hop.method !== 'local') {
            return undefined;
        }

        return { type: 'ssh', target: hop.node, options: { host: 'localhost' } } as ChainStep;
    }
}
