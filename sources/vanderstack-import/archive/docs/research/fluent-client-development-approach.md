# Fluent Client Development Approach

> **Recommendation**: Build from the ground up, not restore. The stable foundation exists (`@mset/core/*`), but `FluentChainBuilder` was built parallel to it, not on top of it.

---

## Why Ground-Up (Not Restoration)

| Option | Pros | Cons |
|--------|------|------|
| **Restore old version** | Quick start | No version was correct; earliest lacked foundation |
| **Migrate existing** | Keeps tests | 1562 lines of wrong patterns; migration attempts failed 4+ times |
| **Ground-up on foundation** | Clean architecture | Requires feature parity verification |

**The foundation already exists**:
- `@mset/core/context` — IContext, extensions, visitors ✅
- `@mset/core/grants` — Type-level safety ✅
- `@mset/contrib` — defineProvider ✅

**What's missing**: A minimal fluent kernel that uses this foundation correctly.

---

## Development Process

### Phase 1: Skeleton Kernel (Target: 50 lines)

Create the absolute minimum kernel:

```typescript
// packages/client/client-fluent-v2/src/kernel.ts
export class FluentKernel<G extends Grant> {
    constructor(
        private readonly ctx: IContext<G>,
        private readonly state: ChainState
    ) {}
    
    use<API, Req extends Grant>(provider: IProvider<API, Req>): Has<G, Req> extends true ? API : never {
        return this.ctx.use(provider);
    }
    
    getState(): Readonly<ChainState> {
        return this.state;
    }
}
```

**Gate**: Cannot proceed until kernel is <100 lines and passes type tests.

### Phase 2: Provider Implementation

Implement functionality as providers, not kernel methods:

| Provider | Methods | Priority |
|----------|---------|----------|
| `ExecProvider` | exec(), execScript() | P0 |
| `NavigationProvider` | ssh(), pct(), docker() | P0 |
| `ModeProvider` | promoteTo(), promoteToMock() | P0 |
| `TransferProvider` | relay(), push(), pull() | P1 |
| `DiagnosticsProvider` | logs(), diagnosticSnapshot() | P1 |
| `SystemProvider` | hasCommands(), service() | P2 |

**Gate for each provider**:
1. Uses `defineProvider` from `@mset/contrib`
2. Receives `IContext<Req>` — not impoverished interface
3. All state access via grants
4. Tests use mock mode

### Phase 3: Profile Integration

Wire providers into profiles:

```typescript
export const minimalProfile = createProfile({
    providers: [ExecProvider, ModeProvider],
});

export const powerProfile = createProfile({
    extends: minimalProfile,
    providers: [NavigationProvider, TransferProvider, DiagnosticsProvider],
});
```

---

## Feature Parity Verification

### Existing FluentChainBuilder Methods

Extract from current implementation and track:

| Method | Category | New Owner | Status |
|--------|----------|-----------|--------|
| `ssh(host)` | Navigation | NavigationProvider | ⬜ |
| `pct(vmid)` | Navigation | NavigationProvider | ⬜ |
| `docker(container)` | Navigation | NavigationProvider | ⬜ |
| `exec(cmd)` | Execution | ExecProvider | ⬜ |
| `execScript(script)` | Execution | ExecProvider | ⬜ |
| `writeFile(path, content)` | Filesystem | FsProvider | ⬜ |
| `readFile(path)` | Filesystem | FsProvider | ⬜ |
| `waitFor(condition)` | Utility | UtilityProvider | ⬜ |
| `session(options)` | Session | SessionProvider | ⬜ |
| `logs(options)` | Diagnostics | DiagnosticsProvider | ⬜ |
| `diagnosticSnapshot()` | Diagnostics | DiagnosticsProvider | ⬜ |
| `hasCommands(...cmds)` | System | SystemProvider | ⬜ |
| `rebootAndWait()` | System | SystemProvider | ⬜ |
| `service(name, action)` | System | SystemProvider | ⬜ |
| `relay(src, dst)` | Transfer | TransferProvider | ⬜ |
| `deploy(spec)` | Deployment | DeploymentProvider | ⬜ |
| `vault()` | Secrets | (via SecretsExtension) | ⬜ |
| `unsafe()` | Safety | UnsafeProvider | ⬜ |
| `unsafeChain()` | Safety | UnsafeProvider | ⬜ |
| `assertGrant(g)` | Grants | GrantProvider | ⬜ |
| `promoteTo(mode)` | Mode | ModeProvider | ⬜ |
| `use(provider)` | Core | **KERNEL** | ⬜ |

### Verification Strategy

For each method in the parity table:

1. **Red Test**: Write failing test for the new provider
2. **Implement**: Create provider using `defineProvider`
3. **Green Test**: Test passes with mock mode
4. **Integration Test**: Test works through kernel `.use()`
5. **Mark Complete**: Update table

---

## Regression Prevention

### Design Compliance Checklist

Before merging any PR:

- [ ] Kernel remains under 200 lines
- [ ] No new methods added to kernel (use provider)
- [ ] No new private fields in kernel (use ChainState or IContext)
- [ ] Provider uses `defineProvider` from `@mset/contrib`
- [ ] Provider receives `IContext<Req>`, not impoverished interface
- [ ] All state access is through grants (auditable)
- [ ] Methods that require grants use `Gated<G, Req, Method>` pattern
- [ ] Tests use trace mode by default

### Warning Sign Checklist

Stop and reconsider if:

- [ ] "It would be convenient to add this method to the kernel"
- [ ] "Let me wire this option through the kernel"
- [ ] Method name includes domain term (logs, deploy, transfer)
- [ ] Provider is accessing data not in its declared grants
- [ ] Provider is bypassing IContext to access secrets/state

---

## Milestone Gates

### Gate 1: Kernel Complete
- [ ] FluentKernel implementation < 100 lines
- [ ] Only methods: `use()`, `getState()`, constructor
- [ ] Type tests pass (grant composition works)

### Gate 2: Core Providers Complete
- [ ] ExecProvider with exec(), execScript()
- [ ] NavigationProvider with ssh(), pct(), docker()
- [ ] ModeProvider with promoteTo(), getCurrentMode()
- [ ] All use `defineProvider` pattern

### Gate 3: Profile System Complete
- [ ] minimalProfile, powerProfile, enterpriseProfile defined
- [ ] configure() function works
- [ ] mset.config.ts convention loading works

### Gate 4: Feature Parity
- [ ] All methods from parity table implemented as providers
- [ ] All existing tests pass (or are migrated)
- [ ] FluentChainBuilder can be deleted

### Gate 5: Documentation & Cleanup
- [ ] FluentChainBuilder deleted (not deprecated)
- [ ] All docs updated to new patterns
- [ ] Case study written documenting the migration

---

## Test-Driven Development Cycle

Following user's TDD requirement:

```
For each feature:
1. Write RED test(s) → commit
2. Implement → GREEN → commit  
3. Write RED rollback test(s) → commit
4. Implement rollback → GREEN → commit
5. Apply feature state → commit
6. Iterate
```

---

## Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Kernel size | < 200 lines | `wc -l kernel.ts` |
| Provider adoption | 100% features | Parity table completion |
| Type safety | 0 `any` casts | ESLint rule |
| Grant compliance | 100% auditable | No `process.env` access |
| Test coverage | > 90% | Coverage report |
| Mode default | trace | No real execution without promotion |
