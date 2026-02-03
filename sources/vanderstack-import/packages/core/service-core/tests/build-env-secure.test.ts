import { describe, it, expect, vi } from 'vitest';
import { buildEnvSecure } from '../src/build-env-secure.js';
import type { SecretResolver } from '@mset/secrets';

describe('buildEnvSecure', () => {
    it('returns base env when no secrets requested', async () => {
        const result = await buildEnvSecure({
            baseEnv: { PATH: '/usr/bin' },
        });

        expect(result.env.PATH).toBe('/usr/bin');
        expect(result.exposedBy).toHaveLength(0);
        expect(result.missing).toHaveLength(0);
    });

    it('does not expose secrets when exposedSecrets is empty', async () => {
        const result = await buildEnvSecure({
            baseEnv: { PATH: '/usr/bin' },
            secrets: new Map([['SECRET_KEY', 'secret-value']]),
            exposedSecrets: [],
        });

        expect(result.env.SECRET_KEY).toBeUndefined();
        expect(result.exposedBy).toHaveLength(0);
    });

    it('exposes only requested secrets from map', async () => {
        const result = await buildEnvSecure({
            baseEnv: { PATH: '/usr/bin' },
            secrets: new Map([
                ['SECRET_A', 'value-a'],
                ['SECRET_B', 'value-b'],
            ]),
            exposedSecrets: ['SECRET_A'],
        });

        expect(result.env.SECRET_A).toBe('value-a');
        expect(result.env.SECRET_B).toBeUndefined();
        expect(result.exposedBy).toEqual(['SECRET_A']);
    });

    it('reports missing secrets', async () => {
        const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => { });

        const result = await buildEnvSecure({
            baseEnv: { PATH: '/usr/bin' },
            secrets: new Map([['SECRET_A', 'value-a']]),
            exposedSecrets: ['SECRET_A', 'MISSING_SECRET'],
        });

        expect(result.exposedBy).toEqual(['SECRET_A']);
        expect(result.missing).toEqual(['MISSING_SECRET']);
        expect(warnSpy).toHaveBeenCalled();

        warnSpy.mockRestore();
    });

    it('prefers secretResolver over secrets map', async () => {
        const mockResolver: SecretResolver = {
            resolve: async (name) => {
                if (name === 'RESOLVER_SECRET') {
                    return { value: 'from-resolver', source: 'vault', resolvedAt: new Date() };
                }
                return undefined;
            },
            resolveMany: async () => new Map(),
            exists: async () => false,
        };

        const result = await buildEnvSecure({
            baseEnv: {},
            secretResolver: mockResolver,
            secrets: new Map([['RESOLVER_SECRET', 'from-map']]),
            exposedSecrets: ['RESOLVER_SECRET'],
        });

        // Should use resolver value, not map value
        expect(result.env.RESOLVER_SECRET).toBe('from-resolver');
    });

    it('merges additional env', async () => {
        const result = await buildEnvSecure({
            baseEnv: { PATH: '/usr/bin' },
            additionalEnv: { MY_VAR: 'my-value' },
        });

        expect(result.env.PATH).toBe('/usr/bin');
        expect(result.env.MY_VAR).toBe('my-value');
    });
});
