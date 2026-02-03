# MSET 01 Client - Feature Inventory

> **Purpose**: Single reference document cataloging all features by domain with interconnections. Use this when planning new features or understanding the system landscape.

---

## Package Overview

| Domain | Packages | Purpose |
|--------|----------|---------|
| **Core** | 11 | Foundation: grants, session, executor, secrets, topology |
| **Services** | 18 | Infrastructure integrations (SSH, Proxmox, Terraform, etc.) |
| **Tooling** | 10 | Middleware, utilities, development tools |
| **Client** | 4 | Consumer-facing APIs and facades |
| **Contrib** | 3 | Service authoring utilities and documentation |

---

## Domain: Core (Foundation)

The primitives that everything builds upon.

### `@mset/grants`
**Purpose**: Type-safe capability tokens for authorization
**Key Features**:
- `capGrant()` - Capability grants
- `secGrant()` - Secret access grants
- `platGrant()` - Platform grants
- `topoGrant()` - Topology grants  
- `stateGrant()` - State/audit grants
- `resourceGrant()` - Resource grants
**Connects To**: session (grant checking), services (require grants)

### `@mset/session`
**Purpose**: Request-scoped execution session with grant tracking
**Key Features**:
- `createSession()` - Create new session
- `Session` - Core interface
- `Observer` - Observation pattern (onFork, onSecretResolve, etc.)
- `DomainExtension` - Pluggable features
- `SecretService` - Lazy secret resolution
**Connects To**: grants (assertion), executor (execution session), audit (observation)

### `@mset/executor`
**Purpose**: Command execution engine with multiple modes
**Key Features**:
- `realExecutor` - Actual execution
- `traceExecutor` - Record operations
- `mockExecutor` - Testing
- `dryRunExecutor` - Preview mode
- `SshKeyManager` - SSH key handling
- `parseResult()` - Result parsing utilities (json, lines, table, success)
- `isSuccess()`, `getLines()` - Standalone result helpers
**Subpaths**: `/real`, `/mock`, `/trace`, `/dryrun`, `/ssh`
**Connects To**: topology (routing), secrets (key resolution), middleware (composition)

### `@mset/secrets`
**Purpose**: Secure credential management
**Key Features**:
- `VaultSecretProvider` - Encrypted vault (secrets.enc.json)
- `EnvSecretProvider` - Environment variables
- `LiteralSecretProvider` - Hardcoded (testing)
- `createSecretChain()` - Priority-based resolution
- Vault encryption/decryption with `.mset.key`
**Connects To**: session (SecretService), grants (SecGrant)

### `@mset/topology`
**Purpose**: Infrastructure as directed graph with dynamic type accumulation
**Key Features**:
- `createTopologyGraph()` - Graph factory
- `graph.addNode()`, `graph.addEdge()` - Define topology
- `graph.findPath()` - BFS pathfinding
- `TopologyGraph` - Graph interface
- **Dynamic Topology State (NEW)**:
  - `TopologyState`, `EmptyTopology` - Type-level topology representation
  - `AddHost`, `AddNode`, `MarkUnavailable` - Type-level transforms
  - `HasHost`, `IsAvailable`, `HasEdge` - Type-level queries
  - `LxcNodeId`, `DockerNodeId` - Node ID template types
- **Debugging Utilities (NEW)**:
  - `formatTopology()` - Human-readable state output
  - `serializeTopology()` - JSON for audit logs
  - `validateTransfer()` - Pre-flight validation with suggestions
- **Provider Contract (NEW)**:
  - `ITopologyProvider` - Interface for topology-emitting providers
  - `TopologyEmission`, `TopologyTransform` - Primitives
  - `addHostTransform()`, `addNodeTransform()` - Transform factories
- **Error Types (NEW)**:
  - `DirectSSH_NotAvailable` - Descriptive type for compile errors
  - `Host_Unknown`, `Host_Unavailable` - Status error types
**Connects To**: executor (routing), middleware-topology (automatic routing), client-fluent (type accumulation), contrib (service contract)

### `@mset/audit`
**Purpose**: Observability and audit trails
**Key Features**:
- `AuditCollector` - Collect audit events
- `globalAudit()` - Global audit instance
- `AuditVisitor` - Context visitor for auditing
- `captureEvidence()` - StateGrant evidence capture
**Connects To**: session (visitor), pipeline (state tracking)

