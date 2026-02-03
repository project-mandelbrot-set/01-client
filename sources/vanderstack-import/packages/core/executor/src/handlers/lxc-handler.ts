/**
 * LXC Execution Handler
 *
 * Handles conversion of LXC topology hops into executable ChainSteps.
 */

import type { IExecutionHandler, TopologyHop } from '../handler.js';
import type { ChainStep } from '../ssh/index.js';

/**
 * Handler for LXC connection method.
 */
export class LxcExecutionHandler implements IExecutionHandler {
    readonly method = 'lxc';

    convertHop(hop: TopologyHop): ChainStep | undefined {
        if (hop.method !== 'lxc') {
            return undefined;
        }

        const params = hop.params;
        if (!params || !('container' in params)) {
            return undefined;
        }

        const lxcParams = params as { container: string; runtime?: 'lxc' | 'proxmox' };
        const lxcOptions: { container: string; runtime?: 'lxc' | 'proxmox' } = {
            container: lxcParams.container,
        };

        if (lxcParams.runtime !== undefined) lxcOptions.runtime = lxcParams.runtime;

        return { type: 'lxc', target: hop.node, options: lxcOptions } as ChainStep;
    }
}
