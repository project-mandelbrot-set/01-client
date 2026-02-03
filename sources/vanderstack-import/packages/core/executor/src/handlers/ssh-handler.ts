/**
 * SSH Execution Handler
 *
 * Handles conversion of SSH topology hops into executable ChainSteps.
 */

import type { IExecutionHandler, TopologyHop } from '../handler.js';
import type { ChainStep } from '../ssh/index.js';

/**
 * Handler for SSH connection method.
 */
export class SshExecutionHandler implements IExecutionHandler {
    readonly method = 'ssh';

    convertHop(hop: TopologyHop): ChainStep | undefined {
        if (hop.method !== 'ssh') {
            return undefined;
        }

        const params = hop.params;
        if (!params || !('host' in params)) {
            return undefined;
        }

        const sshParams = params as { host: string; user?: string; port?: number; keySecret?: string };
        const sshOptions: { host: string; user?: string; port?: number; keySecret?: string } = {
            host: sshParams.host,
        };

        if (sshParams.user !== undefined) sshOptions.user = sshParams.user;
        if (sshParams.port !== undefined) sshOptions.port = sshParams.port;
        if (sshParams.keySecret !== undefined) sshOptions.keySecret = sshParams.keySecret;

        return { type: 'ssh', target: hop.node, options: sshOptions } as ChainStep;
    }
}
