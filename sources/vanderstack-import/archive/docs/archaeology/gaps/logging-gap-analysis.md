# Gap Analysis: logging

## Summary
- **Reviewer**: Jules
- **Date**: 2026-01-09
- **Commits Reviewed**: 29 (derived from logging.md list)
- **Patterns Found**: 4

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **Trace Mode Logging** | `TraceExecutor` (client-impl) | `packages/core/executor/src/trace/executor.ts` | Preserved as `TraceExecutor` class, defaulting to `console.log` |
| **Error Enrichment** | `AgentDiagnosticError` | `packages/tooling/middleware-errors/src/enricher.ts` | Evolved into a sophisticated pattern matching system (`ERROR_PATTERNS`) |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| **ILogger Interface** | `client-impl/src/execution/logging-executor.ts` | ~50 | LOW | `git show d48648b:packages/client-impl/src/execution/logging-executor.ts` |
| **Log Levels** | `client-impl/src/execution/logging-executor.ts` | ~20 | LOW | `git show d48648b:packages/client-impl/src/execution/logging-executor.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| **LoggingExecutor** | `AuditVisitor` / `Pipeline Auditing` | `LoggingExecutor` was a wrapper around execution. This responsibility has moved to the `@mset/audit` package, where `AuditVisitor` captures `AuditEntry` records via the middleware pipeline. This decouples logging from execution logic. |
| **Structured Logging** | `AuditEntry` | Instead of generic structured logs, the system now uses strongly-typed `AuditEntry` objects in `@mset/audit/src/types.ts` which capture `action`, `contextId`, `details`, and `evidence`. |

## Recommendations
1. **[LOW] Standardize Debug Logging**: While `AuditVisitor` handles high-level auditing, there is no standard interface for low-level debug logging within providers (currently using `console.log`). Consider re-introducing a minimal `ILogger` interface if structured debug logs are needed separate from the audit trail.
2. **[MEDIUM] Verify Audit Coverage**: Ensure `AuditVisitor` captures all execution events that `LoggingExecutor` previously handled, particularly stream output if that was a feature. Currently `AuditEntry` captures command and result/error, but not necessarily full stdout/stderr streams unless configured.
