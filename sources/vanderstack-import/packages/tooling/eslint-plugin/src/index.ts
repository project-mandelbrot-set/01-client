/**
 * @mset/eslint-plugin
 * 
 * ESLint plugin with rules that help developers fall into the Pit of Success.
 * 
 * Rules:
 * - prefer-diagnostic-error: Prefer AgentDiagnosticError over plain throw
 * - prefer-telemetry: Prefer observability system over console.log
 * - no-direct-chain-core-import: Encourage provider pattern over chain modification
 * - no-context-internals: Prevent client providers from accessing context internals
 * - require-split-api: Ensure provider APIs use Gated<> for grant-dependent methods
 * - prefer-validated-claim: Ensure fork() uses ValidatedClaim for auditability
 * - no-reimplementation: Detect reimplementation of core package patterns
 * - no-unsafe-type-assertion: Warn on as any / as unknown type casts
 * - no-direct-fork: Prevent client providers from calling fork() directly
 * - require-descriptive-lint-messages: Meta-rule to enforce quality lint messages
 */

import { preferDiagnosticError } from './rules/prefer-diagnostic-error.js';
import { preferTelemetry } from './rules/prefer-telemetry.js';
import { noDirectChainCoreImport } from './rules/no-direct-chain-core-import.js';
import { noSessionInternals } from './rules/no-session-internals.js';
import { requireSplitApi } from './rules/require-split-api.js';
import { preferValidatedClaim } from './rules/prefer-validated-claim.js';
import { noReimplementation } from './rules/no-reimplementation.js';
import { noUnsafeTypeAssertion } from './rules/no-unsafe-type-assertion.js';
import { noDirectFork } from './rules/no-direct-fork.js';
import { requireDescriptiveLintMessages } from './rules/require-descriptive-lint-messages.js';

export const rules = {
    'prefer-diagnostic-error': preferDiagnosticError,
    'prefer-telemetry': preferTelemetry,
    'no-direct-chain-core-import': noDirectChainCoreImport,
    'no-session-internals': noSessionInternals,
    'require-split-api': requireSplitApi,
    'prefer-validated-claim': preferValidatedClaim,
    'no-reimplementation': noReimplementation,
    'no-unsafe-type-assertion': noUnsafeTypeAssertion,
    'no-direct-fork': noDirectFork,
    'require-descriptive-lint-messages': requireDescriptiveLintMessages,
};

export const configs = {
    recommended: {
        plugins: ['@mset'],
        rules: {
            '@mset/prefer-diagnostic-error': 'warn',
            '@mset/prefer-telemetry': 'warn',
            '@mset/no-direct-chain-core-import': 'warn',
        },
    },
    architecture: {
        plugins: ['@mset'],
        rules: {
            '@mset/no-session-internals': 'warn',
            '@mset/require-split-api': 'warn',
            '@mset/prefer-validated-claim': 'warn',
            '@mset/no-reimplementation': 'warn',
            '@mset/no-unsafe-type-assertion': 'warn',
            '@mset/no-direct-fork': 'warn',
        },
    },
    /**
     * Maintainer config - for those working on the eslint-plugin itself.
     * Enforces quality standards on lint rule messages (Boy Scout Rule).
     */
    maintainer: {
        plugins: ['@mset'],
        rules: {
            '@mset/require-descriptive-lint-messages': 'warn',
        },
    },
};

// Default export for ESLint flat config
export default {
    rules,
    configs,
};
