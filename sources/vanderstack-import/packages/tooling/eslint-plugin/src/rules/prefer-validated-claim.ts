/**
 * ESLint Rule: prefer-validated-claim
 * 
 * Ensures that fork({ add: [...] }) calls use ValidatedClaim from @mset/grants
 * instead of raw grants.
 * 
 * ValidatedClaim provides:
 * - Source tracking (who created the claim)
 * - Audit trail integration
 * - Type-safe grant accumulation
 * 
 * @see docs/architecture/grant-enforcement.md#validated-claims
 */

import type { Rule } from 'eslint';

export const preferValidatedClaim: Rule.RuleModule = {
    meta: {
        type: 'suggestion',
        docs: {
            description: 'Ensure fork() calls use ValidatedClaim instead of raw grants',
            recommended: true,
        },
        messages: {
            preferValidatedClaim:
                'Use createValidatedClaim() when passing grants to fork().\n\n' +
                'Instead of:\n' +
                '  fork({ add: [topoGrant(\'host\')] }); // ❌\n\n' +
                'Use:\n' +
                '  fork({ add: [createValidatedClaim(topoGrant(\'host\'), \'extension\', \'ProviderName\')] }); // ✅\n\n' +
                'This ensures auditability and claim source tracking.\n' +
                'See docs/architecture/grant-enforcement.md#validated-claims',

            missingSource:
                'createValidatedClaim() should include source and provider name.\n\n' +
                'Use:\n' +
                '  createValidatedClaim(grant, \'extension\', \'YourProviderName\')\n\n' +
                'Sources: \'extension\', \'user\', \'chain\', \'runtime\'',
        },
        schema: [],
    },

    create(context) {
        const filename = context.filename || context.getFilename();

        // Skip test files and core packages (they may have special requirements)
        if (filename.includes('.test.') || filename.includes('.spec.')) {
            return {};
        }

        // Track if createValidatedClaim is imported
        let hasValidatedClaimImport = false;

        return {
            // Check for import of createValidatedClaim
            ImportDeclaration(node) {
                const source = node.source.value as string;
                if (source === '@mset/grants' || source.startsWith('@mset/grants/')) {
                    for (const specifier of node.specifiers) {
                        if (
                            specifier.type === 'ImportSpecifier' &&
                            specifier.imported.type === 'Identifier' &&
                            specifier.imported.name === 'createValidatedClaim'
                        ) {
                            hasValidatedClaimImport = true;
                        }
                    }
                }
            },

            // Check fork() calls with { add: [...] }
            CallExpression(node) {
                // Look for fork({ add: [...] }) pattern
                if (!isForkCall(node)) {
                    return;
                }

                // Get the options argument
                const optionsArg = node.arguments[0];
                if (optionsArg?.type !== 'ObjectExpression') {
                    return;
                }

                // Find the 'add' property
                const addProperty = optionsArg.properties.find(
                    (prop: any) =>
                        prop.type === 'Property' &&
                        prop.key?.type === 'Identifier' &&
                        prop.key?.name === 'add'
                );

                if (!addProperty) {
                    return;
                }

                // Check if add is an array
                const addValue = (addProperty as any).value;
                if (addValue.type !== 'ArrayExpression') {
                    return;
                }

                // Check each element in the array
                for (const element of addValue.elements) {
                    if (!element) continue;

                    // Check if element is already a createValidatedClaim call
                    if (isValidatedClaimCall(element)) {
                        // Good! Check if it has proper arguments
                        if (element.type === 'CallExpression' && element.arguments.length < 3) {
                            context.report({
                                node: element,
                                messageId: 'missingSource',
                            });
                        }
                        continue;
                    }

                    // Check if element is a raw grant (topoGrant, secGrant, capGrant, etc.)
                    if (isRawGrantCall(element)) {
                        context.report({
                            node: element,
                            messageId: 'preferValidatedClaim',
                        });
                    }
                }
            },
        };
    },
};

/**
 * Check if a node is a fork() call.
 */
function isForkCall(node: Rule.Node): boolean {
    if (node.type !== 'CallExpression') return false;

    const callee = node.callee;

    // Direct fork() call
    if (callee.type === 'Identifier' && callee.name === 'fork') {
        return true;
    }

    // Member expression: kernel.fork(), session.fork(), this.fork()
    if (
        callee.type === 'MemberExpression' &&
        callee.property.type === 'Identifier' &&
        callee.property.name === 'fork'
    ) {
        return true;
    }

    return false;
}

/**
 * Check if a node is a createValidatedClaim() call.
 */
function isValidatedClaimCall(node: Rule.Node): boolean {
    if (node.type !== 'CallExpression') return false;

    const callee = node.callee;

    if (callee.type === 'Identifier' && callee.name === 'createValidatedClaim') {
        return true;
    }

    return false;
}

/**
 * Check if a node is a raw grant factory call (topoGrant, secGrant, etc.).
 */
function isRawGrantCall(node: Rule.Node): boolean {
    if (node.type !== 'CallExpression') return false;

    const callee = node.callee;

    if (callee.type === 'Identifier') {
        const grantFactories = [
            'topoGrant',
            'secGrant',
            'capGrant',
            'platGrant',
            'stateGrant',
            'resourceGrant',
            'envGrant',
            'netGrant',
        ];
        return grantFactories.includes(callee.name);
    }

    return false;
}
