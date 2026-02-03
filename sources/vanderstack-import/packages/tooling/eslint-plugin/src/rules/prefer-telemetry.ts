/**
 * Rule: prefer-telemetry
 * 
 * Ensures developers use the observability system instead of console.log.
 * This improves debuggability and enables enterprise observability.
 * 
 * ❌ Bad:
 * console.log('Connecting to host');
 * console.error('Connection failed');
 * console.debug('Debug info');
 * 
 * ✅ Good:
 * import { getTelemetry } from '@mset/telemetry';
 * getTelemetry().startSpan('connect', { host });
 * 
 * ✅ Also good:
 * import { withSpan } from '@mset/telemetry';
 * await withSpan('connect', { host }, async (span) => { ... });
 * 
 * Exceptions:
 * - Test files (*.test.ts, *.spec.ts)
 * - CLI entrypoints that explicitly output to user
 * - Marked with // eslint-disable-next-line @mset/prefer-telemetry
 */

import type { Rule } from 'eslint';

const CONSOLE_METHODS = ['log', 'info', 'warn', 'error', 'debug', 'trace'];

export const preferTelemetry: Rule.RuleModule = {
    meta: {
        type: 'suggestion',
        docs: {
            description: 'Prefer @mset/telemetry over console.* for better observability',
            recommended: true,
        },
        fixable: undefined, // Not auto-fixable - needs structural changes
        messages: {
            useTelemetry:
                'Use @mset/telemetry instead of console.{{ method }}() for better observability. ' +
                'Import withSpan() for async operations or getTelemetry().startSpan() for manual control. ' +
                'Telemetry is zero-cost (NoOp) by default, but enables enterprise observability when configured.',
        },
        schema: [
            {
                type: 'object',
                properties: {
                    allowInTests: {
                        type: 'boolean',
                        default: true,
                    },
                    allowedMethods: {
                        type: 'array',
                        items: { type: 'string' },
                        default: [],
                    },
                },
                additionalProperties: false,
            },
        ],
    },

    create(context) {
        const options = context.options[0] || {};
        const allowInTests = options.allowInTests !== false;
        const allowedMethods: string[] = options.allowedMethods || [];

        // Check if this is a test file
        const filename = context.filename || context.getFilename();
        const isTestFile = /\.(test|spec)\.[jt]sx?$/.test(filename);

        if (allowInTests && isTestFile) {
            return {}; // Don't check test files
        }

        return {
            // Check for console.* calls
            CallExpression(node) {
                if (node.callee.type === 'MemberExpression') {
                    const { object, property } = node.callee;

                    if (
                        object.type === 'Identifier' &&
                        object.name === 'console' &&
                        property.type === 'Identifier' &&
                        CONSOLE_METHODS.includes(property.name) &&
                        !allowedMethods.includes(property.name)
                    ) {
                        context.report({
                            node,
                            messageId: 'useTelemetry',
                            data: {
                                method: property.name,
                            },
                        });
                    }
                }
            },
        };
    },
};
