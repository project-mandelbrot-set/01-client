/**
 * @mset/secrets - Public API
 * 
 * Pluggable secret resolution from various backends.
 */

// Types
export type { ISecretSource, ISecretSourceChain, SecretResolution } from './types.js';

// SecretResolver interface (structured resolution with metadata)
export type { SecretResolver, ResolvedSecret } from './resolver.js';
export {
    createResolverFromProvider,
    createResolverFromMap,
    chainResolvers
} from './create-resolver.js';

// Chain
export {
    SecretSourceChain,
    createSecretChain,
    getDefaultSecretChain,
    setDefaultSecretChain,
    resetDefaultSecretChain,
} from './chain.js';

// Providers
export { EnvSecretSource } from './sources/env.js';
export { LiteralSecretSource } from './sources/literal.js';
export { SatchelSecretSource } from './sources/satchel.js';
export type { ISatchelLike } from './sources/satchel.js';
export { VaultSecretSource, VaultCrypto } from './sources/vault.js';
export type { VaultOptions } from './sources/vault.js';

// Key resolution (convention-based SSH key lookup)
export {
    resolveKeyByConvention,
    normalizeHostForKey,
    DEFAULT_KEY_CONVENTIONS,
} from './key-resolution.js';
export type { KeyResolutionOptions } from './key-resolution.js';

