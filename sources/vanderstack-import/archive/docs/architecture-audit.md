# MSET Unified Chain Redesign

> Combining Pit of Success, Profiles, Topology Type Safety, and Extensible Providers

> [!NOTE]
> **Implementation Status (2026-01-08)**
> 
> This document describes the **target architecture**. Progress:
> - ✅ ChainCore/NavigationChain restored with semantic enforcement
> - ✅ FluentChainBuilder marked `@deprecated` (1,567 lines)
> - ✅ Services extracted (DiagnosticsService, SystemService, FsService, etc.)
> - ✅ Profile system implemented via `configure()`
> - 🟡 Convention loading (`mset.config.ts`) not auto-discovered (use `configure()` instead)
> - 🟡 `unsafe()`/`unsafeChain()` work but not integrated with ChainCore yet
>
> See [ChainCore Frozen Kernel Remediation](./research/chaincore-frozen-kernel-remediation.md) for details.

---

## 1. Vision

One fluent API that is:
- **Safe by default** (minimal profile, trace mode, no network access without intent)
- **Extensible via services** (not by modifying chain builder)
- **Type-safe** (topology constrains valid hosts at compile time)
- **Zero ceremony** (single import, convention-based profile loading)
- **Batteries available via profiles** (configure once, used automatically)

```typescript
// ALWAYS the same import - convention loading happens internally
import { mset } from '@mset/client-fluent';

// Minimal - local only, trace mode
mset()
    .exec('echo local');     // ✓ Traces command

// Explicit unsafe for NEXT command only
mset()
    .unsafe()                // Applies to next command
    .ssh('any-host')         // ✓ Developer expressed intent
    .exec('...');            // Still trace mode!

// Explicit unsafe for chain (series of commands)
mset()
    .unsafeChain()           // Applies to subsequent chain
    .ssh('host-1')
    .ssh('host-2')
    .exec('...');

// Convention-based: If mset.config.ts exists, its profile is used
// Developer creates mset.config.ts once, then just uses mset()
mset()
    .ssh('proxmox-1')        // ✓ Validated (topology from convention)
    .relay(...)              // ✓ Available (services from convention)
    .exec('...');
```

---

## 2. Convention Loading (Zero Ceremony)

### How It Works

```
project/
├── mset.config.ts           ← Convention location (optional)
├── src/
│   └── deploy.ts            ← import { mset } from '@mset/client-fluent'
```

**Developer always imports from `@mset/client-fluent`**. The client:

1. Checks for `mset.config.ts` at project root (or `MSET_CONFIG` env var)
2. If found, loads and merges with minimal profile
3. Returns chain typed with loaded profile

### Profile Scaffold CLI

When user runs `mset().unsafe().ssh(...)`, the trace output suggests:

```
[TRACE] Using unsafe() bypass. To configure your topology, run:
  $ pnpm mset:scaffold profile homelab
```

**Scaffold creates mset.config.ts**:

```bash
$ pnpm mset:scaffold profile homelab

Creating profile: homelab
  ✓ mset.config.ts

Next steps:
  1. Edit mset.config.ts to add your hosts
  2. Import mset from '@mset/client-fluent' - types flow automatically
```

### Generated mset.config.ts Template

```typescript
/**
 * MSET Profile Configuration
 * 
 * This file defines your infrastructure topology and providers.
 * Once configured, mset() automatically uses this profile.
 * 
 * Edit the topology below to add your hosts:
 */
import { defineProfile, profile } from '@mset/client-fluent';  
// import { TransferService } from '@mset/service-transfer';  // Uncomment to add

/**
 * Define your infrastructure topology.
 * Add hosts and the networks they belong to.
 */
interface MyTopology {
    hosts: {
        // Add your hosts here, e.g.:
        // 'proxmox-1': { networks: readonly ['tailnet'] };
        // 'web-server': { networks: readonly ['tailnet', 'public'] };
    };
    networks: {
        // Add your networks here, e.g.:
        // 'tailnet': { type: 'tailscale' };
        // 'public': { type: 'public' };
    };
}

export default defineProfile({
    extends: profile.power,
    topology: {} as MyTopology,
    services: [
        // Add services here, e.g.:
        // TransferService,
    ],
});

// Module augmentation for type safety
declare module '@mset/client-fluent' {
    interface MsetConventionProfile {
        topology: MyTopology;
        // services: [typeof TransferService];
    }
}
```

---

## 3. Profile Stack

| Profile | Topology | SSH Available | Services | Use Case |
|---------|----------|---------------|-----------|----------|
| `minimal` | EmptyTopology | ❌ (unsafe only) | UnsafeService | Default, local only |
| `debug` | EmptyTopology | ❌ (unsafe only) | Unsafe, Diagnostics, Logs | Troubleshooting |
| `diagnostic` | EmptyTopology | ❌ (unsafe only) | Unsafe, Diagnostics, System, Health | Health checks |
| `devops` | PermissiveTopology | ✓ any host | Transfer, Deployment, System | CI/CD scripts |
| `admin` | PermissiveTopology | ✓ any host | All common + Service, Reboot | Sysadmin tasks |
| `power` | PermissiveTopology | ✓ any host | All common services | General scripting |
| `enterprise` | User-defined | ✓ validated | All + Audit + Compliance | Production |
| **convention** | From mset.config.ts | ✓ validated | From config | Project-specific |

