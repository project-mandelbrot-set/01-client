# Gap Analysis: authentication

## Summary
- **Reviewer**: Jules
- **Date**: 2025-02-17
- **Commits Reviewed**: 1 (a413ed3)
- **Patterns Found**: 4 (Gist Drop, Tailscale OAuth, Jules Client, Agent Orchestrator)

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| Gist Drop Pattern | `packages/client-impl/src/agent/orchestrator.ts` (logic) | `packages/providers/provider-gistdrop` | Logic promoted to dedicated provider. Implementation is robust and supports K8s deployment. |
| Gist Client | `packages/client-impl/src/agent/gist-client.ts` | `packages/providers/provider-gist` | Core CRUD operations preserved, but `delete` method is missing from `GistProvider` interface (though present in `GistDropProvider`). |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| Tailscale OAuth/API | `packages/client-impl/src/agent/tailscale-client.ts` | ~100 | **CRITICAL** | `git show a413ed3:packages/client-impl/src/agent/tailscale-client.ts` |
| JulesClient | `packages/client-impl/src/agent/jules-client.ts` | ~341 | **CRITICAL** | `git show a413ed3:packages/client-impl/src/agent/jules-client.ts` |
| AgentOrchestrator | `packages/client-impl/src/agent/orchestrator.ts` | ~250 | **HIGH** | `git show a413ed3:packages/client-impl/src/agent/orchestrator.ts` |
| Tailscale Key Gen | `packages/client-impl/src/agent/tailscale-client.ts` | ~50 | **HIGH** | `git show a413ed3:packages/client-impl/src/agent/tailscale-client.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `TailscaleClient` (HTTP) | `TailscaleProvider` (CLI) | Historical client was a pure HTTP wrapper for the Tailscale API (capable of generating keys via OAuth). Current provider is a wrapper around the `tailscale` CLI (only capable of operations supported by local binary). **LOST CAPABILITY**: Programmatic ephemeral key generation. |
| `GistDrop` (ad-hoc) | `GistDropProvider` (formal) | Historical implementation was embedded in `AgentOrchestrator`. Current implementation is a standalone, reusable provider with enhanced capabilities (e.g., `deploy` to K8s). |

## Recommendations
1. **[CRITICAL]** Restore `TailscaleAPI` functionality. The current `TailscaleProvider` lacks the ability to generate ephemeral auth keys, which is a prerequisite for the "Agent Bootstrap" flow. The historical `TailscaleClient` (HTTP-based) should be reintroduced, possibly as `TailscaleAdminProvider` or merged into the current provider as a separate mode.
2. **[CRITICAL]** Assess `JulesClient` relevance. If "Google Jules" is still a target agent runtime, the client must be recovered. If it has been superseded by `provider-claude` or similar, the `AgentOrchestrator` needs to be updated to be agnostic.
3. **[HIGH]** Reconstruct `AgentOrchestrator`. The orchestration logic (create satchel -> upload to gist -> dispatch task -> monitor) is currently missing. It should be rebuilt using the new `GistDropProvider` and the restored `TailscaleAPI` capabilities.
4. **[MEDIUM]** Add `delete` to `GistProvider`. The current `GistProvider` interface lacks a `delete` method, which is an inconsistency compared to the historical client and `GistDropProvider` usage.
