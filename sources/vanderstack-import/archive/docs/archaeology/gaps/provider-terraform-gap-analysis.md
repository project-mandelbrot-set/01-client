# Gap Analysis: provider-terraform

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-24
- **Commits Reviewed**: 5
- **Patterns Found**: 4

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| K3s-Ready LXC Module | `0fd2882:infra/k3s-lxc` | `infra/k3s-lxc` | Fully preserved, including `main.tf` and `README.md`. |
| Example Pipeline | `0fd2882:examples/k3s-terraform-deploy.ts` | `examples/k3s-terraform-deploy.ts` | The pipeline script matches the historical version exactly. |
| Basic Provider API | `01ea758:packages/provider-terraform` | `packages/providers/provider-terraform` | Basic `init`, `plan`, `apply`, `destroy`, `output`, `version`, `validate`, `fmt`, `workspaceList`, `workspaceSelect`, `import` are present. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| Topology Emission | `99b8a81:packages/providers/provider-terraform/src/provider.ts` | ~100 | HIGH | `git show 99b8a81:packages/providers/provider-terraform/src/provider.ts` |
| Comprehensive README | `a6f807f:packages/providers/provider-terraform/README.md` | ~800 | MEDIUM | `git show a6f807f:packages/providers/provider-terraform/README.md` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| Provider Implementation | `01ea758` | `current` | The current implementation uses `defineProvider` similar to the historical one, but lacks the `getTopologyFromState` extension. The mocking logic is present but simplified compared to the full historical capabilities. |

## Recommendations
1. **[HIGH]** Restore `getTopologyFromState` in `packages/providers/provider-terraform/src/provider.ts` to enable topology tracking from Terraform state. This is critical for the "Trace by Default" philosophy and knowing what infrastructure was created.
2. **[MEDIUM]** Restore the comprehensive README from commit `a6f807f`. The current README is minimal and missing the detailed guide on usage, patterns, and pitfalls.
3. **[LOW]** Verify that the `infra/k3s-lxc` module is kept in sync with any updates to the Proxmox provider or K3s requirements.
