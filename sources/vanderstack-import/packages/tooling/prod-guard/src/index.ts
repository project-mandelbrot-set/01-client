/**
 * @mset/prod-guard - Public API
 * 
 * Production guard with double elevation for production environments.
 */

// Types
export type {
    ProdAuthGrant,
    IsProduction,
    HasProdAuth,
    HasExecute,
    ProdSafeExec,
    CanExecute,
} from './types.js';

// Helpers
export {
    // Grant factories
    productionEnv,
    prodAuth,
    // Session checks
    isProductionSession,
    hasProdAuthorization,
    canExecute,
    // Authorization ceremonies
    authorizeProd,
    markAsProduction,
} from './helpers.js';

// DomainExtension
export { ProdGuardExtension, createProdGuard } from './extension.js';
export type { ProdGuardOptions } from './extension.js';
