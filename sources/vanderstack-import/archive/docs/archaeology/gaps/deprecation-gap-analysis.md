# Gap Analysis: deprecation

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-22
- **Commits Reviewed**: 1
- **Patterns Found**: 3 Providers (DockerCompose, Ansible, Tailscale)

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `DockerComposeProvider` | `packages/client-impl/experiments/src/providers/docker-compose/provider.ts` | `packages/providers/provider-docker-compose/src/provider.ts` | Fully preserved and modularized. API matches exactly (`up`, `down`, `logs`, `build`, `ps`, `restart`). |
| `AnsibleProvider` | `packages/client-impl/src/providers/ansible.ts` | `packages/providers/provider-ansible/src/provider.ts` | Re-implemented using `defineProvider`. `playbook` method preserved. |
| `TailscaleProvider` | `packages/client-impl/src/providers/tailscale-provider.ts` | `packages/providers/provider-tailscale/src/provider.ts` | Re-implemented using `defineProvider`. `status`, `up`, `install`, `ping` preserved. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `AnsibleProvider.syntaxCheck` | `packages/client-impl/src/providers/ansible.ts` | 21 | MEDIUM | `git show c8f39cf:packages/client-impl/src/providers/ansible.ts` |
| `TailscaleProvider.install(options)` | `packages/client-impl/src/providers/tailscale-provider.ts` | 51 | LOW | `git show c8f39cf:packages/client-impl/src/providers/tailscale-provider.ts` |
| `TailscaleProvider.waitForHealthy` | `packages/client-impl/src/providers/tailscale-provider.ts` | 65 | MEDIUM | `git show c8f39cf:packages/client-impl/src/providers/tailscale-provider.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `AnsibleProvider.ping()` | `AnsibleProvider.adHoc()` | Legacy `ping` was a specific method. Current `adHoc` is generic (`-m ping`), allowing any module execution. This is a positive evolution (more flexible). |
| `TailscaleProvider` (CLI wrapper) | `TailscaleProvider` (Full API) | Legacy was simple wrappers. Current includes rich object parsing (`TailscalePeer` objects), `ssh` support, and `findPeer`. |
| `DockerComposeProvider` (Experimental) | `DockerComposeProvider` (Package) | Added `pull` and `exec` methods. Added `requires(capGrant('execute'))` and `requires(platGrant('linux'))` explicit grants. |

## Recommendations
1. **[MEDIUM]** Restore `AnsibleProvider.syntaxCheck`. While `adHoc` is flexible, `syntaxCheck` is a distinct, safe operation useful for validation before execution. It corresponds to `ansible-playbook --syntax-check`.
2. **[MEDIUM]** Evaluate `TailscaleProvider.waitForHealthy`. The current `waitForPeer` handles waiting for *others*, but waiting for *self* to be ready (legacy `waitForHealthy`) is useful after `up`.
3. **[LOW]** Consider restoring `userspace` option for `TailscaleProvider.install` if non-root installation is a requirement, though the current implementation (curl | sh) implies standard installation.
