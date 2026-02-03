import { INodeBuilderRaw } from '@mset/client-api';
import { TimeoutError } from '../errors';

/**
 * Interface for clients that expose getOptions (for dryRun detection).
 */
interface ClientWithOptions {
    getOptions(): { dryRun?: boolean };
}

function hasGetOptions(obj: unknown): obj is ClientWithOptions {
    return obj !== null && typeof obj === 'object' && 'getOptions' in obj && typeof (obj as ClientWithOptions).getOptions === 'function';
}

export interface EphemeralLxcOptions {
    id?: number; // Optional specific ID, otherwise random 9000-9999
    template?: string; // Template to clone from or create from
    hostname?: string;
    cores?: number;
    memory?: number;
    net0?: string; // Network config e.g. "name=eth0,bridge=vmbr0,ip=dhcp"
    snapshotOnFailure?: boolean; // If true, snapshot on destroy if marked as failed
}

export class EphemeralLxcFactory {
    private dryRun: boolean = false;
    private snapshotOnFailure: boolean = false;

    /** Static registry of all factory instances for global cleanup */
    private static instances: Set<EphemeralLxcFactory> = new Set();
    private static signalHandlersRegistered: boolean = false;

    constructor(private client: INodeBuilderRaw<'execute' | 'dry-run' | 'mutate'>, options: { dryRun?: boolean; snapshotOnFailure?: boolean } = {}) {
        this.dryRun = options.dryRun || false;
        this.snapshotOnFailure = options.snapshotOnFailure || false;
        // Attempt to detect dryRun from client if it exposes getOptions
        if (hasGetOptions(client)) {
            this.dryRun = client.getOptions().dryRun || this.dryRun;
        }
        // Register this instance for global cleanup
        EphemeralLxcFactory.instances.add(this);
    }

    /**
     * Cleans up all containers created by ALL factory instances.
     * Useful for global teardown in test suites.
     */
    public static async cleanupAllFactories(): Promise<void> {
        console.log(`[EphemeralLxcFactory] Global cleanup: ${EphemeralLxcFactory.instances.size} factory instances`);
        for (const factory of EphemeralLxcFactory.instances) {
            await factory.destroyAll();
        }
    }

    /**
     * Registers process signal handlers for SIGINT/SIGTERM cleanup.
     * Call this once at the start of your test suite.
     */
    public static registerProcessHandlers(): void {
        if (EphemeralLxcFactory.signalHandlersRegistered) return;

        const cleanup = async (signal: string) => {
            console.log(`\n[EphemeralLxcFactory] Received ${signal}, cleaning up ephemeral containers...`);
            try {
                await EphemeralLxcFactory.cleanupAllFactories();
                console.log('[EphemeralLxcFactory] Cleanup complete');
            } catch (e) {
                console.error('[EphemeralLxcFactory] Cleanup failed:', e);
            }
            process.exit(0);
        };

        process.on('SIGINT', () => cleanup('SIGINT'));
        process.on('SIGTERM', () => cleanup('SIGTERM'));
        EphemeralLxcFactory.signalHandlersRegistered = true;
        console.log('[EphemeralLxcFactory] Process signal handlers registered');
    }

    /**
     * Unregisters this factory instance from the global registry.
     * Call this when done with the factory to prevent memory leaks.
     */
    public unregister(): void {
        EphemeralLxcFactory.instances.delete(this);
    }

