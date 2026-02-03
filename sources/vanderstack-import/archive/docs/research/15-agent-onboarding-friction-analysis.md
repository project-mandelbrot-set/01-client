# Agent Onboarding Friction Analysis: A First-Contact Experience Report

> **Document Type**: Research / Post-Mortem Analysis  
> **Date**: 2025-12-31  
> **Context**: AI agent attempting to use 01 client for multi-hop SSH to Proxmox infrastructure  
> **Outcome**: Success after significant friction; multiple pain points identified

---

## Executive Summary

This document captures the raw experience of an AI agent being "dropped in" to the 01 client ecosystem with minimal context, tasked with a seemingly simple goal: **verify what LXC containers are running on Proxmox-2 via Proxmox-1 as a jump box**.

The task was ultimately successful, but the journey exposed significant friction points that would frustrate both AI agents and human developers—especially those coming from Python/Bash backgrounds who expect minimal ceremony for infrastructure tasks.

**Key Finding**: The 01 client has excellent architectural foundations but suffers from a "last mile" problem where the gap between documentation promises and working code is too wide for newcomers.

---

## The Task

```
Goal: List LXC containers on Proxmox-2 using Proxmox-1 as a jump box
Expected time: 5-10 minutes for an experienced user
Actual time: ~20 minutes with extensive research
```

**What should have been simple:**
```typescript
// Dream state: this is all it should take
await mset().vault().ssh('proxmox-1').ssh('proxmox-2').exec('pct list');
```

---

## Friction Points Encountered

### 1. 🔴 Secret Key Discovery: "Which key do I use?"

**The Problem:**
The vault contained 22 secrets with multiple key-related entries:
- `PROXMOX_KEY_PROXMOX_1`
- `PROXMOX_KEY_PROXMOX_2`
- `PROXMOX_KEY_PATH_PROXMOX_1`
- `PROXMOX_KEY_PATH_PROXMOX_2`
- `FLEET_SSH_PRIVATE_KEY`
- `FLEET_SSH_PUBLIC_KEY`

The examples and documentation consistently referenced `PROXMOX_KEY_PROXMOX_1`, but **the actual working key was `FLEET_SSH_PRIVATE_KEY`**.

**Impact:**
- Multiple failed attempts with misleading error messages
- No way to discover correct key without trial-and-error or user intervention
- Documentation/examples were stale relative to actual vault state

**Recommendation:**
```typescript
// Agent-friendly: vault should expose key metadata
const vault = await mset().vault();
vault.describe('FLEET_SSH_PRIVATE_KEY');
// => { type: 'ssh-private-key', hosts: ['proxmox-*'], lastUsed: '2025-12-30' }

// Or: automatic key discovery for a host
vault.keyFor('proxmox-2'); // => 'FLEET_SSH_PRIVATE_KEY'
```

---

### 2. 🔴 Fluent API Secrets Not Passed to Executor

**The Problem:**
The fluent API pattern from README:
```typescript
await mset().vault().ssh('host', { keySecret: 'KEY' }).exec('command');
```

Failed with: `SSH Key Secret 'PROXMOX_KEY_PROXMOX_1' not found in resolved secrets.`

The vault was loading secrets correctly (22 secrets found), but they weren't being passed to the underlying executor. The `secrets` Map in `FluentChainBuilder` remained empty.

**Root Cause:**
The `FluentChainBuilder` class stores a `secretProvider` but never populates the `secrets: Map<string, string>` that the executor expects. This is a code path mismatch between lazy secret resolution and eager executor requirements.

**Impact:**
- The "recommended" API from the README doesn't work for the primary use case
- Users must fall back to the verbose explicit API pattern
- Broken trust in documentation

**Recommendation:**
1. Fix the fluent API to resolve secrets before execution
2. Or: make the executor accept a `SecretResolver` interface instead of a `Map`

---

### 3. 🟠 Module Resolution Chaos

**The Problem:**

Running scripts from different directories produced different module resolution failures:

```bash
# From project root - fails
pnpm tsx scripts/verify.ts
# Error: Cannot find package '@mset/secrets'

# From examples/ - works (sometimes)
cd examples && pnpm tsx verify.ts
```

