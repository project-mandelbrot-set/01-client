# Semantic Labeling Categories for MSET Archaeology

> **Purpose**: Comprehensive tagging taxonomy for distributed agent fleet archaeology.
> Each commit receives 3-5 tags for semantic labeling.

---

## Quick Reference: All Tags (90 total)

| Group | Count | Tags |
|-------|-------|------|
| Foundation | 7 | philosophy, documentation, contracts-interfaces, developer-experience, progressive-enhancement, type-state-pattern, research-documents |
| Security | 7 | authorization, authentication, secrets-management, audit-compliance, safety-rails, tenancy-isolation, grant-introspection |
| Execution | 8 | execution-engine, concurrency-streaming, middleware-pipeline, topology-routing, state-management, handler-registry, chain-steps, ssh-key-manager |
| Observability | 5 | logging, observability, error-handling, diagnostics-debugging, timeout-detection |
| Networking | 5 | ssh-transport, vpn-mesh, network-security, multi-hop-execution, pty-interactive |
| Providers | 26 | (see Group 6 below) |
| Testing | 7 | bdd-dsl, test-infrastructure, integration-testing, unit-testing, step-definitions, phase-model, testing-ethos |
| Agent | 6 | agent-bootstrap, jules-api, agent-orchestrator, satchel-pattern, gist-drop, agent-tailscale-api |
| Fluent/Client | 5 | fluent-api, context-spawning, extension-system, client-exports, chain-builder-evolution |
| Engineering | 8 | refactoring, build-release, dependencies, legacy-removal, checkpoint-commit, monorepo-structure, package-extraction, deprecation |
| Cross-Cutting | 6 | breaking-change, pit-violation-fix, case-study, session-handoff, schema-migration, documentation-migration |

---

## Group 1: Core Foundation & Philosophy

| Tag | Description |
|-----|-------------|
| `philosophy` | Pit of Success, design ethos, architectural manifestos |
| `documentation` | User-facing guides, API docs, READMEs |
| `contracts-interfaces` | Core TypeScript interfaces (`IContext`, `INodeBuilder`, `IExecutor`) |
| `developer-experience` | Fluent API, IntelliSense, error messages, discoverability |
| `progressive-enhancement` | Graceful degradation, capability-based upgrades |
| `type-state-pattern` | Branded types, compile-time safety, "make invalid states unrepresentable" |
| `research-documents` | Architectural decision records, migration plans, retrospectives |

---

## Group 2: Security, Governance & Grants

| Tag | Description |
|-----|-------------|
| `authorization` | Grants system (`CapGrant`, `SecGrant`, `PlatGrant`, `TopoGrant`, `StateGrant`, `NetGrant`) |
| `authentication` | SSH key exchanges, identity verification, OAuth flows |
| `secrets-management` | Vaults, Satchels, encryption, VaultCrypto, secret resolution chain |
| `audit-compliance` | Audit trail, state propagation tracking, StateRegistry, pipeline auditing |
| `safety-rails` | ProductionGuardExecutor, SAFE_COMMAND_PATTERNS, confirmation prompts |
| `tenancy-isolation` | Prod/Dev separation, context isolation, environment guards |
| `grant-introspection` | `isCapGrant`, `getTopologyPath`, grant validation helpers |

---

## Group 3: Execution & Orchestration

| Tag | Description |
|-----|-------------|
| `execution-engine` | Executor classes, command dispatching, `realExecutor`, `traceExecutor` |
| `concurrency-streaming` | Async flows, streaming stdout/stderr, `IStreamingExecutor` |
| `middleware-pipeline` | Composition (`.use()`, `pipeMiddleware`), interceptors, hooks |
| `topology-routing` | Graph pathfinding, jump hosts, reachability, `TopologyExecutor` |
| `state-management` | Context object, StateRegistry, branded state types |
| `handler-registry` | Extensible handlers (`SshExecutionHandler`, `LxcExecutionHandler`, etc.) |
| `chain-steps` | `SshStep`, `LxcStep`, `DockerStep`, multi-hop command chains |
| `ssh-key-manager` | Temp key files, ProxyCommand, cleanup, permission management |

---

## Group 4: Observability & Reliability

