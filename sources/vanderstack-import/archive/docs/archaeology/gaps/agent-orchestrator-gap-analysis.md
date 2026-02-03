# Gap Analysis: agent-orchestrator

## Summary
- **Reviewer**: Jules
- **Date**: 2024-05-18
- **Commits Reviewed**: 10
- **Patterns Found**: 6

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| AgentSatchel | `packages/client-impl/src/agent/satchel.ts` | `packages/providers/provider-satchel/src/satchel.ts` | Implementation largely preserved, but metadata envelope (createdAt, secretCount, tags) seems to be simplified or removed in the export format. |
| Zero to One Runbook | `packages/runbooks/zero-to-one` | `packages/runbooks/zero-to-one` | Fully preserved. |
| KubernetesProvider | `packages/client-impl/src/providers/kubernetes.ts` | `packages/providers/provider-kubernetes` | Preserved and expanded into a full package. Docs match historical `f6a8241`. |
| DockerComposeProvider | `packages/client-impl/src/providers/docker-compose.ts` | `packages/providers/provider-docker-compose` | Preserved and expanded into a full package. Docs match historical `f427a8b`. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| AgentOrchestrator | `packages/client-impl/src/agent/orchestrator.ts` | ~300 | CRITICAL | `git show d07d327:packages/client-impl/src/agent/orchestrator.ts` |
| JulesClient (Agent API) | `packages/client-impl/src/agent/jules-client.ts` | ~500 | CRITICAL | `git show b839ff8:packages/client-impl/src/agent/jules-client.ts` |
| TailscaleClient (API) | `packages/client-impl/src/agent/tailscale-client.ts` | ~400 | HIGH | `git show b839ff8:packages/client-impl/src/agent/tailscale-client.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| JulesClient (Agent) | `provider-claude` | The name `JulesClient` is used in `provider-claude` but it refers to "Claude Code" (NVM for Claude), not the Google Jules Agent API. The original agent orchestration capability is lost. |
| TailscaleClient (API) | `provider-tailscale` | `provider-tailscale` wraps the local CLI (`tailscale up`, etc.). The historical `TailscaleClient` (API for creating auth keys, ACLs) is missing or merged incompletely. `TailscaleApiProvider` which exposed the API client is missing. |

## Recommendations
1. **[CRITICAL]** Recover `JulesClient` (Google Jules API client) from commit `b839ff8`. This is the core of the agent orchestration capability. Restore it as `@mset/provider-jules` or similar.
2. **[CRITICAL]** Recover `AgentOrchestrator` from commit `d07d327`. This high-level logic coordinated Satchel, Tailscale, and Jules. It should likely live in a new package like `@mset/agent-orchestrator` or within `@mset/client`.
3. **[HIGH]** Recover `TailscaleClient` (API version) from `b839ff8`. The current `provider-tailscale` is CLI-only. We need the API client to generate ephemeral auth keys for agents. Consider splitting into `@mset/provider-tailscale-cli` and `@mset/provider-tailscale-api`.
4. **[MEDIUM]** Restore `AgentSatchel` metadata. The current implementation in `provider-satchel` seems to have lost the metadata envelope (createdAt, tags) during serialization. Check `git show 33e37fe:packages/client-impl/src/agent/satchel.ts` and restore if needed for auditability.
