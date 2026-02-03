# Gap Analysis: provider-registry

## Summary
- **Reviewer**: Jules
- **Date**: 2025-02-05
- **Commits Reviewed**: 15
- **Patterns Found**: 5

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| **ProviderRegistry Class** | `3ba93e7`: `packages/provider-registry/src/registry.ts` | `packages/providers/provider-registry/src/registry.ts` | Immutable, type-safe registry implementation fully preserved. |
| **Extension/Provider Discovery** | `a507c31`: `packages/extension-registry` | `packages/tooling/extension-registry` | Global discovery functions (`listProviders`, `registerProvider`) preserved for Agent usage. |
| **Standard Provider Metadata** | `63562e8`: `packages/client/src/providers.ts` | `packages/client/src/providers.ts` | Side-effect registration of standard provider metadata (without heavy imports) is preserved. |
| **Unwrap Handler Registry** | `b50ab0f`: `packages/client/client-fluent/src/unwrap.ts` | `packages/client/client-fluent/src/unwrap.ts` | Registry for custom code generation handlers is preserved. |
| **Provider Registry Docs** | `49618fa`: `packages/providers/provider-registry/README.md` | `packages/providers/provider-registry/README.md` | Comprehensive documentation preserved. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| **Fluent Registry Integration** | `6500333`: `packages/client-fluent/src/fluent-context.ts` | 32, 97-121 | MEDIUM | `git show 6500333:packages/client-fluent/src/fluent-context.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `FluentContext` | `FluentChainBuilder` | The fluent API engine switched from a dedicated `FluentContext` class to a `FluentChainBuilder` (Proxied Thenable). In this transition, the ability to inject a `ProviderRegistry` via options (`createFluentContext({ registry })`) was lost. The new builder hardcodes `SshProvider` usage or relies on explicit `.use()` composition, losing the dynamic lookup capability for core methods. |

## Recommendations
1. **[MEDIUM] Restore Registry Injection**: The `FluentChainBuilder` should accept an optional `ProviderRegistry` in `MsetOptions`. Methods like `.ssh()` and `.vault()` should check this registry before defaulting to the standard providers. This restores the dependency injection capability for advanced testing and enterprise customization.
   - *Action*: Update `MsetOptions` to include `registry?: ProviderRegistry`.
   - *Action*: Update `FluentChainBuilder` methods to use `this.options.registry?.get('ssh') ?? SshProvider`.
