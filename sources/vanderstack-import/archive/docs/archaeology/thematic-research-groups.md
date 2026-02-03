# Thematic Research Groups Checklist

> **Purpose**: Systematic recovery of historical knowledge, organized by domain rather than chronology.
>
> **Last Updated**: 2026-01-06

---

## Research Philosophy & Methodology

### Why Thematic Organization?

Chronological grouping fragments domains across multiple groups, making it impossible to:
- Tell a coherent evolution story for any single concept
- Do proper deep comparison (need ALL commits for a domain together)
- Remediate effectively (fixing Jules requires understanding all Jules history)

### Two-Tier Review Methodology

| Tier | Target | Approach |
|------|--------|----------|
| **Tier 1: Philosophy** | Docs, tenets, principles | Best-effort matching |
| **Tier 2: Implementation** | Code, APIs, patterns | Deep LINE-BY-LINE comparison |

### Per-Domain Workflow

```
For each domain:
1. GATHER all commits touching this domain (both branches)
2. ORDER chronologically within the domain
3. REVIEW with appropriate tier:
   - Philosophy commits: Check if concepts exist in current docs
   - Implementation commits: Compare source code line-by-line
4. DOCUMENT gaps with extraction commands
5. COMMIT findings with domain reference
```

---

## Progress Tracking

- **Started**: 2026-01-06
- **Current Domain**: (pending reorganization)
- **Completed**: 0/20 domains (0%)
- **Major Gaps Found**: 3 (from initial chronological review)
  - Testing Ethos ✓ (recovered)
  - Gherkin Implementation (~98% missing)
  - Agent Foundation (JulesClient 100% missing, TailscaleAPI missing)

---

## Tier 0: Foundations (Review First)

These domains inform everything else and should be reviewed first.

### F1: Philosophy & Design Ethos
**Commits**: ~153 docs-related commits
**Purpose**: Pit of success, agent-first design, orchestration philosophy

| Source | Type | Review Status |
|--------|------|---------------|
| `docs/philosophy/pit_of_success.md` | Current | ✓ Reviewed in A1 |
| `docs/product_vision.md` | Current | ✓ Reviewed in A1 |
| `docs/why-01-client.md` | Current | Exists |
| `docs/research/gherkin-philosophy.md` | Current | Exists |
| Deleted research docs at `23a508f^` | Historical | [ ] Pending |

**Key Questions**:
- [ ] Are all founding tenets captured in current docs?
- [ ] What insights are only in deleted research docs?

---

### F2: Research Documents Corpus ✓
**Source**: Already recovered to `docs/archaeology/`
**Status**: ✅ COMPLETE - Documents already in repository

| Document | Lines | Status |
|----------|-------|--------|
| `auditable-state-propagation.md` | 1842 | ✅ Recovered |
| `code-first-vs-runbook-first.md` | 757 | ✅ Recovered |
| `execution-model-design.md` | 567 | ✅ Recovered |
| `file-inventory.md` | 514 | ✅ Recovered |
| `migration-case-study.md` | 882 | ✅ Recovered |
| `progressive-enhancement-case-study.md` | 940 | ✅ Recovered |
| `pure-cucumber-migration-retrospective.md` | 95 | ✅ Recovered |
| `unified-grants-migration-plan.md` | 683 | ✅ Recovered |
| `unified-migration-retrospective.md` | 169 | ✅ Recovered |

**Implementation Status of Key Concepts**:
- TraceExecutor → ✅ Implemented in `@mset/executor`
- MockExecutor → ✅ Implemented in `@mset/executor`
- Composable execution model → ✅ Implemented
- StateGrant/Audit trail → ✅ Implemented

---

### F3: Grants & Capabilities System ✓
**Commits**: ~8 grants-related commits
**Status**: ✅ FULLY IMPLEMENTED in `@mset/grants`

| Grant Type | Factory | Status |
|------------|---------|--------|
| `CapGrant<C>` | `capGrant()` | ✅ Implemented |
| `SecGrant<S>` | `secGrant()` | ✅ Implemented |
| `PlatGrant<P>` | `platGrant()` | ✅ Implemented |
| `TopoGrant<T>` | `topoGrant()` | ✅ Implemented |
| `StateGrant<K>` | `stateGrant()` | ✅ Implemented |
| `ResourceGrant<R>` | `resourceGrant()` | ✅ Implemented |
| `EnvGrant<E>` | `envGrant()` | ✅ Implemented |
| `NetGrant<N>` | `netGrant()` | ✅ Implemented |

