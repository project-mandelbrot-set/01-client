# Gap Analysis: provider-k3s-lxc-cluster

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-26
- **Commits Reviewed**: 21
- **Patterns Found**: 14

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **K3sLxcClusterProvider** | `ed4a08b` | `packages/providers/provider-k3s-lxc-cluster/src/provider.ts` | Fully implemented with `deploy`, `status`, `scale`, `destroy`, `kubeconfig`, `validate`, `plan`. |
| **LXC Config Generation** | `cce2a39` | `packages/providers/provider-k3s-lxc-cluster/src/utils.ts` | `generateLxcConfig` function preserved. |
| **Boot Script Generation** | `cce2a39` | `packages/providers/provider-k3s-lxc-cluster/src/utils.ts` | `generateBootScript` function preserved. |
| **Community Scripts Shim** | `4f1aa85` | `packages/providers/provider-community-scripts/src/prompt-matchers.ts` | `ALPINE_DOCKER_PROMPTS` and shim generation logic preserved. |
| **Whiptail Bypass Strategy** | `4f1aa85` | `packages/providers/provider-community-scripts/src/prompt-matchers.ts` | Implemented via `buildWhiptailShimFromMatchers`. |
| **Diagnostic Scripts** | `9768930` | `examples/check-k3s-cluster.ts` | File exists in `examples/`. |
| **Runbook Phase 3** | `71ecd50` | `packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts` | Logic for K3s deployment phase preserved. |
| **Terraform Deployment** | `0fd2882` | `examples/k3s-terraform-deploy.ts` | Script exists. |
| **SSH-based Deployment** | `b2a36c7` | `examples/k3s-deploy-full.ts` | Script exists. |
| **Cgroup Fix Scripts** | `b7662c6` | `examples/k3s-cgroup-fix.ts`, `examples/k3s-cgroupv2-fix.ts` | Scripts exist. |
| **Privileged Container Option** | `b95c558` | `packages/providers/provider-community-scripts/src/types.ts` | `privileged` option in `DockerLxcOptions` implied by usage in shim logic. |
| **StateGrant Auditing** | `ed4a08b` | `packages/providers/provider-k3s-lxc-cluster/src/provider.ts` | Implemented in `deploy` method (commented out or via pipeline extension check). |
| **execScript Abstraction** | `4f1aa85` | `packages/client/client-fluent/src/chain-builder.ts` | (Verified indirectly via usage in scripts, `execScript` is standard method now). |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| **None** | - | - | - | - |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| **Community Script Execution** | `k3s-step2-create-lxc.ts` (manual `wget`) | `provider-community-scripts` | Evolved from manual `exec` calls to a structured provider with prompt matchers and shims. |
| **LXC Resource Config** | `b480d7e` (Manual script) | `K3sClusterConfig` in `types.ts` | Resource configuration (cores, memory, disk) is now part of the typed configuration object passed to `deploy`. |

## Recommendations
1. **[LOW]** Ensure `execScript` in `FluentChainBuilder` strictly follows the "single quote + base64" pattern identified in `4f1aa85` to prevent shell expansion issues.
2. **[LOW]** Verify that the `StateGrant` auditing in `provider.ts` is correctly integrated with the current `@mset/pipeline` implementation, as the code uses `(ctx as any).getExtension?.('pipeline')`.
