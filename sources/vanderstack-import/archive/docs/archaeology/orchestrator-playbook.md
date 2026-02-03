# Archaeology Orchestrator Playbook

> **Audience**: Orchestrator/Coordinator responsible for managing the distributed agent fleet
> **NOT for individual agents** - agents should reference `agent-fleet-instructions.md`

---

## Overview

This document contains orchestrator-level responsibilities that individual agents should NOT attempt:

1. Agent assignment and dispatch
2. Cross-agent dependency management
3. Gap analysis consolidation
4. Architectural decision-making
5. Remediation prioritization

---

## Phase 1: Agent Dispatch

### 1.1 Tag Assignment

Assign tags to agents using the suggested assignments in `tag-index.md`:

| Agent | Tags | Priority |
|-------|------|----------|
| Foundation-1 | philosophy, contracts-interfaces, type-state-pattern | P0 |
| Foundation-2 | authorization, grant-introspection | P0 |
| Execution-1 | execution-engine, handler-registry, middleware-pipeline | P0 |
| Execution-2 | concurrency-streaming, chain-steps | P0 |
| Secrets | secrets-management, satchel-pattern, gist-drop | P0 |
| Topology | topology-routing, multi-hop-execution, network-security | P0 |
| Agent-Gap | jules-api, agent-orchestrator, agent-tailscale-api | P1 |
| BDD-Gap | bdd-dsl, step-definitions, phase-model, testing-ethos | P1 |
| Provider-Infra | provider-proxmox, provider-kubernetes, provider-docker-compose | P2 |
| Provider-IaC | provider-ansible, provider-terraform | P2 |
| Provider-Net | provider-ssh, provider-tailscale | P2 |
| Provider-Util | provider-fs, provider-shell, provider-system | P2 |
| Provider-Agent | provider-satchel, provider-gist, provider-gistdrop | P2 |
| Client | fluent-api, context-spawning, extension-system, client-exports | P0 |
| Observability | logging, observability, diagnostics-debugging | P3 |
| Engineering | refactoring, build-release, legacy-removal | P3 |

### 1.2 Dispatch Order

1. **P0 agents first** - wait for completion before P1
2. **P1 agents second** - known gaps need P0 foundation context
3. **P2 agents in parallel** - provider domains are independent
4. **P3 agents last** - less critical

### 1.3 Agent Context Package

Each agent receives:
```yaml
assignment:
  tag: provider-proxmox
  priority: P2
  depends_on: [define-provider-pattern, execution-engine]
  
context:
  instructions: docs/archaeology/agent-fleet-instructions.md
  index: docs/archaeology/tag-index.md
  categories: docs/archaeology/semantic-labeling-categories.md
  
output:
  location: docs/archaeology/gaps/provider-proxmox-gap-analysis.md
  commit_prefix: "archaeology(provider-proxmox):"
```

---

## Phase 2: Monitoring

### 2.1 Track Completion

| Agent | Status | Gap Analysis | Missing Count | Critical |
|-------|--------|--------------|---------------|----------|
| Foundation-1 | ⏳ In Progress | - | - | - |
| Execution-1 | ✅ Complete | [link] | 2 | 0 |

### 2.2 Handle Dependencies

When an agent reports a cross-domain dependency:
1. Note in dependency tracker
2. Notify affected agent if still in progress
3. Schedule cross-reference review in consolidation

---

## Phase 3: Consolidation

### 3.1 Collect All Gap Analyses

```bash
ls docs/archaeology/gaps/*-gap-analysis.md
```

### 3.2 Build Master Inventory

Create `docs/archaeology/master-gap-inventory.md`:

```markdown
# Master Gap Inventory

## Critical Gaps (Severity: CRITICAL)
| Gap | Domain | Lines | Source | Status |
|-----|--------|-------|--------|--------|
| JulesClient | jules-api | 341 | 82439cc | NOT STARTED |

## Major Gaps (Severity: HIGH)
...

## Minor Gaps (Severity: LOW)
...
```

### 3.3 Deduplicate

Patterns appearing in multiple domain analyses:
- Identify canonical location
- Note which domains share the pattern
- Assign single remediation owner

### 3.4 Dependency Sort

Order gaps so foundational ones are remediated first:
1. `execution-engine` gaps before `provider-*` gaps
2. `authorization` gaps before `secrets-management` gaps
3. etc.

### 3.5 Effort Estimation

| Size | Definition | Examples |
|------|------------|----------|
| **S** | < 100 lines, drop-in recovery | Missing utility function |
| **M** | 100-500 lines, needs adaptation | Provider needs interface update |
| **L** | > 500 lines, significant rework | JulesClient + dependencies |
| **XL** | Multi-package, architectural | Agent orchestration layer |

---

## Phase 4: Architectural Decisions

For each gap, decide disposition:

| Decision | When to Use | Example |
|----------|-------------|---------|
| **RECOVER** | Code is battle-tested, directly applicable | SAFE_COMMAND_PATTERNS |
| **REDESIGN** | Concept valid, implementation outdated | Executor middleware pattern |
| **DOCUMENT** | Intentionally removed, capture rationale | Legacy jest-cucumber |
| **DEFER** | Not needed for current phase | Cloud provider integrations |

### 4.1 Decision Template

```markdown
## Gap: [Name]

**Decision**: RECOVER | REDESIGN | DOCUMENT | DEFER

**Rationale**: 
[Why this decision was made]

**Historical Source**:
git show 82439cc:packages/client-impl/src/agent/jules-client.ts

**Recovery/Redesign Plan**:
1. Extract historical code
2. Adapt to current interfaces
3. Add tests
4. Integrate with existing providers

**Owner**: [Assigned developer]
**Target Version**: [Release milestone]
```

---

## Phase 5: Remediation Tracking

### 5.1 Create Remediation Issues

For each gap with RECOVER or REDESIGN decision:
- Create tracking issue/ticket
- Link to gap analysis
- Assign owner
- Set milestone

### 5.2 Track Progress

| Gap | Decision | Owner | Status | PR |
|-----|----------|-------|--------|-----|
| JulesClient | RECOVER | - | NOT STARTED | - |
| TailscaleAPI | RECOVER | - | NOT STARTED | - |
| Gherkin Scenarios | REDESIGN | - | NOT STARTED | - |

---

## Artifacts Produced

| Artifact | Location | Purpose |
|----------|----------|---------|
| Individual gap analyses | `docs/archaeology/gaps/*.md` | Per-domain findings |
| Master inventory | `docs/archaeology/master-gap-inventory.md` | Consolidated view |
| Decision log | `docs/archaeology/gap-decisions.md` | Architectural choices |
| Remediation tracker | `docs/archaeology/remediation-tracker.md` | Progress tracking |
