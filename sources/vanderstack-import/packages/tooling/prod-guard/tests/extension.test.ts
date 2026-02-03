import { describe, it, expect, vi } from 'vitest';
import { createSession } from '@mset/session';
import { capGrant, envGrant } from '@mset/grants';
import { createProdGuard, prodAuth, markAsProduction, authorizeProd } from '../src/index.js';

/**
 * Helper to create a session with specific grants using the claim+fork pattern.
 */
async function claimAndFork<G>(session: ReturnType<typeof createSession>, grant: G) {
    const claim = await session.claim(grant as Parameters<typeof session.claim>[0]);
    return session.fork({ add: [claim] }) as any;
}

describe('ProdGuardExtension', () => {
    it('should allow usage in non-production environment', () => {
        const extension = createProdGuard();
        const session = createSession().extend(extension);

        // Should not throw
        expect(() => {
            extension.beforeUse?.('MockProvider', session);
        }).not.toThrow();
    });

    it('should block usage in production without auth', async () => {
        const extension = createProdGuard();
        const session = createSession().extend(extension);

        // Add production marker using claim+fork pattern
        const prodSession = await claimAndFork(session, envGrant('production'));
        const prodSessionWithExt = prodSession.extend(extension);

        expect(() => {
            extension.beforeUse?.('MockProvider', prodSessionWithExt);
        }).toThrow(/Production authorization required/);
    });

    it('should allow usage in production with auth', async () => {
        const extension = createProdGuard();
        const session = createSession().extend(extension);

        // Add production marker using helper (returns Session now)
        const prodSession = await markAsProduction(session);
        // Add auth using helper
        const authedSession = await authorizeProd(prodSession);
        const finalSession = authedSession.extend(extension);

        expect(() => {
            extension.beforeUse?.('MockProvider', finalSession);
        }).not.toThrow();
    });

    it('should respect restrictedProviders option', async () => {
        const extension = createProdGuard({
            restrictedProviders: ['DangerousProvider']
        });
        const session = createSession().extend(extension);

        const prodSession = await claimAndFork(session, envGrant('production'));
        const prodSessionWithExt = prodSession.extend(extension);

        // Safe provider should be allowed (not in restricted list)
        expect(() => {
            extension.beforeUse?.('SafeProvider', prodSessionWithExt);
        }).not.toThrow();

        // Dangerous provider should be blocked (in restricted list)
        expect(() => {
            extension.beforeUse?.('DangerousProvider', prodSessionWithExt);
        }).toThrow(/Production authorization required/);
    });

    it('should warn instead of throw if warnOnly is true', async () => {
        const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => { });

        const extension = createProdGuard({
            warnOnly: true
        });
        const session = createSession().extend(extension);

        const prodSession = await claimAndFork(session, envGrant('production'));
        const prodSessionWithExt = prodSession.extend(extension);

        expect(() => {
            extension.beforeUse?.('MockProvider', prodSessionWithExt);
        }).not.toThrow();

        expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('Production authorization required'));
        consoleSpy.mockRestore();
    });
});
