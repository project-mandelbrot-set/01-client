/**
 * Standard Profiles Tests
 * 
 * Tests for pre-defined provider profiles.
 */

import { describe, it, expect } from 'vitest';
import {
    createKernel,
    MinimalProfile,
    DevProfile,
    ProdProfile,
    NavigationProfile,
    ProfileService,
} from '../src/kernel/index.js';

describe('Standard Profiles', () => {
    describe('MinimalProfile', () => {
        it('should be importable from kernel', () => {
            expect(MinimalProfile).toBeDefined();
            expect(Array.isArray(MinimalProfile)).toBe(true);
        });

        it('should contain 3 core providers', () => {
            expect(MinimalProfile.length).toBe(3);
        });

        it('should be usable with a bare kernel', () => {
            const kernel = createKernel().use(ProfileService);
            const enhanced = kernel.useProfile(MinimalProfile);

            expect(enhanced.getSession).toBeDefined();
            expect(enhanced.claim).toBeDefined();
            // useProfile is from ProfileService which is in MinimalProfile
            // but useProfile returns merged APIs which doesn't include itself in loop
        });
    });

    describe('DevProfile', () => {
        it('should be importable from kernel', () => {
            expect(DevProfile).toBeDefined();
            expect(Array.isArray(DevProfile)).toBe(true);
        });

        it('should contain 6 dev providers', () => {
            expect(DevProfile.length).toBe(6);
        });

        it('should be usable with a bare kernel', () => {
            const kernel = createKernel().use(ProfileService);
            const enhanced = kernel.useProfile(DevProfile);

            // Core
            expect(enhanced.getSession).toBeDefined();
            expect(enhanced.claim).toBeDefined();

            // Exec
            expect(enhanced.exec).toBeDefined();

            // Navigation
            expect(enhanced.ssh).toBeDefined();
        });
    });

    describe('ProdProfile', () => {
        it('should be importable from kernel', () => {
            expect(ProdProfile).toBeDefined();
            expect(Array.isArray(ProdProfile)).toBe(true);
        });

        it('should contain 7 prod providers including audit', () => {
            expect(ProdProfile.length).toBe(7);
        });

        it('should be usable with a bare kernel', () => {
            const kernel = createKernel().use(ProfileService);
            const enhanced = kernel.useProfile(ProdProfile);

            // Core
            expect(enhanced.getSession).toBeDefined();
            expect(enhanced.claim).toBeDefined();

            // Exec
            expect(enhanced.exec).toBeDefined();

            // Navigation
            expect(enhanced.ssh).toBeDefined();

            // Note: AuditService is included, getAuditTrail available
        });
    });

    describe('NavigationProfile', () => {
        it('should be importable from kernel', () => {
            expect(NavigationProfile).toBeDefined();
            expect(Array.isArray(NavigationProfile)).toBe(true);
        });

        it('should contain 2 navigation providers', () => {
            expect(NavigationProfile.length).toBe(2);
        });

        it('should be usable for re-attaching providers', () => {
            const kernel = createKernel().use(ProfileService);
            const enhanced = kernel.useProfile(NavigationProfile);

            expect(enhanced.ssh).toBeDefined();
            expect(enhanced.exec).toBeDefined();
        });
    });
});
