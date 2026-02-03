/**
 * Execution Handler Interface
 *
 * An execution handler converts topology hops into executable ChainSteps.
 * Providers implement this interface and register with the ExecutionHandlerRegistry.
 */

import type { ChainStep } from './ssh/index.js';
import type { EdgeParams } from '@mset/topology';

/**
 * Represents a hop in the topology path that needs to be converted.
 */
export interface TopologyHop {
    /** Target node identifier */
    node: string;
    /** Connection method (e.g., 'ssh', 'lxc', 'docker') */
    method: string;
    /** Method-specific parameters (strongly typed) */
    params: EdgeParams | undefined;
}

/**
 * Interface for execution handlers.
 * Each handler is responsible for converting hops of a specific method type.
 */
export interface IExecutionHandler {
    /** The connection method this handler supports */
    readonly method: string;

    /**
     * Convert a topology hop into an executable ChainStep.
     * @param hop - The hop to convert
     * @returns The ChainStep if this handler can process the hop, undefined otherwise
     */
    convertHop(hop: TopologyHop): ChainStep | undefined;
}
