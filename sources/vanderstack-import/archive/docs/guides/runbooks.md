# Gherkin Runbooks: Living Documentation

> **"Documentation that executes, runbooks that compose"**

Project-MSET 01 uses Gherkin feature files as **executable runbooks** — living documentation that both humans and AI agents can compose, version control, and execute.

---

## Why Runbooks?

| Traditional Runbooks | Gherkin Runbooks |
|---------------------|------------------|
| Become stale as systems change | **Execute directly** — always accurate |
| Written once, rarely updated | **Version-controlled** with the code |
| Read by humans only | **Composable by AI agents** |
| Require manual interpretation | **Machine-readable** step library |

---

## Architecture: Type-Safe Layers

Gherkin provides a **human-readable composition layer** on top of type-safe operations:

```
┌─────────────────────────────────────────────────────────────────────┐
│  STAKEHOLDER LAYER (Gherkin)                                        │
│  • Human readable                                                    │
│  • Composable from validated steps                                  │
│  • Cannot express invalid operations (steps don't exist)            │
└─────────────────────────────────────────────────────────────────────┘
                                   ↓
┌─────────────────────────────────────────────────────────────────────┐
│  STEP DEFINITION LAYER (TypeScript)                                 │
│  • Must compile                                                      │
│  • Uses 01 Client types                                             │
│  • Capabilities checked at compile time                             │
└─────────────────────────────────────────────────────────────────────┘
                                   ↓
┌─────────────────────────────────────────────────────────────────────┐
│  01 CLIENT LAYER (Type System)                                      │
│  • Tracks capabilities in type parameters                           │
│  • Runtime guards for dynamic scenarios                             │
│  • Provider abstraction for tools                                   │
└─────────────────────────────────────────────────────────────────────┘
                                   ↓
┌─────────────────────────────────────────────────────────────────────┐
│  INFRASTRUCTURE LAYER                                               │
│  • Actual systems (Proxmox, Tailscale, Docker, etc.)               │
│  • Final source of truth                                            │
└─────────────────────────────────────────────────────────────────────┘
```

**Key Insight**: If a step definition can't compile, no Gherkin step can trigger that operation. Invalid operations simply don't exist in the vocabulary.

---

## Quick Start

### Run All Runbooks

```bash
# Execute all Gherkin scenarios
pnpm test:runbooks

# Dry-run mode (no actual changes)
pnpm test:runbooks:dry
```

### Run Specific Features

```bash
# Run a specific feature file
pnpm test:runbooks features/jumpbox/ssh-chaining.feature

# Run only @mocked scenarios
pnpm test:runbooks --tags @mocked
```

---

## Project Structure

```
features/
├── support/
│   └── world.ts              # Cucumber world setup
├── step_definitions/
│   ├── types.ts              # Shared types (RunbookWorld, RunbookState)
│   ├── common.steps.ts       # Context & topology steps
│   └── ssh.steps.ts          # SSH-specific steps
└── jumpbox/
    └── ssh-chaining.feature  # Feature files by domain
```

---

## Creating a New Runbook

### 1. Create a Feature File

```gherkin
Feature: My Deployment Runbook
  As a developer
  I want to automate my deployment workflow
  So that it can be repeated reliably

  @mocked
  Scenario: Deploy to staging
    Given I have SSH credentials configured
    And I have SSH access to "staging-server"
    When I execute "echo hello" on "staging-server"
    Then I should see "hello" in the output
```

### 2. Steps Are Already Available

Common steps are pre-defined in `features/step_definitions/`. Check the [step catalog](#step-catalog) below.

### 3. Add New Steps (If Needed)

```typescript
// features/step_definitions/my-provider.steps.ts
import { Given, When, Then } from '@cucumber/cucumber';
import { MyProvider } from '@mset/provider-myservice';
import type { RunbookWorld } from './types.js';

/**
 * @step When I execute "{command}" on "{host}"
 * @phase authorized
 */
When('I execute {string} on {string}', async function(this: RunbookWorld, cmd, host) {
    const connection = this.state.sshConnections[host];
    const result = await connection.exec(cmd);
    this.state.evidence['lastExec'] = result;
});
```

---

## Step Catalog

### Common Steps (context setup)

| Step | Purpose |
|------|---------|
| `Given I have SSH credentials configured` | Creates authorized context |
| `Given "{host}" is configured as the primary jump box` | Sets topology |

### SSH Steps

| Step | Purpose |
|------|---------|
| `Given I have SSH access to "{host}"` | Establishes connection |
| `When I SSH via "{jumpbox}" to "{target}"` | Multi-hop connection |
| `Then I should have a connection to "{host}"` | Verifies connection |

See [CONTRIBUTING-GHERKIN.md](../contributing/CONTRIBUTING-GHERKIN.md) for the full guide.

---

## Agent Composability

AI agents can create new runbooks by:

1. Reading the Step Catalog (existing `.feature` files).
2. Composing steps in Gherkin syntax.
3. Running in mock mode to verify.

Example prompt:

> "Create a runbook that checks disk space on all production servers"

The agent composes:

```gherkin
@mocked
Scenario: Check disk space
  Given I have SSH credentials configured
  And I have SSH access to "prod-server-1"
  When I execute "df -h" on "prod-server-1"
  Then I should not see "100%" in the output
```

---

## Design Principles

1. **Executable documentation** — If it runs, it's accurate
2. **Human + Agent readable** — Gherkin is natural language
3. **Composable vocabulary** — Steps are building blocks
4. **Version-controlled workflows** — Runbooks evolve with code
5. **Safe by default** — Mock mode prevents accidents

---

## Packages

| Package | Purpose |
|---------|---------|
| `@mset/runbook` | Type-safe step DSL, state management |
| `@cucumber/cucumber` | Gherkin execution engine |
| `features/` | Feature files and step definitions |

See [CONTRIBUTING-GHERKIN.md](../contributing/CONTRIBUTING-GHERKIN.md) for detailed contribution guidelines.
