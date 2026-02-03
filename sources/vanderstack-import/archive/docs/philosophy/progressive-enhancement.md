# Progressive Enhancement

> **"Changes at Level 5 must never add friction at Level 1."**

The 01 Client is designed with a layered complexity model. Users can adopt features progressively, and new capabilities are added without burdening those who don't need them.

---

## The 5-Level Model

```
┌───────────────────────────────────────────────────────────────┐
│  LEVEL 5: Enterprise Audit & Governance                       │
│  └─ StateGrant Auditing, Compliance Export, SOC2/HIPAA        │
├───────────────────────────────────────────────────────────────┤
│  LEVEL 4: Production Operations                               │
│  └─ Topology routing, Multi-hop SSH, Secret Chains            │
├───────────────────────────────────────────────────────────────┤
│  LEVEL 3: Provider Composition                                │
│  └─ Multiple providers, spawn contexts, extension stacking    │
├───────────────────────────────────────────────────────────────┤
│  LEVEL 2: Type-Safe Providers                                 │
│  └─ Grant-gated providers, compile-time safety                │
├───────────────────────────────────────────────────────────────┤
│  LEVEL 1: Scripting (Python-Like Simplicity)                  │
│  └─ await mset().ssh('host').exec('uptime');                  │
└───────────────────────────────────────────────────────────────┘
```

---

## Level Details

### Level 1: Scripting

The simplest entry point. Should feel like writing a Python script.

```typescript
import { mset } from '@mset/client-fluent';

// This is the entire script. No ceremony.
const result = await mset()
  .ssh('myserver')
  .exec('cat /etc/hostname');

console.log(result.stdout);
```

**Who uses this**: Homelab admins, quick automation scripts, ad-hoc tasks.

### Level 2: Type-Safe Providers

Introduces the grant system for compile-time safety.

```typescript
import { createContext } from '@mset/context';
import { capGrant } from '@mset/grants';
import { ShellProvider } from '@mset/provider-shell';

const ctx = createContext();
const execCtx = await ctx.assertGrant(capGrant('execute'));
await execCtx.use(ShellProvider).exec('ls');
```

**Who uses this**: Developers who want compiler-checked operations, larger automation projects.

> [!NOTE]
> **Provider Access at Any Level**: To use provider operations (diagnostics, services, etc.), use `.use()`:
> ```typescript
> await mset().ssh('host').use(DiagnosticsProvider).logs({ lines: 50 });
> ```
> This pattern works at all levels. See [`@mset/contrib` README](../packages/contrib/contrib/README.md#-critical-do-not-extend-fluentchainbuilder) for why providers are composed via `.use()` rather than added directly to the chain.

### Level 3: Provider Composition

Uses multiple providers together, spawns child contexts.

```typescript
const ssh = ctx.use(SshProvider);
const gateway = await ssh.connect('jumphost');
const internal = await gateway.context.use(SshProvider).connect('db-server');
await internal.exec('psql -c "SELECT 1"');
```

**Who uses this**: Teams with complex infrastructure, multi-hop operations.

### Level 4: Production Operations

Adds topology routing, secret management, and production guards.

```typescript
const ctx = createContext()
  .extend(new TopologyExtension(graph))
  .extend(new SecretsExtension(vault))
  .extend(new ProdGuardExtension());

// Topology auto-routes through jumphost
const prod = await ctx.spawn('prod-db-01');
await prod.use(ShellProvider).exec('pg_dump ...');
```

**Who uses this**: Production ops teams, release automation, multi-environment deployments.

### Level 5: Enterprise Audit

Full audit trails with StateGrant tracking for compliance.

```typescript
import { createPipelineExtension, AuditedPipeline } from '@mset/pipeline';

const pipelineExt = createPipelineExtension();
const ctx = createContext().extend(pipelineExt);

// All operations automatically captured
await ctx.use(SshProvider).connect('prod');
await ctx.use(DockerProvider).deploy('app');

// Export for compliance
const evidence = pipelineExt.getEvidence();
```

**Who uses this**: Enterprises with SOC2, HIPAA, PCI, FedRAMP requirements.

---

## The Friction Constraint

Every feature added to the system must pass this test:

> **"Does this add friction at Level 1?"**

If yes, the design is wrong. Examples:

| Feature | Friction-Free? | Why |
|---------|---------------|-----|
| `AuditedPipeline` | ✅ Yes | Auto-captures via hooks, scripters never see it |
| Required `assertGrant` for basic exec | ❌ No | Forces ceremony on Level 1 users |
| `withAutoMock()` defaults | ✅ Yes | Works automatically, override if needed |

---

## Imports Match Levels

| Level | Primary Import |
|-------|----------------|
| 1 | `@mset/client-fluent` |
| 2-3 | `@mset/client` |
| 4-5 | Individual packages (`@mset/topology`, etc.) |

This ensures Level 1-2 users never encounter Level 5 complexity in their imports.

---

## See Also

- [Pit of Success](pit_of_success.md) — Core philosophy
- [Opt-In Architecture](../architecture/opt-in-architecture-walkthrough.md) — Technical implementation
- [Fluent vs Context](../guides/fluent-vs-context.md) — API comparison
