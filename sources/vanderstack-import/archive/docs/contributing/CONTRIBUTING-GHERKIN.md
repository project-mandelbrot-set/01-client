# Contributing Gherkin Runbooks

This guide explains how to contribute Gherkin runbooks and step definitions.

## Quick Start

```bash
# Run all runbooks
pnpm test:runbooks

# Run only @mocked scenarios
pnpm test:runbooks --tags @mocked

# Run a specific feature
pnpm test:runbooks features/jumpbox/ssh-chaining.feature
```

## Project Structure

```
features/
├── support/
│   └── world.ts         # Cucumber world setup (imports steps)
├── step_definitions/
│   ├── types.ts         # Shared type definitions
│   ├── common.steps.ts  # Context & topology steps
│   └── ssh.steps.ts     # SSH-specific steps
└── jumpbox/
    └── ssh-chaining.feature  # Feature files by domain
```

## Adding a New Step

1. **Find the right domain file** (e.g., `ssh.steps.ts`)

2. **Add the step with JSDoc**:

```typescript
/**
 * @step When I execute "{command}" on "{host}"
 * @phase authorized
 * @evidence execResult: { command, exitCode, stdout }
 */
When('I execute {string} on {string}', async function(this: RunbookWorld, cmd, host) {
    const connection = this.state.sshConnections[host];
    const result = await connection.exec(cmd);
    this.state.evidence['execResult'] = result;
});
```

3. **Key conventions**:
   - Use `{string}` for Cucumber expressions (not regex)
   - Document the `@phase` requirement
   - Document `@evidence` keys captured
   - Use `this: RunbookWorld` for type safety

## Phase Model

| Phase | Context | Can Do |
|-------|---------|--------|
| `pending` | None | Only Given steps that create context |
| `authorized` | Execute capability | SSH, shell commands (read-only) |
| `escalated` | Execute + Mutate | Destructive operations |

**Given** steps can transition phases. **When/Then** cannot.

## Tagging Conventions

| Tag | Meaning |
|-----|---------|
| `@mocked` | Uses mock providers only |
| `@real` | Requires real infrastructure |
| `@infra` | Infrastructure-related |
| `@skip` | Temporarily disabled |

## Adding a New Provider's Steps

1. Create `features/step_definitions/{provider}.steps.ts`
2. Import the provider from its package
3. Add import to `features/support/world.ts`
4. Follow the JSDoc conventions

## Best Practices

- **Prefer existing steps** before creating new ones
- **Use `@mocked` for CI** - real tests should be opt-in
- **Keep steps thin** - complex logic belongs in providers
- **Capture evidence** - Then steps verify, not compute

---

## Development Workflow

Four personas interact with the runbook system:

| Persona | Activity | Tools |
|---------|----------|-------|
| **Provider Developer** | Build typed clients for services | TypeScript, `@mset` packages |
| **Step Developer** | Create Gherkin steps from providers | TypeScript, step catalog |
| **Runbook Author** | Compose runbooks from existing steps | Gherkin only |
| **Runbook Consumer** | Execute runbooks, review audits | CLI, CI/CD |

```
Provider Developer → Step Developer → Runbook Author → Runbook Consumer
     (TypeScript)      (TypeScript)        (Gherkin)         (CLI)
```

**Key insight**: Each layer only needs to understand the layer immediately below it.

---

## Decision Tree: What Should I Build?

```
START
  │
  ▼
Does a provider exist for the service?
  │
  ├─ NO  → Build Provider first
  │         Use: defineProvider() in @mset/contrib
  │
  └─ YES
       │
       ▼
     Do steps exist for my workflow?
       │
       ├─ NO  → Build Steps
       │         Add to: features/step_definitions/
       │
       └─ YES → Write Runbook
                 Add to: features/{domain}/*.feature
```

**Rule of Thumb**:
- If you're writing TypeScript, you're at the Provider or Step layer
- If you're only writing Gherkin, you're at the Runbook layer
- Non-technical stakeholders should only ever see the Runbook layer
