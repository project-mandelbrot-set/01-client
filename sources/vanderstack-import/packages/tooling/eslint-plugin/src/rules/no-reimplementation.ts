/**
 * ESLint Rule: no-reimplementation
 * 
 * Detects when client code re-implements patterns that already exist
 * in core packages.
 * 
 * This helps prevent duplication and ensures consistency by guiding
 * developers to use existing core implementations.
 * 
 * @see docs/architecture/system-design.md#core-packages
 */

import type { Rule } from 'eslint';

/**
 * Patterns to detect and their corresponding core packages.
 */
interface ReimplementationPattern {
    /** Interface/class name that indicates reimplementation */
    name: string;
    /** The core package that should be used instead */
    corePackage: string;
    /** Description of the pattern */
    description: string;
    /** Type to check: 'interface', 'class', 'type', or 'any' */
    nodeType: 'interface' | 'class' | 'type' | 'any';
}

const REIMPLEMENTATION_PATTERNS: ReimplementationPattern[] = [
    {
        name: 'AuditCollector',
        corePackage: '@mset/audit',
        description: 'Audit event collection',
        nodeType: 'any',
    },
    {
        name: 'AuditVisitor',
        corePackage: '@mset/audit',
        description: 'Audit visitor implementation',
        nodeType: 'any',
    },
    {
        name: 'AuditEvent',
        corePackage: '@mset/audit',
        description: 'Audit event types',
        nodeType: 'any',
    },
    {
        name: 'PipelineExtension',
        corePackage: '@mset/pipeline',
        description: 'Pipeline state tracking extension',
        nodeType: 'any',
    },
    {
        name: 'AuditedPipeline',
        corePackage: '@mset/pipeline',
        description: 'Audited pipeline state machine',
        nodeType: 'any',
    },
    {
        name: 'SecretsExtension',
        corePackage: '@mset/session',
        description: 'Secrets resolution extension',
        nodeType: 'any',
    },
    {
        name: 'TopologyExtension',
        corePackage: '@mset/session',
        description: 'Topology tracking extension',
        nodeType: 'any',
    },
    {
        name: 'ExecutorExtension',
        corePackage: '@mset/session',
        description: 'Executor access extension',
        nodeType: 'any',
    },
];

/**
 * Paths that are allowed to define these patterns (the core packages themselves).
 */
const APPROVED_PATHS = [
    'packages/core/audit/',
    'packages/core/pipeline/',
    'packages/core/context/',
    'packages/core/executor/',
    'packages/core/grants/',
    // Tests can define local versions
    '.test.ts',
    '.spec.ts',
];

export const noReimplementation: Rule.RuleModule = {
    meta: {
        type: 'suggestion',
        docs: {
            description: 'Detect reimplementation of core package patterns',
            recommended: true,
        },
        messages: {
            noReimplementation:
                'This appears to re-implement functionality from "{{corePackage}}".\n\n' +
                'Detected: {{patternName}} ({{description}})\n' +
                'Core package: {{corePackage}}\n\n' +
                'Consider importing and extending from the core package instead.\n' +
                'This reduces duplication and ensures consistency.',
        },
        schema: [
            {
                type: 'object',
                properties: {
                    additionalPatterns: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                name: { type: 'string' },
                                corePackage: { type: 'string' },
                                description: { type: 'string' },
                            },
                            required: ['name', 'corePackage', 'description'],
                        },
                        description: 'Additional patterns to detect',
                    },
                },
                additionalProperties: false,
            },
        ],
    },

    create(context) {
        const filename = context.filename || context.getFilename();
        const options = context.options[0] || {};

        // Skip if this file is in an approved path
        const isApproved = APPROVED_PATHS.some(path => filename.includes(path));
        if (isApproved) {
            return {};
        }

        // Build pattern list
        const patterns: ReimplementationPattern[] = [
            ...REIMPLEMENTATION_PATTERNS,
            ...(options.additionalPatterns || []).map((p: any) => ({
                ...p,
                nodeType: 'any' as const,
            })),
        ];

        return {
            // Check interface declarations
            TSInterfaceDeclaration(node: any) {
                const name = node.id?.name;
                if (!name) return;

                const match = patterns.find(
                    p => p.name === name && (p.nodeType === 'interface' || p.nodeType === 'any')
                );

                if (match) {
                    context.report({
                        node,
                        messageId: 'noReimplementation',
                        data: {
                            patternName: match.name,
                            corePackage: match.corePackage,
                            description: match.description,
                        },
                    });
                }
            },

            // Check class declarations
            ClassDeclaration(node: any) {
                const name = node.id?.name;
                if (!name) return;

                const match = patterns.find(
                    p => p.name === name && (p.nodeType === 'class' || p.nodeType === 'any')
                );

                if (match) {
                    context.report({
                        node,
                        messageId: 'noReimplementation',
                        data: {
                            patternName: match.name,
                            corePackage: match.corePackage,
                            description: match.description,
                        },
                    });
                }
            },

            // Check type alias declarations
            TSTypeAliasDeclaration(node: any) {
                const name = node.id?.name;
                if (!name) return;

                const match = patterns.find(
                    p => p.name === name && (p.nodeType === 'type' || p.nodeType === 'any')
                );

                if (match) {
                    context.report({
                        node,
                        messageId: 'noReimplementation',
                        data: {
                            patternName: match.name,
                            corePackage: match.corePackage,
                            description: match.description,
                        },
                    });
                }
            },
        };
    },
};
