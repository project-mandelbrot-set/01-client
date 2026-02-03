# Archaeology Review: chain-steps

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `chain-steps` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/chain-steps-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: chain-steps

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
5. **Focus on your domain**: Only analyze patterns relevant to `chain-steps`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `chain-steps`

```
421c7ab archaeology(A1.1): recover Chainability & Secret Encapsulation tenets
2c1fc79 feat: add runtime topology tracking to FluentChainBuilder (Phase 3)
9180a9a docs: add anti-pattern warning about extending FluentChainBuilder
7ca67b4 feat: add provider-diagnostics and provider-system for chain composition
fe7ce56 feat(client): wire pty option through fluent API to executor chain
2add150 test(examples): add multi-hop SSH test for proxmox-3/4
e1c10ea feat: unify fluent API - migrate from FluentContext to mset() chain builder
3a539b7 feat(client-fluent): Add vault integration to chain builder
2ca1beb feat(client-fluent): Implement mset() chain builder with Proxied Thenable
6410df9 test(client-fluent): Add failing tests for mset() chain builder
0fd8516 feat(secrets): add secret resolution chain
024486c feat: Add SatchelSecretProvider to bridge encrypted satchels to secret chain
f77b5da feat(provider-ssh): Add context spawning for multi-hop operations
```

---

## Commit Details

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

### Commit: `2c1fc79`

**Message**: feat: add runtime topology tracking to FluentChainBuilder (Phase 3)

```
Author: Shadow Runner
Date: Mon Jan 5 15:53:52 2026 -0700

feat: add runtime topology tracking to FluentChainBuilder (Phase 3)

- Add runtimeTopology property to FluentChainBuilder
- Update ssh() to track host + edge via runtimeAddHost()
- Update pct() to track child node via runtimeAddNode()
- Update docker() to track child node via runtimeAddNode()
- Add getRuntimeTopology() method to get current state
- Add inspectTopology() method for formatted debug output

Debugging is now straightforward:
const chain = mset().ssh('p1').ssh('p2').pct(100);
console.log(chain.inspectTopology());
// Topology State:
//   currentHost: p2:lxc:100
//   path: local → p1 → p2 → p2:lxc:100
//   hosts: 3 known
//   edges: 3 proven connections

All 61 tests pass.


 packages/client/client-fluent/src/chain-builder.ts | 66 ++++++++++++++++++++--
 1 file changed, 62 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index c7d5ad4..883061a 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -22,6 +22,13 @@ import type { Grant } from '@mset/grants';
 import { secGrant } from '@mset/grants';
 import { enrichError } from '@mset/middleware-errors';
 import { AgentDiagnosticError } from '@mset/agent-errors';
+import {
+    type RuntimeTopologyState,
+    createEmptyRuntimeTopology,
+    runtimeAddHost,
+    runtimeAddNode,
+    formatTopology,
+} from '@mset/topology';
 import {
     type ChainProviderFactory,
     type ChainExecutor,
@@ -874,6 +881,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     private readonly traceRecords: MsetTraceRecord[];
     /** Session state for persistent cwd/env */
     private readonly sessionState: SessionOptions;
+    /** Runtime topology state for debugging and validation */
+    private readonly runtimeTopology: RuntimeTopologyState;
 
     constructor(
         steps: ChainStep[] = [],
@@ -883,7 +892,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         traceRecords: MsetTraceRecord[] = [],
         context?: IContext<Grant>,
         secretProvider?: ISecretProvider | null,
-        sessionState?: SessionOptions
+        sessionState?: SessionOptions,
+        runtimeTopology?: RuntimeTopologyState
     ) {
         this.steps = steps;
         this.options = options;
@@ -894,6 +904,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         this.context = context ?? createContext() as IContext<Grant>;
         this.secretProvider = secretProvider ?? null;
         this.sessionState = sessionState ?? {};
+        // Initialize or reuse runtime topology tracking
+        this.runtimeTopology = runtimeTopology ?? createEmptyRuntimeTopology();
     }
 
     /**
@@ -1225,6 +1237,10 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             target: host,
             options: { host, user, keySecret: options?.keySecret, mode: stepMode },
         };
+
+        // Update runtime topology: add host with edge from current position
+        const updatedTopology = runtimeAddHost(this.runtimeTopology, host, 'linux');
+
         return new FluentChainBuilder(
             [...this.steps, step],
             this.options,
@@ -1232,7 +1248,9 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             stepMode,
             this.traceRecords,
             this.context,
-            this.secretProvider
+            this.secretProvider,
+            this.sessionState,
+            updatedTopology
         );
     }
 
@@ -1243,11 +1261,16 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         this.recordTrace('lxc', 'pct', [vmid, options]);
 
         const stepMode = this.resolveMode(options?.mode);
+        const nodeId = `${this.runtimeTopology.currentHost}:lxc:${vmid}`;
         const step: LxcStep = {
             type: 'lxc',
             target: `lxc-${vmid}`,
             options: { container: String(vmid), mode: stepMode },
         };
+
+        // Update runtime topology: add child node
+        const updatedTopology = runtimeAddNode(this.runtimeTopology, nodeId, 'linux');
+
         return new FluentChainBuilder(
             [...this.steps, step],
             this.options,
@@ -1255,7 +1278,9 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             stepMode,
             this.traceRecords,
             this.context,
-            this.secretProvider
+            this.secretProvider,
+            this.sessionState,
+            updatedTopology
         );
     }
 
@@ -1267,11 +1292,16 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
         const runtime = options?.runtime ?? 'docker';
         const stepMode = this.resolveMode(options?.mode);
+        const nodeId = `${this.runtimeTopology.currentHost}:docker:${container}`;
         const step: DockerStep = {
             type: 'docker',
             target: container,
             options: { container, runtime, mode: stepMode },
         };
+
+        // Update runtime topology: add child node
+        const updatedTopology = runtimeAddNode(this.runtimeTopology, nodeId, 'linux');
+
         return new FluentChainBuilder(
             [...this.steps, step],
             this.options,
@@ -1279,10 +1309,38 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             stepMode,
             this.traceRecords,
             this.context,
-            this.secretProvider
+            this.secretProvider,
+            this.sessionState,
+            updatedTopology
         );
     }
 
+    /**
+     * Get the current runtime topology state.
+     * 
+     * Useful for debugging and pre-flight validation.
+     * 
+     * @example
+     * ```typescript
+     * const chain = mset().ssh('p1').ssh('p2').pct(100);
+     * console.log(formatTopology(chain.getRuntimeTopology()));
+     * // Topology State:
+     * //   currentHost: p2:lxc:100
+     * //   path: local → p1 → p2 → p2:lxc:100
+     * ```
+     */
+    getRuntimeTopology(): RuntimeTopologyState {
+        return this.runtimeTopology;
+    }
+
+    /**
+     * Get formatted topology state as a string.
+     * Convenience method for debugging.
+     */
+    inspectTopology(): string {
+        return formatTopology(this.runtimeTopology);
+    }
+
     /**
      * Resolve all secrets needed by the chain from the vault.
      * 
```

</details>

---

### Commit: `9180a9a`

**Message**: docs: add anti-pattern warning about extending FluentChainBuilder

```
Author: Shadow Runner
Date: Sat Jan 3 16:11:42 2026 -0700

docs: add anti-pattern warning about extending FluentChainBuilder

- Add '⚠️ Critical: Do NOT Extend FluentChainBuilder' section to contrib README
- Include 3-Question Test for method placement decisions
- Add note to progressive-enhancement.md about .use() pattern
- Reference case-study-fluent-provider-composition.md

This prevents future confusion about where provider methods belong.


 docs/philosophy/progressive-enhancement.md |  7 ++++++
 packages/contrib/contrib/README.md         | 39 ++++++++++++++++++++++++++++++
 2 files changed, 46 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/philosophy/progressive-enhancement.md b/docs/philosophy/progressive-enhancement.md
index f124d87..2d1e628 100644
--- a/docs/philosophy/progressive-enhancement.md
+++ b/docs/philosophy/progressive-enhancement.md
@@ -64,6 +64,13 @@ await execCtx.use(ShellProvider).exec('ls');
 
 **Who uses this**: Developers who want compiler-checked operations, larger automation projects.
 
+> [!NOTE]
+> **Provider Access at Any Level**: To use provider operations (diagnostics, services, etc.), use `.use()`:
+> ```typescript
+> await mset().ssh('host').use(DiagnosticsProvider).logs({ lines: 50 });
+> ```
+> This pattern works at all levels. See [`@mset/contrib` README](../packages/contrib/contrib/README.md#-critical-do-not-extend-fluentchainbuilder) for why providers are composed via `.use()` rather than added directly to the chain.
+
 ### Level 3: Provider Composition
 
 Uses multiple providers together, spawns child contexts.
diff --git a/packages/contrib/contrib/README.md b/packages/contrib/contrib/README.md
index ae1a664..a06ed4c 100644
--- a/packages/contrib/contrib/README.md
+++ b/packages/contrib/contrib/README.md
@@ -61,6 +61,45 @@ import {
 
 ---
 
+## ⚠️ Critical: Do NOT Extend FluentChainBuilder
+
+> [!CAUTION]
+> **Never add methods directly to `FluentChainBuilder`**. This is an anti-pattern that doesn't scale.
+
+### Why?
+
+If every provider added methods to `FluentChainBuilder`, it would become a "god object" with hundreds of methods. We had this problem and fixed it via the **Clean Break Migration** (see [case-study-fluent-provider-composition.md](./docs/case-study-fluent-provider-composition.md)).
+
+### The Correct Pattern
+
+Providers are composed onto chains via `.use()`:
+
+```typescript
+// ❌ WRONG: Adding .myProvider() to FluentChainBuilder
+await mset().ssh('host').myProvider().doSomething();
+
+// ✅ CORRECT: Compose via .use()
+await mset().ssh('host').use(MyProvider).doSomething();
+```
+
+### What Goes Where
+
+| Type | Where | Examples |
+|------|-------|----------|
+| **Navigation methods** | FluentChainBuilder | `ssh()`, `pct()`, `docker()`, `vault()` |
+| **Core execution** | FluentChainBuilder | `exec()`, `execScript()`, `writeFile()`, `readFile()` |
+| **Provider operations** | Provider via `.use()` | `logs()`, `service()`, `deploy()`, `status()` |
+
+### The 3-Question Test
+
+Before adding a method to FluentChainBuilder, ask:
+
+1. **Is it about chain navigation?** (changing position: SSH, LXC, Docker) → FluentChainBuilder
+2. **Is it a core execution primitive?** (exec, file I/O) → FluentChainBuilder  
+3. **Is it an operational concern?** (diagnostics, services, deployments) → **Use a Provider**
+
+If in doubt, make it a provider. You can always promote later.
+
 ## Quick Start
 
 ### Minimal Provider
```

</details>

---

### Commit: `7ca67b4`

**Message**: feat: add provider-diagnostics and provider-system for chain composition