| Tag | Description |
|-----|-------------|
| `logging` | Structured logging, log levels, sink targets |
| `observability` | Telemetry, metrics, `TraceExecutor`, visibility internals |
| `error-handling` | Exception management, retry logic, result parsing (`parseResult`, `isSuccess`) |
| `diagnostics-debugging` | Dry-run, mock mode, verbose flags, `describe()` methods |
| `timeout-detection` | Failure classification, connection timeouts, command timeouts |

---

## Group 5: Networking & Connectivity

| Tag | Description |
|-----|-------------|
| `ssh-transport` | SSH mechanics, transport layers, connection pooling, `execScript()` |
| `vpn-mesh` | Tailscale integrations, mesh networking, ephemeral auth keys |
| `network-security` | Firewall rules, port scanning, `NetGrant`, network requirements |
| `multi-hop-execution` | Jump host chaining, ProxyCommand, 2-hop SSH |
| `pty-interactive` | PTY support, interactive scripts, expect-like patterns |

---

## Group 6: Provider Ecosystem (26 Specific Domains)

### Infrastructure Providers

| Tag | Package | Description |
|-----|---------|-------------|
| `provider-proxmox` | @mset/provider-proxmox | Proxmox VE API, VM lifecycle, node management |
| `provider-docker-compose` | @mset/provider-docker-compose | Docker Compose orchestration |
| `provider-kubernetes` | @mset/provider-kubernetes | K8s API, manifests, kubectl |
| `provider-k3s-lxc-cluster` | @mset/provider-k3s-lxc-cluster | K3s on LXC containers |
| `provider-helm` | @mset/provider-helm | Helm chart management |
| `provider-sealed-secrets` | @mset/provider-sealed-secrets | Sealed Secrets for K8s |

### IaC Providers

| Tag | Package | Description |
|-----|---------|-------------|
| `provider-ansible` | @mset/provider-ansible | Ansible playbook execution |
| `provider-terraform` | @mset/provider-terraform | Terraform plan/apply |
| `provider-community-scripts` | @mset/provider-community-scripts | Community LXC scripts |

### Connectivity Providers

| Tag | Package | Description |
|-----|---------|-------------|
| `provider-ssh` | @mset/provider-ssh | SSH connections, multi-hop |
| `provider-tailscale` | @mset/provider-tailscale | Tailscale VPN mesh |

### Utility Providers

| Tag | Package | Description |
|-----|---------|-------------|
| `provider-fs` | @mset/provider-fs | Filesystem operations |
| `provider-shell` | @mset/provider-shell | Shell command execution |
| `provider-system` | @mset/provider-system | Host system info, services |
| `provider-apt` | @mset/provider-apt | APT package management |
| `provider-json` | @mset/provider-json | JSON parsing utilities |
| `provider-interactive` | @mset/provider-interactive | Interactive prompts |
| `provider-long-running` | @mset/provider-long-running | Background processes |
| `provider-diagnostics` | @mset/provider-diagnostics | System diagnostics |
| `provider-network-diagnostics` | @mset/provider-network-diagnostics | Network diagnostics |

### Agent & Secrets Providers

| Tag | Package | Description |
|-----|---------|-------------|
| `provider-satchel` | @mset/provider-satchel | Encrypted secret containers |
| `provider-gist` | @mset/provider-gist | GitHub Gist operations |
| `provider-gistdrop` | @mset/provider-gistdrop | One-liner bootstrap via Gist |
| `provider-claude` | @mset/provider-claude | Claude AI integration |

### Web & Registry Providers

| Tag | Package | Description |
|-----|---------|-------------|
| `provider-caddy` | @mset/provider-caddy | Caddy web server |
| `provider-registry` | @mset/provider-registry | Provider registry management |

### Cross-Provider Pattern Tags

| Tag | Description |
|-----|-------------|
| `define-provider-pattern` | `defineProvider()`, `.requires()`, `.withMock()`, `.withReal()`, `.build()` |
| `provider-migration` | Provider factory evolution, modular ecosystem patterns |
| `mock-real-switching` | Mock API implementations, test fixtures, `configureMock()` |

---

## Group 7: Testing, QA & BDD

