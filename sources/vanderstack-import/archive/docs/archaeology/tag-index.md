# Semantic Tag Index: Tags → Commits → Files

> **Purpose**: Machine-parseable mapping of semantic tags to their associated commits and files
> **Version**: 1.0
> **Generated**: 2026-01-06
> **Total Tags**: 90 | **Total Commits**: 417

---

## Index Structure

Each tag includes:
- **priority**: P0-P3 (P0 = foundational, must review first)
- **dependencies**: Tags that should be reviewed before this one
- **keywords**: Search patterns for commit messages
- **commits**: List of relevant commits with branch
- **files**: Historical and current file paths

---

## Tag Index

### philosophy
```yaml
priority: P0
dependencies: []
keywords: [philosophy, ethos, "pit of success", manifesto, principle, tenet]
commits:
  - { hash: 9a25177, branch: main-backup, msg: "docs: add philosophy documentation and 5 tutorials" }
  - { hash: 4ee9875, branch: main-backup, msg: "docs: improve type safety pattern - eliminate runtime footgun" }
  - { hash: 9df5027, branch: main, msg: "docs: Migrate pit_of_success.md to docs/philosophy/" }
  - { hash: 4cd07fb, branch: main, msg: "docs: enhance ethos visibility with 11 pillars" }
files:
  historical:
    - path: packages/client-impl/docs/pit_of_success.md
      commit: 23a508f^
    - path: packages/client-impl/docs/tutorials/
      commit: 23a508f^
  current:
    - docs/philosophy/pit_of_success.md
    - docs/philosophy/eliminate-runtime-footgun.md
```

### authorization
```yaml
priority: P0
dependencies: [contracts-interfaces]
keywords: [grant, capgrant, secgrant, platgrant, topogrant, capability, authorization]
commits:
  - { hash: eebf178, branch: main, msg: "feat(grants): implement capability type system" }
  - { hash: 22a715e, branch: main-backup, msg: "feat: Phase 0 - Add unified Grant type system" }
  - { hash: 08090ba, branch: main-backup, msg: "feat(grants,context): Add topology and grant introspection" }
files:
  historical:
    - path: packages/client-impl/src/grants/
      commit: 23a508f^
  current:
    - packages/core/grants/src/
    - packages/core/grants-info/src/
```

### execution-engine
```yaml
priority: P0
dependencies: [authorization]
keywords: [executor, execution, realexecutor, mockexecutor, traceexecutor, dryrun]
commits:
  - { hash: d48648b, branch: main-backup, msg: "feat: add @mset/client-impl core with NodeBuilder and executors" }
  - { hash: 52437de, branch: main, msg: "feat(executor): implement execution engine" }
  - { hash: 4a0ccb0, branch: main-backup, msg: "feat: Phase 1 - Add TraceExecutor, MockerExecutor" }
  - { hash: c017ee6, branch: main, msg: "feat(executor): implement handler registry" }
files:
  historical:
    - path: packages/client-impl/src/execution/
      commit: d48648b
  current:
    - packages/core/executor/src/
```

### secrets-management
```yaml
priority: P0
dependencies: [authorization]
keywords: [secret, vault, satchel, encrypt, mset.key, masterkey]
commits:
  - { hash: 545564f, branch: main-backup, msg: "feat: add secret management with Vault integration" }
  - { hash: 0fd8516, branch: main, msg: "feat(secrets): add secret resolution chain" }
  - { hash: c25b9da, branch: main-backup, msg: "feat: Add @mset/secrets core package" }
  - { hash: 024486c, branch: main-backup, msg: "feat: Add SatchelSecretProvider" }
files:
  historical:
    - path: packages/client-impl/src/secrets/
      commit: 545564f
  current:
    - packages/core/secrets/src/
    - packages/providers/provider-satchel/src/
```

### jules-api
```yaml
priority: P1
dependencies: [execution-engine, secrets-management]
keywords: [jules, julesclient, julessession, julesapi]
commits:
  - { hash: 82439cc, branch: main-backup, msg: "feat: Jules API and Tailscale API clients" }
  - { hash: 9c4427c, branch: main-backup, msg: "checkpoint: Jules API investigation" }
files:
  historical:
    - path: packages/client-impl/src/agent/jules-client.ts
      commit: 82439cc
      lines: 341
      status: DELETED_100_PERCENT_MISSING
  current: []
```