```
Author: Shadow Runner
Date: Sat Jan 3 10:18:48 2026 -0700

feat: add provider-diagnostics and provider-system for chain composition

Phase 2 of provider composition refactor:

New package: @mset/provider-diagnostics
- DiagnosticsProvider with logs() and snapshot() methods
- Implements ChainProviderFactory interface
- Uses ChainExecutor for remote execution

New package: @mset/provider-system
- SystemProvider with hasCommands(), rebootAndWait(), service()
- Service helper with status(), restart(), stop(), start(), logs()

Updated case study with clean break design decision:
- Remove old methods entirely (not deprecate)
- Pit of success for new developers

These providers replace the god object methods in FluentChainBuilder.
Phase 4 will remove the old methods for a clean break.


 .../docs/case-study-fluent-provider-composition.md |  55 +++++-
 .../providers/provider-diagnostics/package.json    |  33 ++++
 .../providers/provider-diagnostics/src/index.ts    |  23 +++
 .../providers/provider-diagnostics/src/provider.ts | 197 +++++++++++++++++++++
 .../providers/provider-diagnostics/src/types.ts    |  88 +++++++++
 .../providers/provider-diagnostics/tsconfig.json   |  15 ++
 packages/providers/provider-system/package.json    |  33 ++++
 packages/providers/provider-system/src/index.ts    |  24 +++
 packages/providers/provider-system/src/provider.ts | 183 +++++++++++++++++++
 packages/providers/provider-system/src/types.ts    |  83 +++++++++
 packages/providers/provider-system/tsconfig.json   |  15 ++
 11 files changed, 745 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/case-study-fluent-provider-composition.md b/packages/contrib/contrib/docs/case-study-fluent-provider-composition.md
index 167787c..1f46ea0 100644
--- a/packages/contrib/contrib/docs/case-study-fluent-provider-composition.md
+++ b/packages/contrib/contrib/docs/case-study-fluent-provider-composition.md
@@ -182,6 +182,52 @@ export type UseThree<Chain, P1, P2, P3>
 
 ---
 
+## Design Decision: Clean Break Migration
+
+> **Decision Date**: 2026-01-03  
+> **Decision**: Remove old methods entirely, not deprecate
+
+### Rationale
+
+1. **Pit of Success** - New developers should find only one way to do things, and that way should be correct
+2. **No Misleading Artifacts** - `@deprecated` annotations leave breadcrumbs that confuse newcomers
+3. **Clean Codebase** - Removing ~400 lines of duplicate code is better than maintaining two implementations
+4. **Clear Documentation** - New developers should encounter the `.use()` pattern from day one
+
+### What This Means
+
+```typescript
+// ❌ Old pattern (will be REMOVED, not deprecated)
+await mset().ssh('host').logs({ lines: 50 });
+
+// ✅ New pattern (only way)
+await mset().ssh('host').use(DiagnosticsProvider).logs({ lines: 50 });
+```
+
+### Migration Impact
+
+| Aspect | Deprecation Approach | Clean Break Approach |
+|--------|---------------------|----------------------|
+| Old scripts | Continue working | Must update |
+| New developers | See confusing `@deprecated` | See only correct pattern |
+| Codebase | +400 lines of dead code | -400 lines |
+| Maintenance | Two code paths | One code path |
+
+**We chose Clean Break** because the fluent API is internal tooling used by AI agents - not a public npm library with external consumers. Breaking changes are acceptable.
+
+---
+
+## Verification Results
+
+| Check | Status |
+|-------|--------|
+| Build passes | ✅ |
+| DTS generation | ✅ |
+| 79 existing tests | ✅ Pass |
+| Type inference | ✅ Working |
+
+---
+
 ## Remaining Work (Phase 2-4)
 
 ### Phase 2: Create Providers
@@ -192,10 +238,11 @@ export type UseThree<Chain, P1, P2, P3>
 - [ ] Add `attachToChain()` to `defineProvider()`
 - [ ] Enable remote execution through chain topology
 
-### Phase 4: Migration
-- [ ] Mark old methods `@deprecated`
-- [ ] Update documentation
-- [ ] Create migration guide
+### Phase 4: Clean Break Migration
+- [ ] **REMOVE** old methods from FluentChainBuilder (not deprecate)
+- [ ] Update all tests to use `.use()` pattern
+- [ ] Update documentation to show only new pattern
+- [ ] No migration guide needed - internal tooling
 
 ---
 
diff --git a/packages/providers/provider-diagnostics/package.json b/packages/providers/provider-diagnostics/package.json
new file mode 100644
index 0000000..7523551
--- /dev/null
+++ b/packages/providers/provider-diagnostics/package.json
@@ -0,0 +1,33 @@
+{
+    "name": "@mset/provider-diagnostics",
+    "version": "0.1.0",
+    "description": "Diagnostics provider - logs and system snapshot capture",
+    "type": "module",
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "exports": {
+        ".": {
+            "types": "./dist/index.d.ts",
+            "import": "./dist/index.js"
+        }
+    },
+    "files": [
+        "dist"
+    ],
+    "scripts": {
+        "build": "tsc",
+        "test": "vitest run",
+        "clean": "rm -rf dist"
+    },
+    "license": "MIT",
+    "dependencies": {
+        "@mset/grants": "workspace:*",
+        "@mset/contrib": "workspace:*",
+        "@mset/context": "workspace:*",
+        "@mset/client-fluent": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/providers/provider-diagnostics/src/index.ts b/packages/providers/provider-diagnostics/src/index.ts
new file mode 100644
index 0000000..7133efd
--- /dev/null
+++ b/packages/providers/provider-diagnostics/src/index.ts
@@ -0,0 +1,23 @@
+/**
+ * @mset/provider-diagnostics - Public API
+ * 
+ * Diagnostics provider for fluent chain composition.
+ * Provides logs() and snapshot() methods for system diagnostics.
+ * 
+ * @example
+ * import { DiagnosticsProvider } from '@mset/provider-diagnostics';
+ * 
+ * await mset().ssh('host')
+ *     .use(DiagnosticsProvider)
+ *     .logs({ lines: 50 });
+ */
+
+export { DiagnosticsProvider } from './provider.js';
+export type {
+    LogsOptions,
+    LogsResult,
+    SnapshotOptions,
+    SnapshotResult,
+    SnapshotCategory,
+    DiagnosticsAPI,
+} from './types.js';
diff --git a/packages/providers/provider-diagnostics/src/provider.ts b/packages/providers/provider-diagnostics/src/provider.ts
new file mode 100644
index 0000000..2442cd7
--- /dev/null
+++ b/packages/providers/provider-diagnostics/src/provider.ts
@@ -0,0 +1,197 @@
+/**
+ * @mset/provider-diagnostics - Provider Implementation
+ * 
+ * Provides logs() and snapshot() operations for fluent chain composition.
+ * 
+ * @example
+ * import { DiagnosticsProvider } from '@mset/provider-diagnostics';
+ * 
+ * await mset().ssh('host')
+ *     .use(DiagnosticsProvider)
+ *     .logs({ lines: 50 });
+ */
+
+import type { ChainExecutor, ChainProviderFactory } from '@mset/client-fluent';
+import type {
+    LogsOptions,
+    LogsResult,
+    SnapshotOptions,
+    SnapshotResult,
+    SnapshotCategory,
+    DiagnosticsAPI
+} from './types.js';
+
+/**
+ * Convert shorthand time format to journalctl's --since format
+ */
+function convertSinceToJournalctl(since: string): string {
+    // Check for shorthand format: 5m, 1h, 2d
+    const match = since.match(/^(\d+)([mhd])$/);
+    if (match) {
+        const value = parseInt(match[1], 10);
+        const unit = match[2];
+        switch (unit) {
+            case 'm':
+                return `${value} minutes ago`;
+            case 'h':
+                return `${value} hours ago`;
+            case 'd':
+                return `${value} days ago`;
+        }
+    }
+    // Assume ISO format or journalctl-compatible format
+    return since;
+}
+
+/**
+ * Create the DiagnosticsProvider attached to a chain executor.
+ */
+function createDiagnosticsAPI(chain: ChainExecutor): DiagnosticsAPI {
+    return {
+        /**
+         * Retrieve logs from the remote system.
+         */
+        async logs(options: LogsOptions = {}): Promise<LogsResult> {
+            const source = options.source || 'journalctl';
+            const lines = options.lines ?? 100;
+            const target = chain.getHost();
+
+            let command: string;
+
+            if (source === 'dmesg') {
+                // dmesg for kernel logs
+                const parts = ['dmesg', '--color=never'];
+                if (options.since) {
+                    parts.push('-T');
+                }
+                command = `${parts.join(' ')} | tail -n ${lines}`;
+            } else {
+                // journalctl for systemd logs
+                const parts = ['journalctl', '--no-pager', '-n', String(lines)];
+
+                // Add service filters
+                if (options.services && options.services.length > 0) {
+                    for (const service of options.services) {
+                        parts.push('-u', service);
+                    }
+                }
+
+                // Add time filter
+                if (options.since) {
+                    const sinceArg = convertSinceToJournalctl(options.since);
+                    parts.push('--since', sinceArg);
+                }
+
+                // Add priority filter
+                if (options.priority) {
+                    parts.push('-p', options.priority);
+                }
+
+                // Verbose output
+                if (options.verbose) {
+                    parts.push('--output=verbose');
+                }
+
+                command = parts.join(' ');
+            }
+
+            const result = await chain.exec(command);
+            const content = result.stdout;
+            const linesArray = content.split('\n').filter(line => line.trim() !== '');
+
+            return {
+                content,
+                lines: linesArray,
+                lineCount: linesArray.length,
+                source,
+                host: target,
+            };
+        },
+
+        /**
+         * Capture a diagnostic snapshot of system state.
+         */
+        async snapshot(options: SnapshotOptions = {}): Promise<SnapshotResult> {
+            const target = chain.getHost();
+            const categories: SnapshotCategory[] = options.include ||
+                ['dmesg', 'journalctl', 'df', 'free', 'ps'];
+            const logLines = options.logLines ?? 50;
+
+            const data: Partial<Record<SnapshotCategory, string>> = {};
+            const summaryParts: string[] = [];
+
+            // Commands for each category
+            const categoryCommands: Record<SnapshotCategory, string> = {
+                dmesg: `dmesg --color=never | tail -n ${logLines}`,
+                journalctl: options.services && options.services.length > 0
+                    ? `journalctl --no-pager -n ${logLines} ${options.services.map(s => `-u ${s}`).join(' ')}`
+                    : `journalctl --no-pager -n ${logLines}`,
+                df: 'df -h',
+                free: 'free -h',
+                ps: 'ps aux --sort=-%mem | head -n 20',
+                network: 'ip addr 2>/dev/null; echo "---"; ss -tuln 2>/dev/null || netstat -tuln',
+                uptime: 'uptime; cat /proc/loadavg 2>/dev/null || true',
+                env: 'env | sort',
+            };
+
+            // Capture each category
+            for (const category of categories) {
+                try {
+                    const result = await chain.exec(categoryCommands[category]);
+                    if (result.exitCode === 0) {
+                        data[category] = result.stdout;
+                        summaryParts.push(`=== ${category.toUpperCase()} ===\n${result.stdout}`);
+                    } else {
+                        data[category] = `[failed: exit ${result.exitCode}]`;
+                        summaryParts.push(`=== ${category.toUpperCase()} (failed) ===`);
+                    }
+                } catch (err) {
+                    data[category] = `[error: ${err}]`;
+                    summaryParts.push(`=== ${category.toUpperCase()} (error) ===`);
+                }
+            }
+
+            return {
+                host: target,
+                timestamp: new Date(),
+                data,
+                summary: summaryParts.join('\n\n'),
+            };
+        },
+    };
+}
+
+/**
+ * API shape for type checking (methods available on provider)
+ */
+const apiShape: DiagnosticsAPI = {
+    logs: async () => ({ content: '', lines: [], lineCount: 0, source: 'journalctl', host: '' }),
+    snapshot: async () => ({ host: '', timestamp: new Date(), data: {}, summary: '' }),
+};
+
+/**
+ * DiagnosticsProvider factory for fluent chain composition.
+ * 
+ * Provides logs() and snapshot() methods when used with chain.use().
+ * 
+ * @example
+ * await mset().ssh('host')
+ *     .use(DiagnosticsProvider)
+ *     .logs({ lines: 50 });
+ */
+export const DiagnosticsProvider: ChainProviderFactory<DiagnosticsAPI> = {
+    name: 'DiagnosticsProvider',
+
+    getAPIShape(): DiagnosticsAPI {
+        return apiShape;
+    },
+
+    attach(ctx) {
+        // For standalone usage without chain - limited functionality
+        throw new Error('DiagnosticsProvider requires chain context. Use with chain.use(DiagnosticsProvider)');
+    },
+
+    attachToChain(chain: ChainExecutor): DiagnosticsAPI {
+        return createDiagnosticsAPI(chain);
+    },
+};
diff --git a/packages/providers/provider-diagnostics/src/types.ts b/packages/providers/provider-diagnostics/src/types.ts
new file mode 100644
index 0000000..63e2794
--- /dev/null
+++ b/packages/providers/provider-diagnostics/src/types.ts
@@ -0,0 +1,88 @@
+/**
+ * @mset/provider-diagnostics - Types
+ * 
+ * Types for logs and diagnostic snapshot operations.
+ */
+
+/**
+ * Options for logs() - remote log retrieval
+ */
+export interface LogsOptions {
+    /** Services to filter (for journalctl) */
+    services?: string[];
+    /** Time filter: '5m', '1h', '2d', or ISO timestamp */
+    since?: string;
+    /** Number of lines to retrieve (default: 100) */
+    lines?: number;
+    /** Log source: 'journalctl' or 'dmesg' */
+    source?: 'journalctl' | 'dmesg';
+    /** Priority filter for journalctl */
+    priority?: 'emerg' | 'alert' | 'crit' | 'err' | 'warning' | 'notice' | 'info' | 'debug';
+    /** Verbose output mode */
+    verbose?: boolean;
+}
+
+/**
+ * Result from logs() - retrieved log content
+ */
+export interface LogsResult {
+    /** Raw log content */
+    content: string;
+    /** Lines as array */
+    lines: string[];
+    /** Number of lines */
+    lineCount: number;
+    /** Source used */
+    source: 'journalctl' | 'dmesg';
+    /** Target host */
+    host: string;
+}
+
+/**
+ * Categories of data to include in diagnostic snapshot
+ */
+export type SnapshotCategory =
+    | 'dmesg'
+    | 'journalctl'
+    | 'df'
+    | 'free'
+    | 'ps'
+    | 'network'
+    | 'uptime'
+    | 'env';
+
+/**
+ * Options for diagnosticSnapshot() - system state capture
+ */
+export interface SnapshotOptions {
+    /** Categories to include (default: dmesg, journalctl, df, free, ps) */
+    include?: SnapshotCategory[];
+    /** Services for journalctl filter */
+    services?: string[];
+    /** Number of log lines per category (default: 50) */
+    logLines?: number;
+}
+
+/**
+ * Result from diagnosticSnapshot() - captured system state
+ */
+export interface SnapshotResult {
+    /** Target host */
+    host: string;
+    /** When snapshot was taken */
+    timestamp: Date;
+    /** Captured data by category */
+    data: Partial<Record<SnapshotCategory, string>>;
+    /** Combined summary text */
+    summary: string;
+}
+
+/**
+ * API interface for DiagnosticsProvider
+ */
+export interface DiagnosticsAPI {
+    /** Retrieve logs from the remote system */
+    logs(options?: LogsOptions): Promise<LogsResult>;
+    /** Capture a diagnostic snapshot of system state */
+    snapshot(options?: SnapshotOptions): Promise<SnapshotResult>;
+}
diff --git a/packages/providers/provider-diagnostics/tsconfig.json b/packages/providers/provider-diagnostics/tsconfig.json
new file mode 100644
index 0000000..9bc44b8
--- /dev/null
+++ b/packages/providers/provider-diagnostics/tsconfig.json
@@ -0,0 +1,15 @@
+{
+    "extends": "../../../tsconfig.json",
+    "compilerOptions": {
+        "rootDir": "src",
+        "outDir": "dist"
+    },
+    "include": [
+        "src/**/*.ts"
+    ],
+    "exclude": [
+        "node_modules",
+        "dist",
+        "tests"
+    ]
+}
\ No newline at end of file
diff --git a/packages/providers/provider-system/package.json b/packages/providers/provider-system/package.json
new file mode 100644
index 0000000..057123f
--- /dev/null
+++ b/packages/providers/provider-system/package.json
@@ -0,0 +1,33 @@
+{
+    "name": "@mset/provider-system",
+    "version": "0.1.0",
+    "description": "System provider - command checks, reboot, service management",
+    "type": "module",
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "exports": {
+        ".": {
+            "types": "./dist/index.d.ts",
+            "import": "./dist/index.js"
+        }
+    },
+    "files": [
+        "dist"
+    ],
+    "scripts": {
+        "build": "tsc",
+        "test": "vitest run",
+        "clean": "rm -rf dist"
+    },
+    "license": "MIT",
+    "dependencies": {
+        "@mset/grants": "workspace:*",
+        "@mset/contrib": "workspace:*",
+        "@mset/context": "workspace:*",
+        "@mset/client-fluent": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
```

</details>

---

### Commit: `fe7ce56`

**Message**: feat(client): wire pty option through fluent API to executor chain

```
Author: Shadow Runner
Date: Wed Dec 31 22:54:20 2025 -0700

feat(client): wire pty option through fluent API to executor chain

Completes PTY support by wiring the option from user API to SSH command:

- Added pty to ExecutorOptions (packages/core/executor/src/types.ts)
- Updated realExecutor to pass pty to buildChainCommand (executor.ts)
- Wired execOptions through exec() → executeWithMode() → ExecutorOptions
- Updated k3s-step3-bootstrap.ts to use { pty: true }

Flow: ExecOptions.pty → exec() → executeWithMode() → ExecutorOptions.pty
      → buildChainCommand({ pty }) → SSH command with '-t -t'

Testing showed PTY transport works (script reaches Step 3). Community
script still fails due to additional non-interactive requirements beyond
PTY (script-specific bypass needed). This validates the PTY architecture.


 examples/k3s-step3-bootstrap.ts                    |  4 ++--
 packages/client/client-fluent/src/chain-builder.ts |  9 ++++++---
 packages/core/executor/src/real/executor.ts        |  6 +++++-
 packages/core/executor/src/types.ts                | 17 +++++++++++++++++
 4 files changed, 30 insertions(+), 6 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step3-bootstrap.ts b/examples/k3s-step3-bootstrap.ts
index b5a0e45..322257a 100644
--- a/examples/k3s-step3-bootstrap.ts
+++ b/examples/k3s-step3-bootstrap.ts
@@ -151,7 +151,7 @@ async function main() {
             .vault()
             .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
             .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-            .execStream(command)) {
+            .execStream(command, { pty: true })) {
 
             if (chunk.type === 'stdout') {
                 process.stdout.write(chunk.data ?? '');
@@ -169,7 +169,7 @@ async function main() {
             .vault()
             .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
             .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-            .exec(command);
+            .exec(command, { pty: true });
 
         console.log(`Exit code: ${result.exitCode}`);
         if (result.stdout) {
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index 3e90522..fcad99a 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -640,7 +640,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * - If all steps have the same mode, executes as single unit (no overhead)
      * - If steps have different modes, executes segments appropriately
      */
-    exec(command: string): ExecThenable {
+    exec(command: string, execOptions?: ExecOptions): ExecThenable {
         this.recordTrace('exec', 'run', [command]);
 
         const chain = [...this.steps];
@@ -665,7 +665,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
             if (allSameMode) {
                 // Fast path: all steps have same mode, execute as single unit
-                return this.executeWithMode(command, chain, effectiveMode, target, options, secrets, traceRecords);
+                return this.executeWithMode(command, chain, effectiveMode, target, options, secrets, traceRecords, execOptions);
             }
 
             // Segmented execution: find first 'mock' step boundary
@@ -816,7 +816,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         target: string,
         options: MsetOptions,
         secrets: Map<string, string>,
-        traceRecords: MsetTraceRecord[] = []
+        traceRecords: MsetTraceRecord[] = [],
+        userExecOptions?: ExecOptions
     ): Promise<ChainExecResult> {
         const topologyPath = buildHopsFromChain(chain);
         const trace = options.trace ? [...traceRecords] : undefined;
@@ -827,6 +828,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             timeoutMs: 30000,
             secrets,
             topologyPath,
+            // Pass PTY option through to executor for interactive script support
+            pty: userExecOptions?.pty,
         };
 
         // Wrap execution with error enrichment for better diagnostics
diff --git a/packages/core/executor/src/real/executor.ts b/packages/core/executor/src/real/executor.ts
index eb12d1f..e264ce7 100644
--- a/packages/core/executor/src/real/executor.ts
+++ b/packages/core/executor/src/real/executor.ts
@@ -68,7 +68,11 @@ export class RealExecutor implements IExecutor {
                 // Inject keys and build nested command
                 // Prefer secretResolver if available, fall back to secrets Map
                 const executeWithKeys = async (modifiedChain: ChainStep[]) => {
-                    const cmd = this.keyManager.buildChainCommand(modifiedChain, command);
+                    const cmd = this.keyManager.buildChainCommand(
+                        modifiedChain,
+                        command,
+                        options?.pty ? { pty: options.pty } : undefined
+                    );
 
                     const output = await this.runShellCommand(cmd, options);
                     return {
diff --git a/packages/core/executor/src/types.ts b/packages/core/executor/src/types.ts
index f946536..345c3a9 100644
--- a/packages/core/executor/src/types.ts
+++ b/packages/core/executor/src/types.ts
@@ -241,5 +241,22 @@ export interface ExecutorOptions {
         }>;
         totalCost: number;
     };
+
+    /**
+     * Allocate a pseudo-terminal (PTY) for interactive scripts.
+     * 
+     * When enabled:
+     * - SSH uses `-t -t` to force PTY allocation
+     * - stdout and stderr are merged (PTY limitation)
+     * - Scripts using whiptail/dialog/ncurses will work
+     * 
+     * Can be a boolean (true = use defaults) or full PtyOptions object.
+     */
+    pty?: boolean | {
+        enabled: boolean;
+        term?: string;
+        cols?: number;
+        rows?: number;
+    };
 }
 
```

