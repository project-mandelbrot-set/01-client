# Gap Analysis: handler-registry

## Summary
- **Reviewer**: Jules
- **Date**: 2024-05-23
- **Commits Reviewed**: 8
- **Patterns Found**: 16

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `ExecutionHandlerRegistry` | `packages/executor/src/handler-registry.ts` | `packages/core/executor/src/handler-registry.ts` | Moved to `core/executor` |
| `IExecutionHandler` | `packages/executor/src/handler.ts` | `packages/core/executor/src/handler.ts` | Moved to `core/executor` |
| Built-in Handlers (SSH, LXC, Docker, Tailscale, Local) | `packages/executor/src/handlers/*.ts` | `packages/core/executor/src/handlers/*.ts` | All 5 built-in handlers preserved |
| `SshExecutionHandler` auto-registration | `packages/providers/provider-ssh/src/index.ts` | `packages/providers/provider-ssh/src/index.ts` | Auto-registers via side-effect import |
| `RealExecutor` fail-fast static imports | `packages/executor/src/real/executor.ts` | `packages/core/executor/src/real/executor.ts` | Static imports and handler checks preserved |
| `ProviderRegistry` class | `packages/provider-registry/src/registry.ts` | `packages/providers/provider-registry/src/registry.ts` | Implements immutable registry pattern |
| `unwrap` with Handler Registry | `packages/client/client-fluent/src/unwrap.ts` | `packages/client/client-fluent/src/unwrap.ts` | Extensible `unwrap` with `UnwrapHandler` interface |
| `registerUnwrapHandler` API | `packages/client/client-fluent/src/unwrap.ts` | `packages/client/client-fluent/src/unwrap.ts` | Allows providers to register custom unwrap logic |
| `unwrap` smart default | `packages/client/client-fluent/src/unwrap.ts` | `packages/client/client-fluent/src/unwrap.ts` | Uses `formatArg` for default code generation |
| `StateRegistry` (SSH) | `packages/providers/provider-ssh/src/index.ts` | `packages/providers/provider-ssh/src/index.ts` | Module augmentation present |
| `StateRegistry` (Tailscale) | `packages/providers/provider-tailscale/src/index.ts` | `packages/providers/provider-tailscale/src/index.ts` | Module augmentation present |
| `StateRegistry` (Proxmox) | `packages/providers/provider-proxmox/src/index.ts` | `packages/providers/provider-proxmox/src/index.ts` | Module augmentation present |
| `StateRegistry` (Kubernetes) | `packages/providers/provider-kubernetes/src/index.ts` | `packages/providers/provider-kubernetes/src/index.ts` | Module augmentation present |
| `StateRegistry` (Docker Compose) | `packages/providers/provider-docker-compose/src/index.ts` | `packages/providers/provider-docker-compose/src/index.ts` | Module augmentation present |
| `StateRegistry` (Terraform) | `packages/providers/provider-terraform/src/index.ts` | `packages/providers/provider-terraform/src/index.ts` | Module augmentation present |
| Documentation Standards | `docs/` | `packages/providers/provider-satchel/README.md`, `packages/providers/provider-registry/README.md` | Comprehensive READMEs preserved |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| None | - | - | - | - |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| Dynamic Import in Executor | `packages/executor/src/real/executor.ts` | `packages/core/executor/src/real/executor.ts` | Dynamic imports were removed in favor of static imports to ensure fail-fast behavior on startup (Commit `23cc90c`). The current code reflects this evolution. |
| Provider Registry Package | `packages/provider-registry` | `packages/providers/provider-registry` | Moved from root `packages/` to `packages/providers/` for better organization. |

## Recommendations
1. **[LOW]** Maintain the strict pattern of `StateRegistry` augmentation in all new providers to ensure the "Audited Pipeline" capability remains unbroken.
2. **[LOW]** Continue using the `ExecutionHandlerRegistry` for any new connection methods (e.g., `winrm` or `podman`) to avoid modifying the core `RealExecutor`.
