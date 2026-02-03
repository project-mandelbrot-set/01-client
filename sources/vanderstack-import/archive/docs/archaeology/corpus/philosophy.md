# Archaeology Review: philosophy

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `philosophy` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/philosophy-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: philosophy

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
5. **Focus on your domain**: Only analyze patterns relevant to `philosophy`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `philosophy`

```
407834c archaeology(A2): complete Phase A2, recover testing-ethos.md
bf8bdff archaeology(A1.4): verify original philosophy preserved
421c7ab archaeology(A1.1): recover Chainability & Secret Encapsulation tenets
4cd07fb docs: enhance ethos visibility with 11 pillars and case study methodology
9df5027 docs: Migrate pit_of_success.md to docs/philosophy/
235a692 feat: agent pit of success + layered defaults + incremental builds
e0874de feat: Distill core_ethos knowledge base
59ce49b checkpoint: Gherkin E2E test suite, philosophy docs, dry-run consolidation
9a25177 docs: add philosophy documentation and 5 tutorials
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

### Commit: `bf8bdff`

**Message**: archaeology(A1.4): verify original philosophy preserved

```
Author: Shadow Runner
Date: Tue Jan 6 10:35:45 2026 -0700

archaeology(A1.4): verify original philosophy preserved

- Core insight '0→1 is special case of anywhere→anywhere' in product_vision.md
- 5 original tutorials archived (including Drift Remediation)
- Test philosophy 'make the right thing easy' is Pit of Success
- Status: Philosophy already preserved in current docs


 docs/archaeology/research-groups-checklist.md | 9 +++++----
 1 file changed, 5 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/research-groups-checklist.md b/docs/archaeology/research-groups-checklist.md
index 2ecdad9..fa1713b 100644
--- a/docs/archaeology/research-groups-checklist.md
+++ b/docs/archaeology/research-groups-checklist.md
@@ -60,8 +60,8 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
 ## Progress Tracking
 
 - **Started**: 2026-01-06
-- **Current Group**: A1.4
-- **Completed**: 3/127 groups (2.4%)
+- **Current Group**: A2.1
+- **Completed**: 4/127 groups (3.1%)
 
 ---
 
@@ -91,11 +91,12 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
   - `a0f2ac0` | feat: add utility modules and remaining source files
   - **Findings**: Ephemeral Testing philosophy ("test on real infrastructure that appears when needed and vanishes when done") already noted as gap in `gaps/verification-report.md`. Typed Provider pattern evolved into current `defineProvider`. State Machine pattern (rollback/resume) not in current architecture. **Status**: Functionality superseded, philosophy documented in archaeology.
 
-#### Group A1.4: Tests & Philosophy
-- [ ] **Commits 9-10** (2 commits)
+#### Group A1.4: Tests & Philosophy ✓
+- [x] **Commits 9-10** (2 commits)
   - `9717c3c` | test: add comprehensive test suite (74 tests)
   - `9a25177` | docs: add philosophy documentation and 5 tutorials
   - **Notes**: First philosophy docs - pit_of_success.md origins
+  - **Findings**: Core insight "The 0→1 problem is just a special case of the anywhere→anywhere problem" already preserved in `product_vision.md`. Original 5 tutorials (including Drift Remediation) archived. Test philosophy "make the right thing easy, the wrong thing hard" is the Pit of Success principle. **Status**: Philosophy preserved in current docs.
 
 ---
 
```

</details>

---

### Commit: `421c7ab`

**Message**: archaeology(A1.1): recover Chainability & Secret Encapsulation tenets

```
Author: Shadow Runner
Date: Tue Jan 6 10:30:38 2026 -0700

archaeology(A1.1): recover Chainability & Secret Encapsulation tenets

- Add Chainability as Core Pillar #6 in pit_of_success.md
- Enhance Satchel section with phantom type tracking aspect
- Add archaeology notes referencing founding commit 16e1c8a
- Renumber Glass Box Orchestration to #7
- Mark Group A1.1 complete in research checklist

Recovered from @mset/client-api README (pre-23a508f deletion)


 docs/archaeology/research-groups-checklist.md | 917 ++++++++++++++++++++++++++
 docs/philosophy/pit_of_success.md             |  15 +-
 2 files changed, 931 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/research-groups-checklist.md b/docs/archaeology/research-groups-checklist.md
