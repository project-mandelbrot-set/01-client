/**
 * PTY Support Tests
 * 
 * Tests for pseudo-terminal allocation in SSH commands.
 * This enables interactive scripts (whiptail, dialog, ncurses) to work.
 */

import { describe, it, expect } from 'vitest';
import { SshKeyManager, normalizePtyOptions } from '../src/ssh/index.js';

describe('PTY Support', () => {
    const manager = new SshKeyManager();

    describe('normalizePtyOptions', () => {
        it('returns null for undefined', () => {
            expect(normalizePtyOptions(undefined)).toBeNull();
        });

        it('returns null for false', () => {
            expect(normalizePtyOptions(false)).toBeNull();
        });

        it('returns default options for true', () => {
            const result = normalizePtyOptions(true);
            expect(result).toEqual({
                enabled: true,
                term: 'xterm-256color',
            });
        });

        it('passes through full options object', () => {
            const opts = { enabled: true, term: 'vt100', cols: 120, rows: 40 };
            expect(normalizePtyOptions(opts)).toEqual(opts);
        });

        it('handles disabled option object', () => {
            const opts = { enabled: false };
            expect(normalizePtyOptions(opts)).toEqual(opts);
        });
    });

    describe('buildSshCommand with PTY', () => {
        const sshStep = {
            type: 'ssh' as const,
            target: 'test-host',
            options: { host: 'test-host', user: 'root' },
        };

        it('includes -t -t when pty is true', () => {
            const cmd = manager.buildSshCommand(sshStep, 'hostname', { pty: true });
            expect(cmd).toContain('-t -t');
        });

        it('includes -t -t when pty.enabled is true', () => {
            const cmd = manager.buildSshCommand(sshStep, 'hostname', {
                pty: { enabled: true, term: 'xterm' }
            });
            expect(cmd).toContain('-t -t');
        });

        it('does not include -t -t when pty is false', () => {
            const cmd = manager.buildSshCommand(sshStep, 'hostname', { pty: false });
            expect(cmd).not.toContain('-t -t');
        });

        it('does not include -t -t when pty is undefined', () => {
            const cmd = manager.buildSshCommand(sshStep, 'hostname', {});
            expect(cmd).not.toContain('-t -t');
        });

        it('still includes other ssh options with PTY', () => {
            const cmd = manager.buildSshCommand(sshStep, 'hostname', { pty: true });
            expect(cmd).toContain('-o StrictHostKeyChecking=no');
            expect(cmd).toContain('-o BatchMode=yes');
            expect(cmd).toContain('root@test-host');
        });
    });

    describe('buildChainCommand with PTY', () => {
        const twoHopChain = [
            {
                type: 'ssh' as const,
                target: 'jump-host',
                options: { host: 'jump-host', user: 'root', keyPath: '/tmp/key1' },
            },
            {
                type: 'ssh' as const,
                target: 'target-host',
                options: { host: 'target-host', user: 'root', keyPath: '/tmp/key2' },
            },
        ];

        it('includes -t -t in 2-hop chain when pty is true', () => {
            const cmd = manager.buildChainCommand(twoHopChain, 'hostname', { pty: true });
            expect(cmd).toContain('-t -t');
            expect(cmd).toContain('ProxyCommand');
        });

        it('does not include -t -t in 2-hop chain when pty is false', () => {
            const cmd = manager.buildChainCommand(twoHopChain, 'hostname', { pty: false });
            expect(cmd).not.toContain('-t -t');
        });

        it('includes -t -t in single hop when pty is true', () => {
            const cmd = manager.buildChainCommand([twoHopChain[0]!], 'hostname', { pty: true });
            expect(cmd).toContain('-t -t');
        });
    });
});
