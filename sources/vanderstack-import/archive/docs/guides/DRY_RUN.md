# Dry Run & Trace Strategy

This document outlines the strategy for running code safely without side effects.

## Overview

The 01 Client uses a **Trace by Default** philosophy. You don't need a special "Dry Run" mode because the default mode *is* a dry run.

### The Fluent API Way (Recommended)

```typescript
import { mset } from '@mset/client-fluent';

// Mock mode for testing - no real execution
await mset({ mock: true })
  .ssh('prod-gateway')
  .exec('rm -rf /');
// Returns: { stdout: '[MOCK] Executed: rm -rf /', exitCode: 0 }
```

### The Explicit API Way

```typescript
import { createContext } from '@mset/client';

// Default context = Trace Mode (no execution)
const ctx = createContext();

// This logs the command but DOES NOT execute it
await ctx.use(ShellProvider).exec('rm -rf /');
// Output: [TRACE] exec: rm -rf /
```

## How It Works

1. **Mock Mode**: In `mset({ mock: true })`, commands are simulated without side effects
2. **Trace Executor**: The default executor records operations but performs no side effects
3. **Opt-In Audit**: Use `AuditVisitor` if you need to capture operation history:

```typescript
import { AuditVisitor } from '@mset/audit';

const audit = new AuditVisitor();
const ctx = createContext().registerVisitor(audit);

// Later, inspect what would have happened
console.log(audit.entries);
```

## Running Tests

You don't need special flags. Just run your tests.

```bash
pnpm test
```

Tests should generally use:
1. **Mock Mode** (`mset({ mock: true })`) for verifying command chains
2. **Trace Mode** for verifying command generation logic
3. **Real Mode** (only in specific E2E suites) for verifying actual infrastructure

## Best Practices

- **Use Mock Mode**: For scripts and chain testing, use `mset({ mock: true })`
- **Trust the Default**: Don't force "Real" execution unless you absolutely need it
- **Opt-In Audit**: Register `AuditVisitor` only when you need to verify behavior
- **Use Mock Data**: Providers export helper functions to generate mock data for tests
