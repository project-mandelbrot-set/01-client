/**
 * Ephemeral Docker Factory
 * 
 * Creates ephemeral Docker containers for testing.
 */

import { INodeBuilderRaw } from '@mset/client-api';
import { EphemeralFactory, EphemeralNode, EphemeralOptions } from './ephemeral-interface';

export interface DockerEphemeralOptions extends EphemeralOptions {
    /** Docker image to use */
    image: string;
    /** Environment variables */
    env?: Record<string, string>;
    /** Ports to expose (host:container) */
    ports?: string[];
    /** Volumes to mount (host:container) */
    volumes?: string[];
    /** Command to run */
    command?: string[];
    /** Whether to run in detached mode (default: true) */
    detach?: boolean;
}

export interface DockerEphemeralNode extends EphemeralNode {
    type: 'docker';
    /** Container name */
    containerName: string;
    /** Stop the container without removing */
    stop(): Promise<void>;
    /** Get container logs */
    logs(options?: { tail?: number }): Promise<string>;
}

/**
 * Factory for ephemeral Docker containers.
 * 
 * @example
 * ```typescript
 * const factory = new EphemeralDockerFactory(node);
 * const { node: container, id } = await factory.create({
 *   image: 'nginx:alpine',
 *   name: 'test-nginx',
 *   ports: ['8080:80']
 * });
 * 
 * await container.exec('curl localhost');
 * await factory.destroy(id);
 * ```
 */
export class EphemeralDockerFactory implements EphemeralFactory<DockerEphemeralNode, DockerEphemeralOptions> {
    private createdContainers: Set<string> = new Set();

    constructor(private hostNode: INodeBuilderRaw<'execute'>) { }

    public async create(options: DockerEphemeralOptions): Promise<DockerEphemeralNode> {
        const containerName = options.name || `ephemeral-${Date.now()}-${Math.random().toString(36).substring(7)}`;

        // Build docker run command
        const args: string[] = ['docker', 'run'];

        if (options.detach !== false) {
            args.push('-d');
        }

        args.push('--name', containerName);

        if (options.resources?.cpus) {
            args.push('--cpus', String(options.resources.cpus));
        }

        if (options.resources?.memoryMb) {
            args.push('--memory', `${options.resources.memoryMb}m`);
        }

        if (options.env) {
            for (const [key, value] of Object.entries(options.env)) {
                args.push('-e', `${key}=${value}`);
            }
        }

        if (options.ports) {
            for (const port of options.ports) {
                args.push('-p', port);
            }
        }

        if (options.volumes) {
            for (const vol of options.volumes) {
                args.push('-v', vol);
            }
        }

        args.push(options.image);

        if (options.command) {
            args.push(...options.command);
        }

        console.log(`[EphemeralDockerFactory] Creating container: ${containerName}`);
        await this.hostNode.exec(args.join(' '));
        this.createdContainers.add(containerName);

        // Create the ephemeral node
        const containerNode = this.hostNode.docker(containerName);

        const ephemeralNode: DockerEphemeralNode = {
            node: containerNode,
            id: containerName,
            type: 'docker',
            containerName,
            destroy: async () => {
                await this.destroy(containerName);
            },
            stop: async () => {
                await this.hostNode.exec(`docker stop ${containerName}`);
            },
            logs: async (logOptions = {}) => {
                const tail = logOptions.tail ? `--tail ${logOptions.tail}` : '';
                return this.hostNode.exec(`docker logs ${tail} ${containerName}`);
            }
        };

        return ephemeralNode;
    }

    public async destroy(id: string | number): Promise<void> {
        const containerName = String(id);
        console.log(`[EphemeralDockerFactory] Destroying container: ${containerName}`);

        try {
            await this.hostNode.exec(`docker rm -f ${containerName}`, { force: true });
            this.createdContainers.delete(containerName);
        } catch (e: unknown) {
            const msg = e instanceof Error ? e.message : String(e);
            console.warn(`⚠️ Failed to destroy container ${containerName}: ${msg}`);
        }
    }

    public async destroyAll(): Promise<void> {
        console.log(`[EphemeralDockerFactory] Destroying all containers: ${Array.from(this.createdContainers).join(', ')}`);

        for (const containerName of this.createdContainers) {
            await this.destroy(containerName);
        }
    }
}
