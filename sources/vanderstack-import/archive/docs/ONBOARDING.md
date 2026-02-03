# MSET 01 Client — Onboarding Guide

> **"From Anywhere to Anywhere"** — Type-safe infrastructure automation for humans and AI agents.

Welcome! This guide will get you productive with the 01 Client quickly and help you find the right documentation for your specific needs.

---

## What Is This?

The 01 Client is a **TypeScript framework** that treats infrastructure as a programmable object. It wraps tools you already use (SSH, Docker, Terraform, Ansible) with:

- **Type-safe grants** — Compile-time capability checking
- **Lazy secrets** — Credentials resolved just-in-time, never leaked
- **Opt-in architecture** — Start minimal, add features as needed
- **Trace by default** — See what would happen before executing

Think of it as the "Standard Library for Infrastructure Interaction" — the way the DOM lets JavaScript manipulate web pages, the 01 Client lets TypeScript (and AI agents) manipulate infrastructure.

---

## Quick Start (30 Seconds)

```typescript
import { mset } from '@mset/client-fluent';

// SSH to a host, enter an LXC container, run a command
await mset()
  .vault()  // Load encrypted secrets
  .ssh('proxmox-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' })
  .pct(100)  // Enter LXC container
  .exec('cat /etc/os-release');

// Mock mode for testing (no real execution)
await mset({ mock: true }).ssh('gateway').exec('uptime');
```

See [Getting Started](guides/getting-started.md) for installation and more examples.

---

## Learning Path

Choose your depth based on what you need:

### Level 1: Just Run Something

| Topic | Document |
|-------|----------|
| **Quick Start** | [Getting Started](guides/getting-started.md) |
| **Fluent API Reference** | [client-fluent README](../packages/client/client-fluent/README.md) |
| **Examples** | [`examples/` directory](../examples/) |

### Level 2: Understand the Model

| Topic | Document |
|-------|----------|
| **Core Concepts** | [Sessions, Grants, Providers](architecture/core-concepts.md) |
| **Why Grants?** | [Type-State Security](philosophy/pit_of_success.md#2-type-state-security) |
| **Fluent vs Explicit API** | [API Comparison](guides/fluent-vs-context.md) |
| **Execution Modes** | [Real, Mock, Trace, DryRun](guides/execution-modes.md) |

### Level 3: Production Usage

| Topic | Document |
|-------|----------|
| **Secrets Management** | [Vault & Secret Chains](guides/secrets-management.md) |
| **Network Topology** | [Multi-hop Routing](guides/topology-routing.md) |
| **Production Safety** | [ProdGuard Extension](architecture/opt-in-architecture-walkthrough.md#prodguardextension-msetprod-guard) |
| **Enterprise Auditing** | [Pipeline & StateGrant](enterprise/pipeline/README.md) |
| **Troubleshooting** | [Common Issues](guides/troubleshooting.md) |

### Level 4: Extend the System

| Topic | Document |
|-------|----------|
| **Build a Service** | [Contrib Guide](../packages/contrib/contrib/README.md) |
| **Discovery Framework** | [Pre-Implementation Checklist](contributing/discovery-framework.md) |
| **Extension Pattern** | [DomainExtension](architecture/opt-in-architecture-walkthrough.md#3-extension-pattern-r-opt-05) |
| **Implementation Journeys** | [Case Studies Index](contributing/case-studies-index.md) |
| **Package Reference** | [All Exports](architecture/package-reference.md) |
| **Feature Inventory** | [Complete Feature List](FEATURE_INVENTORY.md) |

---

## For AI Agents

If you're an AI agent (Claude, Jules, etc.) onboarding to a codebase using the 01 Client:

| Topic | Document |
|-------|----------|
| **Agent Bootstrap** | [Gist Drop Pattern](architecture/agent-bootstrap.md) — Secure ephemeral onboarding |
| **Agent-First Design** | [Product Vision](product_vision.md#3-agent-first-architecture) |
| **Error Diagnostics** | [Middleware Errors](../packages/tooling/middleware-errors/README.md) — Rich `AgentDiagnosticError` |

The 01 Client is designed for you: structured I/O, dry-run by default, and type-system guardrails that prevent hallucinated operations.

---

## Philosophy — Why We Built It This Way

The 01 Client isn't just a tool—it's an opinionated workflow designed around these principles:

> **Pit of Success**: Make the right thing easy, the wrong thing hard. You should "fall into" correct patterns by default.

> **Glass Box Orchestration**: The tool is a teacher. When things fail, you understand why. The "how" is exposed to build competence, not hidden.

> **The Python Developer Test**: Our API simplicity benchmark. Would a Python homelab admin feel comfortable with this? If not, we question the design.

> **Progressive Enhancement**: Complexity is layered (Level 1-5). Enterprise audit features never add friction to simple scripting.

### Deep Dive Documents

| Document | What You'll Learn |
|----------|------------------|
| [**Pit of Success**](philosophy/pit_of_success.md) | All 9 core pillars of the philosophy |
| [**Progressive Enhancement**](philosophy/progressive-enhancement.md) | The 5-level complexity model |
| [**Why 01 Client?**](why-01-client.md) | Not a replacement, an orchestration layer |
| [**Why Not Raw Scripts?**](philosophy/why-not-raw-scripts.md) | The problems this solves |
| [**Product Vision**](product_vision.md) | Strategic direction and roadmap |



## Documentation Index

### By Audience

| Audience | Start Here |
|----------|-----------|
| **New Developer** | This document → [Getting Started](guides/getting-started.md) |
| **AI Agent** | [Agent Bootstrap](architecture/agent-bootstrap.md) |
| **Service Author** | [Contrib README](../packages/contrib/contrib/README.md) |
| **Enterprise/Compliance** | [Pipeline Auditing](enterprise/pipeline/README.md) |

### By Intent

| I Want To... | Go To |
|--------------|----- |
| Run a quick command | [Getting Started](guides/getting-started.md) |
| Understand the architecture | [Opt-In Walkthrough](architecture/opt-in-architecture-walkthrough.md) |
| Manage secrets | [Secrets Guide](guides/secrets-management.md) |
| SSH through multiple hops | [Topology Guide](guides/topology-routing.md) |
| Debug a failure | [Troubleshooting](guides/troubleshooting.md) |
| Write a Gherkin runbook | [Runbooks Guide](guides/runbooks.md) |
| See all features | [Feature Inventory](FEATURE_INVENTORY.md) |

### Deep Dives

| Topic | Document |
|-------|----------|
| Architecture visual diagrams | [Visual Diagrams](architecture/visual-diagrams.md) |
| Streaming execution | [Streaming Guide](guides/streaming-execution.md) |
| Implementation case studies | [Case Studies Index](contributing/case-studies-index.md) |
| Research & exploration | [`docs/research/`](research/) |
| Historical archaeology | [`docs/archaeology/`](archaeology/) |

---

## See Also

- [Root README](../README.md) — Project overview and package list
- [CONTRIBUTING.md](../CONTRIBUTING.md) — How to contribute
- [Package READMEs](../packages/) — Per-package documentation

---

*Welcome to the Pit of Success. 🕳️*
