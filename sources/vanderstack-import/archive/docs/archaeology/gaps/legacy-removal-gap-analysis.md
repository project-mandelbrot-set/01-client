# Gap Analysis: legacy-removal

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-28
- **Commits Reviewed**: 25
- **Patterns Found**: 14

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **Docker Compose** | `packages/client-impl/src/providers/docker-compose.ts` | `packages/providers/provider-docker-compose/` | Graduated from experiments; type-safe implementation. |
| **Terraform** | `packages/client-impl/src/providers/terraform.ts` | `packages/providers/provider-terraform/` | Graduated from experiments. |
| **Tailscale** | `packages/client-impl/src/providers/tailscale-provider.ts` | `packages/providers/provider-tailscale/` | Evolved to use `defineProvider`; `waitForHealthy` logic changed to `waitForPeer`. |
| **Ansible** | `packages/client-impl/src/providers/ansible.ts` | `packages/providers/provider-ansible/` | Re-implemented using `defineProvider`; `ping` mapped to `adHoc`. |
| **System Ops** | `FluentChainBuilder.hasCommands()` | `packages/providers/provider-system/` | Moved to `SystemProvider.hasCommands()`. |
| **Reboot Ops** | `FluentChainBuilder.rebootAndWait()` | `packages/providers/provider-system/` | Moved to `SystemProvider.rebootAndWait()`. |
| **Service Ops** | `FluentChainBuilder.service()` | `packages/providers/provider-system/` | Moved to `SystemProvider.service()`. |
| **Logs** | `FluentChainBuilder.logs()` | `packages/providers/provider-diagnostics/` | Moved to `DiagnosticsProvider.logs()`. |
| **Snapshots** | `FluentChainBuilder.diagnosticSnapshot()` | `packages/providers/provider-diagnostics/` | Moved to `DiagnosticsProvider.snapshot()` (implied, confirmed existence of provider). |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| **Ansible Syntax Check** | `packages/client-impl/src/providers/ansible.ts` | 21 | MEDIUM | `git show 0a2db3b:packages/client-impl/src/providers/ansible.ts` |
| **Legacy TypedMset** | `packages/client/client-fluent/src/typed-mset.ts` | 1-331 | LOW | `git show 56a372c:packages/client/client-fluent/src/typed-mset.ts` |
| **Legacy TypedChain** | `packages/client/client-fluent/src/typed-chain.ts` | 1-228 | LOW | `git show 56a372c:packages/client/client-fluent/src/typed-chain.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| **Tailscale waitForHealthy** | `waitForHealthy(timeout)` | `waitForPeer(hostname, options)` | Legacy checked *self* status; new checks specific *peer* status. Self-readiness is now implicit in `up()` or `status()`. |
| **Provider Composition** | `chain.logs()`, `chain.service()` | `chain.use(SystemProvider).service()` | Direct methods removed from `FluentChainBuilder` in favor of `.use()` composition pattern to reduce bloat. |
| **Topology Safety** | `typedMset<T>()` | `mset().inspectTopology()` | Compile-time static topology checks replaced by runtime topology tracking and introspection. |
| **Ansible Ping** | `ping()` method | `adHoc(..., { module: 'ping' })` | Dedicated method removed in favor of generic ad-hoc command execution. |

## Recommendations
1.  **[MEDIUM]** Restore `syntaxCheck` to `AnsibleProvider`. It is a useful pre-flight check that was lost during the migration.
2.  **[LOW]** Update documentation to explicitly mention `waitForPeer` as the replacement for connectivity checks, clarifying that `up()` handles local readiness.
3.  **[LOW]** Verify if `DiagnosticsProvider` implements `snapshot()` (inferred from context but not verified in detail due to tool limitations).
