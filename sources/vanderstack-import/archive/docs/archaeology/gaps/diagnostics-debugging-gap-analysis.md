# Gap Analysis: diagnostics-debugging

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-27
- **Commits Reviewed**: 8
- **Patterns Found**: 6

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `getHistory()` | `64d6879:packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | Method preserved on `FluentChainBuilder` for accessing trace records. |
| `ChainExecResult` Timing | `64d6879:packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | `timing` object (startedAt, endedAt, durationMs) preserved. |
| `ChainExecResult` Command | `64d6879:packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | `command` string preserved in result. |
| Diagnostic Scripts | `9768930:examples/check-k3s-cluster.ts` | `examples/check-k3s-cluster.ts` | K3s diagnostic scripts preserved in `examples/`. |
| Rsync Diagnostics | `9768930:examples/check-rsync-status.ts` | `examples/check-rsync-status.ts` | Rsync status and transfer test scripts preserved. |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `chain.logs()` | `chain.use(DiagnosticsProvider).logs()` | Moved from `FluentChainBuilder` method to `@mset/provider-diagnostics` to reduce God Object bloat. |
| `chain.diagnosticSnapshot()` | `chain.use(DiagnosticsProvider).snapshot()` | Moved to provider. Renamed from `diagnosticSnapshot` to `snapshot` within the provider API. |
| `reboot` logic | `chain.use(SystemProvider).rebootAndWait()` | Standardized in `@mset/provider-system` with polling and timeout logic. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| None identified | N/A | N/A | N/A | N/A |

*Note: All "missing" methods (logs, diagnosticSnapshot) were intentionally refactored into providers as part of the architecture evolution described in commit `7ca67b4`.*

## Recommendations
1. **[LOW]** Update any remaining legacy examples or documentation that might reference `chain.logs()` directly to use `chain.use(DiagnosticsProvider).logs()`.
2. **[LOW]** Ensure `SystemProvider` usage is promoted for reboot operations instead of ad-hoc `exec('reboot')`.
