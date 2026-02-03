# Secrets Bootstrap: 0→Production Implementation Journey

> **A case study covering agent onboarding, sealed secrets, and multi-instance deployment**

This document captures the complete journey from a single Antigravity instance with no secrets to a production-ready 3-instance cluster with enterprise-grade secrets management. It demonstrates the 01 Client's value proposition for the Hacker News launch.

**Philosophy**: The journey is the destination. We're here to learn, teach, and improve.

---

## Table of Contents

1. [Objective & Ethos](#objective--ethos)
2. [The 0→Production Challenge](#the-0production-challenge)
3. [Phase 1: Gist Drop Bootstrap](#phase-1-gist-drop-bootstrap)
4. [Phase 2: Sealed Secrets Implementation](#phase-2-sealed-secrets-implementation)
5. [Phase 3: Multi-Instance Deployment](#phase-3-multi-instance-deployment)
6. [DX Friction Catalog](#dx-friction-catalog)
7. [Learnings & Recommendations](#learnings--recommendations)

---

## Objective & Ethos

### What We're Building

1. **Proof of Concept**: Bootstrap single Antigravity instance via Gist Drop pattern
2. **Enterprise Feature**: Implement Sealed Secrets for GitOps-friendly secrets
3. **Scale**: Expand from 1 to 3 Antigravity instances with native secrets

### Why This Matters

This journey demonstrates the full spectrum of 01 Client capabilities:
- **Agent-First**: Ephemeral onboarding for AI agents
- **Enterprise-Ready**: Sealed Secrets for compliance
- **Scalable**: From PoC to production cluster

### The Non-Goals

- We're **not** building a new secrets manager (that's solved)
- We're **not** replacing Kubernetes Secrets (we orchestrate them)
- We're **not** in a hurry (the journey matters more than arrival)

---

## The 0→Production Challenge

### State 0: What We Have

| Component | State |
|-----------|-------|
| K3s Cluster | ✅ 3 nodes (server-1, agent-1, agent-2) |
| Antigravity Pod | ✅ Running on k3s-server-1 |
| Tailscale Ingress | ✅ Accessible via tailnet |
| 01 Client in Pod | ❌ Not installed |
| secrets.enc.json | ❌ Not available in pod |
| GitHub PAT | ❌ Not available to clone private repo |

### State Production: What We Want

- Antigravity instances with 01 Client installed
- secrets.enc.json available via Kubernetes Secrets
- Sealed Secrets for GitOps workflow
- 3 instances with automatic secrets propagation

### The Chicken-and-Egg Problem

```
┌─────────────────────────────────────────────────────────────────┐
│  AGENT NEEDS SECRETS TO GET SECRETS                             │
│                                                                  │
│  Agent needs:                                                    │
│  1. GitHub PAT → to clone private repo                          │
│  2. secrets.enc.json → to use 01 Client                         │
│                                                                  │
│  But both are IN the private repo!                              │
└─────────────────────────────────────────────────────────────────┘
```

**Solution**: The Gist Drop pattern breaks the circular dependency.

---

## Discovery Log

### Discovery 1: Provider Infrastructure Already Exists (2026-01-03)

**Finding**: The 01 Client already has implemented providers for the Gist Drop pattern:

| Provider | Status | Implementation |
|----------|--------|----------------|
| `@mset/provider-satchel` | ✅ Complete | AES-256-GCM with scrypt key derivation |
| `@mset/provider-gist` | ✅ Complete | Full GitHub API with mock support |
| `@mset/provider-tailscale` | ✅ Complete | Ephemeral auth key generation |

**Code Review Summary**:

**provider-satchel** (`packages/providers/provider-satchel/src/satchel.ts`):
- `Satchel.create(passphrase, secrets)` — Create encrypted container
- `Satchel.unlock(data, passphrase)` — Decrypt container
- `satchel.export()` — Returns encrypted Buffer
- Format: `[IV (16 bytes)][AuthTag (16 bytes)][Encrypted data]`
- Algorithm: AES-256-GCM with scrypt key derivation

**provider-gist** (`packages/providers/provider-gist/src/provider.ts`):
- `gist.create(description, files, isPublic)` — Create secret gist
- `gist.get(gistId)` — Retrieve gist
- `gist.getFile(gistId, filename)` — Get specific file
- Requires: `GITHUB_TOKEN` environment variable

**Learning**: The infrastructure is ready. We need to:
1. Create orchestration script to prepare satchel
2. Create bootstrap script to run inside Antigravity
3. Test end-to-end flow

---

### Discovery 2: DX Friction in Script Development (2026-01-03)

**Finding**: Building the `gist-drop-prepare.ts` script revealed several friction points:

#### Friction 1: Package Import Confusion

| Attempted | Result |
|-----------|--------|
| `import { Satchel } from '@mset/provider-satchel'` | ❌ `ERR_MODULE_NOT_FOUND` |
| `import { Satchel } from '@mset/contrib'` | ❌ Not exported |
| `import { Satchel } from '../packages/.../dist/satchel.js'` | ✅ Works |

**Root Cause**: The `@mset/contrib` README documents one-stop-shop imports, but Satchel is a standalone provider not re-exported. Scripts outside package structure must use relative paths to `dist/`.

**DX Recommendation**: Either export `Satchel` from `@mset/contrib`, or document standalone script import patterns.

#### Friction 2: Encrypted Vault Loading

Initial attempt used raw `JSON.parse()` on `secrets.enc.json`:
```typescript
// ❌ WRONG: This returns encrypted structure, not secrets
vault = JSON.parse(await readFile('secrets.enc.json', 'utf-8'));
// Result: { iv: '...', data: '...', tag: '...' } — only 3 keys!
```

**Root Cause**: The vault is encrypted. Must use `VaultSecretProvider` to decrypt with master key.

```typescript
// ✅ CORRECT: Use VaultSecretProvider
const vault = new VaultSecretProvider({ verbose: true });
const allKeys = vault.listKeys(); // Now returns 22 secrets
```

**DX Recommendation**: Add warning in secrets documentation about the distinction between encrypted file structure and decrypted secrets.

#### Friction 3: Secret Key Naming

| Expected Key | Actual Key |
|--------------|------------|
| `GITHUB_PAT` | `GH_PAT` |

**Root Cause**: Key naming convention not documented. Discovered only by querying `vault.listKeys()`.

**DX Recommendation**: Document standard key naming conventions, or provide `vault.listKeys()` as a discoverable API in scripts.

---

## Phase 1: Gist Drop Bootstrap

### 1.1 Objective

Demonstrate ephemeral secrets delivery to a running Antigravity instance using the Gist Drop pattern.

### 1.2 The Flow

```
┌─────────────────────────────────────────────────────────────────┐
│  ORCHESTRATOR (This Antigravity Instance / Local Dev)          │
│                                                                  │
│  1. Load secrets.enc.json from local vault                      │
│  2. Create satchel with subset of secrets:                      │
│     - GITHUB_PAT (for repo clone)                               │
│     - FLEET_SSH_PRIVATE_KEY (for infrastructure access)         │
│  3. Upload encrypted satchel to secret GitHub Gist             │
│  4. Deliver GIST_URL + PASSPHRASE to target instance           │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  TARGET (New Antigravity Instance in K3s)                       │
│                                                                  │
│  1. Receive GIST_URL + PASSPHRASE (via kubectl exec or env)    │
│  2. Download satchel from Gist                                  │
│  3. Decrypt satchel using passphrase                           │
│  4. Use GITHUB_PAT to clone private repo                       │
│  5. Extract full secrets.enc.json                              │
│  6. Instance is now fully bootstrapped                         │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  CLEANUP                                                         │
│                                                                  │
│  1. Delete the Gist (passphrase no longer useful without it)   │
│  2. Instance operates independently                             │
└─────────────────────────────────────────────────────────────────┘
```

### 1.3 Design Decisions

#### Decision 1: Demonstrating the General Pattern

> [!IMPORTANT]
> **Because we have `kubectl exec` access, we COULD directly inject the satchel, secrets, or even the entire `secrets.enc.json` into the pod.** However, we are intentionally demonstrating the Gist Drop pattern because:
>
> 1. It works for **any developer** regardless of Kubernetes access
> 2. It works for **AI agents** (Jules, Claude) that operate via web interfaces
> 3. It's the **universal pattern** — K8s-specific injection is an optimization

The Gist Drop pattern is the foundation. Kubernetes Secrets and Sealed Secrets (Phase 2) are enterprise optimizations built on top.

#### Decision 2: Passphrase Delivery

The **passphrase is not a secret** — it's meaningless without the encrypted satchel it unlocks. Delivery method is an **implementation detail left to the developer**:

| Method | When to Use |
|--------|-------------|
| Type interactively | AI agents, manual bootstrap |
| `kubectl exec` injection | Kubernetes environments |
| Environment variable | CI/CD pipelines |
| Agent task parameters | Jules, GitHub Codespaces |

**Our choice**: `kubectl exec` as a proof of concept for this K8s deployment.

#### Decision 3: Minimal Bootstrap Secrets

Only two secrets are needed to break the chicken-and-egg:

| Secret | Purpose |
|--------|---------|
| `GITHUB_PAT` | Clone private `vanderstack/project-mset-01-client` repo |
| `FLEET_SSH_PRIVATE_KEY` | SSH access to infrastructure (if needed) |

The full `secrets.enc.json` travels WITH the repo clone.

### 1.4 Implementation Plan

| Step | Script | Status |
|------|--------|--------|
| Create orchestrator script | `scripts/gist-drop-prepare.ts` | ✅ Done |
| Create bootstrap receiver | `scripts/gist-drop-receive.ts` | ✅ Done |
| Test locally | N/A | ✅ Done |
| Test SSH chain to K3s | `examples/inject-bootstrap.ts` | ✅ Done |
| Test in K3s pod | N/A | ✅ Verified |

### 1.5 Test Results (2026-01-03)

**Orchestrator Script Success**:
```
🔐 Gist Drop Prepare — Orchestrator Script
════════════════════════════════════════════════════════════

📂 Step 1: Loading encrypted vault...
   ✅ Vault decrypted: 22 secrets available

🔑 Step 2: Extracting bootstrap secrets...
   ✅ GH_PAT: found
   ✅ FLEET_SSH_PRIVATE_KEY: found

📦 Step 4: Creating encrypted satchel...
   ✅ Satchel created: 530 bytes → 708 base64 chars

☁️  Step 5: Uploading to GitHub Gist...
   ✅ Gist created: 7395bb03ca1a2efb8bc9e42149397ec5
```

**SSH Chain Verification**:
```
📡 SSH chain: local → server-1.homelab.example → server-2.homelab.example → CT200

1️⃣  Getting Antigravity pod...
   ✅ Pod: pod/antigravity-6c98cc479b-jh8ct

2️⃣  Testing satchel download...
   ✅ Downloaded: q/9IBfwNByfjdlNEWCY4NBqLgG+C1x1A+brYWbeZ...

✅ CONNECTION VERIFIED
```

**Key Insight**: The satchel downloads correctly from inside the K3s pod. The pod has internet access via Tailscale and can fetch GitHub Gist URLs.

### 1.6 GistDropProvider Implementation

**Finding**: Implemented a first-class `@mset/provider-gistdrop` for full automation.

#### Key Features

| Feature | Description |
|---------|-------------|
| `prepare()` | Creates satchel, uploads to Gist, returns one-liner |
| `deploy()` | Full automation: prepare + execute in K8s pod |
| `cleanup()` | Deletes the Gist after successful bootstrap |
| `passphraseEnvVar` | Customizable env var name (default: `PASSPHRASE`) |
| `executor` | SSH chain support for remote K8s access |

#### Usage Example

```typescript
import { GistDropProvider } from '@mset/provider-gistdrop';

const gistDrop = GistDropProvider.createReal(ctx);

// Full automation: prepare + deploy + cleanup
const result = await gistDrop.deploy({
    secrets: ['GH_PAT', 'FLEET_SSH_PRIVATE_KEY'],
    podName: 'antigravity-xxx',
    namespace: 'antigravity',
    passphraseEnvVar: 'BOOTSTRAP_KEY',  // Custom env var
    executor: async (cmd) => runHost(cmd),  // SSH chain
});

if (result.success) {
    await gistDrop.cleanup(result.gistId);
    console.log('Bootstrap complete!', result.output);
}
```

#### Key Files

| File | Purpose |
|------|---------|
| `packages/providers/provider-gistdrop/src/provider.ts` | Core provider implementation |
| `scripts/gist-drop-prepare.ts` | Standalone orchestrator script |
| `examples/gistdrop-full-automation.ts` | End-to-end case study demo |
| `examples/generate-bootstrap-oneliner.ts` | Generate one-liner for manual use |

### 1.7 Security Model

| Layer | Protection |
|-------|------------|
| **1. Satchel Encryption** | AES-256-GCM — even if Gist URL leaks, data is encrypted |
| **2. Secret Gist** | Not indexed, URL must be known |
| **3. Passphrase Delivery** | Out-of-band (not in Gist) |
| **4. Ephemeral** | Gist deleted after use |
| **5. Minimal Scope** | Only bootstrap secrets in satchel, not full vault |

### 1.8 Phase 1 Complete ✅ (2026-01-03)

**Result**: The Gist Drop mechanism successfully bootstrapped the Antigravity instance within the K3s cluster.

| Step | Status |
|------|--------|
| Create encrypted satchel | ✅ |
| Upload to secret Gist | ✅ |
| Generate one-liner | ✅ |
| Execute bootstrap in pod | ✅ |
| Clone private repo | ✅ |
| Establish working session | ✅ |
| Cleanup Gist | ✅ |

**Outcome**: The Antigravity instance in the K3s pod is now fully bootstrapped with the 01 Client and is performing valuable work.

> [!IMPORTANT]
> **Operational Consideration**: The bootstrapped instance is now a live, working agent. Before proceeding to Phase 2 (scaling to 3 instances), we must ensure the current pod is not arbitrarily terminated. This requires investigation of the K8s deployment configuration.

---

## Phase 2: Sealed Secrets Implementation

> **Status**: Starting — First investigating K8s deployment state

### 2.0 Pre-Phase Checklist

Before scaling from 1 → 3 instances, we must address:

| Concern | Status | Notes |
|---------|--------|-------|
| Current pod protection | ✅ Creating PDB | Ephemeral but preserve until reclaimed |
| Deployment configuration | ✅ Analyzed | 1 replica, RollingUpdate, no PVC |
| Pod disruption budget | ⏳ Implementing | `minAvailable: 1` |
| State considerations | ✅ Analyzed | `/config` is ephemeral (no PVC) |
| Storage for new instances | ⏳ Designing | StatefulSet with individual PVCs |

### 2.1 Discovery: Persistence Risk (2026-01-03)

> [!CAUTION]
> The current deployment has **NO persistent volume** for `/config`. All data is in the container's writable layer and will be lost if the pod is replaced.

**Dockerfile declares:**
```dockerfile
ENV HOME=/config
VOLUME /config   # All user data, settings, work stored here
```

**Current K8s deployment has only:**
```yaml
volumes:
- emptyDir:
    medium: Memory
    sizeLimit: 2Gi
  name: dshm       # For /dev/shm only, not /config!
```

**Decision**: Current instance is intentionally ephemeral. Future instances will have proper PVCs.

### 2.2 Architecture for Multi-Instance

Each Antigravity instance needs:
1. **Individual PVC** — Cannot share `/config` (parallel execution)
2. **StatefulSet** — For stable pod identity and ordered scaling
3. **Sealed Secrets** — GitOps-friendly secrets delivery

```
┌─────────────────────────────────────────────────────────────────┐
│  FUTURE STATE: 3 Antigravity Instances                          │
│                                                                  │
│  antigravity-0    antigravity-1    antigravity-2               │
│       │                │                │                       │
│       ▼                ▼                ▼                       │
│  ┌─────────┐      ┌─────────┐      ┌─────────┐                 │
│  │ PVC-0   │      │ PVC-1   │      │ PVC-2   │                 │
│  │ /config │      │ /config │      │ /config │                 │
│  └─────────┘      └─────────┘      └─────────┘                 │
│                                                                  │
│  All pods share:                                                │
│  - Sealed Secret → decrypted by controller → K8s Secret        │
│  - Same image (antigravity:alpha-4)                            │
└─────────────────────────────────────────────────────────────────┘
```

### 2.3 Objective

Implement:
1. **PodDisruptionBudget** — Protect current instance
2. **Sealed Secrets Controller** — Install in K3s
3. **`@mset/provider-sealed-secrets`** — New provider for GitOps secrets
4. **StatefulSet manifest** — With PVC template

### 2.4 What Are Sealed Secrets?

```
┌─────────────────────────────────────────────────────────────────┐
│  SEALED SECRETS PATTERN                                          │
│                                                                  │
│  1. Secrets are encrypted BEFORE committing to git             │
│  2. Only the cluster can decrypt (via controller)              │
│  3. Safe to store in public repos                              │
│                                                                  │
│  Developer                     Cluster                          │
│  ─────────                     ───────                          │
│  kubeseal encrypt              Controller decrypts              │
│       │                              │                          │
│       ▼                              ▼                          │
│  SealedSecret (yaml)  ─────→  K8s Secret                       │
│  (safe in git)                (available to pods)              │
└─────────────────────────────────────────────────────────────────┘
```

### 2.5 Implementation Plan

| Step | Description | Status |
|------|-------------|--------|
| 1 | Create PDB for current pod | ✅ Done |
| 2 | Install Sealed Secrets controller | ✅ Done |
| 3 | Fetch cluster public key | ✅ Done |
| 4 | Create `@mset/provider-sealed-secrets` | ✅ Done |
| 5 | Create StatefulSet manifest with PVC | ⏳ Pending |
| 6 | Test Sealed Secret → Pod secrets flow | ⏳ Pending |
| 7 | Optimize LXC resources | ✅ Done (4 cores/28GB) |

### 2.6 Discovery: Remote Manifest Application (2026-01-03)

> [!TIP]
> **Pattern: Local Download → Base64 Upload → Remote Apply**
>
> Applying manifests via `kubectl apply -f <url>` through SSH chains is unreliable (timeouts). Solution:

```typescript
// 1. Download locally (fast, reliable)
const manifest = await fetch(url).then(r => r.text());

// 2. Base64 encode
const b64 = Buffer.from(manifest).toString('base64');

// 3. Upload and apply via SSH chain
const cmd = `echo "${b64}" | base64 -d | kubectl apply -f -`;
await sshChain.exec(cmd);
```

**Result**: Sealed Secrets Controller installed successfully in ~10 seconds.

**Files**:
- `examples/k8s-install-sealed-secrets.ts` — Reusable pattern
- `examples/k8s-apply-pdb.ts` — Same pattern for PDB

---

## Phase 3: Multi-Instance Deployment

> **Status**: Pending Phase 2 completion

### 3.1 Objective

Scale from 1 to 3 Antigravity instances with native secrets.

---

## DX Friction Catalog

> Friction points discovered during this journey.

| ID | Description | Severity | Status |
|----|-------------|----------|--------|
| DX-001 | Package imports for standalone scripts require relative paths to `dist/` | Medium | Documented |
| DX-002 | Encrypted vault vs decrypted secrets confusion | High | Documented |
| DX-003 | Secret key naming conventions (`GH_PAT` vs `GITHUB_PAT`) | Medium | Documented |
| DX-004 | GistDropProvider not exported from `@mset/contrib` | Low | New package created |
| DX-005 | Remote `kubectl apply -f <url>` timeouts via SSH chain | High | Pattern documented |
| DX-006 | SSH chain has payload size limits, large base64 commands timeout | High | Investigation needed |

---

## Learnings & Recommendations

### Recommendations from Phase 1

1. **Export Satchel from `@mset/contrib`** — Reduce friction for provider authors
2. **Document standalone script patterns** — Add CONTRIBUTING section for scripts outside packages
3. **Add `vault.listKeys()` to DX documentation** — Help developers discover available secrets
4. **Standardize secret naming** — Document conventions like `GH_PAT` vs `GITHUB_PAT`

### Recommendations from Phase 2

1. **Add K8s manifest upload utility** — Abstract the "download → base64 → upload → apply" pattern
2. **Consider SCP for large payloads** — SSH chain exec has size limits, SCP may work better
3. **Alternative: kubeseal CLI in pod** — Install kubeseal in K3s container for direct sealing

---

*Started: 2026-01-03*
*Status: Phase 2 In Progress — Provider created, testing blocked on SSH chain payload limits*