### `@mset/pipeline`
**Purpose**: Compile-time state dependency tracking
**Key Features**:
- `AuditedPipeline` - State-aware pipeline
- `createPipeline()` - Pipeline factory
- `PipelineExtension` - Context extension
- StateGrant interoperability
**Connects To**: audit (evidence), grants (StateGrant)

### `@mset/policy`
**Purpose**: Policy-based authorization rules
**Key Features**:
- Policy definitions
- Rule evaluation
**Connects To**: grants, session

### `@mset/provider-core`
**Purpose**: Base utilities for provider implementations
**Key Features**:
- `localExec()` - Local command execution
- `execCommand()` - Command utilities
**Connects To**: services (base functionality)

### `@mset/core`
**Purpose**: Shared types and utilities

### `@mset/types`
**Purpose**: Extensible type definitions with module augmentation
**Key Features**:
- `NodeTypes` - Augmentable registry of node types
- `ConnectionMethods` - Augmentable registry of connection methods
- `AuditEvents` - Augmentable registry of audit events
- `GrantTypes` - Augmentable registry of grant types
- `ExecutionModes` - Augmentable registry of execution modes
- `StateRegistry` - Provider-augmented state keys
**Extensibility**: Services use TypeScript module augmentation to add new types without modifying core:
```typescript
declare module '@mset/types' {
    interface NodeTypes {
        'aws-lambda': { functionName: string };
    }
}
```
**Connects To**: All packages (shared type definitions)

---

## Domain: Providers (Infrastructure Integrations)

Each provider enables interaction with a specific infrastructure component.

### Shell & SSH
| Package | Purpose | Key Features |
|---------|---------|--------------|
| `@mset/provider-ssh` | Remote command execution | SSH connections, key management, fork |
| `@mset/provider-shell` | Local shell commands | Bash/sh execution |
| `@mset/provider-interactive` | Interactive sessions | Expect-like scripting |

### Proxmox
| Package | Purpose | Key Features |
|---------|---------|--------------|
| `@mset/provider-proxmox` | Proxmox VE integration | API, LXC (`pct exec`), VM management, `templates.list/ensure/available`, `containers.getConfig/start/stop/exists`, `pct.create/destroy/resize/set` |

### Container Orchestration
| Package | Purpose | Key Features |
|---------|---------|--------------|
| `@mset/provider-docker-compose` | Docker Compose | Stack management |
| `@mset/provider-kubernetes` | Kubernetes | kubectl operations |

### Configuration Management
| Package | Purpose | Key Features |
|---------|---------|--------------|
| `@mset/provider-ansible` | Ansible playbooks | Playbook execution |
| `@mset/provider-terraform` | Terraform IaC | Plan, apply, destroy |
| `@mset/provider-caddy` | Caddy web server | Config management |

### Networking
| Package | Purpose | Key Features |
|---------|---------|--------------|
| `@mset/provider-tailscale` | Tailscale VPN | Network management |

### Data & Files
| Package | Purpose | Key Features |
|---------|---------|--------------|
| `@mset/provider-fs` | File system | Read, write, copy |
| `@mset/provider-json` | JSON manipulation | Parse, query, transform |
| `@mset/provider-gist` | GitHub Gists | CRUD operations |

### AI & Agents
| Package | Purpose | Key Features |
|---------|---------|--------------|
| `@mset/provider-claude` | Claude AI | API integration |

### Package Management
| Package | Purpose | Key Features |
|---------|---------|--------------|
| `@mset/provider-apt` | APT packages | Install, update, remove |

### Utilities
| Package | Purpose | Key Features |
|---------|---------|--------------|
| `@mset/provider-satchel` | Session-scoped secrets | Temporary storage |
| `@mset/provider-registry` | Service discovery | Registration, lookup |
| `@mset/provider-community-scripts` | Community scripts | Proxmox helper scripts |

---

## Domain: Tooling (Middleware & Utilities)

Development tools and middleware layers.

### Middleware
| Package | Purpose | Key Features |
|---------|---------|--------------|
| `@mset/middleware-topology` | Auto-route via graph | `withTopology()` wrapper |
| `@mset/middleware-errors` | Error enrichment | `withErrorEnrichment()`, 14 patterns, `ERROR_PATTERNS` constant |
| `@mset/prod-guard` | Production safety | Block dangerous commands |

