# Gap Analysis: define-provider-pattern

## Summary
- **Reviewer**: Jules
- **Date**: 2025-05-19
- **Commits Reviewed**: 1 (e4fecdb)
- **Patterns Found**: 6

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `TailscaleProvider` | `packages/client-impl/src/providers/tailscale-provider.ts` | `packages/providers/provider-tailscale/src/provider.ts` | Concept preserved; implementation shifted from API/Mixed to pure CLI wrapper. |
| Type-Safe Grants | `requires: { capabilities: ['execute'] }` | `.requires(capGrant('execute'))` | Syntax changed from object config to fluent builder, but type safety principle preserved. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `JulesProvider` | `packages/client-impl/experiments/src/providers/jules/provider.ts` | All | CRITICAL | `git show e4fecdb:packages/client-impl/experiments/src/providers/jules/provider.ts` |
| Provider Defaults (`defaults`) | `packages/client-impl/experiments/src/providers/jules/provider.ts` | 68 | MEDIUM | `git show e4fecdb:packages/client-impl/experiments/src/providers/jules/provider.ts` |
| `ProxmoxApiProvider` (Standalone) | `packages/client-impl/experiments/src/providers/proxmox-api/provider.ts` | All | LOW | `git show e4fecdb:packages/client-impl/experiments/src/providers/proxmox-api/provider.ts` |
| `ProxmoxShellProvider` (Standalone) | `packages/client-impl/experiments/src/providers/proxmox-shell/provider.ts` | All | LOW | `git show e4fecdb:packages/client-impl/experiments/src/providers/proxmox-shell/provider.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `defineConfigurableProvider` (Factory Object) | `defineProvider` (Fluent Builder) | Shifted from a configuration object (`{ name, create, requires }`) to a Fluent Builder API (`defineProvider(name).requires(...).build()`). The `defaults` configuration property was lost in this transition. |
| Split Proxmox Providers (`Api` vs `Shell`) | `ProxmoxProvider` (Unified) | Historical split between `ProxmoxApiProvider` (HTTP) and `ProxmoxShellProvider` (Exec) has been unified into a single `ProxmoxProvider` handling both via `verifyConnection` (API-like) and `pctExec` (Shell-like). |
| `TailscaleApiProvider` (HTTP) | `TailscaleProvider` (CLI) | Historical implementation appeared to use HTTP API (based on naming). Current implementation is a strict wrapper around `tailscale` CLI commands (`status --json`, `ssh`, etc.). |

## Recommendations
1. **[CRITICAL]** Restore `JulesProvider` if the "Jules" agent capability (Google Jules API interaction) is still part of the product vision. The entire agent subsystem appears missing.
2. **[MEDIUM]** Add `.withDefaults()` or similar method to `ProviderBuilder` in `packages/contrib/contrib/src/define-provider.ts`. The ability to define default configuration values was lost during the migration from `defineConfigurableProvider`, forcing consumers to manually handle undefined configs.
3. **[LOW]** Update `ProxmoxProvider` documentation to explicitly mention it supersedes the legacy split `ProxmoxApi`/`ProxmoxShell` providers to avoid confusion for users familiar with the old pattern.
