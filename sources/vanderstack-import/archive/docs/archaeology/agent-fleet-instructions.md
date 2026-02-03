# Distributed Archaeology Agent Fleet Instructions

> **Purpose**: Standard operating procedures for distributed line-by-line repository archaeology.
> **Version**: 1.0
> **Created**: 2026-01-06

---

## Mission Statement

Each agent in the fleet is responsible for performing a **deep, line-by-line comparison** of historical code against current implementation for their assigned semantic domain. The goal is to identify:

1. **Preserved Patterns**: Code that exists in both historical and current (may have evolved)
2. **Missing Patterns**: Historical code that was not carried forward
3. **New Patterns**: Current code without historical precedent
4. **Evolved Patterns**: Historical concepts that transformed into different implementations

---

## Methodology: Two-Tier Review

### Tier 1: Philosophy & Documentation
- **Target**: Docs, tenets, principles, architectural manifestos
- **Approach**: Best-effort matching of concepts to current documentation
- **Question**: Does the *idea* exist in current docs?

### Tier 2: Implementation & Code
- **Target**: Source code, APIs, patterns, error handling
- **Approach**: **LINE-BY-LINE** comparison required
- **Questions**:
  - Does the *exact pattern* exist?
  - Are error handling strategies preserved?
  - Are edge cases handled the same way?
  - Is this battle-tested code or proof-of-concept?

---

## Agent Workflow

### Step 1: Receive Assignment
You will receive:
- **Tag name** (e.g., `provider-proxmox`, `secrets-management`)
- **Priority level** (P0-P3)
- **Dependencies** (tags that should be reviewed first)
- **Commit list** (hashes and messages)
- **File list** (historical and current paths)

### Step 2: Gather Context
```bash
# View historical file at a specific commit
git show <commit>:<path/to/file>

# Compare two commits
git diff <old-commit> <new-commit> -- <path>

# View file at deletion point (before 23a508f)
git show 23a508f^:<path/to/deleted/file>
```

### Step 3: Line-by-Line Comparison
For each historical file in your domain:

1. **Extract historical implementation**
   ```bash
   git show <commit>:<path> > /tmp/historical.ts
   ```

2. **Locate current equivalent** (may have moved/renamed)
   ```bash
   grep -r "ClassOrFunctionName" packages/
   ```

3. **Compare line-by-line**
   - Check function signatures
   - Check error handling patterns
   - Check edge case handling
   - Check configuration options
   - Check retry/fallback logic

### Step 4: Document Findings
Use the **Gap Analysis Template** (see below).

---

## Gap Analysis Template

```markdown
# Gap Analysis: [tag-name]

## Domain Summary
- **Tag**: [tag-name]
- **Priority**: [P0-P3]
- **Reviewer**: [Agent ID]
- **Date**: [YYYY-MM-DD]
- **Dependencies**: [list of dependent tags]

---

## Commits Reviewed
| Hash | Message | Branch |
|------|---------|--------|
| abc1234 | feat: ... | main-backup |

---

## Files Compared

### Historical Files
| Path | Commit | Lines | Status |
|------|--------|-------|--------|
| packages/client-impl/src/x.ts | 82439cc | 341 | DELETED at 23a508f |

### Current Files
| Path | Lines | Status |
|------|-------|--------|
| packages/providers/provider-x/src/x.ts | 280 | EXISTS |

---

## Patterns Preserved ✅
| Pattern | Historical Source | Current Location | Notes |
|---------|-------------------|------------------|-------|
| SAFE_COMMAND_PATTERNS | d48648b:production-guard.ts | executor/src/real/middleware/prod-commands.ts | Identical 27 patterns |

---

## Patterns Missing 🔴
| Pattern | Historical Source | Lines | Severity | Extraction Command |
|---------|-------------------|-------|----------|-------------------|
| JulesClient | 82439cc:agent/jules-client.ts | 341 | CRITICAL | `git show 82439cc:packages/client-impl/src/agent/jules-client.ts` |

---

## Patterns Evolved 🔄
| Historical Pattern | Current Pattern | Notes |
|--------------------|-----------------|-------|
| ProductionGuardExecutor class | withProdCommands() middleware | Intentional migration to functional style |

---

## New Patterns (No Historical Precedent) 🆕
| Pattern | Location | Lines | Notes |
|---------|----------|-------|-------|
| Handler Registry | executor/src/handler-registry.ts | 150 | New extensibility pattern |

---

## Recommendations
1. **[CRITICAL]** Recover JulesClient - required for agent orchestration
2. **[MEDIUM]** Consider migrating X pattern to current architecture
3. **[LOW]** Document historical context for Y

---

## Extraction Commands
```bash
# To recover missing patterns, run:
git show 82439cc:packages/client-impl/src/agent/jules-client.ts > recovered/jules-client.ts
```
```

---

## Priority Levels

| Priority | Description | Examples | Review Order |
|----------|-------------|----------|--------------|
| **P0** | Foundation - everything depends on this | philosophy, contracts-interfaces, authorization, execution-engine | FIRST |
| **P1** | Known gaps - already identified as missing | jules-api, agent-orchestrator, bdd-dsl | SECOND |
| **P2** | Provider domains - can be parallel | provider-proxmox, provider-ssh, provider-tailscale | THIRD |
| **P3** | Observability/DX - less critical for function | logging, diagnostics-debugging, developer-experience | LAST |

---

## Key Git Commands

```bash
# View all commits for a specific domain keyword
git log main-backup main --oneline --all | grep -i "<keyword>"

# View deleted files (before 23a508f)
git show 23a508f^:packages/client-impl/src/

# List all files in a historical commit
git ls-tree -r --name-only <commit>

# Extract a file from history
git show <commit>:<path> > recovered/<filename>

# View file at specific line range
git show <commit>:<path> | sed -n '<start>,<end>p'

# Find when a file was deleted
git log --diff-filter=D -- <path>

# Find when a pattern was introduced
git log -S "<pattern>" --oneline
```

---

## Cross-Reference Protocol

When your domain depends on or affects another domain:

1. **Document the dependency** in your gap analysis
2. **Note any shared patterns** that span domains
3. **Flag conflicts** if your findings contradict another domain's
4. **Link to related tags** for consolidation phase

---

## Output Location

Save your gap analysis to:
```
docs/archaeology/gaps/[tag-name]-gap-analysis.md
```

Commit with message:
```
archaeology([tag-name]): deep dive gap analysis

Reviewed X commits, Y files
Preserved: N patterns
Missing: M patterns (with extraction commands)
```

## Scope Boundary

> ⚠️ **Your responsibility ends after producing your gap analysis.**
> 
> The following activities are **NOT your responsibility**:
> - Consolidating multiple gap analyses
> - Making architectural decisions (RECOVER/REDESIGN/DOCUMENT)
> - Assigning remediation work
> - Tracking cross-agent progress
>
> These are handled by the **Orchestrator** - see `orchestrator-playbook.md`

---

## Quality Checklist

Before marking your domain complete:

- [ ] Reviewed ALL commits in my assignment
- [ ] Compared ALL historical files against current
- [ ] Documented ALL preserved patterns with locations
- [ ] Documented ALL missing patterns with extraction commands
- [ ] Noted ALL evolved patterns with rationale
- [ ] Flagged ALL cross-domain dependencies
- [ ] Saved gap analysis to correct location
- [ ] Committed with proper message format