</details>

---

### Commit: `2add150`

**Message**: test(examples): add multi-hop SSH test for proxmox-3/4

```
Author: Shadow Runner
Date: Wed Dec 31 20:02:48 2025 -0700

test(examples): add multi-hop SSH test for proxmox-3/4

docs(research): add DX friction points from debugging session

- Test script verifies connectivity via jump box
- Documented 5 DX friction points discovered during debugging
- Recommendations for better error messages and vault resolution


 docs/research/16-dx-friction-debugging-session.md | 64 +++++++++++++++++
 examples/test-proxmox-3-4.ts                      | 88 +++++++++++++++++++++++
 2 files changed, 152 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/16-dx-friction-debugging-session.md b/docs/research/16-dx-friction-debugging-session.md
new file mode 100644
index 0000000..ffefa63
--- /dev/null
+++ b/docs/research/16-dx-friction-debugging-session.md
@@ -0,0 +1,64 @@
+# DX Friction Points - Debugging Session 2025-12-31
+
+Friction points discovered while testing multi-hop SSH to proxmox-3/4.
+
+## 1. Silent Vault Resolution Failure
+
+**Problem**: When `mset().vault()` uses wrong `projectRoot` (e.g., cwd = examples/), the vault appears to load but contains no secrets. Error only surfaces at `getSecret()` time with generic message.
+
+**Current Error**: `Secret 'X' not found in vault. Tip: Check that the secret exists in your vault file`
+
+**Better Error Would Be**:
+```
+Secret 'FLEET_SSH_PRIVATE_KEY' not found.
+Vault loaded from: /path/to/examples/secrets.enc.json (0 keys)
+Did you mean to use projectRoot? Try: mset({ projectRoot: '/path/to/project' })
+Available keys in /path/to/project/secrets.enc.json: [22 keys]
+```
+
+## 2. SSH Hostname Resolution Buried in stderr
+
+**Problem**: DNS failure (`Could not resolve hostname proxmox-1`) returns as exitCode=1 with error in stderr, not surfaced as thrown error.
+
+**DX Issue**: Agent had to dump full result JSON to see the actual error message buried in stderr.
+
+**Better Behavior**: Executor should detect SSH-specific failures and throw `AgentDiagnosticError` with:
+- Clear message: "SSH connection to 'server-1' failed: hostname not resolvable"
+- Suggestion: "Use FQDN (e.g., server-1.homelab.example) or check DNS"
+- Context: Host looked up, error type
+
+## 3. projectRoot Defaulting to cwd
+
+**Problem**: `mset().vault()` defaults `projectRoot` to `process.cwd()`, which breaks when running from subdirectories.
+
+**Better Default**: Look for `secrets.enc.json` by walking up directory tree, similar to how Git finds `.git`.
+
+## 4. Multi-hop Secret Resolution Confusion
+
+**Problem**: The error "SSH Key Secret 'X' not found in resolved secrets" doesn't indicate whether:
+- The secret doesn't exist in vault
+- The secret exists but wasn't resolved before execution
+- The secret was resolved but not passed to executor
+
+**Better Error Would Include**:
+- Vault key count
+- List of secrets that WERE resolved
+- Which step in the chain needs the secret
+
+## 5. Empty stdout/stderr with exitCode 1
+
+**Problem**: fluent API returns empty strings when SSH debug output goes to stderr but is truncated or filtered.
+
+**Better Behavior**: Always preserve full stderr for debugging.
+
+---
+
+## Recommendations
+
+| Priority | Fix | Effort |
+|----------|-----|--------|
+| P1 | Detect SSH hostname errors and throw rich error | Low |
+| P1 | Include vault path and key count in secret errors | Low |
+| P2 | Walk up directory tree to find vault | Medium |
+| P2 | Add `{ verbose: true }` option that logs resolution chain | Low |
+| P3 | Preflight validation for secrets before execution | Medium |
diff --git a/examples/test-proxmox-3-4.ts b/examples/test-proxmox-3-4.ts
new file mode 100644
index 0000000..1abe441
--- /dev/null
+++ b/examples/test-proxmox-3-4.ts
@@ -0,0 +1,88 @@
+/**
+ * Test using actual hostnames from vault
+ */
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'path';
+import { fileURLToPath } from 'url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('=== Testing with Vault Hostnames ===\n');
+
+    // First get hostnames from vault
+    const vault = new VaultSecretProvider({ projectRoot });
+    const host1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const host3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const host4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    console.log('Hosts from vault:');
+    console.log('  PROXMOX_HOST_1:', host1);
+    console.log('  PROXMOX_HOST_3:', host3);
+    console.log('  PROXMOX_HOST_4:', host4);
+    console.log('');
+
+    if (!host1) {
+        console.log('❌ PROXMOX_HOST_1 not found in vault');
+        return;
+    }
+
+    // Test single hop to proxmox-1
+    console.log('[Test 1] Single hop to', host1);
+    try {
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('hostname');
+
+        console.log('   stdout:', result.stdout.trim() || '(empty)');
+        console.log('   exitCode:', result.exitCode);
+        if (result.stderr) console.log('   stderr:', result.stderr.trim());
+    } catch (error) {
+        console.log('   ❌ Error:', (error as Error).message);
+    }
+
+    // Test multi-hop if we have host3
+    if (host3) {
+        console.log('');
+        console.log('[Test 2] Multi-hop to', host3, 'via', host1);
+        try {
+            const result = await mset({ projectRoot })
+                .vault()
+                .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(host3, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec('hostname && pct list');
+
+            console.log('   stdout:', result.stdout.trim() || '(empty)');
+            console.log('   exitCode:', result.exitCode);
+            if (result.stderr) console.log('   stderr:', result.stderr.trim());
+        } catch (error) {
+            console.log('   ❌ Error:', (error as Error).message);
+        }
+    }
+
+    // Test multi-hop if we have host4
+    if (host4) {
+        console.log('');
+        console.log('[Test 3] Multi-hop to', host4, 'via', host1);
+        try {
+            const result = await mset({ projectRoot })
+                .vault()
+                .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(host4, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec('hostname && pct list');
+
+            console.log('   stdout:', result.stdout.trim() || '(empty)');
+            console.log('   exitCode:', result.exitCode);
+            if (result.stderr) console.log('   stderr:', result.stderr.trim());
+        } catch (error) {
+            console.log('   ❌ Error:', (error as Error).message);
+        }
+    }
+
+    console.log('\n=== Test Complete ===');
+}
+
+main().catch(console.error);
```

</details>

---

### Commit: `e1c10ea`

**Message**: feat: unify fluent API - migrate from FluentContext to mset() chain builder

```
Author: Shadow Runner
Date: Tue Dec 30 16:48:04 2025 -0700

feat: unify fluent API - migrate from FluentContext to mset() chain builder

BREAKING CHANGE: FluentContext removed in favor of mset() chain builder

## Removed
- FluentContext class and createFluentContext()
- FluentSshConnection class
- FluentTraceRecord type
- fluent-context.ts and fluent.test.ts
- examples/test-fluent-fs.ts (outdated)

## Added to mset()
- MsetTraceRecord type for trace recording
- Trace recording in vault, ssh, pct, docker, exec operations
- trace field in ChainContext and ChainExecResult

## Updated
- unwrap() now works with mset() traces (ChainExecResult/ChainContext)
- @mset/client exports mset() and unwrap() instead of FluentContext
- docs/architecture/package-reference.md updated

## Migration
Before:
  const ctx = createFluentContext({ trace: true });
  const conn = await ctx.ssh('gateway');
  await conn.exec('uptime');

After:
  const result = await mset({ trace: true })
    .vault()
    .ssh('gateway', { keySecret: 'SSH_KEY' })
    .exec('uptime');

Build: 42 packages | Tests: 82 passing


 docs/architecture/package-reference.md             |   6 +-
 examples/test-fluent-fs.ts                         | 129 ----------
 packages/client/client-fluent/src/chain-builder.ts |  91 ++++++--
 .../client/client-fluent/src/fluent-context.ts     | 260 ---------------------
 packages/client/client-fluent/src/index.ts         |  26 +--
 packages/client/client-fluent/src/unwrap.ts        | 241 ++++++++-----------
 packages/client/client-fluent/tests/fluent.test.ts |  90 -------
 packages/client/client/src/index.ts                |   3 +-
 8 files changed, 194 insertions(+), 652 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/architecture/package-reference.md b/docs/architecture/package-reference.md
index 162b983..d26fc8b 100644
--- a/docs/architecture/package-reference.md
+++ b/docs/architecture/package-reference.md
@@ -74,8 +74,10 @@ Layer 4: Experience     → @mset/client, @mset/client-fluent
 
 ### @mset/client-fluent
 ```typescript