**Introspection Utilities**: `isCapGrant`, `getCapValue`, `getTopologyPath`, `isAtLocation`, etc.
**Registry Pattern**: `registerGrantCategory()` for custom grant types

---

### F4: Core Types & Contracts
**Purpose**: IContext, INodeBuilder, provider contracts, executor contracts

| Contract | Historical Location | Current Location | Status |
|----------|---------------------|------------------|--------|
| `IContext` | `client-api/src/contracts/` | `@mset/types` | [ ] Compare |
| `INodeBuilder` | `client-impl/src/builder/` | `@mset/types` | [ ] Compare |
| Provider contracts | Various | `@mset/contrib` | [ ] Compare |

---

## Tier 1: Infrastructure Primitives

### P1: Executor Layer ✓
**Commits**: ~22 executor-related commits
**Status**: ✅ FULLY EVOLVED - Comprehensive implementation in `@mset/executor`

**Evolution (Line-by-Line Comparison)**:

| Historical (d48648b) | Current | Status |
|----------------------|---------|--------|
| `ProductionGuardExecutor` class | `withProdCommands()` middleware | ✅ Pattern preserved |
| `TopologyExecutor` class | `TopologyExecutor` + `withTopology()` | ✅ Pattern preserved |
| `LoggingExecutor` class | Audit via pipeline extension | 🔄 Intentionally moved |
| `RealExecutor` | `realExecutor` singleton + `RealExecutor` class | ✅ Enhanced |
| `DryRunExecutor` | `dryRunExecutor` singleton | ✅ Preserved |
| N/A | `TraceExecutor` | ✅ Added from research docs |
| N/A | `MockExecutor` | ✅ Added from research docs |
| N/A | Handler Registry (SSH, LXC, Docker, Tailscale) | ✅ Added |
| N/A | Streaming execution | ✅ Added |
| N/A | SSH Key Manager | ✅ Added |
| N/A | Result utilities (parseResult, isSuccess) | ✅ Added |

**Key Patterns Preserved**:
- `SAFE_COMMAND_PATTERNS` for production protection (identical 27 patterns)
- Middleware composition with `composeMiddleware()` / `pipeMiddleware()`
- Topology-aware routing with automatic jump host insertion

**New Capabilities**:
- 4 execution modes: real, mock, trace, dry-run
- Streaming execution for long-running commands
- Extensible handler registry (add Podman, etc.)
- Secure environment mode (prevent secret leakage)

---

### P2: Secrets & Satchel
**Commits**: ~10 secrets-related, ~5 satchel-related
**Purpose**: VaultManager, satchel encryption, secret chain resolution

| Component | Historical | Current | Gap Status |
|-----------|------------|---------|------------|
| VaultManager | client-impl | `@mset/secrets` | [ ] Compare |
| AgentSatchel | client-impl | `@mset/provider-satchel` | [ ] Compare |
| Secret chain | Pattern | `@mset/secrets` | [ ] Compare |

**Initial Assessment**: AgentSatchel appears preserved in provider-satchel.

---

### P3: Topology & Routing
**Commits**: ~29 topology-related commits
**Purpose**: Network topology, reachability, path finding, topology-aware providers

| Component | Historical | Current | Gap Status |
|-----------|------------|---------|------------|
| TopologyGraph | client-impl | `@mset/topology` | [ ] Compare |
| Navigator | client-impl | `@mset/topology` | [ ] Compare |
| NetGrant | Evolved | Current | [ ] Compare |

---

### P4: SSH & Networking
**Commits**: ~13 ssh-related, ~9 network-related
**Purpose**: SSH provider, multi-hop chaining, network requirements

| Component | Historical | Current | Gap Status |
|-----------|------------|---------|------------|
| SSH Provider | client-impl | `@mset/provider-ssh` | [ ] Compare |
| Multi-hop chaining | Pattern | Current | [ ] Compare |
| Network requirements | Design | `@mset/topology` | [ ] Compare |

---

## Tier 2: Provider Ecosystem

