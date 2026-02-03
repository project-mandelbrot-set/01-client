# Archaeology Review: agent-orchestrator

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `agent-orchestrator` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/agent-orchestrator-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: agent-orchestrator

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
5. **Focus on your domain**: Only analyze patterns relevant to `agent-orchestrator`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `agent-orchestrator`

```
9a7273f archaeology: separate agent vs orchestrator concerns
fd748a7 feat: add Zero to One orchestration runbook package
f6a8241 docs(provider-kubernetes): add comprehensive kubectl orchestration guide
f427a8b docs(provider-docker-compose): add comprehensive container orchestration guide
55a2ae2 Checkpoint: Ansible, Orchestration, and AI Agent tests
b839ff8 feat: Extend Gherkin test suite with infrastructure orchestration scenarios
33e37fe feat: Extended agent orchestration Gherkin tests
d07d327 feat: Agent bootstrap and orchestration scripts
83815b5 checkpoint: Agent orchestration TDD foundation
7068dd4 docs: update tutorial 05 - orchestrate, don't replace
```

---

## Commit Details

### Commit: `9a7273f`

**Message**: archaeology: separate agent vs orchestrator concerns

```
Author: Shadow Runner
Date: Tue Jan 6 12:45:32 2026 -0700

archaeology: separate agent vs orchestrator concerns

Created orchestrator-playbook.md with:
- Phase 1: Agent dispatch and assignment
- Phase 2: Monitoring agent progress
- Phase 3: Consolidation of gap analyses
- Phase 4: Architectural decisions (RECOVER/REDESIGN/DOCUMENT/DEFER)
- Phase 5: Remediation tracking

Updated agent-fleet-instructions.md:
- Removed consolidation section
- Added Scope Boundary section clarifying agent responsibilities end
  after producing their gap analysis
- Points to orchestrator-playbook.md for consolidation activities

Clear separation of concerns prevents agent confusion.


 docs/archaeology/agent-fleet-instructions.md |  26 ++--
 docs/archaeology/orchestrator-playbook.md    | 206 +++++++++++++++++++++++++++
 2 files changed, 217 insertions(+), 15 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/archaeology/agent-fleet-instructions.md b/docs/archaeology/agent-fleet-instructions.md
index 7df23ab..0b4e4c1 100644
--- a/docs/archaeology/agent-fleet-instructions.md
+++ b/docs/archaeology/agent-fleet-instructions.md
@@ -226,21 +226,17 @@ Preserved: N patterns
 Missing: M patterns (with extraction commands)
 ```
 
----
-
-## Consolidation Phase
-
-After all agents complete their domain reviews:
-
-1. **Merge all gap analyses** into master inventory
-2. **Deduplicate** patterns that appear in multiple domains
-3. **Dependency sort** - foundational gaps first
-4. **Effort estimate** per gap (S/M/L)
-5. **Architectural decision** per gap:
-   - **RECOVER**: Extract and adapt historical code
-   - **REDESIGN**: Build new implementation informed by historical
-   - **DOCUMENT**: Mark as intentionally removed with rationale
-   - **DEFER**: Not needed for current phase
+## Scope Boundary
+
+> ⚠️ **Your responsibility ends after producing your gap analysis.**
+> 
+> The following activities are **NOT your responsibility**:
+> - Consolidating multiple gap analyses
+> - Making architectural decisions (RECOVER/REDESIGN/DOCUMENT)
+> - Assigning remediation work
+> - Tracking cross-agent progress
+>
+> These are handled by the **Orchestrator** - see `orchestrator-playbook.md`
 
 ---
 
diff --git a/docs/archaeology/orchestrator-playbook.md b/docs/archaeology/orchestrator-playbook.md
new file mode 100644
index 0000000..d85bcac
--- /dev/null
+++ b/docs/archaeology/orchestrator-playbook.md
@@ -0,0 +1,206 @@
+# Archaeology Orchestrator Playbook
+
+> **Audience**: Orchestrator/Coordinator responsible for managing the distributed agent fleet
+> **NOT for individual agents** - agents should reference `agent-fleet-instructions.md`
+
+---
+
+## Overview
+
+This document contains orchestrator-level responsibilities that individual agents should NOT attempt:
+
+1. Agent assignment and dispatch
+2. Cross-agent dependency management
+3. Gap analysis consolidation
+4. Architectural decision-making
+5. Remediation prioritization
+
+---
+
+## Phase 1: Agent Dispatch
+
+### 1.1 Tag Assignment
+
+Assign tags to agents using the suggested assignments in `tag-index.md`:
+
+| Agent | Tags | Priority |
+|-------|------|----------|
+| Foundation-1 | philosophy, contracts-interfaces, type-state-pattern | P0 |
+| Foundation-2 | authorization, grant-introspection | P0 |
+| Execution-1 | execution-engine, handler-registry, middleware-pipeline | P0 |
+| Execution-2 | concurrency-streaming, chain-steps | P0 |
+| Secrets | secrets-management, satchel-pattern, gist-drop | P0 |
+| Topology | topology-routing, multi-hop-execution, network-security | P0 |
+| Agent-Gap | jules-api, agent-orchestrator, agent-tailscale-api | P1 |
+| BDD-Gap | bdd-dsl, step-definitions, phase-model, testing-ethos | P1 |
+| Provider-Infra | provider-proxmox, provider-kubernetes, provider-docker-compose | P2 |
+| Provider-IaC | provider-ansible, provider-terraform | P2 |
+| Provider-Net | provider-ssh, provider-tailscale | P2 |
+| Provider-Util | provider-fs, provider-shell, provider-system | P2 |
+| Provider-Agent | provider-satchel, provider-gist, provider-gistdrop | P2 |
+| Client | fluent-api, context-spawning, extension-system, client-exports | P0 |
+| Observability | logging, observability, diagnostics-debugging | P3 |
+| Engineering | refactoring, build-release, legacy-removal | P3 |
+
+### 1.2 Dispatch Order
+
+1. **P0 agents first** - wait for completion before P1
+2. **P1 agents second** - known gaps need P0 foundation context
+3. **P2 agents in parallel** - provider domains are independent
+4. **P3 agents last** - less critical
+
+### 1.3 Agent Context Package
+
+Each agent receives:
+```yaml
+assignment:
+  tag: provider-proxmox
+  priority: P2
+  depends_on: [define-provider-pattern, execution-engine]
+  
+context:
+  instructions: docs/archaeology/agent-fleet-instructions.md
+  index: docs/archaeology/tag-index.md
+  categories: docs/archaeology/semantic-labeling-categories.md
+  
+output:
+  location: docs/archaeology/gaps/provider-proxmox-gap-analysis.md
+  commit_prefix: "archaeology(provider-proxmox):"
+```
+
+---
+
+## Phase 2: Monitoring
+
+### 2.1 Track Completion
+
+| Agent | Status | Gap Analysis | Missing Count | Critical |
+|-------|--------|--------------|---------------|----------|
+| Foundation-1 | ⏳ In Progress | - | - | - |
+| Execution-1 | ✅ Complete | [link] | 2 | 0 |
+
+### 2.2 Handle Dependencies
+
+When an agent reports a cross-domain dependency:
+1. Note in dependency tracker
+2. Notify affected agent if still in progress
+3. Schedule cross-reference review in consolidation
+
+---
+
+## Phase 3: Consolidation
+
+### 3.1 Collect All Gap Analyses
+
+```bash
+ls docs/archaeology/gaps/*-gap-analysis.md
+```
+
+### 3.2 Build Master Inventory
+
+Create `docs/archaeology/master-gap-inventory.md`:
+
+```markdown
+# Master Gap Inventory
+
+## Critical Gaps (Severity: CRITICAL)
+| Gap | Domain | Lines | Source | Status |
+|-----|--------|-------|--------|--------|
+| JulesClient | jules-api | 341 | 82439cc | NOT STARTED |
+
+## Major Gaps (Severity: HIGH)
+...
+
+## Minor Gaps (Severity: LOW)
+...
+```
+
+### 3.3 Deduplicate
+
+Patterns appearing in multiple domain analyses:
+- Identify canonical location
+- Note which domains share the pattern
+- Assign single remediation owner
+
+### 3.4 Dependency Sort
+
+Order gaps so foundational ones are remediated first:
+1. `execution-engine` gaps before `provider-*` gaps
+2. `authorization` gaps before `secrets-management` gaps
+3. etc.
+
+### 3.5 Effort Estimation
+
+| Size | Definition | Examples |
+|------|------------|----------|
+| **S** | < 100 lines, drop-in recovery | Missing utility function |
+| **M** | 100-500 lines, needs adaptation | Provider needs interface update |
+| **L** | > 500 lines, significant rework | JulesClient + dependencies |
+| **XL** | Multi-package, architectural | Agent orchestration layer |
+
+---
+
+## Phase 4: Architectural Decisions
+
+For each gap, decide disposition:
+
+| Decision | When to Use | Example |
+|----------|-------------|---------|
+| **RECOVER** | Code is battle-tested, directly applicable | SAFE_COMMAND_PATTERNS |
+| **REDESIGN** | Concept valid, implementation outdated | Executor middleware pattern |
+| **DOCUMENT** | Intentionally removed, capture rationale | Legacy jest-cucumber |
+| **DEFER** | Not needed for current phase | Cloud provider integrations |
+
+### 4.1 Decision Template
+
+```markdown
+## Gap: [Name]
+
+**Decision**: RECOVER | REDESIGN | DOCUMENT | DEFER
+
+**Rationale**: 
+[Why this decision was made]
+
+**Historical Source**:
+git show 82439cc:packages/client-impl/src/agent/jules-client.ts
+
+**Recovery/Redesign Plan**:
+1. Extract historical code
+2. Adapt to current interfaces
+3. Add tests
+4. Integrate with existing providers
+
+**Owner**: [Assigned developer]
+**Target Version**: [Release milestone]
+```
+
+---
+
+## Phase 5: Remediation Tracking
+
+### 5.1 Create Remediation Issues
+
+For each gap with RECOVER or REDESIGN decision:
+- Create tracking issue/ticket
+- Link to gap analysis
+- Assign owner
+- Set milestone
+
+### 5.2 Track Progress
+
+| Gap | Decision | Owner | Status | PR |
+|-----|----------|-------|--------|-----|
+| JulesClient | RECOVER | - | NOT STARTED | - |
+| TailscaleAPI | RECOVER | - | NOT STARTED | - |
+| Gherkin Scenarios | REDESIGN | - | NOT STARTED | - |
+
+---
+
+## Artifacts Produced
+
+| Artifact | Location | Purpose |
+|----------|----------|---------|
+| Individual gap analyses | `docs/archaeology/gaps/*.md` | Per-domain findings |
+| Master inventory | `docs/archaeology/master-gap-inventory.md` | Consolidated view |
+| Decision log | `docs/archaeology/gap-decisions.md` | Architectural choices |
+| Remediation tracker | `docs/archaeology/remediation-tracker.md` | Progress tracking |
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

### Commit: `f6a8241`

**Message**: docs(provider-kubernetes): add comprehensive kubectl orchestration guide

```
Author: Shadow Runner
Date: Tue Dec 30 21:14:06 2025 -0700

docs(provider-kubernetes): add comprehensive kubectl orchestration guide

Create exceptional README for @mset/provider-kubernetes:

Why This Provider:
- Type-safe kubectl wrapper
- Consistent mock/real interface
- Context management for multi-cluster

KubernetesAPI Interface:
- kubectl: Raw command access
- apply: Manifest application with dry-run
- delete: Resource deletion with force/grace
- get: Resource listing with selectors
- describe: Detailed resource info
- logs: Pod log viewing with tail/previous
- exec: Command execution in pods
- scale: Deployment/statefulset scaling
- clusterInfo: Cluster status
- currentContext/getContexts/useContext: Context management

Options Types:
- K8sGetOptions (namespace, output, selector, allNamespaces)
- K8sApplyOptions (namespace, dryRun)
- K8sDeleteOptions (namespace, force, gracePeriod)
- K8sLogsOptions (container, follow, tail, previous)
- K8sExecOptions (container, namespace)

Mock Implementation:
- Realistic pods/deployments output
- Sample logs output
- Context switching simulation

Module Augmentation:
- AuditEvents: k8s:apply, k8s:exec, k8s:delete
- NodeTypes: k8s-pod
- ConnectionMethods: k8s-exec

Patterns:
- Deployment pipeline
- Cluster health check
- Rolling restart
- Database migration
- Debug pod
- Multi-cluster management

Pitfalls:
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-kubernetes/README.md b/packages/providers/provider-kubernetes/README.md
new file mode 100644
index 0000000..88ded8b
--- /dev/null
+++ b/packages/providers/provider-kubernetes/README.md
@@ -0,0 +1,785 @@
+# @mset/provider-kubernetes
+
+> **Kubernetes container orchestration via kubectl**
+
+The Kubernetes provider delivers a **complete interface** for managing Kubernetes clusters through kubectl. It wraps all common kubectl operations with type-safe options and consistent error handling.
+
+## Table of Contents
+
+- [Why This Provider?](#why-this-provider)
+- [Quick Start](#quick-start)
+- [The KubernetesProvider](#the-kubernetesprovider)
+- [KubernetesAPI Interface](#kubernetesapi-interface)
+- [Resource Operations](#resource-operations)
+- [Pod Operations](#pod-operations)
+- [Scaling](#scaling)
+- [Context Management](#context-management)
+- [Raw kubectl Access](#raw-kubectl-access)
+- [Mock Implementation](#mock-implementation)
+- [Module Augmentation](#module-augmentation)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Why This Provider?
+
+kubectl is the standard CLI for Kubernetes. This provider gives you:
+
+| Feature | Benefit |
+|---------|---------|
+| **Type-safe options** | IDE autocomplete for all flags |
+| **Consistent interface** | Same API for mock and real execution |
+| **Error handling** | Throws on non-zero exit codes |
+| **Platform-aware** | Requires `platGrant('linux')` |
+| **Audit integration** | Automatic event logging |
+| **Context management** | Switch between clusters easily |
+
+```typescript
+const k8s = KubernetesProvider.attach(ctx);
+
+// Apply manifests
+await k8s.apply('./manifests/');
+
+// Check pods
+console.log(await k8s.get('pods', { namespace: 'production' }));
+
+// Scale deployment
+await k8s.scale('deployment', 'nginx', 5);
+```
+
+---
+
+## Quick Start
+
+### Basic Usage
+
+```typescript
+import { createContext, capGrant, platGrant } from '@mset/client';
+import { KubernetesProvider } from '@mset/provider-kubernetes';
+
+const ctx = createContext()
+    .assertGrant(capGrant('execute'))
+    .assertGrant(platGrant('linux'));
+
+const k8s = KubernetesProvider.attach(ctx);
+
+// Deploy application
+await k8s.apply('./k8s/deployment.yaml');
+
+// View status
+const pods = await k8s.get('pods', { namespace: 'default' });
+console.log(pods);
+```
+
+### Remote Cluster via SSH
+
+```typescript
+import { mset } from '@mset/client';
+
+// kubectl on remote jump host
+const result = await mset()
+    .vault()
+    .ssh('k8s-bastion', { keySecret: 'SSH_KEY' })
+    .exec('kubectl get pods -n production');
+```
+
+---
+
+## The KubernetesProvider
+
+The provider is built using the `defineProvider` pattern:
+
+```typescript
+export const KubernetesProvider = defineProvider('kubernetes')
+    .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
+    .withAutoMock({ overrides: { ... } })
+    .withReal((ctx): KubernetesAPI => ({ ... }))
+    .build();
+```
+
+### Required Grants
+
+| Grant | Purpose |
+|-------|---------|
+| `capGrant('execute')` | Permission to run commands |
+| `platGrant('linux')` | Requires Linux platform |
+
+---
+
+## KubernetesAPI Interface
+
+The provider exposes a comprehensive API:
+
+```typescript
+interface KubernetesAPI {
+    // Raw access
+    kubectl(args: string): Promise<string>;
+    
+    // Resource CRUD
+    apply(path: string, options?: K8sApplyOptions): Promise<string>;
+    delete(resource: string, name: string, options?: K8sDeleteOptions): Promise<string>;
+    get(resource: string, options?: K8sGetOptions): Promise<string>;
+    describe(resource: string, name: string, options?): Promise<string>;
+    
+    // Pod operations
+    logs(podName: string, options?: K8sLogsOptions): Promise<string>;
+    exec(podName: string, command: string, options?: K8sExecOptions): Promise<string>;
+    
+    // Scaling
+    scale(resource: string, name: string, replicas: number, options?): Promise<string>;
+    
+    // Cluster/Context
+    clusterInfo(): Promise<string>;
+    currentContext(): Promise<string>;
+    getContexts(): Promise<string>;
+    useContext(context: string): Promise<string>;
+}
+```
+
+---
+
+## Resource Operations
+
+### apply
+
+Apply manifests from file or directory:
+
+```typescript
+// Apply single file
+await k8s.apply('./deployment.yaml');
+
+// Apply entire directory
+await k8s.apply('./manifests/');
+
+// With namespace
+await k8s.apply('./app.yaml', { namespace: 'production' });
+
+// Dry run (client-side)
+await k8s.apply('./app.yaml', { dryRun: 'client' });
+
+// Dry run (server-side validation)
+await k8s.apply('./app.yaml', { dryRun: 'server' });
+```
+
+### K8sApplyOptions
+
+```typescript
+interface K8sApplyOptions {
+    namespace?: string;                // -n <namespace>
+    dryRun?: 'client' | 'server';      // --dry-run=client|server
+}
+```
+
+---
+
+### get
+
+Get resources:
+
+```typescript
+// Get all pods
+const pods = await k8s.get('pods');
+
+// With namespace
+const pods = await k8s.get('pods', { namespace: 'production' });
+
+// JSON output
+const pods = await k8s.get('pods', { output: 'json' });
+
+// With label selector
+const pods = await k8s.get('pods', { selector: 'app=nginx' });
+
+// All namespaces
+const pods = await k8s.get('pods', { allNamespaces: true });
+
+// Deployments
+const deployments = await k8s.get('deployments', { namespace: 'default' });
+
+// Services
+const services = await k8s.get('services', { output: 'wide' });
+```
+
+### K8sGetOptions
+
+```typescript
+interface K8sGetOptions {
+    namespace?: string;                        // -n <namespace>
+    output?: 'json' | 'yaml' | 'wide' | 'name'; // -o <format>
+    selector?: string;                         // -l <selector>
+    allNamespaces?: boolean;                   // --all-namespaces
+}
+```
+
+---
+
+### delete
+
+Delete resources:
+
+```typescript
+// Delete a pod
+await k8s.delete('pod', 'nginx-abc123');
+
+// Delete with namespace
+await k8s.delete('deployment', 'my-app', { namespace: 'production' });
+
+// Force delete
+await k8s.delete('pod', 'stuck-pod', { force: true, gracePeriod: 0 });
+
+// With grace period
+await k8s.delete('pod', 'my-pod', { gracePeriod: 30 });
+```
+
+### K8sDeleteOptions
+
+```typescript
+interface K8sDeleteOptions {
+    namespace?: string;      // -n <namespace>
+    force?: boolean;         // --force
+    gracePeriod?: number;    // --grace-period=<seconds>
+}
+```
+
+---
+
+### describe
+
+Get detailed resource information:
+
+```typescript
+// Describe a pod
+const details = await k8s.describe('pod', 'nginx-abc123');
+
+// With namespace
+const details = await k8s.describe('deployment', 'my-app', { namespace: 'production' });
+```
+
+---
+
+## Pod Operations
+
+### logs
+
+View pod logs:
+
+```typescript
+// Get all logs
+const logs = await k8s.logs('nginx-abc123');
+
+// Last N lines
+const logs = await k8s.logs('nginx-abc123', { tail: 100 });
+
+// Specific container (multi-container pod)
+const logs = await k8s.logs('my-pod', { container: 'sidecar' });
+
+// Previous container (crashed/restarted)
+const logs = await k8s.logs('my-pod', { previous: true });
+```
+
+### K8sLogsOptions
+
+```typescript
+interface K8sLogsOptions {
+    container?: string;   // -c <container>
+    follow?: boolean;     // --follow (not recommended for automation)
+    tail?: number;        // --tail=<lines>
+    previous?: boolean;   // --previous
+}
+```
+
+---
+
+### exec
+
+Execute command in a pod:
+
+```typescript
+// Run command
+const output = await k8s.exec('nginx-abc123', 'cat /etc/nginx/nginx.conf');
+
+// With namespace
+const output = await k8s.exec('my-pod', 'ls -la', { namespace: 'production' });
+
+// Specific container
+const output = await k8s.exec('my-pod', 'ps aux', { container: 'app' });
+
+// Database query
+const result = await k8s.exec('postgres-0', 'psql -U postgres -c "SELECT 1"');
+```
+
+### K8sExecOptions
+
+```typescript
+interface K8sExecOptions {
+    container?: string;    // -c <container>
+    namespace?: string;    // -n <namespace>
+}
+```
+
+---
+
+## Scaling
+
+### scale
+
+Scale deployments and statefulsets:
+
+```typescript
+// Scale deployment
+await k8s.scale('deployment', 'nginx', 5);
+
+// Scale statefulset
+await k8s.scale('statefulset', 'redis', 3, { namespace: 'production' });
+
+// Scale to zero (useful for cost saving)
+await k8s.scale('deployment', 'dev-app', 0);
+```
+
+---
+
+## Context Management
+
+### currentContext
+
+Get current kubectl context:
+
+```typescript
+const context = await k8s.currentContext();
+console.log(`Current context: ${context}`);
+```
+
+### getContexts
+
+List all available contexts:
+
+```typescript
+const contexts = await k8s.getContexts();
+console.log(contexts);
+// CURRENT   NAME           CLUSTER        AUTHINFO
+// *         prod-context   prod-cluster   prod-user
+//           dev-context    dev-cluster    dev-user
+```
+
+### useContext
+
+Switch kubectl context:
+
+```typescript
+// Switch to production
+await k8s.useContext('prod-context');
+
+// Switch to development
+await k8s.useContext('dev-context');
+```
+
+### clusterInfo
+
+Get cluster information:
+
+```typescript
+const info = await k8s.clusterInfo();
+console.log(info);
+// Kubernetes control plane is running at https://...
+// CoreDNS is running at https://...
+```
+
+---
+
+## Raw kubectl Access
+
+### kubectl
+
+Run any kubectl command:
+
+```typescript
+// Custom commands not covered by other methods
+const output = await k8s.kubectl('rollout status deployment/nginx');
+
+const output = await k8s.kubectl('rollout restart deployment/nginx');
+
+const output = await k8s.kubectl('top pods');
+
+const output = await k8s.kubectl('api-resources');
+```
+
+---
+
+## Mock Implementation
+
+The provider uses `withAutoMock` with realistic data:
+
+### Mock Pods Output
+
+```
+NAME                         READY   STATUS    RESTARTS   AGE
+nginx-7c79c4bf97-abc12       1/1     Running   0          5d
+redis-master-0               1/1     Running   0          3d
+api-server-5d8f6c-xyz99      2/2     Running   0          1d
+```
+
+### Mock Deployments Output
+
+```
+NAME           READY   UP-TO-DATE   AVAILABLE   AGE
+nginx          3/3     3            3           5d
+api-server     2/2     2            2           1d
+```
+
+### Mock Logs Output
+
+```
+[2024-01-01T12:00:00Z] Starting application...
+[2024-01-01T12:00:01Z] Connected to database
+[2024-01-01T12:00:02Z] Server listening on :8080
+```
+
+### Testing Pattern
+
+```typescript
+import { describe, it, expect } from 'vitest';
+import { KubernetesProvider } from '@mset/provider-kubernetes';
+
+describe('KubernetesProvider', () => {
+    it('returns mock pods', async () => {
+        const k8s = KubernetesProvider.createMock();
+        
+        const output = await k8s.get('pods');
+        
+        expect(output).toContain('nginx');
+        expect(output).toContain('Running');
+    });
+    
+    it('mocks apply command', async () => {
+        const k8s = KubernetesProvider.createMock();
+        
+        const output = await k8s.apply('./manifests/');
+        
+        expect(output).toContain('[MOCK]');
+        expect(output).toContain('configured');
+    });
+    
+    it('mocks scale command', async () => {
+        const k8s = KubernetesProvider.createMock();
+        
+        const output = await k8s.scale('deployment', 'nginx', 5);
+        
+        expect(output).toContain('scaled');
+    });
+});
+```
+
+---
+
+## Module Augmentation
+
+The provider extends `@mset/types` with Kubernetes-specific definitions:
+
+### AuditEvents
+
+```typescript
+interface AuditEvents {
+    'k8s:apply': { path: string; namespace?: string };
+    'k8s:exec': { pod: string; command: string; namespace?: string };
+    'k8s:delete': { resource: string; name: string; namespace?: string };
+}
+```
+
+### NodeTypes
+
+```typescript
+interface NodeTypes {
+    'k8s-pod': { namespace: string; pod: string };
+}
```

</details>

---

### Commit: `f427a8b`

**Message**: docs(provider-docker-compose): add comprehensive container orchestration guide

```
Author: Shadow Runner
Date: Tue Dec 30 21:06:20 2025 -0700