-// FluentContext: createFluentContext(), ssh(), exec(), authorize()
-// Unwrap: unwrap() generates explicit code from trace
+// Chain builder: mset().vault().ssh('host').pct(100).docker('x').exec('cmd')
+// Options: MsetOptions { mock?, trace?, vaultPath?, projectRoot? }
+// Results: ChainExecResult { stdout, stderr, exitCode, chain, host, trace? }
+// Unwrap: unwrap(result) generates explicit code from trace
 ```
 
 ## Chain Step Types
diff --git a/examples/test-fluent-fs.ts b/examples/test-fluent-fs.ts
deleted file mode 100644
index 8c0eaff..0000000
--- a/examples/test-fluent-fs.ts
+++ /dev/null
@@ -1,129 +0,0 @@
-/**
- * Example: Test Fluent Remote FS API
- * 
- * This example demonstrates the new fluent API for remote file operations:
- * ctx.node('lxc-100').fs().write('/path', 'content')
- * 
- * Run with: pnpm -C examples test-fluent-fs
- */
-
-import 'dotenv/config';
-import * as path from 'path';
-import { fileURLToPath } from 'url';
-import {
-    createFluentContext,
-    realExecutor,
-    withTopology,
-    withProdCommands,
-    capGrant,
-    setupDefaults
-} from '@mset/client';
-import { VaultSecretProvider, createSecretChain } from '@mset/secrets';
-import { createTopologyGraph } from '@mset/topology';
-import { TopologyExtension } from '@mset/context/topology';
-
-const __filename = fileURLToPath(import.meta.url);
-const __dirname = path.dirname(__filename);
-const projectRoot = path.resolve(__dirname, '..');
-
-async function main() {
-    console.log('🔐 Initializing Vault...');
-    const vault = new VaultSecretProvider({ projectRoot, verbose: false });
-    const secrets = createSecretChain([vault]);
-
-    // Resolve all secrets into a Map for the executor
-    const allSecrets = new Map<string, string>();
-    for (const key of vault.listKeys()) {
-        const res = await secrets.resolve(key);
-        if (res) allSecrets.set(key, res.value);
-    }
-
-    console.log('\n🌐 Initializing Topology...');
-    const graph = createTopologyGraph();
-
-    // Define topology: local -> proxmox-1 -> lxc-100 (Docker Host)
-    graph.addNode({ id: 'local', type: 'local', name: 'Antigravity' });
-    graph.addNode({ id: 'server-1', type: 'host', name: 'Proxmox Jump Box' });
-    graph.addNode({ id: 'lxc-100', type: 'lxc', name: 'Docker Host LXC' });
-
-    graph.addEdge({
-        from: 'local',
-        to: 'server-1',
-        method: 'ssh',
-        params: {
-            host: process.env.PROXMOX_1_HOST || 'server-1.homelab.example',
-            user: process.env.PROXMOX_1_USER || 'root',
-            keySecret: 'PROXMOX_KEY_PROXMOX_1'
-        }
-    });
-
-    graph.addEdge({
-        from: 'server-1',
-        to: 'lxc-100',
-        method: 'lxc',
-        params: { container: '100', runtime: 'proxmox' }
-    });
-
-    console.log('\n⚙️ Initializing Fluent Context...');
-    // Create fluent context with real executor and topology
-    const baseCtx = createFluentContext();
-
-    // Extend with topology support
-    baseCtx.context.extend(new TopologyExtension(graph));
-
-    // Extend with topology and prod commands
-    const executor = withProdCommands(withTopology(realExecutor, { graph, verbose: true }), { verbose: true });
-
-    // We need to register the executor so getExecutor(ctx) works
-    // In a real app, this would be handled by the client bootstrap
-    const { registerExecutor } = await import('@mset/executor');
-    registerExecutor(executor);
-
-    // Authorize for execution
-    const ctx = await baseCtx.authorize();
-
-    const targetNode = 'lxc-100';
-    const targetPath = '/tmp/mset-fluent-test.txt';
-    const testContent = `Hello from MSET Fluent API!\nDeployed at: ${new Date().toISOString()}`;
-
-    console.log(`\n🚀 Deploying to ${targetNode}:${targetPath} using fluent API...`);
-
-    try {
-        // THE MAGIC LINE:
-        const remoteFs = (await ctx.node(targetNode)).fs();
-
-        console.log('   Writing file...');
-        await remoteFs.write(targetPath, testContent);
-        console.log('   ✅ Write successful');
-
-        console.log('   Reading back...');
-        const content = await remoteFs.read(targetPath);
-        console.log('   ✅ Read successful');
-        console.log('\n📄 File Content:');
-        console.log('-------------------');
-        console.log(content);
-        console.log('-------------------');
-
-        console.log('\n🚀 Verifying with ls...');
-        const files = await remoteFs.readdir('/tmp');
-        if (files.includes('mset-fluent-test.txt')) {
-            console.log('   ✅ File found in directory listing');
-        } else {
-            console.log('   ❌ File NOT found in directory listing');
-        }
-
-        // Cleanup
-        console.log('\n🧹 Cleaning up...');
-        await remoteFs.rm(targetPath);
-        console.log('   ✅ Cleanup complete');
-
-    } catch (error) {
-        console.error('\n❌ Fluent FS operation failed:');
-        console.error(error);
-        process.exit(1);
-    }
-
-    console.log('\n🎉 Fluent Remote FS Verification Complete!');
-}
-
-main().catch(console.error);
diff --git a/packages/client/client-fluent/src/chain-builder.ts b/packages/client/client-fluent/src/chain-builder.ts
index b6b8deb..756c134 100644
--- a/packages/client/client-fluent/src/chain-builder.ts
+++ b/packages/client/client-fluent/src/chain-builder.ts
@@ -34,7 +34,7 @@ export interface StepModeOptions {
 export interface MsetOptions {
     /** Enable mock mode for testing */
     mock?: boolean;
-    /** Enable trace recording */
+    /** Enable trace recording for unwrap() code generation */
     trace?: boolean;
     /** Path to vault file (optional, can also use .vault() method) */
     vaultPath?: string;
@@ -42,6 +42,23 @@ export interface MsetOptions {
     projectRoot?: string;
 }
 
+/**
+ * Trace record for unwrap() code generation.
+ * Records operations performed on the chain builder.
+ */
+export interface MsetTraceRecord {
+    /** Full operation name (e.g., 'vault.load', 'ssh.connect') */
+    readonly operation: string;
+    /** Provider or component name */
+    readonly providerName: string;
+    /** Method name called */
+    readonly method: string;
+    /** Arguments passed to the method */
+    readonly args: unknown[];
+    /** Timestamp when operation was recorded */
+    readonly timestamp: number;
+}
+
 /**
  * Result of executing a command through the chain
  */
@@ -56,6 +73,8 @@ export interface ChainExecResult {
     chain: ChainStep[];
     /** Host where command ran */
     host: string;
+    /** Trace records if tracing was enabled */
+    trace?: readonly MsetTraceRecord[];
 }
 
 /**
@@ -68,6 +87,8 @@ export interface ChainContext {
     mock: boolean;
     /** Loaded secrets (keys only, values are private) */
     secretKeys: string[];
+    /** Trace records if tracing was enabled */
+    trace?: readonly MsetTraceRecord[];
 }
 
 /**
@@ -253,17 +274,36 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     private secretChain: ISecretProviderChain | null = null;
     /** Current execution mode for cascade logic */
     private readonly currentMode: ExecutionMode;
+    /** Trace records for unwrap() code generation */
+    private readonly traceRecords: MsetTraceRecord[];
 
     constructor(
         steps: ChainStep[] = [],
         options: MsetOptions = {},
         secrets: Map<string, string> = new Map(),
-        currentMode: ExecutionMode = 'inherit'
+        currentMode: ExecutionMode = 'inherit',
+        traceRecords: MsetTraceRecord[] = []
     ) {
         this.steps = steps;
         this.options = options;
         this.secrets = secrets;
         this.currentMode = currentMode;
+        this.traceRecords = traceRecords;
+    }
+
+    /**
+     * Record a trace entry if tracing is enabled.
+     */
+    private recordTrace(providerName: string, method: string, args: unknown[]): void {
+        if (this.options.trace) {
+            this.traceRecords.push({
+                operation: `${providerName}.${method}`,
+                providerName,
+                method,
+                args,
+                timestamp: Date.now(),
+            });
+        }
     }
 
     /**
@@ -287,7 +327,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Create a new builder with a different mode (for promotion methods)
      */
     private withMode(mode: ExecutionMode): FluentChainBuilder {
-        const builder = new FluentChainBuilder([...this.steps], this.options, this.secrets, mode);
+        const builder = new FluentChainBuilder([...this.steps], this.options, this.secrets, mode, this.traceRecords);
         builder.secretChain = this.secretChain;
         return builder;
     }
@@ -324,6 +364,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             chain: [...this.steps],
             mock: this.options.mock ?? false,
             secretKeys: Array.from(this.secrets.keys()),
+            trace: this.options.trace ? [...this.traceRecords] : undefined,
         };
         return Promise.resolve(context).then(onfulfilled, onrejected);
     }
@@ -332,6 +373,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Load secrets from a vault file
      */
     vault(vaultPath?: string): VaultChainBuilder {
+        this.recordTrace('vault', 'load', [vaultPath || this.options.vaultPath || 'secrets.enc.json']);
+
         const projectRoot = this.options.projectRoot || process.cwd();
         const resolvedPath = vaultPath || this.options.vaultPath;
 
@@ -352,7 +395,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
         this.secretChain = createSecretChain([vault]);
 
-        const builder = new FluentChainBuilder([...this.steps], this.options, newSecrets, this.currentMode);
+        const builder = new FluentChainBuilder([...this.steps], this.options, newSecrets, this.currentMode, this.traceRecords);
         builder.secretChain = this.secretChain;
         return builder as VaultChainBuilder;
     }
@@ -362,6 +405,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * @throws Error if key not found in vault
      */
     async getSecret<K extends string>(key: K): Promise<string> {
+        this.recordTrace('vault', 'getSecret', [key]);
+
         const value = this.secrets.get(key);
         if (value === undefined) {
             const availableKeys = Array.from(this.secrets.keys());
@@ -378,6 +423,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Connect to a remote host via SSH
      */
     ssh(host: string, options?: SshOptions): SshChainBuilder {
+        this.recordTrace('ssh', 'connect', [host, options]);
+
         const user = options?.user || 'root';
         const stepMode = this.resolveMode(options?.mode);
         const step: SshStep = {
@@ -385,7 +432,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             target: host,
             options: { host, user, keySecret: options?.keySecret, mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode, this.traceRecords);
         builder.secretChain = this.secretChain;
         return builder;
     }
@@ -394,13 +441,15 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Enter an LXC container via pct exec
      */
     pct(vmid: number, options?: LxcOptions): LxcChainBuilder {
+        this.recordTrace('lxc', 'pct', [vmid, options]);
+
         const stepMode = this.resolveMode(options?.mode);
         const step: LxcStep = {
             type: 'lxc',
             target: `lxc-${vmid}`,
             options: { container: String(vmid), mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode, this.traceRecords);
         builder.secretChain = this.secretChain;
         return builder;
     }
@@ -409,6 +458,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * Enter a Docker container
      */
     docker(container: string, options?: DockerOptions): DockerChainBuilder {
+        this.recordTrace('docker', 'enter', [container, options]);
+
         const runtime = options?.runtime ?? 'docker';
         const stepMode = this.resolveMode(options?.mode);
         const step: DockerStep = {
@@ -416,7 +467,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             target: container,
             options: { container, runtime, mode: stepMode },
         };
-        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets, stepMode, this.traceRecords);
         builder.secretChain = this.secretChain;
         return builder;
     }
@@ -429,10 +480,13 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
      * - If steps have different modes, executes segments appropriately
      */
     exec(command: string): ExecThenable {
+        this.recordTrace('exec', 'run', [command]);
+
         const chain = [...this.steps];
         const options = this.options;
         const secrets = this.secrets;
         const fallbackMode = this.resolveMode();
+        const traceRecords = this.traceRecords;
 
         // Return a thenable that executes the command
         const execPromise = (async (): Promise<ChainExecResult> => {
@@ -447,7 +501,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
 
             if (allSameMode) {
                 // Fast path: all steps have same mode, execute as single unit
-                return this.executeWithMode(command, chain, effectiveMode, target, options, secrets);
+                return this.executeWithMode(command, chain, effectiveMode, target, options, secrets, traceRecords);
             }
 
             // Segmented execution: find first 'mock' step boundary
@@ -488,6 +542,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                                 exitCode: 1,
                                 chain,
                                 host: realTarget,
+                                trace: options.trace ? [...traceRecords] : undefined,
                             };
                         }
                     } catch (err) {
@@ -497,6 +552,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                             exitCode: 1,
                             chain,
                             host: realTarget,
+                            trace: options.trace ? [...traceRecords] : undefined,
                         };
                     }
                 }
@@ -509,13 +565,14 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                         exitCode: 0,
                         chain,
                         host: target,
+                        trace: options.trace ? [...traceRecords] : undefined,
                     };
                 }
             }
 
             // Default: use the effective mode of the last step
             const lastStepMode = stepModes[stepModes.length - 1] ?? fallbackMode;
-            return this.executeWithMode(command, chain, lastStepMode, target, options, secrets);
+            return this.executeWithMode(command, chain, lastStepMode, target, options, secrets, traceRecords);
         })();
 
         // Return a thenable wrapper
@@ -542,9 +599,11 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
         mode: ExecutionMode,
         target: string,
         options: MsetOptions,
-        secrets: Map<string, string>
+        secrets: Map<string, string>,
+        traceRecords: MsetTraceRecord[] = []
     ): Promise<ChainExecResult> {
         const graph = buildTopologyFromChain(chain, options);
+        const trace = options.trace ? [...traceRecords] : undefined;
 
         // Select executor based on mode
         switch (mode) {
@@ -555,20 +614,21 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                     exitCode: 0,
                     chain,
                     host: target,
+                    trace,
                 };
             case 'trace':
                 const traceExec = withTopology(traceExecutor, { graph, verbose: true });
                 const traceResult = await traceExec.execute(command, { target, timeoutMs: 30000, secrets });
-                return this.formatResult(traceResult, chain, target);
+                return this.formatResult(traceResult, chain, target, trace);
             case 'dryrun':
                 const dryRunExec = withTopology(dryRunExecutor, { graph, verbose: options.trace ?? false });
                 const dryRunResult = await dryRunExec.execute(command, { target, timeoutMs: 30000, secrets });
-                return this.formatResult(dryRunResult, chain, target);
+                return this.formatResult(dryRunResult, chain, target, trace);
             case 'real':
             default:
                 const realExec = withTopology(realExecutor, { graph, verbose: options.trace ?? false });
                 const realResult = await realExec.execute(command, { target, timeoutMs: 30000, secrets });
-                return this.formatResult(realResult, chain, target);
+                return this.formatResult(realResult, chain, target, trace);
         }
     }
 
@@ -578,7 +638,8 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
     private formatResult(
         result: { output?: string; error?: string },
         chain: ChainStep[],
-        host: string
+        host: string,
+        trace?: readonly MsetTraceRecord[]
     ): ChainExecResult {
         if (result.error) {
             return {
@@ -587,6 +648,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
                 exitCode: 1,
                 chain,
                 host,
+                trace,
             };
         }
         return {
@@ -595,6 +657,7 @@ class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChai
             exitCode: 0,
             chain,
             host,
+            trace,
         };
     }
 }
diff --git a/packages/client/client-fluent/src/fluent-context.ts b/packages/client/client-fluent/src/fluent-context.ts
deleted file mode 100644
index 7d5d219..0000000
--- a/packages/client/client-fluent/src/fluent-context.ts
+++ /dev/null
@@ -1,260 +0,0 @@
-/**
- * @mset/client-fluent - Fluent Context Implementation
- * 
- * A DX-focused wrapper around IContext that provides chainable methods
- * for common infrastructure operations.
- */
-
-import type { IContext } from '@mset/context';
-import { createContext } from '@mset/context';
-import type { Grant } from '@mset/grants';
-import { capGrant } from '@mset/grants';
-import { SshProvider } from '@mset/provider-ssh';
-import type { SshConnection, SshAPI } from '@mset/provider-ssh';
-import { ShellProvider } from '@mset/provider-shell';
-import type { ShellAPI } from '@mset/provider-shell';
-import { FsProvider } from '@mset/provider-fs';
-import type { FsAPI } from '@mset/provider-fs';
-import type { ProviderRegistry } from '@mset/provider-registry';
-import type { IProvider } from '@mset/context';
-
-/**
- * Trace record for unwrap() code generation.
- * Records operations performed on the fluent context.
- */
-export interface FluentTraceRecord {
-    readonly operation: string;
-    readonly providerName: string;
-    readonly method: string;
-    readonly args: unknown[];
-    readonly timestamp: number;
-}
-
-/**
```

</details>

---

### Commit: `3a539b7`

**Message**: feat(client-fluent): Add vault integration to chain builder

```
Author: Shadow Runner
Date: Sun Dec 28 16:31:44 2025 -0700

feat(client-fluent): Add vault integration to chain builder

Phase 3: Vault Integration

New features:
- .vault(path?) method loads secrets from VaultSecretProvider
- SshOptions type with keySecret for specifying SSH key secret name
- Secrets propagate through entire chain for use during execution
- ChainContext includes secretKeys array for debugging

Changes:
- chain-builder.ts: Added VaultChainBuilder interface, vault() method,
  secrets Map storage, and secretChain propagation
- package.json: Added @mset/secrets dependency
- index.ts: Export VaultChainBuilder and SshOptions types
- chain-builder.test.ts: Added vault integration tests

Usage:
  await mset()
    .vault()
    .ssh('server-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' })
    .pct(100)
    .exec('hostname');


 packages/client-fluent/package.json                |   3 +-
 packages/client-fluent/src/chain-builder.ts        | 109 ++++++++++++++++++---
 packages/client-fluent/src/index.ts                |   2 +
 packages/client-fluent/tests/chain-builder.test.ts |  27 +++++
 4 files changed, 125 insertions(+), 16 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-fluent/package.json b/packages/client-fluent/package.json
index fb0acfc..4fd6a5b 100644
--- a/packages/client-fluent/package.json
+++ b/packages/client-fluent/package.json
@@ -35,7 +35,8 @@
         "@mset/provider-registry": "workspace:*",
         "@mset/provider-ssh": "workspace:*",
         "@mset/provider-shell": "workspace:*",
-        "@mset/exec-ssh": "workspace:*"
+        "@mset/exec-ssh": "workspace:*",
+        "@mset/secrets": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/client-fluent/src/chain-builder.ts b/packages/client-fluent/src/chain-builder.ts
index 4424c87..50187c3 100644
--- a/packages/client-fluent/src/chain-builder.ts
+++ b/packages/client-fluent/src/chain-builder.ts
@@ -6,13 +6,15 @@
  * 
  * @example
  * await mset()
- *   .ssh('server-1')
+ *   .vault()
+ *   .ssh('server-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' })
  *   .pct(100)
  *   .docker('caddy')
  *   .exec('cat /etc/caddy/Caddyfile');
  */
 
 import type { ChainStep, SshStep, LxcStep, DockerStep } from '@mset/exec-ssh';
+import { VaultSecretProvider, createSecretChain, type ISecretProviderChain } from '@mset/secrets';
 
 /**
  * Options for mset() entry point
@@ -22,6 +24,10 @@ export interface MsetOptions {
     mock?: boolean;
     /** Enable trace recording */
     trace?: boolean;
+    /** Path to vault file (optional, can also use .vault() method) */
+    vaultPath?: string;
+    /** Project root for vault resolution */
+    projectRoot?: string;
 }
 
 /**
@@ -48,6 +54,18 @@ export interface ChainContext {
     chain: ChainStep[];
     /** Whether in mock mode */
     mock: boolean;
+    /** Loaded secrets (keys only, values are private) */
+    secretKeys: string[];
+}
+
+/**
+ * SSH connection options
+ */
+export interface SshOptions {
+    /** SSH user (default: root) */
+    user?: string;
+    /** Secret key name for SSH private key */
+    keySecret?: string;
 }
 
 /**
@@ -88,12 +106,24 @@ export interface DockerChainBuilder extends ChainThenable<ChainContext> {
     exec(command: string): ChainThenable<ChainExecResult>;
 }
 
+/**
+ * Chain builder with vault configured
+ */
+export interface VaultChainBuilder extends ChainThenable<ChainContext> {
+    /** Connect to a remote host via SSH */
+    ssh(host: string, options?: SshOptions): SshChainBuilder;
+    /** Execute a command locally */
+    exec(command: string): ChainThenable<ChainExecResult>;
+}
+
 /**
  * Root chain builder from mset()
  */
 export interface RootChainBuilder extends ChainThenable<ChainContext> {
-    /** Connect to a remote host via SSH */
-    ssh(host: string, user?: string): SshChainBuilder;
+    /** Load secrets from a vault file */
+    vault(vaultPath?: string): VaultChainBuilder;
+    /** Connect to a remote host via SSH (vault not loaded, keySecret won't work) */
+    ssh(host: string, options?: SshOptions): SshChainBuilder;
     /** Execute a command locally */
     exec(command: string): ChainThenable<ChainExecResult>;
 }
@@ -101,13 +131,16 @@ export interface RootChainBuilder extends ChainThenable<ChainContext> {
 /**
  * Internal implementation of the chain builder
  */
-class FluentChainBuilder implements RootChainBuilder, SshChainBuilder, LxcChainBuilder, DockerChainBuilder {
+class FluentChainBuilder implements RootChainBuilder, VaultChainBuilder, SshChainBuilder, LxcChainBuilder, DockerChainBuilder {
     private readonly steps: ChainStep[];
     private readonly options: MsetOptions;
+    private readonly secrets: Map<string, string>;
+    private secretChain: ISecretProviderChain | null = null;
 
-    constructor(steps: ChainStep[] = [], options: MsetOptions = {}) {
+    constructor(steps: ChainStep[] = [], options: MsetOptions = {}, secrets: Map<string, string> = new Map()) {
         this.steps = steps;
         this.options = options;
+        this.secrets = secrets;
     }
 
     /**
@@ -120,20 +153,57 @@ class FluentChainBuilder implements RootChainBuilder, SshChainBuilder, LxcChainB
         const context: ChainContext = {
             chain: [...this.steps],
             mock: this.options.mock ?? false,
+            secretKeys: Array.from(this.secrets.keys()),
         };
         return Promise.resolve(context).then(onfulfilled, onrejected);
     }
 
+    /**
+     * Load secrets from a vault file
+     */
+    vault(vaultPath?: string): VaultChainBuilder {
+        const projectRoot = this.options.projectRoot || process.cwd();
+        const resolvedPath = vaultPath || this.options.vaultPath;
+
+        const vault = new VaultSecretProvider({
+            projectRoot,
+            vaultPath: resolvedPath,
+            verbose: this.options.trace,
+        });
+
+        // Load all secrets into the map
+        // VaultSecretProvider loads secrets eagerly on listKeys()
+        const newSecrets = new Map(this.secrets);
+        for (const key of vault.listKeys()) {
+            // Access internal secrets map (loaded by listKeys)
+            // eslint-disable-next-line @typescript-eslint/no-explicit-any
+            const internalSecrets = (vault as any).secrets as Map<string, string>;
+            const value = internalSecrets?.get(key);
+            if (value) {
+                newSecrets.set(key, value);
+            }
+        }
+
+        this.secretChain = createSecretChain([vault]);
+
+        const builder = new FluentChainBuilder([...this.steps], this.options, newSecrets);
+        builder.secretChain = this.secretChain;
+        return builder as VaultChainBuilder;
+    }
+
     /**
      * Connect to a remote host via SSH
      */
-    ssh(host: string, user: string = 'root'): SshChainBuilder {
+    ssh(host: string, options?: SshOptions): SshChainBuilder {
+        const user = options?.user || 'root';
         const step: SshStep = {
             type: 'ssh',
             target: host,
-            options: { host, user },
+            options: { host, user, keySecret: options?.keySecret },
         };
-        return new FluentChainBuilder([...this.steps, step], this.options);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets);
+        builder.secretChain = this.secretChain;
+        return builder;
     }
 
     /**
@@ -145,7 +215,9 @@ class FluentChainBuilder implements RootChainBuilder, SshChainBuilder, LxcChainB
             target: `lxc-${vmid}`,
             options: { container: String(vmid) },
         };
-        return new FluentChainBuilder([...this.steps, step], this.options);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets);
+        builder.secretChain = this.secretChain;
+        return builder;
     }
 
     /**
@@ -157,7 +229,9 @@ class FluentChainBuilder implements RootChainBuilder, SshChainBuilder, LxcChainB
             target: container,
             options: { container, runtime },
         };
-        return new FluentChainBuilder([...this.steps, step], this.options);
+        const builder = new FluentChainBuilder([...this.steps, step], this.options, this.secrets);
+        builder.secretChain = this.secretChain;
+        return builder;
     }
 
     /**
@@ -166,6 +240,7 @@ class FluentChainBuilder implements RootChainBuilder, SshChainBuilder, LxcChainB
     exec(command: string): ChainThenable<ChainExecResult> {
         const chain = [...this.steps];
         const options = this.options;
+        const secrets = this.secrets;
 
         // Return a thenable that executes the command
         const execPromise = (async (): Promise<ChainExecResult> => {
@@ -184,7 +259,9 @@ class FluentChainBuilder implements RootChainBuilder, SshChainBuilder, LxcChainB
             // For now, we'll throw an error if not in mock mode
             // Real implementation will use SshKeyManager and RealExecutor
             throw new Error(
-                'Real execution not yet implemented. Use mset({ mock: true }) for testing.'
+                `Real execution not yet implemented. Use mset({ mock: true }) for testing.\n` +
+                `Chain: ${JSON.stringify(chain, null, 2)}\n` +
+                `Secrets loaded: ${secrets.size}`
             );
         })();
 
@@ -217,15 +294,17 @@ class FluentChainBuilder implements RootChainBuilder, SshChainBuilder, LxcChainB
  * await mset().exec('echo hello');
  * 
  * @example
- * // SSH to a host
- * await mset({ mock: true })
- *   .ssh('gateway')
+ * // SSH to a host with vault
+ * await mset()
+ *   .vault()
+ *   .ssh('gateway', { keySecret: 'SSH_KEY' })
  *   .exec('uptime');
  * 
  * @example
  * // Multi-hop execution
  * await mset({ mock: true })
- *   .ssh('server-1')
+ *   .vault()
+ *   .ssh('server-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' })
  *   .pct(100)
  *   .docker('caddy')
  *   .exec('cat /etc/caddy/Caddyfile');
diff --git a/packages/client-fluent/src/index.ts b/packages/client-fluent/src/index.ts
index 392913c..59e3317 100644
--- a/packages/client-fluent/src/index.ts
+++ b/packages/client-fluent/src/index.ts
@@ -37,7 +37,9 @@ export type {
     MsetOptions,
     ChainExecResult,
     ChainContext,
+    SshOptions,
     RootChainBuilder,
+    VaultChainBuilder,
     SshChainBuilder,
     LxcChainBuilder,
     DockerChainBuilder,
diff --git a/packages/client-fluent/tests/chain-builder.test.ts b/packages/client-fluent/tests/chain-builder.test.ts
index e7bee54..e8a2cb5 100644
--- a/packages/client-fluent/tests/chain-builder.test.ts
+++ b/packages/client-fluent/tests/chain-builder.test.ts
@@ -113,4 +113,31 @@ describe('mset() chain builder', () => {
             expect(result.chain[2].type).toBe('docker');
         });
     });
+
+    describe('vault integration', () => {
+        it('should have vault() method on root builder', () => {
+            const chain = mset();
+            expect(typeof chain.vault).toBe('function');
+        });
+
+        it('should return VaultChainBuilder after vault()', () => {
+            const chain = mset().vault();
+            expect(typeof chain.ssh).toBe('function');
+            expect(typeof chain.exec).toBe('function');
+        });
+
+        it('should allow keySecret in ssh options', () => {
+            const chain = mset({ mock: true })
+                .vault()
+                .ssh('server-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' });
+
+            expect(typeof chain.then).toBe('function');
+        });
+
+        it('should include secretKeys in context', async () => {
+            const ctx = await mset({ mock: true }).vault();
+            expect(ctx.secretKeys).toBeDefined();
+            expect(Array.isArray(ctx.secretKeys)).toBe(true);
+        });
+    });
 });
```

