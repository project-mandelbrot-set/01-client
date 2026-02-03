# Implementation Plan: Fluent API Enhancement

## Goal

Enhance `@mset/client-fluent` to provide scripting-like DX with true async chaining:

```typescript
// Target API
import { mset } from '@mset/client-fluent';

await mset()
  .vault('./secrets.enc.json')
  .ssh('server-1.homelab.example')
  .pct(100)
  .docker('portainer-caddy')
  .exec('cat /etc/caddy/Caddyfile');
```

---

## Design: Proxied Thenables

The key insight is that each method returns an object that is both:
1. A `Promise` (implements `.then()`)
2. Has chainable methods that return new Proxied Thenables

### Implementation Pattern

```typescript
class FluentChain<T> implements PromiseLike<T> {
    private promise: Promise<T>;
    
    constructor(promise: Promise<T>) {
        this.promise = promise;
    }
    
    // Make it thenable
    then<R>(onfulfilled?: (value: T) => R): Promise<R> {
        return this.promise.then(onfulfilled);
    }
    
    // Chainable methods return new FluentChain
    ssh(host: string): FluentChain<SshResult> {
        return new FluentChain(
            this.promise.then(ctx => ctx.ssh(host))
        );
    }
}
```

---

## Proposed Changes

### [MODIFY] [fluent-context.ts](file:///config/Antigravity/project-mset-01-client/packages/client-fluent/src/fluent-context.ts)

1. Add `FluentChainBuilder` class with Proxied Thenable pattern
2. Add `vault()` method for auto-loading secrets
3. Add `pct()` method for LXC container entry
4. Add `docker()` method for Docker container entry
5. Add `mset()` factory function as primary entry point

### [NEW] chain-builder.ts

New file for the chainable async builder:
- `FluentChainBuilder` class
- Chain state management
- Secret resolver integration

### [MODIFY] [index.ts](file:///config/Antigravity/project-mset-01-client/packages/client-fluent/src/index.ts)

Export new `mset()` entry point

---

## Step-by-Step Implementation

### Phase 1: Core Chain Builder

1. Create `FluentChainBuilder` with Promise wrapping
2. Implement `.then()` for thenable behavior
3. Implement `.ssh()` returning new builder
4. Add tests for basic chaining

### Phase 2: LXC and Docker

1. Add `.pct(vmid)` for `pct exec {vmid} --`
2. Add `.docker(container)` for `docker exec`
3. Wire up `ChainStep` building
4. Test multi-hop chains

### Phase 3: Vault Integration

1. Add `.vault(path)` to load secrets
2. Integrate `VaultSecretProvider`
3. Auto-resolve keySecret in SSH steps
4. Test end-to-end with real vault

### Phase 4: Polish

1. Add `.trace()` for operation logging
2. Add `.dryRun()` for safe testing
3. Update README quick start
4. Add examples

---

## Verification

### Unit Tests
- Chain builder creates correct ChainStep arrays
- Each method returns thenable
- Await resolves to expected result

### Integration Tests
- Real SSH to test host
- Multi-hop through LXC
- Vault decryption and key injection

---

## Dependencies

Required packages (already exist):
- `@mset/exec-ssh` - ChainStep types, SshKeyManager
- `@mset/secrets` - VaultSecretProvider
- `@mset/exec-real` - RealExecutor for actual execution

---

*Created: 2025-12-28*
