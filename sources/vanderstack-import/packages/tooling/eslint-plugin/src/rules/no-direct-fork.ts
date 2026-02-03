/**
 * ESLint Rule: no-direct-fork
 * 
 * Warns when client providers call fork() directly on kernel or context.
 * Fork should only be achievable via core providers to enforce the Firewall.
 * 
 * This is part of the fork encapsulation initiative - fork() will eventually
 * be removed from the public SessionKernel API.
 * 
 * @see docs/architecture/system-design.md#the-firewall
 */

import type { Rule } from 'eslint';

/**
 * Paths that are allowed to use fork directly.
 */
const APPROVED_PATHS = [
    // Core packages can use fork
    'packages/core/',
    // Tests can use fork for verification
    '.test.ts',
    '.spec.ts',
];

export const noDirectFork: Rule.RuleModule = {
    meta: {
        type: 'suggestion',
        docs: {
            description: 'Disallow direct fork() calls in client providers',
            recommended: true,
        },
        messages: {
            noDirectFork:
                'Client providers should not call fork() directly.\n\n' +
                'fork() is encapsulated in core providers to enforce the Firewall.\n\n' +
                '❌ Incorrect:\n' +
                '  session.fork({ add: [claim] });\n' +
                '  kernel.fork({ add: [claim] });\n\n' +
                '✅ Correct (use core APIs from @mset/service-core):\n' +
                '  // For navigation:\n' +
                '  const navAPI = session.use(createCoreNavigationAPI);\n' +
                '  await navAPI.navigateTo(host);\n\n' +
                '  // For claiming grants:\n' +
                '  const claimAPI = session.use(createCoreClaimAPI);\n' +
                '  const newCtx = await claimAPI.claim([grant]);\n\n' +
                '📚 See: docs/agent/QUICKREF.md, docs/architecture/system-design.md#the-firewall',
        },
        schema: [],
    },

    create(context) {
        const filename = context.filename || context.getFilename();

        // Skip if this file is in an approved path
        const isApproved = APPROVED_PATHS.some(path => filename.includes(path));
        if (isApproved) {
            return {};
        }

        return {
            // Check for .fork() calls
            CallExpression(node: any) {
                if (
                    node.callee.type === 'MemberExpression' &&
                    node.callee.property.type === 'Identifier' &&
                    node.callee.property.name === 'fork'
                ) {
                    // Get the object being called
                    const objectName = getObjectName(node.callee.object);

                    // Check if it looks like a kernel or context
                    if (looksLikeKernelOrContext(objectName)) {
                        context.report({
                            node,
                            messageId: 'noDirectFork',
                        });
                    }
                }
            },
        };
    },
};

/**
 * Get the name of an object node for heuristic matching.
 */
function getObjectName(node: any): string {
    if (node.type === 'Identifier') {
        return node.name;
    }
    if (node.type === 'MemberExpression' && node.property.type === 'Identifier') {
        return node.property.name;
    }
    if (node.type === 'ThisExpression') {
        return 'this';
    }
    return '';
}

/**
 * Heuristic: does this name look like a kernel or context?
 */
function looksLikeKernelOrContext(name: string): boolean {
    const patterns = [
        'kernel',
        'session',
        'context',
        'this',
    ];
    return patterns.some(pattern =>
        name.toLowerCase().includes(pattern.toLowerCase())
    );
}
