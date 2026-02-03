# Gap Analysis: provider-docker-compose

## Summary
- **Reviewer**: Jules
- **Date**: 2025-01-21
- **Commits Reviewed**: 5
- **Patterns Found**: 12

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `DockerComposeProvider` Definition | `commit:789a380` `src/provider.ts` | `packages/providers/provider-docker-compose/src/provider.ts` | Uses `defineProvider` with `requires(capGrant('execute'))` and `platGrant('linux')`. |
| `DockerComposeAPI` Interface | `commit:789a380` `src/types.ts` | `packages/providers/provider-docker-compose/src/types.ts` | Full interface preserved (up, down, logs, build, ps, restart, pull, exec). |
| `DockerComposeUpOptions` | `commit:789a380` `src/types.ts` | `packages/providers/provider-docker-compose/src/types.ts` | Preserved with `forceRecreate`, `build`, `env`, `services`. |
| `DockerComposeDownOptions` | `commit:789a380` `src/types.ts` | `packages/providers/provider-docker-compose/src/types.ts` | Preserved with `removeOrphans`, `volumes`, `rmi`. |
| `DockerComposeLogsOptions` | `commit:789a380` `src/types.ts` | `packages/providers/provider-docker-compose/src/types.ts` | Preserved with `tail`, `follow`, `timestamps`. |
| `DockerComposeBuildOptions` | `commit:789a380` `src/types.ts` | `packages/providers/provider-docker-compose/src/types.ts` | Preserved with `noCache`, `pull`. |
| Mock Implementation | `commit:789a380` `src/provider.ts` | `packages/providers/provider-docker-compose/src/provider.ts` | Uses `withAutoMock` with overrides for realistic output (e.g. `MOCK_PS_OUTPUT`). |
| Command Construction | `commit:789a380` `src/provider.ts` | `packages/providers/provider-docker-compose/src/provider.ts` | Helper functions `buildUpCommand`, `buildDownCommand`, etc. are preserved. |
| Module Augmentation | `commit:f427a8b` `README.md` | `packages/providers/provider-docker-compose/src/index.ts` | Implicitly preserved via type exports, though explicit `declare module` block is missing from `index.ts`. |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| Gherkin Steps (Mutation) | `commit:c8f39cf` `steps/mutating/stack.steps.ts` | 78 | HIGH | `git show c8f39cf:packages/client-impl/experiments/src/providers/docker-compose/steps/mutating/stack.steps.ts` |
| Gherkin Steps (Build) | `commit:f67b5e1` `steps/mutating/stack.steps.ts` | 18 | MEDIUM | `git show f67b5e1:packages/client-impl/experiments/src/providers/docker-compose/steps/mutating/stack.steps.ts` |
| Gherkin Feature File | `commit:c8f39cf` `test/features/providers/docker-compose.feature` | 46 | MEDIUM | `git show c8f39cf:packages/client-impl/experiments/test/features/providers/docker-compose.feature` |
| Module Augmentation (Audit) | `commit:f427a8b` `README.md` | 10 | LOW | `git show f427a8b:packages/providers/provider-docker-compose/README.md` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `execCommand` helper | `commit:789a380` custom `spawn` wrapper | `localExecOrThrow` from `@mset/contrib` | Replaced custom `spawn` logic with shared `localExecOrThrow` utility for better consistency. |
| `defineProvider` usage | `commit:789a380` `defineProvider('docker-compose')` | `defineProvider('docker-compose')` | API usage evolved slightly; historical `withMock` vs current `withAutoMock` with overrides. |
| `ExecOptions` | `commit:6a3c3d9` `client-impl/src/providers/docker-compose.ts` | Gone | The legacy `client-impl` provider used `ExecOptions`, the new one relies on `defineProvider` context. |

## Recommendations
1. **[HIGH]** Restore Gherkin steps for Docker Compose. The entire `steps/mutating/stack.steps.ts` file is missing, meaning agents cannot use Gherkin to orchestrate Docker Compose stacks. This should be restored into `packages/client/runbook` or a new `packages/providers/provider-docker-compose/steps` location if the architecture permits.
2. **[MEDIUM]** Re-implement the `docker-compose.feature` test to ensure the provider is tested in a BDD style, verifying the integration of steps.
3. **[LOW]** Verify if the module augmentation for `AuditEvents` is intended to be in `src/index.ts`. The README in history showed it, but it's not in the current `src/index.ts`. If audit logging for docker actions is desired, this should be added back.
