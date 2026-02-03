/**
 * @mset/middleware-errors - Public API
 * 
 * Error enrichment middleware that converts plain errors into AgentDiagnosticError
 * with sessionual suggestions based on error patterns and system state.
 */

export { withErrorEnrichment } from './middleware.js';
export type { ErrorEnrichmentOptions, VaultLike, ErrorPattern, ErrorSession } from './types.js';
export { enrichError, ERROR_PATTERNS } from './enricher.js';
export type { ErrorPatternName } from './enricher.js';
