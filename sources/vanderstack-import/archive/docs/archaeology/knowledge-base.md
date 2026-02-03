# Historical Archaeology: Knowledge Base

**Last Updated**: 2025-12-31  
**Source**: `main-backup` branch (132 commits)  
**Purpose**: Preserved knowledge from 01-client evolution for public launch documentation

---

## Summary of Discoveries

### Structural Evolution

| Branch | Package Structure | Status |
|--------|------------------|--------|
| `main-backup` | 38 flat packages (`packages/context`, `packages/executor`, etc.) | Historical |
| `main` | 5 grouped directories (`packages/core/`, `packages/providers/`, etc.) | Current |

### Deleted Packages (Rich Knowledge Sources)

| Package | Deleted In | Key Contents |
|---------|-----------|--------------|
| `client-api` | `23a508fa` | Original Capability type-state system |
| `client-impl` | `23a508fa` | 9 research docs, provider experiments, test suites |
| `exec-{dryrun,mock,real,ssh,trace}` | Consolidated | Individual executor implementations |
| `grants-info` | Consolidated | Grant introspection utilities |

---

## Key Research Documents (from deleted client-impl)

These documents encode critical architectural decisions and philosophy:

### 1. Unified Grants Migration Plan
**Location**: `23a508fa^:packages/client-impl/docs/research/unified-grants-migration-plan.md`

- 8-week migration plan for type system unification
- Phase 0-5 structure with verification checkpoints
- Rollback strategy included
- Cross-references to all governing documents

### 2. Execution Model Design
**Location**: `23a508fa^:packages/client-impl/docs/research/execution-model-design.md`

- Proposes composable execution beyond binary authorize/authorizeDryRun
- TraceExecutor design (safe default - just returns command strings)
- MockerExecutor design (pattern-matching mock responses)
- **Per-hop execution modes** - different strategies at different chain steps
- Grants integration for execution modes

### 3. Code-First vs Runbook-First
**Location**: `23a508fa^:packages/client-impl/docs/research/code-first-vs-runbook-first.md`

- Gap analysis between TypeScript fluent API and Gherkin runbooks
- **The Bridge Pattern**: Every operation as both typed core function AND step wrapper
- Ensures code-first works without requiring Gherkin layer

### 4. Migration Case Study: Ecosystem Model
**Location**: `23a508fa^:packages/client-impl/docs/research/migration-case-study.md`

- Persona-contribution matrix (end users, contributors, enterprise)
- Layer-by-layer migration approach
- Provider migration case studies (Tailscale, Satchel, Kubernetes)
- **Dogfooding flywheel**: end-user needs → contributor contributions → enterprise extensions

### 5. Progressive Enhancement Case Study
**Location**: `23a508fa^:packages/client-impl/docs/research/progressive-enhancement-case-study.md`

- Real-world 2 AM outage → production runbook evolution
- Maturity ladder concept
- Shows 01-client supports every stage without rewrite

### 6. Auditable State Propagation
**Location**: `23a508fa^:packages/client-impl/docs/research/auditable-state-propagation.md`

- Unified Grant design documentation
- Type system for auditable state tracking

---

## Type Evolution Discoveries

### Original Capability System (client-api)
```typescript
// From 23a508fa^:packages/client-api/src/contracts/capabilities.ts
export type Capability = 'dry-run' | 'execute' | 'mutate' | 'destroy';

export type HasCapability<C extends string, Required extends string> =
    Required extends C ? true : false;

export type WithCapability<Current extends string, Add extends Capability> =
    Current | Add;

export type WithoutCapability<Current extends string, Remove extends Capability> =
    Exclude<Current, Remove>;
```

**Note**: This original capability system evolved into the current Grant system (`CapGrant`, `SecGrant`, etc.)

---

## Commit Clustering by Feature Area

### Secrets & Vault (Key Topic)
| Commit | Message |
|--------|---------|
| `545564fe` | feat: add secret management with Vault integration |
| `024486c0` | feat: Add SatchelSecretProvider to bridge encrypted satchels |
| `c25b9dab` | feat: Add @mset/secrets and @mset/topology core packages |
| `82eeaced` | feat: foundation strengthening + SecretResolver |

### Execution Model
| Commit | Message |
|--------|---------|
| `4a0ccb08` | feat: Phase 1 - Add TraceExecutor, MockerExecutor, and new capabilities |
| `f8b2dceb` | refactor: Extract TraceExecutor to @mset/exec-trace (R-OPT-06) |

### Extensions & Patterns
| Commit | Message |
|--------|---------|
| `13351e24` | refactor: Add IContextExtension for pluggable features (R-OPT-05) |
| `112b600e` | refactor: Decouple audit from context with Visitor pattern (R-OPT-03) |
| `5742b342` | refactor: Extract introspection to @mset/grants-info (collaborator pattern) |

### Agent Bootstrap
| Commit | Message |
|--------|---------|
| `86f1eab2` | feat: Implemented Gist Drop bootstrap pattern |
| `a413ed30` | checkpoint: Implemented Gist Drop, Tailscale OAuth, and Jules Streaming |

---

## Package Birth/Death Timeline

```
Commit dd8ba677: chore: initialize monorepo structure
  └─ packages/ created (empty)

Commit 16e1c8a1: feat: add @mset/client-api contracts package  
  └─ + client-api

Commit d48648bd: feat: add @mset/client-impl core
  └─ + client-impl (NodeBuilder, executors)

Commit 545564fe: feat: add secret management with Vault integration
Commit 6917f4cd: feat: add topology graph

Commit 23a508fa: refactor: Remove legacy client-api and client-impl packages
  └─ - client-api, client-impl (consolidated elsewhere)

[main]: Reorganized into core/, providers/, contrib/, client/, tooling/
```

---

## Gap Candidates (Features to Verify/Recover)

### High Priority
- [ ] **Lazy secret resolution** - Was it fully preserved or partially lost?
- [ ] **Per-hop execution modes** - Different executors at different chain steps
- [ ] **Bridge Pattern** - Code-first ↔ Runbook-first interoperability

### Medium Priority
- [ ] **Capability type-state** - HasCapability/WithCapability original design
- [ ] **MockerExecutor** - Pattern-matching mock responses
- [ ] **Auditable state propagation** - Grant-aware audit trail

### Documentation Recovery
- [ ] Extract all 9 research docs from `23a508fa^` into docs/archaeology/
- [ ] Compare current docs against research docs for coverage

---

## Extraction Commands Reference

```bash
# List research docs at commit before deletion
git ls-tree --name-only 23a508fa^ packages/client-impl/docs/research

# View a specific doc
git show 23a508fa^:packages/client-impl/docs/research/execution-model-design.md

# Extract to file
git show 23a508fa^:packages/client-impl/docs/research/[doc].md > docs/archaeology/[doc].md
```

---

## Next Steps

1. Extract all 9 research documents to `docs/archaeology/`
2. Cross-reference with current `docs/research/` for gaps
3. Deep-dive commits related to "lazy", "satchel", "resolver" for nuanced changes
4. Verify current implementation matches documented design intent
