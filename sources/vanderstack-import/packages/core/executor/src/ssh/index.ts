/**
 * @mset/executor/ssh - SSH Execution Utilities
 * 
 * Provides secure SSH key management, ProxyCommand support, and multi-hop chain building.
 */

// Types
export type {
    ChainStep,
    SshStep,
    LxcStep,
    DockerStep,
    SshStepOptions,
    LxcStepOptions,
    DockerStepOptions,
    PtyOptions,
    CommandBuildOptions,
} from './types.js';

export { normalizePtyOptions } from './types.js';

// Interface
export type { ISshKeyManager, SecretResolverLike, ScriptOptions } from './interfaces.js';

// Implementation
export { SshKeyManager, sshKeyManager } from './ssh-key-manager.js';

// Temp resource utilities
export { withTempResources, createTempFileWriter } from './temp-resources.js';
export type { TempResource } from './temp-resources.js';
