# Gap Analysis: provider-ansible

## Summary
- **Reviewer**: Jules
- **Date**: 2025-05-18
- **Commits Reviewed**: 15
- **Patterns Found**: 12

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| `AnsibleProvider` | `experiments/src/providers/ansible/provider.ts` | `packages/providers/provider-ansible/src/provider.ts` | Refactored to `defineProvider` |
| `AnsibleAPI` | `experiments/src/providers/ansible/types.ts` | `packages/providers/provider-ansible/src/types.ts` | Includes `playbook`, `adHoc`, `checkInstalled`, `version` |
| `PlaybookOptions` | `experiments/src/providers/ansible/types.ts` | `packages/providers/provider-ansible/src/types.ts` | Includes `inventory`, `extraVars`, `limit`, `tags`, `skipTags`, `check`, `diff`, `verbosity` |
| `Mock Implementation` | `experiments/src/providers/ansible/provider.ts` | `packages/providers/provider-ansible/src/mock-data.ts` | Separated into dedicated file, includes `createMockPlaybookResult` |
| `adHoc` Method | `experiments/src/providers/ansible/provider.ts` | `packages/providers/provider-ansible/src/provider.ts` | Generic method replacing specific module methods |
| `check` Option | `experiments/src/providers/ansible/types.ts` | `packages/providers/provider-ansible/src/types.ts` | Maps to `--check` (dry run) |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| `syntaxCheck` Method | `experiments/src/providers/ansible/provider.ts` | 35-36 | HIGH | `git show 472938e:packages/client-impl/experiments/src/providers/ansible/provider.ts` |
| Gherkin Steps (`playbook.steps.ts`) | `experiments/src/providers/ansible/steps/mutating/playbook.steps.ts` | All | HIGH | `git show 472938e:packages/client-impl/experiments/src/providers/ansible/steps/mutating/playbook.steps.ts` |
| Gherkin Steps (`ansible.steps.ts`) | `tests/step-library/ansible-steps.ts` | All | HIGH | `git show 55a2ae2:packages/client-impl/tests/step-library/ansible-steps.ts` |
| Audit Events Augmentation | `README.md` (Commit `9a7e568`) | N/A | MEDIUM | Check `README.md` in `packages/providers/provider-ansible` for declared but missing types |
| Async/Poll Support | `docs/research/right-tool-for-the-job-analysis.md` | N/A | MEDIUM | Planned feature not yet implemented |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| `ping` Method | `ansible.adHoc(..., { module: 'ping' })` | Dedicated method removed in favor of generic `adHoc` |
| `AnsibleClient` Interface | `AnsibleAPI` | Renamed and structured with explicit options interfaces |
| `syntaxCheck` | None | Historical `syntaxCheck` used `--syntax-check`. Current `check` option uses `--check` (dry run/check mode), which is different. |

## Recommendations
1. **[HIGH]** Restore `syntaxCheck` method to `AnsibleAPI` to allow validating playbooks without execution (even dry-run execution).
2. **[HIGH]** Restore Gherkin step definitions to `packages/client/runbook` to enable BDD for Ansible operations.
3. **[MEDIUM]** Implement the Audit Events module augmentation in `packages/providers/provider-ansible/src/types.ts` as described in the README.
4. **[MEDIUM]** Implement `async` and `poll` options in `PlaybookOptions` to support long-running tasks as per "Right Tool for the Job" analysis.
