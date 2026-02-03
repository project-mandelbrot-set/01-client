# From PoC to Enterprise: Secrets Evolution Journey

> **A case study documenting the 01 client's progressive secrets management — from homelab bootstrapping to enterprise GitOps**

This document captures the evolution from proof-of-concept (Gist Drop pattern) to industry-standard enterprise secrets management, demonstrating the 01 client's value proposition: **start simple, scale to enterprise without rewriting**.

---

## Table of Contents

1. [The Challenge](#the-challenge)
2. [The Three-Tier Model](#the-three-tier-model)
3. [Tier 1: Bootstrap (Gist Drop)](#tier-1-bootstrap-gist-drop)
4. [Tier 2: GitOps Static (Sealed Secrets)](#tier-2-gitops-static-sealed-secrets)
5. [Tier 3: Enterprise External (ESO)](#tier-3-enterprise-external-eso)
6. [Complete Nuke-and-Pave Checklist](#complete-nuke-and-pave-checklist)
7. [Provider Enhancements](#provider-enhancements)
8. [Learnings & Recommendations](#learnings--recommendations)

---

## The Challenge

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

We solved this with **Gist Drop** (proven in `implementation-journey-secrets-bootstrap.md`). Now we evolve to industry standards.

---

## The Three-Tier Model

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  TIER 3: Enterprise Multi-Cloud (External Secrets Operator)                 │
│  └─ Secrets stored in external vaults (Vault, AWS SM, Azure KV)             │
│  └─ ESO syncs references from Git to K8s Secrets automatically              │
│  └─ Dynamic secrets, automatic rotation, centralized audit                  │
├─────────────────────────────────────────────────────────────────────────────┤
│  TIER 2: GitOps Static Secrets (Sealed Secrets)                             │
│  └─ Encrypted secrets checked into Git                                      │
│  └─ Controller decrypts on cluster                                          │
│  └─ Perfect for infrastructure secrets that rarely change                   │
├─────────────────────────────────────────────────────────────────────────────┤
│  TIER 1: Bootstrap/PoC (Gist Drop + K8s Secrets)                            │
│  └─ Ephemeral satchel for initial onboarding                                │
│  └─ Native K8s Secrets mounted as volumes or env vars                       │
│  └─ Proven in previous case study, now evolve to Tier 2                     │
└─────────────────────────────────────────────────────────────────────────────┘
```

### When to Use Each Tier

| Tier | Use Case | Complexity | Rotation |
|------|----------|------------|----------|
| **1** | AI agent onboarding, dev bootstrap | Low | Manual |
| **2** | Homelab, GitOps, infrastructure secrets | Medium | Commit + push |
| **3** | Enterprise, multi-cloud, compliance | High | Automatic |

---

## Tier 1: Bootstrap (Gist Drop)

> **Status**: ✅ Proven working in `implementation-journey-secrets-bootstrap.md`

### The Pattern

```
┌─────────────────────────────────────────────────────────────────┐
│  ORCHESTRATOR                                                    │
│  1. Create satchel with GH_PAT + FLEET_SSH_PRIVATE_KEY          │
│  2. Upload to secret GitHub Gist                                 │
│  3. Pass URL + passphrase to target                             │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  TARGET                                                          │
│  1. Download satchel from Gist                                   │
│  2. Decrypt with passphrase                                      │
│  3. Clone private repo                                           │
│  4. Instance bootstrapped!                                       │
└─────────────────────────────────────────────────────────────────┘
```

### 01 Client Providers

- `@mset/provider-satchel` — AES-256-GCM encryption
- `@mset/provider-gistdrop` — Ephemeral satchel delivery

---

## Tier 2: GitOps Static (Sealed Secrets)

> **Status**: ⚠️ Partially implemented — this is the recommended path

### Why Sealed Secrets?

| Aspect | Gist Drop (Tier 1) | Sealed Secrets (Tier 2) |
|--------|-------------------|-------------------------|
| Persistence | Ephemeral | Version controlled |
| Scaling | Run for each instance | Automatic via controller |
| GitOps | Out-of-band | Fully declarative |
| Audit | Manual | Git history + K8s logs |
| Rotation | New Gist | Update + git push |

### The Pattern

```yaml
# sealed-secret.yaml — SAFE to commit to Git
apiVersion: bitnami.com/v1alpha1
kind: SealedSecret
metadata:
  name: antigravity-secrets
  namespace: antigravity
spec:
  encryptedData:
    GH_PAT: AgBy+H8a9s...          # Encrypted
    VAULT_MASTER_KEY: AgD...        # Only cluster can decrypt
```

```yaml
# deployment.yaml — References the secret
spec:
  containers:
  - name: antigravity
    envFrom:
    - secretRef:
        name: antigravity-secrets   # Auto-created by controller
    volumeMounts:
    - name: secrets-vol
      mountPath: /run/secrets
      readOnly: true
  volumes:
  - name: secrets-vol
    secret:
      secretName: antigravity-secrets
```

### Workflow

```bash
# 1. Create raw secret locally (never commit this!)
cat > secret.yaml <<EOF
apiVersion: v1
kind: Secret
metadata:
  name: antigravity-secrets
  namespace: antigravity
stringData:
  GH_PAT: "ghp_xxxx"
  VAULT_MASTER_KEY: "your-master-key"
EOF

# 2. Seal with cluster public key
kubeseal --cert sealed-secrets-cert.pem < secret.yaml > sealed-secret.yaml

# 3. Commit encrypted version
git add sealed-secret.yaml && git commit -m "feat: add sealed secrets"

# 4. Apply — controller decrypts automatically
kubectl apply -f sealed-secret.yaml
```

---

## Tier 3: Enterprise External (ESO)

> **Status**: 📋 Future — for when you need Vault/AWS SM integration

### When Tier 3?

- You have an existing HashiCorp Vault deployment
- Secrets change frequently (dynamic database credentials)
- Multi-cloud with AWS Secrets Manager / Azure Key Vault
- Compliance requires centralized secret audit

### The Pattern

```yaml
# Store only references in Git
apiVersion: external-secrets.io/v1beta1
kind: ExternalSecret
metadata:
  name: antigravity-secrets
spec:
  secretStoreRef:
    name: vault-backend
    kind: ClusterSecretStore
  target:
    name: antigravity-secrets
  data:
  - secretKey: GH_PAT
    remoteRef:
      key: secret/data/antigravity
      property: gh_pat
```

ESO syncs the actual values from Vault → K8s Secret automatically.

---

## Complete Nuke-and-Pave Checklist

### LXC Container

| Setting | Value |
|---------|-------|
| OS | Ubuntu 22.04 (NOT 24.04) |
| Privileged | `--unprivileged 0` |
| DNS | `--nameserver 8.8.8.8` |
| **Cores** | **4** (all available) |
| **Memory** | **28GB** (or 6GB min) |
| **Disk** | **20GB+** (NOT 10GB) |
| Features | `nesting=1,fuse=1,mknod=1,keyctl=1` |

### LXC Config (`/etc/pve/lxc/$ID.conf`)

```ini
lxc.apparmor.profile: unconfined
lxc.cgroup.devices.allow: a
lxc.cap.drop:
lxc.mount.auto: "proc:rw sys:rw"
```

### Boot Script (`/etc/rc.local`)

```bash
#!/bin/bash
[ ! -e /dev/kmsg ] && ln -s /dev/console /dev/kmsg
mount --make-rshared /
```

### K3s Server

```bash
curl -sfL https://get.k3s.io | sh -s - server \
  --disable traefik \
  --write-kubeconfig-mode=644 \
  --kubelet-arg="feature-gates=KubeletInUserNamespace=true"
```

### K3s Agent

```bash
curl -sfL https://get.k3s.io | sh -s - agent \
  --server https://<SERVER_IP>:6443 \
  --token <TOKEN> \
  --kubelet-arg="feature-gates=KubeletInUserNamespace=true"
```

### Tailscale Operator

```bash
helm upgrade --install tailscale-operator tailscale/tailscale-operator \
  --namespace tailscale --create-namespace \
  --set oauth.clientId=$TS_OAUTH_CLIENT_ID \
  --set oauth.clientSecret=$TS_OAUTH_SECRET
```

> **⚠️ k3s-agent-1 workaround**: Cordon before creating ingresses

### Sealed Secrets Controller

```bash
kubectl apply -f https://github.com/bitnami-labs/sealed-secrets/releases/download/v0.27.1/controller.yaml
```

### Antigravity StatefulSet

```yaml
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: antigravity
spec:
  replicas: 3
  serviceName: antigravity
  template:
    spec:
      containers:
      - name: antigravity
        image: antigravity:alpha-4
        securityContext:
          privileged: true
        env:
        - {name: SELKIES_ENCODER, value: "vah264enc"}
        - {name: SELKIES_GPU_TYPE, value: "intel"}
        - {name: DISPLAY, value: ":1"}
        - {name: TZ, value: "America/Phoenix"}
        envFrom:
        - secretRef:
            name: antigravity-secrets
        volumeMounts:
        - {name: config, mountPath: /config}
        - {name: dshm, mountPath: /dev/shm}
      volumes:
      - name: dshm
        emptyDir: {medium: Memory, sizeLimit: 2Gi}
  volumeClaimTemplates:
  - metadata:
      name: config
    spec:
      accessModes: ["ReadWriteOnce"]
      resources:
        requests:
          storage: 20Gi
```

---

## Provider Enhancements

### Complete ✅

| Provider | Capability |
|----------|------------|
| `provider-satchel` | AES-256-GCM encryption |
| `provider-gistdrop` | Ephemeral bootstrap |
| `provider-k3s-lxc-cluster` | K3s deployment |

### Needs Enhancement ⚠️

| Provider | Gap |
|----------|-----|
| `provider-sealed-secrets` | Add `seal()`, `apply()`, `fetchCert()` |
| `provider-k3s-lxc-cluster` | Add boot-time mount propagation |

### Future 📋

| Provider | Purpose |
|----------|---------|
| `provider-external-secrets` | ESO CRD management |
| `provider-helm` | Helm chart deployment |

---

## Learnings & Recommendations

### Key Insights

1. **Progressive Enhancement Works** — Start Tier 1, migrate to Tier 2 when needed
2. **Sealed Secrets is the sweet spot** — GitOps without external dependencies
3. **Mount secrets as volumes** — More secure than env vars for large secrets
4. **StatefulSet for persistence** — PVCs per instance, stable identity

### Conversion Path

| Step | From | To |
|------|------|-----|
| 1 | Gist Drop | Sealed Secrets controller |
| 2 | Manual injection | `kubeseal` encryption |
| 3 | Deployment | StatefulSet with PVCs |
| 4 | emptyDir | PersistentVolumeClaim |

---

## See Also

- [implementation-journey-secrets-bootstrap.md](./implementation-journey-secrets-bootstrap.md) — Gist Drop PoC
- [implementation-journey-k3s-homelab.md](./implementation-journey-k3s-homelab.md) — K3s on LXC
- [@mset/provider-sealed-secrets](../../packages/providers/provider-sealed-secrets/) — Provider docs

---

*Last Updated: 2026-01-03*
*Status: Case study documenting evolution from PoC to enterprise secrets management*
