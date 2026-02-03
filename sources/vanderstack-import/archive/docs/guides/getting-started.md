# Getting Started with Project-MSET 01 Client

> **New here?** Start with the [Onboarding Guide](../ONBOARDING.md) for a complete orientation.

The **01 Client** is a type-safe, opt-in infrastructure automation framework. It allows you to compose powerful workflows using a minimal core and pluggable extensions.

## Prerequisites

- **Node.js** 20+ (see `.nvmrc`)
- **pnpm** for package management
- A `secrets.enc.json` vault file (optional, for remote execution)

## Core Concepts

### 1. Context (`IContext`)
The `Context` is your execution environment. It holds:
-   **Grants:** What you are allowed to do (Capabilities, Secrets, Topology)
-   **Extensions:** Pluggable behavior (ProdGuard, Secrets, Topology)

### 2. Grants (`Grant`)
Grants are phantom types that track permissions at compile time:
-   `CapGrant<C>`: Capabilities (e.g., `'execute'`, `'trace'`)
-   `SecGrant<S>`: Secrets (e.g., `'SSH_KEY'`)
-   `TopoGrant<T>`: Topology location (e.g., `'prod-db'`)

### 3. Providers (`IProvider`)
Providers are stateless adapters that expose functionality via `.use()`.

---

## Quick Start: The `mset()` Fluent API

The recommended way to start is with **`mset()`**. It provides scripting-like DX with true async chaining.

### 1. Install

```bash
pnpm add @mset/client-fluent
```

### 2. Simple Execution

```typescript
import { mset } from '@mset/client-fluent';

// Local command
await mset().exec('echo hello');

// Mock mode for testing
await mset({ mock: true })
  .ssh('gateway')
  .exec('uptime');
```

### 3. Multi-Hop with Vault Secrets

```typescript
// Full multi-hop execution with vault secrets
await mset()
  .vault()  // Load secrets from secrets.enc.json
  .ssh('proxmox-1', { keySecret: 'PROXMOX_KEY_PROXMOX_1' })
  .pct(100)  // Enter LXC container
  .docker('caddy')  // Enter Docker container
  .exec('cat /etc/caddy/Caddyfile');
```

### 4. Chain Methods

| Method | Description |
|--------|-------------|
| `.vault(path?)` | Load secrets from vault file |
| `.ssh(host, options?)` | SSH to remote host |
| `.pct(vmid)` | Enter LXC container via `pct exec` |
| `.docker(name, runtime?)` | Enter Docker container |
| `.exec(command)` | Execute command at current position |

---

## The Explicit API (Full Control)

For complex production systems, use the core **Explicit Composition** pattern.

### 1. Create a Context

```typescript
import { createContext } from '@mset/client';
import { capGrant } from '@mset/grants';

// Start with a fresh context
const ctx = createContext();

// Claim execution capability
const execCtx = await ctx.claim(capGrant('execute'));
```

### 2. Use Providers

```typescript
import { SshProvider } from '@mset/provider-ssh';

// Connect to remote host
const ssh = execCtx.use(SshProvider);
const conn = await ssh.connect('prod-gateway');
await conn.exec('uptime');
```

### 3. Multi-Hop Pattern

```typescript
// SSH connection returns a context you can chain
const gateway = await ssh.connect('gateway');
const db = await gateway.context.use(SshProvider).connect('prod-db');
await db.exec('psql -c "SELECT 1"');
```

---

## Advanced Workflows

### Container Orchestration

```typescript
import { DockerComposeProvider } from '@mset/provider-docker-compose';

const compose = ctx.use(DockerComposeProvider);
await compose.up('/app/stack');
const logs = await compose.logs('/app/stack', 'web');
```

### Secret Resolution

```typescript
// Requires SecretsExtension
const apiKey = await ctx.resolveSecret('API_KEY');
```

---

## Best Practices

1. **Start with `mset()`** — Use the fluent API for quick scripts
2. **Mock for Testing** — Use `mset({ mock: true })` to test without real execution
3. **Use Vault** — Keep secrets encrypted with `.vault()`
4. **Trace Mode** — Enable `{ trace: true }` for debugging
5. **Type Safety** — Rely on TypeScript to enforce grant requirements

---

## Next Steps

| Topic | Document |
|-------|----------|
| **Understand the design** | [Core Concepts](../architecture/core-concepts.md) |
| **Manage secrets** | [Secrets Management](secrets-management.md) |
| **Multi-hop routing** | [Topology Guide](topology-routing.md) |
| **See all features** | [Feature Inventory](../FEATURE_INVENTORY.md) |
| **Philosophy** | [Pit of Success](../philosophy/pit_of_success.md) |