### Profile Services

| Profile | Included Services |
|---------|-------------------|
| `minimal` | UnsafeService |
| `debug` | Unsafe, Diagnostics, Logs, System |
| `diagnostic` | Unsafe, Diagnostics, System, Health, Network |
| `devops` | Unsafe, Transfer, Deployment, System, K8s |
| `admin` | Unsafe, Transfer, System, Service, Reboot, Diagnostics |
| `power` | Unsafe, Transfer, Deployment, Diagnostics, System |
| `enterprise` | All above + Audit, Compliance, GuardService |

---

## 4. unsafe() Scoping

### Single Command Unsafe

```typescript
mset()
    .unsafe()                // Scope: next command only
    .ssh('any-host')         // ✓ Unsafe - bypasses topology
    .pct(100)                // ❌ Would need topology or another unsafe()
    .exec('...');            // Normal trace mode
```

### Chain Unsafe

```typescript
mset()
    .unsafeChain()           // Scope: all subsequent navigation
    .ssh('host-1')           // ✓ Unsafe
    .ssh('host-2')           // ✓ Unsafe
    .pct(100)                // ✓ Unsafe
    .exec('...');            // Normal trace mode (exec respects mode!)
```

**Key**: `exec()` ALWAYS respects the profile's mode. Unsafe only affects topology validation.

---

## 5. Detailed Implementation Phases

### Phase 1: ChainState + Core Split

**Goal**: Refactor FluentChainBuilder into small, focused modules.

#### Files to CREATE

| File | Purpose |
|------|---------|
| `client-fluent/src/core/chain-state.ts` | Immutable state record |
| `client-fluent/src/core/chain-core.ts` | Minimal: exec(), use(), thenable |
| `client-fluent/src/core/navigation.ts` | ssh(), pct(), docker() - topology-gated |
| `client-fluent/src/core/types.ts` | Core type definitions |

#### Files to MODIFY

| File | Changes |
|------|---------|
| `client-fluent/src/chain-builder.ts` | Gut completely, becomes thin re-export |
| `client-fluent/src/index.ts` | Export from core/ |

#### Files to DELETE (or deprecate)

| File | Reason |
|------|--------|
| None in Phase 1 | Keep chain-builder as facade |

#### ChainState Interface

```typescript
// core/chain-state.ts
export interface ChainState {
    readonly steps: readonly ChainStep[];
    readonly options: Readonly<MsetOptions>;
    readonly profile: MsetProfile;
    readonly secretService: ISecretService | null;
    readonly secrets: ReadonlyMap<string, string>;
    readonly session: Session<Grant>;
    readonly mode: ExecutionMode;
    readonly topology: RuntimeTopologyState;
    readonly session: Readonly<SessionOptions>;
    readonly trace: readonly MsetTraceRecord[];
    readonly unsafeScope: 'none' | 'next' | 'chain';
}
```

---

### Phase 2: UnsafeService + Scoping

**Goal**: Implement unsafe bypass as a service.

#### Files to CREATE

| File | Purpose |
|------|---------|
| `services/service-unsafe/src/index.ts` | Package entry |
| `services/service-unsafe/src/service.ts` | unsafe(), unsafeChain() |
| `services/service-unsafe/src/types.ts` | UnsafeChain interface |
| `services/service-unsafe/tests/unsafe.test.ts` | Tests |
| `services/service-unsafe/package.json` | Package config |
| `services/service-unsafe/README.md` | Documentation |

#### Files to MODIFY

| File | Changes |
|------|---------|
| `client-fluent/src/profiles.ts` | Add UnsafeService to minimal |
| `core/chain-state.ts` | Add unsafeScope field |
| `core/navigation.ts` | Check unsafeScope before allowing nav |

#### UnsafeProvider Implementation

```typescript
// service-unsafe/src/service.ts
export const UnsafeService: ChainServiceFactory<{
    unsafe(): UnsafeNextChain;
    unsafeChain(): UnsafeChainBuilder;
}> = (chain, state) => ({
    unsafe() {
        return chain.withState({ ...state, unsafeScope: 'next' });
    },
    unsafeChain() {
        return chain.withState({ ...state, unsafeScope: 'chain' });
    },
});
```

---

### Phase 3: Topology Gating

**Goal**: Make ssh() unavailable without topology.

#### Files to MODIFY

| File | Changes |
|------|---------|
| `topology/src/schema.ts` | Change DefaultTopology → EmptyTopology |
| `client-fluent/src/typed-chain-schema.ts` | Gate ssh() on HostIds<Schema> |
| `client-fluent/src/core/navigation.ts` | Runtime topology check |

#### Type-Level Gating

```typescript
// typed-chain-schema.ts
export interface TypedRootChainImpl<
    Schema extends TopologySchema,
    T extends TopologyState
> {
    // ssh() only available if Schema has hosts
    ssh: HostIds<Schema> extends never 
        ? never  // No hosts = no ssh method
        : <H extends HostIds<Schema>>(host: H) => TypedSshChainImpl<...>;
    
    // exec() always available
    exec(cmd: string): Promise<ChainExecResult>;
}
```