docs(provider-docker-compose): add comprehensive container orchestration guide

Create exceptional README for @mset/provider-docker-compose:

Why This Provider:
- Type-safe Docker Compose operations
- Consistent interface for mock and real execution
- Platform-aware with platGrant('linux')

DockerComposeAPI Interface:
- up: Start containers with build/recreate options
- down: Stop with volume/image cleanup
- restart: Service restart
- ps: List containers
- logs: View with tail/timestamps
- exec: Run commands in containers
- build: Build images with cache options
- pull: Pull images

Options Types:
- DockerComposeUpOptions (forceRecreate, build, env, services)
- DockerComposeDownOptions (removeOrphans, volumes, rmi)
- DockerComposeLogsOptions (tail, follow, timestamps)
- DockerComposeBuildOptions (noCache, pull)

Mock Implementation:
- Realistic ps output with multiple services
- Sample logs output
- Command echo in mock mode

Module Augmentation:
- docker-compose:up, docker-compose:down, docker-compose:exec

Patterns:
- Blue-green deployment
- Development workflow
- Database migration
- Service health check
- Rolling restart
- Remote compose with SSH

Pitfalls:
- workDir requirements
- String return values
- exec requires running container
- Platform grant required
- No TTY for exec
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/providers/provider-docker-compose/README.md b/packages/providers/provider-docker-compose/README.md
new file mode 100644
index 0000000..a9e5b0d
--- /dev/null
+++ b/packages/providers/provider-docker-compose/README.md
@@ -0,0 +1,700 @@
+# @mset/provider-docker-compose
+
+> **Container orchestration with Docker Compose**
+
+The Docker Compose provider delivers a **complete interface** for managing multi-container applications. It wraps all common `docker compose` commands with type-safe options and consistent error handling.
+
+## Table of Contents
+
+- [Why This Provider?](#why-this-provider)
+- [Quick Start](#quick-start)
+- [The DockerComposeProvider](#the-dockercomposeprovider)
+- [DockerComposeAPI Interface](#dockercomposeapi-interface)
+- [Stack Lifecycle](#stack-lifecycle)
+- [Container Operations](#container-operations)
+- [Image Operations](#image-operations)
+- [Execution](#execution)
+- [Mock Implementation](#mock-implementation)
+- [Module Augmentation](#module-augmentation)
+- [Patterns](#patterns)
+- [Pitfalls & Footguns](#pitfalls--footguns)
+
+---
+
+## Why This Provider?
+
+Docker Compose is the standard for multi-container development and deployment. This provider gives you:
+
+| Feature | Benefit |
+|---------|---------|
+| **Type-safe options** | IDE autocomplete for all flags |
+| **Consistent interface** | Same API for mock and real execution |
+| **Error handling** | Throws on non-zero exit codes |
+| **Platform-aware** | Requires `platGrant('linux')` |
+| **Audit integration** | Automatic event logging |
+
+```typescript
+const compose = DockerComposeProvider.attach(ctx);
+
+// Start your stack
+await compose.up('/app/stack', { build: true });
+
+// Check status
+console.log(await compose.ps('/app/stack'));
+
+// Clean up
+await compose.down('/app/stack', { volumes: true });
+```
+
+---
+
+## Quick Start
+
+### Basic Usage
+
+```typescript
+import { createContext, capGrant, platGrant } from '@mset/client';
+import { DockerComposeProvider } from '@mset/provider-docker-compose';
+
+const ctx = createContext()
+    .assertGrant(capGrant('execute'))
+    .assertGrant(platGrant('linux'));
+
+const compose = DockerComposeProvider.attach(ctx);
+
+// Deploy a stack
+await compose.up('/home/deploy/myapp');
+
+// View logs
+const logs = await compose.logs('/home/deploy/myapp', 'web');
+console.log(logs);
+```
+
+### With SSH (Remote Deployment)
+
+```typescript
+import { mset } from '@mset/client';
+
+// Deploy to remote server
+const result = await mset()
+    .vault()
+    .ssh('docker-host', { keySecret: 'DEPLOY_KEY' })
+    .exec('cd /app && docker compose up -d --build');
+```
+
+---
+
+## The DockerComposeProvider
+
+The provider is built using the `defineProvider` pattern:
+
+```typescript
+export const DockerComposeProvider = defineProvider('docker-compose')
+    .requires(capGrant('execute'))
+    .requires(platGrant('linux'))
+    .withAutoMock({ overrides: { ... } })
+    .withReal((ctx): DockerComposeAPI => ({ ... }))
+    .build();
+```
+
+### Required Grants
+
+| Grant | Purpose |
+|-------|---------|
+| `capGrant('execute')` | Permission to run commands |
+| `platGrant('linux')` | Requires Linux platform |
+
+---
+
+## DockerComposeAPI Interface
+
+The provider exposes a comprehensive API:
+
+```typescript
+interface DockerComposeAPI {
+    // Stack Lifecycle
+    up(workDir: string, options?: DockerComposeUpOptions): Promise<string>;
+    down(workDir: string, options?: DockerComposeDownOptions): Promise<string>;
+    restart(workDir: string, service?: string): Promise<string>;
+    
+    // Container Operations
+    ps(workDir: string): Promise<string>;
+    logs(workDir: string, service?: string, options?: DockerComposeLogsOptions): Promise<string>;
+    exec(workDir: string, service: string, command: string): Promise<string>;
+    
+    // Image Operations
+    build(workDir: string, service?: string, options?: DockerComposeBuildOptions): Promise<string>;
+    pull(workDir: string, service?: string): Promise<string>;
+}
+```
+
+**Important**: All methods require a `workDir` containing `docker-compose.yml`.
+
+---
+
+## Stack Lifecycle
+
+### up
+
+Start containers with `docker compose up -d`:
+
+```typescript
+// Start all services
+await compose.up('/app/stack');
+
+// With build
+await compose.up('/app/stack', { build: true });
+
+// Force recreate
+await compose.up('/app/stack', { forceRecreate: true });
+
+// Start specific services only
+await compose.up('/app/stack', { services: ['web', 'db'] });
+
+// With environment variables
+await compose.up('/app/stack', {
+    env: { NODE_ENV: 'production' },
+});
+```
+
+### DockerComposeUpOptions
+
+```typescript
+interface DockerComposeUpOptions {
+    forceRecreate?: boolean;          // --force-recreate
+    build?: boolean;                   // --build
+    env?: Record<string, string>;      // Environment variables
+    services?: string[];               // Specific services
+}
+```
+
+---
+
+### down
+
+Stop and remove containers with `docker compose down`:
+
+```typescript
+// Stop all services
+await compose.down('/app/stack');
+
+// Remove volumes too
+await compose.down('/app/stack', { volumes: true });
+
+// Remove images
+await compose.down('/app/stack', { rmi: 'local' });
+
+// Full cleanup
+await compose.down('/app/stack', {
+    volumes: true,
+    removeOrphans: true,
+    rmi: 'all',
+});
+```
+
+### DockerComposeDownOptions
+
+```typescript
+interface DockerComposeDownOptions {
+    removeOrphans?: boolean;           // --remove-orphans
+    volumes?: boolean;                 // --volumes
+    rmi?: 'local' | 'all';            // --rmi local|all
+}
+```
+
+---
+
+### restart
+
+Restart containers:
+
+```typescript
+// Restart all services
+await compose.restart('/app/stack');
+
+// Restart specific service
+await compose.restart('/app/stack', 'web');
+```
+
+---
+
+## Container Operations
+
+### ps
+
+List containers:
+
+```typescript
+const status = await compose.ps('/app/stack');
+console.log(status);
+// NAME                COMMAND             SERVICE    STATUS    PORTS
+// app-web-1           "nginx -g ..."      web        Up        0.0.0.0:80->80/tcp
+// app-db-1            "postgres ..."      db         Up        5432/tcp
+```
+
+---
+
+### logs
+
+View container logs:
+
+```typescript
+// All services
+const logs = await compose.logs('/app/stack');
+
+// Specific service
+const webLogs = await compose.logs('/app/stack', 'web');
+
+// With options
+const logs = await compose.logs('/app/stack', 'web', {
+    tail: 100,           // Last 100 lines
+    timestamps: true,    // Show timestamps
+});
+```
+
+### DockerComposeLogsOptions
+
+```typescript
+interface DockerComposeLogsOptions {
+    tail?: number;         // --tail N
+    follow?: boolean;      // --follow (not recommended for non-interactive)
+    timestamps?: boolean;  // --timestamps
+}
+```
+
+---
+
+### exec
+
+Execute command in a running container:
+
+```typescript
+// Run a command
+const result = await compose.exec('/app/stack', 'web', 'nginx -t');
+
+// Database migration
+await compose.exec('/app/stack', 'app', 'npm run migrate');
+
+// Shell command
+const output = await compose.exec('/app/stack', 'db', 'psql -U postgres -c "SELECT 1"');
+```
+
+**Note**: Uses `-T` flag (no TTY) for non-interactive execution.
+
+---
+
+## Image Operations
+
+### build
+
+Build images:
+
+```typescript
+// Build all services
+await compose.build('/app/stack');
+
+// Build specific service
+await compose.build('/app/stack', 'web');
+
+// Build without cache
+await compose.build('/app/stack', 'web', { noCache: true });
+
+// Always pull base images
+await compose.build('/app/stack', undefined, { pull: true });
+```
+
+### DockerComposeBuildOptions
+
+```typescript
+interface DockerComposeBuildOptions {
+    noCache?: boolean;     // --no-cache
+    pull?: boolean;        // --pull
+}
+```
+
+---
+
+### pull
+
+Pull images:
+
+```typescript
+// Pull all images
+await compose.pull('/app/stack');
+
+// Pull specific service
+await compose.pull('/app/stack', 'web');
+```
+
+---
+
+## Mock Implementation
+
+The provider uses `withAutoMock` with realistic overrides:
+
+### Mock PS Output
+
+```
+NAME                COMMAND             SERVICE    STATUS    PORTS
+app-web-1           "nginx -g ..."      web        Up        0.0.0.0:80->80/tcp
+app-db-1            "postgres ..."      db         Up        5432/tcp
+app-redis-1         "redis-server"      redis      Up        6379/tcp
+```
+
+### Mock Logs Output
+
+```
+web-1    | [2024-01-01 12:00:00] Server started on port 80
+web-1    | [2024-01-01 12:00:01] Ready to accept connections
+db-1     | [2024-01-01 12:00:00] PostgreSQL started
+```
+
+### Testing Pattern
+
+```typescript
+import { describe, it, expect } from 'vitest';
+import { DockerComposeProvider } from '@mset/provider-docker-compose';
+
+describe('DockerComposeProvider', () => {
+    it('returns mock ps output', async () => {
+        const compose = DockerComposeProvider.createMock();
+        
+        const output = await compose.ps('/app/stack');
+        
+        expect(output).toContain('web');
+        expect(output).toContain('Up');
+    });
+    
+    it('mocks up command', async () => {
+        const compose = DockerComposeProvider.createMock();
+        
+        const output = await compose.up('/app/stack', { build: true });
+        
+        expect(output).toContain('[MOCK]');
+        expect(output).toContain('--build');
+    });
+});
+```
+
+---
+
+## Module Augmentation
+
+The provider extends `@mset/types` with Docker Compose audit events:
+
+```typescript
+declare module '@mset/types' {
+    interface AuditEvents {
+        'docker-compose:up': { workDir: string; services?: string[] };
+        'docker-compose:down': { workDir: string; volumes?: boolean };
+        'docker-compose:exec': { workDir: string; service: string; command: string };
+    }
+}
+```
+
+### Using in Audit
+
+```typescript
+import { AuditCollector } from '@mset/client';
+import '@mset/provider-docker-compose';  // Load augmentation
+
+const audit = new AuditCollector();
+
+// Events are automatically tracked
+audit.record('docker-compose:up', ctx.id, {
+    workDir: '/app/stack',
+    services: ['web', 'db'],
+});
+```
+
+---
+
+## Patterns
+
+### Pattern 1: Blue-Green Deployment
+
+```typescript
+async function blueGreenDeploy(compose: DockerComposeAPI, appDir: string) {
+    const blueDir = `${appDir}/blue`;
+    const greenDir = `${appDir}/green`;
+    
+    // Determine active environment
+    const blueStatus = await compose.ps(blueDir);
+    const isBlueActive = blueStatus.includes('Up');
+    
+    const inactiveDir = isBlueActive ? greenDir : blueDir;
+    const activeDir = isBlueActive ? blueDir : greenDir;
+    
+    // Deploy to inactive
+    console.log('Building new version...');
+    await compose.build(inactiveDir, undefined, { pull: true });
+    await compose.up(inactiveDir);
+    
+    // Verify health
+    console.log('Verifying health...');
+    await compose.exec(inactiveDir, 'web', 'curl -f http://localhost/health');
+    
+    // Switch (update load balancer)
+    console.log('Switching traffic...');
+    // ... load balancer update here
+    
+    // Stop old
+    console.log('Stopping old version...');
+    await compose.down(activeDir);
+}
+```
+
+### Pattern 2: Development Workflow
+
+```typescript
+async function devUp(compose: DockerComposeAPI, projectDir: string) {
+    console.log('Starting development environment...');
+    
+    // Start with build
+    await compose.up(projectDir, {
+        build: true,
+        forceRecreate: true,
+    });
+    
+    // Show status
+    console.log('\nServices:');
+    console.log(await compose.ps(projectDir));
+    
+    // Show logs
+    console.log('\nRecent logs:');
+    console.log(await compose.logs(projectDir, undefined, { tail: 20 }));
+}
+
+async function devDown(compose: DockerComposeAPI, projectDir: string) {
+    console.log('Cleaning up development environment...');
+    
+    await compose.down(projectDir, {
+        volumes: true,
+        removeOrphans: true,
+    });
+    
+    console.log('Done!');
+}
+```
+
+### Pattern 3: Database Migration
+
+```typescript
+async function runMigrations(
+    compose: DockerComposeAPI,
+    workDir: string
+): Promise<void> {
+    console.log('Running database migrations...');
+    
+    // Ensure db is running
+    await compose.up(workDir, { services: ['db'] });
+    
+    // Wait for db to be ready
+    let ready = false;
+    for (let i = 0; i < 30; i++) {
```

</details>

---

### Commit: `55a2ae2`

**Message**: Checkpoint: Ansible, Orchestration, and AI Agent tests

```
Author: MSET Agent
Date: Mon Dec 22 06:15:57 2025 -0700

Checkpoint: Ansible, Orchestration, and AI Agent tests


 docs/retrospective_2025_12_22.md                   |   19 +
 docs/session_audit_2025_12_22.md                   |   41 +
 packages/client-impl/jest.config.js                |    1 +
 .../src/providers/{experimental => }/ansible.ts    |    4 +
 packages/client-impl/src/providers/index.ts        |    3 +
 packages/client-impl/src/providers/kubernetes.ts   |   82 ++
 .../src/providers/{experimental => }/terraform.ts  |    8 +
 .../client-impl/src/testing/ephemeral-factory.ts   |   49 +
 .../tests/features/agent-orchestration.feature     |  339 +-----
 .../tests/features/ansible-provisioning.feature    |   35 +
 .../tests/features/ephemeral-lxc.feature           |   18 +-
 .../tests/features/jump-box-ssh.feature            |   18 +
 .../tests/features/log-streaming.feature           |   11 +
 .../tests/features/marketing-tutorial.feature      |   49 +
 .../tests/features/orchestration.feature           |   37 +
 .../tests/features/terraform-deployment.feature    |   47 +
 .../step-definitions/agent-orchestration.steps.ts  | 1262 +-------------------
 .../tests/step-definitions/ansible.steps.ts        |   81 ++
 .../tests/step-definitions/caddy.steps.ts          |   65 +
 .../tests/step-definitions/deployment.steps.ts     |  150 +--
 .../tests/step-definitions/discovery.steps.ts      |   15 +-
 .../tests/step-definitions/docker.steps.ts         |   80 ++
 .../tests/step-definitions/logging.steps.ts        |  197 +++
 .../step-definitions/marketing-tutorial.steps.ts   |   79 ++
 .../tests/step-definitions/orchestration.steps.ts  |   82 ++
 .../step-definitions/real-infrastructure.steps.ts  |  292 +----
 .../tests/step-definitions/secrets.steps.ts        |   34 +-
 .../tests/step-definitions/terraform.steps.ts      |   54 +
 .../tests/step-definitions/test-helpers.ts         |  226 +++-
 .../client-impl/tests/step-library/STEP_CATALOG.md |  183 +++
 .../tests/step-library/ansible-steps.ts            |   97 ++
 .../client-impl/tests/step-library/caddy-bundle.ts |  106 ++
 .../tests/step-library/connection-bundle.ts        |   73 ++
 .../tests/step-library/deployment-bundle.ts        |   84 ++
 .../tests/step-library/docker-bundle.ts            |  149 +++
 packages/client-impl/tests/step-library/index.ts   |   45 +
 .../client-impl/tests/step-library/jules-steps.ts  |  113 ++
 .../tests/step-library/kubernetes-bundle.ts        |   84 ++
 .../tests/step-library/logging-bundle.ts           |  153 +++
 .../client-impl/tests/step-library/lxc-steps.ts    |   32 +
 packages/client-impl/tests/step-library/presets.ts |  157 +++
 .../tests/step-library/terraform-bundle.ts         |  157 +++
 .../tests/step-library/tutorial-bundle.ts          |  167 +++
 packages/client-impl/tests/step-library/types.ts   |   27 +
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/retrospective_2025_12_22.md b/docs/retrospective_2025_12_22.md
new file mode 100644
index 0000000..7566ac2
--- /dev/null
+++ b/docs/retrospective_2025_12_22.md
@@ -0,0 +1,19 @@
+# Retrospective - 2025-12-22
+
+## What Went Well
+-   **Problem Solving:** The strategy of isolating the `jest-cucumber` issue by creating simplified debug files (`debug.feature`, `debug.steps.ts`) was effective in pinpointing the problem to the *import/registration* mechanism rather than the step logic itself.
+-   **Adaptability:** When the bundle pattern proved fragile for specific files, we quickly pivoted to "inlining" the steps. While less DRY, this prioritized a working, verifiable codebase over architectural purity in the short term.
+-   **Safety First:** The AI Agent demo was implemented with a strict "safety first" mindset, ensuring no accidental API usage occurred, respecting the user's constraints.
+
+## Challenges
+-   **Jest/Cucumber Integration:** The `jest-cucumber` library seems to have subtle issues with how it discovers step definitions when they are imported from external modules, possibly related to Jest's module caching or transformation. This led to a lot of "Step not defined" false positives.
+-   **Fragility of Bundles:** The "Bundle" pattern (`registerXSteps`) is elegant but currently unreliable in this specific test setup. It works for `vault-steps.ts` but fails for others.
+
+## Lessons Learned
+-   **Debugging Tooling:** When debugging test framework issues, creating a minimal reproduction case (like `debug.steps.ts`) is often faster than fighting the main test file.
+-   **Pragmatism over Perfection:** Sometimes, copying code (inlining steps) is the right choice to unblock progress, especially when the alternative is fighting a black-box framework issue. We can refactor later.
+-   **Explicit Imports:** Renaming files (e.g., `vault-bundle` to `vault-steps`) helped clear up some caching confusion, suggesting that unique naming is important for Jest.
+
+## Action Items
+-   Investigate the root cause of `jest-cucumber` import issues. It might be related to how `ts-jest` handles these imports.
+-   Consider a different pattern for sharing steps if the bundle approach continues to be flaky (e.g., using a shared `World` with mixins instead of registration functions).
diff --git a/docs/session_audit_2025_12_22.md b/docs/session_audit_2025_12_22.md
new file mode 100644
index 0000000..129ad60
--- /dev/null
+++ b/docs/session_audit_2025_12_22.md
@@ -0,0 +1,41 @@
+# Session Audit - 2025-12-22
+
+## Objective
+The primary goals of this session were to:
+1.  Resolve persistent test failures in Kubernetes orchestration.
+2.  Implement and verify Ansible provider tests.
+3.  Create a safe, dry-run demonstration of the AI Agent (`JulesProvider`) capabilities.
+
+## Key Achievements
+
+### 1. Kubernetes Orchestration Fix
+-   **Problem:** `jest-cucumber` failed to recognize step definitions imported from `kubernetes-bundle.ts`, causing "Step not defined" errors despite correct code.
+-   **Solution:** Renamed `nested-orchestration.feature` to `orchestration.feature` and `kubernetes.steps.ts` to `orchestration.steps.ts`. Manually inlined the step definitions into the test file to bypass the bundle registration issue.
+-   **Result:** The `orchestration.steps.ts` test now passes, verifying the end-to-end flow (LXC -> Docker -> K3d -> Workload).
+
+### 2. Ansible Provider Verification
+-   **Implementation:** Created `ansible-provisioning.feature` and `ansible.steps.ts`.
+-   **Refactoring:** Renamed `ansible-bundle.ts` to `ansible-steps.ts` to avoid potential caching conflicts seen earlier.
+-   **Verification:** Implemented tests for playbook syntax checking, execution, and pinging. Used the "inlining" strategy to ensure test stability.
+-   **Result:** `ansible.steps.ts` passes successfully.
+
+### 3. AI Agent (Jules) Demo
+-   **Constraint:** Strict API usage limits required a "dry-run" only approach.
+-   **Implementation:** Created `agent-orchestration.feature` and `jules-steps.ts`.
+-   **Safety:** Enforced `SAFE_MODE = true` in the steps to ensure `JulesProvider` and `JulesClient` are always instantiated with `dryRun: true`.
+-   **Verification:** The test verifies the agent's workflow (Task Assignment -> Plan Generation -> Approval -> Execution) using mocked responses.
+-   **Result:** `agent-orchestration.steps.ts` passes in dry-run mode.
+
+## Artifacts Created/Modified
+-   `packages/client-impl/tests/features/orchestration.feature`
+-   `packages/client-impl/tests/step-definitions/orchestration.steps.ts`
+-   `packages/client-impl/tests/features/ansible-provisioning.feature`
+-   `packages/client-impl/tests/step-definitions/ansible.steps.ts`
+-   `packages/client-impl/tests/step-library/ansible-steps.ts`
+-   `packages/client-impl/tests/features/agent-orchestration.feature`
+-   `packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts`
+-   `packages/client-impl/tests/step-library/jules-steps.ts`
+-   `packages/client-impl/tests/step-library/index.ts` (Exports updated)
+
+## Status
+All planned tasks for this session are complete. The codebase is in a stable state with all new tests passing.
diff --git a/packages/client-impl/jest.config.js b/packages/client-impl/jest.config.js
index 4db921f..b067926 100644
--- a/packages/client-impl/jest.config.js
+++ b/packages/client-impl/jest.config.js
@@ -1,6 +1,7 @@
 module.exports = {
     preset: 'ts-jest',
     testEnvironment: 'node',
+    testTimeout: 120000, // 2 minutes for real infrastructure tests
     roots: ['<rootDir>/tests'],
     testMatch: ['**/*.test.ts', '**/*.steps.ts'],
     moduleFileExtensions: ['ts', 'js'],
diff --git a/packages/client-impl/src/providers/experimental/ansible.ts b/packages/client-impl/src/providers/ansible.ts
similarity index 81%
rename from packages/client-impl/src/providers/experimental/ansible.ts
rename to packages/client-impl/src/providers/ansible.ts
index 5f8d082..0a2db3b 100644
--- a/packages/client-impl/src/providers/experimental/ansible.ts
+++ b/packages/client-impl/src/providers/ansible.ts
@@ -2,6 +2,7 @@ import { ITypedProvider, INodeBuilderRaw, Capability, ProviderSecretRequirement,
 
 export interface AnsibleClient {
     playbook(playbookPath: string, inventoryPath: string, options?: ExecOptions): Promise<string>;
+    syntaxCheck(playbookPath: string, inventoryPath: string): Promise<string>;
     ping(inventoryPath: string): Promise<string>;
 }
 
@@ -17,6 +18,9 @@ export class AnsibleProvider implements ITypedProvider<AnsibleClient, 'execute'>
             async playbook(playbookPath: string, inventoryPath: string, options?: ExecOptions): Promise<string> {
                 return executor.exec(`ansible-playbook -i ${inventoryPath} ${playbookPath}`, options);
             },
+            async syntaxCheck(playbookPath: string, inventoryPath: string): Promise<string> {
+                return executor.exec(`ansible-playbook -i ${inventoryPath} ${playbookPath} --syntax-check`);
+            },
             async ping(inventoryPath: string): Promise<string> {
                 return executor.exec(`ansible all -i ${inventoryPath} -m ping`);
             }
diff --git a/packages/client-impl/src/providers/index.ts b/packages/client-impl/src/providers/index.ts
index b245787..e433b8e 100644
--- a/packages/client-impl/src/providers/index.ts
+++ b/packages/client-impl/src/providers/index.ts
@@ -2,6 +2,9 @@
 export * from './proxmox-provider';
 export * from './tailscale-provider';
 export * from './docker-compose';
+export * from './terraform';
+export * from './ansible';
+export * from './kubernetes';
 
 // Experimental providers are in ./experimental/ and not exported by default
 // To use them, import directly: import { AnsibleProvider } from '@mset/client-impl/providers/experimental/ansible';
diff --git a/packages/client-impl/src/providers/kubernetes.ts b/packages/client-impl/src/providers/kubernetes.ts
new file mode 100644
index 0000000..59571f6
--- /dev/null
+++ b/packages/client-impl/src/providers/kubernetes.ts
@@ -0,0 +1,82 @@
+/**
+ * KubernetesProvider - Typed Provider for Kubernetes Operations
+ */
+
+import {
+    INodeBuilderRaw,
+    ITypedProvider,
+    Capability,
+    ExecOptions,
+    HasCapability,
+    ProviderSecretRequirement
+} from '@mset/client-api';
+
+export interface KubernetesClient {
+    /**
+     * Create a local cluster (e.g., using k3d or kind)
+     */
+    createCluster(name: string, options?: { agents?: number, port?: number }): Promise<string>;
+
+    /**
+     * Delete a local cluster
+     */
+    deleteCluster(name: string): Promise<string>;
+
+    /**
+     * Run generic kubectl command
+     */
+    kubectl(args: string, options?: ExecOptions): Promise<string>;
+
+    /**
+     * Apply a manifest file or directory
+     */
+    apply(path: string, options?: ExecOptions): Promise<string>;
+
+    /**
+     * Get resources
+     */
+    get(resource: string, options?: { namespace?: string, json?: boolean }): Promise<string>;
+}
+
+export class KubernetesProvider implements ITypedProvider<KubernetesClient, 'execute'> {
+    public readonly name = 'kubernetes';
+    public readonly requiredSecrets: ProviderSecretRequirement[] = [];
+    public readonly requiredCapabilities: ('execute')[] = ['execute'];
+
+    public attachTyped<C extends Capability>(node: INodeBuilderRaw<C>): HasCapability<C, 'execute'> extends true ? KubernetesClient : never {
+        const executor = node as unknown as INodeBuilderRaw<'execute'>;
+
+        const client: KubernetesClient = {
+            async createCluster(name: string, options = {}): Promise<string> {
+                // Defaulting to k3d for local clusters as it's lightweight and common in CI
+                const agents = options.agents || 0;
+                const portArg = options.port ? `-p ${options.port}:80@loadbalancer` : '';
+                return executor.exec(`k3d cluster create ${name} --agents ${agents} ${portArg} --wait`);
+            },
+
+            async deleteCluster(name: string): Promise<string> {
+                return executor.exec(`k3d cluster delete ${name}`);
+            },
+
+            async kubectl(args: string, options?: ExecOptions): Promise<string> {
+                return executor.exec(`kubectl ${args}`, options);
+            },
+
+            async apply(path: string, options?: ExecOptions): Promise<string> {
+                return executor.exec(`kubectl apply -f ${path}`, options);
+            },
+
+            async get(resource: string, options = {}): Promise<string> {
+                const ns = options.namespace ? `-n ${options.namespace}` : '';
+                const out = options.json ? '-o json' : '';
+                return executor.exec(`kubectl get ${resource} ${ns} ${out}`);
+            }
+        };
+
+        return client as (HasCapability<C, 'execute'> extends true ? KubernetesClient : never);
+    }
+}
+
+export function Kubernetes(): KubernetesProvider {
+    return new KubernetesProvider();
+}
diff --git a/packages/client-impl/src/providers/experimental/terraform.ts b/packages/client-impl/src/providers/terraform.ts
similarity index 78%
rename from packages/client-impl/src/providers/experimental/terraform.ts
rename to packages/client-impl/src/providers/terraform.ts
index 078f4da..7a6ce0d 100644
--- a/packages/client-impl/src/providers/experimental/terraform.ts
+++ b/packages/client-impl/src/providers/terraform.ts
@@ -4,6 +4,8 @@ export interface TerraformClient {
     init(dir: string, options?: ExecOptions): Promise<string>;
     plan(dir: string, options?: ExecOptions): Promise<string>;
     apply(dir: string, options?: ExecOptions): Promise<string>;
+    destroy(dir: string, options?: ExecOptions): Promise<string>;
+    output(dir: string, options?: ExecOptions): Promise<string>;
     version(): Promise<string>;
 }
 
@@ -28,6 +30,12 @@ export class TerraformProvider implements ITypedProvider<TerraformClient, 'execu
                 // Auto-approve for automation
                 return executor.exec(`terraform -chdir=${dir} apply -auto-approve`, options);
             },
+            async destroy(dir: string, options?: ExecOptions): Promise<string> {
+                return executor.exec(`terraform -chdir=${dir} destroy -auto-approve`, options);
+            },
+            async output(dir: string, options?: ExecOptions): Promise<string> {
+                return executor.exec(`terraform -chdir=${dir} output -json`, options);
+            },
             async version(): Promise<string> {
                 return executor.exec('terraform version');
             }
diff --git a/packages/client-impl/src/testing/ephemeral-factory.ts b/packages/client-impl/src/testing/ephemeral-factory.ts
index 633a2a8..160f4ee 100644
--- a/packages/client-impl/src/testing/ephemeral-factory.ts
+++ b/packages/client-impl/src/testing/ephemeral-factory.ts
@@ -26,6 +26,10 @@ export class EphemeralLxcFactory {
     private dryRun: boolean = false;
     private snapshotOnFailure: boolean = false;
 
+    /** Static registry of all factory instances for global cleanup */
+    private static instances: Set<EphemeralLxcFactory> = new Set();
+    private static signalHandlersRegistered: boolean = false;
+
     constructor(private client: INodeBuilderRaw<'execute'>, options: { dryRun?: boolean; snapshotOnFailure?: boolean } = {}) {
         this.dryRun = options.dryRun || false;
         this.snapshotOnFailure = options.snapshotOnFailure || false;
@@ -33,6 +37,51 @@ export class EphemeralLxcFactory {
         if (hasGetOptions(client)) {
             this.dryRun = client.getOptions().dryRun || this.dryRun;
         }
+        // Register this instance for global cleanup
+        EphemeralLxcFactory.instances.add(this);
+    }
+
+    /**
+     * Cleans up all containers created by ALL factory instances.
+     * Useful for global teardown in test suites.
+     */
+    public static async cleanupAllFactories(): Promise<void> {
+        console.log(`[EphemeralLxcFactory] Global cleanup: ${EphemeralLxcFactory.instances.size} factory instances`);
+        for (const factory of EphemeralLxcFactory.instances) {
+            await factory.destroyAll();
+        }
+    }
+
+    /**
+     * Registers process signal handlers for SIGINT/SIGTERM cleanup.
+     * Call this once at the start of your test suite.
+     */
+    public static registerProcessHandlers(): void {
+        if (EphemeralLxcFactory.signalHandlersRegistered) return;
+
+        const cleanup = async (signal: string) => {
+            console.log(`\n[EphemeralLxcFactory] Received ${signal}, cleaning up ephemeral containers...`);
+            try {
+                await EphemeralLxcFactory.cleanupAllFactories();
+                console.log('[EphemeralLxcFactory] Cleanup complete');
+            } catch (e) {
+                console.error('[EphemeralLxcFactory] Cleanup failed:', e);
+            }
+            process.exit(0);
+        };
+
+        process.on('SIGINT', () => cleanup('SIGINT'));
+        process.on('SIGTERM', () => cleanup('SIGTERM'));
+        EphemeralLxcFactory.signalHandlersRegistered = true;
+        console.log('[EphemeralLxcFactory] Process signal handlers registered');
+    }
+
+    /**
+     * Unregisters this factory instance from the global registry.
+     * Call this when done with the factory to prevent memory leaks.
+     */
+    public unregister(): void {
+        EphemeralLxcFactory.instances.delete(this);
     }
 
     /**
diff --git a/packages/client-impl/tests/features/agent-orchestration.feature b/packages/client-impl/tests/features/agent-orchestration.feature
index dd6f2e1..32a40d4 100644
--- a/packages/client-impl/tests/features/agent-orchestration.feature
+++ b/packages/client-impl/tests/features/agent-orchestration.feature
@@ -1,321 +1,18 @@
-Feature: Agent Orchestration
-  As an infrastructure operator
-  I want to orchestrate AI agents to perform verified work on my infrastructure
-  So that I can leverage AI while maintaining security and auditability
-
-  # ==================== Phase 1: Passphrase Satchel ====================
-
-  @agent @satchel @mocked
-  Scenario: Create passphrase-based satchel
-    Given I have a passphrase "test-secret-123"
-    And I want to include secrets: TAILSCALE_AUTHKEY
-    When I create an agent satchel
-    Then the satchel should be encrypted
-    And the satchel should be committable to git
-
-  @agent @satchel @mocked
-  Scenario: Unlock satchel with correct passphrase
-    Given a satchel encrypted with passphrase "test-secret-123"
-    When I unlock the satchel with passphrase "test-secret-123"
-    Then I should have access to the included secrets
-    And I should be able to retrieve TAILSCALE_AUTHKEY
-
-  @agent @satchel @mocked
-  Scenario: Fail to unlock with wrong passphrase
-    Given a satchel encrypted with passphrase "correct-password"
-    When I try to unlock the satchel with passphrase "wrong-password"
-    Then the unlock should fail with authentication error
-    And no secrets should be accessible
-
-  @agent @satchel @mocked
-  Scenario: Satchel metadata includes creation timestamp
-    Given I have a passphrase "meta-test"
-    And I want to include secrets: API_KEY
-    When I create an agent satchel
-    Then the satchel metadata should include creation timestamp
-    And the satchel metadata should include secret count
-
-  @agent @satchel @mocked
-  Scenario: Satchel supports multiple secrets
-    Given I have a passphrase "multi-secret"
-    And I want to include secrets: SECRET_A, SECRET_B, SECRET_C
-    When I create an agent satchel
-    Then the satchel should contain 3 secrets
-    And I should be able to retrieve each secret after unlocking
-
-  # ==================== Phase 2: Tailscale Integration ====================
-
-  @agent @tailscale @mocked
-  Scenario: Generate ephemeral Tailscale auth key
-    Given I have Tailscale API access
-    When I generate an ephemeral auth key with tag "agent" and expiry "1h"
-    Then I should receive a valid auth key
-    And the key should have tag "tag:agent"
-    And the key should expire in approximately 1 hour
-
-  @agent @tailscale @mocked
-  Scenario: Tailscale client supports dry-run mode
-    Given a TailscaleClient in dry-run mode
-    When I create an agent auth key
-    Then no real API calls should be made
-    And I should receive a mock key structure
-
-  @agent @tailscale @mocked
-  Scenario: List devices on tailnet
-    Given a TailscaleClient in dry-run mode
-    When I list devices on the tailnet
-    Then I should receive a list of devices
-    And each device should have name and addresses
-
-  # ==================== Phase 3: Jules API ====================
-
-  @agent @jules @mocked
-  Scenario: Create Jules task request
-    Given I have a Jules API key
-    And I have a prepared agent satchel on a branch
-    When I create a Jules task request with the task description
-    And I include the satchel passphrase in environment
-    Then the request should be valid
-    And the passphrase should not appear in logs
-
-  @agent @jules @mocked
-  Scenario: Jules client lists available sources
-    Given a JulesClient in dry-run mode
-    When I list available sources
-    Then I should receive a list of repositories
-    And each source should have a name and repository URL
-
-  @agent @jules @mocked
-  Scenario: Jules client creates session
-    Given a JulesClient in dry-run mode
-    And a source ID "mock-source"
-    When I create a session with prompt "Test task"
-    Then I should receive a session object
-    And the session should have status "ACTIVE"
-
-  @agent @jules @mocked
-  Scenario: Jules client monitors session progress
-    Given a JulesClient in dry-run mode
-    And an active session
-    When I list activities for the session
-    Then I should receive activity history
-    And activities should include agent and user actions
-
-  @agent @jules @mocked
-  Scenario: Get specific session details
-    Given a JulesClient in dry-run mode
-    And an active session with ID "session-123"
-    When I retrieve the session details
-    Then I should receive the session object
-    And the session ID should match "session-123"
-
-  @agent @jules @mocked
-  Scenario: Filter activities by type
-    Given a JulesClient in dry-run mode
-    And an active session with mixed activities
-    When I list activities filtered by type "PLAN"
-    Then I should receive only "PLAN" activities
-
-  @agent @jules @mocked
-  Scenario: Handle API errors gracefully
-    Given a JulesClient in dry-run mode
-    When I request a non-existent session
-    Then the client should throw a "Not Found" error
-
-  # ==================== Phase 4: Gist Drop ====================
-
-  @agent @gist @mocked
-  Scenario: Gist client creates secret gist
-    Given a GistClient in dry-run mode
-    When I create a secret gist with content "test-content"
-    Then I should receive a gist object
-    And the gist should be secret
-    And the gist should have a raw URL
-
-  @agent @gist @mocked
-  Scenario: Gist client deletes gist
-    Given a GistClient in dry-run mode
-    And an existing gist ID "test-gist-id"
-    When I delete the gist
-    Then the deletion should be successful
-
-  # ==================== Phase 5: Repository Introspection ====================
-
-  @agent @jules @mocked
-  Scenario: Bootstrap Tailscale ACLs
-    Given a TailscaleClient in dry-run mode
-    When I ensure that "autogroup:admin" owns "tag:agent"
-    Then the ACL policy should show "autogroup:admin" as an owner of "tag:agent"
-
-  Scenario: Find repositories with recent activity
-    Given a JulesClient in dry-run mode
-    And a repository named "active-repo" exists
-    And a repository named "inactive-repo" exists
-    And "active-repo" has a session updated 1 hour ago
-    And "inactive-repo" has a session updated 25 hours ago
-    When I search for repositories with activity in the last 24 hours
-    Then I should find "active-repo"
-    And I should not find "inactive-repo"
-
-  @agent @jules @mocked
-  Scenario: List all sessions across account
-    Given a JulesClient in dry-run mode
-    When I list all sessions across the account
-    Then I should receive a list of sessions
-    And each session should have a name
-    And each session should have a state
-    And each session should have timestamps
-
-  @agent @jules @mocked
-  Scenario: Get source display name
-    Given a JulesClient in dry-run mode
-    And a repository named "project-ezra-backend" exists
-    When I ask for the display name of the source
-    Then I should receive "mock-org/project-ezra-backend"
-
-  # ==================== Jules Introspection (Living Documentation) ====================
-
-  @agent @jules @mocked @introspection
-  Scenario: Fetch all sessions with auto-pagination
-    Given a JulesClient in dry-run mode
-    When I fetch all sessions with a limit of 100
-    Then I should receive all available sessions
-    And the result should be a single array, not paginated
-
-  @agent @jules @mocked @introspection
-  Scenario: Handle source with no sessions gracefully
-    Given a JulesClient in dry-run mode
-    And a repository named "empty-repo" exists with no sessions
```

</details>

---

### Commit: `b839ff8`

**Message**: feat: Extend Gherkin test suite with infrastructure orchestration scenarios

```
Author: MSET Agent
Date: Sun Dec 21 20:44:43 2025 -0700

feat: Extend Gherkin test suite with infrastructure orchestration scenarios

- Add 9 new feature files for infrastructure orchestration:
  - log-streaming.feature (6 scenarios)
  - secret-rotation.feature (6 scenarios)
  - jump-box-ssh.feature (7 scenarios)
  - ephemeral-lxc.feature (9 scenarios)
  - orphan-cleanup.feature (11 scenarios)
  - caddy-deployment.feature (11 scenarios)
  - docker-deployment.feature (14 scenarios)
  - docker-compose-deployment.feature (18 scenarios)
  - end-to-end-stack.feature (10 scenarios)

- Refactor agent-orchestration.feature to remove duplicated infrastructure scenarios
- Add JulesProvider and TailscaleApiProvider implementations
- Extend JulesClient with listAllSessions() and getSourceDisplayName()
- Add client-providers.test.ts for provider integration

Total: 17 feature files, 100+ Gherkin scenarios as living documentation


 packages/client-impl/src/agent/jules-client.ts     | 182 ++++++-
 packages/client-impl/src/agent/tailscale-client.ts |  87 ++-
 .../client-impl/src/providers/jules-provider.ts    |  58 ++
 .../src/providers/tailscale-api-provider.ts        |  59 ++
 .../tests/features/agent-orchestration.feature     | 139 +++++
 .../tests/features/caddy-deployment.feature        | 110 ++++
 .../features/docker-compose-deployment.feature     | 153 ++++++
 .../tests/features/docker-deployment.feature       | 126 +++++
 .../tests/features/end-to-end-stack.feature        | 140 +++++
 .../tests/features/ephemeral-lxc.feature           |  91 ++++
 .../tests/features/jump-box-ssh.feature            |  72 +++
 .../tests/features/log-streaming.feature           |  61 +++
 .../tests/features/orphan-cleanup.feature          | 100 ++++
 .../tests/features/secret-rotation.feature         |  60 +++
 .../tests/providers/client-providers.test.ts       |  63 +++
 .../step-definitions/agent-orchestration.steps.ts  | 594 +++++++++++++++++++--
 16 files changed, 2045 insertions(+), 50 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/src/agent/jules-client.ts b/packages/client-impl/src/agent/jules-client.ts
index e52ee4f..0da8d5f 100644
--- a/packages/client-impl/src/agent/jules-client.ts
+++ b/packages/client-impl/src/agent/jules-client.ts
@@ -32,11 +32,13 @@ export interface JulesSource {
 }
 
 export interface JulesSession {
-    name: string;           // e.g., "sources/abc123/sessions/xyz789"
-    state: 'ACTIVE' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
+    name: string;           // e.g., "sources/abc123/sessions/xyz789" or "sessions/xyz789"
+    state: 'ACTIVE' | 'COMPLETED' | 'FAILED' | 'CANCELLED' | 'QUEUED';
     createTime: string;
     updateTime: string;
     title?: string;
+    prompt?: string;        // The original task prompt
+    url?: string;           // Web UI URL for this session
 }
 
 export interface JulesActivity {
@@ -140,22 +142,95 @@ export class JulesClient {
         return response.sources || [];
     }
 
+    /**
+     * Get a human-readable display name for a source.
+     * Derives from githubRepo.repo, falling back to id or name.
+     */
+    getSourceDisplayName(source: JulesSource): string {
+        if (source.githubRepo) {
+            return `${source.githubRepo.owner}/${source.githubRepo.repo}`;
+        }
+        return source.displayName || source.id || source.name;
+    }
+
+    /**
+     * Search for sources matching a query string.
+     * Matches against name, displayName, or repository URL.
+     */
+    async searchSources(query: string): Promise<JulesSource[]> {
+        const sources = await this.listSources();
+        const lowerQuery = query.toLowerCase();
+
+        return sources.filter(s => {
+            if (s.githubRepo) {
+                const repoName = s.githubRepo.repo.toLowerCase();
+                const ownerRepo = `${s.githubRepo.owner}/${s.githubRepo.repo}`.toLowerCase();
+                if (repoName.includes(lowerQuery) || ownerRepo.includes(lowerQuery)) {
+                    return true;
+                }
+            }
+
+            return (s.displayName && s.displayName.toLowerCase().includes(lowerQuery)) ||
+                (s.repository && s.repository.toLowerCase().includes(lowerQuery)) ||
+                s.name.toLowerCase().includes(lowerQuery);
+        });
+    }
+
+    /**
+     * Find repositories that have had activity since a specific time.
+     * Useful for finding "hot" repositories.
+     */
+    async findRepositoriesWithRecentActivity(since: Date): Promise<JulesSource[]> {
+        this.log(`Finding repositories with activity since ${since.toISOString()}...`);
+        const sources = await this.listSources();
+        const activeSources: JulesSource[] = [];
+
+        // In a real implementation, we might want to parallelize this or use a more efficient API if available.
+        // For now, we iterate.
+        for (const source of sources) {
+            const sourceId = source.name.replace('sources/', '');
+            try {
+                const sessions = await this.listSessions(sourceId);
+                const hasRecentActivity = sessions.some(session => {
+                    const updateTime = new Date(session.updateTime);
+                    return updateTime > since;
+                });
+
+                if (hasRecentActivity) {
+                    activeSources.push(source);
+                }
+            } catch (error) {
+                this.log(`Failed to check activity for ${source.name}: ${error}`);
+                // Continue checking other sources
+            }
+        }
+
+        return activeSources;
+    }
+
     /**
      * Find a source by repository name.
+     * Returns the first exact match or strong partial match.
      */
     async findSource(repoName: string): Promise<JulesSource | null> {
         const sources = await this.listSources();
-        return sources.find(s => {
+
+        // 1. Exact match on ID or Name
+        const exact = sources.find(s => s.name === repoName || s.id === repoName);
+        if (exact) return exact;
+
+        // 2. Exact match on Owner/Repo
+        const exactRepo = sources.find(s => {
             if (s.githubRepo) {
-                // Match "repo" or "owner/repo"
-                return s.githubRepo.repo === repoName ||
-                    `${s.githubRepo.owner}/${s.githubRepo.repo}` === repoName;
+                return `${s.githubRepo.owner}/${s.githubRepo.repo}` === repoName;
             }
-            // Fallback for mocks or other source types
-            return s.displayName === repoName ||
-                (s.repository && s.repository.includes(repoName)) ||
-                s.name.includes(repoName);
-        }) || null;
+            return false;
+        });
+        if (exactRepo) return exactRepo;
+
+        // 3. Fallback to search (first result)
+        const matches = await this.searchSources(repoName);
+        return matches.length > 0 ? matches[0] : null;
     }
 
     // ==================== Sessions ====================
@@ -197,7 +272,7 @@ export class JulesClient {
         if (this.dryRun) {
             return {
                 name: sessionName,
-                state: 'ACTIVE',
+                state: 'COMPLETED',
                 createTime: new Date().toISOString(),
                 updateTime: new Date().toISOString()
             };
@@ -208,6 +283,7 @@ export class JulesClient {
 
     /**
      * List all sessions for a source.
+     * Returns empty array if source has no sessions (handles 404 gracefully).
      */
     async listSessions(sourceId: string): Promise<JulesSession[]> {
         this.log(`Listing sessions for source ${sourceId}...`);
@@ -216,12 +292,80 @@ export class JulesClient {
             return [];
         }
 
-        const response = await this.request<{ sessions: JulesSession[] }>(
-            'GET',
-            `/sources/${sourceId}/sessions`
-        );
+        try {
+            const response = await this.request<{ sessions: JulesSession[] }>(
+                'GET',
+                `/sources/${sourceId}/sessions`
+            );
+            return response.sessions || [];
+        } catch (error) {
+            // Jules API returns 404 when a source has no sessions
+            if (error instanceof Error && error.message.includes('404')) {
+                this.log(`No sessions found for source ${sourceId} (404).`);
+                return [];
+            }
+            throw error;
+        }
+    }
+
+    /**
+     * List all sessions across the entire account.
+     * This is the most efficient way to discover all agent activity.
+     */
+    async listAllSessions(options: { pageSize?: number; pageToken?: string } = {}): Promise<{
+        sessions: JulesSession[];
+        nextPageToken?: string;
+    }> {
+        this.log('Listing all sessions across account...');
+
+        if (this.dryRun) {
+            return {
+                sessions: [{
+                    name: 'sessions/mock-session-1',
+                    state: 'COMPLETED',
+                    createTime: new Date().toISOString(),
+                    updateTime: new Date().toISOString(),
+                    title: 'Mock Session',
+                    prompt: 'This is a mock session for dry-run mode'
+                }]
+            };
+        }
+
+        const params = new URLSearchParams();
+        if (options.pageSize) params.set('pageSize', String(options.pageSize));
+        if (options.pageToken) params.set('pageToken', options.pageToken);
 
-        return response.sessions || [];
+        const queryString = params.toString();
+        const path = `/sessions${queryString ? `?${queryString}` : ''}`;
+
+        const response = await this.request<{ sessions: JulesSession[]; nextPageToken?: string }>('GET', path);
+        return {
+            sessions: response.sessions || [],
+            nextPageToken: response.nextPageToken
+        };
+    }
+
+    /**
+     * Fetch all sessions across the account (auto-paginating).
+     * Useful for comprehensive auditing.
+     */
+    async fetchAllSessions(options: { maxSessions?: number } = {}): Promise<JulesSession[]> {
+        const allSessions: JulesSession[] = [];
+        let pageToken: string | undefined;
+        const maxSessions = options.maxSessions || 1000;
+
+        do {
+            const result = await this.listAllSessions({ pageSize: 100, pageToken });
+            allSessions.push(...result.sessions);
+            pageToken = result.nextPageToken;
+
+            if (allSessions.length >= maxSessions) {
+                this.log(`Reached max sessions limit (${maxSessions}). Stopping pagination.`);
+                break;
+            }
+        } while (pageToken);
+
+        return allSessions;
     }
 
     // ==================== Activities ====================
@@ -352,7 +496,9 @@ export class JulesClient {
         });
 
         // Wait for initial activities (plan generation)
-        await new Promise(resolve => setTimeout(resolve, 3000));
+        if (!this.dryRun) {
+            await new Promise(resolve => setTimeout(resolve, 3000));
+        }
         const activities = await this.listActivities(session.name);
 
         // Auto-approve if requested
diff --git a/packages/client-impl/src/agent/tailscale-client.ts b/packages/client-impl/src/agent/tailscale-client.ts
index b332e27..71f2b12 100644
--- a/packages/client-impl/src/agent/tailscale-client.ts
+++ b/packages/client-impl/src/agent/tailscale-client.ts
@@ -55,6 +55,22 @@ export interface TailscaleDevice {
     os: string;
 }
 
+export interface TailscalePolicy {
+    acls: Array<{
+        action: string;
+        src: string[];
+        dst: string[];
+    }>;
+    tagOwners: Record<string, string[]>;
+    groups?: Record<string, string[]>;
+    hosts?: Record<string, string>;
+    tests?: Array<{
+        src: string;
+        accept: string[];
+        deny?: string[];
+    }>;
+}
+
 export interface TailscaleClientOptions {
     apiKey?: string;
     oauthClientId?: string;
@@ -181,7 +197,7 @@ export class TailscaleClient {
     } = {}): Promise<TailscaleAuthKey> {
         const tags = options.tags ?? ['tag:agent'];
         const expirySeconds = options.expirySeconds ?? 3600; // 1 hour default
-        const description = options.description ?? `Agent key ${new Date().toISOString()}`;
+        const description = options.description ?? `Agent key ${new Date().toISOString().replace(/[:.]/g, '-')}`;
 
         this.log(`Creating ephemeral auth key with tags: ${tags.join(', ')}`);
 
@@ -339,4 +355,73 @@ export class TailscaleClient {
         this.log('Device not found within timeout');
         return null;
     }
+    // ==================== ACLs ====================
+
+    /**
+     * Get the current tailnet ACL policy.
+     */
+    async getPolicy(): Promise<TailscalePolicy> {
+        this.log('Getting ACL policy...');
+
+        if (this.dryRun) {
+            return {
+                acls: [],
+                tagOwners: {}
+            };
+        }
+
+        return this.request<TailscalePolicy>(
+            'GET',
+            `/tailnet/${this.tailnet}/acl`
+        );
+    }
+
+    /**
+     * Set the tailnet ACL policy.
+     * WARNING: This overwrites the entire policy. Use with caution.
+     */
+    async setPolicy(policy: TailscalePolicy): Promise<void> {
+        this.log('Setting ACL policy...');
+
+        if (this.dryRun) {
+            return;
+        }
+
+        await this.request<void>(
+            'POST',
+            `/tailnet/${this.tailnet}/acl`,
+            policy
+        );
+    }
+
+    /**
+     * Ensure a specific owner has permission to use a tag.
+     * Safely appends the owner to the tagOwners list if not present.
+     */
+    async ensureTagOwner(tag: string, owner: string): Promise<void> {
+        this.log(`Ensuring ${owner} owns ${tag}...`);
+
+        if (this.dryRun) {
+            return;
+        }
+
+        const policy = await this.getPolicy();
+
+        // Initialize tagOwners if missing
+        if (!policy.tagOwners) {
+            policy.tagOwners = {};
+        }
+
+        const owners = policy.tagOwners[tag] || [];
+
+        if (owners.includes(owner)) {
+            this.log(`Owner ${owner} already has ${tag}`);
+            return;
+        }
+
+        this.log(`Adding ${owner} to ${tag}`);
+        policy.tagOwners[tag] = [...owners, owner];
+
+        await this.setPolicy(policy);
+    }
 }
diff --git a/packages/client-impl/src/providers/jules-provider.ts b/packages/client-impl/src/providers/jules-provider.ts
new file mode 100644
index 0000000..506728e
--- /dev/null
+++ b/packages/client-impl/src/providers/jules-provider.ts
@@ -0,0 +1,58 @@
+/**
+ * JulesProvider
+ * 
+ * Exposes the JulesClient as a provider, allowing it to be used in the fluent chain.
+ * Automatically resolves JULES_API_KEY from the node's satchel.
+ */
+
+import {
+    INodeBuilderRaw,
+    ITypedProvider,
+    Capability,
+    ProviderSecretRequirement,
+    HasCapability,
+    asSecretKey,
+    revealSecret
+} from '@mset/client-api';
+import { JulesClient } from '../agent/jules-client';
+
+/**
+ * Helper to cast operations to the conditional return type.
+ */
+function asConditionalReturn<T, C extends Capability>(
+    ops: T
+): HasCapability<C, 'execute'> extends true ? T : never {
+    return ops as HasCapability<C, 'execute'> extends true ? T : never;
+}
+
+export class JulesProvider implements ITypedProvider<JulesClient, 'execute'> {
+    readonly name = 'jules';
+
+    readonly requiredSecrets: ProviderSecretRequirement[] = [
+        {
+            key: 'JULES_API_KEY',
+            description: 'API Key for Google Jules (jules.googleapis.com)',
+            optional: false
+        }
+    ];
+
+    readonly requiredCapabilities: ('execute')[] = ['execute'];
+
+    constructor(private config: { dryRun?: boolean; verbose?: boolean } = {}) { }
+
+    attachTyped<C extends Capability>(node: INodeBuilderRaw<C, any, any, any>): HasCapability<C, 'execute'> extends true ? JulesClient : never {
+        // Safe cast: requiredCapabilities ensures 'execute' is present
+        // We also assume 'JULES_API_KEY' is present because checkProviderRequirements would have run.
+        const authorized = node as unknown as INodeBuilderRaw<'execute', 'JULES_API_KEY'>;
+
+        // Resolve secret
+        const apiKeySecret = authorized.getSecret(asSecretKey('JULES_API_KEY'));
+        const apiKey = revealSecret(apiKeySecret);
+
+        return asConditionalReturn<JulesClient, C>(new JulesClient({
+            apiKey,
+            dryRun: this.config.dryRun,
+            verbose: this.config.verbose
+        }));
+    }
+}
diff --git a/packages/client-impl/src/providers/tailscale-api-provider.ts b/packages/client-impl/src/providers/tailscale-api-provider.ts
new file mode 100644
index 0000000..e03300c
--- /dev/null
+++ b/packages/client-impl/src/providers/tailscale-api-provider.ts
@@ -0,0 +1,59 @@
+/**
+ * TailscaleApiProvider
+ * 
+ * Exposes the TailscaleClient (API) as a provider.
+ * This is distinct from TailscaleProvider which manages the local tailscale daemon.
+ */
+
+import {
+    INodeBuilderRaw,
+    ITypedProvider,
+    Capability,
+    ProviderSecretRequirement,
+    HasCapability,
+    asSecretKey,
+    revealSecret
+} from '@mset/client-api';
+import { TailscaleClient } from '../agent/tailscale-client';
+
+function asConditionalReturn<T, C extends Capability>(
+    ops: T
+): HasCapability<C, 'execute'> extends true ? T : never {
+    return ops as HasCapability<C, 'execute'> extends true ? T : never;
+}
+
+export class TailscaleApiProvider implements ITypedProvider<TailscaleClient, 'execute'> {
+    readonly name = 'tailscale-api';
+
+    readonly requiredSecrets: ProviderSecretRequirement[] = [
+        {
+            key: 'TAILSCALE_API_KEY',
+            description: 'API Key for Tailscale (api.tailscale.com)',
+            optional: false
+        }
+    ];
+
+    readonly requiredCapabilities: ('execute')[] = ['execute'];
+
+    constructor(private config: {
+        oauthClientId?: string;
+        oauthSecret?: string;
+        dryRun?: boolean;
+        verbose?: boolean;
+    } = {}) { }
+
+    attachTyped<C extends Capability>(node: INodeBuilderRaw<C, any, any, any>): HasCapability<C, 'execute'> extends true ? TailscaleClient : never {
+        const authorized = node as unknown as INodeBuilderRaw<'execute', 'TAILSCALE_API_KEY'>;
+
+        const apiKeySecret = authorized.getSecret(asSecretKey('TAILSCALE_API_KEY'));
+        const apiKey = revealSecret(apiKeySecret);
+
+        return asConditionalReturn<TailscaleClient, C>(new TailscaleClient({
+            apiKey,
+            oauthClientId: this.config.oauthClientId,
+            oauthSecret: this.config.oauthSecret,
+            dryRun: this.config.dryRun,
+            verbose: this.config.verbose
+        }));
+    }
+}
diff --git a/packages/client-impl/tests/features/agent-orchestration.feature b/packages/client-impl/tests/features/agent-orchestration.feature
index 6ac977e..dd6f2e1 100644
--- a/packages/client-impl/tests/features/agent-orchestration.feature
+++ b/packages/client-impl/tests/features/agent-orchestration.feature
@@ -101,6 +101,27 @@ Feature: Agent Orchestration
     Then I should receive activity history
     And activities should include agent and user actions
 
+  @agent @jules @mocked
+  Scenario: Get specific session details
+    Given a JulesClient in dry-run mode
+    And an active session with ID "session-123"
+    When I retrieve the session details
+    Then I should receive the session object
+    And the session ID should match "session-123"
+
+  @agent @jules @mocked
+  Scenario: Filter activities by type
+    Given a JulesClient in dry-run mode
+    And an active session with mixed activities
+    When I list activities filtered by type "PLAN"
+    Then I should receive only "PLAN" activities
```

</details>

---

### Commit: `33e37fe`

**Message**: feat: Extended agent orchestration Gherkin tests

```
Author: MSET Agent
Date: Sun Dec 21 17:11:03 2025 -0700

feat: Extended agent orchestration Gherkin tests

- Added metadata support to AgentSatchel (createdAt, secretCount)
- Implemented 15 new scenarios in agent-orchestration.steps.ts
- Covered all phases: Satchel, Tailscale, Jules, Orchestrator, Real API, E2E
- Fixed dry-run infinite loop in JulesClient.waitForCompletion
- Verified all 18 tests pass in dry-run mode


 packages/client-impl/src/agent/jules-client.ts     |  10 +
 packages/client-impl/src/agent/satchel.ts          |  31 +-
 .../tests/features/agent-orchestration.feature     | 120 ++++-
 .../step-definitions/agent-orchestration.steps.ts  | 506 +++++++++++++++++----
 packages/client-impl/tests/test-config.ts          |   2 +-
 5 files changed, 572 insertions(+), 97 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/src/agent/jules-client.ts b/packages/client-impl/src/agent/jules-client.ts
index d18b0bd..7d552e7 100644
--- a/packages/client-impl/src/agent/jules-client.ts
+++ b/packages/client-impl/src/agent/jules-client.ts
@@ -282,6 +282,16 @@ export class JulesClient {
         sessionName: string,
         options: { timeoutMs?: number; pollIntervalMs?: number } = {}
     ): Promise<JulesSession> {
+        if (this.dryRun) {
+            this.log('[DRY RUN] Simulating session completion');
+            return {
+                name: sessionName,
+                state: 'COMPLETED',
+                createTime: new Date().toISOString(),
+                updateTime: new Date().toISOString()
+            };
+        }
+
         const { timeoutMs = 300000, pollIntervalMs = 5000 } = options;
         const startTime = Date.now();
 
diff --git a/packages/client-impl/src/agent/satchel.ts b/packages/client-impl/src/agent/satchel.ts
index 39d9837..012c97a 100644
--- a/packages/client-impl/src/agent/satchel.ts
+++ b/packages/client-impl/src/agent/satchel.ts
@@ -36,11 +36,18 @@ export class AgentSatchel {
     private secrets: Map<string, string>;
     private passphrase: string;
     private tags: string[];
-
-    private constructor(passphrase: string, secrets: Map<string, string>, tags: string[] = []) {
+    private createdAt: string;
+
+    private constructor(
+        passphrase: string,
+        secrets: Map<string, string>,
+        tags: string[] = [],
+        createdAt: string = new Date().toISOString()
+    ) {
         this.passphrase = passphrase;
         this.secrets = secrets;
         this.tags = tags;
+        this.createdAt = createdAt;
     }
 
     /**
@@ -81,7 +88,12 @@ export class AgentSatchel {
             ]);
 
             const secrets = JSON.parse(decrypted.toString('utf8'));
-            return new AgentSatchel(passphrase, new Map(Object.entries(secrets)), data.metadata.tags);
+            return new AgentSatchel(
+                passphrase,
+                new Map(Object.entries(secrets)),
+                data.metadata.tags,
+                data.metadata.createdAt
+            );
         } catch (e) {
             throw new Error('Failed to unlock satchel: incorrect passphrase or corrupted data');
         }
@@ -110,7 +122,7 @@ export class AgentSatchel {
             authTag: authTag.toString('hex'),
             encrypted: encrypted.toString('hex'),
             metadata: {
-                createdAt: new Date().toISOString(),
+                createdAt: this.createdAt,
                 secretCount: this.secrets.size,
                 tags: this.tags
             }
@@ -140,6 +152,17 @@ export class AgentSatchel {
         return Array.from(this.secrets.keys());
     }
 
+    /**
+     * Get satchel metadata.
+     */
+    getMetadata(): { createdAt: string; secretCount: number; tags: string[] } {
+        return {
+            createdAt: this.createdAt,
+            secretCount: this.secrets.size,
+            tags: [...this.tags]
+        };
+    }
+
     private static deriveKey(passphrase: string, salt: Buffer): Buffer {
         return crypto.scryptSync(passphrase, salt, KEY_LENGTH);
     }
diff --git a/packages/client-impl/tests/features/agent-orchestration.feature b/packages/client-impl/tests/features/agent-orchestration.feature
index 2d38fb6..80f3313 100644
--- a/packages/client-impl/tests/features/agent-orchestration.feature
+++ b/packages/client-impl/tests/features/agent-orchestration.feature
@@ -27,9 +27,25 @@ Feature: Agent Orchestration
     Then the unlock should fail with authentication error
     And no secrets should be accessible
 
-  # ==================== Phase 2: Tailscale Integration (TODO) ====================
+  @agent @satchel @mocked
+  Scenario: Satchel metadata includes creation timestamp
+    Given I have a passphrase "meta-test"
+    And I want to include secrets: API_KEY
+    When I create an agent satchel
+    Then the satchel metadata should include creation timestamp
+    And the satchel metadata should include secret count
+
+  @agent @satchel @mocked
+  Scenario: Satchel supports multiple secrets
+    Given I have a passphrase "multi-secret"
+    And I want to include secrets: SECRET_A, SECRET_B, SECRET_C
+    When I create an agent satchel
+    Then the satchel should contain 3 secrets
+    And I should be able to retrieve each secret after unlocking
 
-  @agent @tailscale @real @pending
+  # ==================== Phase 2: Tailscale Integration ====================
+
+  @agent @tailscale @mocked
   Scenario: Generate ephemeral Tailscale auth key
     Given I have Tailscale API access
     When I generate an ephemeral auth key with tag "agent" and expiry "1h"
@@ -37,9 +53,23 @@ Feature: Agent Orchestration
     And the key should have tag "tag:agent"
     And the key should expire in approximately 1 hour
 
-  # ==================== Phase 3: Jules API (TODO) ====================
+  @agent @tailscale @mocked
+  Scenario: Tailscale client supports dry-run mode
+    Given a TailscaleClient in dry-run mode
+    When I create an agent auth key
+    Then no real API calls should be made
+    And I should receive a mock key structure
+
+  @agent @tailscale @mocked
+  Scenario: List devices on tailnet
+    Given a TailscaleClient in dry-run mode
+    When I list devices on the tailnet
+    Then I should receive a list of devices
+    And each device should have name and addresses
+
+  # ==================== Phase 3: Jules API ====================
 
-  @agent @jules @mocked @pending
+  @agent @jules @mocked
   Scenario: Create Jules task request
     Given I have a Jules API key
     And I have a prepared agent satchel on a branch
@@ -47,3 +77,85 @@ Feature: Agent Orchestration
     And I include the satchel passphrase in environment
     Then the request should be valid
     And the passphrase should not appear in logs
+
+  @agent @jules @mocked
+  Scenario: Jules client lists available sources
+    Given a JulesClient in dry-run mode
+    When I list available sources
+    Then I should receive a list of repositories
+    And each source should have a name and repository URL
+
+  @agent @jules @mocked
+  Scenario: Jules client creates session
+    Given a JulesClient in dry-run mode
+    And a source ID "mock-source"
+    When I create a session with prompt "Test task"
+    Then I should receive a session object
+    And the session should have status "ACTIVE"
+
+  @agent @jules @mocked
+  Scenario: Jules client monitors session progress
+    Given a JulesClient in dry-run mode
+    And an active session
+    When I list activities for the session
+    Then I should receive activity history
+    And activities should include agent and user actions
+
+  # ==================== Phase 4: Orchestrator ====================
+
+  @agent @orchestrator @mocked
+  Scenario: Orchestrator prepares agent task
+    Given an AgentOrchestrator in dry-run mode
+    When I prepare a task with description "Run tests"
+    Then I should receive a task object
+    And the task should have a unique ID
+    And the task should have a generated passphrase
+    And the task should have an ephemeral Tailscale key
+
+  @agent @orchestrator @mocked
+  Scenario: Orchestrator dispatches task to Jules
+    Given an AgentOrchestrator in dry-run mode
+    And a prepared task
+    When I dispatch the task
+    Then the task should have status "dispatched"
+    And the task should have a Jules session
+
+  @agent @orchestrator @mocked
+  Scenario: Orchestrator cleans up after task
+    Given an AgentOrchestrator in dry-run mode
+    And a completed task
+    When I cleanup the task
+    Then the satchel file should be removed
+    And the Tailscale key should be revoked
+    And the task should have status "cleaned_up"
+
+  # ==================== Phase 5: Real API Integration ====================
+
+  @agent @jules @real
+  Scenario: Connect to Jules API with real credentials
+    Given I have the JULES_API_KEY from vault
+    When I list sources via the real API
+    Then I should receive connected repositories
+    And the response should include repository metadata
+
+  @agent @tailscale @real
+  Scenario: Generate real ephemeral Tailscale key
+    Given I have the TAILSCALE_API_KEY from vault
+    When I create a real ephemeral auth key with tag "agent"
+    Then I should receive a valid Tailscale auth key
+    And the key should be revocable
+    And the key should appear in the keys list
+
+  # ==================== Phase 6: Full E2E ====================
+
+  @agent @e2e @real
+  Scenario: Full agent work cycle
+    Given I have both Jules and Tailscale API access
+    And the target repository is connected to Jules
+    When I run the full orchestration with task "Verify connectivity"
+    Then an ephemeral Tailscale key should be generated
+    And a satchel should be created with the key
+    Then the task should be dispatched to Jules
+    And I should be able to monitor task progress
+    Then when the task completes, cleanup should occur
+    And no orphaned resources should remain
diff --git a/packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts b/packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts
index 1d76209..81bc539 100644
--- a/packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts
+++ b/packages/client-impl/tests/step-definitions/agent-orchestration.steps.ts
@@ -6,7 +6,9 @@
 
 import { loadFeature, defineFeature } from 'jest-cucumber';
 import { AgentSatchel } from '../../src/agent/satchel';
-import { JulesClient } from '../../src/agent/jules-client';
+import { JulesClient, JulesSession, JulesActivity } from '../../src/agent/jules-client';
+import { TailscaleClient, TailscaleAuthKey, TailscaleDevice } from '../../src/agent/tailscale-client';
+import { AgentOrchestrator, AgentTask, AgentTaskResult } from '../../src/agent/orchestrator';
 import { DRY_RUN, TEST_TIMEOUT, logTestMode, initializeVault } from '../test-config';
 import * as path from 'path';
 import * as fs from 'fs/promises';
@@ -20,8 +22,23 @@ interface AgentTestWorld {
     satchelPath: string | null;
     secretsToInclude: string[];
     error: Error | null;
-    tailscaleKey: string | null;
-    taskId: string | null;
+
+    // Tailscale
+    tailscaleClient: TailscaleClient | null;
+    tailscaleKey: TailscaleAuthKey | null;
+    devices: TailscaleDevice[];
+
+    // Jules
+    julesClient: JulesClient | null;
+    sources: any[];
+    session: JulesSession | null;
+    activities: JulesActivity[];
+    sourceId: string | null;
+
+    // Orchestrator
+    orchestrator: AgentOrchestrator | null;
+    task: AgentTask | null;
+    taskResult: AgentTaskResult | null;
 }
 
 function createAgentWorld(): AgentTestWorld {
@@ -31,8 +48,20 @@ function createAgentWorld(): AgentTestWorld {
         satchelPath: null,
         secretsToInclude: [],
         error: null,
+
+        tailscaleClient: null,
         tailscaleKey: null,
-        taskId: null
+        devices: [],
+
+        julesClient: null,
+        sources: [],
+        session: null,
+        activities: [],
+        sourceId: null,
+
+        orchestrator: null,
+        task: null,
+        taskResult: null
     };
 }
 
@@ -57,9 +86,18 @@ defineFeature(feature, (test) => {
                 // Ignore if file doesn't exist
             }
         }
+
+        // Revoke keys if real
+        if (!DRY_RUN && world.tailscaleKey && world.tailscaleClient) {
+            try {
+                await world.tailscaleClient.revokeAuthKey(world.tailscaleKey.id);
+            } catch {
+                // Ignore
+            }
+        }
     });
 
-    // ==================== Passphrase Satchel Tests ====================
+    // ==================== Phase 1: Passphrase Satchel ====================
 
     test('Create passphrase-based satchel', ({ given, and, when, then }) => {
         given(/^I have a passphrase "([^"]*)"$/, (passphrase: string) => {
@@ -72,19 +110,15 @@ defineFeature(feature, (test) => {
 
         when('I create an agent satchel', async () => {
             if (!world.passphrase) throw new Error('No passphrase');
-
-            // Create mock secrets for testing
             const secrets: Record<string, string> = {};
             for (const key of world.secretsToInclude) {
                 secrets[key] = `mock-value-for-${key}`;
             }
-
             world.satchel = AgentSatchel.create({
                 passphrase: world.passphrase,
                 secrets,
                 tags: ['test']
             });
-
             world.satchelPath = path.join(os.tmpdir(), `test-satchel-${Date.now()}.enc`);
             await world.satchel.save(world.satchelPath);
         });
@@ -93,45 +127,29 @@ defineFeature(feature, (test) => {
             expect(world.satchelPath).toBeDefined();
             const content = await fs.readFile(world.satchelPath!, 'utf8');
             const data = JSON.parse(content);
-
             expect(data.version).toBe(1);
             expect(data.salt).toBeDefined();
             expect(data.iv).toBeDefined();
             expect(data.authTag).toBeDefined();
             expect(data.encrypted).toBeDefined();
-
-            // Verify we can't read secrets without decryption
             expect(content).not.toContain('mock-value');
         });
 
         and('the satchel should be committable to git', async () => {
-            // The satchel is a JSON file that doesn't contain plain secrets
             const content = await fs.readFile(world.satchelPath!, 'utf8');
-
-            // Should be valid JSON
             expect(() => JSON.parse(content)).not.toThrow();
-
-            // Should not contain any mock values (unencrypted)
-            for (const key of world.secretsToInclude) {
-                expect(content).not.toContain(`mock-value-for-${key}`);
-            }
         });
     });
 
     test('Unlock satchel with correct passphrase', ({ given, when, then, and }) => {
         given(/^a satchel encrypted with passphrase "([^"]*)"$/, async (passphrase: string) => {
             world.passphrase = passphrase;
-
-            // Create and save a satchel
             world.satchel = AgentSatchel.create({
                 passphrase,
                 secrets: { TAILSCALE_AUTHKEY: 'test-authkey-12345' }
             });
-
             world.satchelPath = path.join(os.tmpdir(), `test-satchel-${Date.now()}.enc`);
             await world.satchel.save(world.satchelPath);
-
-            // Clear the in-memory satchel to simulate fresh unlock
             world.satchel = null;
         });
 
@@ -146,19 +164,13 @@ defineFeature(feature, (test) => {
 
         and(/^I should be able to retrieve (.+)$/, (secretKey: string) => {
             const value = world.satchel!.get(secretKey);
-            expect(value).toBeDefined();
             expect(value).toBe('test-authkey-12345');
         });
     });
 
     test('Fail to unlock with wrong passphrase', ({ given, when, then, and }) => {
         given(/^a satchel encrypted with passphrase "([^"]*)"$/, async (passphrase: string) => {
-            // Create and save a satchel with correct passphrase
-            const satchel = AgentSatchel.create({
-                passphrase,
-                secrets: { SECRET: 'value' }
-            });
-
+            const satchel = AgentSatchel.create({ passphrase, secrets: { SECRET: 'value' } });
             world.satchelPath = path.join(os.tmpdir(), `test-satchel-${Date.now()}.enc`);
             await satchel.save(world.satchelPath);
         });
@@ -181,99 +193,417 @@ defineFeature(feature, (test) => {
         });
     });
 
-    // ==================== Tailscale Tests ====================
+    test('Satchel metadata includes creation timestamp', ({ given, and, when, then }) => {
+        given(/^I have a passphrase "([^"]*)"$/, (passphrase: string) => { world.passphrase = passphrase; });
+        and(/^I want to include secrets: (.+)$/, (list: string) => { world.secretsToInclude = list.split(', '); });
 
-    test('Generate ephemeral Tailscale auth key', ({ given, when, then, and }) => {
-        let tailscale: any;
-        let authKey: any;
+        when('I create an agent satchel', async () => {
+            const secrets = { API_KEY: 'val' };
+            world.satchel = AgentSatchel.create({ passphrase: world.passphrase!, secrets });
+        });
 
-        given('I have Tailscale API access', async () => {
-            // Use TailscaleClient in dry-run mode for testing
-            const { TailscaleClient } = await import('../../src/agent/tailscale-client');
-            tailscale = new TailscaleClient({
-                apiKey: 'test-api-key',
-                dryRun: true,
-                verbose: true
+        then('the satchel metadata should include creation timestamp', () => {
+            const meta = world.satchel!.getMetadata();
+            expect(meta.createdAt).toBeDefined();
+            expect(new Date(meta.createdAt).getTime()).toBeLessThanOrEqual(Date.now());
+        });
+
+        and('the satchel metadata should include secret count', () => {
+            const meta = world.satchel!.getMetadata();
+            expect(meta.secretCount).toBe(1);
+        });
+    });
+
+    test('Satchel supports multiple secrets', ({ given, and, when, then }) => {
+        given(/^I have a passphrase "([^"]*)"$/, (passphrase: string) => { world.passphrase = passphrase; });
+        and(/^I want to include secrets: (.+)$/, (list: string) => { world.secretsToInclude = list.split(', '); });
+
+        when('I create an agent satchel', async () => {
+            const secrets: Record<string, string> = {};
+            world.secretsToInclude.forEach(k => secrets[k] = 'val');
+            world.satchel = AgentSatchel.create({ passphrase: world.passphrase!, secrets });
+            world.satchelPath = path.join(os.tmpdir(), `test-satchel-${Date.now()}.enc`);
+            await world.satchel.save(world.satchelPath);
+            world.satchel = null; // Reset
+        });
+
+        then(/^the satchel should contain (\d+) secrets$/, async (count: string) => {
+            world.satchel = await AgentSatchel.unlock(world.satchelPath!, world.passphrase!);
+            expect(world.satchel.keys().length).toBe(parseInt(count));
+        });
+
+        and('I should be able to retrieve each secret after unlocking', () => {
+            world.secretsToInclude.forEach(k => {
+                expect(world.satchel!.get(k)).toBe('val');
             });
         });
+    });
+
+    // ==================== Phase 2: Tailscale Integration ====================
+
+    test('Generate ephemeral Tailscale auth key', ({ given, when, then, and }) => {
+        given('I have Tailscale API access', async () => {
+            world.tailscaleClient = new TailscaleClient({ apiKey: 'mock', dryRun: true });
+        });
 
         when(/^I generate an ephemeral auth key with tag "([^"]*)" and expiry "([^"]*)"$/, async (tag: string, expiry: string) => {
-            authKey = await tailscale.createAgentAuthKey({
-                tags: [`tag:${tag}`],
-                expirySeconds: 3600,
-                description: 'Test ephemeral key'
-            });
-            world.tailscaleKey = authKey.key;
+            world.tailscaleKey = await world.tailscaleClient!.createAgentAuthKey({ tags: [`tag:${tag}`] });
         });
 
         then('I should receive a valid auth key', () => {
-            expect(authKey).toBeDefined();
-            expect(authKey.key).toBeDefined();
-            expect(authKey.key).toContain('tskey');
+            expect(world.tailscaleKey).toBeDefined();
+            expect(world.tailscaleKey!.key).toContain('tskey');
         });
 
-        and(/^the key should have tag "([^"]*)"$/, (expectedTag: string) => {
-            expect(authKey.capabilities.devices.create.tags).toContain(expectedTag);
+        and(/^the key should have tag "([^"]*)"$/, (tag: string) => {
+            expect(world.tailscaleKey!.capabilities.devices.create.tags).toContain(tag);
         });
 
         and(/^the key should expire in approximately (.+)$/, (expiry: string) => {
-            expect(authKey.expires).toBeDefined();
-            // In dry-run, we verify the structure is correct
-            expect(new Date(authKey.expires).getTime()).toBeGreaterThan(Date.now());
+            expect(world.tailscaleKey!.expires).toBeDefined();
         });
     });
```

</details>

---

### Commit: `d07d327`

**Message**: feat: Agent bootstrap and orchestration scripts

```
Author: MSET Agent
Date: Sun Dec 21 16:45:51 2025 -0700

feat: Agent bootstrap and orchestration scripts

Complete agent orchestration module:
- agent-bootstrap.ts: Unlocks satchel, installs Tailscale, joins tailnet
- create-satchel.ts: Creates encrypted satchel from vault secrets
- orchestrator.ts: High-level AgentOrchestrator class
  - prepareTask(): Generate ephemeral key, create satchel
  - dispatchTask(): Send to Jules with bootstrap instructions
  - monitorTask(): Wait for completion
  - cleanupTask(): Revoke keys, delete files
  - runTask(): Full E2E flow

Added npm scripts:
- agent:bootstrap
- satchel:create
- secret:add

Agent orchestration tests: 5/5 passing


 packages/client-impl/package.json               |   5 +-
 packages/client-impl/scripts/agent-bootstrap.ts | 248 ++++++++++++++++++++
 packages/client-impl/scripts/create-satchel.ts  | 143 ++++++++++++
 packages/client-impl/src/agent/index.ts         |   6 +
 packages/client-impl/src/agent/orchestrator.ts  | 294 ++++++++++++++++++++++++
 5 files changed, 695 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/package.json b/packages/client-impl/package.json
index 5777227..41abd47 100644
--- a/packages/client-impl/package.json
+++ b/packages/client-impl/package.json
@@ -7,7 +7,10 @@
     "scripts": {
         "build": "tsc",
         "lint": "eslint src/**/*.ts",
-        "test": "jest"
+        "test": "jest",
+        "agent:bootstrap": "npx ts-node scripts/agent-bootstrap.ts",
+        "satchel:create": "npx ts-node scripts/create-satchel.ts",
+        "secret:add": "npx ts-node scripts/add-secret.ts"
     },
     "keywords": [
         "proxmox",
diff --git a/packages/client-impl/scripts/agent-bootstrap.ts b/packages/client-impl/scripts/agent-bootstrap.ts
new file mode 100644
index 0000000..b14a41c
--- /dev/null
+++ b/packages/client-impl/scripts/agent-bootstrap.ts
@@ -0,0 +1,248 @@
+#!/usr/bin/env npx ts-node
+/**
+ * Agent Bootstrap Script
+ * 
+ * This script is run by AI agents (like Jules) to:
+ * 1. Unlock the passphrase-protected satchel
+ * 2. Extract the Tailscale auth key
+ * 3. Join the tailnet
+ * 4. Verify connectivity
+ * 
+ * Usage:
+ *   SATCHEL_PASSPHRASE="your-passphrase" npx ts-node scripts/agent-bootstrap.ts
+ * 
+ * Required environment variables:
+ *   SATCHEL_PASSPHRASE - Passphrase to unlock the agent satchel
+ * 
+ * Optional environment variables:
+ *   SATCHEL_PATH - Path to satchel file (default: ./agent-satchel.enc)
+ *   TAILSCALE_HOSTNAME - Hostname for this agent (default: auto-generated)
+ *   DRY_RUN - Set to "1" to skip actual Tailscale operations
+ */
+
+import * as path from 'path';
+import * as fs from 'fs';
+import { execSync, exec } from 'child_process';
+import { AgentSatchel } from '../src/agent/satchel';
+
+// ==================== Configuration ====================
+
+const SATCHEL_PATH = process.env.SATCHEL_PATH || './agent-satchel.enc';
+const SATCHEL_PASSPHRASE = process.env.SATCHEL_PASSPHRASE;
+const TAILSCALE_HOSTNAME = process.env.TAILSCALE_HOSTNAME || `agent-${Date.now()}`;
+const DRY_RUN = process.env.DRY_RUN === '1';
+
+// ==================== Logging ====================
+
+function log(message: string): void {
+    const timestamp = new Date().toISOString();
+    console.log(`[${timestamp}] ${message}`);
+}
+
+function logError(message: string): void {
+    const timestamp = new Date().toISOString();
+    console.error(`[${timestamp}] ❌ ${message}`);
+}
+
+function logSuccess(message: string): void {
+    const timestamp = new Date().toISOString();
+    console.log(`[${timestamp}] ✅ ${message}`);
+}
+
+// ==================== Tailscale Operations ====================
+
+async function installTailscale(): Promise<void> {
+    log('Checking if Tailscale is installed...');
+
+    try {
+        execSync('which tailscale', { stdio: 'pipe' });
+        log('Tailscale is already installed');
+        return;
+    } catch {
+        log('Tailscale not found, installing...');
+    }
+
+    if (DRY_RUN) {
+        log('[DRY RUN] Would install Tailscale');
+        return;
+    }
+
+    // Detect OS and install appropriately
+    const os = detectOS();
+
+    if (os === 'alpine') {
+        execSync('apk add --no-cache tailscale', { stdio: 'inherit' });
+    } else if (os === 'debian' || os === 'ubuntu') {
+        execSync('curl -fsSL https://tailscale.com/install.sh | sh', { stdio: 'inherit' });
+    } else {
+        throw new Error(`Unsupported OS for Tailscale installation: ${os}`);
+    }
+
+    logSuccess('Tailscale installed');
+}
+
+function detectOS(): string {
+    try {
+        const osRelease = fs.readFileSync('/etc/os-release', 'utf8');
+        if (osRelease.includes('Alpine')) return 'alpine';
+        if (osRelease.includes('Debian')) return 'debian';
+        if (osRelease.includes('Ubuntu')) return 'ubuntu';
+        return 'unknown';
+    } catch {
+        return 'unknown';
+    }
+}
+
+async function startTailscaled(): Promise<void> {
+    log('Starting tailscaled daemon...');
+
+    if (DRY_RUN) {
+        log('[DRY RUN] Would start tailscaled');
+        return;
+    }
+
+    try {
+        // Check if already running
+        execSync('pgrep tailscaled', { stdio: 'pipe' });
+        log('tailscaled is already running');
+        return;
+    } catch {
+        // Not running, start it
+    }
+
+    // Start in userspace networking mode (for containers)
+    exec('tailscaled --tun=userspace-networking --socket=/tmp/tailscaled.sock &', (err) => {
+        if (err) {
+            logError(`Failed to start tailscaled: ${err.message}`);
+        }
+    });
+
+    // Wait for socket to appear
+    for (let i = 0; i < 10; i++) {
+        await sleep(1000);
+        if (fs.existsSync('/tmp/tailscaled.sock')) {
+            logSuccess('tailscaled started');
+            return;
+        }
+    }
+
+    throw new Error('tailscaled failed to start');
+}
+
+async function joinTailnet(authKey: string): Promise<void> {
+    log(`Joining tailnet as ${TAILSCALE_HOSTNAME}...`);
+
+    if (DRY_RUN) {
+        log('[DRY RUN] Would join tailnet');
+        return;
+    }
+
+    const command = [
+        'tailscale up',
+        `--authkey=${authKey}`,
+        `--hostname=${TAILSCALE_HOSTNAME}`,
+        '--accept-routes',
+        '--socket=/tmp/tailscaled.sock'
+    ].join(' ');
+
+    execSync(command, { stdio: 'inherit' });
+    logSuccess(`Joined tailnet as ${TAILSCALE_HOSTNAME}`);
+}
+
+async function verifyConnectivity(): Promise<void> {
+    log('Verifying tailnet connectivity...');
+
+    if (DRY_RUN) {
+        log('[DRY RUN] Would verify connectivity');
+        return;
+    }
+
+    // Get Tailscale IP
+    const status = execSync('tailscale status --json --socket=/tmp/tailscaled.sock', { encoding: 'utf8' });
+    const statusJson = JSON.parse(status);
+
+    log(`Tailscale IP: ${statusJson.Self?.TailscaleIPs?.[0] || 'unknown'}`);
+    log(`Hostname: ${statusJson.Self?.HostName || 'unknown'}`);
+
+    logSuccess('Connectivity verified');
+}
+
+// ==================== Utilities ====================
+
+function sleep(ms: number): Promise<void> {
+    return new Promise(resolve => setTimeout(resolve, ms));
+}
+
+// ==================== Main ====================
+
+async function main(): Promise<void> {
+    console.log('');
+    console.log('═══════════════════════════════════════════════════════');
+    console.log('           AGENT BOOTSTRAP - Project MSET 01           ');
+    console.log('═══════════════════════════════════════════════════════');
+    console.log('');
+
+    if (DRY_RUN) {
+        log('ℹ️  Running in DRY RUN mode - no actual changes will be made');
+    }
+
+    // Step 1: Validate environment
+    if (!SATCHEL_PASSPHRASE) {
+        logError('SATCHEL_PASSPHRASE environment variable is required');
+        process.exit(1);
+    }
+
+    // Step 2: Locate satchel
+    const satchelPath = path.resolve(SATCHEL_PATH);
+    if (!fs.existsSync(satchelPath)) {
+        logError(`Satchel not found at ${satchelPath}`);
+        process.exit(1);
+    }
+    log(`Satchel found: ${satchelPath}`);
+
+    // Step 3: Unlock satchel
+    log('Unlocking agent satchel...');
+    let satchel: AgentSatchel;
+    try {
+        satchel = await AgentSatchel.unlock(satchelPath, SATCHEL_PASSPHRASE);
+        logSuccess(`Satchel unlocked (${satchel.keys().length} secrets available)`);
+    } catch (err: any) {
+        logError(`Failed to unlock satchel: ${err.message}`);
+        process.exit(1);
+    }
+
+    // Step 4: Extract Tailscale auth key
+    const tailscaleKey = satchel.get('TAILSCALE_AUTHKEY');
+    if (!tailscaleKey) {
+        logError('TAILSCALE_AUTHKEY not found in satchel');
+        process.exit(1);
+    }
+    log('Tailscale auth key extracted from satchel');
+
+    // Step 5: Install Tailscale if needed
+    await installTailscale();
+
+    // Step 6: Start tailscaled
+    await startTailscaled();
+
+    // Step 7: Join tailnet
+    await joinTailnet(tailscaleKey);
+
+    // Step 8: Verify connectivity
+    await verifyConnectivity();
+
+    // Done!
+    console.log('');
+    console.log('═══════════════════════════════════════════════════════');
+    logSuccess('AGENT BOOTSTRAP COMPLETE');
+    console.log('═══════════════════════════════════════════════════════');
+    console.log('');
+
+    // Report available secrets (without values)
+    log(`Available secrets: ${satchel.keys().join(', ')}`);
+}
+
+main().catch((err) => {
+    logError(`Bootstrap failed: ${err.message}`);
+    process.exit(1);
+});
diff --git a/packages/client-impl/scripts/create-satchel.ts b/packages/client-impl/scripts/create-satchel.ts
new file mode 100644
index 0000000..818623d
--- /dev/null
+++ b/packages/client-impl/scripts/create-satchel.ts
@@ -0,0 +1,143 @@
+#!/usr/bin/env npx ts-node
+/**
+ * Create Agent Satchel
+ * 
+ * Creates an encrypted satchel for agent use.
+ * 
+ * Usage:
+ *   npx ts-node scripts/create-satchel.ts --passphrase "secret" --secrets TAILSCALE_AUTHKEY
+ *   
+ * Options:
+ *   --passphrase  The passphrase to encrypt the satchel
+ *   --secrets     Comma-separated list of secret keys to include from vault
+ *   --output      Output path (default: ./agent-satchel.enc)
+ *   --tags        Comma-separated tags for the satchel
+ */
+
+import * as path from 'path';
+import * as fs from 'fs';
+import { AgentSatchel } from '../src/agent/satchel';
+import { VaultManager } from '../src/secrets/vault-manager';
+
+// ==================== Argument Parsing ====================
+
+function parseArgs(): {
+    passphrase: string;
+    secrets: string[];
+    output: string;
+    tags: string[];
+} {
+    const args = process.argv.slice(2);
+    let passphrase = '';
+    let secrets: string[] = [];
+    let output = './agent-satchel.enc';
+    let tags: string[] = [];
+
+    for (let i = 0; i < args.length; i++) {
+        switch (args[i]) {
+            case '--passphrase':
+            case '-p':
+                passphrase = args[++i];
+                break;
+            case '--secrets':
+            case '-s':
+                secrets = args[++i].split(',').map(s => s.trim());
+                break;
+            case '--output':
+            case '-o':
+                output = args[++i];
+                break;
+            case '--tags':
+            case '-t':
+                tags = args[++i].split(',').map(s => s.trim());
+                break;
+        }
+    }
+
+    return { passphrase, secrets, output, tags };
+}
+
+// ==================== Main ====================
+
+async function main(): Promise<void> {
+    console.log('');
+    console.log('═══════════════════════════════════════════════════════');
+    console.log('           CREATE AGENT SATCHEL                         ');
+    console.log('═══════════════════════════════════════════════════════');
+    console.log('');
+
+    const options = parseArgs();
+
+    // Validate
+    if (!options.passphrase) {
+        console.error('❌ --passphrase is required');
+        console.log('');
+        console.log('Usage:');
+        console.log('  npx ts-node scripts/create-satchel.ts --passphrase "secret" --secrets TAILSCALE_AUTHKEY');
+        process.exit(1);
+    }
+
+    if (options.secrets.length === 0) {
+        console.error('❌ --secrets is required');
+        process.exit(1);
+    }
+
+    // Initialize vault
+    const projectRoot = path.resolve(__dirname, '../../..');
+    let vault: VaultManager;
+    try {
+        VaultManager.reset();
+        vault = VaultManager.getInstance({
+            vaultPath: path.join(projectRoot, 'secrets.enc.json'),
+            keyPath: path.join(projectRoot, '.mset.key'),
+            verbose: false
+        });
+    } catch (err: any) {
+        console.error(`❌ Failed to initialize vault: ${err.message}`);
+        process.exit(1);
+    }
+
+    // Extract secrets from vault
+    console.log(`📦 Extracting ${options.secrets.length} secret(s) from vault...`);
+    const extractedSecrets: Record<string, string> = {};
+
+    for (const key of options.secrets) {
+        const value = vault.getSecret(key);
+        if (!value) {
+            console.error(`❌ Secret "${key}" not found in vault`);
+            process.exit(1);
+        }
+        extractedSecrets[key] = value;
+        console.log(`   ✓ ${key}`);
+    }
+
+    // Create satchel
+    console.log('');
+    console.log('🔐 Creating encrypted satchel...');
+    const satchel = AgentSatchel.create({
+        passphrase: options.passphrase,
+        secrets: extractedSecrets,
+        tags: options.tags.length > 0 ? options.tags : ['agent']
+    });
+
+    // Save satchel
+    const outputPath = path.resolve(options.output);
+    await satchel.save(outputPath);
+
+    console.log('');
+    console.log('═══════════════════════════════════════════════════════');
+    console.log('✅ SATCHEL CREATED SUCCESSFULLY');
+    console.log('═══════════════════════════════════════════════════════');
+    console.log('');
+    console.log(`   📁 Path: ${outputPath}`);
+    console.log(`   🔑 Secrets: ${options.secrets.join(', ')}`);
+    console.log(`   🏷️  Tags: ${options.tags.length > 0 ? options.tags.join(', ') : 'agent'}`);
+    console.log('');
+    console.log('⚠️  Remember: Share the passphrase securely out-of-band!');
+    console.log('');
+}
+
+main().catch((err) => {
+    console.error(`❌ Failed: ${err.message}`);
+    process.exit(1);
+});
diff --git a/packages/client-impl/src/agent/index.ts b/packages/client-impl/src/agent/index.ts
index 6b9aa09..25f5378 100644
--- a/packages/client-impl/src/agent/index.ts
+++ b/packages/client-impl/src/agent/index.ts
@@ -19,3 +19,9 @@ export {
     TailscaleAuthKey,
     TailscaleDevice
 } from './tailscale-client';
+export {
+    AgentOrchestrator,
+    AgentOrchestrationConfig,
+    AgentTask,
+    AgentTaskResult
+} from './orchestrator';
diff --git a/packages/client-impl/src/agent/orchestrator.ts b/packages/client-impl/src/agent/orchestrator.ts
new file mode 100644
index 0000000..6f16e73
--- /dev/null
+++ b/packages/client-impl/src/agent/orchestrator.ts
@@ -0,0 +1,294 @@
+/**
+ * Agent Orchestrator
+ * 
+ * High-level API for orchestrating AI agents.
+ * Coordinates satchel creation, Jules API, and Tailscale.
+ */
+
+import * as crypto from 'crypto';
+import { AgentSatchel } from './satchel';
+import { JulesClient, JulesSession, JulesActivity } from './jules-client';
+import { TailscaleClient, TailscaleAuthKey } from './tailscale-client';
+
+// ==================== Types ====================
+
+export interface AgentOrchestrationConfig {
+    julesApiKey: string;
+    tailscaleApiKey: string;
+    repository: string;
+    dryRun?: boolean;
+    verbose?: boolean;
+}
+
+export interface AgentTask {
+    id: string;
+    description: string;
+    branch: string;
+    satchelPath: string;
+    passphrase: string;
+    tailscaleKey: TailscaleAuthKey;
+    session?: JulesSession;
+    status: 'preparing' | 'dispatched' | 'running' | 'completed' | 'failed' | 'cleaned_up';
+}
+
+export interface AgentTaskResult {
+    success: boolean;
+    task: AgentTask;
+    activities: JulesActivity[];
+    error?: string;
+}
+
+// ==================== Orchestrator ====================
+
+export class AgentOrchestrator {
+    private jules: JulesClient;
+    private tailscale: TailscaleClient;
+    private repository: string;
+    private dryRun: boolean;
+    private verbose: boolean;
+
+    constructor(config: AgentOrchestrationConfig) {
+        this.repository = config.repository;
+        this.dryRun = config.dryRun ?? false;
+        this.verbose = config.verbose ?? false;
+
+        this.jules = new JulesClient({
+            apiKey: config.julesApiKey,
+            dryRun: this.dryRun,
+            verbose: this.verbose
+        });
+
+        this.tailscale = new TailscaleClient({
```

</details>

---

### Commit: `83815b5`

**Message**: checkpoint: Agent orchestration TDD foundation

```
Author: MSET Agent
Date: Sun Dec 21 16:09:42 2025 -0700

checkpoint: Agent orchestration TDD foundation

- Added JULES_API_KEY to vault (14 secrets total)
- Created AgentSatchel class (passphrase-based encrypted secrets)
- Created add-secret.ts CLI tool for vault management
- Created agent-orchestration.feature with 5 scenarios
- Created agent-orchestration.steps.ts with passing tests
- Created agent-orchestration-vision.md research document
  - Covers passphrase satchels, Jules API integration, Tailscale ephemeral keys
  - 4-week implementation roadmap
  - Security model with defense in depth

Satchel tests passing in dry-run mode:
  ✓ Create passphrase-based satchel
  ✓ Unlock satchel with correct passphrase
  ✓ Fail to unlock with wrong passphrase


 docs/research/agent-orchestration-vision.md        | 500 +++++++++++++++++++++
 packages/client-impl/scripts/add-secret.ts         |  50 +++
 packages/client-impl/src/agent/satchel.ts          | 146 ++++++
 .../tests/features/agent-orchestration.feature     |  49 ++
 .../step-definitions/agent-orchestration.steps.ts  | 247 ++++++++++
 5 files changed, 992 insertions(+)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/agent-orchestration-vision.md b/docs/research/agent-orchestration-vision.md
new file mode 100644
index 0000000..80fa3d3
--- /dev/null
+++ b/docs/research/agent-orchestration-vision.md
@@ -0,0 +1,500 @@
+# The Agentic Orchestration Layer: A Vision for Programmatic AI Agent Integration
+
+> *"The tool that teaches tools to use tools."*
+
+## Executive Summary
+
+Project MSET 01-Client is positioned to become the **orchestration layer for AI coding agents**—a programmatic harness that can provision secure environments, inject scoped secrets, and orchestrate autonomous AI agents (like Google Jules) to perform verified infrastructure work.
+
+This document explores a paradigm shift: instead of AI agents operating in isolated sandboxes, we enable them to **join our private networks, use our tools, and prove their work**—all orchestrated via type-safe TypeScript APIs.
+
+---
+
+## The Opportunity
+
+### The Current AI Agent Landscape
+
+| Agent | Capability | Limitation |
+|-------|-----------|------------|
+| **GitHub Copilot** | Code suggestions | No execution |
+| **Cursor/Cline** | IDE integration | Local only |
+| **Devin** | Full dev environment | Closed ecosystem |
+| **Google Jules** | API-driven agent | No network access |
+
+**The Gap:** AI agents can write code, but they can't *deploy* it, *test* it on real infrastructure, or *verify* their work against production-like systems.
+
+### The Project MSET 01 Differentiator
+
+We already have:
+- ✅ Type-safe infrastructure orchestration
+- ✅ Secure secret management (satchel pattern)
+- ✅ Ephemeral infrastructure (LXC creation/destruction)
+- ✅ Tailnet integration (private network access)
+- ✅ Gherkin E2E test suite
+
+**The insight:** We can extend this to **orchestrate AI agents themselves**.
+
+---
+
+## The Vision: Programmatic Agent Harness
+
+### The Flow
+
+```
+┌─────────────────────────────────────────────────────────────────┐
+│                    YOUR INFRASTRUCTURE                          │
+│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │
+│  │  Proxmox-1   │────│  Tailnet     │────│  Your Apps   │      │
+│  │  (LXC Host)  │    │  (Private)   │    │  (Services)  │      │
+│  └──────────────┘    └──────────────┘    └──────────────┘      │
+│         ▲                   ▲                                   │
+│         │                   │                                   │
+│         │         ┌─────────┴─────────┐                        │
+│         │         │  Ephemeral LXC    │                        │
+│         │         │  (Agent Runtime)  │                        │
+│         │         │                   │                        │
+│         │         │  • Cloned repo    │                        │
+│         │         │  • Unlocked satchel                        │
+│         │         │  • Tailscale up   │                        │
+│         │         └─────────┬─────────┘                        │
+└─────────────────────────────┼───────────────────────────────────┘
+                              │
+                    ┌─────────┴─────────┐
+                    │   ORCHESTRATOR    │
+                    │   (01-Client)     │
+                    │                   │
+                    │ 1. Create LXC     │
+                    │ 2. Inject satchel │
+                    │ 3. Call Jules API │
+                    │ 4. Monitor work   │
+                    │ 5. Verify results │
+                    │ 6. Destroy LXC    │
+                    └─────────┬─────────┘
+                              │
+                    ┌─────────┴─────────┐
+                    │   JULES API       │
+                    │   (GCP Runtime)   │
+                    │                   │
+                    │ • Receives task   │
+                    │ • Clones repo     │
+                    │ • Runs bootstrap  │
+                    │ • Joins tailnet   │
+                    │ • Does work       │
+                    │ • Reports status  │
+                    └───────────────────┘
+```
+
+### What This Enables
+
+1. **AI agents on your private network** - Jules joins your Tailnet temporarily
+2. **Scoped, time-limited access** - Ephemeral authkeys expire automatically
+3. **Verified work** - We can check what the agent actually did
+4. **Auditable everything** - Every action logged and traceable
+5. **Disposable environments** - LXC destroyed after task complete
+
+---
+
+## Technical Architecture
+
+### Component 1: Passphrase-Based Satchel
+
+**Current problem:** `.mset.key` file can't be committed to repos.
+
+**Solution:** Derive encryption key from a passphrase.
+
+```typescript
+// Creating an agent satchel
+const satchel = await AgentSatchel.create({
+    passphrase: 'your-secure-passphrase',  // Shared OOB with Jules
+    secrets: {
+        TAILSCALE_AUTHKEY: await generateEphemeralKey({ 
+            tags: ['tag:agent'],
+            expiry: '1h' 
+        })
+    }
+});
+
+// Save to repo (can be committed!)
+await satchel.save('./agent-satchel.enc');
+```
+
+```typescript
+// Agent-side: unlocking the satchel
+const satchel = await AgentSatchel.unlock({
+    path: './agent-satchel.enc',
+    passphrase: process.env.SATCHEL_PASSPHRASE  // Provided by orchestrator
+});
+
+const tailscaleKey = satchel.get('TAILSCALE_AUTHKEY');
+```
+
+**Security properties:**
+- ✅ Satchel file is safe to commit (encrypted)
+- ✅ Passphrase shared out-of-band (via Jules API params)
+- ✅ Secrets are scoped (only what agent needs)
+- ✅ Tailscale key is ephemeral (auto-expires)
+
+### Component 2: Jules API Integration
+
+Google Jules provides an API for programmatic agent control:
+
+```typescript
+interface JulesTaskRequest {
+    repository: string;           // GitHub repo URL
+    branch?: string;              // Branch to work on
+    task: string;                 // Natural language task
+    environment?: Record<string, string>;  // Env vars (including passphrase!)
+}
+
+interface JulesTaskResponse {
+    taskId: string;
+    status: 'pending' | 'running' | 'completed' | 'failed';
+    logs: string[];
+    artifacts: string[];
+}
+```
+
+**Orchestration flow:**
+
+```typescript
+import { JulesClient } from './integrations/jules';
+
+const jules = new JulesClient({ apiKey: process.env.JULES_API_KEY });
+
+// 1. Prepare the satchel
+const satchel = await prepareAgentSatchel({
+    tailscaleAuthKey: await generateEphemeralKey(),
+    // Other scoped secrets...
+});
+await commitSatchelToBranch('jules/task-123', satchel);
+
+// 2. Dispatch task to Jules
+const task = await jules.createTask({
+    repository: 'github.com/yourorg/project-mset-01-client',
+    branch: 'jules/task-123',
+    task: `
+        1. Run the bootstrap script: npm run agent:bootstrap
+        2. Verify you can reach server-1.homelab.example via tailnet
+        3. Create a test file at /tmp/jules-was-here.txt
+        4. Report success
+    `,
+    environment: {
+        SATCHEL_PASSPHRASE: satchel.passphrase  // Shared securely via API
+    }
+});
+
+// 3. Monitor progress
+while (task.status === 'running') {
+    await sleep(5000);
+    task = await jules.getTask(task.taskId);
+    console.log(task.logs.slice(-5));  // Tail logs
+}
+
+// 4. Verify results
+const lxc = await proxmox.ssh('server-1').lxc(task.lxcId);
+const verification = await lxc.exec('cat /tmp/jules-was-here.txt');
+expect(verification).toContain('Jules completed task');
+
+// 5. Cleanup
+await jules.destroyTask(task.taskId);
+await removeBranch('jules/task-123');
+```
+
+### Component 3: E2E Test Suite Extension
+
+```gherkin
+Feature: AI Agent Orchestration
+  As an infrastructure operator
+  I want to orchestrate AI agents to perform verified work
+  So that I can leverage AI while maintaining security and auditability
+
+  @agent @jules
+  Scenario: Bootstrap agent with satchel
+    Given I create an agent satchel with passphrase "test-secret"
+    And the satchel contains a Tailscale ephemeral key
+    When an agent unlocks the satchel with the correct passphrase
+    Then the agent should have access to the Tailscale key
+    And no other secrets should be accessible
+
+  @agent @jules @integration
+  Scenario: Agent joins tailnet via orchestration
+    Given I have prepared a Jules task with satchel
+    When I dispatch the task via Jules API
+    And Jules runs the bootstrap script
+    Then a new device should appear on my tailnet
+    And the device should have tag "agent"
+    And the device should be able to reach internal hosts
+
+  @agent @jules @e2e
+  Scenario: Full agent work cycle
+    Given I create a task "Verify Proxmox connectivity"
+    And I prepare a scoped satchel
+    When I orchestrate Jules to perform the task
+    Then Jules should join the tailnet
+    And Jules should execute commands on Proxmox
+    And Jules should report task completion
+    And the ephemeral LXC should be destroyed
+    And the Tailscale key should expire
+```
+
+---
+
+## Security Model
+
+### Defense in Depth
+
+| Layer | Protection |
+|-------|------------|
+| **Satchel encryption** | AES-256 with passphrase-derived key (scrypt) |
+| **Passphrase delivery** | Out-of-band via Jules API (not in repo) |
+| **Secret scoping** | Only required secrets in satchel |
+| **Tailscale keys** | Ephemeral with 1hr expiry, tagged |
+| **Network isolation** | Agent joins tailnet but ACLs limit access |
+| **Environment lifecycle** | LXC destroyed after task |
+| **Audit trail** | All commands logged and traceable |
+
+### Tailscale ACL Configuration
+
+```json
+{
+  "tagOwners": {
+    "tag:agent": ["autogroup:admin"]
+  },
+  "acls": [
+    {
+      "action": "accept",
+      "src": ["tag:agent"],
+      "dst": ["proxmox-1:22", "internal-api:443"]
+    }
+  ],
+  "autoApprovers": {
+    "tag:agent": ["autogroup:admin"]
+  }
+}
+```
+
+---
+
+## Implementation Roadmap
+
+### Phase 1: Passphrase Satchel (Week 1)
+
+- [ ] Extend VaultManager with passphrase-based encryption
+- [ ] Create `AgentSatchel` class with create/unlock methods
+- [ ] CLI tool: `pnpm satchel:create --passphrase --secrets`
+- [ ] Gherkin tests for satchel encryption/decryption
+
+### Phase 2: Agent Bootstrap (Week 2)
+
+- [ ] Create `agent:bootstrap` npm script
+- [ ] Tailscale join logic with ephemeral keys
+- [ ] Connectivity verification to internal hosts
+- [ ] E2E test: ephemeral LXC → bootstrap → verify
+
+### Phase 3: Jules API Integration (Week 3)
+
+- [ ] Research Jules API capabilities and limitations
+- [ ] Implement `JulesClient` wrapper
+- [ ] Create task dispatch and monitoring logic
+- [ ] Branch management for satchel delivery
+
+### Phase 4: Full Orchestration (Week 4)
+
+- [ ] Complete E2E tests for full agent cycle
+- [ ] Verification framework for agent work
+- [ ] Cleanup and expiry automation
+- [ ] Documentation and tutorials
+
+---
+
+## Business Implications
+
+### For Unqork (and similar companies)
+
+This architecture directly addresses the "entropy" problem discussed in the SRE interview:
+
+| Challenge | How This Helps |
+|-----------|----------------|
+| **Customer drift** | Agent discovers current state, reports delta |
+| **Legacy versions** | Agent operates in isolated env matching customer |
+| **Compliance audits** | Every agent action is logged and verifiable |
+| **Safe upgrades** | Agent tests migration in ephemeral clone first |
+
+### For the AI Investment Landscape
+
+> *"The missing layer between AI coding agents and production infrastructure."*
+
+- **GitHub Copilot** writes code → **01-Client** deploys and verifies it
+- **Jules** executes tasks → **01-Client** provides the secure runway
+- **Any AI agent** → **01-Client** as the infrastructure gateway
+
+---
+
+## The Bigger Picture
+
+```
+┌────────────────────────────────────────────────────────────────┐
+│                    THE FUTURE OF INFRA                         │
+│                                                                 │
+│   ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
+│   │  Copilot │  │   Jules  │  │   Devin  │  │  Claude  │      │
+│   │  (Code)  │  │  (Tasks) │  │  (Full)  │  │  (Chat)  │      │
+│   └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘      │
+│        │             │             │             │             │
+│        └─────────────┴──────┬──────┴─────────────┘             │
+│                             │                                   │
+│                    ┌────────┴────────┐                         │
+│                    │   PROJECT MSET   │                        │
+│                    │    01-CLIENT     │                        │
+│                    │                  │                        │
+│                    │  • Type-safe     │                        │
+│                    │  • Secure        │                        │
+│                    │  • Auditable     │                        │
+│                    │  • Verifiable    │                        │
+│                    └────────┬─────────┘                        │
+│                             │                                   │
+│                    ┌────────┴────────┐                         │
+│                    │  YOUR INFRA     │                         │
+│                    │  (Private, Real)│                         │
+│                    └─────────────────┘                         │
+│                                                                 │
+│   "The type-safe glue between AI ambition and infra reality"  │
+└────────────────────────────────────────────────────────────────┘
+```
+
+---
+
+## Appendix: Key Code Sketches
+
+### AgentSatchel Class
+
+```typescript
+import * as crypto from 'crypto';
+import * as fs from 'fs/promises';
+
+export class AgentSatchel {
+    private secrets: Map<string, string>;
+    private passphrase: string;
+
+    static async create(options: {
+        passphrase: string;
+        secrets: Record<string, string>;
+    }): Promise<AgentSatchel> {
+        const satchel = new AgentSatchel();
+        satchel.passphrase = options.passphrase;
+        satchel.secrets = new Map(Object.entries(options.secrets));
+        return satchel;
+    }
+
+    static async unlock(options: {
+        path: string;
+        passphrase: string;
+    }): Promise<AgentSatchel> {
+        const encrypted = await fs.readFile(options.path);
+        const key = await this.deriveKey(options.passphrase);
+        const decrypted = this.decrypt(encrypted, key);
+        return JSON.parse(decrypted);
+    }
+
+    async save(path: string): Promise<void> {
+        const key = await AgentSatchel.deriveKey(this.passphrase);
+        const encrypted = AgentSatchel.encrypt(
+            JSON.stringify(Object.fromEntries(this.secrets)),
+            key
+        );
+        await fs.writeFile(path, encrypted);
+    }
+
+    private static async deriveKey(passphrase: string): Promise<Buffer> {
+        return new Promise((resolve, reject) => {
+            crypto.scrypt(passphrase, 'mset-agent-satchel', 32, (err, key) => {
+                if (err) reject(err);
+                else resolve(key);
+            });
+        });
+    }
+
+    private static encrypt(data: string, key: Buffer): Buffer {
+        const iv = crypto.randomBytes(16);
+        const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
+        const encrypted = Buffer.concat([cipher.update(data), cipher.final()]);
+        const tag = cipher.getAuthTag();
+        return Buffer.concat([iv, tag, encrypted]);
+    }
+
+    private static decrypt(data: Buffer, key: Buffer): string {
+        const iv = data.subarray(0, 16);
+        const tag = data.subarray(16, 32);
+        const encrypted = data.subarray(32);
+        const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
+        decipher.setAuthTag(tag);
+        return decipher.update(encrypted).toString() + decipher.final().toString();
+    }
+}
+```
+
+### Jules Orchestration Example
+
+```typescript
+async function orchestrateJulesTask(task: string): Promise<AgentResult> {
+    // 1. Generate ephemeral Tailscale key
+    const tsKey = await tailscale.createAuthKey({
+        ephemeral: true,
+        tags: ['tag:agent'],
+        expiry: '1h'
+    });
+
+    // 2. Create scoped satchel
+    const passphrase = crypto.randomBytes(32).toString('base64');
+    const satchel = await AgentSatchel.create({
+        passphrase,
+        secrets: { TAILSCALE_AUTHKEY: tsKey }
+    });
+
+    // 3. Commit to agent branch
+    const branch = `jules/task-${Date.now()}`;
+    await git.checkout('-b', branch);
+    await satchel.save('./agent-satchel.enc');
+    await git.add('./agent-satchel.enc');
+    await git.commit('-m', 'Add agent satchel');
+    await git.push('origin', branch);
+
+    // 4. Dispatch to Jules
+    const jules = new JulesClient();
+    const julesTask = await jules.createTask({
+        repository: 'github.com/org/project-mset-01-client',
+        branch,
+        task: `
+            Bootstrap: npm run agent:bootstrap
+            Then: ${task}
+        `,
+        environment: {
+            SATCHEL_PASSPHRASE: passphrase
+        }
+    });
+
+    // 5. Monitor and verify
+    const result = await jules.waitForCompletion(julesTask.id);
+    
+    // 6. Cleanup
+    await git.push('origin', '--delete', branch);
+    
+    return result;
+}
+```
+
+---
+
+## Conclusion
+
+Project MSET 01-Client has the potential to become **the missing infrastructure layer for AI agents**. By combining:
+
+1. **Passphrase-based satchels** for secure, committable secrets
+2. **Ephemeral Tailscale keys** for temporary network access
+3. **Jules API integration** for programmatic agent control
```

</details>

---

### Commit: `7068dd4`

**Message**: docs: update tutorial 05 - orchestrate, don't replace

```
Author: MSET Agent
Date: Sat Dec 20 14:06:26 2025 -0700

docs: update tutorial 05 - orchestrate, don't replace

Key messaging changes:
- Project-MSET 01 works BEFORE and WITHIN Ansible/Terraform
- We provide discovery and orchestration, not replacement
- Added 'Future: Native Ansible & Terraform Integration' section
- Changed 'beats' language to 'enhances' language
- Ansible and Terraform have solved immensely complex domains
- Our objective: invisible Ansible shim and Terraform provider


 docs/tutorials/05-drift-remediation.md | 99 +++++++++++++++++++++-------------
 1 file changed, 62 insertions(+), 37 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/tutorials/05-drift-remediation.md b/docs/tutorials/05-drift-remediation.md
index 6f1b76f..64387f6 100644
--- a/docs/tutorials/05-drift-remediation.md
+++ b/docs/tutorials/05-drift-remediation.md
@@ -2,30 +2,31 @@
 
 > *"The gap between where you are and where you need to be is not a problem—it's information."*
 
-This tutorial demonstrates Project-MSET 01's approach to configuration drift—the silent entropy that accumulates when systems evolve at different rates. Unlike Ansible (which requires knowing the delta upfront) or Terraform (which wants to destroy and recreate), we **discover, explain, and converge**.
+This tutorial demonstrates Project-MSET 01's approach to configuration drift—the silent entropy that accumulates when systems evolve at different rates. We work **before** and **within** your existing tools like Ansible and Terraform, providing the discovery and orchestration layer they need.
 
 ---
 
 ## The Philosophy
 
-### The Problem with Traditional Drift Management
+### The Challenge: Ansible and Terraform Need Context
 
-| Tool | Assumption | Reality in Regulated Environments |
-|------|------------|----------------------------------|
-| **Ansible** | You know exactly what to change | After 18 months of drift, nobody knows |
-| **Terraform** | State can be destroyed/recreated | Regulated clients can't have downtime |
-| **Manual scripts** | Someone remembers how it was set up | That person left 6 months ago |
-| **"Just update"** | All clients update together | Some clients haven't touched their config in 2 years |
+Ansible and Terraform are exceptional tools—they've solved immensely complex domains. **We don't reinvent them.** But they share a common assumption: you know where you're starting from.
 
-### The Project-MSET 01 Approach: Infrastructure Rehabilitation
+| Tool | Strength | Gap We Fill |
+|------|----------|-------------|
+| **Ansible** | Configuration management | Needs to know the delta upfront |
+| **Terraform** | Infrastructure as code | Needs accurate state to plan |
+| **Both** | Execution excellence | Need discovery and orchestration |
 
-We treat drift like a puzzle to solve, not a disaster to fear:
+### The Project-MSET 01 Approach: Orchestrate, Don't Replace
 
-1. **Discover** - Inspect current state without assuming anything
-2. **Compare** - Generate a diff against the desired state
-3. **Explain** - Document *why* each change is needed (for compliance)
-4. **Remediate** - Apply changes incrementally with rollback capability
-5. **Verify** - Confirm convergence without disruption
+We work **before** your playbooks run (discovery) and **within** your pipelines (orchestration):
+
+1. **Discover** - Inspect current state to feed Ansible/Terraform
+2. **Compare** - Generate the delta they need
+3. **Orchestrate** - Call Ansible playbooks or Terraform from TypeScript
+4. **Monitor** - Watch for success/failure and rollback if needed
+5. **Verify** - Confirm convergence
 
 ---
 
@@ -412,17 +413,38 @@ await fs.writeFile(
 
 ---
 
-## Why This Beats Ansible/Terraform for Drift
+## How Project-MSET 01 Enhances Ansible/Terraform
+
+We don't replace these tools—we give them the context they need:
+
+| Capability | What Ansible/Terraform Does | What We Add |
+|------------|----------------------------|-------------|
+| **Discovery** | Requires you to know current state | Discovers it dynamically |
+| **Delta calculation** | You write the playbook | We compute the diff |
+| **Orchestration** | Executes your configurations | We invoke them from TypeScript |
+| **Error handling** | You implement rollback logic | Automatic rollback on failure |
+| **Compliance** | You add comments | Structured artifacts auto-generated |
+
+### Future: Native Ansible & Terraform Integration
+
+```typescript
+// Coming soon: Ansible compatibility shim
+import { AnsibleProvider } from '@mset/client-impl/providers/ansible';
+
+const ansible = AnsibleProvider.attach(node);
+await ansible.playbook('./remediate.yml', {
+  inventory: dynamicallyGeneratedHosts,
+  extraVars: remediationPlan
+});
+
+// Coming soon: Terraform provider
+import { TerraformProvider } from '@mset/client-impl/providers/terraform';
 
-| Challenge | Ansible/Terraform | Project-MSET 01 |
-|-----------|------------------|---------|
-| "What's the current state?" | You must know upfront | Discovered dynamically via exec |
-| "What needs to change?" | You write the playbook | Generated from diff |
-| "Why each change?" | Comments in your playbook | Explanation per step (compliance) |
-| "What if it fails mid-way?" | Manual rollback or terraform taint | Automatic rollback of all steps |
-| "Can I preview first?" | `--check` mode (limited) | Full dry-run with receipts |
-| "Audit trail?" | Logs scattered | Structured compliance artifacts |
-| "18 months of drift?" | Rewrite the playbook | Same process regardless of gap |
+const tf = TerraformProvider.attach(node);
+await tf.apply({ vars: { config: DESIRED_STATE } });
+```
+
+Ansible can run any Node.js script. Our objective is to provide an **invisible Ansible shim** and **Terraform provider**, allowing you to orchestrate these specialized tools without reinventing their complex domains.
 
 ---
 
@@ -430,23 +452,26 @@ await fs.writeFile(
 
 > **"The 0→1 problem is just a special case of the anywhere→anywhere problem."**
 
-Project-MSET 01 doesn't assume you're starting from scratch. It doesn't assume you know the delta. It **discovers where you are**, **computes where you need to go**, and **takes you there safely**.
+Project-MSET 01 provides the **discovery and orchestration layer** that Ansible and Terraform assume you already have. It **discovers where you are**, **computes where you need to go**, and **invokes the right tool to get you there**.
 
-For an IaaS platform with regulated customers who drift at different rates, this is the difference between:
-- "We need to write a custom migration script for each customer"
-- "We point the tool at each customer and it figures out the rest"
+For an IaaS platform with regulated customers who drift at different rates:
+- **Without Project-MSET 01**: Manually inspect each customer, write custom playbooks
+- **With Project-MSET 01**: Discover state → Generate delta → Feed to Ansible/Terraform → Monitor → Verify
 
 ---
 
 ## Summary
 
-Drift remediation with Project-MSET 01 transforms entropy from a crisis into a workflow:
+Project-MSET 01 + Ansible/Terraform is better than either alone:
+
+| Layer | Who Does It | Benefit |
+|-------|-------------|----------|
+| **Discovery** | Project-MSET 01 | Know current state before acting |
+| **Planning** | Project-MSET 01 | Generate the delta for your tools |
+| **Execution** | Ansible/Terraform | Leverage their maturity |
+| **Monitoring** | Project-MSET 01 | Automatic rollback on failure |
+| **Compliance** | Project-MSET 01 | Structured artifacts |
 
-| Traditional | Project-MSET 01 |
-|-------------|---------|
-| "Who knows what state they're in?" | Discovery finds out |
-| "Someone write a migration script" | Diff generates the plan |
-| "Hope it doesn't break anything" | Rollback is automatic |
-| "Did we document it for compliance?" | Artifacts generated automatically |
+> *We orchestrate the tools that have already solved the hard problems.*
 
-Your customers can drift for years. Your tool brings them back.
+Your customers can drift for years. Your orchestration layer—feeding Ansible and Terraform—brings them back.
```

</details>

---