</details>

---

### Commit: `2ca1beb`

**Message**: feat(client-fluent): Implement mset() chain builder with Proxied Thenable

```
Author: Shadow Runner
Date: Sun Dec 28 16:20:44 2025 -0700

feat(client-fluent): Implement mset() chain builder with Proxied Thenable

TDD Green Phase - implements the chain builder for scripting-like DX.

New features:
- mset() entry point returns chainable thenable
- ssh(host) for SSH connection step
- pct(vmid) for LXC container entry
- docker(container) for Docker container entry
- exec(command) for command execution

Design:
- FluentChainBuilder implements Proxied Thenable pattern
- Each method returns new builder with accumulated ChainSteps
- Mock mode for testing without real execution
- Chain and result types fully typed

Dependencies:
- Added @mset/exec-ssh for ChainStep types


 packages/client-fluent/package.json         |   3 +-
 packages/client-fluent/src/chain-builder.ts | 235 ++++++++++++++++++++++++++++
 packages/client-fluent/src/index.ts         |  12 ++
 3 files changed, 249 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-fluent/package.json b/packages/client-fluent/package.json
index 51fc549..fb0acfc 100644
--- a/packages/client-fluent/package.json
+++ b/packages/client-fluent/package.json
@@ -34,7 +34,8 @@
         "@mset/grants": "workspace:*",
         "@mset/provider-registry": "workspace:*",
         "@mset/provider-ssh": "workspace:*",
-        "@mset/provider-shell": "workspace:*"
+        "@mset/provider-shell": "workspace:*",
+        "@mset/exec-ssh": "workspace:*"
     },
     "devDependencies": {
         "typescript": "^5.9.3",
diff --git a/packages/client-fluent/src/chain-builder.ts b/packages/client-fluent/src/chain-builder.ts
new file mode 100644
index 0000000..4424c87
--- /dev/null
+++ b/packages/client-fluent/src/chain-builder.ts
@@ -0,0 +1,235 @@
+/**
+ * @mset/client-fluent - Chain Builder
+ * 
+ * Provides scripting-like DX with true async chaining using the Proxied Thenable pattern.
+ * Each method returns an object that is both a Promise AND has chainable methods.
+ * 
+ * @example
+ * await mset()
+ *   .ssh('server-1')
+ *   .pct(100)
+ *   .docker('caddy')
+ *   .exec('cat /etc/caddy/Caddyfile');
+ */
+
+import type { ChainStep, SshStep, LxcStep, DockerStep } from '@mset/exec-ssh';
+
+/**
+ * Options for mset() entry point
+ */
+export interface MsetOptions {
+    /** Enable mock mode for testing */
+    mock?: boolean;
+    /** Enable trace recording */
+    trace?: boolean;
+}
+
+/**
+ * Result of executing a command through the chain
+ */
+export interface ChainExecResult {
+    /** Standard output */
+    stdout: string;
+    /** Standard error */
+    stderr: string;
+    /** Exit code */
+    exitCode: number;
+    /** The chain of steps that were executed (for debugging) */
+    chain: ChainStep[];
+    /** Host where command ran */
+    host: string;
+}
+
+/**
+ * Result when awaiting a chain without exec()
+ */
+export interface ChainContext {
+    /** The chain of steps built so far */
+    chain: ChainStep[];
+    /** Whether in mock mode */
+    mock: boolean;
+}
+
+/**
+ * Base interface for all chain builders - they are Thenables
+ */
+interface ChainThenable<T> extends PromiseLike<T> {
+    /** Execute a command at the current chain position */
+    exec(command: string): ChainThenable<ChainExecResult>;
+}
+
+/**
+ * Chain builder after SSH connection
+ */
+export interface SshChainBuilder extends ChainThenable<ChainContext> {
+    /** Enter an LXC container via pct exec */
+    pct(vmid: number): LxcChainBuilder;
+    /** Enter a Docker container */
+    docker(container: string, runtime?: 'docker' | 'podman'): DockerChainBuilder;
+    /** Execute a command on the SSH host */
+    exec(command: string): ChainThenable<ChainExecResult>;
+}
+
+/**
+ * Chain builder after LXC entry
+ */
+export interface LxcChainBuilder extends ChainThenable<ChainContext> {
+    /** Enter a Docker container within the LXC */
+    docker(container: string, runtime?: 'docker' | 'podman'): DockerChainBuilder;
+    /** Execute a command inside the LXC */
+    exec(command: string): ChainThenable<ChainExecResult>;
+}
+
+/**
+ * Chain builder after Docker entry
+ */
+export interface DockerChainBuilder extends ChainThenable<ChainContext> {
+    /** Execute a command inside the container */
+    exec(command: string): ChainThenable<ChainExecResult>;
+}
+
+/**
+ * Root chain builder from mset()
+ */
+export interface RootChainBuilder extends ChainThenable<ChainContext> {
+    /** Connect to a remote host via SSH */
+    ssh(host: string, user?: string): SshChainBuilder;
+    /** Execute a command locally */
+    exec(command: string): ChainThenable<ChainExecResult>;
+}
+
+/**
+ * Internal implementation of the chain builder
+ */
+class FluentChainBuilder implements RootChainBuilder, SshChainBuilder, LxcChainBuilder, DockerChainBuilder {
+    private readonly steps: ChainStep[];
+    private readonly options: MsetOptions;
+
+    constructor(steps: ChainStep[] = [], options: MsetOptions = {}) {
+        this.steps = steps;
+        this.options = options;
+    }
+
+    /**
+     * Make this object thenable - allows `await mset().ssh('x')`
+     */
+    then<TResult1 = ChainContext, TResult2 = never>(
+        onfulfilled?: ((value: ChainContext) => TResult1 | PromiseLike<TResult1>) | null,
+        onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
+    ): Promise<TResult1 | TResult2> {
+        const context: ChainContext = {
+            chain: [...this.steps],
+            mock: this.options.mock ?? false,
+        };
+        return Promise.resolve(context).then(onfulfilled, onrejected);
+    }
+
+    /**
+     * Connect to a remote host via SSH
+     */
+    ssh(host: string, user: string = 'root'): SshChainBuilder {
+        const step: SshStep = {
+            type: 'ssh',
+            target: host,
+            options: { host, user },
+        };
+        return new FluentChainBuilder([...this.steps, step], this.options);
+    }
+
+    /**
+     * Enter an LXC container via pct exec
+     */
+    pct(vmid: number): LxcChainBuilder {
+        const step: LxcStep = {
+            type: 'lxc',
+            target: `lxc-${vmid}`,
+            options: { container: String(vmid) },
+        };
+        return new FluentChainBuilder([...this.steps, step], this.options);
+    }
+
+    /**
+     * Enter a Docker container
+     */
+    docker(container: string, runtime: 'docker' | 'podman' = 'docker'): DockerChainBuilder {
+        const step: DockerStep = {
+            type: 'docker',
+            target: container,
+            options: { container, runtime },
+        };
+        return new FluentChainBuilder([...this.steps, step], this.options);
+    }
+
+    /**
+     * Execute a command at the current chain position
+     */
+    exec(command: string): ChainThenable<ChainExecResult> {
+        const chain = [...this.steps];
+        const options = this.options;
+
+        // Return a thenable that executes the command
+        const execPromise = (async (): Promise<ChainExecResult> => {
+            if (options.mock) {
+                // Mock mode - return simulated result
+                return {
+                    stdout: `[MOCK] Executed: ${command}`,
+                    stderr: '',
+                    exitCode: 0,
+                    chain,
+                    host: chain.length > 0 ? chain[chain.length - 1].target : 'local',
+                };
+            }
+
+            // Real execution would go here
+            // For now, we'll throw an error if not in mock mode
+            // Real implementation will use SshKeyManager and RealExecutor
+            throw new Error(
+                'Real execution not yet implemented. Use mset({ mock: true }) for testing.'
+            );
+        })();
+
+        // Return a thenable wrapper
+        return {
+            then: <TResult1 = ChainExecResult, TResult2 = never>(
+                onfulfilled?: ((value: ChainExecResult) => TResult1 | PromiseLike<TResult1>) | null,
+                onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
+            ): Promise<TResult1 | TResult2> => {
+                return execPromise.then(onfulfilled, onrejected);
+            },
+            exec: (cmd: string): ChainThenable<ChainExecResult> => {
+                // Can't chain exec after exec - return same promise
+                return this.exec(cmd);
+            },
+        };
+    }
+}
+
+/**
+ * Create a new fluent chain builder.
+ * 
+ * This is the primary entry point for the scripting-like API.
+ * 
+ * @param options - Configuration options
+ * @returns A chain builder ready for use
+ * 
+ * @example
+ * // Basic local execution
+ * await mset().exec('echo hello');
+ * 
+ * @example
+ * // SSH to a host
+ * await mset({ mock: true })
+ *   .ssh('gateway')
+ *   .exec('uptime');
+ * 
+ * @example
+ * // Multi-hop execution
+ * await mset({ mock: true })
+ *   .ssh('server-1')
+ *   .pct(100)
+ *   .docker('caddy')
+ *   .exec('cat /etc/caddy/Caddyfile');
+ */
+export function mset(options: MsetOptions = {}): RootChainBuilder {
+    return new FluentChainBuilder([], options);
+}
diff --git a/packages/client-fluent/src/index.ts b/packages/client-fluent/src/index.ts
index 4b2ece9..392913c 100644
--- a/packages/client-fluent/src/index.ts
+++ b/packages/client-fluent/src/index.ts
@@ -30,3 +30,15 @@ export type {
 
 export { unwrap } from './unwrap.js';
 export type { UnwrapOptions } from './unwrap.js';
+
+// Chain builder - scripting-like DX
+export { mset } from './chain-builder.js';
+export type {
+    MsetOptions,
+    ChainExecResult,
+    ChainContext,
+    RootChainBuilder,
+    SshChainBuilder,
+    LxcChainBuilder,
+    DockerChainBuilder,
+} from './chain-builder.js';
```

</details>

---

### Commit: `6410df9`

**Message**: test(client-fluent): Add failing tests for mset() chain builder

