/**
 * ESLint Rule: require-descriptive-lint-messages
 * 
 * A META-LINT RULE that enforces quality standards on other lint rule messages.
 * 
 * This creates a self-reinforcing system:
 * - When a developer encounters a short/unhelpful lint message, this rule fires
 * - It guides them to improve the message quality
 * - The codebase's lint messages continuously improve over time
 * 
 * Inspired by the Boy Scout Rule: "Leave the code cleaner than you found it."
 * 
 * @example
 * // ❌ Lint message too short (under threshold)
 * messages: {
 *     noFoo: 'Do not use foo.',  // Only 17 chars - triggers this rule
 * }
 * 
 * // ✅ Lint message with good guidance
 * messages: {
 *     noFoo: 
 *         'Do not use foo() directly.\n\n' +
 *         '❌ Incorrect:\n' +
 *         '  foo();\n\n' +
 *         '✅ Correct:\n' +
 *         '  bar();\n\n' +
 *         '📚 See: docs/agent/QUICKREF.md',
 * }
 */

import type { Rule } from 'eslint';

/**
 * Minimum character length for a well-formed lint message.
 * 
 * Based on the shortest enhanced message in the codebase (~300 chars).
 * A good message should include:
 * - Description of the problem
 * - ❌ Incorrect example
 * - ✅ Correct example
 * - 📚 Documentation reference
 */
const MINIMUM_MESSAGE_LENGTH = 200;

/**
 * Ideal message length for comprehensive guidance.
 */
const RECOMMENDED_MESSAGE_LENGTH = 400;

/**
 * Pattern to detect lint rule message definitions.
 */
const MESSAGE_PROPERTY_NAMES = ['messages', 'message'];

export const requireDescriptiveLintMessages: Rule.RuleModule = {
    meta: {
        type: 'suggestion',
        docs: {
            description: 'Enforce descriptive, actionable messages in lint rules',
            recommended: true,
        },
        messages: {
            messageTooShort:
                'Lint message "{{messageId}}" is too short ({{length}} chars, minimum: {{minimum}}).\n\n' +
                '🔧 A good lint message should include:\n' +
                '  1. Clear description of what\'s wrong\n' +
                '  2. ❌ Incorrect: Example of bad code\n' +
                '  3. ✅ Correct: Example of correct code\n' +
                '  4. 📚 Reference to docs/agent/QUICKREF.md\n\n' +
                'Template:\n' +
                '```\n' +
                '\'Description of the violation.\\n\\n\' +\n' +
                '\'❌ Incorrect:\\n\' +\n' +
                '\'  offending_code();\\n\\n\' +\n' +
                '\'✅ Correct:\\n\' +\n' +
                '\'  correct_code();\\n\\n\' +\n' +
                '\'📚 See: docs/agent/QUICKREF.md\'\n' +
                '```\n\n' +
                '🏕️ BOY SCOUT RULE: While you\'re here...\n' +
                '   Please scan the other lint rules in this file/directory.\n' +
                '   If you find any other messages that are short or lacking\n' +
                '   ❌/✅ examples, improve them too! This periodic review\n' +
                '   keeps the entire lint ecosystem healthy.',

            missingEmoji:
                'Lint message "{{messageId}}" is missing required formatting.\n\n' +
                'Good lint messages should include:\n' +
                '  - ❌ to show incorrect examples\n' +
                '  - ✅ to show correct examples\n' +
                '  - 📚 to reference documentation\n\n' +
                '🏕️ BOY SCOUT RULE: While you\'re here, check other\n' +
                '   lint rules in this directory for similar issues!',

            missingDocReference:
                'Lint message "{{messageId}}" should reference documentation.\n\n' +
                'Add a reference like:\n' +
                '  \'📚 See: docs/agent/QUICKREF.md\'\n\n' +
                '🏕️ BOY SCOUT RULE: While you\'re here, check other\n' +
                '   lint rules in this directory for missing doc references!',
        },
        schema: [
            {
                type: 'object',
                properties: {
                    minimumLength: {
                        type: 'number',
                        description: 'Minimum character length for lint messages',
                        default: MINIMUM_MESSAGE_LENGTH,
                    },
                    requireEmoji: {
                        type: 'boolean',
                        description: 'Require ❌/✅ emoji formatting',
                        default: true,
                    },
                    requireDocReference: {
                        type: 'boolean',
                        description: 'Require documentation reference',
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
        const minimumLength = options.minimumLength ?? MINIMUM_MESSAGE_LENGTH;
        const requireEmoji = options.requireEmoji ?? true;
        const requireDocReference = options.requireDocReference ?? true;

        // Only apply to files that look like ESLint rules
        if (!filename.includes('eslint') && !filename.includes('/rules/')) {
            return {};
        }

        return {
            // Look for: messages: { messageId: '...' }
            Property(node: any) {
                // Check if this is a 'messages' property in meta
                if (
                    node.key?.type === 'Identifier' &&
                    MESSAGE_PROPERTY_NAMES.includes(node.key.name) &&
                    node.value?.type === 'ObjectExpression'
                ) {
                    // Check each message definition
                    for (const prop of node.value.properties) {
                        if (prop.type !== 'Property') continue;

                        const messageId = prop.key?.type === 'Identifier'
                            ? prop.key.name
                            : prop.key?.value;

                        // Get the message content
                        const messageContent = extractMessageContent(prop.value);
                        if (!messageContent) continue;

                        const length = messageContent.length;

                        // Check length
                        if (length < minimumLength) {
                            context.report({
                                node: prop,
                                messageId: 'messageTooShort',
                                data: {
                                    messageId,
                                    length: String(length),
                                    minimum: String(minimumLength),
                                },
                            });
                        }

                        // Check for emoji formatting
                        if (requireEmoji && length >= minimumLength) {
                            const hasIncorrect = messageContent.includes('❌');
                            const hasCorrect = messageContent.includes('✅');
                            if (!hasIncorrect || !hasCorrect) {
                                context.report({
                                    node: prop,
                                    messageId: 'missingEmoji',
                                    data: { messageId },
                                });
                            }
                        }

                        // Check for doc reference
                        if (requireDocReference && length >= minimumLength) {
                            const hasDocRef =
                                messageContent.includes('📚') ||
                                messageContent.includes('docs/') ||
                                messageContent.includes('See:');
                            if (!hasDocRef) {
                                context.report({
                                    node: prop,
                                    messageId: 'missingDocReference',
                                    data: { messageId },
                                });
                            }
                        }
                    }
                }
            },
        };
    },
};

/**
 * Extract string content from various AST node types.
 */
function extractMessageContent(node: any): string | null {
    if (!node) return null;

    // Simple string literal
    if (node.type === 'Literal' && typeof node.value === 'string') {
        return node.value;
    }

    // Template literal
    if (node.type === 'TemplateLiteral') {
        return node.quasis.map((q: any) => q.value.raw).join('');
    }

    // Binary expression (string concatenation)
    if (node.type === 'BinaryExpression' && node.operator === '+') {
        const left = extractMessageContent(node.left);
        const right = extractMessageContent(node.right);
        if (left !== null && right !== null) {
            return left + right;
        }
    }

    return null;
}
