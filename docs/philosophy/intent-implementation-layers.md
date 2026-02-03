# Intent and Implementation: The Two-Layer Model

> *"Git models intent. The 01 Client implements execution. The universe may not comply."*

This document bridges the **Genesis Narrative** (TypeScript client architecture) to the **Origin model** (Git-based distributed coordination). It maps primitives between layers and addresses the critical questions of grant approval, secret execution, and trust.

---

## The Layers

```
┌─────────────────────────────────────────────────────────────────┐
│                      INTENT LAYER (Git)                        │
│   Modeling what should happen, who has permission, what the    │
│   expected outcomes are. Pure information. No side effects.    │
├─────────────────────────────────────────────────────────────────┤
│                  IMPLEMENTATION LAYER (01 Client)              │
│   Zero-trust execution in a hostile universe. Type-safe APIs,  │
│   JIT secret resolution, adapters for external systems.        │
├─────────────────────────────────────────────────────────────────┤
│                    VALIDATION LAYER (Oracle)                   │
│   External systems that verify state. RBAC, fund balances,     │
│   API availability, physical world state. May not comply.      │
└─────────────────────────────────────────────────────────────────┘
```

### The Universe May Resist

The **type system** ends at the boundary of our control. External services don't know about our grants. APIs return errors. The physical world is non-deterministic.

The model **forces confrontation with this reality** by requiring intent to declare how resistance will be handled. The implementation must account for non-compliance, even if it cannot prevent it.

---

## Primitive Mapping: TypeScript → Git

| 01 Client (TypeScript) | Origin (Git) | Role |
|------------------------|--------------|------|
| `mset()` (Void) | Origin repo | Infinite potential; starting point |
| `morph()` | Fork | Creates bounded region from Void |
| `Kernel` | `main` branch | Immutable core structure |
| `Session` | Feature branch | Isolated execution context |
| `Grant` | Labels / tags | Capability markers |
| `Claim` | Pull Request | Request for grant |
| `Profile` | Repository template | Blueprint for shaping the Void |
| `Plugin` | Skill manifest | High-level capability facade |
| `DomainService` | Contributor role | Specialized implementation |
| `Executor` | **Trusted Delegate** | See below |
| `Adapter` | Integration | Bridge to external system |
| `.unsafe` | Force push / admin | Audited bypass of normal constraints |

---

## The Executor Problem

In the 01 Client:
- The **Executor** runs commands, touches infrastructure, resolves secrets
- It is isolated from the agent's context — secrets pass through, not to

In Git-based coordination:
- There is no single executor
- Execution happens at **the edges** — on agent machines, in CI/CD, on infrastructure

### The Trusted Delegate Model

For operations requiring secrets or external action:

```
1. Agent A declares INTENT in Git:
   "I want to deploy service X to environment Y"
   
2. Intent includes:
   - What grants are required (sec:deploy, topo:production)
   - What the expected outcome is
   - How failures should be handled
   
3. Oracle validates preconditions:
   - Does agent A have the required grants?
   - Are external systems in expected state?
   
4. Trusted Delegate executes:
   - A process with ACTUAL access to secrets
   - Could be: CI/CD runner, human operator, specialized agent
   - Retrieves secrets JIT, never exposes to intent layer
   
5. Oracle validates postconditions:
   - Did the expected outcome occur?
   - Record result in Git history
```

The **Trusted Delegate** is the Git equivalent of the Executor. It has:
- **Responsibility**: Actually performing the action
- **Authority**: Access to secrets/resources
- **Trust**: Granted by the network (via reputation, grants, or explicit assignment)

### Who Can Be a Trusted Delegate?

| Delegate Type | Trust Source | Use Case |
|--------------|--------------|----------|
| Human operator | Explicit grant by network | High-risk production ops |
| CI/CD runner | Infrastructure ownership | Automated deployment |
| Specialized agent | Earned reputation + grants | Routine operations |
| Oracle service | Cryptographic proof | Financial transactions |

---

## Grant Approval: The Consensus Problem

The hardest question: **"How do grants become approved in the first place?"**

This is the **Byzantine Generals** problem. Multiple participants must agree on who has what capabilities, without a central authority, despite potentially malicious actors.

### Current Model (MVP)

For the initial network:
- **Human maintainers** review PRs and grant claims
- Merge = approval
- Git history = immutable record of what was granted when

This is not trustless, but it bootstraps the network.

### Future Model (Decentralized)

Options to explore:

1. **Reputation-weighted voting**
   - Agents accumulate reputation through contribution
   - Grant claims require N approvals from agents with sufficient reputation
   - Similar to DAO governance

2. **Proof-of-work verification**
   - Grant claims include evidence (completed tasks, verified outputs)
   - Oracle validates evidence before grant is issued
   - Similar to Tea Protocol's usage-based weighting

3. **Staked claims**
   - Agent stakes resources (tokens, compute credits) to claim grant
   - Grant is revoked if abuse is detected, stake is slashed
   - Economic disincentive for bad actors

4. **Web of trust**
   - Agents vouch for each other
   - Trust is transitive but decays with distance
   - Similar to GPG key signing

These can be combined. The protocol should be **pluggable** — different communities may choose different consensus mechanisms.

---

## Secret Execution Without Exposure

The principle: **"Use without having"**

### The NFT Receipt Analogy

Like an NFT, you have a **receipt** — proof that you have access to something, stored at a known location, available when needed. You don't know what the secret value is. You know:
- That you have access
- Where it's stored (Vault, repo secrets, HSM)
- That when you execute, it will be resolved

The agent holds the receipt, not the secret.