```
Author: Shadow Runner
Date: Sun Dec 28 16:19:05 2025 -0700

test(client-fluent): Add failing tests for mset() chain builder

TDD Red Phase - these tests will fail until implementation.

Tests cover:
- mset() entry point creation
- Thenable behavior (await works)
- Local exec without hops
- SSH chaining with .ssh()
- LXC chaining with .pct()
- Docker chaining with .docker()
- Full multi-hop chain building

Part of fluent API enhancement for scripting-like DX.


 docs/architecture/package-reference.md             | 121 +++++++++++++++++++
 docs/planning/fluent-enhancement-plan.md           | 131 +++++++++++++++++++++
 packages/client-fluent/tests/chain-builder.test.ts | 116 ++++++++++++++++++
 3 files changed, 368 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/architecture/package-reference.md b/docs/architecture/package-reference.md
new file mode 100644
index 0000000..162b983
--- /dev/null
+++ b/docs/architecture/package-reference.md
@@ -0,0 +1,121 @@
+# Package Architecture Reference
+
+> Quick reference for MSET package exports and capabilities.
+
+## Layer Overview
+
+```
+Layer 0: Primitives     → @mset/grants, @mset/context, @mset/executor
+Layer 1: Execution      → @mset/exec-{ssh,real,mock,trace}
+Layer 2: Infrastructure → @mset/topology, @mset/secrets, @mset/spawn
+Layer 3: Providers      → @mset/provider-{ssh,shell,docker-compose,...}
+Layer 4: Experience     → @mset/client, @mset/client-fluent
+```
+
+## Key Exports by Package
+
+### @mset/grants
+```typescript
+// Types: Grant, CapGrant, SecGrant, PlatGrant, TopoGrant, StateGrant, ResourceGrant, EnvGrant
+// Factories: capGrant(), secGrant(), platGrant(), topoGrant(), stateGrant(), resourceGrant()
+// Helpers: Has<G, R>, Gated<G, R>
+```
+
+### @mset/context
+```typescript
+// Types: IContext, IProvider, IContextExtension, Observer, SpawnOptions
+// Factory: createContext()
+// Branded types: NodeId, ContextId, SecretName, ContainerId
+```
+
+### @mset/executor
+```typescript
+// Types: IExecutor, ExecutorResult, ExecutorOptions
+// Registry: registerExecutor(), selectExecutor()
+// Middleware: composeMiddleware(), pipeMiddleware()
+```
+
+### @mset/exec-ssh
+```typescript
+// Types: ChainStep = SshStep | LxcStep | DockerStep
+// SshKeyManager: withKeys(), withKeysResolver(), buildChainCommand()
+```
+
+### @mset/exec-real
+```typescript
+// RealExecutor: Handles topologyPath with ssh/lxc/docker/tailscale/local methods
+// Middleware: withTopology(), withProdCommands()
+```
+
+### @mset/secrets
+```typescript
+// Providers: VaultSecretProvider, EnvSecretProvider, LiteralSecretProvider
+// Chain: SecretProviderChain, createSecretChain()
+// Resolver: SecretResolver, createResolverFromProvider()
+```
+
+### @mset/spawn
+```typescript
+// Builder: spawnWith().cap('x').topo('y').resource('z').build()
+// Factory: spawnContext(grant1, grant2, ...)
+```
+
+### @mset/topology
+```typescript
+// Types: GraphNode, GraphEdge, GraphPath, EdgeParams
+// Graph: TopologyGraph, createTopologyGraph(), getTopologyGraph()
+```
+
+### @mset/client (Batteries Included)
+```typescript
+// Auto-registers: topology, secrets, prod-guard extensions
+// Re-exports: All core types, all executors, audit, contrib
+```
+
+### @mset/client-fluent
+```typescript
+// FluentContext: createFluentContext(), ssh(), exec(), authorize()
+// Unwrap: unwrap() generates explicit code from trace
+```
+
+## Chain Step Types
+
+```typescript
+interface SshStep {
+    type: 'ssh';
+    target: string;
+    options?: { host, user?, port?, keySecret?, keyPath? };
+}
+
+interface LxcStep {
+    type: 'lxc';
+    target: string;
+    options?: { container: string };
+}
+
+interface DockerStep {
+    type: 'docker';
+    target: string;
+    options?: { container: string; runtime?: 'docker' | 'podman' };
+}
+
+type ChainStep = SshStep | LxcStep | DockerStep;
+```
+
+## Provider Pattern
+
+```typescript
+// Define a provider with defineProvider()
+const MyProvider = defineProvider('my-tool')
+    .requires(capGrant('execute'))
+    .withMock(() => ({ /* mock API */ }))
+    .withReal((ctx) => ({ /* real API */ }))
+    .build();
+
+// Use with context
+const api = ctx.use(MyProvider);
+```
+
+---
+
+*Generated: 2025-12-28*
diff --git a/docs/planning/fluent-enhancement-plan.md b/docs/planning/fluent-enhancement-plan.md
new file mode 100644
index 0000000..60fd439
--- /dev/null
+++ b/docs/planning/fluent-enhancement-plan.md
@@ -0,0 +1,131 @@
+# Implementation Plan: Fluent API Enhancement
+
+## Goal
+
+Enhance `@mset/client-fluent` to provide scripting-like DX with true async chaining:
+
+```typescript
+// Target API
+import { mset } from '@mset/client-fluent';
+
+await mset()
+  .vault('./secrets.enc.json')
+  .ssh('server-1.homelab.example')
+  .pct(100)
+  .docker('portainer-caddy')
+  .exec('cat /etc/caddy/Caddyfile');
+```
+
+---
+
+## Design: Proxied Thenables
+
+The key insight is that each method returns an object that is both:
+1. A `Promise` (implements `.then()`)
+2. Has chainable methods that return new Proxied Thenables
+
+### Implementation Pattern
+
+```typescript
+class FluentChain<T> implements PromiseLike<T> {
+    private promise: Promise<T>;
+    
+    constructor(promise: Promise<T>) {
+        this.promise = promise;
+    }
+    
+    // Make it thenable
+    then<R>(onfulfilled?: (value: T) => R): Promise<R> {
+        return this.promise.then(onfulfilled);
+    }
+    
+    // Chainable methods return new FluentChain
+    ssh(host: string): FluentChain<SshResult> {
+        return new FluentChain(
+            this.promise.then(ctx => ctx.ssh(host))
+        );
+    }
+}
+```
+
+---
+
+## Proposed Changes
+
+### [MODIFY] [fluent-context.ts](file:///config/Antigravity/project-mset-01-client/packages/client-fluent/src/fluent-context.ts)
+
+1. Add `FluentChainBuilder` class with Proxied Thenable pattern
+2. Add `vault()` method for auto-loading secrets
+3. Add `pct()` method for LXC container entry
+4. Add `docker()` method for Docker container entry
+5. Add `mset()` factory function as primary entry point
+
+### [NEW] chain-builder.ts
+
+New file for the chainable async builder:
+- `FluentChainBuilder` class
+- Chain state management
+- Secret resolver integration
+
+### [MODIFY] [index.ts](file:///config/Antigravity/project-mset-01-client/packages/client-fluent/src/index.ts)
+
+Export new `mset()` entry point
+
+---
+
+## Step-by-Step Implementation
+
+### Phase 1: Core Chain Builder
+
+1. Create `FluentChainBuilder` with Promise wrapping
+2. Implement `.then()` for thenable behavior
+3. Implement `.ssh()` returning new builder
+4. Add tests for basic chaining
+
+### Phase 2: LXC and Docker
+
+1. Add `.pct(vmid)` for `pct exec {vmid} --`
+2. Add `.docker(container)` for `docker exec`
+3. Wire up `ChainStep` building
+4. Test multi-hop chains
+
+### Phase 3: Vault Integration
+
+1. Add `.vault(path)` to load secrets
+2. Integrate `VaultSecretProvider`
+3. Auto-resolve keySecret in SSH steps
+4. Test end-to-end with real vault
+
+### Phase 4: Polish
+
+1. Add `.trace()` for operation logging
+2. Add `.dryRun()` for safe testing
+3. Update README quick start
+4. Add examples
+
+---
+
+## Verification
+
+### Unit Tests
+- Chain builder creates correct ChainStep arrays
+- Each method returns thenable
+- Await resolves to expected result
+
+### Integration Tests
+- Real SSH to test host
+- Multi-hop through LXC
+- Vault decryption and key injection
+
+---
+
+## Dependencies
+
+Required packages (already exist):
+- `@mset/exec-ssh` - ChainStep types, SshKeyManager
+- `@mset/secrets` - VaultSecretProvider
+- `@mset/exec-real` - RealExecutor for actual execution
+
+---
+
+*Created: 2025-12-28*
diff --git a/packages/client-fluent/tests/chain-builder.test.ts b/packages/client-fluent/tests/chain-builder.test.ts
new file mode 100644
index 0000000..e7bee54
--- /dev/null
+++ b/packages/client-fluent/tests/chain-builder.test.ts
@@ -0,0 +1,116 @@
+import { describe, it, expect } from 'vitest';
+
+/**
+ * Tests for the new mset() chain builder entry point.
+ * 
+ * Goal: Scripting-like DX with true async chaining.
+ * 
+ * @example
+ * await mset()
+ *   .ssh('server-1')
+ *   .pct(100)
+ *   .exec('hostname');
+ */
+
+// This import will fail until we implement the feature
+import { mset } from '../src/index.js';
+
+describe('mset() chain builder', () => {
+    describe('entry point', () => {
+        it('should create a chain builder', () => {
+            const chain = mset();
+            expect(chain).toBeDefined();
+        });
+
+        it('should be thenable (await works)', async () => {
+            // mset() should return something we can await
+            const result = await mset();
+            expect(result).toBeDefined();
+        });
+    });
+
+    describe('exec on local', () => {
+        it('should execute a command locally when no hops specified', async () => {
+            const result = await mset()
+                .exec('echo hello');
+
+            expect(result).toBeDefined();
+            expect(result.stdout).toBeDefined();
+        });
+    });
+
+    describe('ssh chaining', () => {
+        it('should return a thenable after ssh()', () => {
+            const chain = mset().ssh('test-host');
+
+            // Chain should have .then() method
+            expect(typeof chain.then).toBe('function');
+        });
+
+        it('should allow exec after ssh', async () => {
+            // In mock mode, this should work
+            const chain = mset({ mock: true })
+                .ssh('test-host')
+                .exec('hostname');
+
+            const result = await chain;
+            expect(result).toBeDefined();
+        });
+    });
+
+    describe('pct chaining (LXC)', () => {
+        it('should allow pct after ssh', () => {
+            const chain = mset({ mock: true })
+                .ssh('proxmox-host')
+                .pct(100);
+
+            expect(typeof chain.then).toBe('function');
+        });
+
+        it('should allow exec after pct', async () => {
+            const result = await mset({ mock: true })
+                .ssh('proxmox-host')
+                .pct(100)
+                .exec('hostname');
+
+            expect(result).toBeDefined();
+        });
+    });
+
+    describe('docker chaining', () => {
+        it('should allow docker after pct', () => {
+            const chain = mset({ mock: true })
+                .ssh('proxmox-host')
+                .pct(100)
+                .docker('my-container');
+
+            expect(typeof chain.then).toBe('function');
+        });
+
+        it('should allow exec after docker', async () => {
+            const result = await mset({ mock: true })
+                .ssh('proxmox-host')
+                .pct(100)
+                .docker('my-container')
+                .exec('hostname');
+
+            expect(result).toBeDefined();
+        });
+    });
+
+    describe('full chain', () => {
+        it('should build correct ChainStep array for multi-hop', async () => {
+            const result = await mset({ mock: true, trace: true })
+                .ssh('server-1')
+                .pct(100)
+                .docker('caddy')
+                .exec('cat /etc/caddy/Caddyfile');
+
+            expect(result).toBeDefined();
+            expect(result.chain).toHaveLength(3); // ssh + pct + docker
+            expect(result.chain[0].type).toBe('ssh');
+            expect(result.chain[1].type).toBe('lxc');
+            expect(result.chain[2].type).toBe('docker');
+        });
+    });
+});
```

</details>

---

### Commit: `0fd8516`

**Message**: feat(secrets): add secret resolution chain

