# File Inventory: 01 Client Codebase Assessment

> Comprehensive file inventory for unified type system migration planning.
> Total relevant files: **297**

---

## Quick Stats

| Category | Count | Priority |
|----------|-------|----------|
| Core Contracts | 3 | 🔴 Critical |
| Core Implementation | 5 | 🔴 Critical |
| Provider Definitions | 56 | 🟡 High |
| Step Definitions | 22 | 🟡 High |
| Builder/Factory | 15 | 🟡 High |
| Feature Files | 40 | 🟢 Medium |
| Tests | 22 | 🟢 Medium |
| Utilities | 25 | 🟢 Medium |
| Scripts | 12 | ⚪ Low |
| Documentation | 15 | ⚪ Low |
| Configuration | 5 | ⚪ Low |

---

## Legend

- [ ] Not reviewed
- [~] In progress 
- [x] Reviewed and assessed
- 🔴 Critical path for unified types
- 🟡 Requires migration
- 🟢 May need updates
- ⚪ Probably unchanged

---

# Part 1: Core Type System (Critical Path)

## Contracts (`src/contracts/`)
These define the core type abstractions and MUST be migrated first.

- [ ] 🔴 `capabilities.ts` - Capability, SecretKey, Platform types, HasCapabilityNew
- [ ] 🔴 `node.ts` - INode<C, S, P> interface
- [ ] 🔴 `provider.ts` - IProvider interface with 4 type params

## Core Implementation (`src/core/`)

- [ ] 🔴 `node-impl.ts` - NodeImpl class implementing INode

## Factory (`src/factory/`)

- [ ] 🔴 `provider-factory.ts` - defineConfigurableProvider, AuthorizedNode
- [ ] 🟡 `index.ts` - Re-exports

---

# Part 2: Providers

## Provider Structure (per provider)
Each provider has 6-8 files that will need migration:
- `types.ts` - Interface definitions
- `provider.ts` - Provider factory using defineConfigurableProvider
- `impl-real.ts` - Real implementation
- `impl-mock.ts` - Mock implementation  
- `mock-strategy.ts` - Configurable mock behavior
- `index.ts` - Re-exports
- `steps/` - Optional Gherkin step definitions

### Ansible (`src/providers/ansible/`)
- [ ] 🟡 `types.ts`
- [ ] 🟡 `provider.ts`
- [ ] 🟡 `impl-real.ts`
- [ ] 🟡 `impl-mock.ts`
- [ ] 🟢 `mock-strategy.ts`
- [ ] ⚪ `index.ts`
- [ ] 🟢 `steps/index.ts`
- [ ] 🟢 `steps/mutating/playbook.steps.ts`

### Apt (`src/providers/apt/`)
- [ ] 🟡 `types.ts`
- [ ] 🟡 `provider.ts`
- [ ] 🟡 `impl-real.ts`
- [ ] 🟡 `impl-mock.ts`
- [ ] 🟢 `mock-strategy.ts`
- [ ] ⚪ `index.ts`
- [ ] 🟢 `steps/index.ts`
- [ ] 🟢 `steps/mutating/packages.steps.ts`

### Docker Compose (`src/providers/docker-compose/`)
- [ ] 🟡 `types.ts`
- [ ] 🟡 `provider.ts`
- [ ] 🟡 `impl-real.ts`
- [ ] 🟡 `impl-mock.ts`
- [ ] 🟢 `mock-strategy.ts`
- [ ] ⚪ `index.ts`
- [ ] 🟢 `steps/index.ts`
- [ ] 🟢 `steps/mutating/stack.steps.ts`

### Gist (`src/providers/gist/`)
- [ ] 🟡 `types.ts`
- [ ] 🟡 `provider.ts`
- [ ] 🟡 `impl-real.ts`
- [ ] 🟡 `impl-mock.ts`
- [ ] ⚪ `index.ts`

### Interactive (`src/providers/interactive/`)
- [ ] 🟡 `types.ts`
- [ ] 🟡 `provider.ts`
- [ ] 🟡 `impl-real.ts`
- [ ] 🟡 `impl-mock.ts`
- [ ] 🟢 `mock-strategy.ts`
- [ ] ⚪ `index.ts`

