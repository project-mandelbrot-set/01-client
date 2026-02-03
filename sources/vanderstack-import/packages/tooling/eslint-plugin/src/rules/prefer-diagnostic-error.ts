/**
 * Rule: prefer-diagnostic-error
 * 
 * Ensures developers use AgentDiagnosticError instead of plain Error throws.
 * This helps AI agents get rich context when errors occur.
 * 
 * ❌ Bad:
 * throw new Error('Something failed');
 * 
 * ✅ Good:
 * throw new AgentDiagnosticError('Something failed', {
 *     operation: 'doSomething',
 *     attempted: ['step1', 'step2'],
 *     suggestions: ['Try this instead'],
 * });
 * 
 * ✅ Also good:
 * throw errors.connection('host');  // Using the factory
 */

import type { Rule } from 'eslint';

export const preferDiagnosticError: Rule.RuleModule = {
    meta: {
        type: 'suggestion',
        docs: {
            description: 'Prefer AgentDiagnosticError over plain Error for better agent diagnostics',
            recommended: true,
        },
        fixable: undefined, // Not auto-fixable - needs human input for suggestions
        messages: {
            useDiagnosticError:
                'Use AgentDiagnosticError instead of Error for better agent diagnostics. ' +
                'Import from @mset/agent-errors and provide operation, attempted, and suggestions fields. ' +
                'Or use errors.* factory methods for common patterns.',
        },
        schema: [], // No options
    },

    create(context) {
        // Track if AgentDiagnosticError or errors factory is imported
        let hasAgentErrorImport = false;
        let hasErrorsFactoryImport = false;

        return {
            // Check imports to see if they're using the right error types
            ImportDeclaration(node) {
                if (node.source.value === '@mset/agent-errors') {
                    for (const specifier of node.specifiers) {
                        if (specifier.type === 'ImportSpecifier') {
                            if (specifier.imported.type === 'Identifier') {
                                if (specifier.imported.name === 'AgentDiagnosticError') {
                                    hasAgentErrorImport = true;
                                }
                                if (specifier.imported.name === 'errors') {
                                    hasErrorsFactoryImport = true;
                                }
                            }
                        }
                    }
                }
            },

            // Check throw statements
            ThrowStatement(node) {
                // Only report if it's throwing a new Error()
                if (node.argument?.type === 'NewExpression') {
                    const callee = node.argument.callee;

                    if (callee.type === 'Identifier' && callee.name === 'Error') {
                        // Throwing plain Error - report it
                        context.report({
                            node,
                            messageId: 'useDiagnosticError',
                        });
                    }
                }
            },
        };
    },
};