```
Author: vanderstack
Date: Sat Dec 27 16:46:45 2025 -0700

feat(secrets): add secret resolution chain


 packages/secrets/package.json             |  27 ++++
 packages/secrets/src/chain.ts             | 123 ++++++++++++++++
 packages/secrets/src/index.ts             |  24 ++++
 packages/secrets/src/providers/env.ts     |  37 +++++
 packages/secrets/src/providers/literal.ts |  66 +++++++++
 packages/secrets/src/providers/satchel.ts |  75 ++++++++++
 packages/secrets/src/types.ts             |  55 ++++++++
 packages/secrets/tests/providers.test.ts  | 227 ++++++++++++++++++++++++++++++
 packages/secrets/tsconfig.json            |  28 ++++
 packages/secrets/vitest.config.ts         |   9 ++
 10 files changed, 671 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/secrets/package.json b/packages/secrets/package.json
new file mode 100644
index 0000000..7a931fd
--- /dev/null
+++ b/packages/secrets/package.json
@@ -0,0 +1,27 @@
+{
+    "name": "@mset/secrets",
+    "version": "0.1.0",
+    "description": "Secret resolution chain - pluggable secret providers",
+    "type": "module",
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "exports": {
+        ".": {
+            "types": "./dist/index.d.ts",
+            "import": "./dist/index.js"
+        }
+    },
+    "files": [
+        "dist"
+    ],
+    "scripts": {
+        "build": "tsc",
+        "test": "vitest run",
+        "clean": "rm -rf dist"
+    },
+    "license": "MIT",
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/secrets/src/chain.ts b/packages/secrets/src/chain.ts
new file mode 100644
index 0000000..f40bf01
--- /dev/null
+++ b/packages/secrets/src/chain.ts
@@ -0,0 +1,123 @@
+/**
+ * SecretProviderChain - Prioritized secret resolution
+ */
+
+import type { ISecretProvider, ISecretProviderChain, SecretResolution } from './types.js';
+
+/**
+ * A chain of secret providers that tries each in order.
+ * 
+ * The first provider that returns a non-null result wins.
+ * 
+ * @example
+ * const chain = new SecretProviderChain([
+ *     new EnvSecretProvider(),
+ *     new LiteralSecretProvider({ FALLBACK_KEY: 'default' }),
+ * ]);
+ * 
+ * // Tries env first, then literal
+ * const secret = await chain.resolve('API_KEY');
+ */
+export class SecretProviderChain implements ISecretProviderChain {
+    readonly name = 'chain';
+    private providers: ISecretProvider[] = [];
+
+    constructor(providers: ISecretProvider[] = []) {
+        this.providers = [...providers];
+    }
+
+    /**
+     * Add a provider to the end of the chain (lowest priority).
+     */
+    addProvider(provider: ISecretProvider): void {
+        this.providers.push(provider);
+    }
+
+    /**
+     * Add a provider to the start of the chain (highest priority).
+     */
+    prependProvider(provider: ISecretProvider): void {
+        this.providers.unshift(provider);
+    }
+
+    /**
+     * Get all providers in the chain.
+     */
+    getProviders(): readonly ISecretProvider[] {
+        return [...this.providers];
+    }
+
+    /**
+     * Resolve a secret, trying each provider in order.
+     */
+    async resolve(key: string): Promise<SecretResolution | null> {
+        for (const provider of this.providers) {
+            const result = await provider.resolve(key);
+            if (result !== null) {
+                return result;
+            }
+        }
+        return null;
+    }
+
+    /**
+     * Check if a secret exists in any provider.
+     */
+    async exists(key: string): Promise<boolean> {
+        for (const provider of this.providers) {
+            if (await provider.exists(key)) {
+                return true;
+            }
+        }
+        return false;
+    }
+
+    /**
+     * Resolve multiple secrets at once.
+     */
+    async resolveMany(keys: string[]): Promise<Map<string, SecretResolution | null>> {
+        const results = new Map<string, SecretResolution | null>();
+        for (const key of keys) {
+            results.set(key, await this.resolve(key));
+        }
+        return results;
+    }
+}
+
+/**
+ * Create a secret provider chain with the given providers.
+ * Convenience function for cleaner API.
+ */
+export function createSecretChain(providers: ISecretProvider[] = []): SecretProviderChain {
+    return new SecretProviderChain(providers);
+}
+
+// Default chain singleton
+let defaultChain: SecretProviderChain | null = null;
+
+/**
+ * Get the default secret chain.
+ * Creates one with EnvSecretProvider if not already set.
+ */
+export function getDefaultSecretChain(): SecretProviderChain {
+    if (!defaultChain) {
+        // Lazy import to avoid circular deps
+        const { EnvSecretProvider } = require('./providers/env.js');
+        defaultChain = new SecretProviderChain([new EnvSecretProvider()]);
+    }
+    return defaultChain;
+}
+
+/**
+ * Set the default secret chain.
+ */
+export function setDefaultSecretChain(chain: SecretProviderChain): void {
+    defaultChain = chain;
+}
+
+/**
+ * Reset the default secret chain (for testing).
+ */
+export function resetDefaultSecretChain(): void {
+    defaultChain = null;
+}
diff --git a/packages/secrets/src/index.ts b/packages/secrets/src/index.ts
new file mode 100644
index 0000000..1e338ac
--- /dev/null
+++ b/packages/secrets/src/index.ts
@@ -0,0 +1,24 @@
+/**
+ * @mset/secrets - Public API
+ * 
+ * Pluggable secret resolution from various backends.
+ */
+
+// Types
+export type { ISecretProvider, ISecretProviderChain, SecretResolution } from './types.js';
+
+// Chain
+export {
+    SecretProviderChain,
+    createSecretChain,
+    getDefaultSecretChain,
+    setDefaultSecretChain,
+    resetDefaultSecretChain,
+} from './chain.js';
+
+// Providers
+export { EnvSecretProvider } from './providers/env.js';
+export { LiteralSecretProvider } from './providers/literal.js';
+export { SatchelSecretProvider } from './providers/satchel.js';
+export type { ISatchelLike } from './providers/satchel.js';
+
diff --git a/packages/secrets/src/providers/env.ts b/packages/secrets/src/providers/env.ts
new file mode 100644
index 0000000..8faea2b
--- /dev/null
+++ b/packages/secrets/src/providers/env.ts
@@ -0,0 +1,37 @@
+/**
+ * EnvSecretProvider - Resolves secrets from environment variables
+ */
+
+import type { ISecretProvider, SecretResolution } from '../types.js';
+
+/**
+ * Secret provider that reads from process.env.
+ * 
+ * This is the most common provider for production use.
+ */
+export class EnvSecretProvider implements ISecretProvider {
+    readonly name = 'env';
+
+    async resolve(key: string): Promise<SecretResolution | null> {
+        const value = process.env[key];
+        if (value === undefined) {
+            return null;
+        }
+        return {
+            value,
+            source: 'env',
+        };
+    }
+
+    async exists(key: string): Promise<boolean> {
+        return process.env[key] !== undefined;
+    }
+
+    async resolveMany(keys: string[]): Promise<Map<string, SecretResolution | null>> {
+        const results = new Map<string, SecretResolution | null>();
+        for (const key of keys) {
+            results.set(key, await this.resolve(key));
+        }
+        return results;
+    }
+}
diff --git a/packages/secrets/src/providers/literal.ts b/packages/secrets/src/providers/literal.ts
new file mode 100644
index 0000000..39fcfa1
--- /dev/null
+++ b/packages/secrets/src/providers/literal.ts
@@ -0,0 +1,66 @@
+/**
+ * LiteralSecretProvider - In-memory secret storage
+ */
+
+import type { ISecretProvider, SecretResolution } from '../types.js';
+
+/**
+ * Secret provider that stores secrets in memory.
+ * 
+ * Useful for:
+ * - Testing
+ * - Passing secrets programmatically
+ * - Overriding secrets at runtime
+ */
+export class LiteralSecretProvider implements ISecretProvider {
+    readonly name = 'literal';
+    private secrets: Map<string, string>;
+
+    constructor(secrets: Record<string, string> = {}) {
+        this.secrets = new Map(Object.entries(secrets));
+    }
+
+    async resolve(key: string): Promise<SecretResolution | null> {
+        const value = this.secrets.get(key);
+        if (value === undefined) {
+            return null;
+        }
+        return {
+            value,
+            source: 'literal',
+        };
+    }
+
+    async exists(key: string): Promise<boolean> {
+        return this.secrets.has(key);
+    }
+
+    async resolveMany(keys: string[]): Promise<Map<string, SecretResolution | null>> {
+        const results = new Map<string, SecretResolution | null>();
+        for (const key of keys) {
+            results.set(key, await this.resolve(key));
+        }
+        return results;
+    }
+
+    /**
+     * Add or update a secret.
+     */
+    set(key: string, value: string): void {
+        this.secrets.set(key, value);
+    }
+
+    /**
+     * Remove a secret.
+     */
+    delete(key: string): boolean {
+        return this.secrets.delete(key);
+    }
+
+    /**
+     * Clear all secrets.
+     */
+    clear(): void {
+        this.secrets.clear();
+    }
+}
diff --git a/packages/secrets/src/providers/satchel.ts b/packages/secrets/src/providers/satchel.ts
new file mode 100644
index 0000000..21c2d0c
--- /dev/null
+++ b/packages/secrets/src/providers/satchel.ts
@@ -0,0 +1,75 @@
+/**
+ * SatchelSecretProvider - Bridge encrypted satchels to secret chain
+ * 
+ * Allows unlocked Satchel instances to be used in SecretProviderChain.
+ */
+
+import type { ISecretProvider, SecretResolution } from '../types.js';
+
+/**
+ * Interface for Satchel-like objects.
+ * This avoids a hard dependency on @mset/provider-satchel.
+ */
+export interface ISatchelLike {
+    get(key: string): string | undefined;
+    has(key: string): boolean;
+    keys(): string[];
+}
+
+/**
+ * A secret provider that wraps an unlocked Satchel.
+ * 
+ * @example
+ * import { Satchel, SatchelProvider } from '@mset/provider-satchel';
+ * import { createSecretChain, SatchelSecretProvider, EnvSecretProvider } from '@mset/secrets';
+ * 
+ * // Load and unlock satchel
+ * const satchel = await Satchel.unlock(encryptedData, 'passphrase');
+ * 
+ * // Create chain with satchel as highest priority
+ * const chain = createSecretChain([
+ *     new SatchelSecretProvider(satchel),
+ *     new EnvSecretProvider(),
+ * ]);
+ * 
+ * // Resolve secrets - tries satchel first, then env
+ * const secret = await chain.resolve('SSH_KEY');
+ */
+export class SatchelSecretProvider implements ISecretProvider {
+    readonly name = 'satchel';
+    private readonly satchel: ISatchelLike;
+
+    constructor(satchel: ISatchelLike) {
+        this.satchel = satchel;
+    }
+
+    async resolve(key: string): Promise<SecretResolution | null> {
+        const value = this.satchel.get(key);
+        if (value === undefined) {
+            return null;
+        }
+        return {
+            value,
+            source: 'satchel',
+        };
+    }
+
+    async exists(key: string): Promise<boolean> {
+        return this.satchel.has(key);
+    }
+
+    async resolveMany(keys: string[]): Promise<Map<string, SecretResolution | null>> {
+        const results = new Map<string, SecretResolution | null>();
+        for (const key of keys) {
+            results.set(key, await this.resolve(key));
+        }
+        return results;
+    }
+
+    /**
+     * Get all keys available in this satchel.
+     */
+    getKeys(): string[] {
+        return this.satchel.keys();
+    }
+}
diff --git a/packages/secrets/src/types.ts b/packages/secrets/src/types.ts
new file mode 100644
index 0000000..a976bab
--- /dev/null
+++ b/packages/secrets/src/types.ts
@@ -0,0 +1,55 @@
+/**
+ * @mset/secrets - Secret Provider Types
+ */
+
+/**
+ * Result of resolving a secret
+ */
+export interface SecretResolution {
+    /** The secret value */
+    value: string;
+    /** Where this secret came from (e.g., 'env', 'vault', 'literal') */
+    source: string;
+}
+
+/**
+ * A provider that can resolve secrets from a specific backend.
+ * 
+ * Providers are stateless and should be safe to share across contexts.
+ */
+export interface ISecretProvider {
+    /** Name of this provider (for debugging/logging) */
+    readonly name: string;
+
+    /**
+     * Resolve a secret by key.
+     * Returns null if the secret is not found in this provider.
+     */
+    resolve(key: string): Promise<SecretResolution | null>;
+
+    /**
+     * Resolve multiple secrets at once.
+     * Default implementation calls resolve() for each key.
+     */
+    resolveMany?(keys: string[]): Promise<Map<string, SecretResolution | null>>;
+
+    /**
+     * Check if a secret exists without retrieving it.
+     */
+    exists(key: string): Promise<boolean>;
+}
+
+/**
+ * A chain of secret providers that tries each in order.
+ */
+export interface ISecretProviderChain extends ISecretProvider {
+    /**
+     * Add a provider to the end of the chain.
+     */
+    addProvider(provider: ISecretProvider): void;
+
+    /**
+     * Get all providers in the chain.
+     */
+    getProviders(): readonly ISecretProvider[];
+}
diff --git a/packages/secrets/tests/providers.test.ts b/packages/secrets/tests/providers.test.ts
new file mode 100644
index 0000000..2c43266
--- /dev/null
+++ b/packages/secrets/tests/providers.test.ts
@@ -0,0 +1,227 @@
+import { describe, it, expect, beforeEach } from 'vitest';
+import {
+    SecretProviderChain,
+    EnvSecretProvider,
+    LiteralSecretProvider,
+    SatchelSecretProvider,
+    createSecretChain,
+} from '../src/index.js';
+
+describe('EnvSecretProvider', () => {
+    const provider = new EnvSecretProvider();
+
+    it('should resolve secrets from process.env', async () => {
+        process.env['TEST_SECRET_KEY'] = 'test-value';
+
+        const result = await provider.resolve('TEST_SECRET_KEY');
+
+        expect(result).not.toBeNull();
+        expect(result?.value).toBe('test-value');
+        expect(result?.source).toBe('env');
+
+        delete process.env['TEST_SECRET_KEY'];
+    });
+
+    it('should return null for missing secrets', async () => {
+        const result = await provider.resolve('DEFINITELY_NOT_SET_12345');
+
+        expect(result).toBeNull();
+    });
+
+    it('should check existence correctly', async () => {
+        process.env['EXISTS_KEY'] = 'yes';
+
+        expect(await provider.exists('EXISTS_KEY')).toBe(true);
+        expect(await provider.exists('DOES_NOT_EXIST')).toBe(false);
+
+        delete process.env['EXISTS_KEY'];
+    });
+});
+
+describe('LiteralSecretProvider', () => {
+    it('should resolve secrets from constructor map', async () => {
+        const provider = new LiteralSecretProvider({
+            API_KEY: '12345',
```

</details>

---

### Commit: `024486c`

**Message**: feat: Add SatchelSecretProvider to bridge encrypted satchels to secret chain

```
Author: MSET Agent
Date: Fri Dec 26 08:48:56 2025 -0700

feat: Add SatchelSecretProvider to bridge encrypted satchels to secret chain

Checkpoint: Core platform complete with encrypted secret integration

## @mset/secrets additions
- SatchelSecretProvider: bridges unlocked Satchel → SecretProviderChain
- ISatchelLike interface (avoids hard dependency on provider-satchel)
- 5 new tests (19 total)

## Complete Secret Resolution Flow
```typescript
import { Satchel } from '@mset/provider-satchel';
import { createSecretChain, SatchelSecretProvider, EnvSecretProvider } from '@mset/secrets';

// Load encrypted satchel
const satchel = await Satchel.unlock(encryptedData, 'passphrase');

// Create chain: satchel → env vars
const chain = createSecretChain([
    new SatchelSecretProvider(satchel),
    new EnvSecretProvider(),
]);

const secret = await chain.resolve('SSH_KEY');
```

Core platform is now feature-complete. Ready for providers.


 packages/secrets/src/index.ts             |  3 ++
 packages/secrets/src/providers/satchel.ts | 75 +++++++++++++++++++++++++++++++
 packages/secrets/tests/providers.test.ts  | 74 ++++++++++++++++++++++++++++++
 3 files changed, 152 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/secrets/src/index.ts b/packages/secrets/src/index.ts
index dbf34bd..1e338ac 100644
--- a/packages/secrets/src/index.ts
+++ b/packages/secrets/src/index.ts
@@ -19,3 +19,6 @@ export {
 // Providers
 export { EnvSecretProvider } from './providers/env.js';
 export { LiteralSecretProvider } from './providers/literal.js';
+export { SatchelSecretProvider } from './providers/satchel.js';
+export type { ISatchelLike } from './providers/satchel.js';
+
diff --git a/packages/secrets/src/providers/satchel.ts b/packages/secrets/src/providers/satchel.ts
new file mode 100644
index 0000000..21c2d0c
--- /dev/null
+++ b/packages/secrets/src/providers/satchel.ts
@@ -0,0 +1,75 @@
+/**
+ * SatchelSecretProvider - Bridge encrypted satchels to secret chain
+ * 
+ * Allows unlocked Satchel instances to be used in SecretProviderChain.
+ */
+
+import type { ISecretProvider, SecretResolution } from '../types.js';
+
+/**
+ * Interface for Satchel-like objects.
+ * This avoids a hard dependency on @mset/provider-satchel.
+ */
+export interface ISatchelLike {
+    get(key: string): string | undefined;
+    has(key: string): boolean;
+    keys(): string[];
+}
+
+/**
+ * A secret provider that wraps an unlocked Satchel.
+ * 
+ * @example
+ * import { Satchel, SatchelProvider } from '@mset/provider-satchel';
+ * import { createSecretChain, SatchelSecretProvider, EnvSecretProvider } from '@mset/secrets';
+ * 
+ * // Load and unlock satchel
+ * const satchel = await Satchel.unlock(encryptedData, 'passphrase');
+ * 
+ * // Create chain with satchel as highest priority
+ * const chain = createSecretChain([
+ *     new SatchelSecretProvider(satchel),
+ *     new EnvSecretProvider(),
+ * ]);
+ * 
+ * // Resolve secrets - tries satchel first, then env
+ * const secret = await chain.resolve('SSH_KEY');
+ */
+export class SatchelSecretProvider implements ISecretProvider {
+    readonly name = 'satchel';
+    private readonly satchel: ISatchelLike;
+
+    constructor(satchel: ISatchelLike) {
+        this.satchel = satchel;
+    }
+
+    async resolve(key: string): Promise<SecretResolution | null> {
+        const value = this.satchel.get(key);
+        if (value === undefined) {
+            return null;
+        }
+        return {
+            value,
+            source: 'satchel',
+        };
+    }
+
+    async exists(key: string): Promise<boolean> {
+        return this.satchel.has(key);
+    }
+
+    async resolveMany(keys: string[]): Promise<Map<string, SecretResolution | null>> {
+        const results = new Map<string, SecretResolution | null>();
+        for (const key of keys) {
+            results.set(key, await this.resolve(key));
+        }
+        return results;
+    }
+
+    /**
+     * Get all keys available in this satchel.
+     */
+    getKeys(): string[] {
+        return this.satchel.keys();
+    }
+}
diff --git a/packages/secrets/tests/providers.test.ts b/packages/secrets/tests/providers.test.ts
index c512b2f..2c43266 100644
--- a/packages/secrets/tests/providers.test.ts
+++ b/packages/secrets/tests/providers.test.ts
@@ -3,6 +3,7 @@ import {
     SecretProviderChain,
     EnvSecretProvider,
     LiteralSecretProvider,
+    SatchelSecretProvider,
     createSecretChain,
 } from '../src/index.js';
 
@@ -76,6 +77,78 @@ describe('LiteralSecretProvider', () => {
     });
 });
 
+describe('SatchelSecretProvider', () => {
+    // Mock satchel-like object
+    const mockSatchel = {
+        secrets: new Map([
+            ['SSH_KEY', 'encrypted-ssh-key'],
+            ['API_TOKEN', 'encrypted-api-token'],
+        ]),
+        get(key: string) {
+            return this.secrets.get(key);
+        },
+        has(key: string) {
+            return this.secrets.has(key);
+        },
+        keys() {
+            return Array.from(this.secrets.keys());
+        },
+    };
+
+    it('should resolve secrets from satchel', async () => {
+        const provider = new SatchelSecretProvider(mockSatchel);
+
+        const result = await provider.resolve('SSH_KEY');
+
+        expect(result).not.toBeNull();
+        expect(result?.value).toBe('encrypted-ssh-key');
+        expect(result?.source).toBe('satchel');
+    });
+
+    it('should return null for missing secrets', async () => {
+        const provider = new SatchelSecretProvider(mockSatchel);
+
+        const result = await provider.resolve('MISSING_KEY');
+
+        expect(result).toBeNull();
+    });
+
+    it('should check existence correctly', async () => {
+        const provider = new SatchelSecretProvider(mockSatchel);
+
+        expect(await provider.exists('API_TOKEN')).toBe(true);
+        expect(await provider.exists('NONEXISTENT')).toBe(false);
+    });
+
+    it('should list available keys', () => {
+        const provider = new SatchelSecretProvider(mockSatchel);
+
+        const keys = provider.getKeys();
+
+        expect(keys).toContain('SSH_KEY');
+        expect(keys).toContain('API_TOKEN');
+        expect(keys).toHaveLength(2);
+    });
+
+    it('should work in a chain with other providers', async () => {
+        const chain = createSecretChain([
+            new SatchelSecretProvider(mockSatchel),
+            new EnvSecretProvider(),
+            new LiteralSecretProvider({ FALLBACK: 'default' }),
+        ]);
+
+        // From satchel
+        const sshKey = await chain.resolve('SSH_KEY');
+        expect(sshKey?.value).toBe('encrypted-ssh-key');
+        expect(sshKey?.source).toBe('satchel');
+
+        // Fallback to literal
+        const fallback = await chain.resolve('FALLBACK');
+        expect(fallback?.value).toBe('default');
+        expect(fallback?.source).toBe('literal');
+    });
+});
+
 describe('SecretProviderChain', () => {
     it('should try providers in order', async () => {
         const first = new LiteralSecretProvider({ KEY_A: 'from-first' });
@@ -151,3 +224,4 @@ describe('createSecretChain()', () => {
         expect((await chain.resolve('KEY'))?.value).toBe('value');
     });
 });
+
```

