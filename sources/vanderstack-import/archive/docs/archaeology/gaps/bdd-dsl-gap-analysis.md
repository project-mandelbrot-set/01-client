# Gap Analysis: bdd-dsl

## Summary
- **Reviewer**: Jules
- **Date**: 2026-02-14
- **Commits Reviewed**: 30+
- **Patterns Found**: 8

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `defineGiven` DSL | `aff9d4b:@mset/runbook` | `packages/client/runbook/src/dsl.ts` | The Type-Safe DSL functions exist but are unused in restored steps |
| `RunbookState` | `550b2a5:features/step_definitions/types.ts` | `packages/client/runbook/features/step_definitions/types.ts` | Simplified to use `any` for context/providers to avoid complexity |
| `ccm.feature` | `aff9d4b:packages/ccm/features/ccm.feature` | `packages/ccm/features/ccm.feature` | Found in separate package |
| `ssh-chaining.feature` | `aff9d4b:features/jumpbox/ssh-chaining.feature` | `packages/client/runbook/features/integration/ssh-chaining.feature` | Restored as integration test |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| Modular Provider Steps | `aff9d4b:packages/*/steps/` | 100+ | HIGH | `git show 23a508f^:packages/client-impl/tests/features/` |
| Feature Files (15+) | `aff9d4b:features/*.feature` | 1000+ | HIGH | `git show 23a508f^:packages/client-impl/tests/features/agent-orchestration.feature` |
| `step-catalog` docs | `aff9d4b:docs/step-catalog/` | N/A | MEDIUM | `git show 23a508f^:docs/step-catalog/` |
| `RunbookState<P>` Branded Types | `aff9d4b` | N/A | MEDIUM | Re-implement `RunbookState<P>` generics in `types.ts` |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `defineGiven` Usage | Used in step definitions | `Given` from `@cucumber/cucumber` | Restored steps reverted to standard Cucumber functions instead of using the Type-Safe DSL |
| Runbook Location | `packages/client-impl/tests/features` | `packages/runbooks/zero-to-one` & `packages/client/runbook` | Split into "Typed Runbooks" (TypeScript) and "Gherkin Runbooks" (Cucumber) |
| `ctx.assertGrant` | `await ctx.assertGrant(...)` | `await ctx.claim(...)` | Current steps use `claim`, possibly due to type complexity |

## Recommendations
1. **[HIGH]** **Adhere to DSL**: Refactor `packages/client/runbook/features/step_definitions/*.steps.ts` to use `defineGiven` / `defineWhen` / `defineThen` from `../../src/dsl.ts` instead of raw Cucumber. This restores the "Type-Safe Everything" philosophy.
2. **[HIGH]** **Restore Feature Files**: Extract the missing 15 feature files from history (e.g. `agent-orchestration.feature`) into `packages/client/runbook/features/` to guide provider implementation.
3. **[MEDIUM]** **Rebuild Modular Steps**: Move provider-specific steps (like SSH) back into their respective provider packages (e.g., `packages/provider-ssh/steps/`) and export them, rather than keeping them monolithic in `client/runbook`.
4. **[MEDIUM]** **Restore Step Catalog**: Re-generate the step catalog documentation to aid agent discovery of available capabilities.
