# Agent Bootstrap Architecture

> **Pattern**: Secure, ephemeral agent onboarding to private infrastructure

This document describes how AI agents (like Google Jules, Claude, or custom agents) can securely join your private network, execute tasks, and clean up — all orchestrated via Project-MSET 01.

---

## The Challenge: Agent Chicken-and-Egg

AI agents face a bootstrap problem:
- Agent needs **secrets** to clone your repo and join your network
- But secrets are **in the repo** (encrypted)
- Agent can't get secrets without repo access

**Solution**: The "Gist Drop" pattern.

---

## The Gist Drop Pattern

Use a **Secret GitHub Gist** as a neutral, ephemeral drop zone:

```
┌─────────────────────────────────────────────────────────────────┐
│  1. ORCHESTRATOR (Your Machine / CI)                            │
│     - Generate ephemeral secrets (Tailscale key, GitHub PAT)    │
│     - Create encrypted satchel                                  │
│     - Upload satchel to Secret Gist                            │
│     - Dispatch task to agent with GIST_URL + PASSPHRASE        │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  2. AGENT (Jules / Claude / Custom)                             │
│     - Download satchel from GIST_URL                           │
│     - Unlock satchel using PASSPHRASE                          │
│     - Use decrypted GitHub PAT to clone private repo           │
│     - Use decrypted Tailscale key to join private network      │
│     - Execute task                                              │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  3. CLEANUP                                                     │
│     - Orchestrator deletes Gist (or timeout expires)           │
│     - Tailscale ephemeral key auto-expires                     │
│     - Task artifacts committed via PR                           │
└─────────────────────────────────────────────────────────────────┘
```

**Key Properties**:
- Zero pre-provisioning on agent side
- Public internet delivery (Gist URL) secured by AES-256 encryption
- Time-limited access (ephemeral keys, gist deletion)

---

## Defense-in-Depth Security Model

| Layer | Protection | Implementation |
|-------|------------|----------------|
| **1. Satchel Encryption** | AES-256-GCM with scrypt key derivation | `@mset/provider-satchel` |
| **2. Passphrase Delivery** | Out-of-band via agent API (not in repo) | Agent task parameters |
| **3. Secret Scoping** | Only required secrets in satchel | Per-task satchel creation |
| **4. Ephemeral Keys** | Tailscale keys expire (1hr default) | `@mset/provider-tailscale` |
| **5. Network Isolation** | Agent joins Tailnet but ACLs limit access | Tailscale ACL policies |
| **6. Audit Trail** | Every operation logged and traceable | Built-in tracing |

---

## Composing MSET Providers for Agent Workflows

The following providers work together for agent bootstrap:

| Provider | Role |
|----------|------|
| `@mset/provider-satchel` | Create/unlock passphrase-encrypted secret containers |
| `@mset/provider-gist` | Create/delete secret gists for satchel delivery |
| `@mset/provider-tailscale` | Generate ephemeral auth keys, join network |
| `@mset/secrets` | Vault-based secret resolution with scrypt + AES-256-GCM |

### Example: Preparing Agent Satchel

```typescript
import { SatchelProvider } from '@mset/provider-satchel';
import { GistProvider } from '@mset/provider-gist';
import { TailscaleProvider } from '@mset/provider-tailscale';

// 1. Generate ephemeral Tailscale key
const tailscale = ctx.use(TailscaleProvider);
const authKey = await tailscale.createAuthKey({
    ephemeral: true,
    tags: ['tag:agent'],
    expiry: '1h'
});

// 2. Create encrypted satchel
const satchelApi = ctx.use(SatchelProvider);
const satchel = satchelApi.create({
    passphrase: crypto.randomBytes(32).toString('base64'),
    secrets: {
        TAILSCALE_AUTHKEY: authKey,
        GITHUB_PAT: process.env.AGENT_GITHUB_PAT,
    }
});
const encrypted = satchel.toBuffer();

// 3. Upload to secret gist
const gistApi = ctx.use(GistProvider);
const gist = await gistApi.create({
    description: 'Agent bootstrap satchel',
    public: false,
    files: { 'satchel.enc': encrypted.toString('base64') }
});

// 4. Dispatch task to agent with gist.url and passphrase
```

---

## Tailscale ACL Configuration

Configure Tailscale to limit agent access:

```json
{
  "tagOwners": {
    "tag:agent": ["autogroup:admin"]
  },
  "acls": [
    {
      "action": "accept",
      "src": ["tag:agent"],
      "dst": ["proxmox-1:22", "internal-api:443"]
    }
  ],
  "autoApprovers": {
    "tag:agent": ["autogroup:admin"]
  }
}
```

This configuration:
- Creates a dedicated `tag:agent` for ephemeral agent devices
- Limits agent access to specific hosts/ports
- Allows auto-approval for tagged devices

---

## Status

| Component | Status |
|-----------|--------|
| `@mset/provider-satchel` | ✅ Implemented |
| `@mset/provider-gist` | ✅ Implemented |
| `@mset/provider-tailscale` | ✅ Implemented |
| Full agent orchestrator | 🔲 Future (Jules API integration) |

---

## See Also

- [Product Vision](../product_vision.md) — Agent-first architecture
- [Pit of Success](../philosophy/pit_of_success.md) — Security philosophy
- [Why 01-Client](../why-01-client.md) — Orchestration layer concept
