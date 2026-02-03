# Archaeology Review: observability

## Your Mission

You are an AI agent performing **deep archaeological analysis** of the `observability` domain in the MSET codebase. Your goal is to compare **historical implementation patterns** (shown in the commits below) against the **current codebase** (which you have full access to via the repository files).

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

Create a file at: `docs/archaeology/gaps/observability-gap-analysis.md`

Use this exact structure:

```markdown
# Gap Analysis: observability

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
5. **Focus on your domain**: Only analyze patterns relevant to `observability`

---

## Historical Commits and Diffs

Study each commit carefully. The diffs show exactly what code existed at each point in history.


### Commits Matching `observability`

```
4cd07fb docs: enhance ethos visibility with 11 pillars and case study methodology
fe6b433 feat(middleware-errors): implement Educational Telemetry
f8b2dce refactor: Extract TraceExecutor to @mset/exec-trace (R-OPT-06)
4a0ccb0 feat: Phase 1 - Add TraceExecutor, MockerExecutor, and new capabilities
```

---

## Commit Details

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

### Commit: `fe6b433`

**Message**: feat(middleware-errors): implement Educational Telemetry

```
Author: Shadow Runner
Date: Wed Dec 31 18:29:02 2025 -0700

feat(middleware-errors): implement Educational Telemetry

- NEW @mset/middleware-errors package with withErrorEnrichment middleware
- Automatic AgentDiagnosticError enrichment at executor boundary
- Built-in patterns: SSH key not found, auth failures, topology routing
- Zero burden on providers - errors enriched centrally
- Integrated into @mset/client exports
- Integrated into @mset/client-fluent chain-builder
- Case study document in contrib/docs

Part of Educational Telemetry feature (Option D: Error Boundary Middleware)
Addresses first-contact friction for agents and new developers


 .../15-agent-onboarding-friction-analysis.md       | 380 +++++++++
 examples/package.json                              |   1 +
 examples/verify-proxmox-2-lxc.ts                   | 134 ++++
 packages/client/client-fluent/package.json         |   2 +
 packages/client/client-fluent/src/chain-builder.ts |  27 +-
 packages/client/client/package.json                |   1 +
 packages/client/client/src/index.ts                |   2 +
 ...implementation-journey-educational-telemetry.md | 865 +++++++++++++++++++++
 packages/tooling/middleware-errors/src/index.ts    |   2 +-
 pnpm-lock.yaml                                     |  31 +
 10 files changed, 1441 insertions(+), 4 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/docs/research/15-agent-onboarding-friction-analysis.md b/docs/research/15-agent-onboarding-friction-analysis.md
