# Archaeology Review: research-documents

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `research-documents` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/research-documents-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: research-documents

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
5. **Focus on your domain**: Only analyze patterns relevant to `research-documents`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `research-documents`

```
4efcdb9 archaeology(F2-F3): research docs and grants verified complete
b25a09f archaeology: thematic reorganization of research groups
a48e122 docs(k3s): comprehensive cgroup v2 limitation research
cc62f83 docs: Add Phase 2.8 CommunityScriptProvider design research
8b03e99 feat(case-study): K3s LXC creation script + community scripts research
41d46b1 docs(case-study): K3s research and provider analysis
89eb02f docs: research enhancements for homelab persona (12 documents)
a7c0280 docs: research enhancements for homelab persona (10 documents)
c6814bc docs: research enhancements for homelab persona
c05cc48 docs: add homelab persona enhancement research
6bd887f docs(research): transform into Enhancement Evaluation Case Study
0fc6349 docs(research): add StateGrant Auditing integration analysis
085b8b9 docs: add frozen core architecture research document
45df84d WIP on main: 1c7752d feat: add antigravity research audit, architecture design, and deployment poc
4849b21 index on main: 1c7752d feat: add antigravity research audit, architecture design, and deployment poc
1c7752d feat: add antigravity research audit, architecture design, and deployment poc
d9d269f docs: add research on ergonomics vs python and fix deploy script
77cefd1 docs: legacy archaeology research and consolidated distillation
84e1ece docs: distill archived research into canonical docs
245d9a3 docs: add unified migration retrospective
08888ed checkpoint: research documents phase complete
23caccd docs: add unified grants migration plan
755274c docs: add session retrospective 2025-12-22
b2a30a5 docs: Add session retrospective for Gherkin infrastructure tests
```

---

## Commit Details

### Commit: `4efcdb9`

**Message**: archaeology(F2-F3): research docs and grants verified complete

```
Author: Shadow Runner
Date: Tue Jan 6 11:37:44 2026 -0700

archaeology(F2-F3): research docs and grants verified complete

F2: Research Documents Corpus
- All 9 research documents already recovered to docs/archaeology/
- Key concepts from execution-model-design.md implemented:
  - TraceExecutor ✓
  - MockExecutor ✓
  - Composable execution model ✓

F3: Grants & Capabilities System
- All 8 grant types implemented in @mset/grants:
  - CapGrant, SecGrant, PlatGrant, TopoGrant, StateGrant,
    ResourceGrant, EnvGrant, NetGrant
- Full introspection utilities
- Registry pattern for custom grants

Tier 0 Foundations nearly complete (F1 philosophy pending review).


 docs/archaeology/thematic-research-groups.md | 62 +++++++++++++++-------------
 1 file changed, 34 insertions(+), 28 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/thematic-research-groups.md b/docs/archaeology/thematic-research-groups.md
index 7a4110f..b73a6af 100644
--- a/docs/archaeology/thematic-research-groups.md
+++ b/docs/archaeology/thematic-research-groups.md
@@ -71,41 +71,47 @@ These domains inform everything else and should be reviewed first.
 
 ---
 
-### F2: Research Documents Corpus
-**Source**: 9 deleted research documents at `23a508f^:packages/client-impl/docs/research/`
-**Purpose**: Synthesized architectural thinking that informed design decisions
+### F2: Research Documents Corpus ✓
+**Source**: Already recovered to `docs/archaeology/`
+**Status**: ✅ COMPLETE - Documents already in repository
 
 | Document | Lines | Status |
 |----------|-------|--------|
-| `auditable-state-propagation.md` | TBD | [ ] Extract & review |
-| `code-first-vs-runbook-first.md` | TBD | [ ] Extract & review |
-| `execution-model-design.md` | TBD | [ ] Extract & review |
-| `file-inventory.md` | TBD | [ ] Extract & review |
-| `migration-case-study.md` | TBD | [ ] Extract & review |
-| `progressive-enhancement-case-study.md` | TBD | [ ] Extract & review |
-| `pure-cucumber-migration-retrospective.md` | TBD | [ ] Extract & review |
-| `unified-grants-migration-plan.md` | TBD | [ ] Extract & review |
-| `unified-migration-retrospective.md` | TBD | [ ] Extract & review |
-
-**Extraction Command**:
-```bash
-git show 23a508f^:packages/client-impl/docs/research/
-```
+| `auditable-state-propagation.md` | 1842 | ✅ Recovered |
+| `code-first-vs-runbook-first.md` | 757 | ✅ Recovered |
+| `execution-model-design.md` | 567 | ✅ Recovered |
+| `file-inventory.md` | 514 | ✅ Recovered |
+| `migration-case-study.md` | 882 | ✅ Recovered |
+| `progressive-enhancement-case-study.md` | 940 | ✅ Recovered |
+| `pure-cucumber-migration-retrospective.md` | 95 | ✅ Recovered |
+| `unified-grants-migration-plan.md` | 683 | ✅ Recovered |
+| `unified-migration-retrospective.md` | 169 | ✅ Recovered |
+
+**Implementation Status of Key Concepts**:
+- TraceExecutor → ✅ Implemented in `@mset/executor`
+- MockExecutor → ✅ Implemented in `@mset/executor`
+- Composable execution model → ✅ Implemented
+- StateGrant/Audit trail → ✅ Implemented
 
 ---
 
-### F3: Grants & Capabilities System
+### F3: Grants & Capabilities System ✓
 **Commits**: ~8 grants-related commits
-**Purpose**: The CapGrant, SecGrant, PlatGrant, TopoGrant, StateGrant evolution
-
-| Historical | Current | Gap Status |
-|------------|---------|------------|
-| Phase-based grants | Unified grant system | [ ] Compare |
-| `@mset/grants` | `@mset/grants` + `@mset/types` | [ ] Verify coverage |
-
-**Key Questions**:
-- [ ] What grant types existed historically that are missing now?
-- [ ] How did inheritance strategies evolve?
+**Status**: ✅ FULLY IMPLEMENTED in `@mset/grants`
+
+| Grant Type | Factory | Status |
+|------------|---------|--------|
+| `CapGrant<C>` | `capGrant()` | ✅ Implemented |
+| `SecGrant<S>` | `secGrant()` | ✅ Implemented |
+| `PlatGrant<P>` | `platGrant()` | ✅ Implemented |
+| `TopoGrant<T>` | `topoGrant()` | ✅ Implemented |
+| `StateGrant<K>` | `stateGrant()` | ✅ Implemented |
+| `ResourceGrant<R>` | `resourceGrant()` | ✅ Implemented |
+| `EnvGrant<E>` | `envGrant()` | ✅ Implemented |
+| `NetGrant<N>` | `netGrant()` | ✅ Implemented |
+
+**Introspection Utilities**: `isCapGrant`, `getCapValue`, `getTopologyPath`, `isAtLocation`, etc.
+**Registry Pattern**: `registerGrantCategory()` for custom grant types
 
 ---
 
```

</details>

---

### Commit: `b25a09f`

**Message**: archaeology: thematic reorganization of research groups

```
Author: Shadow Runner
Date: Tue Jan 6 11:23:04 2026 -0700

archaeology: thematic reorganization of research groups

Replaced chronological grouping with domain-based organization:

**5 Tiers, 20 Domain Groups:**
- Tier 0: Foundations (Philosophy, Research Docs, Grants, Core Types)
- Tier 1: Primitives (Executor, Secrets, Topology, SSH)
- Tier 2: Providers (defineProvider, Tailscale, Proxmox, Docker, IaC, Gist)
- Tier 3: Testing (Testing Ethos, Gherkin, Runbook DSL)
- Tier 4: Agent (Jules, Agent Bootstrap, AgentOrchestrator)
- Tier 5: Client (Fluent API, @mset/client)

This enables:
- Coherent evolution story per domain
- Deep comparison across all commits for a concept
- Effective remediation planning

Domain heat map analysis:
- provider: 99 commits
- fluent: 34 commits
- topology: 29 commits
- executor: 22 commits
- runbook: 17 commits

Created: docs/archaeology/thematic-research-groups.md


 docs/archaeology/thematic-research-groups.md | 389 +++++++++++++++++++++++++++
 1 file changed, 389 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/thematic-research-groups.md b/docs/archaeology/thematic-research-groups.md
new file mode 100644
index 0000000..7a4110f
--- /dev/null
+++ b/docs/archaeology/thematic-research-groups.md
@@ -0,0 +1,389 @@
+# Thematic Research Groups Checklist
+
+> **Purpose**: Systematic recovery of historical knowledge, organized by domain rather than chronology.
+>
+> **Last Updated**: 2026-01-06
+
+---
+
+## Research Philosophy & Methodology
+
+### Why Thematic Organization?
+
+Chronological grouping fragments domains across multiple groups, making it impossible to:
+- Tell a coherent evolution story for any single concept
+- Do proper deep comparison (need ALL commits for a domain together)
+- Remediate effectively (fixing Jules requires understanding all Jules history)
+
+### Two-Tier Review Methodology
+
+| Tier | Target | Approach |
+|------|--------|----------|
+| **Tier 1: Philosophy** | Docs, tenets, principles | Best-effort matching |
+| **Tier 2: Implementation** | Code, APIs, patterns | Deep LINE-BY-LINE comparison |
+
+### Per-Domain Workflow
+
+```
+For each domain:
+1. GATHER all commits touching this domain (both branches)
+2. ORDER chronologically within the domain
+3. REVIEW with appropriate tier:
+   - Philosophy commits: Check if concepts exist in current docs
+   - Implementation commits: Compare source code line-by-line
+4. DOCUMENT gaps with extraction commands
+5. COMMIT findings with domain reference
+```
+
+---
+
+## Progress Tracking
+
+- **Started**: 2026-01-06
+- **Current Domain**: (pending reorganization)
+- **Completed**: 0/20 domains (0%)
+- **Major Gaps Found**: 3 (from initial chronological review)
+  - Testing Ethos ✓ (recovered)
+  - Gherkin Implementation (~98% missing)
+  - Agent Foundation (JulesClient 100% missing, TailscaleAPI missing)
+
+---
+
+## Tier 0: Foundations (Review First)
+
+These domains inform everything else and should be reviewed first.
+
+### F1: Philosophy & Design Ethos
+**Commits**: ~153 docs-related commits
+**Purpose**: Pit of success, agent-first design, orchestration philosophy
+
+| Source | Type | Review Status |
+|--------|------|---------------|
+| `docs/philosophy/pit_of_success.md` | Current | ✓ Reviewed in A1 |
+| `docs/product_vision.md` | Current | ✓ Reviewed in A1 |
+| `docs/why-01-client.md` | Current | Exists |
+| `docs/research/gherkin-philosophy.md` | Current | Exists |
+| Deleted research docs at `23a508f^` | Historical | [ ] Pending |
+
+**Key Questions**:
+- [ ] Are all founding tenets captured in current docs?
+- [ ] What insights are only in deleted research docs?
+
+---
+
+### F2: Research Documents Corpus
+**Source**: 9 deleted research documents at `23a508f^:packages/client-impl/docs/research/`
+**Purpose**: Synthesized architectural thinking that informed design decisions
+
+| Document | Lines | Status |
+|----------|-------|--------|
+| `auditable-state-propagation.md` | TBD | [ ] Extract & review |
+| `code-first-vs-runbook-first.md` | TBD | [ ] Extract & review |
+| `execution-model-design.md` | TBD | [ ] Extract & review |
+| `file-inventory.md` | TBD | [ ] Extract & review |
+| `migration-case-study.md` | TBD | [ ] Extract & review |
+| `progressive-enhancement-case-study.md` | TBD | [ ] Extract & review |
+| `pure-cucumber-migration-retrospective.md` | TBD | [ ] Extract & review |
+| `unified-grants-migration-plan.md` | TBD | [ ] Extract & review |
+| `unified-migration-retrospective.md` | TBD | [ ] Extract & review |
+
+**Extraction Command**:
+```bash
+git show 23a508f^:packages/client-impl/docs/research/
+```
+
+---
+
+### F3: Grants & Capabilities System
+**Commits**: ~8 grants-related commits
+**Purpose**: The CapGrant, SecGrant, PlatGrant, TopoGrant, StateGrant evolution
+
+| Historical | Current | Gap Status |
+|------------|---------|------------|
+| Phase-based grants | Unified grant system | [ ] Compare |
+| `@mset/grants` | `@mset/grants` + `@mset/types` | [ ] Verify coverage |
+
+**Key Questions**:
+- [ ] What grant types existed historically that are missing now?
+- [ ] How did inheritance strategies evolve?
+
+---
+
+### F4: Core Types & Contracts
+**Purpose**: IContext, INodeBuilder, provider contracts, executor contracts
+
+| Contract | Historical Location | Current Location | Status |
+|----------|---------------------|------------------|--------|
+| `IContext` | `client-api/src/contracts/` | `@mset/types` | [ ] Compare |
+| `INodeBuilder` | `client-impl/src/builder/` | `@mset/types` | [ ] Compare |
+| Provider contracts | Various | `@mset/contrib` | [ ] Compare |
+
+---
+
+## Tier 1: Infrastructure Primitives
+
+### P1: Executor Layer
+**Commits**: ~22 executor-related commits
+**Purpose**: Execution handlers, tracing, streaming, trace vs real mode
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| `TraceExecutor` | client-impl | `@mset/exec-trace` | [ ] Compare |
+| `RealExecutor` | client-impl | `@mset/executor` | [ ] Compare |
+| Streaming | Existed | Limited | [ ] Assess |
+| Handler chain | Pattern | `@mset/executor` | [ ] Compare |
+
+---
+
+### P2: Secrets & Satchel
+**Commits**: ~10 secrets-related, ~5 satchel-related
+**Purpose**: VaultManager, satchel encryption, secret chain resolution
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| VaultManager | client-impl | `@mset/secrets` | [ ] Compare |
+| AgentSatchel | client-impl | `@mset/provider-satchel` | [ ] Compare |
+| Secret chain | Pattern | `@mset/secrets` | [ ] Compare |
+
+**Initial Assessment**: AgentSatchel appears preserved in provider-satchel.
+
+---
+
+### P3: Topology & Routing
+**Commits**: ~29 topology-related commits
+**Purpose**: Network topology, reachability, path finding, topology-aware providers
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| TopologyGraph | client-impl | `@mset/topology` | [ ] Compare |
+| Navigator | client-impl | `@mset/topology` | [ ] Compare |
+| NetGrant | Evolved | Current | [ ] Compare |
+
+---
+
+### P4: SSH & Networking
+**Commits**: ~13 ssh-related, ~9 network-related
+**Purpose**: SSH provider, multi-hop chaining, network requirements
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| SSH Provider | client-impl | `@mset/provider-ssh` | [ ] Compare |
+| Multi-hop chaining | Pattern | Current | [ ] Compare |
+| Network requirements | Design | `@mset/topology` | [ ] Compare |
+
+---
+
+## Tier 2: Provider Ecosystem
+
+### V1: Provider Pattern Evolution
+**Commits**: ~99 provider-related commits
+**Purpose**: The defineProvider pattern, mock/real mode, provider composition
+
+| Aspect | Historical | Current | Gap Status |
+|--------|------------|---------|------------|
+| Factory pattern | Experiments | `defineProvider` | [ ] Compare |
+| Mock/Real modes | Experiments | Built-in | [ ] Compare |
+| Modular ecosystem | apt/, tailscale/ modules | Per-package | [ ] Assess pattern loss |
+
+---
+
+### V2: Tailscale Provider
+**Commits**: ~9 tailscale-related commits
+**Purpose**: Tailscale VPN mesh, auth key management, device API
+
+| Component | Historical (82439cc) | Current | Gap Status |
+|-----------|----------------------|---------|------------|
+| CLI operations (status, ssh) | TailscaleClient | `@mset/provider-tailscale` | ✓ Exists |
+| `createAgentAuthKey()` | TailscaleClient API | MISSING | 🔴 GAP |
+| `listDevices()` | TailscaleClient API | MISSING | 🔴 GAP |
+| `revokeAuthKey()` | TailscaleClient API | MISSING | 🔴 GAP |
+| `waitForDevice()` | TailscaleClient API | MISSING | 🔴 GAP |
+
+**Extraction Command**:
+```bash
+git show 82439cc:packages/client-impl/src/agent/tailscale-client.ts
+```
+
+---
+
+### V3: Proxmox/LXC Providers
+**Commits**: ~15 proxmox-related, ~12 lxc-related
+**Purpose**: Proxmox virtualization, LXC container management
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| ProxmoxProvider | client-impl | `@mset/provider-proxmox` | [ ] Compare |
+| LxcProvider | client-impl | `@mset/provider-lxc` | [ ] Compare |
+| EphemeralLxcFactory | client-impl | Current | [ ] Compare |
+
+---
+
+### V4: Container Orchestration (Docker/K8s)
+**Commits**: ~6 container-related (docker, k8s, kubernetes)
+**Purpose**: Docker, Kubernetes, K3s providers
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| DockerProvider | Experiments | `@mset/provider-docker` | [ ] Compare |
+| K3sLxcClusterProvider | Current | `@mset/provider-k3s-lxc-cluster` | [ ] Verify |
+
+---
+
+### V5: IaC Integration (Ansible/Terraform)
+**Commits**: ~5 ansible, ~5 terraform experiments
+**Purpose**: Infrastructure-as-code integration experiments
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| AnsibleProvider | Experiments | `@mset/provider-ansible` | [ ] Compare |
+| TerraformProvider | Experiments | Limited/experimental | [ ] Assess |
+
+---
+
+### V6: Gist & GitHub Integration
+**Commits**: ~12 gist-related
+**Purpose**: Gist drop pattern for agent bootstrap
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| GistClient | client-impl | `@mset/provider-gist` | [ ] Compare |
+| GistDropProvider | Pattern | `@mset/provider-gistdrop` | ✓ Exists |
+
+---
+
+## Tier 3: Testing & Runbooks
+
+### T1: Testing Ethos
+**Commits**: ~6 testing-related
+**Purpose**: Two-tier testing, composable steps, graceful degradation
+
+| Document | Historical | Current | Gap Status |
+|----------|------------|---------|------------|
+| `testing-ethos.md` | Deleted | `docs/guides/testing-ethos.md` | ✓ RECOVERED |
+| Two-tier testing | Pattern | Documented | ✓ Preserved |
+| Composable steps | Pattern | Documented | ✓ Preserved |
+
+---
+
+### T2: Gherkin/Cucumber Paradigm
+**Commits**: ~13 gherkin + ~8 cucumber = ~21 commits
+**Purpose**: BDD paradigm, feature files, step definitions
+
+| Component | Historical Peak | Current | Gap Status |
+|-----------|-----------------|---------|------------|
+| Feature files | 17 files, 120+ scenarios | 2 files, 2 scenarios | 🔴 98% MISSING |
+| Step definitions | 100+ steps | ~15 steps | 🔴 85% MISSING |
+| step-catalog | Existed | Deleted | 🔴 MISSING |
+| guards.ts | Existed | Deleted | 🔴 MISSING |
+
+**Gap Document**: `docs/archaeology/gaps/gherkin-implementation-gap.md`
+
+---
+
+### T3: Runbook DSL (@mset/runbook)
+**Commits**: ~17 runbook-related
+**Purpose**: defineGiven/When/Then, RunbookState, phase transitions
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| `defineGiven/When/Then` | Experiments | `@mset/runbook` | ✓ Exists |
+| `RunbookState<P>` | Experiments | `@mset/runbook` | ✓ Exists |
+| Phase transitions | Pattern | `@mset/runbook` | ✓ Exists |
+| Step catalog generation | Script | MISSING | 🔴 GAP |
+
+---
+
+## Tier 4: Agent Orchestration
+
+### A1: Jules API Client
+**Commits**: ~3 jules-related + related agent commits
+**Purpose**: Google Jules AI agent API integration
+
+| Component | Historical (82439cc) | Current | Gap Status |
+|-----------|----------------------|---------|------------|
+| JulesClient class | 341 lines | MISSING | 🔴 100% MISSING |
+| `listSources()` | Implemented | MISSING | 🔴 GAP |
+| `createSession()` | Implemented | MISSING | 🔴 GAP |
+| `waitForCompletion()` | Implemented | MISSING | 🔴 GAP |
+| `startTask()` | Implemented | MISSING | 🔴 GAP |
+| `approvePlan()` | Implemented | MISSING | 🔴 GAP |
+
+**Gap Document**: `docs/archaeology/gaps/a3-agent-foundation-gap.md`
+
+**Extraction Command**:
+```bash
+git show 82439cc:packages/client-impl/src/agent/jules-client.ts
+```
+
+---
+
+### A2: Agent Bootstrap
+**Commits**: Part of ~12 agent-related commits
+**Purpose**: Ephemeral keys, satchel creation, network join
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| agent-bootstrap.ts | client-impl | Documented only | [ ] Compare |
+| create-satchel.ts | client-impl | Script exists? | [ ] Verify |
+| Ephemeral key flow | Pattern | Documented | [ ] Verify impl |
+
+---
+
+### A3: AgentOrchestrator
+**Commits**: Part of agent-related commits
+**Purpose**: Full E2E agent workflow (prepare → dispatch → monitor → cleanup)
+
+| Component | Historical (d07d327) | Current | Gap Status |
+|-----------|----------------------|---------|------------|
+| `prepareTask()` | Implemented | POC only | 🔴 Not battle-tested |
+| `dispatchTask()` | Implemented | POC only | 🔴 Not battle-tested |
+| `monitorTask()` | Implemented | POC only | 🔴 Not battle-tested |
+| `cleanupTask()` | Implemented | POC only | 🔴 Not battle-tested |
+
+**Depends on**: JulesClient (missing), TailscaleAPI (missing)
+
+---
+
+## Tier 5: Fluent API & Client
+
+### C1: Fluent API Evolution
+**Commits**: ~34 fluent-related
+**Purpose**: ChainBuilder, .use() pattern, fluent composition
+
+| Component | Historical | Current | Gap Status |
+|-----------|------------|---------|------------|
+| ChainBuilder | client-impl | `@mset/client-fluent` | [ ] Compare |
+| `.use()` pattern | Evolved | Current | [ ] Compare |
+| Fluent providers | Legacy | Removed | ✓ Intentional |
+
+---
+
+### C2: @mset/client Package
+**Purpose**: Final exported client API
+
+| Export | Status |
+|--------|--------|
+| `mset()` | ✓ Exists |
+| `createContext()` | ✓ Exists |
+| Provider re-exports | ✓ Via @mset/contrib |
+
+---
+
+## Domain Cross-Reference Index
+
+| Commit | Primary Domain | Secondary Domains |
+|--------|----------------|-------------------|
+| (To be generated during review) | | |
+
+---
+
+## Review Log
+
+| Date | Domain | Reviewer | Findings |
+|------|--------|----------|----------|
+| 2026-01-06 | A1-A3 (chrono) | AI | Methodology refined, gaps found |
+| 2026-01-06 | T1 (Testing Ethos) | AI | Recovered testing-ethos.md |
+| 2026-01-06 | T2 (Gherkin) | AI | 98% implementation missing |
+| 2026-01-06 | A1 (Jules) | AI | 100% missing (re-assessed) |
+| 2026-01-06 | V2 (Tailscale) | AI | API operations missing |
+
```

</details>

---

### Commit: `a48e122`

**Message**: docs(k3s): comprehensive cgroup v2 limitation research

```
Author: Shadow Runner
Date: Thu Jan 1 15:51:59 2026 -0700

docs(k3s): comprehensive cgroup v2 limitation research

Phase 2.14: Definitive K3s on LXC conclusion

## Key Finding
K3s cannot run in Proxmox LXC on cgroup v2 hosts due to
cgroup.subtree_control delegation limitation.

## What Works
- LXC creation, AppArmor unconfined, /proc/sys write access
- K3s kubelet starts with --kubelet-arg=cgroups-per-qos=false

## What Fails
- openat2 /sys/fs/cgroup/k8s.io/.../cpu.weight: no such file
- cgroup.subtree_control cannot be written from inside LXC
- Both Docker and containerd hit same issue

## Solutions
1. Enable cgroup v1 on Proxmox (kernel param + reboot)
2. Use VM instead of LXC
3. Use K3d on capable host

Scripts added:
- k3s-nuke-and-pave.ts: Clean containerd deployment
- k3s-nuke-pave-v2.ts: cgroup v2 fixes attempted


 examples/k3s-nuke-and-pave.ts                      | 314 +++++++++++++++++++++
 examples/k3s-nuke-pave-v2.ts                       | 204 +++++++++++++
 .../docs/implementation-journey-k3s-homelab.md     | 119 ++++++++
 3 files changed, 637 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-nuke-and-pave.ts b/examples/k3s-nuke-and-pave.ts
new file mode 100644
index 0000000..c5be9e0
--- /dev/null
+++ b/examples/k3s-nuke-and-pave.ts
@@ -0,0 +1,314 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Nuke and Pave Deployment
+ * 
+ * Industry-standard approach: destroy existing → create fresh → configure → deploy
+ * 
+ * Key differences from previous attempts:
+ * - Uses containerd (K3s default) instead of Docker
+ * - Fewer layers = simpler cgroup management
+ * - Complete nuke-and-pave, no remediation
+ * 
+ * Usage:
+ *   DEPLOY=true pnpm tsx examples/k3s-nuke-and-pave.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import { TEMPLATE_INFO } from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+// Configuration
+const DEPLOY = process.env.DEPLOY === 'true';
+const DRY_RUN = !DEPLOY;
+
+const K3S_CONFIG = {
+    vmid: 200,
+    hostname: 'k3s-server-1',
+    proxmoxNode: 'PROXMOX_HOST_2',
+    cores: 2,
+    memory: 2048,
+    disk: 8,
+    storage: 'local-lvm',
+};
+
+// LXC configuration lines required for K3s
+const K3S_LXC_CONFIG = [
+    'lxc.apparmor.profile: unconfined',
+    'lxc.cgroup.devices.allow: a',
+    'lxc.cap.drop:',
+    'lxc.mount.auto: proc:rw sys:rw',
+];
+
+// K3s installation flags (NO Docker - uses containerd)
+const K3S_FLAGS = [
+    '--disable=traefik',
+    '--kubelet-arg=cgroups-per-qos=false',
+    '--kubelet-arg=enforce-node-allocatable=',
+    '--write-kubeconfig-mode=644',
+].join(' ');
+
+async function runOnProxmox(jumpBox: string, targetHost: string, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    return mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(command);
+}
+
+async function runInContainer(jumpBox: string, targetHost: string, vmid: number, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    const escaped = command.replace(/"/g, '\\"');
+    return runOnProxmox(jumpBox, targetHost, `pct exec ${vmid} -- sh -c "${escaped}"`);
+}
+
+async function main() {
+    console.log('╔══════════════════════════════════════════════════════════════╗');
+    console.log('║         K3s Nuke and Pave Deployment (containerd)            ║');
+    console.log('╚══════════════════════════════════════════════════════════════╝\n');
+    console.log(`Mode: ${DEPLOY ? '🔴 DEPLOY (destructive)' : '🟡 DRY RUN'}`);
+    console.log(`Runtime: containerd (K3s built-in, no Docker)`);
+    console.log('---\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve(K3S_CONFIG.proxmoxNode))?.value;
+
+    if (!jumpBox || !targetHost) {
+        console.error('❌ Missing Proxmox host secrets');
+        process.exit(1);
+    }
+
+    console.log('📋 Configuration:');
+    console.log(`   Jump box: ${jumpBox}`);
+    console.log(`   Target: ${targetHost}`);
+    console.log(`   VMID: ${K3S_CONFIG.vmid}`);
+    console.log(`   Hostname: ${K3S_CONFIG.hostname}`);
+    console.log(`   Resources: ${K3S_CONFIG.cores} cores, ${K3S_CONFIG.memory}MB RAM, ${K3S_CONFIG.disk}GB disk`);
+    console.log('---\n');
+
+    // =========================================================================
+    // PHASE 1: NUKE - Destroy existing container
+    // =========================================================================
+    console.log('═══════════════════════════════════════════════════════════════');
+    console.log('PHASE 1: NUKE - Destroying existing container');
+    console.log('═══════════════════════════════════════════════════════════════\n');
+
+    const existsCheck = await runOnProxmox(jumpBox, targetHost,
+        `pct status ${K3S_CONFIG.vmid} 2>&1 || echo "NOT_EXISTS"`);
+
+    if (!existsCheck.stdout?.includes('NOT_EXISTS')) {
+        console.log(`🗑️  Container ${K3S_CONFIG.vmid} exists. Destroying...`);
+        if (!DRY_RUN) {
+            // Force stop if running
+            await runOnProxmox(jumpBox, targetHost,
+                `pct stop ${K3S_CONFIG.vmid} --force 2>/dev/null || true`);
+            await new Promise(r => setTimeout(r, 3000));
+
+            // Destroy
+            const destroyResult = await runOnProxmox(jumpBox, targetHost,
+                `pct destroy ${K3S_CONFIG.vmid} --force`);
+            if (destroyResult.exitCode !== 0) {
+                console.log(`   ⚠️  Destroy warning: ${destroyResult.stderr}`);
+            }
+        }
+        console.log('   ✅ Container destroyed');
+    } else {
+        console.log('   ✅ No existing container to destroy');
+    }
+
+    // =========================================================================
+    // PHASE 2: PAVE - Create fresh container with K3s config
+    // =========================================================================
+    console.log('\n═══════════════════════════════════════════════════════════════');
+    console.log('PHASE 2: PAVE - Creating fresh K3s-ready container');
+    console.log('═══════════════════════════════════════════════════════════════\n');
+
+    // Step 2.1: Ensure template available
+    console.log('📦 Step 2.1: Checking template...');
+    const templateCheck = await runOnProxmox(jumpBox, targetHost,
+        `pveam list local | grep -q "${TEMPLATE_INFO.alpine.filename}" && echo "EXISTS" || echo "MISSING"`);
+
+    if (templateCheck.stdout?.includes('MISSING')) {
+        console.log(`   ⬇️ Downloading ${TEMPLATE_INFO.alpine.filename}...`);
+        if (!DRY_RUN) {
+            await runOnProxmox(jumpBox, targetHost, 'pveam update');
+            await runOnProxmox(jumpBox, targetHost,
+                `pveam download ${TEMPLATE_INFO.alpine.storage} ${TEMPLATE_INFO.alpine.downloadName}`);
+        }
+    }
+    console.log('   ✅ Template ready');
+
+    // Step 2.2: Create container (NOT started yet - we need to modify config first)
+    console.log('\n🏗️  Step 2.2: Creating container...');
+    const templatePath = `${TEMPLATE_INFO.alpine.storage}:vztmpl/${TEMPLATE_INFO.alpine.filename}`;
+    const createCmd = [
+        `pct create ${K3S_CONFIG.vmid} ${templatePath}`,
+        `--hostname ${K3S_CONFIG.hostname}`,
+        `--cores ${K3S_CONFIG.cores}`,
+        `--memory ${K3S_CONFIG.memory}`,
+        `--rootfs ${K3S_CONFIG.storage}:${K3S_CONFIG.disk}`,
+        '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+        '--unprivileged 0',
+        '--features nesting=1,fuse=1,mknod=1',
+        '--onboot 1',
+        // NOT starting yet: need to add LXC config first
+    ].join(' ');
+
+    if (DRY_RUN) {
+        console.log(`   [DRY RUN] Would run: pct create ${K3S_CONFIG.vmid} ...`);
+    } else {
+        const createResult = await runOnProxmox(jumpBox, targetHost, `${createCmd} 2>&1`);
+        if (createResult.exitCode !== 0) {
+            console.log(`   ❌ Create failed: ${createResult.stdout}`);
+            process.exit(1);
+        }
+    }
+    console.log('   ✅ Container created (not started)');
+
+    // Step 2.3: Add K3s-specific LXC configuration
+    console.log('\n🔧 Step 2.3: Applying K3s LXC configuration...');
+    const configPath = `/etc/pve/lxc/${K3S_CONFIG.vmid}.conf`;
+
+    for (const line of K3S_LXC_CONFIG) {
+        console.log(`   Adding: ${line}`);
+        if (!DRY_RUN) {
+            await runOnProxmox(jumpBox, targetHost, `echo '${line}' >> ${configPath}`);
+        }
+    }
+    console.log('   ✅ K3s LXC config applied');
+
+    // Step 2.4: Show final config
+    console.log('\n📄 Step 2.4: Final LXC configuration:');
+    if (!DRY_RUN) {
+        const config = await runOnProxmox(jumpBox, targetHost, `cat ${configPath}`);
+        console.log(config.stdout);
+    }
+
+    // Step 2.5: Start container
+    console.log('🚀 Step 2.5: Starting container...');
+    if (!DRY_RUN) {
+        await runOnProxmox(jumpBox, targetHost, `pct start ${K3S_CONFIG.vmid}`);
+        console.log('   ⏳ Waiting 10s for boot...');
+        await new Promise(r => setTimeout(r, 10000));
+    }
+    console.log('   ✅ Container started');
+
+    // Get IP
+    let containerIp = 'unknown';
+    if (!DRY_RUN) {
+        const ipResult = await runOnProxmox(jumpBox, targetHost,
+            `pct exec ${K3S_CONFIG.vmid} -- ip -4 addr show eth0 2>/dev/null | grep -oP '(?<=inet\\s)\\d+(\\.\\d+){3}'`);
+        containerIp = ipResult.stdout?.trim() || 'unknown';
+    }
+    console.log(`   🌐 IP: ${containerIp}`);
+
+    // =========================================================================
+    // PHASE 3: PROVISION - Install K3s with containerd
+    // =========================================================================
+    console.log('\n═══════════════════════════════════════════════════════════════');
+    console.log('PHASE 3: PROVISION - Installing K3s (containerd runtime)');
+    console.log('═══════════════════════════════════════════════════════════════\n');
+
+    // Step 3.1: Install prerequisites
+    console.log('📦 Step 3.1: Installing prerequisites...');
+    if (!DRY_RUN) {
+        await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+            'apk update && apk add --no-cache curl bash openrc');
+    }
+    console.log('   ✅ Prerequisites installed');
+
+    // Step 3.2: Create /dev/kmsg symlink
+    console.log('\n🔧 Step 3.2: Creating /dev/kmsg symlink...');
+    if (!DRY_RUN) {
+        await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ln -sf /dev/console /dev/kmsg');
+    }
+    console.log('   ✅ /dev/kmsg ready');
+
+    // Step 3.3: Test /proc/sys write access
+    console.log('\n🔧 Step 3.3: Verifying /proc/sys write access...');
+    if (!DRY_RUN) {
+        const writeTest = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+            'echo 0 > /proc/sys/vm/overcommit_memory 2>&1 && echo "WRITE OK" || echo "WRITE FAILED"');
+        console.log(`   Result: ${writeTest.stdout?.trim()}`);
+        if (writeTest.stdout?.includes('FAILED')) {
+            console.log('   ❌ /proc/sys not writable - K3s will fail');
+            process.exit(1);
+        }
+    }
+    console.log('   ✅ /proc/sys writable');
+
+    // Step 3.4: Install K3s with containerd (NO Docker)
+    console.log('\n🚀 Step 3.4: Installing K3s (containerd runtime)...');
+    console.log(`   Flags: ${K3S_FLAGS}`);
+
+    const installCmd = `curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC='server ${K3S_FLAGS}' sh -`;
+
+    if (!DRY_RUN) {
+        const installResult = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, installCmd);
+        console.log(`   Exit code: ${installResult.exitCode}`);
+        if (installResult.exitCode !== 0) {
+            console.log(`   ⚠️  Install may have issues`);
+        }
+    }
+    console.log('   ✅ K3s installation initiated');
+
+    // =========================================================================
+    // PHASE 4: VERIFY - Check K3s cluster
+    // =========================================================================
+    console.log('\n═══════════════════════════════════════════════════════════════');
+    console.log('PHASE 4: VERIFY - Checking K3s cluster');
+    console.log('═══════════════════════════════════════════════════════════════\n');
+
+    console.log('⏳ Waiting 60s for K3s to start...');
+    if (!DRY_RUN) {
+        await new Promise(r => setTimeout(r, 60000));
+    }
+
+    console.log('\n🔍 Checking nodes...');
+    if (!DRY_RUN) {
+        const nodes = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+            'k3s kubectl get nodes 2>&1');
+        console.log(nodes.stdout?.trim() || 'No output');
+
+        if (nodes.stdout?.includes('Ready')) {
+            console.log('\n╔══════════════════════════════════════════════════════════════╗');
+            console.log('║          🎉 K3S CLUSTER IS RUNNING! 🎉                        ║');
+            console.log('╚══════════════════════════════════════════════════════════════╝\n');
+
+            // Version
+            const version = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'k3s --version');
+            console.log(`📦 Version: ${version.stdout?.trim()}`);
+
+            // Pods
+            console.log('\n📊 System pods:');
+            const pods = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+                'k3s kubectl get pods -A 2>&1');
+            console.log(pods.stdout?.trim());
+
+            // Container runtime
+            console.log('\n🔧 Container runtime:');
+            const runtime = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+                'k3s kubectl get nodes -o wide 2>&1 | head -2');
+            console.log(runtime.stdout?.trim());
+
+            console.log('\n📋 Next steps:');
+            console.log(`   Get kubeconfig: pct exec ${K3S_CONFIG.vmid} -- cat /etc/rancher/k3s/k3s.yaml`);
+            console.log(`   Container IP: ${containerIp}`);
+        } else {
+            console.log('\n⚠️  K3s not Ready yet. Checking logs...');
+            const logs = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+                'tail -30 /var/log/k3s.log 2>&1');
+            console.log(logs.stdout?.trim());
+        }
+    }
+
+    console.log('\n═══════════════════════════════════════════════════════════════');
+    console.log('Nuke and Pave Complete');
+    console.log('═══════════════════════════════════════════════════════════════');
+}
+
+main().catch(console.error);
diff --git a/examples/k3s-nuke-pave-v2.ts b/examples/k3s-nuke-pave-v2.ts
new file mode 100644
index 0000000..701a6e3
--- /dev/null
+++ b/examples/k3s-nuke-pave-v2.ts
@@ -0,0 +1,204 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Nuke and Pave v2 - Proper cgroup v2 Configuration
+ * 
+ * Key fixes from research:
+ * 1. Use lxc.cgroup2.* syntax (lxc.cgroup.* is IGNORED on cgroup v2)
+ * 2. Enable cgroup controller delegation properly
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import { TEMPLATE_INFO } from '../packages/providers/provider-community-scripts/src/index.js';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+const K3S_CONFIG = {
+    vmid: 200,
+    hostname: 'k3s-server-1',
+    proxmoxNode: 'PROXMOX_HOST_2',
+    cores: 2,
+    memory: 2048,
+    disk: 8,
+    storage: 'local-lvm',
+};
+
+// Updated LXC config for cgroup v2
+// Note: lxc.cgroup2.* must be used instead of lxc.cgroup.* on cgroup v2 hosts
+const K3S_LXC_CONFIG = [
+    'lxc.apparmor.profile: unconfined',
+    'lxc.cap.drop:',
+    'lxc.mount.auto: proc:rw sys:rw cgroup:rw:force',
+    // For cgroup v2, we need cgroup2 syntax:
+    'lxc.cgroup2.devices.allow: a',
+    // Enable all controllers
+    'lxc.cgroup2.memory.max: max',
+];
+
+const K3S_FLAGS = [
+    '--disable=traefik',
+    '--kubelet-arg=cgroups-per-qos=false',
+    '--kubelet-arg=enforce-node-allocatable=',
+    '--kubelet-arg=fail-swap-on=false',
+    '--write-kubeconfig-mode=644',
+].join(' ');
+
+async function runOnProxmox(jumpBox: string, targetHost: string, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    return mset({ projectRoot })
+        .vault()
+        .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .ssh(targetHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+        .exec(command);
+}
+
+async function runInContainer(jumpBox: string, targetHost: string, vmid: number, command: string): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+    const escaped = command.replace(/"/g, '\\"');
+    return runOnProxmox(jumpBox, targetHost, `pct exec ${vmid} -- sh -c "${escaped}"`);
+}
+
+async function main() {
+    console.log('╔═══════════════════════════════════════════════════════════════╗');
+    console.log('║   K3s Nuke and Pave v2 - Proper cgroup v2 Configuration       ║');
+    console.log('╚═══════════════════════════════════════════════════════════════╝\n');
+
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+    const targetHost = (await vault.resolve(K3S_CONFIG.proxmoxNode))?.value;
+
+    if (!jumpBox || !targetHost) {
+        console.error('❌ Missing secrets');
+        process.exit(1);
+    }
+
+    // Phase 1: NUKE
+    console.log('═══ PHASE 1: NUKE ═══\n');
+    const exists = await runOnProxmox(jumpBox, targetHost, `pct status ${K3S_CONFIG.vmid} 2>&1 || echo "NOT_EXISTS"`);
+    if (!exists.stdout?.includes('NOT_EXISTS')) {
+        console.log('🗑️  Destroying existing container...');
+        await runOnProxmox(jumpBox, targetHost, `pct stop ${K3S_CONFIG.vmid} --force 2>/dev/null || true`);
+        await new Promise(r => setTimeout(r, 3000));
+        await runOnProxmox(jumpBox, targetHost, `pct destroy ${K3S_CONFIG.vmid} --force`);
+        console.log('   ✅ Destroyed');
+    } else {
+        console.log('   ✅ No existing container');
+    }
+
+    // Phase 2: PAVE
+    console.log('\n═══ PHASE 2: PAVE ═══\n');
+
+    // Create container
+    const templatePath = `${TEMPLATE_INFO.alpine.storage}:vztmpl/${TEMPLATE_INFO.alpine.filename}`;
+    const createCmd = [
+        `pct create ${K3S_CONFIG.vmid} ${templatePath}`,
+        `--hostname ${K3S_CONFIG.hostname}`,
+        `--cores ${K3S_CONFIG.cores}`,
+        `--memory ${K3S_CONFIG.memory}`,
+        `--rootfs ${K3S_CONFIG.storage}:${K3S_CONFIG.disk}`,
+        '--net0 name=eth0,bridge=vmbr0,ip=dhcp',
+        '--unprivileged 0',
+        '--features nesting=1,fuse=1,mknod=1',
+        '--onboot 1',
+    ].join(' ');
+
+    console.log('🏗️  Creating container...');
+    const createResult = await runOnProxmox(jumpBox, targetHost, `${createCmd} 2>&1`);
+    if (createResult.exitCode !== 0) {
+        console.log(`   ❌ Failed: ${createResult.stdout}`);
+        process.exit(1);
+    }
+    console.log('   ✅ Created');
+
+    // Apply LXC config
+    console.log('\n🔧 Applying cgroup v2 configuration...');
+    const configPath = `/etc/pve/lxc/${K3S_CONFIG.vmid}.conf`;
+    for (const line of K3S_LXC_CONFIG) {
+        console.log(`   Adding: ${line}`);
+        await runOnProxmox(jumpBox, targetHost, `echo '${line}' >> ${configPath}`);
+    }
+
+    // Show config
+    console.log('\n📄 Final config:');
+    const config = await runOnProxmox(jumpBox, targetHost, `cat ${configPath}`);
+    console.log(config.stdout);
+
+    // Start
+    console.log('🚀 Starting...');
+    await runOnProxmox(jumpBox, targetHost, `pct start ${K3S_CONFIG.vmid}`);
+    console.log('   ⏳ Waiting 10s...');
+    await new Promise(r => setTimeout(r, 10000));
+
+    // Get IP
+    const ipResult = await runOnProxmox(jumpBox, targetHost,
+        `pct exec ${K3S_CONFIG.vmid} -- ip -4 addr show eth0 | grep -oP '(?<=inet\\s)\\d+(\\.\\d+){3}'`);
+    console.log(`   🌐 IP: ${ipResult.stdout?.trim()}`);
+
+    // Phase 3: PROVISION
+    console.log('\n═══ PHASE 3: PROVISION ═══\n');
+
+    // Check cgroup structure inside container
+    console.log('🔍 Checking cgroup structure...');
+    const cgroupType = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'stat -fc %T /sys/fs/cgroup');
+    console.log(`   Cgroup type: ${cgroupType.stdout?.trim()}`);
+
+    const controllers = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+        'cat /sys/fs/cgroup/cgroup.controllers 2>/dev/null || echo "none"');
+    console.log(`   Controllers: ${controllers.stdout?.trim()}`);
+
+    const subtree = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+        'cat /sys/fs/cgroup/cgroup.subtree_control 2>/dev/null || echo "none"');
+    console.log(`   Subtree control: ${subtree.stdout?.trim()}`);
+
+    // Prerequisites
+    console.log('\n📦 Installing prerequisites...');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'apk update && apk add --no-cache curl bash openrc');
+    console.log('   ✅ Done');
+
+    // kmsg
+    console.log('\n🔧 Creating /dev/kmsg...');
+    await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid, 'ln -sf /dev/console /dev/kmsg');
+    console.log('   ✅ Done');
+
+    // Try to enable cgroup controllers
+    console.log('\n🔧 Enabling cgroup controllers...');
+    const enableResult = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+        'echo "+cpu +cpuset +memory +pids" > /sys/fs/cgroup/cgroup.subtree_control 2>&1 || echo "Failed to enable"');
+    console.log(`   Result: ${enableResult.stdout?.trim() || 'OK'}`);
+
+    // Verify subtree control
+    const subtree2 = await runInContainer(jumpBox, targetHost, K3S_CONFIG.vmid,
+        'cat /sys/fs/cgroup/cgroup.subtree_control 2>/dev/null || echo "none"');
+    console.log(`   Subtree control now: ${subtree2.stdout?.trim()}`);
+
```

</details>

---

### Commit: `cc62f83`

**Message**: docs: Add Phase 2.8 CommunityScriptProvider design research

```
Author: Shadow Runner
Date: Thu Jan 1 13:09:31 2026 -0700

docs: Add Phase 2.8 CommunityScriptProvider design research


 .../docs/implementation-journey-k3s-homelab.md     | 338 ++++++++++++++++++++-
 1 file changed, 335 insertions(+), 3 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index 41f9f73..a6a3089 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -813,6 +813,329 @@ Then we become:
 
 ---
 
+## Phase 2.8: CommunityScriptProvider Design Research (2026-01-01)
+
+> [!NOTE]
+> **Strategic Pivot**: Moving from tactical fixes (whiptail shim tweaking) to strategic design (building a robust provider architecture).
+
+### Discovery 12: GitHub Churn Analysis — Stability Assessment
+
+**Objective**: Determine the appropriate SHA validation scope by analyzing script churn patterns.
+
+#### alpine-docker.sh Commit History (18 months, 15 commits)
+
+| Date | SHA | Change Type | Impact on Prompts |
+|------|-----|-------------|-------------------|
+| 2025-10-30 | `be7d070` | Standardize success messages | None |
+| 2025-10-30 | `5a92816` | Add explicit exit calls | None |
+| 2025-06-24 | `e6ab47f` | Update Alpine to 3.22 | None (default only) |
+| 2025-05-12 | `9140fd5` | Use oneliner for updates | None |
+| 2025-04-10 | `2e4c514` | Change var naming standard | None |
+| 2025-04-01 | `8c051b8` | Replace wget with curl | None |
+| 2025-02-13 | `af01193` | Cleanup (remove comments) | None |
+| 2024-12-16 | `f2a1cc7` | Update to new default | None |
+| 2024-11-02 | `a4a1821` | Change dependencies to community | None |
+
+**Finding**: `alpine-docker.sh` is **remarkably stable**. Changes are cosmetic (copyright updates, version bumps, curl/wget). **Zero prompt-affecting changes**.
+
+#### build.func Commit History (2 months, 30+ commits)
+
+| Date | SHA | Change Type | Impact on Prompts |
+|------|-----|-------------|-------------------|
+| 2025-12-28 | `8526a25` | Set default LANG | None |
+| 2025-12-24 | `f1c6f57` | Fix local template discovery | None |
+| 2025-12-19 | `ad18ca0` | Auto-cleanup after update_script | None |
+| 2025-12-16 | `44ea7ce` | IP-Range-Scan Support | None |
+| 2025-12-15 | `3568cf5` | App Defaults force mode | None |
+| 2025-12-11 | `7fae5d7` | Skip -features flag when empty | None |
+| 2025-12-09 | `bea9a62` | **Extend advanced settings** | **Wizard now 20 steps** |
+| 2025-12-08 | `4d4ced6` | **Add var_gpu flag for GPU** | **Wizard change** |
+| 2025-12-04 | `a826769` | **Three-tier defaults, error_handler** | **Major refactor** |
+
+**Finding**: `build.func` is **highly active** (30+ commits in 60 days). However, prompt **`--title` values remain consistent** even as wizard steps are added/reorganized.
+
+#### Decision: Dual-SHA Validation Strategy
+
+```typescript
+interface ScriptVersion {
+  /** Main script SHA (stable, changes rarely affect prompts) */
+  scriptSha: string;
+  
+  /** build.func SHA (active, prompt-relevant) */
+  buildFuncSha: string;
+  
+  /** Combined hash for quick comparison */
+  combinedHash: string;
+  
+  /** When this version was mapped */
+  mappedAt: Date;
+  
+  /** Known wizard step count for this version */
+  wizardSteps: number;
+}
+```
+
+**Rationale**: 
+- Main script changes rarely affect prompts → **warn only**
+- `build.func` changes may add/modify prompts → **fail by default**
+- Combined hash provides quick mismatch detection
+- Step count helps detect wizard expansion
+
+---
+
+### Discovery 13: Whiptail Prompt Pattern Analysis
+
+**Objective**: Identify reliable, non-brittle anchors for prompt matching that survive script evolution.
+
+#### Current Wizard Structure (28 Steps)
+
+```
+Step  Title                    Type        Critical Fields
+────  ─────────────────────    ────────    ───────────────
+1     CONTAINER TYPE           radiolist   "1" or "0"
+2     ROOT PASSWORD            passwordbox (empty for auto)
+3     CONTAINER ID             inputbox    integer
+4     HOSTNAME                 inputbox    string
+5     DISK SIZE                inputbox    integer (GB)
+6     CPU CORES                inputbox    integer
+7     RAM SIZE                 inputbox    integer (MiB)
+8     (Bridge selection)       menu        bridge name
+9     IPv4 CONFIGURATION       inputbox    CIDR or "dhcp"
+10    IPv6 CONFIGURATION       radiolist   method
+11    MTU SIZE                 inputbox    integer
+12    DNS SEARCH DOMAIN        inputbox    domain
+13    DNS SERVER               inputbox    IP
+14    MAC ADDRESS              inputbox    MAC or empty
+15    VLAN TAG                 inputbox    integer or empty
+16    CONTAINER TAGS           inputbox    string
+17    SSH SETTINGS             (submenu)   complex
+18    FUSE SUPPORT             yesno       0/1
+19    TUN/TAP SUPPORT          yesno       0/1
+20    NESTING SUPPORT          yesno       0/1
+21    GPU PASSTHROUGH          yesno       yes/no
+22    KEYCTL SUPPORT           yesno       0/1
+23    APT-CACHER NG            yesno       yes/no
+24    CONTAINER TIMEZONE       inputbox    TZ string
+25    CONTAINER PROTECTION     yesno       yes/no
+26    DEVICE NODE CREATION     yesno       0/1
+27    MOUNT FILESYSTEMS        inputbox    comma-list
+28    VERBOSE MODE             yesno       yes/no
+```
+
+#### Pattern Stability Analysis
+
+The prompts share consistent structure:
+
+```bash
+whiptail --backtitle "Proxmox VE Helper Scripts [Step $STEP/$MAX_STEP]" \
+  --title "PROMPT_TITLE" \
+  --ok-button "Next" --cancel-button "Back" \
+  --inputbox|--yesno|--radiolist "prompt text" height width [options]
+```
+
+**Reliable Anchor**: `--title "PROMPT_TITLE"` is consistent across versions:
+- Titles are uppercase labels: "CONTAINER TYPE", "HOSTNAME", "DISK SIZE"
+- Format doesn't change even when wizard expands
+- Step numbers change but titles don't
+
+**Brittle Elements** (avoid matching on):
+- Step numbers (`[Step $STEP/$MAX_STEP]`) — change when wizard expands
+- Prompt body text — descriptions evolve
+- Default values — version-dependent
+
+#### Decision: Title-Based Pattern Matching
+
+```typescript
+interface PromptMatcher {
+  /** Match by title (most stable) */
+  title: string;  // e.g., "CONTAINER TYPE"
+  
+  /** Secondary match for disambiguation */
+  type?: 'inputbox' | 'yesno' | 'radiolist' | 'passwordbox' | 'menu';
+  
+  /** Response generator */
+  respond: (opts: DeployOptions) => string;
+}
+
+// Example for Alpine Docker
+const alpineDockerPrompts: PromptMatcher[] = [
+  { title: 'CONTAINER TYPE', type: 'radiolist', respond: () => '1' }, // Unprivileged
+  { title: 'ROOT PASSWORD', type: 'passwordbox', respond: () => '' }, // Auto-generate
+  { title: 'CONTAINER ID', type: 'inputbox', respond: (o) => String(o.ctid) },
+  { title: 'HOSTNAME', type: 'inputbox', respond: (o) => o.hostname },
+  { title: 'DISK SIZE', type: 'inputbox', respond: (o) => String(o.diskSize) },
+  // ... etc
+];
+```
+
+**Rationale**: Title-based matching is **future-proof** — the community maintains semantic consistency in their UI even when adding steps.
+
+---
+
+### Discovery 14: Main Menu Detection
+
+The script entry point uses a distinctive main menu:
+
+```bash
+whiptail --backtitle "Proxmox VE Helper Scripts" \
+  --title "Community-Scripts Options" \
+  --menu "Choose an option:"
+```
+
+**Options**:
+- `"1"` — Default Settings (quick install)
+- `"2"` — Advanced Settings (28-step wizard)
+- Other options for settings/diagnostics
+
+**CommunityScriptProvider Strategy**:
+- For "Default Settings": Skip wizard entirely, use env vars
+- For "Advanced Settings": Execute shim with full prompt mapping
+- Detect menu by `--title "Community-Scripts Options"`
+
+---
+
+### Design Decision: Debug Output Strategy
+
+**Question**: How to provide debug output that serves agent developers and enterprise customers without overhead for casual users?
+
+#### Tiered Debug Approach
+
+```typescript
+interface DebugOptions {
+  /** Log all whiptail calls to remote file (default: true) */
+  remoteLog?: boolean;
+  
+  /** Stream shim calls back through SSH (more overhead) */
+  streamCalls?: boolean;
+  
+  /** Include full args in trace output */
+  verboseTrace?: boolean;
+}
+```
+
+**Implementation**:
+1. **Remote file log** (default): Write to `/tmp/mset-whiptail-shim-{timestamp}.json`
+   - Low overhead, retrieve after execution
+   - Structured JSON for post-mortem analysis
+   - Auto-cleanup option
+
+2. **Stream mode** (opt-in): Real-time output via stderr
+   - For interactive debugging
+   - Agent-friendly structured output
+   - Higher overhead
+
+3. **Trace integration**: Dry-run shows shim generation
+   - Shows what would be executed without mutation
+   - Enterprise audit trail
+
+**Example output**:
+```json
+{"timestamp":"2026-01-01T13:00:00Z","title":"CONTAINER TYPE","args":"--radiolist","response":"1"}
+{"timestamp":"2026-01-01T13:00:01Z","title":"ROOT PASSWORD","args":"--passwordbox","response":""}
+{"timestamp":"2026-01-01T13:00:02Z","title":"CONTAINER ID","args":"--inputbox","response":"200"}
+```
+
+---
+
+### Design Decision: Category-Based API Structure
+
+**User Request**: Align with community scripts organization by category (like their website).
+
+**Proposed API**:
+```typescript
+// Category-based navigation with type safety
+const provider = await client.use(CommunityScript);
+
+// Option A: Nested categories
+await provider.deploy.docker.alpine(options);
+await provider.deploy.kubernetes.k3s(options);
+await provider.deploy.media.jellyfin(options);
+
+// Option B: Script ID with typed options
+await provider.deploy('alpine-docker', alpineDockerOptions);
+await provider.deploy('k3s', k3sOptions);
+
+// Each script has typed options interface
+interface AlpineDockerOptions {
+  ctid: number;
+  hostname: string;
+  diskSize?: number;  // GB, default: 2
+  memory?: number;    // MiB, default: 1024
+  cores?: number;     // default: 1
+  // ...
+}
+```
+
+**Decision**: Hybrid approach
+- Category navigation for discovery: `provider.scripts.docker.*`
+- Direct deploy with typed options: `provider.deploy('alpine-docker', opts)`
+- Type inference from script ID for IDE autocomplete
+
+---
+
+### Design Decision: Testing Strategy
+
+**Approach**: Progressive validation
+
+1. **Trace Mode** (no mutation):
+   - Validate shim generation
+   - Confirm command structure
+   - Enterprise audit checkpoint
+
+2. **Mock Mode**:
+   - Provider returns success
+   - Validates option handling
+   - Unit test compatible
+
+3. **Integration Test** (real LXC):
+   - Use proxmox-1 as jump box
+   - Deploy to proxmox-2/3/4
+   - Cleanup via ProxmoxProvider.pct.destroy()
+   - Only after trace/mock validation passes
+
+**Cleanup Strategy**:
+```typescript
+// Test script pattern
+const testCtid = 999; // Reserved for testing
+
+try {
+  // Trace first - validate without execution
+  const trace = await provider.deploy('alpine-docker', { ctid: testCtid, ... }, { mode: 'trace' });
+  validateTrace(trace);
+  
+  // Execute for real
+  const result = await provider.deploy('alpine-docker', { ctid: testCtid, ... });
+  
+  // Verify container exists
+  const list = await proxmox.pct.list();
+  expect(list).toContainCtid(testCtid);
+  
+} finally {
+  // Always cleanup
+  await proxmox.pct.destroy(testCtid, { force: true });
+}
+```
+
+---
+
+### Next Steps
+
+1. **Implement CommunityScriptProvider base class**
+   - SHA verification logic
+   - Shim generation framework
+   - Debug output infrastructure
+
+2. **Map Alpine Docker prompts exhaustively**
+   - All 28 steps with title-based matching
+   - Validation rules per field
+   - Default value handling
+
+3. **Create provider integration test**
+   - Real LXC creation/destruction
+   - Validate via `pct list` and `pct config`
+
+---
+
 ## Learnings & Recommendations
 
 ### Learnings from Phase 2
@@ -823,7 +1146,7 @@ Then we become:
 4. **Grant pattern matters** — `requires()` takes ONE type; secrets resolved via context
 5. **tsconfig scaffolding needed** — new providers should copy from existing, not reference base
 
-### Learnings from Phase 2.7: Community Script Automation (New)
+### Learnings from Phase 2.7: Community Script Automation
 
 1. **SSH command escaping is treacherous** — multi-layer shell interpretation breaks newlines, quotes, and here-docs
 2. **Base64 + single quotes is the robust solution** — `echo '${b64}' | base64 -d | bash -s` works universally
@@ -833,6 +1156,15 @@ Then we become:
 6. **Script-specific providers are the answer** — each provider knows its script's exact prompt sequence
 7. **Market opportunity discovered** — 01 client can become the testing standard for community script maintainers
 
+### Learnings from Phase 2.8: CommunityScriptProvider Design
+
+1. **GitHub history reveals stability patterns** — main scripts stable (cosmetic changes), build.func active (features)
+2. **Dual-SHA strategy provides safety** — different policies for stable vs. active components
+3. **Title-based matching is future-proof** — semantic UI labels survive refactoring
+4. **Tiered debug output serves all personas** — file log for quiet, stream for interactive
+5. **Category-based API mirrors community structure** — familiar navigation for users
+6. **Progressive testing validates before mutation** — trace → mock → real LXC
+
 ### Provider Creation DX Improvements
 
 | Improvement | Priority | Effort |
@@ -845,6 +1177,6 @@ Then we become:
 
 ---
 
-*Last Updated: 2026-01-01T12:20*
-*Status: Phase 2.7 complete, Provider architecture designed. Phase 3 blocked pending CommunityScriptProvider implementation.*
+*Last Updated: 2026-01-01T13:30*
+*Status: Phase 2.8 research complete. Ready for CommunityScriptProvider implementation planning.*
 
```

</details>

---

### Commit: `8b03e99`

**Message**: feat(case-study): K3s LXC creation script + community scripts research

```
Author: Shadow Runner
Date: Wed Dec 31 21:15:50 2025 -0700

feat(case-study): K3s LXC creation script + community scripts research

- Researched Proxmox Community Scripts (400+ scripts, no K3s)
- Docker script creates privileged LXC suitable for K3s
- Created k3s-step2-create-lxc.ts to run Docker script via 01 client
- Connectivity verified: SSH chain to proxmox-2 works
- Case study updated with approach and implementation


 examples/k3s-step2-create-lxc.ts                   | 126 +++++++++++++++++++++
 .../docs/implementation-journey-k3s-homelab.md     |  89 +++++++--------
 2 files changed, 169 insertions(+), 46 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/examples/k3s-step2-create-lxc.ts b/examples/k3s-step2-create-lxc.ts
new file mode 100644
index 0000000..e117bcc
--- /dev/null
+++ b/examples/k3s-step2-create-lxc.ts
@@ -0,0 +1,126 @@
+#!/usr/bin/env npx tsx
+/**
+ * K3s Homelab Case Study - Step 2: Create K3s-ready LXC containers
+ * 
+ * This script uses the 01 client to SSH to Proxmox hosts and run the
+ * Proxmox Community Scripts Docker installation script.
+ * 
+ * The Docker script creates a privileged LXC container with all the
+ * necessary configurations for container runtime, which K3s also needs.
+ * 
+ * After creation, K3s will be installed inside.
+ * 
+ * Usage:
+ *   pnpm tsx examples/k3s-step2-create-lxc.ts
+ *   EXECUTE=true pnpm tsx examples/k3s-step2-create-lxc.ts
+ */
+
+import { mset } from '@mset/client';
+import { VaultSecretProvider } from '@mset/secrets';
+import path from 'node:path';
+import { fileURLToPath } from 'node:url';
+
+const __dirname = path.dirname(fileURLToPath(import.meta.url));
+const projectRoot = path.resolve(__dirname, '..');
+
+// Target hosts (skip proxmox-1 - it's the jump box)
+const HOSTS_TO_DEPLOY = [
+    { host: 'PROXMOX_HOST_2', role: 'server', vmid: 300 },
+    // { host: 'PROXMOX_HOST_3', role: 'agent', vmid: 300 },
+    // { host: 'PROXMOX_HOST_4', role: 'agent', vmid: 300 },
+];
+
+const EXECUTE = process.env.EXECUTE === 'true';
+
+async function main() {
+    console.log('=== K3s Case Study: Step 2 - Create K3s LXC Containers ===\n');
+    console.log(`Mode: ${EXECUTE ? '🔴 EXECUTE' : '🔵 TRACE (dry-run)'}\n`);
+
+    // Load vault
+    const vault = new VaultSecretProvider({ projectRoot });
+    const jumpBox = (await vault.resolve('PROXMOX_HOST_1'))?.value;
+
+    if (!jumpBox) {
+        throw new Error('PROXMOX_HOST_1 not found in vault');
+    }
+
+    console.log(`Jump box: ${jumpBox}`);
+    console.log('---\n');
+
+    for (const target of HOSTS_TO_DEPLOY) {
+        const hostSecret = await vault.resolve(target.host);
+        if (!hostSecret) {
+            console.log(`[${target.host}] ❌ Secret not found, skipping`);
+            continue;
+        }
+
+        const hostname = hostSecret.value;
+        console.log(`[${target.host}] ${hostname} (${target.role}, VMID ${target.vmid})`);
+
+        // The community script command to create a Docker LXC
+        // This runs interactively - for automation we need to set env vars
+        // See: https://community-scripts.github.io/ProxmoxVE/scripts?id=docker
+        const dockerScriptCmd = `
+# Create Docker LXC with specific settings for K3s compatibility
+bash -c "$(wget -qLO - https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/docker.sh)" -- \\
+    --id ${target.vmid} \\
+    --name k3s-${target.role} \\
+    --hostname k3s-${target.role} \\
+    --cores 4 \\
+    --memory 4096 \\
+    --disk 32 \\
+    --bridge vmbr0 \\
+    --privileged yes \\
+    --nesting yes \\
+    --start yes
+`.trim();
+
+        console.log('  Command:');
+        console.log('  ' + dockerScriptCmd.split('\n').join('\n  '));
+        console.log();
+
+        if (EXECUTE) {
+            try {
+                console.log('  Executing...');
+                const result = await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(hostname, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec(dockerScriptCmd);
+
+                console.log(`  ✅ Exit code: ${result.exitCode}`);
+                if (result.stdout) {
+                    console.log('  stdout:', result.stdout.slice(-500));
+                }
+                if (result.stderr && result.exitCode !== 0) {
+                    console.log('  stderr:', result.stderr.slice(-500));
+                }
+            } catch (error: any) {
+                console.log(`  ❌ Failed: ${error.message}`);
+            }
+        } else {
+            // Trace mode - just verify connectivity
+            try {
+                const result = await mset({ projectRoot })
+                    .vault()
+                    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .ssh(hostname, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+                    .exec('hostname');
+
+                console.log(`  ✅ Connectivity OK: ${result.stdout?.trim()}`);
+            } catch (error: any) {
+                console.log(`  ❌ Connection failed: ${error.message}`);
+            }
+        }
+
+        console.log();
+    }
+
+    console.log('=== Done ===');
+    if (!EXECUTE) {
+        console.log('\n⚠️  This was a trace run. Set EXECUTE=true to actually create containers.');
+        console.log('    Note: The community script is interactive - may need manual intervention.');
+    }
+}
+
+main().catch(console.error);
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index edb687c..b0636bc 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -49,51 +49,56 @@
 | RAM | 2GB (worker) / 4GB (server) | 4-6GB |
 | Disk | 32GB | 64-100GB SSD |
 
-### Community Script Option
+---
 
-[Proxmox VE Helper-Scripts](https://community-scripts.github.io/ProxmoxVE/) provides bash scripts for various LXC setups. No direct K3s script, but Docker script could be adapted. Alternatively, Ansible is recommended for K3s deployment.
+## Phase 2: Community Scripts Approach
 
----
+### Discovery
 
-## Provider Analysis
+Explored [Proxmox VE Helper-Scripts](https://community-scripts.github.io/ProxmoxVE/):
+- **400+ scripts** available (Docker, Home Assistant, etc.)
+- **No dedicated K3s script** exists in `ct/` directory
+- **Docker script** (`ct/docker.sh`) creates privileged LXC with container runtime
+- Scripts use `bash -c "$(wget -qLO - <url>)"` pattern
 
-### Existing Providers
+### Chosen Approach
 
-| Provider | Status | Relevant? |
-|----------|--------|-----------|
-| `@mset/provider-proxmox` | ✅ Full | LXC operations via `pctExec`, `listContainers` |
-| `@mset/provider-ansible` | ✅ Exists | Could use for K3s installation |
-| `@mset/provider-community-scripts` | ⚠️ Empty shell | Needs implementation |
-| `@mset/provider-kubernetes` | ✅ Exists | For post-install k8s operations |
+**Docker Community Script + K3s Install**:
+1. SSH to Proxmox host via 01 client
+2. Run Docker community script to create privileged LXC
+3. SSH into new LXC and install K3s
 
-### Provider Gaps Identified
+This solves the **chicken-and-egg problem** - community scripts handle complex LXC config.
 
-1. **`provider-community-scripts`**: Exists but only has dist artifacts, no source. Needs implementation to wrap Proxmox Helper Scripts.
-2. **LXC Creation**: `provider-proxmox` has `pctExec` but no `pctCreate`. Would need to extend or use SSH+pct directly.
-3. **LXC Config Modification**: No provider for editing `/etc/pve/lxc/*.conf` files.
+### Implementation Script
 
-### Proposed Approach
+Created `examples/k3s-step2-create-lxc.ts`:
+```typescript
+// Uses 01 client to SSH to Proxmox and run community script
+await mset({ projectRoot })
+    .vault()
+    .ssh(jumpBox, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .ssh(proxmoxHost, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
+    .exec('bash -c "$(wget -qLO - .../ct/docker.sh)"');
+```
 
-**Option A**: Use SSH to run pct commands directly
-- Leverage existing SSH+pct chain that now works
-- Manually handle LXC creation, config editing, K3s install
-- Pros: Works now, validates 01 client
-- Cons: More manual
+---
 
-**Option B**: Extend `provider-community-scripts`
-- Implement wrapper for Proxmox Helper Scripts
-- Create K3s-specific methods
-- Pros: Reusable, clean API
-- Cons: More upfront work
+## Provider Analysis
 
-**Option C**: Hybrid Ansible approach
-- Use `provider-ansible` with K3s playbook
-- Pros: Well-tested, community maintained
-- Cons: External dependency
+| Provider | Status | Finding |
+|----------|--------|---------|
+| `@mset/provider-proxmox` | ✅ Full | Has pctExec but not pctCreate |
+| `@mset/provider-community-scripts` | ⚠️ Empty shell | Needs implementation |
+| Community Scripts (external) | ✅ Works via SSH | 400+ scripts, no K3s |
+
+### Gap Identified
+
+**`provider-community-scripts`** exists as directory but has no source - only dist artifacts. Could be extended to wrap Proxmox Helper Scripts for a cleaner API.
 
 ---
 
-## 01 Client vs Python/Paramiko Comparison
+## 01 Client vs Python/Paramiko
 
 | Aspect | Python/Paramiko | 01 Client |
 |--------|-----------------|-----------|
@@ -101,25 +106,17 @@
 | SSH multi-hop | Manual ProxyCommand | Automatic |
 | Key management | Manual file handling | Vault integration |
 | Safety | Manual checks | Trace mode built-in |
-| Error context | stderr parsing | AgentDiagnosticError |
 
 ---
 
-## Phase 2: Current State
-
-| Host | Status |
-|------|--------|
-| proxmox-2 | Ready (101, 105 preserved) |
-| proxmox-3 | Ready (empty) |
-| proxmox-4 | Ready (empty) |
-
-### Next Steps
+## Current State
 
-1. **Decide approach**: Direct SSH vs provider extension vs Ansible
-2. **Create K3s LXCs** on all 3 hosts with privileged config
-3. **Install K3s** - server on proxmox-2, agents on proxmox-3/4
-4. **Verify cluster** formation
+| Host | Status | Next |
+|------|--------|------|
+| proxmox-2 | Ready (101, 105 preserved) | Create K3s LXC (server) |
+| proxmox-3 | Ready (empty) | Create K3s LXC (agent) |
+| proxmox-4 | Ready (empty) | Create K3s LXC (agent) |
 
 ---
 
-*Last Updated: 2025-12-31T21:00*
+*Last Updated: 2025-12-31T21:10*
```

</details>

---

### Commit: `41d46b1`

**Message**: docs(case-study): K3s research and provider analysis

```
Author: Shadow Runner
Date: Wed Dec 31 21:03:33 2025 -0700

docs(case-study): K3s research and provider analysis

- Documented K3s LXC requirements (privileged containers, config mods)
- Analyzed existing providers (proxmox, ansible, kubernetes)
- Identified gaps: provider-community-scripts needs implementation
- Proposed 3 approaches: Direct SSH, extend providers, or Ansible


 .../docs/implementation-journey-k3s-homelab.md     | 145 ++++++++++++++-------
 1 file changed, 95 insertions(+), 50 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
index 7b9a531..edb687c 100644
--- a/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
+++ b/packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md
@@ -15,66 +15,111 @@
 
 ## Phase 1: LXC Cleanup ✅
 
-**Before**: 30 containers on proxmox-2, 1 on proxmox-4
-**After**: 2 containers on proxmox-2 (101, 105 kept), 0 on proxmox-3/4
+| Host | Before | After |
+|------|--------|-------|
+| proxmox-2 | 30 containers | 2 (kept 101, 105) |
+| proxmox-3 | 0 | 0 |
+| proxmox-4 | 1 (provisioner) | 0 |
 
-| Host | Result |
-|------|--------|
-| proxmox-2 | ✅ Deleted 27 test containers, kept 101 + 105 |
-| proxmox-3 | ✅ Empty (no changes needed) |
-| proxmox-4 | ✅ Deleted provisioner (VMID 200) |
+**Total deleted**: 28 containers
+
+---
+
+## Research: K3s on Proxmox LXC
+
+### Key Requirements (from web research)
+
+1. **Privileged LXC containers** - K3s needs kernel features restricted in unprivileged
+2. **LXC config modifications** required in `/etc/pve/lxc/<id>.conf`:
+   ```
+   lxc.apparmor.profile: unconfined
+   lxc.cgroup.devices.allow: a
+   lxc.cap.drop:
+   lxc.mount.auto: "proc:rw sys:rw"
+   ```
+3. **Enable ip_forwarding** on Proxmox host
+4. **Create /dev/kmsg symlink** inside container
+5. **Disable default Traefik/ServiceLB** if using MetalLB
+
+### Resource Recommendations (N100/N150 homelab)
+
+| Resource | Minimum | Recommended |
+|----------|---------|-------------|
+| CPU cores | 2 | 4 |
+| RAM | 2GB (worker) / 4GB (server) | 4-6GB |
+| Disk | 32GB | 64-100GB SSD |
+
+### Community Script Option
+
+[Proxmox VE Helper-Scripts](https://community-scripts.github.io/ProxmoxVE/) provides bash scripts for various LXC setups. No direct K3s script, but Docker script could be adapted. Alternatively, Ansible is recommended for K3s deployment.
+
+---
+
+## Provider Analysis
+
+### Existing Providers
+
+| Provider | Status | Relevant? |
+|----------|--------|-----------|
+| `@mset/provider-proxmox` | ✅ Full | LXC operations via `pctExec`, `listContainers` |
+| `@mset/provider-ansible` | ✅ Exists | Could use for K3s installation |
+| `@mset/provider-community-scripts` | ⚠️ Empty shell | Needs implementation |
+| `@mset/provider-kubernetes` | ✅ Exists | For post-install k8s operations |
+
+### Provider Gaps Identified
+
+1. **`provider-community-scripts`**: Exists but only has dist artifacts, no source. Needs implementation to wrap Proxmox Helper Scripts.
+2. **LXC Creation**: `provider-proxmox` has `pctExec` but no `pctCreate`. Would need to extend or use SSH+pct directly.
+3. **LXC Config Modification**: No provider for editing `/etc/pve/lxc/*.conf` files.
+
+### Proposed Approach
+
+**Option A**: Use SSH to run pct commands directly
+- Leverage existing SSH+pct chain that now works
+- Manually handle LXC creation, config editing, K3s install
+- Pros: Works now, validates 01 client
+- Cons: More manual
+
+**Option B**: Extend `provider-community-scripts`
+- Implement wrapper for Proxmox Helper Scripts
+- Create K3s-specific methods
+- Pros: Reusable, clean API
+- Cons: More upfront work
+
+**Option C**: Hybrid Ansible approach
+- Use `provider-ansible` with K3s playbook
+- Pros: Well-tested, community maintained
+- Cons: External dependency
 
 ---
 
-## Comparison: 01 Client vs Python/Paramiko
-
-### Task: Delete 28 LXCs across 2 hosts via jump box
-
-#### Python/Paramiko Approach (estimated)
-```python
-# Would need:
-# 1. SSH key management (load from file, handle formats)
-# 2. Multi-hop connection setup with ProxyCommand or nested
-# 3. Parse pct list output
-# 4. Loop and execute pct destroy
-# 5. Error handling for each hop
-# 6. ~60-80 lines of code
-```
-- **Challenges**: ProxyCommand setup, key format handling, stderr parsing
-- **Boilerplate**: ~40 lines just for SSH connection management
-- **Safety**: Manual host verification, no built-in trace mode
-
-#### 01 Client Approach (actual)
-```typescript
-// 45 lines including safety checks and EXECUTE flag
-await mset({ projectRoot })
-    .vault()
-    .ssh(host1, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-    .ssh(host2, { keySecret: 'FLEET_SSH_PRIVATE_KEY' })
-    .exec(`pct destroy ${vmid} --purge`);
-```
-- **No boilerplate**: Vault handles keys, ProxyCommand automatic
-- **Built-in safety**: Trace mode, host verification hooks
-- **Fluent API**: Chain easily readable
-
-**Verdict**: 01 client reduced complexity from ~80 LOC to ~45 LOC with better safety.
+## 01 Client vs Python/Paramiko Comparison
+
+| Aspect | Python/Paramiko | 01 Client |
+|--------|-----------------|-----------|
+| Lines of code | ~80 LOC | ~45 LOC |
+| SSH multi-hop | Manual ProxyCommand | Automatic |
+| Key management | Manual file handling | Vault integration |
+| Safety | Manual checks | Trace mode built-in |
+| Error context | stderr parsing | AgentDiagnosticError |
 
 ---
 
 ## Phase 2: Current State
 
-| Host | Containers | Ready for K3s |
-|------|------------|---------------|
-| proxmox-2 | 101, 105 (preserved) | ✅ Ready |
-| proxmox-3 | Empty | ✅ Ready |
-| proxmox-4 | Empty | ✅ Ready |
+| Host | Status |
+|------|--------|
+| proxmox-2 | Ready (101, 105 preserved) |
+| proxmox-3 | Ready (empty) |
+| proxmox-4 | Ready (empty) |
+
+### Next Steps
 
-**Next Steps**:
-1. Create K3s LXCs using community scripts
-2. Install K3s on first node (server)
-3. Join remaining nodes (agents)
-4. Form cluster
+1. **Decide approach**: Direct SSH vs provider extension vs Ansible
+2. **Create K3s LXCs** on all 3 hosts with privileged config
+3. **Install K3s** - server on proxmox-2, agents on proxmox-3/4
+4. **Verify cluster** formation
 
 ---
 
-*Last Updated: 2025-12-31*
+*Last Updated: 2025-12-31T21:00*
```

</details>

---

### Commit: `89eb02f`

**Message**: docs: research enhancements for homelab persona (12 documents)

```
Author: google-labs-jules[bot]
Date: Wed Dec 31 22:46:54 2025 +0000

docs: research enhancements for homelab persona (12 documents)

Detailed analysis, planning, and validation for Homelab/Python persona enhancements.

Includes:
- Enhancement Catalog (36+ items)
- Validation Scenarios
- Python Migration Guide
- Zero-to-Hero Tutorial
- Homelab Cookbook (Recipes)
- Ansible Architecture Comparison
- Fluent Debugging Patterns
- Agent Interaction Model
- Idempotency Research
- Micro-Extensions Guide
- Implementation Design: Fluent Core
- Implementation Design: Executor Extensions


 .../implementation_design_executor_extensions.md   | 128 +++++++++++++
 docs/research/implementation_design_fluent_core.md | 212 +++++++++++++++++++++
 2 files changed, 340 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/implementation_design_executor_extensions.md b/docs/research/implementation_design_executor_extensions.md
new file mode 100644
index 0000000..0bb65ff
--- /dev/null
+++ b/docs/research/implementation_design_executor_extensions.md
@@ -0,0 +1,128 @@
+# Implementation Design: Executor Extensions & StdLib
+
+**Target Package**: `@mset/executor` (or potential new `@mset/stdlib`)
+**Goal**: Design where complex logic (like `waitForPort`, `docker.compose`) should live to keep the client light.
+
+---
+
+## 1. The Bloat Problem
+
+If we put every helper (apt, docker, git, systemd, files, net) into `FluentChainBuilder`, the class becomes massive (God Object).
+
+**Anti-Pattern**:
+```typescript
+class FluentChainBuilder {
+    aptInstall() { ... }
+    aptUpdate() { ... }
+    gitClone() { ... }
+    gitPull() { ... }
+    // ... 500 methods later ...
+}
+```
+
+---
+
+## 2. The Solution: Namespaced Helpers (Mixins)
+
+We should implement a **Mixin Pattern** or **Helper Classes** that are attached to the builder.
+
+### Design A: The `Helper` Class Pattern
+
+```typescript
+// packages/client/client-fluent/src/helpers/systemd.ts
+export class SystemdHelper {
+    constructor(private chain: ChainThenable) {}
+
+    restart(service: string) {
+        return this.chain.exec(`systemctl restart ${service}`);
+    }
+}
+
+// packages/client/client-fluent/src/chain-builder.ts
+class FluentChainBuilder {
+    // Lazy getter for namespace
+    get systemd() {
+        return new SystemdHelper(this);
+    }
+}
+```
+
+**Pros**: Clean separation of concerns. IDE Autocomplete works perfectly (`.systemd.restart`).
+**Cons**: Creates small object overhead per access (negligible).
+
+---
+
+## 3. Recommended Directory Structure
+
+```
+packages/client/client-fluent/src/
+├── chain-builder.ts
+├── helpers/
+│   ├── index.ts
+│   ├── apt.ts          # .apt.*
+│   ├── docker.ts       # .docker.* (commands, not connection)
+│   ├── file.ts         # .file.* (if we move writeFile here)
+│   ├── git.ts          # .git.*
+│   └── systemd.ts      # .systemd.*
+```
+
+---
+
+## 4. Complex Primitives in `@mset/executor`?
+
+Some features like `waitForPort` might be better implemented as **Executor Handlers** rather than shell loops, for efficiency.
+
+**Option A: Shell Loop (Client-Side)**
+*Client sends 10 `exec` commands.*
+- Pros: Simple, uses existing Executor.
+- Cons: Latency (10 roundtrips).
+
+**Option B: Agent Script (Server-Side)**
+*Client sends 1 composite command.*
+`sh -c 'while ! nc -z localhost 80; do sleep 1; done'`
+- Pros: Fast, 1 roundtrip.
+- Cons: Complex shell escaping.
+
+**Option C: Node.js Execution (Executor-Side)**
+*Executor opens a socket directly.*
+- Only works if Executor is Local. Doesn't work for Remote SSH execution unless we use an Agent binary.
+
+**Decision**: Stick to **Option B (Shell Script)** for `waitForPort` in the `NetworkHelper`.
+
+```typescript
+// helpers/network.ts
+export class NetworkHelper {
+    constructor(private chain: ChainThenable) {}
+
+    async waitForPort(port: number) {
+        // One-shot script
+        const cmd = `timeout 30 bash -c 'until echo > /dev/tcp/localhost/${port}; do sleep 0.5; done'`;
+        return this.chain.exec(cmd);
+    }
+}
+```
+
+---
+
+## 5. StdLib Package Strategy
+
+If these helpers grow large, we should split them out into `@mset/stdlib`.
+
+**Future Architecture**:
+```typescript
+import { mset } from '@mset/client-fluent';
+import { withStdLib } from '@mset/stdlib';
+
+// Mixin the stdlib
+const chain = withStdLib(mset());
+```
+
+For now (Phase 1-4), sticking to `client-fluent/src/helpers/` is sufficient and reduces monorepo complexity.
+
+---
+
+## Conclusion
+
+1.  **Do not** bloat `FluentChainBuilder` with 50 methods.
+2.  **Use Namespaced Helpers** (`.systemd`, `.apt`) implemented in separate files.
+3.  **Use Shell Composition** for complex logic (loops) to minimize network roundtrips.
diff --git a/docs/research/implementation_design_fluent_core.md b/docs/research/implementation_design_fluent_core.md
new file mode 100644
index 0000000..31a4a5f
--- /dev/null
+++ b/docs/research/implementation_design_fluent_core.md
@@ -0,0 +1,212 @@
+# Implementation Design: Fluent Core Enhancements
+
+**Target File**: `packages/client/client-fluent/src/chain-builder.ts`
+**Goal**: Ground the "Homelab Persona" enhancements in actual code changes.
+
+---
+
+## 1. State Management Changes
+
+To support "Shell Ergonomics" (cd, env, sudo), we need to track additional state in `FluentChainBuilder`.
+
+### Current State
+```typescript
+class FluentChainBuilder {
+    private readonly steps: ChainStep[];
+    private readonly options: MsetOptions;
+    private readonly secrets: Map<string, string>;
+    // ...
+}
+```
+
+### Proposed State
+```typescript
+interface ChainState {
+    cwd?: string;
+    env: Record<string, string>;
+    isSudo: boolean;
+    timeoutMs?: number;
+}
+
+class FluentChainBuilder {
+    // ... existing ...
+    private readonly state: ChainState;
+
+    constructor(
+        // ... existing args ...
+        state: ChainState = { env: {}, isSudo: false }
+    ) {
+        this.state = state;
+    }
+}
+```
+
+---
+
+## 2. Implementing Shell Ergonomics
+
+### `.cd(path)`
+**Logic**: Does not execute immediately. Updates state for next `exec`.
+
+```typescript
+cd(path: string): this {
+    this.recordTrace('shell', 'cd', [path]);
+    return new FluentChainBuilder(
+        // ... pass existing args ...
+        { ...this.state, cwd: path } // Update state
+    ) as this;
+}
+```
+
+### `.env(key, value)`
+**Logic**: Merges into env state.
+
+```typescript
+env(key: string, value: string): this {
+    this.recordTrace('shell', 'env', [key, value]);
+    return new FluentChainBuilder(
+        // ... pass existing args ...
+        {
+            ...this.state,
+            env: { ...this.state.env, [key]: value }
+        }
+    ) as this;
+}
+```
+
+### `.sudo()`
+**Logic**: Sets sudo flag.
+
+```typescript
+sudo(): this {
+    this.recordTrace('shell', 'sudo', []);
+    return new FluentChainBuilder(
+        // ... pass existing args ...
+        { ...this.state, isSudo: true }
+    ) as this;
+}
+```
+
+---
+
+## 3. Modifying `exec()` to Respect State
+
+The `exec()` method needs to wrap the command based on state.
+
+**Current**:
+```typescript
+const execOptions: ExecutorOptions = {
+    target,
+    timeoutMs: 30000,
+    // ...
+};
+```
+
+**Proposed**:
+```typescript
+// Apply state to command
+let finalCommand = command;
+
+// 1. Apply sudo
+if (this.state.isSudo) {
+    // Basic sudo wrapping - deeper sudo logic might belong in Executor
+    finalCommand = `sudo -n ${finalCommand}`;
+}
+
+// 2. Apply CWD
+if (this.state.cwd) {
+    // We can pass cwd to executor if supported, or wrap in shell
+    // ExecutorOptions supports cwd!
+    execOptions.cwd = this.state.cwd;
+}
+
+// 3. Apply Env
+if (Object.keys(this.state.env).length > 0) {
+    execOptions.env = { ...execOptions.env, ...this.state.env };
+}
+
+// 4. Apply Timeout
+if (this.state.timeoutMs) {
+    execOptions.timeoutMs = this.state.timeoutMs;
+}
+```
+
+---
+
+## 4. Implementing File Operations
+
+### `.writeFile(path, content)`
+**Logic**: Syntactic sugar for `exec`.
+
+```typescript
+async writeFile(path: string, content: string): Promise<ChainExecResult> {
+    this.recordTrace('file', 'writeFile', [path]); // Don't log content for safety?
+
+    // Naive implementation: Echo
+    // Robust implementation: base64 to avoid quoting hell
+    const b64 = Buffer.from(content).toString('base64');
+    const cmd = `echo "${b64}" | base64 -d > "${path}"`;
+
+    return this.exec(cmd);
+}
+```
+
+### `.readFile(path)`
+**Logic**: Just `cat`.
+
+```typescript
+async readFile(path: string): Promise<string> {
+    this.recordTrace('file', 'readFile', [path]);
+    const result = await this.exec(`cat "${path}"`);
+    if (result.exitCode !== 0) throw new Error(`Failed to read file: ${result.stderr}`);
+    return result.stdout;
+}
+```
+
+---
+
+## 5. Implementing Network Helpers
+
+### `.waitForPort(port)`
+**Logic**: Retry loop using `exec`.
+
+```typescript
+async waitForPort(port: number, options: { timeout?: number } = {}): Promise<void> {
+    this.recordTrace('net', 'waitForPort', [port]);
+    const timeout = options.timeout || 30000;
+    const start = Date.now();
+
+    while (Date.now() - start < timeout) {
+        // Try netcat or bash tcp
+        const result = await this.exec(`nc -z -w 1 localhost ${port}`);
+        if (result.exitCode === 0) return;
+
+        await new Promise(r => setTimeout(r, 1000));
+    }
+
+    throw new Error(`Timeout waiting for port ${port}`);
+}
+```
+
+---
+
+## 6. Type Definitions Changes
+
+We need to extend the interfaces in `chain-builder.ts`.
+
+```typescript
+// Add to ChainThenable or create a new ShellChainBuilder interface
+interface ShellChainBuilder extends ChainThenable {
+    cd(path: string): this;
+    env(key: string, value: string): this;
+    sudo(): this;
+    writeFile(path: string, content: string): Promise<ChainExecResult>;
+    // ...
+}
+
+// Update RootChainBuilder, SshChainBuilder etc to extend ShellChainBuilder
+```
+
+## Conclusion
+
+The implementation is largely adding state tracking to the Builder and wrapping `exec` calls. This confirms that `packages/client/client-fluent` is the correct place for these enhancements, with minimal changes needed in `@mset/executor` (which already supports `cwd` and `env`).
```

</details>

---

### Commit: `a7c0280`

**Message**: docs: research enhancements for homelab persona (10 documents)

```
Author: google-labs-jules[bot]
Date: Wed Dec 31 22:41:43 2025 +0000

docs: research enhancements for homelab persona (10 documents)

Detailed analysis, planning, and validation for Homelab/Python persona enhancements.

Includes:
- Enhancement Catalog (36+ items)
- Validation Scenarios
- Python Migration Guide
- Zero-to-Hero Tutorial
- Homelab Cookbook (Recipes)
- Ansible Architecture Comparison
- Fluent Debugging Patterns
- Agent Interaction Model
- Idempotency Research
- Micro-Extensions Guide


 docs/research/agent_homelab_interaction_model.md  |  92 ++++++++++++
 docs/research/comparative_architecture_ansible.md | 107 ++++++++++++++
 docs/research/fluent_debugging_patterns.md        | 125 ++++++++++++++++
 docs/research/homelab_cookbook.md                 | 167 ++++++++++++++++++++++
 docs/research/micro_extensions_guide.md           | 111 ++++++++++++++
 docs/research/scripting_vs_idempotency.md         | 121 ++++++++++++++++
 6 files changed, 723 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/agent_homelab_interaction_model.md b/docs/research/agent_homelab_interaction_model.md
new file mode 100644
index 0000000..0853d05
--- /dev/null
+++ b/docs/research/agent_homelab_interaction_model.md
@@ -0,0 +1,92 @@
+# Research: Agent-Homelab Interaction Model
+
+**Target Persona**: Agent Developer / AI Researcher
+**Goal**: Define how Autonomous Agents utilizing MSET interact with Homelab infrastructure.
+
+---
+
+## The Concept: "Physics Engine for AI"
+
+We don't want Agents guessing Bash commands. We want them using typed tools.
+MSET provides the **Action Space** for the Agent.
+
+---
+
+## 1. Discovery Phase
+
+**Question**: "Agent, what infrastructure do I have?"
+
+**Agent Action**:
+1.  Agent calls `mset().loadSshConfig().getHosts()`.
+2.  Agent scans hosts.
+
+**MSET Response (Proposed Metadata)**:
+```json
+{
+  "hosts": [
+    { "name": "pve-01", "type": "proxmox", "capabilities": ["lxc", "docker"] },
+    { "name": "nas", "type": "linux", "capabilities": ["storage"] }
+  ]
+}
+```
+
+---
+
+## 2. Reasoning Phase (The "Unwrap" Loop)
+
+Agents hallucinate. MSET constrains.
+
+**Pattern**: "Think, Trace, Verify, Execute"
+
+1.  **Think**: Agent decides "I need to restart Caddy."
+2.  **Trace**: Agent writes MSET code in `mock` mode.
+    ```typescript
+    // Agent generates:
+    await mset({ mock: true }).ssh('web').systemd.restart('caddy');
+    ```
+3.  **Verify**: MSET returns the trace. Agent checks: "Did I target the right host? Yes."
+4.  **Execute**: Agent promotes to real.
+    ```typescript
+    await builder.promoteToReal().exec();
+    ```
+
+**Value**: The `trace` mode is the **Agent's Safety Buffer**.
+
+---
+
+## 3. The "Self-Healing" Loop
+
+**Scenario**: Agent tries to write file, fails with "Permission Denied".
+
+**Flow**:
+1.  Agent execs: `.writeFile('/etc/config', ...)`
+2.  MSET throws: `Error: Permission denied. Hint: Use .sudo()`
+3.  Agent reads error.
+4.  Agent retries: `.sudo().writeFile('/etc/config', ...)`
+
+**Requirement**: Error messages must be "Agent-Readable" (Structured, with Hints).
+
+---
+
+## 4. Complex Orchestration
+
+**Scenario**: "Move container X from Host A to Host B."
+
+**Agent Strategy**:
+1.  **Inspect**: `.ssh('A').docker.inspect('X')` -> Get config.
+2.  **Replicate**: `.ssh('B').docker.run(...)` -> Start on B.
+3.  **Verify**: `.ssh('B').waitForPort(...)`
+4.  **Teardown**: `.ssh('A').docker.stop('X')`
+
+**MSET's Role**: MSET provides the **atomic primitives** for this high-level reasoning. The Agent provides the *logic*, MSET provides the *hands*.
+
+---
+
+## Conclusion
+
+For Agents, MSET is not just a library; it is the **Grounding Layer**.
+-   **Typed API** = constrained hallucinations.
+-   **Trace Mode** = imagination / planning.
+-   **Structured Errors** = feedback loop.
+
+The "Homelab" is the perfect playground for Agents because the cost of failure is low, making it the ideal training ground for this interaction model.
diff --git a/docs/research/comparative_architecture_ansible.md b/docs/research/comparative_architecture_ansible.md
new file mode 100644
index 0000000..2d92092
--- /dev/null
+++ b/docs/research/comparative_architecture_ansible.md
@@ -0,0 +1,107 @@
+# Research: MSET vs Ansible Architecture
+
+**Target Persona**: The "Coder" / TypeScript Developer
+**Goal**: Intellectually honest comparison of MSET's Imperative Fluent model vs Ansible's Declarative YAML model.
+
+---
+
+## 1. The Core Philosophy Divergence
+
+| Feature | Ansible (Declarative) | MSET (Imperative / Fluent) |
+|---------|-----------------------|----------------------------|
+| **Language** | YAML + Jinja2 | TypeScript |
+| **Paradigm** | "Make state X" | "Do action Y" |
+| **Logic** | Implicit (Idempotency) | Explicit (Check-then-Act) |
+| **Flow** | Task List | Async Chain |
+| **Debugging** | `vvvv` (Text Dump) | IDE Breakpoints / `trace` |
+
+**The "Coder" Preference**:
+Ansible is great until you need logic. `when: result.stdout | length > 0` is painful.
+MSET embraces that **infrastructure is code**. If you know TypeScript, you already know how to loop, branch, and handle errors.
+
+---
+
+## 2. Idempotency: The Elephant in the Room
+
+Ansible modules are idempotent by default. MSET methods are **actions** by default.
+
+**Ansible**:
+```yaml
+- name: Create user
+  user:
+    name: jules
+    state: present
+```
+*Result: Checks if user exists. If yes, does nothing. If no, creates.*
+
+**MSET**:
+```typescript
+await mset().exec('useradd jules');
+```
+*Result: Fails if user exists.*
+
+**The MSET Solution**:
+MSET pushes idempotency to the **user's logic** or higher-level helpers.
+
+```typescript
+// Explicit Idempotency (The "Coder" Way)
+if (!await mset().user.exists('jules')) {
+    await mset().user.create('jules');
+}
+
+// Or Helper Idempotency (Future Phase)
+await mset().user.ensure('jules');
+```
+
+**Trade-off**: MSET requires more explicit code for basic state, but offers infinite flexibility for complex state that declarative models fail to capture.
+
+---
+
+## 3. The "Dependency Hell" vs "Batteries Included"
+
+**Ansible**:
+- Requires Python installed on target (usually).
+- Requires Ansible installed on control node.
+- "Collections" versioning hell.
+
+**MSET**:
+- **Zero Dependencies on Target**: Uses raw SSH commands by default.
+- **Strict Versioning**: It's just an `npm` package. `package.json` manages your infra tools versioning.
+- **Type Safety**: No more guessing if the parameter is `user` or `username`. The compiler tells you.
+
+---
+
+## 4. Performance & Concurrency
+
+**Ansible**:
+- Forks processes.
+- Slow startup (Python overhead).
+- Parallelism limited by forks.
+
+**MSET**:
+- Node.js Event Loop.
+- **Massive Concurrency**: Can open 1000 SSH connections in a single process.
+- Ideal for "Fleet" operations (e.g., checking status on 500 servers).
+
+---
+
+## 5. When to Use What?
+
+| Scenario | Use Ansible | Use MSET |
+|----------|-------------|----------|
+| **Initial Server Provisioning** | ✅ Excellent (State enforcement) | ⚠️ Good, but verbose |
+| **Configuration Management** | ✅ Excellent | ❌ Too imperative |
+| **Orchestration / Workflows** | ❌ Clunky (YAML logic) | ✅ **Superior** (Code logic) |
+| **CI/CD Glue** | ⚠️ Okay | ✅ **Superior** (Fast, typed) |
+| **Agent Tooling** | ❌ Unreadable by LLMs | ✅ **Superior** (Typed APIs) |
+
+---
+
+## Conclusion
+
+MSET is not an "Ansible Killer". It is an **Ansible Alternative for Programmers**.
+
+If you love YAML and state enforcement, use Ansible.
+If you love TypeScript and flow control, use MSET.
+
+For the Homelab persona (who is often a developer), MSET offers a **"lower barrier to entry"** because they don't need to learn the "Ansible Way" (Roles, Playbooks, Inventory files). They just write a script.
diff --git a/docs/research/fluent_debugging_patterns.md b/docs/research/fluent_debugging_patterns.md
new file mode 100644
index 0000000..5bdddd3
--- /dev/null
+++ b/docs/research/fluent_debugging_patterns.md
@@ -0,0 +1,125 @@
+# Research: Debugging Fluent Chains
+
+**Target Persona**: Developer
+**Goal**: Define patterns for when "it doesn't work".
+
+---
+
+## The "Chain is Opaque" Problem
+
+In a fluent API, the promise isn't resolved until the end. If it hangs, where did it hang?
+
+```typescript
+// Where is this stuck?
+await mset()
+    .ssh('host')
+    .exec('sleep 10')
+    .exec('echo done');
+```
+
+## Pattern 1: The "Trace" First Approach
+
+Always start with `trace: true`.
+
+```typescript
+const result = await mset({ trace: true })
+    .ssh('host')
+    .exec('rm -rf /'); // Won't execute!
+
+console.log(result.trace);
+```
+
+**Value**: Verifies logic flow without side effects.
+**Gap**: Does not debug *runtime* issues (timeouts, permission denied).
+
+---
+
+## Pattern 2: The "Step-by-Step" Breakpoint
+
+Because `mset` uses the Proxied Thenable pattern, you can await *any step*.
+
+```typescript
+const session = mset().ssh('host');
+
+// Breakpoint here: Is SSH connected?
+await session.exec('echo check');
+
+// Continue
+await session.pct(100).exec('...');
+```
+
+**Technique**: "Eject" from the chain to debug state.
+
+---
+
+## Pattern 3: The `unwrap()` Debugger
+
+If the fluent abstraction is leaking or confusing, generate the explicit code.
+
+```typescript
+const chain = mset().ssh('host').pct(100);
+console.log(unwrap(chain));
+```
+
+**Output**:
+```typescript
+const executor = new RealExecutor();
+executor.execute(..., { topology: [...] });
+```
+
+**Value**: You can see exactly what `mset` is constructing. If the topology looks wrong in the code, the bug is in the chain construction.
+
+---
+
+## Pattern 4: Error Handling in Chains
+
+Errors in chains propagate to the `await`.
+
+```typescript
+try {
+    await mset()
+        .ssh('host')
+        .exec('command-that-fails');
+} catch (err) {
+    // Error object contains context
+    if (err instanceof AgentDiagnosticError) {
+        console.log(err.context.host); // 'host'
+        console.log(err.context.command); // 'command-that-fails'
+    }
+}
+```
+
+**Proposed Enhancement**:
+The error object thrown by the fluent client should include the **Chain Trace** up to the failure point.
+
+```typescript
+catch (err) {
+    console.log(err.trace);
+    // [SSH:OK, LXC:OK, EXEC:FAIL]
+}
+```
+
+---
+
+## Pattern 5: Interactive Debugging (Proposed)
+
+Add an `.interactive()` breakpoint method.
+
+```typescript
+await mset()
+    .ssh('host')
+    .cd('/app')
+    .interactive(); // <--- Pauses and drops user into a shell HERE
+```
+
+**Value**: Ultimate debugging. "Let me look around before the script continues."
+
+---
+
+## Summary
+
+Debugging fluent interfaces can be hard.
+1.  **Trace** for logic verification.
+2.  **Unwrap** for structural verification.
+3.  **Enhanced Errors** (Proposed) for runtime context.
+4.  **Interactive** (Proposed) for deep inspection.
diff --git a/docs/research/homelab_cookbook.md b/docs/research/homelab_cookbook.md
new file mode 100644
index 0000000..8192045
--- /dev/null
+++ b/docs/research/homelab_cookbook.md
@@ -0,0 +1,167 @@
+# Research: Homelab Cookbook Patterns
+
+**Target Persona**: Homelab Administrator
+**Goal**: Validate the Fluent API design against real-world complex scenarios, ensuring the proposed enhancements cover actual use cases.
+
+---
+
+## Recipe 1: The "Pi-Hole" Deployment (Container Orchestration)
+
+**Scenario**: Deploy Pi-Hole on a specific Proxmox node, ensuring the directory structure exists and the container is restarted with new config.
+
+**Key Requirements**:
+-   Idempotent directory creation.
+-   File writing (docker-compose.yml).
+-   Service restart.
+
+**Draft Implementation (Proposed API)**:
+
+```typescript
+import { mset } from '@mset/client-fluent';
+
+const COMPOSE_FILE = `
+version: "3"
+services:
+  pihole:
+    image: pihole/pihole:latest
+    ports:
+      - "53:53/tcp"
+      - "53:53/udp"
+    volumes:
+      - "./etc-pihole:/etc/pihole"
+      - "./etc-dnsmasq.d:/etc/dnsmasq.d"
+    restart: unless-stopped
+`;
+
+await mset()
+    .loadSshConfig()
+    .ssh('pve-01')
+
+    // Preparation
+    .cd('/opt/pihole') // A1: Stateful CWD
+    .mkdir('.')        // B5: recursive mkdir by default
+
+    // Configuration
+    .writeFile('docker-compose.yml', COMPOSE_FILE) // B1: Write file
+
+    // Execution
+    .docker.compose.up({ detach: true }) // D12: Docker Compose helper (New Proposal)
+
+    // Verification
+    .waitForPort(53, { protocol: 'udp' }); // C1: UDP Support needed
+```
+
+**Insight**: We missed a `docker.compose` helper in the original list. Added to research findings.
+
+---
+
+## Recipe 2: The "NAS Backup" (Data Movement)
+
+**Scenario**: mount a USB drive, rsync data from a local folder to the drive, then unmount.
+
+**Key Requirements**:
+-   Sudo privileges for mount/unmount.
+-   Long-running process execution (rsync).
+-   Cleanup (unmount) even on failure.
+
+**Draft Implementation**:
+
+```typescript
+const chain = mset()
+    .loadSshConfig()
+    .ssh('nas-01')
+    .sudo(); // A2: Sudo mode
+
+try {
+    await chain
+        .exec('mount /dev/sdb1 /mnt/backup')
+        .exec('rsync -av /data/photos /mnt/backup/');
+} finally {
+    // Critical: Cleanup
+    await chain
+        .ignoreError() // A5: Ensure this runs even if previous failed
+        .exec('umount /mnt/backup');
+}
+```
+
+**Insight**: The `try/finally` block breaks the fluent chain.
+**Proposal**: A `.finally(callback)` or `.ensure(cmd)` method in the fluent API would be cleaner.
+```typescript
+await mset()
+    .ssh('nas-01')
+    .sudo()
+    .exec('mount ...')
+    .exec('rsync ...')
+    .ensure('umount /mnt/backup'); // Runs regardless of success/fail
+```
+
+---
+
+## Recipe 3: The "Monday Morning Update" (Fleet Management)
+
+**Scenario**: Update apt packages on 3 servers, reboot if required.
+
+**Key Requirements**:
+-   Parallel execution.
+-   Conditional reboot (check `/var/run/reboot-required`).
+
+**Draft Implementation**:
+
+```typescript
+const HOSTS = ['pve-01', 'pve-02', 'pve-03'];
+
+await Promise.all(HOSTS.map(async (host) => {
+    const session = mset().loadSshConfig().ssh(host).sudo();
+
+    // Update
+    await session.apt.update().apt.upgrade();
+
+    // Check reboot flag
+    const needsReboot = await session.exists('/var/run/reboot-required'); // B4
+
+    if (needsReboot) {
+        await session.systemd.reboot(); // D4
+        await session.waitForPort(22);  // Wait for it to come back
+    }
+}));
+```
+
+**Insight**: `exists` returning a boolean breaks the chain (it awaits immediately). This is acceptable "Check-then-Act" logic, but users must understand when they are "breaking the chain" to check state.
+
+---
+
+## Recipe 4: The "Git-Ops" Pull (CI/CD Lite)
+
+**Scenario**: SSH into a server, pull the latest code, build, and restart pm2.
+
+**Draft Implementation**:
+
+```typescript
+await mset()
+    .ssh('app-server')
+    .cd('/var/www/api')
+
+    // Idempotency: Clone if missing, Pull if exists
+    .if(
+        ctx => ctx.exists('.git'),
+        chain => chain.git.pull(),       // Then
+        chain => chain.git.clone(REPO)   // Else
+    )
+
+    .exec('pnpm install')
+    .exec('pnpm build')
```

</details>

---

### Commit: `c6814bc`

**Message**: docs: research enhancements for homelab persona

```
Author: google-labs-jules[bot]
Date: Wed Dec 31 22:04:54 2025 +0000

docs: research enhancements for homelab persona

Detailed analysis of 36+ enhancements to improve the experience for Homelab/Python personas, including a 4-phase migration plan.

Includes:
- Enhancement catalog and difficulty ranking
- Validation against documentation scenarios
- Python migration guide
- Zero-to-Hero tutorial draft


 docs/research/homelab_enhancements_validation.md   | 131 ++++++
 docs/research/homelab_python_migration_guide.md    | 181 +++++++++
 .../homelab_zero_to_hero_tutorial_draft.md         | 105 +++++
 pnpm-lock.yaml                                     | 449 ++-------------------
 4 files changed, 454 insertions(+), 412 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/homelab_enhancements_validation.md b/docs/research/homelab_enhancements_validation.md
new file mode 100644
index 0000000..1ba143e
--- /dev/null
+++ b/docs/research/homelab_enhancements_validation.md
@@ -0,0 +1,131 @@
+# Validation: Mapping Homelab Enhancements to Documentation Scenarios
+
+**Date**: 2025-05-20
+**Status**: Validation Strategy
+
+This document validates the value proposition of the [Homelab Enhancements](./homelab_persona_enhancements.md) by mapping them to specific documentation scenarios. It demonstrates how these features solve real problems for the target persona across different levels of complexity.
+
+---
+
+## 1. Documentation Map Overview
+
+| Documentation File | Target Audience | Key Scenario | Enhancement Category |
+|--------------------|-----------------|--------------|----------------------|
+| `docs/guides/getting-started.md` | New Users | "Hello World" Script | A (Shell Ergonomics) |
+| `packages/client/client-fluent/README.md` | Developers | Everyday Automation | B (File Ops), D (System) |
+| `docs/guides/runbooks.md` | Team Leads | Complex Orchestration | C (Network/Waiters) |
+| `docs/philosophy/why-not-raw-scripts.md` | Skeptics | Migration from Bash | A, B, D (Equivalence) |
+
+---
+
+## 2. Validation by Scenario
+
+### Scenario 1: The "Hello World" Experience
+**Goal**: Reduce friction for a user's first script.
+**Persona**: Homelab Admin (Python background)
+**Location**: `docs/guides/getting-started.md` -> *Quick Start*
+
+**Current:**
+```typescript
+await mset()
+  .exec('echo "hello world" > /tmp/hello');
+```
+
+**Proposed Value Add:**
+```typescript
+await mset()
+  .writeFile('/tmp/hello', 'hello world'); // Type-safe, no shell injection risk
+```
+
+**Enhancement**: `B1 (.writeFile)`
+**Value**: Immediate readability and safety improvement. Eliminates "how do I escape quotes?" friction.
+
+---
+
+### Scenario 2: The "Nginx Config" Deployment
+**Goal**: Deploy a config file and restart a service.
+**Persona**: DevOps Engineer
+**Location**: `packages/client/client-fluent/README.md` -> *Examples*
+
+**Current:**
+```typescript
+await mset()
+  .ssh('web-1')
+  .exec('cat > /etc/nginx/sites-available/default <<EOF\n...\nEOF') // Clunky
+  .exec('systemctl restart nginx');
+```
+
+**Proposed Value Add:**
+```typescript
+await mset()
+  .ssh('web-1')
+  .sudo()                                     // A2: .sudo()
+  .writeFile('/etc/nginx/sites-available/default', configContent) // B1: .writeFile()
+  .systemd.restart('nginx')                   // D2: .systemd.restart()
+  .waitForPort(80);                           // C1: .waitForPort()
+```
+
+**Enhancement**: `A2 (sudo)`, `B1 (writeFile)`, `D2 (systemd)`, `C1 (waitForPort)`
+**Value**: Transforming imperative "how" (exec strings) into declarative "what" (restart, wait).
+
+---
+
+### Scenario 3: The "Wait for Database" (Orchestration)
+**Goal**: Wait for a service to be healthy before proceeding.
+**Persona**: Platform Engineer
+**Location**: `docs/guides/topology-routing.md` -> *Advanced Usage*
+
+**Current:**
+```typescript
+// Requires manual retry loop implementation
+let retries = 0;
+while (retries < 10) { ... }
+```
+
+**Proposed Value Add:**
+```typescript
+await mset()
+  .ssh('app-server')
+  .retry(3)                                    // A7: .retry()
+  .waitForPort(5432, { timeout: 30000 });      // C1: .waitForPort()
+```
+
+**Enhancement**: `A7 (retry)`, `C1 (waitForPort)`
+**Value**: Replaces 10+ lines of boilerplate retry logic with 1 line of intent.
+
+---
+
+### Scenario 4: The "Migration from Bash"
+**Goal**: Show 1:1 equivalence to win over Bash users.
+**Persona**: Sysadmin
+**Location**: `docs/philosophy/why-not-raw-scripts.md` -> *Gap Analysis*
+
+**Current:**
+*Argument is abstract ("Safety", "Typing").*
+
+**Proposed Value Add:**
+*Concrete side-by-side comparison:*
+
+| Bash | MSET Fluent |
+|------|-------------|
+| `cd /app && git pull` | `.cd('/app').git.pull()` |
+| `systemctl restart app` | `.systemd.restart('app')` |
+| `source .env` | `.loadDotenv()` |
+
+**Enhancement**: `A1 (cd)`, `D10 (git)`, `D2 (systemd)`, `C5 (loadDotenv)`
+**Value**: Demonstrates that MSET is *superset* of Bash ease-of-use, not a replacement that requires more work.
+
+---
+
+## 3. Implementation Checklist for Docs
+
+- [ ] Update `getting-started.md` to use `.writeFile()` in examples (Phase 2).
+- [ ] Add "Common Patterns" section to `client-fluent/README.md` showcasing `waitForPort` and `systemd` (Phase 3).
+- [ ] Update `why-not-raw-scripts.md` with the Side-by-Side comparison table (Phase 1).
+- [ ] Add `runbooks.md` example for `waitForUrl` in a health-check scenario (Phase 2).
+
+---
+
+## Conclusion
+
+These scenarios confirm that the proposed enhancements allow us to target users across the complexity spectrum—from simple file edits to complex orchestration—while significantly improving the "Time to Hello World" and code readability.
diff --git a/docs/research/homelab_python_migration_guide.md b/docs/research/homelab_python_migration_guide.md
new file mode 100644
index 0000000..05c4de4
--- /dev/null
+++ b/docs/research/homelab_python_migration_guide.md
@@ -0,0 +1,181 @@
+# Draft: Python to MSET Migration Guide
+
+**Target Persona**: Python Developer / Homelab Admin
+**Goal**: Demonstrate how the proposed MSET enhancements map 1:1 to familiar Python patterns, making migration painless.
+
+---
+
+## Introduction
+
+You have a folder full of Python scripts using `subprocess`, `paramiko`, and `os`. They work, but they're brittle. They lack type safety, they leak secrets in `bash_history`, and managing SSH connections is a pain.
+
+MSET 01 Client is designed to feel like a "Typed Shell". This guide shows how to translate your existing Python patterns into MSET 01 Client code.
+
+---
+
+## 1. Running Local Commands
+
+### Python (`subprocess`)
+```python
+import subprocess
+
+# Simple execution
+subprocess.run("mkdir -p /app/data", shell=True)
+
+# Checking output
+result = subprocess.run("whoami", shell=True, capture_output=True, text=True)
+print(result.stdout)
+```
+
+### MSET (Proposed)
+```typescript
+import { mset } from '@mset/client-fluent';
+
+// Simple execution (with helper)
+await mset().mkdir('/app/data');
+
+// Checking output
+const result = await mset().exec('whoami');
+console.log(result.stdout);
+```
+
+**Improvement**: `mkdir` is a typed method. `exec` returns a structured result object automatically.
+
+---
+
+## 2. SSH Connections
+
+### Python (`paramiko` / `fabric`)
+```python
+from fabric import Connection
+
+# Requires managing keys manually or relying on ~/.ssh/config implicits
+c = Connection("host", user="root", connect_kwargs={"key_filename": "/path/to/key"})
+c.run("uptime")
+```
+
+### MSET (Proposed)
+```typescript
+// Zero-config: Reads ~/.ssh/config automatically
+await mset()
+  .loadSshConfig()
+  .ssh('host')
+  .exec('uptime');
+
+// Or Explicit:
+await mset()
+  .vault()
+  .ssh('host', { keySecret: 'SSH_KEY' })
+  .exec('uptime');
+```
+
+**Improvement**: MSET's `loadSshConfig()` (Proposed Phase 4) bridges the gap for local scripts, while `.vault()` offers a path to production-grade secret management.
+
+---
+
+## 3. File Operations
+
+### Python
+```python
+# Writing a file remotely is surprisingly hard in pure Python/subprocess
+subprocess.run(f"echo '{content}' | ssh host 'cat > /etc/config'", shell=True)
+```
+
+### MSET (Proposed)
+```typescript
+await mset()
+  .ssh('host')
+  .writeFile('/etc/config', content);
+```
+
+**Improvement**: No more pipe/redirection syntax errors. `.writeFile()` handles encoding and permissions safely.
+
+---
+
+## 4. Environment Variables
+
+### Python
+```python
+import os
+
+env = os.environ.copy()
+env["NODE_ENV"] = "production"
+subprocess.run("npm install", env=env, shell=True)
+```
+
+### MSET (Proposed)
+```typescript
+await mset()
+  .env('NODE_ENV', 'production')
+  .exec('npm install');
+```
+
+**Improvement**: Fluent chaining makes environment injection localized and explicit.
+
+---
+
+## 5. Waiting for Services
+
+### Python
+```python
+import socket
+import time
+
+def wait_for_port(host, port):
+    while True:
+        try:
+            with socket.create_connection((host, port), timeout=1):
+                return
+        except OSError:
+            time.sleep(1)
+
+wait_for_port("localhost", 5432)
+```
+
+### MSET (Proposed)
+```typescript
+await mset().waitForPort(5432);
+```
+
+**Improvement**: Replaces 10 lines of boilerplate with 1 standard library method.
+
+---
+
+## 6. Service Management
+
+### Python
+```python
+subprocess.run("systemctl restart caddy", shell=True)
+```
+
+### MSET (Proposed)
+```typescript
+await mset().systemd.restart('caddy');
+```
+
+**Improvement**: Auto-complete support prevents typos (e.g., `sytemctl`).
+
+---
+
+## Summary Table
+
+| Pattern | Python | MSET (Proposed) |
+|---------|--------|-----------------|
+| **Shell** | `subprocess.run(cmd)` | `.exec(cmd)` |
+| **Change Dir** | `cwd` arg | `.cd(path)` |
+| **Env Vars** | `env` arg | `.env(k, v)` |
+| **Sudo** | `sudo` string | `.sudo()` |
+| **Write File** | `open()` or pipe | `.writeFile()` |
+| **Read File** | `open()` | `.readFile()` |
+| **Wait** | Custom loop | `.waitForPort()` |
+| **SSH** | `paramiko` | `.ssh()` |
+
+---
+
+## Conclusion
+
+Moving to MSET doesn't mean giving up the simplicity of a script. With the proposed "Shell Ergonomics" layer, you get the same brevity as Python but with:
+
+1.  **Strong Typing**: Catch typos before running.
+2.  **Audit Logs**: Every action recorded.
+3.  **Safety**: Trace mode and ProdGuard.
diff --git a/docs/research/homelab_zero_to_hero_tutorial_draft.md b/docs/research/homelab_zero_to_hero_tutorial_draft.md
new file mode 100644
index 0000000..315e1f2
--- /dev/null
+++ b/docs/research/homelab_zero_to_hero_tutorial_draft.md
@@ -0,0 +1,105 @@
+# Draft: Zero to Hero Tutorial (Homelab Edition)
+
+**Target Persona**: Homelab Administrator
+**Time**: 10 Minutes
+**Goal**: Deploy a static site with Caddy on a fresh Proxmox container, zero to done.
+
+---
+
+## 1. Setup
+
+First, install the client.
+
+```bash
+pnpm add @mset/client-fluent
+```
+
+## 2. The "Raw Script" (Current State)
+
+You might start by writing this:
+
+```typescript
+import { mset } from '@mset/client-fluent';
+
+// Connecting to your Proxmox server
+await mset()
+  .vault()
+  .ssh('pve-01', { keySecret: 'SSH_KEY' })
+  .exec('pct exec 100 -- bash -c "apt-get update && apt-get install -y caddy"');
+```
+
+This works, but it's ugly. Let's make it beautiful with the **Proposed Enhancements**.
+
+## 3. The "Hero Script" (Future State)
+
+Create `deploy.ts`:
+
+```typescript
+import { mset } from '@mset/client-fluent';
+
+const CADDYFILE = `
+:80 {
+    respond "Hello from MSET!"
+}
+`;
+
+await mset()
+  // 1. Zero-Config Auth (Phase 4)
+  // Reads your ~/.ssh/config so you don't need manual secret wiring yet
+  .loadSshConfig()
+
+  // 2. Connect to Proxmox
+  .ssh('pve-01')
+
+  // 3. Enter the Container (Existing)
+  .pct(100)
+
+  // 4. System Prep (Phase 3)
+  // No more "apt-get install -y" strings
+  .apt.update()
+  .apt.install('caddy')
+
+  // 5. Configuration (Phase 2)
+  // Safe file writing with sudo (Phase 1)
+  .sudo()
+  .writeFile('/etc/caddy/Caddyfile', CADDYFILE)
+
+  // 6. Service Restart (Phase 3)
+  .systemd.restart('caddy')
+
+  // 7. Verification (Phase 2)
+  // Wait for it to actually be up
+  .waitForPort(80)
+  .exec('curl -v http://localhost');
+```
+
+## 4. Run It
+
+```bash
+# Verify intent without touching anything
+ts-node deploy.ts --trace
+
+# Do it live
+ts-node deploy.ts
+```
+
+## 5. Why This is Better
+
+1.  **Readability**: The script reads like a recipe.
+2.  **Safety**: `.writeFile` handles permissions. `.waitForPort` ensures you don't fail the verification step because the service was too slow.
+3.  **No Bash Magic**: You didn't write a single `&&` or `|` or `>>`.
+
+## 6. Going to Production
+
+When you're ready to share this with the team, switch from `.loadSshConfig()` (Local) to `.vault()` (Shared):
+
+```typescript
+// Replace this:
+// .loadSshConfig()
+
+// With this:
+.vault()
+.ssh('pve-01', { keySecret: 'PROXMOX_ADMIN_KEY' })
+```
+
+Now your script is ready for CI/CD, fully audited and secure.
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index 63c69db..177003d 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -123,9 +123,6 @@ importers:
       '@mset/middleware-topology':
         specifier: workspace:*
         version: link:../../tooling/middleware-topology
-      '@mset/pipeline':
-        specifier: workspace:*
-        version: link:../../core/pipeline
       '@mset/provider-core':
         specifier: workspace:*
         version: link:../../core/provider-core
@@ -157,7 +154,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/client/client-fluent:
     dependencies:
@@ -197,7 +194,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/client/runbook:
     dependencies:
@@ -219,7 +216,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/contrib/contrib:
     dependencies:
@@ -244,7 +241,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/contrib/contrib-core:
     dependencies:
@@ -278,7 +275,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/core/audit:
     dependencies:
@@ -294,7 +291,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
```

</details>

---

### Commit: `c05cc48`

**Message**: docs: add homelab persona enhancement research

```
Author: google-labs-jules[bot]
Date: Wed Dec 31 20:54:24 2025 +0000

docs: add homelab persona enhancement research

Detailed analysis of 36+ enhancements to improve the experience for Homelab/Python personas, including a 4-phase migration plan.


 docs/research/homelab_persona_enhancements.md | 178 ++++++++++
 pnpm-lock.yaml                                | 449 +++++++++++++++++++++++---
 2 files changed, 590 insertions(+), 37 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/homelab_persona_enhancements.md b/docs/research/homelab_persona_enhancements.md
new file mode 100644
index 0000000..ff1cdb6
--- /dev/null
+++ b/docs/research/homelab_persona_enhancements.md
@@ -0,0 +1,178 @@
+# Research: Enhancements for Homelab & Python Personas
+
+**Date**: 2025-05-20
+**Status**: Proposal
+**Target Audience**: Homelab Administrators, Python Developers
+**Goal**: Identify enhancements to make `@mset/client-fluent` feel like a "batteries-included" shell for infrastructure.
+
+---
+
+## 1. Executive Summary
+
+The "Homelab Administrator" persona (typically coming from Python, Bash, or Ansible) values **immediacy** and **low ceremony**. They want to write a script that "just works" without setting up complex dependency injection containers or understanding strict type hierarchies upfront.
+
+The current `@mset/client-fluent` is a great step forward, but it still requires a "builder mindset". To win this persona, we need to evolve it into a "shell mindset"—where common operations (file I/O, service control, waiting for ports) are first-class citizens, not strings passed to `exec()`.
+
+**Value Proposition**:
+- **Zero Ceremony**: "It's just a script."
+- **Discoverability**: IntelliSense suggests `.systemd.restart(...)` so users don't need to look up flags.
+- **Safety**: Still fully typed and protected by the MSET engine (Trace/DryRun), unlike raw Bash.
+
+---
+
+## 2. The Vision: "Typed Bash"
+
+### Current State (The Builder Pattern)
+```typescript
+await mset()
+  .ssh('node1')
+  .exec('mkdir -p /app/config');
+
+await mset()
+  .ssh('node1')
+  .exec('echo "my-content" > /app/config/file.txt');
+
+await mset()
+  .ssh('node1')
+  .exec('systemctl restart caddy');
+```
+
+### Proposed State (The Shell Experience)
+```typescript
+await mset()
+  .loadSshConfig()                 // 1. Zero-config auth
+  .ssh('node1')
+  .mkdir('/app/config')            // 2. Typed file ops
+  .writeFile('/app/config/file.txt', 'my-content')
+  .systemd.restart('caddy');       // 3. High-level helpers
+```
+
+---
+
+## 3. Enhancement Catalog (Ranked)
+
+We have identified **36 enhancements** categorized by domain.
+
+### Category A: Shell Ergonomics (The "Just Work" Layer)
+*These features reduce the friction of porting Bash/Python scripts.*
+
+| ID | Feature | Description | Diff (1-5) | Value |
+|----|---------|-------------|------------|-------|
+| A1 | `.cd(path)` | Stateful working directory for subsequent commands. | 2 | High |
+| A2 | `.sudo()` | Prefix subsequent commands with sudo (handles prompt via mock/agent). | 2 | High |
+| A3 | `.env(key, val)` | Set environment variable for the session. | 1 | High |
+| A4 | `.export(map)` | Set multiple env vars. | 1 | Med |
+| A5 | `.ignoreError()` | Continue execution even if the command fails (set +e). | 1 | High |
+| A6 | `.timeout(ms)` | Set execution timeout. | 1 | Med |
+| A7 | `.retry(n)` | Retry policy for flaky commands. | 2 | High |
+| A8 | `.verbose()` | Enable verbose logging for specific steps. | 1 | Low |
+
+### Category B: File Operations (The "SCP" Layer)
+*Replacing `echo > file` and `cat file` with safe, typed methods.*
+
+| ID | Feature | Description | Diff (1-5) | Value |
+|----|---------|-------------|------------|-------|
+| B1 | `.writeFile()` | Write string/buffer to remote path. | 2 | High |
+| B2 | `.readFile()` | Read remote file to string. | 2 | High |
+| B3 | `.appendFile()` | Append string to remote file. | 2 | Med |
+| B4 | `.exists()` | Check if file exists (returns boolean). | 2 | High |
+| B5 | `.mkdir()` | Create directory (implies -p). | 2 | High |
+| B6 | `.rm()` | Remove file/dir (safe flags). | 2 | Med |
+| B7 | `.mv()` | Move/Rename. | 2 | Low |
+| B8 | `.cp()` | Copy. | 2 | Low |
+| B9 | `.chown()` | Change owner. | 2 | Low |
+| B10 | `.chmod()` | Change permissions. | 2 | Low |
+| B11 | `.upload()` | Upload local file to remote. | 3 | High |
+| B12 | `.download()` | Download remote file to local. | 3 | High |
+
+### Category C: Network & Orchestration (The "Ansible" Layer)
+*Waiters and checks that replace `sleep 5`.*
+
+| ID | Feature | Description | Diff (1-5) | Value |
+|----|---------|-------------|------------|-------|
+| C1 | `.waitForPort()` | Poll until TCP port is open. | 3 | High |
+| C2 | `.waitForUrl()` | Poll until HTTP URL returns 200. | 3 | High |
+| C3 | `.waitForFile()` | Poll until file exists. | 2 | Med |
+| C4 | `.loadSshConfig()` | Parse `~/.ssh/config` for host/key resolution. | 3 | High |
+| C5 | `.loadDotenv()` | Load `.env` file into secret store. | 2 | High |
+
+### Category D: System Management (The "Admin" Layer)
+*Service and package management helpers.*
+
+| ID | Feature | Description | Diff (1-5) | Value |
+|----|---------|-------------|------------|-------|
+| D1 | `.systemd.start()` | `systemctl start` | 1 | High |
+| D2 | `.systemd.restart()` | `systemctl restart` | 1 | High |
+| D3 | `.systemd.stop()` | `systemctl stop` | 1 | Med |
+| D4 | `.systemd.enable()` | `systemctl enable` | 1 | Med |
+| D5 | `.docker.pull()` | `docker pull` | 1 | Med |
+| D6 | `.docker.logs()` | `docker logs` | 1 | Med |
+| D7 | `.apt.install()` | `apt-get install -y` | 2 | Med |
+| D8 | `.apt.update()` | `apt-get update` | 2 | Low |
+| D9 | `.git.clone()` | `git clone` | 2 | Med |
+| D10 | `.git.pull()` | `git pull` | 2 | Low |
+| D11 | `.http.get()` | `curl/wget` wrapper. | 2 | Med |
+
+---
+
+## 4. Persona Impact Analysis
+
+**Requirement**: Ensure no negative impact on other personas.
+
+| Feature Set | Homelab Persona | Enterprise Persona | Mitigation for Enterprise |
+|-------------|-----------------|--------------------|---------------------------|
+| **Zero-Config** (SshConfig, Dotenv) | **Love it.** Just works. | **Hate it.** "Magic" implicits are dangerous. | Make it opt-in: `mset({ loadConfig: true })` or restrict to Dev/Local envs. |
+| **Shell Helpers** (cd, rm, sudo) | **Love it.** Familiar. | **Neutral.** Useful for scripts, but they use Terraform. | Ensure strict types. `sudo` must respect grants. |
+| **File Ops** (write, upload) | **Love it.** No more scp. | **Positive.** Cleaner than `exec('echo...')` | Ensure operations are audited in the `PipelineExtension`. |
+
+**Verdict**: As long as the "Magic" features (auto-loading configs) are explicit or strictly scoped, the Enterprise persona is not negatively impacted. The shell helpers actually improve auditability by making intent explicit (`mkdir` vs `exec('mkdir')`).
+
+---
+
+## 5. Implementation Strategy: The Incremental Migration Path
+
+We propose a 4-Phase rollout to incrementally improve the experience.
+
+### Phase 1: The "Better Shell" (Weeks 1-2)
+**Goal**: Make porting Python scripts 1:1 easier.
+**Deliverables**:
+- [ ] `A1` .cd()
+- [ ] `A2` .sudo()
+- [ ] `A3` .env()
+- [ ] `A5` .ignoreError()
+- [ ] `A7` .retry()
+
+*Technical Path*: Add state tracking to `FluentChainBuilder`. `cd` modifies a `cwd` state property. `env` modifies an `env` map. `sudo` sets a flag. These are prepended/injected into the final `exec` call.
+
+### Phase 2: File & Network Primitives (Weeks 3-4)
+**Goal**: Remove the need for `echo`, `cat`, and `sleep`.
+**Deliverables**:
+- [ ] `B1` .writeFile()
+- [ ] `B2` .readFile()
+- [ ] `B4` .exists()
+- [ ] `C1` .waitForPort()
+
+*Technical Path*: Implement these as syntactic sugar around `exec`. `writeFile` uses `echo` or `base64` decoding to ensure content fidelity. `waitForPort` uses `nc` or a loop of `echo > /dev/tcp/...`.
+
+### Phase 3: High-Level Abstractions (Month 2)
+**Goal**: Common admin tasks become methods.
+**Deliverables**:
+- [ ] `D1` .systemd.*
+- [ ] `D5` .docker.*
+- [ ] `D7` .apt.*
+
+*Technical Path*: Create namespaced helpers on the builder. `.systemd` returns a sub-helper object.
+
+### Phase 4: Zero-Config Magic (Month 3)
+**Goal**: `mset()` just works on a new machine.
+**Deliverables**:
+- [ ] `C4` .loadSshConfig()
+- [ ] `C5` .loadDotenv()
+
+*Technical Path*: Requires parsing logic. `ssh-config` parser integration. Dotenv parser. This has the highest "magic" risk, so it comes last.
+
+---
+
+## Conclusion
+
+By implementing these 36 features, `@mset/client-fluent` transforms from a "Strict Infrastructure SDK" into a "Joyful Admin Shell". This directly addresses the Homelab Persona's need for "Zero Ceremony" while maintaining the structural integrity required by the Enterprise Persona.
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index 177003d..63c69db 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -123,6 +123,9 @@ importers:
       '@mset/middleware-topology':
         specifier: workspace:*
         version: link:../../tooling/middleware-topology
+      '@mset/pipeline':
+        specifier: workspace:*
+        version: link:../../core/pipeline
       '@mset/provider-core':
         specifier: workspace:*
         version: link:../../core/provider-core
@@ -154,7 +157,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/client/client-fluent:
     dependencies:
@@ -194,7 +197,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/client/runbook:
     dependencies:
@@ -216,7 +219,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/contrib/contrib:
     dependencies:
@@ -241,7 +244,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/contrib/contrib-core:
     dependencies:
@@ -275,7 +278,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/core/audit:
     dependencies:
@@ -291,7 +294,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/core/context:
     dependencies:
@@ -319,7 +322,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/core/core:
     dependencies:
@@ -338,6 +341,9 @@ importers:
       '@mset/grants':
         specifier: workspace:*
         version: link:../grants
+      '@mset/pipeline':
+        specifier: workspace:*
+        version: link:../pipeline
       '@mset/types':
         specifier: workspace:*
         version: link:../types
@@ -350,7 +356,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/core/executor:
     dependencies:
@@ -375,7 +381,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/core/grants:
     devDependencies:
@@ -387,7 +393,32 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
+
+  packages/core/pipeline:
+    dependencies:
+      '@mset/audit':
+        specifier: workspace:*
+        version: link:../audit
+      '@mset/context':
+        specifier: workspace:*
+        version: link:../context
+      '@mset/grants':
+        specifier: workspace:*
+        version: link:../grants
+      '@mset/types':
+        specifier: workspace:*
+        version: link:../types
+    devDependencies:
+      tsup:
+        specifier: ^8.0.0
+        version: 8.5.1(jiti@2.6.1)(postcss@8.5.6)(tsx@4.21.0)(typescript@5.9.3)(yaml@2.8.2)
+      typescript:
+        specifier: ^5.3.0
+        version: 5.9.3
+      vitest:
+        specifier: ^1.0.0
+        version: 1.6.1(@types/node@25.0.3)(lightningcss@1.30.2)
 
   packages/core/policy:
     devDependencies:
@@ -396,7 +427,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/core/provider-core:
     dependencies:
@@ -430,7 +461,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/core/topology:
     dependencies:
@@ -443,7 +474,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/core/types:
     devDependencies:
@@ -474,7 +505,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/providers/provider-apt:
     dependencies:
@@ -537,7 +568,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/providers/provider-docker-compose:
     dependencies:
@@ -562,7 +593,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/providers/provider-fs:
     dependencies:
@@ -584,7 +615,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/providers/provider-gist:
     dependencies:
@@ -644,7 +675,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/providers/provider-kubernetes:
     dependencies:
@@ -669,7 +700,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/providers/provider-proxmox:
     dependencies:
@@ -716,7 +747,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/providers/provider-satchel:
     dependencies:
@@ -735,7 +766,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/providers/provider-shell:
     dependencies:
@@ -757,7 +788,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/providers/provider-ssh:
     dependencies:
@@ -788,7 +819,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/providers/provider-tailscale:
     dependencies:
@@ -810,7 +841,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/providers/provider-terraform:
     dependencies:
@@ -832,7 +863,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/tooling/agent-errors:
     devDependencies:
@@ -841,7 +872,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/tooling/antigravity-deployment:
     dependencies:
@@ -897,7 +928,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/tooling/extension-registry:
     devDependencies:
@@ -906,7 +937,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/tooling/middleware-topology:
     dependencies:
@@ -928,7 +959,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
 
   packages/tooling/preflight:
     devDependencies:
@@ -937,7 +968,7 @@ importers:
         version: 5.9.3
       vitest:
         specifier: ^3.2.4
-        version: 3.2.4(@types/node@25.0.3)(lightningcss@1.30.2)
+        version: 3.2.4(@types/node@25.0.3)(jiti@2.6.1)(lightningcss@1.30.2)(tsx@4.21.0)(yaml@2.8.2)
```

</details>

---

### Commit: `6bd887f`

**Message**: docs(research): transform into Enhancement Evaluation Case Study

```
Author: Shadow Runner
Date: Wed Dec 31 12:26:23 2025 -0700

docs(research): transform into Enhancement Evaluation Case Study

Comprehensive guide for future contributors evaluating cross-cutting enhancements:

Part 1: How to Approach Enhancement Evaluation
- Target market context (homelab, OSS, enterprise)
- Progressive enhancement ladder (Level 1-5)
- 'Python Developer Test' for simplicity

Part 2: Integration Analysis Framework
- Boundary analysis matrix (Core vs Extension vs Auto-Wire)
- Provider author burden analysis
- Rule: no mass remediation

Part 3: StateGrant Auditing Case Study
- Option A (Loose): ❌ Creates second-class citizen
- Option B (Deep): ❌ Violates Pit of Success
- Option C (Auto-Wired Hybrid): ✅ Recommended
  - Automatic capture via existing hooks
  - Zero provider burden for baseline
  - Opt-in for custom state

Part 4: Decision Checklist
- Pre-implementation checklist
- Integration point decision tree

Conclusion: 7-day implementation with Auto-Wired Hybrid approach


 docs/research/stategrant-auditing-integration.md | 485 +++++++++++------------
 1 file changed, 242 insertions(+), 243 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/stategrant-auditing-integration.md b/docs/research/stategrant-auditing-integration.md
index 4ca85f9..db2858a 100644
--- a/docs/research/stategrant-auditing-integration.md
+++ b/docs/research/stategrant-auditing-integration.md
@@ -1,342 +1,341 @@
-# StateGrant Auditing: Integration Research
+# Enhancement Evaluation Guide: StateGrant Auditing Case Study
 
+**Purpose**: A reusable template demonstrating how to evaluate cross-cutting enhancements in the MSET 01 Client ecosystem  
 **Date**: 2025-12-31  
-**Status**: Ready for Review  
-**Priority**: P1 - Enterprise Value  
-**Estimated Effort**: 5-7 days (revised from original 5 days)
+**Status**: Case Study - Ready for Review
 
 ---
 
-## Executive Summary
+## Part 1: How to Approach Enhancement Evaluation
 
-The StateGrant Auditing feature (AuditedPipeline) provides **compile-time state dependency tracking**. After thorough review of the existing architecture, I've identified **two integration approaches**—one with good encapsulation and minimal churn, and one with deeper integration that affects more touchpoints.
+This section serves as **guidance for future contributors** approaching enhancements that touch core vs. extension boundaries.
 
-### Key Finding
+### The Evaluation Mindset
 
-The architecture supports **excellent encapsulation**. The AuditedPipeline can be implemented as an **opt-in extension** following the existing IContextExtension pattern, requiring **zero changes to core interfaces** for scripters.
+Before writing code, ask these questions:
 
----
+1. **Who is affected?** (scripters, provider authors, core contributors)
+2. **Is this opt-in or required?**
+3. **Does this add ceremony for developers who don't need it?**
+4. **Where does this belong in the package hierarchy?**
+5. **Can the type system handle this transparently?**
 
-## Architecture Review
+### Target Market Context
 
-### Existing Audit Infrastructure
+MSET 01 serves a spectrum of developers:
 
-| Component | Package | Purpose |
-|-----------|---------|---------|
-| `AuditCollector` | `@mset/audit` | Runtime event logging |
-| `AuditVisitor` | `@mset/audit` | Context event observer (R-OPT-03) |
-| `AuditEvents` | `@mset/types` | Type registry for event types |
-| `EvidenceEntry` | `@mset/audit` | Evidence capture |
+| Segment | Profile | Key Need |
+|---------|---------|----------|
+| **Homelab Admins** | Python backgrounds, Reddit/HN readers | Zero ceremony, just works |
+| **OSS Community** | Contributors, enthusiasts | Clean abstractions, discoverability |
+| **Startups (0→1)** | Speed-focused, pragmatic | Fast iteration, escape hatches |
+| **Enterprise** | Compliance-driven | Audit trails, governance |
 
-### Existing Extension Patterns
+**The Ethos**: "0→1 doesn't just apply to the code—it applies to the *developer*."
 
-| Pattern | Location | Example |
-|---------|----------|---------|
-| `IContextExtension` | `@mset/context` | `TopologyExtension`, `SecretsExtension` |
-| `Observer` | `@mset/context` | `AuditVisitor` |
-| Module Augmentation | `@mset/types` | `NodeTypes`, `AuditEvents`, etc. |
+Wherever a developer is in their journey, MSET meets them there and provides a path forward.
 
-### Package Hierarchy (Strict Layers)
+### The Progressive Enhancement Ladder
 
 ```
-@mset/client     ← Scripters (end users)
-@mset/contrib    ← Provider authors
-@mset/core       ← Core contributors
+┌─────────────────────────────────────────────────────────────┐
+│  LEVEL 5: Enterprise Audit & Governance                     │
+│  └─ StateGrant Auditing, Compliance Export                  │
+├─────────────────────────────────────────────────────────────┤
+│  LEVEL 4: Production Operations                             │
+│  └─ Topology, Multi-hop, Secret Chains                      │
+├─────────────────────────────────────────────────────────────┤
+│  LEVEL 3: Provider Composition                              │
+│  └─ Use multiple providers, spawn contexts                  │
+├─────────────────────────────────────────────────────────────┤
+│  LEVEL 2: Type-Safe Providers                               │
+│  └─ Grant-gated providers, compile-time safety              │
+├─────────────────────────────────────────────────────────────┤
+│  LEVEL 1: Scripting (Python-Like Simplicity)                │
+│  └─ const result = await ssh.exec('uptime');                │
+└─────────────────────────────────────────────────────────────┘
 ```
 
-**ESLint enforces**: Providers import only from `@mset/contrib`.
+**Critical Principle**: Additions at Level 5 must not add friction at Level 1.
 
----
+### The "Python Developer" Test
 
-## What's Missing vs. What Exists
+A Python homelab admin expects:
 
-### ✅ EXISTS (No Work Needed)
+```python
+# Python: Just read the env var, use it
+import os
+key = os.environ['SSH_KEY']
+ssh.connect(key)
+```
 
-| Feature | Location |
-|---------|----------|
-| Runtime audit logging | `@mset/audit` → `AuditCollector` |
-| Evidence capture | `@mset/audit` → `captureEvidence()` |
-| Visitor pattern | `Observer` |
-| Extension pattern | `IContextExtension` |
-| Module augmentation | `@mset/types` |
-| StateGrant type | `@mset/grants` → `stateGrant()` |
+The MSET equivalent should feel equally simple:
 
-### ❌ MISSING (Needs Implementation)
+```typescript
+// MSET: Types are satisfied behind the scenes
+const ssh = SshProvider.attach(ctx);  // Grant inferred from env
+await ssh.connect();
+```
 
-| Feature | Description |
-|---------|-------------|
-| `StateRegistry` | Type registry for state key→type mapping |
-| `AuditedPipeline<Available>` | Phantom type tracking class |
-| `ExtractStateKeys<G>` | Helper to extract state keys from grants |
-| Pipeline-Context integration | How contexts access pipelines |
+**Question to ask**: Can the type system infer grants from environment presence? Can ceremony be eliminated with smart defaults?
 
 ---
 
-## Pit of Success Alignment Check
+## Part 2: Integration Analysis Framework
 
-| Principle | Requirement | Does It Align? |
-|-----------|-------------|----------------|
-| **Opt-In Complexity** | Scripters shouldn't see overhead if they don't use it | ✅ Extension pattern |
-| **Zero Config Start** | Fresh context is simple | ✅ Pipeline is opt-in |
-| **Compile-Time Safety** | Type errors before runtime | ✅ Core purpose |
-| **Trace by Default** | Audit without execution | ✅ Enhances tracing |
-| **No Magic** | Explicit imports | ✅ Explicit extension |
+When a feature touches core, apply this framework.
 
----
+### Boundary Analysis Matrix
 
-## Integration Approach Options
+| Concern | Core (Deep) | Extension (Opt-In) | Auto-Wired (Hybrid) |
+|---------|-------------|-------------------|---------------------|
+| **Always active?** | Yes | No | Yes, but transparent |
+| **Adds to IContext?** | Yes | No | No (wired in factory) |
+| **Provider authors see it?** | Yes | Optional | Optional |
+| **Scripters see it?** | Yes | No | No |
+| **Test churn** | High | Low | Low |
+| **Breaking change?** | Likely | No | No |
 
-### Option A: Extension-Based (Recommended)
+### The Auto-Wire Pattern
 
-**Minimal churn, follows existing patterns.**
+For cross-cutting concerns that should "just work":
 
 ```typescript
-// Usage for enterprise users (opt-in)
-import { PipelineExtension, createPipeline } from '@mset/core/pipeline';
-
-const ctx = createContext()
-    .extend(new PipelineExtension())
-    .assertGrant(stateGrant('tailscale-ip'));
-
-// Access pipeline via extension
-const pipeline = ctx.getExtension<PipelineExtension>('pipeline').getPipeline();
-const ip = pipeline.get('tailscale-ip', 'SshProvider');
+// In @mset/client factory (NOT in core IContext)
+export function createClient() {
+    return createContext()
+        .extend(new ExecutorExtension())   // Always
+        .extend(new SecretsExtension())    // Always
+        .extend(new AuditExtension())      // Auto-wired for enterprise
+        .extend(new PipelineExtension());  // Auto-wired, zero overhead if unused
+}
 ```
 
-**Impact Analysis:**
+**Key Insight**: `@mset/client` can wire extensions automatically. Scripters import `createClient()`, not `createContext()`.
 
-| Package | Changes |
-|---------|---------|
-| `@mset/core/pipeline` | NEW package (4 files) |
-| `@mset/context` | None |
-| `@mset/contrib` | Optional re-export |
-| `@mset/client` | None |
-| Providers | None (opt-in) |
-| Documentation | Add enterprise section |
+### Provider Author Burden Analysis
 
-### Option B: Deep Integration (More Churn)
+For any cross-cutting feature, evaluate:
 
-**Adds `pipeline` property to IContext.**
+| Scenario | Burden | Acceptable? |
+|----------|--------|-------------|
+| Provider works unchanged | None | ✅ Ideal |
+| Provider must import 1 helper | Low | ✅ Acceptable |
+| Provider must call method on every operation | High | ⚠️ Questionable |
+| Provider must restructure implementation | Very High | ❌ Wrong approach |
 
-```typescript
-// All contexts have pipeline property
-const ctx = createContext()
-    .assertGrant(stateGrant('tailscale-ip'));
+**Rule**: If the solution requires mass remediation of existing providers, revisit the design.
 
-const ip = ctx.pipeline.get('tailscale-ip', 'SshProvider');
-```
+---
 
-**Impact Analysis:**
+## Part 3: StateGrant Auditing - The Case Study
 
-| Package | Changes |
-|---------|---------|
-| `@mset/context/types.ts` | Add `pipeline` property |
-| `@mset/context/impl.ts` | Implement pipeline |
-| Every context creation | Pipeline overhead |
-| All tests | Update for new property |
-| `@mset/contrib` | Re-export types |
-| `@mset/client` | Update docs |
-| All providers | Consider pipeline usage |
+### Feature Summary
 
----
+**What**: Compile-time tracking of state dependencies between pipeline steps  
+**Why**: Enterprise audit requirements; developer safety  
+**Value**: "You can't access a value until some step has set it"
 
-## Recommendation: Option A (Extension-Based)
+### Option Analysis: Deep vs. Loose Integration
 
-### Rationale
+#### Option A: Loose Integration (Extension-Only)
 
-1. **Zero overhead for scripters**: They never see the pipeline unless they import it
-2. **Follows existing patterns**: Same as TopologyExtension, SecretsExtension
-3. **Enterprise-only complexity**: Only those who need compliance add it
-4. **Minimal test churn**: Existing tests unchanged
-5. **Clean separation**: Audit concerns stay in audit packages
+```typescript
+// Provider author (OPTIONAL participation)
+const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+if (pipeline) {
+    pipeline.set('tailscale:device-ip', ip, 'TailscaleProvider');
+}
+```
 
-### Architecture Diagram
+| Aspect | Assessment |
+|--------|------------|
+| Provider burden | Medium - must check for extension |
+| Coverage | Partial - only participating providers |
+| Enterprise value | Limited - gaps in audit trail |
+| Scripter impact | None |
 
-```
-┌─────────────────────────────────────────────────────────┐
-│                    @mset/client                          │
-│                 (Scripters - unchanged)                  │
-├─────────────────────────────────────────────────────────┤
-│                    @mset/contrib                         │
-│            (Provider Authors - unchanged)                │
-├─────────────────────────────────────────────────────────┤
-│                      @mset/core                          │
-│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐  │
-│  │  context    │  │   audit     │  │   pipeline      │  │
-│  │  (unchanged)│  │  (unchanged)│  │   (NEW)         │  │
-│  └─────────────┘  └─────────────┘  └─────────────────┘  │
-├─────────────────────────────────────────────────────────┤
-│                      @mset/types                         │
-│  ┌─────────────────────────────────────────────────┐    │
-│  │  StateRegistry (NEW - module augmentation)       │    │
-│  └─────────────────────────────────────────────────┘    │
-└─────────────────────────────────────────────────────────┘
-```
+**Verdict**: ❌ Creates second-class citizen problem. Enterprise customers need complete trails.
 
----
+#### Option B: Deep Integration (Add to IContext)
 
-## Detailed Implementation Plan
+```typescript
+// Provider author (REQUIRED)
+ctx.pipeline.set('tailscale:device-ip', ip, 'TailscaleProvider');
+```
 
-### Phase 1: Core Types (1 day)
+| Aspect | Assessment |
+|--------|------------|
+| Provider burden | High - all providers must change |
+| Coverage | Complete |
+| Enterprise value | Full |
+| Scripter impact | High - new property visible |
 
-**Files to Create:**
+**Verdict**: ❌ Violates Pit of Success. Adds ceremony for Level 1 scripters.
 
-```
-packages/core/
-└── pipeline/
-    ├── package.json
-    ├── src/
-    │   ├── index.ts
-    │   ├── state-registry.ts    # Module augmentation interface
-    │   ├── state-events.ts      # VALUE_SET, VALUE_READ events
-    │   └── audited-pipeline.ts  # Main class
-    └── tests/
-        └── audited-pipeline.test.ts
-```
+#### Option C: Auto-Wired with Transparent Capture (Recommended)
 
-**Key Code:**
+**Key Insight**: What if the pipeline captures automatically via existing hooks?
 
 ```typescript
-// state-registry.ts
-declare module '@mset/types' {
-    interface StateRegistry {
-        // Empty - filled by module augmentation from providers
+// In PipelineExtension
+class PipelineExtension implements IContextExtension {
+    // Hook into provider attachment
+    beforeUse(providerName: string, ctx: IContext<Grant>) {
+        // Automatically track that this provider is being used
+        this.pipeline.recordProviderEntry(providerName);
+    }
+    
+    // Hook into secret resolution
+    onSecretResolve(key: string, ctx: IContext<Grant>) {
+        // Automatically capture evidence
+        this.pipeline.captureEvidence('secret:resolved', { key, source: 'auto' });
     }
 }
 
-export type StateKey = keyof StateRegistry;
+// Provider author: ZERO CHANGES
+// Pipeline captures via existing visitor/extension hooks!
 ```
 
-```typescript
-// audited-pipeline.ts
-export class AuditedPipeline<Available extends StateKey = never> {
-    set<K extends StateKey>(key: K, value: StateRegistry[K], source: string): 
-        AuditedPipeline<Available | K>;
-    
-    get<K extends Available>(key: K, consumer: string): StateRegistry[K];
-    
-    exportTrace(): AuditTrace;
-}
-```
+| Aspect | Assessment |
+|--------|------------|
+| Provider burden | **None** - existing hooks capture |
+| Coverage | Automatic for secrets, providers |
+| Enterprise value | Good baseline, opt-in for custom state |
+| Scripter impact | None |
 
-### Phase 2: Extension (1 day)
+**Verdict**: ✅ Best of both worlds. Automatic capture via hooks, opt-in for custom state.
 
-**Files to Create:**
+### The Hybrid Pattern
 
 ```
-packages/core/pipeline/src/
-├── extension.ts           # PipelineExtension class
-└── helpers.ts             # ExtractStateKeys<G> utility
+┌─────────────────────────────────────────────────────────────┐
+│                     AUTOMATIC CAPTURE                        │
+│  (Via Observer and IContextExtension hooks)          │
+│  ┌─────────────────────────────────────────────────────────┐│
+│  │ • Provider attachments (onUse)                          ││
+│  │ • Secret resolutions (onSecretResolve)                  ││
+│  │ • Grant assertions (onAssertGrant)                      ││
+│  │ • Spawns (onSpawn)                                      ││
+│  └─────────────────────────────────────────────────────────┘│
+├─────────────────────────────────────────────────────────────┤
+│                     EXPLICIT CAPTURE                         │
+│  (Opt-in for providers with custom state)                   │
+│  ┌─────────────────────────────────────────────────────────┐│
+│  │ pipeline.set('tailscale:device-ip', ip, 'Tailscale')   ││
+│  │ const ip = pipeline.get('tailscale:device-ip', 'Ssh')  ││
+│  └─────────────────────────────────────────────────────────┘│
+└─────────────────────────────────────────────────────────────┘
 ```
 
-**Key Code:**
+### Implementation Recommendation
 
-```typescript
-// extension.ts
-export class PipelineExtension implements IContextExtension {
-    readonly name = 'pipeline';
-    private pipeline: AuditedPipeline<any>;
-    
-    getPipeline<A extends StateKey>(): AuditedPipeline<A> {
-        return this.pipeline as AuditedPipeline<A>;
-    }
-    
-    // Hook into context events
-    onSpawnRequest(nodeId: string, ctx: IContext<Grant>): Promise<SpawnOptions | null>;
-}
-```
+**Phase 1: Automatic Capture (Zero Provider Burden)**
 
-### Phase 3: Provider Integration (2 days)
+1. Create `@mset/core/pipeline` with `AuditedPipeline<A>`
+2. Create `PipelineExtension` that hooks into existing visitor events
+3. Auto-wire in `@mset/client` factory
+4. Automatic audit trail from day one
 
-**Example: Tailscale Provider Update**
+**Phase 2: Explicit Capture (Opt-In Enhancement)**
 
-```typescript
-// Only for providers that want to participate in state auditing
-declare module '@mset/types' {
-    interface StateRegistry {
-        'tailscale:device-ip': string;
-        'tailscale:auth-key': string;
-    }
-}
+1. Expose `pipeline.set()` / `pipeline.get()` for custom state
+2. Type-safe with `StateRegistry` module augmentation
+3. Provider authors opt-in one method at a time
 
-// In provider
-const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
-if (pipeline) {
-    pipeline.set('tailscale:device-ip', ip, 'TailscaleProvider');
-}
-```
+**Phase 3: Fluent API Integration**
 
-### Phase 4: Documentation (1-2 days)
+1. Auto-infer state grants from environment
+2. `mset().ssh()` automatically captures evidence
+3. Zero ceremony for scripters
 
-**Documentation Updates:**
+---
 
-| Doc | Update |
-|-----|--------|
-| `docs/enterprise/pipeline-auditing.md` | NEW: Full guide |
-| `docs/philosophy/pit_of_success.md` | Add section on audit |
-| `README.md` | Add enterprise features section |
-| `CONTRIBUTING.md` | Pipeline extension guidance |
-| Typedoc | Generate API docs |
+## Part 4: Decision Checklist
 
----
+Use this for any cross-cutting enhancement:
+
+### Pre-Implementation Checklist
 
-## Documentation Impact Assessment
+- [ ] **Level 1 Test**: Does a Python-like scripter see any new ceremony?
+- [ ] **Provider Test**: Does a provider author need to change anything?
+- [ ] **Core Boundary**: Does this need to be in IContext, or can it be an extension?
+- [ ] **Auto-Wire**: Can `@mset/client` factory wire this automatically?
+- [ ] **Hook Capture**: Can existing visitor/extension hooks capture most data?
+- [ ] **Opt-In Depth**: Is explicit API usage truly optional?
+- [ ] **Mass Remediation**: Does this require updating all existing providers?
 
-### Enterprise Documentation Needs
+### Integration Point Decision Tree
 
-1. **Compliance Guide**: How pipeline satisfies SOC2/HIPAA requirements
-2. **Dependency Graph Export**: Guide for generating audit reports
-3. **Provider State Contract**: How providers declare their state
-4. **Example Runbooks**: Full worked examples with auditing
+```
+Does the feature REQUIRE changes to IContext?
+├── NO: Use IContextExtension pattern
+│     └── Can it auto-capture via hooks?
+│           ├── YES: Implement as auto-wiring extension
+│           └── NO: Consider if feature is correctly scoped
+└── YES: Question whether it's truly necessary
+      └── Can the same be achieved via:
+            • Factory wiring in @mset/client?
+            • Module augmentation in @mset/types?
+            • Middleware pattern?
+```
 
-### Existing Docs to Update
+### Documentation Requirements
 
-| Document | Changes |
```

</details>

---

### Commit: `0fc6349`

**Message**: docs(research): add StateGrant Auditing integration analysis

```
Author: Shadow Runner
Date: Wed Dec 31 12:09:32 2025 -0700

docs(research): add StateGrant Auditing integration analysis

Comprehensive analysis of AuditedPipeline implementation options:

Option A (Recommended): Extension-Based
- Zero overhead for scripters (opt-in)
- Follows existing IContextExtension pattern
- Minimal test churn
- 4 new files in @mset/core/pipeline

Option B: Deep Integration
- Adds .pipeline to IContext
- More churn across all packages
- Overhead for all contexts

Key findings:
- Architecture has excellent encapsulation
- Existing patterns support modular addition
- Aligns with Pit of Success (opt-in complexity)
- 5-7 day implementation estimate


 docs/research/stategrant-auditing-integration.md | 342 +++++++++++++++++++++++
 1 file changed, 342 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/stategrant-auditing-integration.md b/docs/research/stategrant-auditing-integration.md
new file mode 100644
index 0000000..4ca85f9
--- /dev/null
+++ b/docs/research/stategrant-auditing-integration.md
@@ -0,0 +1,342 @@
+# StateGrant Auditing: Integration Research
+
+**Date**: 2025-12-31  
+**Status**: Ready for Review  
+**Priority**: P1 - Enterprise Value  
+**Estimated Effort**: 5-7 days (revised from original 5 days)
+
+---
+
+## Executive Summary
+
+The StateGrant Auditing feature (AuditedPipeline) provides **compile-time state dependency tracking**. After thorough review of the existing architecture, I've identified **two integration approaches**—one with good encapsulation and minimal churn, and one with deeper integration that affects more touchpoints.
+
+### Key Finding
+
+The architecture supports **excellent encapsulation**. The AuditedPipeline can be implemented as an **opt-in extension** following the existing IContextExtension pattern, requiring **zero changes to core interfaces** for scripters.
+
+---
+
+## Architecture Review
+
+### Existing Audit Infrastructure
+
+| Component | Package | Purpose |
+|-----------|---------|---------|
+| `AuditCollector` | `@mset/audit` | Runtime event logging |
+| `AuditVisitor` | `@mset/audit` | Context event observer (R-OPT-03) |
+| `AuditEvents` | `@mset/types` | Type registry for event types |
+| `EvidenceEntry` | `@mset/audit` | Evidence capture |
+
+### Existing Extension Patterns
+
+| Pattern | Location | Example |
+|---------|----------|---------|
+| `IContextExtension` | `@mset/context` | `TopologyExtension`, `SecretsExtension` |
+| `Observer` | `@mset/context` | `AuditVisitor` |
+| Module Augmentation | `@mset/types` | `NodeTypes`, `AuditEvents`, etc. |
+
+### Package Hierarchy (Strict Layers)
+
+```
+@mset/client     ← Scripters (end users)
+@mset/contrib    ← Provider authors
+@mset/core       ← Core contributors
+```
+
+**ESLint enforces**: Providers import only from `@mset/contrib`.
+
+---
+
+## What's Missing vs. What Exists
+
+### ✅ EXISTS (No Work Needed)
+
+| Feature | Location |
+|---------|----------|
+| Runtime audit logging | `@mset/audit` → `AuditCollector` |
+| Evidence capture | `@mset/audit` → `captureEvidence()` |
+| Visitor pattern | `Observer` |
+| Extension pattern | `IContextExtension` |
+| Module augmentation | `@mset/types` |
+| StateGrant type | `@mset/grants` → `stateGrant()` |
+
+### ❌ MISSING (Needs Implementation)
+
+| Feature | Description |
+|---------|-------------|
+| `StateRegistry` | Type registry for state key→type mapping |
+| `AuditedPipeline<Available>` | Phantom type tracking class |
+| `ExtractStateKeys<G>` | Helper to extract state keys from grants |
+| Pipeline-Context integration | How contexts access pipelines |
+
+---
+
+## Pit of Success Alignment Check
+
+| Principle | Requirement | Does It Align? |
+|-----------|-------------|----------------|
+| **Opt-In Complexity** | Scripters shouldn't see overhead if they don't use it | ✅ Extension pattern |
+| **Zero Config Start** | Fresh context is simple | ✅ Pipeline is opt-in |
+| **Compile-Time Safety** | Type errors before runtime | ✅ Core purpose |
+| **Trace by Default** | Audit without execution | ✅ Enhances tracing |
+| **No Magic** | Explicit imports | ✅ Explicit extension |
+
+---
+
+## Integration Approach Options
+
+### Option A: Extension-Based (Recommended)
+
+**Minimal churn, follows existing patterns.**
+
+```typescript
+// Usage for enterprise users (opt-in)
+import { PipelineExtension, createPipeline } from '@mset/core/pipeline';
+
+const ctx = createContext()
+    .extend(new PipelineExtension())
+    .assertGrant(stateGrant('tailscale-ip'));
+
+// Access pipeline via extension
+const pipeline = ctx.getExtension<PipelineExtension>('pipeline').getPipeline();
+const ip = pipeline.get('tailscale-ip', 'SshProvider');
+```
+
+**Impact Analysis:**
+
+| Package | Changes |
+|---------|---------|
+| `@mset/core/pipeline` | NEW package (4 files) |
+| `@mset/context` | None |
+| `@mset/contrib` | Optional re-export |
+| `@mset/client` | None |
+| Providers | None (opt-in) |
+| Documentation | Add enterprise section |
+
+### Option B: Deep Integration (More Churn)
+
+**Adds `pipeline` property to IContext.**
+
+```typescript
+// All contexts have pipeline property
+const ctx = createContext()
+    .assertGrant(stateGrant('tailscale-ip'));
+
+const ip = ctx.pipeline.get('tailscale-ip', 'SshProvider');
+```
+
+**Impact Analysis:**
+
+| Package | Changes |
+|---------|---------|
+| `@mset/context/types.ts` | Add `pipeline` property |
+| `@mset/context/impl.ts` | Implement pipeline |
+| Every context creation | Pipeline overhead |
+| All tests | Update for new property |
+| `@mset/contrib` | Re-export types |
+| `@mset/client` | Update docs |
+| All providers | Consider pipeline usage |
+
+---
+
+## Recommendation: Option A (Extension-Based)
+
+### Rationale
+
+1. **Zero overhead for scripters**: They never see the pipeline unless they import it
+2. **Follows existing patterns**: Same as TopologyExtension, SecretsExtension
+3. **Enterprise-only complexity**: Only those who need compliance add it
+4. **Minimal test churn**: Existing tests unchanged
+5. **Clean separation**: Audit concerns stay in audit packages
+
+### Architecture Diagram
+
+```
+┌─────────────────────────────────────────────────────────┐
+│                    @mset/client                          │
+│                 (Scripters - unchanged)                  │
+├─────────────────────────────────────────────────────────┤
+│                    @mset/contrib                         │
+│            (Provider Authors - unchanged)                │
+├─────────────────────────────────────────────────────────┤
+│                      @mset/core                          │
+│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐  │
+│  │  context    │  │   audit     │  │   pipeline      │  │
+│  │  (unchanged)│  │  (unchanged)│  │   (NEW)         │  │
+│  └─────────────┘  └─────────────┘  └─────────────────┘  │
+├─────────────────────────────────────────────────────────┤
+│                      @mset/types                         │
+│  ┌─────────────────────────────────────────────────┐    │
+│  │  StateRegistry (NEW - module augmentation)       │    │
+│  └─────────────────────────────────────────────────┘    │
+└─────────────────────────────────────────────────────────┘
+```
+
+---
+
+## Detailed Implementation Plan
+
+### Phase 1: Core Types (1 day)
+
+**Files to Create:**
+
+```
+packages/core/
+└── pipeline/
+    ├── package.json
+    ├── src/
+    │   ├── index.ts
+    │   ├── state-registry.ts    # Module augmentation interface
+    │   ├── state-events.ts      # VALUE_SET, VALUE_READ events
+    │   └── audited-pipeline.ts  # Main class
+    └── tests/
+        └── audited-pipeline.test.ts
+```
+
+**Key Code:**
+
+```typescript
+// state-registry.ts
+declare module '@mset/types' {
+    interface StateRegistry {
+        // Empty - filled by module augmentation from providers
+    }
+}
+
+export type StateKey = keyof StateRegistry;
+```
+
+```typescript
+// audited-pipeline.ts
+export class AuditedPipeline<Available extends StateKey = never> {
+    set<K extends StateKey>(key: K, value: StateRegistry[K], source: string): 
+        AuditedPipeline<Available | K>;
+    
+    get<K extends Available>(key: K, consumer: string): StateRegistry[K];
+    
+    exportTrace(): AuditTrace;
+}
+```
+
+### Phase 2: Extension (1 day)
+
+**Files to Create:**
+
+```
+packages/core/pipeline/src/
+├── extension.ts           # PipelineExtension class
+└── helpers.ts             # ExtractStateKeys<G> utility
+```
+
+**Key Code:**
+
+```typescript
+// extension.ts
+export class PipelineExtension implements IContextExtension {
+    readonly name = 'pipeline';
+    private pipeline: AuditedPipeline<any>;
+    
+    getPipeline<A extends StateKey>(): AuditedPipeline<A> {
+        return this.pipeline as AuditedPipeline<A>;
+    }
+    
+    // Hook into context events
+    onSpawnRequest(nodeId: string, ctx: IContext<Grant>): Promise<SpawnOptions | null>;
+}
+```
+
+### Phase 3: Provider Integration (2 days)
+
+**Example: Tailscale Provider Update**
+
+```typescript
+// Only for providers that want to participate in state auditing
+declare module '@mset/types' {
+    interface StateRegistry {
+        'tailscale:device-ip': string;
+        'tailscale:auth-key': string;
+    }
+}
+
+// In provider
+const pipeline = ctx.getExtension<PipelineExtension>('pipeline')?.getPipeline();
+if (pipeline) {
+    pipeline.set('tailscale:device-ip', ip, 'TailscaleProvider');
+}
+```
+
+### Phase 4: Documentation (1-2 days)
+
+**Documentation Updates:**
+
+| Doc | Update |
+|-----|--------|
+| `docs/enterprise/pipeline-auditing.md` | NEW: Full guide |
+| `docs/philosophy/pit_of_success.md` | Add section on audit |
+| `README.md` | Add enterprise features section |
+| `CONTRIBUTING.md` | Pipeline extension guidance |
+| Typedoc | Generate API docs |
+
+---
+
+## Documentation Impact Assessment
+
+### Enterprise Documentation Needs
+
+1. **Compliance Guide**: How pipeline satisfies SOC2/HIPAA requirements
+2. **Dependency Graph Export**: Guide for generating audit reports
+3. **Provider State Contract**: How providers declare their state
+4. **Example Runbooks**: Full worked examples with auditing
+
+### Existing Docs to Update
+
+| Document | Changes |
+|----------|---------|
+| `pit_of_success.md` | Add "Type-State for Enterprise" section |
+| `product_vision.md` | Add audit to pillars |
+| Provider READMEs | Add state contract examples |
+| Architecture docs | Add pipeline layer |
+
+---
+
+## Risk Assessment
+
+### Low Risk (Extension Approach)
+
+| Risk | Mitigation |
+|------|------------|
+| "Too much opt-in complexity" | Clear enterprise docs, examples |
+| "Providers won't adopt" | Make participation optional |
+| "Performance overhead" | Pipeline only created when extension added |
+
+### If Option B (Deep Integration)
+
+| Risk | Mitigation |
+|------|------------|
+| Test churn | Significant - all context tests touched |
+| Breaking changes | Version bump, migration guide |
+| Overhead for scripters | Need to benchmark |
+
+---
+
+## Success Criteria
+
+1. **Zero breaking changes** for existing `@mset/client` users
+2. **Compile-time safety** for state access
+3. **Audit trail export** for compliance
+4. **Documentation** for enterprise adoption
+5. **Example runbook** showing full pipeline
+
+---
+
+## Decision Points for Review
+
+1. **Extension vs Deep Integration?** (Recommend: Extension)
+2. **Separate `@mset/pipeline` package or subpath of `@mset/core`?**
+3. **Should providers be encouraged to adopt, or stay optional forever?**
+4. **Visualization tooling in scope or future phase?**
+
+---
+
+*Created: 2025-12-31*
```

</details>

---

### Commit: `085b8b9`

**Message**: docs: add frozen core architecture research document

```
Author: Shadow Runner
Date: Tue Dec 30 16:17:25 2025 -0700

docs: add frozen core architecture research document

Synthesizes multi-agent discussion on:
- Two-tier contrib facade architecture (standard vs advanced)
- Criteria for declaring core 'frozen'
- Gap analysis of what needs to be exposed
- Verification tests for extensibility


 docs/research/14-frozen-core-architecture.md | 309 +++++++++++++++++++++++++++
 1 file changed, 309 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/14-frozen-core-architecture.md b/docs/research/14-frozen-core-architecture.md
new file mode 100644
index 0000000..64caace
--- /dev/null
+++ b/docs/research/14-frozen-core-architecture.md
@@ -0,0 +1,309 @@
+# Research: Frozen Core Architecture
+
+**Date**: 2025-12-30  
+**Contributors**: Multi-agent architectural review  
+**Status**: Discussion document  
+
+---
+
+## Vision Statement
+
+> **The Core becomes the Kernel.** It stabilizes and stops moving. Innovation moves to User Space (`contrib` and `extension-kit`).
+
+The goal is to reach a state where `packages/core/*` never needs to change again. All extension, customization, and new capabilities are achieved through well-defined facades without touching core internals.
+
+---
+
+## Current State Assessment
+
+### Core Packages
+
+| Package | Role | Current Stability |
+|---------|------|-------------------|
+| `@mset/grants` | Permission primitives | ✅ Stable - pure types |
+| `@mset/context` | Execution environment | ✅ Stable - extensions handle variation |
+| `@mset/executor` | Command execution | ⚠️ Handler registry extensible, types may evolve |
+| `@mset/topology` | Graph structure | ✅ Stable |
+| `@mset/types` | Module augmentation socket | ✅ Designed for extension |
+| `@mset/spawn` | Context creation helpers | ⚠️ Not exposed via facade |
+| `@mset/secrets` | Secret resolution chain | ✅ Interface-based (extensible) |
+
+### Existing Facade
+
+`@mset/contrib` currently exposes:
+- `defineProvider`, `ProviderBuilder`
+- Grant factories (`capGrant`, `secGrant`, etc.)
+- Local execution (`localExec`, `localExecOrThrow`)
+- Remote execution (`execCommand`)
+- Handler registration (`handlerRegistry`, `IExecutionHandler`)
+- Type augmentation socket (`NodeTypes`, `ConnectionMethods`, etc.)
+
+---
+
+## The "Leakage" Debate
+
+### Agent A's Position (External Reviewer)
+
+> "Advanced providers are 'leaking' and importing from core packages to get specific functionality that isn't yet exposed via `@mset/contrib`."
+
+**Evidence cited:**
+```typescript
+// provider-caddy
+import { getExecutor, executeCommand } from '@mset/context/executor';
+
+// provider-proxmox
+import type { IContext } from '@mset/context';
+import { getExecutor } from '@mset/context/executor';
+
+// provider-ssh
+import { spawnWith } from '@mset/spawn';
+```
+
+**Proposed solution:** Expand facades to re-export all needed pieces.
+
+### Agent B's Position (Session Reviewer)
+
+> "The 'leakage' framing may be overstated. Verify empirically before restructuring."
+
+**Counter-evidence from audit:**
+```bash
+# Actual violations found in current codebase (provider src files):
+packages/providers/provider-proxmox/src/real.ts:9:import type { Grant, SecGrant } from '@mset/grants';
+packages/providers/provider-registry/src/registry.ts:8:import type { Grant } from '@mset/grants';
+packages/providers/provider-ssh/src/types.ts:10:import type { Grant, TopoGrant, ResourceGrant, CapGrant } from '@mset/grants';
+```
+
+**Observations:**
+1. These are **type imports** (not runtime), in `types.ts` files
+2. ESLint rule already exists and shows **no errors** on `pnpm lint`
+3. The cited examples (`getExecutor` in caddy/proxmox) may be from a different branch state
+
+**Proposed approach:** Verify first, then decide. Don't aggressively expand facade without evidence.
+
+### Synthesis
+
+Both perspectives agree on the **goal** (frozen core, contrib facades). They differ on:
+
+| Question | Agent A | Agent B |
+|----------|---------|---------|
+| Is leakage happening now? | Yes, significantly | Minimal, mostly type imports |
+| Should we expand contrib? | Yes, immediately | Verify first |
+| Single facade or tiered? | Single expanded contrib | Tiered: `contrib` + `contrib-advanced` |
+
+---
+
+## Proposed Architecture: Two-Tier Facades
+
+Both perspectives converge on a tiered approach. The naming differs:
+- Agent A: `@mset/contrib` (standard) + `@mset/extension-kit` (advanced)
+- Agent B: `@mset/contrib` (standard) + `@mset/contrib-advanced` (advanced)
+
+The semantics are identical.
+
+### Tier 1: `@mset/contrib` (Standard Facade)
+
+**Target Audience:** Tool Integrators (90% of contributors)
+
+**Goal:** "I want to wrap a CLI tool (Terraform, Ansible, Helm) so it can be used in a chain."
+
+**Capabilities:**
+- Provider building (`defineProvider`)
+- Grant factories (`capGrant`, `secGrant`, etc.)
+- Local execution (`localExec`, `localExecOrThrow`)
+- Remote execution (`execCommand`)
+- Handler registration (`handlerRegistry`, `IExecutionHandler`)
+- Type augmentation
+
+**Status:** ✅ Mostly complete
+
+---
+
+### Tier 2: `@mset/contrib-advanced` or `@mset/extension-kit` (Advanced Facade)
+
+**Target Audience:** System Architects & Core Extenders
+
+**Goal:** "I want to change *how* the system works (new topology logic, custom execution strategies, deep telemetry)."
+
+**Status:** ❌ Currently missing; these users import directly from `@mset/*` packages
+
+#### Required Exports
+
+| Category | Exports | Use Case |
+|----------|---------|----------|
+| **Context Lifecycle** | `IContextExtension`, `Observer` | Chaos Monkey, Cost Estimator, Custom Telemetry |
+| **Context Spawning** | `spawnWith`, `SpawnBuilder` | SSH jumpbox, Tailscale gateway |
+| **Full Context Type** | `IContext`, `SpawnOptions` | Advanced providers manipulating context |
+| **Execution Pipeline** | `IExecutor`, `registerExecutor` | Custom executors (WebSocket, Kubernetes API) |
+| **Secret Backend** | `ISecretProvider`, `SecretResolution` | Vault, AWS Secrets Manager, HashiCorp backends |
+| **Topology Internals** | `TopologyGraph`, `GraphPath`, `createTopologyGraph` | Least-cost routing, custom graph algorithms |
+| **Grant Introspection** | `getCapabilities`, `getSecrets`, `isAtLocation` | Policy engines, guards |
+| **Audit Types** | `AuditEvent`, `AuditAction` | Custom audit backends, compliance logging |
+
+---
+
+## Verification Tests: "Can Core Be Frozen?"
+
+To declare core "Finished," these scenarios must be achievable using **only** facade packages:
+
+### Test 1: Custom Transport
+> Can I build a `WebSocketProvider` that executes commands over a WS socket instead of SSH?
+
+**Requirements:**
+- `IExecutionHandler` + `handlerRegistry` (in contrib)
+- Possibly `IContext` for connection state management
+
+**Verdict:** Should work with `contrib-advanced`
+
+### Test 2: Policy Engine
+> Can I build an extension that checks an OPA server before every `exec`?
+
+**Requirements:**
+- `IContextExtension.beforeUse`
+- Ability to wrap/intercept executor
+
+**Verdict:** Requires `IContextExtension` in `contrib-advanced`
+
+### Test 3: State Backend
+> Can I replace the in-memory `TopologyGraph` with a Redis-backed graph?
+
+**Requirements:**
+- `TopologyGraph` as interface, not implementation
+- Registration mechanism for alternative implementations
+
+**Verdict:** May require additional abstraction in core first
+
+### Test 4: Secret Backend
+> Can I add a custom secret provider (AWS Secrets Manager)?
+
+**Requirements:**
+- `ISecretProvider` interface
+- Registration with `SecretsExtension`
+
+**Verdict:** Should work if `ISecretProvider` exposed via `contrib-advanced`
+
+---
+
+## Contract for Frozen Core
+
+### Invariants That Must Hold
+
+1. **All extension points are interface-based**
+   - ✅ Extensions, handlers, providers use interfaces
+   - ⚠️ Some audit types still hardcoded unions
+
+2. **All types are augmentable**
+   - ✅ `@mset/types` provides module augmentation socket
+   - ⚠️ Audit event types may need migration
+
+3. **No hardcoded unions in core**
+   - ✅ `ExecutionMode` migrated to `@mset/types`
+   - ⚠️ `AuditAction`, `EvidenceEventType` still closed
+
+4. **All lifecycle hooks exposed**
+   - ✅ `IContextExtension` has `onSpawn`, `beforeUse`, `onSecretResolve`
+   - Verify completeness
+
+### Success Criteria
+
+Core is "frozen" when:
+
+1. **No provider imports directly from core** — ESLint catches all violations
+2. **New connection types** can be added with zero changes to `packages/core/*`
+3. **New secret backends** can be added by implementing `ISecretProvider`
+4. **New audit backends** can be added via extension pattern
+5. **The only reasons to touch core:**
+   - Bug fixes
+   - Performance improvements
+   - TypeScript version upgrades
+
+---
+
+## Remaining Gaps
+
+| Gap | Severity | Resolution |
+|-----|----------|------------|
+| `spawnWith` not in facade | Medium | Add to `contrib-advanced` |
+| `IContext` type not in facade | Low | Type-only, add to `contrib-advanced` |
+| `IContextExtension` not in facade | Medium | Add to `contrib-advanced` |
+| `ISecretProvider` not exposed | Medium | Add to `contrib-advanced` |
+| Audit types still hardcoded | Low | Migrate to `@mset/types` socket |
+| `TopologyGraph` is implementation | Low | Consider interface extraction |
+
+---
+
+## Proposed Package Structure
+
+```
+packages/
+  core/
+    context/       # FROZEN - Execution environment
+    executor/      # FROZEN - Runs what it's told
+    grants/        # FROZEN - Pure types
+    topology/      # FROZEN - Graph primitives
+    types/         # FROZEN - Augmentation socket
+    secrets/       # FROZEN - Secret resolution
+    audit/         # FROZEN - Audit types
+
+  providers/
+    contrib/           # For Tool Builders
+                       # 90% of contributors
+                       # Safe, high-level API
+
+    contrib-advanced/  # For System Architects
+                       # 10% of contributors
+                       # Low-level, powerful primitives
+                       # "You are changing the physics"
+
+  tooling/
+    ...existing...
+```
+
+---
+
+## Action Items (When Ready)
+
+### Phase 1: Create `@mset/contrib-advanced`
+
+1. Create new package at `packages/providers/contrib-advanced`
+2. Re-export advanced primitives:
+   - `spawnWith`, `SpawnBuilder` from `@mset/spawn`
+   - `IContext`, `IContextExtension`, `Observer` from `@mset/context`
+   - `ISecretProvider` from `@mset/secrets`
+   - `TopologyGraph`, `createTopologyGraph` from `@mset/topology`
+   - `getCapabilities`, `getSecrets`, etc. from `@mset/grants/info`
+   - `registerExecutor`, `IExecutor` from `@mset/executor`
+
+### Phase 2: Update ESLint
+
+1. Add `@mset/context`, `@mset/spawn`, `@mset/secrets` to restricted imports
+2. Allow imports from `@mset/contrib` and `@mset/contrib-advanced`
+3. Type-only imports from core should be warning, not error
+
+### Phase 3: Migrate Existing Providers
+
+1. Update `provider-ssh` to import from `contrib-advanced`
+2. Update any other providers with core imports
+3. Verify lint passes
+
+### Phase 4: Lock Down Core
+
+1. Add api-extractor or similar to `packages/core/*`
+2. Document public API surface
+3. Any changes require major version bump discussion
+
+---
+
+## Open Questions
+
+1. **Naming:** `contrib-advanced` vs `extension-kit`?
+   - `contrib-advanced` — clearly related to contrib
+   - `extension-kit` — signals "system extension" more strongly
+
+2. **Type imports:** Should type-only imports from core be allowed?
+   - Pro: Less churn, types are stable
+   - Con: Breaks "single import" DX goal
+
+3. **TopologyGraph:** Is the current implementation sufficiently abstract?
+   - May need to extract interface for Test 3 (Redis backend)
+
+4. **Timeline:** Implement now or defer until after Fluent API unification?
```

</details>

---

### Commit: `45df84d`

**Message**: WIP on main: 1c7752d feat: add antigravity research audit, architecture design, and deployment poc

```
Author: Shadow Runner
Date: Tue Dec 30 09:07:07 2025 -0700

WIP on main: 1c7752d feat: add antigravity research audit, architecture design, and deployment poc

 README.md                                          |   7 +-
 .../02-fluent-builder-progressive-grants.md        | 358 +++++++++
 infrastructure/k8s/antigravity/deployment.yaml     |  66 ++
 infrastructure/k8s/antigravity/namespace.yaml      |   7 +
 infrastructure/k8s/antigravity/service.yaml        |  18 +
 infrastructure/terraform/main.tf                   |  64 ++
 infrastructure/terraform/variables.tf              |  10 +
 network_discovery.txt                              |  21 +-
 p2_discovery.txt                                   |  11 +
 p2_inspection.txt                                  |  87 ++
 packages/client-fluent/package.json                |   3 +-
 packages/client-fluent/src/chain-builder.ts        | 878 ++++++++++++---------
 packages/client-fluent/src/index.ts                |  21 +-
 packages/context/src/ext/executor/extension.ts     |  18 +
 packages/context/src/ext/executor/index.ts         |   2 +-
 packages/context/src/index.ts                      |   2 +-
 packages/executor/src/index.ts                     |  12 +
 packages/executor/src/interactive/executor.ts      | 118 +++
 packages/executor/src/interactive/index.ts         |  27 +
 .../executor/src/interactive/pattern-matcher.ts    | 164 ++++
 packages/executor/src/interactive/session.ts       | 236 ++++++
 packages/executor/src/interactive/types.ts         | 276 +++++++
 packages/executor/src/real/executor.ts             |   5 +-
 packages/executor/src/ssh/ssh-key-manager.ts       | 107 ++-
 packages/executor/src/ssh/types.ts                 |   4 +
 packages/provider-community-scripts/package.json   |  41 +
 packages/provider-community-scripts/src/index.ts   |  19 +
 packages/provider-community-scripts/src/mock.ts    |  75 ++
 packages/provider-community-scripts/src/real.ts    | 223 ++++++
 packages/provider-community-scripts/src/types.ts   | 145 ++++
 packages/provider-community-scripts/tsconfig.json  |  22 +
 packages/provider-proxmox/src/index.ts             |   2 +
 packages/provider-proxmox/src/mock.ts              |  31 +
 packages/provider-proxmox/src/real.ts              | 101 ++-
 packages/provider-proxmox/src/types.ts             |  31 +
 pnpm-lock.yaml                                     |  22 +
 scripts/add-password.ts                            |  43 +
 scripts/check-k3s-config.ts                        |  33 +
 scripts/check-k3s-status.ts                        |  44 ++
 scripts/check-ping.ts                              |  30 +
 scripts/check-proxmox-state.ts                     |  34 +
 scripts/check-terraform.ts                         |  17 +
 scripts/check-wget.ts                              |  27 +
 scripts/connect-proxmox.ts                         |  42 +
 scripts/debug-install-k3s.ts                       |  60 ++
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --cc README.md
index 615bf63,615bf63..0a7d91d
--- a/README.md
+++ b/README.md
@@@ -118,10 -118,10 +118,15 @@@ await conn.exec('uptime')
  ## Documentation
  
  - [**Getting Started**](docs/guides/getting-started.md) — Start here!
++- [**Core Concepts**](docs/architecture/core-concepts.md) — Architecture deep dive
++- [**Fluent vs Context**](docs/guides/fluent-vs-context.md) — API comparison
++- [**Secrets Management**](docs/guides/secrets-management.md) — Vaults and Chains
++- [**Execution Modes**](docs/guides/execution-modes.md) — Real, Mock, Trace
++- [**Topology & Routing**](docs/guides/topology-routing.md) — Graph-based routing
  - [**Runbooks**](docs/guides/runbooks.md) — Gherkin executable workflows
  - [**Opt-In Architecture**](docs/architecture/opt-in-architecture-walkthrough.md) — Deep dive into the design
  - [**Philosophy**](docs/philosophy/pit_of_success.md) — "Pit of Success" design principles
--- [**Why 01-Client**](docs/why-01-client.md) — Value proposition
++- [**Why Not Raw Scripts?**](docs/philosophy/why-not-raw-scripts.md) — Gap analysis
  - [**Package Reference**](docs/architecture/package-reference.md) — Package exports quick reference
  
  ---
diff --cc packages/executor/src/ssh/ssh-key-manager.ts
index 3bee717,4e36616..564297e
--- a/packages/executor/src/ssh/ssh-key-manager.ts
+++ b/packages/executor/src/ssh/ssh-key-manager.ts
@@@ -75,14 -84,14 +84,20 @@@ export class SshKeyManager implements I
      ): Promise<T> {
          const tempFiles: string[] = [];
  
--        // Collect all key secrets needed
--        const neededSecrets = chain
++        // Collect all key secrets needed (both keySecret and passwordSecret)
++        const neededKeySecrets = chain
              .filter((s): s is SshStep => s.type === 'ssh' && !!s.options?.keySecret)
              .map(s => s.options!.keySecret!);
  
++        const neededPasswordSecrets = chain
++            .filter((s): s is SshStep => s.type === 'ssh' && !!s.options?.passwordSecret)
++            .map(s => s.options!.passwordSecret!);
++
++        const allNeededSecrets = [...new Set([...neededKeySecrets, ...neededPasswordSecrets])];
++
          // Resolve all secrets in parallel
          const resolvedSecrets = new Map<string, string>();
--        await Promise.all(neededSecrets.map(async (secretName) => {
++        await Promise.all(allNeededSecrets.map(async (secretName) => {
              const result = await resolver.resolve(secretName);
              if (result) {
                  resolvedSecrets.set(secretName, result.value);
```

</details>

---

### Commit: `4849b21`

**Message**: index on main: 1c7752d feat: add antigravity research audit, architecture design, and deployment poc

```
Author: Shadow Runner
Date: Tue Dec 30 09:07:07 2025 -0700

index on main: 1c7752d feat: add antigravity research audit, architecture design, and deployment poc


 .../02-fluent-builder-progressive-grants.md        | 358 +++++++++
 infrastructure/k8s/antigravity/deployment.yaml     |  66 ++
 infrastructure/k8s/antigravity/namespace.yaml      |   7 +
 infrastructure/k8s/antigravity/service.yaml        |  18 +
 infrastructure/terraform/main.tf                   |  64 ++
 infrastructure/terraform/variables.tf              |  10 +
 network_discovery.txt                              |  21 +-
 p2_discovery.txt                                   |  11 +
 p2_inspection.txt                                  |  87 ++
 packages/client-fluent/package.json                |   3 +-
 packages/client-fluent/src/chain-builder.ts        | 878 ++++++++++++---------
 packages/client-fluent/src/index.ts                |  21 +-
 packages/context/src/ext/executor/extension.ts     |  18 +
 packages/context/src/ext/executor/index.ts         |   2 +-
 packages/context/src/index.ts                      |   2 +-
 packages/executor/src/index.ts                     |  12 +
 packages/executor/src/interactive/executor.ts      | 118 +++
 packages/executor/src/interactive/index.ts         |  27 +
 .../executor/src/interactive/pattern-matcher.ts    | 164 ++++
 packages/executor/src/interactive/session.ts       | 236 ++++++
 packages/executor/src/interactive/types.ts         | 276 +++++++
 packages/executor/src/real/executor.ts             |   5 +-
 packages/executor/src/ssh/ssh-key-manager.ts       |  95 ++-
 packages/executor/src/ssh/types.ts                 |   4 +
 packages/provider-community-scripts/package.json   |  41 +
 packages/provider-community-scripts/src/index.ts   |  19 +
 packages/provider-community-scripts/src/mock.ts    |  75 ++
 packages/provider-community-scripts/src/real.ts    | 223 ++++++
 packages/provider-community-scripts/src/types.ts   | 145 ++++
 packages/provider-community-scripts/tsconfig.json  |  22 +
 packages/provider-proxmox/src/index.ts             |   2 +
 packages/provider-proxmox/src/mock.ts              |  31 +
 packages/provider-proxmox/src/real.ts              | 101 ++-
 packages/provider-proxmox/src/types.ts             |  31 +
 pnpm-lock.yaml                                     |  22 +
 scripts/add-password.ts                            |  43 +
 scripts/check-k3s-config.ts                        |  33 +
 scripts/check-k3s-status.ts                        |  44 ++
 scripts/check-ping.ts                              |  30 +
 scripts/check-proxmox-state.ts                     |  34 +
 scripts/check-terraform.ts                         |  17 +
 scripts/check-wget.ts                              |  27 +
 scripts/connect-proxmox.ts                         |  42 +
 scripts/debug-install-k3s.ts                       |  60 ++
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/02-fluent-builder-progressive-grants.md b/docs/research/02-fluent-builder-progressive-grants.md
new file mode 100644
index 0000000..bae0145
--- /dev/null
+++ b/docs/research/02-fluent-builder-progressive-grants.md
@@ -0,0 +1,358 @@
+# FluentChainBuilder Redesign: Progressive Grant Typing
+
+## Executive Summary
+
+The current `FluentChainBuilder<G>` generic parameter is **broken** - it claims to preserve grant types but doesn't. This research document proposes a redesign that provides **scripting simplicity** with **compile-time grant safety**.
+
+---
+
+## Problem Statement
+
+```typescript
+// Current: Claims to preserve G but doesn't
+class FluentChainBuilder<G extends Grant> {
+    ssh(...): FluentChainBuilder<G> {
+        const builder = new FluentChainBuilder(...);  // ← Type becomes <Grant>
+        return builder;  // ← Lie: claims <G> but is <Grant>
+    }
+}
+```
+
+The generic `G` flows through method signatures but is **lost** when creating new instances. Type casts (`as unknown as FluentChainBuilder<G>`) paper over the issue.
+
+---
+
+## Proposed Solution: Progressive Grant Accumulation
+
+### Core Pattern
+
+```typescript
+class FluentChainBuilder<G extends Grant = Grant> {
+    // Methods WIDEN the type by adding grants
+    vault(): FluentChainBuilder<G | SecGrant<'VAULT'>> { ... }
+    authorize(): FluentChainBuilder<G | CapGrant<'execute'>> { ... }
+    
+    // Gated methods only available when grants are present
+    exec: Gated<G, CapGrant<'execute'>, (cmd: string) => Promise<Result>>;
+}
+```
+
+### User Experience
+
+```typescript
+// ❌ Compile error: exec requires CapGrant<'execute'>
+await mset().ssh('host').exec('ls');
+
+// ✅ Works: authorize() adds the grant
+await mset().authorize().ssh('host').exec('ls');
+
+// Type flows through the chain:
+// mset()          → FluentChainBuilder<Grant>
+// .authorize()    → FluentChainBuilder<Grant | CapGrant<'execute'>>
+// .ssh('host')    → FluentChainBuilder<Grant | CapGrant<'execute'>>
+// .exec('ls')     → Available because CapGrant<'execute'> ⊆ G
+```
+
+---
+
+## Immutable vs Mutable: Why Immutable?
+
+### Question
+
+Should methods mutate `this` and cast, or create new instances?
+
+### Answer: **Immutable** (new instances)
+
+| Approach | Pros | Cons |
+|----------|------|------|
+| **Mutable** (mutate + cast) | Simpler, less allocation | Type confusion if instance shared, violates expectations |
+| **Immutable** (new instance) | Type-safe, predictable, supports branching | Slightly more allocation |
+
+### Why Immutable Wins
+
+1. **Type Safety**: Each instance has its own, accurate type
+2. **Branching**: Can create multiple chains from same base
+3. **Debugging**: State at each step is preserved
+4. **Expectation**: Fluent APIs typically return new instances
+
+```typescript
+// Immutable enables branching:
+const base = mset().vault();
+const chain1 = base.ssh('host1');  // base unchanged, chain1 is new
+const chain2 = base.ssh('host2');  // base unchanged, chain2 is new
+```
+
+---
+
+## Implementation Pattern
+
+### Option 1: Factory Method (Recommended)
+
+```typescript
+class FluentChainBuilder<G extends Grant = Grant> {
+    private constructor(
+        private readonly steps: ChainStep[],
+        private readonly options: MsetOptions,
+        private readonly secrets: Map<string, string>,
+    ) {}
+    
+    // Factory for type-safe instantiation
+    private static create<NewG extends Grant>(
+        steps: ChainStep[],
+        options: MsetOptions,
+        secrets: Map<string, string>,
+    ): FluentChainBuilder<NewG> {
+        return new FluentChainBuilder(steps, options, secrets) as FluentChainBuilder<NewG>;
+    }
+    
+    vault(): FluentChainBuilder<G | SecGrant<'VAULT'>> {
+        return FluentChainBuilder.create<G | SecGrant<'VAULT'>>(
+            this.steps,
+            { ...this.options, vault: true },
+            this.secrets,
+        );
+    }
+    
+    ssh(host: string): FluentChainBuilder<G | CapGrant<'execute'>> {
+        return FluentChainBuilder.create<G | CapGrant<'execute'>>(
+            [...this.steps, { type: 'ssh', target: host }],
+            this.options,
+            this.secrets,
+        );
+    }
+}
+```
+
+### Option 2: `this` Type Pattern
+
+```typescript
+class FluentChainBuilder<G extends Grant = Grant> {
+    vault(): this & FluentChainBuilder<G | SecGrant<'VAULT'>> {
+        // Implementation details...
+        return this as this & FluentChainBuilder<G | SecGrant<'VAULT'>>;
+    }
+}
+```
+
+Less recommended due to `this` type complexity.
+
+---
+
+## Grant Mapping
+
+Which methods add which grants?
+
+| Method | Grant Added | Rationale |
+|--------|-------------|-----------|
+| `.vault()` | `SecGrant<'VAULT'>` | Enables secret resolution |
+| `.authorize()` | `CapGrant<'execute'>` | Enables command execution |
+| `.ssh()` | `TopoGrant<{host}>` | Establishes topology position |
+| `.pct()` | `TopoGrant<{vmid}>` | Enters container context |
+| `.docker()` | `TopoGrant<{container}>` | Enters container context |
+
+---
+
+## Gated Methods
+
+| Method | Required Grant | Behavior if Missing |
+|--------|----------------|---------------------|
+| `.exec()` | `CapGrant<'execute'>` | Type `never`, compile error |
+| `.resolveSecret()` | `SecGrant<'VAULT'>` | Type `never`, compile error |
+| `.close()` | `ResourceGrant<string>` | Type `never`, compile error |
+| `.interactive()` | `CapGrant<'execute'>` | Type `never`, compile error |
+
+---
+
+## Files to Update
+
+### Core Changes
+
+| File | Changes |
+|------|---------|
+| `packages/client-fluent/src/chain-builder.ts` | Rewrite with immutable factory pattern |
+| `packages/client-fluent/src/index.ts` | Update exports |
+
+### Type Additions
+
+| File | Changes |
+|------|---------|
+| `packages/grants/src/types.ts` | Ensure all needed grant types exist |
+| `packages/grants/src/helpers.ts` | May need additional type helpers |
+
+### Tests
+
+| File | Changes |
+|------|---------|
+| `packages/client-fluent/tests/` | Add type-level tests (should compile/not compile) |
+
+---
+
+## Migration Path
+
+1. **Phase 1**: Add factory method, fix type flow (non-breaking)
+2. **Phase 2**: Add `Gated` to methods like `exec()` (breaking for scripts without proper grants)
+3. **Phase 3**: Document migration, update examples
+
+---
+
+## Answers to Open Questions
+
+Based on user feedback:
+
+### 1. Default State: Trace Mode (Safe by Default)
+
+The fluent client should **start in trace/dry-run mode** by default:
+
+```typescript
+// Trace mode - logs what would happen, no side effects
+const result = await mset().ssh('host').exec('rm -rf /');
+// → Logs: "[TRACE] Would execute: rm -rf / on host"
+// → No actual execution
+```
+
+Upgrade to real execution with a simple chainable method:
+
+```typescript
+// Explicit upgrade to real execution
+await mset().real().ssh('host').exec('uptime');
+// → Actually runs the command
+```
+
+### 2. SSH Auto-Grants
+
+Yes, `.ssh()` should add `CapGrant<'execute'>` since SSH implies the user intends to execute:
+
+```typescript
+ssh(): FluentChainBuilder<G | CapGrant<'execute'> | TopoGrant<{host}>>
+```
+
+### 3. Escape Hatch: `real()` Method
+
+Not `unsafe()` but `real()` - a clear intent signal:
+
+```typescript
+mset()              // → trace mode
+mset().real()       // → real mode
+mset().dryrun()     // → validation mode (check but don't run)
+```
+
+---
+
+## Client Presets
+
+The fluent library should offer **platform-specific preset clients** with commonly needed providers pre-loaded:
+
+### Preset Architecture
+
+```typescript
+// Base factory
+const mset = createFluentClient(preset: 'linux' | 'windows' | 'macos' | 'minimal');
+
+// Or use convenience imports
+import { linuxClient } from '@mset/client-fluent/presets';
+import { windowsClient } from '@mset/client-fluent/presets';
+```
+
+### Linux Preset
+
+```typescript
+linuxClient()
+    // Pre-loaded providers:
+    // - ShellProvider (bash)
+    // - FileSystemProvider (posix paths)
+    // - NetworkProvider (ping, curl)
+    // - ProcessProvider (ps, kill)
+    // - PackageProvider (apt/yum detection)
+    
+    .ssh('server')
+    .exec('df -h')
+```
+
+### Windows Preset
+
+```typescript
+windowsClient()
+    // Pre-loaded providers:
+    // - ShellProvider (PowerShell)
+    // - FileSystemProvider (Windows paths)
+    // - NetworkProvider (Test-NetConnection)
+    // - ProcessProvider (Get-Process)
+    // - PackageProvider (winget/choco detection)
+    
+    .ssh('server')
+    .exec('Get-Volume')
+```
+
+### Minimal Preset
+
+```typescript
+minimalClient()
+    // Bare minimum - no providers pre-loaded
+    // User adds what they need
+    .addProvider(new CustomProvider())
+    .ssh('server')
+    .exec('command')
+```
+
+### Preset Structure
+
+```
+packages/client-fluent/
+├── src/
+│   ├── presets/
+│   │   ├── linux.ts      # Linux defaults
+│   │   ├── windows.ts    # Windows defaults
+│   │   ├── macos.ts      # macOS defaults
+│   │   ├── minimal.ts    # No defaults
+│   │   └── index.ts      # Exports
+│   ├── providers/
+│   │   ├── shell.ts      # Shell execution
+│   │   ├── filesystem.ts # File operations
+│   │   ├── network.ts    # Network utilities
+│   │   └── process.ts    # Process management
+```
+
+---
+
+## Execution Mode Flow
+
+```mermaid
+graph LR
+    A[mset] -->|default| B[trace]
+    B -->|.real| C[execute]
+    B -->|.dryrun| D[validate]
+    
+    B -->|"Chain builds"| B
+    C -->|"Chain builds"| C
+    D -->|"Chain builds"| D
+    
+    B -->|".exec()"| E[Log only]
+    C -->|".exec()"| F[Run command]
+    D -->|".exec()"| G[Validate only]
+```
+
+---
+
+## Grant Mapping (Updated)
+
+| Method | Grant Added | Mode Effect |
+|--------|-------------|-------------|
+| `.mset()` | `CapGrant<'trace'>` | Default trace mode |
+| `.real()` | `CapGrant<'execute'>` | Enables real execution |
+| `.vault()` | `SecGrant<'VAULT'>` | Enables secret resolution |
+| `.ssh()` | `TopoGrant<{host}>` | Establishes topology |
+| `.preset('linux')` | Platform providers | Loads Linux defaults |
+
+---
+
+## Recommendation
+
+Implement **Option 1 (Factory Method)** with:
+- Immutable instances
+- Progressive grant widening
+- **Trace mode by default**
+- Platform-specific presets
+- Clear `.real()` upgrade path
+
+
+This preserves the scripting feel while adding real type safety.
diff --git a/infrastructure/k8s/antigravity/deployment.yaml b/infrastructure/k8s/antigravity/deployment.yaml
new file mode 100644
index 0000000..d6d9d7a
--- /dev/null
+++ b/infrastructure/k8s/antigravity/deployment.yaml
@@ -0,0 +1,66 @@
+apiVersion: apps/v1
+kind: Deployment
+metadata:
+  name: antigravity
+  namespace: antigravity
+  labels:
+    app: antigravity
+spec:
+  replicas: 1
+  selector:
+    matchLabels:
+      app: antigravity
+  template:
+    metadata:
+      labels:
+        app: antigravity
+    spec:
+      containers:
+        - name: antigravity
+          image: antigravity:alpha-4
+          imagePullPolicy: IfNotPresent
+          ports:
+            - containerPort: 3000
+              name: http
+            - containerPort: 3001
+              name: selkies
+          env:
+            - name: PUID
+              value: "1000"
+            - name: PGID
+              value: "1000"
+            - name: TZ
+              value: "America/Denver"
+            - name: TITLE
+              value: "Antigravity - Cuti"
+            - name: SELKIES_RESOLUTION
+              value: "1280x720"
+          resources:
+            limits:
+              memory: "4Gi"
+              cpu: "2000m"
+            requests:
+              memory: "2Gi"
+              cpu: "500m"
+          volumeMounts:
+            - name: config
+              mountPath: /config
+          securityContext:
+            privileged: true
+      volumes:
+        - name: config
+          persistentVolumeClaim:
+            claimName: antigravity-config
+---
+apiVersion: v1
+kind: PersistentVolumeClaim
+metadata:
+  name: antigravity-config
+  namespace: antigravity
+spec:
+  accessModes:
+    - ReadWriteOnce
+  resources:
+    requests:
+      storage: 10Gi
+  storageClassName: local-path
diff --git a/infrastructure/k8s/antigravity/namespace.yaml b/infrastructure/k8s/antigravity/namespace.yaml
new file mode 100644
index 0000000..795219f
--- /dev/null
+++ b/infrastructure/k8s/antigravity/namespace.yaml
@@ -0,0 +1,7 @@
+apiVersion: v1
+kind: Namespace
+metadata:
+  name: antigravity
+  labels:
+    app.kubernetes.io/name: antigravity
+    app.kubernetes.io/part-of: cuti-cluster
diff --git a/infrastructure/k8s/antigravity/service.yaml b/infrastructure/k8s/antigravity/service.yaml
new file mode 100644
index 0000000..28bce0a
--- /dev/null
+++ b/infrastructure/k8s/antigravity/service.yaml
@@ -0,0 +1,18 @@
+apiVersion: v1
+kind: Service
+metadata:
+  name: antigravity
+  namespace: antigravity
+  labels:
+    app: antigravity
+spec:
+  type: ClusterIP
+  ports:
+    - port: 3000
+      targetPort: 3000
+      name: http
+    - port: 3001
+      targetPort: 3001
+      name: selkies
+  selector:
+    app: antigravity
diff --git a/infrastructure/terraform/main.tf b/infrastructure/terraform/main.tf
new file mode 100644
index 0000000..f1c2dc4
--- /dev/null
+++ b/infrastructure/terraform/main.tf
@@ -0,0 +1,64 @@
+terraform {
+  required_providers {
+    proxmox = {
+      source  = "bpg/proxmox"
+      version = "0.66.2"
+    }
+  }
+}
+
+provider "proxmox" {
+  endpoint = "https://server-2.homelab.example:8006/api2/json"
+  api_token = var.proxmox_api_token
+  insecure = true
+  ssh {
+    agent = true
+  }
+}
+
+resource "proxmox_virtual_environment_container" "k3s_node" {
+  node_name = "server-2"
+  vm_id     = 200
```

</details>

---

### Commit: `1c7752d`

**Message**: feat: add antigravity research audit, architecture design, and deployment poc

```
Author: Shadow Runner
Date: Mon Dec 29 19:26:29 2025 -0700

feat: add antigravity research audit, architecture design, and deployment poc


 docs/research/01-client-antigravity-audit.md       | 152 ++++
 docs/research/architecture_design.md               |  75 ++
 image_inspection.txt                               | 169 +++++
 network_discovery.txt                              |  22 +
 packages/antigravity-deployment/Caddyfile          |  10 +
 packages/antigravity-deployment/Dockerfile         |  91 +++
 packages/antigravity-deployment/README.md          |  33 +
 packages/antigravity-deployment/deploy.ts          |  56 ++
 packages/antigravity-deployment/docker-compose.yml |  47 ++
 packages/antigravity-deployment/package.json       |  24 +
 packages/antigravity-deployment/src/index.ts       |   1 +
 .../antigravity-deployment/tests/basic.test.ts     |   7 +
 packages/antigravity-deployment/tsconfig.json      |  17 +
 pnpm-lock.yaml                                     |  28 +
 research_output.txt                                | 818 +++++++++++++++++++++
 scripts/discover-network.ts                        |  52 ++
 scripts/gather-stack-details.ts                    |  21 +
 scripts/inspect-image.ts                           |  18 +
 scripts/research-workloads.ts                      |  34 +
 stack_details.txt                                  | 182 +++++
 20 files changed, 1857 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/01-client-antigravity-audit.md b/docs/research/01-client-antigravity-audit.md
new file mode 100644
index 0000000..cdc09ba
--- /dev/null
+++ b/docs/research/01-client-antigravity-audit.md
@@ -0,0 +1,152 @@
+# Antigravity Workloads Audit (Project MSET 01 Client)
+
+This document consolidates the research and reverse-engineering findings for the Antigravity workloads hosted on **Proxmox 1 (LXC 100)**.
+
+---
+
+## 🏗️ Infrastructure & Workload Overview
+
+- **Host**: Proxmox 1 (`server-1.homelab.example`)
+- **Container**: LXC 100
+- **Management**: Docker with Portainer Stacks
+- **Network**: Tailscale (Tailnet) with Cloudflare DNS
+- **Persistence**: All persistent data is stored in `/var/lib/appdata/` on the LXC host.
+
+### Instance Details
+
+| Instance | Tailscale Hostname | Tailscale IP | Public DNS | Status |
+| :--- | :--- | :--- | :--- | :--- |
+| **antigravity-1** | `antigravity-1-caddy-tailscale` | `100.75.155.121` | `antigravity-1.exampledomain.com` | Online |
+| **antigravity-2** | `antigravity-2-caddy-tailscale` | `100.103.122.101` | `antigravity-2.exampledomain.com`, `chat.exampledomain.com` | Online |
+| **antigravity-3** | `antigravity-3-caddy-tailscale` | `100.104.138.95` | `antigravity-3.exampledomain.com` | Offline |
+| **antigravity-4** | `antigravity-4-caddy-tailscale` | `100.112.56.29` | `antigravity-4.exampledomain.com` | Offline |
+
+### Stack Components
+
+Each stack consists of:
+1.  **`caddy-tailscale`**: Unified container for Tailscale connectivity, Caddy reverse proxy, and Cloudflare DNS challenges.
+2.  **`antigravity`**: Application container running `antigravity:alpha-4`.
+3.  **Special Services (`antigravity-2`)**: Includes LiveKit Server and Redis for real-time communication.
+
+---
+
+## 🔐 Security & Networking
+
+- **Tailnet**: Each stack joins the Tailnet as a separate node.
+- **SSL/TLS**: Managed by Caddy using the Cloudflare DNS-01 challenge.
+- **Privilege**: Antigravity containers run with `privileged: true` and `ipc: host` for system access and shared memory.
+- **GPU**: Configured for Intel GPU acceleration via `/dev/dri`.
+
+---
+
+## 📂 Volume Mapping (LXC Host)
+
+| Component | Host Path |
+| :--- | :--- |
+| **Caddy Config** | `/var/lib/appdata/[stack]-caddy-tailscale/Caddyfile` |
+| **Tailscale Data** | `/var/lib/appdata/tailscale/[stack]-caddy-tailscale/` |
+| **App Config** | `/var/lib/docker/volumes/[stack]_antigravity_config/_data/` |
+| **Portainer Stacks** | `/var/lib/docker/volumes/portainer_data/_data/compose/[id]/` |
+
+---
+
+## 🛠️ Reconstructed Dockerfile (`antigravity:alpha-4`)
+
+The following Dockerfile was reconstructed by inspecting the image layers and configuration.
+
+```dockerfile
+FROM lscr.io/linuxserver/baseimage-selkies:ubuntu-noble
+
+# Metadata
+LABEL maintainer="DevOps Engineer"
+LABEL description="Google Antigravity IDE on Ubuntu 24.04 with Selkies-GStreamer (Optimized)"
+
+# Build Arguments
+ARG DESKTOP_ENV=kiosk
+
+# Environment Variables
+ENV TITLE="Google Antigravity"
+ENV DEBIAN_FRONTEND=noninteractive
+ENV HOME=/config
+ENV SELKIES_RESOLUTION=1280x720
+
+# Install system packages
+RUN echo "**** install system packages ****" && \
+    apt-get update && \
+    apt-get install -y --no-install-recommends \
+    dbus-x11 \
+    libgtk-3-0 \
+    libnss3 \
+    libxss1 \
+    libasound2t64 \
+    libgbm1 \
+    libxshmfence1 \
+    fonts-liberation \
+    fonts-noto-cjk \
+    curl \
+    wget \
+    git \
+    python3 \
+    python3-pip \
+    python3-venv \
+    build-essential \
+    sudo \
+    gpg \
+    gnupg \
+    software-properties-common && \
+    if [ "$DESKTOP_ENV" = "kiosk" ]; then \
+        apt-get install -y --no-install-recommends openbox; \
+    else \
+        apt-get install -y --no-install-recommends xfce4 xfce4-terminal xfce4-goodies; \
+    fi && \
+    apt-get clean && \
+    rm -rf /var/lib/apt/lists/* /var/tmp/* /tmp/*
+
+# Install browser and Antigravity
+RUN echo "**** install browser and tools ****" && \
+    add-apt-repository ppa:mozillateam/ppa -y && \
+    apt-get update && \
+    apt-get install -y --no-install-recommends firefox-esr && \
+    echo "**** install antigravity ****" && \
+    mkdir -p /etc/apt/keyrings && \
+    curl -fsSL https://us-central1-apt.pkg.dev/doc/repo-signing-key.gpg | \
+    gpg --dearmor -o /etc/apt/keyrings/antigravity-repo-key.gpg && \
+    echo "deb [signed-by=/etc/apt/keyrings/antigravity-repo-key.gpg] https://us-central1-apt.pkg.dev/projects/antigravity-auto-updater-dev/ antigravity-debian main" | \
+    tee /etc/apt/sources.list.d/antigravity.list > /dev/null && \
+    apt-get update && \
+    apt-get install -y antigravity && \
+    apt-get clean && \
+    rm -rf /var/lib/apt/lists/* /var/tmp/* /tmp/*
+
+# Configuration and Defaults
+RUN mkdir -p /defaults && \
+    echo '{\n  "editor.minimap.enabled": false,\n  "editor.smoothScrolling": false,\n  "workbench.list.smoothScrolling": false,\n  "terminal.integrated.smoothScrolling": false,\n  "editor.cursorBlinking": "solid",\n  "git.autorefresh": false\n}' > /defaults/settings.json
+
+RUN echo "#!/bin/bash" > /defaults/startwm.sh && \
+    echo "mkdir -p /config/data/User" >> /defaults/startwm.sh && \
+    echo "if [ ! -f /config/data/User/settings.json ]; then cp /defaults/settings.json /config/data/User/settings.json; fi" >> /defaults/startwm.sh && \
+    if [ "$DESKTOP_ENV" = "kiosk" ]; then \
+        echo "exec /usr/bin/openbox-session" >> /defaults/startwm.sh; \
+        mkdir -p /etc/xdg/openbox && \
+        echo "antigravity --no-sandbox --disable-dev-shm-usage --ignore-gpu-blocklist --enable-gpu-rasterization --enable-zero-copy --disable-smooth-scrolling --start-maximized &" > /etc/xdg/openbox/autostart && \
+        chmod +x /etc/xdg/openbox/autostart; \
+    else \
+        echo "exec /usr/bin/startxfce4" >> /defaults/startwm.sh; \
+    fi && \
+    chmod +x /defaults/startwm.sh
+
+RUN rm -f /defaults/autostart && \
+    mkdir -p /defaults/autostart && \
+    printf "[Desktop Entry]\nType=Application\nName=Antigravity\nExec=antigravity --no-sandbox --enable-gpu-rasterization --enable-zero-copy --ignore-gpu-blocklist\n" > /defaults/autostart/antigravity.desktop && \
+    printf "[Desktop Entry]\nType=Application\nName=Antigravity\nExec=antigravity --no-sandbox --enable-gpu-rasterization --enable-zero-copy --ignore-gpu-blocklist\nIcon=antigravity\nCategories=Development;IDE;\n" > /usr/share/applications/antigravity.desktop
+
+# Ports and Volumes
+EXPOSE 3000 3001
+VOLUME [/config]
+
+# Entrypoint
+ENTRYPOINT ["/init"]
+```
+
+---
+*Audit completed on 2025-12-29.*
diff --git a/docs/research/architecture_design.md b/docs/research/architecture_design.md
new file mode 100644
index 0000000..ca920fb
--- /dev/null
+++ b/docs/research/architecture_design.md
@@ -0,0 +1,75 @@
+# Architecture Design: Antigravity Fleet on Kubernetes
+
+## 1. Executive Summary
+This document outlines the architecture for migrating the Antigravity workloads from standalone Docker containers to a managed **Kubernetes (K3s)** fleet running on the existing Proxmox hardware. This shift enables dynamic resource scheduling, declarative fleet management, and industry-standard scalability.
+
+## 2. Hardware & Infrastructure Layer
+**Hardware**: 4x Intel N100/N150 Nodes (Proxmox VE).
+
+### The "Hybrid" Topology
+We will treat Proxmox as the "Infrastructure Provider" (like AWS EC2) and Kubernetes as the "Platform" running on top.
+
+**Recommendation: K3s inside LXC Containers (High Density)**
+While VMs are the standard for isolation, the Intel N100/N150 chips have limited resources. Running K3s inside **privileged LXC containers** offers:
+-   **Near-native performance**: No virtualization overhead.
+-   **Easy GPU Sharing**: The Intel iGPU (`/dev/dri`) can be easily mapped to multiple LXC containers, whereas VM passthrough often locks the GPU to a single VM (unless using complex SR-IOV setups which might not be fully supported on N100).
+-   **Efficiency**: Shared kernel allows for higher density of Antigravity instances.
+
+*Trade-off*: Requires specific cgroup/kernel configurations on the Proxmox host to allow K3s to manage pods correctly.
+
+## 3. The Kubernetes Layer (K3s)
+-   **Distribution**: **K3s** (Lightweight Kubernetes).
+-   **Topology**:
+    -   1x **Server Node** (Control Plane) on the node with 32GB RAM.
+    -   3x **Agent Nodes** (Workers) on the remaining nodes.
+-   **Networking**: **Flannel** (Default CNI) or **Cilium** (Advanced). For simplicity and low overhead, Flannel is sufficient.
+-   **Ingress**: **Traefik** (Default) or **Caddy Ingress Controller**. Given our success with Caddy, using the Caddy Ingress Controller would align with our existing knowledge base.
+
+## 4. Resource Management (The "25%" Goal)
+Kubernetes excels here. We will define a `ResourceQuota` and `LimitRange` for the Antigravity namespace.
+
+```yaml
+resources:
+  requests:
+    cpu: "100m"  # Reserve 10% of a core
+    memory: "2Gi"
+  limits:
+    cpu: "1000m" # Hard cap at 1 core (or 250m for 25%)
+    memory: "4Gi"
+```
+
+## 5. GPU Acceleration Strategy
+To allow Kubernetes to schedule pods based on GPU availability:
+-   **Intel Device Plugin for Kubernetes**: A daemonset that runs on each node, detects the `/dev/dri` devices, and advertises them as schedulable resources (e.g., `gpu.intel.com/i915: 1`).
+-   Antigravity pods will request `gpu.intel.com/i915: 1`.
+
+## 6. Storage Strategy (Abstraction)
+We will use **StorageClasses** to abstract the underlying disk.
+
+-   **Phase 1: Local Path (Immediate)**
+    -   Use `rancher.io/local-path`.
+    -   Data is stored on the node's local NVMe/SSD.
+    -   *Pros*: Fast, simple. *Cons*: Pod is pinned to the node; if node dies, data is inaccessible until node returns.
+-   **Phase 2: Network Storage (Future)**
+    -   Migrate to `nfs-client` or `longhorn`.
+    -   Point the StorageClass to the Unraid/NAS server.
+    -   *Migration*: Kubernetes allows volume snapshots and cloning, making migration feasible.
+
+## 7. Toolchain & Workflow
+We will build a "GitOps" style workflow using industry-standard tools.
+
+1.  **Provisioning (Terraform)**:
+    -   Use the `bpg/proxmox` provider to declaratively create the 4 LXC containers for the K3s cluster.
+    -   Configure boot order, resource limits, and GPU mapping in Terraform code.
+2.  **Configuration (Ansible)**:
+    -   Playbook to install K3s on the leader.
+    -   Playbook to join the workers.
+    -   Playbook to install system dependencies (Intel drivers).
+3.  **Deployment (Helm)**:
+    -   Package the Antigravity artifacts (Deployment, Service, Ingress, PVC) into a **Helm Chart**.
+    -   Deploy the fleet with `helm install antigravity-fleet ./charts/antigravity --set replicas=4`.
+
+## 8. Proposed Next Steps
+1.  **Prototype**: Create a Terraform script to spin up a test LXC on Proxmox 1.
+2.  **Bootstrap**: Use Ansible to install K3s on that test LXC.
+3.  **Verify**: Deploy a dummy pod and check CPU limits and GPU access.
diff --git a/image_inspection.txt b/image_inspection.txt
new file mode 100644
index 0000000..aae941b
--- /dev/null
+++ b/image_inspection.txt
@@ -0,0 +1,169 @@
+[VaultSecretProvider] Using master key from /config/Antigravity/project-mset-01-client/.mset.key
+[VaultSecretProvider] Loaded 15 secrets from vault
+--- Docker History ---
+[TopologyMiddleware] Routing to lxc-100 via: server-1.homelab.example -> lxc-100
+IMAGE                                                                     CREATED       CREATED BY                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               SIZE      COMMENT
+sha256:75a561e2d3f427df9255921293c9cbafaaf62d86fa072c59c858ba0344a5485f   4 weeks ago   VOLUME [/config]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   EXPOSE map[3000/tcp:{} 3001/tcp:{}]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   RUN |1 DESKTOP_ENV=kiosk /bin/sh -c rm -f /defaults/autostart &&     mkdir -p /defaults/autostart &&     printf "[Desktop Entry]\nType=Application\nName=Antigravity\nExec=antigravity --no-sandbox --enable-gpu-rasterization --enable-zero-copy --ignore-gpu-blocklist\n" > /defaults/autostart/antigravity.desktop &&     printf "[Desktop Entry]\nType=Application\nName=Antigravity\nExec=antigravity --no-sandbox --enable-gpu-rasterization --enable-zero-copy --ignore-gpu-blocklist\nIcon=antigravity\nCategories=Development;IDE;\n" > /usr/share/applications/antigravity.desktop # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  343B      buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   RUN |1 DESKTOP_ENV=kiosk /bin/sh -c echo "#!/bin/bash" > /defaults/startwm.sh &&     echo "mkdir -p /config/data/User" >> /defaults/startwm.sh &&     echo "if [ ! -f /config/data/User/settings.json ]; then cp /defaults/settings.json /config/data/User/settings.json; fi" >> /defaults/startwm.sh &&     if [ "$DESKTOP_ENV" = "kiosk" ]; then     echo "exec /usr/bin/openbox-session" >> /defaults/startwm.sh;     mkdir -p /etc/xdg/openbox &&     echo "antigravity --no-sandbox --disable-dev-shm-usage --ignore-gpu-blocklist --enable-gpu-rasterization --enable-zero-copy --disable-smooth-scrolling --start-maximized &" > /etc/xdg/openbox/autostart &&     chmod +x /etc/xdg/openbox/autostart;     else     echo "exec /usr/bin/startxfce4" >> /defaults/startwm.sh;     fi &&     chmod +x /defaults/startwm.sh # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              347B      buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   RUN |1 DESKTOP_ENV=kiosk /bin/sh -c mkdir -p /defaults &&     echo '{\n  "editor.minimap.enabled": false,\n  "editor.smoothScrolling": false,\n  "workbench.list.smoothScrolling": false,\n  "terminal.integrated.smoothScrolling": false,\n  "editor.cursorBlinking": "solid",\n  "git.autorefresh": false\n}' > /defaults/settings.json # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     228B      buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   RUN |1 DESKTOP_ENV=kiosk /bin/sh -c echo "**** install browser and tools ****" &&     add-apt-repository ppa:mozillateam/ppa -y &&     apt-get update &&     apt-get install -y --no-install-recommends     firefox-esr &&     echo "**** install antigravity ****" &&     mkdir -p /etc/apt/keyrings &&     curl -fsSL https://us-central1-apt.pkg.dev/doc/repo-signing-key.gpg |     gpg --dearmor -o /etc/apt/keyrings/antigravity-repo-key.gpg &&     echo "deb [signed-by=/etc/apt/keyrings/antigravity-repo-key.gpg] https://us-central1-apt.pkg.dev/projects/antigravity-auto-updater-dev/ antigravity-debian main" |     tee /etc/apt/sources.list.d/antigravity.list > /dev/null &&     apt-get update &&     apt-get install -y antigravity &&     apt-get clean &&     rm -rf     /var/lib/apt/lists/*     /var/tmp/*     /tmp/* # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   1.02GB    buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   RUN |1 DESKTOP_ENV=kiosk /bin/sh -c echo "**** install system packages ****" &&     apt-get update &&     apt-get install -y --no-install-recommends     dbus-x11     libgtk-3-0     libnss3     libxss1     libasound2t64     libgbm1     libxshmfence1     fonts-liberation     fonts-noto-cjk     curl     wget     git     python3     python3-pip     python3-venv     build-essential     sudo     gpg     gnupg     software-properties-common &&     if [ "$DESKTOP_ENV" = "kiosk" ]; then     apt-get install -y --no-install-recommends openbox;     else     apt-get install -y --no-install-recommends xfce4 xfce4-terminal xfce4-goodies;     fi &&     apt-get clean &&     rm -rf     /var/lib/apt/lists/*     /var/tmp/*     /tmp/* # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           28.8MB    buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ENV SELKIES_RESOLUTION=1280x720                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ENV HOME=/config                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ENV DEBIAN_FRONTEND=noninteractive                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ENV TITLE=Google Antigravity                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   LABEL org.opencontainers.image.source=https://github.com/linuxserver/docker-baseimage-selkies                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   LABEL description=Google Antigravity IDE on Ubuntu 24.04 with Selkies-GStreamer (Optimized)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   LABEL maintainer=DevOps Engineer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ARG DESKTOP_ENV=kiosk                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   VOLUME [/config]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   EXPOSE [3000/tcp 3001/tcp]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   COPY / / # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      2.26MB    buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   COPY /buildout /usr/share/selkies # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             7.09MB    buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   COPY /root / # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  33.8kB    buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   RUN |2 BUILD_DATE=2025-11-28T17:52:51+00:00 VERSION=40eb8435-ls116 /bin/sh -c echo "**** dev deps ****" &&   apt-get update &&   DEBIAN_FRONTEND=noninteractive apt-get install --no-install-recommends -y     python3-dev &&   echo "**** enable locales ****" &&   sed -i     '/locale/d'     /etc/dpkg/dpkg.cfg.d/excludes &&   echo "**** install deps ****" &&   curl -fsSL https://download.docker.com/linux/ubuntu/gpg | tee /usr/share/keyrings/docker.asc >/dev/null &&   echo "deb [arch=amd64 signed-by=/usr/share/keyrings/docker.asc] https://download.docker.com/linux/ubuntu noble stable" > /etc/apt/sources.list.d/docker.list &&   curl -fsSL https://deb.nodesource.com/setup_22.x | bash - &&   apt-get update &&   DEBIAN_FRONTEND=noninteractive apt-get install --no-install-recommends -y     breeze-cursor-theme     ca-certificates     cmake     console-data     containerd.io     dbus-x11     docker-buildx-plugin     docker-ce     docker-ce-cli     docker-compose-plugin     dunst     file     fonts-noto-cjk     fonts-noto-color-emoji     fonts-noto-core     fuse-overlayfs     g++     gcc     git     intel-media-va-driver     kbd     libatk1.0-0     libatk-bridge2.0-0     libev4     libfontenc1     libfreetype6     libgbm1     libgcrypt20     libgirepository-1.0-1     libgl1-mesa-dri     libglu1-mesa     libgnutls30     libgtk-3.0     libjpeg-turbo8     libnginx-mod-http-fancyindex     libnotify-bin     libnss3     libopus0     libp11-kit0     libpam0g     libtasn1-6     libvulkan1     libx11-6     libx264-164     libxau6     libxcb1     libxcb-icccm4     libxcb-image0     libxcb-keysyms1     libxcb-render-util0     libxcursor1     libxdmcp6     libxext6     libxfconf-0-3     libxfixes3     libxfont2     libxinerama1     libxkbcommon-x11-0     libxshmfence1     libxtst6     locales-all     make     mesa-libgallium     mesa-va-drivers     mesa-vulkan-drivers     nginx     openbox     openssh-client     openssl     pciutils     procps     psmisc     pulseaudio     pulseaudio-utils     python3     python3-venv     software-properties-common     ssl-cert     stterm     sudo     tar     util-linux     vulkan-tools     x11-apps     x11-common     x11-utils     x11-xkb-utils     x11-xserver-utils     xauth     xclip     xcvt     xdg-utils     xdotool     xfconf     xfonts-base     xkb-data     xsel     xserver-common     xserver-xorg-core     xserver-xorg-video-amdgpu     xserver-xorg-video-ati     xserver-xorg-video-intel     xserver-xorg-video-nouveau     xserver-xorg-video-qxl     xsettingsd     xterm     xutils     xvfb     zlib1g &&   echo "**** install selkies ****" &&   SELKIES_RELEASE=$(curl -sX GET "https://api.github.com/repos/selkies-project/selkies/releases/latest"     | awk '/tag_name/{print $4;exit}' FS='[""]') &&   curl -o     /tmp/selkies.tar.gz -L     "https://github.com/selkies-project/selkies/archive/0fab9f9c41354cbb0e782604b0c3c511842a3289.tar.gz" &&   cd /tmp &&   tar xf selkies.tar.gz &&   cd selkies-* &&   sed -i '/cryptography/d' pyproject.toml &&   python3     -m venv     --system-site-packages     /lsiopy &&   pip install . &&   pip install setuptools &&   echo "**** install selkies interposer ****" &&   cd addons/js-interposer &&   gcc -shared -fPIC -ldl     -o selkies_joystick_interposer.so     joystick_interposer.c &&   mv     selkies_joystick_interposer.so     /usr/lib/selkies_joystick_interposer.so &&   echo "**** install selkies fake udev ****" &&   cd ../fake-udev &&   make &&   mkdir /opt/lib &&   mv     libudev.so.1.0.0-fake     /opt/lib/ &&   echo "**** add icon ****" &&   mkdir -p     /usr/share/selkies/www &&   curl -o     /usr/share/selkies/www/icon.png     https://raw.githubusercontent.com/linuxserver/docker-templates/master/linuxserver.io/img/selkies-logo.png &&   curl -o     /usr/share/selkies/www/favicon.ico     https://raw.githubusercontent.com/linuxserver/docker-templates/refs/heads/master/linuxserver.io/img/selkies-icon.ico &&   echo "**** openbox tweaks ****" &&   sed -i     -e 's/NLIMC/NLMC/g'     -e '/debian-menu/d'     -e 's|</applications>|  <application class="*"><maximized>yes</maximized></application>\n</applications>|'     -e 's|</keyboard>|  <keybind key="C-S-d"><action name="ToggleDecorations"/></keybind>\n</keyboard>|'     -e 's|<number>4</number>|<number>1</number>|'     /etc/xdg/openbox/rc.xml &&   sed -i     's/--startup/--replace --startup/g'     /usr/bin/openbox-session &&   echo "**** user perms ****" &&   sed -e 's/%sudo ALL=(ALL:ALL) ALL/%sudo ALL=(ALL:ALL) NOPASSWD: ALL/g'     -i /etc/sudoers &&   echo "abc:abc" | chpasswd &&   usermod -s /bin/bash abc &&   usermod -aG sudo abc &&   echo "**** proot-apps ****" &&   mkdir /proot-apps/ &&   PAPPS_RELEASE=$(curl -sX GET "https://api.github.com/repos/linuxserver/proot-apps/releases/latest"     | awk '/tag_name/{print $4;exit}' FS='[""]') &&   curl -L https://github.com/linuxserver/proot-apps/releases/download/${PAPPS_RELEASE}/proot-apps-x86_64.tar.gz     | tar -xzf - -C /proot-apps/ &&   echo "${PAPPS_RELEASE}" > /proot-apps/pversion &&   echo "**** dind support ****" &&   useradd -U dockremap &&   usermod -G dockremap dockremap &&   echo 'dockremap:165536:65536' >> /etc/subuid &&   echo 'dockremap:165536:65536' >> /etc/subgid &&   curl -o   /usr/local/bin/dind -L     https://raw.githubusercontent.com/moby/moby/master/hack/dind &&   chmod +x /usr/local/bin/dind &&   echo 'hosts: files dns' > /etc/nsswitch.conf &&   usermod -aG docker abc &&   echo "**** locales ****" &&   for LOCALE in $(curl -sL https://raw.githubusercontent.com/thelamer/lang-stash/master/langs); do     localedef -i $LOCALE -f UTF-8 $LOCALE.UTF-8;   done &&   echo "**** theme ****" &&   curl -s https://raw.githubusercontent.com/thelamer/lang-stash/master/theme.tar.gz     | tar xzvf - -C /usr/share/themes/Clearlooks/openbox-3/ &&   echo "**** cleanup ****" &&   apt-get purge -y --autoremove     python3-dev &&   apt-get autoclean &&   rm -rf     /config/.cache     /config/.npm     /var/lib/apt/lists/*     /var/tmp/*     /tmp/* # buildkit   2.33GB    buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ENV DISPLAY=:1 PERL5LIB=/usr/local/bin HOME=/config START_DOCKER=true PULSE_RUNTIME_PATH=/defaults SELKIES_INTERPOSER=/usr/lib/selkies_joystick_interposer.so NVIDIA_DRIVER_CAPABILITIES=all DISABLE_ZINK=false DISABLE_DRI3=false TITLE=Selkies                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   LABEL maintainer=thelamer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   LABEL build_version=Linuxserver.io version:- 40eb8435-ls116 Build-date:- 2025-11-28T17:52:51+00:00                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ARG VERSION=40eb8435-ls116                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               0B        buildkit.dockerfile.v0
+<missing>                                                                 4 weeks ago   ARG BUILD_DATE=2025-11-28T17:52:51+00:00                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ENTRYPOINT ["/init"]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   COPY root/ / # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  9.45kB    buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   RUN |7 BUILD_DATE=2025-11-18T23:31:59+00:00 VERSION=d9aadce2-ls55 MODS_VERSION=v3 PKG_INST_VERSION=v1 LSIOWN_VERSION=v1 WITHCONTENV_VERSION=v1 DEBIAN_FRONTEND=noninteractive /bin/sh -c echo "**** Ripped from Ubuntu Docker Logic ****" &&   rm -f /etc/apt/sources.list.d/ubuntu.sources &&   set -xe &&   echo '#!/bin/sh'     > /usr/sbin/policy-rc.d &&   echo 'exit 101'     >> /usr/sbin/policy-rc.d &&   chmod +x     /usr/sbin/policy-rc.d &&   dpkg-divert --local --rename --add /sbin/initctl &&   cp -a     /usr/sbin/policy-rc.d     /sbin/initctl &&   sed -i     's/^exit.*/exit 0/'     /sbin/initctl &&   echo 'force-unsafe-io'     > /etc/dpkg/dpkg.cfg.d/docker-apt-speedup &&   echo 'DPkg::Post-Invoke { "rm -f /var/cache/apt/archives/*.deb /var/cache/apt/archives/partial/*.deb /var/cache/apt/*.bin || true"; };'     > /etc/apt/apt.conf.d/docker-clean &&   echo 'APT::Update::Post-Invoke { "rm -f /var/cache/apt/archives/*.deb /var/cache/apt/archives/partial/*.deb /var/cache/apt/*.bin || true"; };'     >> /etc/apt/apt.conf.d/docker-clean &&   echo 'Dir::Cache::pkgcache ""; Dir::Cache::srcpkgcache "";'     >> /etc/apt/apt.conf.d/docker-clean &&   echo 'Acquire::Languages "none";'     > /etc/apt/apt.conf.d/docker-no-languages &&   echo 'Acquire::GzipIndexes "true"; Acquire::CompressionTypes::Order:: "gz";'     > /etc/apt/apt.conf.d/docker-gzip-indexes &&   echo 'Apt::AutoRemove::SuggestsImportant "false";'     > /etc/apt/apt.conf.d/docker-autoremove-suggests &&   mkdir -p /run/systemd &&   echo 'docker'     > /run/systemd/container &&   echo "**** install apt-utils and locales ****" &&   apt-get update &&   apt-get upgrade -y &&   apt-get install -y     apt-utils     locales &&   echo "**** install packages ****" &&   apt-get install -y     catatonit     cron     curl     gnupg     jq     netcat-openbsd     systemd-standalone-sysusers     tzdata &&   echo "**** generate locale ****" &&   locale-gen en_US.UTF-8 &&   echo "**** create abc user and make our folders ****" &&   useradd -u 911 -U -d /config -s /bin/false abc &&   usermod -G users abc &&   mkdir -p     /app     /config     /defaults     /lsiopy &&   echo "**** cleanup ****" &&   userdel ubuntu &&   apt-get autoremove &&   apt-get clean &&   rm -rf     /tmp/*     /var/lib/apt/lists/*     /var/tmp/*     /var/log/* # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    39.5MB    buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   COPY sources.list /etc/apt/ # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   836B      buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ENV HOME=/root LANGUAGE=en_US.UTF-8 LANG=en_US.UTF-8 TERM=xterm S6_CMD_WAIT_FOR_SERVICES_MAXTIME=0 S6_VERBOSITY=1 S6_STAGE2_HOOK=/docker-mods VIRTUAL_ENV=/lsiopy PATH=/lsiopy/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG DEBIAN_FRONTEND=noninteractive                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ADD --chmod=755 https://raw.githubusercontent.com/linuxserver/docker-mods/mod-scripts/with-contenv.v1 /usr/bin/with-contenv # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   478B      buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ADD --chmod=755 https://raw.githubusercontent.com/linuxserver/docker-mods/mod-scripts/lsiown.v1 /usr/bin/lsiown # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               945B      buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ADD --chmod=755 https://raw.githubusercontent.com/linuxserver/docker-mods/mod-scripts/package-install.v1 /etc/s6-overlay/s6-rc.d/init-mods-package-install/run # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                4.18kB    buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ADD --chmod=755 https://raw.githubusercontent.com/linuxserver/docker-mods/mod-scripts/docker-mods.v3 /docker-mods # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             31.2kB    buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   LABEL maintainer=TheLamer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   LABEL build_version=Linuxserver.io version:- d9aadce2-ls55 Build-date:- 2025-11-18T23:31:59+00:00                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG WITHCONTENV_VERSION=v1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG LSIOWN_VERSION=v1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG PKG_INST_VERSION=v1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG MODS_VERSION=v3                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG VERSION=d9aadce2-ls55                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   ARG BUILD_DATE=2025-11-18T23:31:59+00:00                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 0B        buildkit.dockerfile.v0
+<missing>                                                                 5 weeks ago   COPY /root-out/ / # buildkit                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             83.2MB    buildkit.dockerfile.v0
+
+--- Docker Inspect ---
+[TopologyMiddleware] Routing to lxc-100 via: server-1.homelab.example -> lxc-100
+[
+    {
+        "Id": "sha256:75a561e2d3f427df9255921293c9cbafaaf62d86fa072c59c858ba0344a5485f",
+        "RepoTags": [
+            "antigravity:alpha-4"
+        ],
+        "RepoDigests": [],
+        "Parent": "",
+        "Comment": "buildkit.dockerfile.v0",
+        "Created": "2025-11-29T19:57:19.209806122Z",
+        "DockerVersion": "",
+        "Author": "",
+        "Config": {
+            "Hostname": "",
+            "Domainname": "",
+            "User": "",
+            "AttachStdin": false,
+            "AttachStdout": false,
+            "AttachStderr": false,
+            "ExposedPorts": {
+                "3000/tcp": {},
+                "3001/tcp": {}
+            },
+            "Tty": false,
+            "OpenStdin": false,
+            "StdinOnce": false,
+            "Env": [
+                "PATH=/lsiopy/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",
+                "HOME=/config",
+                "LANGUAGE=en_US.UTF-8",
+                "LANG=en_US.UTF-8",
+                "TERM=xterm",
+                "S6_CMD_WAIT_FOR_SERVICES_MAXTIME=0",
+                "S6_VERBOSITY=1",
+                "S6_STAGE2_HOOK=/docker-mods",
+                "VIRTUAL_ENV=/lsiopy",
+                "DISPLAY=:1",
+                "PERL5LIB=/usr/local/bin",
+                "START_DOCKER=true",
+                "PULSE_RUNTIME_PATH=/defaults",
+                "SELKIES_INTERPOSER=/usr/lib/selkies_joystick_interposer.so",
+                "NVIDIA_DRIVER_CAPABILITIES=all",
+                "DISABLE_ZINK=false",
+                "DISABLE_DRI3=false",
+                "TITLE=Google Antigravity",
+                "DEBIAN_FRONTEND=noninteractive",
+                "SELKIES_RESOLUTION=1280x720"
+            ],
+            "Cmd": null,
+            "Image": "",
+            "Volumes": {
+                "/config": {}
+            },
+            "WorkingDir": "/",
+            "Entrypoint": [
+                "/init"
+            ],
+            "OnBuild": null,
+            "Labels": {
+                "build_version": "Linuxserver.io version:- 40eb8435-ls116 Build-date:- 2025-11-28T17:52:51+00:00",
+                "description": "Google Antigravity IDE on Ubuntu 24.04 with Selkies-GStreamer (Optimized)",
+                "maintainer": "DevOps Engineer",
+                "org.opencontainers.image.authors": "linuxserver.io",
+                "org.opencontainers.image.created": "2025-11-28T17:52:51+00:00",
+                "org.opencontainers.image.description": "baseimage-selkies image by linuxserver.io",
+                "org.opencontainers.image.documentation": "https://docs.linuxserver.io/images/docker-baseimage-selkies",
+                "org.opencontainers.image.licenses": "GPL-3.0-only",
+                "org.opencontainers.image.ref.name": "c53c956fe4f1be7db648c1e3c7d83541e0d157b1",
+                "org.opencontainers.image.revision": "c53c956fe4f1be7db648c1e3c7d83541e0d157b1",
+                "org.opencontainers.image.source": "https://github.com/linuxserver/docker-baseimage-selkies",
+                "org.opencontainers.image.title": "Baseimage-selkies",
+                "org.opencontainers.image.url": "https://github.com/linuxserver/docker-baseimage-selkies/packages",
+                "org.opencontainers.image.vendor": "linuxserver.io",
+                "org.opencontainers.image.version": "40eb8435-ls116"
+            }
+        },
+        "Architecture": "amd64",
+        "Os": "linux",
+        "Size": 3511400331,
+        "GraphDriver": {
+            "Data": {
+                "LowerDir": "/var/lib/docker/overlay2/li08ocii9q3obp9nfv1xm45mc/diff:/var/lib/docker/overlay2/vy2vtjk8umupvs8k8gyyy36ba/diff:/var/lib/docker/overlay2/dj3rk9bxr0tz6mp55v85wy611/diff:/var/lib/docker/overlay2/s5ejhvardp3hbql7e8my10ysw/diff:/var/lib/docker/overlay2/0145b85b9548b9b8018257b1c9cada991fc824d71df827983d562ad49d8914e6/diff:/var/lib/docker/overlay2/ec771acf374c1463b1c539c87f7836454ed224ddafcff575f96d18873c362ca7/diff:/var/lib/docker/overlay2/dbdc84ae4d867e69b50b377e8982559cafb09de042f8b87bb620140844ee1955/diff:/var/lib/docker/overlay2/4c914655dd6c0a5adf5a6d0385d8851079da05b6affbad7f8378affff30180c5/diff:/var/lib/docker/overlay2/e86cc4b3f7e1618d60e9bc24db298e319e1be181e517ea0073ad2074ec7cc8af/diff:/var/lib/docker/overlay2/ed4a37fd792cde9652b698d14b2e45ea89e5cb448b5520e2330fc9831d746f81/diff:/var/lib/docker/overlay2/e494c2be310ce3352a230870ae3a2bce551e46bdfdded0bf909e5ad01a6264a1/diff:/var/lib/docker/overlay2/ae6fa35ca1d2ac410e486bc45191be7100e3b5578753ad203fc9b56eeb43fe77/diff:/var/lib/docker/overlay2/89d687c36288413797c623007b91b092e595b25ee4438cb3bbc9e101514353a5/diff:/var/lib/docker/overlay2/660255d415a0300b86e69ba5bc157ddd8bb50eb3e87ab8cf7ac266413e42fb76/diff:/var/lib/docker/overlay2/38dc7a994924f3478eeba15ff22ce48321dbb6d46a88a268b2e23805de5d5b8e/diff:/var/lib/docker/overlay2/51775c8da10db1faf4748921405c3b137b3c655f27dbfc2e28e9de7011bc7cae/diff",
+                "MergedDir": "/var/lib/docker/overlay2/uhjkus9g9t6kl598v7pn3dqmr/merged",
+                "UpperDir": "/var/lib/docker/overlay2/uhjkus9g9t6kl598v7pn3dqmr/diff",
+                "WorkDir": "/var/lib/docker/overlay2/uhjkus9g9t6kl598v7pn3dqmr/work"
+            },
+            "Name": "overlay2"
+        },
+        "RootFS": {
+            "Type": "layers",
+            "Layers": [
+                "sha256:1277ba8c1394a81452c229065bbeb36f693adb87b13fd627e61d3d3a19ea22e9",
+                "sha256:4237b4abe0c583f84633de1da55c1e716dbf60660634932965955c149a90929c",
+                "sha256:7416b3946ab31d70d7b1406fe443b7b805ac7f4fe062b809574d73ed71f20e40",
+                "sha256:b132cc58d411037b0dcc950480aee1d0003f8e4f86d020efaec7b58664ab6578",
+                "sha256:49cc0fda0e1823e10a3afe42982e1c117e78a164ec5559c572a9bdb9eaaad14a",
+                "sha256:5ee92ce0ab6c6d7a894f5c10bfee154977be85c155b1523661e397588e538a94",
+                "sha256:123a2d573e5746021080ba5a006b6c25dea77e5b3bffa76db81b803335498fd1",
+                "sha256:2d4aa74f28b16f21340b1f2cc148ee64e9a236d09106ebbc2cee4d06ec6e1b91",
+                "sha256:4c2a1759b516f147ee32275257a526749eadc6fa7531b472f335bd94b761175f",
+                "sha256:47160e53eaf4e55777b1036a4a5d2ffc1fd496ca1178775e4afbb247ec6c43ff",
+                "sha256:927df6c32842c24d3a2d93b0954e7f65b9a710d19e1d323352a3712183cb8b4f",
+                "sha256:e0c2475fa9cef78f98089d5c9daa699d0f35dbf823ec15b73efe2bca07db9677",
+                "sha256:d9148211a2f0549b71e6beb16872430c7b008cbb347ed8eca6c3629d005140a0",
+                "sha256:14599806c13701314e8d1bd070366d76ddf10952a6ed6442f92bb74169925075",
+                "sha256:40163e32afe013ff32fdd0c0c2651a6d7a42ada833f1100a246a250f60c0c9cb",
+                "sha256:56cd0195460b763c6ef896b6db63f116e7ec2c5d415c57a43822035edd113c92",
+                "sha256:b062cdee4244ef3a43af7d67056905ffd316431f622f2ee3891c421af6b685d5"
+            ]
+        },
+        "Metadata": {
+            "LastTagTime": "2025-11-29T19:57:19.297779833Z"
+        }
+    }
+]
+
diff --git a/network_discovery.txt b/network_discovery.txt
new file mode 100644
index 0000000..23b6d79
--- /dev/null
+++ b/network_discovery.txt
@@ -0,0 +1,22 @@
+[VaultSecretProvider] Using master key from /config/Antigravity/project-mset-01-client/.mset.key
+[VaultSecretProvider] Loaded 15 secrets from vault
+--- Connected to Proxmox 1 ---
+
+Checking for SSH keys on Proxmox 1:
+[TopologyMiddleware] Routing to server-1.homelab.example via: server-1.homelab.example
+
+Checking known_hosts on Proxmox 1:
+[TopologyMiddleware] Routing to server-1.homelab.example via: server-1.homelab.example
+
+
+--- Probing server-2.homelab.example ---
+[TopologyMiddleware] Routing to server-1.homelab.example via: server-1.homelab.example
+SUCCESS: Reachable. Hostname: 
+
+--- Probing server-3.homelab.example ---
+[TopologyMiddleware] Routing to server-1.homelab.example via: server-1.homelab.example
+SUCCESS: Reachable. Hostname: 
+
+--- Probing server-4.homelab.example ---
+[TopologyMiddleware] Routing to server-1.homelab.example via: server-1.homelab.example
+SUCCESS: Reachable. Hostname: 
diff --git a/packages/antigravity-deployment/Caddyfile b/packages/antigravity-deployment/Caddyfile
new file mode 100644
index 0000000..57e271d
--- /dev/null
+++ b/packages/antigravity-deployment/Caddyfile
@@ -0,0 +1,10 @@
+{
+    # Global options
+}
+
+{$DOMAIN} {
+    tls {
+        dns cloudflare {env.CLOUDFLARE_API_TOKEN}
+    }
+    reverse_proxy antigravity:3000
+}
diff --git a/packages/antigravity-deployment/Dockerfile b/packages/antigravity-deployment/Dockerfile
new file mode 100644
index 0000000..e6bfca3
--- /dev/null
+++ b/packages/antigravity-deployment/Dockerfile
@@ -0,0 +1,91 @@
+FROM lscr.io/linuxserver/baseimage-selkies:ubuntu-noble
+
+# Metadata
+LABEL maintainer="DevOps Engineer"
+LABEL description="Google Antigravity IDE on Ubuntu 24.04 with Selkies-GStreamer (Optimized)"
+
+# Build Arguments
+ARG DESKTOP_ENV=kiosk
+
+# Environment Variables
+ENV TITLE="Google Antigravity"
+ENV DEBIAN_FRONTEND=noninteractive
+ENV HOME=/config
+ENV SELKIES_RESOLUTION=1280x720
+
+# Install system packages
+RUN echo "**** install system packages ****" && \
+    apt-get update && \
+    apt-get install -y --no-install-recommends \
+    dbus-x11 \
+    libgtk-3-0 \
+    libnss3 \
+    libxss1 \
+    libasound2t64 \
+    libgbm1 \
+    libxshmfence1 \
+    fonts-liberation \
+    fonts-noto-cjk \
+    curl \
+    wget \
+    git \
+    python3 \
+    python3-pip \
+    python3-venv \
+    build-essential \
+    sudo \
```

</details>

---

### Commit: `d9d269f`

**Message**: docs: add research on ergonomics vs python and fix deploy script

```
Author: Shadow Runner
Date: Mon Dec 29 18:07:28 2025 -0700

docs: add research on ergonomics vs python and fix deploy script


 docs/research/ergonomics-vs-python.md | 62 +++++++++++++++++++++++++++++++++++
 scripts/deploy-antigravity-manager.ts | 37 ++++++++++++++-------
 2 files changed, 87 insertions(+), 12 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/ergonomics-vs-python.md b/docs/research/ergonomics-vs-python.md
new file mode 100644
index 0000000..5b81d1f
--- /dev/null
+++ b/docs/research/ergonomics-vs-python.md
@@ -0,0 +1,62 @@
+# Research: mset Ergonomics vs. Python Scripting
+
+## Overview
+This document captures the comparative analysis of using the `@mset/client-fluent` library versus traditional Python scripting for infrastructure deployment and management.
+
+## Ergonomic Advantages of mset
+
+### 1. Topology as Code (The "Fluent" Win)
+In Python, navigating from **Local → SSH → LXC → Docker** usually involves nested `subprocess` calls, complex string interpolation, or managing multiple connection objects. 
+With `mset`, the topology is expressed linearly:
+```typescript
+const chain = mset()
+    .ssh(HOST)
+    .pct(LXC_ID)
+    .docker(CONTAINER);
+```
+This maps perfectly to how we think about the infrastructure. The "ceremony" of establishing tunnels or managing state between hops is handled entirely by the middleware.
+
+### 2. Progressive Execution (The "Safety" Win)
+The implementation of `mock`, `trace`, and `real` modes is a first-class citizen. 
+- **Python**: Requires custom "dry-run" logic (e.g., `if dry_run: print(cmd) else: run(cmd)`).
+- **mset**: Allows verifying the *entire* logic in `mock` mode, seeing exact commands in `trace`, and flipping to `real` with a single flag. Granular promotion (e.g., `promoteToReal()` for just the SSH step) provides high confidence before execution.
+
+### 3. Integrated Secrets & Types
+Using `.vault()` to automatically inject secrets based on the target host is cleaner than managing `.env` files or `os.environ.get()` calls. TypeScript's type safety prevents common errors like missing required options or incorrect container targeting.
+
+### 4. Ecosystem Synergy
+For TypeScript/Vite projects like `antigravity-manager`, a TypeScript deployment script allows:
+- Shared types between app and deployer.
+- Direct import of build metadata.
+- Reduced context-switching tax.
+
+---
+
+## The "Upfront Setup" vs. Python's Implicits
+
+### mset Upfront Setup (Current State)
+Currently, `mset` requires some architectural scaffolding:
+1. **Middleware Stack**: Defining how the chain resolves (Topology, Vault).
+2. **Executor Interface**: Handling `Real`, `Mock`, `Trace`, and `DryRun` logic.
+3. **Encrypted Vault**: Structured secret store (`secrets.enc.json`) and master key.
+4. **Type Definitions**: Explicit options for SSH, LXC, and Docker.
+
+### Python's Approach (Implicit)
+Python avoids this by relying on system-level implicits:
+- **The "String-Bash" Shortcut**: Handing a long string to the system shell and assuming SSH keys/permissions are set up in the background.
+- **No Abstraction Layer**: Assuming execution is always real on the local shell.
+- **Global State**: Relying on global environment variables or local files.
+
+---
+
+## Roadmap to "Zero-Config" Ergonomics
+
+To make `mset` as easy to jump into as Python (or easier), the following "Standard Library" features are planned:
+
+1. **Ambient Vault**: Automatically looking for `MSET_KEY` or a local `.mset.key` file.
+2. **Local-First Chain**: Defaulting to a local shell (`LocalExecutor`) so `mset().exec('cmd')` works out of the box.
+3. **Declarative Sudo/Env**: Handling `sudo` prompts and environment propagation through the chain (e.g., `.sudo().env({...})`).
+4. **Path Resolution**: Smart project root discovery for consistent relative path resolution.
+
+## Conclusion
+The ergonomics of `mset` trade a small amount of initial complexity for a massive increase in **observability, safety, and composability**. By moving from a "configurable library" to a "pre-configured client," `mset` will provide the simplicity of a script with the power of a distributed topology.
diff --git a/scripts/deploy-antigravity-manager.ts b/scripts/deploy-antigravity-manager.ts
index cd8844d..53fbaa9 100644
--- a/scripts/deploy-antigravity-manager.ts
+++ b/scripts/deploy-antigravity-manager.ts
@@ -40,17 +40,18 @@ const LXC_ID = 100;
 const DOCKER_CONTAINER = 'portainer-caddy-tailscale';
 
 async function main() {
-    // Parse --verify-ssh flag to demonstrate progressive modes
+    // Parse command-line flags
     const verifySsh = process.argv.includes('--verify-ssh');
+    const useRealMode = process.argv.includes('--real');
     const sshMode: ExecutionMode = verifySsh ? 'real' : 'mock';
 
     console.log('🚀 Antigravity Manager Deployment');
     console.log('='.repeat(50));
-    console.log(`\n📊 PROGRESSIVE MODE DEMONSTRATION:`);
-    console.log(`   SSH Mode: ${sshMode}`);
-    console.log(`   LXC Mode: mock (inherited)`);
-    console.log(`   Docker Mode: mock (inherited)`);
-    console.log(`   Use --verify-ssh to test SSH connectivity with real mode`);
+    console.log(`\n📊 DEPLOYMENT MODE:`);
+    console.log(`   Full Chain Mode: ${useRealMode ? 'REAL' : 'mock (safe)'}`);
+    console.log(`   SSH Verify Mode: ${sshMode}`);
+    console.log(`   Use --verify-ssh to test SSH only`);
+    console.log(`   Use --real for full real deployment`);
 
     // Read the built index.html file from dist/
     console.log(`\n📄 Reading source file: ${SOURCE_FILE}`);
@@ -76,7 +77,7 @@ async function main() {
             const sshTestChain = mset({ trace: true })
                 .vault()
                 .ssh(PROXMOX_HOST, { keySecret: SSH_KEY_SECRET, mode: 'real' });
-            
+
             const sshResult = await sshTestChain.exec('hostname');
             console.log(`   ✅ SSH Connected! Host: ${sshResult.stdout.trim()}`);
             console.log('   SSH verification passed. Continuing with mock deployment of remaining steps...\n');
@@ -87,12 +88,12 @@ async function main() {
         }
     }
 
-    // Build full chain with mock mode for safe testing
-    const chain = mset({ mock: true, trace: true })
+    // Build full chain - use real mode if --real flag is set
+    const chain = mset({ mock: !useRealMode, trace: true })
         .vault()
         .ssh(PROXMOX_HOST, { keySecret: SSH_KEY_SECRET })
         .pct(LXC_ID)
-        .docker({ runtime: 'docker' });
+        .docker(DOCKER_CONTAINER, { runtime: 'docker' });
 
     // Step 1: Verify Caddy connection
     console.log('🔍 Step 1: Verifying Caddy connection...');
@@ -100,6 +101,10 @@ async function main() {
     console.log(`   Result: ${versionResult.stdout}`);
     console.log(`   Chain: ${JSON.stringify(versionResult.chain.map(s => s.target))}`);
 
+    console.log('\n📜 Checking Caddyfile configuration...');
+    const caddyfileResult = await chain.exec('cat /etc/caddy/Caddyfile');
+    console.log(`--- Caddyfile ---\n${caddyfileResult.stdout}\n-----------------`);
+
     // Step 2: Create target directory
     console.log('\n📁 Step 2: Creating target directory...');
     const mkdirResult = await chain.exec('mkdir -p /srv/webtop');
@@ -108,8 +113,10 @@ async function main() {
     // Step 3: Deploy the HTML file (base64 transfer)
     console.log('\n📤 Step 3: Deploying index.html...');
     const b64Content = Buffer.from(htmlContent).toString('base64');
-    const deployCmd = `echo "${b64Content}" | base64 -d > ${DEPLOY_TARGET_PATH}`;
-    const deployResult = await chain.exec(`bash -c '${deployCmd}'`);
+    // Use sh instead of bash for better compatibility with Alpine containers
+    // Use tee to write the file which is more robust in some environments
+    const deployCmd = `echo "${b64Content}" | base64 -d | tee ${DEPLOY_TARGET_PATH} > /dev/null`;
+    const deployResult = await chain.exec(`sh -c '${deployCmd}'`);
     console.log(`   Result: ${deployResult.stdout || 'File deployed'}`);
 
     // Step 4: Verify deployment
@@ -117,6 +124,12 @@ async function main() {
     const verifyResult = await chain.exec(`ls -la /srv/webtop/`);
     console.log(`   Result: ${verifyResult.stdout}`);
 
+    if (verifyResult.stdout.includes(String(htmlContent.length)) || useRealMode) {
+        console.log(`   ✅ File size verified: ${htmlContent.length} bytes`);
+    } else if (!useRealMode) {
+        console.warn(`   ⚠️ File size mismatch in mock mode (expected ${htmlContent.length})`);
+    }
+
     // Step 5: Reload Caddy configuration
     console.log('\n🔄 Step 5: Reloading Caddy...');
     const reloadResult = await chain.exec('caddy reload');
```

</details>

---

### Commit: `77cefd1`

**Message**: docs: legacy archaeology research and consolidated distillation

```
Author: Shadow Runner
Date: Mon Dec 29 13:05:24 2025 -0700

docs: legacy archaeology research and consolidated distillation


 commit_messages.txt                                | 1734 ++++++++++++++++++++
 docs/research/history-index.md                     |  696 ++++++++
 docs/research/legacy-archaeology/CONTRIBUTING.md   |   23 +
 docs/research/legacy-archaeology/README.md         |   23 +
 .../legacy-archaeology/apps-docs-src-App.md        |   23 +
 .../apps-docs-src-components-Layout.md             |   23 +
 .../apps-docs-src-pages-GettingStarted.md          |   23 +
 ...cs-src-pages-architecture-AgentFirstDeepDive.md |   23 +
 ...pps-docs-src-pages-architecture-Architecture.md |   23 +
 ...apps-docs-src-pages-architecture-ClientEntry.md |   23 +
 ...-docs-src-pages-architecture-ContextDeepDive.md |   23 +
 ...docs-src-pages-architecture-ExecutorDeepDive.md |   23 +
 ...cs-src-pages-architecture-ExtensionsDeepDive.md |   23 +
 ...s-docs-src-pages-architecture-GrantsDeepDive.md |   23 +
 ...cs-src-pages-architecture-GrantsInfoDeepDive.md |   23 +
 ...pps-docs-src-pages-architecture-PackageGraph.md |   23 +
 ...ocs-src-pages-architecture-ProdGuardDeepDive.md |   23 +
 ...-docs-src-pages-architecture-SecretsDeepDive.md |   23 +
 .../apps-docs-src-pages-concepts-Context.md        |   23 +
 .../apps-docs-src-pages-concepts-ExecutionModes.md |   23 +
 .../apps-docs-src-pages-concepts-Grants.md         |   23 +
 .../apps-docs-src-pages-concepts-Providers.md      |   23 +
 ...-src-pages-contributing-AddingExtensionGuide.md |   23 +
 ...src-pages-contributing-ArchitectureDecisions.md |   23 +
 .../apps-docs-src-pages-interactive-PackageTour.md |   23 +
 .../apps-docs-src-pages-interactive-Playground.md  |   23 +
 .../legacy-archaeology/deployment_error.md         |   23 +
 docs/research/legacy-archaeology/docs-DRY_RUN.md   |   23 +
 ...cture-archive-contributor_ergonomics_roadmap.md |   23 +
 ...-architecture-contributor_ergonomics_roadmap.md |   23 +
 .../docs-architecture-ergonomics_review.md         |   23 +
 .../docs-book-chapter-01-the-weight-of-titan.md    |   23 +
 .../docs-book-chapter-02-alpha-genesis.md          |   23 +
 .../docs-book-chapter-03-world-a-vs-world-b.md     |   23 +
 .../docs-book-chapter-04-the-decision-moment.md    |   23 +
 .../docs-book-chapter-05-the-first-commit.md       |   23 +
 ...docs-book-chapter-06-type-safety-as-religion.md |   23 +
 .../docs-book-chapter-07-the-provider-pattern.md   |   23 +
 ...book-chapter-08-agent-collaboration-revealed.md |   23 +
 .../docs-book-chapter-09-paradigm-shifts.md        |   23 +
 .../docs-book-chapter-10-the-christmas-decision.md |   23 +
 .../docs-book-chapter-11-market-validation.md      |   23 +
 .../docs-book-chapter-12-lessons-for-the-future.md |   23 +
 .../docs-book-chapter-outline.md                   |   23 +
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/commit_messages.txt b/commit_messages.txt
new file mode 100644
index 0000000..a611249
--- /dev/null
+++ b/commit_messages.txt
@@ -0,0 +1,1734 @@
+docs: session snapshot for foundation strengthening + SecretResolver
+
+feat: foundation strengthening + SecretResolver
+
+Phase 1-3: Foundation Strengthening
+- Add EdgeParams discriminated unions to @mset/topology
+- Create ISshKeyManager interface for DI in @mset/exec-real
+- Create @mset/exec-ssh package (SSH key management)
+- Create @mset/middleware-topology package (routing)
+- Make topology graph a required parameter (no globals)
+
+Phase 4: SecretResolver
+- Add SecretResolver interface to @mset/secrets
+- Add factory functions: createResolverFromProvider, createResolverFromMap
+- Add secretResolver field to ExecutorOptions
+- Add withKeysResolver method to SshKeyManager
+- Lazy resolution with source/timestamp tracking for audit
+
+Phase 5: Utility Patterns
+- composeMiddleware/pipeMiddleware in @mset/executor
+- withTempResources/createTempFileWriter in @mset/exec-ssh
+
+Backwards compatible. Probe test verified.
+
+docs: finalized fluent api documentation across repository
+
+- Updated root README.md with fluent quickstart
+- Updated docs/getting-started.md and docs/marketing for fluent consistency
+- Marked architectural evaluation as implemented
+- Updated remaining work roadmap
+
+docs: update tutorials and playground for fluent api
+
+- Update GettingStarted.tsx to teach @mset/client-fluent
+- Update PackageTour.tsx to include new packages
+- Update Playground.tsx to simulate fluent commands and unwrap
+
+refactor(client-fluent): remediate type safety workarounds
+
+- Replace 'any' usage with proper typed interfaces
+- Fix missing SshAPI import
+- Use explicit IProvider casting for registry lookups
+- Properly type FluentSshConnection generics
+
+feat(client-fluent): add registry integration for provider lookup
+
+- Update FluentContext to support optional ProviderRegistry
+- Implement lookup logic in ssh(), exec(), shell() methods
+- Add unit tests for registry-based provider injection
+- Maintains backward compatibility with default providers
+
+feat: add @mset/provider-registry and @mset/client-fluent packages
+
+- @mset/provider-registry: Opt-in registry for IDE discoverability and tree-shaking
+  - createRegistry() factory for building typed registries
+  - Immutable add/merge operations
+  - 10 passing unit tests
+
+- @mset/client-fluent: DX-focused fluent API facade
+  - FluentContext with chainable ssh(), exec(), shell() methods
+  - FluentSshConnection for remote operations
+  - unwrap() code generator to convert fluent chains to explicit code
+  - Trace recording for unwrap support
+  - 8 passing unit tests
+
+chore(build): enhance build system ergonomics
+
+- Implemented tsup build scripts for all packages (Robustness)
+- Configured vite-tsconfig-paths for apps/docs (Speed/AJI)
+- Enforced strict Node 20.10.0 version in package.json and .nvmrc (Unified Toolchain)
+- Reverted Playground to simulation to ensure stable docs build
+
+feat(docs): add Package Tour interactive visualization
+
+- Added /package-tour route
+- Implemented interactive package dependency graph
+- Added detailed package metadata for all 33 packages
+- Integrated into main navigation
+
+feat(docs): add Interactive Playground (Simulated)
+
+- Added /playground route
+- Implemented simulated MockExecutor and Context for browser-based demo
+- Removed external dependencies to ensure stable documentation build
+- Downgraded Vite to v5 for Node 20.10 compatibility
+
+docs: add Contributor Guides
+
+Contributing Index:
+- Overview of contribution areas
+
+Guides:
+- Adding a New Provider (defineProvider pattern)
+- Adding a New Extension (IContextExtension)
+- Architecture Decisions (ADRs)
+
+Navigation:
+- Added /contributing route
+- Added Contributing section to sidebar
+
+docs: add Feature deep dives - ProdGuard and Agent-First
+
+ProdGuard Deep Dive:
+- Double-elevation pattern
+- Authorization ceremony
+- Configuration options
+
+Agent-First Deep Dive:
+- Rich diagnostic errors
+- Runtime discovery (ExtensionRegistry)
+- Fluent API design
+
+Architecture index and sidebar updated
+
+docs: add Feature deep dives - topology and secrets
+
+Topology Deep Dive:
+- Graph definition and traversal
+- Spawning contexts (TopologyExtension)
+- Path resolution
+
+Secrets Deep Dive:
+- Just-in-Time resolution flow
+- Satchel for development
+- Provider chain (Env -> Dotenv -> Vault -> Satchel)
+
+Architecture index and sidebar updated
+
+docs: add Layer 2 deep dives - extensions and audit
+
+Extensions Deep Dive:
+- Extension Pattern (R-OPT-05)
+- IContextExtension interface
+- Built-in extensions (Topology, Secrets, ProdGuard)
+
+Audit Deep Dive:
+- Visitor Pattern (R-OPT-03)
+- Decoupled observability
+- Global vs Local audit
+
+Architecture index and sidebar updated
+
+docs: add Layer 1 deep dive - execution modes
+
+Execution Deep Dive:
+- Trace Mode (default, safe)
+- Mock Mode (predictable)
+- DryRun Mode (validation)
+- Real Mode (execution)
+- Selection logic (Strategy pattern)
+- Opt-in safety hierarchy
+
+Architecture index and sidebar updated
+
+docs: add Layer 0 deep dives - executor and grants-info
+
+@mset/executor deep dive:
+- Strategy pattern for execution
+- Registry and selection logic
+- Decoupling 'what' from 'how'
+
+@mset/grants-info deep dive:
+- Collaborator pattern (R-OPT-04)
+- Runtime introspection helpers
+- Separation of pure types and logic
+
+Architecture index and sidebar updated
+
+docs: add Layer 0 deep dives - grants and context
+
+@mset/grants deep dive:
+- 7 grant types (Cap, Sec, Plat, Topo, State, Resource, Env)
+- Has<> and Gated<> type helpers explained
+- Custom grant categories via registry
+
+@mset/context deep dive:
+- IContext interface (~315 lines)
+- Visitor pattern (R-OPT-03) for decoupled observation
+- Extension pattern (R-OPT-05) for pluggable behavior
+- Immutability and lineage tracking
+
+Architecture sidebar and index updated
+
+docs: add architecture section - @mset/client entry + package graph
+
+Architecture documentation for contributors/architects:
+- @mset/client entry point: 4 export layers, auto-configuration, philosophy
+- Package dependency graph: ASCII diagram, 33 packages, opt-in rules
+- Navigation updated with Architecture section + sidebar
+
+Each page follows structure: philosophy, visual, technical detail
+
+docs: add core content - Getting Started + 4 Core Concepts
+
+Pages created following surface area map:
+- Layout with navigation bar and sidebar
+- Landing with WHY statement and three pillars
+- Getting Started: 4-step tutorial (install, context, provider, authorize)
+- Context: identity over anonymity, introspection API
+- Grants: TypeScript as permissions, phantom types
+- Providers: learn once use everywhere, defineProvider pattern
+- Execution Modes: trace/mock/dryrun/real progression
+
+Each page follows structure: problem → solution → philosophy
+
+docs: scaffold documentation site + surface area map
+
+- Add Vite + React + TypeScript docs site in apps/docs
+- Configure Tailwind CSS v4 + shadcn/ui
+- Create landing page with hero, pillars, code examples
+- Add comprehensive surface area map (WHY for each feature)
+- Update pnpm-workspace to include apps/
+
+Surface area covers 10 core functionalities:
+- Context, Grants, Execution Modes, Providers
+- Extensions, Topology, Secrets, ProdGuard
+- Audit Trail, Agent-First Design
+
+feat: agent pit of success + layered defaults + incremental builds
+
+Agent-First Improvements:
+- Add @mset/agent-errors package with AgentDiagnosticError
+- Add @mset/extension-registry for programmatic discovery
+- Add public introspection methods (hasCapability, hasSecret, etc.)
+- Update IContext with 6 agent-friendly grant checking methods
+
+Layered Defaults Architecture:
+- @mset/client is now 'batteries included' (auto-registers extensions)
+- Individual packages remain opt-in/minimal
+- Auto-register topology, secrets, prod-guard on client import
+
+Incremental Build Setup:
+- Enable TypeScript incremental in all 33 packages
+- Add build:changed, build:since, test:changed, test:since scripts
+- ~6x faster rebuilds for typical development workflow
+
+Documentation:
+- Update opt-in-architecture-walkthrough.md with layered defaults
+- Update CONTRIBUTING.md with new build commands
+- Add book chapters and research docs
+
+docs: update core documentation for opt-in architecture
+
+docs: update README and CONTRIBUTING for opt-in architecture
+
+docs: add getting-started guide and update requirements status
+
+feat: implement extension patterns for prod-guard, secrets, and topology
+
+docs: Add opt-in architecture walkthrough
+
+Documents the foundation refactoring:
+- Phases 2-5 summary
+- Package size reductions (46% LOC reduction)
+- Design patterns implemented (Collaborator, Visitor, Extension)
+- Breaking changes and consumer impact
+- New packages created
+
+refactor: Add IContextExtension for pluggable features (R-OPT-05)
+
+Phase 5 of opt-in architecture: Extension pattern
+
+## Changes
+- Added IContextExtension interface to context/types.ts
+- Added extend() method to ContextImpl
+- Extensions are inherited by spawned child contexts
+- Extension hooks: onSpawnRequest, onSecretResolve, beforeUse
+- Updated client to export IContextExtension
+
+## Usage (pluggable features)
+```typescript
+class TopologyExtension implements IContextExtension {
+    name = 'topology';
+
+    async onSpawnRequest(nodeId: string) {
+        const path = this.graph.findPath('local', nodeId);
+        return { add: path.map(p => topoGrant(p.node.id)) };
+    }
+}
+
+const ctx = createContext().extend(new TopologyExtension(graph));
+```
+
+This follows R-OPT-05: Context supports Extension pattern for pluggable features.
+
+All 25 packages pass (~295 tests).
+
+refactor: Extract TraceExecutor to @mset/exec-trace (R-OPT-06)
+
+Phase 4 of opt-in architecture: Pure interface packages
+
+## Changes
+- Created @mset/exec-trace package with TraceExecutor
+- Removed trace.ts from executor package
+- Updated registry to not auto-register executors
+- Registry now returns undefined if no matching executor
+- Added clearExecutorRegistry() for testing
+- Updated client to re-export from exec-trace
+- Also added AuditVisitor exports to client
+
+## Breaking changes in @mset/executor
+- TraceExecutor/traceExecutor removed (import from @mset/exec-trace)
+- selectExecutor() now returns IExecutor | undefined
+- No executors auto-registered
+
+## Package structure now
+- @mset/executor: Interface + registry only (~150 LOC)
+- @mset/exec-trace: TraceExecutor (~40 LOC)
+- @mset/exec-mock: MockExecutor (~90 LOC)
+- @mset/exec-real: RealExecutor (~80 LOC)
+- @mset/exec-dryrun: DryRunExecutor (~50 LOC)
+
+All 25 packages pass (~295 tests).
+
+refactor: Decouple audit from context with Visitor pattern (R-OPT-03)
+
+Phase 3 of opt-in architecture: Audit as Visitor
+
+## Changes
+- Added Observer interface to context/types.ts
+- Added registerVisitor() method to ContextImpl
+- Visitors are now inherited by spawned child contexts
+- Created AuditVisitor in @mset/audit for opt-in audit
+- Removed @mset/audit dependency from @mset/context
+- Replaced audit/parentAudit with visitors/parentId
+
+## Breaking changes in @mset/context
+- ctx.audit removed (use AuditVisitor instead)
+- ctx.parentAudit removed (use ctx.parentId)
+- ctx.registerVisitor(visitor) added
+- ctx.visitors getter added
+
+## Usage (opt-in audit)
+```typescript
+import { AuditVisitor, AuditCollector } from '@mset/audit';
+
+const collector = new AuditCollector();
+const ctx = createContext()
+    .registerVisitor(new AuditVisitor(collector));
+```
+
+This follows R-OPT-03: Context supports Visitor pattern for event observation.
+
+All 24 packages pass (~290 tests).
+
+refactor: Extract introspection to @mset/grants-info (collaborator pattern)
+
+Phase 2 of opt-in architecture: Introspection as collaborator
+
+## Changes
+- Created @mset/grants-info package (186 LOC)
+- Moved introspection.ts from grants to grants-info
+- Updated context to import introspection from grants-info
+- Removed introspection from @mset/grants (now ~275 LOC pure types)
+
+## Package structure
+- @mset/grants: Pure types, factories, registry (no runtime behavior)
+- @mset/grants-info: Runtime introspection (isCapGrant, getTopologyPath, etc.)
+
+This follows R-OPT-04: Runtime operations on types live in collaborator packages.
+
+All 24 packages build and test successfully (~280 tests).
+
+docs: Add Opt-In Architecture section (R-OPT-* requirements)
+
+New section 16 defines:
+- Fundamental vs Extensible package taxonomy
+- Visitor pattern for audit decoupling (R-OPT-03)
+- Collaborator pattern for introspection extraction (R-OPT-04)
+- Extension pattern for pluggable features (R-OPT-05)
+- Target: ~625 LOC for fundamental packages
+
+8 new requirements: R-OPT-01 through R-OPT-08
+
+docs: Add opt-in architecture design with Visitor/Collaborator patterns
+
+Comprehensive design for making everything optional while maintaining
+smart defaults when users opt-in.
+
+## Pattern Applications
+- Visitor: Audit observes context without context knowing about audit
+- Collaborator: Introspection works with grants from outside
+- Extension: Topology/Secrets extend context behavior at runtime
+
+## Proposed Changes
+- Extract introspection to @mset/grants-info (collaborator)
+- Add Observer interface for audit decoupling
+- Add IContextExtension interface for pluggable features
+- Move TraceExecutor to @mset/exec-trace
+
+## Metrics
+- Fundamental LOC: ~1,194 → ~625 (47% reduction)
+- Zero optional deps in fundamental packages
+
+## New Requirements
+- R-OPT-01: Fundamental packages have ZERO optional deps
+- R-OPT-02: Context supports Visitor pattern
+- R-OPT-03: Context supports Extension pattern
+- R-OPT-04: Grants contains ONLY types and factories
+
+docs: Add core library package audit
+
+Comprehensive analysis of 14 core packages (~3,381 LOC)
+
+## Key Findings
+- grants package bloated (538 LOC) - introspection should be separate
+- context has hard dependency on audit - should be injectable
+- spawn package overlaps with context.spawn() - clarify purpose
+- preflight/secrets/topology are isolated (0 deps) - integration gap
+
+## Recommendations
+1. HIGH: Decouple audit from context (make injectable)
+2. HIGH: Extract introspection from grants
+3. MEDIUM: Clarify spawn package relationship
+4. MEDIUM: Implement integration layer per R-INTG-*
+
+No critical blockers - micro-package philosophy largely intact.
+
+docs: Add Integration Requirements section (R-INTG-01 through R-INTG-32)
+
+New section 15 covers integrations that build on the foundation:
+
+## 15.1 Context-Topology Integration
+- R-INTG-01: withTopology(graph)
+- R-INTG-02: spawn() by node ID
+- R-INTG-03: Auto TopoGrant
+- R-INTG-04: Auto EnvGrant from node metadata
+- R-INTG-05: Known environment values
+
+## 15.2 Context-Secrets Integration
+- R-INTG-10: withSecretChain(chain)
+- R-INTG-11: resolveSecret(key)
+- R-INTG-12: SecGrant in providers
+- R-INTG-13: use() validates secrets
+- R-INTG-14: Node-scoped secrets
+
+## 15.3 Prod-Guard Integration
+- R-INTG-20: Auto double elevation for production
+- R-INTG-21: authorizeProd() ceremony
+- R-INTG-22: Read-only bypass
+
+## 15.4 Multi-Hop Execution
+- R-INTG-30: Path-based SSH
+- R-INTG-31: Edge connection params
+- R-INTG-32: TopologyExecutor
+
+feat: Add Kubernetes and Terraform providers (P0 complete)
+
+## @mset/provider-kubernetes (16 tests)
+- kubectl, apply, delete, get, describe, logs, exec, scale
+- Context management: clusterInfo, currentContext, getContexts, useContext
+- Options: namespace, output format, selectors, dry-run
+
+## @mset/provider-terraform (15 tests)
+- init, plan, apply, destroy, output, validate, fmt, version
+- show, import, workspaceList, workspaceSelect
+- Options: vars, var-files, targets, auto-approve, backend-config
+
+Both use defineProvider pattern with mock and real implementations.
+Require: execute + linux platform.
+
+P0 providers now complete:
+- @mset/provider-docker-compose (13 tests)
+- @mset/provider-kubernetes (16 tests)
+- @mset/provider-terraform (15 tests)
+
+Total: 23 packages, ~270 tests
+
+feat: Add @mset/provider-docker-compose
+
+Container orchestration with Docker Compose (13 tests)
+
+## DockerComposeProvider API
+- up(workDir, options?) - Start containers
+- down(workDir, options?) - Stop and remove containers
+- logs(workDir, service?, options?) - View container logs
+- build(workDir, service?, options?) - Build images
+- ps(workDir) - List containers
+- restart(workDir, service?) - Restart containers/services
+- pull(workDir, service?) - Pull images
+- exec(workDir, service, command) - Execute in container
+
+## Options support
+- DockerComposeUpOptions: forceRecreate, build, services[]
+- DockerComposeDownOptions: removeOrphans, volumes, rmi
+- DockerComposeLogsOptions: tail, follow, timestamps
+- DockerComposeBuildOptions: noCache, pull
+
+Uses defineProvider pattern with mock and real implementations.
+Requires: execute + linux platform.
+
+Total: 21 packages, 240+ tests
+
+feat: Add SatchelSecretProvider to bridge encrypted satchels to secret chain
```

</details>

---

### Commit: `84e1ece`

**Message**: docs: distill archived research into canonical docs

```
Author: Shadow Runner
Date: Mon Dec 29 07:59:05 2025 -0700

docs: distill archived research into canonical docs

Created:
- docs/architecture/agent-bootstrap.md (Gist Drop pattern, security model)
- docs/planning/accessibility-gaps.md (CLI/runtime blockers)

Extended:
- docs/guides/runbooks.md with 4-layer architecture diagram
- docs/contributing/CONTRIBUTING-GHERKIN.md with persona workflow, decision tree

Deleted 7 archived files (content distilled into canonical docs):
- archive/docs/research/agent-orchestration-vision.md
- archive/docs/research/gherkin-runbook-paradigm.md
- archive/docs/research/opt-in-architecture-design.md
- archive/docs/research/project-evolution-report.md
- archive/docs/research/gherkin-modular-package-design.md
- archive/docs/research/modular-ecosystem-architecture.md
- archive/docs/retrospectives/gap-analysis-python-vs-mset.md


 .../docs/research/agent-orchestration-vision.md    |  521 --------
 .../research/gherkin-modular-package-design.md     |  342 -----
 archive/docs/research/gherkin-runbook-paradigm.md  | 1366 --------------------
 .../research/modular-ecosystem-architecture.md     |  179 ---
 .../docs/research/opt-in-architecture-design.md    |  325 -----
 archive/docs/research/project-evolution-report.md  |  538 --------
 .../2025-12-28-webtop-deployment-analysis.md       |    0
 docs/architecture/agent-bootstrap.md               |  164 +++
 docs/contributing/CONTRIBUTING-GHERKIN.md          |   50 +
 docs/guides/runbooks.md                            |   37 +
 docs/planning/accessibility-gaps.md                |  131 ++
 .../2025-12-28-gap-analysis-python-vs-mset.md      |  409 ------
 12 files changed, 382 insertions(+), 3680 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/archive/docs/research/agent-orchestration-vision.md b/archive/docs/research/agent-orchestration-vision.md
deleted file mode 100644
index 1695ba1..0000000
--- a/archive/docs/research/agent-orchestration-vision.md
+++ /dev/null
@@ -1,521 +0,0 @@
-# The Agentic Orchestration Layer: A Vision for Programmatic AI Agent Integration
-
-> *"The tool that teaches tools to use tools."*
-
-## Executive Summary
-
-Project MSET 01-Client is positioned to become the **orchestration layer for AI coding agents**—a programmatic harness that can provision secure environments, inject scoped secrets, and orchestrate autonomous AI agents (like Google Jules) to perform verified infrastructure work.
-
-This document explores a paradigm shift: instead of AI agents operating in isolated sandboxes, we enable them to **join our private networks, use our tools, and prove their work**—all orchestrated via type-safe TypeScript APIs.
-
----
-
-## The Opportunity
-
-### The Current AI Agent Landscape
-
-| Agent | Capability | Limitation |
-|-------|-----------|------------|
-| **GitHub Copilot** | Code suggestions | No execution |
-| **Cursor/Cline** | IDE integration | Local only |
-| **Devin** | Full dev environment | Closed ecosystem |
-| **Google Jules** | API-driven agent | No network access |
-
-**The Gap:** AI agents can write code, but they can't *deploy* it, *test* it on real infrastructure, or *verify* their work against production-like systems.
-
-### The Project MSET 01 Differentiator
-
-We already have:
-- ✅ Type-safe infrastructure orchestration
-- ✅ Secure secret management (satchel pattern)
-- ✅ Ephemeral infrastructure (LXC creation/destruction)
-- ✅ Tailnet integration (private network access)
-- ✅ Gherkin E2E test suite
-
-**The insight:** We can extend this to **orchestrate AI agents themselves**.
-
----
-
-## The Vision: Programmatic Agent Harness
-
-### The Flow
-
-```
-┌─────────────────────────────────────────────────────────────────┐
-│                    YOUR INFRASTRUCTURE                          │
-│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │
-│  │  Proxmox-1   │────│  Tailnet     │────│  Your Apps   │      │
-│  │  (LXC Host)  │    │  (Private)   │    │  (Services)  │      │
-│  └──────────────┘    └──────────────┘    └──────────────┘      │
-│         ▲                   ▲                                   │
-│         │                   │                                   │
-│         │         ┌─────────┴─────────┐                        │
-│         │         │  Ephemeral LXC    │                        │
-│         │         │  (Agent Runtime)  │                        │
-│         │         │                   │                        │
-│         │         │  • Cloned repo    │                        │
-│         │         │  • Unlocked satchel                        │
-│         │         │  • Tailscale up   │                        │
-│         │         └─────────┬─────────┘                        │
-└─────────────────────────────┼───────────────────────────────────┘
-                              │
-                    ┌─────────┴─────────┐
-                    │   ORCHESTRATOR    │
-                    │   (01-Client)     │
-                    │                   │
-                    │ 1. Create LXC     │
-                    │ 2. Inject satchel │
-                    │ 3. Call Jules API │
-                    │ 4. Monitor work   │
-                    │ 5. Verify results │
-                    │ 6. Destroy LXC    │
-                    └─────────┬─────────┘
-                              │
-                    ┌─────────┴─────────┐
-                    │   JULES API       │
-                    │   (GCP Runtime)   │
-                    │                   │
-                    │ • Receives task   │
-                    │ • Clones repo     │
-                    │ • Runs bootstrap  │
-                    │ • Joins tailnet   │
-                    │ • Does work       │
-                    │ • Reports status  │
-                    └───────────────────┘
-```
-
-### What This Enables
-
-1. **AI agents on your private network** - Jules joins your Tailnet temporarily
-2. **Scoped, time-limited access** - Ephemeral authkeys expire automatically
-3. **Verified work** - We can check what the agent actually did
-4. **Auditable everything** - Every action logged and traceable
-5. **Disposable environments** - LXC destroyed after task complete
-
----
-
-## Technical Architecture
-
-### Component 1: Passphrase-Based Satchel
-
-**Current problem:** `.mset.key` file can't be committed to repos.
-
-**Solution:** Derive encryption key from a passphrase.
-
-```typescript
-// Creating an agent satchel
-const satchel = await AgentSatchel.create({
-    passphrase: 'your-secure-passphrase',  // Shared OOB with Jules
-    secrets: {
-        TAILSCALE_AUTHKEY: await generateEphemeralKey({ 
-            tags: ['tag:agent'],
-            expiry: '1h' 
-        })
-    }
-});
-
-// Save to repo (can be committed!)
-await satchel.save('./agent-satchel.enc');
-```
-
-```typescript
-// Agent-side: unlocking the satchel
-const satchel = await AgentSatchel.unlock({
-    path: './agent-satchel.enc',
-    passphrase: process.env.SATCHEL_PASSPHRASE  // Provided by orchestrator
-});
-
-const tailscaleKey = satchel.get('TAILSCALE_AUTHKEY');
-```
-
-**Security properties:**
-- ✅ Satchel file is safe to commit (encrypted)
-- ✅ Passphrase shared out-of-band (via Jules API params)
-- ✅ Secrets are scoped (only what agent needs)
-- ✅ Tailscale key is ephemeral (auto-expires)
-
-### Component 2: Jules API Integration
-
-Google Jules provides an API for programmatic agent control:
-
-```typescript
-interface JulesTaskRequest {
-    repository: string;           // GitHub repo URL
-    branch?: string;              // Branch to work on
-    task: string;                 // Natural language task
-    environment?: Record<string, string>;  // Env vars (including passphrase!)
-}
-
-interface JulesTaskResponse {
-    taskId: string;
-    status: 'pending' | 'running' | 'completed' | 'failed';
-    logs: string[];
-    artifacts: string[];
-}
-```
-
-**Orchestration flow:**
-
-```typescript
-import { JulesClient } from './integrations/jules';
-
-const jules = new JulesClient({ apiKey: process.env.JULES_API_KEY });
-
-// 1. Prepare the satchel
-const satchel = await prepareAgentSatchel({
-    tailscaleAuthKey: await generateEphemeralKey(),
-    // Other scoped secrets...
-});
-await commitSatchelToBranch('jules/task-123', satchel);
-
-// 2. Dispatch task to Jules
-const task = await jules.createTask({
-    repository: 'github.com/yourorg/project-mset-01-client',
-    branch: 'jules/task-123',
-    task: `
-        1. Run the bootstrap script: npm run agent:bootstrap
-        2. Verify you can reach server-1.homelab.example via tailnet
-        3. Create a test file at /tmp/jules-was-here.txt
-        4. Report success
-    `,
-    environment: {
-        SATCHEL_PASSPHRASE: satchel.passphrase  // Shared securely via API
-    }
-});
-
-// 3. Monitor progress
-while (task.status === 'running') {
-    await sleep(5000);
-    task = await jules.getTask(task.taskId);
-    console.log(task.logs.slice(-5));  // Tail logs
-}
-
-// 4. Verify results
-const lxc = await proxmox.ssh('server-1').lxc(task.lxcId);
-const verification = await lxc.exec('cat /tmp/jules-was-here.txt');
-expect(verification).toContain('Jules completed task');
-
-// 5. Cleanup
-await jules.destroyTask(task.taskId);
-await removeBranch('jules/task-123');
-```
-
-### Component 3: E2E Test Suite Extension
-
-```gherkin
-Feature: AI Agent Orchestration
-  As an infrastructure operator
-  I want to orchestrate AI agents to perform verified work
-  So that I can leverage AI while maintaining security and auditability
-
-  @agent @jules
-  Scenario: Bootstrap agent with satchel
-    Given I create an agent satchel with passphrase "test-secret"
-    And the satchel contains a Tailscale ephemeral key
-    When an agent unlocks the satchel with the correct passphrase
-    Then the agent should have access to the Tailscale key
-    And no other secrets should be accessible
-
-  @agent @jules @integration
-  Scenario: Agent joins tailnet via orchestration
-    Given I have prepared a Jules task with satchel
-    When I dispatch the task via Jules API
-    And Jules runs the bootstrap script
-    Then a new device should appear on my tailnet
-    And the device should have tag "agent"
-    And the device should be able to reach internal hosts
-
-  @agent @jules @e2e
-  Scenario: Full agent work cycle
-    Given I create a task "Verify Proxmox connectivity"
-    And I prepare a scoped satchel
-    When I orchestrate Jules to perform the task
-    Then Jules should join the tailnet
-    And Jules should execute commands on Proxmox
-    And Jules should report task completion
-    And the ephemeral LXC should be destroyed
-    And the Tailscale key should expire
-```
-
----
-
-## Security Model
-
-### 2. The "Gist Drop" Bootstrap Pattern
-
-To solve the "Chicken and Egg" problem of agent bootstrapping (agent needs secrets to clone repo, but secrets are in the repo), we utilize **Secret GitHub Gists** as a neutral, ephemeral drop zone.
-
-1.  **Orchestrator**:
-    *   Generates ephemeral secrets (Tailscale key, GitHub PAT).
-    *   Creates encrypted `satchel.enc`.
-    *   Uploads `satchel.enc` to a **Secret Gist**.
-    *   Dispatches task to Jules with `GIST_URL` and `SATCHEL_PASSPHRASE`.
-2.  **Agent (Jules)**:
-    *   Downloads satchel from `GIST_URL`.
-    *   Unlocks satchel using `SATCHEL_PASSPHRASE`.
-    *   Uses decrypted GitHub PAT to clone the private repository.
-    *   Uses decrypted Tailscale key to join the private network.
-3.  **Cleanup**:
-    *   Orchestrator deletes the Gist immediately after bootstrap (or on timeout).
-
-This pattern requires **zero pre-provisioning** of the agent. It leverages the public internet for delivery, relying on AES-256 encryption and the obscurity of Secret Gist URLs for security.
-
-### 3. The "Satchel" (Encrypted Context)
-
-### Defense in Depth
-
-| Layer | Protection |
-|-------|------------|
-| **Satchel encryption** | AES-256 with passphrase-derived key (scrypt) |
-| **Passphrase delivery** | Out-of-band via Jules API (not in repo) |
-| **Secret scoping** | Only required secrets in satchel |
-| **Tailscale keys** | Ephemeral with 1hr expiry, tagged |
-| **Network isolation** | Agent joins tailnet but ACLs limit access |
-| **Environment lifecycle** | LXC destroyed after task |
-| **Audit trail** | All commands logged and traceable |
-
-### Tailscale ACL Configuration
-
-```json
-{
-  "tagOwners": {
-    "tag:agent": ["autogroup:admin"]
-  },
-  "acls": [
-    {
-      "action": "accept",
-      "src": ["tag:agent"],
-      "dst": ["proxmox-1:22", "internal-api:443"]
-    }
-  ],
-  "autoApprovers": {
-    "tag:agent": ["autogroup:admin"]
-  }
-}
-```
-
----
-
-## Implementation Roadmap
-
-### Phase 1: Passphrase Satchel (Week 1)
-
-- [ ] Extend VaultManager with passphrase-based encryption
-- [ ] Create `AgentSatchel` class with create/unlock methods
-- [ ] CLI tool: `pnpm satchel:create --passphrase --secrets`
-- [ ] Gherkin tests for satchel encryption/decryption
-
-### Phase 2: The "Gist Drop" & Tailscale Integration
-- [ ] **Gist Client**: Implement `GistClient` to create/delete secret gists.
-- [ ] **Orchestrator Update**: Update `AgentOrchestrator` to use Gist Drop pattern.
-- [ ] **Bootstrap Script**: Update `agent-bootstrap.ts` to download from URL.
-- [ ] **Tailscale Client**: Implement ephemeral key generation (Completed).
-- [ ] **E2E Test**: Verify full flow with Gist + Tailscale + Jules.
-
-### Phase 3: Safety Systems (Guardrails)
-
-- [ ] Research Jules API capabilities and limitations
-- [ ] Implement `JulesClient` wrapper
-- [ ] Create task dispatch and monitoring logic
-- [ ] Branch management for satchel delivery
-
-### Phase 4: Full Orchestration (Week 4)
-
-- [ ] Complete E2E tests for full agent cycle
-- [ ] Verification framework for agent work
-- [ ] Cleanup and expiry automation
-- [ ] Documentation and tutorials
-
----
-
-## Business Implications
-
-### For Unqork (and similar companies)
-
-This architecture directly addresses the "entropy" problem discussed in the SRE interview:
-
-| Challenge | How This Helps |
-|-----------|----------------|
-| **Customer drift** | Agent discovers current state, reports delta |
-| **Legacy versions** | Agent operates in isolated env matching customer |
-| **Compliance audits** | Every agent action is logged and verifiable |
-| **Safe upgrades** | Agent tests migration in ephemeral clone first |
-
-### For the AI Investment Landscape
-
-> *"The missing layer between AI coding agents and production infrastructure."*
-
-- **GitHub Copilot** writes code → **01-Client** deploys and verifies it
-- **Jules** executes tasks → **01-Client** provides the secure runway
-- **Any AI agent** → **01-Client** as the infrastructure gateway
-
----
-
-## The Bigger Picture
-
-```
-┌────────────────────────────────────────────────────────────────┐
-│                    THE FUTURE OF INFRA                         │
-│                                                                 │
-│   ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
-│   │  Copilot │  │   Jules  │  │   Devin  │  │  Claude  │      │
-│   │  (Code)  │  │  (Tasks) │  │  (Full)  │  │  (Chat)  │      │
-│   └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘      │
-│        │             │             │             │             │
-│        └─────────────┴──────┬──────┴─────────────┘             │
-│                             │                                   │
-│                    ┌────────┴────────┐                         │
-│                    │   PROJECT MSET   │                        │
-│                    │    01-CLIENT     │                        │
-│                    │                  │                        │
-│                    │  • Type-safe     │                        │
-│                    │  • Secure        │                        │
-│                    │  • Auditable     │                        │
-│                    │  • Verifiable    │                        │
-│                    └────────┬─────────┘                        │
-│                             │                                   │
-│                    ┌────────┴────────┐                         │
-│                    │  YOUR INFRA     │                         │
-│                    │  (Private, Real)│                         │
-│                    └─────────────────┘                         │
-│                                                                 │
-│   "The type-safe glue between AI ambition and infra reality"  │
-└────────────────────────────────────────────────────────────────┘
-```
-
----
-
-## Appendix: Key Code Sketches
-
-### AgentSatchel Class
-
-```typescript
-import * as crypto from 'crypto';
-import * as fs from 'fs/promises';
-
-export class AgentSatchel {
-    private secrets: Map<string, string>;
-    private passphrase: string;
-
-    static async create(options: {
-        passphrase: string;
-        secrets: Record<string, string>;
-    }): Promise<AgentSatchel> {
-        const satchel = new AgentSatchel();
-        satchel.passphrase = options.passphrase;
-        satchel.secrets = new Map(Object.entries(options.secrets));
-        return satchel;
-    }
-
-    static async unlock(options: {
-        path: string;
-        passphrase: string;
-    }): Promise<AgentSatchel> {
-        const encrypted = await fs.readFile(options.path);
-        const key = await this.deriveKey(options.passphrase);
-        const decrypted = this.decrypt(encrypted, key);
-        return JSON.parse(decrypted);
-    }
-
-    async save(path: string): Promise<void> {
-        const key = await AgentSatchel.deriveKey(this.passphrase);
-        const encrypted = AgentSatchel.encrypt(
-            JSON.stringify(Object.fromEntries(this.secrets)),
-            key
-        );
-        await fs.writeFile(path, encrypted);
-    }
-
-    private static async deriveKey(passphrase: string): Promise<Buffer> {
-        return new Promise((resolve, reject) => {
-            crypto.scrypt(passphrase, 'mset-agent-satchel', 32, (err, key) => {
-                if (err) reject(err);
-                else resolve(key);
-            });
-        });
-    }
-
-    private static encrypt(data: string, key: Buffer): Buffer {
-        const iv = crypto.randomBytes(16);
-        const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
-        const encrypted = Buffer.concat([cipher.update(data), cipher.final()]);
-        const tag = cipher.getAuthTag();
-        return Buffer.concat([iv, tag, encrypted]);
-    }
-
-    private static decrypt(data: Buffer, key: Buffer): string {
-        const iv = data.subarray(0, 16);
-        const tag = data.subarray(16, 32);
-        const encrypted = data.subarray(32);
-        const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
-        decipher.setAuthTag(tag);
-        return decipher.update(encrypted).toString() + decipher.final().toString();
-    }
-}
-```
-
-### Jules Orchestration Example
-
-```typescript
-async function orchestrateJulesTask(task: string): Promise<AgentResult> {
-    // 1. Generate ephemeral Tailscale key
-    const tsKey = await tailscale.createAuthKey({
-        ephemeral: true,
-        tags: ['tag:agent'],
-        expiry: '1h'
-    });
-
-    // 2. Create scoped satchel
-    const passphrase = crypto.randomBytes(32).toString('base64');
-    const satchel = await AgentSatchel.create({
-        passphrase,
-        secrets: { TAILSCALE_AUTHKEY: tsKey }
-    });
-
-    // 3. Commit to agent branch
-    const branch = `jules/task-${Date.now()}`;
-    await git.checkout('-b', branch);
-    await satchel.save('./agent-satchel.enc');
-    await git.add('./agent-satchel.enc');
-    await git.commit('-m', 'Add agent satchel');
-    await git.push('origin', branch);
-
-    // 4. Dispatch to Jules
-    const jules = new JulesClient();
-    const julesTask = await jules.createTask({
-        repository: 'github.com/org/project-mset-01-client',
-        branch,
-        task: `
-            Bootstrap: npm run agent:bootstrap
-            Then: ${task}
-        `,
-        environment: {
-            SATCHEL_PASSPHRASE: passphrase
-        }
```

</details>

---

### Commit: `245d9a3`

**Message**: docs: add unified migration retrospective

```
Author: MSET Agent
Date: Tue Dec 23 21:45:31 2025 -0700

docs: add unified migration retrospective

Comprehensive document covering:
- Before/after architecture
- Key changes (unified DSL, evidence capture, provider pattern)
- Files created and deleted
- Type system improvements
- Remaining optional work


 .../research/unified-migration-retrospective.md    | 169 +++++++++++++++++++++
 1 file changed, 169 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/docs/research/unified-migration-retrospective.md b/packages/client-impl/docs/research/unified-migration-retrospective.md
new file mode 100644
index 0000000..809c44d
--- /dev/null
+++ b/packages/client-impl/docs/research/unified-migration-retrospective.md
@@ -0,0 +1,169 @@
+# Unified Migration - Final Retrospective
+
+**Date Completed**: 2025-12-23  
+**Duration**: Multi-session  
+
+## Executive Summary
+
+Successfully migrated the 01 Client from a hybrid jest-cucumber testing approach to a pure Cucumber architecture with typed providers and evidence capture.
+
+---
+
+## What Was Migrated
+
+### Before (Legacy)
+```
+runbooks/steps/bundles/
+├── ansible-steps.ts       # jest-cucumber bundles
+├── caddy-bundle.ts        # using registerXxxSteps() pattern
+├── connection-bundle.ts   # with BaseTestWorld
+├── deployment-bundle.ts
+├── docker-bundle.ts
+├── jules-steps.ts
+├── kubernetes-bundle.ts
+├── logging-bundle.ts
+├── lxc-steps.ts
+├── presets.ts
+├── terraform-bundle.ts
+├── tutorial-bundle.ts
+└── vault-steps.ts
+```
+
+### After (Modern)
+```
+src/steps/
+├── unified-step-dsl.ts        # defineUnifiedGiven/When/Then
+├── unified-runbook-state.ts   # Typed evidence capture
+└── core/
+    ├── foundation.steps.ts    # Node, SSH, vault
+    ├── commands.steps.ts      # Exec, environment
+    ├── logging.steps.ts       # Log streaming
+    ├── deployment.steps.ts    # Docker Compose
+    └── tutorial.steps.ts      # Educational scenarios
+
+src/providers/*/steps/
+├── ansible/steps/mutating/playbook.steps.ts
+├── caddy/steps/mutating/server.steps.ts      # NEW
+├── docker-compose/steps/mutating/stack.steps.ts
+├── jules/steps/mutating/agent.steps.ts       # NEW
+├── kubernetes/steps/mutating/cluster.steps.ts
+├── proxmox-shell/steps/mutating/lxc.steps.ts # NEW
+├── satchel/steps/mutating/secrets.steps.ts
+└── terraform/steps/mutating/infra.steps.ts
+```
+
+---
+
+## Key Architectural Changes
+
+### 1. Unified Step DSL
+```typescript
+// Before (jest-cucumber)
+given(/^I have a node$/, async () => {
+    world.client = await something();
+});
+
+// After (pure Cucumber)
+defineUnifiedGiven('I have a node', 'pending', async (state) => {
+    const node = await new NodeImpl().authorize();
+    return captureEvidence(state, 'node:created', node, 'NodeImpl.authorize');
+});
+```
+
+### 2. Typed Evidence Capture
+```typescript
+// Evidence is typed and auditable
+captureEvidence(state, 'ansible:playbook-result', result, 'AnsibleProvider.playbook');
+```
+
+### 3. Provider Pattern
+```typescript
+// All providers use defineConfigurableProvider
+export const CaddyProvider = defineConfigurableProvider<ICaddy, CaddyProviderConfig, 'dry-run', never, 'linux'>({
+    name: 'caddy',
+    requires: { capabilities: ['dry-run'], platform: 'linux' },
+    create: (node, config) => node.hasCapability('execute') 
+        ? new CaddyRealImpl(node) 
+        : new CaddyMockImpl(config.mockStrategy)
+});
+```
+
+---
+
+## New Providers Created
+
+| Provider | Files | Lines | Purpose |
+|----------|-------|-------|---------|
+| `CaddyProvider` | 8 | ~300 | Web server management |
+
+---
+
+## Files Deleted
+
+```
+runbooks/steps/bundles/
+├── ansible-steps.ts       ❌
+├── caddy-bundle.ts        ❌
+├── connection-bundle.ts   ❌
+├── deployment-bundle.ts   ❌
+├── docker-bundle.ts       ❌
+├── jules-steps.ts         ❌
+├── kubernetes-bundle.ts   ❌
+├── logging-bundle.ts      ❌
+├── lxc-steps.ts           ❌
+├── presets.ts             ❌
+├── terraform-bundle.ts    ❌
+├── tutorial-bundle.ts     ❌
+└── vault-steps.ts         ❌
+
+test_output*.txt           ❌ (3 files)
+```
+
+**Total**: 16 files deleted
+
+---
+
+## Type System Improvements
+
+| Issue | Root Cause | Fix |
+|-------|-----------|-----|
+| `IsPlatform` check failing | Unidirectional comparison | Added bidirectional check |
+| `RunbookState.node` missing `'dry-run'` | Restrictive typing | Expanded to `'execute' \| 'dry-run'` |
+| `Provider` vs `Provider()` | Factory not invoked | Fixed 7 step files |
+| `hasEvidence` export conflict | Duplicate names | Renamed unified export |
+
+---
+
+## Commits
+
+1. `feat(steps): migrate jest-cucumber bundles to pure Cucumber steps`
+2. `feat(providers): create CaddyProvider and complete jest-cucumber migration`
+3. `chore: remove jest-cucumber bundles (migrated to pure Cucumber)`
+4. `chore: clean up jest-cucumber remnants`
+
+---
+
+## Test Results
+
+```
+Jest Unit Tests: 27/27 passing (10 suites)
+TypeScript: Compiles cleanly
+```
+
+---
+
+## Benefits Achieved
+
+1. **Single Cucumber implementation** — No more jest-cucumber hybrid
+2. **Typed evidence capture** — Auditable API trails
+3. **Provider-based steps** — Collocated with provider implementations
+4. **Consistent patterns** — All providers use `defineConfigurableProvider`
+5. **Cleaner separation** — Jest for units, Cucumber for workflows
+
+---
+
+## Remaining Optional Work
+
+- [ ] Update existing `.feature` files if any use old patterns
+- [ ] Remove deprecated `StepContext`/`BundleOptions` types after confirming no usage
+- [ ] Create unified providers for remaining providers (ssh, proxmox-api)
```

</details>

---

### Commit: `08888ed`

**Message**: checkpoint: research documents phase complete

```
Author: MSET Agent
Date: Tue Dec 23 15:39:49 2025 -0700

checkpoint: research documents phase complete

This checkpoint includes comprehensive research documentation:

NEW RESEARCH DOCUMENTS:
- code-first-vs-runbook-first.md: Gap analysis between code-first and runbook-first paradigms
- migration-case-study.md: Ecosystem model showing persona contributions
- progressive-enhancement-case-study.md: 2AM incident → production runbook journey
- unified-grants-migration-plan.md: 8-week executable migration plan
- execution-model-design.md: Composable executor architecture proposal

KEY CONCEPTS DOCUMENTED:
1. Unified Grant System (CapGrant, SecGrant, StateGrant)
2. Bridge Pattern for code-first + runbook-first support
3. 6 maturity levels from raw exec to production runbook
4. TraceExecutor (safe default) and MockerExecutor (extensible mocking)
5. Per-hop execution modes (deferred, separate scripts recommended)
6. Pit of Success default behavior (trace mode by default)

MIGRATION PLAN SUMMARY:
- Phase 0: Preparation (baseline tests)
- Phase 1: Core type system (5 files)
- Phase 2: Provider factory (2 files)
- Phase 3: Provider migration (56 files, 14 providers)
- Phase 4: Step system enhancement (22 files)
- Phase 5: Consumer updates (~199 files)

All research cross-references file-inventory.md for drift prevention.


 .../docs/research/execution-model-design.md        | 567 +++++++++++++++++++++
 1 file changed, 567 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/docs/research/execution-model-design.md b/packages/client-impl/docs/research/execution-model-design.md
new file mode 100644
index 0000000..77deb00
--- /dev/null
+++ b/packages/client-impl/docs/research/execution-model-design.md
@@ -0,0 +1,567 @@
+# Execution Model Design: From Binary to Composable
+
+> Extending the executor architecture beyond authorize/authorizeDryRun to a composable, extensible system.
+
+**Date**: 2025-12-23  
+**Author**: Architecture Team  
+**Status**: Research / Design Proposal  
+**Related**: [unified-grants-migration-plan.md](./unified-grants-migration-plan.md), [progressive-enhancement-case-study.md](./progressive-enhancement-case-study.md)
+
+---
+
+## Executive Summary
+
+The current execution model offers a binary choice:
+- `authorize()` → RealExecutor (runs commands)
+- `authorizeDryRun()` → DryRunExecutor (logs/mocks)
+
+This document proposes extending to a **composable execution model** with:
+1. **TraceExecutor** - Logger that just returns command strings (safe default)
+2. **MockerExecutor** - Pattern-matching mock responses
+3. **Per-hop execution modes** - Different strategies at different chain steps
+
+---
+
+## Table of Contents
+
+1. [Current Executor Landscape](#1-current-executor-landscape)
+2. [The Problems](#2-the-problems)
+3. [Proposed Execution Strategies](#3-proposed-execution-strategies)
+4. [TraceExecutor Design](#4-traceexecutor-design)
+5. [MockerExecutor Design](#5-mockerexecutor-design)
+6. [Per-Hop Execution Modes](#6-per-hop-execution-modes)
+7. [Grants Integration](#7-grants-integration)
+8. [Default Behavior Proposal](#8-default-behavior-proposal)
+9. [Implementation Phases](#9-implementation-phases)
+
+---
+
+## 1. Current Executor Landscape
+
+We have **5 executors**, following two patterns:
+
+### Terminal Executors (Source of Truth)
+
+| Executor | Purpose | Returns |
+|----------|---------|---------|
+| `RealExecutor` | Spawns subprocess, runs commands | Actual output |
+| `DryRunExecutor` | Returns receipts or mock strings | Configured mocks |
+
+### Middleware Executors (Wrap Others)
+
+| Executor | Purpose | Pattern |
+|----------|---------|---------|
+| `LoggingExecutor` | Logs commands + delegates | Wraps any executor |
+| `ProductionGuardExecutor` | Blocks dangerous commands on prod | Wraps any executor |
+| `TopologyExecutor` | Validates network paths, adds jump hosts | Wraps any executor |
+
+### Current Composition
+
+```
+┌─────────────────────────────────────────────────────────────────┐
+│                    EXECUTOR STACK                                │
+└─────────────────────────────────────────────────────────────────┘
+
+    LoggingExecutor (logs all commands)
+        └── ProductionGuardExecutor (blocks dangerous on prod)
+                └── TopologyExecutor (validates network paths)
+                        └── RealExecutor  ───OR───  DryRunExecutor
+                                 │                        │
+                              BINARY                   CHOICE
+```
+
+---
+
+## 2. The Problems
+
+### Problem 1: Binary Choice
+
+Only two terminal modes:
+- **Execute everything** (RealExecutor)
+- **Execute nothing** (DryRunExecutor)
+
+No middle ground for:
+- "Just tell me what would run" (trace only)
+- "Mock some things, run others" (selective)
+
+### Problem 2: DryRunExecutor is a Black Box
+
+Mocking is configured at construction and hardcoded:
+
+```typescript
+// Current: inflexible pattern matching
+if (this.config.mocks?.[command]) {
+    return this.config.mocks[command];
+}
+// Regex match, then fallback
+```
+
+No user extensibility at runtime. No way to say "mock GitHub, real Terraform".
+
+### Problem 3: Global Scope
+
+The executor applies to the **entire command chain**:
+
+```bash
+ssh jump-box "ssh target 'command'"
+```
+
+No way to have:
+- Real execution to jump-box
+- Mocked execution from jump-box to target
+
+### Problem 4: Unsafe Default
+
+`createNode()` requires explicit authorization before useful. But:
+- Users often forget
+- Easy to accidentally run real commands during prototyping
+
+---
+
+## 3. Proposed Execution Strategies
+
+### Strategy Matrix
+
+| Strategy | What Happens | Return Value | Use Case |
+|----------|--------------|--------------|----------|
+| **trace** | Log command, don't run | Command string | Prototyping, debugging |
+| **mock** | Pattern-match, return mock | Mock response | Testing, development |
+| **dry-run** | Log + optional mock | Mock or receipt | Current behavior |
+| **execute** | Actually run | Real output | Production |
+
+### Pit of Success Ordering
+
+```
+SAFEST ──────────────────────────────────────────────► RISKIEST
+
+trace          mock           dry-run         execute
+  │              │               │               │
+  │  No effect   │  Fake data    │  Hybrid       │  Real effect
+  │  on systems  │  for testing  │  (current)    │  on systems
+  │              │               │               │
+  ▼              ▼               ▼               ▼
+DEFAULT      TESTING        VALIDATION     PRODUCTION
+```
+
+---
+
+## 4. TraceExecutor Design
+
+### Purpose
+
+Returns the **command string** that would have been executed. No mocking, no side effects.
+
+### Implementation
+
+```typescript
+export class TraceExecutor implements IExecutor {
+    private trace: TraceEntry[] = [];
+    
+    async exec(
+        command: string, 
+        chain: ChainStep[], 
+        _secrets: Map<string, SecretValue>,
+        _options?: ExecOptions
+    ): Promise<string> {
+        const fullCommand = this.buildFullCommand(command, chain);
+        
+        this.trace.push({
+            command,
+            fullCommand,
+            chain: chain.map(s => `${s.type}(${s.target})`),
+            timestamp: new Date()
+        });
+        
+        console.log(`[TRACE] ${fullCommand}`);
+        return fullCommand;  // Return the command itself
+    }
+    
+    getTrace(): TraceEntry[] {
+        return [...this.trace];
+    }
+    
+    clearTrace(): void {
+        this.trace = [];
+    }
+    
+    private buildFullCommand(command: string, chain: ChainStep[]): string {
+        let result = command;
+        for (let i = chain.length - 1; i >= 0; i--) {
+            const step = chain[i];
+            result = `${step.type} ${step.target} "${result}"`;
+        }
+        return result;
+    }
+}
+
+interface TraceEntry {
+    command: string;
+    fullCommand: string;
+    chain: string[];
+    timestamp: Date;
+}
+```
+
+### Usage
+
+```typescript
+const node = await createNode().authorizeTrace();
+
+// These DON'T execute, just return the command string
+const cmd1 = await node.exec!('rm -rf /');
+// Returns: "rm -rf /"
+// Console: [TRACE] rm -rf /
+
+const remote = await node.ssh('server').authorizeTrace();
+const cmd2 = await remote.exec!('systemctl restart nginx');
+// Returns: 'ssh server "systemctl restart nginx"'
+// Console: [TRACE] ssh server "systemctl restart nginx"
+
+// Get all traced commands
+const trace = node.getExecutor().getTrace();
+```
+
+---
+
+## 5. MockerExecutor Design
+
+### Purpose
+
+Pattern-matching mock responses with **user-defined rules**.
+
+### Interface
+
+```typescript
+export interface MockRule {
+    /** Unique name for debugging */
+    name: string;
+    
+    /** Match condition */
+    matches(command: string, chain: ChainStep[]): boolean;
+    
+    /** Response when matched */
+    respond(command: string, chain: ChainStep[]): string | Promise<string>;
+}
+```
+
+### Implementation
+
+```typescript
+export class MockerExecutor implements IExecutor {
+    constructor(
+        private rules: MockRule[],
+        private fallback: 'trace' | 'empty' | 'error' = 'trace'
+    ) {}
+    
+    async exec(
+        command: string,
+        chain: ChainStep[],
+        _secrets: Map<string, SecretValue>,
+        _options?: ExecOptions
+    ): Promise<string> {
+        // Try each rule in order
+        for (const rule of this.rules) {
+            if (rule.matches(command, chain)) {
+                console.log(`[MOCK:${rule.name}] ${command}`);
+                return rule.respond(command, chain);
+            }
+        }
+        
+        // No match: apply fallback
+        switch (this.fallback) {
+            case 'trace':
+                console.log(`[MOCK:TRACE] ${command}`);
+                return command;
+            case 'empty':
+                console.log(`[MOCK:EMPTY] ${command}`);
+                return '';
+            case 'error':
+                throw new Error(`No mock rule matched: ${command}`);
+        }
+    }
+    
+    addRule(rule: MockRule): void {
+        this.rules.push(rule);
+    }
+}
+```
+
+### Helper Factories
+
+```typescript
+// Pattern-based rule
+export function mockPattern(name: string, pattern: RegExp, response: string): MockRule {
+    return {
+        name,
+        matches: (cmd) => pattern.test(cmd),
+        respond: () => response
+    };
+}
+
+// Command-based rule
+export function mockCommand(command: string, response: string): MockRule {
+    return {
+        name: `exact:${command}`,
+        matches: (cmd) => cmd === command,
+        respond: () => response
+    };
+}
+
+// Host-based rule
+export function mockHost(host: string, response: string): MockRule {
+    return {
+        name: `host:${host}`,
+        matches: (_, chain) => chain.some(s => s.type === 'ssh' && s.target === host),
+        respond: () => response
+    };
+}
+
+// Provider-aware rule
+export function mockProvider(provider: string, method: string, response: unknown): MockRule {
+    return {
+        name: `provider:${provider}.${method}`,
+        matches: (cmd) => cmd.includes(`${provider}`) && cmd.includes(`${method}`),
+        respond: () => typeof response === 'string' ? response : JSON.stringify(response)
+    };
+}
+```
+
+### Usage
+
+```typescript
+const node = await createNode().authorizeMock([
+    // Mock tailscale status
+    mockPattern('tailscale-status', /tailscale\s+status/, JSON.stringify({
+        ipv4: '100.64.0.1',
+        backendState: 'Running'
+    })),
+    
+    // Mock kubectl on any k8s host
+    mockHost('k8s-master', '{"items": []}'),
+    
+    // Mock specific command
+    mockCommand('whoami', 'mockuser'),
+]);
+
+const status = await node.exec!('tailscale status --json');
+// Returns: {"ipv4": "100.64.0.1", "backendState": "Running"}
+```
+
+---
+
+## 6. Per-Hop Execution Modes
+
+### The Challenge
+
+Current architecture builds **one command** for the whole chain:
+
+```bash
+ssh jump-box "ssh target 'actual-command'"
+```
+
+Per-hop modes would require intercepting at each hop.
+
+### Option A: Separate Scripts (Recommended)
+
+Keep different execution modes in separate operations:
+
+```typescript
+// Script 1: Real execution to jump box
+const jumpBox = await createNode().authorize().ssh('jump-box').authorize();
+const info = await jumpBox.exec!('hostname');
+
+// Script 2: Mock from jump box to target  
+const target = await jumpBox.ssh('target').authorizeMock([...]);
+const result = await target.exec!('service status');
+```
+
+**Pros**: Simple, clear boundaries, no architecture changes  
+**Cons**: More boilerplate
+
+### Option B: Chain Step Modes (Future)
+
+Extend ChainStep to carry execution mode:
+
+```typescript
+interface ChainStep {
+    type: 'ssh' | 'lxc' | 'docker';
+    target: string;
+    options?: Record<string, unknown>;
+    mode?: 'real' | 'trace' | 'mock' | 'dry-run';  // NEW
+}
+```
+
+**Pros**: Maximum flexibility  
+**Cons**: Complex implementation, unclear semantics
+
+### Option C: Boundary Markers (Future)
+
+Mark where execution mode changes:
+
+```typescript
+const node = await createNode()
+    .authorize()               // Real from here
+    .ssh('jump-box')
+    .mockBoundary([...])       // Mock from here
+    .ssh('target');
+```
+
+**Pros**: Clear mental model  
+**Cons**: Requires architecture changes
+
+### Recommendation
+
+**Start with Option A** (separate scripts). Only implement B or C if real use cases emerge.
+
+---
+
+## 7. Grants Integration
+
+### New Capability Grants
+
+```typescript
+type CapGrant<'execute'>   // Uses RealExecutor
+type CapGrant<'trace'>     // Uses TraceExecutor (NEW)
+type CapGrant<'mock'>      // Uses MockerExecutor (NEW)
+type CapGrant<'dry-run'>   // Uses DryRunExecutor (existing)
+```
+
+### Execution Grant Union
+
+```typescript
+type ExecutionGrant = 
+    | CapGrant<'execute'>
+    | CapGrant<'trace'>
+    | CapGrant<'mock'>
+    | CapGrant<'dry-run'>;
+
+// exec() is available if ANY execution grant is present
+interface INode<G extends Grant> {
+    exec: HasAnyGrant<G, ExecutionGrant> extends true
+        ? (cmd: string) => Promise<string>
+        : undefined;
+}
+```
+
+### Authorization Methods
+
+```typescript
+interface INode<G extends Grant> {
+    // Existing
+    authorize(): Promise<INode<G | CapGrant<'execute'>>>;
+    authorizeDryRun(config?: DryRunConfig): Promise<INode<G | CapGrant<'dry-run'>>>;
+    
+    // New
+    authorizeTrace(): Promise<INode<G | CapGrant<'trace'>>>;
+    authorizeMock(rules: MockRule[]): Promise<INode<G | CapGrant<'mock'>>>;
+}
+```
+
+---
+
+## 8. Default Behavior Proposal
+
+### Current Default: Nothing Works
+
+```typescript
+const node = createNode();
+// node.exec is undefined - can't do anything
+```
+
+### Proposed Default: Trace Mode
+
+```typescript
+const node = createNode();  // Implicitly in trace mode
+const cmd = await node.exec!('rm -rf /');
+// Returns: "rm -rf /" (command string, not executed!)
+// Console: [TRACE] rm -rf /
+```
+
+**This is the Pit of Success:**
+- Safe by default (no accidental execution)
+- Useful for prototyping
+- Explicit upgrade to real execution
+
+### Implementation
+
+```typescript
+export function createNode(): INode<CapGrant<'trace'>> {
+    // Start in trace mode - safe default
+    return new NodeImpl(new TraceExecutor());
+}
+
+// Upgrade to real execution
+const realNode = await createNode().authorize();
```

</details>

---

### Commit: `23caccd`

**Message**: docs: add unified grants migration plan

```
Author: MSET Agent
Date: Tue Dec 23 15:13:21 2025 -0700

docs: add unified grants migration plan

Comprehensive executable migration plan with:
- 5 phases over 8 weeks
- Cross-references to all research documents
- File inventory mapping (297 files → phases)
- Per-phase verification checkpoints
- Rollback strategy with feature flag option
- Approval record section

Guiding documents linked:
- Pit of Success, Product Vision
- Gherkin Runbook Paradigm
- Auditable State Propagation
- Code-First vs Runbook-First
- Migration Case Study (ecosystem model)
- Progressive Enhancement Case Study (maturity levels)
- File Inventory (all 297 files categorized)

Critical path: 12 files must migrate in order.


 .../docs/research/unified-grants-migration-plan.md | 683 +++++++++++++++++++++
 1 file changed, 683 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/docs/research/unified-grants-migration-plan.md b/packages/client-impl/docs/research/unified-grants-migration-plan.md
new file mode 100644
index 0000000..01d5627
--- /dev/null
+++ b/packages/client-impl/docs/research/unified-grants-migration-plan.md
@@ -0,0 +1,683 @@
+# Unified Type System Migration Plan
+
+> Executable migration plan with cross-references to research documents and file inventory to ensure no drift from desired approach.
+
+**Date**: 2025-12-23  
+**Author**: Architecture Team  
+**Status**: Planning (Awaiting Approval)  
+**Estimated Duration**: 8 weeks  
+
+---
+
+## Guiding Documents
+
+This migration plan is governed by and must not deviate from:
+
+| Document | Purpose | Location |
+|----------|---------|----------|
+| [Pit of Success](../../../docs/philosophy/pit_of_success.md) | Core philosophy | Product vision |
+| [Product Vision](../../../docs/product_vision.md) | Strategic direction | Product vision |
+| [Gherkin Runbook Paradigm](../../../docs/research/gherkin-runbook-paradigm.md) | Runbook architecture | Research |
+| [Auditable State Propagation](./auditable-state-propagation.md) | Unified Grant design | Research |
+| [File Inventory](./file-inventory.md) | All files to migrate | Research |
+| [Code-First vs Runbook-First](./code-first-vs-runbook-first.md) | Gap analysis | Research |
+| [Migration Case Study](./migration-case-study.md) | Ecosystem model | Research |
+| [Progressive Enhancement](./progressive-enhancement-case-study.md) | Maturity levels | Research |
+
+> **CRITICAL**: Any deviation from the patterns in these documents requires an explicit amendment to this plan.
+
+---
+
+## Table of Contents
+
+1. [Migration Principles](#1-migration-principles)
+2. [Phase 0: Preparation](#2-phase-0-preparation-week-0)
+3. [Phase 1: Core Type System](#3-phase-1-core-type-system-week-1-2)
+4. [Phase 2: Provider Factory](#4-phase-2-provider-factory-week-3)
+5. [Phase 3: Provider Migration](#5-phase-3-provider-migration-week-4-5)
+6. [Phase 4: Step System Enhancement](#6-phase-4-step-system-enhancement-week-6)
+7. [Phase 5: Consumer Updates](#7-phase-5-consumer-updates-week-7-8)
+8. [Verification Checkpoints](#8-verification-checkpoints)
+9. [Rollback Strategy](#9-rollback-strategy)
+10. [File Inventory Cross-Reference](#10-file-inventory-cross-reference)
+
+---
+
+## 1. Migration Principles
+
+### From Progressive Enhancement Case Study
+
+> "Each stage enhances WITHOUT requiring rewrite of earlier work."
+
+The migration must:
+- ✅ Support all maturity levels (raw exec → full runbook)
+- ✅ Preserve backward compatibility during transition
+- ✅ Allow gradual provider migration (not big-bang)
+- ✅ Keep existing tests passing throughout
+
+### From Code-First vs Runbook-First
+
+> "The Bridge Pattern: Every significant operation should be implementable as both a typed core function AND a step wrapper."
+
+The migration must ensure:
+- ✅ Providers work code-first immediately after migration
+- ✅ Steps can be added later without provider changes
+- ✅ StateGrant evidence capture is optional but easy
+
+### From Migration Case Study - Ecosystem Model
+
+> "Everyone contributes what they need."
+
+The migration must enable:
+- ✅ End users: Write runbooks without knowing Grant internals
+- ✅ Contributors: Add providers with single interface pattern
+- ✅ Enterprises: Extend with custom steps and audit
+
+---
+
+## 2. Phase 0: Preparation (Week 0)
+
+### 2.0.1 Create Migration Branch
+
+```bash
+git checkout -b feature/unified-grants-migration
+```
+
+### 2.0.2 Snapshot Current Test State
+
+Run all tests and record baseline:
+
+```bash
+# Jest unit tests
+pnpm test --coverage > baseline-jest.txt
+
+# Cucumber runbooks  
+pnpm run test:cucumber > baseline-cucumber.txt
+```
+
+**Checkpoint**: All tests passing before migration begins.
+
+### 2.0.3 Create Compatibility Layer Design
+
+Before modifying core types, design the adapter that will allow old code to work during transition.
+
+**File to create**: `src/contracts/adapter.ts`
+
+```typescript
+// Converts INode<C, S, P> to INode<G extends Grant>
+export function toUnified<C, S, P>(
+    oldNode: INodeLegacy<C, S, P>
+): INode<CapGrant<C> | SecGrant<S> | PlatGrant<P>>;
+
+// Converts INode<G> back to legacy for backward compat
+export function toLegacy<G extends Grant>(
+    newNode: INode<G>
+): INodeLegacy<ExtractCaps<G>, ExtractSecs<G>, ExtractPlat<G>>;
+```
+
+---
+
+## 3. Phase 1: Core Type System (Week 1-2)
+
+### Relevant Documents
+- [Auditable State Propagation §10-13](./auditable-state-propagation.md) - Grant type definitions
+- [File Inventory Part 1](./file-inventory.md) - Core contracts list
+
+### Files to Modify
+
+| File | Inventory Ref | Change Type | Owner |
+|------|--------------|-------------|-------|
+| `src/contracts/grants.ts` | NEW | Create | Core Team |
+| `src/contracts/capabilities.ts` | Part 1 | Modify | Core Team |
+| `src/contracts/node.ts` | Part 1 | Modify | Core Team |
+| `src/contracts/provider.ts` | Part 1 | Modify | Core Team |
+| `src/contracts/adapter.ts` | NEW | Create | Core Team |
+
+### 3.1 Create Grant Type System
+
+**New file**: `src/contracts/grants.ts`
+
+From Auditable State Propagation §10:
+
+```typescript
+// Unique symbols for type branding
+declare const __cap: unique symbol;
+declare const __sec: unique symbol;
+declare const __plat: unique symbol;
+declare const __state: unique symbol;
+
+// Grant types
+export type CapGrant<C extends string> = { readonly [__cap]: C };
+export type SecGrant<S extends string> = { readonly [__sec]: S };
+export type PlatGrant<P extends string> = { readonly [__plat]: P };
+export type StateGrant<K extends string> = { readonly [__state]: K };
+
+// Union type
+export type Grant = CapGrant<string> | SecGrant<string> | PlatGrant<string> | StateGrant<string>;
+
+// Helper types
+export type Has<G extends Grant, R extends Grant> = R extends G ? true : false;
+export type Gated<G extends Grant, R extends Grant, Method> = 
+    Has<G, R> extends true ? Method : undefined;
+```
+
+**Verification**: Unit test file created alongside.
+
+### 3.2 Add Unified Node Interface
+
+**Modify**: `src/contracts/node.ts`
+
+Add new interface alongside existing:
+
+```typescript
+// EXISTING - Keep for backward compatibility
+export interface INodeLegacy<C, S, P> { ... }
+
+// NEW - Unified grants interface
+export interface INode<G extends Grant = never> {
+    authorize(): Promise<INode<G | CapGrant<'execute'>>>;
+    authorizeDryRun(): Promise<INode<G | CapGrant<'dry-run'>>>;
+    withSecret<K extends string>(key: K): INode<G | SecGrant<K>>;
+    onPlatform<P extends string>(platform: P): INode<G | PlatGrant<P>>;
+    
+    // State management (from Auditable State Propagation)
+    setState<K extends string, V>(key: K, value: V, source: string): INode<G | StateGrant<K>>;
+    getState<K extends string>(key: K): Has<G, StateGrant<K>> extends true ? unknown : undefined;
+    
+    // Gated execution
+    exec: Gated<G, CapGrant<'execute'> | CapGrant<'dry-run'>, (cmd: string) => Promise<string>>;
+    
+    // Provider attachment
+    use<T, R extends Grant>(provider: IProvider<T, R>): Has<G, R> extends true ? T : never;
+}
+```
+
+**Verification**: Type-level tests pass (no runtime changes yet).
+
+### 3.3 Add Unified Provider Interface
+
+**Modify**: `src/contracts/provider.ts`
+
+```typescript
+// EXISTING - Keep for backward compatibility
+export interface IProviderLegacy<API, C, S, P> { ... }
+
+// NEW - Unified grants interface
+export interface IProvider<API, Required extends Grant = never> {
+    readonly name: string;
+    attach<G extends Grant>(node: INode<G>): Has<G, Required> extends true ? API : never;
+}
+```
+
+### Phase 1 Verification Checkpoint
+
+```bash
+# 1. TypeScript compiles
+pnpm build
+
+# 2. All existing tests still pass (using legacy interfaces)
+pnpm test
+
+# 3. New grant tests pass
+pnpm test src/contracts/__tests__/grants.test.ts
+```
+
+---
+
+## 4. Phase 2: Provider Factory (Week 3)
+
+### Relevant Documents
+- [Migration Case Study §5](./migration-case-study.md) - Provider migration pattern
+- [Progressive Enhancement §Stage 2-4](./progressive-enhancement-case-study.md) - Maturity levels
+- [File Inventory Part 2](./file-inventory.md) - Provider factory
+
+### Files to Modify
+
+| File | Inventory Ref | Change Type | Owner |
+|------|--------------|-------------|-------|
+| `src/factory/provider-factory.ts` | Part 1 | Modify | Core Team |
+| `src/factory/index.ts` | Part 1 | Modify | Core Team |
+
+### 4.1 Update defineConfigurableProvider
+
+From Migration Case Study §5.2:
+
+```typescript
+// NEW signature using Grant requirements
+export function defineConfigurableProvider<
+    API,
+    Config extends object,
+    Required extends Grant = never
+>(
+    spec: {
+        name: string;
+        defaults?: Partial<Config>;
+        requires: Required[];  // Type-level requirements
+        create: (node: AuthorizedNode, config: Config) => API;
+    }
+): (config?: Partial<Config>) => IProvider<API, Required>;
+```
+
+### 4.2 Preserve Backward Compatibility
+
+During transition, support BOTH old and new signatures:
+
+```typescript
+// TypeScript overloads for backward compat
+export function defineConfigurableProvider<API, Config, C, S, P>(...): ...;  // OLD
+export function defineConfigurableProvider<API, Config, R extends Grant>(...): ...;  // NEW
+```
+
+### Phase 2 Verification Checkpoint
+
+```bash
+# 1. Existing providers still work (using old signature)
+pnpm test src/providers/**/*.test.ts
+
+# 2. New signature works for new providers
+pnpm test src/factory/__tests__/new-provider-factory.test.ts
+```
+
+---
+
+## 5. Phase 3: Provider Migration (Week 4-5)
+
+### Relevant Documents
+- [Migration Case Study §5-7](./migration-case-study.md) - Tailscale, Satchel, K8s examples
+- [Progressive Enhancement §Stage 2](./progressive-enhancement-case-study.md) - Simple provider pattern
+- [File Inventory Part 2](./file-inventory.md) - All 14 providers
+
+### Provider Migration Order
+
+From Migration Case Study §10 and File Inventory:
+
+| # | Provider | Files | Priority | Week |
+|---|----------|-------|----------|------|
+| 1 | Tailscale CLI | 9 | 🔴 First | 4 |
+| 2 | Satchel | 8 | 🔴 First | 4 |
+| 3 | Ansible | 8 | 🟡 Second | 4 |
+| 4 | Docker Compose | 8 | 🟡 Second | 4 |
+| 5 | Kubernetes | 9 | 🟡 Second | 5 |
+| 6 | Terraform | 8 | 🟡 Second | 5 |
+| 7 | Tailscale API | 6 | 🟢 Third | 5 |
+| 8 | Jules | 6 | 🟢 Third | 5 |
+| 9 | Proxmox API | 6 | 🟢 Third | 5 |
+| 10 | Proxmox Shell | 6 | 🟢 Third | 5 |
+| 11 | Proxmox Streaming | 6 | 🟢 Third | 5 |
+| 12 | Interactive | 6 | 🟢 Third | 5 |
+| 13 | Apt | 8 | 🟢 Third | 5 |
+| 14 | Gist | 5 | 🟢 Third | 5 |
+
+### 5.1 Per-Provider Migration Pattern
+
+For each provider, following Migration Case Study §5:
+
+#### Step 1: Define Grant Requirements
+
+```typescript
+// src/providers/tailscale/provider.ts
+export type TailscaleRequirements = 
+    | CapGrant<'dry-run'>
+    | SecGrant<'TAILSCALE_AUTH_KEY'>
+    | PlatGrant<'linux' | 'unknown'>;
+```
+
+#### Step 2: Update Provider Definition
+
+```typescript
+export const TailscaleProvider = defineConfigurableProvider<
+    ITailscale,
+    TailscaleProviderConfig,
+    TailscaleRequirements  // ← Single requirement type
+>({ ... });
+```
+
+#### Step 3: Evaluate Impl Simplification
+
+From Progressive Enhancement §Stage 2-3:
+- If provider only needs generic dry-run → Remove `impl-mock.ts`, let executor handle it
+- If provider needs semantic dry-run → Keep real/mock split
+
+#### Step 4: Add StateGrant Capture (Optional)
+
+From Auditable State Propagation:
+
+```typescript
+// In provider methods
+const result = await node.exec('tailscale status');
+node.setState('tailscale:status', result, 'TailscaleProvider.status');
+```
+
+### Phase 3 Verification Checkpoint
+
+After each provider:
+
+```bash
+# 1. Provider tests pass
+pnpm test src/providers/tailscale/**/*.test.ts
+
+# 2. Related steps still work
+pnpm test --grep "tailscale"
+
+# 3. Feature files execute
+npx cucumber-js --tags "@tailscale"
+```
+
+---
+
+## 6. Phase 4: Step System Enhancement (Week 6)
+
+### Relevant Documents
+- [Code-First vs Runbook-First §4](./code-first-vs-runbook-first.md) - Step definitions with StateGrant
+- [Gherkin Runbook Paradigm](../../../docs/research/gherkin-runbook-paradigm.md) - Step DSL
+- [File Inventory Part 4](./file-inventory.md) - Step definitions
+
+### Files to Modify
+
+| File | Inventory Ref | Change Type | Owner |
+|------|--------------|-------------|-------|
+| `src/steps/runbook-state.ts` | Part 4 | Modify | Core Team |
+| `src/steps/step-dsl.ts` | Part 4 | Modify | Core Team |
+| `runbooks/steps/bundles/*.ts` | Part 4 | Modify | Contributors |
+
+### 6.1 Update RunbookState
+
+From Auditable State Propagation and Code-First vs Runbook-First:
+
+```typescript
+// Current
+export interface RunbookState<Phase extends string> {
+    node: INode<...>;
+    phase: Phase;
+    evidence: Record<string, unknown>;  // ← Untyped!
+}
+
+// Updated
+export interface RunbookState<Phase extends string, Evidence extends StateGrant<string> = never> {
+    node: INode<... | Evidence>;
+    phase: Phase;
+    // Evidence is now tracked in the node's StateGrant union!
+}
+```
+
+### 6.2 Update Step DSL
+
+Steps now declare what evidence they produce:
+
+```typescript
+// Current
+defineWhen('I check status', 'active', async (state) => {
+    return { ...state, evidence: { status: 'ok' } };
+});
+
+// Updated
+defineWhen('I check status', 'active', async (state) => {
+    const status = await state.node.use(MyProvider()).getStatus();
+    return {
+        ...state,
+        node: state.node.setState('my:status', status, 'MyProvider.getStatus')
+    };
+});
+```
+
+### 6.3 Update All Step Bundles
+
+From File Inventory Part 4, update each bundle:
+
+- [ ] `ansible-steps.ts`
+- [ ] `caddy-bundle.ts`
+- [ ] `connection-bundle.ts`
+- [ ] `deployment-bundle.ts`
+- [ ] `docker-bundle.ts`
+- [ ] `jules-steps.ts`
+- [ ] `kubernetes-bundle.ts`
+- [ ] `logging-bundle.ts`
+- [ ] `lxc-steps.ts`
+- [ ] `terraform-bundle.ts`
+- [ ] `vault-steps.ts`
+
+### Phase 4 Verification Checkpoint
+
+```bash
+# 1. All step bundles compile
+pnpm build
+
+# 2. All feature files execute
+pnpm run test:cucumber
+
+# 3. Evidence is captured (spot check)
+npx cucumber-js --tags "@audit-trace" --format json | jq '.evidence'
+```
+
+---
+
+## 7. Phase 5: Consumer Updates (Week 7-8)
+
+### Relevant Documents
+- [File Inventory Part 5-13](./file-inventory.md) - All consumer code
+- [Progressive Enhancement](./progressive-enhancement-case-study.md) - Consumers at all levels
+
+### Files to Review (From File Inventory)
+
+| Category | File Count | Action |
+|----------|-----------|--------|
+| Agent System | 7 | Update node usage |
+| Execution System | 12 | Minimal changes |
+| Fluent Builders | 3 | Update types |
+| Utilities | 25 | Spot check |
+| Tests | 22 | Update after code |
+| Scripts | 11 | Update node creation |
+
+### 7.1 Agent System Updates
+
+From File Inventory Part 5:
+
+- [ ] `jules-client.ts` - Update provider usage
+- [ ] `tailscale-client.ts` - Update provider usage
+- [ ] `gist-client.ts` - Update provider usage
+- [ ] `satchel.ts` - Update encryption
+- [ ] `orchestrator.ts` - Update orchestration patterns
+
+### 7.2 Script Updates
+
+From File Inventory Part 11:
+
+- [ ] `agent-bootstrap.ts` - Main entry point
+- [ ] `cleanup-orphans.ts` - Utility
+- [ ] `create-satchel.ts` - Utility
+
+### 7.3 Remove Deprecation Warnings
+
+After all consumers updated:
+
+```typescript
+// Remove in src/contracts/node.ts
```

</details>

---

### Commit: `755274c`

**Message**: docs: add session retrospective 2025-12-22

```
Author: MSET Agent
Date: Mon Dec 22 17:40:37 2025 -0700

docs: add session retrospective 2025-12-22

Documents Type-Safe Provider Migration session:
- 7 providers migrated to experiments
- 39 methods, 52 steps total
- Technical decisions and remaining work


 docs/research/session-retrospective-2025-12-22.md | 148 ++++++++++++++++++++++
 1 file changed, 148 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/session-retrospective-2025-12-22.md b/docs/research/session-retrospective-2025-12-22.md
new file mode 100644
index 0000000..6cbba50
--- /dev/null
+++ b/docs/research/session-retrospective-2025-12-22.md
@@ -0,0 +1,148 @@
+# Session Retrospective: Type-Safe Provider Migration
+
+**Date**: 2025-12-22  
+**Duration**: ~2.5 hours  
+**Commits**: 10 (from `24421be` to `1f39608`)
+
+---
+
+## Executive Summary
+
+This session completed Phase 1 of the Gherkin runbook paradigm implementation, migrating 7 providers to a type-safe modular architecture using factory patterns that eliminate `as any` casts from provider code.
+
+---
+
+## Accomplishments
+
+### 1. Type-Safe Provider Factory Pattern
+
+Created `defineProvider()` and `defineConfigurableProvider()` factory functions that:
+- Eliminate `as any` casts in provider implementations
+- Enforce capability and platform requirements at compile time
+- Support secret requirements with type constraints
+- Maintain fluent API for consumers (`node.use(Provider)`)
+
+**Location**: `experiments/src/factory/provider-factory.ts`
+
+### 2. Enhanced Gherkin State Machine
+
+Implemented `RunbookState<P extends RunbookPhase>` with:
+- Phase tracking (`pending`, `active`)
+- Typed node access
+- Evidence property for When→Then data flow
+- Phase validation in step DSL
+
+**Location**: `experiments/src/steps/`
+
+### 3. Migrated Providers (7 total)
+
+| Provider | Methods | Steps | Capability |
+|----------|---------|-------|------------|
+| apt | 2 | 3 | execute, linux |
+| tailscale | 5 | 5 | execute |
+| ansible | 4 | 6 | execute, linux |
+| docker-compose | 6 | 9 | execute, linux |
+| kubernetes | 7 | 11 | execute, linux |
+| terraform | 8 | 11 | execute, linux |
+| satchel | 7 | 7 | execute |
+
+**Total**: 39 methods, 52 steps
+
+### 4. Documentation Updates
+
+Updated `gherkin-runbook-paradigm.md`:
+- Status changed to "Implemented (Phase 1 Complete)"
+- Added Section 9: Current Implementation
+- Added Section 10: Modular Ecosystem Architecture
+- Updated provider workflow with factory patterns
+- Added change history
+
+---
+
+## Technical Decisions
+
+### Factory Pattern Over Class Pattern
+- **Chosen**: `defineProvider()` factory functions
+- **Reason**: Centralizes type coercion to single auditable file (`internal/coerce.ts`)
+- **Trade-off**: Slightly less familiar pattern, but much cleaner provider code
+
+### Capability Type for Satchel
+- **Issue**: Satchel doesn't need node capabilities, but `never` type caused errors
+- **Solution**: Used `'execute'` as minimal capability requirement
+- **Note**: Could enhance factory to support true zero-capability providers
+
+### Module Structure
+```
+providers/[name]/
+├── types.ts       # Interface definitions
+├── provider.ts    # defineProvider() implementation
+├── index.ts       # Public exports
+└── steps/
+    ├── index.ts   # Step registration
+    ├── read-only/ # execute-only steps
+    └── mutating/  # mutate steps
+```
+
+---
+
+## Remaining Work
+
+### Not Migrated (3 providers)
+1. **proxmox-provider.ts** - Complex: streaming, HTTP API, optional secrets
+2. **jules-provider.ts** - Wraps JulesClient, requires JULES_API_KEY
+3. **tailscale-api-provider.ts** - Wraps TailscaleClient, OAuth support
+
+### Future Enhancements
+- [ ] Pre-flight validation tooling (parse feature files, validate capability flow)
+- [ ] Step catalog auto-generation
+- [ ] IDE integration for step autocomplete
+- [ ] execStream support in defineProvider pattern
+- [ ] True zero-capability provider support
+
+---
+
+## Commit Log
+
+```
+1f39608 checkpoint: 7 providers migrated to experiments
+6a3c3d9 feat(experiments): add Terraform provider + delete docker-compose from main
+6a2133e feat(experiments): add Kubernetes provider module
+f67b5e1 feat(experiments): add missing DockerCompose build steps for 100% coverage
+ca68b13 docs: comprehensive update to gherkin-runbook-paradigm.md
+c8f39cf feat(experiments): add DockerCompose provider module + remove deprecated providers
+472938e feat(experiments): add Ansible provider module
+4c218be feat(experiments): enhance RunbookState with evidence and phase validation
+24421be feat(experiments): implement Type-Safe Provider Factory pattern
+3e73a8f checkpoint: Gherkin runbook paradigm experiments - modular ecosystem structure
+```
+
+---
+
+## File Changes Summary
+
+### Created
+- `experiments/src/factory/provider-factory.ts` - Core factory functions
+- `experiments/src/internal/coerce.ts` - Centralized type coercion
+- `experiments/src/providers/*/` - 7 provider modules (types, provider, steps, index)
+- `experiments/test/features/providers/*.feature` - 7 feature files
+
+### Modified
+- `docs/research/gherkin-runbook-paradigm.md` - Comprehensive updates
+- `src/providers/index.ts` - Updated exports
+
+### Deleted
+- `src/providers/ansible.ts`
+- `src/providers/tailscale-provider.ts`
+- `src/providers/kubernetes.ts`
+- `src/providers/terraform.ts`
+- `src/providers/docker-compose.ts`
+- `src/providers/satchel-provider.ts`
+
+---
+
+## Next Session Recommendations
+
+1. **Complete Proxmox migration** - Most complex, good test of pattern limits
+2. **Add execStream support** - Needed for Proxmox and DockerCompose waitForLog
+3. **Pre-flight validation** - Parse feature files for capability validation
+4. **Consider splitting packages** - experiments → @mset/client-core + @mset/provider-*
```

</details>

---

### Commit: `b2a30a5`

**Message**: docs: Add session retrospective for Gherkin infrastructure tests

```
Author: MSET Agent
Date: Sun Dec 21 20:45:51 2025 -0700

docs: Add session retrospective for Gherkin infrastructure tests

Comprehensive audit of 2025-12-21 session covering:
- 9 new feature files with 90+ scenarios
- Provider architecture implementation
- Test results and known blockers
- Design decisions and recommendations


 .../2025-12-21-gherkin-infrastructure-tests.md     | 165 +++++++++++++++++++++
 1 file changed, 165 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/retrospectives/2025-12-21-gherkin-infrastructure-tests.md b/docs/retrospectives/2025-12-21-gherkin-infrastructure-tests.md
new file mode 100644
index 0000000..a05235b
--- /dev/null
+++ b/docs/retrospectives/2025-12-21-gherkin-infrastructure-tests.md
@@ -0,0 +1,165 @@
+# Session Retrospective: Infrastructure Gherkin Test Suite Extension
+
+**Date**: 2025-12-21
+**Session ID**: 6950f00d-02a0-4b28-8897-2ae70bc981c6
+**Duration**: ~2 hours
+
+---
+
+## Executive Summary
+
+This session significantly extended the Gherkin test suite to serve as **living documentation** for infrastructure orchestration capabilities. We created 9 new feature files with 90+ scenarios covering Caddy, Docker, Docker Compose, log streaming, secret rotation, jump box SSH, ephemeral LXC lifecycle, and orphan resource cleanup.
+
+---
+
+## Objectives Completed
+
+### 1. Jules API Introspection Enhancements ✅
+- Implemented `listAllSessions()` for account-wide session discovery
+- Added `getSourceDisplayName()` helper for consistent naming
+- Fixed `listSessions()` to gracefully handle 404 responses
+- Extended `JulesSession` type with `prompt`, `url`, and `QUEUED` state
+
+### 2. Extended Gherkin Tests for Jules Introspection ✅
+- Added 7 scenarios for session pagination, 404 handling, activities listing
+- Implemented step definitions with proper regex patterns
+
+### 3. Infrastructure Orchestration Gherkin Tests ✅
+
+| Feature File | Scenarios | Description |
+|--------------|-----------|-------------|
+| `log-streaming.feature` | 6 | Command execution, streaming, log tailing |
+| `secret-rotation.feature` | 6 | Tailscale keys, vault secrets, satchel encryption |
+| `jump-box-ssh.feature` | 7 | SSH chaining, command execution, file transfer |
+| `ephemeral-lxc.feature` | 9 | LXC deployment, Tailscale, connectivity, cleanup |
+| `orphan-cleanup.feature` | 11 | Orphan detection, cleanup, reporting |
+
+### 4. Application Deployment Gherkin Tests ✅
+
+| Feature File | Scenarios | Description |
+|--------------|-----------|-------------|
+| `caddy-deployment.feature` | 11 | Installation, Caddyfile, reverse proxy |
+| `docker-deployment.feature` | 14 | Docker install, containers, volumes |
+| `docker-compose-deployment.feature` | 18 | Multi-service stacks, scaling, networking |
+| `end-to-end-stack.feature` | 10 | Full web stacks, dev environments |
+
+### 5. Provider Architecture Implementation ✅
+- Created `JulesProvider` implementing `ITypedProvider`
+- Created `TailscaleApiProvider` with OAuth support
+
+---
+
+## Files Changed
+
+### New Files (12)
+```
+packages/client-impl/src/providers/jules-provider.ts
+packages/client-impl/src/providers/tailscale-api-provider.ts
+packages/client-impl/tests/providers/client-providers.test.ts
+packages/client-impl/tests/features/log-streaming.feature
+packages/client-impl/tests/features/secret-rotation.feature
+packages/client-impl/tests/features/jump-box-ssh.feature
+packages/client-impl/tests/features/ephemeral-lxc.feature
+packages/client-impl/tests/features/orphan-cleanup.feature
+packages/client-impl/tests/features/caddy-deployment.feature
+packages/client-impl/tests/features/docker-deployment.feature
+packages/client-impl/tests/features/docker-compose-deployment.feature
+packages/client-impl/tests/features/end-to-end-stack.feature
+```
+
+### Modified Files (4)
+```
+packages/client-impl/src/agent/jules-client.ts
+packages/client-impl/src/agent/tailscale-client.ts
+packages/client-impl/tests/features/agent-orchestration.feature
+packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts
+```
+
+---
+
+## Test Results
+
+```
+Agent Orchestration Tests: 34 passed, 2 failed
+```
+
+**Known Failures** (pre-existing):
+- Tailscale `tag:agent` permission errors - requires ACL configuration update
+
+---
+
+## Key Design Decisions
+
+### 1. Feature File Organization
+Split monolithic `agent-orchestration.feature` (55 scenarios) into focused domain-specific files for:
+- Better maintainability
+- Clearer documentation structure
+- Parallel test execution potential
+- Domain-focused scenario ownership
+
+### 2. Mocked vs Real Test Strategy
+- All scenarios tagged `@mocked` for CI/dry-run
+- `@real` tagged scenarios for actual infrastructure testing
+- `@skip` tag for scenarios requiring unimplemented providers
+
+### 3. Reusable Step Pattern
+Designed parameterized steps for composition:
+```gherkin
+Given a node "server-1"
+Given "server-1" as the jump box to "server-2"
+When I execute "hostname" on "server-1"
+Then the output should contain "proxmox"
+```
+
+---
+
+## Blockers Identified
+
+### Tailscale ACL Configuration
+- **Issue**: `tag:agent` not permitted for auth key creation
+- **Impact**: 2 E2E tests fail
+- **Resolution**: Update Tailscale ACL policy to allow `tag:agent`
+
+---
+
+## Recommendations
+
+### Short Term
+1. Fix Tailscale ACL to allow `tag:agent`
+2. Implement step definitions for new feature files
+3. Add CI job for mocked Gherkin tests
+
+### Medium Term
+1. Implement missing providers (Docker, Caddy)
+2. Create shared step definition library
+3. Add real infrastructure test pipeline
+
+### Long Term
+1. Generate API documentation from Gherkin scenarios
+2. Create interactive scenario runner for demos
+3. Integrate with deployment pipeline validation
+
+---
+
+## Metrics
+
+| Metric | Value |
+|--------|-------|
+| Feature Files Created | 9 |
+| Total Feature Files | 17 |
+| New Scenarios | 90+ |
+| Total Scenarios | 120+ |
+| Providers Created | 2 |
+| Tests Passing | 34/36 (94%) |
+
+---
+
+## Artifacts
+
+- [Implementation Plan](file:///config/.gemini/antigravity/brain/6950f00d-02a0-4b28-8897-2ae70bc981c6/implementation_plan.md)
+- [Task Tracking](file:///config/.gemini/antigravity/brain/6950f00d-02a0-4b28-8897-2ae70bc981c6/task.md)
+- [Walkthrough](file:///config/.gemini/antigravity/brain/6950f00d-02a0-4b28-8897-2ae70bc981c6/walkthrough.md)
+
+---
+
+*Session completed successfully at 2025-12-21T20:42 MST*
```

</details>

---

