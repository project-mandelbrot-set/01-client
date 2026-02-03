/**
 * ESLint Rule: no-unsafe-type-assertion
 * 
 * Warns when using `as any` or `as unknown` type assertions.
 * These assertions bypass TypeScript's type system and can hide
 * architectural violations like the Firewall breach in SecretSource.
 * 
 * This is an audited codebase - find proper design patterns instead
 * of type-casting away the safety checks.
 * 
 * @see docs/architecture/system-design.md#type-safety
 */

import type { Rule } from 'eslint';

export const noUnsafeTypeAssertion: Rule.RuleModule = {
    meta: {
        type: 'suggestion',
        docs: {
            description: 'Disallow unsafe type assertions (as any, as unknown)',
            recommended: true,
        },
        messages: {
            noAsAny:
                'Avoid using `as any` type assertion.\n\n' +
                'This bypasses TypeScript\'s type system and can hide architectural violations.\n\n' +
                'Consider:\n' +
                '  - Using proper generic types\n' +
                '  - Creating a type-safe wrapper function\n' +
                '  - Using type guards for narrowing\n\n' +
                'If unavoidable, add a comment explaining why: // CAST: <reason>',

            noAsUnknown:
                'Avoid using `as unknown` type assertion.\n\n' +
                'This is often used as a stepping stone to `as any` or to force incompatible types.\n\n' +
                'Consider:\n' +
                '  - Using proper generic type parameters\n' +
                '  - Creating a branded type with proper conversion\n' +
                '  - Refactoring to avoid the type mismatch\n\n' +
                'If unavoidable, add a comment explaining why: // CAST: <reason>',
        },
        schema: [
            {
                type: 'object',
                properties: {
                    allowWithComment: {
                        type: 'boolean',
                        description: 'Allow type assertions when preceded by a // CAST: comment',
                        default: true,
                    },
                },
                additionalProperties: false,
            },
        ],
    },

    create(context) {
        const filename = context.filename || context.getFilename();
        const options = context.options[0] || {};
        const allowWithComment = options.allowWithComment !== false;

        // Skip test files
        if (filename.includes('.test.') || filename.includes('.spec.')) {
            return {};
        }

        return {
            TSAsExpression(node: any) {
                const typeAnnotation = node.typeAnnotation;

                if (!typeAnnotation) return;

                // Check for `as any`
                if (typeAnnotation.type === 'TSAnyKeyword') {
                    if (allowWithComment && hasCastComment(context, node)) {
                        return;
                    }
                    context.report({
                        node,
                        messageId: 'noAsAny',
                    });
                    return;
                }

                // Check for `as unknown`
                if (typeAnnotation.type === 'TSUnknownKeyword') {
                    if (allowWithComment && hasCastComment(context, node)) {
                        return;
                    }
                    context.report({
                        node,
                        messageId: 'noAsUnknown',
                    });
                    return;
                }
            },
        };
    },
};

/**
 * Check if a node has a preceding // CAST: comment.
 */
function hasCastComment(context: Rule.RuleContext, node: any): boolean {
    const sourceCode = context.sourceCode || context.getSourceCode();
    const comments = sourceCode.getCommentsBefore(node);

    // Check comments on the same line or line before
    for (const comment of comments) {
        if (comment.value.trim().startsWith('CAST:')) {
            return true;
        }
    }

    // Also check for inline comment on same line
    const lineComments = sourceCode.getAllComments().filter(
        (c: any) => c.loc.start.line === node.loc.start.line && c.value.trim().startsWith('CAST:')
    );

    return lineComments.length > 0;
}
