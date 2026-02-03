/**
 * @mset/session/ext/navigation - Core Navigation DomainExtension
 * 
 * Provides the CoreNavigationAPI for encapsulated fork operations.
 * This is the Firewall-compliant way for client providers to navigate.
 */

export {
    NavigationExtension,
    createNavigationExtension,
    createCoreNavigationAPI,
} from './extension.js';

export type {
    CoreNavigationAPI,
    NavigationOptions,
    NavigationProtocol,
} from './extension.js';
