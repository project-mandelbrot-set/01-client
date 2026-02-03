# Gap Analysis: phase-model

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-26
- **Commits Reviewed**: 2
- **Patterns Found**: 7

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| RunbookState (Phased) | `4c218be:packages/client-impl/experiments/src/steps/runbook-state.ts` | `packages/client/runbook/src/state.ts` | The core "Phantom Type" state machine is preserved, though properties have evolved. |
| defineGiven (Phase Transition) | `4c218be:packages/client-impl/experiments/src/steps/step-dsl.ts` | `packages/client/runbook/src/dsl.ts` | The DSL enforcing phase transitions (input -> output phase) is fully preserved. |
| defineWhen/Then (Read-Only) | `4c218be:packages/client-impl/experiments/src/steps/step-dsl.ts` | `packages/client/runbook/src/dsl.ts` | The restriction that When/Then steps cannot change phase is preserved. |
| Evidence Collection | `4c218be:packages/client-impl/experiments/src/steps/runbook-state.ts` | `packages/client/runbook/src/state.ts` | The `evidence` property for passing data between steps is preserved. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| DeploymentStateMachine | `2d1ade9:packages/client-impl/src/deploy/state-machine.ts` | 244 | **HIGH** | `git show 2d1ade9:packages/client-impl/src/deploy/state-machine.ts` |
| EphemeralDockerFactory | `2d1ade9:packages/client-impl/src/testing/ephemeral-docker-factory.ts` | 147 | **HIGH** | `git show 2d1ade9:packages/client-impl/src/testing/ephemeral-docker-factory.ts` |
| EphemeralLxcFactory | `2d1ade9:packages/client-impl/src/testing/ephemeral-factory.ts` | 195 | **HIGH** | `git show 2d1ade9:packages/client-impl/src/testing/ephemeral-factory.ts` |
| OrphanDetector | `2d1ade9:packages/client-impl/src/testing/orphan-detector.ts` | 120 | **MEDIUM** | `git show 2d1ade9:packages/client-impl/src/testing/orphan-detector.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| Node-Centric State | `node: INode<'execute'...>` | `ctx: IContext<CapGrant...>` | The central object in `RunbookState` changed from `INode` (legacy API) to `IContext` (modern Opt-In Architecture). This is a positive evolution aligning with core philosophy. |
| Phase Names | `'pending' \| 'active'` | `'pending' \| 'authorized' \| 'escalated'` | The phase model became more granular, distinguishing between basic access ('authorized') and privileged access ('escalated'). |

## Recommendations
1. **[HIGH]** Recover `DeploymentStateMachine` to `packages/client/runbook/src/deploy/` to support complex rollout scenarios with rollback capabilities, which are currently missing from the purely Gherkin-based runbooks.
2. **[HIGH]** Restore `EphemeralLxcFactory` and `EphemeralDockerFactory` to `packages/client/testing/` (or similar) to fulfill the "Testing Ethos" of isolated, disposable environments. The current `mset({ mock: true })` is good for unit tests, but true integration testing requires these ephemeral factories.
3. **[MEDIUM]** Implement `OrphanDetector` to ensure CI/CD hygiene, preventing leaked resources from failed test runs.