### Jules (`src/providers/jules/`)
- [ ] 🟡 `types.ts`
- [ ] 🟡 `provider.ts`
- [ ] 🟡 `impl-real.ts`
- [ ] 🟡 `impl-mock.ts`
- [ ] 🟢 `mock-strategy.ts`
- [ ] ⚪ `index.ts`

### Kubernetes (`src/providers/kubernetes/`)
- [ ] 🟡 `types.ts`
- [ ] 🟡 `provider.ts`
- [ ] 🟡 `impl-real.ts`
- [ ] 🟡 `impl-mock.ts`
- [ ] 🟢 `mock-strategy.ts`
- [ ] ⚪ `index.ts`
- [ ] 🟢 `steps/index.ts`
- [ ] 🟢 `steps/mutating/cluster.steps.ts`
- [ ] 🟢 `steps/read-only/resources.steps.ts`

### Proxmox API (`src/providers/proxmox-api/`)
- [ ] 🟡 `types.ts`
- [ ] 🟡 `provider.ts`
- [ ] 🟡 `impl-real.ts`
- [ ] 🟡 `impl-mock.ts`
- [ ] 🟢 `mock-strategy.ts`
- [ ] ⚪ `index.ts`

### Proxmox Shell (`src/providers/proxmox-shell/`)
- [ ] 🟡 `types.ts`
- [ ] 🟡 `provider.ts`
- [ ] 🟡 `impl-real.ts`
- [ ] 🟡 `impl-mock.ts`
- [ ] 🟢 `mock-strategy.ts`
- [ ] ⚪ `index.ts`

### Proxmox Streaming (`src/providers/proxmox-streaming/`)
- [ ] 🟡 `types.ts`
- [ ] 🟡 `provider.ts`
- [ ] 🟡 `impl-real.ts`
- [ ] 🟡 `impl-mock.ts`
- [ ] 🟢 `mock-strategy.ts`
- [ ] ⚪ `index.ts`

### Satchel (`src/providers/satchel/`)
- [ ] 🟡 `types.ts`
- [ ] 🟡 `provider.ts`
- [ ] 🟡 `impl-real.ts`
- [ ] 🟡 `impl-mock.ts`
- [ ] 🟢 `mock-strategy.ts`
- [ ] ⚪ `index.ts`
- [ ] 🟢 `steps/index.ts`
- [ ] 🟢 `steps/mutating/secrets.steps.ts`

### Tailscale API (`src/providers/tailscale-api/`)
- [ ] 🟡 `types.ts`
- [ ] 🟡 `provider.ts`
- [ ] 🟡 `impl-real.ts`
- [ ] 🟡 `impl-mock.ts`
- [ ] 🟢 `mock-strategy.ts`
- [ ] ⚪ `index.ts`

### Tailscale CLI (`src/providers/tailscale/`)
- [ ] 🟡 `types.ts`
- [ ] 🟡 `provider.ts`
- [ ] 🟡 `impl-real.ts`
- [ ] 🟡 `impl-mock.ts`
- [ ] 🟢 `mock-strategy.ts`
- [ ] ⚪ `index.ts`
- [ ] 🟢 `steps/index.ts`
- [ ] 🟢 `steps/mutating/connection.steps.ts`
- [ ] 🟢 `steps/read-only/status.steps.ts`

### Terraform (`src/providers/terraform/`)
- [ ] 🟡 `types.ts`
- [ ] 🟡 `provider.ts`
- [ ] 🟡 `impl-real.ts`
- [ ] 🟡 `impl-mock.ts`
- [ ] 🟢 `mock-strategy.ts`
- [ ] ⚪ `index.ts`
- [ ] 🟢 `steps/index.ts`
- [ ] 🟢 `steps/mutating/infra.steps.ts`

### Provider Index
- [ ] 🟡 `src/providers/index.ts`

---

# Part 3: Builder System

## Builder Core (`src/builder/`)
- [ ] 🟡 `node-builder.ts`
- [ ] 🟡 `builder-state.ts`
- [ ] 🟡 `hybrid-factory.ts`
- [ ] 🟢 `educational-patterns.ts`
- [ ] 🟢 `policy-service.ts`
- [ ] 🟢 `remediation.ts`
- [ ] ⚪ `index.ts`

