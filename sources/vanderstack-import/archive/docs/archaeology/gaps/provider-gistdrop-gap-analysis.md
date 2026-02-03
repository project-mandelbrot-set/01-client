# Gap Analysis: provider-gistdrop

## Summary
- **Reviewer**: Jules
- **Date**: 2025-05-18
- **Commits Reviewed**: 5
- **Patterns Found**: 8

## Patterns Preserved ✅

| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **Gist Drop Workflow** | `packages/client-impl/scripts/agent-bootstrap.ts` | `packages/providers/provider-gistdrop/src/provider.ts` | The core `prepare` -> `deploy` -> `cleanup` workflow is fully preserved in the provider API. |
| **Satchel Encryption** | `packages/client-impl/src/agent/satchel.ts` | `@mset/provider-satchel` | The encryption logic (AES-256-GCM + scrypt) is preserved via dependency on `provider-satchel`. |
| **One-Liner Generation** | `examples/generate-bootstrap-oneliner.ts` | `packages/providers/provider-gistdrop/src/provider.ts` | The `generateBootstrapScript` logic is now a first-class method on the provider API. |
| **Example Scripts** | `examples/gistdrop-full-automation.ts` | `examples/gistdrop-full-automation.ts` | The full automation example script is preserved almost verbatim. |
| **Example Scripts** | `examples/generate-bootstrap-oneliner.ts` | `examples/generate-bootstrap-oneliner.ts` | The manual generation script is preserved. |

## Patterns Missing 🔴

| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| **AgentOrchestrator** | `packages/client-impl/src/agent/orchestrator.ts` | 294 | MEDIUM | `git show d07d327:packages/client-impl/src/agent/orchestrator.ts` |
| **JulesClient** | `packages/client-impl/src/agent/jules-client.ts` | 142 | HIGH | `git show 9c4427c:packages/client-impl/src/agent/jules-client.ts` |
| **GistClient** | `packages/client-impl/src/agent/gist-client.ts` | 107 | LOW | `git show 86f1eab:packages/client-impl/src/agent/gist-client.ts` |
| **Gherkin Tests** | `packages/client-impl/tests/features/agent-orchestration.feature` | 150 | MEDIUM | `git show 86f1eab:packages/client-impl/tests/features/agent-orchestration.feature` |

## Patterns Evolved 🔄

| Historical | Current | What Changed |
|------------|---------|--------------|
| `AgentOrchestrator` (Class) | `GistDropProvider` (Provider) | The orchestration logic was refactored from a dedicated class into the `GistDropProvider` following the `defineProvider` pattern. The specific "Agent Task" state machine was lost in favor of a stateless provider API. |
| `GistClient` (Class) | Inline `fetch` | The standalone `GistClient` wrapper was removed. Gist operations are now implemented directly within `provider.ts` using `fetch`. |
| CLI Scripts | Modular Package | One-off scripts like `agent-bootstrap.ts` were converted into a reusable NPM package `@mset/provider-gistdrop`. |

## Recommendations
1.  **[HIGH] Restore `JulesClient`**: The complete loss of `JulesClient` means there is currently no standardized way to interact with the Jules agent API. This should be restored as a proper provider (`@mset/provider-jules`).
2.  **[MEDIUM] Restore Gherkin Scenarios**: The `agent-orchestration.feature` contained valuable integration scenarios that verified the end-to-end bootstrap flow. These should be ported to `packages/client/runbook`.
3.  **[LOW] Extract `GistClient`**: While inline fetch works, extracting `GistClient` back out (or into `@mset/provider-gist`) would improve testability and reuse.
