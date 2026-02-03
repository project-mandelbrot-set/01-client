import { describe, it, expect } from 'vitest';
import { createSession } from '@mset/session';
import { capGrant, envGrant } from '@mset/grants';
import {
    prodAuth,
    productionEnv,
    isProductionSession,
    hasProdAuthorization,
    canExecute,
    authorizeProd,
    markAsProduction,
} from '../src/index.js';

/**
 * Helper to create a session with specific grants using the claim+fork pattern.
 * This is the correct way to create sessions with grants in the mset architecture.
 */
async function claimAndFork<G>(session: ReturnType<typeof createSession>, grant: G) {
    const claim = await session.claim(grant as Parameters<typeof session.claim>[0]);
    return session.fork({ add: [claim] }) as any;
}

describe('prod-guard helpers', () => {
    describe('grant factories', () => {
        it('productionEnv() creates EnvGrant<production>', () => {
            const grant = productionEnv();
            const env = (grant as Record<symbol, string>)[Symbol.for('__env')];
            expect(env).toBe('production');
        });

        it('prodAuth() creates CapGrant<prod-authorized>', () => {
            const grant = prodAuth();
            const cap = (grant as Record<symbol, string>)[Symbol.for('__cap')];
            expect(cap).toBe('prod-authorized');
        });
    });

    describe('session checks', () => {
        it('isProductionSession() returns false for non-production', () => {
            const session = createSession();
            expect(isProductionSession(session)).toBe(false);
        });

        it('isProductionSession() returns true for production', async () => {
            const session = createSession();
            const prodSession = await claimAndFork(session, envGrant('production'));
            expect(isProductionSession(prodSession)).toBe(true);
        });

        it('hasProdAuthorization() returns false without auth', () => {
            const session = createSession();
            expect(hasProdAuthorization(session)).toBe(false);
        });

        it('hasProdAuthorization() returns true with auth', async () => {
            const session = createSession();
            const authed = await claimAndFork(session, prodAuth());
            expect(hasProdAuthorization(authed)).toBe(true);
        });
    });

    describe('canExecute()', () => {
        it('returns false without execute capability', () => {
            const session = createSession();
            expect(canExecute(session)).toBe(false);
        });

        it('returns true with execute on non-production', async () => {
            const session = createSession();
            const execSession = await claimAndFork(session, capGrant('execute'));
            expect(canExecute(execSession)).toBe(true);
        });

        it('returns false with execute on production but NO prod-auth', async () => {
            const session = createSession();
            // Add production env
            const prodSession = await claimAndFork(session, envGrant('production'));
            // Add execute capability
            const execSession = await claimAndFork(prodSession, capGrant('execute'));

            // On production with execute but NO prod-auth = cannot execute
            expect(canExecute(execSession)).toBe(false);
        });

        it('returns true with execute on production WITH prod-auth', async () => {
            const session = createSession();
            // Add production env
            const prodSession = await claimAndFork(session, envGrant('production'));
            // Add prod authorization
            const authed = await claimAndFork(prodSession, prodAuth());
            // Add execute capability
            const execSession = await claimAndFork(authed, capGrant('execute'));

            // On production with execute AND prod-auth = can execute
            expect(canExecute(execSession)).toBe(true);
        });

        it('order of grants does not matter', async () => {
            const session = createSession();

            // Different order: execute, then prod, then auth
            const exec1 = await claimAndFork(session, capGrant('execute'));
            const prod1 = await claimAndFork(exec1, envGrant('production'));
            const auth1 = await claimAndFork(prod1, prodAuth());
            expect(canExecute(auth1)).toBe(true);

            // Another order: auth first, then execute, then prod
            const auth2 = await claimAndFork(session, prodAuth());
            const exec2 = await claimAndFork(auth2, capGrant('execute'));
            const prod2 = await claimAndFork(exec2, envGrant('production'));
            expect(canExecute(prod2)).toBe(true);
        });
    });

    describe('authorization ceremonies', () => {
        it('authorizeProd() adds prod-auth grant', async () => {
            const session = createSession();
            const authed = await authorizeProd(session);
            expect(hasProdAuthorization(authed)).toBe(true);
        });

        it('markAsProduction() adds production env grant', async () => {
            const session = createSession();
            const prod = await markAsProduction(session);
            expect(isProductionSession(prod)).toBe(true);
        });
    });
});

describe('double elevation flow', () => {
    it('production requires double elevation (the pit of success)', async () => {
        // Developer enters a production server
        const session = createSession();
        const prodServer = await markAsProduction(session);

        // First attempt: try to get execute directly
        const withExec = await claimAndFork(prodServer, capGrant('execute'));

        // Runtime check shows they CANNOT execute
        expect(canExecute(withExec)).toBe(false);
        // ^ This is the "pit of success" - even with execute, production blocks them

        // Second attempt: authorize prod first, THEN get execute
        const withAuth = await authorizeProd(prodServer);
        const fullyAuthed = await claimAndFork(withAuth, capGrant('execute'));

        // NOW they can execute
        expect(canExecute(fullyAuthed)).toBe(true);
    });

    it('non-production only needs single elevation', async () => {
        const session = createSession();
        const devServer = await claimAndFork(session, capGrant('execute'));

        // Single elevation is sufficient for non-production
        expect(canExecute(devServer)).toBe(true);
    });
});
