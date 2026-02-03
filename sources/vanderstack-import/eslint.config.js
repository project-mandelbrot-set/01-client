import typescript from '@typescript-eslint/eslint-plugin';
import parser from '@typescript-eslint/parser';
import msetPlugin from './packages/tooling/eslint-plugin/dist/index.js';

export default [
    {
        ignores: ['**/dist/**', '**/node_modules/**', '**/coverage/**'],
    },
    {
        files: ['**/*.ts'],
        languageOptions: {
            parser,
            parserOptions: {
                ecmaVersion: 2022,
                sourceType: 'module',
            },
        },
        plugins: {
            '@typescript-eslint': typescript,
            '@mset': msetPlugin,
        },
        rules: {
            '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
            '@typescript-eslint/no-explicit-any': 'warn',
            '@typescript-eslint/explicit-function-return-type': 'off',
            'no-console': 'off',
            // Pit of Success rules - nudge toward better patterns
            '@mset/prefer-diagnostic-error': 'warn',
            '@mset/prefer-telemetry': ['warn', { allowInTests: true }],
        },
    },
    {
        // Provider packages should use @mset/contrib or @mset/contrib-core, not direct core imports
        files: ['packages/providers/provider-*/src/**/*.ts'],
        ignores: ['packages/core/provider-core/**/*.ts'],
        rules: {
            'no-restricted-imports': ['error', {
                patterns: [
                    {
                        group: ['@mset/grants'],
                        message: 'Import from @mset/contrib instead. See packages/providers/contrib/README.md.'
                    },
                    {
                        group: ['@mset/types'],
                        message: 'Import from @mset/contrib instead. See packages/providers/contrib/README.md.'
                    },
                    {
                        group: ['@mset/executor'],
                        message: 'Import from @mset/contrib or @mset/contrib-core instead.'
                    },
                    {
                        group: ['@mset/context', '@mset/context/*'],
                        message: 'Import from @mset/contrib-core instead. See packages/providers/contrib-core/README.md.'
                    },
                    {
                        group: ['@mset/spawn'],
                        message: 'Import spawnWith from @mset/contrib-core instead.'
                    },
                    {
                        group: ['@mset/secrets'],
                        message: 'Import from @mset/contrib-core instead.'
                    },
                    {
                        group: ['@mset/topology'],
                        message: 'Import from @mset/contrib-core instead.'
                    },
                    {
                        group: ['@mset/audit'],
                        message: 'Import from @mset/contrib-core instead.'
                    },
                ],
            }],
        },
    },
    {
        // Client-phoenix providers: Architecture guardrails
        // These rules enforce the Firewall pattern and proper encapsulation
        files: ['packages/client/client-phoenix/src/providers/**/*.ts'],
        ignores: ['**/*.test.ts', '**/*.spec.ts'],
        rules: {
            '@mset/no-context-internals': 'warn',
            '@mset/require-split-api': 'warn',
            '@mset/prefer-validated-claim': 'warn',
            '@mset/no-reimplementation': 'warn',
            '@mset/no-unsafe-type-assertion': 'warn',
            '@mset/no-direct-spawn': 'warn',
        },
    },
];

