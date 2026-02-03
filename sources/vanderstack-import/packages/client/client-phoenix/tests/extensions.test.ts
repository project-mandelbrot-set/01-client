/**
 * DomainExtension Tests - NavigationExtension, SessionExtension, ProfileExtension
 *
 * These extensions own state that was previously in KernelState.
 */

import { describe, it, expect } from 'vitest';
import { NavigationExtension, getSteps, getCurrentHost } from '../src/extensions/navigation.js';
import { SessionExtension, getSessionState } from '../src/extensions/session.js';
import { ProfileExtension, getMsetOptions } from '../src/extensions/profile.js';
import { createSession } from '@mset/session';

describe('NavigationExtension', () => {
    it('should initialize with empty steps', () => {
        const ext = new NavigationExtension();
        expect(ext.steps).toEqual([]);
        expect(ext.currentHost).toBe('local');
    });

    it('should track added steps', () => {
        const ext = new NavigationExtension();
        ext.addStep({
            type: 'ssh',
            host: 'server-1',
            user: 'root',
        } as any);

        expect(ext.steps.length).toBe(1);
        expect(ext.currentHost).toBe('server-1');
    });

    it('should clone correctly', () => {
        const ext = new NavigationExtension();
        ext.addStep({ type: 'ssh', host: 'host-a' } as any);

        const cloned = ext.clone();
        cloned.addStep({ type: 'ssh', host: 'host-b' } as any);

        expect(ext.steps.length).toBe(1);
        expect(cloned.steps.length).toBe(2);
    });

    it('should work with Session', () => {
        const session = createSession().extend(new NavigationExtension());
        const navExt = session.getExtension<NavigationExtension>('navigation');

        expect(navExt).toBeDefined();
        expect(navExt?.name).toBe('navigation');
        expect(getSteps(session)).toEqual([]);
        expect(getCurrentHost(session)).toBe('local');
    });
});

describe('SessionExtension', () => {
    it('should initialize with empty state', () => {
        const ext = new SessionExtension();
        expect(ext.cwd).toBeUndefined();
        expect(ext.env).toEqual({});
    });

    it('should update cwd and env', () => {
        const ext = new SessionExtension();
        ext.update({ cwd: '/app', env: { NODE_ENV: 'test' } });

        expect(ext.cwd).toBe('/app');
        expect(ext.env).toEqual({ NODE_ENV: 'test' });
    });

    it('should merge env on update', () => {
        const ext = new SessionExtension();
        ext.update({ env: { A: '1' } });
        ext.update({ env: { B: '2' } });

        expect(ext.env).toEqual({ A: '1', B: '2' });
    });

    it('should clone correctly', () => {
        const ext = new SessionExtension();
        ext.update({ cwd: '/foo', env: { X: 'y' } });

        const cloned = ext.clone();
        cloned.update({ cwd: '/bar' });

        expect(ext.cwd).toBe('/foo');
        expect(cloned.cwd).toBe('/bar');
    });

    it('should work with Session', () => {
        const session = createSession().extend(new SessionExtension());
        expect(getSessionState(session)).toEqual({ env: {} });
    });
});

describe('ProfileExtension', () => {
    it('should initialize with options', () => {
        const ext = new ProfileExtension({ mode: 'trace' });
        expect(ext.options).toEqual({ mode: 'trace' });
        expect(ext.profile).toBeUndefined();
    });

    it('should store profile if provided', () => {
        const profile = {
            name: 'test',
            description: 'Test profile',
            mode: 'mock' as const,
            providers: [],
            vault: { autoLoad: false },
            telemetry: { enabled: false, level: 'none' as const },
            keyConventions: [],
            __brand: 'MsetProfile' as const,
        };

        const ext = new ProfileExtension({}, profile);
        expect(ext.profile?.name).toBe('test');
    });

    it('should allow setting profile', () => {
        const ext = new ProfileExtension({});
        const profile = {
            name: 'new',
            description: 'New profile',
            mode: 'real' as const,
            providers: [],
            vault: { autoLoad: true },
            telemetry: { enabled: true, level: 'full' as const },
            keyConventions: [],
            __brand: 'MsetProfile' as const,
        };

        ext.setProfile(profile);
        expect(ext.profile?.name).toBe('new');
    });

    it('should clone correctly', () => {
        const ext = new ProfileExtension({ mode: 'mock' });
        const cloned = ext.clone();

        expect(cloned.options).toEqual({ mode: 'mock' });
    });

    it('should work with Session', () => {
        const session = createSession().extend(new ProfileExtension({ trace: true }));
        expect(getMsetOptions(session)).toEqual({ trace: true });
    });
});