new file mode 100644
index 0000000..c919baf
--- /dev/null
+++ b/docs/archaeology/research-groups-checklist.md
@@ -0,0 +1,917 @@
+# 01 Client Research Groups - Master Checklist
+
+> **Total Groups**: 127
+> **Total Commits**: 417 (132 main-backup + 285 main)
+> **Approach**: Chronological order, grouped by topic/scope coherence
+> **Group Size**: 1-8 commits (average ~3)
+
+---
+
+## Research Philosophy & Methodology
+
+### The WHY Behind This Research
+
+*"People don't buy what you do, they buy why you do it."* — Simon Sinek
+
+This research exists because the 01 client has evolved through multiple paradigm shifts, and in each transition, valuable philosophy and functionality may have been lost through drift. As we prepare for public launch and investor presentation, we must ensure that:
+
+1. **The WHY is preserved** — The philosophical differentiators (pit of success, glass box orchestration, agent-first design) that make this project unique
+2. **The WHAT is complete** — Functionality that was introduced should either exist in the current state or be consciously superseded
+3. **Anti-patterns are not reintroduced** — Some approaches were deliberately abandoned; we must remember why
+
+### Integrate-As-We-Go Methodology
+
+We use **real-time integration** rather than batch extraction because:
+
+- **Context decays over time** — Extracting 417 commits worth of information before acting leads to cognitive overload and "sloppiness"
+- **Small cycles mirror TDD** — Discover → Integrate → Commit → Verify → Repeat
+- **The WHY is durable** — Philosophical truths can be immediately surfaced into current docs; they don't need "comparison" like functionality does
+- **Integration creates accountability** — Each group ends with a commit, creating a checkpoint
+
+### Per-Group Workflow
+
+```
+For each research group:
+1. DISCOVER: Read commits, identify philosophy + functionality
+2. CATEGORIZE:
+   - Philosophy/WHY → Integrate immediately into docs/philosophy/ or relevant location
+   - Functionality → Check if exists in current state:
+     - If missing: Add to docs/gaps/ or implement
+     - If superseded: Note in docs/archaeology/ with reasons
+3. COMMIT: Atomic commit referencing group ID
+4. CHECKLIST: Mark group complete with findings summary
+```
+
+### Handling Deleted Content
+
+When reviewing commits that modified content later deleted at `23a508f`:
+
+1. View the final state before deletion: `git show 23a508f^:<path>`
+2. Extract any enduring philosophy
+3. Document the historical approach if it provides valuable context
+4. Note WHY it was superseded (if known)
+
+### Exception: Research Documents Corpus
+
+The 9 research documents deleted at `23a508f` should be reviewed as a corpus at Group A7.2 before continuing, as they represent synthesized architectural thinking that informs commits before and after them.
+
+---
+
+## Progress Tracking
+
+- **Started**: 2026-01-06
+- **Current Group**: A1.2
+- **Completed**: 1/127 groups (0.8%)
+
+---
+
+## PART A: main-backup Branch (132 commits → 45 groups)
+
+### A1: Foundation Phase
+
+#### Group A1.1: Monorepo Initialization ✓
+- [x] **Commits 1-3** (3 commits)
+  - `dd8ba67` | chore: initialize monorepo structure
+  - `16e1c8a` | feat: add @mset/client-api contracts package
+  - `d48648b` | feat: add @mset/client-impl core with NodeBuilder and executors
+  - **Notes**: View final states at `23a508f^` - these packages will be deleted
+  - **Findings**: Recovered 2 lost Core Tenets: Chainability + Secret Encapsulation (phantom types). Integrated into `docs/philosophy/pit_of_success.md`.
+
+#### Group A1.2: Secrets & Topology Foundation
+- [ ] **Commits 4-5** (2 commits)
+  - `545564f` | feat: add secret management with Vault integration
+  - `6917f4c` | feat: add topology graph for infrastructure discovery
+  - **Notes**: Core concepts that persist through all paradigms
+
+#### Group A1.3: Testing & Providers Initial
+- [ ] **Commits 6-8** (3 commits)
+  - `2d1ade9` | feat: add ephemeral testing and deployment state machine
+  - `4c63af0` | feat: add typed providers for Tailscale, Proxmox, and more
+  - `a0f2ac0` | feat: add utility modules and remaining source files
+
+#### Group A1.4: Tests & Philosophy
+- [ ] **Commits 9-10** (2 commits)
+  - `9717c3c` | test: add comprehensive test suite (74 tests)
+  - `9a25177` | docs: add philosophy documentation and 5 tutorials
+  - **Notes**: First philosophy docs - pit_of_success.md origins
+
+---
+
+### A2: Refinement Phase
+
+#### Group A2.1: DevOps Setup
+- [ ] **Commits 11-12** (2 commits)
+  - `e194cf3` | chore: add lint, prettier, and husky pre-commit hooks
+  - `7068dd4` | docs: update tutorial 05 - orchestrate, don't replace
+
+#### Group A2.2: Code Quality Refactors
+- [ ] **Commits 13-16** (4 commits)
+  - `da6387e` | refactor: clean up codebase while preserving Aji escape hatches
+  - `b6a2106` | refactor: eliminate all 'as any' casts with proper types
+  - `cf74834` | refactor: extract NodeBuilder utilities to mixins
+  - `80acb10` | chore: polish package metadata and add license
+
+#### Group A2.3: Pre-Migration Checkpoint (IMPORTANT)
+- [ ] **Commits 17-18** (2 commits)
+  - `93742a6` | **checkpoint**: pre-migration audit state
+  - `59ce49b` | **checkpoint**: Gherkin E2E test suite, philosophy docs, dry-run consolidation
+  - **Notes**: XL commits - review thoroughly for architecture state
+
+---
+
+### A3: Agent Foundation Phase
+
+#### Group A3.1: Agent TDD Foundation
+- [ ] **Commits 19-20** (2 commits)
+  - `83815b5` | checkpoint: Agent orchestration TDD foundation
+  - `82439cc` | feat: Jules API and Tailscale API clients
+
+#### Group A3.2: Agent Bootstrap Scripts
+- [ ] **Commits 21-22** (2 commits)
+  - `d07d327` | feat: Agent bootstrap and orchestration scripts
+  - `33e37fe` | feat: Extended agent orchestration Gherkin tests
+
+#### Group A3.3: Gist Drop Pattern
+- [ ] **Commits 23-24** (2 commits)
+  - `86f1eab` | feat: Implemented Gist Drop bootstrap pattern
+  - `a413ed3` | **checkpoint**: Implemented Gist Drop, Tailscale OAuth, and Jules Streaming
+  - **Notes**: Core agent onboarding pattern
+
+---
+
+### A4: Gherkin Infrastructure Phase
+
+#### Group A4.1: Infrastructure Tests
+- [ ] **Commits 25-26** (2 commits)
+  - `b839ff8` | feat: Extend Gherkin test suite with infrastructure orchestration scenarios
+  - `b2a30a5` | docs: Add session retrospective for Gherkin infrastructure tests
+
+#### Group A4.2: Ansible & AI Checkpoints
+- [ ] **Commits 27-28** (2 commits)
+  - `55a2ae2` | **Checkpoint**: Ansible, Orchestration, and AI Agent tests
+  - `9c4427c` | **checkpoint**: Jules API investigation & provider-first bootstrap
+  - **Notes**: XL commits - key architectural decisions
+
+#### Group A4.3: Typed Gherkin Architecture
+- [ ] **Commits 29-32** (4 commits)
+  - `648c917` | feat(runbooks): typed Gherkin runbook architecture (Phases 1-3)
+  - `7affce9` | feat(runbooks): Phase 4 - pre-flight validation
+  - `7a38211` | feat(runbooks): add Ansible provider step definitions
+  - `4ee9875` | docs: improve type safety pattern - eliminate runtime footgun
+  - **Notes**: View deleted step-catalog docs at `23a508f^`
+
+---
+
+### A5: Provider Experiments Phase
+
+#### Group A5.1: Experiments Checkpoint
+- [ ] **Commit 33** (1 commit)
+  - `3e73a8f` | **checkpoint**: Gherkin runbook paradigm experiments - modular ecosystem structure
+  - **Notes**: XL commit - 50 files, key paradigm shift
+
+#### Group A5.2: Provider Factory Pattern
+- [ ] **Commits 34-35** (2 commits)
+  - `24421be` | feat(experiments): implement Type-Safe Provider Factory pattern
+  - `4c218be` | feat(experiments): enhance RunbookState with evidence and phase validation
+
+#### Group A5.3: Provider Modules (Ansible, Docker)
+- [ ] **Commits 36-39** (4 commits)
+  - `472938e` | feat(experiments): add Ansible provider module
+  - `c8f39cf` | feat(experiments): add DockerCompose provider module + remove deprecated
+  - `ca68b13` | docs: comprehensive update to gherkin-runbook-paradigm.md
+  - `f67b5e1` | feat(experiments): add missing DockerCompose build steps
+
+#### Group A5.4: Provider Modules (K8s, Terraform)
+- [ ] **Commits 40-42** (3 commits)
+  - `6a2133e` | feat(experiments): add Kubernetes provider module
+  - `6a3c3d9` | feat(experiments): add Terraform provider + delete docker-compose from main
+  - `1f39608` | **checkpoint**: 7 providers migrated to experiments
+
+---
+
+### A6: Provider Consolidation Phase
+
+#### Group A6.1: Provider Migration
+- [ ] **Commits 43-45** (3 commits)
+  - `755274c` | docs: add session retrospective 2025-12-22
+  - `e4fecdb` | feat(providers): migrate remaining providers to defineProvider pattern
+  - `33053e4` | refactor: consolidate experiments/ into main src/
+  - **Notes**: experiments/ → src/ migration
+
+#### Group A6.2: Streaming & Interface Unification
+- [ ] **Commits 46-47** (2 commits)
+  - `b2971ad` | feat(streaming): add execStream support to provider factory
+  - `6c821cf` | refactor: unify provider interfaces - single paradigm
+
+#### Group A6.3: Test Separation & Cleanup
+- [ ] **Commits 48-49** (2 commits)
+  - `9aa2aad` | refactor: separate core and provider tests
+  - `9546992` | chore: cleanup legacy skipRealTests pattern from step definitions
+  - **Notes**: XL commits - major restructuring
+
+---
+
+### A7: Research Documents Phase
+
+#### Group A7.1: Pre-DX Analysis Checkpoint
+- [ ] **Commit 50** (1 commit)
+  - `dbd29b4` | **checkpoint**: pre-developer-experience-analysis
+  - **Notes**: XL - review file-inventory.md, auditable-state-propagation.md
+
+#### Group A7.2: Core Research Documents
+- [ ] **Commits 51-55** (5 commits)
+  - `9145d02` | docs: add code-first vs runbook-first developer experience analysis
+  - `94076e5` | docs: add migration case study - ecosystem model
+  - `e5f6588` | docs: add progressive enhancement case study
+  - `23caccd` | docs: add unified grants migration plan
+  - `08888ed` | **checkpoint**: research documents phase complete
+  - **Notes**: ALL DELETED at 23a508f - view at `23a508f^:packages/client-impl/docs/research/`
+
+---
+
+### A8: Unified Grant Migration Phase
+
+#### Group A8.1: Grant Phases 0-2
+- [ ] **Commits 56-58** (3 commits)
+  - `22a715e` | feat: Phase 0 - Add unified Grant type system and adapter
+  - `4a0ccb0` | feat: Phase 1 - Add TraceExecutor, MockerExecutor, and new capabilities
+  - `6876573` | feat: Phase 2 - Add unified provider factory and export new executors
+
+#### Group A8.2: Grant Phases 3-4
+- [ ] **Commits 59-60** (2 commits)
+  - `27c0ad6` | feat: Phase 3 - Add unified providers for Tailscale and Satchel
+  - `65eb2b0` | feat: Phase 4 - Add unified step system with evidence tracking
+
+#### Group A8.3: Cucumber Migration
+- [ ] **Commits 61-64** (4 commits)
+  - `ea881c0` | feat(steps): migrate jest-cucumber bundles to pure Cucumber steps
+  - `b6717c7` | feat(providers): create CaddyProvider and complete jest-cucumber migration
+  - `99b8b9e` | chore: remove jest-cucumber bundles (migrated to pure Cucumber)
+  - `205dd6f` | chore: clean up jest-cucumber remnants
+
+#### Group A8.4: Grant Migration Completion
+- [ ] **Commits 65-67** (3 commits)
+  - `245d9a3` | docs: add unified migration retrospective
+  - `83137bf` | feat(client-impl): Complete unified Grant migration (Phases 0-5)
+  - `f097697` | chore(client-impl): Add deprecation notices to legacy provider patterns
+  - **Notes**: XL - 83137bf is key grant system completion
+
+---
+
+### A9: Pre-Legacy-Removal Phase
+
+#### Group A9.1: Handoff Documentation
+- [ ] **Commits 68-73** (6 commits)
+  - `10675e8` | docs: Add comprehensive remaining work checklist for team handoff
+  - `944988d` | feat(client-impl): Add Caddy unified provider and fix step bundle errors
+  - `4e6c5e3` | docs: Update REMAINING_WORK.md with completed items
+  - `9bf6910` | fix(client-impl): Fix all Cucumber test failures in DRY_RUN mode
+  - `f61fc29` | docs: Mark Cucumber test fixes as complete in REMAINING_WORK.md
+  - `03e9ece` | docs: Add session handoff for 2025-12-24
+
+#### Group A9.2: Final Step Migrations
+- [ ] **Commits 74-75** (2 commits)
+  - `d4b1afd` | feat(client-impl): Migrate all step definitions to unified providers
+  - `8ffd40e` | feat: Add ultra-modular type system foundation (9 packages)
+  - **Notes**: 8ffd40e creates 9 new packages - XL commit
+
+---
+
+### A10: THE LEGACY REMOVAL (CRITICAL)
+
+#### Group A10.1: Pre-Removal Checkpoint
+- [ ] **Commit 76** (1 commit)
+  - `9499ca3` | **checkpoint**: Foundation complete before legacy removal
+  - **Notes**: Last state before deletion - backup reference point
+
+#### Group A10.2: Legacy Package Deletion
+- [ ] **Commit 77** (1 commit)
+  - `23a508f` | **refactor: Remove legacy client-api and client-impl packages**
+  - **Notes**: 379 FILES DELETED - THE transition point. View all deleted content at `23a508f^`
+
+#### Group A10.3: Post-Removal Cleanup
+- [ ] **Commits 78-80** (3 commits)
+  - `22e3289` | chore: Update lockfile after legacy removal
+  - `90a4fe1` | docs: Add context jumpstart and session handoff for 2025-12-25
+  - `42956e7` | docs: add comprehensive git history analysis and migration roadmap
+
+---
+
+### A11: New Provider Packages Phase
+
+#### Group A11.1: Core Provider Packages
+- [ ] **Commits 81-84** (4 commits)
+  - `d40efc6` | feat(provider-tailscale): Implement complete Tailscale provider package
+  - `f77b5da` | feat(provider-ssh): Add context spawning for multi-hop operations
+  - `4182d9e` | feat(spawn): Add @mset/spawn package for cast-free context creation
+  - `33f6a89` | feat(preflight): Add @mset/preflight package for fast validation
+
+#### Group A11.2: Infrastructure Provider Packages
+- [ ] **Commits 85-88** (4 commits)
+  - `b92027a` | feat(provider-ansible): Add @mset/provider-ansible package
+  - `c964fd4` | feat(provider-satchel): Add @mset/provider-satchel for encrypted secrets
+  - `96c6621` | feat(context): Integrate audit trail into IContext (R-AUDIT-02, R-AUDIT-04)
+  - `08090ba` | feat(grants,context): Add topology and grant introspection
+
+---
+
+### A12: Knowledge Distillation Phase
+
+#### Group A12.1: Legacy Consolidation
+- [ ] **Commits 89-93** (5 commits)
+  - `2539847` | feat: Add legacy consolidation script and first distilled knowledge base
+  - `e0874de` | feat: Distill core_ethos knowledge base
+  - `91f97b3` | feat: Create comprehensive legacy reference catalog
+  - `fe9eba7` | feat: Complete legacy knowledge distillation
+  - `4f06fc8` | feat: Create core platform feature inventory
+  - **Notes**: 2539847 is XL (82K lines) - contains archive
+
+#### Group A12.2: Core Extension Packages
+- [ ] **Commits 94-98** (5 commits)
+  - `c25b9da` | feat: Add @mset/secrets and @mset/topology core packages
+  - `93be95b` | feat: Add production double elevation guard (@mset/prod-guard)
+  - `024486c` | feat: Add SatchelSecretProvider to bridge encrypted satchels
+  - `789a380` | feat: Add @mset/provider-docker-compose
+  - `01ea758` | feat: Add Kubernetes and Terraform providers (P0 complete)
+
+---
+
+### A13: Opt-In Architecture Phase
+
+#### Group A13.1: Architecture Documentation
+- [ ] **Commits 99-102** (4 commits)
+  - `3c70c45` | docs: Add Integration Requirements section (R-INTG-01 through R-INTG-32)
+  - `949b680` | docs: Add core library package audit
+  - `0ddbb89` | docs: Add opt-in architecture design with Visitor/Collaborator patterns
+  - `9f18029` | docs: Add Opt-In Architecture section (R-OPT-* requirements)
+
+#### Group A13.2: Opt-In Refactors
+- [ ] **Commits 103-106** (4 commits)
+  - `5742b34` | refactor: Extract introspection to @mset/grants-info (collaborator pattern)
+  - `112b600` | refactor: Decouple audit from context with Visitor pattern (R-OPT-03)
+  - `f8b2dce` | refactor: Extract TraceExecutor to @mset/exec-trace (R-OPT-06)
+  - `13351e2` | refactor: Add IContextExtension for pluggable features (R-OPT-05)
+
+#### Group A13.3: Extension Implementation
+- [ ] **Commits 107-111** (5 commits)
+  - `48c4863` | docs: Add opt-in architecture walkthrough
+  - `9f10271` | feat: implement extension patterns for prod-guard, secrets, and topology
+  - `f8dac3c` | docs: add getting-started guide and update requirements status
+  - `cf341b0` | docs: update README and CONTRIBUTING for opt-in architecture
+  - `2deb159` | docs: update core documentation for opt-in architecture
+
+---
+
+### A14: Documentation Site Phase
+
+#### Group A14.1: Agent Pit of Success (XL)
+- [ ] **Commit 112** (1 commit)
+  - `235a692` | feat: agent pit of success + layered defaults + incremental builds
+  - **Notes**: XL commit - 107 files, 12K lines
+
+#### Group A14.2: Doc Site Foundation
+- [ ] **Commits 113-117** (5 commits)
+  - `50132e6` | docs: scaffold documentation site + surface area map
+  - `ec03735` | docs: add core content - Getting Started + 4 Core Concepts
+  - `6265cd2` | docs: add architecture section - @mset/client entry + package graph
+  - `5969fe4` | docs: add Layer 0 deep dives - grants and context
+  - `4a23d58` | docs: add Layer 0 deep dives - executor and grants-info
+
+#### Group A14.3: Doc Deep Dives
+- [ ] **Commits 118-122** (5 commits)
+  - `b17b5b6` | docs: add Layer 1 deep dive - execution modes
+  - `d47ebfd` | docs: add Layer 2 deep dives - extensions and audit
+  - `89a3155` | docs: add Feature deep dives - topology and secrets
+  - `a713af2` | docs: add Feature deep dives - ProdGuard and Agent-First
+  - `bf09d5a` | docs: add Contributor Guides
+
+#### Group A14.4: Interactive Docs
+- [ ] **Commits 123-125** (3 commits)
+  - `63609ac` | feat(docs): add Interactive Playground (Simulated)
+  - `92c2c97` | feat(docs): add Package Tour interactive visualization
+  - `c9311c3` | chore(build): enhance build system ergonomics
+
+---
+
+### A15: Fluent API Phase (Final main-backup)
+
+#### Group A15.1: Fluent Package Creation
+- [ ] **Commits 126-128** (3 commits)
+  - `cb86b2b` | feat: add @mset/provider-registry and @mset/client-fluent packages
+  - `6500333` | feat(client-fluent): add registry integration for provider lookup
+  - `dfecb13` | refactor(client-fluent): remediate type safety workarounds
+
+#### Group A15.2: Fluent Documentation & Final State
+- [ ] **Commits 129-132** (4 commits)
+  - `70b3c46` | docs: update tutorials and playground for fluent api
+  - `f1e43da` | docs: finalized fluent api documentation across repository
+  - `82eeace` | feat: foundation strengthening + SecretResolver
+  - `278316b` | docs: session snapshot for foundation strengthening + SecretResolver
+  - **Notes**: Final state of main-backup branch
+
+---
+
+## PART B: main Branch (285 commits → 82 groups)
+
+### B1: Clean Rebuild Foundation
+
+#### Group B1.1: Project Skeleton
+- [ ] **Commits 1-2** (2 commits)
+  - `41b0774` | chore: initialize project skeleton
+  - `c38e83f` | chore: setup linting configuration
+
+#### Group B1.2: Core Type System
+- [ ] **Commits 3-5** (3 commits)
+  - `eebf178` | feat(grants): implement capability type system
+  - `cf6c053` | feat(core): implement execution context and errors
+  - `52437de` | feat(executor): implement execution engine (real, mock, trace, dryrun)
+
+#### Group B1.3: Infrastructure Primitives
+- [ ] **Commits 6-8** (3 commits)
+  - `8c5e2ce` | feat(topology): add graph algorithms for infrastructure mapping
+  - `0fd8516` | feat(secrets): add secret resolution chain
+  - `24f08e4` | feat(providers): implement base providers (spawn, shell)
+
+#### Group B1.4: Ecosystem & Registry
+- [ ] **Commits 9-11** (3 commits)
+  - `1acb585` | feat(ecosystem): implement standard providers and capabilities
+  - `3ba93e7` | feat(registry): implement dynamic provider registry
+  - `05d64c0` | feat(client): implement Fluent API and unwrap capability
+
+#### Group B1.5: Release 1.0
+- [ ] **Commits 12-14** (3 commits)
+  - `4f7ae5b` | chore(scripts): add build and maintenance scripts
+  - `48bd0ab` | docs: implement documentation site
+  - `a4d6c71` | chore: release 1.0 (docs, license, lockfile)
+
+---
+
+### B2: Feature Restoration Phase
+
+#### Group B2.1: Sync from main-backup
+- [ ] **Commits 15-16** (2 commits)
+  - `a4930ad` | feat: sync latest changes from main-backup
+  - `997498a` | audit: comprehensive git history corpus from main-backup
+
+#### Group B2.2: Provider Restoration
+- [ ] **Commits 17-19** (3 commits)
+  - `e0be8f4` | feat: Add @mset/provider-core and @mset/provider-proxmox
+  - `aa311d1` | feat: Add audit evidence capture and 4 new providers
+  - `35f7b61` | feat: Complete Phases 5-7 of feature restoration
+
+#### Group B2.3: Type System Improvements
+- [ ] **Commits 20-23** (4 commits)
+  - `c094a83` | refactor: Type system improvements
+  - `e93b26a` | feat: Add SafeEnvVar type for secure environment handling
+  - `469c6ef` | feat: Add getExecutor() to IContext for type-safe executor access
+  - `59d7b11` | refactor: Decouple context from executor
+
+#### Group B2.4: Client Core
+- [ ] **Commits 24-26** (3 commits)
+  - `cb6732e` | feat: Create @mset/client-core minimal package
+  - `1ae0fe4` | refactor: Remove unused exec-real dependency from provider-shell
+  - `0b09f69` | perf: Switch pre-commit to incremental testing
+
+---
+
+### B3: Gherkin Runbook Development
+
+#### Group B3.1: Runbook Foundation
+- [ ] **Commits 27-29** (3 commits)
+  - `bc52aab` | feat: Gherkin runbook foundation with end-to-end PoC
+  - `550b2a5` | refactor: Improve Gherkin DX with organized steps and docs
+  - `37cede7` | feat: Add derivedStep builder for metadata-driven step definitions
+
+#### Group B3.2: Runbook Organization
+- [ ] **Commits 30-36** (7 commits)
+  - `16f12b4` | docs: Clean up documentation for coherent Theo Demo story
+  - `d104292` | docs: Consolidate documentation and update README
+  - `a168ac3` | refactor: Move cucumber.js to packages/runbook
+  - `57918a0` | chore: Add webtop-manager.html to archive folder
+  - `0deea4c` | feat: Restore Gherkin runbook functionality
+  - `0128046` | refactor: Move Gherkin features to package level
+  - `63fc9fa` | refactor: Complete Gherkin move to packages/runbook
+
```

</details>

---

### Commit: `4cd07fb`

**Message**: docs: enhance ethos visibility with 11 pillars and case study methodology

```
Author: Shadow Runner
Date: Sat Jan 3 11:50:27 2026 -0700

docs: enhance ethos visibility with 11 pillars and case study methodology

- pit_of_success.md: expanded from 5 to 11 pillars
  - Glass Box Orchestration (Educational-First)
  - High-Value Defaults
  - The Python Developer Test
  - Progressive Enhancement
  - Double-Loop Learning
  - Leverage, Don't Replace

- NEW: progressive-enhancement.md - 5-level complexity model
- NEW: case-study-methodology.md - operational wisdom from journeys
- NEW: ONBOARDING.md - philosophy highlights section
- Enhanced cross-references in getting-started, core-concepts, README


 README.md                                   |  24 ++--
 docs/ONBOARDING.md                          | 165 ++++++++++++++++++++++++++++
 docs/architecture/core-concepts.md          |  13 +++
 docs/contributing/case-study-methodology.md | 104 ++++++++++++++++++
 docs/guides/getting-started.md              |  20 ++++
 docs/philosophy/pit_of_success.md           | 163 ++++++++++++++++++++++++++-
 docs/philosophy/progressive-enhancement.md  | 151 +++++++++++++++++++++++++
 7 files changed, 631 insertions(+), 9 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/README.md b/README.md
index d63e2e9..0523f53 100644
--- a/README.md
+++ b/README.md
@@ -119,17 +119,25 @@ All modes are available from `@mset/executor`:
 
 ## Documentation
 
-- [**Getting Started**](docs/guides/getting-started.md) — Start here!
-- [**Runbooks**](docs/guides/runbooks.md) — Gherkin executable workflows
-- [**Opt-In Architecture**](docs/architecture/opt-in-architecture-walkthrough.md) — Deep dive into the design
+> **Start here:** [**Onboarding Guide**](docs/ONBOARDING.md) — Progressive learning path for new developers
+
+### By Audience
+
+| Audience | Start Here |
+|----------|-----------|
+| **New Developer** | [Onboarding](docs/ONBOARDING.md) → [Getting Started](docs/guides/getting-started.md) |
+| **AI Agent** | [Agent Bootstrap](docs/architecture/agent-bootstrap.md) |
+| **Provider Author** | [Contrib Guide](packages/contrib/contrib/README.md) |
+| **Enterprise** | [Pipeline Auditing](docs/enterprise/pipeline/README.md) |
+
+### Core Docs
+
+- [**Getting Started**](docs/guides/getting-started.md) — Quick start guide
+- [**Core Concepts**](docs/architecture/core-concepts.md) — Context, Grants, Providers
 - [**Philosophy**](docs/philosophy/pit_of_success.md) — "Pit of Success" design principles
 - [**Why 01-Client**](docs/why-01-client.md) — Value proposition
 - [**Package Reference**](docs/architecture/package-reference.md) — Package exports quick reference
-
-### Enterprise
-
-- [**Pipeline Auditing**](docs/enterprise/pipeline/README.md) — Compile-time state tracking for SOC2/HIPAA compliance
-- [**Provider Integration**](docs/enterprise/pipeline/provider-integration.md) — How providers participate in audit trails
+- [**Feature Inventory**](docs/FEATURE_INVENTORY.md) — Complete feature catalog
 
 ---
 