The examples directory has explicit workspace dependencies, but scripts/ does not. This is a monorepo structure issue that creates inconsistent developer experience.

**Impact:**
- Scripts can't be placed in the natural location (`scripts/`)
- Must understand pnpm workspace linking to troubleshoot
- Examples are tightly coupled to their directory location

**Recommendation:**
- Add a root-level barrel export or create a `@mset/cli` entry point
- Or: document clearly where runnable scripts must live
- Consider a single unified package for scripting use cases

---

### 4. 🟠 Stale Examples

**The Problem:**

The example file `ssh-to-proxmox.ts` referenced an import that no longer exists:
```typescript
import { withTopology } from '@mset/executor/real'; // Doesn't exist!
```

The correct import is:
```typescript
import { withTopology } from '@mset/middleware-topology';
```

**Impact:**
- Examples are the first thing developers try; broken examples destroy confidence
- Must reverse-engineer working code from package source

**Recommendation:**
- Automated example validation in CI
- Examples should be integration tests that run on every build

---

### 5. 🟠 Multi-Hop SSH Key Semantics Unclear

**The Problem:**

For multi-hop SSH, the documentation implied:
- First hop uses vault key
- Second hop uses "inter-host key" on jump box

The reality:
- The 01 client uses SSH ProxyCommand, meaning **all hops authenticate from the local machine**
- The same key must be specified for each hop (if not using agent forwarding)

The test script `test-proxmox-3-4.ts` had comments suggesting otherwise:
```typescript
.ssh(proxmox3Host, { user: 'root' }); // "No key needed, inter-host key exists"
```

This is misleading—it only works if the key is NOT needed because the secrets map is broken (mock mode?) or if there's SSH agent forwarding configured.

**Impact:**
- Mental model mismatch between documentation and reality
- Debugging SSH issues without understanding the actual mechanism

**Recommendation:**
- Document clearly: "Multi-hop uses ProxyCommand; same key needed for all hops"
- Consider supporting SSH agent forwarding as an alternative
- Add a `--verbose` mode that shows the exact SSH command being constructed

---

### 6. 🟡 Error Messages Lack Actionable Guidance

**The Problem:**

When SSH authentication failed:
```
root@server-2.homelab.example: Permission denied (publickey,password).
```

This is the raw SSH error. The 01 client could add:
- Which key was attempted
- What keys are available in the vault
- Suggestions for troubleshooting

**Recommendation:**
```typescript
// Better error:
`SSH authentication failed to server-2.homelab.example
  Key used: PROXMOX_KEY_PROXMOX_1 (RSA SHA256:BBAZ48...)
  
  Troubleshooting:
  - Verify key is authorized on target host
  - Available keys in vault: FLEET_SSH_PRIVATE_KEY, PROXMOX_KEY_PROXMOX_2
  - Run: mset vault test-key FLEET_SSH_PRIVATE_KEY proxmox-2`
```

---

### 7. 🟡 No "Just Works" Discovery Mode

**The Problem:**

An agent (or developer) approaching this system must:
1. Read extensive documentation
2. Understand the vault structure
3. Know the correct secret names
4. Understand topology graph construction
5. Know which imports come from which packages

There's no discovery mode that can introspect and suggest.

**Recommendation:**

```typescript
// Discovery mode for agents
const discovery = await mset().discover();

console.log(discovery.hosts);
// ['server-1.homelab.example', 'server-2.homelab.example', ...]

console.log(discovery.suggestPath('proxmox-2'));
// { path: ['local', 'proxmox-1', 'proxmox-2'], 
//   key: 'FLEET_SSH_PRIVATE_KEY', 
//   confidence: 0.95 }

// Auto-configure and execute
await mset().auto('proxmox-2').exec('pct list');
```

---

## Comparison: Python Scripter Experience

A Python developer would expect:

```python
# fabric / paramiko style
from fabric import Connection

jump = Connection('root@proxmox-1', connect_kwargs={'key_filename': '~/.ssh/id_rsa'})
with jump.forward_remote():
    result = Connection('root@proxmox-2').run('pct list')
    print(result.stdout)
```

Or even simpler with Ansible:

```yaml
- hosts: proxmox-2
  tasks:
    - command: pct list
```

