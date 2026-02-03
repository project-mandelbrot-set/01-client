# Gap Analysis: concurrency-streaming

## Summary
- **Reviewer**: Jules (AI Agent)
- **Date**: 2025-01-26
- **Commits Reviewed**: 16
- **Patterns Found**: 14 (across historical and current codebase)

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `createStreamExecutor` | `4ebd5d0:packages/core/provider-core/src/streaming.ts` | `packages/core/provider-core/src/streaming.ts` | Centralized abstraction fully preserved. |
| `IStreamingExecutor` | `3cf4639:packages/core/executor/src/types.ts` | `packages/core/executor/src/types.ts` | Interface preserved. |
| `RealStreamingExecutor` | `3cf4639:packages/core/executor/src/real/streaming.ts` | `packages/core/executor/src/real/streaming.ts` | Implementation preserved. |
| `ShellProvider.execStream` | `889a73c:packages/providers/provider-shell/src/provider.ts` | `packages/providers/provider-shell/src/provider.ts` | Uses `createStreamExecutor` correctly. |
| `SshConnection.execStream` | `10878af:packages/providers/provider-ssh/src/provider.ts` | `packages/providers/provider-ssh/src/provider.ts` | Uses `createStreamExecutor` correctly. |
| `ProxmoxAPI.pctExecStream` | `4fe3a2d:packages/providers/provider-proxmox/src/real.ts` | `packages/providers/provider-proxmox/src/real.ts` | Uses `createStreamExecutor` correctly. |
| `mset().execStream()` | `e8c7c35:packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | Fluent API integration preserved. |
| `StreamChunk` | `3cf4639:packages/core/executor/src/types.ts` | `packages/core/executor/src/types.ts` | Type definition preserved. |
| `executeLongRunning` | `4abd482:packages/providers/provider-long-running/src/long-running-exec.ts` | `packages/providers/provider-long-running/src/long-running-exec.ts` | "Ancient" pattern still exists and is exported. |
| `transferFile` | `cc6313a:packages/providers/provider-long-running/src/file-transfer.ts` | `packages/providers/provider-long-running/src/file-transfer.ts` | "Ancient" pattern still exists. |
| `transferViaRsync` | `7b29f83:packages/providers/provider-long-running/src/file-transfer.ts` | `packages/providers/provider-long-running/src/file-transfer.ts` | Still exists. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `createRealProxmoxAPI` | `4fe3a2d:packages/providers/provider-proxmox/src/real.ts` | `58` | MEDIUM | `git show 4fe3a2d:packages/providers/provider-proxmox/src/real.ts` |
| `ProxmoxStreamingProvider` | `b2971ad:packages/client-impl/src/providers/proxmox-streaming/provider.ts` | All | HIGH | `git show b2971ad:packages/client-impl/src/providers/proxmox-streaming/provider.ts` |

**Note on `ProxmoxStreamingProvider`**: This was part of `client-impl` which was deleted/obsoleted by the "Ultra-Modular" architecture. However, the functionality seems to have been merged into `@mset/provider-proxmox` (via `pctExecStream` in `real.ts`). So it might be "Evolved" rather than truly missing, but the specific class `ProxmoxStreamingProvider` is gone.

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `runCommandStream` (Proxmox) | `4fe3a2d` (Internal helper) | `packages/providers/provider-proxmox/src/real.ts` | It now uses `createStreamExecutor` internally instead of manual spawn handling, matching the refactor commit `4fe3a2d`. |
| `MockSshConnection.execStream` | `10878af:packages/providers/provider-ssh/src/mock-data.ts` | `packages/providers/provider-ssh/src/mock-data.ts` | Preserved but now part of a more robust mock implementation. |

## Recommendations
1. **[MEDIUM]** Evaluate `provider-long-running` for deprecation. The "Modern Era" streaming (AsyncGenerator) likely supersedes the `nohup`/polling hacks for many use cases, though `provider-long-running` might still be useful for *extremely* long tasks that survive disconnects. If it's kept, it should be documented as "Legacy/Resilient" vs "Streaming/Realtime".
2. **[LOW]** Ensure `ProxmoxStreamingProvider` capabilities (like `pctInteractive`) are fully covered by `@mset/provider-proxmox`. The historical code had a `pctInteractive` method that might be missing in the current `provider-proxmox`.
