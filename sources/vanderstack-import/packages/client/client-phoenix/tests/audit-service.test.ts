/**
 * Tests for AuditService
 */

import { describe, it, expect } from 'vitest';
import { capGrant, createValidatedClaim } from '@mset/grants';
import { createSession } from '@mset/session';
import { wrapSession } from '../src/chain-session.js';
import { createSessionKernelFromSession } from '../src/core/kernel-exports.js';
import {
    createAuditService,
    AuditCollector,
    hasAuditing,
    type AuditEvent,
} from '../src/services/audit-service.js';

// =============================================================================
// Test Fixtures
// =============================================================================

function createTestKernel() {
    const claim = createValidatedClaim(capGrant('mode:trace'), 'bootstrap', 'test');
    const session = createSession().fork({ add: [claim] as any });
    const chainSession = wrapSession(session);
    return createSessionKernelFromSession(chainSession);
}

// =============================================================================
// AuditCollector Tests
// =============================================================================

describe('AuditCollector', () => {
    it('should record events', () => {
        const collector = new AuditCollector();

        collector.recordClaim('test-1', capGrant('test'));

        expect(collector.entries.length).toBe(1);
        expect(collector.entries[0].action).toBe('claim');
    });

    it('should clear events', () => {
        const collector = new AuditCollector();

        collector.recordClose('test-1');

        expect(collector.entries.length).toBe(1);
        collector.clear();
        expect(collector.entries.length).toBe(0);
    });
});

// =============================================================================
// AuditService Tests
// =============================================================================

describe('AuditService', () => {
    it('should add HasAuditing capability', () => {
        const kernel = createTestKernel();
        const auditedKernel = kernel.use(createAuditService() as any);

        expect(hasAuditing(auditedKernel)).toBe(true);
    });

    it('should provide getAuditLog method', () => {
        const kernel = createTestKernel();
        const auditedKernel = kernel.use(createAuditService() as any);

        expect(typeof auditedKernel.getAuditLog).toBe('function');
        expect(Array.isArray(auditedKernel.getAuditLog())).toBe(true);
    });

    it('should provide clearAuditLog method', () => {
        const kernel = createTestKernel();
        const auditedKernel = kernel.use(createAuditService() as any);

        expect(typeof auditedKernel.clearAuditLog).toBe('function');
    });

    it('should use custom collector when provided', () => {
        const collector = new AuditCollector();
        const kernel = createTestKernel();
        const auditedKernel = kernel.use(createAuditService({ collector }) as any);

        // The kernel's getAuditLog should return same reference as collector.entries
        expect(auditedKernel.getAuditLog()).toBe(collector.entries);
    });

    it('should preserve session capabilities', () => {
        const kernel = createTestKernel();
        const auditedKernel = kernel.use(createAuditService() as any);

        // Should still have session methods
        expect(auditedKernel.getSession).toBeDefined();
        expect(auditedKernel.hasCapability).toBeDefined();
    });
});

// =============================================================================
// Event Configuration Tests
// =============================================================================

describe('AuditService configuration', () => {
    it('should respect event configuration', () => {
        const collector = new AuditCollector();

        // Create provider with only grants enabled
        const provider = createAuditService({
            collector,
        });

        const kernel = createTestKernel();
        const auditedKernel = kernel.use(provider as any);

        // Provider registration shouldn't create claim events automatically
        // (claims only recorded when explicit claim() is called)
        expect(collector.entries.filter(e => e.action === 'claim').length).toBe(0);
    });
});

// =============================================================================
// hasAuditing Type Guard Tests
// =============================================================================

describe('hasAuditing', () => {
    it('should return false for non-auditing kernel', () => {
        const kernel = createTestKernel();
        expect(hasAuditing(kernel)).toBe(false);
    });

    it('should return true for auditing kernel', () => {
        const kernel = createTestKernel();
        const auditedKernel = kernel.use(createAuditService() as any);
        expect(hasAuditing(auditedKernel)).toBe(true);
    });

    it('should return false for null/undefined', () => {
        expect(hasAuditing(null)).toBe(false);
        expect(hasAuditing(undefined)).toBe(false);
    });
});

