/**
 * Docker Execution Handler
 *
 * Handles conversion of Docker topology hops into executable ChainSteps.
 */

import type { IExecutionHandler, TopologyHop } from '../handler.js';
import type { ChainStep } from '../ssh/index.js';

/**
 * Handler for Docker connection method.
 */
export class DockerExecutionHandler implements IExecutionHandler {
    readonly method = 'docker';

    convertHop(hop: TopologyHop): ChainStep | undefined {
        if (hop.method !== 'docker') {
            return undefined;
        }

        const params = hop.params;
        if (!params || !('container' in params)) {
            return undefined;
        }

        const dockerParams = params as { container: string; runtime?: 'docker' | 'podman' };
        const dockerOptions: { container: string; runtime?: 'docker' | 'podman' } = {
            container: dockerParams.container,
        };

        if (dockerParams.runtime !== undefined) dockerOptions.runtime = dockerParams.runtime;

        return { type: 'docker', target: hop.node, options: dockerOptions } as ChainStep;
    }
}