new file mode 100644
index 0000000..9067fda
--- /dev/null
+++ b/docs/research/15-agent-onboarding-friction-analysis.md
@@ -0,0 +1,380 @@
+# Agent Onboarding Friction Analysis: A First-Contact Experience Report
+
+> **Document Type**: Research / Post-Mortem Analysis  
+> **Date**: 2025-12-31  
+> **Context**: AI agent attempting to use 01 client for multi-hop SSH to Proxmox infrastructure  
+> **Outcome**: Success after significant friction; multiple pain points identified
+
+---
+
+## Executive Summary
+
+This document captures the raw experience of an AI agent being "dropped in" to the 01 client ecosystem with minimal context, tasked with a seemingly simple goal: **verify what LXC containers are running on Proxmox-2 via Proxmox-1 as a jump box**.
+
+The task was ultimately successful, but the journey exposed significant friction points that would frustrate both AI agents and human developers—especially those coming from Python/Bash backgrounds who expect minimal ceremony for infrastructure tasks.
+
+**Key Finding**: The 01 client has excellent architectural foundations but suffers from a "last mile" problem where the gap between documentation promises and working code is too wide for newcomers.
+
+---
+
+## The Task
+
+```
+Goal: List LXC containers on Proxmox-2 using Proxmox-1 as a jump box
+Expected time: 5-10 minutes for an experienced user
+Actual time: ~20 minutes with extensive research
+```
+
+**What should have been simple:**
+```typescript
+// Dream state: this is all it should take
+await mset().vault().ssh('server-1').ssh('server-2').exec('pct list');
+```
+
+---
+
+## Friction Points Encountered
+
+### 1. 🔴 Secret Key Discovery: "Which key do I use?"
+
+**The Problem:**
+The vault contained 22 secrets with multiple key-related entries:
+- `PROXMOX_KEY_PROXMOX_1`
+- `PROXMOX_KEY_PROXMOX_2`
+- `PROXMOX_KEY_PATH_PROXMOX_1`
+- `PROXMOX_KEY_PATH_PROXMOX_2`
+- `FLEET_SSH_PRIVATE_KEY`
+- `FLEET_SSH_PUBLIC_KEY`
+
+The examples and documentation consistently referenced `PROXMOX_KEY_PROXMOX_1`, but **the actual working key was `FLEET_SSH_PRIVATE_KEY`**.
+
+**Impact:**
+- Multiple failed attempts with misleading error messages
+- No way to discover correct key without trial-and-error or user intervention
+- Documentation/examples were stale relative to actual vault state
+
+**Recommendation:**
+```typescript
+// Agent-friendly: vault should expose key metadata
+const vault = await mset().vault();
+vault.describe('FLEET_SSH_PRIVATE_KEY');
+// => { type: 'ssh-private-key', hosts: ['proxmox-*'], lastUsed: '2025-12-30' }
+
+// Or: automatic key discovery for a host
+vault.keyFor('server-2'); // => 'FLEET_SSH_PRIVATE_KEY'
+```
+
+---
+
+### 2. 🔴 Fluent API Secrets Not Passed to Executor
+
+**The Problem:**
+The fluent API pattern from README:
+```typescript
+await mset().vault().ssh('host', { keySecret: 'KEY' }).exec('command');
+```
+
+Failed with: `SSH Key Secret 'PROXMOX_KEY_PROXMOX_1' not found in resolved secrets.`
+
+The vault was loading secrets correctly (22 secrets found), but they weren't being passed to the underlying executor. The `secrets` Map in `FluentChainBuilder` remained empty.
+
+**Root Cause:**
+The `FluentChainBuilder` class stores a `secretProvider` but never populates the `secrets: Map<string, string>` that the executor expects. This is a code path mismatch between lazy secret resolution and eager executor requirements.
+
+**Impact:**
+- The "recommended" API from the README doesn't work for the primary use case
+- Users must fall back to the verbose explicit API pattern
+- Broken trust in documentation
+
+**Recommendation:**
+1. Fix the fluent API to resolve secrets before execution
+2. Or: make the executor accept a `SecretResolver` interface instead of a `Map`
+
+---
+
+### 3. 🟠 Module Resolution Chaos
+
+**The Problem:**
+
+Running scripts from different directories produced different module resolution failures:
+
+```bash
+# From project root - fails
+pnpm tsx scripts/verify.ts
+# Error: Cannot find package '@mset/secrets'
+
+# From examples/ - works (sometimes)
+cd examples && pnpm tsx verify.ts
+```
+
+The examples directory has explicit workspace dependencies, but scripts/ does not. This is a monorepo structure issue that creates inconsistent developer experience.
+
+**Impact:**
+- Scripts can't be placed in the natural location (`scripts/`)
+- Must understand pnpm workspace linking to troubleshoot
+- Examples are tightly coupled to their directory location
+
+**Recommendation:**
+- Add a root-level barrel export or create a `@mset/cli` entry point
+- Or: document clearly where runnable scripts must live
+- Consider a single unified package for scripting use cases
+
+---
+
+### 4. 🟠 Stale Examples
+
+**The Problem:**
+
+The example file `ssh-to-proxmox.ts` referenced an import that no longer exists:
+```typescript
+import { withTopology } from '@mset/executor/real'; // Doesn't exist!
+```
+
+The correct import is:
+```typescript
+import { withTopology } from '@mset/middleware-topology';
+```
+
+**Impact:**
+- Examples are the first thing developers try; broken examples destroy confidence
+- Must reverse-engineer working code from package source
+
+**Recommendation:**
+- Automated example validation in CI
+- Examples should be integration tests that run on every build
+
+---
+
+### 5. 🟠 Multi-Hop SSH Key Semantics Unclear
+
+**The Problem:**
+
+For multi-hop SSH, the documentation implied:
+- First hop uses vault key
+- Second hop uses "inter-host key" on jump box
+
+The reality:
+- The 01 client uses SSH ProxyCommand, meaning **all hops authenticate from the local machine**
+- The same key must be specified for each hop (if not using agent forwarding)
+
+The test script `test-proxmox-3-4.ts` had comments suggesting otherwise:
+```typescript
+.ssh(proxmox3Host, { user: 'root' }); // "No key needed, inter-host key exists"
+```
+
+This is misleading—it only works if the key is NOT needed because the secrets map is broken (mock mode?) or if there's SSH agent forwarding configured.
+
+**Impact:**
+- Mental model mismatch between documentation and reality
+- Debugging SSH issues without understanding the actual mechanism
+
+**Recommendation:**
+- Document clearly: "Multi-hop uses ProxyCommand; same key needed for all hops"
+- Consider supporting SSH agent forwarding as an alternative
+- Add a `--verbose` mode that shows the exact SSH command being constructed
+
+---
+
+### 6. 🟡 Error Messages Lack Actionable Guidance
+
+**The Problem:**
+
+When SSH authentication failed:
+```
+root@server-2.homelab.example: Permission denied (publickey,password).
+```
+
+This is the raw SSH error. The 01 client could add:
+- Which key was attempted
+- What keys are available in the vault
+- Suggestions for troubleshooting
+
+**Recommendation:**
+```typescript
+// Better error:
+`SSH authentication failed to server-2.homelab.example
+  Key used: PROXMOX_KEY_PROXMOX_1 (RSA SHA256:BBAZ48...)
+  
+  Troubleshooting:
+  - Verify key is authorized on target host
+  - Available keys in vault: FLEET_SSH_PRIVATE_KEY, PROXMOX_KEY_PROXMOX_2
+  - Run: mset vault test-key FLEET_SSH_PRIVATE_KEY proxmox-2`
+```
+
+---
+
+### 7. 🟡 No "Just Works" Discovery Mode
+
+**The Problem:**
+
+An agent (or developer) approaching this system must:
+1. Read extensive documentation
+2. Understand the vault structure
+3. Know the correct secret names
+4. Understand topology graph construction
+5. Know which imports come from which packages
+
+There's no discovery mode that can introspect and suggest.
+
+**Recommendation:**
+
+```typescript
+// Discovery mode for agents
+const discovery = await mset().discover();
+
+console.log(discovery.hosts);
+// ['server-1.homelab.example', 'server-2.homelab.example', ...]
+
+console.log(discovery.suggestPath('server-2'));
+// { path: ['local', 'server-1', 'server-2'], 
+//   key: 'FLEET_SSH_PRIVATE_KEY', 
+//   confidence: 0.95 }
+
+// Auto-configure and execute
+await mset().auto('server-2').exec('pct list');
+```
+
+---
+
+## Comparison: Python Scripter Experience
+
+A Python developer would expect:
+
+```python
+# fabric / paramiko style
+from fabric import Connection
+
+jump = Connection('root@proxmox-1', connect_kwargs={'key_filename': '~/.ssh/id_rsa'})
+with jump.forward_remote():
+    result = Connection('root@proxmox-2').run('pct list')
+    print(result.stdout)
+```
+
+Or even simpler with Ansible:
+
+```yaml
+- hosts: proxmox-2
+  tasks:
+    - command: pct list
+```
+
+**What Python scripters value:**
+1. Minimal imports
+2. Obvious parameter names
+3. Secrets from environment or standard locations
+4. Working examples they can copy-paste
+5. Errors that tell them what to fix
+
+---
+
+## Recommendations for White-Glove Agent Experience
+
+### Tier 1: Critical Fixes (Do First)
+
+| Issue | Fix | Effort |
+|-------|-----|--------|
+| Fluent API secrets not passed | Wire `secretProvider` to executor | Medium |
+| Stale examples | Add example tests to CI | Low |
+| Import path confusion | Unified `@mset/client` with all re-exports | Medium |
+
+### Tier 2: Agent-Friendly Enhancements
+
+| Feature | Description | Effort |
+|---------|-------------|--------|
+| `vault.describe(key)` | Return metadata about a secret's intended use | Low |
+| `vault.keyFor(host)` | Auto-discover which key to use for a host | Medium |
+| `mset().discover()` | Introspection mode for agents | High |
+| Enhanced error messages | Include vault state, suggestions | Medium |
+
+### Tier 3: Zero-Config Experience
+
+| Feature | Description | Effort |
+|---------|-------------|--------|
+| `mset --auto proxmox-2 'pct list'` | CLI that auto-discovers path | High |
+| Topology from SSH config | Parse `~/.ssh/config` for hosts | Medium |
+| Key probing | Try available keys automatically | Medium |
+| Agent instruction file | `.mset/agent-hints.json` with common tasks | Low |
+
+---
+
+## Agent-Specific Recommendations
+
+### 1. Structured Vault Metadata
+
+```json
+{
+  "secrets": {
+    "FLEET_SSH_PRIVATE_KEY": {
+      "type": "ssh-private-key",
+      "description": "Unified SSH key for all Proxmox hosts",
+      "authorized_hosts": ["proxmox-*"],
+      "preferred": true
+    },
+    "PROXMOX_KEY_PROXMOX_1": {
+      "type": "ssh-private-key", 
+      "description": "Legacy key for proxmox-1 only",
+      "deprecated": true,
+      "use_instead": "FLEET_SSH_PRIVATE_KEY"
+    }
+  }
+}
+```
+
+### 2. Agent-Readable Topology Manifest
+
+```yaml
+# .mset/topology.yaml
+hosts:
+  proxmox-1:
+    address: server-1.homelab.example
+    role: jump-box
+    key: FLEET_SSH_PRIVATE_KEY
+    
+  proxmox-2:
+    address: server-2.homelab.example
+    via: proxmox-1
+    key: FLEET_SSH_PRIVATE_KEY
+    capabilities: [pct, docker]
+```
+
+### 3. Pre-Flight Check Command
+
+```bash
+mset preflight proxmox-2
+# Output:
+# ✅ Host resolvable: server-2.homelab.example -> 192.168.1.42
+# ✅ Jump box reachable: proxmox-1 (12ms latency)
+# ✅ SSH key found: FLEET_SSH_PRIVATE_KEY
+# ✅ Key authorized on proxmox-1
+# ⚠️  Key NOT verified on proxmox-2 (requires jump)
+# 
+# Suggested command:
+#   mset().vault().ssh('server-1', {keySecret: 'FLEET_SSH_PRIVATE_KEY'})
+#         .ssh('server-2', {keySecret: 'FLEET_SSH_PRIVATE_KEY'})
+#         .exec('pct list')
+```
+
+---
+
+## Conclusion
+
+The 01 client has sophisticated type-safe infrastructure, but the **first five minutes** of a new user's (or agent's) experience is frustrating. The system optimizes for correctness and safety at the cost of discoverability and immediacy.
+
+For home lab enthusiasts and Python scripters, the standard is:
+> "If I can SSH to it manually, your tool should work with zero additional configuration."
+
+The path forward is not to abandon type safety, but to **layer discovery and automation on top** so that users fall into the pit of success without needing to understand grants, topology graphs, or secret providers.
+
+**The 01 client should feel like having an experienced infrastructure engineer on call—one who already knows your environment and just asks "what do you want to do?"**
+
+---
+
+## Appendix: Session Artifacts
+
+The working script that emerged from this session: [`examples/verify-proxmox-2-lxc.ts`](../../examples/verify-proxmox-2-lxc.ts)
+
+Key learnings:
+1. Use `FLEET_SSH_PRIVATE_KEY` for all Proxmox hosts
+2. Use the explicit API with `TopologyGraph` when fluent fails
+3. Run from `examples/` directory to get proper module resolution
+4. Specify `keySecret` on ALL hops, not just the first one
diff --git a/examples/package.json b/examples/package.json
index 5423d7a..d39993e 100644
--- a/examples/package.json
+++ b/examples/package.json
@@ -13,6 +13,7 @@
     "dependencies": {
         "@mset/client": "workspace:*",
         "@mset/executor": "workspace:*",
+        "@mset/middleware-topology": "workspace:*",
         "@mset/secrets": "workspace:*",
         "@mset/topology": "workspace:*",
         "dotenv": "^16.0.0"
diff --git a/examples/verify-proxmox-2-lxc.ts b/examples/verify-proxmox-2-lxc.ts
new file mode 100644
index 0000000..a98fb8f
--- /dev/null
+++ b/examples/verify-proxmox-2-lxc.ts
@@ -0,0 +1,134 @@
+/**
+ * Verify LXC containers running on Proxmox-2 via Proxmox-1 jump box
+ * Using the FLEET_SSH_PRIVATE_KEY which appears to be the unified key
+ * 
+ * Run with: cd examples && pnpm tsx verify-proxmox-2-lxc.ts
+ */
+
+import 'dotenv/config';
+import * as path from 'path';
+import { fileURLToPath } from 'url';
+import { createSecretChain, VaultSecretProvider } from '@mset/secrets';
+import { realExecutor, withProdCommands } from '@mset/executor/real';
+import { withTopology } from '@mset/middleware-topology';
+import { createTopologyGraph } from '@mset/topology';
+
+const __filename = fileURLToPath(import.meta.url);
+const __dirname = path.dirname(__filename);
+const projectRoot = path.resolve(__dirname, '..');
+
+async function main() {
+    console.log('=== Verifying LXC Containers on Proxmox-2 via Jump Box ===\n');
+
+    // Initialize Vault
+    console.log('🔐 Initializing Vault...');
+    const vault = new VaultSecretProvider({ projectRoot, verbose: false });
+    const secrets = createSecretChain([vault]);
+
+    // Resolve secrets for hosts
+    console.log('📋 Resolving secrets...');
+    const proxmox1Host = await secrets.resolve('PROXMOX_HOST_1');
+    const proxmox2Host = await secrets.resolve('PROXMOX_HOST_2');
+
+    // Try the FLEET key - this appears to be the unified SSH key
+    const fleetKey = await secrets.resolve('FLEET_SSH_PRIVATE_KEY');
+    // Also try the specific proxmox-2 key
+    const proxmox2Key = await secrets.resolve('PROXMOX_KEY_PROXMOX_2');
+
+    if (!proxmox1Host || !proxmox2Host) {
+        console.error('❌ Missing required host secrets');
+        process.exit(1);
+    }
+
+    console.log(`   ✅ Jump Box (Proxmox-1): ${proxmox1Host.value}`);
+    console.log(`   ✅ Target (Proxmox-2): ${proxmox2Host.value}`);
+    console.log(`   FLEET_SSH_PRIVATE_KEY: ${fleetKey ? '✅ found' : '❌ missing'}`);
+    console.log(`   PROXMOX_KEY_PROXMOX_2: ${proxmox2Key ? '✅ found' : '❌ missing'}`);
+
+    // Build topology graph: local -> proxmox-1 -> proxmox-2
+    console.log('\n🌐 Building Topology Graph...');
+    const graph = createTopologyGraph();
+
+    graph.addNode({ id: 'local', type: 'local', name: 'Antigravity' });
+    graph.addNode({ id: 'server-1', type: 'host', name: 'Proxmox Jump Box' });
+    graph.addNode({ id: 'server-2', type: 'host', name: 'Proxmox-2 Target' });
+
+    // Edge: local -> proxmox-1 (use FLEET key)
+    graph.addEdge({
+        from: 'local',
+        to: 'server-1',
+        method: 'ssh',
+        params: {
+            host: proxmox1Host.value,
+            user: 'root',
+            keySecret: 'FLEET_SSH_PRIVATE_KEY'  // Using FLEET key instead
+        }
+    });
+
+    // Edge: proxmox-1 -> proxmox-2 (use FLEET key or specific key)  
+    graph.addEdge({
+        from: 'server-1',
+        to: 'server-2',
+        method: 'ssh',
+        params: {
+            host: proxmox2Host.value,
+            user: 'root',
+            keySecret: 'FLEET_SSH_PRIVATE_KEY'  // Using FLEET key
+        }
+    });
+
+    console.log(`   local -> proxmox-1 -> proxmox-2`);
+
+    // Initialize executor with topology
+    console.log('\n⚙️ Initializing Executor Stack...');
+    const executor = withProdCommands(withTopology(realExecutor, { graph, verbose: true }), { verbose: true });
+
+    // Resolve all secrets into a Map for the executor
+    const allSecrets = new Map<string, string>();
+    for (const key of vault.listKeys()) {
+        const res = await secrets.resolve(key);
+        if (res) allSecrets.set(key, res.value);
+    }
+    console.log(`   Loaded ${allSecrets.size} secrets`);
+
+    // Execute pct list on proxmox-2
+    console.log('\n🚀 Executing: pct list');
+    const result = await executor.execute('pct list', {
```

</details>

---

### Commit: `f8b2dce`

**Message**: refactor: Extract TraceExecutor to @mset/exec-trace (R-OPT-06)

```
Author: MSET Agent
Date: Fri Dec 26 11:19:17 2025 -0700

refactor: Extract TraceExecutor to @mset/exec-trace (R-OPT-06)

Phase 4 of opt-in architecture: Pure interface packages

## Changes
- Created @mset/exec-trace package with TraceExecutor
- Removed trace.ts from executor package
- Updated registry to not auto-register executors
- Registry now returns undefined if no matching executor
- Added clearExecutorRegistry() for testing
- Updated client to re-export from exec-trace
- Also added AuditVisitor exports to client

## Breaking changes in @mset/executor
- TraceExecutor/traceExecutor removed (import from @mset/exec-trace)
- selectExecutor() now returns IExecutor | undefined
- No executors auto-registered

## Package structure now
- @mset/executor: Interface + registry only (~150 LOC)
- @mset/exec-trace: TraceExecutor (~40 LOC)
- @mset/exec-mock: MockExecutor (~90 LOC)
- @mset/exec-real: RealExecutor (~80 LOC)
- @mset/exec-dryrun: DryRunExecutor (~50 LOC)

All 25 packages pass (~295 tests).


 packages/client/package.json                       |  1 +
 packages/client/src/index.ts                       | 14 ++++++----
 packages/exec-trace/package.json                   | 31 +++++++++++++++++++++
 .../src/trace.ts => exec-trace/src/executor.ts}    |  4 +--
 packages/exec-trace/src/index.ts                   |  8 ++++++
 .../{executor => exec-trace}/tests/trace.test.ts   |  0
 packages/exec-trace/tsconfig.json                  | 26 ++++++++++++++++++
 packages/exec-trace/vitest.config.ts               |  9 ++++++
 packages/executor/src/index.ts                     | 17 +++++++++---
 packages/executor/src/registry.ts                  | 32 ++++++++++++++--------
 pnpm-lock.yaml                                     | 19 +++++++++++++
 11 files changed, 138 insertions(+), 23 deletions(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client/package.json b/packages/client/package.json
index 3671cdc..c223775 100644
--- a/packages/client/package.json
+++ b/packages/client/package.json
@@ -23,6 +23,7 @@
         "@mset/grants": "workspace:*",
         "@mset/context": "workspace:*",
         "@mset/executor": "workspace:*",
+        "@mset/exec-trace": "workspace:*",
         "@mset/exec-mock": "workspace:*",
         "@mset/exec-dryrun": "workspace:*",
         "@mset/exec-real": "workspace:*",
diff --git a/packages/client/src/index.ts b/packages/client/src/index.ts
index 7039336..9b255b5 100644
--- a/packages/client/src/index.ts
+++ b/packages/client/src/index.ts
@@ -36,17 +36,20 @@ export {
 } from '@mset/grants';
 
 // Context
-export type { IContext, IProvider, SpawnOptions } from '@mset/context';
+export type { IContext, Observer, IProvider, SpawnOptions } from '@mset/context';
 export { createContext, ContextImpl } from '@mset/context';
 
-// Executor (TraceExecutor + registry)
+// Executor (interface + registry only)
 export type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
-export { TraceExecutor, traceExecutor, registerExecutor, selectExecutor } from '@mset/executor';
+export { registerExecutor, selectExecutor } from '@mset/executor';
 
 // ============================================================================
 // Layer 1: Execution Modes
 // ============================================================================
 
+// TraceExecutor (safe default - moved to own package)
+export { TraceExecutor, traceExecutor } from '@mset/exec-trace';
+
 export { MockExecutor, mockExecutor, configureMock } from '@mset/exec-mock';
 export { DryRunExecutor, dryRunExecutor } from '@mset/exec-dryrun';
 export { RealExecutor, realExecutor } from '@mset/exec-real';
@@ -55,10 +58,11 @@ export { RealExecutor, realExecutor } from '@mset/exec-real';
 // Layer 2: Extensions
 // ============================================================================
 
-// Audit
+// Audit (now opt-in via Visitor pattern)
 export type { AuditEntry, AuditAction, AuditTrail } from '@mset/audit';
-export { AuditCollector, globalAudit } from '@mset/audit';
+export { AuditCollector, globalAudit, AuditVisitor, createAuditVisitor } from '@mset/audit';
 
 // Contrib (provider builder, authorization)
 export type { ProviderDefinition, MockFactory, RealFactory } from '@mset/contrib';
 export { defineProvider, ProviderBuilder, authorize, authorizeMock, authorizeDryRun } from '@mset/contrib';
+
diff --git a/packages/exec-trace/package.json b/packages/exec-trace/package.json
new file mode 100644
index 0000000..b467460
--- /dev/null
+++ b/packages/exec-trace/package.json
@@ -0,0 +1,31 @@
+{
+    "name": "@mset/exec-trace",
+    "version": "0.1.0",
+    "description": "TraceExecutor - safe default executor that only logs",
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
+        "@mset/executor": "workspace:*"
+    },
+    "devDependencies": {
+        "typescript": "^5.9.3",
+        "vitest": "^3.2.4"
+    }
+}
\ No newline at end of file
diff --git a/packages/executor/src/trace.ts b/packages/exec-trace/src/executor.ts
similarity index 94%
rename from packages/executor/src/trace.ts
rename to packages/exec-trace/src/executor.ts
index 5c2859b..ae65c39 100644
--- a/packages/executor/src/trace.ts
+++ b/packages/exec-trace/src/executor.ts
@@ -2,11 +2,11 @@
  * TraceExecutor - The safe default executor
  * 
  * Only logs what would happen. Zero side effects.
- * This is the ONLY executor bundled in core.
+ * This is the recommended default for all contexts.
  */
 
 import { capGrant } from '@mset/grants';
-import type { IExecutor, ExecutorResult, ExecutorOptions } from './types.js';
+import type { IExecutor, ExecutorResult, ExecutorOptions } from '@mset/executor';
 
 /**
  * TraceExecutor logs operations without executing them.
diff --git a/packages/exec-trace/src/index.ts b/packages/exec-trace/src/index.ts
new file mode 100644
index 0000000..62bbfa5
--- /dev/null
+++ b/packages/exec-trace/src/index.ts
@@ -0,0 +1,8 @@
+/**
+ * @mset/exec-trace - Public API
+ * 
+ * TraceExecutor - the safe default executor that only logs.
+ * Zero side effects, perfect for debugging and dry runs.
+ */
+
+export { TraceExecutor, traceExecutor } from './executor.js';
diff --git a/packages/executor/tests/trace.test.ts b/packages/exec-trace/tests/trace.test.ts
similarity index 100%
rename from packages/executor/tests/trace.test.ts
rename to packages/exec-trace/tests/trace.test.ts
diff --git a/packages/exec-trace/tsconfig.json b/packages/exec-trace/tsconfig.json
new file mode 100644
index 0000000..f4819e3
--- /dev/null
+++ b/packages/exec-trace/tsconfig.json
@@ -0,0 +1,26 @@
+{
+    "compilerOptions": {
+        "target": "ES2022",
+        "module": "ESNext",
+        "moduleResolution": "bundler",
+        "lib": [
+            "ES2022"
+        ],
+        "strict": true,
+        "declaration": true,
+        "declarationMap": true,
+        "sourceMap": true,
+        "outDir": "./dist",
+        "rootDir": "./src",
+        "skipLibCheck": true,
+        "esModuleInterop": true
+    },
+    "include": [
+        "src/**/*"
+    ],
+    "exclude": [
+        "node_modules",
+        "dist",
+        "tests"
+    ]
+}
\ No newline at end of file
diff --git a/packages/exec-trace/vitest.config.ts b/packages/exec-trace/vitest.config.ts
new file mode 100644
index 0000000..9ba0d9c
--- /dev/null
+++ b/packages/exec-trace/vitest.config.ts
@@ -0,0 +1,9 @@
+import { defineConfig } from 'vitest/config';
+
+export default defineConfig({
+    test: {
+        globals: true,
+        environment: 'node',
+        include: ['tests/**/*.test.ts'],
+    },
+});
diff --git a/packages/executor/src/index.ts b/packages/executor/src/index.ts
index b269cfc..0b506de 100644
--- a/packages/executor/src/index.ts
+++ b/packages/executor/src/index.ts
@@ -1,12 +1,21 @@
 /**
- * @mset/executor - Public API
+ * @mset/executor - Public API (Interface-Only Package)
+ * 
+ * This package contains ONLY the IExecutor interface and registry.
+ * Executor implementations live in separate packages:
+ * - @mset/exec-trace - TraceExecutor (safe default)
+ * - @mset/exec-mock - MockExecutor
+ * - @mset/exec-real - RealExecutor
+ * - @mset/exec-dryrun - DryRunExecutor
  */
 
 // Types
 export type { IExecutor, ExecutorResult, ExecutorOptions } from './types.js';
 
-// TraceExecutor (the only bundled executor)
-export { TraceExecutor, traceExecutor } from './trace.js';
-
 // Registry
 export { registerExecutor, selectExecutor, getRegisteredExecutors } from './registry.js';
+
+// NOTE: TraceExecutor has been moved to @mset/exec-trace
+// Import from there instead:
+// import { TraceExecutor, traceExecutor } from '@mset/exec-trace';
+
diff --git a/packages/executor/src/registry.ts b/packages/executor/src/registry.ts
index 7cce3d6..c33d515 100644
--- a/packages/executor/src/registry.ts
+++ b/packages/executor/src/registry.ts
@@ -1,10 +1,18 @@
 /**
  * Executor Registry - Grant-based executor selection
+ * 
+ * NOTE: This registry does NOT auto-register any executors.
+ * Executors must be registered by the consumer:
+ * 
+ * @example
+ * import { registerExecutor } from '@mset/executor';
+ * import { traceExecutor } from '@mset/exec-trace';
+ * 
+ * registerExecutor(traceExecutor);
  */
 
-import type { Grant, CapGrant, Has } from '@mset/grants';
+import type { Grant } from '@mset/grants';
 import type { IExecutor } from './types.js';
-import { traceExecutor } from './trace.js';
 
 // =============================================================================
 // Registry
@@ -28,9 +36,9 @@ export function registerExecutor(executor: IExecutor): void {
  * Selection logic:
  * 1. Filter to executors whose required grant is in the grant set
  * 2. Select the highest priority executor
- * 3. Fall back to TraceExecutor if no other matches
+ * 3. Return undefined if no matching executor
  */
-export function selectExecutor<G extends Grant>(grants: readonly Grant[]): IExecutor {
+export function selectExecutor(grants: readonly Grant[]): IExecutor | undefined {
     // Find all matching executors
     for (const executor of executorRegistry) {
         const requiredCap = executor.requiredGrant[Symbol.for('__cap') as keyof typeof executor.requiredGrant];
@@ -46,8 +54,8 @@ export function selectExecutor<G extends Grant>(grants: readonly Grant[]): IExec
         }
     }
 
-    // Fall back to trace executor
-    return traceExecutor;
+    // No matching executor found
+    return undefined;
 }
 
 /**
@@ -57,9 +65,9 @@ export function getRegisteredExecutors(): readonly IExecutor[] {
     return executorRegistry;
 }
 
-// =============================================================================
-// Initialize with TraceExecutor
-// =============================================================================
-
-// Register TraceExecutor as the default
-registerExecutor(traceExecutor);
+/**
+ * Clear all registered executors (for testing)
+ */
+export function clearExecutorRegistry(): void {
+    executorRegistry.length = 0;
+}
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
index ed6d629..7c0d8ca 100644
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -66,6 +66,9 @@ importers:
       '@mset/exec-real':
         specifier: workspace:*
         version: link:../exec-real
+      '@mset/exec-trace':
+        specifier: workspace:*
+        version: link:../exec-trace
       '@mset/executor':
         specifier: workspace:*
         version: link:../executor
@@ -163,6 +166,22 @@ importers:
         specifier: ^3.2.4
         version: 3.2.4(@types/node@25.0.3)(yaml@2.8.2)
 
+  packages/exec-trace:
+    dependencies:
+      '@mset/executor':
+        specifier: workspace:*
+        version: link:../executor
+      '@mset/grants':
+        specifier: workspace:*
+        version: link:../grants
+    devDependencies:
+      typescript:
+        specifier: ^5.9.3
+        version: 5.9.3
+      vitest:
+        specifier: ^3.2.4
+        version: 3.2.4(@types/node@25.0.3)(yaml@2.8.2)
+
   packages/executor:
     dependencies:
       '@mset/grants':
```

</details>

---

### Commit: `4a0ccb0`

**Message**: feat: Phase 1 - Add TraceExecutor, MockerExecutor, and new capabilities

```
Author: MSET Agent
Date: Tue Dec 23 17:11:24 2025 -0700

feat: Phase 1 - Add TraceExecutor, MockerExecutor, and new capabilities

- Add src/execution/trace-executor.ts - logs commands without executing
- Add src/execution/mocker-executor.ts - pattern-matching mock responses
- Add 'trace' and 'mock' capabilities to Capability type

Part of unified-migration plan


 packages/client-impl/src/contracts/capabilities.ts |  11 +-
 .../client-impl/src/execution/mocker-executor.ts   | 348 +++++++++++++++++++++
 .../client-impl/src/execution/trace-executor.ts    | 236 ++++++++++++++
 3 files changed, 594 insertions(+), 1 deletion(-)
```

<details>
<summary>View Diff (click to expand)</summary>

```diff
diff --git a/packages/client-impl/src/contracts/capabilities.ts b/packages/client-impl/src/contracts/capabilities.ts
index 3af0930..b6aff0a 100644
--- a/packages/client-impl/src/contracts/capabilities.ts
+++ b/packages/client-impl/src/contracts/capabilities.ts
@@ -4,7 +4,16 @@
  * These types encode the authorization state of a node at compile time.
  */
 
-export type Capability = 'dry-run' | 'execute' | 'mutate' | 'destroy';
+/**
+ * Core capabilities for execution modes:
+ * - 'dry-run': Simulated execution with receipts/mocks
+ * - 'execute': Real execution
+ * - 'trace': Log commands without executing (returns command string)
+ * - 'mock': Pattern-matching mock responses
+ * - 'mutate': Permission for write operations
+ * - 'destroy': Permission for destructive operations
+ */
+export type Capability = 'dry-run' | 'execute' | 'trace' | 'mock' | 'mutate' | 'destroy';
 
 // Utility to detect 'any' type
 export type IsAny<T> = 0 extends (1 & T) ? true : false;
diff --git a/packages/client-impl/src/execution/mocker-executor.ts b/packages/client-impl/src/execution/mocker-executor.ts
new file mode 100644
index 0000000..fc31304
--- /dev/null
+++ b/packages/client-impl/src/execution/mocker-executor.ts
@@ -0,0 +1,348 @@
+/**
+ * Mocker Executor
+ * 
+ * An executor that matches commands against user-defined rules
+ * and returns mock responses.
+ * 
+ * Use case: Testing, development, selective mocking.
+ * 
+ * @example
+ * ```typescript
+ * const node = await createNode().authorizeMock([
+ *     mockPattern('tailscale', /tailscale status/, '{"status": "Running"}'),
+ *     mockCommand('whoami', 'testuser'),
+ * ]);
+ * 
+ * const status = await node.exec!('tailscale status');
+ * // Returns: '{"status": "Running"}'
+ * ```
+ * 
+ * @see unified_migration_plan.md Phase 1: Core Type System
+ */
+
+import { IExecutor, ExecOptions, ChainStep, SecretValue } from '@mset/client-api';
+
+// ============================================================
+// MOCK RULE INTERFACE
+// ============================================================
+
+/**
+ * A rule that determines how to mock a command.
+ */
+export interface MockRule {
+    /** Unique name for debugging/logging */
+    name: string;
+
+    /**
+     * Test if this rule matches the command.
+     * 
+     * @param command - The command string
+     * @param chain - The chain steps leading to this command
+     * @returns true if this rule should handle the command
+     */
+    matches(command: string, chain: ChainStep[]): boolean;
+
+    /**
+     * Generate the mock response.
+     * 
+     * @param command - The matched command
+     * @param chain - The chain steps
+     * @returns The mock response (sync or async)
+     */
+    respond(command: string, chain: ChainStep[]): string | Promise<string>;
+}
+
+/**
+ * Fallback behavior when no rule matches.
+ */
+export type MockFallback = 'trace' | 'empty' | 'error';
+
+/**
+ * Configuration for the MockerExecutor.
+ */
+export interface MockerExecutorConfig {
+    /** Rules to match against, in priority order */
+    rules: MockRule[];
+
+    /** What to do when no rule matches (default: 'trace') */
+    fallback?: MockFallback;
+
+    /** Whether to log matches to console (default: true) */
+    logToConsole?: boolean;
+}
+
+// ============================================================
+// MOCKER EXECUTOR
+// ============================================================
+
+/**
+ * An executor that matches commands against rules and returns mock responses.
+ * 
+ * This enables flexible testing and development:
+ * - Mock specific commands while tracing others
+ * - Mock by pattern (regex)
+ * - Mock by host in the chain
+ * - Mock by provider hints
+ */
+export class MockerExecutor implements IExecutor {
+    private rules: MockRule[];
+    private fallback: MockFallback;
+    private logToConsole: boolean;
+
+    constructor(config: MockerExecutorConfig) {
+        this.rules = [...config.rules];
+        this.fallback = config.fallback ?? 'trace';
+        this.logToConsole = config.logToConsole ?? true;
+    }
+
+    /**
+     * Execute a command using mock rules.
+     */
+    async exec(
+        command: string,
+        chain: ChainStep[],
+        _secrets: Map<string, SecretValue>,
+        _options?: ExecOptions
+    ): Promise<string> {
+        // Try each rule in order
+        for (const rule of this.rules) {
+            if (rule.matches(command, chain)) {
+                if (this.logToConsole) {
+                    console.log(`[MOCK:${rule.name}] ${command}`);
+                }
+                return rule.respond(command, chain);
+            }
+        }
+
+        // No match: apply fallback
+        return this.applyFallback(command, chain);
+    }
+
+    /**
+     * Mock a streaming command.
+     */
+    async execStream(
+        command: string,
+        chain: ChainStep[],
+        secrets: Map<string, SecretValue>,
+        options?: ExecOptions & {
+            onStdout?: (data: string) => void;
+            onStderr?: (data: string) => void;
+        }
+    ): Promise<void> {
+        const result = await this.exec(command, chain, secrets, options);
+
+        if (options?.onStdout) {
+            options.onStdout(result + '\n');
+        }
+    }
+
+    /**
+     * Mock a command with exit code.
+     */
+    async execWithCode(
+        command: string,
+        chain: ChainStep[],
+        secrets: Map<string, SecretValue>,
+        options?: ExecOptions
+    ): Promise<{ stdout: string; stderr: string; exitCode: number }> {
+        const result = await this.exec(command, chain, secrets, options);
+        return {
+            stdout: result,
+            stderr: '',
+            exitCode: 0,
+        };
+    }
+
+    // ============================================================
+    // RULE MANAGEMENT
+    // ============================================================
+
+    /**
+     * Add a rule at runtime.
+     */
+    addRule(rule: MockRule): void {
+        this.rules.push(rule);
+    }
+
+    /**
+     * Add a rule at the beginning (highest priority).
+     */
+    prependRule(rule: MockRule): void {
+        this.rules.unshift(rule);
+    }
+
+    /**
+     * Remove a rule by name.
+     */
+    removeRule(name: string): boolean {
+        const index = this.rules.findIndex(r => r.name === name);
+        if (index >= 0) {
+            this.rules.splice(index, 1);
+            return true;
+        }
+        return false;
+    }
+
+    /**
+     * Get all registered rules.
+     */
+    getRules(): readonly MockRule[] {
+        return [...this.rules];
+    }
+
+    /**
+     * Clear all rules.
+     */
+    clearRules(): void {
+        this.rules = [];
+    }
+
+    // ============================================================
+    // FALLBACK HANDLING
+    // ============================================================
+
+    private applyFallback(command: string, chain: ChainStep[]): string {
+        switch (this.fallback) {
+            case 'trace':
+                if (this.logToConsole) {
+                    console.log(`[MOCK:TRACE] ${command} (no rule matched)`);
+                }
+                return this.buildFullCommand(command, chain);
+
+            case 'empty':
+                if (this.logToConsole) {
+                    console.log(`[MOCK:EMPTY] ${command} (no rule matched)`);
+                }
+                return '';
+
+            case 'error':
+                throw new Error(`No mock rule matched command: ${command}`);
+        }
+    }
+
+    private buildFullCommand(command: string, chain: ChainStep[]): string {
+        let result = command;
+        for (let i = chain.length - 1; i >= 0; i--) {
+            const step = chain[i];
+            result = `${step.type} ${step.target} "${result.replace(/"/g, '\\"')}"`;
+        }
+        return result;
+    }
+}
+
+// ============================================================
+// HELPER FACTORIES
+// ============================================================
+
+/**
+ * Create a rule that matches commands by regex pattern.
+ * 
+ * @example
+ * mockPattern('tailscale-status', /tailscale\s+status/, '{"status": "Running"}')
+ */
+export function mockPattern(
+    name: string,
+    pattern: RegExp,
+    response: string | (() => string | Promise<string>)
+): MockRule {
+    return {
+        name,
+        matches: (cmd) => pattern.test(cmd),
+        respond: () => typeof response === 'function' ? response() : response,
+    };
+}
+
+/**
+ * Create a rule that matches exact command strings.
+ * 
+ * @example
+ * mockCommand('whoami', 'testuser')
+ */
+export function mockCommand(command: string, response: string): MockRule {
+    return {
+        name: `exact:${command.slice(0, 30)}`,
+        matches: (cmd) => cmd === command,
+        respond: () => response,
+    };
+}
+
+/**
+ * Create a rule that matches commands containing a substring.
+ * 
+ * @example
+ * mockContains('tailscale', '{"status": "ok"}')
+ */
+export function mockContains(substring: string, response: string): MockRule {
+    return {
+        name: `contains:${substring}`,
+        matches: (cmd) => cmd.includes(substring),
+        respond: () => response,
+    };
+}
+
+/**
+ * Create a rule that matches commands on a specific host.
+ * 
+ * @example
+ * mockHost('prod-server', '{"mocked": true}')
+ */
+export function mockHost(host: string, response: string): MockRule {
+    return {
+        name: `host:${host}`,
+        matches: (_, chain) => chain.some(s => s.type === 'ssh' && s.target === host),
+        respond: () => response,
+    };
+}
+
+/**
+ * Create a rule that matches commands in a specific container.
+ * 
+ * @example
+ * mockContainer('nginx', 'mocked response')
+ */
+export function mockContainer(containerName: string, response: string): MockRule {
+    return {
+        name: `container:${containerName}`,
+        matches: (_, chain) => chain.some(
+            s => (s.type === 'docker' || s.type === 'lxc') && s.target === containerName
+        ),
+        respond: () => response,
+    };
+}
+
+/**
+ * Create a rule that matches any command and calls a handler.
+ * Useful as a catch-all or for dynamic responses.
+ * 
+ * @example
+ * mockAny('catch-all', (cmd) => `Mocked: ${cmd}`)
+ */
+export function mockAny(
+    name: string,
+    handler: (command: string, chain: ChainStep[]) => string | Promise<string>
+): MockRule {
+    return {
+        name,
+        matches: () => true,
+        respond: handler,
+    };
+}
+
+/**
+ * Create a rule that matches JSON-returning commands.
+ * 
+ * @example
+ * mockJson('k8s-pods', /kubectl get pods/, { items: [] })
+ */
+export function mockJson(
+    name: string,
+    pattern: RegExp,
+    response: unknown
+): MockRule {
+    return {
+        name,
+        matches: (cmd) => pattern.test(cmd),
+        respond: () => JSON.stringify(response),
+    };
+}
diff --git a/packages/client-impl/src/execution/trace-executor.ts b/packages/client-impl/src/execution/trace-executor.ts
new file mode 100644
index 0000000..1e4f6ed
--- /dev/null
+++ b/packages/client-impl/src/execution/trace-executor.ts
@@ -0,0 +1,236 @@
+/**
+ * Trace Executor
+ * 
+ * An executor that logs commands without executing them.
+ * Returns the command string that would have been executed.
+ * 
+ * Use case: Debugging, prototyping, understanding command flow.
+ * 
+ * @example
+ * ```typescript
+ * const node = await createNode().authorizeTrace();
+ * const cmd = await node.exec!('systemctl restart nginx');
+ * // Returns: 'ssh server "systemctl restart nginx"'
+ * // Console: [TRACE] ssh server "systemctl restart nginx"
+ * ```
+ * 
+ * @see unified_migration_plan.md Phase 1: Core Type System
+ */
+
+import { IExecutor, ExecOptions, ChainStep, SecretValue } from '@mset/client-api';
+
+/**
+ * Entry in the trace log.
+ */
+export interface TraceEntry {
+    /** The original command (innermost) */
+    command: string;
+
+    /** The fully-composed command including all wrappers */
+    fullCommand: string;
+
+    /** Human-readable description of the chain */
+    chain: string[];
+
+    /** When the command was traced */
+    timestamp: Date;
+
+    /** Options passed to exec (if any) */
+    options?: ExecOptions;
+}
+
+/**
+ * Configuration for the TraceExecutor.
+ */
+export interface TraceExecutorConfig {
+    /** Whether to log to console (default: true) */
+    logToConsole?: boolean;
+
+    /** Custom log function (if provided, replaces console.log) */
+    logger?: (message: string) => void;
+
+    /** Prefix for log messages (default: '[TRACE]') */
+    prefix?: string;
+}
+
+/**
+ * An executor that traces commands without executing them.
+ * 
+ * This is the safest execution mode - no side effects can occur.
+ * Useful for:
+ * - Debugging command composition
+ * - Prototyping workflows
+ * - Understanding what would be executed
+ * - Training new team members
+ */
+export class TraceExecutor implements IExecutor {
+    private trace: TraceEntry[] = [];
+    private config: Required<TraceExecutorConfig>;
+
+    constructor(config: TraceExecutorConfig = {}) {
+        this.config = {
+            logToConsole: config.logToConsole ?? true,
+            logger: config.logger ?? console.log,
+            prefix: config.prefix ?? '[TRACE]',
+        };
+    }
+
+    /**
+     * Trace a command execution.
+     * Does NOT execute the command - returns the command string.
+     */
+    async exec(
+        command: string,
+        chain: ChainStep[],
+        _secrets: Map<string, SecretValue>,
+        options?: ExecOptions
+    ): Promise<string> {
+        const fullCommand = this.buildFullCommand(command, chain);
+
+        const entry: TraceEntry = {
+            command,
+            fullCommand,
+            chain: chain.map(s => `${s.type}(${s.target})`),
+            timestamp: new Date(),
+            options,
+        };
+
+        this.trace.push(entry);
+
+        if (this.config.logToConsole) {
+            this.config.logger(`${this.config.prefix} ${fullCommand}`);
+        }
+
+        return fullCommand;
+    }
+
+    /**
+     * Trace a streaming command.
+     * Does NOT execute - just logs and returns immediately.
+     */
+    async execStream(
+        command: string,
+        chain: ChainStep[],
+        _secrets: Map<string, SecretValue>,
+        options?: ExecOptions & {
+            onStdout?: (data: string) => void;
+            onStderr?: (data: string) => void;
+        }
```

</details>

---

