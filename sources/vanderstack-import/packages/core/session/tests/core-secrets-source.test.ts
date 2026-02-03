/**
 * Tests for CoreSecretsProvider - Reference implementation
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { CoreSecretsProvider, createCoreSecretsProvider, type SecretsAPI } from '../src/ext/secrets/provider.js';
import { createSession } from '../src/factory.js';
import type { ISecretSource, SecretResolution } from '@mset/secrets';
import { secGrant, createValidatedClaim } from '@mset/grants';

// =============================================================================
// Mock Secret Provider
// =============================================================================

class MockSecretSource implements ISecretSource {
    readonly name = 'mock';
    private secrets = new Map<string, string>([
        ['API_KEY', 'secret-api-key-123'],
        ['DB_PASSWORD', 'db-secret-456'],
    ]);

    async resolve(key: string): Promise<SecretResolution | null> {
        const value = this.secrets.get(key);
        return value ? { value, source: 'mock' } : null;
    }

    async exists(key: string): Promise<boolean> {
        return this.secrets.has(key);
    }
}

// =============================================================================
// Tests
// =============================================================================

describe('CoreSecretsProvider', () => {
    let mockProvider: MockSecretSource;

    beforeEach(() => {
        mockProvider = new MockSecretSource();
    });

    describe('Provider Creation', () => {
        it('should create provider with factory function', () => {
            const provider = createCoreSecretsProvider({ provider: mockProvider });
            // Factory returns a provider function, not a class instance
            expect(typeof provider).toBe('function');
        });

        it('should create provider with constructor alias', () => {
            // CoreSecretsProvider is just an alias for createCoreSecretsProvider
            const provider = CoreSecretsProvider({ provider: mockProvider });
            expect(typeof provider).toBe('function');
        });
    });

    describe('Provider Attachment', () => {
        it('should attach to session and return SecretsAPI', async () => {
            const provider = createCoreSecretsProvider({ provider: mockProvider });
            const session = createSession();

            const api = session.use(provider);

            expect(api).toBeDefined();
            expect(typeof api.getSecret).toBe('function');
            expect(typeof api.hasSecret).toBe('function');
            expect(typeof api.getSecrets).toBe('function');
            expect(typeof api.getResolution).toBe('function');
        });

        it('should register SecretsExtension on session', () => {
            const provider = createCoreSecretsProvider({ provider: mockProvider });
            const session = createSession();

            session.use(provider);

            const ext = session.getExtension('secrets');
            expect(ext).toBeDefined();
            expect(ext?.name).toBe('secrets');
        });

        it('should not re-register extension if already present', () => {
            const provider = createCoreSecretsProvider({ provider: mockProvider });
            const session = createSession();

            // Attach twice
            session.use(provider);
            session.use(provider);

            // Should still only have one extension
            const ext = session.getExtension('secrets');
            expect(ext).toBeDefined();
        });
    });

    describe('SecretsAPI.hasSecret', () => {
        it('should return true for existing secrets', async () => {
            const provider = createCoreSecretsProvider({ provider: mockProvider });
            const session = createSession();
            const api = session.use(provider);

            const exists = await api.hasSecret('API_KEY');
            expect(exists).toBe(true);
        });

        it('should return false for non-existing secrets', async () => {
            const provider = createCoreSecretsProvider({ provider: mockProvider });
            const session = createSession();
            const api = session.use(provider);

            const exists = await api.hasSecret('NON_EXISTENT');
            expect(exists).toBe(false);
        });
    });

    describe('SecretsAPI.getResolution', () => {
        it('should return resolution with value and source', async () => {
            const provider = createCoreSecretsProvider({ provider: mockProvider });
            const session = createSession();
            const api = session.use(provider);

            const resolution = await api.getResolution('API_KEY');
            expect(resolution).toEqual({
                value: 'secret-api-key-123',
                source: 'mock',
            });
        });

        it('should return null for non-existing secrets', async () => {
            const provider = createCoreSecretsProvider({ provider: mockProvider });
            const session = createSession();
            const api = session.use(provider);

            const resolution = await api.getResolution('NON_EXISTENT');
            expect(resolution).toBeNull();
        });
    });

    describe('SecretsAPI.getSecret (grant-gated)', () => {
        it('should resolve secret when grant is present', async () => {
            const provider = createCoreSecretsProvider({ provider: mockProvider });
            const session = createSession();

            // Add SecGrant for API_KEY
            const claim = await session.claim(secGrant('API_KEY'));
            const ctxWithGrant = session.fork({ add: [claim] });

            const api = ctxWithGrant.use(provider);
            const value = await api.getSecret('API_KEY');

            expect(value).toBe('secret-api-key-123');
        });

        it('should throw when grant is not present', async () => {
            const provider = createCoreSecretsProvider({ provider: mockProvider });
            const session = createSession();
            const api = session.use(provider);

            await expect(api.getSecret('API_KEY')).rejects.toThrow();
        });
    });

    describe('Client Provider Pattern', () => {
        it('should demonstrate client provider using core provider', async () => {
            // This test demonstrates the pattern for client providers
            const coreSecretsProvider = createCoreSecretsProvider({ provider: mockProvider });

            // Simulate a client provider that uses the core provider
            const clientSecretSource = {
                name: 'ClientSecrets',
                attach(session: any) {
                    // Client provider attaches core provider
                    const secretsAPI = session.use(coreSecretsProvider);

                    // Client returns its own API that wraps core
                    return {
                        async checkSecret(key: string): Promise<boolean> {
                            return secretsAPI.hasSecret(key);
                        },
                    };
                },
            };

            const session = createSession();
            const clientAPI = clientSecretSource.attach(session);

            const exists = await clientAPI.checkSecret('API_KEY');
            expect(exists).toBe(true);
        });
    });
});
