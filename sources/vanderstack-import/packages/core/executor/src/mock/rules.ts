/**
 * Mock Rules - Rich Rule-Based Mocking System
 * 
 * Provides a flexible rule-based system for mocking commands.
 * Each rule can match by pattern, host, container, or custom logic.
 * 
 * RECOVERED FROM: 4a0ccb0:packages/client-impl/src/execution/mocker-executor.ts
 * 
 * @example
 * ```typescript
 * const rules: MockRule[] = [
 *     mockPattern('tailscale', /tailscale status/, '{"status": "Running"}'),
 *     mockCommand('whoami', 'testuser'),
 *     mockHost('prod-server', '{"env": "production"}'),
 *     mockContainer('nginx', 'nginx running'),
 *     mockJson('k8s-pods', /kubectl get pods/, { items: [] }),
 * ];
 * ```
 * 
 * @packageDocumentation
 */

import type { ChainStep } from '../ssh/types.js';
import { AgentDiagnosticError } from '@mset/agent-errors';

// ============================================================
// MOCK RULE INTERFACE
// ============================================================

/**
 * A rule that determines how to mock a command.
 * 
 * Rules are evaluated in order - first match wins.
 */
export interface MockRule {
    /** Unique name for debugging/logging */
    readonly name: string;

    /**
     * Test if this rule matches the command.
     * 
     * @param command - The command string
     * @param chain - The chain steps leading to this command
     * @returns true if this rule should handle the command
     */
    matches(command: string, chain: ChainStep[]): boolean;

    /**
     * Generate the mock response.
     * 
     * @param command - The matched command
     * @param chain - The chain steps
     * @returns The mock response (sync or async)
     */
    respond(command: string, chain: ChainStep[]): string | Promise<string>;
}

/**
 * Fallback behavior when no rule matches.
 */
export type MockFallback = 'trace' | 'empty' | 'error';

/**
 * Configuration for rule-based mocking.
 */
export interface MockRulesConfig {
    /** Rules to match against, in priority order */
    rules: MockRule[];

    /** What to do when no rule matches (default: 'trace') */
    fallback?: MockFallback;

    /** Whether to log matches to console (default: false in production) */
    logToConsole?: boolean;
}

// ============================================================
// FACTORY FUNCTIONS
// ============================================================

/**
 * Create a rule that matches commands by regex pattern.
 * 
 * @example
 * mockPattern('tailscale-status', /tailscale\s+status/, '{"status": "Running"}')
 */
export function mockPattern(
    name: string,
    pattern: RegExp,
    response: string | (() => string | Promise<string>)
): MockRule {
    return {
        name,
        matches: (cmd) => pattern.test(cmd),
        respond: () => typeof response === 'function' ? response() : response,
    };
}

/**
 * Create a rule that matches exact command strings.
 * 
 * @example
 * mockCommand('whoami', 'testuser')
 */
export function mockCommand(command: string, response: string): MockRule {
    return {
        name: `exact:${command.slice(0, 30)}`,
        matches: (cmd) => cmd === command,
        respond: () => response,
    };
}

/**
 * Create a rule that matches commands containing a substring.
 * 
 * @example
 * mockContains('tailscale', '{"status": "ok"}')
 */
export function mockContains(substring: string, response: string): MockRule {
    return {
        name: `contains:${substring}`,
        matches: (cmd) => cmd.includes(substring),
        respond: () => response,
    };
}

/**
 * Create a rule that matches commands on a specific host.
 * Checks if any SSH step targets the specified host.
 * 
 * @example
 * mockHost('prod-server', '{"mocked": true}')
 */
export function mockHost(host: string, response: string): MockRule {
    return {
        name: `host:${host}`,
        matches: (_, chain) => chain.some(s => s.type === 'ssh' && s.target === host),
        respond: () => response,
    };
}

/**
 * Create a rule that matches commands in a specific container.
 * Checks both Docker and LXC container targets.
 * 
 * @example
 * mockContainer('nginx', 'mocked response')
 */
export function mockContainer(containerName: string, response: string): MockRule {
    return {
        name: `container:${containerName}`,
        matches: (_, chain) => chain.some(
            s => (s.type === 'docker' || s.type === 'lxc') && s.target === containerName
        ),
        respond: () => response,
    };
}

