# Gap Analysis: provider-kubernetes

## Summary
- **Reviewer**: Jules (AI Agent)
- **Date**: 2025-02-18
- **Commits Reviewed**: 19
- **Patterns Found**: 15

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `KubernetesProvider` | `packages/provider-kubernetes` (commit `01ea758`) | `packages/providers/provider-kubernetes/src/provider.ts` | Defined using `defineProvider` with `localExecOrThrow`. |
| `kubectl`, `apply`, `delete` | `packages/provider-kubernetes` (commit `01ea758`) | `packages/providers/provider-kubernetes/src/provider.ts` | Core methods preserved. |
| `waitForPod` helper | `packages/provider-kubernetes` (commit `6fd39ee`) | `packages/providers/provider-kubernetes/src/provider.ts` | Typed helper preserved. |
| `getNodes`, `getPods` helpers | `packages/provider-kubernetes` (commit `6fd39ee`) | `packages/providers/provider-kubernetes/src/provider.ts` | Typed helpers preserved. |
| `SealedSecretsProvider` | `packages/providers/provider-sealed-secrets` (commit `27a6da1`) | `packages/providers/provider-sealed-secrets/src/provider.ts` | Preserved with `seal` and `verifyCertificate`. |
| `TerraformProvider` | `packages/provider-terraform` (commit `01ea758`) | `packages/providers/provider-terraform/src/provider.ts` | Preserved with `init`, `plan`, `apply`. |
| `LongRunningProvider` | `packages/providers/provider-long-running` (commit `4abd482`) | `packages/providers/provider-long-running/src/index.ts` | Preserved as `file-transfer` and `long-running-exec`. |
| `generateLxcConfig` | `packages/client-impl` (commit `c3b358f`) | `packages/providers/provider-k3s-lxc-cluster/src/utils.ts` | Preserved as utility function. |
| `Antigravity` Case Study Scripts | `examples/deploy-antigravity-full.ts` (commit `4abd482`) | `examples/deploy-antigravity-full.ts` | Scripts are preserved in `examples/`. |
| `strict: true` in `exec` | `packages/client/client-fluent` (commit `7ff3f5f`) | `packages/client/client-fluent/src/chain-builder.ts` | DX feature preserved. |
| `requireOutput: true` in `exec` | `packages/client/client-fluent` (commit `7ff3f5f`) | `packages/client/client-fluent/src/chain-builder.ts` | DX feature preserved. |
| `result.json()`, `result.lines()` | `packages/client/client-fluent` (commit `7ff3f5f`) | `packages/client/client-fluent/src/chain-builder.ts` | DX feature preserved. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `DeploymentStateMachine` | `packages/client-impl/src/deploy/state-machine.ts` (commit `2d1ade9`) | 244 | HIGH | `git show 2d1ade9:packages/client-impl/src/deploy/state-machine.ts` |
| `EphemeralDockerFactory` | `packages/client-impl/src/testing/ephemeral-docker-factory.ts` (commit `2d1ade9`) | 147 | HIGH | `git show 2d1ade9:packages/client-impl/src/testing/ephemeral-docker-factory.ts` |
| `EphemeralLxcFactory` | `packages/client-impl/src/testing/ephemeral-factory.ts` (commit `2d1ade9`) | 195 | HIGH | `git show 2d1ade9:packages/client-impl/src/testing/ephemeral-factory.ts` |
| `OrphanDetector` | `packages/client-impl/src/testing/orphan-detector.ts` (commit `2d1ade9`) | 120 | MEDIUM | `git show 2d1ade9:packages/client-impl/src/testing/orphan-detector.ts` |
| Kubernetes Gherkin Steps | `packages/client-impl/experiments/src/providers/kubernetes/steps/mutating/cluster.steps.ts` (commit `6a2133e`) | 74 | MEDIUM | `git show 6a2133e:packages/client-impl/experiments/src/providers/kubernetes/steps/mutating/cluster.steps.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `execCommand` (spawn) | `localExecOrThrow` | Provider implementations now use the standardized `localExecOrThrow` from `@mset/contrib` (or `provider-core`) instead of raw `spawn` calls, providing better error handling and consistency. |
| `K3sClusterConfig` location | `packages/provider-k3s-lxc-cluster/src/provider.ts` | `packages/providers/provider-k3s-lxc-cluster/src/types.ts` | Configuration types moved to dedicated `types.ts` file. |

## Recommendations
1. **[HIGH]** Recover `DeploymentStateMachine` and Ephemeral Factories (`EphemeralDockerFactory`, `EphemeralLxcFactory`) into `packages/tooling/testing` or a new `@mset/deploy` package. These are critical for robust testing and deployment workflows.
2. **[MEDIUM]** Recover Kubernetes Gherkin step definitions into `packages/client/runbook` to enable BDD scenarios for Kubernetes.
3. **[LOW]** Ensure `Antigravity` case study documentation is fully indexed or migrated to `docs/case-studies/` if not already present in `examples/`.