### V1: Provider Pattern Evolution
**Commits**: ~99 provider-related commits
**Purpose**: The defineProvider pattern, mock/real mode, provider composition

| Aspect | Historical | Current | Gap Status |
|--------|------------|---------|------------|
| Factory pattern | Experiments | `defineProvider` | [ ] Compare |
| Mock/Real modes | Experiments | Built-in | [ ] Compare |
| Modular ecosystem | apt/, tailscale/ modules | Per-package | [ ] Assess pattern loss |

---

### V2: Tailscale Provider
**Commits**: ~9 tailscale-related commits
**Purpose**: Tailscale VPN mesh, auth key management, device API

| Component | Historical (82439cc) | Current | Gap Status |
|-----------|----------------------|---------|------------|
| CLI operations (status, ssh) | TailscaleClient | `@mset/provider-tailscale` | ✓ Exists |
| `createAgentAuthKey()` | TailscaleClient API | MISSING | 🔴 GAP |
| `listDevices()` | TailscaleClient API | MISSING | 🔴 GAP |
| `revokeAuthKey()` | TailscaleClient API | MISSING | 🔴 GAP |
| `waitForDevice()` | TailscaleClient API | MISSING | 🔴 GAP |

**Extraction Command**:
```bash
git show 82439cc:packages/client-impl/src/agent/tailscale-client.ts
```

---

### V3: Proxmox/LXC Providers
**Commits**: ~15 proxmox-related, ~12 lxc-related
**Purpose**: Proxmox virtualization, LXC container management

| Component | Historical | Current | Gap Status |
|-----------|------------|---------|------------|
| ProxmoxProvider | client-impl | `@mset/provider-proxmox` | [ ] Compare |
| LxcProvider | client-impl | `@mset/provider-lxc` | [ ] Compare |
| EphemeralLxcFactory | client-impl | Current | [ ] Compare |

---

### V4: Container Orchestration (Docker/K8s)
**Commits**: ~6 container-related (docker, k8s, kubernetes)
**Purpose**: Docker, Kubernetes, K3s providers

| Component | Historical | Current | Gap Status |
|-----------|------------|---------|------------|
| DockerProvider | Experiments | `@mset/provider-docker` | [ ] Compare |
| K3sLxcClusterProvider | Current | `@mset/provider-k3s-lxc-cluster` | [ ] Verify |

---

### V5: IaC Integration (Ansible/Terraform)
**Commits**: ~5 ansible, ~5 terraform experiments
**Purpose**: Infrastructure-as-code integration experiments

| Component | Historical | Current | Gap Status |
|-----------|------------|---------|------------|
| AnsibleProvider | Experiments | `@mset/provider-ansible` | [ ] Compare |
| TerraformProvider | Experiments | Limited/experimental | [ ] Assess |

---

### V6: Gist & GitHub Integration
**Commits**: ~12 gist-related
**Purpose**: Gist drop pattern for agent bootstrap

| Component | Historical | Current | Gap Status |
|-----------|------------|---------|------------|
| GistClient | client-impl | `@mset/provider-gist` | [ ] Compare |
| GistDropProvider | Pattern | `@mset/provider-gistdrop` | ✓ Exists |

---

## Tier 3: Testing & Runbooks

### T1: Testing Ethos
**Commits**: ~6 testing-related
**Purpose**: Two-tier testing, composable steps, graceful degradation

| Document | Historical | Current | Gap Status |
|----------|------------|---------|------------|
| `testing-ethos.md` | Deleted | `docs/guides/testing-ethos.md` | ✓ RECOVERED |
| Two-tier testing | Pattern | Documented | ✓ Preserved |
| Composable steps | Pattern | Documented | ✓ Preserved |

---

### T2: Gherkin/Cucumber Paradigm
**Commits**: ~13 gherkin + ~8 cucumber = ~21 commits
**Purpose**: BDD paradigm, feature files, step definitions

| Component | Historical Peak | Current | Gap Status |
|-----------|-----------------|---------|------------|
| Feature files | 17 files, 120+ scenarios | 2 files, 2 scenarios | 🔴 98% MISSING |
| Step definitions | 100+ steps | ~15 steps | 🔴 85% MISSING |
| step-catalog | Existed | Deleted | 🔴 MISSING |
| guards.ts | Existed | Deleted | 🔴 MISSING |

