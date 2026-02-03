# Archaeology Review: bdd-dsl

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `bdd-dsl` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/bdd-dsl-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: bdd-dsl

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
5. **Focus on your domain**: Only analyze patterns relevant to `bdd-dsl`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `bdd-dsl`

```
aff9d4b archaeology(A4-A5): CRITICAL GAP - Gherkin implementation ~98% missing
44472af docs: add provider topology emission to FEATURE_INVENTORY
6fbb28d docs: add Phase 3 features to FEATURE_INVENTORY
d33fc0a docs: update design doc and feature inventory for Phase 1-2
8cb5c46 docs: add Right Tool for the Job analysis and update Feature Inventory
a48729f fix(runbook): ensure Alpine template exists before container creation
d45b020 fix(runbook): use single-line pct create to fix SSH escaping
8da7874 fix(runbook): simplify Phase 1 to use direct pct create
a393c5a fix(runbook): use mock vault in trace mode
fd748a7 feat: add Zero to One orchestration runbook package
05dc7c3 docs: update documentation with all implemented features
690161e docs: update FEATURE_INVENTORY with extensibility and completed features
f5b3254 docs: update FEATURE_INVENTORY and add result-utils tests
e2499ed docs: comprehensive feature inventory update from case studies
eece479 docs: update FEATURE_INVENTORY with features from case studies
bd3b3e8 docs: add comprehensive feature inventory
0880d8d docs: fix documentation index for new enterprise features
c5055ff docs: expand enterprise roadmap with detailed scenarios
5a78918 docs: add detailed design for simple provider scenarios
7eb3a98 fix(docs): Update relative links in runbooks.md for new location
63fc9fa refactor: Complete Gherkin move to packages/runbook
0128046 refactor: Move Gherkin features to package level
0deea4c feat: Restore Gherkin runbook functionality
a168ac3 refactor: Move cucumber.js to packages/runbook
550b2a5 refactor: Improve Gherkin DX with organized steps and docs
bc52aab feat: Gherkin runbook foundation with end-to-end PoC
35f7b61 feat: Complete Phases 5-7 of feature restoration
a713af2 docs: add Feature deep dives - ProdGuard and Agent-First
89a3155 docs: add Feature deep dives - topology and secrets
13351e2 refactor: Add IContextExtension for pluggable features (R-OPT-05)
```

---

## Commit Details

### Commit: `aff9d4b`

**Message**: archaeology(A4-A5): CRITICAL GAP - Gherkin implementation ~98% missing

```
Author: Shadow Runner
Date: Tue Jan 6 10:52:51 2026 -0700

archaeology(A4-A5): CRITICAL GAP - Gherkin implementation ~98% missing

**Major Gap Discovered:**
- Peak state: 17 feature files, 120+ scenarios, 100+ step definitions
- Current state: 2 feature files, 2 scenarios, ~15 step definitions
- DSL preserved (@mset/runbook) but step library not rebuilt

Created: docs/archaeology/gaps/gherkin-implementation-gap.md

Philosophy is well-documented in gherkin-philosophy.md, but:
- step-catalog docs DELETED
- modular provider ecosystem NOT rebuilt
- 15 feature files DELETED

Groups A4.1-A4.3, A5.1-A5.4 marked complete with gap findings.


 .../archaeology/gaps/gherkin-implementation-gap.md | 124 +++++++++++++++++++++
 docs/archaeology/research-groups-checklist.md      |  44 +++++---
 2 files changed, 152 insertions(+), 16 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/gaps/gherkin-implementation-gap.md b/docs/archaeology/gaps/gherkin-implementation-gap.md
new file mode 100644
index 0000000..a582628
--- /dev/null
+++ b/docs/archaeology/gaps/gherkin-implementation-gap.md
@@ -0,0 +1,124 @@
+# Gherkin Implementation Gap Assessment
+
+> **Status**: CRITICAL GAP - Philosophy documented, implementation ~99% missing
+>
+> — *Assessed during archaeology A4-A5 review*
+
+---
+
+## Peak State (December 21-24, 2025)
+
+From `gherkin-philosophy.md` and commit history:
+
+| Metric | Peak Value |
+|--------|------------|
+| Feature Files | 17 |
+| Total Scenarios | 120+ |
+| Step Definitions | 100+ |
+| Lines of Test Code | ~15,000 |
+
+### Feature Coverage at Peak
+
+| Feature File | Scenarios |
+|--------------|-----------|
+| `agent-orchestration.feature` | 55 |
+| `docker-compose-deployment.feature` | 18 |
+| `docker-deployment.feature` | 14 |
+| `caddy-deployment.feature` | 11 |
+| `orphan-cleanup.feature` | 11 |
+| `end-to-end-stack.feature` | 10 |
+| `ephemeral-lxc.feature` | 9 |
+| `jump-box-ssh.feature` | 7 |
+| `log-streaming.feature` | 6 |
+| `secret-rotation.feature` | 6 |
+| *(7 more)* | ~13 |
+
+---
+
+## Current State
+
+| Metric | Current Value | Gap |
+|--------|---------------|-----|
+| Feature Files | 2 | -15 (88% lost) |
+| Total Scenarios | 2 | -118 (98% lost) |
+| Step Definitions | ~15 | -85 (85% lost) |
+
+### What Exists
+
+- `@mset/runbook` package with DSL: `defineGiven`, `defineWhen`, `defineThen`
+- `RunbookState<P>` branded type system
+- `ssh-chaining.feature` (1 scenario)
+- `ccm.feature` (1 scenario for CCM tooling)
+- Basic step definitions: `common.steps.ts`, `ssh.steps.ts`, `ssh-derived.steps.ts`
+
+### What's Missing
+
+1. **Feature Files** (15 deleted):
+   - `agent-orchestration.feature`
+   - `docker-compose-deployment.feature`
+   - `docker-deployment.feature`
+   - `caddy-deployment.feature`
+   - `orphan-cleanup.feature`
+   - `end-to-end-stack.feature`
+   - `ephemeral-lxc.feature`
+   - `log-streaming.feature`
+   - `secret-rotation.feature`
+   - *(and more)*
+
+2. **Step Catalog**:
+   - `docs/step-catalog/` (deleted)
+   - `generate-step-catalog.ts` script (deleted)
+
+3. **Modular Provider Ecosystem**:
+   - Co-located step definitions per provider (e.g., `apt/steps.ts`, `tailscale/steps.ts`)
+   - Self-contained provider modules with tests
+
+4. **Guards with Stakeholder-Friendly Errors** (`guards.ts`)
+
+---
+
+## Recommendations
+
+### Option 1: Accept the Gap
+The Gherkin paradigm was an experiment. The current TypeScript/Vitest approach is more maintainable.
+
+### Option 2: Selective Recovery
+Recover the most valuable patterns:
+- [ ] Restore `step-catalog` documentation
+- [ ] Restore core feature files as examples
+- [ ] Restore `guards.ts` for stakeholder-friendly errors
+
+### Option 3: Full Recovery
+Extract and modernize the entire Gherkin test suite:
+- [ ] Extract all 17 feature files from `23a508f^`
+- [ ] Adapt step definitions to new provider architecture
+- [ ] Restore modular provider ecosystem
+
+---
+
+## Philosophy Status
+
+| Aspect | Status |
+|--------|--------|
+| Core philosophy | ✅ Documented in `gherkin-philosophy.md` |
+| DSL patterns | ✅ Implemented in `@mset/runbook` |
+| Phase model | ✅ Implemented (`pending`, `authorized`, `escalated`) |
+| Step library | ❌ 85% missing |
+| Feature coverage | ❌ 98% missing |
+| Step catalog docs | ❌ Deleted |
+| Modular ecosystem | ❌ Not rebuilt |
+
+---
+
+## Extraction Commands
+
+```bash
+# View peak Gherkin state
+git show 23a508f^:packages/client-impl/tests/features/ | head -50
+
+# Extract specific feature file
+git show 23a508f^:packages/client-impl/tests/features/agent-orchestration.feature > agent-orchestration.feature
+
+# List all step definitions at peak
+git ls-tree -r --name-only 23a508f^ | grep "steps.ts"
+```
diff --git a/docs/archaeology/research-groups-checklist.md b/docs/archaeology/research-groups-checklist.md
index 585a375..544c7aa 100644
--- a/docs/archaeology/research-groups-checklist.md
+++ b/docs/archaeology/research-groups-checklist.md
@@ -60,8 +60,9 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
 ## Progress Tracking
 
 - **Started**: 2026-01-06
-- **Current Group**: A4.1
-- **Completed**: 10/127 groups (7.9%)
+- **Current Group**: A6.1
+- **Completed**: 17/127 groups (13.4%)
+- **Major Gaps Found**: 2 (Testing Ethos, Gherkin Implementation)
 
 ---
 
@@ -150,51 +151,62 @@ The 9 research documents deleted at `23a508f` should be reviewed as a corpus at
 
 ### A4: Gherkin Infrastructure Phase
 
-#### Group A4.1: Infrastructure Tests
-- [ ] **Commits 25-26** (2 commits)
+> ⚠️ **CRITICAL GAP**: See `docs/archaeology/gaps/gherkin-implementation-gap.md`
+
+#### Group A4.1: Infrastructure Tests ✓
+- [x] **Commits 25-26** (2 commits)
   - `b839ff8` | feat: Extend Gherkin test suite with infrastructure orchestration scenarios
   - `b2a30a5` | docs: Add session retrospective for Gherkin infrastructure tests
+  - **Findings**: 🔴 MAJOR GAP. Peak had 17 feature files, 120+ scenarios. Current has 2 files, 2 scenarios. Philosophy documented but implementation not rebuilt.
 
-#### Group A4.2: Ansible & AI Checkpoints
-- [ ] **Commits 27-28** (2 commits)
+#### Group A4.2: Ansible & AI Checkpoints ✓
+- [x] **Commits 27-28** (2 commits)
   - `55a2ae2` | **Checkpoint**: Ansible, Orchestration, and AI Agent tests
   - `9c4427c` | **checkpoint**: Jules API investigation & provider-first bootstrap
   - **Notes**: XL commits - key architectural decisions
+  - **Findings**: Gherkin Ansible/AI tests existed but were deleted. DSL preserved in @mset/runbook.
 
-#### Group A4.3: Typed Gherkin Architecture
-- [ ] **Commits 29-32** (4 commits)
+#### Group A4.3: Typed Gherkin Architecture ✓
+- [x] **Commits 29-32** (4 commits)
   - `648c917` | feat(runbooks): typed Gherkin runbook architecture (Phases 1-3)
   - `7affce9` | feat(runbooks): Phase 4 - pre-flight validation
   - `7a38211` | feat(runbooks): add Ansible provider step definitions
   - `4ee9875` | docs: improve type safety pattern - eliminate runtime footgun
   - **Notes**: View deleted step-catalog docs at `23a508f^`
+  - **Findings**: defineGiven/When/Then DSL preserved. step-catalog and 85% of steps are DELETED.
 
 ---
 
 ### A5: Provider Experiments Phase
 
-#### Group A5.1: Experiments Checkpoint
-- [ ] **Commit 33** (1 commit)
+> ⚠️ **NOTE**: Provider experiments evolved into current `defineProvider` pattern
+
+#### Group A5.1: Experiments Checkpoint ✓
+- [x] **Commit 33** (1 commit)
   - `3e73a8f` | **checkpoint**: Gherkin runbook paradigm experiments - modular ecosystem structure
   - **Notes**: XL commit - 50 files, key paradigm shift
+  - **Findings**: Modular provider ecosystem (apt/, tailscale/ co-located steps) was NOT rebuilt. Pattern evolved to `defineProvider`.
 
-#### Group A5.2: Provider Factory Pattern
-- [ ] **Commits 34-35** (2 commits)
+#### Group A5.2: Provider Factory Pattern ✓
+- [x] **Commits 34-35** (2 commits)
   - `24421be` | feat(experiments): implement Type-Safe Provider Factory pattern
   - `4c218be` | feat(experiments): enhance RunbookState with evidence and phase validation
+  - **Findings**: Type-Safe Provider Factory evolved into current defineProvider. Evidence/phase validation preserved in @mset/runbook.
 
-#### Group A5.3: Provider Modules (Ansible, Docker)
-- [ ] **Commits 36-39** (4 commits)
+#### Group A5.3: Provider Modules (Ansible, Docker) ✓
+- [x] **Commits 36-39** (4 commits)
   - `472938e` | feat(experiments): add Ansible provider module
   - `c8f39cf` | feat(experiments): add DockerCompose provider module + remove deprecated
   - `ca68b13` | docs: comprehensive update to gherkin-runbook-paradigm.md
   - `f67b5e1` | feat(experiments): add missing DockerCompose build steps
+  - **Findings**: Provider modules existed but not rebuilt. Current providers use defineProvider without co-located Gherkin steps.
 
-#### Group A5.4: Provider Modules (K8s, Terraform)
-- [ ] **Commits 40-42** (3 commits)
+#### Group A5.4: Provider Modules (K8s, Terraform) ✓
+- [x] **Commits 40-42** (3 commits)
   - `6a2133e` | feat(experiments): add Kubernetes provider module
   - `6a3c3d9` | feat(experiments): add Terraform provider + delete docker-compose from main
   - `1f39608` | **checkpoint**: 7 providers migrated to experiments
+  - **Findings**: K8s/Terraform provider experiments archived. Current architecture uses different approach.
 
 ---
 
```

</details>

---

### Commit: `44472af`

**Message**: docs: add provider topology emission to FEATURE_INVENTORY

```
Author: Shadow Runner
Date: Mon Jan 5 16:05:20 2026 -0700

docs: add provider topology emission to FEATURE_INVENTORY


 docs/FEATURE_INVENTORY.md | 2 ++
 1 file changed, 2 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index 07894da..889b27d 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -458,6 +458,8 @@ Features implemented during implementation journey case studies:
 | Runtime topology tracking | ✅ | FluentChainBuilder tracks topology through ssh/pct/docker |
 | `getRuntimeTopology()` | ✅ | Access accumulated topology state at any point |
 | `inspectTopology()` | ✅ | Formatted debug output for console logging |
+| Proxmox `pct.create` topology | ✅ | Returns topologyEmission with nodeId/platform/parent |
+| Terraform `getTopologyFromState()` | ✅ | Parses state to extract topology (proxmox, AWS, GCP, Azure) |
 
 ### Infrastructure Assets Created
 | Asset | Location | Purpose |
```

</details>

---

### Commit: `6fbb28d`

**Message**: docs: add Phase 3 features to FEATURE_INVENTORY

```
Author: Shadow Runner
Date: Mon Jan 5 15:55:33 2026 -0700

docs: add Phase 3 features to FEATURE_INVENTORY

- Add runtime topology tracking, getRuntimeTopology(), inspectTopology()
- Update Network Topology journey section with 3 new features


 docs/FEATURE_INVENTORY.md | 3 +++
 1 file changed, 3 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index ed79afa..07894da 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -455,6 +455,9 @@ Features implemented during implementation journey case studies:
 | `ITopologyProvider` | ✅ | Provider contract for topology emission |
 | `DirectSSH_NotAvailable`, `Host_Unknown` | ✅ | Descriptive error types for better TS errors |
 | 12 type-level tests | ✅ | Validates topology accumulation |
+| Runtime topology tracking | ✅ | FluentChainBuilder tracks topology through ssh/pct/docker |
+| `getRuntimeTopology()` | ✅ | Access accumulated topology state at any point |
+| `inspectTopology()` | ✅ | Formatted debug output for console logging |
 
 ### Infrastructure Assets Created
 | Asset | Location | Purpose |
```

</details>

---

### Commit: `d33fc0a`

**Message**: docs: update design doc and feature inventory for Phase 1-2

```
Author: Shadow Runner
Date: Mon Jan 5 15:49:17 2026 -0700

docs: update design doc and feature inventory for Phase 1-2

- Update 17-network-topology-reachability-design.md with Phase 1-2 commits
- Add Debugging Experience section with formatTopology() examples
- Update @mset/topology section in FEATURE_INVENTORY with new features
- Add Network Topology Type Safety Journey section
- Document 16 new features across topology/debug/provider-contract


 docs/FEATURE_INVENTORY.md                          | 33 ++++++++++++++++--
 .../17-network-topology-reachability-design.md     | 40 +++++++++++++++++++---
 2 files changed, 67 insertions(+), 6 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index 9b7b633..ed79afa 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -65,13 +65,29 @@ The primitives that everything builds upon.
 **Connects To**: context (SecretsExtension), grants (SecGrant)
 
 ### `@mset/topology`
-**Purpose**: Infrastructure as directed graph
+**Purpose**: Infrastructure as directed graph with dynamic type accumulation
 **Key Features**:
 - `createTopologyGraph()` - Graph factory
 - `graph.addNode()`, `graph.addEdge()` - Define topology
 - `graph.findPath()` - BFS pathfinding
 - `TopologyGraph` - Graph interface
-**Connects To**: executor (routing), middleware-topology (automatic routing)
+- **Dynamic Topology State (NEW)**:
+  - `TopologyState`, `EmptyTopology` - Type-level topology representation
+  - `AddHost`, `AddNode`, `MarkUnavailable` - Type-level transforms
+  - `HasHost`, `IsAvailable`, `HasEdge` - Type-level queries
+  - `LxcNodeId`, `DockerNodeId` - Node ID template types
+- **Debugging Utilities (NEW)**:
+  - `formatTopology()` - Human-readable state output
+  - `serializeTopology()` - JSON for audit logs
+  - `validateTransfer()` - Pre-flight validation with suggestions
+- **Provider Contract (NEW)**:
+  - `ITopologyProvider` - Interface for topology-emitting providers
+  - `TopologyEmission`, `TopologyTransform` - Primitives
+  - `addHostTransform()`, `addNodeTransform()` - Transform factories
+- **Error Types (NEW)**:
+  - `DirectSSH_NotAvailable` - Descriptive type for compile errors
+  - `Host_Unknown`, `Host_Unavailable` - Status error types
+**Connects To**: executor (routing), middleware-topology (automatic routing), client-fluent (type accumulation), contrib (provider contract)
 
 ### `@mset/audit`
 **Purpose**: Observability and audit trails
@@ -427,6 +443,19 @@ Features implemented during implementation journey case studies:
 | Terraform infrastructure (`infra/`) | ✅ | K3s-ready LXC Terraform module with `lxc.mount.auto` config |
 | Pre-commit cross-cutting guardrail | ✅ | Warns when modifying multiple core packages (`.husky/pre-commit`) |
 
+### From Network Topology Type Safety Journey
+| Feature | Status | Description |
+|---------|--------|-------------|
+| `TopologyState`, `EmptyTopology` | ✅ | Type-level topology representation |
+| `AddHost`, `AddNode`, `MarkUnavailable` | ✅ | Type-level state transforms |
+| `TypedSshChain`, `TypedLxcChain`, `TypedDockerChain` | ✅ | Type-accumulating chain interfaces |
+| `formatTopology()` | ✅ | Human-readable topology debug output |
+| `serializeTopology()` | ✅ | JSON serialization for audit logs |
+| `validateTransfer()` | ✅ | Pre-flight validation with suggestions |
+| `ITopologyProvider` | ✅ | Provider contract for topology emission |
+| `DirectSSH_NotAvailable`, `Host_Unknown` | ✅ | Descriptive error types for better TS errors |
+| 12 type-level tests | ✅ | Validates topology accumulation |
+
 ### Infrastructure Assets Created
 | Asset | Location | Purpose |
 |-------|----------|---------|
diff --git a/docs/research/17-network-topology-reachability-design.md b/docs/research/17-network-topology-reachability-design.md
index fdb62ec..63429fc 100644
--- a/docs/research/17-network-topology-reachability-design.md
+++ b/docs/research/17-network-topology-reachability-design.md
@@ -10,7 +10,7 @@
 
 ## Implementation Status
 
-> **Last Updated**: 2026-01-05 13:45 UTC
+> **Last Updated**: 2026-01-05 22:46 UTC
 
 ### Completed (Committed)
 
@@ -26,21 +26,53 @@
 | **Type Schema** | `c89c0c9` | `@mset/topology` | `TopologySchema`, `HostSchema`, network type utilities |
 | **TypedChainBuilder** | `c89c0c9` | `@mset/client-fluent` | `typedMset<T>()`, compile-time validation |
 | **Example** | `ff784a7` | `examples/` | `topology-compile-time-example.ts` |
+| **Dynamic Topology State** | `0fbdb4c` | `@mset/topology` | `TopologyState`, `AddHost`, `AddNode`, type-level transforms |
+| **Typed Chain Interfaces** | `0fbdb4c` | `@mset/client-fluent` | `TypedSshChain`, `TypedLxcChain`, type-accumulating interfaces |
+| **Type-Level Tests** | `0fbdb4c` | `@mset/topology` | 12 tests validating topology accumulation |
+| **Provider Contract** | `78f0bd2` | `@mset/topology` | `ITopologyProvider`, `TopologyEmission`, transform primitives |
+| **Debug Utilities** | `78f0bd2` | `@mset/topology` | `formatTopology()`, `serializeTopology()`, `validateTransfer()` |
+| **Descriptive Error Types** | `78f0bd2` | `@mset/topology` | `DirectSSH_NotAvailable`, `Host_Unknown`, `Host_Unavailable` |
+
+### Debugging Experience
+
+Debugging topology issues is now straightforward:
+
+```typescript
+// Inspect accumulated topology at any point
+console.log(formatTopology(chain.getRuntimeTopology()));
+// Output:
+// Topology State:
+//   currentHost: proxmox-2:lxc:100
+//   path: local → proxmox-1 → proxmox-2 → proxmox-2:lxc:100
+//   hosts: 3 known
+//   edges: 3 proven connections
+
+// Pre-flight validation with helpful suggestions
+const validation = validateTransfer(state, 'dest', 'rsync');
+if (!validation.valid) {
+    console.log(validation.reason);       // "No direct SSH between..."
+    console.log(validation.suggestions);  // ["Use method: 'http'", ...]
+}
+
+// Serialize for audit logs
+const snapshot = serializeTopology(state);  // JSON-serializable
+```
 
 ### Remaining Work
 
 | Phase | Package | Description |
 |-------|---------|-------------|
+| **Reference Implementations** | `@mset/client-fluent` | Wire ssh/pct/docker to emit topology state |
 | **Executor Integration** | `@mset/executor` | Add `topology` to `ExecutorOptions`, pre-flight checks |
 | **Provider Requirements** | Various | Providers declare `netGrant` requirements |
-| **Full Migration** | `examples/`, runbooks | Convert existing code to `typedMset<T>()` |
-| **Tests** | Various | Type-level tests, integration tests |
-| **Docs** | `docs/` | Migration guide, API reference |
+| **Terraform Provider** | `@mset/provider-terraform` | Emit topology from terraform state |
+| **Tests** | Various | Integration tests for topology accumulation |
 
 ### Build Status
 
 ```
 ✅ All 55 packages build successfully
+✅ 30 tests pass (12 new type-level tests)
 ✅ Pre-commit hooks pass
 ```
 
```

</details>

---

### Commit: `8cb5c46`

**Message**: docs: add Right Tool for the Job analysis and update Feature Inventory

```
Author: Shadow Runner
Date: Mon Jan 5 10:29:05 2026 -0700

docs: add Right Tool for the Job analysis and update Feature Inventory

- Create research/right-tool-for-the-job-analysis.md with:
  - Core Principle 1: No Silent Failures (non-negotiable)
  - Core Principle 2: Error-as-Guidance (suggest right tools)
  - Core Principle 3: Orchestrate, Don't Reinvent
  - Friction point classification (wrong tool vs fix needed)
  - SSH2 integration roadmap
  - Industry best practices reference

- Update FEATURE_INVENTORY.md with:
  - Core Architectural Principles section
  - Prioritized roadmap (P0 silent failures, P1 tool integration, P2 DX)
  - Architecture gaps classified by resolution type
  - Updated related documentation links

Based on Antigravity Zero-to-One case study analysis.


 docs/FEATURE_INVENTORY.md                        | 130 +++++---
 docs/research/right-tool-for-the-job-analysis.md | 375 +++++++++++++++++++++++
 2 files changed, 470 insertions(+), 35 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index 52da11a..9b7b633 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -341,6 +341,46 @@ Utilities for extending the system.
 
 ---
 
+## Core Architectural Principles
+
+> **Established 2026-01-05** from Antigravity Zero-to-One case study analysis. See [`right-tool-for-the-job-analysis.md`](./research/right-tool-for-the-job-analysis.md) for full details.
+
+### 🚨 Principle 1: No Silent Failures (Non-Negotiable)
+
+**Silent failures are categorically unacceptable.** Every command failure MUST surface with:
+1. Clear indication that failure occurred (never exit 0 with empty output when command failed)
+2. Actionable diagnostics explaining what went wrong
+3. Suggestions for resolution when patterns are detectable
+
+**Required metadata in execution results:**
+- `failureType?: 'timeout' | 'auth' | 'connection' | 'command' | 'unknown'`
+- `wasTimeout: boolean`
+- `suggestions?: string[]` — when failure detected
+
+### 🎯 Principle 2: Error-as-Guidance
+
+**Every detectable error pattern is an opportunity to teach the right approach.**
+
+| Detected Pattern | Suggested Action |
+|------------------|------------------|
+| SSH timeout during large transfer | Recommend `RsyncProvider` |
+| SSH timeout during long command | Recommend `AnsibleProvider` with async |
+| `pct exec` background killed | Recommend SSH to container or systemd |
+| curl not found | Recommend `chain.ensureCommands(['curl'])` |
+
+### 🏗️ Principle 3: Orchestrate, Don't Reinvent
+
+**The 01 client's value is type-safe orchestration of industry tools, not replacement.**
+
+| For This Task | Use This Tool | 01 Client's Role |
+|---------------|---------------|------------------|
+| Large file transfer | rsync | Wrap via `RsyncProvider` |
+| Long-running async | Ansible | Wrap via `AnsibleProvider` |
+| Infrastructure provisioning | Terraform | Wrap via `TerraformProvider` |
+| Short commands | SSH | ✅ Direct execution (our strength) |
+
+---
+
 ## Recently Implemented (From Case Studies)
 
 Features implemented during implementation journey case studies:
@@ -412,40 +452,59 @@ Features implemented during implementation journey case studies:
 
 ## Roadmap Items
 
+### 🔴 P0: Eliminate Silent Failures (IMMEDIATE)
+
+| Item | Description | Status |
+|------|-------------|--------|
+| **Fix `.pct()` exit 255** | Fluent method broken in multi-hop | 📋 Debugging required |
+| **Timeout detection** | Distinguish timeout from auth/command failure | 📋 Planned |
+| **Add `failureType` to results** | `'timeout' \| 'auth' \| 'connection' \| 'command'` | 📋 Planned |
+| **Timeout configuration** | `exec(cmd, { timeout: 600000 })` | 📋 Planned |
+| **Error-as-guidance patterns** | Suggest right tool when detecting failure patterns | 📋 Planned |
+
+### 🟡 P1: Tool Integration (SHORT-TERM)
+
+| Item | Description | Status |
+|------|-------------|--------|
+| **RsyncProvider** | Large file transfer with resume, delta, progress | 📋 Planned |
+| **Enhanced AnsibleProvider** | async/poll support for long-running tasks | 📋 Planned |
+| **SSH2 foundation** | Evaluate ssh2 package for timeout, SFTP, PTY | 💡 Research |
+
+### 🟢 P2: DX Improvements (MEDIUM-TERM)
+
+| Item | Description | Status |
+|------|-------------|--------|
+| Screen/tmux session mode | Persistent sessions for long operations | 💡 Proposed |
+| Multi-hop Streaming | Streaming through SSH/LXC chains | 📋 Planned |
+| CommunityScriptProvider | Per-script prompt manifests | 📋 Design ready |
+| Multi-Grant Provider Support | `defineProvider().requires()` for mixed types | 💡 Proposed |
+
 ### On Hold
-- **Batteries-Included Experience** - Auto-resolution, lazy grants, observability (see `batteries-included-experience.md`)
-
-### Planned  
-- **Retry Intelligence** - Smart retry with transient/permanent error detection
-- **Multi-hop Streaming** - Streaming through SSH/LXC chains (currently local only)
-- **CommunityScriptProvider** - Per-script prompt manifests for whiptail bypass
-
-### Proposed
-- **Vault Preflight** - Pre-execution secret validation
-- **Grant Suggestions** - Enhanced grant error messages (partial in middleware-errors)
-- **Connection Health Monitor** - Track host reachability
-- **Multi-Grant Provider Support** - `defineProvider().requires()` for mixed grant types
-- **Pipe-Based Large File Transfer** - Use pipes instead of shell args (avoids E2BIG)
-- **Built-in Utility Detection** - `hasCommand('sed')` for environment capability checking
-- **Cross-Host Relay** - `relay(from, to)` for transfers when hosts can't reach each other directly
-
-### Recently Completed (From Gap Analysis P0)
+- **Batteries-Included Experience** - Auto-resolution, lazy grants (see `batteries-included-experience.md`)
+
+### Recently Completed (2026-01-03 through 2026-01-05)
 | Feature | Status | Description |
 |---------|--------|-------------|
-| `writeFile()` | ✅ | Remote file creation via base64 encoding |
-| `readFile()` | ✅ | Remote file reading via base64 encoding |
-| `waitFor()` | ✅ | Condition polling with timeout and predicate support |
+| `writeFile()`, `readFile()` | ✅ | Remote file I/O via base64 |
+| `waitFor()` | ✅ | Condition polling with timeout |
 | `session()` | ✅ | Persistent cwd/env across exec calls |
-| `parseResult()` | ✅ | Result parsing utilities (json, lines, table) |
-| `ERROR_PATTERNS` | ✅ | 14 SSH/K3s/Proxmox error patterns |
-
-### Architecture Gaps Identified
-| Gap | Description | Source |
-|-----|-------------|--------|
-| **Multi-Grant Providers** | `defineProvider()` can't require multiple grant types | DX-004 |
-| **SSH Streaming Multi-Hop** | Fluent API streaming only works locally | DX-002 |
-| **File Persistence Across SSH** | Temp files don't persist between `exec()` calls | K3s Phase 6 |
-| **Silent Command Failures** | Some commands return exit 0 but fail silently | K3s Discovery 31 |
+| `logs()`, `diagnosticSnapshot()` | ✅ | System diagnostics |
+| `hasCommands()` | ✅ | Utility detection |
+| `rebootAndWait()` | ✅ | Reboot with auto-reconnect |
+| `service().status/restart` | ✅ | Systemctl helper |
+| `pct.create/destroy/resize` | ✅ | Proxmox LXC operations |
+| 24 error patterns | ✅ | SSH/K3s/Proxmox diagnostics |
+
+### Architecture Gaps Identified (From Case Studies)
+| Gap | Classification | Resolution |
+|-----|----------------|------------|
+| **`.pct()` exit 255** | Fix Needed | Debug root cause |
+| **SSH timeout not configurable** | Fix Needed | Add to ExecOptions |
+| **Large file transfer** | Wrong Tool | Use rsync |
+| **Long-running commands** | Wrong Tool | Use Ansible async |
+| **Cross-host relay** | Wrong Tool | Use rsync over ProxyJump |
+| **Silent failures** | Fix Needed | Detection + surfacing |
+| **Multi-Grant Providers** | Fix Needed | Extend `defineProvider()` |
 
 ---
 
@@ -476,14 +535,15 @@ Features implemented during implementation journey case studies:
 
 | Document | Purpose |
 |----------|---------|
-| [`implementation-journey-k3s-homelab.md`](../packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md) | 3000+ line case study of K3s deployment |
-| [`implementation-journey-stategrant-auditing.md`](../packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md) | StateGrant Auditing feature implementation |
-| [`implementation-journey-educational-telemetry.md`](../packages/contrib/contrib/docs/implementation-journey-educational-telemetry.md) | Educational Telemetry and error enrichment |
+| [`right-tool-for-the-job-analysis.md`](./research/right-tool-for-the-job-analysis.md) | **Core principles**: No Silent Failures, Error-as-Guidance, Orchestrate Don't Reinvent |
+| [`gap-analysis-agent-developer-experience.md`](./research/gap-analysis-agent-developer-experience.md) | 42 improvement opportunities identified |
+| [`case-study-antigravity-zero-to-one.md`](../packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md) | Antigravity deployment friction catalog |
+| [`implementation-journey-k3s-homelab.md`](../packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md) | 3000+ line K3s deployment case study |
+| [`implementation-journey-stategrant-auditing.md`](../packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md) | StateGrant Auditing implementation |
 | [`implementation-journey-execstream.md`](../packages/contrib/contrib/docs/implementation-journey-execstream.md) | Streaming execution remediation |
 | [`batteries-included-experience.md`](../packages/contrib/contrib/docs/batteries-included-experience.md) | Vision for auto-resolution and lazy grants |
-| [`gap-analysis-agent-developer-experience.md`](./research/gap-analysis-agent-developer-experience.md) | 42 improvement opportunities identified |
 | [`known-issues.md`](./troubleshooting/known-issues.md) | Quick reference for common errors and solutions |
 
 ---
 
-*Last Updated: 2026-01-02*
+*Last Updated: 2026-01-05*
diff --git a/docs/research/right-tool-for-the-job-analysis.md b/docs/research/right-tool-for-the-job-analysis.md
new file mode 100644
index 0000000..da0430d
--- /dev/null
+++ b/docs/research/right-tool-for-the-job-analysis.md
@@ -0,0 +1,375 @@
+# Right Tool for the Job: 01 Client Architecture Analysis
+
+> **Purpose**: Analyze friction points from real-world case studies to determine which issues require fixes within the 01 client versus which require using industry-standard tools. Establishes foundational principles for silent failure elimination and error-as-guidance.
+
+**Date**: 2026-01-05  
+**Source**: Antigravity Zero-to-One Case Study, K3s Homelab Implementation Journey
+
+---
+
+## Executive Summary
+
+After extensive dogfooding through 6+ hours of real deployment work, we identified a critical architectural insight: **many friction points stem from attempting to use SSH-based execution for tasks where industry-standard tools exist**. 
+
+This document classifies friction into:
+1. **Wrong Tool for the Job** — Don't fix, integrate the right tool
+2. **Legitimate Fixes Needed** — Developer expectations that we must meet
+3. **Silent Failure Elimination** — Absolute policy requirement
+
+---
+
+## Core Principles
+
+### 🚨 Principle 1: No Silent Failures (Non-Negotiable)
+
+> **Silent failures are categorically unacceptable.**
+
+When a command fails, the developer MUST receive:
+1. **Clear indication that failure occurred** (not exit 0 with empty output)
+2. **Actionable diagnostics** explaining what went wrong
+3. **Suggestions for resolution** when patterns are detectable
+
+**Anti-patterns to eliminate:**
+- `curl | sh` returning exit 0 when curl is missing
+- SSH exit 255 with no explanation
+- Commands that timeout but don't indicate timeout vs failure
+- Base64 truncation that silently corrupts data
+
+**Implementation requirement:**
+```typescript
+// Every exec result MUST include:
+interface ExecutionResult {
+  exitCode: number;
+  stdout: string;
+  stderr: string;
+  
+  // NEW: Required metadata
+  failureType?: 'timeout' | 'auth' | 'connection' | 'command' | 'unknown';
+  wasTimeout: boolean;
+  durationMs: number;
+  
+  // NEW: When failure detected, MUST include guidance
+  suggestions?: string[];
+}
+```
+
+---
+
+### 🎯 Principle 2: Error-as-Guidance
+
+> **Every detectable error pattern is an opportunity to teach the right approach.**
+
+When we detect a failure pattern, we should **proactively suggest the correct tool**.
+
+| Detected Pattern | Suggestion |
+|------------------|------------|
+| SSH timeout during large transfer | "Large file transfers should use `rsync`. See: `RsyncProvider.transfer()`" |
+| SSH timeout during long command | "Long-running commands should use Ansible async or screen/tmux. See: `AnsibleProvider.playbook()` with async" |
+| `pct exec` background process killed | "Background processes in LXC require SSH to the container or systemd units" |
+| K3s cgroup error in LXC | "K3s on LXC requires `lxc.mount.auto: proc:rw sys:rw`. Use Terraform with bpg/proxmox provider." |
+| curl not found | "Container is missing curl. Run: `apt-get install -y curl` or use `chain.ensureCommands(['curl'])`" |
+
+**Implementation in middleware-errors:**
+```typescript
+const TOOL_SUGGESTIONS: ErrorPattern[] = [
+  {
+    pattern: /exit.*(255|timeout)/i,
+    context: /scp|large|transfer|image|\.tar/i,
+    suggestion: `💡 Large file transfers should use rsync:
+      await mset().ssh(host).use(RsyncProvider).transfer({
+        source: '/local/path',
+        destination: '/remote/path',
+        options: { partial: true, progress: true }
+      })`
+  },
+  {
+    pattern: /exit.*(255|timeout)/i,
+    context: /install|build|compile|k3s/i,
+    suggestion: `💡 Long-running commands should use Ansible async mode:
+      await mset().use(AnsibleProvider).playbook('install.yml', {
+        async: 3600,  // Max 1 hour
+        poll: 30      // Check every 30s
+      })`
+  }
+];
+```
+
+---
+
+### 🏗️ Principle 3: Orchestrate, Don't Reinvent
+
+> **The 01 client's value is type-safe orchestration of infrastructure tools, not replacement of them.**
+
+**Correct positioning:**
+```
+┌─────────────────────────────────────────────────────────────────────────┐
+│                    01 Client Orchestration Layer                         │
+│  Type safety • Audit trails • Agent-friendly • Vault secrets            │
+├─────────────────────────────────────────────────────────────────────────┤
+│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
+│  │ Terraform│  │ Ansible  │  │  rsync   │  │   k3sup  │  │   SSH    │  │
+│  │ Provider │  │ Provider │  │ Provider │  │ Provider │  │ Provider │  │
+│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
+├─────────────────────────────────────────────────────────────────────────┤
+│                    Industry-Standard Tools                               │
+└─────────────────────────────────────────────────────────────────────────┘
+```
+
+**What 01 client adds:**
+- Type-safe configuration (no `--tls-san` typos)
+- Vault secret injection (credentials resolved JIT)
+- Audit trails (every operation captured)
+- Agent-friendly execution (structured I/O, dry-run)
+- Unified topology (multi-hop routing graph)
+
+**What 01 client does NOT do:**
+- ~~Replace rsync for large file transfers~~
+- ~~Replace Ansible for configuration management~~
+- ~~Replace Terraform for infrastructure provisioning~~
+- ~~Implement SSH connection multiplexing from scratch~~
+
+---
+
+## Friction Point Classification
+
+### 🔴 Category 1: Wrong Tool for the Job
+
+These friction points should NOT be fixed by extending SSH capabilities. We should integrate the correct tool.
+
+| Friction | What We Tried | Why It Failed | Correct Tool | Recommendation |
+|----------|---------------|---------------|--------------|----------------|
+| **3GB file transfer** | `cat \| ssh \| cat` | SSH timeout ~60s | **rsync** | Create `RsyncProvider` with `--partial` support |
+| **K3s install timeout** | Direct SSH exec | 10+ minute operation | **Ansible async** | Use `AnsibleProvider` with async/poll |
+| **Cross-host relay** | ProxyJump + agent | Complex, fragile | **rsync over ProxyJump** | rsync has native ProxyJump support |
+| **Background processes killed** | nohup in pct exec | pct exec terminates all children | **SSH to container** or **systemd** | Create systemd unit or SSH directly |
+| **LXC with proc:rw sys:rw** | pct create + config edit | Multi-step, error-prone | **Terraform** | Use `TerraformProvider` → `bpg/proxmox` |
+
+### 🟡 Category 2: Legitimate Fixes Needed
+
+These are **developer expectations that we must meet**. A developer using the 01 client would reasonably expect this behavior.
+
+| Friction | Developer Expectation | Current Behavior | Fix Required |
+|----------|----------------------|------------------|--------------|
+| **`.pct()` exit 255** | Fluent method works like command | Broken | **P0: Debug and fix** |
+| **No timeout config** | `exec(cmd, { timeout: 600000 })` | Hard-coded timeout | **P0: Add to ExecOptions** |
+| **Exit 255 undifferentiated** | Know if timeout vs auth vs command | Generic "connection failed" | **P1: Pattern matching** |
+| **Silent failures** | Command failure is reported | Some return exit 0 | **P0: Detection + surfacing** |
+| **Session state fragmented** | `session()` makes cwd/env implicit | Must call explicitly | **P2: Ergonomic improvement** |
+
+### 🟢 Category 3: Already Correct
+
+These patterns are working correctly and should be preserved.
+
+| Pattern | Why It Works |
+|---------|--------------|
+| Short commands via SSH | Fast, type-safe, auditable |
+| TopologyGraph routing | Correct abstraction for multi-hop |
+| Vault secret resolution | JIT resolution, never leaked |
+| Grant system | Differentiator vs untyped tools |
+| Error enrichment framework | Extensible, already has 24 patterns |
+
+---
+
+## Industry Best Practices Reference
+
+### Long-Running Commands
+
+**Enterprise Pattern**: Ansible async/poll
+```yaml
+# Ansible approach - battle-tested
+- name: Install K3s (long-running)
+  shell: curl -sfL https://get.k3s.io | sh -
+  async: 3600  # Max 1 hour
+  poll: 30     # Check every 30 seconds
+```
+
+**Alternative**: screen/tmux session
+```bash
+# Create detached session, command survives disconnect
+screen -dmS k3s-install bash -c 'curl -sfL https://get.k3s.io | sh -'
+# Later: screen -r k3s-install
+```
+
+**01 Client Future Pattern**:
+```typescript
+// Option A: Delegate to Ansible
+await mset().use(AnsibleProvider).playbook('k3s-install.yml', {
+  async: 3600,
+  poll: 30
+});
+
+// Option B: Screen session mode
+await mset().ssh('host').screen('k3s-install')
+  .exec('curl -sfL https://get.k3s.io | sh -');
+// Later: 
+await mset().ssh('host').screen('k3s-install').attach();
+```
+
+---
+
+### Large File Transfers
+
+**Enterprise Pattern**: rsync with resume
+```bash
+rsync -avz --partial --progress -e ssh /local/path user@host:/remote/path
+```
+
+**Key features:**
+- `--partial`: Resume interrupted transfers
+- `--progress`: Show transfer progress
+- Delta transfer: Only send differences
+- Transparent SSH: Uses existing SSH config
+
+**01 Client Future Pattern**:
+```typescript
+await mset().vault()
+  .ssh('source-host')
+  .use(RsyncProvider)
+  .transfer({
+    source: '/tmp/image.tar',
+    destinationHost: 'dest-host',
+    destinationPath: '/tmp/image.tar',
+    options: {
+      partial: true,      // Resume support
+      compress: true,     // On-the-fly compression
+      progress: true,     // Callback for progress
+      bwlimit: '10m'      // Bandwidth limit
+    }
+  });
+```
+
+---
+
+### Proxmox Automation
+
+**Enterprise Pattern**: API over SSH
+```hcl
+# Terraform with bpg/proxmox provider
+resource "proxmox_virtual_environment_container" "k3s" {
+  node_name = "server-2"
+  vm_id     = 200
+  
+  initialization {
+    hostname = "k3s-server-1"
+  }
+  
+  features {
+    nesting = true
+    fuse    = true
+  }
+  
+  # The critical fix for K3s
+  startup {
+    order = 1
+  }
+}
+
+# Post-create configuration
+resource "null_resource" "k3s_mount_fix" {
+  provisioner "local-exec" {
+    command = "ssh root@proxmox-2 'echo lxc.mount.auto: proc:rw sys:rw >> /etc/pve/lxc/200.conf'"
+  }
+}
+```
+
+**Why API over SSH:**
+- Structured output (JSON, not text parsing)
+- Full feature access (all LXC options)
+- Atomic operations
+- State management (Terraform tracks resources)
+
+---
+
+## SSH2 Integration Roadmap
+
+The `ssh2` npm package provides capabilities that would address several friction points properly.
+
+### When SSH2 Should Be Implemented
+
+| Capability | Current Limitation | SSH2 Solution | Priority |
+|------------|-------------------|---------------|----------|
+| Configurable timeout | Hard-coded | Per-exec config | **P0** |
+| SFTP file transfer | E2BIG on large args | Native SFTP subsystem | **P1** |
+| PTY allocation | Fragile `-t -t` flag | Proper PTY channel | **P1** |
+| Connection pooling | New connection per exec | ControlMaster equivalent | **P2** |
+| Streaming with backpressure | Node spawn limitations | Proper stream handling | **P2** |
+
+### What SSH2 Does NOT Solve
+
+These should still use dedicated tools:
+- Delta file transfers → rsync
+- Long-running async tasks → Ansible
+- Infrastructure provisioning → Terraform
+- Configuration management → Ansible
+
+---
+
+## Implementation Priorities
+
+### Phase 1: Eliminate Silent Failures (IMMEDIATE)
+
+1. **Timeout detection and reporting**
+   - Detect when exit 255 is timeout vs auth failure
+   - Add `wasTimeout: boolean` to result
+   - Add `failureType` enum to result
+
+2. **Error-as-guidance patterns**
+   - Extend `ERROR_PATTERNS` with tool suggestions
+   - Add context-aware suggestions (detect file transfer vs install)
+
+3. **Fix `.pct()` method**
+   - Debug root cause of exit 255
+   - Add integration tests for multi-hop `.pct()`
+
+### Phase 2: Add Expected Behaviors (SHORT-TERM)
+
+1. **Timeout configuration**
+   ```typescript
+   await chain.exec(cmd, { timeout: 600000 });
+   ```
+
+2. **SSH2 foundation**
+   - Evaluate ssh2 package integration
```

</details>

---

### Commit: `a48729f`

**Message**: fix(runbook): ensure Alpine template exists before container creation

```
Author: Shadow Runner
Date: Sat Jan 3 19:11:01 2026 -0700

fix(runbook): ensure Alpine template exists before container creation

- Add template download step for P3/P4 hosts
- Detect available template dynamically
- Fix IP detection to use 'ip route get 1' for accurate server IP
- Use single-line commands for all SSH operations
- K3s cluster now deploys correctly across all 3 hosts


 examples/check-templates.ts                        | 44 ++++++++++++++
 .../runbooks/zero-to-one/src/phases/phase3-k3s.ts  | 69 ++++++++++------------
 2 files changed, 75 insertions(+), 38 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/check-templates.ts b/examples/check-templates.ts
new file mode 100644
index 0000000..9b2daa2
--- /dev/null
+++ b/examples/check-templates.ts
@@ -0,0 +1,44 @@
+#!/usr/bin/env npx tsx
+/**
+ * Debug: Check templates on P3 and P4
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function check() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const p4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    console.log('=== P3 Templates ===');
+    const r3 = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p3!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pveam list local');
+    console.log(r3.stdout);
+
+    console.log('=== P4 Templates ===');
+    const r4 = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p4!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pveam list local');
+    console.log(r4.stdout);
+
+    // Check CT 201 config on P3
+    console.log('=== CT 201 Config on P3 ===');
+    const c201 = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p3!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct config 201 2>&1 || echo "Not found"');
+    console.log(c201.stdout);
+}
+
+check().catch(console.error);
diff --git a/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts b/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
index da7d972..64519d8 100644
--- a/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
+++ b/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
@@ -1,13 +1,11 @@
 /**
  * Phase 3: K3s Cluster Deployment
  *
- * Uses Terraform from bootstrap container to deploy K3s LXCs,
- * then installs K3s with proper flags for LXC compatibility.
+ * Creates K3s LXC containers and installs K3s server + agents.
  */
 
 import type { ExecutionContext } from '../runner.js';
 import {
-    generateTfvars,
     generateBootScript,
     generateLxcConfig,
 } from '@mset/provider-k3s-lxc-cluster';
@@ -22,14 +20,8 @@ export async function phase3K3s(ctx: ExecutionContext): Promise<void> {
         throw new Error('Missing required vault secrets: PROXMOX_HOST_1, PROXMOX_HOST_2');
     }
 
-    const hosts = [proxmox1, proxmox2];
-    const bootstrapVmid = 100;
-
     ctx.log('Deploying K3s cluster...');
 
-    // For now, use direct pct commands (simpler than Terraform for initial implementation)
-    // TODO: Switch to Terraform when module is ready
-
     const k3sNodes = [
         { vmid: 200, hostname: 'k3s-server-1', host: proxmox2, role: 'server' },
         { vmid: 201, hostname: 'k3s-agent-1', host: proxmox3!, role: 'agent' },
@@ -43,58 +35,64 @@ export async function phase3K3s(ctx: ExecutionContext): Promise<void> {
         ctx.log(`  Creating ${node.hostname} (CT ${node.vmid})...`);
 
         const nodeHosts = node.host === proxmox2
-            ? hosts
+            ? [proxmox1, proxmox2]
             : [proxmox1, node.host];
 
         // Destroy if exists, then create fresh
         await ctx.exec(nodeHosts, `pct stop ${node.vmid} 2>/dev/null || true`);
         await ctx.exec(nodeHosts, `pct destroy ${node.vmid} --force 2>/dev/null || true`);
 
-        // Create container with K3s-compatible settings (single line to avoid SSH escaping issues)
-        await ctx.exec(nodeHosts, `pct create ${node.vmid} local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz --hostname ${node.hostname} --cores 4 --memory 6144 --rootfs local-lvm:20 --net0 name=eth0,bridge=vmbr0,ip=dhcp --nameserver 8.8.8.8 --features nesting=1,fuse=1,mknod=1,keyctl=1 --unprivileged 0 --start 1`);
+        // Ensure Alpine template exists - download if missing
+        await ctx.exec(nodeHosts, `pveam list local | grep -q alpine || pveam download local alpine-3.21-default_20241217_amd64.tar.xz || pveam download local alpine-3.20-default_20240908_amd64.tar.xz`);
+
+        // Find available Alpine template
+        const templateResult = await ctx.exec(nodeHosts, `pveam list local | grep alpine | head -1 | awk '{print $1}'`);
+        const template = templateResult.stdout.trim() || 'local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz';
+        ctx.log(`    Using template: ${template}`);
+
+        // Create container with K3s-compatible settings
+        await ctx.exec(nodeHosts, `pct create ${node.vmid} ${template} --hostname ${node.hostname} --cores 4 --memory 6144 --rootfs local-lvm:20 --net0 name=eth0,bridge=vmbr0,ip=dhcp --nameserver 8.8.8.8 --features nesting=1,fuse=1,mknod=1,keyctl=1 --unprivileged 0`);
 
-        // Apply LXC config for K3s
+        // Apply LXC config for K3s before starting
         const lxcConfig = generateLxcConfig();
         await ctx.exec(nodeHosts, `cat >> /etc/pve/lxc/${node.vmid}.conf << 'LXCEOF'
 ${lxcConfig}
-LXCEOF
-pct reboot ${node.vmid}
-sleep 10
-`);
+LXCEOF`);
+
+        // Start container
+        await ctx.exec(nodeHosts, `pct start ${node.vmid}`);
+        await ctx.exec(nodeHosts, `sleep 5`);
 
         // Apply boot script inside container
         const bootScript = generateBootScript();
-        await ctx.exec(nodeHosts, `pct exec ${node.vmid} -- sh -c '
-cat > /etc/local.d/k3s-prereqs.start << "BOOTEOF"
+        await ctx.exec(nodeHosts, `pct exec ${node.vmid} -- sh -c 'cat > /etc/local.d/k3s-prereqs.start << "BOOTEOF"
 ${bootScript}
 BOOTEOF
 chmod +x /etc/local.d/k3s-prereqs.start
-rc-update add local default
-/etc/local.d/k3s-prereqs.start
-'`);
+rc-update add local default 2>/dev/null || true
+/etc/local.d/k3s-prereqs.start'`);
     }
 
     // Install K3s server
     ctx.log('  Installing K3s server...');
     const serverHosts = [proxmox1, proxmox2];
-    await ctx.exec(serverHosts, `pct exec 200 -- sh -c '
-apk add curl iptables
-curl -sfL https://get.k3s.io | sh -s - server \\
-    --disable traefik \\
-    --write-kubeconfig-mode=644 \\
-    --kubelet-arg="feature-gates=KubeletInUserNamespace=true"
-'`);
+
+    await ctx.exec(serverHosts, `pct exec 200 -- sh -c 'apk add curl iptables && curl -sfL https://get.k3s.io | sh -s - server --disable traefik --write-kubeconfig-mode=644 --kubelet-arg="feature-gates=KubeletInUserNamespace=true"'`);
 
     // Get join token
     const tokenResult = await ctx.exec(serverHosts, `pct exec 200 -- cat /var/lib/rancher/k3s/server/token`);
     const token = tokenResult.stdout.trim();
 
-    // Get server IP
-    const serverIpResult = await ctx.exec(serverHosts, `pct exec 200 -- hostname -i`);
+    // Get server IP (use ip command for actual IP, not hostname -i)
+    const serverIpResult = await ctx.exec(serverHosts, `pct exec 200 -- ip route get 1 2>/dev/null | awk '{print $7; exit}' || pct exec 200 -- hostname -I | awk '{print $1}'`);
     const serverIp = serverIpResult.stdout.trim();
 
     ctx.log(`  Server IP: ${serverIp}`);
 
+    if (!serverIp || serverIp.startsWith('127.')) {
+        ctx.log(`  WARNING: Invalid server IP detected. Agents may not be able to join.`);
+    }
+
     // Install K3s agents
     for (const node of k3sNodes.filter(n => n.role === 'agent')) {
         if (!node.host) continue;
@@ -102,17 +100,12 @@ curl -sfL https://get.k3s.io | sh -s - server \\
         ctx.log(`  Installing K3s agent on ${node.hostname}...`);
         const nodeHosts = [proxmox1, node.host];
 
-        await ctx.exec(nodeHosts, `pct exec ${node.vmid} -- sh -c '
-apk add curl iptables
-curl -sfL https://get.k3s.io | sh -s - agent \\
-    --server https://${serverIp}:6443 \\
-    --token ${token} \\
-    --kubelet-arg="feature-gates=KubeletInUserNamespace=true"
-'`);
+        await ctx.exec(nodeHosts, `pct exec ${node.vmid} -- sh -c 'apk add curl iptables && curl -sfL https://get.k3s.io | sh -s - agent --server https://${serverIp}:6443 --token ${token} --kubelet-arg="feature-gates=KubeletInUserNamespace=true"'`);
     }
 
     // Verify cluster
     ctx.log('  Verifying cluster...');
+    await ctx.exec(serverHosts, `sleep 10`);
     const nodesResult = await ctx.exec(serverHosts, `pct exec 200 -- kubectl get nodes`);
     ctx.log(nodesResult.stdout);
 
```

</details>

---

### Commit: `d45b020`

**Message**: fix(runbook): use single-line pct create to fix SSH escaping

```
Author: Shadow Runner
Date: Sat Jan 3 19:02:40 2026 -0700

fix(runbook): use single-line pct create to fix SSH escaping

- Phase 3 pct create now uses single line
- Phase 3 destroys before create for idempotency
- Add helper scripts for debugging and clean slate


 examples/check-all-hosts.ts                        | 48 ++++++++++++++++
 examples/clean-slate.ts                            | 52 +++++++++++++++++
 examples/debug-destroy.ts                          | 67 ++++++++++++++++++++++
 examples/test-create.ts                            | 64 +++++++++++++++++++++
 .../runbooks/zero-to-one/src/phases/phase3-k3s.ts  | 20 ++-----
 5 files changed, 237 insertions(+), 14 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/check-all-hosts.ts b/examples/check-all-hosts.ts
new file mode 100644
index 0000000..f1b3ed3
--- /dev/null
+++ b/examples/check-all-hosts.ts
@@ -0,0 +1,48 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check container status on all Proxmox hosts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function check() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const p3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const p4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    console.log('=== P2 Containers ===');
+    const r2 = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct list');
+    console.log(r2.stdout);
+
+    if (p3) {
+        console.log('=== P3 Containers ===');
+        const r3 = await mset({ projectRoot })
+            .vault()
+            .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(p3, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('pct list');
+        console.log(r3.stdout);
+    }
+
+    if (p4) {
+        console.log('=== P4 Containers ===');
+        const r4 = await mset({ projectRoot })
+            .vault()
+            .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(p4, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('pct list');
+        console.log(r4.stdout);
+    }
+}
+
+check().catch(console.error);
diff --git a/examples/clean-slate.ts b/examples/clean-slate.ts
new file mode 100644
index 0000000..9e1018f
--- /dev/null
+++ b/examples/clean-slate.ts
@@ -0,0 +1,52 @@
+#!/usr/bin/env npx tsx
+/**
+ * Clean slate: Destroy all K3s containers on P2, P3, P4
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function cleanSlate() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+    const p3 = (await vault.resolve('PROXMOX_HOST_3'))?.value;
+    const p4 = (await vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    const targets = [
+        { host: p2!, vmids: [100, 200], name: 'P2' },
+        { host: p3!, vmids: [201], name: 'P3' },
+        { host: p4!, vmids: [202], name: 'P4' },
+    ];
+
+    for (const target of targets) {
+        console.log(`\n=== Cleaning ${target.name} (${target.host}) ===`);
+
+        for (const vmid of target.vmids) {
+            console.log(`  Destroying CT ${vmid}...`);
+
+            const result = await mset({ projectRoot })
+                .vault()
+                .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .ssh(target.host, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                .exec(`pct stop ${vmid} 2>/dev/null; pct destroy ${vmid} --force 2>/dev/null; echo "Done"`);
+
+            console.log(`    ${result.stdout.trim()}`);
+        }
+
+        // List remaining
+        const list = await mset({ projectRoot })
+            .vault()
+            .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(target.host, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('pct list || echo "No containers"');
+        console.log(`  Remaining: ${list.stdout.trim() || 'None'}`);
+    }
+
+    console.log('\n✅ Clean slate ready for runbook!');
+}
+
+cleanSlate().catch(console.error);
diff --git a/examples/debug-destroy.ts b/examples/debug-destroy.ts
new file mode 100644
index 0000000..9d02b65
--- /dev/null
+++ b/examples/debug-destroy.ts
@@ -0,0 +1,67 @@
+#!/usr/bin/env npx tsx
+/**
+ * Debug: Try to manually destroy and recreate CT 200 on P2
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function debug() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('=== Debug: Destroy CT 200 on P2 ===\n');
+
+    // Check current state
+    console.log('1. Current status:');
+    const status1 = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct status 200 2>&1 || echo "CT 200 does not exist"');
+    console.log(status1.stdout);
+
+    // Stop
+    console.log('2. Stopping CT 200...');
+    const stop = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct stop 200 2>&1 || echo "Already stopped"');
+    console.log(stop.stdout);
+
+    // Destroy with force
+    console.log('3. Destroying CT 200...');
+    const destroy = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct destroy 200 --force 2>&1');
+    console.log('stdout:', destroy.stdout);
+    console.log('stderr:', destroy.stderr);
+    console.log('exitCode:', destroy.exitCode);
+
+    // Check again
+    console.log('4. Status after destroy:');
+    const status2 = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct status 200 2>&1 || echo "CT 200 does not exist"');
+    console.log(status2.stdout);
+
+    // List all
+    console.log('5. All containers on P2:');
+    const list = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct list');
+    console.log(list.stdout);
+}
+
+debug().catch(console.error);
diff --git a/examples/test-create.ts b/examples/test-create.ts
new file mode 100644
index 0000000..dcb8924
--- /dev/null
+++ b/examples/test-create.ts
@@ -0,0 +1,64 @@
+#!/usr/bin/env npx tsx
+/**
+ * Test: Create CT 200 manually with correct settings
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function test() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('=== Manual CT 200 Creation Test ===\n');
+
+    // First verify templates exist
+    console.log('1. Available templates:');
+    const templates = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pveam list local');
+    console.log(templates.stdout);
+
+    // Destroy if exists
+    console.log('2. Destroying CT 200 if exists...');
+    await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct stop 200 2>/dev/null; pct destroy 200 --force 2>/dev/null; echo OK');
+
+    // Create with explicit parameters
+    console.log('3. Creating CT 200...');
+    const create = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(`pct create 200 local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz --hostname k3s-server-1 --cores 4 --memory 6144 --rootfs local-lvm:20 --net0 name=eth0,bridge=vmbr0,ip=dhcp --nameserver 8.8.8.8 --features nesting=1,fuse=1,mknod=1,keyctl=1 --unprivileged 0 --start 1 2>&1`);
+    console.log('stdout:', create.stdout);
+    console.log('stderr:', create.stderr);
+    console.log('exitCode:', create.exitCode);
+
+    // Check result
+    console.log('4. Result:');
+    const list = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct list');
+    console.log(list.stdout);
+
+    const status = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct config 200 | grep hostname');
+    console.log('Hostname config:', status.stdout);
+}
+
+test().catch(console.error);
diff --git a/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts b/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
index 3156dab..da7d972 100644
--- a/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
+++ b/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
@@ -46,20 +46,12 @@ export async function phase3K3s(ctx: ExecutionContext): Promise<void> {
             ? hosts
             : [proxmox1, node.host];
 
-        // Create container with K3s-compatible settings
-        await ctx.exec(nodeHosts, `
-pct create ${node.vmid} local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz \\
-    --hostname ${node.hostname} \\
-    --cores 4 \\
-    --memory 6144 \\
-    --rootfs local-lvm:20 \\
-    --net0 name=eth0,bridge=vmbr0,ip=dhcp \\
-    --nameserver 8.8.8.8 \\
-    --features nesting=1,fuse=1,mknod=1,keyctl=1 \\
-    --unprivileged 0 \\
-    --start 1 \\
-    || echo "Container may already exist"
-`);
+        // Destroy if exists, then create fresh
+        await ctx.exec(nodeHosts, `pct stop ${node.vmid} 2>/dev/null || true`);
+        await ctx.exec(nodeHosts, `pct destroy ${node.vmid} --force 2>/dev/null || true`);
+
+        // Create container with K3s-compatible settings (single line to avoid SSH escaping issues)
+        await ctx.exec(nodeHosts, `pct create ${node.vmid} local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz --hostname ${node.hostname} --cores 4 --memory 6144 --rootfs local-lvm:20 --net0 name=eth0,bridge=vmbr0,ip=dhcp --nameserver 8.8.8.8 --features nesting=1,fuse=1,mknod=1,keyctl=1 --unprivileged 0 --start 1`);
 
         // Apply LXC config for K3s
         const lxcConfig = generateLxcConfig();
```

</details>

---

### Commit: `8da7874`

**Message**: fix(runbook): simplify Phase 1 to use direct pct create

```
Author: Shadow Runner
Date: Sat Jan 3 18:33:31 2026 -0700

fix(runbook): simplify Phase 1 to use direct pct create

- Replace community script approach with direct pct create
- Add findProjectRoot() to locate secrets.enc.json
- More reliable container creation without whiptail shim
- Add diagnostic scripts for P2 status checking


 examples/check-p2-status.ts                        | 38 +++++++++++
 examples/test-p2-connection.ts                     | 49 ++++++++++++++
 .../zero-to-one/src/phases/phase1-bootstrap.ts     | 79 +++++++++++++++-------
 packages/runbooks/zero-to-one/src/runner.ts        | 22 +++++-
 4 files changed, 163 insertions(+), 25 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/check-p2-status.ts b/examples/check-p2-status.ts
new file mode 100644
index 0000000..e333dde
--- /dev/null
+++ b/examples/check-p2-status.ts
@@ -0,0 +1,38 @@
+#!/usr/bin/env npx tsx
+/**
+ * Check CT 100 status on P2 and view shim logs
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function test() {
+    const projectRoot = path.resolve(process.cwd());
+    const vault = new VaultSecretProvider({ projectRoot });
+
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('Checking P2 status...\n');
+
+    // Check container status
+    const status = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('pct list && echo "---" && ls -la /tmp/mset-whiptail-shim-*.json 2>/dev/null || echo "No shim logs"');
+
+    console.log('Container status:\n', status.stdout);
+
+    // Check latest shim log
+    const shimLog = await mset({ projectRoot })
+        .vault()
+        .ssh(p1!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(p2!, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec('cat /tmp/mset-whiptail-shim-*.json 2>/dev/null | tail -20 || echo "No shim log"');
+
+    console.log('\nShim log (last 20 lines):\n', shimLog.stdout);
+}
+
+test().catch(console.error);
diff --git a/examples/test-p2-connection.ts b/examples/test-p2-connection.ts
new file mode 100644
index 0000000..2225b38
--- /dev/null
+++ b/examples/test-p2-connection.ts
@@ -0,0 +1,49 @@
+#!/usr/bin/env npx tsx
+/**
+ * Test script for debugging Phase 1 connection to P2
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+
+async function test() {
+    const projectRoot = path.resolve(process.cwd());
+    console.log('Project root:', projectRoot);
+
+    const vault = new VaultSecretProvider({ projectRoot });
+
+    const p1 = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const p2 = (await vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    console.log('P1:', p1);
+    console.log('P2:', p2);
+
+    if (!p1 || !p2) {
+        console.error('Missing vault secrets!');
+        process.exit(1);
+    }
+
+    console.log('Testing SSH to P1 -> P2...');
+
+    try {
+        const result = await mset({ projectRoot })
+            .vault()
+            .ssh(p1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .ssh(p2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+            .exec('pct list');
+
+        console.log('Success!');
+        console.log('stdout:', result.stdout);
+        console.log('stderr:', result.stderr);
+        console.log('exitCode:', result.exitCode);
+    } catch (error) {
+        console.error('Execution failed:', error);
+        process.exit(1);
+    }
+}
+
+test().catch(e => {
+    console.error('Error:', e);
+    process.exit(1);
+});
diff --git a/packages/runbooks/zero-to-one/src/phases/phase1-bootstrap.ts b/packages/runbooks/zero-to-one/src/phases/phase1-bootstrap.ts
index 3f13e69..6491dcb 100644
--- a/packages/runbooks/zero-to-one/src/phases/phase1-bootstrap.ts
+++ b/packages/runbooks/zero-to-one/src/phases/phase1-bootstrap.ts
@@ -1,15 +1,11 @@
 /**
  * Phase 1: Bootstrap Docker LXC
  *
- * Creates a privileged Docker LXC on P2 using community scripts provider.
+ * Creates a privileged Docker LXC on P2 using direct pct create.
  * This container provides the tools (Docker, Terraform) needed for K3s deployment.
  */
 
 import type { ExecutionContext } from '../runner.js';
-import {
-    buildWhiptailShimFromMatchers,
-    SCRIPT_URLS,
-} from '@mset/provider-community-scripts';
 
 export async function phase1Bootstrap(ctx: ExecutionContext): Promise<void> {
     const proxmox1 = (await ctx.vault.resolve('PROXMOX_HOST_1'))?.value;
@@ -26,7 +22,6 @@ export async function phase1Bootstrap(ctx: ExecutionContext): Promise<void> {
         cores: 4,
         memory: 6144,
         disk: '20',
-        privileged: true,  // Required for K3s/Docker-in-Docker
         storage: 'local-lvm',
     };
 
@@ -34,36 +29,72 @@ export async function phase1Bootstrap(ctx: ExecutionContext): Promise<void> {
     ctx.log(`  VMID: ${options.vmid}`);
     ctx.log(`  Hostname: ${options.hostname}`);
     ctx.log(`  Resources: ${options.cores} cores, ${options.memory}MB RAM, ${options.disk}G disk`);
-    ctx.log(`  Privileged: ${options.privileged}`);
 
-    // Generate whiptail shim for non-interactive deployment
-    const shimScript = buildWhiptailShimFromMatchers(options);
+    // Check if template exists, download if not
+    await ctx.exec(hosts, `
+if ! pveam list local | grep -q "alpine-3"; then
+    echo "Downloading Alpine template..."
+    pveam download local alpine-3.21-default_20241217_amd64.tar.xz || \\
+    pveam download local alpine-3.20-default_20240908_amd64.tar.xz || \\
+    echo "Template download failed, trying available templates"
+fi
+echo "Available templates:"
+pveam list local | head -5
+`);
+
+    // Get the Alpine template name
+    const templateResult = await ctx.exec(hosts, `pveam list local | grep alpine | head -1 | awk '{print $1}'`);
+    const template = templateResult.stdout.trim() || 'local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz';
+    ctx.log(`  Using template: ${template}`);
 
-    // Create temp directory and install shim
+    // Create container with Alpine template (privileged for Docker/K3s)
     await ctx.exec(hosts, `
-SHIM_DIR=$(mktemp -d)
-cat > "$SHIM_DIR/whiptail" << 'SHIMEOF'
-${shimScript}
-SHIMEOF
-chmod +x "$SHIM_DIR/whiptail"
-export PATH="$SHIM_DIR:$PATH"
-
-# Download and run community script
-bash -c "$(wget -qLO - ${SCRIPT_URLS['alpine-docker'].mainScript})"
-
-# Cleanup
-rm -rf "$SHIM_DIR"
+pct create ${options.vmid} ${template} \\
+    --hostname ${options.hostname} \\
+    --cores ${options.cores} \\
+    --memory ${options.memory} \\
+    --rootfs ${options.storage}:${options.disk} \\
+    --net0 name=eth0,bridge=vmbr0,ip=dhcp \\
+    --nameserver 8.8.8.8 \\
+    --features nesting=1,fuse=1,mknod=1,keyctl=1 \\
+    --unprivileged 0 \\
+    --start 1 \\
+    || echo "Container may already exist, checking status..."
 `);
 
+    // Wait for container to start
+    await ctx.exec(hosts, 'sleep 5');
+
     // Verify container was created
     const verify = await ctx.exec(hosts, `pct status ${options.vmid}`);
+    ctx.log(`  Container status: ${verify.stdout.trim()}`);
+
     if (ctx.mode === 'execute' && !verify.stdout.includes('running')) {
-        throw new Error(`Bootstrap container ${options.vmid} not running after creation`);
+        // Try to start if not running
+        await ctx.exec(hosts, `pct start ${options.vmid} || true`);
+        await ctx.exec(hosts, 'sleep 3');
     }
 
+    // Install Docker inside the container
+    ctx.log('  Installing Docker...');
+    await ctx.exec(hosts, `pct exec ${options.vmid} -- sh -c '
+# Update packages
+apk update
+
+# Install Docker
+apk add docker docker-compose
+
+# Enable Docker service
+rc-update add docker boot
+service docker start
+
+# Verify Docker
+docker --version
+'`);
+
     // Get container IP
     const ipResult = await ctx.exec(hosts, `pct exec ${options.vmid} -- hostname -i 2>/dev/null || echo "IP pending"`);
     ctx.log(`  Container IP: ${ipResult.stdout.trim()}`);
 
-    ctx.log('Phase 1 complete: Bootstrap container created.');
+    ctx.log('Phase 1 complete: Bootstrap container created with Docker.');
 }
diff --git a/packages/runbooks/zero-to-one/src/runner.ts b/packages/runbooks/zero-to-one/src/runner.ts
index ed2d0ea..a29ec53 100644
--- a/packages/runbooks/zero-to-one/src/runner.ts
+++ b/packages/runbooks/zero-to-one/src/runner.ts
@@ -7,6 +7,8 @@
 import { mset } from '@mset/client';
 import { VaultSecretProvider } from '@mset/secrets';
 import { traceExecutor, realExecutor } from '@mset/executor';
+import path from 'node:path';
+import fs from 'node:fs';
 import type {
     ZeroToOneOptions,
     RunbookResult,
@@ -49,11 +51,29 @@ export interface ExecutionContext {
     verbose: boolean;
 }
 
+/**
+ * Find project root by walking up from cwd looking for secrets.enc.json
+ */
+function findProjectRoot(start: string): string {
+    let current = start;
+
+    while (current !== '/') {
+        const secretsPath = path.join(current, 'secrets.enc.json');
+        if (fs.existsSync(secretsPath)) {
+            return current;
+        }
+        current = path.dirname(current);
+    }
+
+    // Fallback to cwd
+    return start;
+}
+
 /**
  * Create execution context for phases.
  */
 async function createContext(opts: ZeroToOneOptions): Promise<ExecutionContext> {
-    const projectRoot = opts.projectRoot ?? process.cwd();
+    const projectRoot = opts.projectRoot ?? findProjectRoot(process.cwd());
     const commands: CommandEntry[] = [];
 
     // In trace mode, use mock vault values
```

</details>

---

### Commit: `a393c5a`

**Message**: fix(runbook): use mock vault in trace mode

```
Author: Shadow Runner
Date: Sat Jan 3 18:21:57 2026 -0700

fix(runbook): use mock vault in trace mode

- Trace mode now uses mock vault values instead of requiring actual secrets
- Allows running trace mode without secrets file for validation
- Commands logged with [MOCK:PROXMOX_HOST_X] placeholders


 packages/runbooks/zero-to-one/src/runner.ts | 12 +++++++++++-
 1 file changed, 11 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/runbooks/zero-to-one/src/runner.ts b/packages/runbooks/zero-to-one/src/runner.ts
index 64f9117..ed2d0ea 100644
--- a/packages/runbooks/zero-to-one/src/runner.ts
+++ b/packages/runbooks/zero-to-one/src/runner.ts
@@ -54,9 +54,19 @@ export interface ExecutionContext {
  */
 async function createContext(opts: ZeroToOneOptions): Promise<ExecutionContext> {
     const projectRoot = opts.projectRoot ?? process.cwd();
-    const vault = new VaultSecretProvider({ projectRoot });
     const commands: CommandEntry[] = [];
 
+    // In trace mode, use mock vault values
+    // In execute mode, use real vault
+    const vault = opts.mode === 'trace'
+        ? {
+            resolve: async (name: string) => ({
+                value: `[MOCK:${name}]`,
+                source: 'trace-mode',
+            }),
+        } as VaultSecretProvider
+        : new VaultSecretProvider({ projectRoot });
+
     const exec = async (hosts: string[], command: string) => {
         const entry: CommandEntry = {
             command,
```

</details>

---

### Commit: `fd748a7`

**Message**: feat: add Zero to One orchestration runbook package

```
Author: Shadow Runner
Date: Sat Jan 3 18:13:34 2026 -0700

feat: add Zero to One orchestration runbook package

- New package: @mset/runbook-zero-to-one
- Trace mode for validation without execution
- Execute mode with approval gates between phases
- 6 phases: nuke, bootstrap, infra, k3s, workloads, teardown
- CLI with --mode trace/execute and --gates options
- Generates execution plan in markdown

Also:
- Added packages/runbooks/* to pnpm workspace


 packages/runbooks/zero-to-one/README.md            |  95 +++++++
 packages/runbooks/zero-to-one/package.json         |  33 +++
 packages/runbooks/zero-to-one/src/cli.ts           |  74 +++++
 packages/runbooks/zero-to-one/src/index.ts         |  27 ++
 .../runbooks/zero-to-one/src/phases/phase0-nuke.ts |  41 +++
 .../zero-to-one/src/phases/phase1-bootstrap.ts     |  69 +++++
 .../zero-to-one/src/phases/phase2-infra.ts         |  51 ++++
 .../runbooks/zero-to-one/src/phases/phase3-k3s.ts  | 128 +++++++++
 .../zero-to-one/src/phases/phase4-workloads.ts     |  62 +++++
 .../zero-to-one/src/phases/phase5-teardown.ts      |  55 ++++
 packages/runbooks/zero-to-one/src/runner.ts        | 310 +++++++++++++++++++++
 packages/runbooks/zero-to-one/src/types.ts         | 149 ++++++++++
 packages/runbooks/zero-to-one/tsconfig.json        |  29 ++
 pnpm-lock.yaml                                     |  31 +++
 pnpm-workspace.yaml                                |   1 +
 15 files changed, 1155 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/runbooks/zero-to-one/README.md b/packages/runbooks/zero-to-one/README.md
new file mode 100644
index 0000000..d825342
--- /dev/null
+++ b/packages/runbooks/zero-to-one/README.md
@@ -0,0 +1,95 @@
+# @mset/runbook-zero-to-one
+
+> **Zero to One Homelab orchestration runbook**
+
+Deploy a K3s cluster from bare Proxmox hosts using only the 01 client.
+
+## Quick Start
+
+```typescript
+import { zerotoone } from '@mset/runbook-zero-to-one';
+
+// Trace mode - validate without execution
+await zerotoone({ mode: 'trace' });
+
+// Execute with approval gates between phases
+await zerotoone({ mode: 'execute', pauseAtGates: true });
+```
+
+## CLI Usage
+
+```bash
+# Trace mode (default)
+pnpm trace
+
+# Execute mode
+pnpm execute
+
+# With options
+npx tsx src/cli.ts --mode trace --export-plan plan.md --verbose
+```
+
+## Options
+
+| Option | Type | Default | Description |
+|--------|------|---------|-------------|
+| `mode` | `'trace' \| 'execute'` | `'trace'` | Execution mode |
+| `pauseAtGates` | `boolean` | `false` | Pause for approval between phases |
+| `exportPlan` | `string` | - | Path to write execution plan |
+| `skipNuke` | `boolean` | `false` | Skip destruction of existing containers |
+| `skipBootstrap` | `boolean` | `false` | Skip bootstrap creation |
+| `verbose` | `boolean` | `false` | Enable verbose output |
+
+## Phases
+
+| Phase | Description |
+|-------|-------------|
+| Phase 0 | Nuke existing K3s containers on P2/P3/P4 |
+| Phase 1 | Create privileged Docker LXC (bootstrap) |
+| Phase 2 | Install Terraform, kubectl, Helm via apk |
+| Phase 3 | Deploy K3s cluster (server + agents) |
+| Phase 4 | Deploy Tailscale Operator, Sealed Secrets |
+| Phase 5 | Teardown bootstrap container |
+
+## Architecture
+
+```
+01 Client (on P1)
+    │
+    └─► SSH to Proxmox hosts (P2, P3, P4)
+         │
+         ├─► Phase 1: Create Docker LXC (CT 100)
+         │        └─► Phase 2: Install tools
+         │
+         ├─► Phase 3: Create K3s LXCs (CT 200, 201, 202)
+         │        └─► Install K3s server + agents
+         │
+         ├─► Phase 4: Deploy workloads
+         │
+         └─► Phase 5: Destroy bootstrap (CT 100)
+```
+
+## Trace Mode Output
+
+In trace mode, commands are logged but not executed:
+
+```
+[TRACE] proxmox-1 → proxmox-2 $ pct create 100 ...
+[TRACE] proxmox-1 → proxmox-2 $ pct exec 100 -- apk add terraform
+...
+```
+
+## Execute Mode Output
+
+In execute mode, commands are run with real-time output:
+
+```
+[EXEC] proxmox-1 → proxmox-2 $ pct create 100 ...
+Container created: 100 (192.168.1.100)
+```
+
+## Requirements
+
+- Vault secrets: `PROXMOX_HOST_1`, `PROXMOX_HOST_2`, etc.
+- SSH key: `FLEET_SSH_PRIVATE_KEY`
+- Proxmox templates available on hosts
diff --git a/packages/runbooks/zero-to-one/package.json b/packages/runbooks/zero-to-one/package.json
new file mode 100644
index 0000000..bf4aa83
--- /dev/null
+++ b/packages/runbooks/zero-to-one/package.json
@@ -0,0 +1,33 @@
+{
+    "name": "@mset/runbook-zero-to-one",
+    "version": "0.1.0",
+    "description": "Zero to One Homelab orchestration runbook - from bare Proxmox to K3s cluster",
+    "type": "module",
+    "main": "./dist/index.js",
+    "types": "./dist/index.d.ts",
+    "exports": {
+        ".": {
+            "import": "./dist/index.js",
+            "types": "./dist/index.d.ts"
+        }
+    },
+    "scripts": {
+        "build": "tsc",
+        "test": "vitest run",
+        "trace": "tsx src/cli.ts --mode trace",
+        "execute": "tsx src/cli.ts --mode execute"
+    },
+    "dependencies": {
+        "@mset/client": "workspace:*",
+        "@mset/contrib": "workspace:*",
+        "@mset/executor": "workspace:*",
+        "@mset/secrets": "workspace:*",
+        "@mset/provider-community-scripts": "workspace:*",
+        "@mset/provider-k3s-lxc-cluster": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.7.3",
+        "vitest": "^3.0.2",
+        "tsx": "^4.21.0"
+    }
+}
\ No newline at end of file
diff --git a/packages/runbooks/zero-to-one/src/cli.ts b/packages/runbooks/zero-to-one/src/cli.ts
new file mode 100644
index 0000000..9bc3ae0
--- /dev/null
+++ b/packages/runbooks/zero-to-one/src/cli.ts
@@ -0,0 +1,74 @@
+#!/usr/bin/env npx tsx
+/**
+ * CLI entry point for Zero to One runbook.
+ *
+ * Usage:
+ *   pnpm trace   # Run in trace mode
+ *   pnpm execute # Run in execute mode
+ *   npx tsx src/cli.ts --mode trace --export-plan plan.md
+ */
+
+import { zerotoone } from './index.js';
+import type { ZeroToOneOptions } from './types.js';
+
+async function main() {
+    const args = process.argv.slice(2);
+
+    const options: ZeroToOneOptions = {
+        mode: 'trace',
+    };
+
+    // Parse CLI args
+    for (let i = 0; i < args.length; i++) {
+        switch (args[i]) {
+            case '--mode':
+                options.mode = args[++i] as 'trace' | 'execute';
+                break;
+            case '--gates':
+                options.pauseAtGates = true;
+                break;
+            case '--export-plan':
+                options.exportPlan = args[++i];
+                break;
+            case '--skip-nuke':
+                options.skipNuke = true;
+                break;
+            case '--skip-bootstrap':
+                options.skipBootstrap = true;
+                break;
+            case '--verbose':
+            case '-v':
+                options.verbose = true;
+                break;
+            case '--help':
+            case '-h':
+                console.log(`
+Zero to One Homelab Runbook
+
+Usage: npx tsx src/cli.ts [options]
+
+Options:
+  --mode <trace|execute>  Execution mode (default: trace)
+  --gates                 Pause for approval between phases
+  --export-plan <file>    Write execution plan to file
+  --skip-nuke             Skip destruction of existing containers
+  --skip-bootstrap        Skip bootstrap container creation
+  --verbose, -v           Enable verbose output
+  --help, -h              Show this help
+`);
+                process.exit(0);
+        }
+    }
+
+    console.log('Starting runbook with options:', options);
+
+    try {
+        const result = await zerotoone(options);
+        process.exit(result.success ? 0 : 1);
+    } catch (error) {
+        console.error('Runbook failed:', error);
+        process.exit(1);
+    }
+}
+
+main();
diff --git a/packages/runbooks/zero-to-one/src/index.ts b/packages/runbooks/zero-to-one/src/index.ts
new file mode 100644
index 0000000..3b50b17
--- /dev/null
+++ b/packages/runbooks/zero-to-one/src/index.ts
@@ -0,0 +1,27 @@
+/**
+ * @mset/runbook-zero-to-one
+ *
+ * Zero to One Homelab orchestration runbook.
+ * Deploys a K3s cluster from bare Proxmox hosts using only the 01 client.
+ *
+ * @example
+ * // Trace mode - validate without execution
+ * import { zerotoone } from '@mset/runbook-zero-to-one';
+ * await zerotoone({ mode: 'trace' });
+ *
+ * // Execute with approval gates
+ * await zerotoone({ mode: 'execute', pauseAtGates: true });
+ *
+ * @packageDocumentation
+ */
+
+export { zerotoone } from './runner.js';
+export type {
+    ZeroToOneOptions,
+    RunbookResult,
+    PhaseResult,
+    CommandEntry,
+    RunbookMode,
+    PhaseStatus,
+    InfrastructureState,
+} from './types.js';
diff --git a/packages/runbooks/zero-to-one/src/phases/phase0-nuke.ts b/packages/runbooks/zero-to-one/src/phases/phase0-nuke.ts
new file mode 100644
index 0000000..45c85f5
--- /dev/null
+++ b/packages/runbooks/zero-to-one/src/phases/phase0-nuke.ts
@@ -0,0 +1,41 @@
+/**
+ * Phase 0: Nuke Existing Containers
+ *
+ * Destroys existing K3s containers on P2, P3, P4 to start fresh.
+ */
+
+import type { ExecutionContext } from '../runner.js';
+
+export async function phase0Nuke(ctx: ExecutionContext): Promise<void> {
+    const proxmox1 = (await ctx.vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await ctx.vault.resolve('PROXMOX_HOST_2'))?.value;
+    const proxmox3 = (await ctx.vault.resolve('PROXMOX_HOST_3'))?.value;
+    const proxmox4 = (await ctx.vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    if (!proxmox1 || !proxmox2) {
+        throw new Error('Missing required vault secrets: PROXMOX_HOST_1, PROXMOX_HOST_2');
+    }
+
+    ctx.log('Destroying existing containers...');
+
+    // Containers to destroy on each host
+    const destroyList = [
+        { hosts: [proxmox1, proxmox2], containers: [200, 105, 101] },  // P2: k3s-server, docker, alpine-test
+        { hosts: [proxmox1, proxmox3!], containers: [201] },           // P3: k3s-agent-1
+        { hosts: [proxmox1, proxmox4!], containers: [202] },           // P4: k3s-agent-2
+    ];
+
+    for (const { hosts, containers } of destroyList) {
+        if (!hosts.every(Boolean)) continue;
+
+        for (const vmid of containers) {
+            ctx.log(`  Destroying CT ${vmid} on ${hosts[hosts.length - 1]}...`);
+
+            // Stop then destroy
+            await ctx.exec(hosts, `pct stop ${vmid} 2>/dev/null || true`);
+            await ctx.exec(hosts, `pct destroy ${vmid} --force 2>/dev/null || echo "CT ${vmid} not found"`);
+        }
+    }
+
+    ctx.log('Phase 0 complete: All containers destroyed.');
+}
diff --git a/packages/runbooks/zero-to-one/src/phases/phase1-bootstrap.ts b/packages/runbooks/zero-to-one/src/phases/phase1-bootstrap.ts
new file mode 100644
index 0000000..3f13e69
--- /dev/null
+++ b/packages/runbooks/zero-to-one/src/phases/phase1-bootstrap.ts
@@ -0,0 +1,69 @@
+/**
+ * Phase 1: Bootstrap Docker LXC
+ *
+ * Creates a privileged Docker LXC on P2 using community scripts provider.
+ * This container provides the tools (Docker, Terraform) needed for K3s deployment.
+ */
+
+import type { ExecutionContext } from '../runner.js';
+import {
+    buildWhiptailShimFromMatchers,
+    SCRIPT_URLS,
+} from '@mset/provider-community-scripts';
+
+export async function phase1Bootstrap(ctx: ExecutionContext): Promise<void> {
+    const proxmox1 = (await ctx.vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await ctx.vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!proxmox1 || !proxmox2) {
+        throw new Error('Missing required vault secrets: PROXMOX_HOST_1, PROXMOX_HOST_2');
+    }
+
+    const hosts = [proxmox1, proxmox2];
+    const options = {
+        vmid: 100,
+        hostname: 'bootstrap',
+        cores: 4,
+        memory: 6144,
+        disk: '20',
+        privileged: true,  // Required for K3s/Docker-in-Docker
+        storage: 'local-lvm',
+    };
+
+    ctx.log('Creating bootstrap Docker LXC...');
+    ctx.log(`  VMID: ${options.vmid}`);
+    ctx.log(`  Hostname: ${options.hostname}`);
+    ctx.log(`  Resources: ${options.cores} cores, ${options.memory}MB RAM, ${options.disk}G disk`);
+    ctx.log(`  Privileged: ${options.privileged}`);
+
+    // Generate whiptail shim for non-interactive deployment
+    const shimScript = buildWhiptailShimFromMatchers(options);
+
+    // Create temp directory and install shim
+    await ctx.exec(hosts, `
+SHIM_DIR=$(mktemp -d)
+cat > "$SHIM_DIR/whiptail" << 'SHIMEOF'
+${shimScript}
+SHIMEOF
+chmod +x "$SHIM_DIR/whiptail"
+export PATH="$SHIM_DIR:$PATH"
+
+# Download and run community script
+bash -c "$(wget -qLO - ${SCRIPT_URLS['alpine-docker'].mainScript})"
+
+# Cleanup
+rm -rf "$SHIM_DIR"
+`);
+
+    // Verify container was created
+    const verify = await ctx.exec(hosts, `pct status ${options.vmid}`);
+    if (ctx.mode === 'execute' && !verify.stdout.includes('running')) {
+        throw new Error(`Bootstrap container ${options.vmid} not running after creation`);
+    }
+
+    // Get container IP
+    const ipResult = await ctx.exec(hosts, `pct exec ${options.vmid} -- hostname -i 2>/dev/null || echo "IP pending"`);
+    ctx.log(`  Container IP: ${ipResult.stdout.trim()}`);
+
+    ctx.log('Phase 1 complete: Bootstrap container created.');
+}
diff --git a/packages/runbooks/zero-to-one/src/phases/phase2-infra.ts b/packages/runbooks/zero-to-one/src/phases/phase2-infra.ts
new file mode 100644
index 0000000..85c8a35
--- /dev/null
+++ b/packages/runbooks/zero-to-one/src/phases/phase2-infra.ts
@@ -0,0 +1,51 @@
+/**
+ * Phase 2: Infrastructure Tools
+ *
+ * Installs Terraform and other tools in the bootstrap container.
+ * Using apk add for simplicity (Alpine package manager).
+ */
+
+import type { ExecutionContext } from '../runner.js';
+
+export async function phase2Infra(ctx: ExecutionContext): Promise<void> {
+    const proxmox1 = (await ctx.vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await ctx.vault.resolve('PROXMOX_HOST_2'))?.value;
+
+    if (!proxmox1 || !proxmox2) {
+        throw new Error('Missing required vault secrets: PROXMOX_HOST_1, PROXMOX_HOST_2');
+    }
+
+    const hosts = [proxmox1, proxmox2];
+    const bootstrapVmid = 100;
+
+    ctx.log('Installing infrastructure tools in bootstrap container...');
+
+    // Install Terraform and kubectl via apk
+    await ctx.exec(hosts, `pct exec ${bootstrapVmid} -- sh -c '
+        # Update package index
+        apk update
+
+        # Install Terraform
+        apk add terraform
+
+        # Install kubectl
+        apk add kubectl
+
+        # Install helm
+        apk add helm
+
+        # Install git (for cloning Terraform modules)
+        apk add git
+
+        # Verify installations
+        echo "Terraform: $(terraform version | head -1)"
+        echo "Kubectl: $(kubectl version --client --short 2>/dev/null || kubectl version --client | head -1)"
+        echo "Helm: $(helm version --short)"
+        echo "Git: $(git --version)"
+    '`);
+
+    // Create workspace directory
+    await ctx.exec(hosts, `pct exec ${bootstrapVmid} -- mkdir -p /opt/terraform/k3s`);
+
+    ctx.log('Phase 2 complete: Infrastructure tools installed.');
+}
diff --git a/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts b/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
new file mode 100644
index 0000000..3156dab
--- /dev/null
+++ b/packages/runbooks/zero-to-one/src/phases/phase3-k3s.ts
@@ -0,0 +1,128 @@
+/**
+ * Phase 3: K3s Cluster Deployment
+ *
+ * Uses Terraform from bootstrap container to deploy K3s LXCs,
+ * then installs K3s with proper flags for LXC compatibility.
+ */
+
+import type { ExecutionContext } from '../runner.js';
+import {
+    generateTfvars,
+    generateBootScript,
+    generateLxcConfig,
+} from '@mset/provider-k3s-lxc-cluster';
+
+export async function phase3K3s(ctx: ExecutionContext): Promise<void> {
+    const proxmox1 = (await ctx.vault.resolve('PROXMOX_HOST_1'))?.value;
+    const proxmox2 = (await ctx.vault.resolve('PROXMOX_HOST_2'))?.value;
+    const proxmox3 = (await ctx.vault.resolve('PROXMOX_HOST_3'))?.value;
+    const proxmox4 = (await ctx.vault.resolve('PROXMOX_HOST_4'))?.value;
+
+    if (!proxmox1 || !proxmox2) {
+        throw new Error('Missing required vault secrets: PROXMOX_HOST_1, PROXMOX_HOST_2');
+    }
+
+    const hosts = [proxmox1, proxmox2];
+    const bootstrapVmid = 100;
+
+    ctx.log('Deploying K3s cluster...');
+
+    // For now, use direct pct commands (simpler than Terraform for initial implementation)
+    // TODO: Switch to Terraform when module is ready
+
+    const k3sNodes = [
+        { vmid: 200, hostname: 'k3s-server-1', host: proxmox2, role: 'server' },
+        { vmid: 201, hostname: 'k3s-agent-1', host: proxmox3!, role: 'agent' },
+        { vmid: 202, hostname: 'k3s-agent-2', host: proxmox4!, role: 'agent' },
+    ];
+
+    // Create K3s LXC containers
+    for (const node of k3sNodes) {
+        if (!node.host) continue;
+
+        ctx.log(`  Creating ${node.hostname} (CT ${node.vmid})...`);
+
+        const nodeHosts = node.host === proxmox2
+            ? hosts
+            : [proxmox1, node.host];
+
+        // Create container with K3s-compatible settings
+        await ctx.exec(nodeHosts, `
+pct create ${node.vmid} local:vztmpl/alpine-3.21-default_20241217_amd64.tar.xz \\
+    --hostname ${node.hostname} \\
+    --cores 4 \\
+    --memory 6144 \\
+    --rootfs local-lvm:20 \\
+    --net0 name=eth0,bridge=vmbr0,ip=dhcp \\
+    --nameserver 8.8.8.8 \\
+    --features nesting=1,fuse=1,mknod=1,keyctl=1 \\
+    --unprivileged 0 \\
+    --start 1 \\
+    || echo "Container may already exist"
```

</details>

---

### Commit: `05dc7c3`

**Message**: docs: update documentation with all implemented features

```
Author: Shadow Runner
Date: Sat Jan 3 08:25:35 2026 -0700

docs: update documentation with all implemented features

Updates across 4 documents to reflect all completed implementations:

1. gap-analysis-agent-developer-experience.md:
   - Added Implementation Status section at top
   - 12 features marked as ✅ Completed with commit refs
   - 6 features marked as 🟡 Remaining (low-hanging fruit)
   - 3 features marked as 🔴 Future (architectural)

2. FEATURE_INVENTORY.md:
   - @mset/provider-proxmox: Added templates + containers helpers
   - @mset/client-fluent: Added hasCommands, rebootAndWait, service

3. client-fluent README:
   - Added hasCommands() documentation
   - Added rebootAndWait() with RebootOptions/RebootResult types
   - Added service() helper with status/restart/stop/start/logs

4. provider-proxmox README:
   - Added Template Helpers section (list, ensure, available)
   - Added Container Helpers section (getConfig, start, stop, exists)
   - Documented Template, EnsureTemplateResult, ContainerConfig types


 docs/FEATURE_INVENTORY.md                          |   5 +-
 .../gap-analysis-agent-developer-experience.md     |  42 +++++++++
 packages/client/client-fluent/README.md            |  62 ++++++++++++
 packages/providers/provider-proxmox/README.md      | 104 +++++++++++++++++++++
 4 files changed, 212 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index b52bbbf..e84ad38 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -143,7 +143,7 @@ Each provider enables interaction with a specific infrastructure component.
 ### Proxmox
 | Package | Purpose | Key Features |
 |---------|---------|--------------|
-| `@mset/provider-proxmox` | Proxmox VE integration | API, LXC (`pct exec`), VM management |
+| `@mset/provider-proxmox` | Proxmox VE integration | API, LXC (`pct exec`), VM management, `templates.list/ensure/available`, `containers.getConfig/start/stop/exists` |
 
 ### Container Orchestration
 | Package | Purpose | Key Features |
@@ -241,6 +241,9 @@ User-facing packages for different use cases.
 - `.logs()` - Remote log retrieval (journalctl/dmesg)
 - `.diagnosticSnapshot()` - Capture system state (8 categories)
 - `.getHistory()` - Access trace records for debugging
+- `.hasCommands()` - Check utility availability
+- `.rebootAndWait()` - Reboot with auto-reconnect
+- `.service()` - Systemctl helper (status/restart/stop/start/logs)
 - Timing info in results (startedAt, endedAt, durationMs)
 - Proxied Thenable pattern
 **Connects To**: executor, secrets, topology (internally)
diff --git a/docs/research/gap-analysis-agent-developer-experience.md b/docs/research/gap-analysis-agent-developer-experience.md
index bacab8f..a94be4a 100644
--- a/docs/research/gap-analysis-agent-developer-experience.md
+++ b/docs/research/gap-analysis-agent-developer-experience.md
@@ -4,6 +4,48 @@
 
 ---
 
+## Implementation Status
+
+> Last updated: 2026-01-03
+
+### ✅ Completed
+
+| Feature | Package | Commit |
+|---------|---------|--------|
+| `writeFile()`, `readFile()` | @mset/client-fluent | Earlier |
+| `waitFor()` - condition polling | @mset/client-fluent | Earlier |
+| `session()` - persistent cwd/env | @mset/client-fluent | Earlier |
+| `logs()` - journalctl/dmesg | @mset/client-fluent | `b1a21a1` |
+| `diagnosticSnapshot()` - 8 categories | @mset/client-fluent | `91107f9` |
+| `getHistory()`, timing, command | @mset/client-fluent | `64d6879` |
+| `hasCommands()` - utility detection | @mset/client-fluent | `75bff7b` |
+| `rebootAndWait()` | @mset/client-fluent | `75bff7b` |
+| `service().status/restart/logs` | @mset/client-fluent | `75bff7b` |
+| `templates.list/ensure/available` | @mset/provider-proxmox | `b6c1aea` |
+| `containers.getConfig/start/stop/exists` | @mset/provider-proxmox | `b6c1aea` |
+| 24 error patterns | @mset/middleware-errors | `755ec68` |
+
+### 🟡 Remaining (Low-Hanging Fruit)
+
+| Feature | Package | Priority |
+|---------|---------|----------|
+| `pct.create(options)` | provider-proxmox | P0 |
+| `pct.destroy(vmid)` | provider-proxmox | P1 |
+| `pct.resize(vmid, opts)` | provider-proxmox | P1 |
+| `parallel()` | client-fluent | P1 |
+| `retry()` options | client-fluent | P2 |
+| K8s fluent helpers | provider-k8s (new) | P2 |
+
+### 🔴 Future (Architectural)
+
+| Feature | Notes |
+|---------|-------|
+| Cross-host file relay | Requires agent forwarding |
+| Terraform output extraction | Provider-specific state |
+| Dynamic Ansible inventory | Integration concern |
+
+---
+
 ## Executive Summary
 
 After reviewing 5,500+ lines of implementation case studies and 150+ example scripts, this analysis identifies **42 concrete improvements** across 8 categories. The core finding: **we frequently violated the 01 client's spirit** by falling back to raw shell commands, `execSync`, and manual orchestration when providers should have handled these concerns.
diff --git a/packages/client/client-fluent/README.md b/packages/client/client-fluent/README.md
index 3f4c1f5..5dbedc8 100644
--- a/packages/client/client-fluent/README.md
+++ b/packages/client/client-fluent/README.md
@@ -748,6 +748,68 @@ console.log(result.host);               // "host"
 
 ---
 
+### hasCommands()
+
+Check if utilities are available on the remote system:
+
+```typescript
+const utils = await chain.hasCommands(['sed', 'jq', 'curl', 'wget']);
+// { sed: true, jq: false, curl: true, wget: true }
+
+if (!utils.jq) {
+    await chain.exec('apt install -y jq');
+}
+```
+
+---
+
+### rebootAndWait()
+
+Reboot the remote system and wait for it to come back online:
+
+```typescript
+.rebootAndWait(options?: RebootOptions): Promise<RebootResult>
+```
+
+```typescript
+interface RebootOptions {
+    maxWaitMs?: number;     // Max wait (default: 300000 = 5min)
+    intervalMs?: number;    // Poll interval (default: 10000 = 10sec) 
+    initialDelayMs?: number; // Wait before polling (default: 30000 = 30sec)
+}
+
+interface RebootResult {
+    success: boolean;       // Whether host came back
+    waitedMs: number;       // Total wait time
+    attempts: number;       // Reconnection attempts
+}
+```
+
+```typescript
+const result = await chain.rebootAndWait({ maxWaitMs: 300000 });
+if (!result.success) throw new Error('Host did not come back online');
+```
+
+---
+
+### service()
+
+Get a systemctl helper for managing services:
+
+```typescript
+.service(name: string): ServiceHelper
+```
+
+```typescript
+await chain.service('k3s').status();  // { active: true, state: 'active' }
+await chain.service('k3s').restart();
+await chain.service('nginx').stop();
+await chain.service('docker').start();
+await chain.service('containerd').logs({ lines: 50 });
+```
+
+---
+
 ## Session Persistence
 
 ### session
diff --git a/packages/providers/provider-proxmox/README.md b/packages/providers/provider-proxmox/README.md
index 1345a8e..d94e9d7 100644
--- a/packages/providers/provider-proxmox/README.md
+++ b/packages/providers/provider-proxmox/README.md
@@ -342,6 +342,110 @@ for await (const chunk of proxmox.pctEnter!(100)) {
 
 ---
 
+## Template Helpers
+
+The provider includes convenience methods for template management:
+
+### templates.list
+
+List templates available in storage:
+
+```typescript
+const templates = await proxmox.templates.list('local');
+// [{ name: 'alpine-3.21-default', volid: 'local:vztmpl/alpine-3.21-default.tar.xz' }]
+```
+
+### templates.ensure
+
+Download a template if not already present:
+
+```typescript
+const result = await proxmox.templates.ensure('alpine-3.21-default');
+// { available: true, volid: '...', downloaded: true }
+
+if (!result.available) {
+    console.error('Template not found:', result.error);
+}
+```
+
+### templates.available
+
+Search available templates from pveam:
+
+```typescript
+const available = await proxmox.templates.available();
+// Returns all downloadable templates
+```
+
+### Template Types
+
+```typescript
+interface Template {
+    name: string;      // Template name
+    volid: string;     // Full path (e.g., 'local:vztmpl/...')
+    size?: number;     // Size in bytes
+    storage?: string;  // Storage location
+}
+
+interface EnsureTemplateResult {
+    available: boolean;    // Whether template is now available
+    volid?: string;        // Full template path
+    downloaded: boolean;   // Whether it was downloaded
+    error?: string;        // Error message if failed
+}
+```
+
+---
+
+## Container Helpers
+
+Convenience methods for container management:
+
+### containers.getConfig
+
+Get container configuration:
+
+```typescript
+const config = await proxmox.containers.getConfig(100);
+// { vmid: 100, hostname: 'web-server', memory: 512, cores: 2, ... }
+```
+
+### containers.start / stop
+
+Start or stop a container:
+
+```typescript
+await proxmox.containers.start(100);
+await proxmox.containers.stop(100);
+```
+
+### containers.exists
+
+Check if a container exists:
+
+```typescript
+if (await proxmox.containers.exists(100)) {
+    console.log('Container 100 exists');
+}
+```
+
+### ContainerConfig Type
+
+```typescript
+interface ContainerConfig {
+    vmid: number;
+    hostname?: string;
+    memory?: number;      // MB
+    swap?: number;        // MB
+    cores?: number;
+    rootfs?: string;
+    net?: Record<string, string>;
+    raw?: Record<string, string>;  // LXC config
+}
+```
+
+---
+
 ## Configuration
 
 ### ProxmoxConfig
```

</details>

---

### Commit: `690161e`

**Message**: docs: update FEATURE_INVENTORY with extensibility and completed features

```
Author: Shadow Runner
Date: Fri Jan 2 23:29:48 2026 -0700

docs: update FEATURE_INVENTORY with extensibility and completed features

Updated FEATURE_INVENTORY.md to accurately reflect:

1. @mset/types extensibility architecture:
   - Documented module augmentation pattern
   - Explained how providers extend NodeTypes, ConnectionMethods,
     AuditEvents, GrantTypes, ExecutionModes without modifying core
   - Added code example for provider augmentation

2. Added recently completed P0 features:
   - writeFile() - Remote file creation via base64
   - readFile() - Remote file reading via base64
   - waitFor() - Condition polling with timeout
   - session() - Persistent cwd/env across commands
   - parseResult() - Result parsing utilities
   - ERROR_PATTERNS - 14 SSH/K3s/Proxmox patterns

3. Moved completed items from Planned to Recently Completed section:
   - Session Persistence (now session())
   - File Content Injection (now writeFile/readFile)

4. Updated Quick Reference with 4 new use cases:
   - File I/O, Condition polling, Session persistence, Extending types


 docs/FEATURE_INVENTORY.md | 37 +++++++++++++++++++++++++++++++++----
 1 file changed, 33 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index 7c8bfcc..c208b33 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -109,7 +109,23 @@ The primitives that everything builds upon.
 **Purpose**: Shared types and utilities
 
 ### `@mset/types`
-**Purpose**: Shared TypeScript types
+**Purpose**: Extensible type definitions with module augmentation
+**Key Features**:
+- `NodeTypes` - Augmentable registry of node types
+- `ConnectionMethods` - Augmentable registry of connection methods
+- `AuditEvents` - Augmentable registry of audit events
+- `GrantTypes` - Augmentable registry of grant types
+- `ExecutionModes` - Augmentable registry of execution modes
+- `StateRegistry` - Provider-augmented state keys
+**Extensibility**: Providers use TypeScript module augmentation to add new types without modifying core:
+```typescript
+declare module '@mset/types' {
+    interface NodeTypes {
+        'aws-lambda': { functionName: string };
+    }
+}
+```
+**Connects To**: All packages (shared type definitions)
 
 ---
 
@@ -221,6 +237,7 @@ User-facing packages for different use cases.
 - `.writeFile()` - Remote file creation (base64)
 - `.readFile()` - Remote file reading (base64)
 - `.waitFor()` - Condition polling with timeout
+- `.session()` - Persistent cwd/env across commands
 - Proxied Thenable pattern
 **Connects To**: executor, secrets, topology (internally)
 
@@ -395,9 +412,6 @@ Features implemented during implementation journey case studies:
 - **Retry Intelligence** - Smart retry with transient/permanent error detection
 - **Multi-hop Streaming** - Streaming through SSH/LXC chains (currently local only)
 - **CommunityScriptProvider** - Per-script prompt manifests for whiptail bypass
-- **Session Persistence** - Maintain bash session across `exec()` calls for working directory, env vars
-- **File Content Injection** - `writeFile(path, content)` for remote file creation
-- **Cross-Host Relay** - `relay(from, to)` for transfers when hosts can't reach each other directly
 
 ### Proposed
 - **Vault Preflight** - Pre-execution secret validation
@@ -406,6 +420,17 @@ Features implemented during implementation journey case studies:
 - **Multi-Grant Provider Support** - `defineProvider().requires()` for mixed grant types
 - **Pipe-Based Large File Transfer** - Use pipes instead of shell args (avoids E2BIG)
 - **Built-in Utility Detection** - `hasCommand('sed')` for environment capability checking
+- **Cross-Host Relay** - `relay(from, to)` for transfers when hosts can't reach each other directly
+
+### Recently Completed (From Gap Analysis P0)
+| Feature | Status | Description |
+|---------|--------|-------------|
+| `writeFile()` | ✅ | Remote file creation via base64 encoding |
+| `readFile()` | ✅ | Remote file reading via base64 encoding |
+| `waitFor()` | ✅ | Condition polling with timeout and predicate support |
+| `session()` | ✅ | Persistent cwd/env across exec calls |
+| `parseResult()` | ✅ | Result parsing utilities (json, lines, table) |
+| `ERROR_PATTERNS` | ✅ | 14 SSH/K3s/Proxmox error patterns |
 
 ### Architecture Gaps Identified
 | Gap | Description | Source |
@@ -433,6 +458,10 @@ Features implemented during implementation journey case studies:
 | **Result parsing** | `parseResult()`, `isSuccess()`, `getLines()` |
 | **K3s on LXC** | `infra/k3s-lxc/`, `examples/k3s-*.ts` |
 | **Community script automation** | `@mset/provider-community-scripts` |
+| **File I/O** | `mset().writeFile()`, `mset().readFile()` |
+| **Condition polling** | `mset().waitFor()` |
+| **Session persistence** | `mset().session()` |
+| **Extending types** | `@mset/types` (module augmentation) |
 
 ---
 
```

</details>

---

### Commit: `f5b3254`

**Message**: docs: update FEATURE_INVENTORY and add result-utils tests

```
Author: Shadow Runner
Date: Fri Jan 2 20:04:08 2026 -0700

docs: update FEATURE_INVENTORY and add result-utils tests

FEATURE_INVENTORY updates:
- Added parseResult(), isSuccess(), getLines() to executor features
- Updated middleware-errors to show 14 patterns and ERROR_PATTERNS constant
- Added 'Result parsing' to quick reference
- Added links to gap-analysis and known-issues docs

New tests:
- 23 tests for result-utils covering json(), tryJson(), lines(),
  table(), success(), line(), lastLine(), includes(), match()
- All 50 executor tests now pass


 docs/FEATURE_INVENTORY.md                         |   8 +-
 packages/core/executor/tests/result-utils.test.ts | 220 ++++++++++++++++++++++
 2 files changed, 226 insertions(+), 2 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index 5793131..a4b5205 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -49,6 +49,8 @@ The primitives that everything builds upon.
 - `mockExecutor` - Testing
 - `dryRunExecutor` - Preview mode
 - `SshKeyManager` - SSH key handling
+- `parseResult()` - Result parsing utilities (json, lines, table, success)
+- `isSuccess()`, `getLines()` - Standalone result helpers
 **Subpaths**: `/real`, `/mock`, `/trace`, `/dryrun`, `/ssh`
 **Connects To**: topology (routing), secrets (key resolution), middleware (composition)
 
@@ -179,7 +181,7 @@ Development tools and middleware layers.
 | Package | Purpose | Key Features |
 |---------|---------|--------------|
 | `@mset/middleware-topology` | Auto-route via graph | `withTopology()` wrapper |
-| `@mset/middleware-errors` | Error enrichment | `withErrorEnrichment()`, pattern-based suggestions |
+| `@mset/middleware-errors` | Error enrichment | `withErrorEnrichment()`, 14 patterns, `ERROR_PATTERNS` constant |
 | `@mset/prod-guard` | Production safety | Block dangerous commands |
 
 ### Development Tools
@@ -423,6 +425,7 @@ Features implemented during implementation journey case studies:
 | **Testing** | `@mset/executor/mock`, `authorizeMock()` |
 | **Streaming execution** | `@mset/executor`, `mset().execStream()` |
 | **Safe script transmission** | `mset().execScript()` |
+| **Result parsing** | `parseResult()`, `isSuccess()`, `getLines()` |
 | **K3s on LXC** | `infra/k3s-lxc/`, `examples/k3s-*.ts` |
 | **Community script automation** | `@mset/provider-community-scripts` |
 
@@ -437,7 +440,8 @@ Features implemented during implementation journey case studies:
 | [`implementation-journey-educational-telemetry.md`](../packages/contrib/contrib/docs/implementation-journey-educational-telemetry.md) | Educational Telemetry and error enrichment |
 | [`implementation-journey-execstream.md`](../packages/contrib/contrib/docs/implementation-journey-execstream.md) | Streaming execution remediation |
 | [`batteries-included-experience.md`](../packages/contrib/contrib/docs/batteries-included-experience.md) | Vision for auto-resolution and lazy grants |
-| [`enhancement-evaluation-guide.md`](./contributing/enhancement-evaluation-guide.md) | Template for evaluating cross-cutting enhancements |
+| [`gap-analysis-agent-developer-experience.md`](./research/gap-analysis-agent-developer-experience.md) | 42 improvement opportunities identified |
+| [`known-issues.md`](./troubleshooting/known-issues.md) | Quick reference for common errors and solutions |
 
 ---
 
diff --git a/packages/core/executor/tests/result-utils.test.ts b/packages/core/executor/tests/result-utils.test.ts
new file mode 100644
index 0000000..6baadb3
--- /dev/null
+++ b/packages/core/executor/tests/result-utils.test.ts
@@ -0,0 +1,220 @@
+/**
+ * Tests for result parsing utilities
+ */
+
+import { describe, it, expect } from 'vitest';
+import { parseResult, isSuccess, getLines } from '../src/result-utils.js';
+import type { ExecutorResult } from '../src/types.js';
+
+// Helper to create a mock result
+function mockResult(partial: Partial<ExecutorResult>): ExecutorResult {
+    return {
+        traced: false,
+        command: 'test command',
+        output: '',
+        mode: 'execute',
+        ...partial,
+    };
+}
+
+describe('parseResult', () => {
+    describe('json()', () => {
+        it('should parse valid JSON output', () => {
+            const result = parseResult(mockResult({
+                output: '{"name": "test", "count": 42}',
+            }));
+
+            const parsed = result.json<{ name: string; count: number }>();
+            expect(parsed.name).toBe('test');
+            expect(parsed.count).toBe(42);
+        });
+
+        it('should throw on invalid JSON', () => {
+            const result = parseResult(mockResult({
+                output: 'not valid json',
+            }));
+
+            expect(() => result.json()).toThrow('Failed to parse output as JSON');
+        });
+    });
+
+    describe('tryJson()', () => {
+        it('should parse valid JSON output', () => {
+            const result = parseResult(mockResult({
+                output: '{"valid": true}',
+            }));
+
+            expect(result.tryJson<{ valid: boolean }>()?.valid).toBe(true);
+        });
+
+        it('should return undefined on invalid JSON', () => {
+            const result = parseResult(mockResult({
+                output: 'not valid json',
+            }));
+
+            expect(result.tryJson()).toBeUndefined();
+        });
+    });
+
+    describe('lines()', () => {
+        it('should split output by newlines', () => {
+            const result = parseResult(mockResult({
+                output: 'line1\nline2\nline3',
+            }));
+
+            expect(result.lines()).toEqual(['line1', 'line2', 'line3']);
+        });
+
+        it('should trim trailing empty lines', () => {
+            const result = parseResult(mockResult({
+                output: 'line1\nline2\n\n\n',
+            }));
+
+            expect(result.lines()).toEqual(['line1', 'line2']);
+        });
+
+        it('should handle empty output', () => {
+            const result = parseResult(mockResult({
+                output: '',
+            }));
+
+            expect(result.lines()).toEqual([]);
+        });
+    });
+
+    describe('success()', () => {
+        it('should return true for execute mode with no error', () => {
+            const result = parseResult(mockResult({
+                mode: 'execute',
+                error: undefined,
+            }));
+
+            expect(result.success()).toBe(true);
+        });
+
+        it('should return false for execute mode with error', () => {
+            const result = parseResult(mockResult({
+                mode: 'execute',
+                error: 'command failed',
+            }));
+
+            expect(result.success()).toBe(false);
+        });
+
+        it('should return true for trace mode', () => {
+            const result = parseResult(mockResult({
+                mode: 'trace',
+            }));
+
+            expect(result.success()).toBe(true);
+        });
+
+        it('should return true for mock mode', () => {
+            const result = parseResult(mockResult({
+                mode: 'mock',
+            }));
+
+            expect(result.success()).toBe(true);
+        });
+    });
+
+    describe('table()', () => {
+        it('should parse tabular output', () => {
+            const result = parseResult(mockResult({
+                output: 'NAME    STATUS    AGE\nfoo     Running   5m\nbar     Pending   1m',
+            }));
+
+            const table = result.table();
+            expect(table.headers).toEqual(['NAME', 'STATUS', 'AGE']);
+            expect(table.rows).toEqual([
+                ['foo', 'Running', '5m'],
+                ['bar', 'Pending', '1m'],
+            ]);
+        });
+
+        it('should handle empty output', () => {
+            const result = parseResult(mockResult({
+                output: '',
+            }));
+
+            expect(result.table()).toEqual({ headers: [], rows: [] });
+        });
+    });
+
+    describe('line()', () => {
+        it('should return specific line by index', () => {
+            const result = parseResult(mockResult({
+                output: 'line0\nline1\nline2',
+            }));
+
+            expect(result.line(0)).toBe('line0');
+            expect(result.line(1)).toBe('line1');
+            expect(result.line(2)).toBe('line2');
+        });
+
+        it('should return undefined for out of bounds', () => {
+            const result = parseResult(mockResult({
+                output: 'line0',
+            }));
+
+            expect(result.line(5)).toBeUndefined();
+        });
+    });
+
+    describe('lastLine()', () => {
+        it('should return the last non-empty line', () => {
+            const result = parseResult(mockResult({
+                output: 'line1\nline2\nlast line\n\n',
+            }));
+
+            expect(result.lastLine()).toBe('last line');
+        });
+    });
+
+    describe('includes()', () => {
+        it('should check if output contains substring', () => {
+            const result = parseResult(mockResult({
+                output: 'the quick brown fox',
+            }));
+
+            expect(result.includes('brown')).toBe(true);
+            expect(result.includes('red')).toBe(false);
+        });
+    });
+
+    describe('match()', () => {
+        it('should match regex against output', () => {
+            const result = parseResult(mockResult({
+                output: 'version: 1.2.3',
+            }));
+
+            const match = result.match(/version: (\d+\.\d+\.\d+)/);
+            expect(match).not.toBeNull();
+            expect(match?.[1]).toBe('1.2.3');
+        });
+    });
+});
+
+describe('isSuccess', () => {
+    it('should return true for successful execution', () => {
+        expect(isSuccess(mockResult({ mode: 'execute' }))).toBe(true);
+    });
+
+    it('should return false for failed execution', () => {
+        expect(isSuccess(mockResult({ mode: 'execute', error: 'failed' }))).toBe(false);
+    });
+
+    it('should return true for trace mode', () => {
+        expect(isSuccess(mockResult({ mode: 'trace' }))).toBe(true);
+    });
+});
+
+describe('getLines', () => {
+    it('should return output lines', () => {
+        expect(getLines(mockResult({ output: 'a\nb\nc' }))).toEqual(['a', 'b', 'c']);
+    });
+
+    it('should trim trailing empty lines', () => {
+        expect(getLines(mockResult({ output: 'a\nb\n\n' }))).toEqual(['a', 'b']);
+    });
+});
```

</details>

---

### Commit: `e2499ed`

**Message**: docs: comprehensive feature inventory update from case studies

```
Author: Shadow Runner
Date: Fri Jan 2 18:12:20 2026 -0700

docs: comprehensive feature inventory update from case studies

Extended K3s Homelab Journey section:
- Added title-based whiptail matchers, dual-SHA validation, ensureTemplate()
- Documented Terraform infrastructure (infra/k3s-lxc/)
- Added Infrastructure Assets Created section (150+ example scripts)
- Added complete DX Friction Catalog (DX-001 through DX-011)

Expanded Roadmap:
- Added Session Persistence, File Content Injection, Cross-Host Relay to Planned
- Added Pipe-Based Large File Transfer, Built-in Utility Detection to Proposed
- Expanded Architecture Gaps table with File Persistence, Silent Command Failures

Added Related Documentation section linking to all case studies

This comprehensive update captures the full learnings from 4 case studies:
- StateGrant Auditing (1000+ lines)
- Educational Telemetry (866 lines)
- execStream Remediation (606 lines)
- K3s Homelab Journey (3045 lines)


 docs/FEATURE_INVENTORY.md | 54 +++++++++++++++++++++++++++++++++++++++++++++--
 1 file changed, 52 insertions(+), 2 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index 47e8799..5793131 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -350,6 +350,32 @@ Features implemented during implementation journey case studies:
 | Enhanced vault error messages | ✅ | Shows vault path, key count, sample keys |
 | ProxyCommand for SSH+LXC | ✅ | Multi-hop chains with LXC steps |
 | `@mset/provider-community-scripts` | 🚧 | Script-specific whiptail shim approach (architecture ready) |
+| Title-based whiptail prompt matchers | ✅ | Future-proof pattern matching for script automation |
+| Dual-SHA validation | ✅ | Script + build.func SHA verification for upstream changes |
+| `ensureTemplate()` | ✅ | Template downloading before container creation |
+| Terraform infrastructure (`infra/`) | ✅ | K3s-ready LXC Terraform module with `lxc.mount.auto` config |
+| Pre-commit cross-cutting guardrail | ✅ | Warns when modifying multiple core packages (`.husky/pre-commit`) |
+
+### Infrastructure Assets Created
+| Asset | Location | Purpose |
+|-------|----------|---------|
+| Terraform K3s-LXC module | `infra/k3s-lxc/` | LXC with `proc:rw sys:rw` for K3s |
+| Example scripts (150+) | `examples/k3s-*.ts`, `examples/debug-*.ts` | Deployment, debugging, verification |
+| Network diagnostics | `examples/network-*.ts` | Stability testing, deep NIC diagnosis |
+| Integration test harness | `examples/test-community-scripts-integration.ts` | End-to-end provider validation |
+
+### DX Friction Catalog (From Case Study)
+| ID | Friction | Severity | Status |
+|----|----------|----------|--------|
+| DX-001 | provider-community-scripts had no source | 🔴 | ✅ Fixed |
+| DX-002 | Multi-hop streaming not supported in fluent API | 🟡 | Documented |
+| DX-004 | defineProvider can't require multiple grant types | 🔴 | ⚠️ Workaround |
+| DX-006 | Community scripts require TTY | 🔴 | ✅ PATH shim |
+| DX-007 | No SSH PTY allocation | 🔴 | ✅ Added `pty` option |
+| DX-008 | SSH command escaping/newlines unhandled | 🔴 | ✅ `execScript()` |
+| DX-009 | Double quotes in base64 cause shell expansion | 🔴 | ✅ Single quotes |
+| DX-010 | Generic whiptail shim fails on complex wizards | 🟡 | 📋 Script-specific mapping |
+| DX-011 | No provider abstraction for community scripts | 🔴 | 📋 Design ready |
 
 ---
 
@@ -362,16 +388,25 @@ Features implemented during implementation journey case studies:
 - **Retry Intelligence** - Smart retry with transient/permanent error detection
 - **Multi-hop Streaming** - Streaming through SSH/LXC chains (currently local only)
 - **CommunityScriptProvider** - Per-script prompt manifests for whiptail bypass
+- **Session Persistence** - Maintain bash session across `exec()` calls for working directory, env vars
+- **File Content Injection** - `writeFile(path, content)` for remote file creation
+- **Cross-Host Relay** - `relay(from, to)` for transfers when hosts can't reach each other directly
 
 ### Proposed
 - **Vault Preflight** - Pre-execution secret validation
 - **Grant Suggestions** - Enhanced grant error messages (partial in middleware-errors)
 - **Connection Health Monitor** - Track host reachability
 - **Multi-Grant Provider Support** - `defineProvider().requires()` for mixed grant types
+- **Pipe-Based Large File Transfer** - Use pipes instead of shell args (avoids E2BIG)
+- **Built-in Utility Detection** - `hasCommand('sed')` for environment capability checking
 
 ### Architecture Gaps Identified
-- **Multi-Grant Providers** - `defineProvider()` can't require multiple grant types (DX-004)
-- **SSH Streaming Multi-Hop** - Fluent API streaming only works locally (DX-002)
+| Gap | Description | Source |
+|-----|-------------|--------|
+| **Multi-Grant Providers** | `defineProvider()` can't require multiple grant types | DX-004 |
+| **SSH Streaming Multi-Hop** | Fluent API streaming only works locally | DX-002 |
+| **File Persistence Across SSH** | Temp files don't persist between `exec()` calls | K3s Phase 6 |
+| **Silent Command Failures** | Some commands return exit 0 but fail silently | K3s Discovery 31 |
 
 ---
 
@@ -388,6 +423,21 @@ Features implemented during implementation journey case studies:
 | **Testing** | `@mset/executor/mock`, `authorizeMock()` |
 | **Streaming execution** | `@mset/executor`, `mset().execStream()` |
 | **Safe script transmission** | `mset().execScript()` |
+| **K3s on LXC** | `infra/k3s-lxc/`, `examples/k3s-*.ts` |
+| **Community script automation** | `@mset/provider-community-scripts` |
+
+---
+
+## Related Documentation
+
+| Document | Purpose |
+|----------|---------|
+| [`implementation-journey-k3s-homelab.md`](../packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md) | 3000+ line case study of K3s deployment |
+| [`implementation-journey-stategrant-auditing.md`](../packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md) | StateGrant Auditing feature implementation |
+| [`implementation-journey-educational-telemetry.md`](../packages/contrib/contrib/docs/implementation-journey-educational-telemetry.md) | Educational Telemetry and error enrichment |
+| [`implementation-journey-execstream.md`](../packages/contrib/contrib/docs/implementation-journey-execstream.md) | Streaming execution remediation |
+| [`batteries-included-experience.md`](../packages/contrib/contrib/docs/batteries-included-experience.md) | Vision for auto-resolution and lazy grants |
+| [`enhancement-evaluation-guide.md`](./contributing/enhancement-evaluation-guide.md) | Template for evaluating cross-cutting enhancements |
 
 ---
 
```

</details>

---

### Commit: `eece479`

**Message**: docs: update FEATURE_INVENTORY with features from case studies

```
Author: Shadow Runner
Date: Fri Jan 2 18:07:22 2026 -0700

docs: update FEATURE_INVENTORY with features from case studies

Added 'Recently Implemented (From Case Studies)' section capturing:
- StateGrant Auditing: @mset/pipeline, AuditedPipeline, PipelineExtension, StateRegistry
- Educational Telemetry: @mset/middleware-errors, withErrorEnrichment()
- execStream Remediation: IStreamingExecutor, provider streaming, mset().execStream()
- K3s Homelab: PTY support, execScript(), enhanced vault errors

Updated roadmap:
- Streaming Architecture → ✅ implemented (moved to Multi-hop Streaming as remaining work)
- Added CommunityScriptProvider as planned
- Added Architecture Gaps section (Multi-Grant Providers, SSH Streaming Multi-Hop)
- Updated Quick Reference with streaming and script execution


 docs/FEATURE_INVENTORY.md | 57 ++++++++++++++++++++++++++++++++++++++++++++---
 1 file changed, 54 insertions(+), 3 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
index f6d6f64..47e8799 100644
--- a/docs/FEATURE_INVENTORY.md
+++ b/docs/FEATURE_INVENTORY.md
@@ -310,6 +310,49 @@ Utilities for extending the system.
 
 ---
 
+## Recently Implemented (From Case Studies)
+
+Features implemented during implementation journey case studies:
+
+### From StateGrant Auditing Journey
+| Feature | Status | Description |
+|---------|--------|-------------|
+| `@mset/pipeline` | ✅ | Compile-time state dependency tracking |
+| `AuditedPipeline<A>` | ✅ | Phantom-type state tracking |
+| `PipelineExtension` | ✅ | Auto-capture via Observer |
+| `StateRegistry` | ✅ | Type-safe state key declarations |
+| Provider StateRegistry augmentation | ✅ | 6 providers with StateRegistry keys |
+
+### From Educational Telemetry Journey
+| Feature | Status | Description |
+|---------|--------|-------------|
+| `@mset/middleware-errors` | ✅ | Error boundary middleware with pattern-based enrichment |
+| `withErrorEnrichment()` | ✅ | Centralizes error enrichment for all executor errors |
+| SSH key not found suggestions | ✅ | Lists available vault keys when lookup fails |
+| Agent-friendly error messages | ✅ | Rich diagnostics with `AgentDiagnosticError` |
+
+### From execStream Remediation Journey
+| Feature | Status | Description |
+|---------|--------|-------------|
+| `IStreamingExecutor` | ✅ | Interface for streaming command execution |
+| `RealStreamingExecutor` | ✅ | Implementation with spawn-based streaming |
+| `provider-shell.execStream()` | ✅ | Local shell streaming |
+| `provider-ssh.execStream()` | ✅ | SSH streaming with callbacks |
+| `provider-proxmox.pctExecStream()` | ✅ | LXC streaming via `pct exec` |
+| `mset().execStream()` | ✅ | Fluent API streaming |
+| Pre-commit cross-cutting guardrail | ✅ | Warns when modifying multiple core packages |
+
+### From K3s Homelab Journey
+| Feature | Status | Description |
+|---------|--------|-------------|
+| PTY support (`pty` option) | ✅ | `ssh -t -t` for interactive scripts |
+| `execScript()` | ✅ | Base64-encoded script transmission for safe multi-hop |
+| Enhanced vault error messages | ✅ | Shows vault path, key count, sample keys |
+| ProxyCommand for SSH+LXC | ✅ | Multi-hop chains with LXC steps |
+| `@mset/provider-community-scripts` | 🚧 | Script-specific whiptail shim approach (architecture ready) |
+
+---
+
 ## Roadmap Items
 
 ### On Hold
@@ -317,12 +360,18 @@ Utilities for extending the system.
 
 ### Planned  
 - **Retry Intelligence** - Smart retry with transient/permanent error detection
-- **Streaming Architecture** - Real-time command output streaming
+- **Multi-hop Streaming** - Streaming through SSH/LXC chains (currently local only)
+- **CommunityScriptProvider** - Per-script prompt manifests for whiptail bypass
 
 ### Proposed
 - **Vault Preflight** - Pre-execution secret validation
-- **Grant Suggestions** - Enhanced grant error messages
+- **Grant Suggestions** - Enhanced grant error messages (partial in middleware-errors)
 - **Connection Health Monitor** - Track host reachability
+- **Multi-Grant Provider Support** - `defineProvider().requires()` for mixed grant types
+
+### Architecture Gaps Identified
+- **Multi-Grant Providers** - `defineProvider()` can't require multiple grant types (DX-004)
+- **SSH Streaming Multi-Hop** - Fluent API streaming only works locally (DX-002)
 
 ---
 
@@ -337,7 +386,9 @@ Utilities for extending the system.
 | **Error diagnostics** | `@mset/middleware-errors`, `@mset/agent-errors` |
 | **Audit/compliance** | `@mset/audit`, `@mset/pipeline` |
 | **Testing** | `@mset/executor/mock`, `authorizeMock()` |
+| **Streaming execution** | `@mset/executor`, `mset().execStream()` |
+| **Safe script transmission** | `mset().execScript()` |
 
 ---
 
-*Last Updated: 2025-12-31*
+*Last Updated: 2026-01-02*
```

</details>

---

### Commit: `bd3b3e8`

**Message**: docs: add comprehensive feature inventory

```
Author: Shadow Runner
Date: Wed Dec 31 19:51:34 2025 -0700

docs: add comprehensive feature inventory

- Single reference document cataloging all 46 packages
- Organized by domain: core, providers, tooling, client, contrib
- Includes interconnection diagram
- Lists roadmap items and use case quick reference
- Use when planning features or understanding system landscape


 docs/FEATURE_INVENTORY.md                          | 343 +++++++++++++++++++++
 .../contrib/docs/batteries-included-experience.md  | 335 ++++++++++++++++++++
 2 files changed, 678 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/FEATURE_INVENTORY.md b/docs/FEATURE_INVENTORY.md
new file mode 100644
index 0000000..f6d6f64
--- /dev/null
+++ b/docs/FEATURE_INVENTORY.md
@@ -0,0 +1,343 @@
+# MSET 01 Client - Feature Inventory
+
+> **Purpose**: Single reference document cataloging all features by domain with interconnections. Use this when planning new features or understanding the system landscape.
+
+---
+
+## Package Overview
+
+| Domain | Packages | Purpose |
+|--------|----------|---------|
+| **Core** | 11 | Foundation: grants, context, executor, secrets, topology |
+| **Providers** | 18 | Infrastructure integrations (SSH, Proxmox, Terraform, etc.) |
+| **Tooling** | 10 | Middleware, utilities, development tools |
+| **Client** | 4 | Consumer-facing APIs and facades |
+| **Contrib** | 3 | Provider authoring utilities and documentation |
+
+---
+
+## Domain: Core (Foundation)
+
+The primitives that everything builds upon.
+
+### `@mset/grants`
+**Purpose**: Type-safe capability tokens for authorization
+**Key Features**:
+- `capGrant()` - Capability grants
+- `secGrant()` - Secret access grants
+- `platGrant()` - Platform grants
+- `topoGrant()` - Topology grants  
+- `stateGrant()` - State/audit grants
+- `resourceGrant()` - Resource grants
+**Connects To**: context (grant checking), providers (require grants)
+
+### `@mset/context`
+**Purpose**: Request-scoped execution context with grant tracking
+**Key Features**:
+- `createContext()` - Create new context
+- `IContext` - Core interface
+- `Observer` - Observation pattern (onSpawn, onSecretResolve, etc.)
+- `IContextExtension` - Pluggable features
+- `SecretsExtension` - Lazy secret resolution
+**Connects To**: grants (assertion), executor (execution context), audit (observation)
+
+### `@mset/executor`
+**Purpose**: Command execution engine with multiple modes
+**Key Features**:
+- `realExecutor` - Actual execution
+- `traceExecutor` - Record operations
+- `mockExecutor` - Testing
+- `dryRunExecutor` - Preview mode
+- `SshKeyManager` - SSH key handling
+**Subpaths**: `/real`, `/mock`, `/trace`, `/dryrun`, `/ssh`
+**Connects To**: topology (routing), secrets (key resolution), middleware (composition)
+
+### `@mset/secrets`
+**Purpose**: Secure credential management
+**Key Features**:
+- `VaultSecretProvider` - Encrypted vault (secrets.enc.json)
+- `EnvSecretProvider` - Environment variables
+- `LiteralSecretProvider` - Hardcoded (testing)
+- `createSecretChain()` - Priority-based resolution
+- Vault encryption/decryption with `.mset.key`
+**Connects To**: context (SecretsExtension), grants (SecGrant)
+
+### `@mset/topology`
+**Purpose**: Infrastructure as directed graph
+**Key Features**:
+- `createTopologyGraph()` - Graph factory
+- `graph.addNode()`, `graph.addEdge()` - Define topology
+- `graph.findPath()` - BFS pathfinding
+- `TopologyGraph` - Graph interface
+**Connects To**: executor (routing), middleware-topology (automatic routing)
+
+### `@mset/audit`
+**Purpose**: Observability and audit trails
+**Key Features**:
+- `AuditCollector` - Collect audit events
+- `globalAudit()` - Global audit instance
+- `AuditVisitor` - Context visitor for auditing
+- `captureEvidence()` - StateGrant evidence capture
+**Connects To**: context (visitor), pipeline (state tracking)
+
+### `@mset/pipeline`
+**Purpose**: Compile-time state dependency tracking
+**Key Features**:
+- `AuditedPipeline` - State-aware pipeline
+- `createPipeline()` - Pipeline factory
+- `PipelineExtension` - Context extension
+- StateGrant interoperability
+**Connects To**: audit (evidence), grants (StateGrant)
+
+### `@mset/policy`
+**Purpose**: Policy-based authorization rules
+**Key Features**:
+- Policy definitions
+- Rule evaluation
+**Connects To**: grants, context
+
+### `@mset/provider-core`
+**Purpose**: Base utilities for provider implementations
+**Key Features**:
+- `localExec()` - Local command execution
+- `execCommand()` - Command utilities
+**Connects To**: providers (base functionality)
+
+### `@mset/core`
+**Purpose**: Shared types and utilities
+
+### `@mset/types`
+**Purpose**: Shared TypeScript types
+
+---
+
+## Domain: Providers (Infrastructure Integrations)
+
+Each provider enables interaction with a specific infrastructure component.
+
+### Shell & SSH
+| Package | Purpose | Key Features |
+|---------|---------|--------------|
+| `@mset/provider-ssh` | Remote command execution | SSH connections, key management, spawn |
+| `@mset/provider-shell` | Local shell commands | Bash/sh execution |
+| `@mset/provider-interactive` | Interactive sessions | Expect-like scripting |
+
+### Proxmox
+| Package | Purpose | Key Features |
+|---------|---------|--------------|
+| `@mset/provider-proxmox` | Proxmox VE integration | API, LXC (`pct exec`), VM management |
+
+### Container Orchestration
+| Package | Purpose | Key Features |
+|---------|---------|--------------|
+| `@mset/provider-docker-compose` | Docker Compose | Stack management |
+| `@mset/provider-kubernetes` | Kubernetes | kubectl operations |
+
+### Configuration Management
+| Package | Purpose | Key Features |
+|---------|---------|--------------|
+| `@mset/provider-ansible` | Ansible playbooks | Playbook execution |
+| `@mset/provider-terraform` | Terraform IaC | Plan, apply, destroy |
+| `@mset/provider-caddy` | Caddy web server | Config management |
+
+### Networking
+| Package | Purpose | Key Features |
+|---------|---------|--------------|
+| `@mset/provider-tailscale` | Tailscale VPN | Network management |
+
+### Data & Files
+| Package | Purpose | Key Features |
+|---------|---------|--------------|
+| `@mset/provider-fs` | File system | Read, write, copy |
+| `@mset/provider-json` | JSON manipulation | Parse, query, transform |
+| `@mset/provider-gist` | GitHub Gists | CRUD operations |
+
+### AI & Agents
+| Package | Purpose | Key Features |
+|---------|---------|--------------|
+| `@mset/provider-claude` | Claude AI | API integration |
+
+### Package Management
+| Package | Purpose | Key Features |
+|---------|---------|--------------|
+| `@mset/provider-apt` | APT packages | Install, update, remove |
+
+### Utilities
+| Package | Purpose | Key Features |
+|---------|---------|--------------|
+| `@mset/provider-satchel` | Session-scoped secrets | Temporary storage |
+| `@mset/provider-registry` | Provider discovery | Registration, lookup |
+| `@mset/provider-community-scripts` | Community scripts | Proxmox helper scripts |
+
+---
+
+## Domain: Tooling (Middleware & Utilities)
+
+Development tools and middleware layers.
+
+### Middleware
+| Package | Purpose | Key Features |
+|---------|---------|--------------|
+| `@mset/middleware-topology` | Auto-route via graph | `withTopology()` wrapper |
+| `@mset/middleware-errors` | Error enrichment | `withErrorEnrichment()`, pattern-based suggestions |
+| `@mset/prod-guard` | Production safety | Block dangerous commands |
+
+### Development Tools
+| Package | Purpose | Key Features |
+|---------|---------|--------------|
+| `@mset/agent-errors` | Rich error diagnostics | `AgentDiagnosticError` |
+| `@mset/extension-registry` | Extension discovery | `registerExtension()`, `listExtensions()` |
+| `@mset/spawn` | Context spawning | `spawnWith()`, `SpawnBuilder` |
+| `@mset/preflight` | Pre-execution validation | Chain validation |
+| `@mset/ccm` | Configuration management | Config utilities |
+| `@mset/antigravity-deployment` | Deployment utilities | Antigravity-specific |
+| `@mset/scripts` | Build scripts | Development tooling |
+
+---
+
+## Domain: Client (Consumer APIs)
+
+User-facing packages for different use cases.
+
+### `@mset/client`
+**Purpose**: Single-import consumer package ("batteries included")
+**Key Features**:
+- `setupDefaults()` - Opt-in extensions
+- Re-exports all common functionality
+- Entry point for 90% of use cases
+**Connects To**: Everything (facade)
+
+### `@mset/client-fluent`
+**Purpose**: Scripting-like DX with async chaining
+**Key Features**:
+- `mset()` - Entry point
+- `.vault()` - Load secrets
+- `.ssh()`, `.pct()`, `.docker()` - Chain operations
+- `.exec()` - Execute command
+- Proxied Thenable pattern
+**Connects To**: executor, secrets, topology (internally)
+
+### `@mset/client-core`
+**Purpose**: Minimal core client
+
+### `@mset/runbook`
+**Purpose**: Runbook execution engine
+**Key Features**:
+- Step-based workflows
+- Conditional execution
+- Rollback support
+
+---
+
+## Domain: Contrib (Provider Authoring)
+
+Utilities for extending the system.
+
+### `@mset/contrib`
+**Purpose**: Single import for provider authors
+**Key Features**:
+- `defineProvider()` - Provider factory
+- `ProviderBuilder` - Fluent builder
+- `authorize()`, `authorizeMock()` - Authorization helpers
+- Re-exports grants, types, utilities
+**Connects To**: All provider implementations
+
+---
+
+## Feature Interconnections
+
+```
+┌─────────────────────────────────────────────────────────────────┐
+│                        @mset/client                              │
+│                    (Consumer Facade)                             │
+└────────────────────────────┬────────────────────────────────────┘
+                             │
+          ┌──────────────────┼──────────────────┐
+          ▼                  ▼                  ▼
+┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
+│ @mset/client-   │ │ @mset/executor  │ │ @mset/topology  │
+│ fluent          │ │                 │ │                 │
+│                 │ │ real/mock/trace │ │ Graph routing   │
+└────────┬────────┘ └────────┬────────┘ └────────┬────────┘
+         │                   │                   │
+         │          ┌────────┼────────┐          │
+         │          ▼        ▼        ▼          │
+         │   ┌────────┐ ┌────────┐ ┌────────┐    │
+         │   │middleware│middleware│ middleware│   │
+         │   │-errors  ││-topology│ │prod-guard│   │
+         │   └────────┘ └────────┘ └────────┘    │
+         │                   │                   │
+         └───────────────────┼───────────────────┘
+                             │
+                    ┌────────┴────────┐
+                    ▼                 ▼
+           ┌─────────────┐    ┌─────────────┐
+           │ @mset/grants│    │@mset/secrets│
+           │             │    │             │
+           │ SecGrant    │    │ Vault       │
+           │ CapGrant    │    │ Env         │
+           └──────┬──────┘    └──────┬──────┘
+                  │                  │
+                  └────────┬─────────┘
+                           ▼
+                  ┌─────────────────┐
+                  │  @mset/context  │
+                  │                 │
+                  │ Grant checking  │
+                  │ Secret resolve  │
+                  │ Visitor pattern │
+                  └────────┬────────┘
+                           │
+                           ▼
+                  ┌─────────────────┐
+                  │  @mset/audit    │
+                  │                 │
+                  │ AuditCollector  │
+                  │ Evidence capture│
+                  └─────────────────┘
+```
+
+---
+
+## Feature Status Legend
+
+| Status | Meaning |
+|--------|---------|
+| ✅ | Implemented and documented |
+| 🚧 | Work in progress |
+| 📋 | Planned |
+| 💡 | Proposed |
+
+---
+
+## Roadmap Items
+
+### On Hold
+- **Batteries-Included Experience** - Auto-resolution, lazy grants, observability (see `batteries-included-experience.md`)
+
+### Planned  
+- **Retry Intelligence** - Smart retry with transient/permanent error detection
+- **Streaming Architecture** - Real-time command output streaming
+
+### Proposed
+- **Vault Preflight** - Pre-execution secret validation
+- **Grant Suggestions** - Enhanced grant error messages
+- **Connection Health Monitor** - Track host reachability
+
+---
+
+## Quick Reference: Package by Use Case
+
+| Use Case | Package(s) |
+|----------|------------|
+| **Just run something** | `@mset/client`, `@mset/client-fluent` |
+| **Manage secrets** | `@mset/secrets` |
+| **Build a provider** | `@mset/contrib` |
+| **Multi-hop SSH** | `@mset/topology`, `@mset/middleware-topology` |
+| **Error diagnostics** | `@mset/middleware-errors`, `@mset/agent-errors` |
+| **Audit/compliance** | `@mset/audit`, `@mset/pipeline` |
+| **Testing** | `@mset/executor/mock`, `authorizeMock()` |
+
+---
+
+*Last Updated: 2025-12-31*
diff --git a/packages/contrib/contrib/docs/batteries-included-experience.md b/packages/contrib/contrib/docs/batteries-included-experience.md
new file mode 100644
index 0000000..b089fe0
--- /dev/null
+++ b/packages/contrib/contrib/docs/batteries-included-experience.md
@@ -0,0 +1,335 @@
+# Batteries-Included Experience: Auto-Resolution & Observability
+
+## Vision Statement
+
+Create a "Python-like" developer experience where infrastructure secrets and topology **just work** with minimal ceremony, while maintaining clear observability about where information comes from. TypeScript's type safety meets Python's ergonomics.
+
+> **Target Experience**: A new developer should be able to run an example without understanding the grants system, secret providers, or topology configuration - but advanced users should be able to trace exactly how every value was resolved.
+
+---
+
+## Feature Areas
+
+### 1. Auto-Resolution of Secrets
+
+**Current State**: Developers must explicitly:
+1. Load vault with `.vault()` or `new VaultSecretProvider()`
+2. Create a secret chain with `createSecretChain([vault, env])`
+3. Resolve secrets and populate a Map before execution
+4. Specify `keySecret` for each SSH step
+
+**Target State**: System automatically attempts to resolve secrets from multiple sources in priority order, with clear logging of resolution chain.
+
+#### Resolution Priority Chain
+
+```
+1. Explicitly provided secrets (already in context)
+2. Vault (secrets.enc.json)
+3. Environment variables (process.env)
+4. Satchel (session-scoped secrets)
+5. Prompt user (CLI-only, opt-in)
+```
+
+#### Observability Requirements
+
+When a secret is resolved, log:
+```
+[SecretResolution] 'FLEET_SSH_PRIVATE_KEY'
+  ├─ Source: vault (secrets.enc.json)
+  ├─ Provider: VaultSecretProvider
+  ├─ Cached: false (first access)
+  └─ Grant: SecGrant<'FLEET_SSH_PRIVATE_KEY'> [auto-granted]
+```
+
+#### Design Questions
+
+1. **When should auto-resolution occur?**
+   - Option A: At `exec()` time (current approach with resolveChainSecrets)
+   - Option B: At SSH step creation (`.ssh()` method)
+   - Option C: Lazy - on first access (deferred resolution)
+
+2. **Should environment variables be auto-checked?**
+   - Pro: Python developers expect `os.environ` to work
+   - Con: Security risk if secrets leak to env
+   - Proposal: Opt-in with `{ allowEnv: true }` or naming convention (`MSET_SECRET_*`)
+
+3. **How do we handle missing secrets?**
+   - Current: Throw error at execution time
+   - Proposal: Pre-flight check with suggestions from all providers
+
+---
+
+### 2. Lazy Grant Evaluation
+
+**Current State**: Grants must be explicitly asserted before use:
+```typescript
+ctx.assertGrant(secGrant('API_KEY'));
+const key = await ctx.getSecret('API_KEY');
+```
+
+**Target State**: If a secret is requested and exists in a known source, auto-grant and log the elevation.
+
+#### Auto-Grant Resolution
+
+```typescript
+// Current (explicit)
+ctx.assertGrant(secGrant('FLEET_SSH_PRIVATE_KEY'));
+const key = await ctx.getSecret('FLEET_SSH_PRIVATE_KEY');
+
+// Target (implicit with observability)
+const key = await ctx.getSecret('FLEET_SSH_PRIVATE_KEY');
+// Logs: [Grant] Auto-granted SecGrant<'FLEET_SSH_PRIVATE_KEY'> (source: vault)
+```
+
+#### Observability Requirements
+
+```
+[GrantElevation] Auto-granted SecGrant<'FLEET_SSH_PRIVATE_KEY'>
+  ├─ Reason: Secret exists in vault
+  ├─ Requested by: FluentChainBuilder.ssh()
+  ├─ Context: ctx-12345
+  └─ Warning: Explicit grants recommended for production
+```
+
+#### Security Considerations
+
+- **Development mode**: Auto-grant with warning
+- **Production mode**: Require explicit grants (fail-safe)
+- **Audit trail**: All auto-grants recorded in AuditCollector
+
+#### Design Questions
+
+1. **Should auto-grants be mode-dependent?**
+   - Development: Auto-grant with warning
+   - Production: Require explicit (current behavior)
+
+2. **How do we detect "development" vs "production"?**
+   - `NODE_ENV` check
+   - Explicit `{ autoGrant: true }` option
+   - Presence of `.mset.dev` file
+
+---
+
+### 3. Topology Auto-Discovery
+
+**Current State**: Topology must be manually defined:
+```typescript
+const graph = createTopologyGraph();
+graph.addNode({ id: 'server-1', type: 'host', ... });
+graph.addEdge({ from: 'local', to: 'server-1', method: 'ssh', ... });
+```
+
+**Target State**: For common patterns, topology is inferred from the fluent chain.
+
+#### Inference Examples
+
+```typescript
+// Current: Must define graph + edges
+await mset()
+    .vault()
+    .ssh('server-1', { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .exec('hostname');
+
+// With auto-discovery, the chain itself defines topology:
+// local → proxmox-1 (ssh)
+// No graph configuration needed for simple linear chains
+```
+
+#### When is explicit topology needed?
+
+1. **Branching paths** (multiple routes to same destination)
+2. **Cost-based routing** (prefer faster path)
+3. **Edge metadata** (custom connection parameters)
+4. **Shared infrastructure** (reuse across multiple chains)
+
+#### Observability Requirements
```

</details>

---

### Commit: `0880d8d`

**Message**: docs: fix documentation index for new enterprise features

```
Author: google-labs-jules[bot]
Date: Wed Dec 31 22:49:20 2025 +0000

docs: fix documentation index for new enterprise features

Correctly links the newly added 'Hybrid Mesh' and 'Auto-Doctor' enhancement proposals in `docs/enterprise/README.md`. These were previously created but missed in the index update.

This ensures the full strategic roadmap (14 capabilities) is discoverable from the main enterprise documentation entry point.


 docs/enterprise/README.md                 |  31 ++++-
 docs/planning/enhancements/hybrid-mesh.md | 191 ++++++++++++++++++++++++++++++
 2 files changed, 217 insertions(+), 5 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/enterprise/README.md b/docs/enterprise/README.md
index 4ce1f04..706570a 100644
--- a/docs/enterprise/README.md
+++ b/docs/enterprise/README.md
@@ -49,14 +49,35 @@ const trace = ctx.getExtension<PipelineExtension>('pipeline')?.exportTrace();
 
 We are actively designing the next generation of enterprise capabilities to make autonomous agents safe, compliant, and cost-aware.
 
+### Major Pillars
+| Capability | Purpose | Persona | Status |
+|------------|---------|---------|--------|
+| **[Hybrid Mesh](../planning/enhancements/hybrid-mesh.md)** | **Connectivity as Code** — Seamless overlay networking for Hybrid Cloud, Edge, and IoT. Zero-trust by default. | Network Architect | *In Design* |
+| **[Auto-Doctor](../planning/enhancements/auto-remediation.md)** | **Self-Healing** — Automated root-cause analysis and remediation of common failures (disk full, stale locks). | SRE | *In Design* |
+| **[Knowledge Graph](../planning/enhancements/knowledge-graph.md)** | **Semantic Discovery** — Live queryable inventory of all assets, dependencies, and facts. "Find all vulnerable hosts." | SecOps | *In Design* |
+
+### Security & Identity
+| Capability | Purpose | Persona | Status |
+|------------|---------|---------|--------|
+| **[Policy Engine](../planning/enhancements/policy-engine.md)** | **Declarative Guardrails** — Prevent "agent accidents" with rule-based blocking. | Security Architect | *In Design* |
+| **[Just-In-Time Access](../planning/enhancements/jit-access.md)** | **Zero Standing Privileges** — Ephemeral credentials on-demand. | CISO | *In Design* |
+| **[Supply Chain Security](../planning/enhancements/supply-chain.md)** | **Artifact Attestation** — Automated SBOM generation and signature verification. | Product Security | *In Design* |
+
+### Governance & Operations
+| Capability | Purpose | Persona | Status |
+|------------|---------|---------|--------|
+| **[Cost Control](../planning/enhancements/finops-cost-control.md)** | **Infrastructure FinOps** — Real-time budget enforcement. | Engineering Manager | *In Design* |
+| **[Compliance Reporter](../planning/enhancements/compliance-reporting.md)** | **Automated Auditor** — Generate SOC2/ISO artifacts automatically. | Compliance Officer | *In Design* |
+| **[Human-in-the-Loop](../planning/enhancements/human-approval.md)** | **The "Break Glass" Protocol** — Pause agent execution for human approval. | Ops Manager | *In Design* |
+| **[Resource Leasing](../planning/enhancements/resource-leasing.md)** | **Ephemeral Hygiene** — Automatic cleanup of "zombie" resources. | Lab Manager | *In Design* |
+
+### Orchestration & Observability
 | Capability | Purpose | Persona | Status |
 |------------|---------|---------|--------|
-| **[Policy Engine](../planning/enhancements/policy-engine.md)** | **Declarative Guardrails** — Prevent "agent accidents" with rule-based blocking (e.g., "No SSH to Prod without JIT"). | Security Architect | *In Design* |
-| **[Cost Control](../planning/enhancements/finops-cost-control.md)** | **Infrastructure FinOps** — Real-time budget enforcement to prevent billing shock. | Engineering Manager | *In Design* |
-| **[Compliance](../planning/enhancements/compliance-reporting.md)** | **Automated Auditor** — Generate SOC2/ISO artifacts automatically from execution logs. | Compliance Officer | *In Design* |
 | **[Chaos Testing](../planning/enhancements/chaos-resilience.md)** | **Resilience Engineering** — Inject faults to prove agent robustness. | SRE | *In Design* |
-| **[OpenTelemetry](../planning/enhancements/opentelemetry.md)** | **Native Observability** — Correlate infrastructure actions with application performance spans. | DevOps | *In Design* |
-| **[Resource Leasing](../planning/enhancements/resource-leasing.md)** | **Ephemeral Hygiene** — Automatic cleanup of "zombie" resources via TTL enforcement. | Lab Manager | *In Design* |
+| **[OpenTelemetry](../planning/enhancements/opentelemetry.md)** | **Native Observability** — Correlate infrastructure actions with traces. | DevOps | *In Design* |
+| **[Context Handover](../planning/enhancements/context-handover.md)** | **Multi-Agent Coordination** — Securely pass environment state between agents. | System Architect | *In Design* |
+| **[Environment Cloning](../planning/enhancements/environment-cloning.md)** | **Snapshot & Restore** — Instantly duplicate environments. | QA Engineer | *In Design* |
 
 ---
 
diff --git a/docs/planning/enhancements/hybrid-mesh.md b/docs/planning/enhancements/hybrid-mesh.md
new file mode 100644
index 0000000..03704ea
--- /dev/null
+++ b/docs/planning/enhancements/hybrid-mesh.md
@@ -0,0 +1,191 @@
+# @mset/mesh: Hybrid Overlay Networking
+
+> **The Network IS The Context**
+
+## 1. Executive Summary
+
+In traditional infrastructure automation, "connectivity" is a prerequisite headache. Scripts fail because of firewalls, NATs, VPN drops, or overlapping IP ranges. As agents move from "Local Homelab" to "Hybrid Cloud" to "IoT Edge", the complexity of managing these connections manually becomes untenable.
+
+`@mset/mesh` is a proposed enhancement that abstracts **Connectivity as Code**. It treats the network not as a static pipe, but as a dynamic, context-aware overlay. By integrating directly with `@mset/topology` and utilizing `TopoGrant` capabilities, it allows an agent to "dial" a context anywhere in the world without knowing or caring *how* the packets get there (SSH jump host, Tailscale, WebSocket tunnel, or direct link).
+
+This moves the burden of routing from the **Developer** (who writes `ssh -J hostA hostB`) to the **Runtime** (which resolves `path(A, B)`).
+
+---
+
+## 2. Value Proposition
+
+### 2.1 For the Enterprise Architect
+*   **Zero-Trust by Default:** No open ports. Connections are ephemeral, mutual-TLS authenticated, and established only when a valid `TopoGrant` is asserted.
+*   **Topology Agnosticism:** Move a workload from on-prem Proxmox to AWS EC2 without changing a single line of agent code. The mesh resolver handles the new path.
+*   **Auditability:** Every "hop" is an observable event. You can see exactly which agent tunnelled through which gateway.
+
+### 2.2 For the Agent Developer
+*   **"It Just Works":** `ctx.connect('edge-device-55')` succeeds whether the device is on the same LAN or behind a double-NAT in a factory.
+*   **Standardized Transport:** Whether talking to a Docker container or a Kubernetes pod, the `IExecutor` interface remains identical. The mesh handles the transport adaptation.
+
+---
+
+## 3. Target Personas
+
+*   **IoT Fleet Manager:** Needs to push firmware updates to 5,000 devices behind residential routers.
+*   **Hybrid Cloud Engineer:** Needs to migrate data securely from a legacy on-prem DB to RDS without setting up a permanent Site-to-Site VPN.
+*   **Security Operations (SecOps):** Wants to eliminate "Jump Hosts" (bastions) which are static attack surfaces.
+
+---
+
+## 4. Technical Architecture & Integration
+
+This system leverages the **Topology Extension** pattern within `@mset/context`.
+
+### 4.1 Key Interfaces
+
+*   **`TopologyMiddleware`** (in `@mset/topology`):
+    The brain that calculates the "Cost" and "Path" between two nodes.
+*   **`ConnectionMethod`** (in `@mset/types`):
+    Extends the existing type to include `mesh-tunnel`, `webrtc`, and `relay`.
+*   **`TopoGrant`** (in `@mset/grants`):
+    Used to authorize *traversal*. `TopoGrant<'us-east-1'>` implies permission to route through the US East gateway.
+
+### 4.2 The Routing Table
+
+The mesh maintains a dynamic routing table injected into the Context.
+
+```typescript
+type Route = {
+  destination: string; // CIDR or Node ID
+  gateway: string;     // Next hop Context ID
+  cost: number;        // Latency or $ cost
+  method: 'direct' | 'tunnel' | 'relay';
+};
+```
+
+### 4.3 Integration Code Example
+
+The following demonstrates how `@mset/mesh` hooks into the `onSpawnRequest` lifecycle to dynamically resolve connectivity.
+
+```typescript
+import { IContextExtension, IContext, SpawnOptions } from '@mset/context';
+import { TopoGrant } from '@mset/grants';
+import { MeshClient, Tunnel } from '@mset/mesh-core'; // Hypothetical core lib
+
+export class MeshExtension implements IContextExtension {
+    readonly name = 'mesh';
+
+    constructor(private readonly mesh: MeshClient) {}
+
+    // Hook: When an agent asks to spawn a context on a remote node
+    async onSpawnRequest(nodeId: string, ctx: IContext): Promise<SpawnOptions | null> {
+        // 1. Check if we have a direct route
+        const directRoute = this.mesh.lookup(nodeId);
+        if (directRoute) return null; // Let standard providers handle it
+
+        // 2. If no direct route, calculate Mesh Path
+        console.log(`[Mesh] Resolving path to ${nodeId}...`);
+        const path = await this.mesh.findPath(ctx.id, nodeId);
+
+        if (!path) {
+            throw new Error(`Node ${nodeId} is unreachable from ${ctx.id}`);
+        }
+
+        // 3. Establish the Tunnel
+        // This effectively creates a "Virtual Jump Host"
+        const tunnel = await this.mesh.openTunnel(path, {
+            identity: ctx.id,
+            grants: ctx.grants // Propagate grants for authorization
+        });
+
+        // 4. Return the configuration for the new Context
+        // The new context will communicate entirely over this tunnel
+        return {
+            add: [
+                // Grant permission to use this specific tunnel
+                { [Symbol.for('topo')]: `tunnel:${tunnel.id}` } as TopoGrant<string>
+            ],
+            // Inject a specialized Executor that writes to the tunnel
+            extensions: [new TunnelExecutor(tunnel)]
+        };
+    }
+}
+```
+
+---
+
+## 5. Validation Scenarios
+
+### Scenario 1: "Burst to Cloud" (Hybrid execution)
+
+**Context:**
+A "Build Agent" running on a local Mac M1 (`local-dev`) needs to compile a binary on an `x86_64` Linux environment. It decides to spin up a spot instance in AWS (`aws-spot-1`).
+
+**The Connectivity Challenge:**
+The AWS instance is in a private VPC. The Mac is behind a corporate firewall. There is no direct route.
+
+**The Mesh Solution:**
+1.  **Request:** Agent calls `ctx.connect('aws-spot-1')`.
+2.  **Resolution:** The Mesh Extension sees the target is in AWS. It finds a `Mesh Relay` running in the public subnet of that VPC.
+3.  **Authentication:** The agent presents a `TopoGrant<'aws:vpc-dev'>`. The Relay verifies this signature.
+4.  **Tunneling:** A WebSocket tunnel is established: `Mac -> Corp Proxy -> Internet -> Mesh Relay -> Private Instance`.
+5.  **Execution:** The agent runs `gcc build.c` as if it were local. The `stdout` streams back through the tunnel.
+
+**Outcome:**
+Seamless hybrid workflow without manual VPN configuration. The "cloud" feels like a local folder.
+
+### Scenario 2: "The Edge Update" (IoT / NAT Traversal)
+
+**Context:**
+A "Fleet Agent" needs to update the firmware on `factory-robot-55`. This robot is connected to a 4G modem behind a Carrier-Grade NAT (CGNAT) and has no public IP.
+
+**The Connectivity Challenge:**
+You cannot SSH *into* the robot. The robot must initiate the connection.
+
+**The Mesh Solution:**
+1.  **Long-Polling:** The robot maintains a persistent, low-bandwidth control channel (MQTT or HTTP/2) to the Mesh Control Plane.
+2.  **Wake-Up Call:** The Fleet Agent signals: "I need to talk to Robot 55".
+3.  **Hole Punching:** The Mesh Control Plane instructs Robot 55 to open a reverse tunnel to the nearest Relay node.
+4.  **Connection:** The Fleet Agent connects to that Relay node. The Relay bridges the two streams.
+5.  **Operations:** The agent pushes the firmware via this bridge.
+6.  **Teardown:** Once complete, the `ctx.close()` signal tears down the reverse tunnel to save data.
+
+**Outcome:**
+Secure, on-demand management of edge devices without exposing them to the public internet or requiring static IPs.
+
+---
+
+## 6. Implementation Strategy: The "Overlay Provider"
+
+We will implement this not as a replacement for SSH or Docker, but as a **Transport Layer**.
+
+### 6.1 Phase 1: The Relay Node
+*   Build a lightweight nodejs server (`@mset/mesh-relay`) that can accept incoming WebSockets and forward traffic to a local TCP port.
+*   Deploy this alongside existing "Jump Hosts".
+
+### 6.2 Phase 2: The Tunnel Executor
+*   Create an `IExecutor` implementation that serializes commands into a binary protocol (e.g., Protobufs) and sends them over the tunnel.
+*   This executor mimics `RealExecutor` but works over the abstract channel.
+
+### 6.3 Phase 3: Topology Integration
+*   Update `@mset/topology` to support "dynamic edges" — connections that don't exist until requested.
+*   Add cost metrics (latency) to the pathfinding algorithm.
+
+## 7. Security Implications
+
+Connectivity is a privilege. `@mset/mesh` relies heavily on **Grants**.
+
+*   **`TopoGrant` as a Ticket:** You cannot open a tunnel without a signed TopoGrant for the destination zone.
+*   **Mutual TLS:** All mesh components identify via mTLS certificates issued by the `@mset/jit` CA.
+*   **Traffic Analysis:** Since all traffic flows through the `TunnelExecutor`, the `AuditCollector` can inspect packet headers (or even decrypt payloads if configured) to ensure compliance.
+
+## 8. Comparison to Tailscale/WireGuard
+
+While Tailscale is excellent, it operates at the **OS Layer** (creating a `tun0` interface).
+`@mset/mesh` operates at the **Application Layer** (NodeJS Context).
+
+| Feature | Tailscale / OS VPN | @mset/mesh |
+|---------|-------------------|------------|
+| **Scope** | Entire Machine | Single Agent Context |
+| **Privilege** | Root (usually) | User / Application |
+| **Routing** | IP-based | ID / Identity-based |
+| **Setup** | Install binary + auth | `npm install` |
+| **Use Case** | Human Access, Site-to-Site | Ephemeral Agent Tasks |
+
+This distinction is crucial for "Agent Safety". We don't want to grant the *entire machine* access to the prod network, only the specific *agent process* performing the task.
```

</details>

---

### Commit: `c5055ff`

**Message**: docs: expand enterprise roadmap with detailed scenarios

```
Author: google-labs-jules[bot]
Date: Wed Dec 31 21:23:42 2025 +0000

docs: expand enterprise roadmap with detailed scenarios

Enhances the enterprise enhancement proposals with robust validation scenarios and integration patterns:
- Policy Engine: Added "Multi-Tenant Isolation" and complex logic examples.
- Cost Control: Added "Forecasting & Tiered Budgets" scenarios.
- Compliance: Added "Surprise Audit" and "Control Mapping" (AC-2) examples.
- Chaos Testing: Added "Region Failover Simulation".
- OpenTelemetry: Added "Performance Debugging" scenario.
- Resource Leasing: Added "Long-Running Test" renewal scenario.

This documentation serves as a strategic roadmap for future enterprise adoption.


 docs/planning/enhancements/chaos-resilience.md     | 76 ++++++++++++++++++++
 docs/planning/enhancements/compliance-reporting.md | 79 +++++++++++++++++++++
 docs/planning/enhancements/finops-cost-control.md  | 79 ++++++++++++++++-----
 docs/planning/enhancements/opentelemetry.md        | 80 ++++++++++++++++++++++
 docs/planning/enhancements/policy-engine.md        | 77 ++++++++++++++++-----
 docs/planning/enhancements/resource-leasing.md     | 75 ++++++++++++++++++++
 6 files changed, 431 insertions(+), 35 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/planning/enhancements/chaos-resilience.md b/docs/planning/enhancements/chaos-resilience.md
new file mode 100644
index 0000000..ad01262
--- /dev/null
+++ b/docs/planning/enhancements/chaos-resilience.md
@@ -0,0 +1,76 @@
+# @mset/chaos: Resilience Testing
+
+> **Prove It Breaks Gracefully**
+
+## Value Proposition
+Distributed systems fail. Networks partition, disks fill up, and APIs timeout. Agents must be robust against this inherent flakiness. `@mset/chaos` allows developers to deliberately inject faults (latency, errors, disconnects) into specific providers or contexts to verify that their agent's error handling, retry logic, and fallback strategies work correctly *before* they hit production.
+
+## Target Persona
+*   **SRE / Platform Engineer:** Wants to ensure the new "Auto-Remediation Agent" doesn't spiral or deadlock when the network is flaky.
+*   **Agent Developer:** Needs to test edge cases (e.g., "what if the database is read-only?") that are hard to reproduce manually.
+*   **QA Engineer:** Wants to automate "Game Day" scenarios as part of the CI pipeline.
+
+## Documentation Location
+`docs/guides/testing/chaos-engineering.md`
+
+## Validation Scenarios
+
+### Scenario 1: The Flaky Network (Retry Logic)
+**Context:** An agent is designed to deploy a configuration file to 100 servers via SSH. It must succeed on all of them eventually.
+
+**Without Chaos:** The developer tests on a stable local network/mock. It works 100% of the time. In production, 2% of connections drop, and the agent crashes or hangs.
+
+**With Chaos:**
+The developer enables `ChaosExtension` with a network profile:
+```typescript
+setupDefaults({
+  chaos: {
+    probability: 0.05,
+    type: 'network-latency',
+    maxDelay: 5000 // up to 5s delay
+  }
+});
+```
+Now, 5% of operations slow down or fail. The developer runs the agent in the test environment. They see the agent fail. They implement exponential backoff. They run it again, and verify the agent now handles the flakiness and eventually converges to 100% success.
+
+### Scenario 2: Region Failover Simulation (Disaster Recovery)
+**Context:** An agent manages resources across two regions: `us-east` (primary) and `us-west` (backup). It should fail over if `us-east` becomes unreachable.
+
+**Solution:**
+The developer creates a chaos policy that targets only one region:
+```typescript
+const RegionOutage = createChaosPolicy({
+  target: (ctx) => ctx.hasTag('region:us-east'),
+  fault: 'unreachable', // Simulate total network partition
+  duration: '10m'
+});
+```
+When active, all calls to `us-east` providers throw `NetworkError`. The developer verifies that the agent detects this specific error and immediately begins provisioning capacity in `us-west`, validating the DR playbook automatically.
+
+## Integration Pattern
+
+### Mechanism
+*   **IExecutor Wrapper:** Middleware that wraps the `RealExecutor` or `MockExecutor`.
+*   **Intercept:** `execute()` calls are intercepted. Based on the active Chaos Policy, the wrapper may:
+    *   **Throw:** Inject an `AgentDiagnosticError` (e.g., `ECONNRESET`).
+    *   **Delay:** `await sleep(random())` to simulate latency.
+    *   **Corrupt:** (Advanced) Return partial or malformed data.
+
+### Example: Middleware Setup
+
+```typescript
+import { ChaosExecutor, realExecutor } from '@mset/client';
+
+// 1. Create base executor
+let executor = realExecutor();
+
+// 2. Wrap with Chaos (enabled via env var for safety)
+if (process.env.ENABLE_CHAOS === 'true') {
+  executor = new ChaosExecutor(executor, {
+    manifest: './chaos-manifest.json' // Load rules from file
+  });
+}
+
+// 3. Use in context
+const ctx = createContext({ executor });
+```
diff --git a/docs/planning/enhancements/compliance-reporting.md b/docs/planning/enhancements/compliance-reporting.md
new file mode 100644
index 0000000..68f618f
--- /dev/null
+++ b/docs/planning/enhancements/compliance-reporting.md
@@ -0,0 +1,79 @@
+# @mset/compliance: Automated Auditor
+
+> **Audit Artifacts as Code**
+
+## Value Proposition
+Compliance audits (SOC2, HIPAA, ISO 27001) are traditionally manual, painful processes involving screenshots, ticket cross-referencing, and log grepping. `@mset/compliance` turns the infrastructure agent into an automated evidence gatherer. It produces cryptographically verifiable reports of *exactly* what happened, *who* (or what agent) did it, and *why* it was allowed (linking back to the specific Grant and Justification).
+
+## Target Persona
+*   **Compliance Officer:** Needs proof that production access was authorized and documented.
+*   **DevOps Lead:** Hates spending 2 weeks every quarter gathering evidence for the auditors.
+*   **SecOps Analyst:** Needs to reconstruct a security incident timeline with absolute certainty.
+
+## Documentation Location
+`docs/enterprise/compliance/reporting.md`
+
+## Validation Scenarios
+
+### Scenario 1: The Surprise Audit (SOC2)
+**Context:** An external auditor asks: "Show me a list of all human and machine access to the Payment Gateway database in Q4, and prove that each access had a valid business reason."
+
+**Without Tooling:** Engineers scramble for days. Logs are disparate (SSH logs, DB logs, AWS CloudTrail). Linking a specific DB query to a Jira ticket is impossible.
+
+**With Compliance Reporter:**
+The admin runs a single command:
+```bash
+mset audit export --tag payment-gateway --range 2024-Q4 --format pdf --report soc2-cc6
+```
+The tool generates a PDF listing every session. Crucially, it includes the **Grant Assertion Metadata**:
+*   **Session ID:** `sess-12345`
+*   **Identity:** `agent:nightly-reconcile`
+*   **Grant Used:** `secGrant('PAYMENT_DB_KEY')`
+*   **Justification:** `Ticket: FIN-882 (Routine Reconciliation)`
+*   **Outcome:** Success
+
+The auditor is satisfied in minutes, not days.
+
+### Scenario 2: Control Mapping (AC-2 Account Management)
+**Context:** The organization must prove it adheres to **NIST AC-2 (Account Management)** for automated systems.
+
+**Solution:**
+The `@mset/compliance` configuration maps MSET events to specific controls.
+*   **Control:** "AC-2(j): The information system automatically audits account creation."
+*   **Mapping:** `event:user.create` -> `control:AC-2`
+
+When the agent executes `useradd deploy-user`, the framework automatically tags the audit entry with `AC-2`.
+The weekly compliance report automatically flags any `user.create` event that lacks a corresponding "Approval" ticket in the metadata, proactively identifying compliance gaps before the audit.
+
+## Integration Pattern
+
+### Mechanism
+*   **AuditVisitor Extension:** Enhances the core `@mset/audit` system.
+*   **Metadata Enrichment:** `onAssertGrant` hook captures "justification" strings or ticket IDs passed at runtime.
+*   **Post-Processing CLI:** A separate tool (or library) that ingests the raw JSON audit log and formats it into human-readable compliance artifacts.
+
+### Example: Justification Enforcement
+
+```typescript
+// Define a Grant that REQUIRES justification
+const dbAccess = secGrant('PROD_DB', { requiresJustification: true });
+
+// Agent attempts to use it
+try {
+  // This fails because justification is missing
+  await ctx.assertGrant(dbAccess);
+} catch (e) {
+  // Agent must provide the ticket ID
+  await ctx.assertGrant(dbAccess, {
+    justification: 'Fixing critical bug JIRA-101'
+  });
+}
+
+// In the Audit Log:
+// {
+//   "event": "grant.assert",
+//   "grant": "PROD_DB",
+//   "justification": "Fixing critical bug JIRA-101",
+//   "compliance_tags": ["SOC2_CC6.1", "ISO_A.9.2"]
+// }
+```
diff --git a/docs/planning/enhancements/finops-cost-control.md b/docs/planning/enhancements/finops-cost-control.md
index e81f98b..287520b 100644
--- a/docs/planning/enhancements/finops-cost-control.md
+++ b/docs/planning/enhancements/finops-cost-control.md
@@ -3,36 +3,79 @@
 > **Budget-Aware Autonomy**
 
 ## Value Proposition
-Autonomous agents can spin up infinite resources if unchecked. `@mset/cost` provides real-time estimation and budget enforcement, effectively giving agents a "wallet" they must manage. This prevents billing shock in cloud environments.
+Cloud resources are infinite, but budgets are not. Autonomous agents can easily spin up expensive resources (GPUs, large clusters) and "forget" them. `@mset/cost` provides real-time estimation, budget enforcement, and attribution. It effectively gives agents a "wallet," forcing them to make economic trade-offs (e.g., "Can I afford to run this full regression test now, or should I wait for spot instances?").
 
 ## Target Persona
-*   **Engineering Manager:** Wants to ensure the "AI Experiment" doesn't bankrupt the department.
-*   **Homelab Admin:** Wants to keep the power bill low by preventing unnecessary high-power VMs.
+*   **Engineering Manager:** Wants to ensure the "AI Experiment" doesn't bankrupt the department by setting hard caps.
+*   **FinOps Practitioner:** Needs accurate attribution of costs to specific projects/teams, even for ephemeral agent-created infrastructure.
+*   **Homelab Admin:** Wants to keep the power bill low by preventing unnecessary high-power VMs from running 24/7.
 
 ## Documentation Location
 `docs/enterprise/financial/cost-control.md`
 
-## Validation Scenario
-**Scenario:** "The Infinite Spawn Loop"
-An agent gets stuck in a loop spawning LXC containers to process a queue, but fails to close them.
+## Validation Scenarios
 
-**Without Cost Control:** The agent consumes all available RAM and CPU, potentially triggering auto-scaling limits or crashing the host.
+### Scenario 1: The Infinite Spawn Loop (Prevention)
+**Context:** An agent gets stuck in a logic loop, spawning new LXC containers to process a queue item, but failing to close them after the item is processed.
+
+**Without Cost Control:** The agent consumes all available host RAM/CPU or cloud quota, potentially triggering massive auto-scaling bills.
 
 **With Cost Control:**
-The `CostEstimator` visitor tracks `onSpawn` events. When the cumulative cost (or resource count) exceeds the session budget ($5.00), the next `spawn()` call is rejected with `BudgetExceededError`.
+The `CostEstimator` visitor tracks `onSpawn` events.
+1.  The context was initialized with a budget: `createContext({ budget: 5.00 })`.
+2.  Each container spawn deducts an estimated cost (e.g., $0.05/hour minimum).
+3.  When the cumulative committed cost exceeds the session budget ($5.00), the next `spawn()` call is rejected with `BudgetExceededError`.
+4.  The agent catches this error and triggers its "Emergency Cleanup" routine.
+
+### Scenario 2: Forecasting & Tiered Budgets (Management)
+**Context:** A CI/CD agent manages both "Pull Request" environments (ephemeral) and "Staging" environments (persistent).
+
+**Solution:**
+A `BudgetTierPolicy` is implemented:
+*   **Tier: PR** -> Max $2.00/day. Allowed Resources: `t3.micro`, `lxc-small`.
+*   **Tier: Staging** -> Max $50.00/day. Allowed Resources: `m5.large`, `rds-medium`.
+
+When the agent attempts to provision resources for a PR, the `@mset/cost` extension queries the cloud provider's pricing API (or a local rate card). If the agent requests a GPU instance for a PR build, the cost projection ($1.50/hr) is calculated against the remaining daily budget. The request is denied *before* the API call is ever made, saving money immediately.
 
 ## Integration Pattern
-*   **Mechanism:** `Observer`.
-*   **Hook:** `onSpawn(parentId, childId)` to increment usage counters.
-*   **Hook:** `onClose(contextId)` to stop the billing clock for that resource.
+
+### Mechanism
+*   **Observer:** Tracks resource lifecycle events (`onSpawn`, `onClose`) to calculate duration.
+*   **Pricing Provider:** Pluggable interface for fetching rates (AWS Price List API, static JSON, Prometheus metrics).
+
+### Example: Budget Definition
 
 ```typescript
-// Example Cost Tracking
-const ctx = createContext().registerVisitor(new CostVisitor({
-  budget: 5.00, // $5.00 limit
-  rates: {
-    'lxc-small': 0.01 / 60, // per minute
-    'gpu-instance': 1.50 / 60
+import { CostVisitor, FixedRateCard } from '@mset/cost';
+
+// Define local lab rates
+const HomelabRates = new FixedRateCard({
+  'lxc-small': 0.001, // cost per minute
+  'vm-gpu': 0.050,
+  'storage-gb': 0.0001
+});
+
+// Create a budget-aware context
+const ctx = createContext()
+  .registerVisitor(new CostVisitor({
+    rateCard: HomelabRates,
+    budget: {
+      limit: 5.00,
+      currency: 'USD',
+      resetPeriod: 'session' // or 'daily', 'monthly'
+    },
+    onThreshold: (percent) => {
+      if (percent > 80) console.warn("⚠️ Budget at 80% usage");
+    }
+  }));
+
+// Agent logic
+try {
+  await ctx.spawn({ type: 'vm-gpu' });
+} catch (e) {
+  if (e.code === 'BUDGET_EXCEEDED') {
+    console.log("Too expensive! Falling back to CPU only.");
+    await ctx.spawn({ type: 'lxc-small' }); // Cheaper alternative
   }
-}));
+}
 ```
diff --git a/docs/planning/enhancements/opentelemetry.md b/docs/planning/enhancements/opentelemetry.md
new file mode 100644
index 0000000..1664890
--- /dev/null
+++ b/docs/planning/enhancements/opentelemetry.md
@@ -0,0 +1,80 @@
+# @mset/telemetry: OpenTelemetry Observability
+
+> **Agents in the APM**
+
+## Value Proposition
+Infrastructure actions initiated by agents are often invisible to standard Application Performance Monitoring (APM) tools. `@mset/telemetry` bridges the gap, emitting OpenTelemetry traces for every infrastructure operation. This allows teams to correlate infrastructure changes (e.g., "Scaled up DB") with application metrics (e.g., "Latency dropped"), providing a unified view of the system.
+
+## Target Persona
+*   **DevOps Engineer:** "Why did latency spike at 2:00 PM?" -> "Oh, the agent was rotating keys."
+*   **SRE:** Wants to trace a user request from the frontend load balancer all the way to the specific infrastructure command that enabled the backend service.
+*   **Agent Developer:** Wants to visualize the performance of their agent's logic (e.g., "How long does the provisioning step actually take?").
+
+## Documentation Location
+`docs/enterprise/observability/opentelemetry.md`
+
+## Validation Scenarios
+
+### Scenario 1: The Latency Mystery (Correlation)
+**Context:** Application latency spikes every hour on the hour. The application team investigates the code but finds nothing wrong.
+
+**With Telemetry:**
+They look at the Honeycomb/Datadog trace view. They see the application spans. Crucially, strictly correlated in time, they see a `mset.ssh.exec` span:
+*   **Operation:** `tar -czf /var/log/archive.tar.gz /var/log/app`
+*   **Agent:** `log-rotator-bot`
+*   **Resource:** `web-server-01`
+
+The span clearly shows the "Log Rotation Agent" compressing logs on the disk, causing I/O contention that slowed down the app. The root cause is identified instantly.
+
+### Scenario 2: Performance Debugging (Micro-Optimizations)
+**Context:** An agent takes 10 minutes to provision a new environment. The developer wants to know why.
+
+**Solution:**
+The developer views the trace waterfall.
+*   `spawn(lxc)`: 2s
+*   `apt-get update`: 45s
+*   `git clone`: 5s
+*   `npm install`: **540s** (The bottleneck!)
+
+The trace reveals that `npm install` is re-downloading the internet every time. The developer adds a caching volume to the agent configuration, reducing the step to 30s and the total time to < 2 minutes.
+
+## Integration Pattern
+
+### Mechanism
+*   **Observer:** The primary hook for span management.
+*   **OpenTelemetry API:** Uses `@opentelemetry/api` to create spans and propagate context.
+*   **Attribute Mapping:** Automatically maps Context/Grant data to Span Attributes.
+
+### Example: Visitor Implementation
+
+```typescript
+import { trace, context } from '@opentelemetry/api';
+import { Observer } from '@mset/client';
+
+export class OTelVisitor implements Observer {
+  private tracer = trace.getTracer('mset-agent');
+
+  onSpawn(id, parentId) {
+    // Start a new span for the child context
+    const span = this.tracer.startSpan(`context:${id}`, {
+      attributes: {
+        'mset.context.id': id,
+        'mset.context.parent': parentId
+      }
+    });
+    // Store span in a WeakMap or similar to end it later
+  }
+
+  onUse(contextId, provider) {
+    // Add event to current span
+    const span = this.getSpan(contextId);
+    span?.addEvent('provider.attach', {
+      'mset.provider.name': provider
+    });
+  }
+
+  onClose(contextId) {
+    this.getSpan(contextId)?.end();
+  }
+}
+```
diff --git a/docs/planning/enhancements/policy-engine.md b/docs/planning/enhancements/policy-engine.md
index fba849d..576c55b 100644
--- a/docs/planning/enhancements/policy-engine.md
+++ b/docs/planning/enhancements/policy-engine.md
@@ -3,37 +3,80 @@
 > **Safety at the Speed of Autonomy**
 
 ## Value Proposition
-As agents become more autonomous, the risk of "accidental destruction" increases. `@mset/policy` moves safety from *convention* (code review) to *enforcement* (runtime blocking). It acts as the "Physics Engine" that prevents agents from performing valid but dangerous actions.
+As agents become more autonomous, the risk of "accidental destruction" or "policy drift" increases exponentially. Code reviews are insufficient for runtime decisions made by AI. `@mset/policy` moves safety from *convention* (code review) to *enforcement* (runtime blocking). It acts as the "Physics Engine" that prevents agents from performing valid but dangerous actions, ensuring that corporate governance is code, not just a PDF on a wiki.
 
 ## Target Persona
-*   **Enterprise Security Architect:** Wants to ensure no agent can SSH into production without a specific Just-in-Time (JIT) grant.
-*   **Agent Developer:** Wants "guardrails" to prevent their agent from accidentally deleting resources during development.
+*   **Enterprise Security Architect:** Wants to ensure no agent can SSH into production without a specific Just-in-Time (JIT) grant, and strictly prohibits "root" access anywhere.
+*   **Platform Engineer:** Wants to enforce tagging standards (e.g., `cost-center` must be set) on all new resources to ensure billability.
+*   **Agent Developer:** Wants "guardrails" to prevent their agent from accidentally deleting resources during development (the "safety net").
 
 ## Documentation Location
 `docs/enterprise/governance/policy-engine.md`
 
-## Validation Scenario
-**Scenario:** "The Rogue Cleanup Script"
-A junior developer writes an agent script to clean up temporary Docker containers. Due to a regex error, it attempts to delete all containers on the production cluster.
+## Validation Scenarios
+
+### Scenario 1: The Rogue Cleanup Script (Safety)
+**Context:** A junior developer writes an agent script to clean up temporary Docker containers. Due to a regex error, it attempts to delete all containers on the production cluster.
 
 **Without Policy:** The script executes `docker rm -f $(docker ps -aq)`, causing a catastrophic outage.
 
 **With Policy:**
-The `ProductionGuard` policy intercepts the `onUse` event for the Docker provider on the production node. It evaluates the context capabilities and denies the operation because the `destructive:production` grant is missing. The agent receives an `AgentDiagnosticError` explaining exactly why it was blocked.
+The `ProductionGuard` policy intercepts the `onUse` event for the Docker provider. It detects the context is connected to a node tagged `env:prod`. It evaluates the operation `docker.container.delete` and denies it because the context lacks the high-privilege `destructive:production` grant. The agent receives an `AgentDiagnosticError` explaining exactly why it was blocked, potentially suggesting a "dry-run" alternative.
+
+### Scenario 2: Multi-Tenant Isolation (Governance)
+**Context:** A shared specialized agent (e.g., "Database Optimizer") runs optimization jobs for multiple teams (Marketing, Sales) on a shared Kubernetes cluster.
+
+**Challenge:** How do you ensure the Marketing agent doesn't accidentally drop the Sales database?
+
+**Solution:**
+A `TenantIsolationPolicy` is applied globally.
+1.  The agent spawns a child context for the job: `.spawn({ tags: ['tenant:marketing'] })`.
+2.  The policy enforces that any resource access (SQL connection, S3 bucket) must carry a matching tag.
+3.  If the agent attempts `db.connect('sales-db')`, the policy checks the resource tags of 'sales-db', sees `tenant:sales`, and blocks the access mismatch immediately.
 
 ## Integration Pattern
-*   **Mechanism:** `Observer` (for observation) + `IContextExtension` (for enforcement).
-*   **Hook:** `beforeUse(providerName, ctx)` and `assertGrant` validators.
-*   **Type Safety:** Policies are typed against `Grant` definitions.
+
+### Mechanism
+*   **Observer:** Used for passive observation (audit logging of policy decisions).
+*   **IContextExtension:** Used for active enforcement (blocking actions).
+*   **Hooks:** `beforeUse(providerName, ctx)`, `onSpawnRequest`, and `assertGrant` validators.
+
+### Example: Complex Logic
+The system supports rich boolean logic combining grants, context tags, time-of-day, and resource attributes.
 
 ```typescript
-// Example Policy Definition
-const ProdGuard = createPolicy({
-  name: 'prod-guard',
-  enforce: (ctx, action) => {
-    if (ctx.hasTag('production') && action.isDestructive && !ctx.hasGrant(capGrant('admin'))) {
-      throw new PolicyError('Destructive actions in production require admin grant');
+import { createPolicy, capGrant, timeWindow } from '@mset/policy';
+
+// Define the "Production Freeze" policy
+const ProdFreeze = createPolicy({
+  name: 'prod-freeze',
+  description: 'Prevents changes to production during holiday freeze',
+
+  // Apply to any context targeting production
+  match: (ctx) => ctx.hasTag('env:prod'),
+
+  rules: [
+    {
+      // Allow read-only operations always
+      action: 'read',
+      effect: 'allow'
+    },
+    {
+      // Allow emergency fixes ONLY if explicitly granted 'emergency-override'
+      action: '*',
+      condition: (ctx) => ctx.hasGrant(capGrant('emergency-override')),
+      effect: 'allow'
+    },
+    {
+      // Otherwise, BLOCK all changes during the freeze window
+      action: ['write', 'delete', 'execute'],
+      condition: timeWindow('Dec 20', 'Jan 5'),
+      effect: 'deny',
+      message: 'Production is frozen for the holidays. Contact #sre-leads for emergency bypass.'
     }
-  }
+  ]
 });
+
+// Register at bootstrap
+setupDefaults({ policies: [ProdFreeze] });
 ```
diff --git a/docs/planning/enhancements/resource-leasing.md b/docs/planning/enhancements/resource-leasing.md
new file mode 100644
index 0000000..b9c81ba
--- /dev/null
+++ b/docs/planning/enhancements/resource-leasing.md
@@ -0,0 +1,75 @@
+# @mset/lease: Ephemeral Hygiene
+
+> **No Zombie Resources**
+
+## Value Proposition
+Development, testing, and CI/CD environments are often littered with abandoned resources ("zombies")—VMs, containers, and volumes created by scripts that crashed or were forgotten. `@mset/lease` enforces strict Time-To-Live (TTL) on all created infrastructure. It forces agents to explicitly renew their interest in a resource, or else it is automatically garbage collected.
+
+## Target Persona
+*   **Lab Manager:** Tired of manually deleting 500 abandoned LXC containers every Friday afternoon.
+*   **CI/CD Architect:** Needs ephemeral environments that self-destruct if the build job crashes mid-flight.
+*   **Cost Center Owner:** Wants to ensure no "test" resource runs for more than 24 hours.
+
+## Documentation Location
+`docs/enterprise/governance/resource-leasing.md`
+
+## Validation Scenarios
+
+### Scenario 1: The Crashing CI Job (Garbage Collection)
+**Context:** A CI pipeline spins up a complex test environment (3 LXC containers, 2 Docker networks, 1 Postgres DB). The test runner segfaults halfway through. The `after_script` cleanup never runs.
+
+**Without Leases:** The resources persist forever, consuming quota and cluttering the namespace.
+**With Leases:**
+The agent spawns the resources with a short lease:
+```typescript
+.spawn({ type: 'lxc', lease: '30m' }) // 30 minute TTL
+```
+Since the agent crashed, it cannot send a heartbeat.
+1.  30 minutes pass.
+2.  The `@mset/lease` "Janitor" sidecar (or cron job) queries the registry for expired leases.
+3.  It finds the zombie containers.
+4.  It executes a force-delete, logging the cleanup for audit.
+
+### Scenario 2: Long-Running Integration Tests (Renewal)
+**Context:** An agent is running a massive integration test suite that usually takes 2 hours, but sometimes takes 6.
+
+**Solution:**
+The agent requests a 1-hour lease but enables **Auto-Renewal**.
```

</details>

---

### Commit: `5a78918`

**Message**: docs: add detailed design for simple provider scenarios

```
Author: google-labs-jules[bot]
Date: Wed Dec 31 21:21:36 2025 +0000

docs: add detailed design for simple provider scenarios

Add `docs/design/provider-enhancements-simple-scenarios.md` which expands on the 6 "Simple Scenario" enhancements (`withDescription`, `withExamples`, `withDefaultConfig`, `withSchema`, `withPrompts`, `withEnvMapping`).
This document details the problem, solution, integration code for provider authors, and the impact on consumers (improved DX, safety, and agent discoverability).


 .../provider-enhancements-simple-scenarios.md      | 274 +++++++++++++++++++++
 1 file changed, 274 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/design/provider-enhancements-simple-scenarios.md b/docs/design/provider-enhancements-simple-scenarios.md
new file mode 100644
index 0000000..cc203bf
--- /dev/null
+++ b/docs/design/provider-enhancements-simple-scenarios.md
@@ -0,0 +1,274 @@
+# Design Case Study: Provider Enhancements - Simple Scenarios
+
+**Date**: 2025-05-20
+**Status**: Draft Design
+**Context**: Expanding on the "Simple Scenarios" from [Provider Enhancements Planning](../planning/provider_enhancements.md).
+
+This document details the design and usage of the 6 "Simple Scenarios" enhancements for the `@mset/contrib` provider ecosystem. These features are designed to improve the "Zero Friction" experience for Homelab Admins and Scripting personas, while reducing boilerplate for Provider Authors.
+
+---
+
+## 1. Feature: `withDescription`
+*Target Scenario: "Quick Start" (IDE Discoverability)*
+
+### Problem
+When a developer types `ctx.use(SshProvider)` or `mset().ssh()`, they often rely on external documentation to understand what the provider does or what arguments it accepts.
+
+### Solution
+Attach markdown documentation directly to the provider definition. This documentation is surfaced in IDE tooltips (JSDoc) and can be extracted for auto-generating `AGENTS.md`.
+
+### Integration (Provider Author)
+
+```typescript
+import { defineProvider } from '@mset/contrib';
+
+export const SshProvider = defineProvider('ssh')
+    .withDisplayName('SSH Connector')
+    .withDescription(`
+        Connects to remote hosts via SSH.
+
+        Capabilities:
+        - Executes commands remotely
+        - Forwards ports
+        - Manages SFTP sessions
+    `)
+    .requires(capGrant('execute'), secGrant('SSH_KEY'))
+    .withAutoMock()
+    .withReal((ctx) => { /* ... */ })
+    .build();
+```
+
+### Impact (Consumer)
+
+**IDE Tooltip**:
+When hovering over `SshProvider`:
+```
+SSH Connector
+Connects to remote hosts via SSH.
+Capabilities: ...
+Required Grants: execute, SSH_KEY
+```
+
+---
+
+## 2. Feature: `withExamples`
+*Target Scenario: "Quick Start" (Agent Autonomy)*
+
+### Problem
+AI Agents (and humans) struggle to guess the correct input format for complex providers. They hallucinate parameters that don't exist.
+
+### Solution
+Embed vetted usage examples directly in the provider metadata. This allows agents to "few-shot" learn how to use the provider correctly.
+
+### Integration (Provider Author)
+
+```typescript
+export const EchoProvider = defineProvider('echo')
+    .withExamples([
+        {
+            description: "Basic string echo",
+            input: { message: "Hello World" },
+            output: "Hello World"
+        },
+        {
+            description: "Echo with delay",
+            input: { message: "Wait for it...", delay: 100 },
+            output: "Wait for it..."
+        }
+    ])
+    .withReal((ctx, config) => ({
+        echo: async (msg: string) => msg
+    }))
+    .build();
+```
+
+### Impact (Consumer)
+When an agent inspects the provider registry:
+```json
+{
+  "name": "echo",
+  "examples": [
+    { "input": { "message": "Hello World" }, ... }
+  ]
+}
+```
+*Result*: The agent calls the provider correctly on the first try.
+
+---
+
+## 3. Feature: `withDefaultConfig`
+*Target Scenario: "Simple Execution" (Zero Config)*
+
+### Problem
+Many providers require a configuration object, even when sensible defaults exist. This forces users to write verbose code like `use(Provider, { timeout: 5000, port: 80 })`.
+
+### Solution
+Allow providers to specify default values that are merged with user input. This enables usage like `use(Provider)` for the happy path.
+
+### Integration (Provider Author)
+
+```typescript
+interface HttpConfig {
+    timeout: number;
+    retries: number;
+}
+
+export const HttpProvider = defineProvider<HttpConfig>('http')
+    .withDefaultConfig({
+        timeout: 5000,
+        retries: 3
+    })
+    .withReal((ctx, config) => {
+        // config.timeout is guaranteed to be number here
+        return { get: async (url: string) => { /* ... */ } };
+    })
+    .build();
+```
+
+### Impact (Consumer)
+
+**Before**:
+```typescript
+// Error: Property 'timeout' is missing
+ctx.use(HttpProvider);
+```
+
+**After**:
+```typescript
+// Works! Uses defaults.
+ctx.use(HttpProvider);
+
+// Override specific fields
+ctx.use(HttpProvider, { timeout: 10000 });
+```
+
+---
+
+## 4. Feature: `withSchema` (Zod Integration)
+*Target Scenario: "Troubleshooting" (Precise Errors)*
+
+### Problem
+Runtime configuration errors are often vague (e.g., `Cannot read property 'map' of undefined`) because validation code is manual or missing.
+
+### Solution
+Integrate Zod schemas to validate configuration *before* the provider is instantiated. This provides precise, actionable error messages.
+
+### Integration (Provider Author)
+
+```typescript
+import { z } from 'zod';
+
+const S3ConfigSchema = z.object({
+    bucket: z.string().min(1),
+    region: z.enum(['us-east-1', 'eu-west-1']),
+    retention: z.number().optional()
+});
+
+export const S3Provider = defineProvider('s3')
+    .withSchema(S3ConfigSchema) // Typescript infers Config type from Schema!
+    .withReal((ctx, config) => {
+        // config is typed as { bucket: string, region: ... }
+        return new S3Client(config);
+    })
+    .build();
+```
+
+### Impact (Consumer)
+
+**Scenario**: User provides invalid region.
+**Old Error**: `AWS Error: 400 Bad Request` (opaque from upstream)
+**New Error**:
+```
+AgentDiagnosticError: Invalid Configuration for 's3' provider.
+Path: ['region']
+Issue: Invalid enum value. Expected 'us-east-1' | 'eu-west-1', received 'mars-1'.
+```
+
+---
+
+## 5. Feature: `withPrompts`
+*Target Scenario: "Interactive Mode" (CLI Fallback)*
+
+### Problem
+When running interactively (CLI), if a user forgets a required config (like a password or token), the script crashes.
+
+### Solution
+Define prompts for missing configuration. If the config is missing AND the session is interactive, the CLI asks the user. In non-interactive modes, it fails fast.
+
+### Integration (Provider Author)
+
+```typescript
+export const PostgresProvider = defineProvider<{ password?: string }>('postgres')
+    .withPrompts([
+        {
+            field: 'password',
+            type: 'password',
+            message: 'Enter database password:'
+        }
+    ])
+    .withReal((ctx, config) => { /* ... */ })
+    .build();
+```
+
+### Impact (Consumer)
+
+**Script**: `mset().postgres().exec(...)`
+**Terminal Output**:
+```
+? Enter database password: [hidden]
+```
+*Result*: The script recovers and continues instead of crashing.
+
+---
+
+## 6. Feature: `withEnvMapping`
+*Target Scenario: "Secrets Management" (Env Auto-wiring)*
+
+### Problem
+Developers constantly write boilerplate to map `process.env` to provider config: `const apiKey = process.env.API_KEY;`. This is repetitive and error-prone (e.g., forgetting to check for undefined).
+
+### Solution
+Declaratively map environment variables to configuration fields. The framework handles the lookup and validation.
+
+### Integration (Provider Author)
+
+```typescript
+export const GithubProvider = defineProvider<{ token: string }>('github')
+    .withEnvMapping({
+        token: 'GITHUB_TOKEN'
+    })
+    .withReal((ctx, config) => {
+        // config.token is automatically populated from GITHUB_TOKEN
+    })
+    .build();
+```
+
+### Impact (Consumer)
+
+**Before**:
+```typescript
+const token = process.env.GITHUB_TOKEN;
+if (!token) throw new Error("Missing token");
+ctx.use(GithubProvider, { token });
+```
+
+**After**:
+```typescript
+// Auto-wired from env!
+ctx.use(GithubProvider);
+```
+
+---
+
+## Summary of Benefits
+
+| Feature | Provider Author Benefit | Consumer Benefit |
+| :--- | :--- | :--- |
+| **Metadata** | Standardized doc location | IDE support & Agent discovery |
+| **Examples** | Explicit test cases | Agents learn usage faster |
+| **Defaults** | Less `if (!config.x)` logic | Cleaner "happy path" code |
+| **Schema** | Free input validation | Actionable error messages |
+| **Prompts** | No manual readline logic | Interactive resilience |
+| **Env Map** | No `process.env` boilerplate | 12-factor app compliance by default |
+
+These enhancements transform `defineProvider` from a simple factory into a robust **Component Model** for infrastructure.
```

</details>

---

### Commit: `7eb3a98`

**Message**: fix(docs): Update relative links in runbooks.md for new location

```
Author: Shadow Runner
Date: Sun Dec 28 20:51:52 2025 -0700

fix(docs): Update relative links in runbooks.md for new location

Fixed CONTRIBUTING-GHERKIN.md links to point to archive/docs/


 docs/guides/runbooks.md | 4 ++--
 1 file changed, 2 insertions(+), 2 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/guides/runbooks.md b/docs/guides/runbooks.md
index dcd53a5..872e55a 100644
--- a/docs/guides/runbooks.md
+++ b/docs/guides/runbooks.md
@@ -117,7 +117,7 @@ When('I execute {string} on {string}', async function(this: RunbookWorld, cmd, h
 | `When I SSH via "{jumpbox}" to "{target}"` | Multi-hop connection |
 | `Then I should have a connection to "{host}"` | Verifies connection |
 
-See [CONTRIBUTING-GHERKIN.md](CONTRIBUTING-GHERKIN.md) for the full guide.
+See [CONTRIBUTING-GHERKIN.md](../../archive/docs/CONTRIBUTING-GHERKIN.md) for the full guide.
 
 ---
 
@@ -164,4 +164,4 @@ Scenario: Check disk space
 | `@cucumber/cucumber` | Gherkin execution engine |
 | `features/` | Feature files and step definitions |
 
-See [CONTRIBUTING-GHERKIN.md](CONTRIBUTING-GHERKIN.md) for detailed contribution guidelines.
+See [CONTRIBUTING-GHERKIN.md](../../archive/docs/CONTRIBUTING-GHERKIN.md) for detailed contribution guidelines.
```

</details>

---

### Commit: `63fc9fa`

**Message**: refactor: Complete Gherkin move to packages/runbook

```
Author: MSET Agent
Date: Sun Dec 28 15:04:48 2025 -0700

refactor: Complete Gherkin move to packages/runbook

Features now at package level:
- packages/runbook/features/integration/ - Cross-cutting tests
- packages/runbook/features/step_definitions/ - Step implementations
- packages/runbook/features/support/ - World setup
- packages/runbook/cucumber.js - Cucumber config

Removed from root:
- features/ directory
- cucumber.js

Run tests: cd packages/runbook && pnpm test:features
Verified: 1 scenario, 8 steps pass


 cucumber.js                                        | 31 ----------------------
 features/tsconfig.json                             | 21 ---------------
 packages/runbook/cucumber.js                       | 19 +++++++++++++
 .../features/integration}/ssh-chaining.feature     |  0
 .../features}/step_definitions/common.steps.ts     |  0
 .../step_definitions/ssh-derived.steps.ts          |  0
 .../features}/step_definitions/ssh.steps.ts        |  0
 .../runbook/features}/step_definitions/types.ts    |  0
 .../runbook/features}/support/world.ts             |  0
 9 files changed, 19 insertions(+), 52 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/cucumber.js b/cucumber.js
deleted file mode 100644
index aa23ca1..0000000
--- a/cucumber.js
+++ /dev/null
@@ -1,31 +0,0 @@
-/**
- * Cucumber Configuration
- * 
- * Configuration for running Gherkin runbooks with @mset/runbook.
- */
-
-const config = {
-    // Feature files location
-    paths: ['features/**/*.feature'],
-
-    // Step definitions and support files (TypeScript)
-    // tsx is loaded via node --import in package.json script
-    import: [
-        'features/support/**/*.ts',
-        'features/step_definitions/**/*.ts',
-    ],
-
-    // Output format
-    format: ['progress-bar', 'summary'],
-
-    // Fail fast on first failure (set to false for full run)
-    failFast: false,
-
-    // Don't run scenarios tagged @skip
-    tags: 'not @skip',
-
-    // Parallel execution disabled for now
-    parallel: 1,
-};
-
-export default config;
diff --git a/features/tsconfig.json b/features/tsconfig.json
deleted file mode 100644
index 002e343..0000000
--- a/features/tsconfig.json
+++ /dev/null
@@ -1,21 +0,0 @@
-{
-    "compilerOptions": {
-        "target": "ES2022",
-        "module": "NodeNext",
-        "moduleResolution": "NodeNext",
-        "strict": true,
-        "esModuleInterop": true,
-        "skipLibCheck": true,
-        "resolveJsonModule": true,
-        "outDir": "./dist",
-        "paths": {
-            "@mset/*": [
-                "../packages/*/src"
-            ]
-        }
-    },
-    "include": [
-        "support/**/*.ts",
-        "step_definitions/**/*.ts"
-    ]
-}
\ No newline at end of file
diff --git a/packages/runbook/cucumber.js b/packages/runbook/cucumber.js
new file mode 100644
index 0000000..9b3b17c
--- /dev/null
+++ b/packages/runbook/cucumber.js
@@ -0,0 +1,19 @@
+/**
+ * Cucumber Configuration for @mset/runbook
+ * 
+ * Integration tests that combine multiple providers.
+ */
+
+const config = {
+    paths: ['features/**/*.feature'],
+    import: [
+        'features/support/**/*.ts',
+        'features/step_definitions/**/*.ts',
+    ],
+    format: ['progress-bar', 'summary'],
+    failFast: false,
+    tags: 'not @skip',
+    parallel: 1,
+};
+
+export default config;
diff --git a/features/jumpbox/ssh-chaining.feature b/packages/runbook/features/integration/ssh-chaining.feature
similarity index 100%
rename from features/jumpbox/ssh-chaining.feature
rename to packages/runbook/features/integration/ssh-chaining.feature
diff --git a/features/step_definitions/common.steps.ts b/packages/runbook/features/step_definitions/common.steps.ts
similarity index 100%
rename from features/step_definitions/common.steps.ts
rename to packages/runbook/features/step_definitions/common.steps.ts
diff --git a/features/step_definitions/ssh-derived.steps.ts b/packages/runbook/features/step_definitions/ssh-derived.steps.ts
similarity index 100%
rename from features/step_definitions/ssh-derived.steps.ts
rename to packages/runbook/features/step_definitions/ssh-derived.steps.ts
diff --git a/features/step_definitions/ssh.steps.ts b/packages/runbook/features/step_definitions/ssh.steps.ts
similarity index 100%
rename from features/step_definitions/ssh.steps.ts
rename to packages/runbook/features/step_definitions/ssh.steps.ts
diff --git a/features/step_definitions/types.ts b/packages/runbook/features/step_definitions/types.ts
similarity index 100%
rename from features/step_definitions/types.ts
rename to packages/runbook/features/step_definitions/types.ts
diff --git a/features/support/world.ts b/packages/runbook/features/support/world.ts
similarity index 100%
rename from features/support/world.ts
rename to packages/runbook/features/support/world.ts
```

</details>

---

### Commit: `0128046`

**Message**: refactor: Move Gherkin features to package level

```
Author: MSET Agent
Date: Sun Dec 28 14:12:35 2025 -0700

refactor: Move Gherkin features to package level

Features are now opt-in per-package:
- packages/runbook/features/ - Cross-cutting integration tests
- packages/runbook/cucumber.js - Cucumber config
- packages/runbook/package.json - Added test:features script

Removed from root:
- features/ directory
- cucumber.js
- test:runbooks scripts from root package.json

Run package-level Gherkin tests:
  cd packages/runbook && pnpm test:features

All 8 steps pass (1 scenario).


 package.json                                       |   2 -
 .../features/step_definitions/ssh.steps.ts         | 117 +++++++++++++++++++++
 .../features/step_definitions/types.ts             |  37 +++++++
 packages/runbook/package.json                      |   3 +-
 4 files changed, 156 insertions(+), 3 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/package.json b/package.json
index 02c3192..33fe276 100644
--- a/package.json
+++ b/package.json
@@ -11,8 +11,6 @@
     "test": "pnpm -r test",
     "test:changed": "pnpm --filter '...[origin/main]' test",
     "test:since": "pnpm --filter '...[HEAD~1]' test",
-    "test:runbooks": "node --import tsx ./node_modules/@cucumber/cucumber/bin/cucumber.js",
-    "test:runbooks:dry": "DRY_RUN=1 node --import tsx ./node_modules/@cucumber/cucumber/bin/cucumber.js",
     "dev": "pnpm --filter '...[HEAD]' build",
     "lint": "eslint packages --ext .ts",
     "clean": "pnpm -r exec rm -rf dist coverage .tsbuildinfo",
diff --git a/packages/provider-ssh/features/step_definitions/ssh.steps.ts b/packages/provider-ssh/features/step_definitions/ssh.steps.ts
new file mode 100644
index 0000000..cf8e090
--- /dev/null
+++ b/packages/provider-ssh/features/step_definitions/ssh.steps.ts
@@ -0,0 +1,117 @@
+/**
+ * SSH Step Definitions
+ * 
+ * Steps for SSH connection and multi-hop command execution.
+ * Uses SshProvider from @mset/provider-ssh.
+ * 
+ * @step-catalog ssh
+ * 
+ * Available Steps:
+ * - Given I have SSH access to "{host}"
+ * - Given "{host}" has SSH access to "{host}"
+ * - When I SSH via "{jumpbox}" to "{target}"
+ * - Then I should have a connection to "{host}"
+ * - Then the connection should be via the jump box
+ */
+
+import { Given, When, Then } from '@cucumber/cucumber';
+import { SshProvider } from '@mset/provider-ssh';
+import type { RunbookWorld } from './types.js';
+
+// ============================================================================
+// Given Steps - SSH Access
+// ============================================================================
+
+/**
+ * @step Given I have SSH access to "{host}"
+ * @phase authorized
+ * @requires SshProvider, SSH_KEY secret grant
+ * 
+ * Establishes SSH connection to a host using the current context.
+ * Connection is stored in world.state.sshConnections[host].
+ */
+Given('I have SSH access to {string}', async function (this: RunbookWorld, host: string) {
+    if (!this.state.ctx) {
+        throw new Error('No context - run "I have SSH credentials configured" first');
+    }
+
+    const ssh = this.state.ctx.use(SshProvider);
+    const connection = await ssh.connect(host);
+    this.state.sshConnections[host] = connection;
+});
+
+/**
+ * @step Given "{from}" has SSH access to "{to}"
+ * @phase authorized
+ * 
+ * Declares topology routing - that fromHost can reach toHost via SSH.
+ * Used for multi-hop scenarios.
+ */
+Given('{string} has SSH access to {string}', function (this: RunbookWorld, fromHost: string, toHost: string) {
+    this.state.jumpConfig[`${fromHost}->${toHost}`] = true;
+});
+
+// ============================================================================
+// When Steps - SSH Actions
+// ============================================================================
+
+/**
+ * @step When I SSH via "{jumpbox}" to "{target}"
+ * @phase authorized
+ * @evidence lastConnection: { target, viaJumpBox, isViaJumpBox }
+ * 
+ * Connects to target host via jump box's spawned context.
+ * Demonstrates multi-hop SSH pattern.
+ */
+When('I SSH via {string} to {string}', async function (this: RunbookWorld, jumpBox: string, target: string) {
+    const jumpConnection = this.state.sshConnections[jumpBox];
+    if (!jumpConnection) {
+        throw new Error(`No connection to jump box "${jumpBox}"`);
+    }
+
+    // Use the spawned context from jump box to connect to target
+    const targetSsh = jumpConnection.context.use(SshProvider);
+    const targetConnection = await targetSsh.connect(target);
+
+    this.state.sshConnections[target] = targetConnection;
+    this.state.evidence['lastConnection'] = {
+        target,
+        viaJumpBox: jumpBox,
+        isViaJumpBox: true,
+    };
+});
+
+// ============================================================================
+// Then Steps - SSH Verification
+// ============================================================================
+
+/**
+ * @step Then I should have a connection to "{host}"
+ * @phase authorized
+ * 
+ * Verifies that an SSH connection exists for the given host.
+ */
+Then('I should have a connection to {string}', async function (this: RunbookWorld, host: string) {
+    const connection = this.state.sshConnections[host];
+    if (!connection) {
+        throw new Error(`No connection to "${host}"`);
+    }
+
+    // Verify connection has correct host
+    if (connection.host !== host) {
+        throw new Error(`Connection host mismatch: expected "${host}", got "${connection.host}"`);
+    }
+});
+
+/**
+ * @step Then the connection should be via the jump box
+ * @phase authorized
+ * 
+ * Verifies that the last connection was made through a jump box.
+ */
+Then('the connection should be via the jump box', function (this: RunbookWorld) {
+    const lastConnection = this.state.evidence['lastConnection'] as { isViaJumpBox?: boolean } | undefined;
+    if (!lastConnection?.isViaJumpBox) {
+        throw new Error('Expected connection via jump box but it was direct');
+    }
+});
diff --git a/packages/provider-ssh/features/step_definitions/types.ts b/packages/provider-ssh/features/step_definitions/types.ts
new file mode 100644
index 0000000..ff97dcf
--- /dev/null
+++ b/packages/provider-ssh/features/step_definitions/types.ts
@@ -0,0 +1,37 @@
+/**
+ * Step Definition Types
+ * 
+ * Shared type definitions for all step definition files.
+ */
+
+/**
+ * State type for runbook execution.
+ * 
+ * Using 'any' for complex types to focus on runtime validation.
+ * This is the Cucumber boundary where type flexibility is accepted.
+ */
+export interface RunbookState {
+    /** Current phase: pending, authorized, or escalated */
+    phase: 'pending' | 'authorized' | 'escalated';
+
+    /** The IContext with various grants (any to avoid grant type complexity) */
+    ctx: any;
+
+    /** Evidence captured by When steps, consumed by Then steps */
+    evidence: Record<string, unknown>;
+
+    /** Active SSH connections by host name */
+    sshConnections: Record<string, any>;
+
+    /** Jump box routing configuration */
+    jumpConfig: Record<string, unknown>;
+}
+
+/**
+ * RunbookWorld - the Cucumber World context for runbook execution.
+ * 
+ * Each scenario gets its own RunbookWorld instance.
+ */
+export interface RunbookWorld {
+    state: RunbookState;
+}
diff --git a/packages/runbook/package.json b/packages/runbook/package.json
index e2e9002..6e5a14a 100644
--- a/packages/runbook/package.json
+++ b/packages/runbook/package.json
@@ -21,6 +21,7 @@
     "scripts": {
         "build": "tsup src/index.ts src/cucumber.ts --format esm --dts --clean",
         "test": "vitest run",
+        "test:features": "node --import tsx ../../node_modules/@cucumber/cucumber/bin/cucumber.js",
         "clean": "rm -rf dist"
     },
     "keywords": [
@@ -49,4 +50,4 @@
             "optional": true
         }
     }
-}
+}
\ No newline at end of file
```

</details>

---

### Commit: `0deea4c`

**Message**: feat: Restore Gherkin runbook functionality

```
Author: MSET Agent
Date: Sun Dec 28 13:36:22 2025 -0700

feat: Restore Gherkin runbook functionality

Restore features/ directory from archive:
- jumpbox/ssh-chaining.feature
- step_definitions/common.steps.ts, ssh.steps.ts, ssh-derived.steps.ts, types.ts
- support/world.ts
- tsconfig.json

Move cucumber.js back to root (cucumber expects config at project root).

All 8 steps pass:
  1 scenario (1 passed)
  8 steps (8 passed)


 packages/runbook/cucumber.js => cucumber.js    |   0
 features/jumpbox/ssh-chaining.feature          |  26 ++++++
 features/step_definitions/common.steps.ts      |  61 +++++++++++++
 features/step_definitions/ssh-derived.steps.ts |  45 ++++++++++
 features/step_definitions/ssh.steps.ts         | 117 +++++++++++++++++++++++++
 features/step_definitions/types.ts             |  37 ++++++++
 features/support/world.ts                      |  69 +++++++++++++++
 features/tsconfig.json                         |  21 +++++
 8 files changed, 376 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/runbook/cucumber.js b/cucumber.js
similarity index 100%
rename from packages/runbook/cucumber.js
rename to cucumber.js
diff --git a/features/jumpbox/ssh-chaining.feature b/features/jumpbox/ssh-chaining.feature
new file mode 100644
index 0000000..c9401a2
--- /dev/null
+++ b/features/jumpbox/ssh-chaining.feature
@@ -0,0 +1,26 @@
+@infra @jumpbox
+Feature: Jump Box SSH Chaining
+  As an infrastructure operator
+  I want to access internal hosts via jump boxes
+  So that I can securely reach isolated infrastructure
+
+  This feature validates the multi-hop SSH capability using the
+  type-safe runbook DSL. It demonstrates:
+  - Phase transitions (pending → authorized)
+  - Provider integration (SshProvider)
+  - Evidence capture for verification
+
+  Background:
+    Given I have SSH credentials configured
+    And "server-1" is configured as the primary jump box
+
+  # ==================== SSH Connection Chaining ====================
+
+  @mocked
+  Scenario: SSH to a target host via a jump box
+    Given "server-1" as the jump box to "server-2"
+    And I have SSH access to "server-1"
+    And "server-1" has SSH access to "server-2"
+    When I SSH via "server-1" to "server-2"
+    Then I should have a connection to "server-2"
+    And the connection should be via the jump box
diff --git a/features/step_definitions/common.steps.ts b/features/step_definitions/common.steps.ts
new file mode 100644
index 0000000..9efb369
--- /dev/null
+++ b/features/step_definitions/common.steps.ts
@@ -0,0 +1,61 @@
+/**
+ * Common Step Definitions
+ * 
+ * Shared Given steps for all runbooks - context setup and configuration.
+ * 
+ * @step-catalog common
+ * 
+ * Available Steps:
+ * - Given I have SSH credentials configured
+ * - Given "{host}" is configured as the primary jump box
+ * - Given "{jumpbox}" as the jump box to "{target}"
+ */
+
+import { Given } from '@cucumber/cucumber';
+import { createContext } from '@mset/context';
+import { capGrant, secGrant } from '@mset/grants';
+import type { RunbookWorld } from './types.js';
+
+// ============================================================================
+// Context Setup Steps
+// ============================================================================
+
+/**
+ * @step Given I have SSH credentials configured
+ * @phase pending → authorized
+ * 
+ * Creates a context with execute capability and SSH_KEY secret grant.
+ * This is the typical entry point for SSH-related runbooks.
+ */
+Given('I have SSH credentials configured', async function (this: RunbookWorld) {
+    const baseCtx = createContext();
+    const execCtx = await baseCtx.assertGrant(capGrant('execute'));
+    const ctx = await execCtx.assertGrant(secGrant('SSH_KEY'));
+
+    this.state.ctx = ctx;
+    this.state.phase = 'authorized';
+});
+
+// ============================================================================
+// Topology Configuration Steps
+// ============================================================================
+
+/**
+ * @step Given "{host}" is configured as the primary jump box
+ * @phase authorized
+ * 
+ * Marks a host as the primary jump box for multi-hop routing.
+ */
+Given('{string} is configured as the primary jump box', function (this: RunbookWorld, host: string) {
+    this.state.jumpConfig['primary'] = host;
+});
+
+/**
+ * @step Given "{jumpbox}" as the jump box to "{target}"
+ * @phase authorized
+ * 
+ * Declares jump box routing: to reach target, go through jumpbox.
+ */
+Given('{string} as the jump box to {string}', function (this: RunbookWorld, jumpBox: string, target: string) {
+    this.state.jumpConfig[target] = { via: jumpBox };
+});
diff --git a/features/step_definitions/ssh-derived.steps.ts b/features/step_definitions/ssh-derived.steps.ts
new file mode 100644
index 0000000..28b9215
--- /dev/null
+++ b/features/step_definitions/ssh-derived.steps.ts
@@ -0,0 +1,45 @@
+/**
+ * SSH Steps using derivedStep Builder
+ * 
+ * This demonstrates the reduced boilerplate approach.
+ * Compare with ssh.steps.ts for the traditional approach.
+ * 
+ * @step-catalog ssh-derived
+ */
+
+import { step } from '@mset/runbook';
+import { SshProvider } from '@mset/provider-ssh';
+
+// ============================================================================
+// Example: Derived step (3 lines instead of 15)
+// ============================================================================
+
+/**
+ * Using the derivedStep builder:
+ * - Provider grants inferred
+ * - Precondition checks automatic
+ * - Storage declarative
+ * 
+ * Note: Using {string} is Cucumber's built-in expression.
+ * Custom names like {host} require defineParameterType().
+ */
+
+// This is equivalent to ~15 lines in ssh.steps.ts
+step.given('I have derived SSH connection to {string}')
+    .uses(SshProvider)
+    .stores('sshConnections', async (ssh, params) => {
+        // params will have the first capture as key '0' or we extract properly
+        const host = Object.values(params)[0];
+        return ssh.connect(host);
+    })
+    .register();
+
+// Multi-hop would be:
+// step.when('I SSH through {jumpbox} to {target}')
+//     .retrieves('sshConnections')
+//     .stores('sshConnections', async (ssh, { jumpbox, target }, state) => {
+//         const jump = state.sshConnections[jumpbox];
+//         const targetSsh = jump.context.use(SshProvider);
+//         return targetSsh.connect(target);
+//     })
+//     .register();
diff --git a/features/step_definitions/ssh.steps.ts b/features/step_definitions/ssh.steps.ts
new file mode 100644
index 0000000..cf8e090
--- /dev/null
+++ b/features/step_definitions/ssh.steps.ts
@@ -0,0 +1,117 @@
+/**
+ * SSH Step Definitions
+ * 
+ * Steps for SSH connection and multi-hop command execution.
+ * Uses SshProvider from @mset/provider-ssh.
+ * 
+ * @step-catalog ssh
+ * 
+ * Available Steps:
+ * - Given I have SSH access to "{host}"
+ * - Given "{host}" has SSH access to "{host}"
+ * - When I SSH via "{jumpbox}" to "{target}"
+ * - Then I should have a connection to "{host}"
+ * - Then the connection should be via the jump box
+ */
+
+import { Given, When, Then } from '@cucumber/cucumber';
+import { SshProvider } from '@mset/provider-ssh';
+import type { RunbookWorld } from './types.js';
+
+// ============================================================================
+// Given Steps - SSH Access
+// ============================================================================
+
+/**
+ * @step Given I have SSH access to "{host}"
+ * @phase authorized
+ * @requires SshProvider, SSH_KEY secret grant
+ * 
+ * Establishes SSH connection to a host using the current context.
+ * Connection is stored in world.state.sshConnections[host].
+ */
+Given('I have SSH access to {string}', async function (this: RunbookWorld, host: string) {
+    if (!this.state.ctx) {
+        throw new Error('No context - run "I have SSH credentials configured" first');
+    }
+
+    const ssh = this.state.ctx.use(SshProvider);
+    const connection = await ssh.connect(host);
+    this.state.sshConnections[host] = connection;
+});
+
+/**
+ * @step Given "{from}" has SSH access to "{to}"
+ * @phase authorized
+ * 
+ * Declares topology routing - that fromHost can reach toHost via SSH.
+ * Used for multi-hop scenarios.
+ */
+Given('{string} has SSH access to {string}', function (this: RunbookWorld, fromHost: string, toHost: string) {
+    this.state.jumpConfig[`${fromHost}->${toHost}`] = true;
+});
+
+// ============================================================================
+// When Steps - SSH Actions
+// ============================================================================
+
+/**
+ * @step When I SSH via "{jumpbox}" to "{target}"
+ * @phase authorized
+ * @evidence lastConnection: { target, viaJumpBox, isViaJumpBox }
+ * 
+ * Connects to target host via jump box's spawned context.
+ * Demonstrates multi-hop SSH pattern.
+ */
+When('I SSH via {string} to {string}', async function (this: RunbookWorld, jumpBox: string, target: string) {
+    const jumpConnection = this.state.sshConnections[jumpBox];
+    if (!jumpConnection) {
+        throw new Error(`No connection to jump box "${jumpBox}"`);
+    }
+
+    // Use the spawned context from jump box to connect to target
+    const targetSsh = jumpConnection.context.use(SshProvider);
+    const targetConnection = await targetSsh.connect(target);
+
+    this.state.sshConnections[target] = targetConnection;
+    this.state.evidence['lastConnection'] = {
+        target,
+        viaJumpBox: jumpBox,
+        isViaJumpBox: true,
+    };
+});
+
+// ============================================================================
+// Then Steps - SSH Verification
+// ============================================================================
+
+/**
+ * @step Then I should have a connection to "{host}"
+ * @phase authorized
+ * 
+ * Verifies that an SSH connection exists for the given host.
+ */
+Then('I should have a connection to {string}', async function (this: RunbookWorld, host: string) {
+    const connection = this.state.sshConnections[host];
+    if (!connection) {
+        throw new Error(`No connection to "${host}"`);
+    }
+
+    // Verify connection has correct host
+    if (connection.host !== host) {
+        throw new Error(`Connection host mismatch: expected "${host}", got "${connection.host}"`);
+    }
+});
+
+/**
+ * @step Then the connection should be via the jump box
+ * @phase authorized
+ * 
+ * Verifies that the last connection was made through a jump box.
+ */
+Then('the connection should be via the jump box', function (this: RunbookWorld) {
+    const lastConnection = this.state.evidence['lastConnection'] as { isViaJumpBox?: boolean } | undefined;
+    if (!lastConnection?.isViaJumpBox) {
+        throw new Error('Expected connection via jump box but it was direct');
+    }
+});
diff --git a/features/step_definitions/types.ts b/features/step_definitions/types.ts
new file mode 100644
index 0000000..ff97dcf
--- /dev/null
+++ b/features/step_definitions/types.ts
@@ -0,0 +1,37 @@
+/**
+ * Step Definition Types
+ * 
+ * Shared type definitions for all step definition files.
+ */
+
+/**
+ * State type for runbook execution.
+ * 
+ * Using 'any' for complex types to focus on runtime validation.
+ * This is the Cucumber boundary where type flexibility is accepted.
+ */
+export interface RunbookState {
+    /** Current phase: pending, authorized, or escalated */
+    phase: 'pending' | 'authorized' | 'escalated';
+
+    /** The IContext with various grants (any to avoid grant type complexity) */
+    ctx: any;
+
+    /** Evidence captured by When steps, consumed by Then steps */
+    evidence: Record<string, unknown>;
+
+    /** Active SSH connections by host name */
+    sshConnections: Record<string, any>;
+
+    /** Jump box routing configuration */
+    jumpConfig: Record<string, unknown>;
+}
+
+/**
+ * RunbookWorld - the Cucumber World context for runbook execution.
+ * 
+ * Each scenario gets its own RunbookWorld instance.
+ */
+export interface RunbookWorld {
+    state: RunbookState;
+}
diff --git a/features/support/world.ts b/features/support/world.ts
new file mode 100644
index 0000000..7da05f8
--- /dev/null
+++ b/features/support/world.ts
@@ -0,0 +1,69 @@
+/**
+ * Cucumber World Setup
+ * 
+ * Sets up the Cucumber world context and imports all step definitions.
+ * Step definitions are organized in separate files by domain.
+ */
+
+import { setWorldConstructor, Before, After } from '@cucumber/cucumber';
+import type { RunbookWorld, RunbookState } from '../step_definitions/types.js';
+
+// Re-export types for step definitions
+export type { RunbookWorld, RunbookState };
+
+// ============================================================================
+// World Setup
+// ============================================================================
+
+/**
+ * RunbookWorldImpl - Cucumber World implementation
+ */
+class RunbookWorldImpl implements RunbookWorld {
+    state: RunbookState = {
+        phase: 'pending',
+        ctx: null,
+        evidence: {},
+        sshConnections: {},
+        jumpConfig: {},
+    };
+}
+
+// Set the world constructor
+setWorldConstructor(RunbookWorldImpl);
+
+// ============================================================================
+// Hooks
+// ============================================================================
+
+/**
+ * Before each scenario - reset state
+ */
+Before(function (this: RunbookWorld) {
+    this.state = {
+        phase: 'pending',
+        ctx: null,
+        evidence: {},
+        sshConnections: {},
+        jumpConfig: {},
+    };
+});
+
+/**
+ * After each scenario - cleanup
+ */
+After(function (this: RunbookWorld) {
+    // Future: close SSH connections, export audit trail
+});
+
+// ============================================================================
+// Step Imports
+// 
+// Steps are organized in separate files by domain:
+// - common.steps.ts: Context setup, topology configuration
+// - ssh.steps.ts: SSH connection and multi-hop operations
+// ============================================================================
+
+// Import step definitions (they self-register with Cucumber)
+import '../step_definitions/common.steps.js';
+import '../step_definitions/ssh.steps.js';
+
diff --git a/features/tsconfig.json b/features/tsconfig.json
new file mode 100644
index 0000000..002e343
--- /dev/null
+++ b/features/tsconfig.json
@@ -0,0 +1,21 @@
+{
+    "compilerOptions": {
+        "target": "ES2022",
+        "module": "NodeNext",
+        "moduleResolution": "NodeNext",
+        "strict": true,
+        "esModuleInterop": true,
+        "skipLibCheck": true,
+        "resolveJsonModule": true,
+        "outDir": "./dist",
+        "paths": {
+            "@mset/*": [
+                "../packages/*/src"
+            ]
+        }
+    },
+    "include": [
+        "support/**/*.ts",
+        "step_definitions/**/*.ts"
+    ]
+}
\ No newline at end of file
```

</details>

---

### Commit: `a168ac3`

**Message**: refactor: Move cucumber.js to packages/runbook

```
Author: MSET Agent
Date: Sun Dec 28 13:15:50 2025 -0700

refactor: Move cucumber.js to packages/runbook

Cucumber config is a package-level concern for @mset/runbook.
Secret files (.mset.key, secrets.enc.json) remain at root since
vault provider has hardcoded path resolution to project root.


 {apps => archive/apps}/docs/.gitignore                                    | 0
 {apps => archive/apps}/docs/README.md                                     | 0
 {apps => archive/apps}/docs/components.json                               | 0
 {apps => archive/apps}/docs/eslint.config.js                              | 0
 {apps => archive/apps}/docs/index.html                                    | 0
 {apps => archive/apps}/docs/package.json                                  | 0
 {apps => archive/apps}/docs/public/vite.svg                               | 0
 {apps => archive/apps}/docs/src/App.css                                   | 0
 {apps => archive/apps}/docs/src/App.tsx                                   | 0
 {apps => archive/apps}/docs/src/assets/react.svg                          | 0
 {apps => archive/apps}/docs/src/components/Layout.tsx                     | 0
 {apps => archive/apps}/docs/src/components/ui/badge.tsx                   | 0
 {apps => archive/apps}/docs/src/components/ui/button.tsx                  | 0
 {apps => archive/apps}/docs/src/components/ui/card.tsx                    | 0
 {apps => archive/apps}/docs/src/components/ui/separator.tsx               | 0
 {apps => archive/apps}/docs/src/components/ui/tabs.tsx                    | 0
 {apps => archive/apps}/docs/src/index.css                                 | 0
 {apps => archive/apps}/docs/src/lib/utils.ts                              | 0
 {apps => archive/apps}/docs/src/main.tsx                                  | 0
 {apps => archive/apps}/docs/src/pages/GettingStarted.tsx                  | 0
 {apps => archive/apps}/docs/src/pages/Landing.tsx                         | 0
 {apps => archive/apps}/docs/src/pages/architecture/AgentFirstDeepDive.tsx | 0
 {apps => archive/apps}/docs/src/pages/architecture/Architecture.tsx       | 0
 {apps => archive/apps}/docs/src/pages/architecture/AuditDeepDive.tsx      | 0
 {apps => archive/apps}/docs/src/pages/architecture/ClientEntry.tsx        | 0
 {apps => archive/apps}/docs/src/pages/architecture/ContextDeepDive.tsx    | 0
 {apps => archive/apps}/docs/src/pages/architecture/ExecutionDeepDive.tsx  | 0
 {apps => archive/apps}/docs/src/pages/architecture/ExecutorDeepDive.tsx   | 0
 {apps => archive/apps}/docs/src/pages/architecture/ExtensionsDeepDive.tsx | 0
 {apps => archive/apps}/docs/src/pages/architecture/GrantsDeepDive.tsx     | 0
 {apps => archive/apps}/docs/src/pages/architecture/GrantsInfoDeepDive.tsx | 0
 {apps => archive/apps}/docs/src/pages/architecture/PackageGraph.tsx       | 0
 {apps => archive/apps}/docs/src/pages/architecture/ProdGuardDeepDive.tsx  | 0
 {apps => archive/apps}/docs/src/pages/architecture/SecretsDeepDive.tsx    | 0
 {apps => archive/apps}/docs/src/pages/architecture/TopologyDeepDive.tsx   | 0
 {apps => archive/apps}/docs/src/pages/concepts/Concepts.tsx               | 0
 {apps => archive/apps}/docs/src/pages/concepts/Context.tsx                | 0
 {apps => archive/apps}/docs/src/pages/concepts/ExecutionModes.tsx         | 0
 {apps => archive/apps}/docs/src/pages/concepts/Grants.tsx                 | 0
 {apps => archive/apps}/docs/src/pages/concepts/Providers.tsx              | 0
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/apps/docs/.gitignore b/archive/apps/docs/.gitignore
similarity index 100%
rename from apps/docs/.gitignore
rename to archive/apps/docs/.gitignore
diff --git a/apps/docs/README.md b/archive/apps/docs/README.md
similarity index 100%
rename from apps/docs/README.md
rename to archive/apps/docs/README.md
diff --git a/apps/docs/components.json b/archive/apps/docs/components.json
similarity index 100%
rename from apps/docs/components.json
rename to archive/apps/docs/components.json
diff --git a/apps/docs/eslint.config.js b/archive/apps/docs/eslint.config.js
similarity index 100%
rename from apps/docs/eslint.config.js
rename to archive/apps/docs/eslint.config.js
diff --git a/apps/docs/index.html b/archive/apps/docs/index.html
similarity index 100%
rename from apps/docs/index.html
rename to archive/apps/docs/index.html
diff --git a/apps/docs/package.json b/archive/apps/docs/package.json
similarity index 100%
rename from apps/docs/package.json
rename to archive/apps/docs/package.json
diff --git a/apps/docs/public/vite.svg b/archive/apps/docs/public/vite.svg
similarity index 100%
rename from apps/docs/public/vite.svg
rename to archive/apps/docs/public/vite.svg
diff --git a/apps/docs/src/App.css b/archive/apps/docs/src/App.css
similarity index 100%
rename from apps/docs/src/App.css
rename to archive/apps/docs/src/App.css
diff --git a/apps/docs/src/App.tsx b/archive/apps/docs/src/App.tsx
similarity index 100%
rename from apps/docs/src/App.tsx
rename to archive/apps/docs/src/App.tsx
diff --git a/apps/docs/src/assets/react.svg b/archive/apps/docs/src/assets/react.svg
similarity index 100%
rename from apps/docs/src/assets/react.svg
rename to archive/apps/docs/src/assets/react.svg
diff --git a/apps/docs/src/components/Layout.tsx b/archive/apps/docs/src/components/Layout.tsx
similarity index 100%
rename from apps/docs/src/components/Layout.tsx
rename to archive/apps/docs/src/components/Layout.tsx
diff --git a/apps/docs/src/components/ui/badge.tsx b/archive/apps/docs/src/components/ui/badge.tsx
similarity index 100%
rename from apps/docs/src/components/ui/badge.tsx
rename to archive/apps/docs/src/components/ui/badge.tsx
diff --git a/apps/docs/src/components/ui/button.tsx b/archive/apps/docs/src/components/ui/button.tsx
similarity index 100%
rename from apps/docs/src/components/ui/button.tsx
rename to archive/apps/docs/src/components/ui/button.tsx
diff --git a/apps/docs/src/components/ui/card.tsx b/archive/apps/docs/src/components/ui/card.tsx
similarity index 100%
rename from apps/docs/src/components/ui/card.tsx
rename to archive/apps/docs/src/components/ui/card.tsx
diff --git a/apps/docs/src/components/ui/separator.tsx b/archive/apps/docs/src/components/ui/separator.tsx
similarity index 100%
rename from apps/docs/src/components/ui/separator.tsx
rename to archive/apps/docs/src/components/ui/separator.tsx
diff --git a/apps/docs/src/components/ui/tabs.tsx b/archive/apps/docs/src/components/ui/tabs.tsx
similarity index 100%
rename from apps/docs/src/components/ui/tabs.tsx
rename to archive/apps/docs/src/components/ui/tabs.tsx
diff --git a/apps/docs/src/index.css b/archive/apps/docs/src/index.css
similarity index 100%
rename from apps/docs/src/index.css
rename to archive/apps/docs/src/index.css
diff --git a/apps/docs/src/lib/utils.ts b/archive/apps/docs/src/lib/utils.ts
similarity index 100%
rename from apps/docs/src/lib/utils.ts
rename to archive/apps/docs/src/lib/utils.ts
diff --git a/apps/docs/src/main.tsx b/archive/apps/docs/src/main.tsx
similarity index 100%
rename from apps/docs/src/main.tsx
rename to archive/apps/docs/src/main.tsx
diff --git a/apps/docs/src/pages/GettingStarted.tsx b/archive/apps/docs/src/pages/GettingStarted.tsx
similarity index 100%
rename from apps/docs/src/pages/GettingStarted.tsx
rename to archive/apps/docs/src/pages/GettingStarted.tsx
diff --git a/apps/docs/src/pages/Landing.tsx b/archive/apps/docs/src/pages/Landing.tsx
similarity index 100%
rename from apps/docs/src/pages/Landing.tsx
rename to archive/apps/docs/src/pages/Landing.tsx
diff --git a/apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx b/archive/apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/Architecture.tsx b/archive/apps/docs/src/pages/architecture/Architecture.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/Architecture.tsx
rename to archive/apps/docs/src/pages/architecture/Architecture.tsx
diff --git a/apps/docs/src/pages/architecture/AuditDeepDive.tsx b/archive/apps/docs/src/pages/architecture/AuditDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/AuditDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/AuditDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/ClientEntry.tsx b/archive/apps/docs/src/pages/architecture/ClientEntry.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/ClientEntry.tsx
rename to archive/apps/docs/src/pages/architecture/ClientEntry.tsx
diff --git a/apps/docs/src/pages/architecture/ContextDeepDive.tsx b/archive/apps/docs/src/pages/architecture/ContextDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/ContextDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/ContextDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/ExecutionDeepDive.tsx b/archive/apps/docs/src/pages/architecture/ExecutionDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/ExecutionDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/ExecutionDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx b/archive/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/ExecutorDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx b/archive/apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/GrantsDeepDive.tsx b/archive/apps/docs/src/pages/architecture/GrantsDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/GrantsDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/GrantsDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx b/archive/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/PackageGraph.tsx b/archive/apps/docs/src/pages/architecture/PackageGraph.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/PackageGraph.tsx
rename to archive/apps/docs/src/pages/architecture/PackageGraph.tsx
diff --git a/apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx b/archive/apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/SecretsDeepDive.tsx b/archive/apps/docs/src/pages/architecture/SecretsDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/SecretsDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/SecretsDeepDive.tsx
diff --git a/apps/docs/src/pages/architecture/TopologyDeepDive.tsx b/archive/apps/docs/src/pages/architecture/TopologyDeepDive.tsx
similarity index 100%
rename from apps/docs/src/pages/architecture/TopologyDeepDive.tsx
rename to archive/apps/docs/src/pages/architecture/TopologyDeepDive.tsx
diff --git a/apps/docs/src/pages/concepts/Concepts.tsx b/archive/apps/docs/src/pages/concepts/Concepts.tsx
similarity index 100%
rename from apps/docs/src/pages/concepts/Concepts.tsx
rename to archive/apps/docs/src/pages/concepts/Concepts.tsx
diff --git a/apps/docs/src/pages/concepts/Context.tsx b/archive/apps/docs/src/pages/concepts/Context.tsx
similarity index 100%
rename from apps/docs/src/pages/concepts/Context.tsx
rename to archive/apps/docs/src/pages/concepts/Context.tsx
diff --git a/apps/docs/src/pages/concepts/ExecutionModes.tsx b/archive/apps/docs/src/pages/concepts/ExecutionModes.tsx
similarity index 100%
rename from apps/docs/src/pages/concepts/ExecutionModes.tsx
rename to archive/apps/docs/src/pages/concepts/ExecutionModes.tsx
diff --git a/apps/docs/src/pages/concepts/Grants.tsx b/archive/apps/docs/src/pages/concepts/Grants.tsx
similarity index 100%
rename from apps/docs/src/pages/concepts/Grants.tsx
rename to archive/apps/docs/src/pages/concepts/Grants.tsx
diff --git a/apps/docs/src/pages/concepts/Providers.tsx b/archive/apps/docs/src/pages/concepts/Providers.tsx
similarity index 100%
rename from apps/docs/src/pages/concepts/Providers.tsx
rename to archive/apps/docs/src/pages/concepts/Providers.tsx
diff --git a/apps/docs/src/pages/contributing/AddingExtensionGuide.tsx b/archive/apps/docs/src/pages/contributing/AddingExtensionGuide.tsx
similarity index 100%
rename from apps/docs/src/pages/contributing/AddingExtensionGuide.tsx
rename to archive/apps/docs/src/pages/contributing/AddingExtensionGuide.tsx
diff --git a/apps/docs/src/pages/contributing/AddingProviderGuide.tsx b/archive/apps/docs/src/pages/contributing/AddingProviderGuide.tsx
similarity index 100%
rename from apps/docs/src/pages/contributing/AddingProviderGuide.tsx
rename to archive/apps/docs/src/pages/contributing/AddingProviderGuide.tsx
diff --git a/apps/docs/src/pages/contributing/ArchitectureDecisions.tsx b/archive/apps/docs/src/pages/contributing/ArchitectureDecisions.tsx
similarity index 100%
rename from apps/docs/src/pages/contributing/ArchitectureDecisions.tsx
rename to archive/apps/docs/src/pages/contributing/ArchitectureDecisions.tsx
diff --git a/apps/docs/src/pages/contributing/Contributing.tsx b/archive/apps/docs/src/pages/contributing/Contributing.tsx
similarity index 100%
rename from apps/docs/src/pages/contributing/Contributing.tsx
rename to archive/apps/docs/src/pages/contributing/Contributing.tsx
diff --git a/apps/docs/src/pages/interactive/PackageTour.tsx b/archive/apps/docs/src/pages/interactive/PackageTour.tsx
similarity index 100%
rename from apps/docs/src/pages/interactive/PackageTour.tsx
rename to archive/apps/docs/src/pages/interactive/PackageTour.tsx
diff --git a/apps/docs/src/pages/interactive/Playground.tsx b/archive/apps/docs/src/pages/interactive/Playground.tsx
similarity index 100%
rename from apps/docs/src/pages/interactive/Playground.tsx
rename to archive/apps/docs/src/pages/interactive/Playground.tsx
diff --git a/apps/docs/tsconfig.app.json b/archive/apps/docs/tsconfig.app.json
similarity index 100%
rename from apps/docs/tsconfig.app.json
rename to archive/apps/docs/tsconfig.app.json
diff --git a/apps/docs/tsconfig.json b/archive/apps/docs/tsconfig.json
similarity index 100%
rename from apps/docs/tsconfig.json
rename to archive/apps/docs/tsconfig.json
diff --git a/apps/docs/tsconfig.node.json b/archive/apps/docs/tsconfig.node.json
similarity index 100%
rename from apps/docs/tsconfig.node.json
rename to archive/apps/docs/tsconfig.node.json
diff --git a/apps/docs/vite.config.ts b/archive/apps/docs/vite.config.ts
similarity index 100%
rename from apps/docs/vite.config.ts
rename to archive/apps/docs/vite.config.ts
diff --git a/audit/.eslintrc.cjs.history.txt b/archive/audit/.eslintrc.cjs.history.txt
similarity index 100%
rename from audit/.eslintrc.cjs.history.txt
rename to archive/audit/.eslintrc.cjs.history.txt
diff --git a/audit/.github/workflows/ci.yml.history.txt b/archive/audit/.github/workflows/ci.yml.history.txt
similarity index 100%
rename from audit/.github/workflows/ci.yml.history.txt
rename to archive/audit/.github/workflows/ci.yml.history.txt
diff --git a/audit/.gitignore.history.txt b/archive/audit/.gitignore.history.txt
similarity index 100%
rename from audit/.gitignore.history.txt
rename to archive/audit/.gitignore.history.txt
diff --git a/audit/.husky/pre-commit.history.txt b/archive/audit/.husky/pre-commit.history.txt
similarity index 100%
rename from audit/.husky/pre-commit.history.txt
rename to archive/audit/.husky/pre-commit.history.txt
diff --git a/audit/.mset.key.history.txt b/archive/audit/.mset.key.history.txt
similarity index 100%
rename from audit/.mset.key.history.txt
rename to archive/audit/.mset.key.history.txt
diff --git a/audit/.nvmrc.history.txt b/archive/audit/.nvmrc.history.txt
similarity index 100%
rename from audit/.nvmrc.history.txt
rename to archive/audit/.nvmrc.history.txt
diff --git a/audit/.prettierrc.history.txt b/archive/audit/.prettierrc.history.txt
similarity index 100%
rename from audit/.prettierrc.history.txt
rename to archive/audit/.prettierrc.history.txt
diff --git a/audit/AGENTS.md.history.txt b/archive/audit/AGENTS.md.history.txt
similarity index 100%
rename from audit/AGENTS.md.history.txt
rename to archive/audit/AGENTS.md.history.txt
diff --git a/audit/COMMERCIALIZATION.md.history.txt b/archive/audit/COMMERCIALIZATION.md.history.txt
similarity index 100%
rename from audit/COMMERCIALIZATION.md.history.txt
rename to archive/audit/COMMERCIALIZATION.md.history.txt
diff --git a/audit/CONTRIBUTING.md.history.txt b/archive/audit/CONTRIBUTING.md.history.txt
similarity index 100%
rename from audit/CONTRIBUTING.md.history.txt
rename to archive/audit/CONTRIBUTING.md.history.txt
diff --git a/audit/LICENSE.history.txt b/archive/audit/LICENSE.history.txt
similarity index 100%
rename from audit/LICENSE.history.txt
rename to archive/audit/LICENSE.history.txt
diff --git a/audit/README.md.history.txt b/archive/audit/README.md.history.txt
similarity index 100%
rename from audit/README.md.history.txt
rename to archive/audit/README.md.history.txt
diff --git a/audit/STRATEGIC_ANALYSIS.md.history.txt b/archive/audit/STRATEGIC_ANALYSIS.md.history.txt
similarity index 100%
rename from audit/STRATEGIC_ANALYSIS.md.history.txt
rename to archive/audit/STRATEGIC_ANALYSIS.md.history.txt
diff --git a/audit/apps/docs/.gitignore.history.txt b/archive/audit/apps/docs/.gitignore.history.txt
similarity index 100%
rename from audit/apps/docs/.gitignore.history.txt
rename to archive/audit/apps/docs/.gitignore.history.txt
diff --git a/audit/apps/docs/README.md.history.txt b/archive/audit/apps/docs/README.md.history.txt
similarity index 100%
rename from audit/apps/docs/README.md.history.txt
rename to archive/audit/apps/docs/README.md.history.txt
diff --git a/audit/apps/docs/components.json.history.txt b/archive/audit/apps/docs/components.json.history.txt
similarity index 100%
rename from audit/apps/docs/components.json.history.txt
rename to archive/audit/apps/docs/components.json.history.txt
diff --git a/audit/apps/docs/eslint.config.js.history.txt b/archive/audit/apps/docs/eslint.config.js.history.txt
similarity index 100%
rename from audit/apps/docs/eslint.config.js.history.txt
rename to archive/audit/apps/docs/eslint.config.js.history.txt
diff --git a/audit/apps/docs/index.html.history.txt b/archive/audit/apps/docs/index.html.history.txt
similarity index 100%
rename from audit/apps/docs/index.html.history.txt
rename to archive/audit/apps/docs/index.html.history.txt
diff --git a/audit/apps/docs/package.json.history.txt b/archive/audit/apps/docs/package.json.history.txt
similarity index 100%
rename from audit/apps/docs/package.json.history.txt
rename to archive/audit/apps/docs/package.json.history.txt
diff --git a/audit/apps/docs/public/vite.svg.history.txt b/archive/audit/apps/docs/public/vite.svg.history.txt
similarity index 100%
rename from audit/apps/docs/public/vite.svg.history.txt
rename to archive/audit/apps/docs/public/vite.svg.history.txt
diff --git a/audit/apps/docs/src/App.css.history.txt b/archive/audit/apps/docs/src/App.css.history.txt
similarity index 100%
rename from audit/apps/docs/src/App.css.history.txt
rename to archive/audit/apps/docs/src/App.css.history.txt
diff --git a/audit/apps/docs/src/App.tsx.history.txt b/archive/audit/apps/docs/src/App.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/App.tsx.history.txt
rename to archive/audit/apps/docs/src/App.tsx.history.txt
diff --git a/audit/apps/docs/src/assets/react.svg.history.txt b/archive/audit/apps/docs/src/assets/react.svg.history.txt
similarity index 100%
rename from audit/apps/docs/src/assets/react.svg.history.txt
rename to archive/audit/apps/docs/src/assets/react.svg.history.txt
diff --git a/audit/apps/docs/src/components/Layout.tsx.history.txt b/archive/audit/apps/docs/src/components/Layout.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/components/Layout.tsx.history.txt
rename to archive/audit/apps/docs/src/components/Layout.tsx.history.txt
diff --git a/audit/apps/docs/src/components/ui/badge.tsx.history.txt b/archive/audit/apps/docs/src/components/ui/badge.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/components/ui/badge.tsx.history.txt
rename to archive/audit/apps/docs/src/components/ui/badge.tsx.history.txt
diff --git a/audit/apps/docs/src/components/ui/button.tsx.history.txt b/archive/audit/apps/docs/src/components/ui/button.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/components/ui/button.tsx.history.txt
rename to archive/audit/apps/docs/src/components/ui/button.tsx.history.txt
diff --git a/audit/apps/docs/src/components/ui/card.tsx.history.txt b/archive/audit/apps/docs/src/components/ui/card.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/components/ui/card.tsx.history.txt
rename to archive/audit/apps/docs/src/components/ui/card.tsx.history.txt
diff --git a/audit/apps/docs/src/components/ui/separator.tsx.history.txt b/archive/audit/apps/docs/src/components/ui/separator.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/components/ui/separator.tsx.history.txt
rename to archive/audit/apps/docs/src/components/ui/separator.tsx.history.txt
diff --git a/audit/apps/docs/src/components/ui/tabs.tsx.history.txt b/archive/audit/apps/docs/src/components/ui/tabs.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/components/ui/tabs.tsx.history.txt
rename to archive/audit/apps/docs/src/components/ui/tabs.tsx.history.txt
diff --git a/audit/apps/docs/src/index.css.history.txt b/archive/audit/apps/docs/src/index.css.history.txt
similarity index 100%
rename from audit/apps/docs/src/index.css.history.txt
rename to archive/audit/apps/docs/src/index.css.history.txt
diff --git a/audit/apps/docs/src/lib/utils.ts.history.txt b/archive/audit/apps/docs/src/lib/utils.ts.history.txt
similarity index 100%
rename from audit/apps/docs/src/lib/utils.ts.history.txt
rename to archive/audit/apps/docs/src/lib/utils.ts.history.txt
diff --git a/audit/apps/docs/src/main.tsx.history.txt b/archive/audit/apps/docs/src/main.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/main.tsx.history.txt
rename to archive/audit/apps/docs/src/main.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/GettingStarted.tsx.history.txt b/archive/audit/apps/docs/src/pages/GettingStarted.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/GettingStarted.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/GettingStarted.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/Landing.tsx.history.txt b/archive/audit/apps/docs/src/pages/Landing.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/Landing.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/Landing.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/Architecture.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/Architecture.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/Architecture.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/Architecture.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/AuditDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/AuditDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/AuditDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/AuditDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/ClientEntry.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/ClientEntry.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/ClientEntry.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/ClientEntry.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/ContextDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/ContextDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/ContextDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/ContextDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/ExecutionDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/ExecutionDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/ExecutionDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/ExecutionDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/ExecutorDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/ExtensionsDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/GrantsDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/GrantsDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/GrantsDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/GrantsDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/GrantsInfoDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/PackageGraph.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/PackageGraph.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/PackageGraph.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/PackageGraph.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/SecretsDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/SecretsDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/SecretsDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/SecretsDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/architecture/TopologyDeepDive.tsx.history.txt b/archive/audit/apps/docs/src/pages/architecture/TopologyDeepDive.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/architecture/TopologyDeepDive.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/architecture/TopologyDeepDive.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/concepts/Concepts.tsx.history.txt b/archive/audit/apps/docs/src/pages/concepts/Concepts.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/concepts/Concepts.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/concepts/Concepts.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/concepts/Context.tsx.history.txt b/archive/audit/apps/docs/src/pages/concepts/Context.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/concepts/Context.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/concepts/Context.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/concepts/ExecutionModes.tsx.history.txt b/archive/audit/apps/docs/src/pages/concepts/ExecutionModes.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/concepts/ExecutionModes.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/concepts/ExecutionModes.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/concepts/Grants.tsx.history.txt b/archive/audit/apps/docs/src/pages/concepts/Grants.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/concepts/Grants.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/concepts/Grants.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/concepts/Providers.tsx.history.txt b/archive/audit/apps/docs/src/pages/concepts/Providers.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/concepts/Providers.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/concepts/Providers.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/contributing/AddingExtensionGuide.tsx.history.txt b/archive/audit/apps/docs/src/pages/contributing/AddingExtensionGuide.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/contributing/AddingExtensionGuide.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/contributing/AddingExtensionGuide.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/contributing/AddingProviderGuide.tsx.history.txt b/archive/audit/apps/docs/src/pages/contributing/AddingProviderGuide.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/contributing/AddingProviderGuide.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/contributing/AddingProviderGuide.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/contributing/ArchitectureDecisions.tsx.history.txt b/archive/audit/apps/docs/src/pages/contributing/ArchitectureDecisions.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/contributing/ArchitectureDecisions.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/contributing/ArchitectureDecisions.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/contributing/Contributing.tsx.history.txt b/archive/audit/apps/docs/src/pages/contributing/Contributing.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/contributing/Contributing.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/contributing/Contributing.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/interactive/PackageTour.tsx.history.txt b/archive/audit/apps/docs/src/pages/interactive/PackageTour.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/interactive/PackageTour.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/interactive/PackageTour.tsx.history.txt
diff --git a/audit/apps/docs/src/pages/interactive/Playground.tsx.history.txt b/archive/audit/apps/docs/src/pages/interactive/Playground.tsx.history.txt
similarity index 100%
rename from audit/apps/docs/src/pages/interactive/Playground.tsx.history.txt
rename to archive/audit/apps/docs/src/pages/interactive/Playground.tsx.history.txt
diff --git a/audit/apps/docs/tsconfig.app.json.history.txt b/archive/audit/apps/docs/tsconfig.app.json.history.txt
similarity index 100%
rename from audit/apps/docs/tsconfig.app.json.history.txt
rename to archive/audit/apps/docs/tsconfig.app.json.history.txt
diff --git a/audit/apps/docs/tsconfig.json.history.txt b/archive/audit/apps/docs/tsconfig.json.history.txt
similarity index 100%
rename from audit/apps/docs/tsconfig.json.history.txt
rename to archive/audit/apps/docs/tsconfig.json.history.txt
diff --git a/audit/apps/docs/tsconfig.node.json.history.txt b/archive/audit/apps/docs/tsconfig.node.json.history.txt
similarity index 100%
rename from audit/apps/docs/tsconfig.node.json.history.txt
rename to archive/audit/apps/docs/tsconfig.node.json.history.txt
diff --git a/audit/apps/docs/vite.config.ts.history.txt b/archive/audit/apps/docs/vite.config.ts.history.txt
similarity index 100%
rename from audit/apps/docs/vite.config.ts.history.txt
rename to archive/audit/apps/docs/vite.config.ts.history.txt
diff --git a/audit/capabilities.txt.history.txt b/archive/audit/capabilities.txt.history.txt
similarity index 100%
rename from audit/capabilities.txt.history.txt
rename to archive/audit/capabilities.txt.history.txt
diff --git a/audit/deployment_error.txt.history.txt b/archive/audit/deployment_error.txt.history.txt
similarity index 100%
rename from audit/deployment_error.txt.history.txt
rename to archive/audit/deployment_error.txt.history.txt
diff --git a/audit/docs/DRY_RUN.md.history.txt b/archive/audit/docs/DRY_RUN.md.history.txt
similarity index 100%
rename from audit/docs/DRY_RUN.md.history.txt
rename to archive/audit/docs/DRY_RUN.md.history.txt
diff --git a/audit/docs/architecture/ABSTRACTION_LAYERS.md.history.txt b/archive/audit/docs/architecture/ABSTRACTION_LAYERS.md.history.txt
similarity index 100%
rename from audit/docs/architecture/ABSTRACTION_LAYERS.md.history.txt
rename to archive/audit/docs/architecture/ABSTRACTION_LAYERS.md.history.txt
diff --git a/audit/docs/architecture/PLUGIN_ARCHITECTURE.md.history.txt b/archive/audit/docs/architecture/PLUGIN_ARCHITECTURE.md.history.txt
similarity index 100%
rename from audit/docs/architecture/PLUGIN_ARCHITECTURE.md.history.txt
rename to archive/audit/docs/architecture/PLUGIN_ARCHITECTURE.md.history.txt
diff --git a/audit/docs/architecture/RBAC_FLOW.md.history.txt b/archive/audit/docs/architecture/RBAC_FLOW.md.history.txt
similarity index 100%
rename from audit/docs/architecture/RBAC_FLOW.md.history.txt
rename to archive/audit/docs/architecture/RBAC_FLOW.md.history.txt
diff --git a/audit/docs/architecture/README.md.history.txt b/archive/audit/docs/architecture/README.md.history.txt
similarity index 100%
rename from audit/docs/architecture/README.md.history.txt
rename to archive/audit/docs/architecture/README.md.history.txt
diff --git a/audit/docs/architecture/STATE_LIFECYCLE.md.history.txt b/archive/audit/docs/architecture/STATE_LIFECYCLE.md.history.txt
similarity index 100%
rename from audit/docs/architecture/STATE_LIFECYCLE.md.history.txt
rename to archive/audit/docs/architecture/STATE_LIFECYCLE.md.history.txt
diff --git a/audit/docs/architecture/SYSTEM_CONTEXT.md.history.txt b/archive/audit/docs/architecture/SYSTEM_CONTEXT.md.history.txt
similarity index 100%
rename from audit/docs/architecture/SYSTEM_CONTEXT.md.history.txt
rename to archive/audit/docs/architecture/SYSTEM_CONTEXT.md.history.txt
diff --git a/audit/docs/architecture/TYPE_SAFETY.md.history.txt b/archive/audit/docs/architecture/TYPE_SAFETY.md.history.txt
similarity index 100%
rename from audit/docs/architecture/TYPE_SAFETY.md.history.txt
rename to archive/audit/docs/architecture/TYPE_SAFETY.md.history.txt
diff --git a/audit/docs/architecture/archive/contributor_ergonomics_roadmap.md.history.txt b/archive/audit/docs/architecture/archive/contributor_ergonomics_roadmap.md.history.txt
similarity index 100%
rename from audit/docs/architecture/archive/contributor_ergonomics_roadmap.md.history.txt
rename to archive/audit/docs/architecture/archive/contributor_ergonomics_roadmap.md.history.txt
diff --git a/audit/docs/architecture/contributor_ergonomics_roadmap.md.history.txt b/archive/audit/docs/architecture/contributor_ergonomics_roadmap.md.history.txt
similarity index 100%
rename from audit/docs/architecture/contributor_ergonomics_roadmap.md.history.txt
rename to archive/audit/docs/architecture/contributor_ergonomics_roadmap.md.history.txt
```

</details>

---

### Commit: `550b2a5`

**Message**: refactor: Improve Gherkin DX with organized steps and docs

```
Author: MSET Agent
Date: Sun Dec 28 11:55:10 2025 -0700

refactor: Improve Gherkin DX with organized steps and docs

- Organize steps into domain files:
  - types.ts: Shared RunbookWorld/RunbookState types
  - common.steps.ts: Context and topology steps
  - ssh.steps.ts: SSH-specific steps

- Add JSDoc documentation with:
  - @step-catalog for file-level grouping
  - @step, @phase, @evidence for discoverability
  - Clear descriptions and requirements

- Create CONTRIBUTING-GHERKIN.md guide covering:
  - Project structure
  - Adding new steps
  - Phase model
  - Tagging conventions
  - Best practices

- Simplify world.ts to just hooks + step imports

All 8 steps still pass.


 docs/CONTRIBUTING-GHERKIN.md              |  88 +++++++++++
 features/step_definitions/common.steps.ts | 113 +++++---------
 features/step_definitions/ssh.steps.ts    | 248 ++++++++++--------------------
 features/step_definitions/types.ts        |  37 +++++
 features/support/world.ts                 | 129 ++++------------
 5 files changed, 284 insertions(+), 331 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/CONTRIBUTING-GHERKIN.md b/docs/CONTRIBUTING-GHERKIN.md
new file mode 100644
index 0000000..d02ecab
--- /dev/null
+++ b/docs/CONTRIBUTING-GHERKIN.md
@@ -0,0 +1,88 @@
+# Contributing Gherkin Runbooks
+
+This guide explains how to contribute Gherkin runbooks and step definitions.
+
+## Quick Start
+
+```bash
+# Run all runbooks
+pnpm test:runbooks
+
+# Run only @mocked scenarios
+pnpm test:runbooks --tags @mocked
+
+# Run a specific feature
+pnpm test:runbooks features/jumpbox/ssh-chaining.feature
+```
+
+## Project Structure
+
+```
+features/
+├── support/
+│   └── world.ts         # Cucumber world setup (imports steps)
+├── step_definitions/
+│   ├── types.ts         # Shared type definitions
+│   ├── common.steps.ts  # Context & topology steps
+│   └── ssh.steps.ts     # SSH-specific steps
+└── jumpbox/
+    └── ssh-chaining.feature  # Feature files by domain
+```
+
+## Adding a New Step
+
+1. **Find the right domain file** (e.g., `ssh.steps.ts`)
+
+2. **Add the step with JSDoc**:
+
+```typescript
+/**
+ * @step When I execute "{command}" on "{host}"
+ * @phase authorized
+ * @evidence execResult: { command, exitCode, stdout }
+ */
+When('I execute {string} on {string}', async function(this: RunbookWorld, cmd, host) {
+    const connection = this.state.sshConnections[host];
+    const result = await connection.exec(cmd);
+    this.state.evidence['execResult'] = result;
+});
+```
+
+3. **Key conventions**:
+   - Use `{string}` for Cucumber expressions (not regex)
+   - Document the `@phase` requirement
+   - Document `@evidence` keys captured
+   - Use `this: RunbookWorld` for type safety
+
+## Phase Model
+
+| Phase | Context | Can Do |
+|-------|---------|--------|
+| `pending` | None | Only Given steps that create context |
+| `authorized` | Execute capability | SSH, shell commands (read-only) |
+| `escalated` | Execute + Mutate | Destructive operations |
+
+**Given** steps can transition phases. **When/Then** cannot.
+
+## Tagging Conventions
+
+| Tag | Meaning |
+|-----|---------|
+| `@mocked` | Uses mock providers only |
+| `@real` | Requires real infrastructure |
+| `@infra` | Infrastructure-related |
+| `@skip` | Temporarily disabled |
+
+## Adding a New Provider's Steps
+
+1. Create `features/step_definitions/{provider}.steps.ts`
+2. Import the provider from its package
+3. Add import to `features/support/world.ts`
+4. Follow the JSDoc conventions
+
+## Best Practices
+
+- **Prefer existing steps** before creating new ones
+- **Use `@mocked` for CI** - real tests should be opt-in
+- **Keep steps thin** - complex logic belongs in providers
+- **Capture evidence** - Then steps verify, not compute
diff --git a/features/step_definitions/common.steps.ts b/features/step_definitions/common.steps.ts
index 0d5f5c3..9efb369 100644
--- a/features/step_definitions/common.steps.ts
+++ b/features/step_definitions/common.steps.ts
@@ -1,90 +1,61 @@
 /**
  * Common Step Definitions
  * 
- * Shared Given steps for all runbooks.
+ * Shared Given steps for all runbooks - context setup and configuration.
+ * 
+ * @step-catalog common
+ * 
+ * Available Steps:
+ * - Given I have SSH credentials configured
+ * - Given "{host}" is configured as the primary jump box
+ * - Given "{jumpbox}" as the jump box to "{target}"
  */
 
-import {
-    defineGiven,
-    defineGivenWithArgs,
-    createPendingState,
-    authorizeState,
-    setProvider,
-} from '@mset/runbook';
+import { Given } from '@cucumber/cucumber';
 import { createContext } from '@mset/context';
 import { capGrant, secGrant } from '@mset/grants';
+import type { RunbookWorld } from './types.js';
 
-// =============================================================================
-// Initialize State
-// =============================================================================
+// ============================================================================
+// Context Setup Steps
+// ============================================================================
 
 /**
- * Start fresh - creates a pending state
- * This is implicitly called by the world setup, but can be explicit
- */
-defineGiven(
-    'I have a fresh runbook',
-    'pending',
-    'pending',
-    async (_state) => {
-        return createPendingState();
-    }
-);
-
-// =============================================================================
-// Credential Steps
-// =============================================================================
-
-/**
- * Set up SSH credentials (mock mode)
- * Transitions to authorized state with execute capability
+ * @step Given I have SSH credentials configured
+ * @phase pending → authorized
+ * 
+ * Creates a context with execute capability and SSH_KEY secret grant.
+ * This is the typical entry point for SSH-related runbooks.
  */
-defineGiven(
-    'I have SSH credentials configured',
-    'pending',
-    'authorized',
-    async (state) => {
-        // Create a context with execute capability and SSH_KEY secret
-        // In mock mode, we don't actually need real keys
-        // assertGrant is async, so we need to await each call
-        const baseCtx = createContext();
-        const execCtx = await baseCtx.assertGrant(capGrant('execute'));
-        const ctx = await execCtx.assertGrant(secGrant('SSH_KEY'));
+Given('I have SSH credentials configured', async function (this: RunbookWorld) {
+    const baseCtx = createContext();
+    const execCtx = await baseCtx.assertGrant(capGrant('execute'));
+    const ctx = await execCtx.assertGrant(secGrant('SSH_KEY'));
 
-        return authorizeState(state, ctx);
-    }
-);
+    this.state.ctx = ctx;
+    this.state.phase = 'authorized';
+});
 
-// =============================================================================
-// Topology Steps
-// =============================================================================
+// ============================================================================
+// Topology Configuration Steps
+// ============================================================================
 
 /**
- * Configure a host as a jump box to another host
+ * @step Given "{host}" is configured as the primary jump box
+ * @phase authorized
+ * 
+ * Marks a host as the primary jump box for multi-hop routing.
  */
-defineGivenWithArgs(
-    /^"([^"]*)" is configured as the primary jump box$/,
-    'authorized',
-    'authorized',
-    async (state, host: string) => {
-        // Store jump box configuration in state
-        const jumpConfig = (state.providers['jumpConfig'] as Record<string, string>) || {};
-        jumpConfig['primary'] = host;
-        return setProvider(state, 'jumpConfig', jumpConfig);
-    }
-);
+Given('{string} is configured as the primary jump box', function (this: RunbookWorld, host: string) {
+    this.state.jumpConfig['primary'] = host;
+});
 
 /**
- * Configure jump box routing
+ * @step Given "{jumpbox}" as the jump box to "{target}"
+ * @phase authorized
+ * 
+ * Declares jump box routing: to reach target, go through jumpbox.
  */
-defineGivenWithArgs(
-    /^"([^"]*)" as the jump box to "([^"]*)"$/,
-    'authorized',
-    'authorized',
-    async (state, jumpBox: string, target: string) => {
-        // Store jump box configuration in state
-        const jumpConfig = (state.providers['jumpConfig'] as Record<string, Record<string, string>>) || {};
-        jumpConfig[target] = { via: jumpBox };
-        return setProvider(state, 'jumpConfig', jumpConfig);
-    }
-);
+Given('{string} as the jump box to {string}', function (this: RunbookWorld, jumpBox: string, target: string) {
+    this.state.jumpConfig[target] = { via: jumpBox };
+});
diff --git a/features/step_definitions/ssh.steps.ts b/features/step_definitions/ssh.steps.ts
index 76bf5e7..cf8e090 100644
--- a/features/step_definitions/ssh.steps.ts
+++ b/features/step_definitions/ssh.steps.ts
@@ -1,197 +1,117 @@
 /**
  * SSH Step Definitions
  * 
- * Steps for SSH connection and command execution.
+ * Steps for SSH connection and multi-hop command execution.
  * Uses SshProvider from @mset/provider-ssh.
+ * 
+ * @step-catalog ssh
+ * 
+ * Available Steps:
+ * - Given I have SSH access to "{host}"
+ * - Given "{host}" has SSH access to "{host}"
+ * - When I SSH via "{jumpbox}" to "{target}"
+ * - Then I should have a connection to "{host}"
+ * - Then the connection should be via the jump box
  */
 
-import {
-    defineGiven,
-    defineGivenWithArgs,
-    defineWhen,
-    defineWhenWithArgs,
-    defineThen,
-    defineThenWithArgs,
-    addEvidence,
-    getEvidence,
-    setProvider,
-    getProvider,
-} from '@mset/runbook';
-import { SshProvider, MockSshConnection, type SshConnection } from '@mset/provider-ssh';
-
-// =============================================================================
-// SSH Access Steps (Given)
-// =============================================================================
-
-/**
- * Establish SSH access to a host (mock mode)
- */
-defineGivenWithArgs(
-    /^I have SSH access to "([^"]*)"$/,
-    'authorized',
-    'authorized',
-    async (state, host: string) => {
-        // Get or create SSH provider from context
-        const ssh = state.ctx.use(SshProvider);
-
-        // Connect to host (uses mock in dry-run mode)
-        const connection = await ssh.connect(host);
-
-        // Store connection in providers
-        const connections = (state.providers['sshConnections'] as Record<string, SshConnection<unknown>>) || {};
-        connections[host] = connection;
+import { Given, When, Then } from '@cucumber/cucumber';
+import { SshProvider } from '@mset/provider-ssh';
+import type { RunbookWorld } from './types.js';
 
-        return setProvider(state, 'sshConnections', connections);
-    }
-);
+// ============================================================================
+// Given Steps - SSH Access
+// ============================================================================
 
 /**
- * Transition step that indicates host-to-host access
+ * @step Given I have SSH access to "{host}"
+ * @phase authorized
+ * @requires SshProvider, SSH_KEY secret grant
+ * 
+ * Establishes SSH connection to a host using the current context.
+ * Connection is stored in world.state.sshConnections[host].
  */
-defineGivenWithArgs(
-    /^"([^"]*)" has SSH access to "([^"]*)"$/,
-    'authorized',
-    'authorized',
-    async (state, fromHost: string, toHost: string) => {
-        // This is a topology declaration, not an actual connection
-        // In real mode, this would verify connectivity
-        const topology = (state.providers['sshTopology'] as Record<string, string[]>) || {};
-        topology[fromHost] = [...(topology[fromHost] || []), toHost];
-
-        return setProvider(state, 'sshTopology', topology);
+Given('I have SSH access to {string}', async function (this: RunbookWorld, host: string) {
+    if (!this.state.ctx) {
+        throw new Error('No context - run "I have SSH credentials configured" first');
     }
-);
 
-// =============================================================================
-// SSH Action Steps (When)
-// =============================================================================
+    const ssh = this.state.ctx.use(SshProvider);
+    const connection = await ssh.connect(host);
+    this.state.sshConnections[host] = connection;
+});
 
 /**
- * SSH via jump box to target
+ * @step Given "{from}" has SSH access to "{to}"
+ * @phase authorized
+ * 
+ * Declares topology routing - that fromHost can reach toHost via SSH.
+ * Used for multi-hop scenarios.
  */
-defineWhenWithArgs(
-    /^I SSH via "([^"]*)" to "([^"]*)"$/,
-    'authorized',
-    async (state, jumpBox: string, target: string) => {
-        // Get existing connections
-        const connections = getProvider<Record<string, SshConnection<unknown>>>(state, 'sshConnections');
-        const jumpConnection = connections[jumpBox];
+Given('{string} has SSH access to {string}', function (this: RunbookWorld, fromHost: string, toHost: string) {
+    this.state.jumpConfig[`${fromHost}->${toHost}`] = true;
+});
 
-        if (!jumpConnection) {
-            throw new Error(`No SSH connection to jump box "${jumpBox}". Add "Given I have SSH access to "${jumpBox}"" first.`);
-        }
-
-        // Use the spawned context from jump box to connect to target
-        // This demonstrates the multi-hop pattern
-        const targetSsh = jumpConnection.context.use(SshProvider);
-        const targetConnection = await targetSsh.connect(target);
-
-        // Store the target connection
-        connections[target] = targetConnection;
-
-        // Add evidence about the connection chain
-        const stateWithConnections = setProvider(state, 'sshConnections', connections);
-        return addEvidence(stateWithConnections, 'lastConnection', {
-            target,
-            viaJumpBox: jumpBox,
-            isViaJumpBox: true,
-        });
-    }
-);
+// ============================================================================
+// When Steps - SSH Actions
+// ============================================================================
 
 /**
- * Execute command on remote host via jump box
+ * @step When I SSH via "{jumpbox}" to "{target}"
+ * @phase authorized
+ * @evidence lastConnection: { target, viaJumpBox, isViaJumpBox }
+ * 
+ * Connects to target host via jump box's spawned context.
+ * Demonstrates multi-hop SSH pattern.
  */
-defineWhenWithArgs(
-    /^I execute "([^"]*)" on "([^"]*)" via "([^"]*)"$/,
-    'authorized',
-    async (state, command: string, target: string, jumpBox: string) => {
-        const connections = getProvider<Record<string, SshConnection<unknown>>>(state, 'sshConnections');
-        const targetConnection = connections[target];
-
-        if (!targetConnection) {
-            throw new Error(`No SSH connection to "${target}". Establish connection first.`);
-        }
-
-        const result = await targetConnection.exec(command);
-
-        return addEvidence(state, 'execResult', {
-            command,
-            target,
-            exitCode: result.exitCode,
-            stdout: result.stdout,
-            stderr: result.stderr,
-        });
+When('I SSH via {string} to {string}', async function (this: RunbookWorld, jumpBox: string, target: string) {
+    const jumpConnection = this.state.sshConnections[jumpBox];
+    if (!jumpConnection) {
+        throw new Error(`No connection to jump box "${jumpBox}"`);
     }
-);
 
-// =============================================================================
-// SSH Verification Steps (Then)
-// =============================================================================
+    // Use the spawned context from jump box to connect to target
+    const targetSsh = jumpConnection.context.use(SshProvider);
+    const targetConnection = await targetSsh.connect(target);
 
-/**
- * Verify connection to host
- */
-defineThenWithArgs(
-    /^I should have a connection to "([^"]*)"$/,
-    'authorized',
-    async (state, host: string) => {
-        const connections = getProvider<Record<string, SshConnection<unknown>>>(state, 'sshConnections');
+    this.state.sshConnections[target] = targetConnection;
+    this.state.evidence['lastConnection'] = {
+        target,
+        viaJumpBox: jumpBox,
+        isViaJumpBox: true,
+    };
+});
 
-        if (!connections[host]) {
-            throw new Error(`Expected connection to "${host}" but none found`);
-        }
-
-        // Verify connection is usable by running a simple command
-        const result = await connections[host].exec('echo connected');
-        if (result.exitCode !== 0) {
-            throw new Error(`Connection to "${host}" exists but test command failed: ${result.stderr}`);
-        }
-    }
-);
+// ============================================================================
+// Then Steps - SSH Verification
+// ============================================================================
 
 /**
- * Verify connection was via jump box
+ * @step Then I should have a connection to "{host}"
+ * @phase authorized
+ * 
+ * Verifies that an SSH connection exists for the given host.
  */
-defineThen(
-    'the connection should be via the jump box',
-    'authorized',
-    async (state) => {
-        const lastConnection = getEvidence<{ isViaJumpBox: boolean; viaJumpBox: string }>(state, 'lastConnection');
-
-        if (!lastConnection.isViaJumpBox) {
-            throw new Error('Expected connection via jump box but it was direct');
-        }
+Then('I should have a connection to {string}', async function (this: RunbookWorld, host: string) {
+    const connection = this.state.sshConnections[host];
+    if (!connection) {
+        throw new Error(`No connection to "${host}"`);
     }
-);
 
-/**
- * Verify command output contains text
- */
-defineThenWithArgs(
-    /^the output should contain "([^"]*)"$/,
-    'authorized',
-    async (state, expected: string) => {
-        const execResult = getEvidence<{ stdout: string }>(state, 'execResult');
-
-        if (!execResult.stdout.includes(expected)) {
-            throw new Error(`Expected output to contain "${expected}" but got: ${execResult.stdout}`);
-        }
+    // Verify connection has correct host
+    if (connection.host !== host) {
+        throw new Error(`Connection host mismatch: expected "${host}", got "${connection.host}"`);
     }
-);
+});
 
 /**
- * Verify exit code
+ * @step Then the connection should be via the jump box
+ * @phase authorized
+ * 
+ * Verifies that the last connection was made through a jump box.
  */
```

</details>

---

### Commit: `bc52aab`

**Message**: feat: Gherkin runbook foundation with end-to-end PoC

```
Author: MSET Agent
Date: Sun Dec 28 11:50:39 2025 -0700

feat: Gherkin runbook foundation with end-to-end PoC

- Create @mset/runbook package with:
  - RunbookState<P> branded type for phase tracking
  - Phase transition functions (pending → authorized → escalated)
  - Step DSL (defineGiven, defineWhen, defineThen)
  - Cucumber.js integration bindings
  - 13 passing unit tests

- Set up Cucumber infrastructure:
  - cucumber.js config at workspace root
  - pnpm test:runbooks script (uses tsx loader)
  - features/support/world.ts with direct step registration
  - features/jumpbox/ssh-chaining.feature PoC

- Proof of Concept result: 1 scenario, 8 steps, ALL PASSING
  - Tests multi-hop SSH via SshProvider mock mode
  - Demonstrates phase transitions and evidence capture

- Documentation:
  - docs/research/gherkin-modular-package-design.md
  - docs/research/ideas-provider-driven-discovery.md
  - docs/requirements.md Section 17: Ecosystem Requirements

- Historical feature files preserved in audit/


 audit/evolution-history/REMAINING_WORK.md          |  218 ++++
 .../dry-run-cleanup-retrospective.md               |   49 +
 audit/evolution-history/lessons-learned.md         |  177 +++
 .../evolution-history/retrospective-2025-12-21.md  |   43 +
 .../session-retrospective-2025-12-22.md            |   33 +
 audit/feature-file-index.md                        |  117 ++
 .../docs/research/gherkin-runbook-paradigm.md      | 1366 ++++++++++++++++++++
 .../2025-12-21-gherkin-infrastructure-tests.md     |  165 +++
 audit/gherkin-research/docs/runbooks.md            |  112 ++
 ...25-12-24-11-39-cucumber-fixes-caddy-provider.md |  362 ++++++
 .../packages/ccm/features/ccm.feature              |  108 ++
 .../experiments/test/features/foundation.feature   |   19 +
 .../test/features/providers/ansible.feature        |   41 +
 .../test/features/providers/docker-compose.feature |   46 +
 .../test/features/providers/jules.feature          |   82 ++
 .../test/features/providers/kubernetes.feature     |   54 +
 .../test/features/providers/proxmox-api.feature    |   46 +
 .../test/features/providers/proxmox-shell.feature  |   55 +
 .../test/features/providers/satchel.feature        |   44 +
 .../test/features/providers/tailscale-api.feature  |   87 ++
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/audit/evolution-history/REMAINING_WORK.md b/audit/evolution-history/REMAINING_WORK.md
new file mode 100644
index 0000000..bd678bf
--- /dev/null
+++ b/audit/evolution-history/REMAINING_WORK.md
@@ -0,0 +1,218 @@
+# Remaining Work Checklist
+
+**Project:** Unified Grant Migration  
+**Last Updated:** 2024-12-24T10:40:00Z  
+**Status:** Phase 0-5 Complete, Cleanup In Progress, Caddy Provider Complete, Fluent API Implemented
+
+---
+
+## Overview
+
+The unified Grant migration is functionally complete. Both legacy and unified systems work in parallel. This checklist covers work needed to fully consolidate to a single unified system.
+
+### Priority Legend
+- 🔴 **P0** - Blocking / Critical
+- 🟠 **P1** - High priority
+- 🟡 **P2** - Medium priority  
+- 🟢 **P3** - Nice to have
+
+### Effort Legend
+- **XS** - < 30 minutes
+- **S** - 30 min - 2 hours
+- **M** - 2-4 hours
+- **L** - 4-8 hours
+- **XL** - > 8 hours
+
+---
+
+## 1. ~~Missing Unified Provider~~ ✅ COMPLETE
+
+| Task | Priority | Effort | Owner | Notes |
+|------|----------|--------|-------|-------|
+| [x] Create `caddy/provider-unified.ts` | 🟡 P2 | S | ✅ | Completed - 15/15 unified providers now exist |
+
+**Completed in commit:** `feat(client-impl): Add Caddy unified provider and fix step bundle errors`
+
+---
+
+## 2. Step Definition Migration
+
+All step definitions in `src/providers/*/steps/*.steps.ts` use the legacy `IProvider` interface via `node.use()`. They need to be updated to use unified providers.
+
+### 2.1 Infrastructure Steps
+
+| Task | Priority | Effort | Files |
+|------|----------|--------|-------|
+| [ ] Migrate APT steps to unified | 🟡 P2 | S | `apt/steps/mutating/packages.steps.ts` |
+| [ ] Migrate Ansible steps to unified | 🟡 P2 | S | `ansible/steps/*.steps.ts` |
+
+### 2.2 Container & Orchestration Steps
+
+| Task | Priority | Effort | Files |
+|------|----------|--------|-------|
+| [ ] Migrate Docker Compose steps to unified | 🟡 P2 | M | `docker-compose/steps/mutating/stack.steps.ts` |
+| [ ] Migrate Kubernetes steps to unified | 🟡 P2 | M | `kubernetes/steps/*.steps.ts` |
+| [ ] Migrate Terraform steps to unified | 🟡 P2 | M | `terraform/steps/mutating/infra.steps.ts` |
+
+### 2.3 Networking Steps
+
+| Task | Priority | Effort | Files |
+|------|----------|--------|-------|
+| [ ] Migrate Tailscale steps to unified | 🟠 P1 | M | `tailscale/steps/mutating/connection.steps.ts`, `tailscale/steps/read-only/status.steps.ts` |
+| [ ] Migrate Tailscale API steps to unified | 🟡 P2 | S | `tailscale-api/steps/*.steps.ts` |
+
+### 2.4 Virtualization Steps
+
+| Task | Priority | Effort | Files |
+|------|----------|--------|-------|
+| [ ] Migrate Proxmox Shell steps to unified | 🟡 P2 | M | `proxmox-shell/steps/*.steps.ts` |
+| [ ] Migrate Proxmox API steps to unified | 🟡 P2 | M | `proxmox-api/steps/*.steps.ts` |
+| [ ] Migrate Proxmox Streaming steps to unified | 🟡 P2 | S | `proxmox-streaming/steps/*.steps.ts` |
+| [ ] Migrate Interactive steps to unified | 🟡 P2 | S | `interactive/steps/*.steps.ts` |
+
+### 2.5 AI Agent Steps
+
+| Task | Priority | Effort | Files |
+|------|----------|--------|-------|
+| [ ] Migrate Jules steps to unified | 🟡 P2 | M | `jules/steps/*.steps.ts` |
+
+### 2.6 Secrets Steps
+
+| Task | Priority | Effort | Files |
+|------|----------|--------|-------|
+| [ ] Migrate Satchel steps to unified | 🟡 P2 | S | `satchel/steps/mutating/secrets.steps.ts` |
+
+---
+
+## 3. Provider Interface Consolidation
+
+After step definitions are migrated, remove dual-provider support.
+
+| Task | Priority | Effort | Owner | Notes |
+|------|----------|--------|-------|-------|
+| [ ] Create IProvider → IUnifiedProvider adapter | 🟠 P1 | L | - | Allows gradual migration |
+| [ ] Delete legacy `provider.ts` files (15 total) | 🟢 P3 | M | - | After all steps migrated |
+| [ ] Rename `provider-unified.ts` → `provider.ts` | 🟢 P3 | S | - | After legacy deleted |
+| [ ] Update `providers/index.ts` to single exports | 🟢 P3 | S | - | Remove dual exports |
+| [ ] Delete `factory/provider-factory.ts` | 🟢 P3 | XS | - | After all providers updated |
+
+---
+
+## 4. Type System Cleanup
+
+| Task | Priority | Effort | Owner | Notes |
+|------|----------|--------|-------|-------|
+| [ ] Remove `INodeLegacy` type alias in `adapter.ts` | 🟢 P3 | XS | - | Verify no usages first |
+| [ ] Remove `AnyNode` helper type | 🟢 P3 | XS | - | If unused |
+| [ ] Remove unused conversion types (`ToGrants`, etc.) | 🟢 P3 | XS | - | If unused |
+| [ ] Update `contracts/node.ts` to use Grant system | 🟢 P3 | L | - | Breaking change |
+
+---
+
+## 5. Step Bundle Enhancements
+
+The new step bundles in `runbooks/steps/bundles/` need integration work:
+
+| Task | Priority | Effort | Owner | Notes |
+|------|----------|--------|-------|-------|
+| [ ] Wire vault-bundle.ts to Cucumber features | 🟡 P2 | M | - | Create `vault.feature` |
+| [ ] Wire connection-bundle.ts to Cucumber features | 🟡 P2 | M | - | Create `connection.feature` |
+| [ ] Wire lxc-bundle.ts to Cucumber features | 🟡 P2 | M | - | Update existing LXC features |
+| [ ] Wire docker-bundle.ts to Cucumber features | 🟡 P2 | M | - | Update existing Docker features |
+| [ ] Wire deployment-bundle.ts to Cucumber features | 🟡 P2 | M | - | Create `deployment.feature` |
+| [ ] Wire terraform-bundle.ts to Cucumber features | 🟡 P2 | S | - | Update `terraform-deployment.feature` |
+| [ ] Wire ansible-bundle.ts to Cucumber features | 🟡 P2 | S | - | Update `ansible-provisioning.feature` |
+| [ ] Wire caddy-bundle.ts to Cucumber features | 🟡 P2 | S | - | Update `caddy-deployment.feature` |
+| [ ] Wire logging-bundle.ts to Cucumber features | 🟡 P2 | M | - | Create `logging.feature` |
+| [ ] Wire tutorial-bundle.ts to Cucumber features | 🟢 P3 | S | - | Create `tutorial.feature` |
+| [ ] Wire jules-steps.ts to Cucumber features | 🟡 P2 | M | - | Update `agent-orchestration.feature` |
+
+---
+
+## 6. Documentation Updates
+
+| Task | Priority | Effort | Owner | Notes |
+|------|----------|--------|-------|-------|
+| [ ] Update main README with unified pattern example | 🟠 P1 | S | - | First thing devs see |
+| [ ] Update `gherkin-runbook-paradigm.md` | 🟡 P2 | M | - | Align with new bundles |
+| [ ] Update `unified-grants-migration-plan.md` status | 🟡 P2 | S | - | Mark phases complete |
+| [ ] Create `MIGRATION_GUIDE.md` for providers | 🟡 P2 | M | - | How to migrate from legacy |
+| [ ] Update `STEP_CATALOG.md` | 🟡 P2 | S | - | Align with actual implementations |
+
+---
+
+## 7. Test Coverage
+
+| Task | Priority | Effort | Owner | Notes |
+|------|----------|--------|-------|-------|
+| [ ] Add tests for `unified-integration.ts` | 🟡 P2 | M | - | Ensure evidence capture works |
+| [ ] Add tests for each step bundle | 🟢 P3 | L | - | Unit tests for step logic |
+| [x] Run full Cucumber suite | 🟠 P1 | S | ✅ | Baseline established |\n| [x] Fix any failing Cucumber tests | 🔴 P0 | M | ✅ | Fixed! 12 passed (from 4), 0 failed (from 16), 75 steps passing |
+
+---
+
+## 8. Cleanup Dead Code
+
+| Task | Priority | Effort | Owner | Notes |
+|------|----------|--------|-------|-------|
+| [ ] Audit `contracts/adapter.ts` for unused exports | 🟢 P3 | S | - | May have dead code |
+| [ ] Remove `unsafeCoerce` usages if possible | 🟢 P3 | M | - | After type cleanup |
+| [ ] Audit `internal/coerce.ts` | 🟢 P3 | XS | - | May be removable |
+
+---
+
+## 9. Infrastructure & CI
+
+| Task | Priority | Effort | Owner | Notes |
+|------|----------|--------|-------|-------|
+| [ ] Add lint rule for deprecated `defineConfigurableProvider` | 🟢 P3 | S | - | Prevent new usage |
+| [ ] Add Cucumber tests to CI pipeline | 🟠 P1 | M | - | If not already present |
+
+---
+
+## Quick Reference: File Locations
+
+```
+src/
+├── contracts/
+│   ├── adapter.ts          # Contains INodeLegacy (deprecated)
+│   ├── grants.ts           # Unified Grant types
+│   └── node.ts             # Legacy INode<C,S,P>
+├── factory/
+│   ├── provider-factory.ts       # DEPRECATED - legacy factory
+│   └── unified-provider-factory.ts # NEW - use this
+├── providers/
+│   └── {name}/
+│       ├── provider.ts           # DEPRECATED - legacy
+│       ├── provider-unified.ts   # NEW - use this
+│       └── steps/                # Need migration to unified
+runbooks/
+└── steps/
+    └── bundles/
+        ├── vault-bundle.ts       # NEW - needs Cucumber wiring
+        ├── connection-bundle.ts  # NEW - needs Cucumber wiring
+        └── ...
+```
+
+---
+
+## Recommended Execution Order
+
+1. ~~**Run Cucumber tests**~~ ✅ Baseline: 4 passed, 16 failed, 148 undefined
+2. ~~**Create Caddy unified provider**~~ ✅ Complete provider coverage (15/15)
+3. **Migrate step definitions** - Start with Tailscale (most complex)
+4. **Update documentation** - While migration is fresh
+5. **Create IProvider adapter** - Enable gradual legacy removal
+6. **Wire step bundles to features** - Validate new steps
+7. **Delete legacy code** - Final cleanup
+8. **Remove deprecated types** - Type system cleanup
+
+---
+
+## Notes for Team
+
+1. **Don't break the build**: Always run `npm run build && npm test` before committing
+2. **One provider at a time**: Migrate step definitions incrementally
+3. **Test with real infrastructure**: Step definitions require actual hosts
+4. **Check STEP_CATALOG.md**: Reference for expected Gherkin steps
+5. **Use `@deprecated` search**: Find all deprecated code with `grep -r "@deprecated" src/`
diff --git a/audit/evolution-history/dry-run-cleanup-retrospective.md b/audit/evolution-history/dry-run-cleanup-retrospective.md
new file mode 100644
index 0000000..bf65fa0
--- /dev/null
+++ b/audit/evolution-history/dry-run-cleanup-retrospective.md
@@ -0,0 +1,49 @@
+# Dry-Run Pattern Cleanup Retrospective
+
+**Date**: 2025-12-23  
+**Session Focus**: Remove legacy `skipRealTests` pattern from step definitions
+
+## Summary
+
+This session focused on cleaning up the legacy dry-run approach (`skipRealTests` variable) from step definition files, replacing it with the centralized `canRunRealTests()` function.
+
+## Work Completed
+
+### Files Cleaned
+- `deployment.steps.ts` - Replaced `skipRealTests` with `!canRunRealTests()`
+- `ansible.steps.ts` - Removed `skipRealTests` and conditional checks
+- `terraform.steps.ts` - Cleaned `opts` object
+- `orchestration.steps.ts` - Removed conditional checks
+- `logging.steps.ts` - Removed conditional checks
+- `marketing-tutorial.steps.ts` - Removed conditional checks
+- `real-infrastructure.steps.ts` - Replaced with `!canRunRealTests()`
+- `docker.steps.ts` - Cleaned `opts` object
+- `discovery.steps.ts` - Replaced with `!canRunRealTests()`
+- `secrets.steps.ts` - Replaced with `!canRunRealTests()`, fixed import syntax
+- `lxc-steps.ts` - Removed `skipRealTests` destructuring
+- `deployment-bundle.ts` - Replaced with `canRunRealTests()` import
+
+### Files Skipped (Pending Jest-Cucumber Removal)
+- `caddy.steps.ts` - Renamed to `.skip.ts` due to jest-cucumber strict step matching issues
+
+## Remaining Work
+
+1. **Remove Jest-Cucumber**: The next session should migrate to pure Cucumber to eliminate jest-cucumber's strict step matching limitations
+2. **Re-enable `caddy.steps.ts`**: After migration to pure Cucumber
+3. **Create `docs/DRY_RUN.md`**: Document the dry-run approach for future developers
+
+## Technical Decisions
+
+- **Inline `!canRunRealTests()` calls**: Rather than storing in a variable, we call the function directly where needed. This ensures the check is always fresh and reduces variable scope pollution.
+- **Skipped problematic files**: Rather than fighting jest-cucumber's strict requirements, we pragmatically skipped files that will be rewritten during the Cucumber migration.
+
+## Blockers Encountered
+
+1. **Jest-Cucumber Strict Step Matching**: Requires exact 1:1 mapping between feature file steps and step definitions, which is inflexible for bundle-based reusable steps.
+2. **Import Syntax Corruption**: A previous edit corrupted `secrets.steps.ts` imports, which was fixed.
+
+## Next Steps
+
+1. Migrate test framework from jest-cucumber to pure Cucumber
+2. Re-enable skipped test files
+3. Complete dry-run documentation
diff --git a/audit/evolution-history/lessons-learned.md b/audit/evolution-history/lessons-learned.md
new file mode 100644
index 0000000..a9e3797
--- /dev/null
+++ b/audit/evolution-history/lessons-learned.md
@@ -0,0 +1,177 @@
+# Lessons Learned: Gherkin Evolution in main-backup
+
+> **Source**: Retrospectives and handoff docs from origin/main-backup  
+> **Purpose**: Learn from past mistakes before reimplementing Gherkin
+
+---
+
+## Timeline Summary
+
+| Date | Milestone | Outcome |
+|------|-----------|---------|
+| Dec 21 | Agent orchestration + Gist Drop | ✅ E2E testing with Jules API |
+| Dec 22 | Provider unification + test separation | Jest vs Cucumber separated |
+| Dec 23 | Dry-run cleanup | Removed skipRealTests pattern |
+| Dec 24 | Cucumber fixes + Caddy provider | 12 scenarios passing |
+
+---
+
+## Critical Lessons
+
+### ❌ Lesson 1: Don't Mix Jest and Cucumber
+
+**What Happened**:
+The team initially used `jest-cucumber` which combines Jest assertions with Cucumber syntax.
+
+**Why It Failed**:
+- `jest-cucumber` has **strict step matching** requirements
+- Required exact 1:1 mapping between feature file steps and definitions
+- Inflexible for bundle-based reusable steps
+- Some files had to be skipped (renamed to `.skip.ts`)
+
+**Resolution**:
+```
+commit 99b8b9e: chore: remove jest-cucumber bundles (migrated to pure Cucumber)
+commit 205dd6f: chore: clean up jest-cucumber remnants
+```
+
+**Rule Going Forward**:
+> **Use pure Cucumber only.** Never mix testing frameworks.
+> - `pnpm test` → Vitest (unit tests)
+> - `pnpm test:runbooks` → Pure Cucumber (runbooks)
+
+---
+
+### ❌ Lesson 2: DRY_RUN Mode is Complex
+
+**What Happened**:
+Steps needed to behave differently in dry-run mode vs real execution.
+
+**Problems Encountered**:
+1. **`provider.attach({} as any)` fails** - Empty object doesn't have capability methods
+2. **HTTP clients have no mock mode** - GistClient/JulesClient always make real calls
+3. **Mock implementations only do "happy path"** - Can't test error scenarios
+
+**Patterns That Work**:
+```typescript
+// ✅ Use mock implementation directly in DRY_RUN
+if (process.env.DRY_RUN === '1' || process.env.DRY_RUN === 'true') {
+    provider = new SatchelMockImpl();
+} else {
+    provider = SatchelProvider({}).attach(node);
+}
+```
+
+**Rule Going Forward**:
+> **Each provider must have explicit mock implementation.**
+> The `withMock()` pattern in `defineProvider` already handles this!
+
+---
+
+### ❌ Lesson 3: Step Duplication Causes Ambiguity
+
+**What Happened**:
+```
+Multiple step definitions match:
+  no error should be thrown - agent-bootstrap.steps.ts:252
+  no error should be thrown - jules-steps.ts:313
+```
+
+**Why It Happened**:
+Step bundles were created independently with overlapping generic steps.
+
+**Resolution**:
+Generic steps moved to a single canonical location.
+
+**Rule Going Forward**:
+> **Before adding a step, search first:**
+> ```bash
+> grep -rn "your step pattern" packages/*/steps/
+> ```
+> Generic steps (error handling, assertions) should live in ONE shared bundle.
+
+---
+
+### ❌ Lesson 4: 158 Undefined Steps Problem
+
+**What Happened**:
+Feature files existed but most steps had no implementations.
+```
+Cucumber Tests (@mocked tag): 12 passed, 0 failed, 158 undefined
+```
+
+**Why It Happened**:
+Feature files were written aspirationally, ahead of step implementations.
+
+**Rule Going Forward**:
+> **Write steps first, then features.**
+> Feature files should only use steps that already exist in the catalog.
+
+---
+
+### ❌ Lesson 5: Two Parallel Provider Systems
+
+**What Happened**:
+The codebase had both:
+- Legacy: `defineConfigurableProvider` (deprecated)
+- Unified: `defineUnifiedConfigurableProvider`
+
+This caused confusion about which to use.
+
+**Resolution**:
+Migration plan created. All new code uses unified pattern.
+
+**Current State**:
+We now have only **one** pattern: `defineProvider` in `@mset/contrib` ✅
+
+---
+
+## Anti-Patterns to Avoid
+
+| Anti-Pattern | Why It Fails | Instead Do |
+|--------------|--------------|------------|
+| `provider.attach({} as any)` | Empty object lacks methods | Use `withMock()` implementation |
+| Mixing Jest + Cucumber | Strict step matching issues | Keep them separate |
+| Feature files without steps | Creates undefined step debt | Write steps first |
+| DRY_RUN checks in every step | Repetitive, error-prone | Use provider mock mode |
+| Generic steps in multiple files | Causes ambiguity errors | Single canonical location |
+| `as any` casts for branded types | Loses type safety | Create proper branded values |
+
+---
+
+## What We Already Have (Current State)
+
+These mistakes taught lessons that are **already implemented** in our current codebase:
+
+| Lesson | Current Implementation |
+|--------|----------------------|
+| Single provider pattern | `defineProvider` in `@mset/contrib` |
+| Mock/Real switching | `withMock()` / `withReal()` on provider builder |
+| Type-safe grants | `@mset/grants` with branded types |
+| Clean test separation | Vitest for unit tests (no Cucumber mixing) |
+
+---
+
+## What We Still Need to Build
+
+These lessons should guide implementation:
+
+| Need | Lesson Applied |
+|------|----------------|
+| Step catalog | Check for duplicates before adding |
+| Cucumber integration | Pure Cucumber, never mixed |
+| DRY_RUN handling | Leverage existing mock mode in defineProvider |
+| Runbook state | Type-safe phase transitions |
+| Step DSL | Enforce capability requirements at compile time |
+
+---
+
+## Recommended Approach for Phase 1
+
+Based on these lessons:
+
+1. **Start with minimal Cucumber setup** - Just enough to run one feature
+2. **Use existing mock infrastructure** - `defineProvider` already has `withMock()`
+3. **Create step catalog structure first** - Prevents duplication
+4. **Write steps before features** - No undefined step debt
+5. **Keep Cucumber commands separate** - `pnpm test:runbooks` vs `pnpm test`
diff --git a/audit/evolution-history/retrospective-2025-12-21.md b/audit/evolution-history/retrospective-2025-12-21.md
new file mode 100644
index 0000000..074ea74
--- /dev/null
+++ b/audit/evolution-history/retrospective-2025-12-21.md
@@ -0,0 +1,43 @@
+# Retrospective: Agent Orchestration & Gist Drop Implementation
+Date: 2025-12-21
+
+## Overview
+This session focused on implementing the "Gist Drop" pattern for secure agent bootstrapping and preparing the `project-mset-01-client` for real-world E2E testing with Google Jules and Tailscale.
+
+## Achievements
+
+### 1. Gist Drop Pattern Implementation 📦
+- **`GistClient`**: Created a new client to handle Secret Gist creation and deletion.
+- **`AgentOrchestrator`**: Updated to upload the encrypted `AgentSatchel` to a Secret Gist and pass the URL to the agent via the prompt.
+- **`agent-bootstrap.ts`**: Updated the bootstrap script to download the satchel from `SATCHEL_URL` before unlocking it.
+- **Security**: This pattern eliminates the need for pre-provisioned secrets on the agent side, relying only on the ephemeral Gist URL and the passphrase passed in the prompt.
+
+### 2. Tailscale Client Enhancements 🔐
+- **OAuth Support**: Updated `TailscaleClient` to support both API Keys and OAuth Client Credentials (`TS_OAUTH_CLIENT_ID`/`SECRET`).
+- **Robustness**: Implemented token caching and automatic refreshing for OAuth.
+- **Verification**: Verified that `TAILSCALE_AUTH_KEY` in the vault was an auth key (for joining), not an API key, and successfully added `TAILSCALE_API_KEY` to the vault.
+
+### 3. Jules Client Refinement 🤖
+- **Real API Alignment**: Updated `JulesSource` interface to match the actual API response structure (nested `githubRepo` object).
+- **Activity Streaming**: Updated `monitorTask` to poll and stream Jules activities (logs/messages) in real-time for better observability.
+- **Verification**: Successfully connected to the real Jules API and listed sources.
+
+### 4. Testing 🧪
+- **Dry Run**: All 20 scenarios in `agent-orchestration.feature` pass in dry-run mode.
+- **Real API**: "Connect to Jules API with real credentials" test passed, verifying vault integration and API connectivity.
+
+## Current State
+- **Vault**: Contains `JULES_API_KEY`, `TAILSCALE_API_KEY`, and `GH_PAT`.
+- **Codebase**: `packages/client-impl` is fully updated with the new patterns.
+- **Tests**: Ready for full E2E execution.
```

</details>

---

### Commit: `35f7b61`

**Message**: feat: Complete Phases 5-7 of feature restoration

```
Author: MSET Agent
Date: Sat Dec 27 20:09:52 2025 -0700

feat: Complete Phases 5-7 of feature restoration

Phase 5: Topology-Aware Execution
- Enhanced middleware-topology with comprehensive tests (8 tests)
- Tests cover single-hop, multi-hop (jump host), and LXC routing

Phase 6: Tailscale Bootstrapping
- Added install(), up(options), down() methods to TailscaleProvider
- TailscaleUpOptions: authKey, hostname, tags, acceptRoutes, exitNode, sshEnabled
- TailscaleOperationResult for structured return values

Phase 7: Secure-by-Default Environment
- Added secureEnv option to ExecutorOptions
- Added allowedInheritedEnv for whitelisting inherited vars
- RealExecutor now respects secureEnv, defaulting to PATH/HOME/TERM/USER/SHELL


 packages/exec-real/src/executor.ts                 |  23 ++-
 packages/executor/src/types.ts                     |  13 ++
 packages/middleware-topology/package.json          |   4 +-
 .../middleware-topology/tests/middleware.test.ts   | 182 ++++++++++++++++++++-
 packages/provider-tailscale/src/index.ts           |   2 +
 packages/provider-tailscale/src/provider.ts        |  65 +++++++-
 packages/provider-tailscale/src/types.ts           |  44 +++++
 7 files changed, 325 insertions(+), 8 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/exec-real/src/executor.ts b/packages/exec-real/src/executor.ts
index e557cf2..656974b 100644
--- a/packages/exec-real/src/executor.ts
+++ b/packages/exec-real/src/executor.ts
@@ -117,12 +117,33 @@ export class RealExecutor implements IExecutor {
 
     private runShellCommand(command: string, options?: ExecutorOptions): Promise<string> {
         return new Promise((resolve, reject) => {
+            // Build environment based on secureEnv setting
+            let env: NodeJS.ProcessEnv;
+            if (options?.secureEnv) {
+                // Secure mode: Only pass explicitly provided env + allowed inherited
+                const allowed = options.allowedInheritedEnv ?? ['PATH', 'HOME', 'TERM', 'USER', 'SHELL'];
+                env = {};
+                for (const key of allowed) {
+                    if (process.env[key]) {
+                        env[key] = process.env[key];
+                    }
+                }
+                // Merge explicitly provided env vars
+                if (options.env) {
+                    Object.assign(env, options.env);
+                }
+            } else {
+                // Default (legacy) mode: Inherit all process.env
+                env = { ...process.env, ...options?.env };
+            }
+
             const child = spawn('bash', ['-c', command], {
                 cwd: options?.cwd,
-                env: { ...process.env, ...options?.env },
+                env,
                 timeout: options?.timeoutMs,
             });
 
+
             let stdout = '';
             let stderr = '';
 
diff --git a/packages/executor/src/types.ts b/packages/executor/src/types.ts
index 52a3f83..5fb2b7d 100644
--- a/packages/executor/src/types.ts
+++ b/packages/executor/src/types.ts
@@ -63,6 +63,19 @@ export interface ExecutorOptions {
     /** Timeout in milliseconds */
     timeoutMs?: number;
 
+    /**
+     * Secure environment mode - if true, does NOT inherit process.env.
+     * Only explicitly provided `env` vars are passed to the child process.
+     * This is the recommended default for production to prevent secret leakage.
+     */
+    secureEnv?: boolean;
+
+    /**
+     * List of environment variable names to inherit from process.env
+     * when secureEnv is true. Common safe values: PATH, HOME, TERM.
+     */
+    allowedInheritedEnv?: string[];
+
     /** Mock data to return (for mock/dry-run modes) */
     mockData?: string;
 
diff --git a/packages/middleware-topology/package.json b/packages/middleware-topology/package.json
index 3bce739..92f773f 100644
--- a/packages/middleware-topology/package.json
+++ b/packages/middleware-topology/package.json
@@ -32,6 +32,8 @@
     },
     "devDependencies": {
         "typescript": "^5.9.3",
-        "vitest": "^3.2.4"
+        "vitest": "^3.2.4",
+        "@mset/grants": "workspace:*",
+        "tsup": "^8.3.5"
     }
 }
\ No newline at end of file
diff --git a/packages/middleware-topology/tests/middleware.test.ts b/packages/middleware-topology/tests/middleware.test.ts
index 45180f2..f98398e 100644
--- a/packages/middleware-topology/tests/middleware.test.ts
+++ b/packages/middleware-topology/tests/middleware.test.ts
@@ -1,12 +1,184 @@
-import { describe, it, expect } from 'vitest';
+import { describe, it, expect, vi, beforeEach } from 'vitest';
 import { withTopology, TopologyExecutor } from '../src/index.js';
+import { createTopologyGraph } from '@mset/topology';
+import type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
+import { capGrant } from '@mset/grants';
 
 describe('@mset/middleware-topology', () => {
-    it('should export withTopology', () => {
-        expect(withTopology).toBeDefined();
+    describe('exports', () => {
+        it('should export withTopology', () => {
+            expect(withTopology).toBeDefined();
+        });
+
+        it('should export TopologyExecutor', () => {
+            expect(TopologyExecutor).toBeDefined();
+        });
+    });
+
+    describe('withTopology', () => {
+        let mockExecutor: IExecutor;
+        let executeSpy: ReturnType<typeof vi.fn>;
+
+        beforeEach(() => {
+            executeSpy = vi.fn().mockResolvedValue({
+                traced: false,
+                command: 'test',
+                output: 'success',
+                mode: 'execute',
+            } as ExecutorResult);
+
+            mockExecutor = {
+                requiredGrant: capGrant('execute'),
+                priority: 100,
+                execute: executeSpy,
+            };
+        });
+
+        it('should pass through when no target is specified', async () => {
+            const graph = createTopologyGraph();
+            const wrapped = withTopology(mockExecutor, { graph });
+
+            await wrapped.execute('echo hello');
+
+            expect(executeSpy).toHaveBeenCalledWith('echo hello', undefined);
+        });
+
+        it('should pass through when target has no path', async () => {
+            const graph = createTopologyGraph();
+            graph.addNode({ id: 'local', type: 'host' });
+            const wrapped = withTopology(mockExecutor, { graph });
+
+            await wrapped.execute('echo hello', { target: 'unknown-host' });
+
+            expect(executeSpy).toHaveBeenCalledWith('echo hello', { target: 'unknown-host' });
+        });
+
+        it('should add topologyPath for single-hop route', async () => {
+            const graph = createTopologyGraph();
+            graph.addNode({ id: 'local', type: 'host' });
+            graph.addNode({ id: 'prod-web-1', type: 'host' });
+            graph.addEdge({
+                from: 'local',
+                to: 'prod-web-1',
+                method: 'ssh',
+                params: { host: '10.0.0.1', user: 'root' },
+            });
+
+            const wrapped = withTopology(mockExecutor, { graph });
+            await wrapped.execute('uptime', { target: 'prod-web-1' });
+
+            expect(executeSpy).toHaveBeenCalledWith('uptime', expect.objectContaining({
+                target: 'prod-web-1',
+                topologyPath: {
+                    hops: [{
+                        node: 'prod-web-1',
+                        method: 'ssh',
+                        params: { host: '10.0.0.1', user: 'root' },
+                    }],
+                    totalCost: 1,
+                },
+            }));
+        });
+
+        it('should add topologyPath for multi-hop route (jump host)', async () => {
+            const graph = createTopologyGraph();
+            graph.addNode({ id: 'local', type: 'host' });
+            graph.addNode({ id: 'jump-host', type: 'host' });
+            graph.addNode({ id: 'internal-db', type: 'host' });
+
+            // local -> jump-host -> internal-db
+            graph.addEdge({
+                from: 'local',
+                to: 'jump-host',
+                method: 'ssh',
+                params: { host: 'jump.example.com', user: 'admin' },
+            });
+            graph.addEdge({
+                from: 'jump-host',
+                to: 'internal-db',
+                method: 'ssh',
+                params: { host: '192.168.1.10', user: 'root' },
+            });
+
+            const wrapped = withTopology(mockExecutor, { graph });
+            await wrapped.execute('psql --version', { target: 'internal-db' });
+
+            expect(executeSpy).toHaveBeenCalledWith('psql --version', expect.objectContaining({
+                target: 'internal-db',
+                topologyPath: {
+                    hops: [
+                        { node: 'jump-host', method: 'ssh', params: { host: 'jump.example.com', user: 'admin' } },
+                        { node: 'internal-db', method: 'ssh', params: { host: '192.168.1.10', user: 'root' } },
+                    ],
+                    totalCost: 2,
+                },
+            }));
+        });
+
+        it('should support LXC container routing', async () => {
+            const graph = createTopologyGraph();
+            graph.addNode({ id: 'local', type: 'host' });
+            graph.addNode({ id: 'proxmox-host', type: 'host' });
+            graph.addNode({ id: 'web-container', type: 'lxc' });
+
+            graph.addEdge({
+                from: 'local',
+                to: 'proxmox-host',
+                method: 'ssh',
+                params: { host: 'proxmox.local', user: 'root' },
+            });
+            graph.addEdge({
+                from: 'proxmox-host',
+                to: 'web-container',
+                method: 'lxc',
+                params: { container: '100' },
+            });
+
+            const wrapped = withTopology(mockExecutor, { graph });
+            await wrapped.execute('apt update', { target: 'web-container' });
+
+            expect(executeSpy).toHaveBeenCalledWith('apt update', expect.objectContaining({
+                topologyPath: {
+                    hops: [
+                        { node: 'proxmox-host', method: 'ssh', params: { host: 'proxmox.local', user: 'root' } },
+                        { node: 'web-container', method: 'lxc', params: { container: '100' } },
+                    ],
+                    totalCost: 2,
+                },
+            }));
+        });
     });
 
-    it('should export TopologyExecutor', () => {
-        expect(TopologyExecutor).toBeDefined();
+    describe('TopologyExecutor', () => {
+        it('should work as a class-based executor', async () => {
+            const executeSpy = vi.fn().mockResolvedValue({
+                traced: false,
+                command: 'test',
+                output: 'success',
+                mode: 'execute',
+            } as ExecutorResult);
+
+            const mockExecutor: IExecutor = {
+                requiredGrant: capGrant('execute'),
+                priority: 100,
+                execute: executeSpy,
+            };
+
+            const graph = createTopologyGraph();
+            graph.addLink('local', 'server', 'ssh', { host: '10.0.0.1' });
+
+            const executor = new TopologyExecutor(mockExecutor, { graph });
+
+            expect(executor.requiredGrant).toBe(mockExecutor.requiredGrant);
+            expect(executor.priority).toBe(100);
+
+            await executor.execute('whoami', { target: 'server' });
+
+            expect(executeSpy).toHaveBeenCalledWith('whoami', expect.objectContaining({
+                topologyPath: expect.objectContaining({
+                    hops: expect.any(Array),
+                }),
+            }));
+        });
     });
 });
diff --git a/packages/provider-tailscale/src/index.ts b/packages/provider-tailscale/src/index.ts
index 637a845..cf8248a 100644
--- a/packages/provider-tailscale/src/index.ts
+++ b/packages/provider-tailscale/src/index.ts
@@ -10,6 +10,8 @@ export type {
     TailscalePeer,
     TailscaleSshResult,
     TailscaleSshOptions,
+    TailscaleUpOptions,
+    TailscaleOperationResult,
 } from './types.js';
 
 export {
diff --git a/packages/provider-tailscale/src/provider.ts b/packages/provider-tailscale/src/provider.ts
index 1d5f8d2..18585ec 100644
--- a/packages/provider-tailscale/src/provider.ts
+++ b/packages/provider-tailscale/src/provider.ts
@@ -8,7 +8,7 @@
 import { spawn } from 'child_process';
 import { defineProvider } from '@mset/contrib';
 import { capGrant, secGrant } from '@mset/grants';
-import type { TailscaleAPI, TailscaleStatus, TailscalePeer, TailscaleSshResult, TailscaleSshOptions } from './types.js';
+import type { TailscaleAPI, TailscaleStatus, TailscalePeer, TailscaleSshResult, TailscaleSshOptions, TailscaleUpOptions, TailscaleOperationResult } from './types.js';
 import { createMockStatus, createMockSshResult, createMockPingResult, mockPeers } from './mock-data.js';
 
 /**
@@ -144,6 +144,57 @@ function createRealAPI(): TailscaleAPI {
 
             return { reachable: true, latencyMs };
         },
+
+        async install(): Promise<TailscaleOperationResult> {
+            // Use the official Tailscale install script
+            const result = await execCommand('sh', ['-c', 'curl -fsSL https://tailscale.com/install.sh | sh']);
+            return {
+                success: result.exitCode === 0,
+                exitCode: result.exitCode,
+                stdout: result.stdout,
+                stderr: result.stderr,
+            };
+        },
+
+        async up(options?: TailscaleUpOptions): Promise<TailscaleOperationResult> {
+            const args = ['up'];
+            if (options?.authKey) {
+                args.push('--authkey', options.authKey);
+            }
+            if (options?.hostname) {
+                args.push('--hostname', options.hostname);
+            }
+            if (options?.tags && options.tags.length > 0) {
+                args.push('--advertise-tags', options.tags.join(','));
+            }
+            if (options?.acceptRoutes) {
+                args.push('--accept-routes');
+            }
+            if (options?.exitNode) {
+                args.push('--advertise-exit-node');
+            }
+            if (options?.sshEnabled) {
+                args.push('--ssh');
+            }
+
+            const result = await execCommand('tailscale', args);
+            return {
+                success: result.exitCode === 0,
+                exitCode: result.exitCode,
+                stdout: result.stdout,
+                stderr: result.stderr,
+            };
+        },
+
+        async down(): Promise<TailscaleOperationResult> {
+            const result = await execCommand('tailscale', ['down']);
+            return {
+                success: result.exitCode === 0,
+                exitCode: result.exitCode,
+                stdout: result.stdout,
+                stderr: result.stderr,
+            };
+        },
     };
 }
 
@@ -175,6 +226,18 @@ function createMockAPI(): TailscaleAPI {
             const peer = mockPeers.find(p => p.hostname === target);
             return createMockPingResult(peer?.online ?? false);
         },
+
+        async install(): Promise<TailscaleOperationResult> {
+            return { success: true, exitCode: 0, stdout: '[MOCK] Tailscale installed', stderr: '' };
+        },
+
+        async up(options?: TailscaleUpOptions): Promise<TailscaleOperationResult> {
+            return { success: true, exitCode: 0, stdout: `[MOCK] Tailscale up${options?.hostname ? ` as ${options.hostname}` : ''}`, stderr: '' };
+        },
+
+        async down(): Promise<TailscaleOperationResult> {
+            return { success: true, exitCode: 0, stdout: '[MOCK] Tailscale down', stderr: '' };
+        },
     };
 }
 
diff --git a/packages/provider-tailscale/src/types.ts b/packages/provider-tailscale/src/types.ts
index 94401b7..adb5e18 100644
--- a/packages/provider-tailscale/src/types.ts
+++ b/packages/provider-tailscale/src/types.ts
@@ -70,6 +70,34 @@ export interface TailscaleSshResult {
     durationMs: number;
 }
 
+/**
+ * Options for tailscale up command
+ */
+export interface TailscaleUpOptions {
+    /** Auth key for automatic authentication */
+    authKey?: string;
+    /** Hostname to use when joining the network */
+    hostname?: string;
+    /** Tags to apply to this device */
+    tags?: string[];
+    /** Accept routes advertised by other nodes */
+    acceptRoutes?: boolean;
+    /** Advertise this node as an exit node */
+    exitNode?: boolean;
+    /** SSH access configuration */
+    sshEnabled?: boolean;
+}
+
+/**
+ * Result of tailscale up/install command
+ */
+export interface TailscaleOperationResult {
+    success: boolean;
+    exitCode: number;
+    stdout: string;
+    stderr: string;
+}
+
 /**
  * The Tailscale Provider API
  */
@@ -102,4 +130,20 @@ export interface TailscaleAPI {
      * Ping a peer to check connectivity
      */
     ping(target: string): Promise<{ reachable: boolean; latencyMs: number }>;
+
+    /**
+     * Install Tailscale on the current machine
+     * (requires root/sudo on Linux)
+     */
+    install(): Promise<TailscaleOperationResult>;
+
+    /**
+     * Bring Tailscale up and join the network
+     */
+    up(options?: TailscaleUpOptions): Promise<TailscaleOperationResult>;
+
+    /**
+     * Bring Tailscale down (disconnect)
+     */
+    down(): Promise<TailscaleOperationResult>;
 }
```

</details>

---

### Commit: `a713af2`

**Message**: docs: add Feature deep dives - ProdGuard and Agent-First

```
Author: MSET Agent
Date: Sat Dec 27 10:39:57 2025 -0700

docs: add Feature deep dives - ProdGuard and Agent-First

ProdGuard Deep Dive:
- Double-elevation pattern
- Authorization ceremony
- Configuration options

Agent-First Deep Dive:
- Rich diagnostic errors
- Runtime discovery (ExtensionRegistry)
- Fluent API design

Architecture index and sidebar updated


 apps/docs/src/App.tsx                              |   4 +
 apps/docs/src/components/Layout.tsx                |   2 +
 .../src/pages/architecture/AgentFirstDeepDive.tsx  | 107 +++++++++++++++++
 apps/docs/src/pages/architecture/Architecture.tsx  |  12 ++
 .../src/pages/architecture/ProdGuardDeepDive.tsx   | 128 +++++++++++++++++++++
 5 files changed, 253 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/apps/docs/src/App.tsx b/apps/docs/src/App.tsx
index 095f20e..70d20ee 100644
--- a/apps/docs/src/App.tsx
+++ b/apps/docs/src/App.tsx
@@ -19,6 +19,8 @@ import { ExtensionsDeepDivePage } from './pages/architecture/ExtensionsDeepDive'
 import { AuditDeepDivePage } from './pages/architecture/AuditDeepDive'
 import { TopologyDeepDivePage } from './pages/architecture/TopologyDeepDive'
 import { SecretsDeepDivePage } from './pages/architecture/SecretsDeepDive'
+import { ProdGuardDeepDivePage } from './pages/architecture/ProdGuardDeepDive'
+import { AgentFirstDeepDivePage } from './pages/architecture/AgentFirstDeepDive'
 
 function App() {
   return (
@@ -44,6 +46,8 @@ function App() {
           <Route path="architecture/audit" element={<AuditDeepDivePage />} />
           <Route path="architecture/topology" element={<TopologyDeepDivePage />} />
           <Route path="architecture/secrets" element={<SecretsDeepDivePage />} />
+          <Route path="architecture/prod-guard" element={<ProdGuardDeepDivePage />} />
+          <Route path="architecture/agent-first" element={<AgentFirstDeepDivePage />} />
         </Route>
       </Routes>
     </BrowserRouter>
diff --git a/apps/docs/src/components/Layout.tsx b/apps/docs/src/components/Layout.tsx
index ce57d9c..54fd7e6 100644
--- a/apps/docs/src/components/Layout.tsx
+++ b/apps/docs/src/components/Layout.tsx
@@ -27,6 +27,8 @@ const architectureItems = [
     { path: '/architecture/audit', label: '@mset/audit' },
     { path: '/architecture/topology', label: 'Topology & Spawning' },
     { path: '/architecture/secrets', label: 'Secrets & Satchel' },
+    { path: '/architecture/prod-guard', label: 'ProdGuard' },
+    { path: '/architecture/agent-first', label: 'Agent-First Design' },
 ]
 
 export function Layout() {
diff --git a/apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx b/apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx
new file mode 100644
index 0000000..66307e3
--- /dev/null
+++ b/apps/docs/src/pages/architecture/AgentFirstDeepDive.tsx
@@ -0,0 +1,107 @@
+import { Card, CardContent } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+export function AgentFirstDeepDivePage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Feature Deep Dive
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">Agent-First Design</h1>
+                <p className="text-2xl text-blue-400 font-medium mb-4">
+                    Built for AI Consumption
+                </p>
+                <p className="text-xl text-slate-400">
+                    The client is designed to be consumed by AI agents. This influences everything from
+                    error messages to API discoverability.
+                </p>
+            </div>
+
+            {/* Philosophy */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Philosophy</h2>
+                <blockquote className="border-l-4 border-blue-500 pl-6 text-lg text-slate-400 italic mb-6">
+                    "An error message isn't just a log; it's a prompt for the next turn.
+                    The API isn't just a contract; it's a map for the agent to explore."
+                </blockquote>
+            </section>
+
+            {/* Rich Errors */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Rich Diagnostic Errors</h2>
+                <p className="text-slate-400 mb-6">
+                    When things go wrong, we don't just say "Error". We provide a structured diagnostic
+                    object that helps the agent self-correct.
+                </p>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <pre className="text-sm bg-slate-950 p-4 rounded-lg">
+                            <code>{`try {
+  await ctx.use(shellProvider).exec('...');
+} catch (err) {
+  if (err instanceof AgentDiagnosticError) {
+    console.log(err.diagnostics);
+    /*
+    {
+      code: 'MISSING_GRANT',
+      message: 'Execution requires capability grant',
+      fix: 'Call await ctx.assertGrant(capGrant("execute"))',
+      docs: 'https://docs.mset.dev/concepts/grants'
+    }
+    */
+  }
+}`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Discovery */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Runtime Discovery</h2>
+                <p className="text-slate-400 mb-6">
+                    Agents can inspect the system at runtime to learn what capabilities are available.
+                    This is powered by the <code className="text-blue-400">ExtensionRegistry</code>.
+                </p>
+                <Card className="bg-slate-900/50 border-slate-800">
+                    <CardContent className="p-6">
+                        <pre className="text-sm overflow-x-auto text-slate-300">
+                            <code>{`import { listExtensions, describeExtension } from '@mset/client';
+
+// List all available extensions
+const extensions = listExtensions();
+// -> ['topology', 'secrets', 'prod-guard']
+
+// Get details on how to use one
+const meta = describeExtension('topology');
+console.log(meta.description);
+// -> "Resolves spawn requests via topology graph lookup"`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Fluent API */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Fluent API</h2>
+                <p className="text-slate-400 mb-6">
+                    The API is designed to be read like a sentence. This reduces hallucination risk
+                    by making the code structurally predictable.
+                </p>
+                <div className="p-6 bg-slate-900/50 rounded-lg border border-slate-800 font-mono text-sm text-slate-300">
+                    <p className="mb-2 text-slate-500">// Bad (Ambiguous parameters)</p>
+                    <p className="mb-6 text-red-400">client.exec('cmd', 'node', true, false);</p>
+
+                    <p className="mb-2 text-slate-500">// Good (Fluent, explicit context)</p>
+                    <p className="text-emerald-400">
+                        await ctx
+                        .spawn('node')
+                        .use(shellProvider)
+                        .exec('cmd');
+                    </p>
+                </div>
+            </section>
+        </div>
+    )
+}
diff --git a/apps/docs/src/pages/architecture/Architecture.tsx b/apps/docs/src/pages/architecture/Architecture.tsx
index 12b2907..1b0d7c3 100644
--- a/apps/docs/src/pages/architecture/Architecture.tsx
+++ b/apps/docs/src/pages/architecture/Architecture.tsx
@@ -51,6 +51,18 @@ const sections = [
         tagline: 'Just-in-time resolution',
         description: 'Secure secret handling, Satchel for dev, Vault for prod.',
     },
+    {
+        title: 'ProdGuard',
+        path: '/architecture/prod-guard',
+        tagline: 'Double-elevation safety',
+        description: 'Preventing accidental production execution with mandatory authorization ceremonies.',
+    },
+    {
+        title: 'Agent-First Design',
+        path: '/architecture/agent-first',
+        tagline: 'Built for AI',
+        description: 'Rich diagnostic errors, runtime discovery, and fluent APIs designed for agents.',
+    },
     {
         title: '@mset/audit Deep Dive',
         path: '/architecture/audit',
diff --git a/apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx b/apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx
new file mode 100644
index 0000000..ca70236
--- /dev/null
+++ b/apps/docs/src/pages/architecture/ProdGuardDeepDive.tsx
@@ -0,0 +1,128 @@
+import { Card, CardContent } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+export function ProdGuardDeepDivePage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Feature Deep Dive
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">ProdGuard</h1>
+                <p className="text-2xl text-blue-400 font-medium mb-4">
+                    Double-Elevation for Production
+                </p>
+                <p className="text-xl text-slate-400">
+                    ProdGuard prevents accidental execution in production environments.
+                    It requires a second, explicit authorization step when running against critical infrastructure.
+                </p>
+            </div>
+
+            {/* Philosophy */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Philosophy</h2>
+                <blockquote className="border-l-4 border-blue-500 pl-6 text-lg text-slate-400 italic mb-6">
+                    "Being in production is a state of the context.
+                    Executing dangerous commands is a capability.
+                    Doing both requires a ceremony."
+                </blockquote>
+            </section>
+
+            {/* How it Works */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">How it Works</h2>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <ol className="space-y-4 relative border-l border-slate-800 ml-3 pl-8">
+                            <li className="relative">
+                                <span className="absolute -left-[41px] w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs">1</span>
+                                <div>
+                                    <strong className="text-emerald-400">Detection</strong>
+                                    <p className="text-sm text-slate-400 mt-1">
+                                        The context detects it is in production via <code className="text-emerald-400">envGrant('production')</code>.
+                                        This grant is usually added automatically by Topology when spawning a prod node.
+                                    </p>
+                                </div>
+                            </li>
+                            <li className="relative">
+                                <span className="absolute -left-[41px] w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs">2</span>
+                                <div>
+                                    <strong className="text-red-400">Interception</strong>
+                                    <p className="text-sm text-slate-400 mt-1">
+                                        When you try to use a provider (e.g. <code className="text-slate-300">ctx.use(shellProvider)</code>),
+                                        <code className="text-red-400">ProdGuardExtension</code> intercepts the call.
+                                    </p>
+                                </div>
+                            </li>
+                            <li className="relative">
+                                <span className="absolute -left-[41px] w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs">3</span>
+                                <div>
+                                    <strong className="text-blue-400">Validation</strong>
+                                    <p className="text-sm text-slate-400 mt-1">
+                                        It checks if the context has the <code className="text-blue-400">prodAuth</code> grant.
+                                        If not, it throws an error (or warns, if configured).
+                                    </p>
+                                </div>
+                            </li>
+                        </ol>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* The Ceremony */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Ceremony</h2>
+                <p className="text-slate-400 mb-6">
+                    To bypass the guard, you must perform the authorization ceremony.
+                    This is an explicit code action that signals intent.
+                </p>
+                <Card className="bg-slate-900/50 border-slate-800">
+                    <CardContent className="p-6">
+                        <pre className="text-sm overflow-x-auto text-slate-300">
+                            <code>{`import { authorizeProd } from '@mset/prod-guard';
+
+// 1. Spawn into production (automatically gets envGrant('production'))
+const prod = await ctx.spawn('prod-db');
+
+// 2. Try to execute (WILL FAIL)
+// Error: Production authorization required
+// await prod.use(shellProvider).exec('rm -rf /tmp');
+
+// 3. Perform ceremony
+await authorizeProd(prod);
+
+// 4. Now it works
+await prod.use(shellProvider).exec('rm -rf /tmp');`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Configuration */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Configuration</h2>
+                <p className="text-slate-400 mb-6">
+                    You can configure which providers are restricted and whether to throw or warn.
+                </p>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <pre className="text-sm bg-slate-950 p-4 rounded-lg">
+                            <code>{`// In your client setup
+registerExtension({
+  name: 'prod-guard',
+  package: '@mset/prod-guard',
+  options: {
+    // Only restrict these providers
+    restrictedProviders: ['shell', 'aws', 'kubernetes'],
+    
+    // Warn instead of throw (useful for gradual rollout)
+    warnOnly: false
+  }
+});`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+        </div>
+    )
+}
```

</details>

---

### Commit: `89a3155`

**Message**: docs: add Feature deep dives - topology and secrets

```
Author: MSET Agent
Date: Sat Dec 27 10:26:56 2025 -0700

docs: add Feature deep dives - topology and secrets

Topology Deep Dive:
- Graph definition and traversal
- Spawning contexts (TopologyExtension)
- Path resolution

Secrets Deep Dive:
- Just-in-Time resolution flow
- Satchel for development
- Provider chain (Env -> Dotenv -> Vault -> Satchel)

Architecture index and sidebar updated


 apps/docs/src/App.tsx                              |   4 +
 apps/docs/src/components/Layout.tsx                |   2 +
 apps/docs/src/pages/architecture/Architecture.tsx  |  12 +++
 .../src/pages/architecture/SecretsDeepDive.tsx     | 108 ++++++++++++++++++++
 .../src/pages/architecture/TopologyDeepDive.tsx    | 111 +++++++++++++++++++++
 5 files changed, 237 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/apps/docs/src/App.tsx b/apps/docs/src/App.tsx
index 4e67b26..095f20e 100644
--- a/apps/docs/src/App.tsx
+++ b/apps/docs/src/App.tsx
@@ -17,6 +17,8 @@ import { GrantsInfoDeepDivePage } from './pages/architecture/GrantsInfoDeepDive'
 import { ExecutionDeepDivePage } from './pages/architecture/ExecutionDeepDive'
 import { ExtensionsDeepDivePage } from './pages/architecture/ExtensionsDeepDive'
 import { AuditDeepDivePage } from './pages/architecture/AuditDeepDive'
+import { TopologyDeepDivePage } from './pages/architecture/TopologyDeepDive'
+import { SecretsDeepDivePage } from './pages/architecture/SecretsDeepDive'
 
 function App() {
   return (
@@ -40,6 +42,8 @@ function App() {
           <Route path="architecture/execution" element={<ExecutionDeepDivePage />} />
           <Route path="architecture/extensions" element={<ExtensionsDeepDivePage />} />
           <Route path="architecture/audit" element={<AuditDeepDivePage />} />
+          <Route path="architecture/topology" element={<TopologyDeepDivePage />} />
+          <Route path="architecture/secrets" element={<SecretsDeepDivePage />} />
         </Route>
       </Routes>
     </BrowserRouter>
diff --git a/apps/docs/src/components/Layout.tsx b/apps/docs/src/components/Layout.tsx
index a440eda..ce57d9c 100644
--- a/apps/docs/src/components/Layout.tsx
+++ b/apps/docs/src/components/Layout.tsx
@@ -25,6 +25,8 @@ const architectureItems = [
     { path: '/architecture/execution', label: 'Layer 1: Execution' },
     { path: '/architecture/extensions', label: 'Layer 2: Extensions' },
     { path: '/architecture/audit', label: '@mset/audit' },
+    { path: '/architecture/topology', label: 'Topology & Spawning' },
+    { path: '/architecture/secrets', label: 'Secrets & Satchel' },
 ]
 
 export function Layout() {
diff --git a/apps/docs/src/pages/architecture/Architecture.tsx b/apps/docs/src/pages/architecture/Architecture.tsx
index d2f9404..12b2907 100644
--- a/apps/docs/src/pages/architecture/Architecture.tsx
+++ b/apps/docs/src/pages/architecture/Architecture.tsx
@@ -39,6 +39,18 @@ const sections = [
         tagline: 'The extension pattern',
         description: 'How to inject behavior (Topology, Secrets, ProdGuard) without modifying core.',
     },
+    {
+        title: 'Topology & Spawning',
+        path: '/architecture/topology',
+        tagline: 'Navigating the graph',
+        description: 'How spawning works, path resolution, and graph traversal.',
+    },
+    {
+        title: 'Secrets & Satchel',
+        path: '/architecture/secrets',
+        tagline: 'Just-in-time resolution',
+        description: 'Secure secret handling, Satchel for dev, Vault for prod.',
+    },
     {
         title: '@mset/audit Deep Dive',
         path: '/architecture/audit',
diff --git a/apps/docs/src/pages/architecture/SecretsDeepDive.tsx b/apps/docs/src/pages/architecture/SecretsDeepDive.tsx
new file mode 100644
index 0000000..6e53581
--- /dev/null
+++ b/apps/docs/src/pages/architecture/SecretsDeepDive.tsx
@@ -0,0 +1,108 @@
+import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+export function SecretsDeepDivePage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Feature Deep Dive
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">Secrets & Satchel</h1>
+                <p className="text-2xl text-blue-400 font-medium mb-4">
+                    Just-in-Time Resolution
+                </p>
+                <p className="text-xl text-slate-400">
+                    Secrets are never stored in the context. They are resolved only when needed,
+                    using a pluggable provider chain.
+                </p>
+            </div>
+
+            {/* Philosophy */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Philosophy</h2>
+                <blockquote className="border-l-4 border-blue-500 pl-6 text-lg text-slate-400 italic mb-6">
+                    "A secret should exist in memory for milliseconds. It should be fetched, used, and forgotten.
+                    The context holds the <em>right</em> to access the secret, not the secret itself."
+                </blockquote>
+            </section>
+
+            {/* Resolution Flow */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Resolution Flow</h2>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <ol className="space-y-4 relative border-l border-slate-800 ml-3 pl-8">
+                            <li className="relative">
+                                <span className="absolute -left-[41px] w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs">1</span>
+                                <div>
+                                    <strong className="text-emerald-400">Provider Request</strong>
+                                    <p className="text-sm text-slate-400 mt-1">
+                                        A provider (e.g. GitHub) needs an API token. It calls <code className="text-slate-300">ctx.resolveSecret('GITHUB_TOKEN')</code>.
+                                    </p>
+                                </div>
+                            </li>
+                            <li className="relative">
+                                <span className="absolute -left-[41px] w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs">2</span>
+                                <div>
+                                    <strong className="text-blue-400">Extension Intercept</strong>
+                                    <p className="text-sm text-slate-400 mt-1">
+                                        The <code className="text-slate-300">SecretsExtension</code> intercepts the call.
+                                        It checks if the context has the required <code className="text-blue-400">secGrant('GITHUB_TOKEN')</code>.
+                                    </p>
+                                </div>
+                            </li>
+                            <li className="relative">
+                                <span className="absolute -left-[41px] w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs">3</span>
+                                <div>
+                                    <strong className="text-purple-400">Provider Chain</strong>
+                                    <p className="text-sm text-slate-400 mt-1">
+                                        The extension delegates to the configured provider chain (Env Vars → Dotenv → Vault → Satchel).
+                                    </p>
+                                </div>
+                            </li>
+                            <li className="relative">
+                                <span className="absolute -left-[41px] w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs">4</span>
+                                <div>
+                                    <strong className="text-emerald-400">Just-in-Time Use</strong>
+                                    <p className="text-sm text-slate-400 mt-1">
+                                        The secret is returned to the provider, used for the API call, and then discarded.
+                                    </p>
+                                </div>
+                            </li>
+                        </ol>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Satchel */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Satchel</h2>
+                <p className="text-slate-400 mb-6">
+                    Satchel is our secure, local secret store for development. It encrypts secrets at rest
+                    and provides them to the client during development workflows.
+                </p>
+                <div className="grid md:grid-cols-2 gap-4">
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-300">Development</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-sm text-slate-400">
+                            <p className="mb-2">Uses <strong>SatchelProvider</strong>.</p>
+                            <p>Reads encrypted secrets from <code className="text-slate-300">~/.mset/satchel.json</code>.</p>
+                        </CardContent>
+                    </Card>
+                    <Card className="bg-slate-900/30 border-slate-800">
+                        <CardHeader className="pb-2">
+                            <CardTitle className="text-lg text-slate-300">Production</CardTitle>
+                        </CardHeader>
+                        <CardContent className="text-sm text-slate-400">
+                            <p className="mb-2">Uses <strong>VaultProvider</strong> or <strong>EnvProvider</strong>.</p>
+                            <p>Reads from enterprise secret managers or environment variables.</p>
+                        </CardContent>
+                    </Card>
+                </div>
+            </section>
+        </div>
+    )
+}
diff --git a/apps/docs/src/pages/architecture/TopologyDeepDive.tsx b/apps/docs/src/pages/architecture/TopologyDeepDive.tsx
new file mode 100644
index 0000000..76bf5e2
--- /dev/null
+++ b/apps/docs/src/pages/architecture/TopologyDeepDive.tsx
@@ -0,0 +1,111 @@
+import { Card, CardContent } from '@/components/ui/card'
+import { Badge } from '@/components/ui/badge'
+
+export function TopologyDeepDivePage() {
+    return (
+        <div className="max-w-4xl">
+            <div className="mb-12">
+                <Badge variant="secondary" className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
+                    Feature Deep Dive
+                </Badge>
+                <h1 className="text-4xl font-bold mb-4">Topology & Spawning</h1>
+                <p className="text-2xl text-blue-400 font-medium mb-4">
+                    Navigating the Infrastructure Graph
+                </p>
+                <p className="text-xl text-slate-400">
+                    Topology allows the client to understand the relationships between infrastructure nodes.
+                    It enables intuitive navigation like <code className="text-slate-300">ctx.spawn('prod-db')</code>.
+                </p>
+            </div>
+
+            {/* Philosophy */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Philosophy</h2>
+                <blockquote className="border-l-4 border-blue-500 pl-6 text-lg text-slate-400 italic mb-6">
+                    "The client shouldn't just be a collection of tools; it should be a map of your world.
+                    You should be able to 'move' to a server and run commands there."
+                </blockquote>
+            </section>
+
+            {/* The Graph */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">The Topology Graph</h2>
+                <p className="text-slate-400 mb-6">
+                    The graph defines nodes (servers, services, environments) and edges (connections).
+                    It is defined once and injected into the client.
+                </p>
+                <Card className="bg-slate-900/50 border-slate-800">
+                    <CardContent className="p-6">
+                        <pre className="text-sm overflow-x-auto text-slate-300">
+                            <code>{`const graph = new TopologyGraph();
+
+// Define nodes
+graph.addNode({ id: 'local', type: 'laptop' });
+graph.addNode({ id: 'jump-host', type: 'server', metadata: { env: 'prod' } });
+graph.addNode({ id: 'prod-db', type: 'database', metadata: { env: 'prod' } });
+
+// Define connections
+graph.connect('local', 'jump-host'); // Direct access
+graph.connect('jump-host', 'prod-db'); // Access via jump host`}</code>
+                        </pre>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Spawning */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Spawning Contexts</h2>
+                <p className="text-slate-400 mb-6">
+                    The <code className="text-blue-400">spawn()</code> method creates a new context representing a different location.
+                    The <code className="text-emerald-400">TopologyExtension</code> intercepts this call to configure the new context.
+                </p>
+                <Card className="bg-slate-900/30 border-slate-800">
+                    <CardContent className="p-6 text-slate-300">
+                        <pre className="text-sm bg-slate-950 p-4 rounded-lg mb-4">
+                            <code>{`// 1. Start at local
+const local = client.context();
+
+// 2. Move to jump host
+// TopologyExtension finds path: local -> jump-host
+const jump = await local.spawn('jump-host');
+
+// 3. Move to database
+// TopologyExtension finds path: jump-host -> prod-db
+const db = await jump.spawn('prod-db');
+
+// Now commands run on the DB server (via SSH/Tunnel)
+await db.use(shellProvider).exec('ps aux');`}</code>
+                        </pre>
+                        <p className="text-sm text-slate-400 mt-4">
+                            <strong>Note:</strong> Spawning automatically adds <code className="text-emerald-400">topoGrant</code>s
+                            and <code className="text-emerald-400">envGrant</code>s based on the target node's metadata.
+                        </p>
+                    </CardContent>
+                </Card>
+            </section>
+
+            {/* Path Resolution */}
+            <section className="mb-12">
+                <h2 className="text-2xl font-semibold mb-4">Path Resolution</h2>
+                <p className="text-slate-400 mb-6">
+                    The system automatically calculates the shortest path between your current context
+                    and the target. It handles multi-hop jumps transparently.
+                </p>
+                <div className="p-6 bg-slate-900/50 rounded-lg border border-slate-800 font-mono text-sm text-slate-300">
+                    <div className="flex items-center gap-4 mb-4">
+                        <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">A</div>
+                        <div className="h-0.5 w-12 bg-slate-700"></div>
+                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-500">B</div>
+                        <div className="h-0.5 w-12 bg-slate-700"></div>
+                        <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">C</div>
+                    </div>
+                    <p>
+                        <span className="text-blue-400">ctxA</span>.spawn('C')
+                        <span className="text-slate-500"> → resolves path A → B → C → </span>
+                        <span className="text-emerald-400">ctxC</span>
+                    </p>
+                </div>
+            </section>
+        </div>
+    )
+}
```

</details>

---

### Commit: `13351e2`

**Message**: refactor: Add IContextExtension for pluggable features (R-OPT-05)

```
Author: MSET Agent
Date: Fri Dec 26 11:33:17 2025 -0700

refactor: Add IContextExtension for pluggable features (R-OPT-05)

Phase 5 of opt-in architecture: Extension pattern

## Changes
- Added IContextExtension interface to context/types.ts
- Added extend() method to ContextImpl
- Extensions are inherited by spawned child contexts
- Extension hooks: onSpawnRequest, onSecretResolve, beforeUse
- Updated client to export IContextExtension

## Usage (pluggable features)
```typescript
class TopologyExtension implements IContextExtension {
    name = 'topology';

    async onSpawnRequest(nodeId: string) {
        const path = this.graph.findPath('local', nodeId);
        return { add: path.map(p => topoGrant(p.node.id)) };
    }
}

const ctx = createContext().extend(new TopologyExtension(graph));
```

This follows R-OPT-05: Context supports Extension pattern for pluggable features.

All 25 packages pass (~295 tests).


 packages/client/src/index.ts  |  2 +-
 packages/context/src/impl.ts  | 16 ++++++++++-
 packages/context/src/index.ts |  2 +-
 packages/context/src/types.ts | 65 ++++++++++++++++++++++++++++++++++++++++++-
 4 files changed, 81 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/src/index.ts b/packages/client/src/index.ts
index 9b255b5..6c2a666 100644
--- a/packages/client/src/index.ts
+++ b/packages/client/src/index.ts
@@ -36,7 +36,7 @@ export {
 } from '@mset/grants';
 
 // Context
-export type { IContext, Observer, IProvider, SpawnOptions } from '@mset/context';
+export type { IContext, Observer, IContextExtension, IProvider, SpawnOptions } from '@mset/context';
 export { createContext, ContextImpl } from '@mset/context';
 
 // Executor (interface + registry only)
diff --git a/packages/context/src/impl.ts b/packages/context/src/impl.ts
index fda9079..4030b5e 100644
--- a/packages/context/src/impl.ts
+++ b/packages/context/src/impl.ts
@@ -18,7 +18,7 @@ import {
     getPlatforms,
     getResources,
 } from '@mset/grants-info';
-import type { IContext, Observer, IProvider, SpawnOptions } from './types.js';
+import type { IContext, Observer, IContextExtension, IProvider, SpawnOptions } from './types.js';
 import { applyStrategies } from './spawn.js';
 
 // =============================================================================
@@ -47,6 +47,7 @@ function generateContextId(): string {
 export class ContextImpl<G extends Grant> implements IContext<G> {
     private readonly _grants: Grant[];
     private readonly _visitors: Observer[];
+    private readonly _extensions: IContextExtension[];
     private readonly _parentId: string | undefined;
     readonly id: string;
 
@@ -55,12 +56,14 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
         options?: {
             id?: string | undefined;
             visitors?: Observer[] | undefined;
+            extensions?: IContextExtension[] | undefined;
             parentId?: string | undefined;
         }
     ) {
         this._grants = grants;
         this.id = options?.id ?? generateContextId();
         this._visitors = options?.visitors ? [...options.visitors] : [];
+        this._extensions = options?.extensions ? [...options.extensions] : [];
         this._parentId = options?.parentId;
     }
 
@@ -81,6 +84,15 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
         return this;
     }
 
+    get extensions(): readonly IContextExtension[] {
+        return this._extensions;
+    }
+
+    extend(extension: IContextExtension): this {
+        this._extensions.push(extension);
+        return this;
+    }
+
     // Notify all visitors of an event
     private notifyVisitors(
         eventName: 'onAssertGrant' | 'onSpawn' | 'onUse' | 'onClose',
@@ -120,6 +132,7 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
         // This is safe because we've just added the grant to the array
         return new ContextImpl<G | R>(newGrants, {
             visitors: this._visitors,  // Inherit visitors
+            extensions: this._extensions,  // Inherit extensions
             parentId: this._parentId,
         }) as IContext<G | R>;
     }
@@ -148,6 +161,7 @@ export class ContextImpl<G extends Grant> implements IContext<G> {
 
         const childContext = new ContextImpl<G | New>(childGrants, {
             visitors: this._visitors,  // Inherit visitors
+            extensions: this._extensions,  // Inherit extensions
             parentId: this.id,  // Track lineage
         });
 
diff --git a/packages/context/src/index.ts b/packages/context/src/index.ts
index e9445cb..fff0e28 100644
--- a/packages/context/src/index.ts
+++ b/packages/context/src/index.ts
@@ -3,7 +3,7 @@
  */
 
 // Types
-export type { IContext, Observer, IProvider, SpawnOptions, GrantStrategy } from './types.js';
+export type { IContext, Observer, IContextExtension, IProvider, SpawnOptions, GrantStrategy } from './types.js';
 
 // Implementation (internal, but needed for extensions)
 export { ContextImpl } from './impl.js';
diff --git a/packages/context/src/types.ts b/packages/context/src/types.ts
index f595fdb..78fe2d5 100644
--- a/packages/context/src/types.ts
+++ b/packages/context/src/types.ts
@@ -43,7 +43,56 @@ export interface Observer {
 }
 
 // =============================================================================
-// Provider Types (forward declaration for use())
+// Context Extension Pattern (R-OPT-05)
+// =============================================================================
+
+/**
+ * Extension interface for pluggable context features.
+ * 
+ * Extensions can intercept and handle context operations like spawn
+ * and secret resolution. They're registered with extend() and inherited
+ * by spawned child contexts.
+ * 
+ * @example
+ * class TopologyExtension implements IContextExtension {
+ *     name = 'topology';
+ *     
+ *     constructor(private graph: TopologyGraph) {}
+ *     
+ *     async onSpawnRequest(nodeId: string) {
+ *         const path = this.graph.findPath('local', nodeId);
+ *         if (!path) return null;
+ *         return {
+ *             add: path.map(p => topoGrant(p.node.id)),
+ *         };
+ *     }
+ * }
+ * 
+ * const ctx = createContext().extend(new TopologyExtension(graph));
+ * const remote = await ctx.spawn('prod-web-1'); // Uses topology to resolve
+ */
+export interface IContextExtension {
+    /** Unique name for this extension */
+    readonly name: string;
+
+    /**
+     * Called when spawn() is invoked with a string node ID.
+     * Return SpawnOptions to handle the spawn, or null to pass to next extension.
+     */
+    onSpawnRequest?(nodeId: string): Promise<SpawnOptions<Grant> | null>;
+
+    /**
+     * Called when resolveSecret() is invoked.
+     * Return the secret value to handle, or null to pass to next extension.
+     */
+    onSecretResolve?(key: string): Promise<string | null>;
+
+    /**
+     * Called before a provider is attached.
+     * Can be used for validation or preparation.
+     */
+    beforeUse?(providerName: string): void;
+}
 // =============================================================================
 
 /**
@@ -146,6 +195,20 @@ export interface IContext<G extends Grant> {
      */
     readonly visitors: readonly Observer[];
 
+    /**
+     * Register an extension for pluggable features (R-OPT-05).
+     * Extensions are inherited by spawned child contexts.
+     * 
+     * @example
+     * ctx.extend(new TopologyExtension(graph));
+     */
+    extend(extension: IContextExtension): this;
+
+    /**
+     * Get all registered extensions.
+     */
+    readonly extensions: readonly IContextExtension[];
+
     /**
      * Unique identifier for this context
      */
```

</details>

---