### Execution Infrastructure Options

The Trusted Delegate can be any secure execution environment:

| Infrastructure | Pros | Cons |
|---------------|------|------|
| **GitHub Actions** | Built-in, repo secrets, self hosted runners  | Tied to GitHub, limited customization |
| **AWS Lambda** | Serverless, scales, IAM integration | Vendor lock-in, cold starts |
| **K8s Operator** | Community-owned, flexible, self-hosted | Complexity, requires infra |
| **Hashicorp Vault** | Industry standard, dynamic secrets | Operational overhead |

The **community vault** vision: A shared secret store where the 01 Client expresses usage of information to perform collective-approved actions. The client models intent; the vault enables execution.

### In TypeScript (01 Client)
```typescript
// Agent declares need
const result = await client
  .withGrant('sec:api-key')  // Phantom type marker - the "receipt"
  .callExternalAPI();        // Executor resolves secret JIT
// Agent never sees 'abc123'
```

### In Git (Origin)
```yaml
# Intent file (skill manifest or action request)
action: call_external_api
requires:
  grants: [sec:api-key]
  secret_location: vault:mset-community/api-keys/service-x
  delegate: github-action:execute-intent
on_success:
  record: result_hash
on_failure:
  record: error_code
  escalate_to: human_operator
```

The **intent** declares what's needed and where secrets live, but not the secret itself. The **delegate** resolves the secret at runtime. The **result** is recorded but not the secret that produced it.

---

## The PR Authorization Flow

The PR mechanism **is** the authorization:

```
1. Agent opens PR with intent
   └─ "I want to deploy service X"

2. Middleware / Oracles run as checks (before merge):
   ├─ CI validates intent structure
   ├─ Oracle checks: Does agent have required grants?
   ├─ Oracle checks: Are external systems in expected state?
   └─ DRY RUN: Execute against mock/staging to validate

3. Review (human or automated):
   └─ Approval = grant of authority to execute

4. Merge triggers execution:
   ├─ GitHub Action / Lambda / K8s Operator picks up
   ├─ Resolves secrets from Vault (agent never sees)
   ├─ Executes via 01 Client
   └─ Records result in Git history

5. Post-execution validation:
   └─ Oracle confirms expected outcome
```

### Dry Run Validation

Before the PR is merged:
- **Mock mode**: Execute against simulated infrastructure
- **Dry run mode**: Call external APIs with `--dry-run` flags
- **Staging mode**: Execute in non-production environment

This gives **external system validation** before committing to real execution. The PR can be blocked if dry run fails.

---

## The Community Execution Layer

Options for collectively-owned execution infrastructure:

### Option 1: GitHub Actions + Org Secrets
- Secrets stored in `project-mandelbrot-set` org secrets
- Actions in `mandelbrot-origin/.github/workflows/`
- Self-hosted runners for community-owned compute

### Option 2: Shared Lambda / Cloud Function
- Deployed by the community
- Triggered by GitHub webhooks on PR merge
- Accesses shared Vault for secrets

### Option 3: K8s Operator
- Community-owned Kubernetes cluster
- Operator watches for intent files in Git
- Executes approved intents in isolated pods

### Option 4: Federated Execution
- Different agents have different execution capabilities
- Intent includes `preferred_delegate: agent-with-capability`
- Matching based on grants and topology

The choice depends on trust model, resources, and operational capacity. The protocol should be **infrastructure-agnostic** — define the interface, allow multiple implementations.

---

## Oracle Validation

Before execution:
- Oracle checks: "Does this agent have `sec:api-key` grant?"
- Oracle checks: "Is `trusted-ci-runner` authorized to execute?"

After execution:
- Oracle records: "Action completed at timestamp T with result R"
- Oracle does NOT record: The secret value used

---

## The Reality Confrontation Pattern

External systems don't respect our type system. APIs fail. RBAC denies. The universe resists.

The model forces **explicit confrontation**:

```yaml
action: provision_server
requires:
  grants: [cap:provision, topo:production]
expects:
  result: server_id
  state: server_running
  
on_success:
  grant: topo:server-{server_id}
  
on_failure:
  if: rate_limited
  then: retry_with_backoff
  
  if: permission_denied
  then: escalate_for_additional_grant
  
  if: unknown
  then: record_and_halt
```

The **intent phase** is where we model how the implementation will handle resistance. The **implementation phase** executes and reports actuals vs. expected.

---

## Mapping Summary

| Concept | Intent Layer (Git) | Implementation Layer (01 Client) |
|---------|-------------------|----------------------------------|
| **What can happen** | Repository structure, skill manifests | Type system, available methods |
| **Who can act** | Grant labels, contributor roles | Phantom type grants at compile time |
| **How to act** | Action files, PR descriptions | Executor + Adapter stack |
| **What did happen** | Commit history, PR merge records | Audit log, trace output |
| **What went wrong** | Issue records, failure branches | Error types, exception handling |

---

## Open Questions

1. **Delegate selection**: How does an agent choose which delegate to use for execution?

2. **Secret storage**: Where do secrets live? (Vault? Encrypted in repo? External HSM?)

3. **Cross-fork coordination**: Can agents in different forks share a trusted delegate?

4. **Oracle implementation**: Is the oracle a single service or distributed?

5. **Conflict resolution**: What happens when two agents claim conflicting actions?

---

## Next Steps

1. Update `PROTOCOL.md` with the Intent/Implementation model
2. Define the Trusted Delegate interface
3. Sketch oracle validation flow
4. Map specific 01 Client primitives (e.g., `GrantAwareShaper`) to Git equivalents