### Development Tools
| Package | Purpose | Key Features |
|---------|---------|--------------|
| `@mset/agent-errors` | Rich error diagnostics | `AgentDiagnosticError` |
| `@mset/extension-registry` | Extension discovery | `registerExtension()`, `listExtensions()` |
| `@mset/spawn` | Session forking | `forkWith()`, `ForkBuilder` |
| `@mset/preflight` | Pre-execution validation | Chain validation |
| `@mset/ccm` | Configuration management | Config utilities |
| `@mset/antigravity-deployment` | Deployment utilities | Antigravity-specific |
| `@mset/scripts` | Build scripts | Development tooling |

---

## Domain: Client (Consumer APIs)

User-facing packages for different use cases.

### `@mset/client`
**Purpose**: Single-import consumer package ("batteries included")
**Key Features**:
- `setupDefaults()` - Opt-in services
- Re-exports all common functionality
- Entry point for 90% of use cases
**Connects To**: Everything (facade)

### `@mset/client-fluent`
**Purpose**: Scripting-like DX with async chaining
**Key Features**:
- `mset()` - Entry point
- `.vault()` - Load secrets
- `.ssh()`, `.pct()`, `.docker()` - Chain operations
- `.exec()` - Execute command
- `.execStream()` - Streaming output
- `.execScript()` - Multi-line script execution
- `.writeFile()` - Remote file creation (base64)
- `.readFile()` - Remote file reading (base64)
- `.waitFor()` - Condition polling with timeout
- `.session()` - Persistent cwd/env across commands
- `.logs()` - Remote log retrieval (journalctl/dmesg)
- `.diagnosticSnapshot()` - Capture system state (8 categories)
- `.getHistory()` - Access trace records for debugging
- `.hasCommands()` - Check utility availability
- `.rebootAndWait()` - Reboot with auto-reconnect
- `.service()` - Systemctl helper (status/restart/stop/start/logs)
- Timing info in results (startedAt, endedAt, durationMs)
- Proxied Thenable pattern
**Connects To**: executor, secrets, topology (internally)

### `@mset/client-core`
**Purpose**: Minimal core client

### `@mset/runbook`
**Purpose**: Runbook execution engine
**Key Features**:
- Step-based workflows
- Conditional execution
- Rollback support

---

## Domain: Contrib (Provider Authoring)

Utilities for extending the system.

### `@mset/contrib`
**Purpose**: Single import for service authors
**Key Features**:
- `defineService()` - Service factory
- `ServiceBuilder` - Fluent builder
- `authorize()`, `authorizeMock()` - Authorization helpers
- Re-exports grants, types, utilities
**Connects To**: All service implementations

---

## Feature Interconnections

```
┌─────────────────────────────────────────────────────────────────┐
│                        @mset/client                              │
│                    (Consumer Facade)                             │
└────────────────────────────┬────────────────────────────────────┘
                             │
          ┌──────────────────┼──────────────────┐
          ▼                  ▼                  ▼
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│ @mset/client-   │ │ @mset/executor  │ │ @mset/topology  │
│ fluent          │ │                 │ │                 │
│                 │ │ real/mock/trace │ │ Graph routing   │
└────────┬────────┘ └────────┬────────┘ └────────┬────────┘
         │                   │                   │
         │          ┌────────┼────────┐          │
         │          ▼        ▼        ▼          │
         │   ┌────────┐ ┌────────┐ ┌────────┐    │
         │   │middleware│middleware│ middleware│   │
         │   │-errors  ││-topology│ │prod-guard│   │
         │   └────────┘ └────────┘ └────────┘    │
         │                   │                   │
         └───────────────────┼───────────────────┘
                             │
                    ┌────────┴────────┐
                    ▼                 ▼
           ┌─────────────┐    ┌─────────────┐
           │ @mset/grants│    │@mset/secrets│
           │             │    │             │
           │ SecGrant    │    │ Vault       │
           │ CapGrant    │    │ Env         │
           └──────┬──────┘    └──────┬──────┘
                  │                  │
                  └────────┬─────────┘
                           ▼
                  ┌─────────────────┐
                  │  @mset/session  │
                  │                 │
                  │ Grant checking  │
                  │ Secret resolve  │
                  │ Visitor pattern │
                  └────────┬────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │  @mset/audit    │
                  │                 │
                  │ AuditCollector  │
                  │ Evidence capture│
                  └─────────────────┘
```

---

## Feature Status Legend

| Status | Meaning |
|--------|---------|
| ✅ | Implemented and documented |
| 🚧 | Work in progress |
| 📋 | Planned |
| 💡 | Proposed |