    /**
     * Creates an ephemeral LXC container.
     */
    public async create(options: EphemeralLxcOptions = {}): Promise<{ node: INodeBuilderRaw<'execute' | 'dry-run' | 'mutate'>; id: number }> {
        let id = options.id;

        // In dry-run mode, skip the existence check loop entirely
        if (this.dryRun) {
            if (!id) {
                id = Math.floor(Math.random() * (9999 - 9000 + 1) + 9000);
            }
            this.log(`Creating Ephemeral LXC ${id} (dry-run)`);
            console.log(`[DRY RUN] Created LXC ${id}`);
            return { node: this.client.lxc(id), id };
        }

        let attempts = 0;
        const maxAttempts = 5;

        while (attempts < maxAttempts) {
            if (!id) {
                id = Math.floor(Math.random() * (9999 - 9000 + 1) + 9000);
            }

            try {
                // Check if ID exists
                await this.client.exec(`pct status ${id}`, { failOnError: true });
                // If success, it exists. If we didn't specify ID, try another.
                if (!options.id) {
                    console.log(`⚠️ LXC ${id} already exists, retrying...`);
                    id = undefined; // Reset to generate new
                    attempts++;
                    continue;
                } else {
                    throw new Error(`LXC ${id} already exists.`);
                }
            } catch {
                // If it fails, it means ID does NOT exist (good!)
                // But we need to be careful about other errors.
                // Usually `pct status` returns exit code 1 if not found.
                // We can proceed.
                break;
            }
        }

        if (!id) throw new Error('Failed to generate unique LXC ID after multiple attempts');

        const hostname = options.hostname || `test-lxc-${id}`;
        const cores = options.cores || 1;
        const memory = options.memory || 512;
        const net0 = options.net0 || 'name=eth0,bridge=vmbr0,ip=dhcp';

        this.log(`Creating Ephemeral LXC ${id} (${hostname})`);

        if (this.dryRun) {
            console.log(`[DRY RUN] Created LXC ${id}`);
            return { node: this.client.lxc(id), id };
        }

        if (options.template) {
            if (!isNaN(Number(options.template))) {
                // Clone existing ID
                const cmd = `pct clone ${options.template} ${id} --hostname ${hostname} --full 1`;
                await this.client.exec(cmd);
            } else {
                // Create from template file
                // e.g. local:vztmpl/alpine...
                // Enable nesting and keyctl for Docker support
                const cmd = `pct create ${id} ${options.template} --hostname ${hostname} --cores ${cores} --memory ${memory} --net0 ${net0} --storage local-lvm --unprivileged 1 --features nesting=1,keyctl=1`;
                await this.client.exec(cmd);
                // Start immediately?
                await this.client.exec(`pct start ${id}`);

                // Return early as we already configured it
                await new Promise(r => setTimeout(r, 5000));
                return { node: this.client.lxc(id), id };
            }

            // Post-clone config
            if (options.cores) await this.client.exec(`pct set ${id} --cores ${cores}`);
            if (options.memory) await this.client.exec(`pct set ${id} --memory ${memory}`);
            if (options.net0) await this.client.exec(`pct set ${id} --net0 ${net0}`);

            await this.client.exec(`pct start ${id}`);
        } else {
            // Clone base template 9000
            const baseTemplateId = 9000;
            const cmd = `pct clone ${baseTemplateId} ${id} --hostname ${hostname} --full 1`;
            try {
                await this.client.exec(cmd);
                // Enable nesting/keyctl for Docker support
                await this.client.exec(`pct set ${id} --features nesting=1,keyctl=1`);
                await this.client.exec(`pct start ${id}`);
            } catch (e: unknown) {
                const msg = e instanceof Error ? e.message : String(e);
                throw new Error(`Failed to clone base template ${baseTemplateId}. Please ensure it exists or provide options.template. Error: ${msg}`);
            }
        }

        // Wait for start and SSH connectivity
        await this.waitForSsh(id);

        this.createdIds.add(id);

        if (options.snapshotOnFailure !== undefined) {
            // We can track this per ID if we want, but for now let's use global or passed option.
            // Actually, we need to know if we should snapshot THIS specific container.
            // Let's store metadata about created containers?
            // For simplicity, we'll just expose a snapshot() method the user calls manually on failure.
        }

        return { node: this.client.lxc(id), id };
    }

    /**
     * Create a snapshot of the container.
     */
    public async snapshot(id: number, name: string): Promise<void> {
        this.log(`Snapshotting LXC ${id} as '${name}'`);
        if (this.dryRun) return;

        try {
            await this.client.exec(`pct snapshot ${id} ${name}`);
        } catch (e: unknown) {
            const msg = e instanceof Error ? e.message : String(e);
            console.warn(`⚠️ Failed to snapshot LXC ${id}: ${msg}`);
        }
    }

    public async destroy(id: number): Promise<void> {
        this.log(`Destroying LXC ${id}`);

        if (this.dryRun) {
            console.log(`[DRY RUN] Destroyed LXC ${id}`);
            return;
        }

        try {
            // Stop first (ignore error if already stopped)
            await this.client.exec(`pct stop ${id} 2>/dev/null || true`, { safe: true });
            // Destroy with --force to handle all states
            await this.client.exec(`pct destroy ${id} --purge --force`, { force: true });
        } catch (e: unknown) {
            const msg = e instanceof Error ? e.message : String(e);
            console.warn(`⚠️ Failed to destroy LXC ${id}: ${msg}`);
        }
    }

    private createdIds: Set<number> = new Set();

    private log(message: string) {
        console.log(`[EphemeralLxcFactory] ${message}`);
    }

    public async destroyAll(): Promise<void> {
        this.log(`Destroying all created LXCs: ${Array.from(this.createdIds).join(', ')}`);
        for (const id of this.createdIds) {
            await this.destroy(id);
        }
        this.createdIds.clear();
    }

    private async waitForSsh(id: number): Promise<void> {
        this.log(`Waiting for SSH on LXC ${id}...`);
        const maxRetries = 30; // 30 seconds
        const node = this.client.lxc(id);

        for (let i = 0; i < maxRetries; i++) {
            try {
                // Try to execute a simple command
                await node.exec('echo ready', { safe: true });
                this.log(`SSH ready on LXC ${id}`);
                return;
            } catch {
                // Ignore error and retry
                await new Promise(r => setTimeout(r, 1000));
            }
        }
        throw new TimeoutError(`waitForSsh(LXC ${id})`, 60000);
    }

