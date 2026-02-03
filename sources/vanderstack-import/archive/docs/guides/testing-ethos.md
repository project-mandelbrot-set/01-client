# Testing Ethos

> **Philosophy**: Tests should be as composable as the code they test.
>
> — *Recovered from commit 59ce49b*

The MSET 01 Client's test suite follows the same principles as the library itself: **infinite chainability, type safety, and the pit of success**.

---

## Core Principles

### 1. Composable Steps

Just as `mset()` chains operations (`.ssh().docker().exec()`), test steps should compose naturally:

```gherkin
# Atomic steps that combine for complex scenarios
Given I have vault access
And I connect to "proxmox-1" using vault key "PROXMOX_KEY"
And I have an ephemeral LXC for testing
When I deploy the stack
```

**Each step is a reusable "lego block"** that can be combined in different orders for different scenarios.

### 2. Two-Tier Testing

| Tier | Tag | Speed | Purpose |
|------|-----|-------|---------|
| **Trace Mode** | default | Fast (~5s) | CI/CD, rapid iteration |
| **Real Mode** | `@real` | Slow (~30s+) | Pre-deploy verification |

```typescript
// Trace mode - no real infrastructure touched
mset({ trace: true }).ssh('host').exec('cmd');

// Real mode - connects to actual hosts
mset().ssh('host').exec('cmd');
```

### 3. Graceful Degradation

Real tests **skip gracefully** when infrastructure or secrets are unavailable:

```typescript
function canRunRealTests(): boolean {
    return process.env.FLEET_SSH_PRIVATE_KEY !== undefined;
}

// In beforeAll:
if (!canRunRealTests()) {
    console.log('⏭️ Skipping - vault key not available');
}
```

This means:
- CI runs fast with trace-mode tests
- Developers with vault access can run full E2E locally
- No test failures from missing infrastructure

---

## Best Practices

1. **Write trace-mode tests first** — They run in CI without secrets
2. **Use `@mset/testing`** — Provides `createTestContext()` for isolated test contexts
3. **Tag real tests** — Use `@real` tag so they can be easily filtered
4. **Clean up resources** — Use ephemeral factories with automatic cleanup

---

*Part of the [Pit of Success](../philosophy/pit_of_success.md) philosophy.*