### agent-orchestrator
```yaml
priority: P1
dependencies: [jules-api, agent-tailscale-api]
keywords: [orchestrat, agentbootstrap, preparetask, dispatchtask, monitortask]
commits:
  - { hash: d07d327, branch: main-backup, msg: "feat: Agent bootstrap and orchestration scripts" }
  - { hash: 33e37fe, branch: main-backup, msg: "feat: Extended agent orchestration Gherkin tests" }
  - { hash: a413ed3, branch: main-backup, msg: "checkpoint: Gist Drop, Tailscale OAuth, Jules Streaming" }
files:
  historical:
    - path: packages/client-impl/src/agent/
      commit: d07d327
    - path: packages/client-impl/scripts/
      commit: d07d327
  current:
    - packages/providers/provider-gistdrop/src/  # partial
```

### bdd-dsl
```yaml
priority: P1
dependencies: [philosophy, execution-engine]
keywords: [gherkin, cucumber, definegiven, definewhen, definethen, runbook, feature, scenario]
commits:
  - { hash: 648c917, branch: main-backup, msg: "feat(runbooks): typed Gherkin runbook architecture" }
  - { hash: 7affce9, branch: main-backup, msg: "feat(runbooks): Phase 4 - pre-flight validation" }
  - { hash: bc52aab, branch: main, msg: "feat: Gherkin runbook foundation" }
files:
  historical:
    - path: packages/client-impl/src/runbook/
      commit: 23a508f^
    - path: packages/client-impl/features/
      commit: 23a508f^
  current:
    - packages/client/runbook/src/
    - packages/client/runbook/features/  # only 1 scenario remaining
```

### provider-proxmox
```yaml
priority: P2
dependencies: [define-provider-pattern, execution-engine]
keywords: [proxmox, pct, qm, vmid, lxc, container]
commits:
  - { hash: 4c63af0, branch: main-backup, msg: "feat: add typed providers for Tailscale, Proxmox" }
  - { hash: e0be8f4, branch: main, msg: "feat: Add @mset/provider-proxmox" }
  - { hash: 63efa21, branch: main, msg: "feat(provider-proxmox): add ensureTemplate" }
  - { hash: eb12c94, branch: main, msg: "feat(provider-proxmox): add pct.create/destroy/resize" }
files:
  historical:
    - path: packages/client-impl/src/providers/proxmox/
      commit: 23a508f^
  current:
    - packages/providers/provider-proxmox/src/
```

### provider-tailscale
```yaml
priority: P2
dependencies: [define-provider-pattern, vpn-mesh]
keywords: [tailscale, tsapi, authkey, mesh, tailnet]
commits:
  - { hash: 82439cc, branch: main-backup, msg: "feat: Jules API and Tailscale API clients" }
  - { hash: d40efc6, branch: main-backup, msg: "feat(provider-tailscale): Implement complete provider" }
  - { hash: 27c0ad6, branch: main-backup, msg: "feat: Phase 3 - Add unified providers for Tailscale" }
files:
  historical:
    - path: packages/client-impl/src/agent/tailscale-client.ts
      commit: 82439cc
      lines: 180
      status: API_LEVEL_MISSING
  current:
    - packages/providers/provider-tailscale/src/  # CLI-level only
```

### provider-ssh
```yaml
priority: P2
dependencies: [define-provider-pattern, ssh-transport]
keywords: [ssh, sshstep, sshchain, proxycommand, jumphop]
commits:
  - { hash: f77b5da, branch: main-backup, msg: "feat(provider-ssh): Add context spawning for multi-hop" }
  - { hash: 863cad7, branch: main, msg: "feat(provider-ssh): add interactive mode" }
  - { hash: a15cc74, branch: main, msg: "feat(provider-ssh): add execStream" }
files:
  historical:
    - path: packages/client-impl/src/execution/real-executor.ts
      commit: d48648b
  current:
    - packages/providers/provider-ssh/src/
```

### provider-ansible
```yaml
priority: P2
dependencies: [define-provider-pattern]
keywords: [ansible, playbook, inventory]
commits:
  - { hash: 7a38211, branch: main-backup, msg: "feat(runbooks): add Ansible provider step definitions" }
  - { hash: 472938e, branch: main-backup, msg: "feat(experiments): add Ansible provider module" }
  - { hash: b92027a, branch: main-backup, msg: "feat(provider-ansible): Add @mset/provider-ansible" }
files:
  historical:
    - path: packages/client-impl/src/providers/ansible/
      commit: 23a508f^
  current:
    - packages/providers/provider-ansible/src/
```