/**
 * Create a rule that matches by LXC container ID.
 * 
 * @example
 * mockLxc(100, 'mocked from LXC 100')
 */
export function mockLxc(vmid: number | string, response: string): MockRule {
    const target = String(vmid);
    return {
        name: `lxc:${vmid}`,
        matches: (_, chain) => chain.some(s => s.type === 'lxc' && s.target === target),
        respond: () => response,
    };
}

/**
 * Create a rule that matches any command and calls a handler.
 * Useful as a catch-all or for dynamic responses.
 * 
 * @example
 * mockAny('catch-all', (cmd) => `Mocked: ${cmd}`)
 */
export function mockAny(
    name: string,
    handler: (command: string, chain: ChainStep[]) => string | Promise<string>
): MockRule {
    return {
        name,
        matches: () => true,
        respond: handler,
    };
}

/**
 * Create a rule that matches and returns JSON.
 * Automatically stringifies the response.
 * 
 * @example
 * mockJson('k8s-pods', /kubectl get pods/, { items: [] })
 */
export function mockJson(
    name: string,
    pattern: RegExp,
    response: unknown
): MockRule {
    return {
        name,
        matches: (cmd) => pattern.test(cmd),
        respond: () => JSON.stringify(response),
    };
}

/**
 * Create a rule that matches and returns JSON based on command.
 * 
 * @example
 * mockJsonFn('dynamic-pods', /kubectl get pods/, (cmd) => ({ query: cmd }))
 */
export function mockJsonFn(
    name: string,
    pattern: RegExp,
    responseFn: (command: string, chain: ChainStep[]) => unknown
): MockRule {
    return {
        name,
        matches: (cmd) => pattern.test(cmd),
        respond: (cmd, chain) => JSON.stringify(responseFn(cmd, chain)),
    };
}

// ============================================================
// RULE MATCHER UTILITY
// ============================================================

/**
 * Find the first matching rule for a command.
 * 
 * @param rules - Array of rules to check
 * @param command - Command string
 * @param chain - Chain steps
 * @returns The matching rule or undefined
 */
export function findMatchingRule(
    rules: MockRule[],
    command: string,
    chain: ChainStep[] = []
): MockRule | undefined {
    return rules.find(rule => rule.matches(command, chain));
}

/**
 * Execute a command against rules and return the response.
 * 
 * @param rules - Array of rules to check
 * @param command - Command string
 * @param chain - Chain steps
 * @param config - Optional configuration
 * @returns The mock response or fallback
 */
export async function executeWithRules(
    rules: MockRule[],
    command: string,
    chain: ChainStep[] = [],
    config: Partial<MockRulesConfig> = {}
): Promise<{ matched: boolean; rule?: MockRule; response: string }> {
    const matchedRule = findMatchingRule(rules, command, chain);

    if (matchedRule) {
        if (config.logToConsole) {
            console.log(`[MOCK:MATCHED] ${matchedRule.name} for: ${command.slice(0, 50)}`);
        }
        const response = await matchedRule.respond(command, chain);
        return { matched: true, rule: matchedRule, response };
    }

    // Apply fallback
    const fallback = config.fallback ?? 'trace';

    switch (fallback) {
        case 'trace':
            if (config.logToConsole) {
                console.log(`[MOCK:TRACE] ${command} (no rule matched)`);
            }
            return { matched: false, response: `[TRACE] ${command}` };

        case 'empty':
            if (config.logToConsole) {
                console.log(`[MOCK:EMPTY] ${command} (no rule matched)`);
            }
            return { matched: false, response: '' };

        case 'error':
            throw new AgentDiagnosticError(
                `No mock rule matched command: ${command.slice(0, 100)}`,
                {
                    operation: 'mock.executeWithRules',
                    attempted: [
                        `Match command against ${rules.length} rule(s)`,
                        'Check each rule\'s matches() predicate',
                    ],
                    suggestions: [
                        'Add a matching rule: mockPattern("name", /pattern/, "response")',
                        'Use fallback: "trace" or "empty" instead of "error"',
                        'Check if command format changed unexpectedly',
                    ],
                    session: {
                        command: command.slice(0, 200),
                        ruleCount: rules.length,
                        ruleNames: rules.map(r => r.name).slice(0, 5),
                    },
                }
            );
    }
}