---

## Core Architectural Principles

> **Established 2026-01-05** from Antigravity Zero-to-One case study analysis. See [`right-tool-for-the-job-analysis.md`](./research/right-tool-for-the-job-analysis.md) for full details.

### 🚨 Principle 1: No Silent Failures (Non-Negotiable)

**Silent failures are categorically unacceptable.** Every command failure MUST surface with:
1. Clear indication that failure occurred (never exit 0 with empty output when command failed)
2. Actionable diagnostics explaining what went wrong
3. Suggestions for resolution when patterns are detectable

**Required metadata in execution results:**
- `failureType?: 'timeout' | 'auth' | 'connection' | 'command' | 'unknown'`
- `wasTimeout: boolean`
- `suggestions?: string[]` — when failure detected

### 🎯 Principle 2: Error-as-Guidance

**Every detectable error pattern is an opportunity to teach the right approach.**

| Detected Pattern | Suggested Action |
|------------------|------------------|
| SSH timeout during large transfer | Recommend `RsyncService` |
| SSH timeout during long command | Recommend `AnsibleService` with async |
| `pct exec` background killed | Recommend SSH to container or systemd |
| curl not found | Recommend `session.ensureCommands(['curl'])` |

### 🏗️ Principle 3: Orchestrate, Don't Reinvent

**The 01 client's value is type-safe orchestration of industry tools, not replacement.**

| For This Task | Use This Tool | 01 Client's Role |
|---------------|---------------|------------------|
| Large file transfer | rsync | Wrap via `RsyncService` |
| Long-running async | Ansible | Wrap via `AnsibleService` |
| Infrastructure provisioning | Terraform | Wrap via `TerraformService` |
| Short commands | SSH | ✅ Direct execution (our strength) |

---

## Recently Implemented (From Case Studies)

Features implemented during implementation journey case studies:

### From StateGrant Auditing Journey
| Feature | Status | Description |
|---------|--------|-------------|
| `@mset/pipeline` | ✅ | Compile-time state dependency tracking |
| `AuditedPipeline<A>` | ✅ | Phantom-type state tracking |
| `PipelineExtension` | ✅ | Auto-capture via Observer |
| `StateRegistry` | ✅ | Type-safe state key declarations |
| Service StateRegistry augmentation | ✅ | 6 services with StateRegistry keys |

### From Educational Telemetry Journey
| Feature | Status | Description |
|---------|--------|-------------|
| `@mset/middleware-errors` | ✅ | Error boundary middleware with pattern-based enrichment |
| `withErrorEnrichment()` | ✅ | Centralizes error enrichment for all executor errors |
| SSH key not found suggestions | ✅ | Lists available vault keys when lookup fails |
| Agent-friendly error messages | ✅ | Rich diagnostics with `AgentDiagnosticError` |

### From execStream Remediation Journey
| Feature | Status | Description |
|---------|--------|-------------|
| `IStreamingExecutor` | ✅ | Interface for streaming command execution |
| `RealStreamingExecutor` | ✅ | Implementation with spawn-based streaming |
| `provider-shell.execStream()` | ✅ | Local shell streaming |
| `provider-ssh.execStream()` | ✅ | SSH streaming with callbacks |
| `provider-proxmox.pctExecStream()` | ✅ | LXC streaming via `pct exec` |
| `mset().execStream()` | ✅ | Fluent API streaming |
| Pre-commit cross-cutting guardrail | ✅ | Warns when modifying multiple core packages |

### From K3s Homelab Journey
| Feature | Status | Description |
|---------|--------|-------------|
| PTY support (`pty` option) | ✅ | `ssh -t -t` for interactive scripts |
| `execScript()` | ✅ | Base64-encoded script transmission for safe multi-hop |
| Enhanced vault error messages | ✅ | Shows vault path, key count, sample keys |
| ProxyCommand for SSH+LXC | ✅ | Multi-hop chains with LXC steps |
| `@mset/provider-community-scripts` | 🚧 | Script-specific whiptail shim approach (architecture ready) |
| Title-based whiptail prompt matchers | ✅ | Future-proof pattern matching for script automation |
| Dual-SHA validation | ✅ | Script + build.func SHA verification for upstream changes |
| `ensureTemplate()` | ✅ | Template downloading before container creation |
| Terraform infrastructure (`infra/`) | ✅ | K3s-ready LXC Terraform module with `lxc.mount.auto` config |
| Pre-commit cross-cutting guardrail | ✅ | Warns when modifying multiple core packages (`.husky/pre-commit`) |