### provider-terraform
```yaml
priority: P2
dependencies: [define-provider-pattern]
keywords: [terraform, tfplan, tfapply, tfstate]
commits:
  - { hash: 6a3c3d9, branch: main-backup, msg: "feat(experiments): add Terraform provider" }
  - { hash: 01ea758, branch: main-backup, msg: "feat: Add Kubernetes and Terraform providers" }
  - { hash: 0fd2882, branch: main, msg: "feat(infra): add Terraform module for K3s-ready LXC" }
files:
  historical:
    - path: packages/client-impl/experiments/providers/terraform/
      commit: 23a508f^
  current:
    - packages/providers/provider-terraform/src/
```

### provider-kubernetes
```yaml
priority: P2
dependencies: [define-provider-pattern, orchestration-cluster]
keywords: [kubernetes, k8s, kubectl, pod, deployment, manifest]
commits:
  - { hash: 6a2133e, branch: main-backup, msg: "feat(experiments): add Kubernetes provider module" }
  - { hash: 01ea758, branch: main-backup, msg: "feat: Add Kubernetes and Terraform providers" }
  - { hash: 6fd39ee, branch: main, msg: "feat(provider-kubernetes): add waitForPod, getNodes" }
files:
  historical:
    - path: packages/client-impl/experiments/providers/kubernetes/
      commit: 23a508f^
  current:
    - packages/providers/provider-kubernetes/src/
```

### provider-docker-compose
```yaml
priority: P2
dependencies: [define-provider-pattern, containerization]
keywords: [docker, compose, dockercompose, container]
commits:
  - { hash: c8f39cf, branch: main-backup, msg: "feat(experiments): add DockerCompose provider module" }
  - { hash: 789a380, branch: main-backup, msg: "feat: Add @mset/provider-docker-compose" }
files:
  historical:
    - path: packages/client-impl/experiments/providers/docker-compose/
      commit: 23a508f^
  current:
    - packages/providers/provider-docker-compose/src/
```

### provider-fs
```yaml
priority: P2
dependencies: [define-provider-pattern]
keywords: [filesystem, readfile, writefile, mkdir, rm, cp]
commits:
  - { hash: b24cd40, branch: main, msg: "feat: Add type-safe remote FS support" }
  - { hash: e5b1667, branch: main, msg: "feat(provider-fs): add withRetry wrapper and rm helper" }
files:
  historical: []
  current:
    - packages/providers/provider-fs/src/
```

### provider-satchel
```yaml
priority: P2
dependencies: [secrets-management, satchel-pattern]
keywords: [satchel, encrypted, defense-in-depth]
commits:
  - { hash: c964fd4, branch: main-backup, msg: "feat(provider-satchel): Add @mset/provider-satchel" }
  - { hash: 024486c, branch: main-backup, msg: "feat: Add SatchelSecretProvider" }
files:
  historical:
    - path: packages/client-impl/src/unified/providers/satchel/
      commit: 23a508f^
  current:
    - packages/providers/provider-satchel/src/
```

### provider-gist
```yaml
priority: P2
dependencies: [cloud-api]
keywords: [gist, github, ghgist]
commits:
  - { hash: 86f1eab, branch: main-backup, msg: "feat: Implemented Gist Drop bootstrap pattern" }
files:
  historical:
    - path: packages/client-impl/src/agent/
      commit: 86f1eab
  current:
    - packages/providers/provider-gist/src/
```

### provider-gistdrop
```yaml
priority: P2
dependencies: [provider-gist, provider-satchel, agent-bootstrap]
keywords: [gistdrop, oneliner, bootstrap, ephemeral]
commits:
  - { hash: 86f1eab, branch: main-backup, msg: "feat: Implemented Gist Drop bootstrap pattern" }
  - { hash: d1cfddf, branch: main, msg: "feat(provider-gistdrop): Add Gist Drop Bootstrap Provider" }
files:
  historical:
    - path: packages/client-impl/src/agent/gist-drop/
      commit: 23a508f^
  current:
    - packages/providers/provider-gistdrop/src/
```

### provider-community-scripts
```yaml
priority: P2
dependencies: [provider-proxmox, provider-ssh]
keywords: [community, tteck, whiptail, template]
commits:
  - { hash: d099403, branch: main, msg: "feat(provider-community-scripts): initial implementation" }
  - { hash: f71a95d, branch: main, msg: "feat(provider-community-scripts): add whiptail automation" }
  - { hash: 559935f, branch: main, msg: "feat(provider-community-scripts): add ensureTemplate" }
files:
  historical: []
  current:
    - packages/providers/provider-community-scripts/src/
```

