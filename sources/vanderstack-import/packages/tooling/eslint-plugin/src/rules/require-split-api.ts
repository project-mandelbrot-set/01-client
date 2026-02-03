/**
 * ESLint Rule: require-split-api
 * 
 * Ensures that ContextFeatureProvider APIs use Gated<G, R, Method> for
 * methods that require specific grants.
 * 
 * This is a heuristic rule that looks for "dangerous" method names
 * (exec, connect, run, deploy, delete, etc.) and warns if they don't
 * appear to use the Gated pattern.
 * 
 * @see docs/architecture/grant-enforcement.md#gated-methods
 */

import type { Rule } from 'eslint';

/**
 * Method names that typically require grant gating.
 * These are heuristics - the rule warns but doesn't block.
 */
const DANGEROUS_METHOD_PATTERNS = [
    /^exec/i,           // exec, execute, execScript
    /^run/i,            // run, runCommand
    /^connect/i,        // connect, connectTo
    /^deploy/i,         // deploy, deployTo
    /^delete/i,         // delete, deleteResource
    /^remove/i,         // remove, removeFile
    /^destroy/i,        // destroy, destroyContainer
    /^kill/i,           // kill, killProcess
    /^send/i,           // send, sendCommand
    /^write/i,          // write, writeFile
    /^upload/i,         // upload, uploadFile
    /^download/i,       // download, downloadFile
    /^transfer/i,       // transfer, transferFile
];

/**
 * Patterns that indicate the method is already gated.
 */
const GATED_PATTERNS = [
    /Gated\s*</,        // Gated<G, R, Method>
    /:\s*never/,        // Already returns never (hidden)
];

/**
 * Files to check - only provider files.
 */
const PROVIDER_FILE_PATTERNS = [
    /provider/i,
    /Provider\.ts$/,
];

export const requireSplitApi: Rule.RuleModule = {
    meta: {
        type: 'suggestion',
        docs: {
            description: 'Ensure provider APIs use Gated<> for grant-dependent methods',
            recommended: true,
        },
        messages: {
            requireGating:
                'Method "{{methodName}}" in provider may need grant gating.\n\n' +
                'Consider using:\n' +
                '  {{methodName}}: Gated<G, CapGrant<\'execute\'>, (args) => Promise<Result>>;\n\n' +
                'This ensures the method is only visible when the required grant is present.\n' +
                'See docs/architecture/grant-enforcement.md#gated-methods',
        },
        schema: [
            {
                type: 'object',
                properties: {
                    additionalPatterns: {
                        type: 'array',
                        items: { type: 'string' },
                        description: 'Additional method name patterns to check (regex strings)',
                    },
                    excludePatterns: {
                        type: 'array',
                        items: { type: 'string' },
                        description: 'Method name patterns to exclude (regex strings)',
                    },
                },
                additionalProperties: false,
            },
        ],
    },

    create(context) {
        const filename = context.filename || context.getFilename();
        const options = context.options[0] || {};

        // Only check provider files
        const isProviderFile = PROVIDER_FILE_PATTERNS.some(pattern =>
            pattern.test(filename)
        );
        if (!isProviderFile) {
            return {};
        }

        // Skip test files
        if (filename.includes('.test.') || filename.includes('.spec.')) {
            return {};
        }

        // Build pattern list
        const patterns = [
            ...DANGEROUS_METHOD_PATTERNS,
            ...(options.additionalPatterns || []).map((p: string) => new RegExp(p, 'i')),
        ];

        const excludePatterns = (options.excludePatterns || []).map(
            (p: string) => new RegExp(p, 'i')
        );

        // Track interface declarations to check their methods
        return {
            // Check interface method signatures
            TSMethodSignature(node: any) {
                checkMethodSignature(node, context, patterns, excludePatterns);
            },

            // Check property signatures that are methods
            TSPropertySignature(node: any) {
                if (node.typeAnnotation) {
                    checkPropertySignature(node, context, patterns, excludePatterns);
                }
            },
        };
    },
};

function checkMethodSignature(
    node: any,
    context: Rule.RuleContext,
    patterns: RegExp[],
    excludePatterns: RegExp[]
): void {
    const methodName = node.key?.name;
    if (!methodName) return;

    // Check if method name matches dangerous patterns
    const isDangerous = patterns.some(pattern => pattern.test(methodName));
    if (!isDangerous) return;

    // Check if excluded
    const isExcluded = excludePatterns.some(pattern => pattern.test(methodName));
    if (isExcluded) return;

    // Get the source code to check for Gated pattern
    const sourceCode = context.sourceCode || context.getSourceCode();
    const nodeText = sourceCode.getText(node);

    // Check if already gated
    const isGated = GATED_PATTERNS.some(pattern => pattern.test(nodeText));
    if (isGated) return;

    // Report warning
    context.report({
        node,
        messageId: 'requireGating',
        data: { methodName },
    });
}

function checkPropertySignature(
    node: any,
    context: Rule.RuleContext,
    patterns: RegExp[],
    excludePatterns: RegExp[]
): void {
    const methodName = node.key?.name;
    if (!methodName) return;

    // Check if this looks like a function type
    const typeAnnotation = node.typeAnnotation?.typeAnnotation;
    if (!typeAnnotation) return;

    const isFunctionType =
        typeAnnotation.type === 'TSFunctionType' ||
        typeAnnotation.type === 'TSTypeReference'; // Could be Gated<...>

    if (!isFunctionType) return;

    // Check if method name matches dangerous patterns
    const isDangerous = patterns.some(pattern => pattern.test(methodName));
    if (!isDangerous) return;

    // Check if excluded
    const isExcluded = excludePatterns.some(pattern => pattern.test(methodName));
    if (isExcluded) return;

    // Get the source code to check for Gated pattern
    const sourceCode = context.sourceCode || context.getSourceCode();
    const nodeText = sourceCode.getText(node);

    // Check if already gated
    const isGated = GATED_PATTERNS.some(pattern => pattern.test(nodeText));
    if (isGated) return;

    // Report warning
    context.report({
        node,
        messageId: 'requireGating',
        data: { methodName },
    });
}
