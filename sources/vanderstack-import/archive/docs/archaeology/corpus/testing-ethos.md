# Archaeology Review: testing-ethos

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `testing-ethos` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

---

## Critical Context

1. **You have access to**: All current files on the `main` branch
2. **This document contains**: Historical commits, diffs, and deleted code that NO LONGER EXISTS
3. **Your job**: Identify what was PRESERVED, what was LOST, and what EVOLVED

---

## Two-Tier Review Methodology

### Tier 1: Philosophy & Documentation
For documentation, tenets, and architectural concepts:
- Does the **idea** still exist in current docs?
- Has the philosophy been preserved, evolved, or abandoned?
- Check: `docs/`, `README.md` files, inline comments

### Tier 2: Implementation & Code (CRITICAL)
For source code, APIs, and patterns - perform **LINE-BY-LINE** comparison:

| Check | Question |
|-------|----------|
| **Function Signatures** | Do the same functions exist with same parameters? |
| **Error Handling** | Are try/catch patterns, error types, and recovery strategies preserved? |
| **Edge Cases** | Are boundary conditions handled the same way? |
| **Configuration** | Are options, defaults, and settings preserved? |
| **Retry/Fallback** | Is resilience logic maintained? |
| **Type Safety** | Are branded types, guards, and validations preserved? |

---

## How to Perform Your Review

### Step 1: Study the Historical Code (Below)
Read through EVERY commit in this document. Pay attention to:
- File paths (many were deleted at commit `23a508f`)
- Function and class names
- Key patterns and abstractions
- Error handling approaches

### Step 2: Search the Current Codebase
For each significant pattern you find in the historical code:
1. Search for the class/function name in current `packages/`
2. Check if it exists in a different location (files may have moved)
3. Compare the implementation line-by-line

### Step 3: Classify Each Pattern

| Classification | Definition | Action |
|----------------|------------|--------|
| ✅ **PRESERVED** | Code exists in current with same/similar implementation | Document location |
| 🔄 **EVOLVED** | Concept exists but implementation changed significantly | Document both versions |
| 🔴 **MISSING** | Historical code not found in current codebase | Flag as gap, provide extraction command |
| 🆕 **NEW** | Current code with no historical precedent | Note for completeness |

---

## Your Output: Gap Analysis Document

Create a file at: `docs/archaeology/gaps/testing-ethos-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: testing-ethos

## Summary
- **Reviewer**: [Your Agent ID]
- **Date**: [Today's Date]
- **Commits Reviewed**: [Count]
- **Patterns Found**: [Count]

## Patterns Preserved ✅
| Pattern | Historical Location | Current Location | Notes |
|---------|---------------------|------------------|-------|
| [Name] | [commit:path] | [packages/...] | [Any differences] |

## Patterns Missing 🔴
| Pattern | Historical Location | Lines | Severity | Recovery Command |
|---------|---------------------|-------|----------|------------------|
| [Name] | [commit:path] | [N] | CRITICAL/HIGH/MEDIUM/LOW | git show [hash]:[path] |

## Patterns Evolved 🔄
| Historical | Current | What Changed |
|------------|---------|--------------|
| [Old pattern] | [New pattern] | [Explanation] |

## Recommendations
1. **[CRITICAL]** [Specific action for critical gaps]
2. **[HIGH]** [Specific action for high-priority gaps]
3. **[MEDIUM]** [Specific action for medium-priority gaps]
```

---

## Severity Classification

| Severity | Definition | Examples |
|----------|------------|----------|
| **CRITICAL** | Core functionality completely missing | JulesClient, entire subsystems |
| **HIGH** | Important feature missing, blocks use cases | API methods, key patterns |
| **MEDIUM** | Functionality reduced or degraded | Missing helpers, incomplete coverage |
| **LOW** | Nice-to-have, documentation, polish | Comments, examples, minor utilities |

---

## Important Notes

1. **Be thorough**: Every pattern in the historical code should be accounted for
2. **Be specific**: Include exact file paths and line numbers where possible
3. **Be actionable**: Every MISSING pattern should have a recovery command
4. **Don't assume**: If unsure whether something exists, search for it explicitly
5. **Focus on your domain**: Only analyze patterns relevant to `testing-ethos`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `testing-ethos`

```
407834c archaeology(A2): complete Phase A2, recover testing-ethos.md
```

---

## Commit Details

### Commit: `407834c`

**Message**: archaeology(A2): complete Phase A2, recover testing-ethos.md

