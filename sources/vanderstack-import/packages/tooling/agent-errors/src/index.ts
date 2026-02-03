/**
 * @mset/agent-errors - Public API
 * 
 * Rich diagnostic errors designed for AI agents.
 * When errors happen, agents get:
 * - What operation failed
 * - What was attempted
 * - Suggestions for fixing
 */

export { AgentDiagnosticError } from './diagnostic-error.js';
export type { AgentDiagnostics } from './diagnostic-error.js';
export { errors, wrapError } from './factories.js';
