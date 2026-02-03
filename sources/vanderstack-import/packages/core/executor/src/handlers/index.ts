/**
 * Handlers barrel export
 *
 * All execution handlers are exported from here.
 * Importing this module also registers all built-in handlers.
 */

export { SshExecutionHandler } from './ssh-handler.js';
export { LxcExecutionHandler } from './lxc-handler.js';
export { DockerExecutionHandler } from './docker-handler.js';
export { TailscaleExecutionHandler } from './tailscale-handler.js';
export { LocalExecutionHandler } from './local-handler.js';

// Auto-register all built-in handlers
import { handlerRegistry } from '../handler-registry.js';
import { SshExecutionHandler } from './ssh-handler.js';
import { LxcExecutionHandler } from './lxc-handler.js';
import { DockerExecutionHandler } from './docker-handler.js';
import { TailscaleExecutionHandler } from './tailscale-handler.js';
import { LocalExecutionHandler } from './local-handler.js';

handlerRegistry.register(new SshExecutionHandler());
handlerRegistry.register(new LxcExecutionHandler());
handlerRegistry.register(new DockerExecutionHandler());
handlerRegistry.register(new TailscaleExecutionHandler());
handlerRegistry.register(new LocalExecutionHandler());
