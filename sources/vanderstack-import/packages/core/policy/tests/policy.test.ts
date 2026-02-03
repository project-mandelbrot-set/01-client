import { describe, it, expect } from 'vitest';
import { getDefaultPolicyService, PermissivePolicyService } from '../src/index.js';

describe('Policy Package', () => {
    it('should export getDefaultPolicyService', () => {
        expect(getDefaultPolicyService).toBeDefined();
    });

    it('should export PermissivePolicyService', () => {
        expect(PermissivePolicyService).toBeDefined();
    });
});