## Builder Mixins (`src/builder/mixins/`)
- [ ] 🟡 `core.ts`
- [ ] 🟡 `secret-mixin.ts`
- [ ] 🟡 `navigation-mixin.ts`
- [ ] 🟡 `security-mixin.ts`
- [ ] 🟢 `platform-mixin.ts`
- [ ] 🟢 `introspection-mixin.ts`
- [ ] 🟢 `file-operations-mixin.ts`
- [ ] 🟢 `fluent-builders-mixin.ts`

---

# Part 4: Step Definitions (Gherkin)

## Core Steps (`src/steps/`)
- [ ] 🟡 `runbook-state.ts` - RunbookState<Phase> with evidence
- [ ] 🟡 `step-dsl.ts` - defineGiven, defineWhen, defineThen
- [ ] 🟡 `world.ts` - Cucumber world configuration
- [ ] ⚪ `index.ts`

## Core Step Definitions (`src/steps/core/`)
- [ ] 🟢 `foundation.steps.ts`
- [ ] 🟢 `commands.steps.ts`
- [ ] 🟢 `providers.steps.ts`
- [ ] ⚪ `index.ts`

## Runbook Steps (`runbooks/steps/`)
- [ ] 🟢 `agent-bootstrap.steps.ts`
- [ ] 🟢 `test-config.ts`

## Step Bundles (`runbooks/steps/bundles/`)
- [ ] 🟢 `ansible-steps.ts`
- [ ] 🟢 `caddy-bundle.ts`
- [ ] 🟢 `connection-bundle.ts`
- [ ] 🟢 `deployment-bundle.ts`
- [ ] 🟢 `docker-bundle.ts`
- [ ] 🟢 `jules-steps.ts`
- [ ] 🟢 `kubernetes-bundle.ts`
- [ ] 🟢 `logging-bundle.ts`
- [ ] 🟢 `lxc-steps.ts`
- [ ] 🟢 `terraform-bundle.ts`
- [ ] 🟢 `test-helpers.ts`
- [ ] 🟢 `tutorial-bundle.ts`
- [ ] 🟢 `vault-steps.ts`
- [ ] 🟢 `presets.ts`
- [ ] 🟢 `types.ts`
- [ ] ⚪ `index.ts`
- [ ] ⚪ `STEP_CATALOG.md`

---

# Part 5: Agent System

## Agent Clients (`src/agent/`)
- [ ] 🟢 `jules-client.ts` - HTTP client (cleaned of dryRun)
- [ ] 🟢 `tailscale-client.ts` - HTTP client (cleaned of dryRun)
- [ ] 🟢 `gist-client.ts` - HTTP client (cleaned of dryRun)
- [ ] 🟢 `satchel.ts` - AgentSatchel encryption
- [ ] 🟢 `orchestrator.ts` - AgentOrchestrator (cleaned of dryRun)
- [ ] 🟢 `jules-inspector.ts` - Observability utilities
- [ ] ⚪ `index.ts`

---

# Part 6: Execution System

## Executors (`src/execution/`)
- [ ] 🟢 `real-executor.ts`
- [ ] 🟢 `real-executor.js`
- [ ] 🟢 `dry-run-executor.ts`
- [ ] 🟢 `logging-executor.ts`
- [ ] 🟢 `production-guard-executor.ts`
- [ ] 🟢 `topology-executor.ts`
- [ ] 🟢 `step-handler.ts`
- [ ] 🟢 `step-handler.js`
- [ ] 🟢 `ssh-key-manager.ts`
- [ ] 🟢 `ssh-key-manager.js`
- [ ] ⚪ `handlers/standard-handlers.ts`
- [ ] ⚪ `handlers/standard-handlers.js`
- [ ] ⚪ `index.ts`

---

# Part 7: Fluent Builders

## Fluent API (`src/fluent/`)
- [ ] 🟢 `file-builder.ts`
- [ ] 🟢 `http-builder.ts`
- [ ] 🟢 `service-builder.ts`

---