### provider-k3s-lxc-cluster
```yaml
priority: P2
dependencies: [provider-proxmox, provider-kubernetes]
keywords: [k3s, k3slxc, cluster]
commits:
  - { hash: ed4a08b, branch: main, msg: "feat(provider-k3s-lxc-cluster): add K3s LXC cluster provider" }
files:
  historical: []
  current:
    - packages/providers/provider-k3s-lxc-cluster/src/
```

### provider-sealed-secrets
```yaml
priority: P2
dependencies: [provider-kubernetes, secrets-management]
keywords: [sealedsecret, kubeseal]
commits:
  - { hash: 27a6da1, branch: main, msg: "feat(sealed-secrets): Add provider and K8s setup" }
files:
  historical: []
  current:
    - packages/providers/provider-sealed-secrets/src/
```

### provider-helm
```yaml
priority: P2
dependencies: [provider-kubernetes]
keywords: [helm, chart, helmrelease]
commits: []
files:
  historical: []
  current:
    - packages/providers/provider-helm/src/
```

### provider-caddy
```yaml
priority: P2
dependencies: [define-provider-pattern]
keywords: [caddy, caddyfile, reverseproxy, webserver]
commits:
  - { hash: b6717c7, branch: main-backup, msg: "feat(providers): create CaddyProvider" }
  - { hash: db4c67b, branch: main, msg: "feat(provider-caddy): add remote execution support" }
files:
  historical:
    - path: packages/client-impl/src/unified/providers/caddy/
      commit: 23a508f^
  current:
    - packages/providers/provider-caddy/src/
```

### provider-shell
```yaml
priority: P2
dependencies: [execution-engine]
keywords: [shell, exec, command, localexec]
commits:
  - { hash: 24f08e4, branch: main, msg: "feat(providers): implement base providers (spawn, shell)" }
  - { hash: d4c31ca, branch: main, msg: "feat(provider-shell): add execStream" }
files:
  historical: []
  current:
    - packages/providers/provider-shell/src/
```

### provider-system
```yaml
priority: P2
dependencies: [provider-shell]
keywords: [system, systemctl, service, hostname]
commits:
  - { hash: 7ca67b4, branch: main, msg: "feat: add provider-diagnostics and provider-system" }
files:
  historical: []
  current:
    - packages/providers/provider-system/src/
```

### provider-diagnostics
```yaml
priority: P2
dependencies: [provider-shell]
keywords: [diagnostic, snapshot, logs]
commits:
  - { hash: 7ca67b4, branch: main, msg: "feat: add provider-diagnostics and provider-system" }
files:
  historical: []
  current:
    - packages/providers/provider-diagnostics/src/
```

### provider-network-diagnostics
```yaml
priority: P2
dependencies: [network-security]
keywords: [networkdiag, ping, traceroute, netstat]
commits: []
files:
  historical: []
  current:
    - packages/providers/provider-network-diagnostics/src/
```

### provider-interactive
```yaml
priority: P2
dependencies: [provider-ssh, pty-interactive]
keywords: [interactive, expect, password, prompt]
commits:
  - { hash: 6ddf2e9, branch: main, msg: "feat(provider-interactive): add expect-like scripting" }
  - { hash: e1c10ea, branch: main, msg: "feat(provider-interactive): add streaming response" }
files:
  historical: []
  current:
    - packages/providers/provider-interactive/src/
```

### provider-long-running
```yaml
priority: P2
dependencies: [concurrency-streaming]
keywords: [longrunning, background, rsync, transfer]
commits:
  - { hash: 4abd482, branch: main, msg: "feat: add long-running command provider" }
  - { hash: 7b29f83, branch: main, msg: "feat(provider-long-running): add rsync transfer" }
files:
  historical: []
  current:
    - packages/providers/provider-long-running/src/
```

### provider-apt
```yaml
priority: P2
dependencies: [provider-shell]
keywords: [apt, dpkg, package, install]
commits: []
files:
  historical: []
  current:
    - packages/providers/provider-apt/src/
```

### provider-json
```yaml
priority: P2
dependencies: []
keywords: [json, parse, jq]
commits: []
files:
  historical: []
  current:
    - packages/providers/provider-json/src/
```

### provider-claude
```yaml
priority: P2
dependencies: [agent-orchestrator]
keywords: [claude, anthropic, ai]
commits: []
files:
  historical: []
  current:
    - packages/providers/provider-claude/src/
```

