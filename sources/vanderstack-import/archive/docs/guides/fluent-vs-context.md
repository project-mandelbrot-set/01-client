# Fluent API vs Context API

MSET 01 Client offers two distinct ways to write infrastructure code. Understanding when to use which is key to a good developer experience.

| Feature | Fluent API (`mset()`) | Context API (`createContext()`) |
|---------|-----------------------|---------------------------------|
| **Primary Use Case** | Scripting, Prototyping, CLI Tools | Provider Development, Production Systems |
| **Verbosity** | Low (Chainable) | High (Explicit) |
| **Type Safety** | High (Inferred) | Maximum (Explicit Grants) |
| **State Management** | Implicit (Builder Pattern) | Explicit (Immutable Contexts) |
| **Secret Resolution** | Auto-wired (Vault/Env) | Manual Configuration |

## 1. The Fluent API (`mset`)

Use this for **scripts, runbooks, and quick tasks**. It feels like writing a shell script but with TypeScript's safety.

```typescript
import { mset } from '@mset/client-fluent';

// ✅ Clean, readable, linear
await mset()
    .vault() // Auto-load secrets
    .ssh('proxmox-1')
    .pct(100)
    .exec('uptime');
```

### Why use it?
- **Less Boilerplate**: Context creation, grant assertion, and provider attachment happen automatically.
- **Discoverability**: IDE autocomplete guides you through available methods (`.ssh()`, `.docker()`, etc.).
- **Speed**: Perfect for "I just need to run this command on that server."

## 2. The Context API (`createContext`)

Use this when **building reusable providers** or **complex production systems** where explicit control is required.

```typescript
import { createContext } from '@mset/context';
import { SshProvider } from '@mset/provider-ssh';

// ✅ Explicit, composable, dependency-free
const ctx = createContext();
const execCtx = await ctx.claim(capGrant('execute'));
const sshCtx = await execCtx.claim(secGrant('SSH_KEY'));

const ssh = sshCtx.use(SshProvider);
await ssh.connect('proxmox-1');
```

### Why use it?
- **No Magic**: You see exactly what grants are required.
- **Dependency Injection**: Providers accept `IContext`, making them easy to test.
- **Composability**: You can pass contexts around, branch them, and merge them.

## Under the Hood

The Fluent API is just a **wrapper** around the Context API.

When you call `.ssh('host')`, the `FluentChainBuilder`:
1. Creates a `Context`.
2. Claims necessary grants (`execute`, `SSH_KEY`).
3. Configures the `SshProvider`.
4. Returns a new builder state.

This means you can always **eject** from Fluent to Context if you need to:

```typescript
// Start with Fluent for setup
const builder = mset().vault().ssh('host');

// Convert to real Context for advanced usage
const ctx = await builder.toContext(); 
```