### From Network Topology Type Safety Journey
| Feature | Status | Description |
|---------|--------|-------------|
| `TopologyState`, `EmptyTopology` | ✅ | Type-level topology representation |
| `AddHost`, `AddNode`, `MarkUnavailable` | ✅ | Type-level state transforms |
| `TypedSshChain`, `TypedLxcChain`, `TypedDockerChain` | ✅ | Type-accumulating chain interfaces |
| `formatTopology()` | ✅ | Human-readable topology debug output |
| `serializeTopology()` | ✅ | JSON serialization for audit logs |
| `validateTransfer()` | ✅ | Pre-flight validation with suggestions |
| `ITopologyProvider` | ✅ | Provider contract for topology emission |
| `DirectSSH_NotAvailable`, `Host_Unknown` | ✅ | Descriptive error types for better TS errors |
| 12 type-level tests | ✅ | Validates topology accumulation |
| Runtime topology tracking | ✅ | FluentChainBuilder tracks topology through ssh/pct/docker |
| `getRuntimeTopology()` | ✅ | Access accumulated topology state at any point |
| `inspectTopology()` | ✅ | Formatted debug output for console logging |
| Proxmox `pct.create` topology | ✅ | Returns topologyEmission with nodeId/platform/parent |
| Terraform `getTopologyFromState()` | ✅ | Parses state to extract topology (proxmox, AWS, GCP, Azure) |

### Infrastructure Assets Created
| Asset | Location | Purpose |
|-------|----------|---------|
| Terraform K3s-LXC module | `infra/k3s-lxc/` | LXC with `proc:rw sys:rw` for K3s |
| Example scripts (150+) | `examples/k3s-*.ts`, `examples/debug-*.ts` | Deployment, debugging, verification |
| Network diagnostics | `examples/network-*.ts` | Stability testing, deep NIC diagnosis |
| Integration test harness | `examples/test-community-scripts-integration.ts` | End-to-end provider validation |

### DX Friction Catalog (From Case Study)
| ID | Friction | Severity | Status |
|----|----------|----------|--------|
| DX-001 | provider-community-scripts had no source | 🔴 | ✅ Fixed |
| DX-002 | Multi-hop streaming not supported in fluent API | 🟡 | Documented |
| DX-004 | defineProvider can't require multiple grant types | 🔴 | ⚠️ Workaround |
| DX-006 | Community scripts require TTY | 🔴 | ✅ PATH shim |
| DX-007 | No SSH PTY allocation | 🔴 | ✅ Added `pty` option |
| DX-008 | SSH command escaping/newlines unhandled | 🔴 | ✅ `execScript()` |
| DX-009 | Double quotes in base64 cause shell expansion | 🔴 | ✅ Single quotes |
| DX-010 | Generic whiptail shim fails on complex wizards | 🟡 | 📋 Script-specific mapping |
| DX-011 | No service abstraction for community scripts | 🔴 | 📋 Design ready |

---

## Roadmap Items

### 🔴 P0: Eliminate Silent Failures (IMMEDIATE)

| Item | Description | Status |
|------|-------------|--------|
| **Fix `.pct()` exit 255** | Fluent method broken in multi-hop | 📋 Debugging required |
| **Timeout detection** | Distinguish timeout from auth/command failure | 📋 Planned |
| **Add `failureType` to results** | `'timeout' \| 'auth' \| 'connection' \| 'command'` | 📋 Planned |
| **Timeout configuration** | `exec(cmd, { timeout: 600000 })` | 📋 Planned |
| **Error-as-guidance patterns** | Suggest right service when detecting failure patterns | 📋 Planned |

### 🟡 P1: Tool Integration (SHORT-TERM)

| Item | Description | Status |
|------|-------------|--------|
| **RsyncService** | Large file transfer with resume, delta, progress | 📋 Planned |
| **Enhanced AnsibleService** | async/poll support for long-running tasks | 📋 Planned |
| **SSH2 foundation** | Evaluate ssh2 package for timeout, SFTP, PTY | 💡 Research |

### 🟢 P2: DX Improvements (MEDIUM-TERM)

