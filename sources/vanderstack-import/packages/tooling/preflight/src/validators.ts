/**
 * Built-in Validators
 * 
 * Common validation checks for secrets, files, and environment.
 */

import { access, constants } from 'fs/promises';
import { homedir } from 'os';
import { exec } from 'child_process';
import { promisify } from 'util';
import type { ValidatorFn } from './types.js';

const execAsync = promisify(exec);

// =============================================================================
// Secret Validators
// =============================================================================

/**
 * Check that a secret value exists (is truthy)
 */
export function secretExists(value: string | undefined): ValidatorFn {
    return () => {
        if (!value || value.trim() === '') {
            return 'Secret is not set or empty';
        }
        return true;
    };
}

/**
 * Check that a secret value matches a custom validator
 */
export function secretValid(
    value: string | undefined,
    validator: (v: string) => boolean | string
): ValidatorFn {
    return () => {
        if (!value) {
            return 'Secret is not set';
        }
        const result = validator(value);
        if (result === true) {
            return true;
        }
        return typeof result === 'string' ? result : 'Secret validation failed';
    };
}

// =============================================================================
// File Validators
// =============================================================================

function expandPath(path: string): string {
    if (path.startsWith('~')) {
        return path.replace('~', homedir());
    }
    return path;
}

/**
 * Check that a file exists
 */
export function fileExists(path: string): ValidatorFn {
    return async () => {
        try {
            await access(expandPath(path), constants.F_OK);
            return true;
        } catch {
            return 'File not found: ' + path;
        }
    };
}

/**
 * Check that a file is readable
 */
export function fileReadable(path: string): ValidatorFn {
    return async () => {
        try {
            await access(expandPath(path), constants.R_OK);
            return true;
        } catch {
            return 'File not readable: ' + path;
        }
    };
}

// =============================================================================
// Environment Validators
// =============================================================================

/**
 * Check that an environment variable equals a specific value
 */
export function envEquals(key: string, expected: string): ValidatorFn {
    return () => {
        const actual = process.env[key];
        if (actual === expected) {
            return true;
        }
        const actualStr = actual ?? '(not set)';
        return 'Expected ' + key + '=' + expected + ', got ' + actualStr;
    };
}

/**
 * Check that an environment variable is set
 */
export function envSet(key: string): ValidatorFn {
    return () => {
        if (process.env[key]) {
            return true;
        }
        return 'Environment variable ' + key + ' is not set';
    };
}

// =============================================================================
// Command Validators
// =============================================================================

/**
 * Check that a command is available in PATH
 */
export function commandAvailable(command: string): ValidatorFn {
    return async () => {
        try {
            const isWindows = process.platform === 'win32';
            const checkCmd = isWindows ? 'where ' + command : 'which ' + command;
            await execAsync(checkCmd);
            return true;
        } catch {
            return 'Command not found: ' + command;
        }
    };
}

// =============================================================================
// Custom Validators
// =============================================================================

/**
 * Create a custom validator from a function
 */
export function custom(fn: () => boolean | string | Promise<boolean | string>): ValidatorFn {
    return fn;
}
