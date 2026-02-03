# Gap Analysis: provider-system

## Summary
- **Reviewer**: Jules
- **Date**: 2025-02-14
- **Commits Reviewed**: 2
- **Patterns Found**: 5 (hasCommands, rebootAndWait, service, logs, snapshot)

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `SystemProvider` | `7ca67b4:packages/providers/provider-system` | `packages/providers/provider-system` | Implementation matches exactly |
| `DiagnosticsProvider` | `7ca67b4:packages/providers/provider-diagnostics` | `packages/providers/provider-diagnostics` | Implementation matches exactly |
| `rebootAndWait` Logic | `75bff7b:packages/client/client-fluent` | `packages/providers/provider-system` | Preserved `nohup sh -c "sleep 2 && reboot"` pattern |
| `hasCommands` Logic | `75bff7b:packages/client/client-fluent` | `packages/providers/provider-system` | Preserved `command -v` check pattern |
| `service` Helper | `75bff7b:packages/client/client-fluent` | `packages/providers/provider-system` | Preserved `systemctl` wrapper object pattern |
| `logs` Logic | `7ca67b4:packages/providers/provider-diagnostics` | `packages/providers/provider-diagnostics` | Preserved `journalctl` and `dmesg` support |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| (None) | N/A | N/A | N/A | N/A |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `chain.diagnosticSnapshot()` | `chain.use(DiagnosticsProvider).snapshot()` | Renamed to `snapshot()` and moved to provider composition |
| `chain.logs()` | `chain.use(DiagnosticsProvider).logs()` | Moved to provider composition |
| `chain.service()` | `chain.use(SystemProvider).service()` | Moved to provider composition |
| `chain.rebootAndWait()` | `chain.use(SystemProvider).rebootAndWait()` | Moved to provider composition |
| `chain.hasCommands()` | `chain.use(SystemProvider).hasCommands()` | Moved to provider composition |

## Technical Debt / Cleanup Observations
- **Unused Types in Client-Fluent**: While the methods were successfully removed from `FluentChainBuilder` (Clean Break), the corresponding type definitions (`RebootOptions`, `ServiceHelper`, `LogsOptions`, `SnapshotOptions`, etc.) remain in `packages/client/client-fluent/src/chain-builder.ts`. These types are now duplicated in the provider packages (`provider-system/src/types.ts` and `provider-diagnostics/src/types.ts`).

## Recommendations
1. **[LOW]** Remove legacy type definitions from `packages/client/client-fluent/src/chain-builder.ts` to avoid confusion and duplication, as the canonical types now reside in their respective provider packages.