| Tag | Description |
|-----|-------------|
| `bdd-dsl` | Gherkin/Cucumber syntax, `defineGiven/When/Then`, Runbook DSL |
| `test-infrastructure` | Test harness, mocks, fakes, `MockExecutor` |
| `integration-testing` | E2E verification, provider workflows |
| `unit-testing` | Low-level logic verification |
| `step-definitions` | Feature files, scenarios, step catalog |
| `phase-model` | `RunbookState<P>`, branded phases, state machine testing |
| `testing-ethos` | Two-tier testing, composable steps, graceful degradation philosophy |

---

## Group 8: Agent Orchestration

| Tag | Description |
|-----|-------------|
| `agent-bootstrap` | Agent onboarding, Gist Drop pattern, ephemeral infrastructure |
| `jules-api` | JulesClient, session management, AI agent integration |
| `agent-orchestrator` | Task lifecycle (prepare → dispatch → monitor → cleanup) |
| `satchel-pattern` | Encrypted secret containers, defense-in-depth, ephemeral delivery |
| `gist-drop` | One-liner bootstrap, encrypted payloads via GitHub Gist |
| `agent-tailscale-api` | API-level auth key management (vs CLI-level) |

---

## Group 9: Fluent API & Client

| Tag | Description |
|-----|-------------|
| `fluent-api` | ChainBuilder, method chaining, `.ssh()`, `.lxc()`, `.docker()` |
| `context-spawning` | `@mset/spawn`, cast-free context creation, type-safe context new |
| `extension-system` | `IContextExtension`, pluggable features, Visitor pattern |
| `client-exports` | `mset()` entry point, `@mset/contrib` facade, public API surface |
| `chain-builder-evolution` | NodeBuilder → FluentChainBuilder, builder pattern evolution |

---

## Group 10: Software Engineering & Maintenance

| Tag | Description |
|-----|-------------|
| `refactoring` | Code cleanup, file moves, debt reduction |
| `build-release` | CI pipelines, package publishing, versioning, monorepo tooling |
| `dependencies` | 3rd party library upgrades, package.json management |
| `legacy-removal` | Deleting old code, research docs cleanup, old provider removal |
| `checkpoint-commit` | Pre-migration snapshots, architecture state captures |
| `monorepo-structure` | `packages/core/`, `packages/providers/`, workspaces |
| `package-extraction` | Splitting monolithic code into focused packages |
| `deprecation` | Marking features as deprecated, migration warnings |

---

## Cross-Cutting Concerns

| Tag | Description |
|-----|-------------|
| `breaking-change` | Commits that alter public API or require consumer migration |
| `pit-violation-fix` | Fixes for "footgun" patterns, making dangerous things harder |
| `case-study` | Implementation journey documentation, friction capture |
| `session-handoff` | Context jumpstart docs, session continuity between agents |
| `schema-migration` | Database/storage format changes, vault format evolution |
| `documentation-migration` | Moving docs between locations, archive cleanup |

---

## Usage Examples

```
commit abc1234: feat(executor): add PTY support for interactive scripts
Tags: [execution-engine, pty-interactive, developer-experience, provider-ssh]
```

```
commit def5678: feat: Add SatchelSecretProvider to bridge encrypted satchels
Tags: [secrets-management, satchel-pattern, provider-satchel, define-provider-pattern]
```

```
commit 789abcd: feat(provider-proxmox): add LXC container lifecycle
Tags: [provider-proxmox, containerization, virtualization, integration-testing]
```

---

## Agent Distribution Strategy

For distributed review, assign agents by **group**:

| Agent | Groups | Tag Prefixes |
|-------|--------|--------------|
| Foundation Agent | 1, 2 | philosophy, authorization, secrets |
| Execution Agent | 3, 4 | execution, concurrency, logging |
| Network Agent | 5 | ssh, vpn, network |
| Provider Agent(s) | 6 | provider-* (may need sub-division) |
| Testing Agent | 7 | bdd, test, step |
| Agent Agent | 8 | agent, jules, satchel |
| Client Agent | 9 | fluent, context, extension |
| Maintenance Agent | 10 | refactoring, build, legacy |

---

## Version History

| Date | Version | Changes |
|------|---------|---------|
| 2026-01-06 | 1.0 | Initial 70 categories |
| 2026-01-06 | 2.0 | Added 26 provider-specific tags, cross-cutting concerns |
