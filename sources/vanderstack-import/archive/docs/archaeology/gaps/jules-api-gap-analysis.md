# Gap Analysis: jules-api

## Summary
- **Reviewer**: Jules
- **Date**: 2025-05-18
- **Commits Reviewed**: 3
- **Patterns Found**: 6

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `SatchelProvider` | `9c4427c:packages/client-impl/src/providers/satchel-provider.ts` | `packages/providers/provider-satchel` | Logic preserved; `exportToEnv` moved to `GistDrop` logic. |
| `GistDrop` Pattern | `a413ed3:packages/client-impl/scripts/agent-bootstrap.ts` | `packages/providers/provider-gistdrop` | Fully productized into `GistDropProvider`. |
| `AgentSatchel` (Encryption) | `9c4427c:packages/client-impl/src/agent/satchel.ts` | `packages/providers/provider-satchel/src/satchel.ts` | Crypto logic (AES-256-GCM + Scrypt) preserved. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `JulesClient` | `82439cc:packages/client-impl/src/agent/jules-client.ts` | 341 | **CRITICAL** | `git show 82439cc:packages/client-impl/src/agent/jules-client.ts` |
| `AgentOrchestrator` | `a413ed3:packages/client-impl/src/agent/orchestrator.ts` | 280 | **CRITICAL** | `git show a413ed3:packages/client-impl/src/agent/orchestrator.ts` |
| `TailscaleClient` (API) | `82439cc:packages/client-impl/src/agent/tailscale-client.ts` | 289 | **HIGH** | `git show 82439cc:packages/client-impl/src/agent/tailscale-client.ts` |
| `JulesInspector` | `9c4427c:packages/client-impl/src/agent/jules-inspector.ts` | 182 | **HIGH** | `git show 9c4427c:packages/client-impl/src/agent/jules-inspector.ts` |
| `Probe Scripts` | `9c4427c:packages/client-impl/scripts/probe-*.ts` | 150+ | LOW | `git show 9c4427c:packages/client-impl/scripts/probe-activities.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `TailscaleClient` | `TailscaleProvider` | Historical client used HTTP API for ephemeral keys. Current provider is a CLI wrapper (`tailscale status`). **Auth Key generation capability is LOST.** |
| `SatchelProvider` | `SatchelProvider` | API changed from `ctx.use(SatchelProvider)` (legacy) to `defineProvider`. `exportToEnv` helper removed from Provider surface area. |

## Recommendations
1. **[CRITICAL]** Restore `JulesClient` to allow the agent to self-replicate and manage sessions programmatically. This is the core "Agent" capability.
2. **[CRITICAL]** Restore `AgentOrchestrator` logic, potentially as a `JulesAgentProvider` or `AgentOrchestrationExtension`, to manage the lifecycle of sub-agents.
3. **[HIGH]** Re-implement `TailscaleClient`'s HTTP API logic (specifically `createAgentAuthKey`) within `TailscaleProvider` or a new `TailscaleApiProvider` to allow agents to generate keys for new nodes/agents.
4. **[HIGH]** Recover `JulesInspector` logic into `@mset/agent-errors` or a new observability package to support the "Session Audit" workflows described in `agent-observability-scenarios.md`.