```
Author: Shadow Runner
Date: Tue Jan 6 10:40:02 2026 -0700

archaeology(A2): complete Phase A2, recover testing-ethos.md

Groups completed:
- A2.1: 'Orchestrate, don't replace' → 'Leverage, Don't Replace' preserved
- A2.2: Aji escape hatches preserved, code quality refactors assessed
- A2.3: 🔴 GAP FOUND - Recovered testing-ethos.md philosophy:
  - Composable Steps
  - Two-Tier Testing (trace vs real)
  - Graceful Degradation

Created: docs/guides/testing-ethos.md (recovered from commit 59ce49b)


 docs/archaeology/research-groups-checklist.md | 19 ++++---
 docs/guides/testing-ethos.md                  | 73 +++++++++++++++++++++++++++
 2 files changed, 84 insertions(+), 8 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/research-groups-checklist.md b/docs/archaeology/research-groups-checklist.md
index fa1713b..d99a356 100644
--- a/docs/archaeology/research-groups-checklist.md
+++ b/docs/archaeology/research-groups-checklist.md
@@ -60,8 +60,8 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
 ## Progress Tracking
 
 - **Started**: 2026-01-06
-- **Current Group**: A2.1
-- **Completed**: 4/127 groups (3.1%)
+- **Current Group**: A3.1
+- **Completed**: 7/127 groups (5.5%)
 
 ---
 
@@ -102,23 +102,26 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
 
 ### A2: Refinement Phase
 
-#### Group A2.1: DevOps Setup
-- [ ] **Commits 11-12** (2 commits)
+#### Group A2.1: DevOps Setup ✓
+- [x] **Commits 11-12** (2 commits)
   - `e194cf3` | chore: add lint, prettier, and husky pre-commit hooks
   - `7068dd4` | docs: update tutorial 05 - orchestrate, don't replace
+  - **Findings**: "Orchestrate, don't replace" philosophy already preserved as "Leverage, Don't Replace" in `pit_of_success.md` #11. **Status**: Philosophy preserved.
 
-#### Group A2.2: Code Quality Refactors
-- [ ] **Commits 13-16** (4 commits)
+#### Group A2.2: Code Quality Refactors ✓
+- [x] **Commits 13-16** (4 commits)
   - `da6387e` | refactor: clean up codebase while preserving Aji escape hatches
   - `b6a2106` | refactor: eliminate all 'as any' casts with proper types
   - `cf74834` | refactor: extract NodeBuilder utilities to mixins
   - `80acb10` | chore: polish package metadata and add license
+  - **Findings**: Aji escape hatches preserved in `pit_of_success.md` #5. Code quality refactors (as any elimination, anti-patterns.json, educational-patterns.ts) are implementation artifacts. **Status**: No new philosophy to integrate.
 
-#### Group A2.3: Pre-Migration Checkpoint (IMPORTANT)
-- [ ] **Commits 17-18** (2 commits)
+#### Group A2.3: Pre-Migration Checkpoint (IMPORTANT) ✓
+- [x] **Commits 17-18** (2 commits)
   - `93742a6` | **checkpoint**: pre-migration audit state
   - `59ce49b` | **checkpoint**: Gherkin E2E test suite, philosophy docs, dry-run consolidation
   - **Notes**: XL commits - review thoroughly for architecture state
+  - **Findings**: 🔴 GAP FOUND. `testing-ethos.md` was DELETED - contained Composable Steps, Two-Tier Testing, Graceful Degradation philosophy. Recovered to `docs/guides/testing-ethos.md`. `why-01-client.md` already preserved.
 
 ---
 
diff --git a/docs/guides/testing-ethos.md b/docs/guides/testing-ethos.md
new file mode 100644
index 0000000..34263fe
--- /dev/null
+++ b/docs/guides/testing-ethos.md
@@ -0,0 +1,73 @@
+# Testing Ethos
+
+> **Philosophy**: Tests should be as composable as the code they test.
+>
+> — *Recovered from commit 59ce49b*
+
+The MSET 01 Client's test suite follows the same principles as the library itself: **infinite chainability, type safety, and the pit of success**.
+
+---
+
+## Core Principles
+
+### 1. Composable Steps
+
+Just as `mset()` chains operations (`.ssh().docker().exec()`), test steps should compose naturally:
+
+```gherkin
+# Atomic steps that combine for complex scenarios
+Given I have vault access
+And I connect to "server-1" using vault key "PROXMOX_KEY"
+And I have an ephemeral LXC for testing
+When I deploy the stack
+```
+
+**Each step is a reusable "lego block"** that can be combined in different orders for different scenarios.
+
+### 2. Two-Tier Testing
+
+| Tier | Tag | Speed | Purpose |
+|------|-----|-------|---------|
+| **Trace Mode** | default | Fast (~5s) | CI/CD, rapid iteration |
+| **Real Mode** | `@real` | Slow (~30s+) | Pre-deploy verification |
+
+```typescript
+// Trace mode - no real infrastructure touched
+mset({ trace: true }).ssh('host').exec('cmd');
+
+// Real mode - connects to actual hosts
+mset().ssh('host').exec('cmd');
+```
+
+### 3. Graceful Degradation
+
+Real tests **skip gracefully** when infrastructure or secrets are unavailable:
+
+```typescript
+function canRunRealTests(): boolean {
+    return process.env.FLEET_SSH_PRIVATE_KEY !== undefined;
+}
+
+// In beforeAll:
+if (!canRunRealTests()) {
+    console.log('⏭️ Skipping - vault key not available');
+}
+```
+
+This means:
+- CI runs fast with trace-mode tests
+- Developers with vault access can run full E2E locally
+- No test failures from missing infrastructure
+
+---
+
+## Best Practices
+
+1. **Write trace-mode tests first** — They run in CI without secrets
+2. **Use `@mset/testing`** — Provides `createTestContext()` for isolated test contexts
+3. **Tag real tests** — Use `@real` tag so they can be easily filtered
+4. **Clean up resources** — Use ephemeral factories with automatic cleanup
+
+---
+
+*Part of the [Pit of Success](../philosophy/pit_of_success.md) philosophy.*
```

</details>

---

