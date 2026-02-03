/**
 * Tailscale Execution Handler
 *
 * Handles conversion of Tailscale topology hops into executable ChainSteps.
 * Tailscale connections are converted to SSH connections using the Tailscale hostname.
 */

import type { IExecutionHandler, TopologyHop } from '../handler.js';
import type { ChainStep } from '../ssh/index.js';

/**
 * Handler for Tailscale connection method.
 */
export class TailscaleExecutionHandler implements IExecutionHandler {
    readonly method = 'tailscale';

    convertHop(hop: TopologyHop): ChainStep | undefined {
        if (hop.method !== 'tailscale') {
            return undefined;
        }

        const params = hop.params;
        if (!params || !('hostname' in params)) {
            return undefined;
        }

        const tsParams = params as { hostname: string };
        return { type: 'ssh', target: hop.node, options: { host: tsParams.hostname } } as ChainStep;
    }
}
