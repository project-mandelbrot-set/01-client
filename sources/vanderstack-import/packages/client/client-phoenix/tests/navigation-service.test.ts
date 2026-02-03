/**
 * NavigationService Tests
 * 
 * NavigationService provides type-safe SSH/LXC/Docker navigation:
 * - ssh() - connect to host, returns kernel with TopoGrant
 * - pct() - connect to LXC container (requires prior SSH)
 * - docker() - connect to Docker container (requires prior SSH)
 * 
 * Note: fork() returns a bare SessionKernel without provider APIs.
 * To chain provider methods after navigation, use kernel.use(Provider).
 */

import { describe, it, expect } from 'vitest';
import { mset } from '../src/kernel/index.js';
import { NavigationService } from '../src/services/navigation/index.js';
import { ExecService } from '../src/services/exec/index.js';

describe('NavigationService', () => {
    describe('ssh()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.ssh).toBeDefined();
            expect(typeof chain.ssh).toBe('function');
        });

        it('should return a new kernel with TopoGrant', async () => {
            const chain = mset();

            const remote = await chain.ssh('prod-jump');

            expect(remote).toBeDefined();
            expect(remote.getSession).toBeDefined();
        });

        it('should return kernel with base methods', async () => {
            const chain = mset();
            const remote = await chain.ssh('host-1');

            // Base kernel methods should exist
            expect(remote.use).toBeDefined();
            // Note: fork() removed from public API - use NavigationService or CoreNavigationAPI
            expect(remote.getSession).toBeDefined();
        });

        it('should allow re-attaching providers after navigation', async () => {
            const chain = mset();
            const remote = await chain.ssh('host-1');

            // Attach providers to navigated kernel
            const withExec = remote.use(ExecService);
            expect(withExec.exec).toBeDefined();

            const withNav = remote.use(NavigationService);
            expect(withNav.ssh).toBeDefined();
        });
    });

    describe('pct()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.pct).toBeDefined();
            expect(typeof chain.pct).toBe('function');
        });

        it('should require prior SSH connection', async () => {
            const chain = mset();

            await expect(chain.pct(100)).rejects.toThrow('requires prior SSH connection');
        });

        it('should work after SSH hop with re-attached provider', async () => {
            const chain = mset();

            const proxmox = await chain.ssh('proxmox');
            // Re-attach NavigationService for pct()
            const withNav = proxmox.use(NavigationService);
            const container = await withNav.pct(100);

            expect(container).toBeDefined();
        });
    });

    describe('docker()', () => {
        it('should be available on mset() chain', () => {
            const chain = mset();

            expect(chain.docker).toBeDefined();
            expect(typeof chain.docker).toBe('function');
        });

        it('should require prior SSH connection', async () => {
            const chain = mset();

            await expect(chain.docker('nginx')).rejects.toThrow('requires prior SSH connection');
        });

        it('should work after SSH hop with re-attached provider', async () => {
            const chain = mset();

            const dockerHost = await chain.ssh('docker-host');
            // Re-attach NavigationService for docker()
            const withNav = dockerHost.use(NavigationService);
            const container = await withNav.docker('nginx');

            expect(container).toBeDefined();
        });
    });

    describe('provider integration', () => {
        it('should be auto-used by mset()', () => {
            const chain = mset();

            expect(chain.ssh).toBeDefined();
            expect(chain.pct).toBeDefined();
            expect(chain.docker).toBeDefined();
        });

        it('should be chainable with exec after re-attaching', async () => {
            const chain = mset();

            const remote = await chain.ssh('web-server');
            // Re-attach ExecService for exec()
            const withExec = remote.use(ExecService);
            const result = await withExec.exec('uptime');

            expect(result).toBeDefined();
        });
    });
});
