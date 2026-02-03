/**
 * @mset/preflight - Fast preflight validation
 * 
 * Validate secrets, files, and conditions before execution.
 * Fail fast with rich error reporting.
 * 
 * @example
 * import { preflight, secretExists, fileReadable } from '@mset/preflight';
 * 
 * const result = await preflight()
 *     .check('SSH key', secretExists(process.env.SSH_KEY))
 *     .check('Config', fileReadable('~/.ssh/config'))
 *     .run();
 * 
 * if (!result.ok) {
 *     console.error('Failed:', result.failed);
 * }
 */

// Builder
export { PreflightBuilder, preflight } from './builder.js';

// Types
export type {
    CheckResult,
    PreflightResult,
    ValidatorFn,
    CheckDefinition,
} from './types.js';

// Validators
export {
    // Secret validators
    secretExists,
    secretValid,
    // File validators
    fileExists,
    fileReadable,
    // Environment validators
    envEquals,
    envSet,
    // Command validators
    commandAvailable,
    // Custom
    custom,
} from './validators.js';
