# Gap Analysis: error-handling

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-26
- **Commits Reviewed**: 9
- **Patterns Found**: 20+ (Error types, Middleware patterns, Utility functions, Documentation)

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `AgentDiagnosticError` | `packages/agent-errors/src/diagnostic-error.ts` | `packages/tooling/agent-errors/src/diagnostic-error.ts` | Class structure (diagnostics, suggestions, context) fully preserved. Moved to `tooling` scope. |
| `SshKeyManager` Diagnostics | `packages/core/executor/src/ssh/ssh-key-manager.ts` | `packages/core/executor/src/ssh/ssh-key-manager.ts` | Logic to suggest available keys, `FLEET_SSH_PRIVATE_KEY`, and fuzzy matching is preserved line-by-line. |
| `ERROR_PATTERNS` Constant | `packages/tooling/middleware-errors/src/enricher.ts` | `packages/tooling/middleware-errors/src/enricher.ts` | Exported constant with pattern keys is preserved. |
| Built-in Error Patterns | `packages/tooling/middleware-errors/src/enricher.ts` | `packages/tooling/middleware-errors/src/enricher.ts` | SSH, Proxmox, K3s, and General patterns from historical commits are all present. |
| Result Parsing Utils | `packages/core/executor/src/result-utils.ts` | `packages/core/executor/src/result-utils.ts` | `parseResult`, `isSuccess`, `getLines`, and `ParsedResult` interface preserved exactly. |
| Context Inspection | `packages/context/src/impl.ts` | `packages/context/src/impl.ts` | `toJSON()` and custom NodeJS inspect symbol implementation preserved. |
| Known Issues Doc | `docs/troubleshooting/known-issues.md` | `docs/troubleshooting/known-issues.md` | Content matches historical commit `73d1907` exactly. |
| `withErrorEnrichment` | `packages/tooling/middleware-errors/src/middleware.ts` | `packages/tooling/middleware-errors/src/middleware.ts` | Middleware factory for enriching errors is preserved. |

## Patterns Missing 🔴
*No critical or high severity missing patterns found. The error handling domain appears to be fully intact and actively maintained.*

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `packages/agent-errors` | `packages/tooling/agent-errors` | Package moved to `tooling` directory scope. |
| `packages/middleware-errors` | `packages/tooling/middleware-errors` | Package moved to `tooling` directory scope. |
| Basic Error Patterns | Extended Pattern Set | New patterns added: `COMMAND_TIMEOUT`, `LARGE_TRANSFER_TIMEOUT`, `SSH_DIRECT_UNREACHABLE`. |
| `SshKeyManager.withKeys` | `SshKeyManager.withKeys` | Added strict type checking and improved suggestion logic for `FLEET_SSH_PRIVATE_KEY`. |

## Recommendations
1. **[LOW]** Update any remaining internal references to `packages/agent-errors` (if any exist in comments/docs) to point to `packages/tooling/agent-errors`.
2. **[LOW]** Consider exporting `ERROR_PATTERNS` from the main client package for easier access by consumers who want to check specific error types without importing from `tooling`.
