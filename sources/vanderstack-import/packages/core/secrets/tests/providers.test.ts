import { describe, it, expect, beforeEach } from 'vitest';
import {
    SecretSourceChain,
    EnvSecretSource,
    LiteralSecretSource,
    SatchelSecretSource,
    createSecretChain,
} from '../src/index.js';

describe('EnvSecretSource', () => {
    const provider = new EnvSecretSource();

    it('should resolve secrets from process.env', async () => {
        process.env['TEST_SECRET_KEY'] = 'test-value';

        const result = await provider.resolve('TEST_SECRET_KEY');

        expect(result).not.toBeNull();
        expect(result?.value).toBe('test-value');
        expect(result?.source).toBe('env');

        delete process.env['TEST_SECRET_KEY'];
    });

    it('should return null for missing secrets', async () => {
        const result = await provider.resolve('DEFINITELY_NOT_SET_12345');

        expect(result).toBeNull();
    });

    it('should check existence correctly', async () => {
        process.env['EXISTS_KEY'] = 'yes';

        expect(await provider.exists('EXISTS_KEY')).toBe(true);
        expect(await provider.exists('DOES_NOT_EXIST')).toBe(false);

        delete process.env['EXISTS_KEY'];
    });
});

describe('LiteralSecretSource', () => {
    it('should resolve secrets from constructor map', async () => {
        const provider = new LiteralSecretSource({
            API_KEY: '12345',
            DB_PASS: 'secret',
        });

        const result = await provider.resolve('API_KEY');

        expect(result?.value).toBe('12345');
        expect(result?.source).toBe('literal');
    });

    it('should return null for missing secrets', async () => {
        const provider = new LiteralSecretSource({});

        const result = await provider.resolve('MISSING');

        expect(result).toBeNull();
    });

    it('should allow setting secrets dynamically', async () => {
        const provider = new LiteralSecretSource({});

        provider.set('DYNAMIC_KEY', 'dynamic-value');
        const result = await provider.resolve('DYNAMIC_KEY');

        expect(result?.value).toBe('dynamic-value');
    });

    it('should allow deleting secrets', async () => {
        const provider = new LiteralSecretSource({ TO_DELETE: 'value' });

        expect(await provider.exists('TO_DELETE')).toBe(true);
        provider.delete('TO_DELETE');
        expect(await provider.exists('TO_DELETE')).toBe(false);
    });
});

describe('SatchelSecretSource', () => {
    // Mock satchel-like object
    const mockSatchel = {
        secrets: new Map([
            ['SSH_KEY', 'encrypted-ssh-key'],
            ['API_TOKEN', 'encrypted-api-token'],
        ]),
        get(key: string) {
            return this.secrets.get(key);
        },
        has(key: string) {
            return this.secrets.has(key);
        },
        keys() {
            return Array.from(this.secrets.keys());
        },
    };

    it('should resolve secrets from satchel', async () => {
        const provider = new SatchelSecretSource(mockSatchel);

        const result = await provider.resolve('SSH_KEY');

        expect(result).not.toBeNull();
        expect(result?.value).toBe('encrypted-ssh-key');
        expect(result?.source).toBe('satchel');
    });

    it('should return null for missing secrets', async () => {
        const provider = new SatchelSecretSource(mockSatchel);

        const result = await provider.resolve('MISSING_KEY');

        expect(result).toBeNull();
    });

    it('should check existence correctly', async () => {
        const provider = new SatchelSecretSource(mockSatchel);

        expect(await provider.exists('API_TOKEN')).toBe(true);
        expect(await provider.exists('NONEXISTENT')).toBe(false);
    });

    it('should list available keys', () => {
        const provider = new SatchelSecretSource(mockSatchel);

        const keys = provider.getKeys();

        expect(keys).toContain('SSH_KEY');
        expect(keys).toContain('API_TOKEN');
        expect(keys).toHaveLength(2);
    });

    it('should work in a chain with other providers', async () => {
        const chain = createSecretChain([
            new SatchelSecretSource(mockSatchel),
            new EnvSecretSource(),
            new LiteralSecretSource({ FALLBACK: 'default' }),
        ]);

        // From satchel
        const sshKey = await chain.resolve('SSH_KEY');
        expect(sshKey?.value).toBe('encrypted-ssh-key');
        expect(sshKey?.source).toBe('satchel');

        // Fallback to literal
        const fallback = await chain.resolve('FALLBACK');
        expect(fallback?.value).toBe('default');
        expect(fallback?.source).toBe('literal');
    });
});

describe('SecretSourceChain', () => {
    it('should try providers in order', async () => {
        const first = new LiteralSecretSource({ KEY_A: 'from-first' });
        const second = new LiteralSecretSource({ KEY_A: 'from-second', KEY_B: 'only-second' });

        const chain = new SecretSourceChain([first, second]);

        // KEY_A should come from first (priority)
        const resultA = await chain.resolve('KEY_A');
        expect(resultA?.value).toBe('from-first');

        // KEY_B should come from second (only place it exists)
        const resultB = await chain.resolve('KEY_B');
        expect(resultB?.value).toBe('only-second');
    });

    it('should return null if no provider has the secret', async () => {
        const chain = new SecretSourceChain([
            new LiteralSecretSource({}),
            new LiteralSecretSource({}),
        ]);

        const result = await chain.resolve('NOWHERE');

        expect(result).toBeNull();
    });

    it('should allow adding providers dynamically', async () => {
        const chain = new SecretSourceChain([]);

        chain.addProvider(new LiteralSecretSource({ ADDED: 'yes' }));
        const result = await chain.resolve('ADDED');

        expect(result?.value).toBe('yes');
    });

    it('should allow prepending providers for higher priority', async () => {
        const chain = new SecretSourceChain([
            new LiteralSecretSource({ KEY: 'original' }),
        ]);

        chain.prependProvider(new LiteralSecretSource({ KEY: 'override' }));
        const result = await chain.resolve('KEY');

        expect(result?.value).toBe('override');
    });

    it('should check existence across all providers', async () => {
        const chain = new SecretSourceChain([
            new LiteralSecretSource({ A: '1' }),
            new LiteralSecretSource({ B: '2' }),
        ]);

        expect(await chain.exists('A')).toBe(true);
        expect(await chain.exists('B')).toBe(true);
        expect(await chain.exists('C')).toBe(false);
    });
});

describe('createSecretChain()', () => {
    it('should create an empty chain by default', async () => {
        const chain = createSecretChain();

        expect(chain.getProviders()).toHaveLength(0);
    });

    it('should accept providers in constructor', async () => {
        const chain = createSecretChain([
            new LiteralSecretSource({ KEY: 'value' }),
        ]);

        expect(chain.getProviders()).toHaveLength(1);
        expect((await chain.resolve('KEY'))?.value).toBe('value');
    });
});

