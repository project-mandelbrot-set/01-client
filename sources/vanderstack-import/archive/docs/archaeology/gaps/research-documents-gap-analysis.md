# Gap Analysis: research-documents

## Summary
- **Reviewer**: Jules
- **Date**: 2024-10-24
- **Commits Reviewed**: 14
- **Patterns Found**: 28

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| Pit of Success Philosophy | `docs/philosophy/pit_of_success.md` | `docs/philosophy/pit_of_success.md` | Core tenets preserved. |
| Research Corpus | `packages/client-impl/docs/research/` | `docs/archaeology/corpus/` | Most research docs recovered (e.g., `execution-model-design.md`). |
| Testing Ethos | `testing-ethos.md` | `docs/guides/testing-ethos.md` | Preserved "Two-Tier Testing" concept. |
| Trace Executor | `TraceExecutor` (client-impl) | `@mset/exec-trace` | Refactored into standalone package. |
| Mock Executor | `MockExecutor` (client-impl) | `@mset/executor` | Simplified implementation exists. |
| Fluent Chain | `ChainBuilder` | `@mset/client-fluent` | Evolved into `FluentChainBuilder`. |
| Runbook DSL | `defineGiven/When/Then` | `@mset/runbook` | DSL structure preserved. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| JulesClient | `packages/client-impl/src/agent/jules-client.ts` | ~340 | **CRITICAL** | `git show 82439cc:packages/client-impl/src/agent/jules-client.ts` |
| Tailscale Agent API | `packages/client-impl/src/agent/tailscale-client.ts` | ~200 | **HIGH** | `git show 82439cc:packages/client-impl/src/agent/tailscale-client.ts` |
| AgentOrchestrator | `packages/client-impl/src/agent/orchestrator.ts` | TBD | **HIGH** | `git show d07d327:packages/client-impl/src/agent/orchestrator.ts` |
| GistClient | `packages/client-impl/src/agent/gist-client.ts` | TBD | **MEDIUM** | `git show 82439cc:packages/client-impl/src/agent/gist-client.ts` |
| Gherkin Features | `packages/client-impl/tests/features/*.feature` | 17 files | **HIGH** | `git show 245d9a3:packages/client-impl/tests/features/` |
| Step Definitions | `packages/client-impl/runbooks/steps/bundles/*.ts` | ~13 files | **HIGH** | `git show 245d9a3:packages/client-impl/runbooks/steps/bundles/` |
| GistDropProvider | `packages/client-impl/src/providers/gist-drop.ts` | TBD | **MEDIUM** | `git show 82439cc:packages/client-impl/src/providers/gist-drop.ts` |
| CommunityScript Wrappers | `packages/contrib/contrib/docs/...` (Design) | N/A | **MEDIUM** | See commit `cc62f83` for design |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `AgentSatchel` | `Satchel` (`@mset/provider-satchel`) | Evolved to `Satchel` class; metadata envelope and legacy encryption specifics might have changed. |
| `TailscaleClient` | `@mset/provider-tailscale` | The provider exists but focuses on CLI wrapping; direct API methods for key generation (`createAgentAuthKey`) are missing. |
| `MockExecutor` | `MockExecutor` (`@mset/executor`) | The historical `MockerExecutor` had a rule engine; current is simplified. |
| `FluentChainBuilder` | `@mset/client-fluent` | Now uses "Proxied Thenable" pattern; legacy methods like `logs`, `diagnosticSnapshot` moved to specific providers. |

## Recommendations
1.  **[CRITICAL] Recover Agent Foundations**: The entire Agent Orchestration layer (`JulesClient`, `AgentOrchestrator`, `TailscaleClient` API extensions) is missing. This is critical for the "Agent-First" vision. Recover these files immediately.
2.  **[HIGH] Restore Gherkin Suite**: The loss of 17+ feature files and step bundles represents a massive regression in test coverage and "living documentation". Restore the `features/` directory and adapt step definitions to the new `@mset/runbook` DSL.
3.  **[MEDIUM] Implement GistDrop**: The "Gist Drop" pattern is documented but the implementation is missing. Recover `GistClient` and implement `GistDropProvider`.
4.  **[MEDIUM] Community Scripts**: The design for `CommunityScriptProvider` was researched (commit `cc62f83`) but implementation is missing. Implement based on the design research.