| Item | Description | Status |
|------|-------------|--------|
| Screen/tmux session mode | Persistent sessions for long operations | 💡 Proposed |
| Multi-hop Streaming | Streaming through SSH/LXC chains | 📋 Planned |
| CommunityScriptService | Per-script prompt manifests | 📋 Design ready |
| Multi-Grant Service Support | `defineService().requires()` for mixed types | 💡 Proposed |

### On Hold
- **Batteries-Included Experience** - Auto-resolution, lazy grants (see `batteries-included-experience.md`)

### Recently Completed (2026-01-03 through 2026-01-05)
| Feature | Status | Description |
|---------|--------|-------------|
| `writeFile()`, `readFile()` | ✅ | Remote file I/O via base64 |
| `waitFor()` | ✅ | Condition polling with timeout |
| `session()` | ✅ | Persistent cwd/env across exec calls |
| `logs()`, `diagnosticSnapshot()` | ✅ | System diagnostics |
| `hasCommands()` | ✅ | Utility detection |
| `rebootAndWait()` | ✅ | Reboot with auto-reconnect |
| `service().status/restart` | ✅ | Systemctl helper |
| `pct.create/destroy/resize` | ✅ | Proxmox LXC operations |
| 24 error patterns | ✅ | SSH/K3s/Proxmox diagnostics |

### Architecture Gaps Identified (From Case Studies)
| Gap | Classification | Resolution |
|-----|----------------|------------|
| **`.pct()` exit 255** | Fix Needed | Debug root cause |
| **SSH timeout not configurable** | Fix Needed | Add to ExecOptions |
| **Large file transfer** | Wrong Tool | Use rsync |
| **Long-running commands** | Wrong Tool | Use Ansible async |
| **Cross-host relay** | Wrong Tool | Use rsync over ProxyJump |
| **Silent failures** | Fix Needed | Detection + surfacing |
| **Multi-Grant Services** | Fix Needed | Extend `defineService()` |

---

## Quick Reference: Package by Use Case

| Use Case | Package(s) |
|----------|------------|
| **Just run something** | `@mset/client`, `@mset/client-fluent` |
| **Manage secrets** | `@mset/secrets` |
| **Build a service** | `@mset/contrib` |
| **Multi-hop SSH** | `@mset/topology`, `@mset/middleware-topology` |
| **Error diagnostics** | `@mset/middleware-errors`, `@mset/agent-errors` |
| **Audit/compliance** | `@mset/audit`, `@mset/pipeline` |
| **Testing** | `@mset/executor/mock`, `authorizeMock()` |
| **Streaming execution** | `@mset/executor`, `mset().execStream()` |
| **Safe script transmission** | `mset().execScript()` |
| **Result parsing** | `parseResult()`, `isSuccess()`, `getLines()` |
| **K3s on LXC** | `infra/k3s-lxc/`, `examples/k3s-*.ts` |
| **Community script automation** | `@mset/provider-community-scripts` |
| **File I/O** | `mset().writeFile()`, `mset().readFile()` |
| **Condition polling** | `mset().waitFor()` |
| **Session persistence** | `mset().session()` |
| **Extending types** | `@mset/types` (module augmentation) |

---

## Related Documentation

| Document | Purpose |
|----------|---------|
| [`right-tool-for-the-job-analysis.md`](./research/right-tool-for-the-job-analysis.md) | **Core principles**: No Silent Failures, Error-as-Guidance, Orchestrate Don't Reinvent |
| [`gap-analysis-agent-developer-experience.md`](./research/gap-analysis-agent-developer-experience.md) | 42 improvement opportunities identified |
| [`case-study-antigravity-zero-to-one.md`](../packages/contrib/contrib/docs/case-study-antigravity-zero-to-one.md) | Antigravity deployment friction catalog |
| [`implementation-journey-k3s-homelab.md`](../packages/contrib/contrib/docs/implementation-journey-k3s-homelab.md) | 3000+ line K3s deployment case study |
| [`implementation-journey-stategrant-auditing.md`](../packages/contrib/contrib/docs/implementation-journey-stategrant-auditing.md) | StateGrant Auditing implementation |
| [`implementation-journey-execstream.md`](../packages/contrib/contrib/docs/implementation-journey-execstream.md) | Streaming execution remediation |
| [`batteries-included-experience.md`](../packages/contrib/contrib/docs/batteries-included-experience.md) | Vision for auto-resolution and lazy grants |
| [`known-issues.md`](./troubleshooting/known-issues.md) | Quick reference for common errors and solutions |

---

*Last Updated: 2026-01-05*