diff --git a/docs/ONBOARDING.md b/docs/ONBOARDING.md
new file mode 100644
index 0000000..e60a62e
--- /dev/null
+++ b/docs/ONBOARDING.md
@@ -0,0 +1,165 @@
+# MSET 01 Client — Onboarding Guide
+
+> **"From Anywhere to Anywhere"** — Type-safe infrastructure automation for humans and AI agents.
+
+Welcome! This guide will get you productive with the 01 Client quickly and help you find the right documentation for your specific needs.
+
+---
+
+## What Is This?
+
+The 01 Client is a **TypeScript framework** that treats infrastructure as a programmable object. It wraps tools you already use (SSH, Docker, Terraform, Ansible) with:
+
+- **Type-safe grants** — Compile-time capability checking
+- **Lazy secrets** — Credentials resolved just-in-time, never leaked
+- **Opt-in architecture** — Start minimal, add features as needed
+- **Trace by default** — See what would happen before executing
+
+Think of it as the "Standard Library for Infrastructure Interaction" — the way the DOM lets JavaScript manipulate web pages, the 01 Client lets TypeScript (and AI agents) manipulate infrastructure.
+
+---
+
+## Quick Start (30 Seconds)
+
+```typescript
+import { mset } from '@mset/client-fluent';
+
+// SSH to a host, enter an LXC container, run a command
+await mset()
+  .vault()  // Load encrypted secrets
+  .ssh('server-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' })
+  .pct(100)  // Enter LXC container
+  .exec('cat /etc/os-release');
+
+// Mock mode for testing (no real execution)
+await mset({ mock: true }).ssh('gateway').exec('uptime');
+```
+
+See [Getting Started](guides/getting-started.md) for installation and more examples.
+
+---
+
+## Learning Path
+
+Choose your depth based on what you need:
+
+### Level 1: Just Run Something
+
+| Topic | Document |
+|-------|----------|
+| **Quick Start** | [Getting Started](guides/getting-started.md) |
+| **Fluent API Reference** | [client-fluent README](../packages/client/client-fluent/README.md) |
+| **Examples** | [`examples/` directory](../examples/) |
+
+### Level 2: Understand the Model
+
+| Topic | Document |
+|-------|----------|
+| **Core Concepts** | [Context, Grants, Providers](architecture/core-concepts.md) |
+| **Why Grants?** | [Type-State Security](philosophy/pit_of_success.md#2-type-state-security) |
+| **Fluent vs Explicit API** | [API Comparison](guides/fluent-vs-context.md) |
+| **Execution Modes** | [Real, Mock, Trace, DryRun](guides/execution-modes.md) |
+
+### Level 3: Production Usage
+
+| Topic | Document |
+|-------|----------|
+| **Secrets Management** | [Vault & Secret Chains](guides/secrets-management.md) |
+| **Network Topology** | [Multi-hop Routing](guides/topology-routing.md) |
+| **Production Safety** | [ProdGuard Extension](architecture/opt-in-architecture-walkthrough.md#prodguardextension-msetprod-guard) |
+| **Enterprise Auditing** | [Pipeline & StateGrant](enterprise/pipeline/README.md) |
+| **Troubleshooting** | [Common Issues](guides/troubleshooting.md) |
+
+### Level 4: Extend the System
+
+| Topic | Document |
+|-------|----------|
+| **Build a Provider** | [Contrib Guide](../packages/contrib/contrib/README.md) |
+| **Extension Pattern** | [IContextExtension](architecture/opt-in-architecture-walkthrough.md#3-extension-pattern-r-opt-05) |
+| **Package Reference** | [All Exports](architecture/package-reference.md) |
+| **Feature Inventory** | [Complete Feature List](FEATURE_INVENTORY.md) |
+
+---
+
+## For AI Agents
+
+If you're an AI agent (Claude, Jules, etc.) onboarding to a codebase using the 01 Client:
+
+| Topic | Document |
+|-------|----------|
+| **Agent Bootstrap** | [Gist Drop Pattern](architecture/agent-bootstrap.md) — Secure ephemeral onboarding |
+| **Agent-First Design** | [Product Vision](product_vision.md#3-agent-first-architecture) |
+| **Error Diagnostics** | [Middleware Errors](../packages/tooling/middleware-errors/README.md) — Rich `AgentDiagnosticError` |
+
+The 01 Client is designed for you: structured I/O, dry-run by default, and type-system guardrails that prevent hallucinated operations.
+
+---
+
+## Philosophy — Why We Built It This Way
+
+The 01 Client isn't just a tool—it's an opinionated workflow designed around these principles:
+
+> **Pit of Success**: Make the right thing easy, the wrong thing hard. You should "fall into" correct patterns by default.
+
+> **Glass Box Orchestration**: The tool is a teacher. When things fail, you understand why. The "how" is exposed to build competence, not hidden.
+
+> **The Python Developer Test**: Our API simplicity benchmark. Would a Python homelab admin feel comfortable with this? If not, we question the design.
+
+> **Progressive Enhancement**: Complexity is layered (Level 1-5). Enterprise audit features never add friction to simple scripting.
+
+### Deep Dive Documents
+
+| Document | What You'll Learn |
+|----------|------------------|
+| [**Pit of Success**](philosophy/pit_of_success.md) | All 9 core pillars of the philosophy |
+| [**Progressive Enhancement**](philosophy/progressive-enhancement.md) | The 5-level complexity model |
+| [**Why 01 Client?**](why-01-client.md) | Not a replacement, an orchestration layer |
+| [**Why Not Raw Scripts?**](philosophy/why-not-raw-scripts.md) | The problems this solves |
+| [**Product Vision**](product_vision.md) | Strategic direction and roadmap |
+
+
+
+## Documentation Index
+
+### By Audience
+
+| Audience | Start Here |
+|----------|-----------|
+| **New Developer** | This document → [Getting Started](guides/getting-started.md) |
+| **AI Agent** | [Agent Bootstrap](architecture/agent-bootstrap.md) |
+| **Provider Author** | [Contrib README](../packages/contrib/contrib/README.md) |
+| **Enterprise/Compliance** | [Pipeline Auditing](enterprise/pipeline/README.md) |
+
+### By Intent
+
+| I Want To... | Go To |
+|--------------|----- |
+| Run a quick command | [Getting Started](guides/getting-started.md) |
+| Understand the architecture | [Opt-In Walkthrough](architecture/opt-in-architecture-walkthrough.md) |
+| Manage secrets | [Secrets Guide](guides/secrets-management.md) |
+| SSH through multiple hops | [Topology Guide](guides/topology-routing.md) |
+| Debug a failure | [Troubleshooting](guides/troubleshooting.md) |
+| Write a Gherkin runbook | [Runbooks Guide](guides/runbooks.md) |
+| See all features | [Feature Inventory](FEATURE_INVENTORY.md) |
+
+### Deep Dives
+
+| Topic | Document |
+|-------|----------|
+| Architecture visual diagrams | [Visual Diagrams](architecture/visual-diagrams.md) |
+| Streaming execution | [Streaming Guide](guides/streaming-execution.md) |
+| Implementation case studies | [Case Studies Index](contributing/case-studies-index.md) |
+| Research & exploration | [`docs/research/`](research/) |
+| Historical archaeology | [`docs/archaeology/`](archaeology/) |
+
+---
+
+## See Also
+
+- [Root README](../README.md) — Project overview and package list
+- [CONTRIBUTING.md](../CONTRIBUTING.md) — How to contribute
+- [Package READMEs](../packages/) — Per-package documentation
+
+---
+
+*Welcome to the Pit of Success. 🕳️*
diff --git a/docs/architecture/core-concepts.md b/docs/architecture/core-concepts.md
index 399e81e..eb9ffea 100644
--- a/docs/architecture/core-concepts.md
+++ b/docs/architecture/core-concepts.md
@@ -1,5 +1,7 @@
 # Core Concepts
 
+> **New here?** Start with the [Onboarding Guide](../ONBOARDING.md) for a complete orientation.
+
 The MSET 01 Client is built on a few foundational concepts that enable type-safe, composable infrastructure automation.
 
 ## The "Opt-In" Architecture
@@ -80,3 +82,14 @@ Extensions add **behavior** to the context. They intercept lifecycle events like
 - **`onUse`**: Intercept provider usage (e.g., for auditing).
 
 This is how features like **Topology Routing** and **Secret Management** are implemented—as pluggable extensions, not hardcoded core logic.
+
+---
+
+## Next Steps
+
+| Intent | Document |
+|--------|----------|
+| **Quick start** | [Getting Started](../guides/getting-started.md) |
+| **Deep architecture dive** | [Opt-In Architecture Walkthrough](opt-in-architecture-walkthrough.md) |
+| **All package exports** | [Package Reference](package-reference.md) |
+| **Why this design?** | [Pit of Success](../philosophy/pit_of_success.md) |
diff --git a/docs/contributing/case-study-methodology.md b/docs/contributing/case-study-methodology.md
new file mode 100644
index 0000000..5e2a0d5
--- /dev/null
+++ b/docs/contributing/case-study-methodology.md
@@ -0,0 +1,104 @@
+# Case Study Methodology
+
+> **"The journey is the destination. We're here to learn, teach, and improve."**
+
+This guide captures the methodology used in our implementation journey case studies. These patterns emerged from real projects and encode operational wisdom.
+
+---
+
+## Core Principles
+
+### 1. Leverage, Don't Replace
+
+> "K3s on LXC is a solved problem. The 01 client adds: type safety, audit trails, multi-hop connectivity."
+
+Don't reinvent what's solved. Add value through orchestration, not duplication:
+
+- Use community scripts for what they're good at
+- Use professional tooling (Terraform, Ansible, k3sup) at the right layer
+- The 01 client interconnects layers—doesn't replace them
+
+### 2. Document the Journey, Not Just the Destination
+
+Failures are first-class documentation. Every blocked path teaches what *doesn't* work and why:
+
+- The K3s case study documented **12 failed approaches** before success
+- Each failure narrowed the solution space
+- Future readers learn what to avoid
+
+### 3. Semantic Execution, Not UI Automation
+
+> "The correct abstraction is semantic execution—understand the intent and execute directly."
+
+When fighting interactive scripts:
+- ❌ Don't automate the UI (expect, timing-dependent)
+- ✅ Do replicate the outcome (direct API calls, proper flags)
+
+---
+
+## Discovery Log Format
+
+Each discovery should include:
+
+```markdown
+### Discovery N: Title (Date)
+
+**Finding**: What was observed
+
+**Impact**: Why it matters
+
+**Learning Opportunity**: What this teaches
+
+**Decision**: What action was taken
+```
+
+---
+
+## DX Friction Catalog
+
+Track friction points systematically:
+
+| ID | Description | Severity | Status |
+|----|-------------|----------|--------|
+| DX-001 | Brief description | 🔴/🟡/🟢 | ✅ Fixed / ⚠️ Workaround / 📋 Tracked |
+
+Severity levels:
+- 🔴 Blocker — Cannot proceed without fix
+- 🟡 Major — Significant friction
+- 🟢 Minor — Annoyance
+
+---
+
+## Exhaustive Testing Pattern
+
+When debugging complex issues:
+
+1. **Progressive isolation**: echo → simple command → complex command
+2. **Document every attempt** with what was tried and why it failed
+3. **Table format** summarizes failed approaches:
+
+| Approach | Why It Failed |
+|----------|---------------|
+| Approach 1 | Reason |
+| Approach 2 | Reason |
+
+---
+
+## Community Attribution
+
+When solutions come from community resources:
+
+> "The working config came from combining two community resources, not official documentation."
+
+Always attribute sources:
+- Link to gists, repos, forum posts
+- Note which insights came from each source
+- Future readers may need to check for updates
+
+---
+
+## See Also
+
+- [Pit of Success](../philosophy/pit_of_success.md) — Core philosophy
+- [K3s Homelab Journey](../../packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md) — Full example
+- [StateGrant Auditing Journey](../../packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md) — Another example
diff --git a/docs/guides/getting-started.md b/docs/guides/getting-started.md
index af3a70c..8c9fad9 100644
--- a/docs/guides/getting-started.md
+++ b/docs/guides/getting-started.md
@@ -1,7 +1,15 @@
 # Getting Started with Project-MSET 01 Client
 
+> **New here?** Start with the [Onboarding Guide](../ONBOARDING.md) for a complete orientation.
+
 The **01 Client** is a type-safe, opt-in infrastructure automation framework. It allows you to compose powerful workflows using a minimal core and pluggable extensions.
 
+## Prerequisites
+
+- **Node.js** 20+ (see `.nvmrc`)
+- **pnpm** for package management
+- A `secrets.enc.json` vault file (optional, for remote execution)
+
 ## Core Concepts
 
 ### 1. Context (`IContext`)
@@ -135,3 +143,15 @@ const apiKey = await ctx.resolveSecret('API_KEY');
 3. **Use Vault** — Keep secrets encrypted with `.vault()`
 4. **Trace Mode** — Enable `{ trace: true }` for debugging
 5. **Type Safety** — Rely on TypeScript to enforce grant requirements
+
+---
+
+## Next Steps
+
+| Topic | Document |
+|-------|----------|
+| **Understand the design** | [Core Concepts](../architecture/core-concepts.md) |
+| **Manage secrets** | [Secrets Management](secrets-management.md) |
+| **Multi-hop routing** | [Topology Guide](topology-routing.md) |
+| **See all features** | [Feature Inventory](../FEATURE_INVENTORY.md) |
+| **Philosophy** | [Pit of Success](../philosophy/pit_of_success.md) |
diff --git a/docs/philosophy/pit_of_success.md b/docs/philosophy/pit_of_success.md
index 9139a15..d297705 100644
--- a/docs/philosophy/pit_of_success.md
+++ b/docs/philosophy/pit_of_success.md
@@ -8,6 +8,10 @@ Project-MSET 01 is built on a singular foundational principle: **Ergonomic Safet
 
 We believe that infrastructure management has historically been a "Summit of Success"—a difficult climb requiring years of expertise. Project-MSET 01 aims to invert this topology.
 
+---
+
+## Core Pillars
+
 ### 1. Opt-In Complexity
 
 Start simple. Add complexity only when you need it.
@@ -40,13 +44,170 @@ We reject the "Environment Variable Soup" anti-pattern. Secrets should be:
 -   **Just-in-Time**: Resolved only at the moment of execution.
 -   **Traceable**: We should know exactly which vault provided which key.
 
-### 5. The "Aji" (Taste)
+### 5. The "Aji" (Escape Hatches)
 
 While we provide a "Pit of Success," we do not build a prison.
 
 -   **Escape Hatches**: You can always drop down to raw execution if the high-level abstractions don't fit.
 -   **Transparency**: The system logs exactly what it is doing (e.g., the exact SSH command generated), so you never feel "magic" is happening behind your back.
 
+---
+
+## Applied Principles
+
+These principles guide every design decision in the codebase:
+
+### 6. Glass Box Orchestration (Educational-First)
+
+> "When operators use Project-MSET 01, they don't just complete tasks—they learn their infrastructure."
+
+The tool is a **teacher**, not just an executor:
+
+-   **When things fail, users understand why**—errors include context, suggestions, and paths forward.
+-   **The "how" is exposed**—users can see the exact SSH commands, the routing decisions, the secret sources.
+-   **Competence builds over time**—each interaction teaches something about the infrastructure.
+
+This is the opposite of "black box" automation that hides complexity. We surface it *intentionally* to build user expertise.
+
+#### Error Messages Are Documentation
+
+> "For agents and new developers, error messages are often the first (and only) documentation they read. Every error is a teaching opportunity."
+
+When something fails, the error message should:
+- Explain **what** was attempted
+- Show **why** it failed
+- Suggest **how** to fix it
+- Provide **context** for debugging
+
+This is why we use `AgentDiagnosticError` instead of plain `Error` — errors are first-class documentation.
+
+#### Friction-Driven Development
+
+> "Agent friction is a gift. Struggles become specifications."
+
+When an agent or developer encounters friction:
+1. That friction is **data** about a real problem
+2. The fix becomes a **specification** for improvement
+3. The improvement is added to the **pit of success** so future users don't struggle
+
+The Educational Telemetry middleware was born from a single agent's 20-minute struggle that should have taken 5 minutes.
+
+
+### 7. High-Value Defaults
+
+> "Provide intelligent defaults that work for 80% of cases, with override paths for the 20%."
+
+Users should get excellent behavior without configuration:
+
+| Feature | Default | Override |
+|---------|---------|----------|
+| Mock implementations | `withAutoMock()` | `withMock()` |
+| Audit capture | Auto via hooks | `pipeline.set()` |
+| Secret resolution | Satchel chain | Custom provider |
+| Error enrichment | Pattern matching | Custom middleware |
+
+The pattern: **it just works**, but you *can* customize if you need to.
+
+### 8. The Python Developer Test
+
+> "Would a Python homelab admin feel comfortable with this API?"
+
+This is our **simplicity benchmark**. If someone who writes:
+
+```python
+key = os.environ['SSH_KEY']
+ssh.connect(key)
+```
+
+would find our equivalent *more* complex, we question the design:
+
+```typescript
+// ✅ This should feel natural
+await mset().vault().ssh('myhost').exec('uptime');
+
+// ❌ If we required this, we've failed
+const ctx = createContext();
+const grant = await ctx.assertGrant(capGrant('execute'));
+const sec = await grant.assertGrant(secGrant('SSH_KEY'));
+// ... more ceremony before doing anything
+```
+
+**The Fluent API exists specifically to pass this test.**
+
+### 9. Progressive Enhancement
+
+Complexity is layered, never forced. See [Progressive Enhancement](progressive-enhancement.md) for the full model:
+
+```
+Level 1: Scripting         → Python-like simplicity
+Level 2: Type-Safe         → Grant-gated providers
+Level 3: Composition       → Multiple providers, spawn contexts
```

</details>

---

### Commit: `9df5027`

**Message**: docs: Migrate pit_of_success.md to docs/philosophy/

```
Author: Shadow Runner
Date: Sun Dec 28 17:42:01 2025 -0700

docs: Migrate pit_of_success.md to docs/philosophy/

- Copied philosophy document to new location
- Updated README link to point to docs/philosophy/


 README.md                         |  2 +-
 docs/philosophy/pit_of_success.md | 52 +++++++++++++++++++++++++++++++++++++++
 2 files changed, 53 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/README.md b/README.md
index 4211b17..8df1318 100644
--- a/README.md
+++ b/README.md
@@ -120,7 +120,7 @@ await conn.exec('uptime');
 - [**Getting Started**](docs/guides/getting-started.md) — Start here!
 - [**Runbooks**](archive/docs/runbooks.md) — Gherkin executable workflows
 - [**Opt-In Architecture**](archive/docs/opt-in-architecture-walkthrough.md) — Deep dive into the design
-- [**Philosophy**](archive/docs/philosophy/pit_of_success.md) — "Pit of Success" design principles
+- [**Philosophy**](docs/philosophy/pit_of_success.md) — "Pit of Success" design principles
 - [**Package Reference**](docs/architecture/package-reference.md) — Package exports quick reference
 
 ---
diff --git a/docs/philosophy/pit_of_success.md b/docs/philosophy/pit_of_success.md
new file mode 100644
index 0000000..9139a15
--- /dev/null
+++ b/docs/philosophy/pit_of_success.md
@@ -0,0 +1,52 @@
+# The Pit of Success: Project-MSET 01 Ethos
+
+> "The Pit of Success: in stark contrast to a summit, a peak, or a journey across a desert to find victory through many trials and surprises, we want our customers to simply fall into winning practices by using our platform and frameworks. To the extent that they make it hard to get into trouble, we fail." — Brad Abrams
+
+## The Project-MSET 01 Philosophy
+
+Project-MSET 01 is built on a singular foundational principle: **Ergonomic Safety**.
+
+We believe that infrastructure management has historically been a "Summit of Success"—a difficult climb requiring years of expertise. Project-MSET 01 aims to invert this topology.
+
+### 1. Opt-In Complexity
+
+Start simple. Add complexity only when you need it.
+
+-   **Zero Config Start**: A fresh `Context` is safe and simple.
+-   **Pay for what you use**: Don't need secrets? Don't import the `SecretsExtension`. Don't need topology? Don't import `TopologyExtension`.
+-   **No "Magic"**: Everything is explicit.
+
+### 2. Type-State Security
+
+In the era of AI Agents, type safety is not just a developer convenience—it is a safety requirement.
+
+-   **Compile-Time Verification**: You literally cannot call `.exec()` until you have proven you have the right grants.
+-   **Intellisense as Documentation**: The API itself teaches you how to use it.
+-   **Phantom Types**: `IContext<CapGrant<'execute'>>` is a different type from `IContext<never>`.
+
+### 3. Trace by Default
+
+The safest code is code that doesn't run.
+
+-   **Default Mode**: By default, all operations are traced, not executed.
+-   **Audit Trail**: You can see exactly what *would* have happened.
+-   **Confidence**: Run your production deployment script in trace mode first. If the audit log looks right, then authorize execution.
+
+### 4. The "Satchel" (Lazy Secrets)
+
+We reject the "Environment Variable Soup" anti-pattern. Secrets should be:
+
+-   **Contextual**: Only injected where needed.
+-   **Just-in-Time**: Resolved only at the moment of execution.
+-   **Traceable**: We should know exactly which vault provided which key.
+
+### 5. The "Aji" (Taste)
+
+While we provide a "Pit of Success," we do not build a prison.
+
+-   **Escape Hatches**: You can always drop down to raw execution if the high-level abstractions don't fit.
+-   **Transparency**: The system logs exactly what it is doing (e.g., the exact SSH command generated), so you never feel "magic" is happening behind your back.
+
+## Conclusion
+
+Project-MSET 01 is not just a tool; it is an opinionated workflow designed to make the *right* way the *easiest* way. By falling into the Project-MSET 01 ecosystem, you fall into a world of type-safe, secure, and discoverable infrastructure management.
```

</details>

---

### Commit: `235a692`

**Message**: feat: agent pit of success + layered defaults + incremental builds

```
Author: MSET Agent
Date: Sat Dec 27 08:57:34 2025 -0700

feat: agent pit of success + layered defaults + incremental builds

Agent-First Improvements:
- Add @mset/agent-errors package with AgentDiagnosticError
- Add @mset/extension-registry for programmatic discovery
- Add public introspection methods (hasCapability, hasSecret, etc.)
- Update IContext with 6 agent-friendly grant checking methods

Layered Defaults Architecture:
- @mset/client is now 'batteries included' (auto-registers extensions)
- Individual packages remain opt-in/minimal
- Auto-register topology, secrets, prod-guard on client import

Incremental Build Setup:
- Enable TypeScript incremental in all 33 packages
- Add build:changed, build:since, test:changed, test:since scripts
- ~6x faster rebuilds for typical development workflow

Documentation:
- Update opt-in-architecture-walkthrough.md with layered defaults
- Update CONTRIBUTING.md with new build commands
- Add book chapters and research docs


 CONTRIBUTING.md                                    |  12 +-
 .../architecture/contributor_ergonomics_roadmap.md | 176 ----
 docs/book/chapter-01-the-weight-of-titan.md        | 335 ++++++++
 docs/book/chapter-02-alpha-genesis.md              | 358 ++++++++
 docs/book/chapter-03-world-a-vs-world-b.md         | 405 +++++++++
 docs/book/chapter-04-the-decision-moment.md        | 276 ++++++
 docs/book/chapter-05-the-first-commit.md           | 384 +++++++++
 docs/book/chapter-06-type-safety-as-religion.md    | 379 +++++++++
 docs/book/chapter-07-the-provider-pattern.md       | 460 ++++++++++
 .../chapter-08-agent-collaboration-revealed.md     | 371 ++++++++
 docs/book/chapter-09-paradigm-shifts.md            | 351 ++++++++
 docs/book/chapter-10-the-christmas-decision.md     | 308 +++++++
 docs/book/chapter-11-market-validation.md          | 403 +++++++++
 docs/book/chapter-12-lessons-for-the-future.md     | 297 +++++++
 docs/book/chapter-outline.md                       | 125 +++
 docs/opt-in-architecture-walkthrough.md            |  66 ++
 docs/research/blog-series-index.md                 |  78 ++
 docs/research/book-research-foundation.md          | 256 ++++++
 docs/research/corrected-timeline.md                | 208 +++++
 docs/research/project-evolution-report.md          | 538 ++++++++++++
 docs/research/theo-demo-case-study.md              | 397 +++++++++
 docs/research/theo_demo.md                         | 945 +++++++++++++++++++++
 ...25-12-26-14-15-SNAPSHOT-Documentation-Update.md | 124 +++
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/CONTRIBUTING.md b/CONTRIBUTING.md
index 9246779..9c6cf80 100644
--- a/CONTRIBUTING.md
+++ b/CONTRIBUTING.md
@@ -13,8 +13,16 @@ Welcome! We're building the standard library for infrastructure interaction, and
 
 2.  **Build and Test**:
     ```bash
-    pnpm -r build
-    pnpm -r test
+    # Full build (all packages)
+    pnpm build
+
+    # Incremental builds (faster)
+    pnpm build:changed  # Only packages changed since origin/main
+    pnpm build:since    # Only packages changed in last commit
+
+    # Tests
+    pnpm test           # All tests
+    pnpm test:changed   # Only affected packages
     ```
 
 ## Architecture Overview
diff --git a/docs/architecture/contributor_ergonomics_roadmap.md b/docs/architecture/contributor_ergonomics_roadmap.md
deleted file mode 100644
index 3d32d24..0000000
--- a/docs/architecture/contributor_ergonomics_roadmap.md
+++ /dev/null
@@ -1,176 +0,0 @@
-# Contributor Ergonomics Roadmap: Type Safety & Extensibility
-
-## Goal
-Decompose the monolithic `NodeBuilderImpl` and `RealExecutor` into modular, extensible components using the Step Handler Registry and Mixin patterns. This will improve contributor ergonomics and reduce the complexity of future migrations.
-
-## Strategy
-We will follow a "Strangler Fig" pattern: introducing the new extensibility mechanisms alongside the existing code, and gradually migrating functionality over to them.
-
-## Phase 1: The Foundation (Step Handler Registry)
-**Objective**: Decouple execution logic from `RealExecutor`.
-**Complexity**: Low
-**Benefit**: High (Immediate extensibility for new step types)
-
-1.  **Define `StepHandler` Interface**: Create the contract for execution steps.
-2.  **Create `StepRegistry`**: A singleton or context-bound registry to hold handlers.
-3.  **Refactor `RealExecutor`**:
-    *   Inject `StepRegistry`.
-    *   Replace the hardcoded `switch (step.type)` with `registry.get(step.type).wrap()`.
-    *   Move existing logic (`ssh`, `lxc`, `docker`) into `SshHandler`, `LxcHandler`, `DockerHandler`.
-4.  **Verify**: Ensure all existing tests pass with the new registry-based executor.
-
-## Phase 2: The Core Mixin Pattern
-**Objective**: Establish the pattern for splitting `NodeBuilderImpl` without breaking the Fluent API.
-**Complexity**: High (TypeScript Module Augmentation & Mixin application)
-**Benefit**: High (Enables all future decomposition)
-
-1.  **Define `BuilderMixin` Type**: A standard way to define methods that can be added to the builder.
-2.  **Create `applyMixins` Helper**: A utility to apply these mixins to the `NodeBuilderImpl` prototype.
-3.  **Proof of Concept**: Extract a trivial method (e.g., `explain()`) into a mixin to verify the pattern works with the complex Phantom Types.
-
-## Phase 3: Leaf Node Extraction (The "Easy" Wins)
-**Objective**: Move self-contained "leaf" operations out of the core class.
-**Complexity**: Low
-**Benefit**: High Momentum (Reduces file size significantly)
-
-1.  **Extract File Operations**: Move `streamTo`, `uploadFile`, `uploadDirectory`, `downloadFile` to `FileOperationsMixin`.
-2.  **Extract Sub-Builders**: Move `file()`, `service()`, `http()` to `FluentBuildersMixin`.
-3.  **Extract Introspection**: Move `explain()`, `getRequirements()` to `IntrospectionMixin`.
-
-## Phase 4: Navigation Extraction (Core Logic)
-**Objective**: Move the core navigation methods that mutate the chain.
-**Complexity**: Medium (Requires access to private `chain` state)
-
-1.  **Expose Protected State**: Create a `BuilderState` interface that mixins can use to access `chain`, `secrets`, etc. safely.
-2.  **Extract Navigation**: Move `ssh()`, `lxc()`, `docker()` to `NavigationMixin`.
-3.  **Extract Platform Logic**: Move `asPlatform()`, `isPlatform()`, `tryCastPlatform()` to `PlatformMixin`.
-
-## Phase 5: Capability Extraction (The "Hard" Parts)
-**Objective**: Move the security and capability logic.
-**Complexity**: High (Deeply coupled with Phantom Types and `authorize` logic)
-
-1.  **Extract Secret Management**: Move `withSecret()`, `getSecret()`, `extractSecret()` to `SecretMixin`.
-2.  **Extract Gates**: Move `authorize()`, `elevate()`, `escalate()` to `SecurityMixin`.
-3.  **Final Cleanup**: `NodeBuilderImpl` should now be a hollow shell that just composes these mixins.
-
-## Benefit Analysis
-
-| Phase | Complexity | Benefit | Why? |
-| :--- | :--- | :--- | :--- |
-| **1. Registry** | Low | **Critical** | Unlocks adding `kubectl`, `caddy`, etc. without touching core. |
-| **2. Mixin Pattern** | High | **Enabler** | Required to proceed with decomposition. |
-| **3. Leaf Nodes** | Low | High | Quick reduction in "God Class" size (~30% of lines). |
-| **4. Navigation** | Med | Med | Logically groups topology operations. |
-| **5. Capabilities** | High | Low | Core security logic is stable; moving it has lower ROI. |
-
-## Detailed Checklist
-
-### Phase 1: Step Handler Registry
-- [x] **Define Interfaces**
-    - [x] Create `StepHandler` interface (wrap command logic)
-    - [x] Create `StepRegistry` class (singleton/context)
-- [x] **Implement Handlers**
-    - [x] Create `SshStepHandler` (move logic from `RealExecutor:144`)
-    - [x] Create `LxcStepHandler` (move logic from `RealExecutor:153`)
-    - [x] Create `DockerStepHandler` (move logic from `RealExecutor:156`)
-- [x] **Refactor RealExecutor**
-    - [x] Inject `StepRegistry` into `RealExecutor`
-    - [x] Replace `buildChainCommand` switch with `registry.get(step.type).wrap()`
-    - [x] Verify `quote` helper is accessible to handlers
-- [x] **Verification**
-    - [x] Run `pnpm test` (ensure no regressions in execution)
-
-### Phase 2: Core Mixin Pattern
-- [x] **Infrastructure**
-    - [x] Define `BuilderState` interface (access to internal state)
-    - [x] Create `applyMixins` utility function
-- [x] **Proof of Concept**
-    - [x] Create `IntrospectionMixin`
-    - [x] Move `explain()` to `IntrospectionMixin`
-    - [x] Apply mixin to `NodeBuilderImpl`
-    - [x] Verify `explain()` still works
-
-### Phase 3: Leaf Node Extraction
-- [x] **File Operations**
-    - [x] Create `FileOperationsMixin`
-    - [x] Move `streamTo`
-    - [x] Move `uploadFile`
-    - [x] Move `uploadDirectory`
-    - [x] Move `downloadFile`
-- [x] **Fluent Builders**
-    - [x] Create `FluentBuildersMixin`
-    - [x] Move `file()` factory
-    - [x] Move `service()` factory
-    - [x] Move `http()` factory
-    - [x] Move `tailscale()` factory
-- [x] **Introspection (Complete)**
-    - [x] Move `getRequirements()` to `IntrospectionMixin`
-
-### Phase 4: Navigation Extraction
-- [x] **State Management**
-    - [x] Define `BuilderState` interface (access to `chain`, `secrets`)
-    - [x] Make `NodeBuilderImpl` implement `BuilderState` (publicly or internally)
-- [x] **Navigation Mixin**
-    - [x] Create `NavigationMixin`
-    - [x] Move `ssh()`
-    - [x] Move `lxc()`
-    - [x] Move `docker()`
-    - [x] Move `connectTo()`
-- [x] **Platform Mixin**
-    - [x] Create `PlatformMixin`
-    - [x] Move `asPlatform()`
-    - [x] Move `isPlatform()`
-    - [x] Move `tryCastPlatform()`
-
-### Phase 5: Capability Extraction
-- [x] **Secret Mixin**
-    - [x] Create `SecretMixin`
-    - [x] Move `withSecret()`
-    - [x] Move `withSecrets()`
-    - [x] Move `getSecret()`
-    - [x] Move `extractSecret()`
-- [x] **Security Mixin**
-    - [x] Create `SecurityMixin`
-    - [x] Move `authorize()`
-    - [x] Move `elevate()` / `_elevate()`
-    - [x] Move `escalate()` / `_escalate()`
-- [x] **Final Cleanup**
-    - [x] Verify `NodeBuilderImpl` contains only state and constructor
-    - [x] Ensure all mixins are applied correctly
-
-## Phase 6: Platform Extensibility (The "DefinitelyTyped" Vision)
-**Objective**: Enable community-driven platform definitions and providers with strict type safety.
-**Complexity**: Medium (Requires changing core types in `client-api`)
-**Benefit**: High (Unlocks ecosystem growth and "Pit of Success" for extensions)
-
-1.  **Open Platform Type**: Change `Platform` from a closed union to an open string type (e.g., `type Platform = 'linux' | (string & {})`).
-2.  **Refactor `ITypedProvider`**: Add a `Platform` generic to the interface to enforce compatibility at compile time.
-3.  **Update Existing Providers**: Update `TailscaleProvider`, `ProxmoxProvider`, etc., to specify their platform requirements.
-4.  **Verify**: Create a negative test case proving that an Alpine provider cannot be attached to a Debian node.
-
-
-## Quality Assurance & Anti-Pattern Prevention
-To ensure this refactoring results in a pristine codebase and not just a "technically working" one, the following rules must be strictly observed. **Any violation of these rules constitutes a failure of the migration.**
-
-### 1. No Legacy Adapters
-*   **Rule**: Do not wrap old code in new interfaces. Logic must be *moved* and *refactored*, not *wrapped*.
-*   **Check**: Grep for `Legacy*`, `Adapter*`, or `Wrapper` classes. None should exist for the core builder logic.
-
-### 2. No Type Casting Abuse
-*   **Rule**: The use of `as any` or `as unknown` is strictly forbidden in the new Mixins and Handlers, except for the specific `self` getter pattern defined in the architecture.
-*   **Check**: Run `grep "as any" src/builder/mixins/*.ts` - must return 0 results.
-
-### 3. No "God Mixins"
-*   **Rule**: Do not create a `CommonMixin` or `UtilsMixin`. Functionality must be categorized into semantic domains (Navigation, FileOps, Security).
-*   **Check**: Verify no mixin file exceeds 200 lines of code.
-
-### 4. Zero Circular Dependencies
-*   **Rule**: Mixins must not depend on each other. They should only depend on the `BuilderState` interface.
-*   **Check**: Run `madge --circular packages/client-impl/src/builder`.
-
-### 5. Documentation First
-*   **Rule**: Every new Mixin and Step Handler must have TSDoc comments explaining *how to extend it*.
-*   **Check**: Verify 100% TSDoc coverage on exported classes in `src/builder/mixins` and `src/execution/handlers`.
-
-## Recommendation
-Start with **Phase 1** immediately. It provides the highest value for the lowest risk and directly addresses the "hardcoded execution" bottleneck.
diff --git a/docs/book/chapter-01-the-weight-of-titan.md b/docs/book/chapter-01-the-weight-of-titan.md
new file mode 100644
index 0000000..37e022c
--- /dev/null
+++ b/docs/book/chapter-01-the-weight-of-titan.md
@@ -0,0 +1,335 @@
+# Chapter 1: The Weight of Titan
+
+---
+
+## The Apex of Complexity
+
+It began with a processor.
+
+The Intel N100—a tiny, fanless 6-watt chip designed for budget laptops and educational tablets—became the unlikely foundation for one of the most ambitious personal computing projects I had ever attempted. Not because it was powerful. Precisely because it wasn't.
+
+The N100 was a constraint. A forcing function. If I could build a self-replicating artificial intelligence fleet on hardware that cost less than a nice dinner, then I would have proven something profound: that the future of computing didn't belong to hyperscalers with billion-dollar data centers. It belonged to anyone with a wall socket and a dream.
+
+I called it Project Titan.
+
+---
+
+## The Architecture of Ambition
+
+Titan was born from a simple observation: the tools we use to build software are hostile to the humans who use them.
+
+Every developer knows the feeling. You spend more time configuring your environment than writing code. You fight with package managers, wrestle with environment variables, debug cryptic error messages that seem designed to humiliate rather than inform. By the time you finally start working on your actual problem, you're exhausted.
+
+What if it didn't have to be this way?
+
+I imagined a world where your development environment was as invisible as electricity. You plug in, you work, you unplug. No friction. No ceremony. The infrastructure fades into the background like a well-trained butler—always present, never intrusive.
+
+But making infrastructure invisible requires first making it completely reliable. And reliability, I would learn, has a price measured in complexity.
+
+The Titan architecture was elaborate:
+
+**The Mothership**: A Proxmox LXC container running on the N100, serving as the central hub for all operations. I chose LXC over a full virtual machine because every megabyte of RAM mattered on this tiny chip. LXC gave me the isolation I needed without the overhead I couldn't afford.
+
+**The Triple Sidecar Topology**: A networking architecture I had designed to satisfy three competing requirements simultaneously:
+
+1. **Ingress via Tailscale**: Private, encrypted access from anywhere in the world. No port forwarding. No dynamic DNS. Just a stable, secure tunnel straight to my home lab.
+
+2. **Egress via Cloudflare WARP**: The AI agents I was building would be making thousands of API calls, scraping documentation, interacting with external services. I couldn't risk having my home IP address banned. WARP provided an anonymization layer that protected my network identity.
+
+3. **Lifecycle via Sablier**: The N100 couldn't run everything all the time. Sablier gave me "scale-to-zero" capability—containers would spin up on demand and shut down when idle. Economic efficiency through intelligent idleness.
+
+**The Display Stack**: This was perhaps the most complex piece. I wanted remote access that felt native. KasmVNC provided web-based streaming for quick checks from a tablet. Sunshine and Moonlight provided near-zero-latency streaming for serious work from my main machine. The two systems coexisted, each serving its purpose.
+
+It was beautiful. It was functional. It was, as I would later document, "Fragile Excellence."
+
+---
+
+## The Fragile Excellence Problem
+
+Titan worked.
+
+I want to be clear about that. Every piece of the architecture I designed actually functioned. The LXC containers booted. The Tailscale tunnel connected. The AI agents spawned and executed their tasks. I could sit on a beach in another country, pull out my phone, and orchestrate a fleet of artificial intelligence workers operating in my basement.
+
+The future I had imagined was real.
+
+But there was a problem. A problem I didn't fully understand until I had lived with it for weeks.
+
+Titan required maintenance.
+
+Not occasional maintenance. Not the kind of maintenance where you update packages once a month and forget about it. Titan required *constant vigilance*. The kind of attention you give to a newborn infant, not the kind you give to a household appliance.
+
+When I documented this later, I called it the "High Friction Peak":
+
+> This snapshot represents the **Apex of Complexity** in the project's history. The document details custom GRUB kernel arguments, PulseAudio null-sink graphs, and complex Docker Compose routing tables. The user confirmed Titan was a "massive success" technically but "collapsed" because they "pushed too far without a pit of success."
+
+The phrase I used was "Fragile Excellence." The system worked, but only as long as I, the master operator, was paying attention.
+
+Consider what was required to keep Titan running:
+
+- Custom GRUB kernel arguments (`intel_iommu=on iommu=pt`) had to be precisely configured for device passthrough
+- PulseAudio null-sink graphs needed careful tuning to route audio through containers
+- Docker Compose files contained dozens of volume mounts and network configurations
+- Tailscale, WARP, and Sablier each had their own configuration files that had to be kept in sync
+
+Any single misconfiguration would bring the whole system down. And these configurations weren't the kind you set once and forget. They drifted. Dependencies updated. Operating systems patched themselves. The world moved, and Titan had to move with it.
+
+I was spending more time maintaining my development environment than actually developing.
+
+This was the opposite of what I had set out to build.
+
+---
+
+## The Titan Paradox
+
+I eventually crystallized this lesson into what I called "The Titan Paradox":
+
+> **Capability != Viability.**
+
+A system can be technically capable—able to perform its intended function—while being economically, ergonomically, or practically non-viable.
+
+Titan proved that everything I wanted was *possible*. You could build a self-hosted AI development platform on budget hardware. You could achieve sovereignty over your computing infrastructure. You could escape the cloud vendors and their ever-increasing prices.
+
+But proving something is possible is not the same as making it practical.
+
+I had built a race car that required a pit crew of twelve. I was a team of one.
+
+The deepest insight from this period came when I analyzed what had actually gone wrong:
+
+> We do not simplify MSET because Titan was *wrong*; we simplify MSET because Titan was *too heavy*. MSET is Titan with "Antigravity" (Automation).
+
+The architecture wasn't the problem. The *maintenance burden* was the problem. If I could automate away the friction—if I could make the system maintain itself—then the underlying architecture could work.
+
+This is where the philosophy that would eventually become Project MSET began to form.
+
+---
+
+## The Pit of Success
+
+Around this time, I encountered a concept that would reshape everything: the Pit of Success.
+
+The phrase comes from programming language design. The idea is simple but profound: good systems are designed so that the easy path is the correct path. You don't rely on documentation, discipline, or vigilance to prevent mistakes. You design the system so that doing the right thing requires less effort than doing the wrong thing.
+
+In a pit of success, you fall into correctness by default.
+
+The opposite—what most systems offer—is a pit of failure. You have to climb upward, expending energy and attention, to do things correctly. The moment you relax, gravity pulls you back into error.
+
+Titan was a pit of failure. Every day was a climb.
+
+I began to ask myself: what would a pit of success look like for infrastructure?
+
+The answer wasn't immediately obvious. Infrastructure, by its nature, is complicated. Networks have topology. Security has layers. Containers have dependencies. You can't wave a wand and make complexity disappear.
+
+But you can *hide* complexity. You can push it down into lower layers. You can automate the common paths. You can provide guardrails that catch mistakes before they cause damage.
+
+I started writing down principles. They eventually became a document I called "The Constitution":
+
+**Tenet A: The Inversion of Effort**
+> In traditional development, quality is an uphill battle. You fight against entropy. In an MSET environment, quality is gravity. You fall into the "Pit of Success." It takes more effort to write bad code than good code.
+
+**Tenet B: Aji (The Escape Hatch)**
+> A system that makes the "wrong" thing *impossible* is a prison. We value **Aji (味)**—the latent potential for creative breakthroughs. We enforce patterns strongly, but we always provide a documented, explicit mechanism to bypass them.
+
+"Aji" is a term from the game of Go. It refers to stones that have latent potential—moves that haven't been played yet but influence the board. I loved this concept because it captured something essential: rigidity kills creativity. Even as I built systems to enforce correctness, I needed to preserve the space for creative deviation.
+
+**Tenet D: Single-Step Development (Ignition)**
+> A new developer (or agent) must be able to go from `git clone` to a fully working environment in **one step**. Command: `npm run ignite`. Anti-Pattern: "Read the docs, then install X, then configure Y..."
+
+This one hit close to home. I had spent days getting Titan running. Days of reading documentation, debugging configurations, trying things until they worked. If I couldn't onboard myself to my own system in under five minutes, how could I ever expect anyone else to use it?
+
+The command would be called "ignite." One word. One action. Everything you need to start.
+
+---
+
+## The Mandelbrot Vision
+
+But what was I actually building? What was the destination that justified all this philosophical groundwork?
+
+The answer came from an unexpected place: fractal geometry.
+
+I had been thinking about self-similar systems—structures that contain smaller versions of themselves at every scale. The Mandelbrot set is the canonical example: zoom in on any edge and you find more complexity, more detail, more instances of the same pattern.
+
+What if software could work this way?
+
+Traditional software architectures are hierarchical. You have components that call other components. Big things coordinate little things. The structure is tree-shaped, with clear parent-child relationships.
+
+But fractal architectures are different. In a fractal system, a component can contain a smaller version of the whole system. The pattern recurs. A module might spawn a subprocess that runs the same module. A container might orchestrate other containers using the same orchestration logic.
+
+This recursive self-similarity has a powerful property: *it scales without redesign*. If your architecture works at one scale, it works at all scales. There's no "small team" version and "enterprise" version. There's just the system, repeated as many times as needed.
+
+I called this vision "The Mandelbrot Architect."
+
+The idea was an AI agent that could:
+1. Observe its environment (read state, analyze code)
+2. Orient itself (understand context, form a plan)
+3. Decide on actions (write tickets, create PRs)
+4. Act (execute the plan)
+5. ...and spawn smaller versions of itself to handle sub-tasks
+
+This was the OODA loop—Observe, Orient, Decide, Act—applied to software development and given recursive structure.
+
+But to build a Mandelbrot Architect, I first needed the foundation. I needed the infrastructure layer that would support this recursive spawning. I needed the type-safe shell abstraction that would let AI agents operate on infrastructure without making catastrophic mistakes.
+
+I needed to extract the client.
+
+---
+
+## The Genesis Misunderstanding
+
+Before I could build anything, I had to contend with a problem I hadn't anticipated: the AI agents I was building with didn't understand what they were building.
+
+This manifested in a frustrating way. When I asked an AI to help me with "Project MSET," it would often respond with something about mathematical set theory. The name "MSET" apparently triggered associations with mathematics more strongly than with my software project.
+
+I called this "The Genesis Misunderstanding":
+
+> In the beginning, the AI thought "MSET" was a math library because it lacked the history of "Project Titan."
+
+The insight was crucial: **Intelligence without context is hallucination.**
+
+AI models are trained on vast corpora of text, but they don't have access to your private repositories, your internal documents, your decision history. Without this context, they fall back on statistical associations. "MSET" → "mathematics." It's not wrong, exactly. It's just not *your* meaning.
+
+The solution was explicit context injection. I started every session by providing a summary of the project's history, philosophy, and current state. I created documents that captured the accumulated wisdom of previous sessions. I built a knowledge base that the AI could reference.
+
+This practice would prove essential as the project grew. Every major insight, every failed experiment, every successful pattern was documented. The documentation became a kind of institutional memory, surviving the context windows of individual AI sessions.
+
+I documented this as a tenet:
+
+**Tenet W: The Genesis Misunderstanding (Context Starvation)**
+> We must feed the "Dreamer" with the full "Fossil Record" (History) to prevent it from reverting to dictionary definitions.
+
+---
+
+## The Economic Lesson
+
+There was another lesson from the Titan era that shaped everything that came after: the economics of compute.
+
+Early in the project, I had tried running some of my AI workloads on cloud infrastructure. GitHub Actions seemed like an obvious choice—automatic scaling, no hardware management, generous free tier.
+
+It lasted about a weekend.
+
+The problem wasn't technical. The Actions ran fine. The problem was economic. AI workloads are *greedy*. They consume tokens, they make API calls, they run loops that seem short but add up. By Monday morning, I had burned through most of my monthly allocation.
+
+I documented this as "The Infinite Loop Tax":
+
+> We briefly tried to run the Autonomous Architect on GitHub Actions. It worked technically but failed economically. Recursion is expensive.
+
+The lesson crystallized into a principle I called "The Sovereign Imperative":
+
+> **Permissionless Improvement** is only possible if the cost of failure is zero.
+
+If every experiment costs money—even a fraction of a cent—you hesitate. You plan more. You try to predict what will work before testing it. This slows you down.
+
+But if experiments are free, you can run thousands of them. You can let AI agents try absurd approaches. Most will fail. Some will succeed spectacularly. And because failure is free, the occasional spectacular success more than justifies the many mediocre failures.
+
+This is why the N100 mattered. Not because it was powerful—it clearly wasn't. But because its cost was already paid. Once I owned the hardware, every additional compute cycle was free. Sovereignty over the silicon meant sovereignty over the learning loop.
+
+---
+
+## The Collapse
+
+Titan didn't fail catastrophically. There was no dramatic crash, no data loss, no fire.
+
+It just... stopped being worth the effort.
+
+One day I realized I hadn't touched the system in two weeks. The containers had probably drifted into some broken state. I'd need to spend hours debugging. And for what? To restore a system that would drift into another broken state within weeks?
+
+I quietly unplugged the N100.
+
+The Mandelbrot vision was intact. The philosophy was intact. But the implementation—Titan's elaborate architecture of containers and tunnels and routing tables—was mothballed.
+
+I needed a different approach.
+
+---
+
+## The Transition
+
+What happened next is documented in the project files as "The Evolutionary Synthesis":
+
+> The history of Project MSET is a story of **Ambition, Collapse, and Rebirth**. It is not a straight line but a dialectic process:
+> 
+> 1. **Thesis (Project Titan):** "Maximum Power." A fully autonomous, self-hosted fleet running on N100s.
+> 2. **Antithesis (The Red Team Audit):** "Maximum Risk." The realization that Titan was ergonomically hostile, financially dangerous, and technically bottlenecked.
+> 3. **Synthesis (Project MSET):** "Maximum Usability." The "Pit of Success." A system that keeps the *sovereignty* of Titan but adopts the *safety* and *ease* of a consumer appliance.
+
+The thesis-antithesis-synthesis framing came later, in retrospective. At the time, it just felt like failure followed by recovery.
+
+But looking back, the Titan collapse was necessary. It proved that raw capability wasn't enough. It demonstrated the importance of sustainability. It taught me that the right architecture, implemented in the wrong sequence, produces fragility instead of robustness.
+
+The philosophical insights from Titan were profound. The "Pit of Success" concept became the supreme law of everything that followed. The "Aji" principle ensured I never built prisons. The "Sovereign Imperative" grounded every architectural decision in economic reality.
+
+What I needed now was a focused extraction. Not the entire Mandelbrot fleet—that was too ambitious for a single person to maintain. But the core piece. The type-safe shell abstraction that could let AI agents interact with infrastructure safely.
+
+I called it the 01 Client.
+
+The "01" wasn't about being the first version. It was about the fundamental transformation: going from zero to one. From nothing to something. From a local shell to a remote machine. From an idea to an implementation.
+
+---
+
+## What Titan Taught
+
+Looking back, I can articulate the lessons of Titan clearly:
+
+**Lesson 1: Complexity is debt that comes due every day.**
+
+Technical debt is usually discussed in terms of code quality—shortcuts that make future changes harder. But there's a maintenance debt too. Every moving part requires ongoing attention. Every configuration is a potential failure point. The simpler your system, the more time you have to actually use it.
+
+**Lesson 2: The best architecture fails without the best onboarding.**
+
+Titan's architecture was sound. The Triple Sidecar pattern remains "gold standard" for secure agent deployment. But none of that mattered because getting Titan running was a multi-day ordeal. Architecture without accessibility is just documentation.
+
+**Lesson 3: Sovereignty has operational costs.**
+
+Self-hosting gives you freedom, but it also gives you responsibility. The cloud providers earn their margins by absorbing operational burden. When you take that burden back, you need capacity to carry it.
+
+**Lesson 4: Automation is not optional.**
+
+In Titan, I tried to use discipline and documentation to manage complexity. It didn't work. Humans are finite. Discipline depletes. Documentation goes stale. The only reliable solution is automation: if a human can forget to do something, encode it in a script so the machine can't.
+
+**Lesson 5: A system that requires a master operator is a system of one.**
+
+Titan worked as long as I was paying attention. But I wanted to build something bigger than myself. I wanted tools that other people—and AI agents—could use. That required designing for the novice, not the master.
```

</details>

---

### Commit: `e0874de`

**Message**: feat: Distill core_ethos knowledge base

```
Author: MSET Agent
Date: Thu Dec 25 18:21:06 2025 -0700

feat: Distill core_ethos knowledge base

- Extract Pit of Success philosophy and implementation status
- Document Chesterton's Fences (Symbol.for, @ts-expect-error, etc.)
- Catalog anti-patterns (grant inspection, context mutation, etc.)
- Index 70+ Gherkin features for future provider implementation
- Identify action items: HTTP client mocking, CONTRIBUTING.md

Files:
- docs/research/distilled/02_core_ethos.md (new)


 docs/research/distilled/02_core_ethos.md | 183 +++++++++++++++++++++++++++++++
 1 file changed, 183 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/distilled/02_core_ethos.md b/docs/research/distilled/02_core_ethos.md
new file mode 100644
index 0000000..1236e92
--- /dev/null
+++ b/docs/research/distilled/02_core_ethos.md
@@ -0,0 +1,183 @@
+# Distilled Knowledge Base: Core Ethos & Requirements
+
+**Source:** `docs/research/consolidated/core_ethos.md` (110 files, 688 KB)  
+**Purpose:** Extract foundational philosophy, critical patterns, and actionable insights.
+
+---
+
+## 📋 Summary
+
+This category contains the **WHY** and **WHAT** of the system — philosophy, requirements, design decisions, and behavioral specifications (Gherkin features). Most content is **already incorporated** into the new system, but several insights should be preserved.
+
+---
+
+## 🌟 Core Philosophy: The Pit of Success
+
+**Source:** `docs/philosophy/pit_of_success.md`
+
+The entire system is built on one principle: **Make the right thing easy, the wrong thing hard.**
+
+### Key Tenets
+
+| Tenet | Implementation | Status |
+|-------|----------------|--------|
+| **Zero Config Start** | `createContext()` returns usable context | ✅ Implemented |
+| **Gradual Complexity** | Add grants progressively | ✅ Implemented |
+| **No Magic Strings** | Phantom types catch errors at compile time | ✅ Implemented |
+| **Type Safety as Guardrail** | `Gated<>` removes invalid methods | ✅ Implemented |
+| **Defensive by Default** | Trace-only until execute granted | ✅ Implemented |
+
+### The "Aji" Escape Hatches
+Even with guardrails, users can:
+- Drop to raw `.exec()` if abstractions don't fit
+- See exactly what commands are generated
+- Override grant strategies in `spawn()`
+
+**Status:** ✅ Philosophy preserved and implemented.
+
+---
+
+## 🔒 Security Fundamentals
+
+**Source:** `docs/requirements.md`, Context Jumpstarts
+
+### Defensive by Default
+- New contexts have only `CapGrant<'trace'>` — cannot execute
+- Real execution requires explicit `capGrant('execute')`
+- The **type system** is the primary enforcement mechanism
+
+### Grant Inheritance Strategies
+
+| Category | Default | Rationale |
+|----------|---------|-----------|
+| `CapGrant` | inherit | If authorized on parent, authorized on child |
+| `SecGrant` | inherit | Secrets carry forward |
+| `PlatGrant` | replace | One platform at a time |
+| `TopoGrant` | accumulate | Track path through infrastructure |
+| `StateGrant` | drop | Evidence is per-context |
+| `ResourceGrant` | drop | New context, new resources |
+
+**Status:** ✅ Implemented in `@mset/context/spawn.ts`
+
+---
+
+## ⚠️ Chesterton's Fences (Don't Change These!)
+
+### 1. `Symbol.for('__cap')` NOT `Symbol('__cap')`
+
+**Why:** `Symbol.for()` creates a **global** symbol that can be looked up by string. This is essential for runtime grant inspection:
+
+```typescript
+// Creating (factories.ts)
+{ [Symbol.for('__cap')]: capability }
+
+// Reading (registry.ts)
+grant[Symbol.for('__cap')]
+```
+
+If changed to `Symbol('__cap')`, each call creates a NEW symbol and lookups fail.
+
+### 2. `@ts-expect-error` on Gated Properties
+
+**Why:** `Gated<G, R, Method>` evaluates to `never` when G doesn't have R, but we need a concrete implementation for when it IS available. TypeScript cannot express "property exists only when G has ResourceGrant".
+
+### 3. `unique symbol` as `declare const`
+
+**Why:** These exist only at compile time for phantom types. At runtime, properties use `Symbol.for()`.
+
+**Status:** ✅ All patterns preserved in new implementation.
+
+---
+
+## 🚫 Anti-Patterns to Avoid
+
+### 1. Inspecting Grants by Direct Key Access
+```typescript
+// WRONG
+grant.__cap  // undefined at runtime!
+
+// RIGHT
+grant[Symbol.for('__cap')]  // 'execute'
+```
+
+### 2. Combining Grant Types in Single .requires()
+```typescript
+// WRONG
+.requires(capGrant('execute'), secGrant('API_KEY'))  // TS error
+
+// RIGHT
+.requires(capGrant('execute'))
+.requires(secGrant('API_KEY'))
+```
+
+### 3. Mutating Contexts
+```typescript
+// WRONG
+ctx.grants.push(capGrant('execute'))  // Compile error
+
+// RIGHT
+const execCtx = await ctx.assertGrant(capGrant('execute'))
+```
+
+### 4. Using `any` in Provider Code
+If you need a cast, it belongs in `@mset/context` or `@mset/contrib`, not provider code.
+
+**Status:** ✅ All anti-patterns documented. New system enforces via readonly arrays.
+
+---
+
+## 📜 Legacy System Documentation (Historical)
+
+### The "Lies vs Reality" Audit
+
+The legacy system had gaps between documentation and implementation:
+
+| Claim | Reality | New System |
+|-------|---------|------------|
+| "Legacy deprecated" | 95% still used legacy | ✅ Legacy deleted |
+| "dry-run is minimum" | Silent mock fallback | ✅ Explicit trace/mock/execute |
+| "README shows usage" | Steps used `{} as any` | ✅ Zero casts in providers |
+| "Clients mock in DRY_RUN" | JulesClient always real | ✅ Correct — clients stay pure |
+
+**Clarification:** Clients (JulesClient, GistClient, TailscaleClient) are **pure 3rd-party wrappers** and should NEVER be mocked. Mocking happens at the **Provider** layer via `defineProvider().withMock()`. The provider's mock returns fake data; the provider's real implementation calls the pure client.
+
+---
+
+## 🎯 Action Items from Core Ethos
+
+1. **[ ]** Preserve Gherkin features as behavioral specifications for future providers
+2. **[ ]** Create new CONTRIBUTING.md for `@mset/*` architecture
+3. **[x]** Grant inheritance strategies (implemented in spawn.ts)
+4. **[x]** Resource cleanup with `Symbol.asyncDispose` (implemented)
+
+---
+
+## 📁 Gherkin Features (Behavioral Specifications)
+
+The `core_ethos.md` contains **70+ Gherkin feature files** that define expected behaviors. Key feature areas:
+
+| Area | Features | Priority |
+|------|----------|----------|
+| Agent Bootstrap | `agent-bootstrap.feature` | High |
+| Ansible | `ansible-provisioning.feature` | Medium |
+| Docker | `docker-deployment.feature`, `docker-compose-deployment.feature` | Medium |
+| Kubernetes | `kubernetes.feature` | Medium |
+| Terraform | `terraform-deployment.feature` | Medium |
+| Secrets | `secrets.feature`, `secret-rotation.feature`, `satchel.feature` | High |
+| Production Guard | `production-guard.feature` | High |
+| Log Streaming | `log-streaming.feature` | Low |
+
+**Status:** Features preserved in git history. Will reference when building providers.
+
+---
+
+## ✅ Knowledge Preserved
+
+This category is **complete**. Key takeaways:
+
+1. **Philosophy intact** — Pit of Success fully implemented
+2. **Security model solid** — Trace-by-default, explicit authorization
+3. **Type safety achieved** — Zero casts in provider layer
+4. **Chesterton's Fences documented** — Patterns explained
+5. **Anti-patterns catalogued** — Future contributors warned
+6. **Behavioral specs available** — Gherkin features for reference
```

</details>

---

### Commit: `59ce49b`

**Message**: checkpoint: Gherkin E2E test suite, philosophy docs, dry-run consolidation

```
Author: MSET Agent
Date: Sun Dec 21 15:41:17 2025 -0700

checkpoint: Gherkin E2E test suite, philosophy docs, dry-run consolidation

- Added Gherkin test suite with jest-cucumber (authorization, secrets, providers, discovery features)
- Created centralized test-config.ts for mode switching (DRY_RUN=1 for mocked)
- Added template/container discovery to EphemeralLxcFactory
- Created cleanup-orphans.ts script for safe test container removal
- Added why-01-client.md philosophy doc (orchestration, not replacement)
- Added DockerComposeProvider and DeploymentService
- Updated VaultManager for configurable paths (self-contained vault)
- Test results: 108/113 passing


 .mset.key                                          |   1 +
 README.md                                          |   1 +
 docs/testing-ethos.md                              | 215 ++++++++++++
 docs/why-01-client.md                              | 156 +++++++++
 packages/client-impl/jest.config.js                |   2 +-
 packages/client-impl/package.json                  |   1 +
 packages/client-impl/scripts/cleanup-orphans.ts    |  51 +++
 packages/client-impl/src/builder/builder-state.ts  |   6 +-
 .../src/builder/mixins/fluent-builders-mixin.ts    |   2 +-
 .../client-impl/src/builder/mixins/secret-mixin.ts |   4 +-
 .../src/builder/mixins/security-mixin.ts           |   6 +-
 packages/client-impl/src/builder/node-builder.ts   |  23 +-
 packages/client-impl/src/index.ts                  |   1 +
 .../client-impl/src/providers/docker-compose.ts    | 140 ++++++++
 packages/client-impl/src/providers/index.ts        |   1 +
 packages/client-impl/src/secrets/vault-manager.ts  |  34 +-
 packages/client-impl/src/services/deployment.ts    | 205 ++++++++++++
 .../client-impl/src/testing/ephemeral-factory.ts   | 173 +++++++++-
 .../tests/features/authorization.feature           |  38 +++
 .../client-impl/tests/features/deployment.feature  |  30 ++
 .../client-impl/tests/features/discovery.feature   |  36 ++
 .../tests/features/production-guard.feature        |  35 ++
 .../client-impl/tests/features/providers.feature   |  26 ++
 .../tests/features/real-infrastructure.feature     |  46 +++
 .../client-impl/tests/features/secrets.feature     |  41 +++
 .../tests/step-definitions/authorization.steps.ts  | 172 ++++++++++
 .../tests/step-definitions/deployment.steps.ts     | 177 ++++++++++
 .../tests/step-definitions/discovery.steps.ts      | 204 ++++++++++++
 .../tests/step-definitions/providers.steps.ts      | 138 ++++++++
 .../step-definitions/real-infrastructure.steps.ts  | 361 +++++++++++++++++++++
 .../tests/step-definitions/secrets.steps.ts        | 256 +++++++++++++++
 .../tests/step-definitions/test-helpers.ts         |  50 +++
 packages/client-impl/tests/test-config.ts          | 144 ++++++++
 pnpm-lock.yaml                                     | 198 +++++++++++
 34 files changed, 2951 insertions(+), 23 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/.mset.key b/.mset.key
new file mode 100644
index 0000000..0bbf886
--- /dev/null
+++ b/.mset.key
@@ -0,0 +1 @@
+1308ce8f723b03df34e7f86c2dc19fb61d4a5f1484e01762652c34bfb84bae50
\ No newline at end of file
diff --git a/README.md b/README.md
index 2eb03f9..470fbcd 100644
--- a/README.md
+++ b/README.md
@@ -64,6 +64,7 @@ Complex deployments with checkpoints and automatic rollback.
 
 Read about our approach:
 
+- [**Why 01-Client?**](docs/why-01-client.md) — Orchestration, not replacement
 - [**Pit of Success**](docs/philosophy/pit_of_success.md) — Make the right thing easy
 - [**Product Vision**](docs/product_vision.md) — From anywhere to anywhere
 
diff --git a/docs/testing-ethos.md b/docs/testing-ethos.md
new file mode 100644
index 0000000..48afd34
--- /dev/null
+++ b/docs/testing-ethos.md
@@ -0,0 +1,215 @@
+# Testing Ethos
+
+> **Philosophy**: Tests should be as composable as the code they test.
+
+The Project-MSET 01 Client's Gherkin test suite is designed around the same principles that guide the library itself: **infinite chainability, type safety, and the pit of success**.
+
+---
+
+## Core Principles
+
+### 1. Composable Steps (The Building Blocks)
+
+Just as `NodeBuilder` chains operations (`ssh().lxc().docker().exec()`), test steps should compose naturally:
+
+```gherkin
+# Atomic steps that combine for complex scenarios
+Given I have vault access
+And I connect to "server-1" using vault key "PROXMOX_KEY_PROXMOX_1"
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
+| **Dry-Run** | `@mocked` | Fast (~5s) | CI/CD, rapid iteration |
+| **Real/Non-Mocked** | `@real @non-mocked` | Slow (~30s+) | Pre-deploy verification |
+
+```gherkin
+@mocked
+Scenario: Deploy a stack (dry-run)
+  # Uses DryRunExecutor - no real infrastructure touched
+
+@real @non-mocked
+Scenario: Deploy a stack (real)
+  # Connects to actual proxmox-1, creates real LXCs
+```
+
+### 3. Graceful Degradation
+
+**Real tests skip gracefully** when infrastructure/secrets are unavailable:
+
+```typescript
+function canRunRealTests(): boolean {
+    const vault = VaultManager.getInstance({ ... });
+    return !!vault.getSecret('PROXMOX_KEY_PROXMOX_1');
+}
+
+// In beforeAll:
+if (skipRealTests) {
+    console.log('⏭️ Skipping - key not in vault');
+}
+```
+
+This means:
+- CI runs fast with mocked tests
+- Developers with vault access can run full E2E locally
+- No test failures from missing infrastructure
+
+---
+
+## Step Definition Patterns
+
+### Shared World Objects
+
+All tests share a typed `TestWorld`:
+
+```typescript
+interface TestWorld {
+    vault: VaultManager | null;
+    client: INodeBuilderRaw<'execute' | 'mutate'> | null;
+    ephemeralFactory: EphemeralLxcFactory | null;
+    lxcNode: INodeBuilderRaw<'execute' | 'mutate'> | null;
+    lxcId: number | null;
+    // ... feature-specific state
+}
+```
+
+### Reusable Step Helpers
+
+Common steps are extracted to helper functions:
+
+```typescript
+// Define once
+const givenVaultAccess = (given: Function) => {
+    given('I have vault access', () => {
+        world.vault = VaultManager.getInstance({ ... });
+    });
+};
+
+// Reuse across scenarios
+test('Scenario A', ({ given, when, then }) => {
+    givenVaultAccess(given);
+    // ...
+});
+
+test('Scenario B', ({ given, when, then }) => {
+    givenVaultAccess(given);
+    // ...
+});
+```
+
+### Parameterized Steps
+
+Use regex groups for flexible matching:
+
+```gherkin
+Given I connect to "server-1.homelab.example" using vault key "PROXMOX_KEY_PROXMOX_1"
+Given I connect to "server-2.homelab.example" using vault key "PROXMOX_KEY_PROXMOX_2"
+```
+
+```typescript
+given(/^I connect to "([^"]*)" using vault key "([^"]*)"$/, async (host, keyName) => {
+    const sshKey = asSecretKey(keyName);
+    const builder = createHybridBuilder(host, { sshKeySecret: sshKey });
+    world.client = await builder.withSecret(sshKey).authorize();
+});
+```
+
+---
+
+## File Organization
+
+```
+packages/client-impl/
+├── tests/
+│   ├── features/           # Gherkin feature files
+│   │   ├── deployment.feature      # Mocked deployment tests
+│   │   └── real-infrastructure.feature  # Real E2E tests
+│   └── step-definitions/   # TypeScript implementations
+│       ├── common.steps.ts         # Shared helpers and TestWorld
+│       ├── deployment.steps.ts     # Deployment scenarios
+│       └── real-infrastructure.steps.ts  # Real infra scenarios
+└── src/testing/            # Test infrastructure
+    ├── ephemeral-factory.ts    # LXC lifecycle management
+    ├── ephemeral-interface.ts  # Abstract ephemeral node interface
+    └── runner.ts               # TestRunner with cleanup
+```
+
+---
+
+## Adding New Features
+
+### 1. Define the Feature (Gherkin)
+
+```gherkin
+# tests/features/tailscale.feature
+Feature: Tailscale Integration
+  
+  Scenario: Join a Tailscale network
+    Given I have an authorized node
+    When I join Tailscale with auth key "TAILSCALE_AUTH_KEY"
+    Then the node should be connected to the tailnet
+```
+
+### 2. Implement Step Definitions
+
+```typescript
+// tests/step-definitions/tailscale.steps.ts
+import { loadFeature, defineFeature } from 'jest-cucumber';
+
+const feature = loadFeature('tests/features/tailscale.feature');
+
+defineFeature(feature, (test) => {
+    test('Join a Tailscale network', ({ given, when, then }) => {
+        given('I have an authorized node', async () => { /* ... */ });
+        when(/^I join Tailscale with auth key "([^"]*)"$/, async (key) => { /* ... */ });
+        then('the node should be connected to the tailnet', async () => { /* ... */ });
+    });
+});
+```
+
+### 3. Extract Reusable Steps
+
+If a step is used across multiple features, move it to `common.steps.ts`:
+
+```typescript
+// common.steps.ts
+export const givenAuthorizedNode = (given: Function, world: TestWorld) => {
+    given('I have an authorized node', async () => {
+        world.client = await createDryRunClient().authorize();
+    });
+};
+```
+
+---
+
+## Running Tests
+
+```bash
+# All tests (mocked + real if secrets available)
+pnpm test
+
+# Specific feature
+pnpm test tests/step-definitions/deployment.steps.ts
+
+# Only mocked tests (CI-safe)
+pnpm test -- --testPathPattern="deployment.steps"
+
+# Real tests only (requires vault)
+pnpm test -- --testPathPattern="real-infrastructure"
+```
+
+---
+
+## Design Goals
+
+1. **Zero friction** - New developers can run mocked tests immediately
+2. **Progressive disclosure** - Real tests available when ready
+3. **Self-documenting** - Gherkin files serve as living documentation
+4. **Composable** - Steps combine like the builder pattern they test
+5. **Deterministic** - Ephemeral resources cleaned up automatically
diff --git a/docs/why-01-client.md b/docs/why-01-client.md
new file mode 100644
index 0000000..97b2c77
--- /dev/null
+++ b/docs/why-01-client.md
@@ -0,0 +1,156 @@
+# Why Project MSET 01-Client?
+
+## The Orchestration Layer, Not a Replacement
+
+Project MSET 01 doesn't replace your existing tools. It makes them work together **safely**.
+
+| What You Might Expect | What We Actually Do |
+|----------------------|---------------------|
+| Replace Terraform | Wrap Terraform with typed providers |
+| Replace Ansible | Compose Ansible roles through fluent API |
+| Replace Docker | Integrate `docker compose` via provider |
+| Invent new state | **Respect existing state**, add capability gates |
+
+---
+
+## Standing on Giants
+
+We believe the best infrastructure tools already exist:
+
+- **Terraform** for declarative state management
+- **Ansible** for configuration management
+- **Docker/Compose** for container orchestration
+- **SSH** for remote execution
+
+The gap isn't in these tools—it's in **safely composing** them.
+
+### The Problem
+
+```bash
+# This works... until it doesn't
+ssh prod-server "cd /app && terraform apply"
+ansible-playbook deploy.yml --limit prod
+docker compose up -d
+```
+
+Each tool is excellent. But combining them is:
+- **Error-prone** - Wrong host? Wrong order? Wrong secrets?
+- **Untyped** - Bash doesn't know what's production vs dev
+- **Unsafe** - No guardrails prevent dangerous operations
+
+---
+
+## The "Anywhere to Anywhere" Principle
+
+Traditional provisioning thinks in terms of "0 → 1" (creation). But real infrastructure is messier:
+
+- Customers on legacy versions
+- Manual patches creating drift
+- Snowflake environments with custom configurations
+
+**"0 → 1" is just a special case of "Anywhere → Anywhere."**
+
+We don't force infrastructure into a golden image. We **meet it where it is**:
+
+```typescript
+// Discover current state using existing tools
+const host = await client.ssh('legacy-customer');
+const facts = await host.exec('ansible all -m setup');
+
+// Type-safe decisions based on reality
+if (parsedFacts.os.version < 12) {
+    const legacy = host.use(LegacyProvider);
+    await legacy.patchSecure(); // Only safe ops exposed
+} else {
+    const modern = host.use(ModernProvider);
+    await modern.upgrade();
+}
+```
+
+---
+
+## Type-Safe Composition
+
+The core insight: infrastructure operations should be **type-checked** like application code.
+
+### Capability Gates
+
+```typescript
+// You literally cannot call dangerous operations without elevation
+const node = await client.authorize();  // execute capability only
+await node.exec('ls -la');              // ✅ Safe
+await node.uploadFile(...);             // ❌ Compile error
+
+const elevated = await node.elevate();  // mutate capability
+await elevated.uploadFile(...);         // ✅ Now allowed
+```
+
+### Production Protection
+
+```typescript
+// The type system knows prod hosts are special
+const prod = client.ssh('prod-web-01');
+await prod.exec('rm -rf /data');        // ❌ Blocked
+
+// Explicit opt-in required
+await prod.exec('rm -rf /data', { force: true, reason: 'cleanup' });
+```
+
+---
+
+## How We Use Existing Tools
+
+### Docker Compose Provider
+
+```typescript
+const dockerCompose = node.use(DockerComposeProvider);
+await dockerCompose.up('/opt/myapp');      // Runs: docker compose up -d
+await dockerCompose.logs('web', { tail: 100 });
+```
+
+Behind the scenes, it's just `docker compose`. We add:
+- Type safety
+- Capability checks
+- Consistent error handling
+- Audit logging
+
+### Terraform Provider (Coming Soon)
+
+```typescript
+const tf = node.use(TerraformProvider);
+await tf.plan('/infra/modules/vpc');
+await tf.apply({ autoApprove: false });    // Requires elevation
+```
+
+---
+
+## The Secret Satchel
+
+Secrets don't exist until needed. They're declared, not resolved:
+
+```typescript
+const builder = client
+    .withSecret('DB_PASSWORD')           // Declared
+    .withSecret('API_KEY');              // Declared
+
+const node = await builder.authorize();  // NOW resolved from vault
+```
+
+This enables:
+- **Lazy resolution** - Secrets only fetched when needed
+- **Scoped exposure** - Each command gets only its required secrets
+- **Audit trails** - Every secret use is logged
+
+---
+
+## Summary
+
+| Principle | Implementation |
+|-----------|----------------|
+| **Don't reinvent** | Use Docker, Terraform, Ansible |
+| **Add safety** | Type system prevents dangerous ops |
+| **Meet reality** | "Anywhere to Anywhere" state transitions |
+| **Fail fast** | Compile-time errors > runtime crashes |
+| **Audit everything** | Every operation is traceable |
+
+We're not a new infrastructure tool. We're the **type-safe glue** that makes your existing tools work together safely.
diff --git a/packages/client-impl/jest.config.js b/packages/client-impl/jest.config.js
index f4b9078..4db921f 100644
--- a/packages/client-impl/jest.config.js
+++ b/packages/client-impl/jest.config.js
@@ -2,7 +2,7 @@ module.exports = {
     preset: 'ts-jest',
     testEnvironment: 'node',
     roots: ['<rootDir>/tests'],
-    testMatch: ['**/*.test.ts'],
+    testMatch: ['**/*.test.ts', '**/*.steps.ts'],
     moduleFileExtensions: ['ts', 'js'],
     transform: {
         '^.+\\.ts$': 'ts-jest'
diff --git a/packages/client-impl/package.json b/packages/client-impl/package.json
index d190420..5777227 100644
--- a/packages/client-impl/package.json
+++ b/packages/client-impl/package.json
@@ -29,6 +29,7 @@
         "@types/node": "^25.0.2",
         "@types/ssh2": "^1.15.0",
         "jest": "^29.7.0",
+        "jest-cucumber": "^4.5.0",
         "ts-jest": "^29.2.5",
         "typescript": "^5.9.3"
     }
diff --git a/packages/client-impl/scripts/cleanup-orphans.ts b/packages/client-impl/scripts/cleanup-orphans.ts
new file mode 100644
index 0000000..f50ce12
--- /dev/null
+++ b/packages/client-impl/scripts/cleanup-orphans.ts
@@ -0,0 +1,51 @@
+/**
+ * Cleanup orphaned test LXC containers
+ * 
+ * SAFE: Only targets containers in range 9000-9999
+ * Production containers (e.g., 100) are never touched.
+ */
+
+import { createHybridBuilder } from '../src/builder/hybrid-factory';
+import { EphemeralLxcFactory } from '../src/testing/ephemeral-factory';
+import { VaultManager } from '../src/secrets/vault-manager';
+import { asSecretKey } from '@mset/client-api';
+import * as path from 'path';
+
+async function main() {
+    console.log('🧹 LXC Orphan Cleanup Script');
+    console.log('   Range: 9000-9999 only (production containers are safe)');
+    console.log('');
+
+    // Load vault - path relative to project root (packages/client-impl/../../ = project root)
+    const projectRoot = path.resolve(__dirname, '../../..');
+    VaultManager.reset();
+    VaultManager.getInstance({
+        vaultPath: path.join(projectRoot, 'secrets.enc.json'),
+        keyPath: path.join(projectRoot, '.mset.key')
+    });
+
+    // Connect to proxmox
+    const builder = createHybridBuilder('server-1.homelab.example', {
+        sshKeySecret: asSecretKey('PROXMOX_KEY_PROXMOX_1')
+    }).withSecret(asSecretKey('PROXMOX_KEY_PROXMOX_1'));
+
+    const client = await builder.authorize();
+    const factory = new EphemeralLxcFactory(client, { dryRun: false });
+
+    // List all containers first
+    console.log('📋 Current containers:');
+    const containers = await factory.listContainers();
+    for (const c of containers) {
+        const safe = c.id < 9000 ? '✅ PROTECTED' : '🧪 EPHEMERAL';
+        console.log(`   ${c.id}: ${c.name} (${c.status}) ${safe}`);
+    }
+    console.log('');
+
+    // Cleanup orphans
+    const destroyed = await factory.cleanupOrphanedTestContainers();
+
+    console.log('');
+    console.log(`✅ Done. Destroyed ${destroyed.length} orphaned containers.`);
+}
+
+main().catch(console.error);
diff --git a/packages/client-impl/src/builder/builder-state.ts b/packages/client-impl/src/builder/builder-state.ts
index 0c038b0..156b55b 100644
--- a/packages/client-impl/src/builder/builder-state.ts
+++ b/packages/client-impl/src/builder/builder-state.ts
@@ -1,4 +1,4 @@
-import { ChainStep, Capability, SecretValue } from '@mset/client-api';
+import { ChainStep, Capability, SecretValue, SecretResolution } from '@mset/client-api';
 import { NodeBuilderImplConfig } from './node-builder';
 
 /**
@@ -10,7 +10,7 @@ import { NodeBuilderImplConfig } from './node-builder';
 export interface BuilderState {
     readonly chain: ChainStep[];
     readonly secrets: Array<{ key: string; optional?: boolean }>;
-    readonly resolvedSecrets: Map<string, SecretValue>;
```