**Gap Document**: `docs/archaeology/gaps/gherkin-implementation-gap.md`

---

### T3: Runbook DSL (@mset/runbook)
**Commits**: ~17 runbook-related
**Purpose**: defineGiven/When/Then, RunbookState, phase transitions

| Component | Historical | Current | Gap Status |
|-----------|------------|---------|------------|
| `defineGiven/When/Then` | Experiments | `@mset/runbook` | ✓ Exists |
| `RunbookState<P>` | Experiments | `@mset/runbook` | ✓ Exists |
| Phase transitions | Pattern | `@mset/runbook` | ✓ Exists |
| Step catalog generation | Script | MISSING | 🔴 GAP |

---

## Tier 4: Agent Orchestration

### A1: Jules API Client
**Commits**: ~3 jules-related + related agent commits
**Purpose**: Google Jules AI agent API integration

| Component | Historical (82439cc) | Current | Gap Status |
|-----------|----------------------|---------|------------|
| JulesClient class | 341 lines | MISSING | 🔴 100% MISSING |
| `listSources()` | Implemented | MISSING | 🔴 GAP |
| `createSession()` | Implemented | MISSING | 🔴 GAP |
| `waitForCompletion()` | Implemented | MISSING | 🔴 GAP |
| `startTask()` | Implemented | MISSING | 🔴 GAP |
| `approvePlan()` | Implemented | MISSING | 🔴 GAP |

**Gap Document**: `docs/archaeology/gaps/a3-agent-foundation-gap.md`

**Extraction Command**:
```bash
git show 82439cc:packages/client-impl/src/agent/jules-client.ts
```

---

### A2: Agent Bootstrap
**Commits**: Part of ~12 agent-related commits
**Purpose**: Ephemeral keys, satchel creation, network join

| Component | Historical | Current | Gap Status |
|-----------|------------|---------|------------|
| agent-bootstrap.ts | client-impl | Documented only | [ ] Compare |
| create-satchel.ts | client-impl | Script exists? | [ ] Verify |
| Ephemeral key flow | Pattern | Documented | [ ] Verify impl |

---

### A3: AgentOrchestrator
**Commits**: Part of agent-related commits
**Purpose**: Full E2E agent workflow (prepare → dispatch → monitor → cleanup)

| Component | Historical (d07d327) | Current | Gap Status |
|-----------|----------------------|---------|------------|
| `prepareTask()` | Implemented | POC only | 🔴 Not battle-tested |
| `dispatchTask()` | Implemented | POC only | 🔴 Not battle-tested |
| `monitorTask()` | Implemented | POC only | 🔴 Not battle-tested |
| `cleanupTask()` | Implemented | POC only | 🔴 Not battle-tested |

**Depends on**: JulesClient (missing), TailscaleAPI (missing)

---

## Tier 5: Fluent API & Client

### C1: Fluent API Evolution
**Commits**: ~34 fluent-related
**Purpose**: ChainBuilder, .use() pattern, fluent composition

| Component | Historical | Current | Gap Status |
|-----------|------------|---------|------------|
| ChainBuilder | client-impl | `@mset/client-fluent` | [ ] Compare |
| `.use()` pattern | Evolved | Current | [ ] Compare |
| Fluent providers | Legacy | Removed | ✓ Intentional |

---

### C2: @mset/client Package
**Purpose**: Final exported client API

| Export | Status |
|--------|--------|
| `mset()` | ✓ Exists |
| `createContext()` | ✓ Exists |
| Provider re-exports | ✓ Via @mset/contrib |

---

## Domain Cross-Reference Index

| Commit | Primary Domain | Secondary Domains |
|--------|----------------|-------------------|
| (To be generated during review) | | |

---

## Review Log

| Date | Domain | Reviewer | Findings |
|------|--------|----------|----------|
| 2026-01-06 | A1-A3 (chrono) | AI | Methodology refined, gaps found |
| 2026-01-06 | T1 (Testing Ethos) | AI | Recovered testing-ethos.md |
| 2026-01-06 | T2 (Gherkin) | AI | 98% implementation missing |
| 2026-01-06 | A1 (Jules) | AI | 100% missing (re-assessed) |
| 2026-01-06 | V2 (Tailscale) | AI | API operations missing |

