# Gap Analysis: step-definitions

## Summary
- **Reviewer**: Jules
- **Date**: 2025-05-20
- **Commits Reviewed**: 14
- **Patterns Found**: 6

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `derivedStep` Builder | `37cede7:packages/runbook/src/derived.ts` | `packages/client/runbook/src/derived.ts` | The metadata-driven step builder exists and matches the historical implementation. |
| Fluent Execution Modes | `74c2bab:packages/client-fluent/src/chain-builder.ts` | `packages/client/client-fluent/src/chain-builder.ts` | `promoteToReal`, `promoteToMock` and per-step mode handling are preserved. |
| SSH Step Definitions | `550b2a5:features/step_definitions/ssh.steps.ts` | `packages/client/runbook/features/step_definitions/ssh.steps.ts` | SSH steps are preserved, though fewer in number than the historical full suite. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| Orchestration Feature Files | `b839ff8:packages/client-impl/tests/features/*.feature` | ~900 | **CRITICAL** | `git show b839ff8:packages/client-impl/tests/features/` |
| Unified Step Definitions | `d4b1afd:packages/client-impl/src/providers/*/steps/*.steps.ts` | ~1200 | **HIGH** | `git show d4b1afd:packages/client-impl/src/providers/` |
| JulesClient / JulesProvider | `b839ff8:packages/client-impl/src/agent/jules-client.ts` | ~300 | **HIGH** | `git show b839ff8:packages/client-impl/src/agent/jules-client.ts` |
| TailscaleApiProvider | `b839ff8:packages/client-impl/src/providers/tailscale-api-provider.ts` | ~60 | **MEDIUM** | `git show b839ff8:packages/client-impl/src/providers/tailscale-api-provider.ts` |
| Context Jumpstart Docs | `d4b1afd:docs/context-jumpstart/` | ~900 | **MEDIUM** | `git show d4b1afd:docs/context-jumpstart/` |
| Ansible Step Definitions | `944988d:packages/client-impl/tests/runbooks/steps/ansible.steps.ts` | ~230 | **HIGH** | `git show 944988d:packages/client-impl/tests/runbooks/steps/ansible.steps.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| Step Definition Location | `packages/client-impl/src/providers/*/steps/` | `packages/client/runbook/features/step_definitions/` | Steps are now centralized in `client/runbook` rather than co-located with providers in `client-impl`. |
| Runbook World | `packages/client-impl/tests/runbooks/steps/state.ts` | `packages/client/runbook/src/state.ts` | The world state management has been simplified and moved to the runbook package. |

## Recommendations
1. **[CRITICAL] Restore Orchestration Features**: The 9 missing feature files (`log-streaming.feature`, `secret-rotation.feature`, etc.) define the core "Agent" capabilities. These must be restored to `packages/client/runbook/features/integration/`.
2. **[HIGH] Port Unified Steps**: The step definitions for Ansible, Kubernetes, Docker, and Caddy (from commit `d4b1afd`) should be ported to `packages/client/runbook/features/step_definitions/` to enable full-stack testing.
3. **[HIGH] Restore Jules Components**: The `JulesClient` and `JulesProvider` logic provides essential agent self-reflection and session management capabilities that are currently missing.
4. **[MEDIUM] Restore Context Jumpstart**: The "Reality Dump" document (`2025-12-24-12-43-JUMPSTART...`) contains critical knowledge about the codebase's actual state versus its documentation, which is valuable for future maintenance.
