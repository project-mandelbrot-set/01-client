/**
 * VaultSecretSource - Encrypted JSON vault secret provider
 * 
 * Decrypts secrets from an encrypted JSON file using a master key.
 * Supports both file-based key (.mset.key) and env var (MSET_MASTER_KEY).
 */

import * as fs from 'fs';
import * as path from 'path';
import * as crypto from 'crypto';
import type { ISecretSource, SecretResolution } from '../types.js';

/**
 * Walk up directory tree looking for vault indicators.
 * Similar to how Git finds .git or npm finds package.json.
 * 
 * @param startDir - Directory to start searching from
 * @param indicators - Files to look for (default: secrets.enc.json, .mset.key)
 * @returns The directory containing a vault indicator, or null if not found
 */
function findProjectRoot(startDir: string, indicators: string[] = ['secrets.enc.json', '.mset.key']): string | null {
    let current = path.resolve(startDir);
    const root = path.parse(current).root;

    while (current !== root) {
        // Check each indicator
        for (const indicator of indicators) {
            const checkPath = path.join(current, indicator);
            if (fs.existsSync(checkPath)) {
                return current;
            }
        }

        // Move up one directory
        const parent = path.dirname(current);
        if (parent === current) break; // Safety: we've hit the root
        current = parent;
    }

    return null;
}

/**
 * Encrypted vault format
 */
interface EncryptedVault {
    iv: string;
    data: string;
    tag?: string;
    salt?: string;
}

/**
 * Options for VaultSecretSource
 */
export interface VaultOptions {
    /** Path to the encrypted vault file (default: secrets.enc.json) */
    vaultPath?: string;
    /** Path to the master key file (default: .mset.key) */
    keyPath?: string;
    /** Root directory for relative paths (default: auto-detected or process.cwd()) */
    projectRoot?: string;
    /** Enable verbose logging */
    verbose?: boolean;
    /** 
     * Auto-detect project root by walking up directory tree.
     * Looks for secrets.enc.json or .mset.key (default: true)
     */
    autoDetectRoot?: boolean;
}

/**
 * Vault cryptography using AES-256-GCM
 */
export class VaultCrypto {
    static decrypt(encrypted: EncryptedVault, masterKey: string): string {
        // Use provided salt (hex) or fallback to default string
        const salt = encrypted.salt ? Buffer.from(encrypted.salt, 'hex') : 'mset-vault-salt';
        const key = crypto.scryptSync(masterKey, salt, 32);
        const iv = Buffer.from(encrypted.iv, 'hex');
        const encryptedData = Buffer.from(encrypted.data, 'hex');

        // Try GCM first (modern format), fall back to CBC (legacy)
        if (encrypted.tag) {
            const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
            decipher.setAuthTag(Buffer.from(encrypted.tag, 'hex'));
            return Buffer.concat([decipher.update(encryptedData), decipher.final()]).toString('utf8');
        } else {
            // Legacy CBC format
            const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
            return Buffer.concat([decipher.update(encryptedData), decipher.final()]).toString('utf8');
        }
    }

    static encrypt(data: string, masterKey: string): EncryptedVault {
        const key = crypto.scryptSync(masterKey, 'mset-vault-salt', 32);
        const iv = crypto.randomBytes(16);
        const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);

        const encrypted = Buffer.concat([cipher.update(data, 'utf8'), cipher.final()]);
        const tag = cipher.getAuthTag();

        return {
            iv: iv.toString('hex'),
            data: encrypted.toString('hex'),
            tag: tag.toString('hex'),
        };
    }
}

/**
 * Secret provider that reads from an encrypted JSON vault.
 * 
 * @example
 * ```typescript
 * const vault = new VaultSecretSource({
 *     vaultPath: '/path/to/secrets.enc.json',
 *     keyPath: '/path/to/.mset.key'
 * });
 * await createSecretChain([vault]);
 * ```
 */
