/**
 * @mset/relay - Cross-Host File Transfer
 * 
 * High-level API for transferring files between hosts using SSH
 * agent forwarding and ProxyJump.
 */

export {
    relay,
    createMockRelayExecutor,
    verifyEndpoints,
} from './relay.js';

export type {
    FileEndpoint,
    RelayOptions,
    RelayResult,
    IRelayExecutor,
} from './relay.js';