# Part 8: Utilities

## Secrets (`src/secrets/`)
- [ ] 🟢 `chain.ts`
- [ ] 🟢 `extractors.ts`
- [ ] 🟢 `vault-manager.ts`
- [ ] 🟢 `providers/vault.ts`

## Topology (`src/topology/`)
- [ ] 🟢 `graph.ts`
- [ ] 🟢 `navigator.ts`
- [ ] 🟢 `loader.ts`
- [ ] 🟢 `events.ts`
- [ ] 🟢 `types.ts`
- [ ] 🟢 `validation.ts`
- [ ] ⚪ `index.ts`

## Testing (`src/testing/`)
- [ ] 🟢 `ephemeral-factory.ts`
- [ ] 🟢 `ephemeral-docker-factory.ts`
- [ ] 🟢 `ephemeral-interface.ts`
- [ ] 🟢 `orphan-detector.ts`
- [ ] 🟢 `runner.ts`
- [ ] 🟢 `test-runner.ts`

## Utils (`src/utils/`)
- [ ] ⚪ `backoff-strategy.ts`
- [ ] ⚪ `cloudflare-client.ts`
- [ ] ⚪ `crypto.ts`
- [ ] ⚪ `file-transfer.ts`
- [ ] ⚪ `network.ts`
- [ ] ⚪ `retry.ts`
- [ ] ⚪ `wait.ts`

## Misc (`src/`)
- [ ] 🟢 `cross-platform.ts`
- [ ] 🟢 `docker-discovery.ts`
- [ ] 🟢 `host-config.ts`
- [ ] 🟢 `host-validation.ts`
- [ ] 🟢 `ssh-pool.ts`
- [ ] 🟢 `errors.ts`
- [ ] ⚪ `anti-patterns.json`
- [ ] ⚪ `index.ts`

## Types (`src/types/`)
- [ ] 🟢 `internals.ts`
- [ ] 🟢 `secret.ts`

## Services (`src/services/`)
- [ ] 🟢 `deployment.ts`

## Debug (`src/debug/`)
- [ ] ⚪ `log-streamer.ts`

## Deploy (`src/deploy/`)
- [ ] ⚪ `state-machine.ts`

## Internal (`src/internal/`)
- [ ] ⚪ `coerce.ts`

---

# Part 9: Feature Files (Gherkin)

## Provider Features (`runbooks/features/providers/`)
- [ ] ⚪ `ansible.feature`
- [ ] ⚪ `docker-compose.feature`
- [ ] ⚪ `jules.feature`
- [ ] ⚪ `kubernetes.feature`
- [ ] ⚪ `proxmox-api.feature`
- [ ] ⚪ `proxmox-shell.feature`
- [ ] ⚪ `proxmox-streaming.feature`
- [ ] ⚪ `satchel.feature`
- [ ] ⚪ `tailscale-api.feature`
- [ ] ⚪ `terraform.feature`

## Core Features (`runbooks/features/`)
- [ ] ⚪ `agent-bootstrap.feature`
- [ ] ⚪ `agent-orchestration.feature`
- [ ] ⚪ `ansible-provisioning.feature`
- [ ] ⚪ `authorization.feature`
- [ ] ⚪ `caddy-deployment.feature`
- [ ] ⚪ `deployment.feature`
- [ ] ⚪ `discovery.feature`
- [ ] ⚪ `docker-compose-deployment.feature`
- [ ] ⚪ `docker-deployment.feature`
- [ ] ⚪ `end-to-end-stack.feature`
- [ ] ⚪ `ephemeral-lxc.feature`
- [ ] ⚪ `foundation.feature`
- [ ] ⚪ `jump-box-ssh.feature`
- [ ] ⚪ `log-streaming.feature`
- [ ] ⚪ `marketing-tutorial.feature`
- [ ] ⚪ `orchestration.feature`
- [ ] ⚪ `orphan-cleanup.feature`
- [ ] ⚪ `production-guard.feature`
- [ ] ⚪ `providers.feature`
- [ ] ⚪ `real-agent-observability.feature`
- [ ] ⚪ `real-infrastructure.feature`
- [ ] ⚪ `secret-rotation.feature`
- [ ] ⚪ `secrets.feature`
- [ ] ⚪ `terraform-deployment.feature`
- [ ] ⚪ `universal-glue.feature`