</details>

---

### Commit: `9a25177`

**Message**: docs: add philosophy documentation and 5 tutorials

```
Author: MSET Agent
Date: Sat Dec 20 13:47:50 2025 -0700

docs: add philosophy documentation and 5 tutorials

Philosophy:
- pit_of_success.md: Core design principle
- product_vision.md: 'From Anywhere to Anywhere'

Tutorials:
1. From Zero to Production: Philosophy overview
2. Secure Secret Rotation: Satchel pattern
3. Ephemeral Testing: Disposable infrastructure
4. Deployment State Machine: Checkpoints & rollback
5. Drift Remediation: Configuration convergence

Key insight: The 0→1 problem is just a special case
of the anywhere→anywhere problem.


 README.md                                     | 102 ++++++
 docs/philosophy/pit_of_success.md             |  60 ++++
 docs/product_vision.md                        | 107 ++++++
 docs/tutorials/01-from-zero-to-production.md  | 287 ++++++++++++++++
 docs/tutorials/02-secure-secret-rotation.md   | 276 ++++++++++++++++
 docs/tutorials/03-ephemeral-testing.md        | 313 ++++++++++++++++++
 docs/tutorials/04-deployment-state-machine.md | 371 +++++++++++++++++++++
 docs/tutorials/05-drift-remediation.md        | 452 ++++++++++++++++++++++++++
 docs/tutorials/README.md                      |  28 ++
 9 files changed, 1996 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/README.md b/README.md
new file mode 100644
index 0000000..ddf899b
--- /dev/null
+++ b/README.md
@@ -0,0 +1,102 @@
+# Project-MSET 01: The Universal Infrastructure Client
+
+> **"From Anywhere to Anywhere"**
+
+A TypeScript client that treats your infrastructure as a programmable object—with type-safe chainable execution, lazy secrets, automatic rollback, and educational guidance.
+
+## Why Project-MSET 01?
+
+| Traditional Approach | Project-MSET 01 |
+|---------------------|---------|
+| Ansible requires knowing the delta upfront | **Discover** current state dynamically |
+| Terraform wants to destroy/recreate | **Incremental** changes with automatic rollback |
+| Bash scripts are fragile and untyped | **Type-safe** with compile-time checks |
+| Secrets leak via logs or env vars | **Scoped** per-command, resolved JIT |
+
+> *"The 0→1 problem is just a special case of the anywhere→anywhere problem."*
+
+## Quick Start
+
+```bash
+npm install @mset/client-api @mset/client-impl
+```
+
+```typescript
+import { createHybridBuilder, asHostname, asSecretKey } from '@mset/client-impl';
+
+// 1. Declare intent
+const builder = createHybridBuilder('local')
+  .withSecret(asSecretKey('SSH_KEY'))
+  .withSecret(asSecretKey('DB_PASSWORD'));
+
+// 2. Authorize (secrets resolve here)
+const node = await builder.authorize();
+
+// 3. Chain through any topology
+const container = node
+  .ssh(asHostname('jump-box'))
+  .ssh(asHostname('production'))
+  .lxc(100)
+  .docker('nginx');
+
+// 4. Execute 4 layers deep
+await container.exec('nginx -s reload');
+```
+
+## Key Capabilities
+
+### 🔗 Infinite Chainability
+Navigate any topology—SSH through jump boxes, into LXC containers, into Docker.
+
+### 🔐 Secret Satchel
+Secrets declared early, resolved late, scoped per-command.
+
+### 📊 Drift Remediation
+Discover current state, compute diff, converge with rollback.
+
+### 🧪 Ephemeral Testing
+Spin up real infrastructure for tests, destroy automatically.
+
+### ⏪ Deployment State Machine
+Complex deployments with checkpoints and automatic rollback.
+
+## Philosophy
+
+Read about our approach:
+
+- [**Pit of Success**](docs/philosophy/pit_of_success.md) — Make the right thing easy
+- [**Product Vision**](docs/product_vision.md) — From anywhere to anywhere
+
+## Tutorials
+
+| # | Tutorial | What You'll Learn |
+|---|----------|-------------------|
+| 01 | [From Zero to Production](docs/tutorials/01-from-zero-to-production.md) | Full philosophy walkthrough |
+| 02 | [Secure Secret Rotation](docs/tutorials/02-secure-secret-rotation.md) | Satchel pattern, dynamic extraction |
+| 03 | [Ephemeral Testing](docs/tutorials/03-ephemeral-testing.md) | Disposable infrastructure for CI/CD |
+| 04 | [Deployment State Machine](docs/tutorials/04-deployment-state-machine.md) | Checkpoints, rollback, observability |
+| 05 | [Drift Remediation](docs/tutorials/05-drift-remediation.md) | Configuration convergence |
+
+## Packages
+
+| Package | Description |
+|---------|-------------|
+| [@mset/client-api](packages/client-api) | Type definitions and interfaces |
+| [@mset/client-impl](packages/client-impl) | Implementation with executors, providers |
+
+## Development
+
+```bash
+# Install dependencies
+pnpm install
+
+# Build
+pnpm build
+
+# Test
+pnpm test
+```
+
+## License
+
+MIT
diff --git a/docs/philosophy/pit_of_success.md b/docs/philosophy/pit_of_success.md
new file mode 100644
index 0000000..1365ea0
--- /dev/null
+++ b/docs/philosophy/pit_of_success.md
@@ -0,0 +1,60 @@
+# The Pit of Success: Project-MSET 01 Ethos
+
+> "The Pit of Success: in stark contrast to a summit, a peak, or a journey across a desert to find victory through many trials and surprises, we want our customers to simply fall into winning practices by using our platform and frameworks. To the extent that they make it hard to get into trouble, we fail." — Brad Abrams
+
+## The Project-MSET 01 Philosophy
+
+Project-MSET 01 (the Project MSET Client & CLI) is built on a singular foundational principle: **Ergonomic Discoverability**.
+
+We believe that infrastructure management has historically been a "Summit of Success"—a difficult climb requiring years of expertise in bash scripting, SSH tunneling, and arcane configuration languages. Project-MSET 01 aims to invert this topology.
+
+### 1. Meet You Where You Are (0 to 1)
+
+Whether you are a seasoned DevOps engineer or a developer setting up your first homelab, Project-MSET 01 bridges the gap.
+
+-   **Zero Config Start**: The system should work with sensible defaults.
+-   **Gradual Complexity**: Start with simple commands (`mset list`), then graduate to complex agentic workflows.
+-   **No "Magic" Strings**: We reject "stringly-typed" infrastructure. If you can type it, the compiler should verify it.
+
+### 2. Infinite Chainability
+
+The core innovation of Project-MSET 01 is the **Fluent Compute Chain**. We model infrastructure not as a static list of servers, but as a traversable graph.
+
+```typescript
+// The "Pit of Success" for nested execution
+// No need to worry about SSH tunnels, port forwarding, or shell escaping.
+client
+    .ssh('production-jump')
+    .lxc(100)
+    .docker('database')
+    .exec('pg_dump all');
+```
+
+This pattern guides the user naturally toward correct, secure, and efficient multi-hop execution without requiring them to understand the underlying plumbing.
+
+### 3. Type Safety as a Guardrail
+
+In the era of AI Agents, type safety is not just a developer convenience—it is a safety requirement.
+
+-   **Compile-Time Verification**: Invalid paths or operations are caught before code runs.
+-   **Intellisense as Documentation**: The API itself teaches you how to use it.
+-   **Structured Outputs**: Commands return typed objects, not text streams to be regex-parsed.
+
+### 4. Secret Encapsulation (The "Satchel")
+
+We reject the "Environment Variable Soup" anti-pattern. Secrets should be:
+
+-   **Contextual**: Only injected where needed.
+-   **Just-in-Time**: Resolved only at the moment of execution.
+-   **Traceable**: We should know exactly which vault provided which key.
+
+### 5. The "Aji" (Taste)
+
+While we provide a "Pit of Success," we do not build a prison. We adhere to the principle of **Aji**:
+
+-   **Escape Hatches**: You can always drop down to raw execution (`.exec()`) if the high-level abstractions don't fit.
+-   **Transparency**: The system logs exactly what it is doing (e.g., the exact SSH command generated), so you never feel "magic" is happening behind your back.
+
+## Conclusion
+
+Project-MSET 01 is not just a tool; it is an opinionated workflow designed to make the *right* way the *easiest* way. By falling into the Project-MSET 01 ecosystem, you fall into a world of type-safe, secure, and discoverable infrastructure management.
diff --git a/docs/product_vision.md b/docs/product_vision.md
new file mode 100644
index 0000000..8d686c3
--- /dev/null
+++ b/docs/product_vision.md
@@ -0,0 +1,107 @@
+# Product Vision: Project-MSET 01
+
+**"From Anywhere to Anywhere"**
+
+## The Problem
+
+Infrastructure tooling is fundamentally divided:
+
+| Tool | Strength | Weakness |
+|------|----------|----------|
+| **Terraform** | Creating resources | Wants to destroy/recreate on drift |
+| **Ansible** | Configuring resources | Requires knowing the delta upfront |
+| **Bash/Python** | Imperative flexibility | Fragile, untyped, no guardrails |
+| **AI Agents** | Reasoning | Hallucinate YAML, write unsafe shell |
+
+**The gap**: There's no runtime client that lets you treat infrastructure as a programmable object—discovering current state, converging to desired state, and rolling back on failure.
+
+## The Vision
+
+Project-MSET 01 is the **Standard Library for Infrastructure Interaction**.
+
+Just as the browser DOM allows JavaScript to manipulate web pages, Project-MSET 01 allows TypeScript (and AI Agents) to manipulate infrastructure.
+
+### The Key Insight
+
+> *"The 0→1 problem is just a special case of the anywhere→anywhere problem."*
+
+We don't assume greenfield. We discover where you are, compute where you need to be, and take you there safely.
+
+## Core Pillars
+
+### 1. Pit of Success
+
+**Make the right thing easy, the wrong thing hard.**
+
+- **Type-State Security**: Can't call `.exec()` until authorized
+- **Production Guards**: Dangerous commands blocked on prod by default  
+- **Educational Guidance**: System teaches you the better pattern
+- **Automatic Rollback**: Deployments reverse on failure
+
+### 2. Educational-First Design
+
+**The tool is a teacher, not just an executor.**
+
+When operators use Project-MSET 01, they don't just complete tasks—they learn their infrastructure. When things fail, they understand why. This is "Glass Box Orchestration": the *how* is exposed to build user competence.
+
+### 3. Agent-First Architecture
+
+**Built for a future where AI agents are the primary operators.**
+
+- **Structured I/O**: JSON over text, typed responses
+- **Dry Run by Default**: Agents can plan without side effects
+- **Guardrails**: Type system prevents hallucinated operations
+
+### 4. Anywhere → Anywhere
+
+**Not just 0→1, but current-state→desired-state.**
+
+For IaaS platforms with regulated clients who drift at different rates:
+- Discover current configuration dynamically
+- Compute the remediation plan with explanations
+- Apply incrementally with automatic rollback
+- Generate compliance artifacts
+
+## Use Cases
+
+| Scenario | Project-MSET 01 Solution |
+|----------|------------------|
+| **Greenfield Deployment** | Type-safe chainable execution through any topology |
+| **Configuration Drift** | Discovery → Diff → Remediation → Verification |
+| **Secret Rotation** | Lazy satchel with scoped exposure |
+| **CI/CD Testing** | Ephemeral containers with automatic cleanup |
+| **Complex Rollouts** | State machine with checkpoints and rollback |
+
+## Strategic Roadmap
+
+### ✅ Horizon 1: The Foundation (Current)
+
+- `INodeBuilderRaw` type-state builder
+- Executor chain (ProductionGuard → Topology → RealExecutor)
+- Secret provider chain (Vault → Env → Literal)
+- Typed providers (Tailscale, Proxmox)
+- Deployment state machine with rollback
+
+### 🔄 Horizon 2: The Ecosystem
+
+- Drift remediation framework
+- Compliance artifact generation
+- Expanded provider library (Ansible, Terraform, Kubernetes)
+- Multi-platform secret transport (Windows, WASM)
+
+### 🚀 Horizon 3: The Standard
+
+- Open source release
+- Cross-platform (AWS EC2/SSM, Kubernetes Pods, bare metal)
+- Enterprise certification integrations
+
+## Success Criteria
+
+1. **Developer Preference**: A developer prefers Project-MSET 01 over a Bash script
+2. **AI Capability**: An agent can remediate drift without human intervention
+3. **Industry Adoption**: "Project-MSET 01" becomes the verb for infrastructure access
+4. **Regulated Trust**: Compliance officers trust the audit trail
+
+---
+
+*Built with the [Pit of Success](pit_of_success.md) philosophy.*
diff --git a/docs/tutorials/01-from-zero-to-production.md b/docs/tutorials/01-from-zero-to-production.md
new file mode 100644
index 0000000..748399d
--- /dev/null
+++ b/docs/tutorials/01-from-zero-to-production.md
@@ -0,0 +1,287 @@
+# From Zero to Production: A Philosophy in Action
+
+> *"People don't buy what you do, they buy why you do it."*  
+> — Simon Sinek (adapted)
+
+This tutorial demonstrates how Project-MSET 01 approaches infrastructure automation differently. We don't just execute commands—we teach operators about their infrastructure while making the right thing easy and the wrong thing hard.
+
+---
+
+## The Philosophy
+
+### The Pit of Success
+
+Traditional infrastructure tools are powerful but dangerous. They assume expertise and fail silently. Project-MSET 01 inverts this:
+
+| Traditional Approach | Project-MSET 01 Approach |
+|---------------------|------------------|
+| Commands execute if syntax is valid | Commands require authorization gates |
+| Secrets leak via logs or env vars | Secrets resolve JIT, scoped per-command |
+| Production mutations happen silently | Production guard blocks dangerous commands |
+| Errors are cryptic exit codes | Errors explain *why* and *how to fix* |
+
+### Educational-First Design
+
+We treat every interaction as an opportunity to teach. When a new hire connects to unfamiliar infrastructure, our system doesn't just tunnel through a jump box—it *explains* the topology it discovered.
+
+> **Glass Box Orchestration**: The "how" is exposed to build user competence, not hidden to reduce cognitive load.
+
+---
+
+## The Scenario
+
+You're a new hire. Day one. Your task:
+
+> *"Deploy our Ansible playbooks and Terraform configs to the isolated network. The entry point is the jump box."*
+
+The topology (which nobody explained to you):
+
+```
+Your Laptop (Linux)
+    ↓ SSH
+Jump Box (gateway-1)
+    ↓ Tailscale
+Tailnet (100.x.x.x)
+    ↓ 
+Isolated Network
+    ↓
+Target Host (deploy-node)
+    ↓ Docker
+docker-compose (Ansible + Terraform)
+```
+
+With Project-MSET 01, you don't need to know this upfront. The system teaches you as you go.
+
+---
+
+## The Walkthrough
+
+### 1. Starting the Journey
+
+```typescript
+import { 
+  createHybridBuilder, 
+  asHostname, 
+  asSecretKey 
+} from '@mset/client-impl';
+
+// Define the secrets we'll need (declared, not yet resolved)
+const SSH_KEY = asSecretKey('SSH_PRIVATE_KEY');
+const TAILSCALE_AUTH = asSecretKey('TAILSCALE_AUTHKEY');
+const DOCKER_REGISTRY = asSecretKey('DOCKER_REGISTRY_TOKEN');
+
+// Create a builder - nothing has executed yet
+const builder = createHybridBuilder('local')
+  .withSecret(SSH_KEY)
+  .withSecret(TAILSCALE_AUTH)
+  .withSecret(DOCKER_REGISTRY);
+```
+
+> **Philosophy: Lazy Declaration**  
+> We've declared what we *need*, not how to get it. The system will resolve these secrets from the Vault at authorization time—not now.
+
+---
+
+### 2. Authorization Gate
+
+```typescript
+// Request authorization - THIS is when secrets resolve
+const node = await builder.authorize();
+
+// Now we have 'execute' capability
+// The type system proves we're authorized:
+//   node: INodeBuilderRaw<'execute', 'SSH_PRIVATE_KEY' | 'TAILSCALE_AUTHKEY' | ...>
+```
+
+> **Philosophy: Type-State Security**  
+> Before `authorize()`, calling `.exec()` is a compile-time error. After, it's allowed. The type system encodes the security policy.
+
+---
+
+### 3. Topology Discovery
+
+```typescript
+// We don't know the topology yet - let's ask
+console.log(node.explain()); 
+// Output: "local"
+
+// Connect to the jump box
+const jumpBox = node.ssh(asHostname('gateway-1'));
+console.log(jumpBox.explain()); 
+// Output: "local → ssh(gateway-1)"
+
+// The system teaches us: "gateway-1 is reachable via SSH on port 22"
+```
+
+> **Philosophy: Glass Box Orchestration**  
+> Every step narrates what's happening. A junior dev builds their mental map of the infrastructure.
+
+---
+
+### 4. Traversing the Tailnet
+
+```typescript
+// From the jump box, join the Tailnet
+const tailscale = jumpBox.useTyped(new TailscaleProvider());
+
+// The provider requires 'execute' capability - type-checked!
+const status = await tailscale.status();
+console.log(`Tailnet IP: ${status.ipv4}`);
+
+// Now we can reach the isolated network
+const targetHost = jumpBox.connectTo('deploy-node');
+console.log(targetHost.explain());
+// Output: "local → ssh(gateway-1) → tailscale(deploy-node)"
+```
+
+> **Philosophy: Typed Providers**  
+> `TailscaleProvider` is a typed extension that attaches to any authorized node. Adding Kubernetes, Consul, or Vault is the same pattern—implement `ITypedProvider`.
+
+---
+
+### 5. The Educational Moment
+
+What if the new hire tries the "old way"?
+
+```typescript
+// Junior dev tries raw SSH command
+await node.exec('ssh root@gateway-1 "docker ps"');
+```
+
+The system responds:
+
+```
+⚠️ TIP: You're using raw 'ssh' command.
+   Consider using .connectTo('gateway-1') for:
+   ✓ Automatic key management
+   ✓ Topology tracking
+   ✓ Secret scoping
+   
+   Example: node.connectTo('gateway-1').docker('container').exec('ps')
+```
+
+> **Philosophy: Educational Guidance**  
+> We don't block them—we *teach* them. The command still runs, but they learn the better path.
+
+---
+
+### 6. Production Guard
+
+```typescript
+// Elevate for mutations (file uploads, service restarts)
+const elevated = await targetHost.elevate();
+
+// Now we have 'mutate' capability
+// Let's deploy...
+await elevated.uploadFile('./docker-compose.yml', '/opt/deploy/');
+await elevated.exec('docker-compose up -d');
+```
+
+But what if they accidentally target production?
+
+```typescript
+const prodNode = node.ssh(asHostname('prod-db-1'));
+await prodNode.exec('rm -rf /var/data'); // ❌ BLOCKED
+```
+
+```
+🛑 PRODUCTION PROTECTION ACTIVE
+
+Command: rm -rf /var/data
+Target: prod-db-1 (detected as production host)
+
+Why blocked?
+  → This command is potentially destructive
+  → Target host matches production pattern: prod-*
+
+How to proceed (if intentional):
+  1. Use a Typed Provider that encapsulates this operation
+  2. Pass { force: true } to explicitly bypass (audit logged)
+  3. Set ALLOW_PROD_WRITES=1 environment variable
+  
+Learn more: https://mset.dev/docs/production-safety
+```
+
+> **Philosophy: Pit of Success**  
+> The dangerous thing is hard. The safe thing is easy. Power users have escape hatches (`force: true`), but they must be *intentional* and are designed to avoid footguns.
+
```

</details>

---

