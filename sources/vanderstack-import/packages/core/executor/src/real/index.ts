/**
 * @mset/executor/real - Real command execution
 * 
 * WARNING: This executor has REAL SIDE EFFECTS.
 * 
 * For topology routing, import from @mset/middleware-topology:
 * import { withTopology, TopologyExecutor } from '@mset/middleware-topology';
 */

export { RealExecutor, realExecutor } from './executor.js';
export { RealStreamingExecutor, realStreamingExecutor } from './streaming.js';

// Re-export SSH utilities from ../ssh for convenience
export { SshKeyManager, sshKeyManager } from '../ssh/index.js';
export type {
    ChainStep,
    SshStep,
    LxcStep,
    DockerStep,
    SshStepOptions,
    LxcStepOptions,
    DockerStepOptions,
    ISshKeyManager
} from '../ssh/index.js';

// Production command middleware
export { withProdCommands, isSafeCommand, ProductionProtectionError } from './middleware/prod-commands.js';
export type { ProdCommandMiddlewareOptions, IsProductionHost } from './middleware/prod-commands.js';