---

# Part 10: Tests

## Experiment Tests (`__tests__/experiments/`)
- [ ] ⚪ `ansible-smart.test.ts`
- [ ] ⚪ `apt-smart.test.ts`
- [ ] ⚪ `docker-compose-smart.test.ts`
- [ ] ⚪ `dry-run-types.test.ts`
- [ ] ⚪ `kubernetes-smart.test.ts`
- [ ] ⚪ `proxmox-smart.test.ts`
- [ ] ⚪ `remaining-smart.test.ts`
- [ ] ⚪ `satchel-smart.test.ts`
- [ ] ⚪ `smart-provider.test.ts`
- [ ] ⚪ `terraform-smart.test.ts`

## Unit Tests (`__tests__/unit/`)
- [ ] ⚪ `backoff-strategy.test.ts`
- [ ] ⚪ `execution.test.ts`
- [ ] ⚪ `fluent-builders.test.ts`
- [ ] ⚪ `logging-executor-hardening.test.ts`
- [ ] ⚪ `node-builder-guidance.test.ts`
- [ ] ⚪ `node-builder-validation.test.ts`
- [ ] ⚪ `node-builder.test.ts`
- [ ] ⚪ `platform-extensibility.test.ts`
- [ ] ⚪ `platform-types.test.ts`
- [ ] ⚪ `policy-service.test.ts`
- [ ] ⚪ `production-guard-guidance.test.ts`
- [ ] ⚪ `real-executor-hardening.test.ts`
- [ ] ⚪ `secret-extraction.test.ts`
- [ ] ⚪ `secret-provider.test.ts`
- [ ] ⚪ `topology-graph.test.ts`
- [ ] ⚪ `test-config.ts`

## Test Fixtures
- [ ] ⚪ `__tests__/fixtures/live-fire-topology.json`
- [ ] ⚪ `__tests__/README.md`

---

# Part 11: Scripts

## Scripts (`scripts/`)
- [ ] ⚪ `add-secret.ts`
- [ ] ⚪ `agent-bootstrap.ts`
- [ ] ⚪ `cleanup-orphans.ts`
- [ ] ⚪ `create-satchel.ts`
- [ ] ⚪ `generate-step-catalog.ts`
- [ ] ⚪ `probe-activities.ts`
- [ ] ⚪ `probe-jules.ts`
- [ ] ⚪ `validate-runbook.ts`
- [ ] ⚪ `verify-inspector.ts`
- [ ] ⚪ `verify-ts-key.ts`
- [ ] ⚪ `verify-world-b.ts`

---

# Part 12: Documentation

## Research (`docs/research/`)
- [ ] 🔴 `auditable-state-propagation.md` - This document!

## Step Catalog (`docs/step-catalog/`)
- [ ] ⚪ `index.md`
- [ ] ⚪ `capability-execute.md`
- [ ] ⚪ `capability-none.md`
- [ ] ⚪ `domain-agent.md`
- [ ] ⚪ `domain-general.md`
- [ ] ⚪ `domain-infrastructure.md`

## Root Docs
- [ ] ⚪ `README.md`
- [ ] ⚪ `runbooks/README.md`

---

# Part 13: Configuration

- [ ] ⚪ `package.json`
- [ ] ⚪ `tsconfig.json`
- [ ] ⚪ `jest.config.js`
- [ ] ⚪ `cucumber.json`
- [ ] ⚪ `examples/topology.json`

---

# Migration Summary

## Phase 1: Core Type System (5 files)
Critical path files that define the unified grant system.

## Phase 2: Provider Factory (56 files)
All provider definitions using new IUnifiedProvider.

## Phase 3: Builder Updates (15 files)
Builder mixins to use unified grants.

## Phase 4: Step System (22 files)
RunbookState to use AuditedPipeline with StateGrants.

## Phase 5: Consumers (remaining ~199 files)
Agent code, utilities, tests that use the node/provider APIs.

---

*Generated: 2024-12-23*
*Total Files: 297*