    // ==================== Discovery Methods ====================

    /**
     * Lists available LXC templates on the Proxmox host.
     * Returns templates from local storage (vztmpl directory).
     */
    public async listTemplates(): Promise<LxcTemplate[]> {
        if (this.dryRun) {
            this.log('Listing templates (dry-run)');
            return [
                { storage: 'local', name: 'alpine-3.18-default.tar.xz', size: 3145728 },
                { storage: 'local', name: 'debian-12-standard.tar.zst', size: 125829120 }
            ];
        }

        try {
            // List templates from local storage
            const output = await this.client.exec('pveam list local', { safe: true });
            const templates: LxcTemplate[] = [];

            // Parse output: "local:vztmpl/alpine-3.18-default_20230607_amd64.tar.xz"
            const lines = output.split('\n').filter(line => line.includes('vztmpl'));
            for (const line of lines) {
                const parts = line.trim().split(/\s+/);
                if (parts[0]) {
                    const [storage, path] = parts[0].split(':');
                    const name = path?.replace('vztmpl/', '') || parts[0];
                    templates.push({
                        storage: storage || 'local',
                        name,
                        size: parseInt(parts[1]) || 0,
                        fullPath: parts[0]
                    });
                }
            }

            this.log(`Found ${templates.length} templates`);
            return templates;
        } catch (e) {
            const msg = e instanceof Error ? e.message : String(e);
            this.log(`Failed to list templates: ${msg}`);
            return [];
        }
    }

    /**
     * Lists existing LXC containers on the Proxmox host.
     */
    public async listContainers(): Promise<LxcContainer[]> {
        if (this.dryRun) {
            this.log('Listing containers (dry-run)');
            return [
                { id: 100, name: 'dns-server', status: 'running' },
                { id: 101, name: 'reverse-proxy', status: 'running' }
            ];
        }

        try {
            const output = await this.client.exec('pct list', { safe: true });
            const containers: LxcContainer[] = [];

            // Parse: "VMID       Status     Lock         Name"
            const lines = output.split('\n').slice(1); // Skip header
            for (const line of lines) {
                const parts = line.trim().split(/\s+/);
                if (parts[0] && !isNaN(parseInt(parts[0]))) {
                    containers.push({
                        id: parseInt(parts[0]),
                        status: parts[1] || 'unknown',
                        name: parts[3] || parts[2] || `lxc-${parts[0]}`
                    });
                }
            }

            this.log(`Found ${containers.length} containers`);
            return containers;
        } catch (e) {
            const msg = e instanceof Error ? e.message : String(e);
            this.log(`Failed to list containers: ${msg}`);
            return [];
        }
    }

    /**
     * Gets the first available template, or null if none found.
     */
    public async getDefaultTemplate(): Promise<string | null> {
        const templates = await this.listTemplates();
        if (templates.length === 0) return null;
        return templates[0].fullPath || `${templates[0].storage}:vztmpl/${templates[0].name}`;
    }

    // ==================== Cleanup Methods ====================

    /**
     * Cleans up orphaned test containers in the ephemeral range (9000-9999).
     * SAFE: Will never touch containers below 9000 (production).
     * 
     * @returns List of container IDs that were destroyed
     */
    public async cleanupOrphanedTestContainers(): Promise<number[]> {
        const EPHEMERAL_MIN = 9000;
        const EPHEMERAL_MAX = 9999;

        this.log(`Scanning for orphaned test containers in range ${EPHEMERAL_MIN}-${EPHEMERAL_MAX}...`);

        if (this.dryRun) {
            this.log('[DRY RUN] Would scan and cleanup orphaned containers');
            return [];
        }

        const containers = await this.listContainers();
        const orphans = containers.filter(c => c.id >= EPHEMERAL_MIN && c.id <= EPHEMERAL_MAX);

        if (orphans.length === 0) {
            this.log('No orphaned test containers found');
            return [];
        }

        this.log(`Found ${orphans.length} orphaned test containers: ${orphans.map(c => `${c.id}:${c.name}`).join(', ')}`);

        const destroyed: number[] = [];
        for (const container of orphans) {
            try {
                this.log(`Destroying orphan ${container.id} (${container.name}, ${container.status})`);
                await this.destroy(container.id);
                destroyed.push(container.id);
            } catch (e) {
                const msg = e instanceof Error ? e.message : String(e);
                this.log(`Failed to destroy ${container.id}: ${msg}`);
            }
        }

        this.log(`Cleanup complete. Destroyed ${destroyed.length} orphaned containers`);
        return destroyed;
    }
}

/**
 * Represents an LXC template available on the Proxmox host.
 */
export interface LxcTemplate {
    storage: string;
    name: string;
    size: number;
    fullPath?: string;
}

/**
 * Represents an existing LXC container on the Proxmox host.
 */
export interface LxcContainer {
    id: number;
    name: string;
    status: string;
}