**What Python scripters value:**
1. Minimal imports
2. Obvious parameter names
3. Secrets from environment or standard locations
4. Working examples they can copy-paste
5. Errors that tell them what to fix

---

## Recommendations for White-Glove Agent Experience

### Tier 1: Critical Fixes (Do First)

| Issue | Fix | Effort |
|-------|-----|--------|
| Fluent API secrets not passed | Wire `secretProvider` to executor | Medium |
| Stale examples | Add example tests to CI | Low |
| Import path confusion | Unified `@mset/client` with all re-exports | Medium |

### Tier 2: Agent-Friendly Enhancements

| Feature | Description | Effort |
|---------|-------------|--------|
| `vault.describe(key)` | Return metadata about a secret's intended use | Low |
| `vault.keyFor(host)` | Auto-discover which key to use for a host | Medium |
| `mset().discover()` | Introspection mode for agents | High |
| Enhanced error messages | Include vault state, suggestions | Medium |

### Tier 3: Zero-Config Experience

| Feature | Description | Effort |
|---------|-------------|--------|
| `mset --auto proxmox-2 'pct list'` | CLI that auto-discovers path | High |
| Topology from SSH config | Parse `~/.ssh/config` for hosts | Medium |
| Key probing | Try available keys automatically | Medium |
| Agent instruction file | `.mset/agent-hints.json` with common tasks | Low |

---

## Agent-Specific Recommendations

### 1. Structured Vault Metadata

```json
{
  "secrets": {
    "FLEET_SSH_PRIVATE_KEY": {
      "type": "ssh-private-key",
      "description": "Unified SSH key for all Proxmox hosts",
      "authorized_hosts": ["proxmox-*"],
      "preferred": true
    },
    "PROXMOX_KEY_PROXMOX_1": {
      "type": "ssh-private-key", 
      "description": "Legacy key for proxmox-1 only",
      "deprecated": true,
      "use_instead": "FLEET_SSH_PRIVATE_KEY"
    }
  }
}
```

### 2. Agent-Readable Topology Manifest

```yaml
# .mset/topology.yaml
hosts:
  proxmox-1:
    address: server-1.homelab.example
    role: jump-box
    key: FLEET_SSH_PRIVATE_KEY
    
  proxmox-2:
    address: server-2.homelab.example
    via: proxmox-1
    key: FLEET_SSH_PRIVATE_KEY
    capabilities: [pct, docker]
```

### 3. Pre-Flight Check Command

```bash
mset preflight proxmox-2
# Output:
# ✅ Host resolvable: server-2.homelab.example -> 192.168.1.42
# ✅ Jump box reachable: proxmox-1 (12ms latency)
# ✅ SSH key found: FLEET_SSH_PRIVATE_KEY
# ✅ Key authorized on proxmox-1
# ⚠️  Key NOT verified on proxmox-2 (requires jump)
# 
# Suggested command:
#   mset().vault().ssh('proxmox-1', {keySecret: 'FLEET_SSH_PRIVATE_KEY'})
#         .ssh('proxmox-2', {keySecret: 'FLEET_SSH_PRIVATE_KEY'})
#         .exec('pct list')
```

---

## Conclusion

The 01 client has sophisticated type-safe infrastructure, but the **first five minutes** of a new user's (or agent's) experience is frustrating. The system optimizes for correctness and safety at the cost of discoverability and immediacy.

For home lab enthusiasts and Python scripters, the standard is:
> "If I can SSH to it manually, your tool should work with zero additional configuration."

The path forward is not to abandon type safety, but to **layer discovery and automation on top** so that users fall into the pit of success without needing to understand grants, topology graphs, or secret providers.

**The 01 client should feel like having an experienced infrastructure engineer on call—one who already knows your environment and just asks "what do you want to do?"**

---

## Appendix: Session Artifacts

The working script that emerged from this session: [`examples/verify-proxmox-2-lxc.ts`](../../examples/verify-proxmox-2-lxc.ts)

Key learnings:
1. Use `FLEET_SSH_PRIVATE_KEY` for all Proxmox hosts
2. Use the explicit API with `TopologyGraph` when fluent fails
3. Run from `examples/` directory to get proper module resolution
4. Specify `keySecret` on ALL hops, not just the first one