---

### Phase 4: Convention Loading + Profile Scaffold

**Goal**: Auto-load mset.config.ts and provide scaffold.

#### Files to CREATE

| File | Purpose |
|------|---------|
| `client-fluent/src/convention/loader.ts` | Load mset.config.ts |
| `client-fluent/src/convention/resolver.ts` | Profile resolution logic |
| `scripts/scaffold-profile.ts` | Profile scaffold template |

#### Files to MODIFY

| File | Changes |
|------|---------|
| `scripts/scaffold.ts` | Add 'profile' scaffold type |
| `client-fluent/src/index.ts` | Use convention loader |
| `package.json` | mset:scaffold profile command |

#### Convention Loader

```typescript
// convention/loader.ts
export function loadConventionProfile(): MsetProfile | undefined {
    // 1. Check MSET_CONFIG env var
    if (process.env.MSET_CONFIG) {
        return loadProfile(process.env.MSET_CONFIG);
    }
    
    // 2. Check convention locations
    const conventions = [
        './mset.config.ts',
        './mset.config.js',
        './.mset/config.ts',
    ];
    
    for (const path of conventions) {
        if (exists(path)) {
            return loadProfile(path);
        }
    }
    
    return undefined;
}
```

---

### Phase 5: Batteries Profiles

**Goal**: Implement all profile variants with services.

#### Files to CREATE

| File | Purpose |
|------|---------|
| `client-fluent/src/profiles/debug.ts` | Debug profile |
| `client-fluent/src/profiles/diagnostic.ts` | Diagnostic profile |
| `client-fluent/src/profiles/devops.ts` | DevOps profile |
| `client-fluent/src/profiles/admin.ts` | Admin profile |
| `client-fluent/src/profiles/power.ts` | Power profile |
| `client-fluent/src/profiles/enterprise.ts` | Enterprise profile |
| `client-fluent/src/profiles/index.ts` | Profile exports |

#### Files to MODIFY

| File | Changes |
|------|---------|
| `client-fluent/src/profiles.ts` | Import from profiles/ directory |
| `client-fluent/src/index.ts` | Export profile object |

---

### Phase 6: Legacy Cleanup

**Goal**: Remove all remnants of old system.

#### Files to DELETE

| File | Reason |
|------|--------|
| `client-fluent/src/typed-mset.ts` | Replaced by convention loader |
| `client-fluent/src/chain-builder.ts` | Replaced by core/ modules |

#### Files to AUDIT (ensure no legacy patterns)

| File | Check For |
|------|-----------|
| `client-fluent/src/index.ts` | No direct chain-builder exports |
| All test files | Update to use new patterns |
| Documentation | Update examples |

#### Lint Rules to ADD

| Rule | Purpose |
|------|---------|
| `no-direct-chain-import` | Warn on importing from chain-builder |
| `prefer-profile-over-generic` | Warn on mset<T>() usage |

---

## 6. Migration Checklist

- [ ] Phase 1.1: Create ChainState interface
- [ ] Phase 1.2: Create chain-core.ts with exec(), use()
- [ ] Phase 1.3: Create navigation.ts with ssh(), pct(), docker()
- [ ] Phase 1.4: Refactor chain-builder.ts to use new modules
- [ ] Phase 1.5: Add ESLint rule for chain-core imports
- [ ] Phase 2.1: Create service-unsafe package
- [ ] Phase 2.2: Implement unsafe(), unsafeChain()
- [ ] Phase 2.3: Add unsafeScope to ChainState
- [ ] Phase 2.4: Wire UnsafeService into minimal profile
- [ ] Phase 3.1: Change DefaultTopology to EmptyTopology
- [ ] Phase 3.2: Gate ssh() on topology at type level
- [ ] Phase 3.3: Add runtime topology checks
- [ ] Phase 4.1: Implement convention loader
- [ ] Phase 4.2: Add profile scaffold to CLI
- [ ] Phase 4.3: Create mset.config.ts template
- [ ] Phase 5.1: Create debug, diagnostic, devops, admin profiles
- [ ] Phase 5.2: Create power, enterprise profiles
- [ ] Phase 5.3: Wire all services into profiles
- [ ] Phase 6.1: Delete legacy files
- [ ] Phase 6.2: Update all tests
- [ ] Phase 6.3: Update documentation
- [ ] Phase 6.4: Add lint rules

---

## 7. Success Criteria

- [ ] `mset()` import is ALWAYS from `@mset/client-fluent`
- [ ] Without config: only `exec()` and `unsafe().*` available
- [ ] With config: topology-validated `ssh()` and services available
- [ ] `unsafe()` scoped to next command only
- [ ] `unsafeChain()` scoped to rest of chain
- [ ] `exec()` always respects mode (never unsafe bypasses mode)
- [ ] `mset<T>()` works but undocumented (prefer config)
- [ ] All new features via services, not chain methods
- [ ] Zero legacy patterns remain in codebase