</details>

---

### Commit: `f77b5da`

**Message**: feat(provider-ssh): Add context spawning for multi-hop operations

```
Author: MSET Agent
Date: Thu Dec 25 11:41:15 2025 -0700

feat(provider-ssh): Add context spawning for multi-hop operations

- SshConnection now includes a spawned context with topology grants
- MockSshConnection creates context with CapGrant, TopoGrant, ResourceGrant
- RealSshConnection creates fresh context with topology tracking
- Updated types to include SshRemoteGrants<Host> type
- Added 14 tests including multi-hop pattern verification

Phase 1B of rebuild roadmap complete. Total: 86 tests passing.


 packages/provider-ssh/src/index.ts           | 17 ++++++-
 packages/provider-ssh/src/mock-data.ts       | 52 ++++++++++++++++-----
 packages/provider-ssh/src/provider.ts        | 53 +++++++++++++++------
 packages/provider-ssh/src/types.ts           | 55 ++++++++++++++++++++--
 packages/provider-ssh/tests/provider.test.ts | 70 ++++++++++++++++++++++++++--
 5 files changed, 211 insertions(+), 36 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/provider-ssh/src/index.ts b/packages/provider-ssh/src/index.ts
index 146e25a..243f0e6 100644
--- a/packages/provider-ssh/src/index.ts
+++ b/packages/provider-ssh/src/index.ts
@@ -3,5 +3,18 @@
  */
 
 export { SshProvider } from './provider.js';
-export type { SshAPI, SshConnection, SshConnectOptions, SshExecOptions, SshExecResult } from './types.js';
-export { MockSshConnection, getMockSshResult } from './mock-data.js';
+
+export type {
+    SshAPI,
+    SshConnection,
+    SshConnectOptions,
+    SshExecOptions,
+    SshExecResult,
+    SshRemoteGrants,
+} from './types.js';
+
+export {
+    MockSshConnection,
+    getMockSshResult,
+    createMockSshConnection,
+} from './mock-data.js';
diff --git a/packages/provider-ssh/src/mock-data.ts b/packages/provider-ssh/src/mock-data.ts
index 25de4bc..7f4def3 100644
--- a/packages/provider-ssh/src/mock-data.ts
+++ b/packages/provider-ssh/src/mock-data.ts
@@ -1,37 +1,58 @@
 /**
- * Mock data for SSH operations
+ * Mock Data for SSH Provider
+ * 
+ * Mock SSH connections for testing and dry-run modes.
  */
 
-import type { SshExecResult } from './types.js';
+import type { IContext } from '@mset/context';
+import type { Grant } from '@mset/grants';
+import type { SshConnection, SshExecOptions, SshExecResult, SshRemoteGrants } from './types.js';
+import { createContext } from '@mset/context';
+import { capGrant, topoGrant, resourceGrant } from '@mset/grants';
 
 /**
- * Mock SSH execution results
+ * Generate a mock SSH execution result
  */
-export function getMockSshResult(host: string, command: string): SshExecResult {
+export function getMockSshResult(
+    host: string,
+    command: string,
+    options?: { exitCode?: number; stdout?: string }
+): SshExecResult {
     return {
-        exitCode: 0,
-        stdout: `[mock@${host}] ${command}`,
-        durationMs: 50,
+        exitCode: options?.exitCode ?? 0,
+        stdout: options?.stdout ?? `[mock] ${host}: ${command}`,
+        durationMs: 42,
         command,
         host,
     };
 }
 
 /**
- * Mock connection for testing
+ * Mock SSH Connection implementation
  */
-export class MockSshConnection {
-    readonly host: string;
+export class MockSshConnection<Host extends string> implements SshConnection<SshRemoteGrants<Host>> {
+    readonly host: Host;
+    readonly context: IContext<SshRemoteGrants<Host>>;
     private closed = false;
 
-    constructor(host: string) {
+    constructor(host: Host) {
         this.host = host;
+        // Create a child context with topology and resource grants
+        this.context = createContext()
+            .spawn({
+                add: [
+                    capGrant('execute'),
+                    topoGrant(host),
+                    resourceGrant('ssh-connection'),
+                ],
+            }) as unknown as IContext<SshRemoteGrants<Host>>;
     }
 
-    async exec(command: string): Promise<SshExecResult> {
+    async exec(command: string, options?: SshExecOptions): Promise<SshExecResult> {
         if (this.closed) {
             throw new Error('Connection is closed');
         }
+
         return getMockSshResult(this.host, command);
     }
 
@@ -39,3 +60,10 @@ export class MockSshConnection {
         this.closed = true;
     }
 }
+
+/**
+ * Create a mock SSH connection with a spawned context
+ */
+export function createMockSshConnection<Host extends string>(host: Host): SshConnection<SshRemoteGrants<Host>> {
+    return new MockSshConnection(host);
+}
diff --git a/packages/provider-ssh/src/provider.ts b/packages/provider-ssh/src/provider.ts
index 7114d17..e6b8e8d 100644
--- a/packages/provider-ssh/src/provider.ts
+++ b/packages/provider-ssh/src/provider.ts
@@ -1,31 +1,54 @@
 /**
- * SshProvider - SSH connection and execution
+ * SshProvider - SSH connection and execution with context spawning
  * 
- * Key feature: connect() returns a new context with topology grants,
- * demonstrating context spawning for multi-hop operations.
+ * Key feature: connect() returns a connection with a spawned context
+ * that carries topology grants, enabling multi-hop operations.
+ * 
+ * @example
+ * const ssh = ctx.use(SshProvider);
+ * const jumpbox = await ssh.connect('jumpbox');
+ * 
+ * // Execute on jumpbox
+ * await jumpbox.exec('uptime');
+ * 
+ * // Multi-hop: use the spawned context for further connections
+ * const prod = await jumpbox.context.use(SshProvider).connect('prod-db');
+ * await prod.exec('psql -c "SELECT 1"');
  */
 
 import { spawn } from 'child_process';
 import { defineProvider } from '@mset/contrib';
 import { capGrant, secGrant, topoGrant, resourceGrant } from '@mset/grants';
-import type { SshAPI, SshConnection, SshConnectOptions, SshExecOptions, SshExecResult } from './types.js';
+import type { IContext } from '@mset/context';
+import type { Grant } from '@mset/grants';
+import { ContextImpl } from '@mset/context';
+import type { SshAPI, SshConnection, SshConnectOptions, SshExecOptions, SshExecResult, SshRemoteGrants } from './types.js';
 import { MockSshConnection, getMockSshResult } from './mock-data.js';
 
 /**
  * Real SSH connection implementation using ssh CLI
  */
-class RealSshConnection implements SshConnection {
-    readonly host: string;
+class RealSshConnection<Host extends string> implements SshConnection<SshRemoteGrants<Host>> {
+    readonly host: Host;
+    readonly context: IContext<SshRemoteGrants<Host>>;
     private readonly user: string;
     private readonly port: number;
     private readonly keyPath?: string;
     private closed = false;
 
-    constructor(host: string, options?: SshConnectOptions) {
+    constructor(host: Host, options?: SshConnectOptions) {
         this.host = host;
         this.user = options?.user ?? 'root';
         this.port = options?.port ?? 22;
         this.keyPath = options?.keyPath;
+
+        // Create a fresh context with topology and resource grants
+        // This context represents "we are now on this remote host"
+        this.context = new ContextImpl([
+            capGrant('execute'),
+            topoGrant(host),
+            resourceGrant('ssh-connection'),
+        ]) as unknown as IContext<SshRemoteGrants<Host>>;
     }
 
     async exec(command: string, options?: SshExecOptions): Promise<SshExecResult> {
@@ -88,22 +111,24 @@ class RealSshConnection implements SshConnection {
 }
 
 /**
- * SshProvider - demonstrates context-spawning provider pattern
+ * SshProvider - SSH with context spawning for multi-hop operations
  */
 export const SshProvider = defineProvider('ssh')
     .requires(capGrant('execute'))
     .requires(secGrant('SSH_KEY'))
     .withMock((): SshAPI => ({
-        async connect(host: string, options?: SshConnectOptions): Promise<SshConnection> {
-            // Return mock connection
+        async connect<Host extends string>(
+            host: Host,
+            options?: SshConnectOptions
+        ): Promise<SshConnection<SshRemoteGrants<Host>>> {
             return new MockSshConnection(host);
         },
     }))
     .withReal((ctx): SshAPI => ({
-        async connect(host: string, options?: SshConnectOptions): Promise<SshConnection> {
-            // Create real SSH connection
-            // In a full implementation, this would also spawn a child context:
-            // const remoteCtx = ctx.spawn({ add: [topoGrant(host), resourceGrant('ssh-connection')] });
+        async connect<Host extends string>(
+            host: Host,
+            options?: SshConnectOptions
+        ): Promise<SshConnection<SshRemoteGrants<Host>>> {
             return new RealSshConnection(host, options);
         },
     }))
diff --git a/packages/provider-ssh/src/types.ts b/packages/provider-ssh/src/types.ts
index 1112a2b..279857d 100644
--- a/packages/provider-ssh/src/types.ts
+++ b/packages/provider-ssh/src/types.ts
@@ -1,7 +1,14 @@
 /**
  * SSH Provider Types
+ * 
+ * The SSH provider demonstrates the "context spawning" pattern:
+ * when you connect to a remote host, you get back a new context
+ * that carries topology information about where you are.
  */
 
+import type { IContext } from '@mset/context';
+import type { Grant, TopoGrant, ResourceGrant, CapGrant } from '@mset/grants';
+
 /**
  * SSH connection options
  */
@@ -40,25 +47,63 @@ export interface SshExecResult {
 
 /**
  * SSH Connection - represents an active SSH session
+ * 
+ * Note: The connection itself is lightweight. The "heavy" part
+ * is the context it carries, which tracks where we are in the
+ * infrastructure topology.
  */
-export interface SshConnection {
+export interface SshConnection<G extends Grant = Grant> {
     /** The remote host */
     readonly host: string;
 
+    /** 
+     * The spawned context for this remote host.
+     * This context carries the topology grant (TopoGrant<host>)
+     * and resource grant (ResourceGrant<'ssh-connection'>).
+     * 
+     * Use this context to attach further providers on the remote host.
+     */
+    readonly context: IContext<G>;
+
     /** Execute a command on the remote host */
     exec(command: string, options?: SshExecOptions): Promise<SshExecResult>;
 
-    /** Close the SSH connection */
+    /** Close the SSH connection and release resources */
     close(): Promise<void>;
 }
 
+/**
+ * Grants present on a remote SSH context
+ */
+export type SshRemoteGrants<Host extends string> =
+    | CapGrant<'execute'>
+    | TopoGrant<Host>
+    | ResourceGrant<'ssh-connection'>;
+
 /**
  * The SSH API exposed by the provider
  */
 export interface SshAPI {
     /**
-     * Connect to a remote host via SSH
-     * Returns a connection object for executing commands
+     * Connect to a remote host via SSH.
+     * 
+     * Returns a connection object that includes:
+     * - exec() for running commands
+     * - context for attaching further providers (multi-hop)
+     * 
+     * @example
+     * const ssh = ctx.use(SshProvider);
+     * const remote = await ssh.connect('prod-web-1');
+     * 
+     * // Execute directly
+     * await remote.exec('uptime');
+     * 
+     * // Or use the context for multi-hop
+     * const docker = remote.context.use(DockerProvider);
+     * await docker.ps();
      */
-    connect(host: string, options?: SshConnectOptions): Promise<SshConnection>;
+    connect<Host extends string>(
+        host: Host,
+        options?: SshConnectOptions
+    ): Promise<SshConnection<SshRemoteGrants<Host>>>;
 }
diff --git a/packages/provider-ssh/tests/provider.test.ts b/packages/provider-ssh/tests/provider.test.ts
index cccf0b8..c39b47e 100644
--- a/packages/provider-ssh/tests/provider.test.ts
+++ b/packages/provider-ssh/tests/provider.test.ts
@@ -1,6 +1,6 @@
 import { describe, it, expect } from 'vitest';
-import { SshProvider, MockSshConnection } from '../src/index.js';
-import { capGrant, secGrant } from '@mset/grants';
+import { SshProvider, MockSshConnection, createMockSshConnection } from '../src/index.js';
+import { capGrant, secGrant, topoGrant, resourceGrant } from '@mset/grants';
 import { createContext } from '@mset/context';
 
 describe('SshProvider', () => {
@@ -18,13 +18,46 @@ describe('SshProvider', () => {
             expect(api.connect).toBeDefined();
         });
 
-        it('should create mock connections', async () => {
+        it('should create mock connections with host', async () => {
             const api = SshProvider.createMock(undefined);
             const conn = await api.connect('test-host');
 
             expect(conn.host).toBe('test-host');
         });
 
+        it('should provide a spawned context on connection', async () => {
+            const api = SshProvider.createMock(undefined);
+            const conn = await api.connect('remote-server');
+
+            // The connection should have a context
+            expect(conn.context).toBeDefined();
+            expect(conn.context.grants).toBeDefined();
+        });
+
+        it('should include topology grant in spawned context', async () => {
+            const api = SshProvider.createMock(undefined);
+            const conn = await api.connect('prod-web-1');
+
+            // The spawned context should have a TopoGrant for the host
+            const grants = conn.context.grants;
+            const topoGrants = grants.filter(g =>
+                Object.getOwnPropertySymbols(g).some(s => s.description === '__topo')
+            );
+            expect(topoGrants.length).toBeGreaterThan(0);
+        });
+
+        it('should include resource grant in spawned context', async () => {
+            const api = SshProvider.createMock(undefined);
+            const conn = await api.connect('prod-web-1');
+
+            // The spawned context should have a ResourceGrant for ssh-connection
+            const grants = conn.context.grants;
+            const resourceGrants = grants.filter(g =>
+                Object.getOwnPropertySymbols(g).some(s => s.description === '__resource')
+            );
+            expect(resourceGrants.length).toBeGreaterThan(0);
+        });
+
         it('should execute mock commands', async () => {
             const api = SshProvider.createMock(undefined);
             const conn = await api.connect('test-host');
@@ -45,6 +78,22 @@ describe('SshProvider', () => {
             await expect(conn.exec('echo test')).rejects.toThrow('closed');
         });
     });
+
+    describe('Multi-hop pattern', () => {
+        it('should enable multi-hop via spawned context', async () => {
+            const api = SshProvider.createMock(undefined);
+
+            // Connect to jumpbox
+            const jumpbox = await api.connect('jumpbox');
+            expect(jumpbox.host).toBe('jumpbox');
+            expect(jumpbox.context).toBeDefined();
+
+            // The spawned context can be used for further operations
+            // In real usage: jumpbox.context.use(SshProvider).connect('prod-db')
+            // For this test, we verify the context has the right grants
+            expect(jumpbox.context.grants.length).toBeGreaterThanOrEqual(3);
+        });
+    });
 });
 
 describe('MockSshConnection', () => {
@@ -60,4 +109,19 @@ describe('MockSshConnection', () => {
         expect(result.host).toBe('server1');
         expect(result.stdout).toContain('server1');
     });
+
+    it('should have a valid context', () => {
+        const conn = new MockSshConnection('server1');
+        expect(conn.context).toBeDefined();
+        expect(conn.context.grants.length).toBeGreaterThan(0);
+    });
+});
+
+describe('createMockSshConnection', () => {
+    it('should create a connection with context', () => {
+        const conn = createMockSshConnection('test-server');
+
+        expect(conn.host).toBe('test-server');
+        expect(conn.context).toBeDefined();
+    });
 });
```

</details>

---

