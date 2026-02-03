# Package Architecture Reference

> Quick reference for MSET package exports and capabilities.

## Layer Overview

```
Layer 0: Primitives     → @mset/grants, @mset/session, @mset/executor
Layer 1: Infrastructure → @mset/topology, @mset/secrets
Layer 2: Tooling        → @mset/spawn, @mset/contrib, @mset/contrib-core
Layer 3: Providers      → @mset/provider-{ssh,shell,docker-compose,...}
Layer 4: Experience     → @mset/client, @mset/client-phoenix
```

## Key Exports by Package

### @mset/grants
```typescript
// Types: Grant, CapGrant, SecGrant, PlatGrant, TopoGrant, StateGrant, ResourceGrant, EnvGrant
// Factories: capGrant(), secGrant(), platGrant(), topoGrant(), stateGrant(), resourceGrant()
// Helpers: Has<G, R>, Gated<G, R>
```

### @mset/session
```typescript
// Types: Session, Provider, DomainExtension, Observer, SpawnOptions
// Factory: createSession()
// Branded types: NodeId, SessionId, SecretName, ContainerId
```

### @mset/executor
```typescript
// Types: IExecutor, ExecutorResult, ExecutorOptions
// Executors: realExecutor, mockExecutor, traceExecutor, dryRunExecutor
// SSH Types: ChainStep, SshStep, LxcStep, DockerStep
// SSH Manager: sshKeyManager, ISshKeyManager, withKeys(), buildChainCommand()
// Handlers: handlerRegistry, registerHandler()
```

### @mset/secrets
```typescript
// Providers: VaultSecretProvider, EnvSecretProvider, LiteralSecretProvider
// Chain: SecretProviderChain, createSecretChain()
// Resolver: SecretResolver, createResolverFromProvider()
```

### @mset/spawn
```typescript
// Builder: spawnWith().cap('x').topo('y').resource('z').build()
// Factory: spawnContext(grant1, grant2, ...)
```

### @mset/topology
```typescript
// Types: GraphNode, GraphEdge, GraphPath, EdgeParams
// Graph: TopologyGraph, createTopologyGraph(), getTopologyGraph()
```

### @mset/client (Batteries Included)
```typescript
// Auto-registers: topology, secrets, prod-guard extensions
// Re-exports: All core types, all executors, audit, contrib
```

### @mset/client-phoenix
```typescript
// Chain builder: mset().vault().ssh('host').pct(100).docker('x').exec('cmd')
// Options: MsetOptions { mock?, trace?, vaultPath?, projectRoot? }
// Results: ChainExecResult { stdout, stderr, exitCode, chain, host, trace? }
// Unwrap: unwrap(result) generates explicit code from trace
```

## Chain Step Types

```typescript
interface SshStep {
    type: 'ssh';
    target: string;
    options?: { host, user?, port?, keySecret?, keyPath? };
}

interface LxcStep {
    type: 'lxc';
    target: string;
    options?: { container: string };
}

interface DockerStep {
    type: 'docker';
    target: string;
    options?: { container: string; runtime?: 'docker' | 'podman' };
}

type ChainStep = SshStep | LxcStep | DockerStep;
```

## Provider Pattern

```typescript
// Define a provider with defineProvider()
const MyProvider = defineProvider('my-tool')
    .requires(capGrant('execute'))
    .withMock(() => ({ /* mock API */ }))
    .withReal((ctx) => ({ /* real API */ }))
    .build();

// Use with context
const api = ctx.use(MyProvider);
```

---

*Updated: 2025-12-30*
