/**
 * ESLint Rule: no-direct-chain-core-import
 * 
 * Warns when importing directly from chain-core.ts or chain-builder.ts
 * outside of approved locations.
 * 
 * Purpose: Guide developers to use providers instead of modifying core.
 */

import type { Rule } from 'eslint';

const APPROVED_IMPORTERS = [
    // Core module files can import each other
    'core/index.ts',
    'core/chain-core.ts',
    'core/chain-state.ts',
    'core/navigation.ts',
    'core/types.ts',
    // Re-exports are allowed
    'index.ts',
    // Tests are allowed
    '.test.ts',
    '.spec.ts',
];

const RESTRICTED_PATHS = [
    './chain-builder',
    '../chain-builder',
    './core/chain-core',
    '../core/chain-core',
    './core/navigation',
    '../core/navigation',
];

export const noDirectChainCoreImport: Rule.RuleModule = {
    meta: {
        type: 'suggestion',
        docs: {
            description: 'Disallow direct imports from chain-core to encourage provider pattern',
            recommended: false,
        },
        messages: {
            noDirectImport:
                'Direct import from "{{source}}" is discouraged.\n\n' +
                'To add functionality to the chain, create a Provider using:\n' +
                '  pnpm mset:scaffold provider MyFeature\n\n' +
                'Then use: .use(MyFeatureProvider).myMethod()\n\n' +
                'See docs/architecture-audit.md for the design.',
        },
        schema: [],
    },

    create(context) {
        const filename = context.filename || context.getFilename();

        return {
            ImportDeclaration(node) {
                const source = node.source.value as string;

                // Check if this is a restricted import
                const isRestricted = RESTRICTED_PATHS.some(path =>
                    source === path ||
                    source.startsWith(path + '.') ||
                    source.startsWith(path + '/')
                );

                if (!isRestricted) {
                    return;
                }

                // Check if importer is approved
                const isApproved = APPROVED_IMPORTERS.some(approved =>
                    filename.endsWith(approved) ||
                    filename.includes(approved.replace('.ts', ''))
                );

                if (isApproved) {
                    return;
                }

                context.report({
                    node,
                    messageId: 'noDirectImport',
                    data: { source },
                });
            },
        };
    },
};
