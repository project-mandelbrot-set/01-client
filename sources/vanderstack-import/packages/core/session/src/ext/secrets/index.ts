/**
 * @mset/session/secrets - Secrets extension and provider
 */

// DomainExtension (internal to core - used by CoreSecretsProvider)
export { SecretsExtension, createSecretsExtension } from './extension.js';

// Core Provider (what client providers should use)
export {
    CoreSecretsProvider,
    createCoreSecretsProvider,
    type SecretsAPI,
    type CoreSecretsProviderConfig,
} from './provider.js';
