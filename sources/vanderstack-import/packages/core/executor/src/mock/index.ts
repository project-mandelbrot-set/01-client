/**
 * @mset/executor/mock - Mock executor for testing
 * 
 * Provides two mocking approaches:
 * 1. Simple pattern-based mocking via MockExecutor + configureMock()
 * 2. Rich rule-based mocking via MockRule interface and factory functions
 */

// Simple mock executor
export { MockExecutor, mockExecutor, configureMock } from './executor.js';
export type { MockConfig } from './executor.js';

// Rich rule-based mocking (recovered from 4a0ccb0)
export type {
    MockRule,
    MockFallback,
    MockRulesConfig,
} from './rules.js';

export {
    // Factory functions
    mockPattern,
    mockCommand,
    mockContains,
    mockHost,
    mockContainer,
    mockLxc,
    mockAny,
    mockJson,
    mockJsonFn,
    // Utilities
    findMatchingRule,
    executeWithRules,
} from './rules.js';

