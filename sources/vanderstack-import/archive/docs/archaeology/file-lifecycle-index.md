# 01 Client File Lifecycle Index

> **Purpose**: Track every file path with creation and deletion/rename points for archaeological research.
> **Generated**: 2026-01-06
> **Total Unique Paths**: 5,076 (1,047 main-backup + 4,029 main)

---

## Summary Statistics

| Branch | Total Paths | Deleted | Renamed | Exists |
|--------|-------------|---------|---------|--------|
| **main-backup** | 1,047 | 430 | 166 | 451 |
| **main** | 4,029 | 1,391 | 1,727 | 911 |

---

## Key Deletion Events

### main-backup Branch

| Commit | Files Deleted | Event |
|--------|---------------|-------|
| `23a508f` | **374** | Legacy removal (client-api, client-impl) |
| `dbd29b4` | 17 | Pre-developer-experience checkpoint |
| `9aa2aad` | 14 | Core/provider test separation |
| `33053e4` | 10 | experiments/ consolidation |
| `99b8b9e` | 5 | jest-cucumber removal |

### main Branch

| Commit | Files Deleted | Event |
|--------|---------------|-------|
| `7e7cb33` | **1,268** | Archive cleanup |
| `edf7b58` | 54 | Research archive distillation |
| `e396ebe` | 40 | Extension consolidation |
| `84e1ece` | 7 | Docs distillation |

---

## High-Value Archaeological Sources

### Deleted Research Documents (main-backup, commit 23a508f)

These documents were created and then deleted when client-impl was removed:

| Path | Created | Content |
|------|---------|---------|
| `packages/client-impl/docs/research/auditable-state-propagation.md` | dbd29b4 | StateGrant type system design |
| `packages/client-impl/docs/research/code-first-vs-runbook-first.md` | 9145d02 | Bridge Pattern architecture |
| `packages/client-impl/docs/research/execution-model-design.md` | 08888ed | TraceExecutor, MockerExecutor design |
| `packages/client-impl/docs/research/migration-case-study.md` | 94076e5 | Ecosystem model, personas |
| `packages/client-impl/docs/research/progressive-enhancement-case-study.md` | e5f6588 | 2AM→Runbook ladder |
| `packages/client-impl/docs/research/unified-grants-migration-plan.md` | 23caccd | 8-week migration phases |
| `packages/client-impl/docs/research/unified-migration-retrospective.md` | 245d9a3 | Post-migration learnings |
| `packages/client-impl/docs/research/file-inventory.md` | dbd29b4 | Package structure docs |
| `packages/client-impl/docs/research/pure-cucumber-migration-retrospective.md` | ea881c0 | Testing migration |

**Recovery command**: `git show 23a508f^:packages/client-impl/docs/research/<file>.md`

---

### Deleted Legacy Packages (main-backup, commit 23a508f)

| Package | First Commit | Files | Key Content |
|---------|--------------|-------|-------------|
| `packages/client-api` | 16e1c8a | 29 | Capability contracts, type definitions |
| `packages/client-impl` | d48648b | ~300+ | NodeBuilder, executors, providers, secrets, topology |

**Key subdirectories in client-impl**:
- `src/builder/` - NodeBuilder, mixins, educational patterns
- `src/execution/` - Executors (dry-run, real, logging, ssh)
- `src/providers/` - Original Tailscale, Proxmox, Ansible, etc.
- `src/secrets/` - Vault, chain, extractors
- `src/topology/` - Graph, navigator, validation
- `src/testing/` - Ephemeral factory, orphan detector
- `features/` - Gherkin step definitions
- `docs/research/` - 9 key research documents

---

### Step Catalog (Deleted with client-impl)

| Path | Purpose |
|------|---------|
| `docs/step-catalog/capability-execute.md` | Execute capability steps |
| `docs/step-catalog/capability-none.md` | No-capability steps |
| `docs/step-catalog/domain-agent.md` | AI agent steps |
| `docs/step-catalog/domain-general.md` | General steps |
| `docs/step-catalog/domain-infrastructure.md` | Infrastructure steps |
| `docs/step-catalog/index.md` | Step catalog overview |

---

## File Movement Patterns

### experiments/ → src/ (commit 33053e4)

Many provider files were consolidated from experiments folder:

```
packages/client-impl/experiments/src/providers/ansible/ → packages/client-impl/src/providers/ansible/
packages/client-impl/experiments/src/providers/docker-compose/ → packages/client-impl/src/providers/docker-compose/
packages/client-impl/experiments/src/providers/kubernetes/ → packages/client-impl/src/providers/kubernetes/
packages/client-impl/experiments/src/providers/terraform/ → packages/client-impl/src/providers/terraform/
packages/client-impl/experiments/src/providers/satchel/ → packages/client-impl/src/providers/satchel/
```

### docs/tutorials/ → docs/marketing/ (commit 93742a6)

Tutorial files were reorganized:

```
docs/tutorials/01-from-zero-to-production.md → docs/marketing/01-from-zero-to-production.md
docs/tutorials/02-secure-secret-rotation.md → docs/marketing/02-secure-secret-rotation.md
docs/tutorials/03-ephemeral-testing.md → docs/marketing/03-ephemeral-testing.md
docs/tutorials/04-deployment-state-machine.md → docs/marketing/04-deployment-state-machine.md
docs/tutorials/05-drift-remediation.md → docs/marketing/05-drift-remediation.md
```

---

## Category Breakdown

### main-backup by Directory (existing files)

| Directory | Files |
|-----------|-------|
| `apps/docs/` | 50 |
| `packages/` | 350+ |
| `docs/` | 50+ |

### main by Directory (existing files)

| Directory | Files |
|-----------|-------|
| `packages/` | 600+ |
| `examples/` | 150+ |
| `docs/` | 80+ |
| `infra/` | 20+ |

---

## Extraction Commands

```bash
# Get lifecycle for a specific path prefix
grep "^packages/client-impl/docs" /tmp/main-backup-files.txt

# Find all files created in a specific commit
grep "|<commit>|" /tmp/main-backup-files.txt | grep "^[^|]*|<commit>|"

# Find all files deleted in a specific commit
grep "|<commit>|deleted$" /tmp/main-backup-files.txt

# View deleted file content
git show <commit_before_delete>^:<path>

# Example: View deleted research doc
git show 23a508f^:packages/client-impl/docs/research/execution-model-design.md
```

---

## Raw Data Files

The complete file lifecycle data is stored at:
- `/tmp/main-backup-files.txt` (1,047 lines)
- `/tmp/main-files.txt` (4,029 lines)

Format: `path|first_commit|last_commit|deleted_at_commit|status`

---

*Complements the [Commit Scope Research Index](commit-scope-research-index.md)*