export class VaultSecretSource implements ISecretSource {
    readonly name = 'vault';
    private secrets: Map<string, string> = new Map();
    private loaded = false;
    private options: VaultOptions;

    constructor(options: VaultOptions = {}) {
        this.options = options;
    }

    private log(message: string): void {
        if (this.options.verbose) {
            console.log(`[VaultSecretSource] ${message}`);
        }
    }

    private getMasterKey(): string | null {
        // 1. Environment variable (highest priority)
        if (process.env['MSET_MASTER_KEY']) {
            this.log('Using master key from MSET_MASTER_KEY env var');
            return process.env['MSET_MASTER_KEY'];
        }

        // 2. Key file - with auto-detection
        let projectRoot = this.options.projectRoot;
        if (!projectRoot && this.options.autoDetectRoot !== false) {
            const detected = findProjectRoot(process.cwd());
            if (detected) {
                projectRoot = detected;
            }
        }
        projectRoot = projectRoot || process.cwd();

        const keyPath = this.options.keyPath || path.join(projectRoot, '.mset.key');

        if (fs.existsSync(keyPath)) {
            this.log(`Using master key from ${keyPath}`);
            return fs.readFileSync(keyPath, 'utf-8').trim();
        }

        return null;
    }

    private loadSecrets(): void {
        if (this.loaded) return;
        this.loaded = true;

        // Determine project root with auto-detection
        let projectRoot = this.options.projectRoot;
        if (!projectRoot && this.options.autoDetectRoot !== false) {
            // Auto-detect by walking up directory tree
            const detected = findProjectRoot(process.cwd());
            if (detected) {
                this.log(`Auto-detected project root: ${detected}`);
                projectRoot = detected;
            }
        }
        projectRoot = projectRoot || process.cwd();

        const vaultPath = this.options.vaultPath || path.join(projectRoot, 'secrets.enc.json');

        if (!fs.existsSync(vaultPath)) {
            this.log(`Vault not found at ${vaultPath}`);
            return;
        }

        const masterKey = this.getMasterKey();
        if (!masterKey) {
            this.log('No master key available');
            return;
        }

        try {
            const raw = fs.readFileSync(vaultPath, 'utf-8');
            const encrypted = JSON.parse(raw);

            // Map legacy/actual schema to internal format
            const vaultData: EncryptedVault = {
                iv: encrypted.iv,
                data: encrypted.data || encrypted.content, // Support 'content' alias
                tag: encrypted.tag || encrypted.authTag,     // Support 'authTag' alias
                salt: encrypted.salt // Pass salt if available
            };

            const decryptedJson = VaultCrypto.decrypt(vaultData, masterKey);
            const secrets = JSON.parse(decryptedJson) as Record<string, string>;

            for (const [key, value] of Object.entries(secrets)) {
                if (typeof value === 'string') {
                    this.secrets.set(key, value);
                }
            }

            this.log(`Loaded ${this.secrets.size} secrets from vault`);
        } catch (error) {
            console.error(`[VaultSecretSource] Failed to decrypt vault: ${error}`);
        }
    }

    async resolve(key: string): Promise<SecretResolution | null> {
        this.loadSecrets();
        const value = this.secrets.get(key);
        if (value) {
            return { value, source: 'vault' };
        }
        return null;
    }

    async exists(key: string): Promise<boolean> {
        this.loadSecrets();
        return this.secrets.has(key);
    }

    /**
     * List all available secret keys (for debugging/tooling)
     */
    listKeys(): string[] {
        this.loadSecrets();
        return Array.from(this.secrets.keys());
    }

    /**
     * Get all secrets as a Map. Use with caution - exposes all secret values.
     * This is intended for internal use by chain builders that need to pass
     * secrets to executors.
     * @internal
     */
    getSecretsMap(): ReadonlyMap<string, string> {
        this.loadSecrets();
        return this.secrets;
    }

