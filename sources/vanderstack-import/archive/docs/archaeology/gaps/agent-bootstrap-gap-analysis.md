# Gap Analysis: agent-bootstrap

## Summary
- **Reviewer**: Jules
- **Date**: 2025-10-25
- **Commits Reviewed**: 3 (d1cfddf, a413ed3, 86f1eab)
- **Patterns Found**: 5

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **Gist Drop Bootstrap** | `packages/providers/provider-gistdrop` | `packages/providers/provider-gistdrop/src/provider.ts` | Fully preserved including `prepare`, `deploy`, `cleanup` and bootstrap script generation. |
| **Gist Client** | `packages/client-impl/src/agent/gist-client.ts` | `packages/providers/provider-gist/src/provider.ts` | Logic preserved as `GistProvider`. |
| **Agent Satchel** | `packages/client-impl/src/agent/satchel.ts` | `packages/providers/provider-satchel/src/satchel.ts` | Preserved as `SatchelProvider` with encryption/decryption logic. |
| **Tailscale Provider** | `packages/client-impl/src/agent/tailscale-client.ts` | `packages/providers/provider-tailscale/src/provider.ts` | Core functionality (status, ssh, up, down) preserved. |
| **Bootstrap Script** | `scripts/bootstrap.sh` | `scripts/bootstrap.sh` | Bash script matches historical logic (download satchel -> decrypt -> clone -> install). |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| **Jules Client** | `packages/client-impl/src/agent/jules-client.ts` | All | **CRITICAL** | `git show a413ed3:packages/client-impl/src/agent/jules-client.ts` |
| **Agent Orchestrator** | `packages/client-impl/src/agent/orchestrator.ts` | All | **CRITICAL** | `git show a413ed3:packages/client-impl/src/agent/orchestrator.ts` |
| **Tailscale OAuth** | `packages/client-impl/src/agent/tailscale-client.ts` | 67-154 | **HIGH** | `git show a413ed3:packages/client-impl/src/agent/tailscale-client.ts` |
| **Agent Workflows** | `packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts` | All | **MEDIUM** | `git show a413ed3:packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| **Tailscale Client** | `TailscaleProvider` | Moved from client-impl class to Provider architecture. Lost OAuth support (client ID/secret) and token refresh logic. |
| **Claude Provider** | `N/A` | `packages/providers/provider-claude` exists but implements "NVM for Claude Code" (profile switching), NOT the Jules/Agent API client found in history. |

## Recommendations
1. **[CRITICAL]** Restore `JulesClient` functionality. The historical code contained specific logic for interacting with the Jules API (listing sources, streaming activities) which is completely missing. This should likely be restored as `@mset/provider-jules` or similar.
2. **[CRITICAL]** Restore `AgentOrchestrator` logic. This was the high-level brain that coordinated the Gist Drop, Tailscale, and Jules API interactions. Without it, we have the "tools" (GistDropProvider) but not the "manager".
3. **[HIGH]** Add OAuth support back to `TailscaleProvider`. The current provider only supports `authKey`. The historical code had robust OAuth token exchange and refreshing which is needed for long-running agents.
4. **[MEDIUM]** Migrate the Agent Orchestration Gherkin tests. The historical `agent-orchestration.feature` covered the full lifecycle and should be ported to the new `packages/runbooks` structure.
