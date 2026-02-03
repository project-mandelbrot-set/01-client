# Project-MSET 01: Gherkin Philosophy & Ethos

> **"Documentation that executes, runbooks that compose"**

This document consolidates the foundational philosophy behind the Gherkin paradigm as it evolved in Project-MSET 01. It draws from historical documentation and retrospectives preserved in the `main-backup` branch.

---

## Table of Contents

1. [The Pit of Success Philosophy](#the-pit-of-success-philosophy)
2. [Gherkin as Living Documentation](#gherkin-as-living-documentation)
3. [Testing Ethos](#testing-ethos)
4. [The Phase Model](#the-phase-model)
5. [Agent Composability](#agent-composability)
6. [Historical Context](#historical-context)
7. [Pattern Catalog](#pattern-catalog)

---

## The Pit of Success Philosophy

> "The Pit of Success: in stark contrast to a summit, a peak, or a journey across a desert to find victory through many trials and surprises, we want our customers to simply fall into winning practices by using our platform and frameworks."
> — Brad Abrams

### Core Tenets

| Tenet | Implementation |
|-------|----------------|
| **Zero Config Start** | `createContext()` returns a safe, usable context |
| **Opt-In Complexity** | Add grants progressively; pay for what you use |
| **Type-State Security** | Phantom types catch errors at compile time |
| **Trace by Default** | All operations traced, not executed, by default |
| **The "Satchel"** | Lazy secrets - resolved just-in-time, fully traceable |
| **The "Aji"** | Escape hatches exist; transparency over magic |

### Security Fundamentals

```
Defensive by Default
├── New contexts have only CapGrant<'trace'>
├── Real execution requires explicit capGrant('execute')
└── The TYPE SYSTEM is the primary enforcement mechanism
```

**Grant Inheritance Strategies:**

| Category | Default | Rationale |
|----------|---------|-----------|
| `CapGrant` | inherit | If authorized on parent, authorized on child |
| `SecGrant` | inherit | Secrets carry forward |
| `PlatGrant` | replace | One platform at a time |
| `TopoGrant` | accumulate | Track path through infrastructure |
| `StateGrant` | drop | Evidence is per-context |

---

## Gherkin as Living Documentation

### The Problem with Traditional Runbooks

| Traditional Runbooks | Gherkin Runbooks |
|---------------------|------------------|
| Become stale as systems change | **Execute directly** — always accurate |
| Written once, rarely updated | **Version-controlled** with the code |
| Read by humans only | **Composable by AI agents** |
| Require manual interpretation | **Machine-readable** step library |

### Design Principles

1. **Executable documentation** — If it runs, it's accurate
2. **Human + Agent readable** — Gherkin is natural language
3. **Composable vocabulary** — Steps are building blocks
4. **Version-controlled workflows** — Runbooks evolve with code
5. **Safe by default** — Dry-run mode prevents accidents

### Example: From Prose to Executable

**Before (Traditional Runbook):**
```
1. SSH into proxmox-1
2. SSH from there to proxmox-2
3. Run 'hostname' and verify it says 'proxmox-2'
```

**After (Gherkin Runbook):**
```gherkin
Scenario: Jump box SSH chaining
  Given I connect to "proxmox-1" as the jump box
  And I tunnel through to "proxmox-2"
  When I execute "hostname"
  Then the output should contain "proxmox-2"
```

---

## Testing Ethos

> **Philosophy**: Tests should be as composable as the code they test.

### Three Core Principles

#### 1. Trace by Default

```typescript
test('deployment plan', async () => {
    const ctx = createContext(); // Trace mode by default
    const shell = ctx.use(ShellProvider);
    
    await shell.exec('rm -rf /'); // Safe! Just logs: [TRACE] exec: rm -rf /
});
```

#### 2. Mock vs Real Providers

Providers are defined with both Mock and Real implementations:

- **Mock**: Returns deterministic data (unit tests)
- **Real**: Actually talks to infrastructure (E2E tests)

```typescript
const provider = defineProvider({
    name: 'docker',
    real: (ctx) => createRealDockerAPI(ctx),
    mock: (ctx) => createMockDockerAPI(ctx),
});
```

#### 3. Audit the Audit

```typescript
test('audit trail verification', async () => {
    const ctx = createContext();
    // ... run workflow ...
    
    const entries = ctx.audit.entries;
    expect(entries[0].type).toBe('exec');
    expect(entries[0].payload.command).toBe('echo hello');
});
```

### Testing Strategy

| Tier | Tool | Speed | Purpose |
|------|------|-------|---------|
| **Unit** | Vitest | Fast | Individual logic, mock providers |
| **Integration** | Vitest + Gherkin | Medium | Provider interactions, workflows |
| **E2E** | Vitest (Real) | Slow | Real infrastructure (optional) |

---

## The Phase Model

The Gherkin runbook system uses a **phase model** to track authorization state:

| Phase | Context | Permitted Operations |
|-------|---------|---------------------|
| `pending` | None | Only Given steps that create context |
| `authorized` | Execute capability | SSH, shell commands (read-only) |
| `escalated` | Execute + Mutate | Destructive operations |

**Given** steps can transition phases. **When/Then** cannot.

```typescript
/**
 * @step When I execute "{command}" on "{host}"
 * @phase authorized
 * @evidence execResult: { command, exitCode, stdout }
 */
When('I execute {string} on {string}', async function(cmd, host) {
    const connection = this.state.sshConnections[host];
    const result = await connection.exec(cmd);
    this.state.evidence['execResult'] = result;
});
```

---

## Agent Composability

AI agents can create new runbooks by:

1. Reading the **Step Catalog** (existing `.feature` files)
2. Composing steps in **Gherkin syntax**
3. Running in **dry-run mode** to verify

**Example prompt:**
> "Create a runbook that checks disk space on all production servers"

**Agent-composed result:**
```gherkin
Scenario: Check disk space
  Given I connect to "prod-server-1"
  When I run "df -h"
  Then the output should not contain "100%"
```

---

## Historical Context

### Peak Functional Period

**Date Range:** December 21-24, 2025  
**Location:** `packages/client-impl/` (deleted Dec 25, 2025)

| Metric | Value |
|--------|-------|
| Feature Files | 17 |
| Total Scenarios | 120+ |
| Step Definitions | 100+ |
| Lines of Test Code | ~15,000 |

### Feature Coverage (Dec 21, 2025)

| Feature File | Scenarios | Description |
|--------------|-----------|-------------|
| `agent-orchestration.feature` | 55 | Core agent workflow |
| `docker-compose-deployment.feature` | 18 | Multi-service stacks |
| `docker-deployment.feature` | 14 | Container lifecycle |
| `caddy-deployment.feature` | 11 | Reverse proxy |
| `orphan-cleanup.feature` | 11 | Resource cleanup |
| `end-to-end-stack.feature` | 10 | Full web stacks |
| `ephemeral-lxc.feature` | 9 | LXC lifecycle |
| `jump-box-ssh.feature` | 7 | SSH chaining |
| `log-streaming.feature` | 6 | Real-time logs |
| `secret-rotation.feature` | 6 | Vault secrets |

### Key Retrospective Findings

From `2025-12-21-gherkin-infrastructure-tests.md`:

> "This session significantly extended the Gherkin test suite to serve as **living documentation** for infrastructure orchestration capabilities. We created 9 new feature files with 90+ scenarios..."

**Design Decisions Made:**

1. **Split by domain** — Monolithic features → focused domain files
2. **Mocked by default** — `@mocked` for CI, `@real` opt-in
3. **Parameterized steps** — Composition over duplication

---

## Pattern Catalog

### Chesterton's Fences (Don't Change These!)

#### 1. `Symbol.for('__cap')` NOT `Symbol('__cap')`

```typescript
// Creating (factories.ts)
{ [Symbol.for('__cap')]: capability }

// Reading (registry.ts)
grant[Symbol.for('__cap')]
```

`Symbol.for()` creates a **global** symbol. `Symbol()` creates unique symbols that can't be looked up.

#### 2. `@ts-expect-error` on Gated Properties

`Gated<G, R, Method>` evaluates to `never` when G doesn't have R. TypeScript cannot express "property exists only when type matches."

#### 3. JSDoc Step Conventions

```typescript
/**
 * @step When I execute "{command}" on "{host}"
 * @phase authorized
 * @evidence execResult: { command, exitCode, stdout }
 */
```

### Anti-Patterns to Avoid

```typescript
// ❌ WRONG: Inspecting grants by direct key access
grant.__cap  // undefined at runtime!

// ✅ RIGHT: Use Symbol.for()
grant[Symbol.for('__cap')]  // 'execute'

// ❌ WRONG: Combining grant types in single .requires()
.requires(capGrant('execute'), secGrant('API_KEY'))

// ✅ RIGHT: Chain separately
.requires(capGrant('execute'))
.requires(secGrant('API_KEY'))
```

---

## References

### Historical Documents

| Document | Branch | Path |
|----------|--------|------|
| Core Ethos | `main-backup` | `docs/research/distilled/02_core_ethos.md` |
| Pit of Success | `main-backup` | `docs/philosophy/pit_of_success.md` |
| Testing Ethos | `main-backup` | `docs/testing-ethos.md` |
| Runbooks Guide | `main-backup` | `docs/runbooks.md` |
| Gherkin Contributing | `550b2a5` | `docs/CONTRIBUTING-GHERKIN.md` |
| Session Retrospective | `main-backup` | `docs/retrospectives/2025-12-21-gherkin-infrastructure-tests.md` |

### Key Commits

| Commit | Description |
|--------|-------------|
| `bc52aab` | Gherkin runbook foundation with end-to-end PoC |
| `550b2a5` | Improve Gherkin DX with organized steps and docs |
| `e0874de` | Distill core_ethos knowledge base |
| `23a508f` | Remove legacy client-impl (peak Gherkin deleted) |
| `0deea4c` | Restore Gherkin runbook functionality |

---

## Current State

The modern `@mset/runbook` package preserves the DSL patterns while integrating with the new provider architecture. Enterprise patterns in `examples/enterprise-patterns/` demonstrate how to achieve the same workflows using type-safe composition.

**Philosophy preserved. Implementation evolved.**
