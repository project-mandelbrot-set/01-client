/**
 * Default Policy Service Management
 */

import type { IPolicyService } from './types.js';
import { PermissivePolicyService } from './permissive.js';

let defaultPolicyService: IPolicyService | null = null;

/**
 * Get the default policy service.
 */
export function getDefaultPolicyService(): IPolicyService {
    if (!defaultPolicyService) {
        defaultPolicyService = new PermissivePolicyService();
    }
    return defaultPolicyService;
}

/**
 * Set the default policy service.
 */
export function setDefaultPolicyService(service: IPolicyService): void {
    defaultPolicyService = service;
}

/**
 * Reset the default policy service to default (permissive).
 */
export function resetDefaultPolicyService(): void {
    defaultPolicyService = null;
}
