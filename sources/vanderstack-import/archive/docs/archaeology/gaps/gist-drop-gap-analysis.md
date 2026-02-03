# Gap Analysis: gist-drop

## Summary
- **Reviewer**: Jules
- **Date**: 2025-10-25
- **Commits Reviewed**: 3 (d1cfddf, a413ed3, 86f1eab)
- **Patterns Found**: 9

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| GistDropProvider | `packages/client-impl/src/agent/gist-client.ts` (implied logic) | `packages/providers/provider-gistdrop/src/provider.ts` | Fully modularized with `defineProvider`. |
| Satchel Encryption | `packages/client-impl/src/agent/satchel.ts` | `packages/providers/provider-satchel/src/satchel.ts` | Core AES-256-GCM logic preserved. Salt matches. |
| Bootstrap Script Generation | `examples/generate-bootstrap-oneliner.ts` (inline function) | `packages/providers/provider-gistdrop/src/provider.ts` (method `generateBootstrapScript`) | Logic moved from example to provider method. |
| Bootstrap Execution (Deploy) | `examples/gistdrop-full-automation.ts` | `packages/providers/provider-gistdrop/src/provider.ts` (method `deploy`) | Encapsulated in provider. Uses `kubectl` or SSH executor. |
| Ephemeral Gist Usage | `packages/client-impl/src/agent/orchestrator.ts` | `packages/providers/provider-gistdrop/src/provider.ts` | Uploads to secret gist, deletes on cleanup. |
| Passphrase Handling | `packages/client-impl/src/agent/orchestrator.ts` | `packages/providers/provider-gistdrop/src/provider.ts` | Supports env var injection and random generation. |
| Satchel Download via Curl | `scripts/agent-bootstrap.ts` | `packages/providers/provider-gistdrop/src/provider.ts` (inside generated script) | Uses `curl -sL` |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| AgentOrchestrator | `packages/client-impl/src/agent/orchestrator.ts` | Whole File | MEDIUM | `git show a413ed3:packages/client-impl/src/agent/orchestrator.ts` |
| Standalone Bootstrap Script | `scripts/agent-bootstrap.ts` | Whole File | LOW | `git show 86f1eab:packages/client-impl/scripts/agent-bootstrap.ts` |
| `GistClient` Class | `packages/client-impl/src/agent/gist-client.ts` | Whole File | LOW | `git show 86f1eab:packages/client-impl/src/agent/gist-client.ts` |
| Examples (Full Automation) | `examples/gistdrop-full-automation.ts` | Whole File | LOW | `git show d1cfddf:examples/gistdrop-full-automation.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `AgentOrchestrator` High-Level Flow | `GistDropProvider.deploy()` | The orchestrator logic (prepare -> upload -> exec -> cleanup) has been consolidated into the `deploy` method of the provider itself. |
| `GistClient` Helper | Inline `fetch` calls in `GistDropProvider` | Instead of a reusable `GistClient` class or using `@mset/provider-gist`, `GistDropProvider` makes direct `fetch` calls to GitHub API. Note: `@mset/provider-gist` exists but is not used here to avoid circular deps or for simplicity. |
| Static Bootstrap Script | Dynamic `generateBootstrapScript` | The bootstrap script is now dynamically generated within the provider code, allowing injection of specific URLs and variables, rather than being a static file on disk. |

## Recommendations
1. **[MEDIUM]** The `AgentOrchestrator` concept is missing. While `GistDropProvider` handles the mechanism, the higher-level coordination (Task + Session + GistDrop) is gone. Consider if a new "Orchestrator" package is needed or if this logic belongs in `runbooks`.
2. **[LOW]** `GistDropProvider` duplicates Gist API logic (fetch calls). It should ideally use `@mset/provider-gist` or share a common utility to handle authentication and API versioning consistently.
3. **[LOW]** Restore `examples/gistdrop-full-automation.ts` adapted to the new `GistDropProvider` API to serve as a reference implementation for users.