    /**
     * Find keys matching criteria for discoverability.
     * 
     * @example
     * // Find all SSH keys
     * vault.findKey({ pattern: 'SSH' });
     * 
     * // Find key for specific host
     * vault.findKey({ host: 'proxmox-1' });
     * 
     * // Find by category
     * vault.findKey({ category: 'ssh' | 'api' | 'token' });
     */
    findKey(criteria: { pattern?: string }): string[];
    findKey(criteria: { host?: string }): string | null;
    findKey(criteria: { category?: 'ssh' | 'api' | 'token' | 'credential' }): string[];
    findKey(criteria: { pattern?: string; host?: string; category?: 'ssh' | 'api' | 'token' | 'credential' }): string | string[] | null {
        this.loadSecrets();
        const keys = Array.from(this.secrets.keys());

        // Host-based lookup: look for <HOST>_SSH_KEY or FLEET_SSH_PRIVATE_KEY
        if (criteria.host) {
            const hostUpper = criteria.host.toUpperCase().replace(/-/g, '_');

            // Try exact host match first
            const hostKey = keys.find(k =>
                k.toUpperCase().includes(hostUpper) &&
                (k.includes('KEY') || k.includes('SSH'))
            );
            if (hostKey) return hostKey;

            // Fall back to fleet key
            const fleetKey = keys.find(k => k.includes('FLEET') && k.includes('SSH'));
            return fleetKey ?? null;
        }

        // Pattern matching
        if (criteria.pattern) {
            const pattern = criteria.pattern.toUpperCase();
            return keys.filter(k => k.toUpperCase().includes(pattern));
        }

        // Category-based lookup
        if (criteria.category) {
            const categoryPatterns: Record<string, string[]> = {
                ssh: ['SSH', 'KEY', 'PRIVATE'],
                api: ['API', 'KEY'],
                token: ['TOKEN', 'PAT'],
                credential: ['USER', 'PASS', 'CRED', 'SECRET'],
            };
            const patterns = categoryPatterns[criteria.category] ?? [];
            return keys.filter(k =>
                patterns.some(p => k.toUpperCase().includes(p))
            );
        }

        return [];
    }

    /**
     * Describe a key with metadata (useful for debugging/discovery).
     * 
     * @example
     * const info = vault.describe('FLEET_SSH_PRIVATE_KEY');
     * // { exists: true, category: 'ssh', valueLength: 1679, preview: '-----BEGIN...' }
     */
    describe(key: string): {
        exists: boolean;
        category: 'ssh' | 'api' | 'token' | 'credential' | 'unknown';
        valueLength: number;
        preview: string;
    } {
        this.loadSecrets();
        const value = this.secrets.get(key);

        if (!value) {
            return {
                exists: false,
                category: 'unknown',
                valueLength: 0,
                preview: '',
            };
        }

        // Determine category from key name and value content
        let category: 'ssh' | 'api' | 'token' | 'credential' | 'unknown' = 'unknown';
        const keyUpper = key.toUpperCase();

        if (value.includes('-----BEGIN') || keyUpper.includes('SSH') || keyUpper.includes('KEY')) {
            category = 'ssh';
        } else if (keyUpper.includes('TOKEN') || keyUpper.includes('PAT')) {
            category = 'token';
        } else if (keyUpper.includes('API')) {
            category = 'api';
        } else if (keyUpper.includes('PASS') || keyUpper.includes('CRED')) {
            category = 'credential';
        }

        // Generate safe preview (never show full secrets)
        let preview = '';
        if (category === 'ssh' && value.includes('-----BEGIN')) {
            preview = value.substring(0, 27) + '...';
        } else if (value.length > 8) {
            preview = value.substring(0, 4) + '...' + value.substring(value.length - 4);
        } else {
            preview = '*'.repeat(value.length);
        }

        return {
            exists: true,
            category,
            valueLength: value.length,
            preview,
        };
    }
}
