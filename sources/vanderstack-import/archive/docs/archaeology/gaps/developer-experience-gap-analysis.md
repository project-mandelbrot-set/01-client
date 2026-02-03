# Gap Analysis: developer-experience

## Summary
- **Reviewer**: Jules
- **Date**: 2025-05-18
- **Commits Reviewed**: 13
- **Patterns Found**: 34

## Patterns Preserved ✅

| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **Topology Accessors** | `packages/core/topology` | `packages/core/topology/src/index.ts` | `runtimeAddHost`, `runtimeAddNode` preserved, but accessors like `getEdges` may be internal now. |
| **Strict Mode** | `packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | `strict: true` supported in `ExecOptions`. |
| **Require Output** | `packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | `requireOutput: true` supported in `ExecOptions`. |
| **Auto-Encode Multi-Line** | `packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | `exec()` automatically detects newlines and base64 encodes. |
| **Secret Discovery** | `packages/core/secrets/src/providers/vault.ts` | `packages/core/secrets/src/providers/vault.ts` | `findKey()` and `describe()` methods are fully preserved. |
| **Structured Results** | `packages/client/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | `ChainExecResult` has `.ok`, `.json()`, `.lines()`, `.firstLine()`. |
| **Agent Diagnostics** | `packages/core/executor/src/ssh/ssh-key-manager.ts` | `packages/core/executor/src/ssh/ssh-key-manager.ts` | `AgentDiagnosticError` with suggestions used in key resolution. |
| **Vault Auto-Detect** | `packages/core/secrets/src/providers/vault.ts` | `packages/core/secrets/src/providers/vault.ts` | `findProjectRoot` logic preserved. |
| **PTY Support** | `packages/core/executor/src/ssh/types.ts` | `packages/core/executor/src/ssh/types.ts` | `PtyOptions` and `normalizePtyOptions` preserved. |
| **Organized Steps** | `features/step_definitions/` | `packages/client/runbook/features/step_definitions/` | Structure moved to `packages/client/runbook` but fully preserved. |
| **Step Catalog Tags** | `features/step_definitions/` | `packages/client/runbook/features/step_definitions/` | `@step-catalog` and `@step` JSDoc tags preserved. |

## Patterns Missing 🔴

| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| **CloudflareClient** | `docs/retrospectives/agent-ergonomics/2025-12-28-gap-analysis-python-vs-mset.md` | N/A | **HIGH** | `git show ad38de5:docs/retrospectives/agent-ergonomics/2025-12-28-gap-analysis-python-vs-mset.md` |
| **FileTransfer** | `docs/retrospectives/agent-ergonomics/2025-12-28-gap-analysis-python-vs-mset.md` | N/A | **MEDIUM** | `git show ad38de5:docs/retrospectives/agent-ergonomics/2025-12-28-gap-analysis-python-vs-mset.md` |
| **SSH Topology Accessors** | `packages/core/topology` | N/A | **LOW** | `git show 88ebb47:packages/core/topology/src/index.ts` |

## Patterns Evolved 🔄

| Historical | Current | What Changed |
|------------|---------|--------------|
| **Gherkin Location** | `features/` | `packages/client/runbook/features/` | Gherkin features moved inside `client/runbook` package. |
| **Assert Grant** | `assertGrant` | `claim` | In `common.steps.ts`, usage changed to `claim` likely for testing convenience. |
| **Topology State** | `TopologyState` | `RuntimeTopologyState` | Renamed to `RuntimeTopologyState` in `client-fluent`. |

## Recommendations

1.  **[HIGH] Extract CloudflareClient**: The `CloudflareClient` class identified in `docs/retrospectives/agent-ergonomics/2025-12-28-gap-analysis-python-vs-mset.md` is a critical missing piece for DNS automation. It should be extracted into a new package `@mset/provider-cloudflare`.
2.  **[MEDIUM] Extract FileTransfer**: The `FileTransfer` utility (also in the same doc) provides essential file operations (upload/download via base64) that are currently missing from the core libraries. This should be added to `@mset/client-fluent` or `@mset/provider-fs`.
3.  **[LOW] Restore Topology Accessors**: While `RuntimeTopologyState` exists, the ergonomic accessors like `getEdges()` and `compactTopology()` from commit `88ebb47` might be useful to expose publicly if they aren't already.