### provider-registry
```yaml
priority: P2
dependencies: [define-provider-pattern]
keywords: [registry, lookup, discover]
commits:
  - { hash: cb86b2b, branch: main-backup, msg: "feat: add @mset/provider-registry" }
  - { hash: 3ba93e7, branch: main, msg: "feat(registry): implement dynamic provider registry" }
files:
  historical: []
  current:
    - packages/providers/provider-registry/src/
```

### topology-routing
```yaml
priority: P0
dependencies: [authorization]
keywords: [topology, graph, pathfinding, reachability, jumphost]
commits:
  - { hash: 6917f4c, branch: main-backup, msg: "feat: add topology graph for infrastructure discovery" }
  - { hash: 8c5e2ce, branch: main, msg: "feat(topology): add graph algorithms" }
  - { hash: 741bdf0, branch: main, msg: "docs: add network topology reachability design" }
  - { hash: 98423c2, branch: main, msg: "feat: implement network topology architecture" }
files:
  historical:
    - path: packages/client-impl/src/topology/
      commit: 23a508f^
  current:
    - packages/core/topology/src/
```

### fluent-api
```yaml
priority: P0
dependencies: [execution-engine, authorization]
keywords: [fluent, chainbuilder, mset(), chaining, ssh(), lxc(), docker()]
commits:
  - { hash: cb86b2b, branch: main-backup, msg: "feat: add @mset/client-fluent packages" }
  - { hash: 2ca1beb, branch: main, msg: "feat(client-fluent): Implement mset() chain builder" }
  - { hash: 05d64c0, branch: main, msg: "feat(client): implement Fluent API" }
files:
  historical:
    - path: packages/client-fluent/src/
      commit: main-backup
  current:
    - packages/client/client-fluent/src/
```

### middleware-pipeline
```yaml
priority: P0
dependencies: [execution-engine]
keywords: [middleware, pipeline, compose, pipe, use()]
commits:
  - { hash: d4b45b3, branch: main, msg: "feat(client-fluent): add .use() infrastructure" }
  - { hash: 488ca38, branch: main, msg: "feat(client-fluent): clean break - remove old methods" }
files:
  historical: []
  current:
    - packages/core/executor/src/compose.ts
```

### handler-registry
```yaml
priority: P0
dependencies: [execution-engine]
keywords: [handler, registry, sshhandler, lxchandler, dockerhandler]
commits:
  - { hash: c017ee6, branch: main, msg: "feat(executor): implement handler registry" }
files:
  historical: []
  current:
    - packages/core/executor/src/handler-registry.ts
    - packages/core/executor/src/handlers/
```

---

## Agent Assignments (Suggested)

| Agent | Tags | Priority |
|-------|------|----------|
| Foundation-1 | philosophy, contracts-interfaces, type-state-pattern | P0 |
| Foundation-2 | authorization, grant-introspection | P0 |
| Execution-1 | execution-engine, handler-registry, middleware-pipeline | P0 |
| Execution-2 | concurrency-streaming, chain-steps | P0 |
| Secrets | secrets-management, satchel-pattern, gist-drop | P0 |
| Topology | topology-routing, multi-hop-execution, network-security | P0 |
| Agent-Gap | jules-api, agent-orchestrator, agent-tailscale-api | P1 |
| BDD-Gap | bdd-dsl, step-definitions, phase-model, testing-ethos | P1 |
| Provider-Infra | provider-proxmox, provider-kubernetes, provider-docker-compose | P2 |
| Provider-IaC | provider-ansible, provider-terraform | P2 |
| Provider-Net | provider-ssh, provider-tailscale | P2 |
| Provider-Util | provider-fs, provider-shell, provider-system | P2 |
| Provider-Agent | provider-satchel, provider-gist, provider-gistdrop | P2 |
| Client | fluent-api, context-spawning, extension-system, client-exports | P0 |
| Observability | logging, observability, diagnostics-debugging | P3 |
| Engineering | refactoring, build-release, legacy-removal | P3 |

---

## Keyword Search Commands

To find additional commits for a tag:
```bash
# Example for 'secrets-management' tag
git log main-backup main --oneline --all | grep -iE "secret|vault|satchel|encrypt"
```

---

## Next Steps

1. Agents receive their tag assignments
2. Agents use this index to locate relevant commits/files
3. Agents perform LINE-BY-LINE comparison
4. Agents produce gap analysis documents
5. Consolidation phase merges all findings
