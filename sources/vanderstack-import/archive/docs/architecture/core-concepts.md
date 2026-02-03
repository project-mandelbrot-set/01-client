# Core Concepts

> **New here?** Start with the [Onboarding Guide](../ONBOARDING.md) for a complete orientation.

The MSET 01 Client is built on a few foundational concepts that enable type-safe, composable infrastructure automation.

## The "Opt-In" Architecture

Unlike monolithic frameworks that force you to adopt their entire ecosystem, MSET 01 is designed around an **Opt-In** philosophy. You start with a minimal core and only add the features (extensions) you need.

```typescript
// 1. Start with a minimal core
const session = createSession();

// 2. Opt-in to specific features
const secureSession = session
    .extend(new SecretsExtension(vault))    // Add secret resolution
    .extend(new TopologyExtension(graph));  // Add network routing
```

## 1. Session (`Session`)

The `Session` is the heart of the system. It represents an **execution environment**—a place where code runs.

- **Identity**: Every session has a unique ID.
- **Lineage**: Sessions can fork child sessions (e.g., `local` -> `ssh:prod` -> `docker:app`).
- **Capabilities**: The session carries **Grants** that determine what operations are allowed.

### Forking

You don't "connect" to servers; you **fork** a new session on them.

```typescript
// Fork a child session on a remote host
const remoteSession = await session.fork('prod-server-01');
```

## 2. Grants (`Grant`)

Grants are **type-level capabilities**. They turn runtime permissions into compile-time checks.

| Grant Type | Purpose | Example |
|------------|---------|---------|
| `CapGrant` | **Capabilities** (What can I do?) | `capGrant('execute')` |
| `CapGrant<'mode:*'>` | **Execution Mode** (How do I execute?) | `capGrant('mode:real')` |
| `SecGrant` | **Secrets** (What do I know?) | `secGrant('SSH_KEY')` |
| `PlatGrant` | **Platforms** (Where am I?) | `platGrant('linux')` |
| `TopoGrant` | **Topology** (Which node am I?) | `topoGrant('prod-web-1')` |

### The Claim Pattern

You cannot use a feature until you claim the grant. This forces you to handle requirements explicitly.

```typescript
// ❌ Compile Error: Session doesn't have 'execute' capability
// session.use(ShellProvider).exec('ls');

// ✅ Claim the grant first
const claim = await session.claim(capGrant('execute'));
const execSession = session.fork({ add: [claim] });
execSession.use(ShellProvider).exec('ls');
```

> [!IMPORTANT]
> **Mode as a Grant**: Unlike many systems where "dry-run" is a global flag, MSET treats the execution mode as a capability grant. This allows for **Lazy Plan Resolution**—you can build a complex multi-hop plan in `trace` mode and only "redeem" it for `real` execution after it has been validated.

## 3. Providers (`Provider`)

Providers are **stateless adapters** that attach to a session to provide functionality. They declare their requirements via grants.

```typescript
// Provider definition
class ShellProvider implements Provider<ShellAPI, CapGrant<'execute'>> {
    readonly _requiresMarker = capGrant('execute');
    // ...
}
```

Because providers declare their requirements, TypeScript ensures you can only use a provider if your session has the necessary grants.

## 4. Extensions (`DomainExtension`)

Extensions add **behavior** to the session. They intercept lifecycle events like:

- **`onFork`**: Handle session creation (e.g., resolving topology paths).
- **`onSecretResolve`**: Handle secret fetching (e.g., from Vault).
- **`onUse`**: Intercept provider usage (e.g., for auditing).

This is how features like **Topology Routing** and **Secret Management** are implemented—as pluggable extensions, not hardcoded core logic.

---

## Next Steps

| Intent | Document |
|--------|----------|
| **Quick start** | [Getting Started](../guides/getting-started.md) |
| **Deep architecture dive** | [Opt-In Architecture Walkthrough](opt-in-architecture-walkthrough.md) |
| **All package exports** | [Package Reference](package-reference.md) |
| **Why this design?** | [Pit of Success](../philosophy/pit_of_success.md) |