// =============================================================================
// Topology DomainExtension Tests
// =============================================================================

import { TopologyExtension, getTopology, getTopologyCurrentHost } from '../src/extensions/topology.js';

describe('TopologyExtension', () => {
    it('should initialize with empty topology', () => {
        const ext = new TopologyExtension();
        expect(ext.currentHost).toBe('local');
        expect(ext.currentPlatform).toBe('unknown');
        expect(ext.path).toEqual(['local']);
    });

    it('should add hosts', () => {
        const ext = new TopologyExtension();
        ext.addHost('server-1', 'linux');

        expect(ext.currentHost).toBe('server-1');
        expect(ext.path).toEqual(['local', 'server-1']);
        expect(ext.hosts.has('server-1')).toBe(true);
    });

    it('should add child nodes', () => {
        const ext = new TopologyExtension();
        ext.addHost('proxmox', 'linux');
        ext.addNode('lxc:100', 'linux');

        expect(ext.currentHost).toBe('lxc:100');
        expect(ext.path).toEqual(['local', 'proxmox', 'lxc:100']);
    });

    it('should clone correctly', () => {
        const ext = new TopologyExtension();
        ext.addHost('host-a');

        const cloned = ext.clone();
        cloned.addHost('host-b');

        expect(ext.path.length).toBe(2);
        expect(cloned.path.length).toBe(3);
    });

    it('should work with Session', () => {
        const session = createSession().extend(new TopologyExtension());
        expect(getTopologyCurrentHost(session)).toBe('local');
        expect(getTopology(session)).toBeDefined();
    });
});

// =============================================================================
// Secrets DomainExtension Tests
// =============================================================================

import { SecretsExtension, getSecretsCache } from '../src/extensions/secrets.js';

describe('SecretsExtension', () => {
    it('should initialize with empty cache', () => {
        const ext = new SecretsExtension();
        expect(ext.size).toBe(0);
        expect(ext.has('any')).toBe(false);
    });

    it('should set and get secrets', () => {
        const ext = new SecretsExtension();
        ext.set('API_KEY', 'secret-value');

        expect(ext.has('API_KEY')).toBe(true);
        expect(ext.get('API_KEY')).toBe('secret-value');
        expect(ext.size).toBe(1);
    });

    it('should clear secrets', () => {
        const ext = new SecretsExtension();
        ext.set('A', '1');
        ext.set('B', '2');
        ext.clear();

        expect(ext.size).toBe(0);
    });

    it('should clone correctly', () => {
        const ext = new SecretsExtension();
        ext.set('KEY', 'value');

        const cloned = ext.clone();
        cloned.set('KEY2', 'value2');

        expect(ext.size).toBe(1);
        expect(cloned.size).toBe(2);
    });

    it('should work with Session', () => {
        const session = createSession().extend(new SecretsExtension());
        expect(getSecretsCache(session).size).toBe(0);
    });
});

// =============================================================================
// Trace DomainExtension Tests
// =============================================================================

import { TraceExtension, getTraceRecords } from '../src/extensions/trace.js';

describe('TraceExtension', () => {
    it('should initialize with empty records', () => {
        const ext = new TraceExtension();
        expect(ext.length).toBe(0);
        expect(ext.records).toEqual([]);
    });

    it('should add trace records', () => {
        const ext = new TraceExtension();
        ext.trace('ExecService.exec', 'ExecService', 'exec', ['uptime']);

        expect(ext.length).toBe(1);
        expect(ext.records[0].operation).toBe('ExecService.exec');
        expect(ext.records[0].args).toEqual(['uptime']);
    });

    it('should get last N records', () => {
        const ext = new TraceExtension();
        ext.trace('op1', 'P1', 'm1');
        ext.trace('op2', 'P2', 'm2');
        ext.trace('op3', 'P3', 'm3');

        const last2 = ext.last(2);
        expect(last2.length).toBe(2);
        expect(last2[0].operation).toBe('op2');
        expect(last2[1].operation).toBe('op3');
    });

    it('should clear records', () => {
        const ext = new TraceExtension();
        ext.trace('op', 'P', 'm');
        ext.clear();

        expect(ext.length).toBe(0);
    });

    it('should clone correctly', () => {
        const ext = new TraceExtension();
        ext.trace('op1', 'P', 'm');

        const cloned = ext.clone();
        cloned.trace('op2', 'P', 'm');

        expect(ext.length).toBe(1);
        expect(cloned.length).toBe(2);
    });

    it('should work with Session', () => {
        const session = createSession().extend(new TraceExtension());
        expect(getTraceRecords(session)).toEqual([]);
    });
});
