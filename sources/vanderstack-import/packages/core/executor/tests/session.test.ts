/**
 * Tests for session middleware
 */

import { describe, it, expect } from 'vitest';
import { wrapWithSession, escapeForShell } from '../src/real/middleware/session.js';

describe('session middleware', () => {
    describe('escapeForShell', () => {
        it('should escape single quotes', () => {
            expect(escapeForShell("it's")).toBe("it'\\''s");
        });

        it('should handle multiple single quotes', () => {
            expect(escapeForShell("it's a 'test'")).toBe("it'\\''s a '\\''test'\\''");
        });

        it('should not escape other characters', () => {
            expect(escapeForShell('hello world')).toBe('hello world');
            expect(escapeForShell('$var')).toBe('$var');
            expect(escapeForShell('"quoted"')).toBe('"quoted"');
        });
    });

    describe('wrapWithSession', () => {
        it('should return command unchanged when no session state', () => {
            expect(wrapWithSession('echo hello', {})).toBe('echo hello');
        });

        it('should prepend cd when cwd is set', () => {
            const result = wrapWithSession('npm start', { cwd: '/app' });
            expect(result).toBe("cd '/app' && npm start");
        });

        it('should prepend exports when env is set', () => {
            const result = wrapWithSession('npm start', {
                env: { NODE_ENV: 'production' }
            });
            expect(result).toBe("export NODE_ENV='production' && npm start");
        });

        it('should handle both cwd and env', () => {
            const result = wrapWithSession('npm start', {
                cwd: '/app',
                env: { NODE_ENV: 'production' }
            });
            expect(result).toBe("export NODE_ENV='production' && cd '/app' && npm start");
        });

        it('should handle multiple env vars', () => {
            const result = wrapWithSession('npm start', {
                env: {
                    NODE_ENV: 'production',
                    DEBUG: '1'
                }
            });
            expect(result).toContain("export NODE_ENV='production'");
            expect(result).toContain("export DEBUG='1'");
            expect(result).toContain('&& npm start');
        });

        it('should escape single quotes in env values', () => {
            const result = wrapWithSession('echo $MSG', {
                env: { MSG: "it's a test" }
            });
            expect(result).toBe("export MSG='it'\\''s a test' && echo $MSG");
        });
    });
});
