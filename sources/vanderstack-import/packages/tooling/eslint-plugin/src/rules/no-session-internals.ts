/**
 * ESLint Rule: no-session-internals
 * 
 * Enforces the "Firewall" by preventing client providers from accessing
 * Session internals or extensions directly.
 * 
 * Client providers should orchestrate through Core Providers, not access
 * session internals directly.
 * 
 * @see docs/architecture/system-design.md#the-firewall
 */

import type { Rule } from 'eslint';

/**
 * Methods on Session that client providers should NOT call directly.
 */
const FORBIDDEN_SESSION_METHODS = [
    'getExtension',
    'registerVisitor',
    'extend',
];

/**
 * Properties on Session that suggest direct internal access.
 * These should be accessed via provider helpers, not directly.
 */
const DISCOURAGED_SESSION_PROPERTIES = [
    'extensions',
    'visitors',
];

/**
 * Imports from @mset/session that are allowed (types for signatures).
 */
const ALLOWED_SESSION_IMPORTS = [
    'Session',           // Type for signatures
    'Observer',    // Type for core packages implementing visitors
    'Extension',  // Type for core packages implementing extensions
    'Provider',           // Unified provider function type
    'Grant',              // Re-export, commonly needed
];

/**
 * Paths that are allowed to access session internals.
 */
const APPROVED_PATHS = [
    // Core packages can access internals
    'packages/core/',
    // Tests can access internals for verification
    '.test.ts',
    '.spec.ts',
    // The session package itself
    'packages/core/session/',
    // Audit provider in core (when we move it there)
    'packages/core/audit/',
];

export const noSessionInternals: Rule.RuleModule = {
    meta: {
        type: 'suggestion',
        docs: {
            description: 'Prevent client providers from accessing Session internals directly',
            recommended: true,
        },
        messages: {
            noDirectMethodCall:
                'Client providers should not call session.{{method}}() directly.\n\n' +
                '❌ Incorrect:\n' +
                '  session.{{method}}();\n\n' +
                '✅ Correct (use core APIs from @mset/service-core):\n' +
                '  // For secrets:\n' +
                '  const secretsAPI = session.use(createCoreSecretsProvider({ provider }));\n\n' +
                '  // For navigation:\n' +
                '  const navAPI = session.use(createCoreNavigationAPI);\n\n' +
                '📚 See: docs/agent/QUICKREF.md',

            noDirectPropertyAccess:
                'Accessing session.{{property}} directly violates the Firewall.\n\n' +
                'Client providers should not access Session internals.\n' +
                'Use core APIs from @mset/service-core instead.\n\n' +
                '📚 See: docs/agent/QUICKREF.md',

            noDirectSessionImport:
                'Importing "{{imported}}" from @mset/session in client providers is prohibited.\n\n' +
                '✅ For client providers:\n' +
                '  - Import from @mset/service-core for core APIs\n' +
                '  - Use ClientProvider from @mset/client-phoenix/core\n' +
                '  - Use SessionKernel instead of Session\n\n' +
                'Allowed imports: {{allowed}}\n' +
                '📚 See: docs/agent/QUICKREF.md',
        },
        schema: [
            {
                type: 'object',
                properties: {
                    allowedImports: {
                        type: 'array',
                        items: { type: 'string' },
                        description: 'Additional imports from @mset/session to allow',
                    },
                },
                additionalProperties: false,
            },
        ],
    },

    create(context) {
        const filename = context.filename || context.getFilename();
        const options = context.options[0] || {};
        const allowedImports = [
            ...ALLOWED_SESSION_IMPORTS,
            ...(options.allowedImports || []),
        ];

        // Skip if this file is in an approved path
        const isApproved = APPROVED_PATHS.some(path => filename.includes(path));
        if (isApproved) {
            return {};
        }

        return {
            // Check for forbidden method calls: session.getExtension(), session.registerVisitor()
            CallExpression(node) {
                if (
                    node.callee.type === 'MemberExpression' &&
                    node.callee.property.type === 'Identifier'
                ) {
                    const methodName = node.callee.property.name;

                    if (FORBIDDEN_SESSION_METHODS.includes(methodName)) {
                        // Check if the object looks like a session (session, context, this.session, etc.)
                        const objectName = getObjectName(node.callee.object as any);
                        if (looksLikeSession(objectName)) {
                            context.report({
                                node,
                                messageId: 'noDirectMethodCall',
                                data: { method: methodName },
                            });
                        }
                    }
                }
            },

            // Check for discouraged property access: session.extensions, session.visitors
            MemberExpression(node) {
                if (
                    node.property.type === 'Identifier' &&
                    DISCOURAGED_SESSION_PROPERTIES.includes(node.property.name)
                ) {
                    const objectName = getObjectName(node.object as any);
                    if (looksLikeSession(objectName)) {
                        context.report({
                            node,
                            messageId: 'noDirectPropertyAccess',
                            data: { property: node.property.name },
                        });
                    }
                }
            },

            // Check for direct imports from @mset/session
            ImportDeclaration(node) {
                const source = node.source.value as string;

                // Only check @mset/session imports
                if (!source.startsWith('@mset/session')) {
                    return;
                }

                // Check each imported specifier
                for (const specifier of node.specifiers) {
                    if (specifier.type === 'ImportSpecifier') {
                        const importedName =
                            specifier.imported.type === 'Identifier'
                                ? specifier.imported.name
                                : (specifier.imported as any).value;

                        if (!allowedImports.includes(importedName)) {
                            context.report({
                                node: specifier,
                                messageId: 'noDirectSessionImport',
                                data: {
                                    imported: importedName,
                                    allowed: allowedImports.join(', '),
                                },
                            });
                        }
                    }
                }
            },
        };
    },
};

/**
 * Get the name of an object node for heuristic matching.
 */
function getObjectName(node: Rule.Node): string {
    if (node.type === 'Identifier') {
        return node.name;
    }
    if (node.type === 'MemberExpression' && node.property.type === 'Identifier') {
        return node.property.name;
    }
    if (node.type === 'CallExpression') {
        // Handle getSession() calls
        if (
            node.callee.type === 'MemberExpression' &&
            node.callee.property.type === 'Identifier'
        ) {
            return node.callee.property.name;
        }
    }
    return '';
}

/**
 * Heuristic: does this name look like a session variable?
 */
function looksLikeSession(name: string): boolean {
    const sessionPatterns = [
        'session',
        'context',
        'getSession',
        'chainSession',
    ];
    return sessionPatterns.some(pattern =>
        name.toLowerCase().includes(pattern.toLowerCase())
    );
}
